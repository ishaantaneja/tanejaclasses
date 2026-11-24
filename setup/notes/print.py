"""Print the HTML from build.js to PDF with headless Chrome. Usage: python3 print.py <htmldir> <pdfdir>"""
import sys, pathlib
from playwright.sync_api import sync_playwright
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
FOOT = ('<div style="width:100%;margin:0 12mm;font-family:Inter,sans-serif;font-size:7.5pt;color:#5A5A55;'
        'display:flex;justify-content:space-between;border-top:2px solid #B6FF1A;padding-top:3px">'
        '<span><b style="color:#141414">Taneja Classes</b> · Maths coaching in Raja Park, Jaipur · All boards · '
        'WhatsApp +91 94612 59259 · ishaantaneja.github.io/tanejaclasses</span>'
        '<span style="white-space:nowrap">Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>')
dst.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page()
    for f in sorted(src.glob("*.html")):
        pg.goto(f.resolve().as_uri()); pg.wait_for_load_state("networkidle")
        pg.evaluate("document.fonts.ready")
        pg.pdf(path=str(dst / (f.stem + ".pdf")), format="A4", print_background=True, prefer_css_page_size=True,
               display_header_footer=True, header_template="<span></span>", footer_template=FOOT)
        print("pdf", f.stem)
    b.close()
