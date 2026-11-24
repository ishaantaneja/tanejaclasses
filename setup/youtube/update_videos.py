#!/usr/bin/env python3
"""Rebuild the Taneja Classes YouTube section (the channel itself may still be named Math Wrath) from the channel (no API key needed).

One run does everything:
  1. reads the channel feed, the Videos/Shorts/Playlists tabs and each playlist's feed;
  2. remembers every eligible video and its latest view count in setup/youtube/catalog.json
     (the feed only lists the newest 15, so older top videos would otherwise be forgotten);
  3. picks the top videos by views (TOP_LONG long videos, TOP_SHORTS Shorts) and the public playlists;
  4. writes assets/videos.json and regenerates the marked block + VideoObject JSON-LD in index.html.

Skipped everywhere: live streams (YouTube's isLiveContent flag, or live/stream in the title),
music / Mark Heaven content, anything on BLOCKLIST, and anything published before CUTOFF.
Files are written only when something changed. Safe to run unattended: if YouTube can't be
reached or returns nothing usable, files are left as they are and the script exits 0.

Run from the repo root:
    python3 setup/youtube/update_videos.py
"""
import html, json, re, sys, urllib.request
from datetime import datetime, timezone
import xml.etree.ElementTree as ET

CHANNEL = "UCKyxmWAax1qH9HOu02pCcxQ"
YT = "https://www.youtube.com"
SITE = "https://ishaantaneja.github.io/tanejaclasses/"
OUT_JSON = "assets/videos.json"
CATALOG = "setup/youtube/catalog.json"
PAGE = "index.html"
BLOCKLIST = {"j_WYrccx_Oo"}            # Mark Heaven Live Stream
CUTOFF = "2026-11-23T00:00:00+00:00"   # first maths video went up on 23 Nov 2026
EXCLUDE = re.compile(r"\blive\b|\blivestream|\bstream(ing|s)?\b|mark\s*heaven|\bmusic\b|\bsongs?\b|\blyrics?\b|official\s+(audio|video)|\bremix\b", re.I)
TOP_LONG = 4      # 1 featured + up to 3 under "More top videos"
TOP_SHORTS = 2
MAX_PLAYLISTS = 6
SHOW_VIEWS_FROM = 100   # show "N views" on the site only once a video has this many
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015",
      "m": "http://search.yahoo.com/mrss/"}
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.8"}

def log(*a): print(*a, file=sys.stderr)

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")

def try_get(url):
    try:
        return get(url)
    except Exception as e:  # network trouble must never break the run
        log("fetch failed:", url, "-", e)
        return None

def utc(ts):
    try:
        return datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone(timezone.utc).isoformat()
    except Exception:
        return None

def clean(title):
    t = re.sub(r"\s*#shorts?\b", "", title or "", flags=re.I)
    t = re.sub("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D]", "", t)   # drop emoji
    return re.sub(r"\s+", " ", t).strip()

def parse_views(text):
    if not text: return None
    if re.search(r"\bno views\b", text, re.I): return 0
    m = re.search(r"([\d.,]+)\s*([KMB]?)\s*views?\b", text, re.I)
    if not m: return None
    n = float(m.group(1).replace(",", ""))
    return int(n * {"": 1, "K": 1e3, "M": 1e6, "B": 1e9}[m.group(2).upper()])

def initial_data(page):
    m = page and re.search(r"var ytInitialData\s*=\s*(\{.*?\});\s*</script>", page, re.S)
    if not m: return None
    try: return json.loads(m.group(1))
    except ValueError: return None

def walk(o, key):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == key: yield v
            yield from walk(v, key)
    elif isinstance(o, list):
        for v in o: yield from walk(v, key)

def all_text(o):
    return " ".join(str(x) for k in ("content", "accessibilityLabel", "accessibilityText") for x in walk(o, k))

# ---------- sources ----------
def feed(url):
    """Atom feed -> list of dicts (None if unavailable)."""
    raw = try_get(url)
    if not raw: return None
    try: root = ET.fromstring(raw)
    except ET.ParseError as e:
        log("bad feed:", url, e); return None
    out = []
    for e in root.findall("a:entry", NS):
        vid = e.findtext("yt:videoId", "", NS)
        title = e.findtext("a:title", "", NS)
        link = (e.find("a:link", NS).get("href", "") if e.find("a:link", NS) is not None else "")
        st = e.find(".//m:statistics", NS)
        out.append({"id": vid, "raw_title": title, "title": clean(title), "published": utc(e.findtext("a:published", "", NS)),
                    "short": "/shorts/" in link or bool(re.search(r"#shorts?\b", title, re.I)),
                    "views": int(st.get("views")) if st is not None and st.get("views", "").isdigit() else None})
    return out

