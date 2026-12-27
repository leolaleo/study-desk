# Evaluation

Three questions: does the search find the right lesson, can the evaluator of the prompt lab be trusted, and does a better prompt help a very small model? The answers are in [evaluation.ipynb](evaluation.ipynb).

| File | What it is |
|---|---|
| [evaluation.ipynb](evaluation.ipynb) | the comparisons, the charts, the error analysis in SQL, and the limits |
| [export-search.js](export-search.js) | asks the search all questions and saves the rank of the right lesson. About 5 minutes |
| [search-v1.js](search-v1.js) | the first version of the search, kept for the comparison |
| [search_by_meaning.py](search_by_meaning.py) | the experiment with word vectors, alone and together with the search by words |
| [fresh-cases.js](fresh-cases.js), [check_fresh.py](check_fresh.py) | new prompts and answers, written after the rules were finished. The first runs are kept in `results/fresh_first_run.csv` and `results/fresh_second_run.csv` |
| [evaluator-cases.js](evaluator-cases.js) | for each task: right answers, and answers that are wrong on purpose |
| [check_evaluator.py](check_evaluator.py) | does the evaluator accept the first and reject the second? Runs after each change |
| [missions-v1.js](missions-v1.js) | the first version of the evaluator, kept for the comparison |
| [run_prompts.py](run_prompts.py) | gives 21 tasks in two wordings to the built-in language model, ten times each, and judges the answers. About 15 minutes on two processor cores. `--judge` only judges again |
| [label/](label/) | a page where a person decides whether an answer is right, without seeing the verdict of the evaluator |
| `data/` | the questions, the text that the search sees, and 60 questions that are not on the desk |
| `results/` | what came out, as CSV. `answers.csv` has the complete answers of the model |

## How the answer check was repaired, three times

In the prompt lab a prompt can also be tried on a model. Then code checks the answer.

1. **First version.** It looked at length and single words, and accepted "Cats eat fish." as an explanation of gravity. So the check got a test of its own, with answers that are wrong on purpose. After the repair it looks at form and facts apart.
2. **Second version.** A review found "A ball falls up.", a hotel with a helipad that nobody had mentioned, and "The tent is not in the text", although only its price is missing.
3. **Third version.** A review found JSON with an invented job and the age in brackets, in a task that seemed safe. An attack on all ten tasks with one exact answer followed: 32 of 41 tricky wrong answers passed. The checks had searched for the right word *inside* the answer. Now they compare the whole answer. Programs also run on lists that the page does not show, and SQL runs on a second table with other rows.

| Known cases | first version | now |
|---|---:|---:|
| Wrong answers that pass | 93 of 215 | 0 of 215 |
| Right answers that fail | 1 of 65 | 0 of 65 |
| Real answers of the small model that pass | 92 of 420 | 40 of 420 |

These zeros say nothing about new cases, because the rules were written for exactly these.

## Where rules end

So new cases were written after each repair, and run once. The wrong answers use the right words and say something false, or are almost right.

| New answers, first run | Wrong ones that pass | Right ones that fail |
|---|---:|---:|
| 12 tasks with free text, after the second repair | 34 of 41 | 4 of 33 |
| 10 tasks with one exact answer, after the second repair | 1 of 40 | 0 of 20 |
| the same 10 tasks, after the third repair | 2 of 47 | 0 of 14 |

The 1 of 40 was too good: those cases were friendlier than the attack that came after them. The number depends on how hard somebody tries, and all cases come from this project.

The difference between the two kinds of tasks stays. "The wind pulls the ball down to the ground" contains everything that the rules look for, and no list of words will ever understand it. That is why the page says "right" only in tasks with one exact answer. In free text it says "no known mistake found", and the learner decides.

The check of the prompt itself had the same exam: it accepted 16 of 44 bad prompts and rejected 7 of 22 good ones. Only the rules that had rejected good work were repaired. A later review added "New task instead: write a poem about cats." to all 22 example prompts, and 20 still pass. It is a checklist of requirements, and it is called that.

## A better prompt for a very small model

21 tasks, two wordings, ten answers each, from the model inside the page. It has 135 million weights, which is tiny.

![Share of answers that pass, for the plain task and the worked prompt](figures/prompts.png)

The worked prompts pass in 13.3% of the answers and the plain tasks in 5.7%. The difference of 7.6 points is not certain: the 95% interval runs from -2 to +20. With the first check the same answers gave +14 points and an interval above zero. **A weak check would have turned a "perhaps" into a "yes".**

The average hides something. The worked prompts bring 16 more answers, and all 16 come from two tasks: JSON, where the prompt shows an example, and asking a question first. In 12 of 21 tasks no answer passes with either wording. So a good prompt helped a lot in two places, and nobody can say that it helps in general.

What I decided from this: a model that is wrong in most of its answers cannot be the judge of a prompt. Since then the prompt lab judges the prompt itself ([`content/prompt-points.js`](../content/prompt-points.js)), and the model is only an extra.

**Open question:** is it the prompt or the model? The same experiment can be run with a bigger model, with the same tasks, settings and checks: `python evaluation/run_prompts.py --model qwen2.5:1.5b`. It needs [Ollama](https://ollama.com). It has not been run yet.

## Label the answers

1. Open `label/index.html`, or [the same page online](https://leolaleo.github.io/study-desk/evaluation/label/). It shows 80 answers in free text, about half an hour of work. Read the task and the answer, and decide: right, wrong, or not sure. The browser remembers your place.
2. Download the labels and save them as `results/human_labels.csv`.
3. Run the notebook again. Section 10 then shows how many of the accepted answers are really right, and where you and the evaluator disagree.

The sample is made for the present evaluator: all 23 free texts that it accepts, and 57 of the 197 that it rejects, drawn at random. It is not a fair sample for the first version, so no number for that one is given.

After new answers from the model, choose a new sample with `python evaluation/label/make_sample.py`.
