"""Puts the whole project into one HTML file that needs nothing beside it:  python tools/one-file.py  ->  study-desk.html
With --phone it leaves out Python and the voices, so the file is small enough for a phone:  ->  study-desk-phone.html"""
import base64, re, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
b64 = lambda p: base64.b64encode((root / p).read_bytes()).decode()
css = re.sub(r"url\(\.\./(fonts/[\w.-]+)\)", lambda m: f"url(data:font/woff2;base64,{b64(m[1])})", (root / "css/style.css").read_text("utf-8"))

def script(m):
    text = (root / m[1]).read_text("utf-8")
    if re.search(r"<!--|</?script", text, re.I):          # such text would confuse the page, so pack it
        return f'<script src="data:text/javascript;charset=utf-8;base64,{b64(m[1])}"></script>'
    return f"<script>\n{text}\n</script>"

html = (root / "index.html").read_text("utf-8")
phone = "--phone" in sys.argv
html = re.sub(r'<link rel="manifest"[^\n]*', lambda m: f'<link rel="icon" href="data:image/png;base64,{b64("icons/icon-192.png")}">', html)
html = html.replace('<link rel="stylesheet" href="css/style.css">', f"<style>\n{css}\n</style>")
html = re.sub(r'<script src="([\w/.-]+)"></script>', script, html)
# Python, SQLite and the voices wait in blocks that the browser does not run until they are needed (see addScript in js/run.js)
later = [p.relative_to(root).as_posix() for p in [*sorted((root / "python").glob("*.js")), root / "lib/sql-asm.js", *sorted((root / "voice").glob("*.js")), *sorted((root / "read").glob("*.js")), *sorted((root / "rlang").glob("*.js")), *sorted((root / "llm").glob("*.js"))] if not phone or p.name == "sql-asm.js"]
packs = "\n".join(f'<script type="text/plain" data-file="{p}">{b64(p)}</script>' if p.startswith("lib/") or p.endswith("/index.js")
                  else f'<script type="text/plain" data-file="{p}" data-raw>{(root / p).read_text("utf-8")}</script>' for p in later)
html = html.replace("</body>", packs + "\n</body>")
if phone:
    html = html.replace("<body", "<script>window.PHONE = 1</script>\n<body", 1)
out = root.parent / ("study-desk-phone.html" if phone else "study-desk.html")
out.write_text(html, "utf-8", newline="\n")
print(out, f"{out.stat().st_size / 1e6:.0f} MB")