def tab_videos(tab, short):
    d = initial_data(try_get(f"{YT}/channel/{CHANNEL}/{tab}"))
    if d is None: return None
    out = []
    if short:
        for v in walk(d, "shortsLockupViewModel"):
            m = re.search(r"([\w-]{11})$", v.get("entityId", ""))
            if not m: continue
            acc = v.get("accessibilityText", "")
            out.append({"id": m.group(1), "title": clean(re.sub(r",\s*[\d.,KMB]+\s*views?.*$|,\s*no views.*$", "", acc, flags=re.I)),
                        "short": True, "views": parse_views(acc)})
    else:
        for v in walk(d, "lockupViewModel"):
            if v.get("contentType") != "LOCKUP_CONTENT_TYPE_VIDEO": continue
            md = v.get("metadata", {}).get("lockupMetadataViewModel", {})
            out.append({"id": v.get("contentId"), "title": clean(md.get("title", {}).get("content", "")),
                        "short": False, "views": parse_views(all_text(md.get("metadata", {})))})
    return out

def watch_info(vid):
    """publish date + live flag for a video we haven't seen before."""
    p = try_get(f"{YT}/watch?v={vid}")
    if not p: return None
    pub = re.search(r'"publishDate":"([^"]+)"', p) or re.search(r'"uploadDate":"([^"]+)"', p)
    vc = re.search(r'"viewCount":"(\d+)"', p)
    return {"published": utc(pub.group(1)) if pub else None,
            "live": '"isLiveContent":true' in p,
            "views": int(vc.group(1)) if vc else None}

def playlists():
    d = initial_data(try_get(f"{YT}/channel/{CHANNEL}/playlists"))
    if d is None: return None
    out, seen = [], set()
    for v in walk(d, "lockupViewModel"):
        if v.get("contentType") != "LOCKUP_CONTENT_TYPE_PLAYLIST": continue
        pid = v.get("contentId")
        if not pid or pid in seen: continue
        seen.add(pid)
        md = v.get("metadata", {}).get("lockupMetadataViewModel", {})
        badge = " ".join(t for t in walk(v.get("contentImage", {}), "text") if isinstance(t, str))
        m = re.search(r"([\d,]+)\s+videos?", badge) or re.search(r"([\d,]+)\s+videos?", json.dumps(v))
        thumbs = re.findall(r"/vi/([\w-]{11})/", json.dumps(v.get("contentImage", {})))
        out.append({"id": pid, "title": md.get("title", {}).get("content", "").strip(),
                    "count": int(m.group(1).replace(",", "")) if m else None, "thumb": thumbs[0] if thumbs else None})
    return out

# ---------- build ----------
def eligible(v):
    return (v.get("id") not in BLOCKLIST and v.get("published")
            and v["published"] >= CUTOFF and not EXCLUDE.search(v.get("title", "")))

def load(path, default):
    try:
        with open(path, encoding="utf-8") as f: return json.load(f)
    except (OSError, ValueError): return default

