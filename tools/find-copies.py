"""Did somebody copy the desk?  python tools/find-copies.py FOLDER_OR_FILE

Compares the sentences of your lessons with another project (a downloaded folder, a saved web page, a text file) and says
how many of them are in there, word for word. A few hits can be chance. Hundreds are a copy. Keep the report."""
import re, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
if len(sys.argv) < 2: sys.exit(__doc__)
clean = lambda t: re.sub(r"[^a-z0-9]+", " ", t.lower()).strip()
def sentences(text):
    for s in re.split(r"(?<=[.!?])\s+|\n|\|", text):
        c = clean(re.sub(r"^[>&%!?@*iswucdmqayn=+-] ", "", s))
        if len(c) > 45 and not re.match(r"\s*(from|import) |.*[=(\[{].*[)\]};]\s*$", s): yield c, s.strip()   # sentences only, no code
mine = {}
for f in (f for f in root.glob("content/*.js") if not f.name.startswith("walks")):
    for c, s in sentences(f.read_text("utf-8")): mine.setdefault(c, (f.name, s))
other = Path(sys.argv[1])
hits, names = {}, 0
for f in [other] if other.is_file() else [p for p in other.rglob("*") if p.suffix.lower() in {".js", ".ts", ".jsx", ".tsx", ".html", ".htm", ".json", ".md", ".txt", ".py", ".ipynb", ".csv"}]:
    t = f.read_text("utf-8", errors="ignore"); names += t.count("Abhirami Kathirvel"); flat = clean(t)
    for c in mine:
        if c not in hits and c in flat: hits[c] = f
print(f"{len(hits)} of {len(mine)} of your sentences are in {other}")
print("Your name appears", names, "times there")
for c, f in list(hits.items())[:15]: print(f"  {mine[c][0]}: {mine[c][1][:90]}\n      in {f}")
