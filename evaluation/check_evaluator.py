"""Does the evaluator of the prompt lab accept right answers and reject wrong ones?   python evaluation/check_evaluator.py
Gives the answers of evaluator-cases.js to the first version of the checks and to the present one.
  false accept   a wrong answer that passes
  false reject   a right answer that fails
The cases and the checks were written by the same project, so this is a safety net and no fair estimate.
The fair estimate comes from the answers of a real model that a person has labelled (evaluation/label/).
Writes results/evaluator.csv and ends with an error if the present checks make a mistake.   Needs: pip install playwright"""
import csv, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
rows = []
with sync_playwright() as pw:
    page = pw.chromium.launch().new_page()
    page.goto((root / "index.html").as_uri())
    page.wait_for_function("window.DESK")
    for f in ("missions-v1.js", "evaluator-cases.js"):
        page.add_script_tag(path=str(root / "evaluation" / f))
    cases = page.evaluate("EVALUATOR_CASES")
    missing = set(page.evaluate("MISSIONS.map(m => m.id)")) - set(cases)
    for task, c in cases.items():
        for truth, answers in (("right", c["right"]), ("wrong", c["wrong"] + ["", "I do not know."])):
            for a in answers:
                old, now = page.evaluate("async ([id, t]) => [await judgeV1(id, t), await judge(missionBy(id), t)]", [task, a])
                rows.append([task, truth, int(old), int(all(x[0] for x in now)), a, "; ".join(x[1] for x in now if not x[0])])

with open(root / "evaluation/results/evaluator.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["task", "truth", "first_version_passes", "now_passes", "answer", "why_not"])
    w.writerows(rows)

mistakes = 0
for name, k in (("first version", 2), ("now", 3)):
    wrong, right = [r for r in rows if r[1] == "wrong"], [r for r in rows if r[1] == "right"]
    fa, fr = [r for r in wrong if r[k]], [r for r in right if not r[k]]
    print(f"{name:14} false accepts {len(fa):3} of {len(wrong)}   false rejects {len(fr):2} of {len(right)}")
    if k == 3:
        mistakes = len(fa) + len(fr)
        for r in fa + fr:
            print("  MISTAKE", r[0], "|", r[1], "|", r[4].replace("\n", " / ")[:90], "|", r[5])
if missing:
    print("No cases for:", ", ".join(sorted(missing)))
sys.exit(bool(mistakes or missing))
