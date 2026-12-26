"""Your proof of origin:  python tools/seal.py

Stamps your name into the first line of every file you wrote, and writes SEAL.json: a fingerprint (SHA-256) of each file
and one for the whole project. Commit it to GitHub, or mail it to yourself. If somebody copies the project later, the date
of that commit shows that you had exactly these files earlier. Run it again after changes.

  python tools/seal.py --check   compares the files with the last seal"""
import datetime, hashlib, json, re, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
name, year = re.search(r"name:'(.+?)'", (root / "js/owner.js").read_text("utf-8"))[1], re.search(r"year:(\d+)", (root / "js/owner.js").read_text("utf-8"))[1]
line = f"/* (c) {year} {name}. Study desk. All rights reserved, see LICENSE. */\n"
own = sorted([*root.glob("content/*.js"), *root.glob("js/*.js"), *root.glob("css/*.css")])
check = "--check" in sys.argv
if not check:
    for f in own:
        t = re.sub(r"\A/\* \(c\) [^\n]*\n", "", f.read_text("utf-8"))
        f.write_text(line + t, "utf-8", newline="\n")
files = [*own, root / "index.html", root / "README.md", root / "LICENSE", *sorted(root.glob("tools/*"))]
now = {f.relative_to(root).as_posix(): hashlib.sha256(f.read_bytes()).hexdigest() for f in files if f.is_file()}
whole = hashlib.sha256(json.dumps(now, sort_keys=True).encode()).hexdigest()
seal = root / "SEAL.json"
if check:
    old = json.loads(seal.read_text("utf-8"))
    diff = [k for k in {**now, **old["files"]} if now.get(k) != old["files"].get(k)]
    print("Nothing has changed since", old["date"] if not diff else "", *(["the seal, except:"] + diff if diff else []))
else:
    seal.write_text(json.dumps({"project": "Study desk", "author": name, "date": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "seal": whole, "files": now}, indent=1), "utf-8", newline="\n")
    print(f"{len(now)} files sealed for {name}\nseal: {whole}")
