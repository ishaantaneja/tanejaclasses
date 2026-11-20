(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rvs = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    rvs.forEach((el) => io.observe(el));
  }

  const tabs = document.querySelectorAll(".tabs button");
  const panes = document.querySelectorAll(".pane");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => {
        b.classList.remove("on");
        b.setAttribute("aria-selected", "false");
      });
      panes.forEach((p) => {
        p.classList.remove("on");
        p.hidden = true;
      });
      btn.classList.add("on");
      btn.setAttribute("aria-selected", "true");
      const pane = document.getElementById(btn.dataset.tab);
      if (pane) {
        pane.classList.add("on");
        pane.hidden = false;
      }
    });
  });

  document.querySelectorAll("nav .l a").forEach((a) => {
    a.addEventListener("click", () => {
      const nm = document.getElementById("nm");
      if (nm) nm.checked = false;
    });
  });
  /* light / dark theme toggle (initial theme is set by the inline <head> script) */
  const root = document.documentElement;
  const tt = document.getElementById("tt");
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  const stored = () => { try { return localStorage.getItem("mw-theme"); } catch (e) { return null; } };
  const apply = (mode) => {
    root.setAttribute("data-theme", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#F6F5EE" : "#0E0E10");
    if (tt) {
      const label = mode === "light" ? "Switch to dark mode" : "Switch to light mode";
      tt.setAttribute("aria-label", label);
      tt.setAttribute("title", label);
    }
  };
  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  if (tt) {
    tt.addEventListener("click", () => {
      const mode = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(mode);
      try { localStorage.setItem("mw-theme", mode); } catch (e) {}
      if (window.MW && window.MW.track) window.MW.track("theme_toggle", { mode });
    });
  }
  if (mq) {
    const onSys = (e) => { const s = stored(); if (s !== "light" && s !== "dark") apply(e.matches ? "light" : "dark"); };
    if (mq.addEventListener) mq.addEventListener("change", onSys); else if (mq.addListener) mq.addListener(onSys);
  }
})();
