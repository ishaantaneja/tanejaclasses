/* Taneja Classes pop-up: free Diagnostic Test and free notes.
   Shows once per browser session (sessionStorage), on every new visit: after ~25 s on any device,
   or earlier on desktop when the pointer leaves the top of the window. Not shown on the notes page.
   On the diagnostic page that page's own offer is left out. */
(() => {
  const W = window, D = document;
  if (!W.HTMLDialogElement) return;
  const path = location.pathname;
  if (/free-maths-notes/.test(path)) return;
  const onDiag = /free-maths-diagnostic-test/.test(path);
  const KEY = "mw_pop_seen";
  const ss = (() => { try { return W.sessionStorage; } catch (e) { return null; } })();
  if (ss && ss.getItem(KEY)) return;
  const track = (n, p) => { try { if (W.MW && W.MW.track) W.MW.track(n, p || {}); } catch (e) {} };
  const ic = D.querySelector('link[rel="icon"]');
  const base = ic ? ic.getAttribute("href").replace(/assets\/favicon-32\.png$/, "") : "";
  const coarse = W.matchMedia && (W.matchMedia("(hover: none)").matches || W.matchMedia("(pointer: coarse)").matches);
  const DELAY = 25000;
  let shown = false, timer = 0;

  const busy = () => {
    const a = D.activeElement;
    if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return true;
    if (D.querySelector("dialog[open]")) return true;
    if (D.body.classList.contains("dt-busy")) return true; // diagnostic test in progress
    return false;
  };

  const opt = (key, title, text, btn, href, cls) =>
    '<div class="mw-pop-o"><h3>' + title + '</h3><p>' + text + '</p>' +
    '<a class="btn' + (cls ? " " + cls : "") + '" data-pop="' + key + '" href="' + base + href + '">' + btn + '</a></div>';

  const show = (trigger) => {
    if (shown) return;
    if (busy()) { clearTimeout(timer); timer = setTimeout(() => show(trigger), 10000); return; }
    shown = true;
    clearTimeout(timer);
    if (ss) try { ss.setItem(KEY, "1"); } catch (e) {}
    D.removeEventListener("mouseout", onOut);
    const opts = [];
    if (!onDiag) opts.push(opt("diagnostic", "Free Diagnostic Test",
      "15–20 minutes, Class 1 to 10, any school board. Get your score and the topics to work on.",
      "Take the Diagnostic Test", "free-maths-diagnostic-test/"));
    opts.push(opt("notes", "Free Notes <span class=\"nw\">NEW</span>",
      "Free maths notes for Class 1 to 10. Printable PDFs for any school board.",
      "Get the free notes", "free-maths-notes/", "cy"));
    const dlg = D.createElement("dialog");
    dlg.className = "mw-modal mw-pop";
    dlg.setAttribute("aria-labelledby", "pop-h");
    dlg.innerHTML =
      '<button type="button" class="mw-pop-x" aria-label="Close">×</button>' +
      '<div class="eyebrow">Free for every student</div>' +
      '<h2 id="pop-h">Pick your free start</h2>' +
      opts.join("") +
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
  timer = setTimeout(() => show("timer"), DELAY);
  if (!coarse) D.addEventListener("mouseout", onOut);
  W.MWPopup = { show };
})();
