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
})();
