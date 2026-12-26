<img src="docs/media/hero.webp" alt="Study desk. A place to learn data and AI that I designed for myself: study, practise, test, rest, and play inside the ideas." />

# Study desk

[![check](https://github.com/leolaleo/study-desk/actions/workflows/check.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/check.yml)
[![works offline](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml)
[![version](https://img.shields.io/github/v/release/leolaleo/study-desk?color=f3cf63&label=version)](https://github.com/leolaleo/study-desk/releases)
[![live site](https://img.shields.io/badge/live_site-open-3987e5)](https://leolaleo.github.io/study-desk/)

A learning app for data and AI that runs completely in the browser, also **without internet**. I designed it to prepare myself for real data work: 2,308 lessons, 825 coding and SQL problems, a teacher you can ask, and a game where you walk through k-means.

**[Try it live](https://leolaleo.github.io/study-desk/)** · [Results](#results) · [Architecture](#architecture) · [How I designed it](#how-i-designed-it) · [Run it](#run-it) · [Everything it does](#everything-it-does)

![A tour: the start page, a lesson, running code, the line-by-line explanation, a solved problem and the teacher](docs/media/tour.gif)

<sub>The progress in the pictures is example data.</sub>

## What is behind it

| | |
|---|---|
| **A search engine, measured** | BM25 with spelling repair and a measure of confidence. Compared with five other methods on 3,257 questions. The first version lost, the present one wins on 2,915 of them and is level on the rest |
| **An evaluator, evaluated** | Code decides whether a language model solved a task. The first evaluator accepted 49 of 162 answers that were wrong on purpose. Now form and facts are checked apart |
| **Language model, Python, R, SQL and voice in the browser** | No server and no installation. After each change a test on GitHub switches the network off and tries all of them |
| **Statistics that admit doubt** | Held-out questions, paired bootstrap by lesson, ablation, error analysis in SQL, and a list of what the numbers do not show |

Everything is in one notebook: **[evaluation/evaluation.ipynb](evaluation/evaluation.ipynb)**

## Results

### 1. Does the teacher find the right lesson?

She has no language model. She searches 2,308 lessons and must find the one that answers the question, even with typing mistakes, and notice when there is none.

![Share of questions where the right lesson is among the first five, for six methods](evaluation/figures/search.png)

| Right lesson among the first five | 2,915 held-out questions | with typing mistakes | 342 real-life cases |
|---|---:|---:|---:|
| BM25, the textbook method | 49.6% | 31.6% | 41.8% |
| Character n-grams | 49.1% | 42.5% | 45.6% |
| Study desk, first version | 45.6% | 42.3% | 31.3% |
| **Study desk, now** | **51.6%** | **48.1%** | **42.4%** |
| *Experiment: words and meaning together* | *53.4%* | *49.0%* | *46.8%* |

* **The first version was worse than the textbook.** Its bonuses for names helped short questions such as "what is a left join", and hurt longer ones. The new settings were chosen on one half of the lessons and tested once on the other.
* **On real-life cases it does not win.** It is level with BM25. The right lesson is in *first* place in only 19 percent of them, because the story and the lesson often use different words.
* **Search by meaning is the next step.** Word vectors alone are much worse, but together with the words they find more. They are not built in yet: 16 MB for a few more hits in a hundred.
* **Repairing typing mistakes is the most useful part.** Without it, two mistakes in a question cut the mean reciprocal rank from 0.40 to 0.24. With it, it stays at 0.37.

### 2. Can the evaluator be trusted?

In the prompt lab you write a prompt, a model answers, and code checks the answer. A review from outside gave the first evaluator "Cats eat fish." as an explanation of gravity. It passed. So the evaluator got a test of its own: 222 answers, some right, some wrong on purpose.

| | first version | now |
|---|---:|---:|
| Wrong answers that pass | 49 of 162 | 0 of 162 |
| Right answers that fail | 1 of 60 | 0 of 60 |
| Real answers of the small model that pass | 92 of 420 | 48 of 420 |

The zeros only say that the known holes are closed. Some of the 48 are still wrong: a winter jacket "perfect for a hot day" passes. How often that happens has to be decided by a person, and [this page](https://leolaleo.github.io/study-desk/evaluation/label/) is made for it.

### 3. Does a better prompt help a very small model?

21 tasks, two wordings, ten answers each, from a model with 135 million weights.

![Share of answers that are right in form and facts, for the plain task and the worked prompt](evaluation/figures/prompts.png)

The worked prompts are right in **16%** of the answers and the plain tasks in **7%**. The difference of 9.5 points is not certain: the 95% interval runs from -1 to +23. With the first evaluator the same answers gave +14 points and an interval above zero. **A weak evaluator would have turned a "perhaps" into a "yes".**

## Architecture

![Lessons are plain text. core.js reads them and feeds the search index, the pages and the reward game. The pages use Python, R, SQLite and a small language model, all on this computer](docs/media/architecture.webp)

The problem behind the architecture: a page opened from a folder may not load data files. The browser blocks it. Ordinary scripts are allowed. So everything is a script, from the lessons to the Python interpreter and the weights of the language model. That is why a double click is enough.

A few pieces worth reading:

| File | The idea |
|---|---|
| [`js/memory.js`](js/memory.js) | Search with BM25, repair of typing mistakes, and a measure of how much of a question the best lesson really covers |
| [`tools/walk.py`](tools/walk.py) | A program that explains programs. It reads the syntax tree, runs the code once, and writes one sentence for each line with the real value |
| [`js/run.js`](js/run.js) | Python in a background worker, from files on disk, without a server. An endless loop is stopped after 60 seconds |
| [`js/streak.js`](js/streak.js) | Honest study time: the clock stops in another tab, after four quiet minutes, and asks a question if only the mouse has moved |
| [`js/planets.js`](js/planets.js) | Gravity on round worlds, on a canvas, without a game engine |

## How I designed it

Every part began with my own requirement: the lessons, the games, the music, the rest screen, the reward. I used each version myself, decided what was wrong with it, and sent it back until it was what I had in mind. The reward game took three rounds.

![Three versions of the reward game. First: joining stars. Second: a small person on a planet with a garden. Final: planets that obey gradient descent and k-means](docs/media/game-story.webp)

| Part | What I did not accept | What I decided |
|---|---|---|
| **Focus sounds** | The first three sounded the same | 16 clearly different sounds, which can be mixed |
| **Teacher's voice** | It read like a machine, without any energy | A livelier voice, with a choice of accent and speed |
| **Teacher's face** | A human face that was disturbing to look at | No face. She is only a voice |
| **Code explanations** | "Brought in from a library" explains nothing | Say what the library is *for*, so that a complete beginner understands |
| **Study time** | A clock that keeps running while I am in another tab | Only real study counts, and the streak depends on it |
| **Breaks** | Having to remember the break myself | The page goes dark on its own |
| **Prompt lessons** | Only reading about prompts | Write one and see a real answer |
| **Translation** | Only a part of the page changed its language | Removed. One complete language is better than many half-finished ones |
| **Internet and accounts** | Any part that stops without a connection | Everything runs offline |

### What has to pass before a change counts

| Check | What it catches |
|---|---|
| [`tools/check.js`](tools/check.js) | the format of all lessons, problems and questions, and all 313 SQL queries, which are really run |
| [`tools/check_code.py`](tools/check_code.py) | 2,230 pieces of Python: every example runs, every model solution passes its own tests |
| [`tools/test-search.js`](tools/test-search.js) | each step of the search alone: words, spelling, score, names, confidence, passages |
| [`tools/check-teacher.js`](tools/check-teacher.js) | whether she finds known lessons and admits when a topic is not there |
| [`evaluation/check_evaluator.py`](evaluation/check_evaluator.py) | whether the evaluator accepts wrong answers or rejects right ones |
| [`tools/check_offline.py`](tools/check_offline.py) | whether every engine works with the network switched off |

All of them run on GitHub after each change. How the content was read and corrected is in [docs/how-it-was-checked.md](docs/how-it-was-checked.md).

## Run it

**Online:** [leolaleo.github.io/study-desk](https://leolaleo.github.io/study-desk/)

**Without internet:** [download it](https://github.com/leolaleo/study-desk/archive/refs/heads/main.zip) (about 250 MB), extract it, switch off your internet, and double-click `index.html`. Chrome and Edge work best.

<details>
<summary><strong>Run the checks and the evaluation</strong></summary>

```sh
node tools/check.js
node tools/check-teacher.js
node --test tools/test-search.js
pip install -r tools/requirements.txt    # Python 3.12, the versions that ship with the desk
python tools/check_code.py
pip install playwright && playwright install chromium
python tools/check_offline.py            # opens the desk with the network switched off
python evaluation/check_evaluator.py

pip install -r evaluation/requirements.txt
node evaluation/export-search.js         # asks the search all questions, about 5 minutes
jupyter notebook evaluation/evaluation.ipynb
```

</details>

<details>
<summary><strong>Repository layout</strong></summary>

```
index.html        the page
css/, js/         the program: plain JavaScript, no framework, no build step
content/          lessons, problems and questions as plain text
evaluation/       notebook, data and results
tools/            checks and small build programs
docs/             how it was checked, how to add lessons, pictures
python/ rlang/ lib/ voice/ read/ llm/     engines made by others, see NOTICE.md
```

`python tools/one-file.py` packs everything into one HTML file.

</details>

## Limits

* No outside expert has reviewed the lessons. Expect mistakes among 2,308 of them. Each lesson has a place to note one.
* So far one person has studied with it. Whether others learn better with it has not been measured.
* The evaluator has not been compared with the judgement of a person yet.
* The search counts words. A question that means the same in completely different words is often missed.
* The built-in language model is tiny. It is good for seeing what a prompt changes, not for answers.
* The content is from December 2026.

## Everything it does

### Machine learning you can walk on

After seven days of study in a row, a small planet opens. You are a tiny person on it. On some planets the law of nature is an idea from a lesson. Nobody explains it and nobody asks a question. You walk, push and carry, and afterwards the idea has a name.

| k-means | Gradient descent |
|---|---|
| ![The planet of three fires: at each ring of the gong everybody goes to the nearest fire, then each fire moves to the middle of its people](docs/media/game-kmeans.gif) | ![The snowball rolls over a hill into the deepest valley](docs/media/game-gradient-descent.gif) |
| Everybody chooses the nearest fire. Then each fire moves to the middle of its people. Ring the gong until nothing changes. A bad start can end badly, just as in real life. | The snowball only feels the slope under itself, so it stops in the nearest valley. The deepest one is behind the hill, and it needs a push. |

There are six more: sorting by comparing two neighbours, a bell curve made of falling pebbles, a planet with a memory of three seconds, binary numbers as lanterns, recursion as a door into the same planet, and a decision tree that sends everybody to bed.

The game is a reward and not a trap. It closes after three trips or 30 minutes, and its garden only grows while you study.

<details>
<summary><strong>Study, practice, prompt lab, test and teacher</strong></summary>

<br />

**Study.** Each lesson goes from an everyday picture to the main idea, the steps, the words, code that runs, and a quick check. Under each program there is a button that explains it line by line, *with the value that each line really produced*. Tap any name, for example `DummyClassifier`, and a bubble says what it is for.

![A program explained line by line](docs/media/linebyline.webp)

**Practice.** 825 problems in Python, SQL, pandas, models from scratch, and finding bugs. Your code runs on the page and is checked at once. Under each solution there is a picture from everyday life, the trick, the usual mistake, and a player that shows what the computer remembers after each line.

![The explanation under a solution](docs/media/explained.webp)

**Prompt lab.** You write a prompt, a model answers, and code checks the result. "Write it nicely" is not a test. "Exactly three lines, each under 16 words" is.

![A mission in the prompt lab](docs/media/mission.webp)

**Test.** 342 real-life cases, quick rounds, timed exams and flashcards. After each answer you say whether you were sure. *Sure and wrong* is a blind spot, and it comes back first.

**Teacher.** You can type or talk, and interrupt her. She answers from the lessons, without a language model, and says so when something is not on the desk. If you have [Ollama](https://ollama.com), she can go further.

</details>

<details>
<summary><strong>Rest: the rhythm of a day, 32 break games, 16 calculated sounds</strong></summary>

<br />

Learning needs breaks, so I planned them as carefully as the lessons.

![The rhythm of a study day: four rounds of 25 minutes with short breaks, then a long one. Seven days in a row open the planets](docs/media/rhythm.webp)

**The page tells you to rest.** When a round ends, the screen goes dark by itself and becomes a night sky, rain on a window, a moon over the sea or a slow breathing circle. When the break is over, the sun rises.

![The rest screen: stars, rain, the sea, breathing, and a sunrise at the end](docs/media/rest.gif)

**32 small games for the break.** Some calm you down, some make you think, some train attention.

![Eight of the break games: koi pond, garden, mandala, fireworks, sand garden, pendulums, falling sand and wind chimes](docs/media/games.gif)

**16 sounds to focus with.** Not one is a recording. Rain is thousands of tiny random clicks, a bird is a tone that bends, and the piano is a sum of sine waves. Up to three can play together, for example rain and piano.

![Spectrograms of the 16 focus sounds](docs/media/sounds.webp)

</details>

<details>
<summary><strong>The 21 subjects</strong></summary>

<br />

I chose the subjects for the work of a data analyst, data scientist and AI engineer, and approved each one. Every subject climbs from a first step to expert topics.

![Lessons per subject, in four levels: Start, Build, Advanced, Expert](docs/media/subjects.webp)

| Subject | Lessons | From | To |
|---|---|---|---|
| Python | 151 | your first program | concurrency, memory, algorithms |
| Working with data | 162 | kinds of data, NumPy, pandas | Polars, DuckDB, data contracts |
| SQL and databases | 150 | your first query | query plans, transactions, warehouses |
| Statistics and maths | 150 | averages and chance | causal methods, convexity |
| Machine learning basics | 150 | what learning means | shift, theory, conformal prediction |
| Models | 150 | linear regression | Gaussian processes, reinforcement and graph learning |
| Deep learning | 157 | one neuron | diffusion, large-scale training |
| Language models and AI | 160 | preparing text | a tiny GPT, serving, long context |
| Building real systems | 171 | the terminal | Kubernetes, LLM serving, privacy |
| Prompts and agents | 104 | a prompt is a briefing | agent briefs, context, specifications |
| Computer vision | 98 | a pixel | detection, tracking, 3D, small devices |
| Maths for AI | 101 | a vector is a step | SVD, information, limits, proofs |
| R | 97 | the first vector | models, reports, packages |
| Natural language | 72 | word forms, opinions | translation, speech, voices, little-data languages |
| BI tools and product sense | 80 | which tool, star schema | DAX, Tableau LOD, product cases, semantic layer |
| Cloud and big platforms | 79 | three clouds, one idea | AWS, BigQuery, Spark, Databricks, MLflow, agents, serving |
| How computers compute | 69 | bits, processors | memory, graphics cards, parallel work, networks, compression |
| Responsible AI and law | 64 | who can be hurt? | EU AI Act, bias audit, masking, red teaming, incidents |
| Time series and forecasting | 50 | data with a clock | ARIMA, state space models, foundation models, causal impact |
| Health and biology data | 53 | pulse, units, codes | survival, genes, single cells, imaging, haemodynamics |
| Spreadsheets | 40 | a cell and a formula | lookups, pivot tables, Power Query, LET, checking other people's sheets |

</details>

<details>
<summary><strong>Paths, revision, labs, spreadsheet, phone</strong></summary>

<br />

| | |
|---|---|
| **Find your way.** Seven playful choices lead to one of seven paths, such as data analyst, data scientist or AI engineer. Each stop ends with ten questions. | ![A path as a map](docs/media/path.webp) |
| **Revision.** A lesson comes back after 1, 3, 7, 16, 35, 90 and 180 days. While it fades, its title loses letters. | ![The calendar of the year](docs/media/calendar.webp) |
| **Labs.** Twelve small working models: train a neural network, slide a filter over a picture, run 300 A/B tests without any real effect. | ![Training a small neural network](docs/media/lab.webp) |
| **A working spreadsheet** with more than 60 functions, from `SUM` to `XLOOKUP`, and tasks that are checked twice with other numbers. | ![The spreadsheet](docs/media/sheet.webp) |
| **On a phone** it can be installed from the web address and then works offline too. | <img src="docs/media/phone-lesson.webp" width="240" alt="A lesson on a phone" /> |

</details>

## Licence

Copyright (c) 2026 Abhirami Kathirvel. The source can be read here, but this is not an open source licence. See [LICENSE](LICENSE). Python, R, SQLite, the voices, the language model and the fonts belong to others and keep their own licences, listed in [NOTICE.md](NOTICE.md).

Made by [Abhirami Kathirvel](https://github.com/leolaleo) · [Portfolio](https://abhirami-kathirvel.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/abhirami-kathirvel-a49a7b223/)
