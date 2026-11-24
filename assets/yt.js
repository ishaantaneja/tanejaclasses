/* Taneja Classes YouTube section: click-to-load facades (no YouTube code until a visitor presses play)
   and click tracking. The section's HTML (top videos, top Shorts, playlists) is generated from
   assets/videos.json by setup/youtube/update_videos.py, so it works without JavaScript too.
   Needs assets/leads.js for MW.track. */
(() => {
  const D = document, root = D.getElementById("youtube");
  if (!root) return;
  const track = (n, p) => { if (window.MW && MW.track) MW.track(n, p); };

  const fallback = (img) => {
    const fb = () => { if (img.dataset.fb && img.src !== img.dataset.fb) img.src = img.dataset.fb; };
    img.addEventListener("error", fb);
    if (img.complete && img.naturalWidth === 0) fb();
  };
  root.querySelectorAll("img[data-fb]").forEach(fallback);

  // one click handler for every facade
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

  root.querySelectorAll(".yt-pl").forEach((a) => a.addEventListener("click", () => {
    const t = a.querySelector("b");
    track("youtube_click", { link_text: (t ? t.textContent : "Playlist").slice(0, 100), link_url: a.href, playlist_id: a.dataset.pl || "" });
  }));
})();
