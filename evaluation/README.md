# Evaluation

Three questions: does the search find the right lesson, can the evaluator of the prompt lab be trusted, and does a better prompt help a very small model? The answers are in [evaluation.ipynb](evaluation.ipynb).

| File | What it is |
|---|---|
| [evaluation.ipynb](evaluation.ipynb) | the comparisons, the charts, the error analysis in SQL, and the limits |
| [export-search.js](export-search.js) | asks the search all questions and saves the rank of the right lesson. About 5 minutes |
| [search-v1.js](search-v1.js) | the first version of the search, kept for the comparison |
| [search_by_meaning.py](search_by_meaning.py) | the experiment with word vectors, alone and together with the search by words |
| [fresh-cases.js](fresh-cases.js), [check_fresh.py](check_fresh.py) | new prompts and answers, written after the rules were finished. The first run is kept in `results/fresh_first_run.csv` |
| [evaluator-cases.js](evaluator-cases.js) | for each task: right answers, and answers that are wrong on purpose |
| [check_evaluator.py](check_evaluator.py) | does the evaluator accept the first and reject the second? Runs after each change |
| [missions-v1.js](missions-v1.js) | the first version of the evaluator, kept for the comparison |
| [run_prompts.py](run_prompts.py) | gives 21 tasks in two wordings to the built-in language model, ten times each, and judges the answers. About 15 minutes on two processor cores. `--judge` only judges again |
| [label/](label/) | a page where a person decides whether an answer is right, without seeing the verdict of the evaluator |
| `data/` | the questions, the text that the search sees, and 60 questions that are not on the desk |
| `results/` | what came out, as CSV. `answers.csv` has the complete answers of the model |

## How the answer check was repaired, twice

In the prompt lab a prompt can also be tried on a model. Then code checks the answer.

1. **First version.** It looked at length and single words, and accepted "Cats eat fish." as an explanation of gravity. So the check got a test of its own, with answers that are wrong on purpose. After the repair it looks at form and facts apart.
2. **Second version.** A second review from outside found "A ball falls up.", a hotel with a helipad that nobody had mentioned, and "The tent is not in the text", although only its price is missing. These cases and their relatives are in the test now.

| Known cases | first version | now |
|---|---:|---:|
| Wrong answers that pass | 61 of 174 | 0 of 174 |
| Right answers that fail | 1 of 60 | 0 of 60 |
| Real answers of the small model that pass | 92 of 420 | 41 of 420 |

These zeros say nothing about new cases, because the rules were written for exactly these.

## Where rules end

So new cases were written after the rules were finished, and run once. The wrong answers use the right words and say something false.

| New answers, first run | Wrong ones that pass | Right ones that fail |
|---|---:|---:|
| 10 tasks with one exact answer | 1 of 40 | 0 of 20 |
| 12 tasks with free text | 34 of 41 | 4 of 33 |

"The wind pulls the ball down to the ground" contains everything that the rules look for. No list of words will ever understand it. That is why the page now says "right" only in tasks with one exact answer. In free text it says "no known mistake found", and the learner decides.

The check of the prompt itself had the same exam: it accepted 16 of 44 bad prompts and rejected 7 of 22 good ones. After the first run only the rules that had rejected good work were repaired, and one in the spelling task. The bad ones that pass are listed by `python evaluation/check_fresh.py`.

## A better prompt for a very small model

21 tasks, two wordings, ten answers each, from the model inside the page. It has 135 million weights, which is tiny.

![Share of answers that pass, for the plain task and the worked prompt](figures/prompts.png)

The worked prompts pass in 13.8% of the answers and the plain tasks in 5.7%. The difference of 8.1 points is not certain: the 95% interval runs from -2 to +21. With the first check the same answers gave +14 points and an interval above zero. **A weak check would have turned a "perhaps" into a "yes".**

The average hides something. The worked prompts bring 17 more answers, and all 17 come from two tasks: JSON, where the prompt shows an example, and asking a question first. In 12 of 21 tasks no answer passes with either wording. So a good prompt helped a lot in two places, and nobody can say that it helps in general.

What I decided from this: a model that is wrong in most of its answers cannot be the judge of a prompt. Since then the prompt lab judges the prompt itself ([`content/prompt-points.js`](../content/prompt-points.js)), and the model is only an extra.

**Open question:** is it the prompt or the model? The same experiment can be run with a bigger model, with the same tasks, settings and checks: `python evaluation/run_prompts.py --model qwen2.5:1.5b`. It needs [Ollama](https://ollama.com). It has not been run yet.

## Label the answers

1. Open `label/index.html`, or [the same page online](https://leolaleo.github.io/study-desk/evaluation/label/). It shows 80 answers in free text, about half an hour of work. Read the task and the answer, and decide: right, wrong, or not sure. The browser remembers your place.
2. Download the labels and save them as `results/human_labels.csv`.
3. Run the notebook again. Section 10 then shows how often the evaluator agrees with you, and where it does not.

After new answers from the model, choose a new sample with `python evaluation/label/make_sample.py`.
