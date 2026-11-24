/* Taneja Classes: lead capture + analytics. One file, loaded on every page.
   SETUP (see setup/SETUP.md): paste your IDs / URL into the three constants below. */
const LEADS_ENDPOINT = "https://script.google.com/macros/s/AKfycbziengdPzSIEGN3oqzUaJaqRgYwCAthhogjBUlc-Nsmcz_Xj9YXN1suVqNTuH29XseL/exec";            // Google Apps Script web app URL (…/exec). Empty = leads are not sent anywhere.
const GA4_ID = "G-9YBXJ2QXWZ";        // Google Analytics 4 Measurement ID
const CLARITY_ID = "CLARITY_ID";      // Microsoft Clarity project ID

(() => {
  const W = window, D = document;
  const MW = (W.MW = W.MW || {});
  W.mwEvents = W.mwEvents || [];
  const ss = (() => { try { return W.sessionStorage; } catch (e) { return null; } })();

  /* ---------- analytics: load only when real IDs are set ---------- */
  const gaOn = /^G-[A-Z0-9]{4,}$/.test(GA4_ID) && GA4_ID !== "G-XXXXXXXXXX";
  const clOn = /^[a-z0-9]{6,}$/i.test(CLARITY_ID) && CLARITY_ID !== "CLARITY_ID";
  if (gaOn) {
    const s = D.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    D.head.appendChild(s);
    W.dataLayer = W.dataLayer || [];
    W.gtag = function () { W.dataLayer.push(arguments); };
    W.gtag("js", new Date());
    W.gtag("config", GA4_ID);
  }
  if (clOn) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(W, D, "clarity", "script", CLARITY_ID);
  }
  MW.track = (name, params) => {
    const p = Object.assign({ page_path: location.pathname }, params || {});
    W.mwEvents.push({ name, params: p });
    try { if (gaOn && W.gtag) W.gtag("event", name, p); } catch (e) {}
    try { if (clOn && W.clarity) W.clarity("event", name); } catch (e) {}
  };

  /* ---------- UTM + referrer capture (first landing in this session) ---------- */
  const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  try {
    const qs = new URLSearchParams(location.search);
    const found = {};
    UTM.forEach((k) => { const v = qs.get(k); if (v) found[k] = v.slice(0, 120); });
    if (ss) {
      if (Object.keys(found).length) ss.setItem("mw_utm", JSON.stringify(found));
      if (!ss.getItem("mw_ref")) ss.setItem("mw_ref", (D.referrer || "direct").slice(0, 300));
      if (!ss.getItem("mw_landing")) ss.setItem("mw_landing", location.pathname);
    }
  } catch (e) {}
  MW.utm = () => { try { return JSON.parse((ss && ss.getItem("mw_utm")) || "{}"); } catch (e) { return {}; } };

  /* ---------- helpers ---------- */
  // Indian mobile: optional +91 / 91 / 0, then 10 digits starting 6–9. Returns "+91XXXXXXXXXX" or "".
  MW.phone = (raw) => {
    const d = String(raw || "").replace(/[\s\-().]/g, "");
    const m = d.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
    return m ? "+91" + m[1] : "";
  };

  /* ---------- lead submit: form-encoded POST, no-cors ---------- */
  MW.sendLead = (fields) => {
    const u = MW.utm();
    const row = {
      timestamp: new Date().toISOString(),
      type: "", name: "", grade: "", whatsapp: "", city: "", source: "",
      score: "", weak_topics: "", message: "",
      page: location.pathname,
      utm_source: u.utm_source || "", utm_medium: u.utm_medium || "", utm_campaign: u.utm_campaign || "",
      utm_term: u.utm_term || "", utm_content: u.utm_content || "",
      referrer: (ss && ss.getItem("mw_ref")) || D.referrer || "direct",
      landing_page: (ss && ss.getItem("mw_landing")) || location.pathname
    };
    Object.assign(row, fields || {});
    MW.lastLead = row;
    if (!LEADS_ENDPOINT) return Promise.resolve({ sent: false, reason: "no-endpoint" });
    const body = new URLSearchParams();
    Object.keys(row).forEach((k) => body.append(k, String(row[k] == null ? "" : row[k]).slice(0, 1000)));
    return fetch(LEADS_ENDPOINT, { method: "POST", mode: "no-cors", body, keepalive: true })
      .then(() => ({ sent: true }))
      .catch((err) => ({ sent: false, reason: String(err) }));
  };
  MW.endpointSet = () => !!LEADS_ENDPOINT;

  /* ---------- click events ---------- */
  D.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const text = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 60);
    if (/wa\.me\//.test(href)) {
      MW.track("whatsapp_click", { link_text: text });
      if (/demo/i.test(text) || a.classList.contains("demo") || a.dataset.ev === "demo") MW.track("demo_click", { link_text: text });
    } else if (/^tel:/.test(href)) {
      MW.track("call_click", { link_text: text });
    } else if (a.hasAttribute("download") || /\.(pdf|docx?|xlsx?|pptx?|zip)(\?|#|$)/i.test(href)) {
      MW.track("file_download", { file_url: href, link_text: text });
    } else if (a.classList.contains("nt-float") || a.classList.contains("nav-notes") || a.classList.contains("nt-strip")) {
      MW.track("notes_click", { link_text: text, placement: a.className });
    } else if (a.classList.contains("ft-float") || a.dataset.ev === "free_test") {
      MW.track("free_test_click", { link_text: text });
    }
  }, true);

  /* ---------- Reach out: on-site form (adds "How did you hear about us?") ---------- */
  const GFORM = "https://docs.google.com/forms/d/e/1FAIpQLScA9elQnKEQC1MYClhgSs9lyoP5xDvq6KMOad0sxB_Rs0lwLQ/viewform";
  const SOURCES = ["Google search", "Google Maps", "Instagram", "YouTube", "WhatsApp", "Pamphlet/QR", "Friend", "Other"];
  MW.SOURCES = SOURCES;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  MW.esc = esc;
  const reach = D.getElementById("reach");
  if (reach && W.HTMLDialogElement) {
    let dlg;
    const build = () => {
      dlg = D.createElement("dialog");
      dlg.className = "mw-modal";
      dlg.setAttribute("aria-labelledby", "ro-h");
      const grades = ["1","2","3","4","5","6","7","8","9","10","11","12","12 (passed)"];
      dlg.innerHTML =
        '<form class="mw-form" novalidate>' +
        '<button type="button" class="mw-x" aria-label="Close">×</button>' +
        '<div class="eyebrow">Reach out</div><h2 id="ro-h">Talk to Taneja Classes</h2>' +
        '<p class="mw-sub">Leave your details and we will get back to you on WhatsApp.</p>' +
        '<label>Your name<input name="name" autocomplete="name" maxlength="80" required></label>' +
        '<label>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="98765 43210" maxlength="16" required></label>' +
        '<label>Student class<select name="grade" required><option value="">Select class</option>' + grades.map((g) => '<option value="' + g + '">Class ' + g + "</option>").join("") + "</select></label>" +
        '<label>City / area<input name="city" autocomplete="address-level2" placeholder="e.g. Raja Park, Jaipur" maxlength="80" required></label>' +
        '<label>How did you hear about us?<select name="source" required><option value="">Select one</option>' + SOURCES.map((s) => '<option>' + s + "</option>").join("") + "</select></label>" +
        '<label>Message<textarea name="message" rows="3" maxlength="800" placeholder="Batches, free demos, the scholarship test, anything" required></textarea></label>' +
        '<input class="mw-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="mw-err" role="alert" hidden></p>' +
        '<button class="btn" type="submit">Send</button>' +
        '<p class="mw-fine">We use these details only to reply to you about Taneja Classes classes.</p>' +
        "</form>" +
        '<div class="mw-done" hidden><div class="eyebrow">Sent</div><h2>Thanks! We will be in touch</h2><p class="mw-sub">Want a faster answer? Message us on WhatsApp.</p><a class="btn wa" target="_blank" rel="noopener" href="#">Chat on WhatsApp</a></div>';
      D.body.appendChild(dlg);
      const f = dlg.querySelector("form"), err = dlg.querySelector(".mw-err");
      dlg.querySelector(".mw-x").addEventListener("click", () => dlg.close());
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(f).entries());
        const ph = MW.phone(v.whatsapp);
        const bad = [];
        f.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
        const mark = (n, msg) => { f.elements[n].setAttribute("aria-invalid", "true"); bad.push(msg); };
        if ((v.name || "").trim().length < 2) mark("name", "your name");
        if (!ph) mark("whatsapp", "a valid 10-digit Indian mobile number");
        if (!v.grade) mark("grade", "the student's class");
        if ((v.city || "").trim().length < 2) mark("city", "your city or area");
        if (!v.source) mark("source", "how you heard about us");
        if ((v.message || "").trim().length < 2) mark("message", "a short message");
        if (bad.length) { err.textContent = "Please add " + bad.join(", ") + "."; err.hidden = false; f.querySelector("[aria-invalid]").focus(); return; }
        err.hidden = true;
        if (v.website) { dlg.close(); return; }
        const lead = { type: "contact", name: v.name.trim(), grade: v.grade, whatsapp: ph, city: v.city.trim(), source: v.source, message: v.message.trim() };
        MW.track("form_submit", { form: "reach_out", source: v.source });
        const msg = "Hi Taneja Classes! I'm " + lead.name + " (Class " + lead.grade + "). " + lead.message;
        dlg.querySelector(".mw-done a").href = "https://wa.me/919461259259?text=" + encodeURIComponent(msg);
        if (MW.endpointSet()) {
          MW.sendLead(lead);
        } else {
          // No Sheet yet: hand the details to the existing Google Form, prefilled, so nothing is lost.
          const full = lead.message + "\n\nCity/area: " + lead.city + "\nHow did you hear about us: " + lead.source;
          const url = GFORM + "?usp=pp_url&entry.1598187973=" + encodeURIComponent(lead.name) + "&entry.994190420=" + encodeURIComponent(ph) +
            "&entry.85183203=" + encodeURIComponent("Class " + lead.grade) + "&entry.977858458=" + encodeURIComponent(full);
          MW.lastFormUrl = url;
          W.open(url, "_blank", "noopener");
          dlg.querySelector(".mw-done h2").textContent = "Almost done";
          dlg.querySelector(".mw-done .mw-sub").textContent = "We opened our Google Form with your details filled in. Tap Submit there to send it, or message us on WhatsApp.";
        }
        f.hidden = true; dlg.querySelector(".mw-done").hidden = false;
      });
    };
    reach.addEventListener("click", (e) => {
      e.preventDefault();
      if (!dlg) build();
      MW.track("contact_open", {});
      dlg.showModal();
      const first = dlg.querySelector("input[name=name]"); if (first) first.focus();
    });
  }
})();
