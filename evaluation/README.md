# Evaluation

Three questions: does the search find the right lesson, can the evaluator of the prompt lab be trusted, and does a better prompt help a very small model? The answers are in [evaluation.ipynb](evaluation.ipynb).

| File | What it is |
|---|---|
| [evaluation.ipynb](evaluation.ipynb) | the comparisons, the charts, the error analysis in SQL, and the limits |
| [export-search.js](export-search.js) | asks the search all questions and saves the rank of the right lesson. About 5 minutes |
| [search-v1.js](search-v1.js) | the first version of the search, kept for the comparison |
| [search_by_meaning.py](search_by_meaning.py) | the experiment with word vectors, alone and together with the search by words |
| [evaluator-cases.js](evaluator-cases.js) | for each task: right answers, and answers that are wrong on purpose |
| [check_evaluator.py](check_evaluator.py) | does the evaluator accept the first and reject the second? Runs after each change |
| [missions-v1.js](missions-v1.js) | the first version of the evaluator, kept for the comparison |
| [run_prompts.py](run_prompts.py) | gives 21 tasks in two wordings to the built-in language model, ten times each, and judges the answers. About 15 minutes on two processor cores. `--judge` only judges again |
| [label/](label/) | a page where a person decides whether an answer is right, without seeing the verdict of the evaluator |
| `data/` | the questions, the text that the search sees, and 60 questions that are not on the desk |
| `results/` | what came out, as CSV. `answers.csv` has the complete answers of the model |

## How the answer check was repaired

In the prompt lab a prompt can also be tried on a model. Then code checks the answer. The first version of this check accepted "Cats eat fish." as an explanation of gravity. So the check got a test of its own: 222 answers, some right, some wrong on purpose. Now it looks at form and facts apart.

| | first version | now |
|---|---:|---:|
| Wrong answers that pass | 49 of 162 | 0 of 162 |
| Right answers that fail | 1 of 60 | 0 of 60 |
| Real answers of the small model that pass | 92 of 420 | 48 of 420 |

The zeros only say that the known holes are closed. Some of the 48 are still wrong: a winter jacket "perfect for a hot day" passes. How often that happens has to be decided by a person.

## A better prompt for a very small model

21 tasks, two wordings, ten answers each, from the model inside the page. It has 135 million weights, which is tiny.

![Share of answers that are right in form and facts, for the plain task and the worked prompt](figures/prompts.png)

The worked prompts are right in 16% of the answers and the plain tasks in 7%. The difference of 9.5 points is not certain: the 95% interval runs from -1 to +23. With the first check the same answers gave +14 points and an interval above zero. **A weak check would have turned a "perhaps" into a "yes".**

What I decided from this: a model that is wrong in most of its answers cannot be the judge of a prompt. Since then the prompt lab judges the prompt itself ([`content/prompt-points.js`](../content/prompt-points.js)), and the model is only an extra.

## Label the answers

1. Open `label/index.html`, or [the same page online](https://leolaleo.github.io/study-desk/evaluation/label/). Read the task and the answer, and decide: right, wrong, or not sure. The browser remembers your place.
2. Download the labels and save them as `results/human_labels.csv`.
3. Run the notebook again. Section 10 then shows how often the evaluator agrees with you, and where it does not.

After new answers from the model, choose a new sample with `python evaluation/label/make_sample.py`.
