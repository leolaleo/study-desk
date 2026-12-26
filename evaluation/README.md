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

## Label the answers

1. Open `label/index.html`, or [the same page online](https://leolaleo.github.io/study-desk/evaluation/label/). Read the task and the answer, and decide: right, wrong, or not sure. The browser remembers your place.
2. Download the labels and save them as `results/human_labels.csv`.
3. Run the notebook again. Section 10 then shows how often the evaluator agrees with you, and where it does not.

After new answers from the model, choose a new sample with `python evaluation/label/make_sample.py`.
