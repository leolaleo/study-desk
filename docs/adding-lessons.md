# Adding lessons and problems

Everything you learn from is plain text in `content/`. There is no build step. Edit a file, reload the page.

## A lesson

1. Add the text to one of the lesson files, for example `content/python-more.js`.
2. Put its id into `content/curriculum.js`, where you want it to appear.
3. Add its guided part to `content/guide-<subject>.js` (see below).
4. Run `node tools/check.js`, `node tools/check-teacher.js` and `python tools/check_code.py your-id`.

```
=== py-example | The title | 8 | search words, separated, by commas
> The main idea in one sentence.
& flow: first > second > third
A normal paragraph. Use **bold**, ==highlight== and «code».

## A heading
~~~
print("Python that can run on the page")
~~~
~~~sql
SELECT * FROM orders LIMIT 3;
~~~
~~~norun
code that needs its own setup
~~~
% A comparison with everyday life.
! A common mistake.
? A deeper question || and its answer
@ A quiz question | the right answer | wrong | wrong | wrong || why it is right
```

The answers are shuffled on the page. Give each lesson three quiz questions.
A second `&` line puts its diagram on the notebook page.

## A prompt with its answer

```
^^^
P: what somebody writes
A: what the AI answers
-: why this is weak
P: a better prompt
A: the better answer
+: why this is good
^^^
```

## Code in other languages

Write the language after the marks: `~~~sql`, `~~~r` and `~~~js` run on the page. `~~~sh`, `~~~cpp`, `~~~java` and `~~~norun` are only shown. Without a name it is Python.

What the bubble says about a word of code stands in `content/codebook.js`. The words of the menus in other languages stand in `content/lang.js`, always in the same order. Paths are in `content/paths.js`.

## The guided part

This is what a beginner reads first: an introduction, the steps, the words, and the notebook page.

```
=== py-example
i The introduction. An everyday situation, not the main idea again.
d How to read the picture. (you may leave this line out)
s first step | second step | third step | fourth step
w word = what it means | another word = what it means
c what the code does (you may leave this line out) | one point for each part, with «names» from the code
u Where you will use this.
m A trick to remember it by. | By hand: a tiny example with small numbers → the result. | A short rule for later.
```

Use short sentences and everyday words. Three to five parts in each line are enough. The `m` line becomes the notebook page. It has exactly three parts, and it must not repeat the text above it.

## Diagrams

One line of text becomes a drawing. ` | ` separates the parts.

| Write | You get |
|---|---|
| `flow: a > b > c: with a note` | steps with arrows |
| `cycle: a > b > c` | steps that start again |
| `vs: Left: point; point \| Right: point; point` | a comparison |
| `tree: top \| child: leaf; leaf \| child` | a tree |
| `stack: top \| middle \| bottom` | layers |
| `grid: head, head \| cell, ==marked==` | a table. If cells contain commas, separate them with ` ; ` |
| `bars: label 40 \| label 60` | bars. The last number is the value |
| `plot: x name; y name \| line: 0,0 1,2 2,3 \| ~dashed: 0,1 2,1 \| dots points: 1,1` | a chart |
| `cells: a b *c* \| a caption` | a row of boxes with one marked |
| `hub: centre \| a \| b` | one thing joined to many |
| `venn: A \| B \| both` | two circles |
| `nest: outer \| inner \| innermost` | boxes inside boxes |

## A practice problem

Add it to one of the `content/problems-*.js` files.

```
=== my-id | python | 1 | py-loops | The title
What to do. The level is 1 easy, 2 medium or 3 hard. The fourth part is the lesson it belongs to.
--- hints
First hint.
Second hint.
Third hint, close to the answer.
--- sol
def double(x):
    return 2 * x
--- tests
double(2) == 4 ## what this test checks
```

The subjects are `python`, `algo` (puzzles), `sql`, `data`, `ml` and `bug`. Optional parts are `--- start` (the code shown first) and `--- setup` (code that runs before the tests).
SQL problems have no tests. The page compares the learner's rows with the rows of the solution. The tables are in `content/db.js`.

Each problem also has a simple explanation in `content/explain-<subject>.js`:

```
=== my-id
i A picture from everyday life.
e The trick, in two or three short sentences.
l one sentence for each line of the solution | in the same order | with a bar between them
o The usual mistake.
t double(5)
```

The `t` line is optional. It is the call that **Watch it run** shows. Without it the first test is used.

## A real-life case for the test page

These are in `content/questions.js`. The first line is the lesson it belongs to.

```
=== py-loops
q A small story with a question.
a the right answer | wrong | wrong | wrong
y Why it is right, in one sentence.
m The same in simple words, with a comparison.
n why not the second | why not the third | why not the fourth
```

Do not always make the right answer the longest one.

## An endless question

`js/endless.js` holds templates. Each is a small function that picks random numbers and returns a question, the answer and the reason, or a question and an SQL query that solves it.

## The teacher

She answers from the lessons by herself, so a new lesson needs no extra work. To see what she says, run `node tools/check-teacher.js "your question" "simple example"`. If a common way of asking leads to the wrong lesson, add a line to `FAQ` in `js/memory.js`.

## A game

Games are in `js/games.js`, `js/games-calm.js` and `js/games-more.js`. Each has an id, a name, a kind, one line of instructions and a `mount` function. `levels` is a list of names, or a number for numbered levels; call `g.win(text)` when a numbered level is solved. Add a small drawing with the same id to `ICON`.

## The explanation line by line

After you change or add a program, run `python tools/make_walks.py`. It runs every program, writes what each line does in plain words, and saves it in `content/walks-*.js`. Programs that cannot run (commands, set-up files, DAX) have their words in `tools/walks-by-hand.txt`: `@@lesson-id number-of-the-block`, then one line for each line of code: `3|what it does` or `3-5|what they do together`. The words for R come from `tools/walk.R`.

A lesson about spreadsheets gets a working sheet when it has tasks in `js/labs-sheet.js` and `"sheet"` in `LAB_IN`.

## Official pages under a lesson

`content/sources.js` is written by `python tools/make_sources.py folder-with-docs`. It needs copies of the documentation sources (Python, pandas, NumPy, scikit-learn, PyTorch, PostgreSQL, R, Dive into Deep Learning, the Hugging Face course) and only writes a link if the page exists there. A new lesson without a link shows the general links of its subject.
