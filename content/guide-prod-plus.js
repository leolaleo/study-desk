/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== http
i You open a web page. In the half second before you see it, fifty small conversations take place. "Please give me the picture." "Here it is." "And the prices?" "First show me your card." They are all polite, and all follow the same rules.
d The request goes to the right, the answer comes back. The number 200 says: everything is fine.
s Write the verb and the address. | Add headers: who I am, what kind of data I bring. | An empty line, then the content. | The server looks: may you do that? Is it understandable? | It answers with a number, headers and content.
w URL = the address with its parts | header = information about the message | body = the content | status code = the result as a number
c The address is taken apart into server, path and values. | «server» is a tiny web server without a network. | The five requests give 201, 200, 404, 401 and 400. | Read them aloud. You now understand most messages of the web.
u APIs, web pages, language models, everything that talks over the internet.
m 2 fine, 3 somewhere else, 4 your fault, 5 my fault. | By hand: DELETE /orders/7 twice → first 204, then 404, and in both cases it is gone. | Something fails? Read the number first and then the text.

=== cli-tools
i You have a script that cleans files. Only you know that you must change line 12 for each file. On Friday your colleague wants to use it. You write her a long message. Or you spend ten minutes and turn it into a small tool that explains itself.
d Text flows from left to right. Your tool is one station. It does not need to know who comes before or after.
s Decide on one task. | Which settings does it need? Give them names and usual values. | Read from the input. | Results to the output, complaints to the error channel. | End with 0 or with an error number.
w stdin, stdout, stderr = in, out, and complaints | flag = a setting such as --n 5 | exit code = the number at the end | pipe = the output of one is the input of the next
c «argparse» makes the help and checks the values. | With «--min 5» only long words count. | Without any words it complains on the error channel and ends with 2. | In real life you would end with «sys.exit(main(...))».
u Cleaning files, small jobs at night, tools for your team.
m In, do one thing, out. | By hand: «cat a.txt | topwords --n 1» → one line. | You explain a script for the second time? Give it a --help.

=== code-review
i You have read your application letter ten times. Perfect. Your sister looks at it for ten seconds: "You have written the wrong company name." You could not see it, because you knew what should be there. Code needs sisters.
d Begin at the bottom: is it right? Only then go up. Many people begin at the top and never get down.
s What should this change do? | Does it really do that? Think of one example. | What about empty, twice, very large and broken? | Is there a test for it? | Will I understand it later? | Then write kindly what you have found.
w pull request = "please take my change" | reviewer = who reads it | nit = a tiny remark, not important | edge case = a rare, extreme input
c The function has four problems: the shared list, division by zero, doubles in the count, and no description. | The second call gives 0, because the list has remembered everything. | The new version is shorter, and three checks prove it.
u Every team, and also when you read code that a language model has written.
m Right, safe, clear, pretty: in this order. | By hand: def f(x=[]) → who else uses this list? | Written by an AI? Then review it twice.

=== batch-score
i You wrap 500 Christmas presents. After 300 the scissors break. Do you unwrap everything and begin again? No. You know which are finished, because they are lying in the other corner. Computers must be told to use another corner.
d Each chunk goes the same way. The tick at the end makes it possible to go on later.
s Take the first 20,000 rows. | Score them all at once. | Write them into their own file, first with a temporary name. | Give it the right name when it is finished. | Already there? Skip it. | At the end count if all are there.
w chunk = a part of the rows | checkpoint = a place to continue from | atomic = completely or not at all | throughput = rows per second
c The power fails at row 60,000. Three parts are finished. | The second start does only the missing ones, the third one nothing. | The temporary name makes sure that no half file looks finished. | The last line shows why you score many at once.
u Recommendations for tomorrow, risks, forecasts, embeddings for a million texts.
m Bookmark, not marathon. | By hand: 1 million rows, 5,000 per second → 200 seconds. Do you really need an API? | A crash at night? The next start should simply go on.

=== model-export
i You send your best cake recipe to a friend in another country. "It did not rise!" she writes. Her flour is different, her cup is larger. Next time you send the exact grams, and a photo: this is how it must look. Do that with models too.
d The middle column says why people like it, the right one what can go wrong.
s Save the whole pipeline, not only the last step. | Write down the versions and the columns. | Add three rows and the answers that belong to them. | After loading, ask these three rows. | The same answers? Then you may use it.
w serialise = turn into a file | hash = a fingerprint of the file | runtime = the program that runs the model | probe = a small test question
c «card» holds everything that you need for checking. | «load» refuses if the file or the answers are different. | «anywhere» works with plain numbers, without any library. | The last lines show it: opening the pickle runs foreign code.
u Handing a model to another team, to a phone or to a server.
m Recipe, grams, photo. | By hand: mean 5, scale 2, x = 9 → (9 − 5) / 2 = 2 goes into the model. | It loads without an error? That proves nothing. Ask the three rows.

=== rollouts
i You rebuild the brakes of your car. Do you then drive on the motorway at once? First you roll in the yard. Then around the block. Then out. And you still have your bicycle in the garage. Bringing out a model is the same.
d From left to right more and more people see the new one. At each arrow somebody or something may say stop.
s Let both answer, but show only the old one. Compare. | Give it to one percent. Watch the errors. | Five percent, twenty-five, a hundred. | Half and half for as long as it takes to see if it is better. | Keep the old one ready.
w shadow = runs along without effect | canary = a small test group | rollback = back to the old one | A/B test = a fair comparison by lot
c «bucket» puts each person into one of 100 drawers, always the same one. | Whoever is among the first 10 percent also stays in at 50. | In the shadow 2 percent of the answers are missing. That would have hurt. | The bad version is stopped early, the good one goes through.
u Every new version of a model, a prompt or a program.
m Yard, block, motorway. | By hand: 1% of 200,000 people = 2,000. With 5% errors, 100 people are annoyed and not 10,000. | How do you get back? If you cannot say it in one sentence, do not start.

