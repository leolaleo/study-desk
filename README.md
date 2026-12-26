<img src="docs/media/hero.webp" alt="Study desk. A place to learn data and AI that I designed for myself: study, practise, test, rest, and play inside the ideas." />

# Study desk

[![check](https://github.com/leolaleo/study-desk/actions/workflows/check.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/check.yml)
[![works offline](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml/badge.svg)](https://github.com/leolaleo/study-desk/actions/workflows/offline.yml)
[![version 1.0](https://img.shields.io/badge/version-1.0-f3cf63)](https://github.com/leolaleo/study-desk/releases)
[![live site](https://img.shields.io/badge/live_site-open-3987e5)](https://leolaleo.github.io/study-desk/)

**What if one page could teach you data science, run your code, test you, notice what you are about to forget, and let you play k-means as a game?**

I designed Study desk to prepare myself for real data work. It holds 2,308 lessons in 21 subjects, 825 coding and SQL problems, a teacher you can talk to, 32 small games for the breaks, and a reward game whose planets obey the ideas from the lessons. It needs no account, no server and no internet: Python, R, SQL, the voice and even a small language model run on your own computer.

**[Try it live](https://leolaleo.github.io/study-desk/)** · [What it does](#what-it-does) · [Rest and reward](#rest-is-part-of-the-design) · [Does it work?](#does-it-work) · [How I designed it](#how-i-designed-it) · [Run it](#run-it)

![A tour: the start page, a lesson, running code, the line-by-line explanation, a solved problem and the teacher](docs/media/tour.gif)

<sub>The progress in the pictures is example data.</sub>

## Finished, and it works offline

Version 1.0 is complete. You can use it right now, in two ways:

* **Open it:** [leolaleo.github.io/study-desk](https://leolaleo.github.io/study-desk/)
* **Keep it:** [download version 1.0](https://github.com/leolaleo/study-desk/archive/refs/tags/v1.0.0.zip) (about 250 MB), extract it, switch off your internet, and double-click `index.html`

After every change, a test on GitHub opens the desk **with the network switched off**. It runs Python, R and SQL, asks the teacher a question, lets her speak, and gets an answer from the small language model. It also makes sure that the page sends nothing to the internet. See [`tools/check_offline.py`](tools/check_offline.py) and the [changelog](CHANGELOG.md).

## Where to look first

| If you care about | Open | What you will find |
|---|---|---|
| **Machine learning and search** | [evaluation/evaluation.ipynb](evaluation/evaluation.ipynb) | A search engine tested on 3,257 questions against BM25, TF-IDF, character n-grams and LSA. The first version lost. The notebook shows why, and what changed |
| **Evaluating language models** | [content/missions.js](content/missions.js), [evaluation/run_prompts.py](evaluation/run_prompts.py) | 22 tasks where code decides whether an answer is right: valid JSON, exact format, working function, prompt injection |
| **Data analysis and SQL** | [evaluation.ipynb, section 5](evaluation/evaluation.ipynb), [js/streak.js](js/streak.js) | An error analysis in SQL, and the definition of a metric that is hard to cheat: what counts as a minute of study? |
| **Product thinking** | [How I designed it](#how-i-designed-it) | What I required, what I sent back, and what has to pass before a change counts |
| **Front end** | [the live page](https://leolaleo.github.io/study-desk/), [js/planets-ideas.js](js/planets-ideas.js) | Plain JavaScript without a framework, 32 break games, and a physics game drawn on a canvas |

## Machine learning you can walk on

After seven days of study in a row, a small planet opens. You are a tiny person on it. On some planets the law of nature is an idea from a lesson. Nobody explains it and nobody asks a question. You walk, push and carry, and afterwards the idea has a name.

| k-means | Gradient descent |
|---|---|
| ![The planet of three fires: at each ring of the gong everybody goes to the nearest fire, then each fire moves to the middle of its people](docs/media/game-kmeans.gif) | ![The snowball rolls over a hill into the deepest valley](docs/media/game-gradient-descent.gif) |
| Everybody chooses the nearest fire. Then each fire moves to the middle of its people. Ring the gong until nothing changes. A bad start can end badly, just as in real life. | The snowball only feels the slope under itself, so it stops in the nearest valley. The deepest one is behind the hill, and it needs a push. |

There are six more: sorting by comparing two neighbours, a bell curve made of falling pebbles, a planet with a memory of three seconds, binary numbers as lanterns, recursion as a door into the same planet, and a decision tree that sends everybody to bed.

The game is a reward and not a trap. It closes after three trips or 30 minutes, and its garden only grows while you study.

## Rest is part of the design

Learning needs breaks, so I planned them as carefully as the lessons.

![The rhythm of a study day: four rounds of 25 minutes with short breaks, then a long one. Seven days in a row open the planets](docs/media/rhythm.webp)

**The page tells you to rest.** When a round ends, the screen goes dark by itself and becomes a night sky, rain on a window, a moon over the sea or a slow breathing circle. When the break is over, the sun rises.

![The rest screen: stars, rain, the sea, breathing, and a sunrise at the end](docs/media/rest.gif)

**32 small games for the break.** Some calm you down, some make you think, some train attention.

![Eight of the break games: koi pond, garden, mandala, fireworks, sand garden, pendulums, falling sand and wind chimes](docs/media/games.gif)

**16 sounds to focus with.** Not one is a recording. Rain is thousands of tiny random clicks, a bird is a tone that bends, and the piano is a sum of sine waves. Up to three can play together, for example rain and piano.

![Spectrograms of the 16 focus sounds](docs/media/sounds.webp)

## What it does

**Study.** Each lesson goes from an everyday picture to the main idea, the steps, the words, code that runs, and a quick check. Under each program there is a button that explains it line by line, *with the value that each line really produced*. Tap any name, for example `DummyClassifier`, and a bubble says what it is for.

![A program explained line by line](docs/media/linebyline.webp)

**Practice.** 825 problems in Python, SQL, pandas, models from scratch, and finding bugs. Your code runs on the page and is checked at once. Under each solution there is a picture from everyday life, the trick, the usual mistake, and a player that shows what the computer remembers after each line.

![The explanation under a solution](docs/media/explained.webp)

**Prompt lab.** You write a prompt, a model answers, and code checks the result. "Write it nicely" is not a test. "Exactly three lines, each under 16 words" is.

![A mission in the prompt lab](docs/media/mission.webp)

**Test.** 342 real-life cases, quick rounds, timed exams and flashcards. After each answer you say whether you were sure. *Sure and wrong* is a blind spot, and it comes back first.

**Teacher.** You can type or talk, and interrupt her. She answers from the lessons, without a language model, and says so when something is not on the desk. If you have [Ollama](https://ollama.com), she can go further.

<details>
<summary><strong>More: paths, revision, labs, spreadsheet, phone</strong></summary>

<br />

| | |
|---|---|
| **Find your way.** Seven playful choices lead to one of seven paths, such as data analyst, data scientist or AI engineer. Each stop ends with ten questions. | ![A path as a map](docs/media/path.webp) |
| **Revision.** A lesson comes back after 1, 3, 7, 16, 35, 90 and 180 days. While it fades, its title loses letters. | ![The calendar of the year](docs/media/calendar.webp) |
| **Labs.** Twelve small working models: train a neural network, slide a filter over a picture, run 300 A/B tests without any real effect. | ![Training a small neural network](docs/media/lab.webp) |
| **A working spreadsheet** with more than 60 functions, from `SUM` to `XLOOKUP`, and tasks that are checked twice with other numbers. | ![The spreadsheet](docs/media/sheet.webp) |
| **On a phone** it can be installed from the web address and then works offline too. | <img src="docs/media/phone-lesson.webp" width="240" alt="A lesson on a phone" /> |

</details>

### The subjects

I chose the subjects for the work of a data analyst, data scientist and AI engineer, and approved each one. Every subject climbs from a first step to expert topics.

![Lessons per subject, in four levels: Start, Build, Advanced, Expert](docs/media/subjects.webp)

<details>
<summary><strong>Where each subject starts and where it ends</strong></summary>

<br />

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

## Does it work?

Two parts of the desk make decisions, so both were measured. Everything can be run again from [`evaluation/`](evaluation/).

### 1. Does the teacher find the right lesson?

The teacher has no language model. She searches 2,308 lessons and must find the one that answers the question, even with typing mistakes, and notice when there is none.

![Share of questions where the right lesson is among the first five, for six methods](evaluation/figures/search.png)

| Right lesson among the first five | 2,915 held-out questions | with typing mistakes | 342 real-life cases |
|---|---:|---:|---:|
| BM25, the textbook method | 49.6% | 31.6% | 41.8% |
| Character n-grams | 49.1% | 42.5% | **45.6%** |
| Study desk, first version | 45.6% | 42.3% | 31.3% |
| **Study desk, now** | **51.6%** | **48.1%** | 42.4% |

* **The first version was worse than the textbook.** Its hand-made bonuses helped short questions such as "what is a left join", and hurt every longer one. Nobody had noticed, because the questions it was tried with were short. The new settings were chosen on one half of the questions and tested once on the other.
* **On the real-life cases it does not win.** It is level with BM25, and character n-grams are slightly ahead. Both differences could be chance.
* **Repairing typing mistakes is the most useful part.** Without it, two mistakes in a question cut the mean reciprocal rank from 0.40 to 0.24. With it, it stays at 0.37.
* **She mostly knows what she does not know.** Of 60 questions about cooking, travel and sport she turned away 58. "How do I tie a bow tie?" led her to SQL ties.

Some of the questions only make sense inside their lesson ("Which number for the colour?"), so no method gets near 100 percent.

### 2. Does a better prompt help a very small model?

The built-in model has 135 million weights. It got 21 tasks from the prompt lab in two wordings, ten times each, and code checked the 420 answers.

![Share of answers that pass all checks, for the plain task and the worked prompt](evaluation/figures/prompts.png)

The worked prompts passed **28.6%** of the time and the plain tasks **20.5%**. The gain of 8 points is not certain: with only 21 tasks, the 95% interval runs from -4 to +21. The single tasks say more. For clean JSON the worked prompt went from 1 to 10 out of 10, and for ignoring an order hidden in a text from 4 to 9. For a simple SQL query it went from 7 down to 1. Ten tasks stayed at zero in both wordings, because a better prompt cannot give a model what it never learned.

## How it works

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

The first version is still there as one of the break games, so you can compare them yourself.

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

With 2,308 lessons, "looks fine" is not enough, so everything that can be tested is tested:

| Check | What it catches |
|---|---|
| [`tools/check.js`](tools/check.js) | the format of all lessons, problems and questions, and all 313 SQL queries, which are really run |
| [`tools/check_code.py`](tools/check_code.py) | 2,230 pieces of Python: every example runs, every model solution passes its own tests |
| [`tools/check-teacher.js`](tools/check-teacher.js) | whether she finds known lessons and admits when a topic is not there |
| [`evaluation/`](evaluation/) | whether the search is better than a method from the textbook. It was not, until this check existed |
| [`tools/check_offline.py`](tools/check_offline.py) | whether every engine works with the network switched off |

The first three and the last one run on GitHub after each change. How the content was read and corrected is in [docs/how-it-was-checked.md](docs/how-it-was-checked.md).

**Tools:** plain JavaScript, HTML and CSS, Python for the evaluation, GitHub Actions for the checks. The code and the lesson drafts were written with an AI coding assistant (Claude), to my design and requirements.

## Run it

**Online:** [leolaleo.github.io/study-desk](https://leolaleo.github.io/study-desk/)

**On your computer, without internet:** [download version 1.0](https://github.com/leolaleo/study-desk/archive/refs/tags/v1.0.0.zip), extract it, and double-click `index.html`. The project is large (about 330 MB), because Python, R, the voices and a language model are inside. Chrome and Edge work best.

**The checks:**

```sh
node tools/check.js
node tools/check-teacher.js
pip install -r tools/requirements.txt    # Python 3.12, the versions that ship with the desk
python tools/check_code.py
pip install playwright && playwright install chromium
python tools/check_offline.py            # opens the desk with the network switched off
```

**The evaluation:**

```sh
pip install -r evaluation/requirements.txt
node evaluation/export-search.js                 # asks the search all questions, about 3 minutes
jupyter notebook evaluation/evaluation.ipynb
```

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
* The built-in language model is tiny. It is good for seeing what a prompt changes, not for answers.
* The search counts words. A question that means the same in completely different words is often missed.
* The content is from December 2026.

## Licence

Copyright (c) 2026 Abhirami Kathirvel. The source can be read here, but this is not an open source licence. See [LICENSE](LICENSE). Python, R, SQLite, the voices, the language model and the fonts belong to others and keep their own licences, listed in [NOTICE.md](NOTICE.md).

Made by [Abhirami Kathirvel](https://github.com/leolaleo) · [Portfolio](https://abhirami-kathirvel.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/abhirami-kathirvel-a49a7b223/)
