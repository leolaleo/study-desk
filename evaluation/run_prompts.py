"""Does a better prompt help a very small language model?   python evaluation/run_prompts.py
Opens the desk in a browser without a window, gives each mission of the prompt lab to the built-in model (SmolLM2, 135 million weights)
in two wordings, ten times each, and lets the page's own checks decide.   Needs: pip install playwright && playwright install chromium
  plain      the task of the mission as it stands there, plus its material
  worked     the example prompt of the mission: one clear job, the shape, a limit, often an example
Writes results/prompts.csv"""
import csv, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parent.parent; N = int(sys.argv[1]) if len(sys.argv) > 1 else 10
with sync_playwright() as pw, open(root / "evaluation/results/prompts.csv", "w", newline="", encoding="utf-8") as out:
    w = csv.writer(out); w.writerow(["mission", "level", "wording", "run", "passed", "checks_ok", "checks", "seconds", "answer"])
    page = pw.chromium.launch().new_page(); page.goto((root / "index.html").as_uri()); page.wait_for_function("window.DESK")
    missions = page.evaluate("MISSIONS.filter(m => !m.system).map(m => ({id: m.id, lv: m.lv, plain: m.task + (m.stuff ? '\\n\\n' + m.stuff : ''), worked: m.good}))")
    for m in missions:
        for wording in ("plain", "worked"):
            t = time.time(); won = 0
            for k in range(N):
                r = page.evaluate("async ([id, prompt]) => { const m = missionBy(id), a = await LLM.run({engine: 'small', prompt, temp: .3, max: 200}), c = await judge(m, a.text); return [c.map(x => !!x[0]), a.ms, a.text]; }", [m["id"], m[wording]])
                ok = all(r[0]); won += ok; w.writerow([m["id"], m["lv"], wording, k, int(ok), sum(r[0]), len(r[0]), round(r[1] / 1000, 2), r[2][:300]]); out.flush()
            print(f"{m['id']:10} {wording:7} {won}/{N}  {time.time() - t:.0f} s", flush=True)
