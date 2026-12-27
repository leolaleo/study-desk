"""How often are the two checks of the prompt lab wrong on cases that were not used to write their rules?   python evaluation/check_fresh.py
  prompt check   finds what is missing in a prompt      (content/prompt-points.js)
  answer check   decides whether an answer is right     (content/missions.js)
  exact          the same check, second round: only tasks with one exact answer, written after those checks compared the whole answer
The cases in fresh-cases.js were written after the rules were finished, and the rules were not changed for them afterwards.
This program only reports. It never fails, because mistakes are the result here.
Writes results/fresh.csv.   Needs: pip install playwright"""
import csv
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
rows = []
with sync_playwright() as pw:
    page = pw.chromium.launch().new_page()
    page.goto((root / "index.html").as_uri())
    page.wait_for_function("window.DESK")
    page.add_script_tag(path=str(root / "evaluation/fresh-cases.js"))
    for task, c in page.evaluate("FRESH.prompts").items():
        for truth in ("good", "bad"):
            for p in c[truth]:
                missing = page.evaluate("([id, p]) => { const m = missionBy(id); return briefing(m, p.replace('{x}', () => m.stuff || '')).filter(x => !x[0]).map(x => x[1]); }", [task, p])
                rows.append(["prompt", task, "right" if truth == "good" else "wrong", int(not missing), p, "; ".join(missing)])
    for part, name in (("answers", "answer"), ("exact", "exact")):
      for task, c in page.evaluate(f"FRESH.{part}").items():
        for truth in ("right", "wrong"):
            for a in c[truth]:
                checks = page.evaluate("async ([id, t]) => await judge(missionBy(id), t)", [task, a])
                rows.append([name, task, truth, int(all(x[0] for x in checks)), a, "; ".join(x[1] for x in checks if not x[0])])

with open(root / "evaluation/results/fresh.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["check", "task", "truth", "passes", "text", "why_not"])
    w.writerows(rows)

for check in ("prompt", "answer", "exact"):
    wrong, right = ([r for r in rows if r[0] == check and r[2] == t] for t in ("wrong", "right"))
    fa, fr = [r for r in wrong if r[3]], [r for r in right if not r[3]]
    print(f"{check} check: accepts {len(fa)} of {len(wrong)} bad ones, rejects {len(fr)} of {len(right)} good ones")
    for r in fa:
        print("   accepted though wrong  ", r[1], "|", r[4].replace("\n", " / ")[:110])
    for r in fr:
        print("   rejected though right  ", r[1], "|", r[4].replace("\n", " / ")[:80], "|", r[5])
