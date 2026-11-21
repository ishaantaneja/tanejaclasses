/* Math Wrath pop-up: free Diagnostic Test + Scholarship Test #1 (walk in, Sat 5 Dec 2026).
   Desktop: exit intent (pointer leaves the top of the window). Touch: after ~30 s. Once per session. */
(() => {
  const W = window, D = document;
  if (!W.HTMLDialogElement) return;
  const path = location.pathname;
  if (/free-maths-diagnostic-test|scholarship-test/.test(path)) return;
  const KEY = "mw_pop_seen";
  const ss = (() => { try { return W.sessionStorage; } catch (e) { return null; } })();
  if (ss && ss.getItem(KEY)) return;
  const track = (n, p) => { try { if (W.MW && W.MW.track) W.MW.track(n, p || {}); } catch (e) {} };
  const ic = D.querySelector('link[rel="icon"]');
  const base = ic ? ic.getAttribute("href").replace(/assets\/favicon-32\.png$/, "") : "";
  const coarse = W.matchMedia && (W.matchMedia("(hover: none)").matches || W.matchMedia("(pointer: coarse)").matches);
  let shown = false, timer = 0;

  const busy = () => {
    const a = D.activeElement;
    if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return true;
    if (D.querySelector("dialog[open]")) return true;
    if (D.body.classList.contains("dt-busy")) return true;
    return false;
  };

  const show = (trigger) => {
    if (shown) return;
    if (busy()) { if (coarse) { clearTimeout(timer); timer = setTimeout(() => show(trigger), 10000); } return; }
    shown = true;
    if (ss) try { ss.setItem(KEY, "1"); } catch (e) {}
    D.removeEventListener("mouseout", onOut);
    const dlg = D.createElement("dialog");
    dlg.className = "mw-modal mw-pop";
    dlg.setAttribute("aria-labelledby", "pop-h");
    dlg.innerHTML =
      '<button type="button" class="mw-pop-x" aria-label="Close">×</button>' +
      '<div class="eyebrow">Free for every student</div>' +
      '<h2 id="pop-h">How strong is your maths, really?</h2>' +
      '<p class="mw-sub">Take the free Math Wrath Diagnostic Test: 15–20 minutes, Class 1–12, IIT JEE and Olympiad, any board. You get your score and the exact topics to work on.</p>' +
      '<a class="btn" data-pop="diagnostic" href="' + base + 'free-maths-diagnostic-test/">Take the Diagnostic Test</a>' +
      '<div class="mw-pop-st">' +
        '<span class="st-pill">Scholarship Test #1</span>' +
        '<p><strong>Walk in on Saturday 5 December 2026, 8 AM–8 PM</strong> at our Raja Park centre. Score 96% or more for a free first month, or 60% and above for 15–70% off. Offline batches only, first month only.</p>' +
        '<a class="btn alt" data-pop="scholarship" href="' + base + 'scholarship-test/">Register free</a>' +
      '</div>' +
      '<button type="button" class="mw-pop-no">No thanks</button>';
    D.body.appendChild(dlg);
    const close = (how) => { if (dlg.open) { dlg.close(); track("popup_close", { how }); } };
    dlg.querySelector(".mw-pop-x").addEventListener("click", () => close("x"));
    dlg.querySelector(".mw-pop-no").addEventListener("click", () => close("no_thanks"));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close("backdrop"); });
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); close("esc"); });
    dlg.querySelectorAll("a[data-pop]").forEach((a) => a.addEventListener("click", () => track("popup_click", { target: a.dataset.pop, trigger })));
    dlg.addEventListener("close", () => dlg.remove());
    dlg.showModal();
    dlg.querySelector(".mw-pop-x").focus();
    track("popup_open", { trigger });
  };

  const armedAt = Date.now() + 4000; // ignore exits in the first few seconds
  const onOut = (e) => {
    if (e.relatedTarget || e.toElement) return;
    if (e.clientY > 8) return;
    if (Date.now() < armedAt) return;
    show("exit_intent");
  };
  if (coarse) timer = setTimeout(() => show("timer"), 30000);
  else D.addEventListener("mouseout", onOut);
  W.MWPopup = { show };
})();
