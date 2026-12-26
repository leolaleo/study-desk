# How the content was checked

State: 25 December 2026

The reading and the corrections were done by the coding agent that also drafted the lessons, with the tools below. No human expert has read all of it. That is why everything that can be decided by running it is run.

| What | How | Result |
|---|---|---|
| 2,308 lessons | The main idea of each lesson was read again. In the 1,108 short chapters also the code, its printed result, the picture and the example. The longer texts were checked when they were written, and not again word by word. | corrections below |
| 5,818 quick questions | Question, right answer and reason were read again. `tools/check.js` makes sure that the four answers are different and that one is marked as right. | corrections below |
| 342 real-life cases | Checked when they were written, not read again in this round. | |
| Code in the lessons, solutions of the 825 problems | Python: 2,230 pieces were run with `tools/check_code.py`. SQL: 313 queries were run with `tools/check.js`. R: run while the line-by-line explanations were made. Terminal commands, C++, Java and code that needs its own setup were not run. | no errors |
| Official pages | 1,465 lessons have links of their own, to 733 different pages. `tools/make_sources.py` looks up each name in the source files of the documentation and writes a link only if the page exists. The text of the lessons was not compared with every page. | |
| The page in the browser | All lessons were opened at 1,300 and 390 pixels width. | no errors, nothing wider than the screen |
| Damaged data | The page was started with 416 kinds of damaged saved data, with blocked and with full storage, and with ten missing files, one after the other. | it opens each time and says what is missing |

## What was corrected

| Lesson | Correction |
|---|---|
| May an axis start above zero? | A bar was said to look twice as tall. With these numbers it is two and a half times. |
| A smaller table without losing anything | It becomes several times smaller, not always a fifth. |
| When do you stop looking? The 37 percent rule | With ten flats one looks at three before choosing, not at four. |
| Two changed the same line | The picture of a conflict in a file stood upside down. |
| Things that are simply forbidden | In July 2026 the EU added two more bans. They were missing. |
| Percent, ratios and safe division | One divided by four is 0 in PostgreSQL and SQLite, but 0.25 in MySQL. The question now names the database. |
| Indexes: how lookups get fast | An index on two columns *usually* does not help a filter on the second one alone. Newer databases know exceptions. |
| Counting the weights of a network | The question asked for weights but counted the bias as well. |

The short chapters were also too short: 1,108 of them had only one question and little text. Each one got a paragraph with worked numbers and a second question.

## What this check is not

No teacher and no outside expert has reviewed the content. With this amount of text there are probably more mistakes. Before you use something at work or in a thesis, compare it with the official page under the lesson. Lessons about health and law explain how things work and are no advice for a single case.

Found a mistake? Under each lesson there is a place to note it. Or open an issue here.