def build():
    saved = load(CATALOG, {})
    cat, skip = saved.get("videos", {}), set(saved.get("skipped_streams", []))
    rss = feed(f"{YT}/feeds/videos.xml?channel_id={CHANNEL}")
    longs, shorts = tab_videos("videos", False), tab_videos("shorts", True)
    if rss is None and longs is None and shorts is None:
        return None, None, "could not reach YouTube"

    found = {}
    for src in (longs or [], shorts or [], rss or []):   # feed last: exact dates + views win
        for v in src:
            if not v.get("id") or not re.fullmatch(r"[\w-]{11}", v["id"]): continue
            cur = found.setdefault(v["id"], {})
            for k in ("title", "published", "short"):
                if v.get(k) is not None and v.get(k) != "": cur[k] = v[k]
            if v.get("views") is not None:   # sources lag differently; views only go up, so keep the highest
                cur["views"] = max(cur.get("views", 0), v["views"])

    for vid, v in found.items():
        # never store blocked, stream/music-titled or pre-cutoff uploads (catalog.json is public on Pages)
        if vid in BLOCKLIST or vid in skip or EXCLUDE.search(v.get("title", "")) or (v.get("published") and v["published"] < CUTOFF):
            continue
        old = cat.get(vid, {})
        rec = {"title": v.get("title") or old.get("title", ""), "published": v.get("published") or old.get("published"),
               "type": "short" if v.get("short", old.get("type") == "short") else "long",
               "views": max(v.get("views") or 0, old.get("views") or 0)}
        if vid not in cat:      # first sighting: confirm date + not a stream
            info = watch_info(vid)
            if info:
                if info["live"]:
                    skip.add(vid); continue
                rec["published"] = rec["published"] or info["published"]
                rec["views"] = max(rec["views"], info["views"] or 0)
        if not rec["published"] or rec["published"] < CUTOFF: continue   # unknown date: try again next run
        cat[vid] = rec

    pool = [dict(id=k, **v) for k, v in cat.items() if eligible(dict(id=k, **v))]
    rank_key = lambda v: (-(v.get("views") or 0), [-ord(c) for c in v["published"]])   # most views, then newest
    top = sorted([v for v in pool if v["type"] == "long"], key=rank_key)[:TOP_LONG]
    top_s = sorted([v for v in pool if v["type"] == "short"], key=rank_key)[:TOP_SHORTS]
    pick = lambda v: {"id": v["id"], "title": v["title"], "published": v["published"], "type": v["type"], "views": v.get("views") or 0}

    pls = playlists()
    if pls is None:   # tab unreachable: keep what we had
        pl_out = load(OUT_JSON, {}).get("playlists", [])
    else:
        pl_out = []
        ok_ids = {v["id"] for v in pool}
        for p in pls:
            if not p["title"] or EXCLUDE.search(p["title"]): continue
            items = feed(f"{YT}/feeds/videos.xml?playlist_id={p['id']}")
            if items is not None:
                good = [i for i in items if i["id"] in ok_ids or (i["id"] not in BLOCKLIST and i.get("published") and i["published"] >= CUTOFF and not EXCLUDE.search(i["raw_title"]) and i["id"] not in skip)]
                if items and not good: continue          # only streams / music / old uploads inside
                if good: p["thumb"] = good[0]["id"]
                if p["count"] is None: p["count"] = len(good)
            if not p["thumb"] or not p["count"]: continue
            pl_out.append({"id": p["id"], "title": p["title"], "count": p["count"], "thumb": p["thumb"]})
            if len(pl_out) >= MAX_PLAYLISTS: break

    if not top and not top_s:
        return None, None, "no eligible videos found"
    data = {"channel": CHANNEL, "top": [pick(v) for v in top], "shorts": [pick(v) for v in top_s], "playlists": pl_out}
    return data, {"skipped_streams": sorted(skip), "videos": dict(sorted(cat.items(), key=lambda kv: kv[1].get("published") or "", reverse=True))}, None

# ---------- render index.html ----------
E = lambda s: html.escape(str(s), quote=True)

def views_txt(n):
    if n < SHOW_VIEWS_FROM: return ""
    for div, suf in ((1e6, "M"), (1e3, "K")):
        if n >= div:
            s = f"{n/div:.1f}".rstrip("0").rstrip(".")
            return f"{s}{suf} views"
    return f"{n:,} views"

def facade(v, big=False):
    s = v["type"] == "short"
    href = f"{YT}/shorts/{v['id']}" if s else f"{YT}/watch?v={v['id']}"
    img = f"https://i.ytimg.com/vi/{v['id']}/" + ("oar2.jpg" if s else ("maxresdefault.jpg" if big else "hqdefault.jpg"))
    wh = 'width="1080" height="1920"' if s else ('width="1280" height="720"' if big else 'width="480" height="360"')
    kind = "Short" if s else "video"
    return (f'<a class="yt-fc {"yt-916" if s else "yt-169"}" href="{href}" target="_blank" rel="noopener" data-yt="{v["id"]}" '
            f'data-title="{E(v["title"])}" aria-label="Play {kind}: {E(v["title"])}">'
            f'<img src="{img}" data-fb="https://i.ytimg.com/vi/{v["id"]}/hqdefault.jpg" alt="" {wh} loading="lazy" decoding="async">'
            f'<span class="yt-play" aria-hidden="true"></span></a>')

def caption(v):
    vt = views_txt(v.get("views", 0))
    meta = f'<span class="yt-meta">{vt}</span>' if vt else ""
    tag = ' <span class="yt-tag">Short</span>' if v["type"] == "short" else ""
    return f'<figcaption><span class="yt-title">{E(v["title"])}</span>{tag}{meta}</figcaption>'

