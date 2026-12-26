# Evaluation

Two parts of the desk make decisions: the search behind the teacher, and the prompt lab. This folder measures both.

| File | What it is |
|---|---|
| [evaluation.ipynb](evaluation.ipynb) | the comparison, the charts, the error analysis in SQL, and the limits |
| [export-search.js](export-search.js) | asks the search all questions and saves the rank of the right lesson. About 3 minutes |
| [search-v1.js](search-v1.js) | the first version of the search, kept for the comparison |
| [run_prompts.py](run_prompts.py) | gives 21 tasks in two wordings to the built-in language model, ten times each. About 40 minutes on two processor cores |
| `data/` | the questions, the text that the search sees, and 60 questions that are not on the desk |
| `results/` | what came out, as CSV |
