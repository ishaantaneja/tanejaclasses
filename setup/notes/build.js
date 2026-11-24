/* Renders content.js to printable HTML (one file per pack) with KaTeX.
   Usage: NODE_PATH=<dir with katex> node build.js <outdir> ; then print.py turns the HTML into PDFs. */
const fs = require("fs"), path = require("path");
const katex = require("katex");
const packs = require("./content.js");
const out = process.argv[2] || "out";
fs.mkdirSync(out, { recursive: true });
const katexCss = require.resolve("katex/dist/katex.min.css");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tex = (s) => {
  // $$..$$ display, $..$ inline; everything else is escaped text
  return s.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map((part) => {
    if (/^\$\$/.test(part)) return katex.renderToString(part.slice(2, -2), { displayMode: true, throwOnError: true, strict: "ignore" });
    if (/^\$/.test(part)) return katex.renderToString(part.slice(1, -1), { throwOnError: true, strict: "ignore" });
    return esc(part).replace(/\n/g, "<br>");
  }).join("");
};
const css = `
@page{size:A4;margin:14mm 12mm 16mm}
*{box-sizing:border-box}
body{font-family:Inter,"Noto Sans",sans-serif;color:#141414;font-size:10pt;line-height:1.38;margin:0}
.hd{background:#0E0E10;color:#F3F3EE;border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:14px;border-bottom:5px solid #B6FF1A}
.hd .tc{flex:0 0 54px;height:54px;border-radius:12px;background:#B6FF1A;color:#0E0E10;font-family:"Bebas Neue",sans-serif;font-size:30pt;line-height:1;display:flex;align-items:center;justify-content:center;padding-top:3px;box-sizing:border-box;box-shadow:3px 3px 0 #FF3D8A}
.hd .bn{font-family:"Bebas Neue",sans-serif;font-size:15pt;letter-spacing:.12em;color:#B6FF1A;line-height:1}
.hd h1{font-family:"Bebas Neue",sans-serif;font-weight:400;font-size:28pt;letter-spacing:.03em;margin:2px 0 0;line-height:1}
.hd p{margin:3px 0 0;font-size:9pt;color:#C8C8C0}
.note{margin:10px 0 0;padding:8px 12px;border-left:5px solid #B6FF1A;background:#F4FBE3;font-size:9pt}
.cols{column-count:2;column-gap:9mm;margin-top:10px}
.sec{break-inside:auto;margin:0 0 9px}
h2{font-family:"Bebas Neue",sans-serif;font-weight:400;font-size:15pt;letter-spacing:.04em;margin:0 0 4px;display:inline-block;background:#B6FF1A;color:#0E0E10;padding:1px 8px 0;border-radius:3px;box-shadow:2px 2px 0 #FF3D8A;break-after:avoid}
.keep{break-inside:avoid}
.it{break-inside:avoid;padding:4px 0;border-bottom:1px solid #E4E2D8}
.it .l{font-weight:700;font-size:9pt;color:#2B2B2B}
.it .b{margin-top:1px}
.ck .it{padding-left:17px;position:relative}
.ck .it:before{content:"";position:absolute;left:0;top:6px;width:10px;height:10px;border:1.6px solid #0E0E10;border-radius:2px}
table{border-collapse:collapse;width:100%;font-size:9pt;margin:4px 0 2px;break-inside:avoid}
th{background:#0E0E10;color:#B6FF1A;font-weight:600;text-align:left;padding:4px 5px}
td{border-bottom:1px solid #E4E2D8;padding:4px 5px;vertical-align:middle}
.wide{margin:6px 0 12px}.wide table{font-size:9.5pt}
.katex{font-size:1.05em}
`;
for (const p of packs) {
  let body = "", run = "";
  const ck = p.check ? " ck" : "";
  const flush = () => { if (run) body += `<div class="cols${ck}">${run}</div>`; run = ""; };
  for (const s of p.sections) {
    const wide = !!(s.table && s.table.head.length > 3);
    let h = `<div class="sec${wide ? " wide" : ""}">` + (s.h ? `<h2>${esc(s.h)}</h2>` : "");
    if (s.table) {
      h += "<table><thead><tr>" + s.table.head.map((c) => `<th>${tex(c)}</th>`).join("") + "</tr></thead><tbody>" +
        s.table.rows.map((r) => "<tr>" + r.map((c) => `<td>${tex(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table>";
    }
    if (s.items) {
      const its = s.items.map(([l, b]) => `<div class="it">${l ? `<div class="l">${tex(l)}</div>` : ""}<div class="b">${tex(b)}</div></div>`);
      // keep the heading with its first item
      if (s.h && !s.table) { h = h.replace(`<h2>`, `<div class="keep"><h2>`) + its.shift() + "</div>"; }
      h += its.join("");
    }
    h += "</div>";
    if (wide) { flush(); body += h; } else run += h;
  }
  flush();
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(p.title)} | Taneja Classes</title>
<link rel="stylesheet" href="file://${katexCss}"><style>${css}</style></head><body>
<div class="hd"><div class="tc">TC</div><div><div class="bn">Taneja Classes · Free notes</div><h1>${esc(p.title)}</h1><p>${esc(p.sub)}</p></div></div>
${p.note ? `<p class="note">${tex(p.note)}</p>` : ""}
${body}
</body></html>`;
  fs.writeFileSync(path.join(out, p.slug + ".html"), html);
  console.log("wrote", p.slug);
}
