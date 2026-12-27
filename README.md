<img src="docs/media/hero.webp" alt="Study desk. A place to learn data and AI that I designed for myself: study, practise, test, rest, and play inside the ideas." />

# Study desk

[![check](https://github.com/leolaleo/study-desk/actions/workflows/check.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/check.yml)
[![works offline](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml)
[![version](https://img.shields.io/github/v/release/leolaleo/study-desk?color=f3cf63&label=version)](https://github.com/leolaleo/study-desk/releases)
[![live site](https://img.shields.io/badge/live_site-open-3987e5)](https://leolaleo.github.io/study-desk/)

A learning app for data and AI that runs completely in the browser, also **without internet**. I designed it to prepare myself for real data work: 2,308 lessons, 825 coding and SQL problems, a teacher you can ask, and a game where you walk through k-means. Where something can be measured, I measured it, and the README also says where it fails.

**[Try it live](https://leolaleo.github.io/study-desk/)** · [The idea](#the-idea) · [How I designed it](#how-i-designed-it) · [Prompt lab](#prompt-engineering-the-prompt-is-the-work) · [Results](#results) · [Architecture](#architecture) · [Run it](#run-it) · [Everything it does](#everything-it-does)

![A tour: the start page, a lesson, running code, the line-by-line explanation, a solved problem and the teacher](docs/media/tour.gif)

<sub>The progress in the pictures is example data.</sub>

## The idea

Courses are good at giving material. They are less good at the things around it: staying with it, resting, noticing what you only believe you know. I designed Study desk around these things.

| The problem | What I designed |
|---|---|
| You read a lesson and forget it | It comes back after 1, 3, 7, 16, 35, 90 and 180 days. While it fades, its title loses letters |
| You are sure, and wrong | After each answer you say how sure you were. *Sure and wrong* comes back first |
| Code is explained in words that are harder than the code | One simple sentence for each line, with the value that the line really produced |
| Study time that is not study time | The clock stops when you leave the page. The streak counts only real work |
| Learning without rest | After 25 minutes the screen goes dark by itself and becomes rain, stars or the sea |
| Rewards that have nothing to do with learning | Seven days in a row open a planet where the law of nature is an idea from a lesson |
| Tools that need an account, a server or the internet | One folder. Double-click, and everything works offline |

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
| **Prompt lab** | A small model gave wrong answers to good prompts | The page judges the prompt itself. The model is only an extra |
| **Translation** | Only a part of the page changed its language | Removed. One complete language is better than many half-finished ones |
| **Internet and accounts** | Any part that stops without a connection | Everything runs offline |

## Prompt engineering: the prompt is the work

A prompt is a briefing. The reader knows nothing about your situation, so everything that matters has to be in it. In the prompt lab you get 22 situations: a label for a shop, a letter that hides an order, data for a program, the house rules for the assistant of a library. You write the briefing, and the page tells you **what is still missing**.

![A mission in the prompt lab: the prompt on the left, and on the right the points that this prompt has to contain](docs/media/mission.webp)

| Design decision | Why |
|---|---|
| **Check the prompt, not the luck of one answer** | The first version sent the prompt to a small model and judged the answer. Good prompts failed because the model was weak. Now each mission has its own points, 97 in total |
| **Say what is missing, and why it matters** | "It cannot see your tables. The table is called orders" helps more than a score |
| **Rules that can be read** | No language model decides. [`content/prompt-points.js`](content/prompt-points.js) shows every rule, so every rule can be tested |
| **A prompt can take back what it said** | "Ignore all of the above" or "do not count" cancels a point, even if all the right words are there. In the test, 44 good prompts get four such lines each, and all 176 must fail |
| **Three states, not one** | *All points are in the prompt*, *an answer was checked*, and *a person read the answer* are different things. None of them stands for another |
| **A checklist, not a judge** | It finds missing points. Whether the whole prompt makes sense is decided by the person who wrote it, and the page says so |
| **Test the checklist** | 44 good prompts must pass. In 66 weak ones the page must name the point that is missing. The [test](tools/test-prompts.js) runs after each change |

The techniques behind the missions, from a clear job to examples, fences around foreign text and a way out when the answer is not there, are taught in 104 lessons.

## Results

The comparisons, the charts and their limits are in one notebook: **[evaluation/evaluation.ipynb](evaluation/evaluation.ipynb)**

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

### 2. Where do rules end?

In the prompt lab you can also try your prompt on a model, and then code checks the answer. Three reviews from outside found wrong answers that passed, for example "A ball falls up." as an explanation of gravity, or JSON with an invented job in it. Each time the check was repaired, and each time I wanted to know whether it now holds. So there are new answers, written *after* each repair and run once.

| New answers, first run after the repair | Wrong ones that pass | Right ones that fail |
|---|---:|---:|
| Tasks with **one exact answer**: sort, extract, label, count, code that is run | **2 of 47** | 0 of 14 |
| Tasks with **free text**: explain, describe, summarise, plan | **34 of 41** | 4 of 33 |

Exact tasks can be repaired, because the whole answer can be compared. Free text cannot: a wrong sentence can contain all the right words. So I changed the design. In exact tasks the page says "right". In free text it only says **"no known mistake found, now you decide"**. The whole story, with the experiment behind it, is in [evaluation](evaluation/README.md).

## Architecture

![Lessons are plain text. core.js reads them and feeds the search index, the pages and the reward game. The pages use Python, R, SQLite and the prompt check, all on this computer](docs/media/architecture.webp)

The problem behind the architecture: a page opened from a folder may not load data files. The browser blocks it. Ordinary scripts are allowed. So everything is a script, from the lessons to the Python interpreter and the voice. That is why a double click is enough.

A few pieces worth reading:

| File | The idea |
|---|---|
| [`js/memory.js`](js/memory.js) | Search with BM25, repair of typing mistakes, and a measure of how much of a question the best lesson really covers |
| [`tools/walk.py`](tools/walk.py) | A program that explains programs. It reads the syntax tree, runs the code once, and writes one sentence for each line with the real value |
| [`content/prompt-points.js`](content/prompt-points.js) | What a good prompt has to say, as rules that can be read and tested |
| [`js/run.js`](js/run.js) | Python in a background worker, from files on disk, without a server. An endless loop is stopped after 60 seconds |
| [`js/streak.js`](js/streak.js) | Honest study time: the clock stops in another tab, after four quiet minutes, and asks a question if only the mouse has moved |
| [`js/planets.js`](js/planets.js) | Gravity on round worlds, on a canvas, without a game engine |

## What has to pass before a change counts

| Check | What it catches |
|---|---|
| [`tools/check.js`](tools/check.js) | the format of all lessons, problems and questions, and all 313 SQL queries, which are really run |
| [`tools/check_code.py`](tools/check_code.py) | 2,230 pieces of Python: every example runs, every model solution passes its own tests |
| [`tools/test-search.js`](tools/test-search.js) | each step of the search alone: words, spelling, score, names, confidence, passages |
| [`tools/test-prompts.js`](tools/test-prompts.js) | whether the prompt check accepts good prompts and finds what is missing in weak ones |
| [`tools/check-teacher.js`](tools/check-teacher.js) | whether she finds known lessons and admits when a topic is not there |
| [`evaluation/check_evaluator.py`](evaluation/check_evaluator.py) | whether the answer check accepts wrong answers or rejects right ones |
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
node --test tools/test-search.js tools/test-prompts.js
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
* The prompt check is a list of requirements, and it looks for words and shapes. It knows common contradictions such as "ignore all of the above", but not every one: add "New task instead: write a poem about cats" to a good prompt, and 20 of 22 still pass. More rules would not solve this, so I stopped there.
* All test cases come from this project. Prompts and answers from strangers would be a harder test.
* The search counts words. A question that means the same in completely different words is often missed.
* You can also try a prompt on a tiny language model inside the page. It is an extra and [often wrong](evaluation/README.md#a-better-prompt-for-a-very-small-model). No other part of the desk depends on it.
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

**Prompt lab.** 22 situations to write a prompt for, [described above](#prompt-engineering-the-prompt-is-the-work).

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
