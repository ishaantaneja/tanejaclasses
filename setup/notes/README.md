# Free notes PDFs (assets/notes/)

The four PDFs on /free-maths-notes/ are generated from `content.js`.

    mkdir -p /tmp/notesbuild && cd /tmp/notesbuild && npm init -y && npm i katex@0.16
    cd <repo>/setup/notes
    NODE_PATH=/tmp/notesbuild/node_modules node build.js /tmp/notesbuild/out
    python3 print.py /tmp/notesbuild/out ../../assets/notes

`print.py` needs Python Playwright and Google Chrome at /usr/bin/google-chrome.
Fonts used: Inter and Bebas Neue (installed locally), KaTeX for the maths.
