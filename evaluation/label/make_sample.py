"""Chooses the answers that a person labels, and writes them for the page.   python evaluation/label/make_sample.py
Every answer that one of the two evaluators accepts is in it, and as many of the rejected ones, drawn at random.
The page shows neither the verdicts nor which wording the prompt had, so that they cannot influence the person."""
import json
from pathlib import Path

import pandas as pd

here = Path(__file__).resolve().parent
key = ["mission", "wording", "run"]
answers = pd.read_csv(here.parent / "results/answers.csv", keep_default_na=False)
verdicts = pd.read_csv(here.parent / "results/prompts.csv", keep_default_na=False)
d = answers.merge(verdicts[key + ["first_version", "passed"]], on=key)
yes = d[(d.first_version == 1) | (d.passed == 1)]
no = d.drop(yes.index).sample(min(len(yes), len(d) - len(yes)), random_state=7)
s = pd.concat([yes, no]).sample(frac=1, random_state=7)
rows = [{"id": f"{r.mission}|{r.wording}|{r.run}", "m": r.mission, "a": r.answer} for r in s.itertuples()]
(here / "sample.js").write_text("window.SAMPLE = " + json.dumps(rows, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
print(len(yes), "accepted by at least one evaluator,", len(no), "rejected by both,", len(rows), "to label")
