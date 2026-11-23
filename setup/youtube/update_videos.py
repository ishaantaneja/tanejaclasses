#!/usr/bin/env python3
"""Rebuild assets/videos.json from the Math Wrath YouTube channel feed.

Keeps normal videos and Shorts only: skips live streams (title mentions live/stream),
anything on BLOCKLIST, and anything published before the first maths video (CUTOFF).
Writes the file only when the list changes. Run from the repo root:
    python3 setup/youtube/update_videos.py
"""
import json, re, sys, urllib.request
import xml.etree.ElementTree as ET

CHANNEL = "UCKyxmWAax1qH9HOu02pCcxQ"
FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL
OUT = "assets/videos.json"
BLOCKLIST = {"j_WYrccx_Oo"}          # Mark Heaven Live Stream
CUTOFF = "2026-11-23T00:00:00+00:00"  # first maths video went up on 23 Nov 2026
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}

def fetch():
    req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 (mathwrath video list)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def clean(title):
    t = re.sub(r"\s*#shorts?\b", "", title, flags=re.I)
    return re.sub(r"\s+", " ", t).strip()

def build(xml_bytes):
    root = ET.fromstring(xml_bytes)
    vids = []
    for e in root.findall("a:entry", NS):
        vid = e.find("yt:videoId", NS).text
        title = e.find("a:title", NS).text or ""
        published = e.find("a:published", NS).text
        link = e.find("a:link", NS).get("href", "")
        if vid in BLOCKLIST or re.search(r"live|stream", title, re.I) or published < CUTOFF:
            continue
        short = "/shorts/" in link or re.search(r"#shorts?\b", title, re.I) is not None
        vids.append({"id": vid, "title": clean(title), "published": published, "type": "short" if short else "long"})
    vids.sort(key=lambda v: v["published"], reverse=True)
    return {"channel": CHANNEL, "videos": vids}

def main():
    data = build(fetch())
    if not data["videos"]:
        print("feed returned no usable videos; leaving", OUT, "unchanged")
        return 0
    new = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    try:
        old = open(OUT, encoding="utf-8").read()
    except FileNotFoundError:
        old = ""
    if new == old:
        print("no change")
        return 0
    open(OUT, "w", encoding="utf-8").write(new)
    print("updated", OUT, "with", len(data["videos"]), "videos")
    return 0

if __name__ == "__main__":
    sys.exit(main())
