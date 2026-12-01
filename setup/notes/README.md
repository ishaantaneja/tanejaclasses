# Free notes PDFs (assets/notes/)

The 10 PDFs on /free-maths-notes/ are generated from `content.js` (Class 10), which also pulls in `content-primary.js` (Classes 1–5) and `content-middle.js` (Classes 6, 7, 8 and 9). After adding a pack, also add its card, pack option and download link to free-maths-notes/index.html.

    mkdir -p /tmp/notesbuild && cd /tmp/notesbuild && npm init -y && npm i katex@0.16
    cd <repo>/setup/notes
    NODE_PATH=/tmp/notesbuild/node_modules node build.js /tmp/notesbuild/out
    python3 print.py /tmp/notesbuild/out ../../assets/notes

`print.py` needs Python Playwright and Google Chrome at /usr/bin/google-chrome.
Fonts used: Inter and Bebas Neue (installed locally), KaTeX for the maths.
