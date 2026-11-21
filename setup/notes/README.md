# Free notes PDFs (assets/notes/)

The 15 PDFs on /free-maths-notes/ are generated from `content.js` (Class 10, Class 12, JEE, IOQM), which also pulls in `content-primary.js` (Classes 1–5), `content-middle.js` (Classes 6, 7, 8, 9, 11) and `content-rmo.js` (RMO & INMO). After adding a pack, also add its card, pack option and download link to free-maths-notes/index.html.

    mkdir -p /tmp/notesbuild && cd /tmp/notesbuild && npm init -y && npm i katex@0.16
    cd <repo>/setup/notes
    NODE_PATH=/tmp/notesbuild/node_modules node build.js /tmp/notesbuild/out
    python3 print.py /tmp/notesbuild/out ../../assets/notes

`print.py` needs Python Playwright and Google Chrome at /usr/bin/google-chrome.
Fonts used: Inter and Bebas Neue (installed locally), KaTeX for the maths.
