#!/usr/bin/env python3
"""Build the SMM Reading Map: an index page, five module start pages, and one page per topic.
Usage:
  python3 build.py                 reads src/, writes dist/ (index without a document skeleton, for a claude.ai artifact)
  python3 build.py OUTDIR --full   writes OUTDIR/ with complete pages, for GitHub Pages or any web host"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
args = [a for a in sys.argv[1:] if not a.startswith("--")]
FULL = "--full" in sys.argv
SRC = ROOT / "src"
DIST = pathlib.Path(args[0]).resolve() if args else ROOT / "dist"
DIST.mkdir(parents=True, exist_ok=True)

css = (SRC / "site.css").read_text()
shared = [(SRC / n).read_text() for n in ("catalog.js", "pyq.js", "common.js")]
topic_js = (SRC / "topic.js").read_text()
module_js = (SRC / "module.js").read_text()
hub_js = (SRC / "hub.js").read_text()

# Editorial Mono type: Instrument Serif for display, Inter for everything else.
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif'
         '&family=Inter:wght@300;400;500;600&display=swap">')
EXTRA_CSS = "[hidden]{display:none!important}"

def safe_script(s):
    return s.replace("</script", "<\\/script")

def scripts(*parts):
    return "\n".join(f"<script>\n{safe_script(p)}\n</script>" for p in list(shared) + list(parts))

def page(title, body_scripts, html_class="", skeleton=True):
    head = f'<title>{title}</title>\n{FONTS}\n<style>\n{css}\n{EXTRA_CSS}\n</style>'
    body = f'<div id="app"></div>\n{body_scripts}\n'
    if not skeleton:
        return head + "\n" + body
    cls = f' class="{html_class}"' if html_class else ""
    return (f'<!doctype html>\n<html lang="en"{cls}>\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            f'{head}\n</head>\n<body>\n{body}</body>\n</html>\n')

# index (no skeleton in artifact mode: the artifact host wraps it)
(DIST / "index.html").write_text(page("SMM Reading Map", scripts(hub_js), "home", skeleton=FULL))

# module start pages
cat = (SRC / "catalog.js").read_text()
mods = re.findall(r'\{id:"(m\d)",n:(\d),title:"([^"]+)"', cat)
for mid, n, title in mods:
    (DIST / f"{mid}.html").write_text(page(f"Module {n} · SMM Reading Map", scripts(f'window.MODPAGE="{mid}";', module_js), mid))

# topic pages
made = []
for f in sorted((SRC / "topics").glob("*.js")):
    data = f.read_text()
    m = re.search(r'module:"(m\d)"', data)
    t = re.search(r'title:"([^"]+)"', data)
    fileattr = re.search(r'file:"([^"]+)"', data)
    if not (m and t and fileattr):
        sys.exit(f"missing module/title/file in {f.name}")
    (DIST / fileattr.group(1)).write_text(page(f"{t.group(1)} · SMM Reading Map", scripts(data, topic_js), m.group(1)))
    made.append(fileattr.group(1))
print("built index.html,", ", ".join(f"{m}.html" for m, _, _ in mods), "+", ", ".join(made))