=== queues
i In the burger shop you order, pay and get a number. Behind you the line moves on. In the kitchen three people are cooking. Your number is called. Imagine you had to stand at the till until your burger is ready, and everybody behind you as well. That is what a program without a queue does.
d On the left orders come in as they like. On the right as many cooks work as you can pay. The queue is the shelf in between.
s Take the order and answer at once: "Number 17." | Put it at the back of the queue. | A worker takes the first one and does it. | It fails? Back into the queue, up to three times. | Then put it aside, and a person looks at it.
w queue = first come, first served | worker = a program that does the jobs | retry = try again | dead letter = failed for good
c The second "cat" with number 1 is recognised and not done twice. | Some jobs need several tries, because the server is busy. | The broken picture is put aside after three tries and does not block the others. | The last line: more workers, less waiting.
u Pictures, emails, reports, transcribing speech, long answers of a language model.
m Take the ticket, not the time. | By hand: 60 jobs, 2 seconds each, 4 workers → 30 seconds until all are done. | A button takes longer than a second? Put it into a queue.

=== observability
i "The website is slow." That is all you know. Since when? For everyone? Which part? If you only begin to ask now, you will still sit there at midnight. If you have built in the right thermometers beforehand, you know it in two minutes.
d Read the last column. These are three questions, and each needs its own tool. Usually you ask them in this order.
s The number of errors rises. That is the metric, it wakes you up. | Take one of the slow requests and look at its bars. That is the trace. | The bar "generate" is long. | Look at the log lines of this request. There stands the reason.
w metric = a number over time | trace = the way of one request | span = one bar in it | SLO = the goal, for example 99% good
c «span» measures a part and remembers how deep it is. | The bars show at once: the time is lost in "generate". | The next line works out how much of the allowed mistakes is left. | The last one decides whether it is worth waking somebody up.
u Every service with more than one part, and systems with language models even more.
m Thermometer, X-ray, story. | By hand: goal 99.9%, one million requests → 1,000 may fail. | Something is slow? Do not guess. Look for the longest bar.

=== lakehouse
i In the cellar are potatoes with earth on them. In the kitchen they lie washed in a bowl. On the table are chips. If the chips burn, you go back to the bowl. If the bowl falls down, you go back to the cellar. Three places, and you can always go one step back.
d From left to right it becomes cleaner, smaller and easier to use. The way back stays open.
s Put everything that comes in into bronze. Do not change it. | Clean it: types, doubles, names. That is silver. | Rows that make no sense are put aside and counted. | Add up for people. That is gold. | Found a mistake in the cleaning? Build silver and gold again from bronze.
w data lake = cheap storage for all files | warehouse = strict tables, quick answers | medallion = bronze, silver, gold | time travel = read an older version
c The same row came twice, and one amount is "abc". Both are dealt with in silver. | «Table» shows the trick: a list says which files count. | So an old version can be read, and a half-written file is invisible.
u Companies with many sources, and the basis of Databricks, Snowflake and BigQuery.
m Cellar, kitchen, table. | By hand: 100 raw rows, 5 doubles, 3 broken → 92 in silver. | "Can we build that number again?" Only if bronze is still there.

=== dbt
i Where does the number "active customers" in the report come from? "Klaus knows." Klaus is on holiday. It comes from a query that uses a table that somebody builds by hand on Mondays. A year ago somebody wanted to write that down. This tool forces you to.
d Each box is one file with one SELECT. The arrows come from the names inside.
s Write a SELECT that cleans the raw data. | Write a second one that uses the first by its name. | The tool reads the names and finds the order. | It builds the tables one after the other. | Then it runs the tests: is each id there once, is nothing missing?
w model = one SELECT that becomes a table | ref = "take that one" | staging = the first, cleaned layer | lineage = where a number comes from
c «ref» is found in the text, and the order follows from it. | If one model changes, only those after it are built again. | The tests find a double id and a missing name. | The SQL below is what the database gets in the end.
u Teams that build reports and features in a warehouse.
m Take the sauce from page 12. | By hand: C needs B, B needs A → order A, B, C. | "Which number is right?" There must be only one place that works it out.

=== incidents
i It smells of burning in the kitchen. Do you first read the manual of the oven? You switch it off, open the window, and tell the guests that there will be pizza. Only then you look for the reason. In a panic people often do it the other way round. So practise the order beforehand.
d The second box is the most important one. As long as the damage goes on, everything else is unimportant.
s Something is wrong. Say it aloud and write down the time. | What changed last? Take it back. | Tell the people who are affected, even if you know little. | Now look for the cause in peace. | Write down what you have learned, and change the system so that it helps next time.
w incident = something is broken for users | mitigation = stop the damage | postmortem = the report afterwards | runbook = the list for emergencies
c The timeline shows: 40 minutes until somebody noticed. An alarm on missing values would have saved 35. | Halving finds the bad one of 64 changes in 6 tests. | «fallback» gives a simple answer when the model gets nonsense.
u Every system that people rely on.
m Water off, mop, ask why. | By hand: 1,000 changes → 10 halvings are enough. | Is your heart beating fast? Take the list and begin with line one.
`);
