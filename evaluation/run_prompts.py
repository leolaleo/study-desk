"""Does a better prompt help a very small language model?

    python evaluation/run_prompts.py            asks the model (about 20 minutes) and judges the answers
    python evaluation/run_prompts.py --judge    only judges the saved answers again, after a change of the checks

Opens the desk in a browser without a window and gives each task of the prompt lab to the built-in model
(SmolLM2, 135 million weights) in two wordings, ten times each.
  plain      the task as it stands there, plus its material
  worked     the example prompt of the task: one clear job, the shape, a limit, often an example
Writes results/answers.csv (what the model said, complete) and results/prompts.csv (what the checks think of it).
Needs: pip install playwright && playwright install chromium"""
import csv
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ANSWERS, VERDICTS = ROOT / "evaluation/results/answers.csv", ROOT / "evaluation/results/prompts.csv"
RUNS = 10


def ask_the_model(page):
    """Generation and judging are apart, so that new checks never need new answers."""
    tasks = page.evaluate("""MISSIONS.filter(m => !m.system).map(m => (
        {id: m.id, level: m.lv, plain: m.task + (m.stuff ? '\\n\\n' + m.stuff : ''), worked: m.good}))""")
    with open(ANSWERS, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["mission", "level", "wording", "run", "seconds", "answer"])
        for t in tasks:
            start = time.time()
            for wording in ("plain", "worked"):
                for run in range(RUNS):
                    r = page.evaluate("async prompt => { const a = await LLM.run({engine: 'small', prompt, temp: .3, max: 200}); return [a.ms, a.text]; }", t[wording])
                    w.writerow([t["id"], t["level"], wording, run, round(r[0] / 1000, 2), r[1]])
                    f.flush()
            print(f"{t['id']:10} {time.time() - start:.0f} s", flush=True)


def judge(page):
    page.add_script_tag(path=str(ROOT / "evaluation/missions-v1.js"))
    with open(ANSWERS, newline="", encoding="utf-8") as f:
        answers = list(csv.DictReader(f))
    with open(VERDICTS, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["mission", "level", "wording", "run", "first_version", "form", "facts", "passed", "failed_checks"])
        for a in answers:
            checks, old = page.evaluate("async ([id, t]) => [await judge(missionBy(id), t), await judgeV1(id, t)]", [a["mission"], a["answer"]])
            form = all(ok for ok, _, kind in checks if kind == "form")
            # an answer that never got to its fact checks (empty, or code that does not run) has no right facts
            facts = [ok for ok, _, kind in checks if kind == "fact"]
            facts = bool(facts) and all(facts)
            w.writerow([a["mission"], a["level"], a["wording"], a["run"], int(old), int(form), int(facts), int(form and facts), "; ".join(n for ok, n, _ in checks if not ok)[:200]])


if __name__ == "__main__":
    with sync_playwright() as pw:
        page = pw.chromium.launch().new_page()
        page.goto((ROOT / "index.html").as_uri())
        page.wait_for_function("window.DESK")
        if "--judge" not in sys.argv:
            ask_the_model(page)
        judge(page)
