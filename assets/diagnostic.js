/* Taneja Classes free diagnostic test. Needs assets/diagnostic-bank.js and assets/leads.js. */
(() => {
  const D = document, BANK = window.MW_BANK, MW = window.MW || {};
  const app = D.getElementById("dt");
  if (!app || !BANK) return;
  const $ = (s, r) => (r || app).querySelector(s);
  const esc = MW.esc || ((s) => String(s));
  const track = MW.track || (() => {});
  const scr = { pick: $("#dt-pick"), intro: $("#dt-intro"), quiz: $("#dt-quiz"), gate: $("#dt-gate"), result: $("#dt-result") };
  let st = null, tick = null;

  const show = (name) => {
    Object.keys(scr).forEach((k) => { scr[k].hidden = k !== name; });
    D.body.classList.toggle("dt-busy", name === "quiz" || name === "gate");
    const hd = D.querySelector(".top");
    const top = app.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 12;
    if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    const h = scr[name].querySelector("h2, h3, .dt-q");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  };
  const fmt = (s) => { s = Math.max(0, s); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };

  /* band picker */
  const grid = $("#dt-bands");
  grid.innerHTML = Object.keys(BANK).map((k, i) => {
    const b = BANK[k];
    return '<button type="button" class="dt-band b' + (i % 3) + '" data-band="' + k + '"><span class="dt-bl">' + esc(b.label) +
      '</span><span class="dt-bm">' + b.questions.length + " questions · " + b.minutes + " min</span></button>";
  }).join("");
  grid.addEventListener("click", (e) => { const b = e.target.closest("[data-band]"); if (b) intro(b.dataset.band); });

  function intro(k) {
    const b = BANK[k]; st = { k, b, i: 0, ans: new Array(b.questions.length).fill(null), warned: false };
    $("#dt-i-title").textContent = b.label + " diagnostic test";
    $("#dt-i-blurb").textContent = b.blurb;
    $("#dt-i-n").textContent = b.questions.length;
    $("#dt-i-min").textContent = b.minutes;
    const topics = [...new Set(b.questions.map((q) => q.t))];
    $("#dt-i-topics").innerHTML = topics.map((t) => '<span class="dt-chip">' + esc(t) + "</span>").join("");
    show("intro");
  }
  $("#dt-back").addEventListener("click", () => show("pick"));
  $("#dt-start").addEventListener("click", () => {
    st.start = Date.now(); st.end = st.start + st.b.minutes * 60000;
    track("test_start", { band: st.b.label });
    clearInterval(tick); tick = setInterval(timer, 500); timer();
    render(); show("quiz");
  });

  function timer() {
    const left = Math.round((st.end - Date.now()) / 1000);
    const t = $("#dt-timer"); t.textContent = fmt(left);
    t.classList.toggle("low", left <= 120);
    if (left <= 0) finish(true);
  }

  function render() {
    const q = st.b.questions[st.i], n = st.b.questions.length;
    $("#dt-count").textContent = "Question " + (st.i + 1) + " of " + n;
    $("#dt-bar").style.width = ((st.i + 1) / n) * 100 + "%";
    $("#dt-topic").textContent = q.t;
    $("#dt-qtext").textContent = q.q;
    $("#dt-opts").innerHTML = q.o.map((o, j) =>
      '<button type="button" role="radio" class="dt-opt' + (st.ans[st.i] === j ? " on" : "") + '" aria-checked="' + (st.ans[st.i] === j) + '" data-j="' + j + '"><b>' + "ABCD"[j] + "</b><span>" + esc(o) + "</span></button>").join("");
    $("#dt-prev").disabled = st.i === 0;
    const last = st.i === n - 1;
    $("#dt-next").textContent = last ? "Finish test" : "Next";
    $("#dt-next").classList.toggle("fin", last);
    $("#dt-warn").hidden = true;
    const done = st.ans.filter((a) => a !== null).length;
    $("#dt-done").textContent = done + " answered";
  }
  $("#dt-opts").addEventListener("click", (e) => {
    const b = e.target.closest("[data-j]"); if (!b) return;
    st.ans[st.i] = +b.dataset.j; render();
  });
  $("#dt-prev").addEventListener("click", () => { if (st.i > 0) { st.i--; render(); } });
  $("#dt-next").addEventListener("click", () => {
    const n = st.b.questions.length;
    if (st.i < n - 1) { st.i++; render(); return; }
    const left = st.ans.filter((a) => a === null).length;
    if (left && !st.warned) {
      st.warned = true; const w = $("#dt-warn");
      w.textContent = left + (left === 1 ? " question is" : " questions are") + " unanswered. Tap Finish test again to submit anyway.";
      w.hidden = false; return;
    }
    finish(false);
  });

  function finish(timeUp) {
    if (st.finished) return;
    st.finished = true; clearInterval(tick);
    st.secs = Math.min(st.b.minutes * 60, Math.round((Date.now() - st.start) / 1000));
    const qs = st.b.questions;
    st.score = qs.reduce((s, q, i) => s + (st.ans[i] === q.a ? 1 : 0), 0);
    const per = {};
    qs.forEach((q, i) => { per[q.t] = per[q.t] || { r: 0, n: 0 }; per[q.t].n++; if (st.ans[i] === q.a) per[q.t].r++; });
    st.per = per;
    st.weak = Object.keys(per).filter((t) => per[t].r < per[t].n);
    track("test_finish", { band: st.b.label, answered: st.ans.filter((a) => a !== null).length, time_up: timeUp, seconds: st.secs });
    $("#dt-g-note").textContent = timeUp ? "Time's up! Your answers are saved." : "Nice work. Your score is ready.";
    const sel = $("#dt-gate select[name=grade]");
    sel.innerHTML = '<option value="">Select class</option>' + st.b.grades.map((g) => '<option value="' + esc(g) + '">Class ' + esc(g) + "</option>").join("");
    if (st.b.grades.length === 1) sel.value = st.b.grades[0];
    show("gate");
  }

  /* gate form */
  const form = $("#dt-form"), err = $("#dt-err");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form).entries());
    const ph = (MW.phone || (() => ""))(v.whatsapp);
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    form.querySelectorAll(".dt-fe").forEach((el) => (el.textContent = ""));
    const bad = [];
    const mark = (n, msg) => { const el = form.elements[n]; el.setAttribute("aria-invalid", "true"); const fe = el.parentNode.querySelector(".dt-fe"); if (fe) fe.textContent = msg; bad.push(n); };
    if ((v.name || "").trim().length < 2) mark("name", "Enter the student's name.");
    if (!v.grade) mark("grade", "Select the student's class.");
    if (!ph) mark("whatsapp", "Enter a valid 10-digit Indian mobile number (optional +91).");
    if ((v.city || "").trim().length < 2) mark("city", "Enter your city or area.");
    if (!v.source) mark("source", "Tell us how you heard about us.");
    if (bad.length) { err.textContent = "Please fix the highlighted fields."; err.hidden = false; form.elements[bad[0]].focus(); return; }
    err.hidden = true;
    const n = st.b.questions.length, name = v.name.trim();
    const lead = {
      type: "test", name, grade: v.grade, whatsapp: ph, city: v.city.trim(), source: v.source,
      score: st.score + "/" + n, weak_topics: st.weak.join("; "), message: st.b.label + " test, " + st.secs + "s"
    };
    if (!v.website && MW.sendLead) MW.sendLead(lead);
    track("form_submit", { form: "diagnostic_gate", band: st.b.label, source: v.source });
    result(name, v.grade);
  });

  function result(name, grade) {
    const n = st.b.questions.length, pct = Math.round((st.score / n) * 100);
    $("#dt-r-score").textContent = st.score + "/" + n;
    $("#dt-r-pct").textContent = pct + "%";
    $("#dt-r-band").textContent = st.b.label;
    $("#dt-r-name").textContent = name;
    const line = pct >= 85 ? "Brilliant. You have a strong base. Let's push you further."
      : pct >= 60 ? "Solid effort. A few topics need sharpening."
      : pct >= 35 ? "Good start. The topics below are where a coach makes the biggest difference."
      : "Every expert started somewhere. Let's build your basics step by step.";
    $("#dt-r-line").textContent = line;
    $("#dt-r-weak").innerHTML = st.weak.length
      ? st.weak.map((t) => '<span class="dt-chip weak">' + esc(t) + " <em>" + st.per[t].r + "/" + st.per[t].n + "</em></span>").join("")
      : '<span class="dt-chip good">No weak topics in this test. Impressive!</span>';
    const strong = Object.keys(st.per).filter((t) => st.weak.indexOf(t) < 0);
    $("#dt-r-strong").innerHTML = strong.length ? strong.map((t) => '<span class="dt-chip good">' + esc(t) + "</span>").join("") : '<span class="dt-chip">Keep going!</span>';
    const msg = "Hi Taneja Classes! I just took the free diagnostic test. Student: " + name + ", Class " + grade + ", score " + st.score + "/" + n + ". I'd like to book my 2 free demo classes.";
    $("#dt-wa").href = "https://wa.me/919461259259?text=" + encodeURIComponent(msg);
    $("#dt-review").innerHTML = st.b.questions.map((q, i) => {
      const ok = st.ans[i] === q.a, a = st.ans[i];
      return '<li class="' + (ok ? "ok" : "no") + '"><span class="dt-rt">' + esc(q.t) + "</span><p>" + esc(q.q) + "</p><p class=\"dt-ra\">" +
        (a === null ? "Not answered" : "Your answer: " + esc(q.o[a])) + (ok ? " ✓" : " · Correct: " + esc(q.o[q.a])) + "</p></li>";
    }).join("");
    show("result");
  }
  $("#dt-again").addEventListener("click", () => { form.reset(); show("pick"); });

  /* deep link: ?band=c910 */
  const pre = new URLSearchParams(location.search).get("band");
  if (pre && BANK[pre]) intro(pre);
})();