def render(d):
    I = "  "
    top, shorts, pls = d["top"], d["shorts"], d["playlists"]
    out = [f'{I}<div class="yt-stage{"" if top else " yt-nofeat"}">']
    if top:   # left: the most-viewed video, then the next most-viewed ones under it
        feat, rest = top[0], top[1:]
        out.append(f'{I}  <div class="yt-main">')
        out.append(f'{I}    <figure class="yt-item yt-feat">\n{I}      <span class="yt-badge">Top video</span>\n{I}      {facade(feat, True)}\n{I}      {caption(feat)}\n{I}    </figure>')
        if rest:
            out.append(f'{I}    <div class="yt-more">\n{I}      <h3 class="yt-h">More top videos</h3>\n{I}      <div class="yt-more-grid">')
            for v in rest:
                out.append(f'{I}        <figure class="yt-item">{facade(v)}{caption(v)}</figure>')
            out.append(f'{I}      </div>\n{I}    </div>')
        out.append(f'{I}  </div>')
    out.append(f'{I}  <div class="yt-side">')   # right: playlists (by class/topic) + top Shorts
    out.append(f'{I}    <h3 class="yt-h">Playlists</h3>')
    out.append(f'{I}    <ul class="yt-pls">')
    if pls:
        for p in pls:
            n = f'{p["count"]} video' + ("" if p["count"] == 1 else "s")
            out.append(f'{I}      <li><a class="yt-pl" href="{YT}/playlist?list={E(p["id"])}" target="_blank" rel="noopener" data-pl="{E(p["id"])}">'
                       f'<span class="yt-plthumb"><img src="https://i.ytimg.com/vi/{p["thumb"]}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async">'
                       f'<span class="yt-plcount">{n}</span></span>'
                       f'<span class="yt-pltxt"><b>{E(p["title"])}</b><span class="yt-plgo">View playlist</span></span></a></li>')
    else:
        out.append(f'{I}      <li><a class="yt-pl yt-plall" href="{YT}/channel/{CHANNEL}/videos" target="_blank" rel="noopener" data-pl="all">'
                   f'<span class="yt-pltxt"><b>All videos on YouTube</b><span class="yt-plgo">Browse the channel</span></span></a></li>')
    out.append(f'{I}    </ul>')
    if shorts:
        out.append(f'{I}    <h3 class="yt-h">Top Shorts</h3>')
        out.append(f'{I}    <div class="yt-shorts">')
        for v in shorts:
            out.append(f'{I}      <figure class="yt-item yt-short">{facade(v)}{caption(v)}</figure>')
        out.append(f'{I}    </div>')
    out.append(f'{I}  </div>\n{I}</div>')
    return "\n".join(out)

def ld(d):
    g = []
    for v in d["top"] + d["shorts"]:
        s = v["type"] == "short"
        g.append({"@type": "VideoObject", "name": v["title"],
                  "description": (f"A YouTube Short from Taneja Classes: {v['title']}" if s
                                  else f"{v['title']}. A free maths lesson from Taneja Classes, Raja Park, Jaipur."),
                  "thumbnailUrl": f"https://i.ytimg.com/vi/{v['id']}/hqdefault.jpg", "uploadDate": v["published"],
                  "contentUrl": f"{YT}/shorts/{v['id']}" if s else f"{YT}/watch?v={v['id']}",
                  "embedUrl": f"https://www.youtube-nocookie.com/embed/{v['id']}",
                  "publisher": {"@id": SITE + "#org"}})
    body = json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False, indent=2).replace("</", "<\\/")
    return f'<script type="application/ld+json" id="yt-ld">\n{body}\n</script>'

def patch_page(page, d):
    """Swap the generated block and the VideoObject JSON-LD; None if index.html lost its markers."""
    block = re.compile(r"(<!-- yt:auto start[^>]*-->\n).*?[ \t]*<!-- yt:auto end -->", re.S)
    ldre = re.compile(r'<script type="application/ld\+json" id="yt-ld">.*?</script>', re.S)
    if not block.search(page) or not ldre.search(page): return None
    page = block.sub(lambda m: m.group(1) + render(d) + "\n  <!-- yt:auto end -->", page, count=1)
    return ldre.sub(lambda m: ld(d), page, count=1)

def write_if_changed(path, text):
    try:
        with open(path, encoding="utf-8") as f:
            if f.read() == text: return False
    except FileNotFoundError: pass
    with open(path, "w", encoding="utf-8") as f: f.write(text)
    return True

def main():
    try:
        data, cat, err = build()
    except Exception as e:   # unexpected page shape etc.: never leave a half-written site
        data, err = None, f"unexpected error: {e!r}"
    if data is None:
        print(f"{err}; leaving files unchanged"); return 0
    with open(PAGE, encoding="utf-8") as f: page = patch_page(f.read(), data)
    if page is None:
        print("index.html is missing the yt:auto markers or the yt-ld script; leaving files unchanged"); return 0
    changed = [p for p, t in ((OUT_JSON, json.dumps(data, ensure_ascii=False, indent=2) + "\n"),
                              (CATALOG, json.dumps(cat, ensure_ascii=False, indent=2) + "\n"),
                              (PAGE, page)) if write_if_changed(p, t)]
    print("updated: " + ", ".join(changed) if changed else "no change")
    print("top:", ", ".join(f'{v["id"]} ({v["views"]})' for v in data["top"] + data["shorts"]),
          "| playlists:", ", ".join(p["title"] for p in data["playlists"]) or "none")
    return 0

if __name__ == "__main__":
    sys.exit(main())
