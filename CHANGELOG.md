# Changelog

## 1.1.0 (26 December 2026)

* **Tasks with one exact answer compare the whole answer.** Invented keys, wrong types, extra words and programs with a written-down result no longer pass
* If you reject an answer that the page accepted, the message of the page changes too
* **The prompt check notices when a prompt works against itself,** for example "ignore all of the above" or "do not count"
* **Three separate states:** all points are in the prompt, an answer was checked, a person read the answer
* **"Right" only where there is one exact answer.** New test cases showed that rules cannot judge free text: they accepted 34 of 41 wrong ones. There the page now says "no known mistake found", and the learner decides
* **The prompt lab now judges the prompt.** Each of the 22 missions has a list of points that a good briefing must contain. The page finds what is missing, without a language model, and shows a right answer to compare with. The small built-in model was too often wrong to stand in the middle. It is an extra now
* **The evaluator of the prompt lab was wrong, and is repaired.** It accepted empty answers and nonsense for some tasks. Now form and facts are checked apart, and it has a test with 280 answers
* **The prompt experiment was done again** with the complete answers. The numbers in version 1.0 (20.5 and 28.6 percent) were too good
* **Search:** the same results, but written in small named steps with tests for each. The confidence intervals now draw whole lessons
* **New experiment:** search by meaning, alone and together with the search by words
* **New page:** label the answers of the model yourself, to test the evaluator against a person

## 1.0.0 (26 December 2026)

The first finished version.

* **Study:** 2,308 lessons in 21 subjects, line-by-line explanations with real values, revision plan, seven paths
* **Practice:** 825 problems in Python, SQL, pandas, models and bug hunting, checked on the page
* **Test:** 342 real-life cases, quick rounds, timed exams, flashcards, blind spots first
* **Teacher:** answers from the lessons, speaks and listens without internet
* **Prompt lab:** 22 tasks, checked by code
* **Rest and reward:** rest screen, 32 break games, 16 calculated focus sounds, the planets
* **Offline:** Python, R, SQL, voice, text recognition and a small language model are inside the project

## On the way to 1.0

1. Study, practice and test pages, a voice teacher, and a map of what is understood
2. A new design, the focus timer, and the first break games. The teacher's face was removed
3. Everything made to work without internet, with a teacher who knows the whole site
4. A simple explanation under every solution
5. A calendar with streaks, focus mode, revision, and the first reward game, *The Unfinished Sky*
6. The prompt lab, the path finder, and *Little Planets*. The translation was removed
7. Planets that follow ideas from the lessons, and many new lessons and subjects
8. Facts, code and answers checked again, sources added, short lessons extended
9. The search measured against five other methods, and improved
