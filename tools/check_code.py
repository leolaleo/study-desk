"""Runs the Python code of every lesson and checks every practice solution.

    pip install -r tools/requirements.txt   (Python 3.12, the versions that ship with the desk)
    python tools/check_code.py              all of it
    python tools/check_code.py py-loops     only these ids
"""
import ast, asyncio, contextlib, inspect, io, os, pathlib, re, sys, tempfile, time, warnings

warnings.filterwarnings("ignore")
content = pathlib.Path(__file__).resolve().parent.parent / "content"
only = set(sys.argv[1:])
os.chdir(tempfile.mkdtemp())          # some lessons write small files
sys.path.insert(0, "")
bad = ran = 0

def fresh():
    return {"__name__": "__main__"}

def report(name, error):
    global bad
    bad += 1
    print(f"  {name}: {type(error).__name__}: {error}" if isinstance(error, Exception) else f"  {name}: {error}")

for path in sorted(content.glob("*.js")):
    text = path.read_text(encoding="utf-8")
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        name = block.split(" | ")[0]
        if only and name not in only:
            continue
        if not path.name.startswith("problems"):
            for lang, code in re.findall(r"^~~~(\w*)\n(.*?)^~~~$", block, flags=re.M | re.S):
                if lang:
                    continue
                ran += 1
                start = time.time()
                try:
                    with contextlib.redirect_stdout(io.StringIO()):
                        waits = eval(compile(code, name, "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT), fresh())
                        if inspect.iscoroutine(waits):        # the page allows await outside a function
                            asyncio.run(waits)
                except Exception as e:
                    report(name, e)
                if time.time() - start > 20:
                    report(name, "takes more than 20 seconds")
            continue
        parts = dict(re.findall(r"^--- (\w+)\n(.*?)(?=^--- |\Z)", block.split("`);")[0], flags=re.M | re.S))
        if "tests" not in parts:
            continue
        ran += 1
        space = fresh()
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                exec(parts["sol"], space)
                exec(parts.get("setup", ""), space)
                for line in parts["tests"].strip().split("\n"):
                    test, label = line.split(" ## ")
                    if not eval(test, space):
                        report(name, "failed: " + label)
        except Exception as e:
            report(name, e)
print(f"{ran} pieces of code. " + (f"{bad} problems found." if bad else "All good."))
sys.exit(bool(bad))
