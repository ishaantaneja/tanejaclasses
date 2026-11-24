/* Taneja Classes free notes: short lead form, then the PDF downloads. Needs assets/leads.js (MW.sendLead, MW.track, MW.phone). */
(() => {
  const D = document, MW = window.MW || {};
  const form = D.getElementById("nt-form");
  if (!form) return;
  const err = D.getElementById("nt-err");
  const track = MW.track || (() => {});
  const NAMES = {}; // pack key -> name, from the select
  Array.from(form.elements.pack.options).forEach((o) => { if (o.value) NAMES[o.value] = o.textContent; });
  let sent = false;

  // choosing a class picks that class's pack, unless the visitor has already picked a pack themselves
  let packTouched = false;
  form.elements.pack.addEventListener("change", () => { packTouched = true; }); // setting .value in code fires no change event
  form.elements.grade.addEventListener("change", () => {
    const k = "class-" + form.elements.grade.value;
    if (!packTouched && NAMES[k]) form.elements.pack.value = k;
  });

  const reveal = (pack) => {
    const done = D.getElementById("nt-done");
    D.getElementById("nt-reg").hidden = true;
    done.hidden = false;
    const list = done.querySelector(".nt-dl");
    list.querySelectorAll("li").forEach((li) => li.classList.toggle("pick", li.dataset.pack === pack));
    const first = list.querySelector('li[data-pack="' + pack + '"]');
    if (first) list.prepend(first);
    if (pack === "all") D.getElementById("nt-msg").textContent = "Tap each pack below to download it.";
    const hd = D.querySelector(".top");
    const top = done.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    const h = done.querySelector("h2"); if (h) h.focus({ preventScroll: true });
    return first ? first.querySelector("a") : null;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (sent) return;
    const v = Object.fromEntries(new FormData(form).entries());
    const ph = (MW.phone || (() => ""))(v.whatsapp);
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    form.querySelectorAll(".dt-fe").forEach((el) => (el.textContent = ""));
    const bad = [];
    const mark = (n, msg) => { const el = form.elements[n]; el.setAttribute("aria-invalid", "true"); const fe = el.parentNode.querySelector(".dt-fe"); if (fe) fe.textContent = msg; bad.push(n); };
    if ((v.name || "").trim().length < 2) mark("name", "Enter the student's name.");
    if (!ph) mark("whatsapp", "Enter a valid 10-digit Indian mobile number (optional +91).");
    if (!/^(?:[1-9]|1[0-2])$/.test(v.grade || "")) mark("grade", "Select the student's class.");
    if (!NAMES[v.pack]) mark("pack", "Pick a pack.");
    if (bad.length) { err.textContent = "Please fix the highlighted fields."; err.hidden = false; form.elements[bad[0]].focus(); return; }
    err.hidden = true;
    sent = true;
    form.querySelector("button[type=submit]").disabled = true;

    const packName = NAMES[v.pack];
    if (!v.website && MW.sendLead) {
      MW.sendLead({ type: "notes", name: v.name.trim(), grade: v.grade, whatsapp: ph, source: "notes", message: "Pack: " + packName });
    }
    track("form_submit", { form: "notes", grade: v.grade, pack: v.pack });
    const a = reveal(v.pack);
    if (a && v.pack !== "all") {
      // start the chosen download with a detached link (so the page-wide click tracker doesn't double count)
      const href = a.getAttribute("href");
      track("file_download", { file_url: href, link_text: packName, pack: v.pack });
      const dl = D.createElement("a");
      dl.href = href; dl.setAttribute("download", "");
      setTimeout(() => dl.click(), 400);
    }
  });
})();
