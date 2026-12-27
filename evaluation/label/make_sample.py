"""Chooses the answers that a person labels, and writes them for the page.   python evaluation/label/make_sample.py
Only tasks with free text: where there is one exact answer, the checks decide well (see results/fresh_first_run.csv).
In the sample are all answers that the checks accept, and rejected ones drawn at random, 80 together.
The page shows neither the verdicts nor which wording the prompt had, so that they cannot influence the person."""
import json
from pathlib import Path

import pandas as pd

here = Path(__file__).resolve().parent
key = ["mission", "wording", "run"]
answers = pd.read_csv(here.parent / "results/answers.csv", keep_default_na=False)
verdicts = pd.read_csv(here.parent / "results/prompts.csv", keep_default_na=False)
EXACT = "oneword names json label mails spelling cities sums fun sql".split()
d = answers.merge(verdicts[key + ["passed"]], on=key)
d = d[~d.mission.isin(EXACT)]
yes = d[d.passed == 1]
no = d.drop(yes.index).sample(80 - len(yes), random_state=7)
s = pd.concat([yes, no]).sample(frac=1, random_state=7)
rows = [{"id": f"{r.mission}|{r.wording}|{r.run}", "m": r.mission, "a": r.answer} for r in s.itertuples()]
(here / "sample.js").write_text("window.SAMPLE = " + json.dumps(rows, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
print(len(yes), "accepted,", len(no), "of", len(d) - len(yes), "rejected,", len(rows), "to label")
