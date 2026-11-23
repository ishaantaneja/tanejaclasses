/* Math Wrath YouTube section: click-to-load facades (no YouTube code until a visitor presses play). Needs assets/leads.js for MW.track. */
(() => {
  const D = document, root = D.getElementById("youtube");
  if (!root) return;
  const track = (n, p) => { if (window.MW && MW.track) MW.track(n, p); };
  root.querySelectorAll("img[data-fb]").forEach((img) => {
    const fb = () => { if (img.src !== img.dataset.fb) img.src = img.dataset.fb; };
    img.addEventListener("error", fb);
    if (img.complete && img.naturalWidth === 0) fb();
  });
  root.querySelectorAll(".yt-fc").forEach((a) => {
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return; // let "open in new tab" work
      e.preventDefault();
      const id = a.dataset.yt, list = a.dataset.list, title = a.dataset.title || "YouTube video";
      const src = id
        ? "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1"
        : "https://www.youtube-nocookie.com/embed/videoseries?list=" + list + "&autoplay=1&rel=0&playsinline=1";
      const f = D.createElement("iframe");
      f.src = src;
      f.title = title;
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      const box = D.createElement("div");
      box.className = id ? a.className.replace("yt-fc", "yt-frame") : "yt-frame yt-169";
      box.appendChild(f);
      a.replaceWith(box);
      f.focus();
      track("video_play", { video_id: id || "", playlist_id: list || "", video_title: title.slice(0, 100) });
    });
  });
  const sub = root.querySelector(".yt-sub");
  if (sub) sub.addEventListener("click", () => track("youtube_click", { link_text: "Subscribe on YouTube", link_url: sub.href }));
})();
