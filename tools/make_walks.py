"""Writes content/walks-*.js: the explanations under "Explain it line by line", made by tools/walk.py for all programs of the lessons.
  python tools/make_walks.py          needs node, numpy, pandas, scipy, scikit-learn"""
import os; os.environ["OMP_NUM_THREADS"] = os.environ["OPENBLAS_NUM_THREADS"] = "1"
import json, os, re, signal, subprocess, sys, tempfile, warnings
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
root = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(root / "tools")); from walk import walk
warnings.filterwarnings("ignore")
JS = r"""const fs=require('fs'),vm=require('vm');Object.assign(global,{window:global,localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:()=>null,querySelectorAll:()=>[]},location:{protocol:'file:',hash:''},LAB_IN:{},LOCAL:true});
vm.runInThisContext([...fs.readdirSync('content').filter(f=>!f.startsWith('walks')).sort((a,b)=>(b==='curriculum.js')-(a==='curriculum.js')).map(f=>'content/'+f),'js/core.js'].map(f=>fs.readFileSync(f,'utf8').replace("'use strict';",'')).join('\n;')+';globalThis.LL=LESSONS');
process.stdout.write(JSON.stringify(LL.map(l=>({id:l.id,tr:l.track,code:l.blocks.map((b,i)=>[i,b.t,b.lang,b.x]).filter(b=>b[1]==='code').map(b=>({i:b[0],lang:b[2],x:b[3]}))}))))"""
def job(a):
    id, i, lang, x = a; os.chdir(tempfile.mkdtemp())
    def late(*_): raise TimeoutError
    signal.signal(signal.SIGALRM, late); signal.alarm(60)
    try: r = walk(x, execute=lang == "py")
    except Exception as e: return id, i, None, f"{type(e).__name__}: {e}"
    signal.alarm(0); return id, i, r["steps"], r["err"]
if __name__ == "__main__":
    if "--part" not in sys.argv: L = json.loads(subprocess.run(["node", "-e", JS], cwd=root, capture_output=True, text=True, check=True).stdout)
    J = [] if "--part" in sys.argv else [(l["id"], b["i"], b["lang"], b["x"]) for l in L for b in l["code"] if b["lang"] in ("py", "norun")]
    want = [a for a in sys.argv[1:] if not a.startswith("-")]
    if want: J = [j for j in J if j[0] in want]
    if "--part" in sys.argv: print("\n@@" + json.dumps([job(j) for j in json.load(sys.stdin)], ensure_ascii=False)); sys.stdout.flush(); os._exit(0)
    def part(c):
        try: r = subprocess.run([sys.executable, __file__, "--part"], input=json.dumps(c), capture_output=True, text=True, timeout=25 + 12 * len(c)); return json.loads(r.stdout.rsplit("\n@@", 1)[1])
        except Exception: return [x for j in c for x in part([j])] if len(c) > 1 else [(c[0][0], c[0][1], None, "did not finish")]
    if "--again" in sys.argv: R = json.load(open("/tmp/walks.json")); R = [(a, b, s, None) for a, b, s in R]
    else:
      with ThreadPoolExecutor(os.cpu_count()) as P: R = [x for r in P.map(part, [J[i:i + 20] for i in range(0, len(J), 20)]) for x in r]
    bad = [(a, b, e) for a, b, s, e in R if e]
    json.dump([[a, b, s] for a, b, s, e in R], open("/tmp/walks.json", "w"), ensure_ascii=False)
    print(len(R), "programs explained.", len(bad), "with a problem"); [print(" ", *b) for b in bad[:60]]
    if want: sys.exit()
    json.dump([[l["id"], b["i"], b["x"]] for l in L for b in l["code"] if b["lang"] == "r"], open("/tmp/rcodes.json", "w"))
    K = ["a", "b", "d", "h", "s", "i", "n", "o"]; tr = {l["id"]: l["tr"] for l in L}; W = {}
    for a, b, s, e in R:
        if s: W.setdefault(tr[a], {}).setdefault(a, {})[b] = [[x.get(k, 0) for k in K] for x in s]
    for b in (root / "tools/walks-by-hand.txt").read_text("utf-8").split("@@")[1:]:   # commands, set-up files, DAX: written by hand
        h, *ls = b.strip().split("\n"); a, i = h.split(); st = [(*[int(x) for x in (l.split("|", 1)[0].split("-") * 2)[:2]], l.split("|", 1)[1]) for l in ls]
        if st: W.setdefault(tr[a], {}).setdefault(a, {})[int(i)] = [[x, y, 0, 0, t, 0, 0, 0] for x, y, t in st]
    rf = root / "tools/walks-r.json"   # R, made with tools/walk.R
    for a, d in json.loads(rf.read_text("utf-8")).items(): W.setdefault(tr[a], {}).setdefault(a, {}).update({int(i): v for i, v in d.items()})
    for f in root.glob("content/walks-*.js"): f.unlink()
    for t, d in W.items():
        (root / f"content/walks-{t}.js").write_text("(window.WALKS = window.WALKS || {}), Object.assign(WALKS, " + re.sub(r",0(?=\])|(?<=,)0(?=,0*\])", lambda m: m[0], json.dumps(d, ensure_ascii=False, separators=(",", ":"))) + ");\n", "utf-8")
    (root / "js/walk-py.js").write_text("window.WALK_PY = " + json.dumps((root / "tools/walk.py").read_text("utf-8"), ensure_ascii=False) + ";\n", "utf-8")
    print(sum(f.stat().st_size for f in root.glob("content/walks-*.js")) / 1e6, "MB")
