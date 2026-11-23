/* Math Wrath YouTube section: click-to-load facades (no YouTube code until a visitor presses play),
   plus "More videos" from assets/videos.json (kept up to date by setup/youtube/update_videos.py).
   Needs assets/leads.js for MW.track. */
(() => {
  const D = document, root = D.getElementById("youtube");
  if (!root) return;
  const track = (n, p) => { if (window.MW && MW.track) MW.track(n, p); };
  const MORE = 4; // newest extra videos to show beside the two featured ones

  const fallback = (img) => {
    const fb = () => { if (img.dataset.fb && img.src !== img.dataset.fb) img.src = img.dataset.fb; };
    img.addEventListener("error", fb);
    if (img.complete && img.naturalWidth === 0) fb();
  };
  root.querySelectorAll("img[data-fb]").forEach(fallback);

  // one click handler for every facade, including ones added from videos.json
  root.addEventListener("click", (e) => {
    const a = e.target.closest(".yt-fc");
    if (!a || !root.contains(a)) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return; // let "open in new tab" work
    e.preventDefault();
    const id = a.dataset.yt, title = a.dataset.title || "YouTube video";
    const f = D.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1";
    f.title = title;
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    const box = D.createElement("div");
    box.className = a.className.replace("yt-fc", "yt-frame");
    box.appendChild(f);
    a.replaceWith(box);
    f.focus();
    track("video_play", { video_id: id, video_title: title.slice(0, 100) });
  });

  const sub = root.querySelector(".yt-sub");
  if (sub) sub.addEventListener("click", () => track("youtube_click", { link_text: "Subscribe on YouTube", link_url: sub.href }));

  // extra videos from the data file (featured ones are already in the page)
  const more = root.querySelector(".yt-more");
  if (!more || !window.fetch) return;
  const shown = new Set([...root.querySelectorAll(".yt-fc[data-yt]")].map((a) => a.dataset.yt));
  const src = (D.querySelector('script[src$="assets/yt.js"]') || {}).src || "assets/yt.js";
  fetch(new URL("videos.json", src), { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const list = ((data && data.videos) || [])
        .filter((v) => v && /^[\w-]{11}$/.test(v.id) && !shown.has(v.id))
        .sort((x, y) => String(y.published).localeCompare(String(x.published)))
        .slice(0, MORE);
      if (!list.length) return;
      const grid = more.querySelector(".yt-more-grid");
      list.forEach((v) => {
        const short = v.type === "short";
        const fig = D.createElement("figure");
        fig.className = "yt-item";
        const a = D.createElement("a");
        a.className = "yt-fc " + (short ? "yt-916" : "yt-169");
        a.href = short ? "https://www.youtube.com/shorts/" + v.id : "https://www.youtube.com/watch?v=" + v.id;
        a.target = "_blank"; a.rel = "noopener";
        a.dataset.yt = v.id;
        a.dataset.title = v.title || "";
        a.setAttribute("aria-label", (short ? "Play Short: " : "Play video: ") + (v.title || ""));
        const img = D.createElement("img");
        img.alt = ""; img.loading = "lazy"; img.decoding = "async";
        img.src = "https://i.ytimg.com/vi/" + v.id + (short ? "/oar2.jpg" : "/hqdefault.jpg");
        img.dataset.fb = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";
        const play = D.createElement("span");
        play.className = "yt-play"; play.setAttribute("aria-hidden", "true");
        a.append(img, play);
        fallback(img);
        const cap = D.createElement("figcaption");
        cap.textContent = v.title || "";
        if (short) { const t = D.createElement("span"); t.className = "yt-tag"; t.textContent = "Short"; cap.append(" ", t); }
        fig.append(a, cap);
        grid.appendChild(fig);
      });
      more.hidden = false;
    })
    .catch(() => {});
})();
