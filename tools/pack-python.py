"""Pack Pyodide and its packages into small scripts, so that the page can load them from disk without a web server.

1. Download the "full" release of Pyodide 0.27.7 from https://github.com/pyodide/pyodide/releases and unpack it.
2. Run:  python tools/pack-python.py path/to/pyodide
"""
import base64, gzip, json, pathlib, sys

WANT = ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json", "numpy", "openblas", "pandas",
        "python_dateutil", "pytz", "six", "scipy", "scikit_learn", "joblib", "threadpoolctl"]
LABEL = {"numpy": "NumPy", "pandas": "pandas", "scipy": "SciPy", "scikit": "scikit-learn", "pyodide.asm.wasm": "Python"}

def main(src):
    out = pathlib.Path(__file__).resolve().parent.parent / "python"
    out.mkdir(exist_ok=True)
    index = {}
    for f in sorted(pathlib.Path(src).iterdir()):
        n = f.name
        if not any(n == w or n.startswith(w + "-") for w in WANT) or n.endswith((".metadata", "-tests.tar")):
            continue
        raw = f.read_bytes()
        small = gzip.compress(raw, 9)
        gz = len(small) < len(raw) * .95
        js = (n[:-3] if n.endswith(".js") else n).split("-cp312")[0].split("-py")[0] + ".js"
        text = base64.b64encode(small if gz else raw).decode()
        (out / js).write_text(f'PYPACK({json.dumps(n)},"{text}");\n')
        index[n] = {"js": js, "gz": int(gz)}
        for k, v in LABEL.items():
            if n.startswith(k):
                index[n]["label"] = v
        print(f"{js:36s}{len(text) / 1e6:6.1f} MB")
    (out / "index.js").write_text("/* Which packed script holds which file. Made by tools/pack-python.py. */\nwindow.PY_INDEX = " + json.dumps(index, indent=1) + ";\n")

if __name__ == "__main__":
    main(sys.argv[1])
