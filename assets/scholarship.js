/* Taneja Classes scholarship test registration. Needs assets/leads.js (MW.sendLead, MW.track, MW.phone). */
(() => {
  const D = document, MW = window.MW || {};
  const form = D.getElementById("st-form");
  if (!form) return;
  const err = D.getElementById("st-err");
  const track = MW.track || (() => {});
  let sent = false;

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
    if (!/^(?:[1-9]|1[0-2])$/.test(v.grade || "")) mark("grade", "Select the student's class.");
    if ((v.school || "").trim().length < 2) mark("school", "Enter the student's school.");
    if (!ph) mark("whatsapp", "Enter a valid 10-digit Indian mobile number (optional +91).");
    if ((v.city || "").trim().length < 2) mark("city", "Enter your area.");
    if (!v.source) mark("source", "Tell us how you heard about us.");
    if (bad.length) { err.textContent = "Please fix the highlighted fields."; err.hidden = false; form.elements[bad[0]].focus(); return; }
    err.hidden = true;
    sent = true;
    form.querySelector("button[type=submit]").disabled = true;

    const name = v.name.trim(), grade = v.grade;
    const lead = {
      type: "scholarship", name, grade, whatsapp: ph, city: v.city.trim(), source: v.source,
      message: "School: " + v.school.trim()
    };
    if (!v.website && MW.sendLead) MW.sendLead(lead);
    track("scholarship_register", { grade, source: v.source });
    track("form_submit", { form: "scholarship_register", grade, source: v.source });

    D.getElementById("st-d-name").textContent = name;
    D.getElementById("st-d-grade").textContent = grade;
    const msg = "Hi Taneja Classes! I've registered " + name + " (Class " + grade + ") for Scholarship Test #1 on Saturday 5 December. We'll walk in between 8 AM and 8 PM.";
    D.getElementById("st-wa").href = "https://wa.me/919461259259?text=" + encodeURIComponent(msg);
    D.getElementById("st-reg").hidden = true;
    const done = D.getElementById("st-done");
    done.hidden = false;
    const hd = D.querySelector(".top");
    const top = done.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    const h = done.querySelector("h2"); if (h) h.focus({ preventScroll: true });
  });
})();
