/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== p-notebook
i "It works on my computer, but only if you first run cell 7, then 3, then 12 twice." A sentence from real life.
s Restart, run all. | Same steps into functions. | Functions into a file. | A main function at the end.
w script = a file that runs from top to bottom | kernel = the running Python | main = the start
u Each piece of work that somebody needs twice.
m Napkin or plan? | By hand: three steps, three functions, one main. | Restart before you show it to anyone.

=== p-names
i You open your own code from last year. "df3_new2". You sit there like in front of a stranger's drawer.
s What is it? | In which unit? | Yes or no: is_ or has_. | The same word everywhere.
w snake_case = words with underscores | convention = how everyone does it
u Every line.
m Labels on jars. | By hand: "t" → "wait_seconds". | If you need a comment, look for a better name.

=== p-readme
i You find a great project. No text, 40 files. After two minutes you close the window. That is what others do with yours.
s One sentence. | One picture. | Copyable commands. | Limits.
w install = make it ready | quickstart = the shortest way to a result
u GitHub, team, application.
m The first page of the rules. | By hand: count the steps to the first result. More than 4? Shorten. | Commands: copy, paste, works.

=== p-gitbasics
i report_final.docx, report_final2.docx, report_REALLY_final.docx. There is a cure for this.
s git init. | Change something, git diff. | git add, git commit -m "why". | git log: your diary.
w commit = a saved state | diff = the difference | repository = folder with its history
u Each project, also alone.
m Save before the monster. | By hand: 3 commits → you can go to 3 places. | Small and often.

=== p-gitremote
i "Send me the newest version." "Which one is the newest?" This talk has cost years of human life.
s Clone. | Branch with a clear name. | Push, pull request. | Merge, delete the branch.
w remote = the copy on the server | branch = a side road | merge = bring together
u Every team.
m Copies of the poster. | By hand: main A B D, you A B C → together A B C D. | Small branches, short lives.

=== p-errors1
i 3 a.m. The program stopped. The message says: "Error." You look at the ceiling and think of the person who wrote that. It was you.
s Check early. | Say what and where. | Catch only what you can handle. | Count what was left out.
w raise = give an alarm | catch = deal with it | fail fast = stop early
u Every program that runs alone.
m Fire, second floor. | By hand: write the message for "file is empty". | Read your message as if you were tired.

=== p-paths
i The program looks for the file on Ana's desktop. Ana left the company in spring.
s The same folders in each project. | Paths from the project folder. | Raw data stays raw. | .gitignore on the first day.
w relative = seen from the project | root = the top folder | ignore = leave out of git
u Each project.
m Knives in the same drawer. | By hand: root / "data" / "may.csv". | Could a stranger find it?

=== p-secrets1
i A student uploads his project. The next morning: a bill for 14,000 dollars. A stranger had calculated all night with his key.
s .env in .gitignore. | Read from the environment. | Clear message if it is missing. | Search the code for forgotten ones.
w secret = nobody else may know it | rotate = replace by a new one | scope = what the key may do
u Every access to a database or service.
m Not under the doormat. | By hand: show only the last 2 signs. | Leaked? Change it, do not discuss.

=== p-testfirst
i You change one line. Everything looks fine. Two weeks later something is broken in a quite different place. A test would have told you after a second.
s File test_price.py. | Function test_... with assert. | Run pytest. | Break it once on purpose.
w assert = this must be true | edge case = at the border | regression = an old mistake comes back
u Everything that lives longer than a day.
m Spirit level. | By hand: 200, 10% → 180. | A repaired mistake without a test is only on holiday.

=== p-api1
i The weather, exchange rates, train times: all this waits behind an address. You only have to ask politely.
s Address, parameters, key. | With a timeout. | Look at the code. | Read the JSON, check the fields.
w status code = how it went | payload = what is inside | backoff = wait longer each time
u Fetching data everywhere.
m Busy, or wrong number? | By hand: wait 1, 2, 4, 8 seconds. | Store answers, so you do not ask twice.

=== p-logs1
i The program ran at night. In the morning the numbers are wrong. What did it do? Nobody saw it. Unless it kept a diary.
s basicConfig once. | A logger for each file. | Info for steps, warning for strange things. | Numbers in it.
w level = how important | logger = the one who writes | timestamp = when
u Everything that runs alone.
m The logbook. | By hand: "INFO loaded 1,204 rows from may.csv". | Would this line help you at 3 a.m.?

=== p-shell2
i A log with two million lines. Excel gives up. "grep ERROR log | wc -l" needs half a second.
s pwd and ls: orientation. | head: what is inside? | grep: search. | Chain them with the bar.
w pipe = the bar between commands | working directory = where you are | flag = -l, -n: how
u Servers, large files.
m Pass it on. | By hand: grep Ana, bar, grep May = lines with both. | First ls, then rm.

=== p-askhelp
i You have been stuck for four hours. You ask a colleague, begin to explain, and in the middle of the sentence you say: "Oh. Never mind. Thank you!"
s Read the last line. | Halve until it is tiny. | What did I expect? | Ask, with text to copy.
w stack trace = who called whom | minimal example = the smallest piece that shows it | bisect = halve
u Each day.
m Left knee, stairs, Tuesday. | By hand: 200, 100, 50, 25, 13, 7, 4, 2, 1. | 30 minutes stuck? Ask.

=== p-typing2
i You call a function with a text instead of a number. It notices after 40 minutes of calculation. It could have been red in the editor.
s Hints for inputs and results. | Formatter on saving. | Linter and type checker. | The same when uploading.
w linter = finds strange things | formatter = tidies | static = without running
u Code with more than one reader.
m Spelling checker. | By hand: (list[int]) -> int for sum. | Begin with the functions that others call.

=== p-tests2
i Eleven tests that all look the same, only with other numbers. Copied, pasted, and in one of them the wrong number was left.
s Table of cases. | Prepare the small world once. | Stand-ins for the outside. | One rule for random inputs.
w fixture = the prepared world | mock = a stand-in | coverage = which lines were run
u Programs that live long.
m Fire drill. | By hand: 4 rows, 1 test. | Break it on purpose: does one turn red?

=== p-refactor
i A function with 300 lines. Nobody dares to touch it. Each change makes it a bit worse. You can begin with five lines.
s Tests, or notes of the outputs. | One small step. | Test, save. | Repeat, a quarter of an hour a day.
w technical debt = tidying you put off | extract = pull out a piece | duplicate = the same twice
u Every project older than a month.
m Tidy while you cook. | By hand: same line twice → one function. | Leave each place a bit cleaner.

=== p-cron
i The report has been wrong for three weeks. The job stopped on the 4th. Nobody was woken, because the alarm clock itself was broken.
s Write the rule. | Time zone fixed. | Lock against overlap. | Sign of life at the end.
w cron = the rule with five fields | heartbeat = a sign of life | overlap = two at the same time
u Reports, backups, loading data.
m Alarm clock without a check. | By hand: "15 9 * * *" → daily 9:15. | Who notices if it does not run?

=== p-fastapi
i The model is finished. It lives on your laptop. If you go home, nobody can ask it any more.
s Function with checked inputs. | Load the model at the start. | /health and /predict. | Try it out, also with nonsense.
w endpoint = one address with one task | payload = what is sent | 422 = understood, but nonsense
u Web pages, apps, other programs.
m The bank counter. | By hand: 20 + 2.1 · 80 + 15 = 203. | What does it say to an empty request?

=== p-dockerlayers
i One comma changed. Two minutes of waiting. Next comma. Two minutes. In the evening you have drunk 40 coffees.
s Small base with a fixed version. | Requirements first, install. | Then the code. | .dockerignore, own user instead of root.
w layer = a step that is stored | cache = take it from last time | slim = a small base
u Each service.
m Cherry or bottom? | By hand: 90 s · 30 builds a day = 45 minutes. | Look at the size once a month.

=== p-compose
i "Install Postgres 16, then Redis, then set these nine variables, and then ..." The new colleague sighs. Or: docker compose up.
s Each service with image or build. | Who needs whom, with health check. | Volumes for data. | up, look at the logs, down.
w service = one part | volume = storage that stays | port = the door
u Developing, small projects, tests.
m Stage plan. | By hand: web needs db: db first. | Delete everything and start again: does it still work?

=== p-idem
i The job broke at 80%. May you start it again? If you have to think about it for longer than a second, the answer is: no.
s Day as an input. | Replace instead of add. | Key for each action to the outside. | Try it: twice, same result?
w idempotent = twice is like once | atomic = all or nothing | rerun = start again
u Pipelines, payments, messages.
m The lift button. | By hand: x = 5 twice → 5, x += 5 twice → 10. | Press start again on purpose once.

=== p-etl
i A CSV each night, a table each morning. In between, someone sits there and copies. Give that person their evening back.
s Fetch and keep raw. | Check and clean. | Replace the day. | One sentence as a report.
w extract = fetch | transform = change | load = store
u Reports, training data.
m Water works. | By hand: 100 in = 92 + 5 + 3. | One sentence each morning, and you trust it.

=== p-streamlit2
i "So what does your model do?" You explain for ten minutes. Or you turn the laptop round: "Try it."
s One input, one output. | Examples ready. | Limits below it. | Put it online, link into the README.
w widget = slider, button, box | prototype = to try out | deploy = put it online
u Application, colleagues, feedback.
m Test drive. | By hand: 1 slider, 1 number, 1 sentence. | Watch somebody using it, and keep quiet.

=== p-precommit
i "I only changed one line." These six words stand at the beginning of most bad evenings.
s pre-commit with formatter, linter, search for secrets. | Workflow file with the tests. | Protect the main branch. | Keep it under five minutes.
w hook = runs before saving | CI = checks each upload | workflow = the file with the steps
u Each project on GitHub.
m The pilot's checklist. | By hand: 1 + 1 + 60 s. | Red means stop. Always.

=== p-modelcard
i You find a medicine without a leaflet. "Helps." Do you take it?
s For and not for. | Data with date. | Numbers for each group. | Known weaknesses, contact.
w intended use = what it is made for | limitation = where it fails | provenance = where the data is from
u Every model that others use.
m The leaflet. | By hand: 5 lines are enough. | Write the "not for" first.

=== p-loadtest
i The advert runs on Sunday evening at 8:15. At 8:16 your page stands still. Now you know how much it can take. Everybody else does, too.
s Collect real questions. | Raise slowly. | Where does it bend? | Repair the narrowest place, test again.
w throughput = questions per second | saturation = full | p95 = 95% are quicker
u Before each start and each big day.
m Lorries with sand. | By hand: 50 ms, 2 helpers → 40 per second. | Never test on the real system without telling others.

=== p-profiling2
i It takes 20 minutes. "Python is slow!" You measure: 19 of them it waits for the same question to the database, 4,000 times.
s python -m cProfile -s cumtime main.py. | Look at the top three. | Change one thing. | Measure again, same result?
w hotspot = the slow place | cumulative = with everything called inside | baseline = the time before
u Whatever is too slow.
m Temperature first. | By hand: 60 s, 45 s of it in one function: begin there. | Quick enough? Then stop.

=== p-semver
i "We have made a small update." Ten programs stop working. The number went from 1.4.2 to 1.4.3. That was a lie.
s Does the old use break? | Is something new? | Only repaired? | Number up, three lines in the changelog.
w breaking = others must change something | deprecated = still works, but will go | pin = fix a version
u Packages, services, models.
m Edition of a school book. | By hand: new optional field at 2.3.1 → 2.4.0. | Announce it before you break it.

=== p-estimate
i "How long do you need?" "Two days," you say, to be nice. On day nine you are no longer nice.
s Pieces of at most two days. | Best, likely, bad. | Say the 85% number. | Report early if it slips.
w scope = what is included | buffer = time for bad luck | spike = two days to find out
u Every project, every job.
m Done by noon. | By hand: my factor 1.6: guess 5 days → say 8. | Early bad news is good news.

=== p-webhook
i A customer pays. Your program finds out 59 seconds later, because it asks once a minute. The customer has pressed the button four times by then.
s Leave the address. | Check signature and age. | Note the id, answer 200. | Work in the background.
w polling = asking again and again | payload = the content | replay = an old call sent again
u Payments, GitHub, messages.
m "I will wake you." | By hand: every 10 s = 8,640 questions a day. | Do not trust anyone who rings.

=== p-abhash
i On Monday the button was blue, on Tuesday green, on Wednesday blue. The customer thinks he is ill. You only drew by chance each time.
s Person and test into a hash. | Number from 0 to 99. | Limit for the share. | Log at the moment of seeing.
w salt = the name of the test in it | exposure = really saw it | ramp = raise the share slowly
u Tests, bringing in new things slowly.
m The theatre ticket. | By hand: bucket 37, share 50 → B. | Check the split: 50.0 or 53?

=== p-slo
i "It must always work!" "Always?" "Well. Nearly always." "How many minutes a month?" Now the talk begins.
s What does the user notice? | Measure exactly that. | Goal below 100%. | Alarm when the budget burns quickly.
w SLI = what is measured | SLO = the goal | SLA = the contract with a penalty | error budget = what is left to 100%
u Every service that others rely on.
m Pocket money. | By hand: 1,000,000 questions, 99.9% → 1,000 may fail. | Agree on the goal before it breaks.

=== p-alerts
i 3:12 a.m. "CPU 91%". 3:40: "CPU 90%". On the third night you switch the phone off. On the fourth the shop burns.
s What do users notice? | Limit and how long. | Guide with first steps. | Each week: which one was useless?
w symptom = what is felt | runbook = the guide | fatigue = getting used to it
u Every service at night.
m The boy and the wolf. | By hand: 30 alarms, 2 real → 7%. Repair the alarms. | No action? No alarm.

=== p-backfill
i "The tax was wrong in the formula. Since January." You breathe in. 140 days, 6 minutes each. And tomorrow at 8 the boss looks at it.
s Test one day. | Small groups, remember what is done. | Compare old and new, explain the difference. | Swap, tell people.
w partition = one day | reprocess = work out again | cutover = the swap
u New rules, repaired mistakes, new features for old data.
m Room by room. | By hand: 140 days, 4 at a time, 6 min → 3.5 hours. | Without raw data no backfill.

=== p-adr
i "Which idiot built it like this?" You look into the history. It was you. And you had a very good reason, which nobody wrote down. Not even you.
s Question in one sentence. | Two or three possibilities. | Choice and price. | When do we look at it again?
w trade-off = you gain something and pay something | record = a note | supersede = replace
u Teams, and your own projects on GitHub.
m "The bridge was closed." | By hand: 5 lines, 10 minutes. | If you cannot write it down, you have not decided it.

=== p-smallfiles
i A stream writes a small file every ten seconds. After a year there are three million. The simplest question takes 20 minutes before it begins.
s How many files, how large? | Join at night. | Cut only by day. | Sort inside by the most common filter.
w compaction = joining small files | partition = a folder for each value | skip = not read at all
u Lakes, logs, streams.
m Matchboxes. | By hand: 8,640 files a day at every 10 s. | Look at the number of files once a month.

=== p-exactly
i The customer gets two parcels. Or none. Both have the same reason: a message that nobody was sure about.
s Id on each message. | Send until "got it". | Receiver remembers ids. | Save data and message together.
w ack = "got it" | at least once = never lost, perhaps double | outbox = messages in your own table
u Orders, payments, streams.
m The letter with a number. | By hand: 10% lost answers → about 10% doubles. | Ask of each step: what if it comes twice?

=== p-circuit
i The recommendations are slow today. So the whole shop is slow. Nobody can pay. Because of the "you might also like" box.
s Timeout everywhere. | Count failures. | Open: plan B. | One trial after a while.
w fallback = plan B | half-open = trying carefully | cascade = one pulls down the next
u Programs that ask other programs.
m The fuse. | By hand: timeout 2 s, 4 tries → up to 8 s of waiting. | Switch the service off on purpose: what happens?

=== p-ratelimit
i One customer has a mistake in his program and asks 4,000 times a second. All the others wait. He does not even know it.
s Who is counted? | Size of the bucket, speed. | 429 with the waiting time. | Own lane for important things.
w burst = many at once | quota = how much is allowed | throttle = slow down
u Each open address, language models.
m Coins. | By hand: empty, 1 per second, cost 3 → 3 s. | Look who gets 429: attacker or best customer?

=== p-autoscale
i Monday 9:00: everybody logs in. 9:03: slow. 9:06: new copies awake. 9:07: everyone has gone for a coffee.
s What can one copy do? | Target 60 to 70%. | Least number, largest number (the bill!). | Measure the waking time.
w cold start = the first waking | cooldown = wait before shrinking | horizontal = more copies
u Web services, models.
m The second till. | By hand: 130 per second, 20 each, 65% → 10. | Known wave? Grow by the clock.

=== p-dynbatch
i The graphics card for 30,000 dollars is busy at 5%. Because it calculates each photo alone, like a bus with one passenger.
s Measure the time for 1, 8, 32. | Set the largest size by memory. | Wait 2 to 10 ms. | Look at p95 and load.
w throughput = how many per second | padding = filling up to the same length | continuous = get on at any time
u Pictures, embeddings, language models.
m The lift. | By hand: 32 in 52 ms = 615 per second, alone 48. | First batching, then buy more cards.

=== p-registry
i "Since Tuesday it says strange things." "What changed on Tuesday?" Silence. Seven people look at the floor.
s Register each version by itself. | Tests as a gate. | Name "live" points to one. | Practise going back.
w alias = a name that points somewhere | gate = must be passed | lineage = where it is from
u Every model that others use.
m Spare parts with a stamp. | By hand: v6 .84, v7 .86: may go live. | Practise the way back before you need it.

=== p-retrain
i The model is two years old. In its world, everyone pays in cash and nobody works from home. It wonders why the people behave so strangely.
s Measure how quickly it gets worse. | Calendar as a base. | Signs as an extra. | New against old, then slowly in.
w champion = the one running | challenger = the new one | stale = out of date
u Each model for longer than a month.
m Milk: date and nose. | By hand: 0.90 → 0.83: limit 0.05 crossed. | Never without the comparison.

=== p-iac
i "Who set up this server?" "Tom." "Where is Tom?" "He has a surfing school now." "And how?" "..."
s Describe. | Plan, read, yes. | State in a safe shared place. | No more clicking.
w state = what the tool believes is there | drift = truth and text differ | module = a part to use again
u Cloud, several environments.
m Lego plan. | By hand: want 3, have 2 → + 1. | Destroy and build a test world once a month.

=== p-jwt
i You change the number in the address from 881 to 882. And see the order of a stranger. That should not be possible. It happens every week, somewhere.
s Login through a tested service. | Short tickets. | Check signature, end, rights, owner. | Try to break in yourself.
w authentication = who? | authorization = may you? | claim = something stated in the ticket
u Every service with users.
m The wristband. | By hand: ticket until 10:15, now 10:20 → 401. | For each address: what if I change the number?

=== p-finops
i "Why 11,000 this month?" Nobody knows. Then someone finds a machine called "test2", started in February. By whom? No idea.
s Names on everything. | Alarm at jumps. | Off at night. | Cost per answer, each month.
w tag = the label | right size = fits the load | spot = cheap, but can be taken away
u Every cloud account, also your private one.
m Light in empty rooms. | By hand: 2.5 an hour · 720 = 1,800. | Set a spending limit today.

=== p-migrate
i "I only rename a column." 11:02. At 11:03 all telephones ring.
s Add without breaking. | Write both. | Fill in portions, compare. | Read new, wait, remove.
w expand = add | contract = remove | backfill = fill the old rows
u Every living database.
m One wheel at a time. | By hand: 100 million rows at 10,000 per portion → 10,000 portions. | After each step: can I go back?

=== p-schemaev
i The app team renames a field. "Only a detail." The report team finds out on Monday, by the zeros.
s Register the form. | Only add, with default. | Check automatically. | Tell people, wait, then remove.
w schema = the form of the data | contract = what both rely on | default = the value if it is missing
u Streams, services, tables between teams.
m The optional box. | By hand: remove a field nobody reads: allowed, after asking. | New meaning → new name.

=== p-cap
i You delete a photo. Your friend still sees it for ten seconds. Annoying? A bit. With your bank balance you would call it something else.
s What is worse: old or nothing? | Decide for each kind of data. | W + R larger than N? | How do you put it right afterwards?
w replica = a copy | quorum = enough votes | eventual = after a while all the same
u Choosing databases, understanding failures.
m The dead telephone. | By hand: 5 copies, W = 3 → R at least 3. | Ask for each value: may it be old?

=== p-conshash
i You add a fifth cache server, because it is getting slow. In the next second everything is in the wrong place, and the database falls over.
s Circle with hashes. | Many points per server. | Key: go on to the next point. | Look for giant keys.
w shard = a part of the data | virtual node = one of the many points | hot key = asked for far too often
u Caches, databases, vector stores.
m The wedding tables. | By hand: 10 servers, one more → about 9% move. | Changes should be boring.

=== p-watermark2
i "How many orders between 10 and 10:05?" It is 10:05. Do you know it? Not yet. Somewhere a phone is still looking for a network.
s Time inside the event. | Choose windows. | Patience from real delays. | Plan for the very late ones.
w event time = when it happened | window = a piece of time | allowed lateness = the patience
u Live numbers, sensors, fraud.
m When do you close the ballot box? | By hand: largest 12, patience 4 → mark 8: window 0 to 5 closes. | Measure how late 99% are.

=== p-cdc
i The search still shows a sold-out lamp. The mail goes to an old address. Two copies of the truth, and one was asleep.
s Switch on reading the diary. | One full copy at the start. | Then only changes, with position. | Watch the delay.
w log = the diary | offset = the position | snapshot = the full copy at the start
u Warehouses, search, caches.
m Who pinned up what? | By hand: insert, update, delete the same row → nothing left. | Compare row counts once a day.

=== p-vectorprod
i In the demo: wonderful. In life: Ana leaves the company, her documents must vanish, Leo may only see Austin, and the new model is twice as good. Go.
s Rights and filters in the index. | Deleting really deletes. | Recall as a daily number. | New model: second index, then swap.
w recall at 10 = how many of the true ten | pre-filter = filter while searching | re-embed = work out all vectors again
u Search, assistants over documents.
m The library that never sleeps. | By hand: 9 of 10 → 0.9. | Begin with the database you have.

=== p-gpucluster
i Day 19 of 30. One plug. One. And if nobody has saved, you begin again on day 1.
s How often does something break? | Work out the saving interval. | Go on automatically. | Look for slow and lying cards.
w MTBF = time between two breakdowns | straggler = the slowest | all-reduce = everyone exchanges slopes
u Large models. The idea also helps with your 3-hour training.
m The choir with a cold. | By hand: root of 2 · 0.02 · 40 = 1.3 hours. | Practise going on before you need it.

=== p-llmgateway
i Seven teams, seven keys, four providers. The bill comes, and nobody knows who it was. Then a provider raises the price, and seven teams rebuild.
s One address for all. | Budget and rights for each team. | Cache, choice, plan B. | One dashboard.
w routing = which model gets it | fallback = plan B | vendor lock-in = you cannot get away
u Companies with more than one assistant.
m The reception. | By hand: 80% small at 0.3, 20% large at 5 → 1.24 on average. | Swap the model once a quarter, as an exercise.

=== p-canarystat
i "It looks good," says someone at 17:58 and presses "everyone". At 18:04 it does not look good any more.
s Rule before the start. | Small share, same time. | Enough evidence: on or back. | Going back must take a minute.
w canary = the small trial group | rollback = back to the old one | evidence = how much speaks for it
u New programs, new models.
m The bird in the mine. | By hand: 2,000 a minute, 1% → 20 a minute: 1 error in 5 minutes is normal. | Not on Friday evening.

=== p-chaos
i "And what happens if the cache fails?" "It does not fail." It failed on 24 December.
s Sentence with an expectation. | Smallest possible attack. | Stop button. | Write down the surprises, repair.
w hypothesis = what you expect | failover = the second one takes over | game day = the day of practice
u Systems that people rely on.
m The fire drill. | By hand: 0.999 · 0.999 · 0.98 · 0.97 = 95%. | A backup you have not restored is a wish.

=== p-multitenant
i Customer A opens the report and sees the numbers of customer B. For two seconds. That is enough for a letter from a lawyer.
s Customer in every table and key. | Filter in the database. | Limits for each one. | Test as an attacker.
w tenant = one customer | isolation = keeping apart | quota = the share
u Software for many companies.
m Own keys, shared boiler. | By hand: 1 of 200 queries without a filter is enough. | Two test customers, always.

=== p-supply
i You download a "better" model from an unknown page. It works great. For you, and for somebody else who is now on your computer as well.
s Known source? | Fix version and fingerprint. | safetensors. | Try unknown things in a box without keys.
w SBOM = list of all ingredients | hash = the fingerprint | typosquatting = traps with nearly the right name
u Everything you install.
m Mushrooms from a stranger. | By hand: count the packages your project pulls in. Surprised? | Fewer packages, better sleep.

=== p-edge
i The harvester stands in a field without a network and has to tell weeds from maize, 20 times a second. "Please wait, connecting ..." is not an option.
s Which device, how many ms? | Small network, 8 bits. | Measure on the device, warm. | Slow updates with a way back.
w quantise = fewer bits | NPU = a chip for networks | OTA = update over the air
u Phones, cameras, cars, medicine.
m The pocket torch. | By hand: 5 million weights in 8 bits = 5 MB. | First ask: does it have to be on the device?

=== p-designrec
i "Design a recommender for our video app. You have 40 minutes." Breathe. Draw five boxes. And ask before you answer.
s Goal and numbers. | Two stages. | Data, features, training. | Measuring, failures, first version.
w candidate = a possible one | re-rank = the last ordering | QPS = questions per second
u Interviews, real systems.
m Floor, shelf, hand. | By hand: 20 million · 5 / 86,400 = 1,160 per second. | Say your numbers aloud.

=== p-designfraud
i 11:42:07. Someone pays 400 euros in a shop 3,000 kilometres away. You have until 11:42:07.1.
s Costs of both mistakes. | Rules, live numbers, model. | Three answers: yes, code, no. | Delay of the truth, plan B, some chance.
w velocity = how often in a short time | step-up = a second check | adversarial = the other side reacts
u Interviews, banks, shops.
m ID instead of sending away. | By hand: chance 2% · 400 euros = 8 euros at risk: a code is worth it. | The fraudster reads your rules, too.

=== p-designsearch
i "Can we have that for our company? A ChatGPT with our documents?" Yes. The answer takes ten seconds. The question behind it takes four months.
s Who asks what, how many? | Documents in, with rights. | Search, sources, checks. | Test set, costs, small start.
w ingestion = getting documents in | ACL = who may see it | freshness = how up to date
u Interviews, companies.
m The locked rooms. | By hand: 8 pages · 500 / 400 = 10 pieces per document. | Say what you leave out of version one.

=== rx-boring
i The project has the newest database, and nobody can repair it.
w maintain = keep it running | mature = old enough to be known
u Choosing tools for a project, and answering "why did you take this?".
m The ferry | List your tools: how many are younger than two years? | Boring runs.

=== rx-walkskel
i The model is ready. Now somebody asks where it should run.
w skeleton = only the bones | end to end = from input to result
u The start of any project, also of a small one for your portfolio.
m The rope | Write the five parts of your project. Which one has never run? | Thin and complete.

=== rx-12factor
i "It runs on my computer." It should be the same program.
w environment = the surroundings of a program | config = what differs per place
u Every program that runs on more than one computer.
m The stage | Which three values in your code differ between laptop and server? | Same code, other settings.

=== rx-healthcheck
i The new version is online. For the first forty seconds each question fails.
w endpoint = an address of the program | 503 = not now
u Every service that runs on servers.
m The shop | Loading takes 40 s: from when do visitors come? After ready. | Alive is not ready.

=== rx-timeouts
i One slow service, and all others stand in line behind it.
w timeout = longest waiting time | backoff = longer pauses each time
u Every call to another service, a database or a language model.
m The door | Pauses 1, 2, 4, 8: together 15 s. | Limit, pause, give up.

=== rx-idemkey
i The page hangs. You press again. And again.
w idempotent = twice does the same as once | key = the number of the order
u Payments, orders, mails, and every request that may be repeated.
m Ticket | 3 clicks, 1 number: payments? 1. | Number it, remember it.

=== rx-featureflag
i Friday, 5 p.m. The new search is strange.
w flag = a switch in the program | rollout = letting it out step by step
u Trying new things carefully, and tests with groups.
m The dimmer | 5 percent of 200,000: 10,000 people. | Small, watch, more, tidy up.

=== rx-bluegreen
i "We will be down for maintenance from 2 to 4." Not any more.
w traffic = the visitors | switch = turn to the other one
u New versions without a pause, for websites and models.
m Moving | Which two things must both versions be able to read? Table and messages. | Next to it, then turn.

=== rx-dbmigrate
i "Only a small rename." 40 minutes of silence in the shop.
w expand = add first | contract = remove at the end
u Tables of a running app that must not stop.
m The bridge | From "name" to "first" and "last": five steps, write them. | Add, double, fill, read, drop.

=== rx-backuprestore
i The disk is dead. The backup is from March. It is November.
w RPO = how much may be lost | RTO = how long it may take
u Databases, your own photos, and your thesis.
m Fire drill | Backup each night at 2, crash at 23: lost? 21 hours. | Try it out.

=== rx-logsuseful
i 40 million lines. One of them knows what happened.
w structured = in fields | level = how serious
u Every program that runs without you watching.
m Black box | Rewrite "failed!!!" with four fields. | Who, what, how long, how.

=== rx-redmethod
i "Is it slow or is it just me?" Three curves know.
w rate = per second | p95 = 95 percent are quicker
u The first page of every dashboard for a service.
m Pulse | 1,000 requests, 12 errors: 1.2 percent. | Rate, errors, time.

=== rx-errorbudget
i Sales wants new things, operations wants quiet. The budget ends the quarrel.
w SLO = the goal for reliability | budget = what may go wrong
u Promises to customers, and deciding when to be careful.
m Pocket money | 99.5 percent: 216 minutes a month. | Goal, budget, behaviour.

=== rx-alertfew
i Your phone buzzes at 3:14. You look, sigh, and turn over.
w actionable = one can do something | runbook = the page with the steps
u Services, data pipelines, and models in use.
m Baby phone | Your last 5 alarms: how many needed a hand? | Few, clear, with a page.

=== rx-costalarm
i On Thursday somebody forgot a zero. On the first of the month everybody knows it.
w tag = a label on a machine | anomaly = unlike the other days
u Every cloud account, also your own for learning.
m Water meter | 40 a day, one day 390: how much too much? 350. | Name it, watch it.

=== rx-codereview
i "Looks good to me", after eight seconds, for 1,200 lines.
w pull request = asking to take over a change | nit = a tiny matter of taste
u Work in a team, open source on GitHub, and reading your own code after a week.
m The letter | Rewrite "Why did you do that??" kindly. | Small, with a reason, as a question.

=== rx-techdebt
i "Only for the demo." That was in 2019. It serves 40,000 people today.
w interest = the extra time each change costs | refactor = tidy up without changing what it does
u Projects that live longer than a month, and talks with your boss about tidying up.
m The dishwasher | Each hack: write a line "to be removed when ...". | Borrow knowingly.

=== rx-testpyramid
i All 12 tests are red. Which line is it? Nobody knows.
w unit = one small part | flaky = fails sometimes without a reason
u Every project that is changed more than once.
m Screws | 200, 30, 5: that is a good pyramid. | Many small, few large.

=== rx-goldenfile
i A small repair in step 2. In step 9 a sum is now half a dollar higher.
w golden = the good saved result | tolerance = allowed difference
u Scripts for reports, cleaning steps, and changing old code without fear.
m Photo | Make a golden file with 5 rows for your last script. | Save, compare, look.

=== rx-datacontract
i "amount" was in dollars until Tuesday. Since Wednesday it is in cents.
w contract = what both rely on | notice = saying it before
u Teams that live from the data of others.
m The kitchen | Write one for the table you use most. | Columns, time, change, person.

=== rx-backpressure
i The queue has 2 million entries. The oldest is from yesterday, and nobody wants that answer any more.
w shed = throw off load | limit = longest queue
u Services, data pipelines, and assistants with many users.
m The club | 50 in, 60 out, 200 waiting: empty after 20 minutes. | Limit, slow down, refuse.

=== rx-warmcache
i You change the price. For an hour some still see the old one.
w TTL = how long it lives | stampede = all at once
u Websites, answers of language models, and heavy queries.
m Thermos | 99 percent hits: about 6 ms. | How long, for whom, who clears?

=== rx-readreplica
i Saved. Reload. Old. Reload. New. Is it haunted?
w replica = a copy that follows | lag = how far behind
u Apps with many readers, dashboards, and heavy reports.
m The board | 1 write and 9 reads: how much can go to copies? 90 percent. | Own changes from the original.

=== rx-queuesize
i "We still have 10 percent left!" No, you are already in the jam.
w utilisation = share of the time in which it works | Little = number inside is rate times time
u Servers, call centres, hospitals, and shared computers with a waiting list.
m Motorway | 75 percent: 3 times the work. | Leave air.

=== rx-cold-start
i The demo. You press Enter. Everybody looks at the turning circle.
w scale to zero = switch off when unused | warm = ready
u Models on cheap cloud services, and demos in your portfolio.
m The oven | 29 seconds for the first of each hour, 100 others quick: average 0.5 s, and one angry person. | Keep one warm.

=== rx-gpushare
i Five cards, each 8 percent busy, 12,000 dollars a month.
w utilisation = how busy | partition = a fixed part of the card
u Saving money with several small models.
m Shared flat | 24 GB, models with 5, 7, 6 and 2 GB extra: 20. Fits. | Count memory, then speed.

=== rx-batchvslive
i "Real time" stands in the wish list. Ask what they mean: often it is "by 9 o'clock".
w batch = all at once | online = one by one, at once
u Planning how a model is used.
m Bread and coffee | Fraud at paying: live. Tips in the newsletter: night. | How old may it be?

=== rx-lineage2
i "Can we switch off this table?" Silence, then 14 angry mails.
w lineage = the way of data | downstream = everything after it
u Looking for mistakes, planning changes, and rules in banks.
m Yoghurt | Draw your last chart back to its source: how many steps? | Up for causes, down for harm.

=== rx-backfillsafe
i The formula was wrong since March. Everything from March on, please.
w backfill = calculate the past anew | portion = a small part of it
u Corrected rules, new columns for the past, and moving to a new system.
m The fence | 300 days, 20 a night: 15 nights. | One, compare, then portions.

=== rx-watermarkjob
i The job broke at row 7 million. From the start again?
w watermark = how far it is done | overlap = a part read twice
u Loading data every hour, reading mails, and processing files.
m The novel | Bookmark 9:12, overlap 10 minutes: begin at 9:02. | Save, then move.

=== rx-schemaevolve
i One small rename at the sender, seven red screens at the receivers.
w compatible = old and new understand each other | default = the value when nothing is there
u Changing tables, messages and services that others read.
m The form | From "phone" to "phones" (list): how? Add, both, later remove. | Add yes, take away slowly.

=== rx-secretsrotate
i Two minutes. That is how long it takes until somebody tries your key.
w rotate = exchange regularly | vault = a safe place for keys
u Cloud accounts, services for language models, and databases.
m The lock | Which of your keys has no end date? | Off first, then tidy.

=== rx-leastdata
i The thief took 4 million birthdays. The shop sells paint.
w retention = how long it is kept | minimise = as little as possible
u Forms, apps, and collecting data for a model.
m Travelling light | Look at a form of your app: which field can go? | Less, shorter, with an end.

=== rx-incidentcalm
i 40 people in the call. All are talking. The shop is still down.
w role = who does what | update = a short message about the state
u Trouble in a team, at work or in a student project before the deadline.
m The storm | You are alone: which role first? Stop the harm, then write. | One leads, one repairs.

=== rx-postmortemq
i "Human error." Yes. The next human is already on his way.
w blameless = without looking for a guilty one | action = what will be done, by whom
u After every larger mistake, in a team or alone.
m The doctor | Ask five whys for your last lost file. | Why, until one can build something.

=== rx-hotpath
i You have rewritten the search in Rust. The time was spent on reading a file.
w hot = where the time goes | flame graph = bars above bars
u Slow scripts, slow training, and slow web pages.
m Red road | Part 20 percent, made 10 times quicker: 82 percent remain. | Widest first.

=== rx-iaclite
i "How did we set up this server?" "Ralf did. In 2021. Ralf has left."
w plan = the list of changes | drift = reality differs from the file
u Cloud servers, databases and networks. Known tools are Terraform and OpenTofu.
m The builder | "1 to add, 1 to destroy" at a database: say yes? No! | Read, then yes.

=== rx-dockersmall
i A changed comma, and eleven minutes of waiting.
w layer = one step of the image | slim = without extras
u Putting a model or an app onto a server.
m The van | List what in your folder is not needed for running. | Rare first, small last.

=== rx-cicdml
i It was only one line. It was the line with the split.
w gate = a check that may stop | tiny = only to see if it runs
u Teams that change a model or its code every week, and a nice extra for a project on GitHub.
m Airport | Write three gates for your project. | Quick, clear, no way around.

=== rx-modelregistry2
i "Which one is running?" "The one from last time." "Which last time?"
w stage = trial, live or retired | artifact = the saved model file
u Every model that others rely on.
m Duty list | Write such a line for your last model. | Number, data, score, sign.

=== rx-abinfra
i B wins! Because in B the slow phones were never counted.
w SRM = the sizes do not fit the plan | assign = put into a group
u Every test with two versions of a page, a price or a model.
m Cards | 10,000 people: 5,060 to 4,940 fine? Yes. | Count before you compare.

=== rx-privacylogs
i The database has five locks. The log beside it is open and holds the same.
w scrub = clean of personal parts | access = who may read
u Every program that deals with people, above all in health and finance.
m The train | Look at one log line of yours: could a stranger find a person? | Clean before writing.

=== rx-costperpred
i It is brilliant. It saves 4,000 dollars a month. It costs 9,000.
w unit = one answer | economics = cost against gain
u Deciding whether a model stays, and choosing between a large and a small one.
m Per cup | Brings 2 cents, costs 0.5: 400,000 answers bring 6,000 dollars. | Always per answer.

=== rx-handover
i "Only Priya knows that." Priya is in the mountains.
w handover = passing on work | bus factor = how many know it
u Holidays, a new job, the end of a project, and your own memory.
m The plants | Write the "start and stop" line of your project. | One page, tried by another.

=== rx-estimate
i "It is nearly done." For three weeks.
w range = from to | assumption = what it depends on
u Work, study projects, and freelance offers.
m Friday at five | Your last task: guess and truth? Factor? | Range, reason, news early.

=== rx-launchlist
i Everything is ready. Except the thing one notices ten minutes later.
w readiness = everything is prepared | no-go = we do not start
u Every release, also putting your portfolio project online.
m The pilot | Write five questions for your next launch. | List, aloud, each time.

=== rx-sunset
i 61 services are running. For 14 of them nobody can say why.
w sunset = the planned end | trial = switching off for a short time
u Old reports, old models, addresses of services, and unused accounts.
m The sign | Which thing of yours has had no visitor for 60 days? | Look, tell, try, end.

=== rx-apiversion
i "We only improved the format." 300 apps stop at the same time.
w breaking = old callers fail | version = a named state of the address
u Services that others use, also a model behind an address.
m The door | Add "currency" to the answer: new version? No. | Add freely, change beside.

=== rx-pagination
i The app loads the list. All of it. 400 MB.
w cursor = a sign for the last row seen | offset = how many are skipped
u Services, long lists in apps, and loading data from others.
m Bookmark | 250 rows at 100: 3 calls. | Small pieces, exact mark.

=== rx-async-jobs
i The page turns and turns. Is it working or is it dead?
w job = work in the background | poll = ask again and again
u Large reports, training a model, long answers of agents, and videos.
m The ticket | Which state is missing: waiting, working, done? Failed. | Number first, result later.

=== px-frame
i 45 minutes, a white board, one sentence: “Design the feed.” Seven steps, and you are never lost.
w requirement = what the system must be able to do | serving = giving answers to users
u System design interviews and the start of real projects.
m The architect | 100 million users, 10 visits a day: about 12,000 requests a second. | Goal, numbers, data, simple, better, serve, watch.

=== px-size
i “Will one server be enough?” Whoever can estimate answers after ten seconds.
w QPS = questions per second | peak = the busiest moment
u Interviews, planning servers, and checking offers from cloud services.
m The supermarket | 1 million a day is about 12 a second. | Divide by 100,000, then times three.

=== px-recsys
i You open an app. In 200 milliseconds, 100 million videos became 20.
w candidate = could fit | ranking = putting in order
u Videos, shops, news, music. One of the most common design questions.
m The letters | 500 candidates, 0.1 ms each: 50 ms. 100 million would take almost 3 hours. | Many quickly, few carefully.

=== px-ads
i 0.02 or 0.03? A small difference, and on a billion views it is millions of dollars.
w CTR = clicks divided by views | auction = whoever offers most wins
u Advertising, prices, insurance, and every decision where the chance is multiplied by money.
m The stand | Bid 4 with 0.5% is worth 0.02. Bid 1.50 with 2% is worth 0.03 and wins. | Bid times probability.

=== px-fraud
i The coffee has not been handed over yet, and a model has already decided about your card.
w velocity = how many in a short time | label delay = the truth comes late
u Banks, shops, insurance. A favourite design question.
m The doorman | 80 of 100 caught, 150 honest people disturbed: 16,000 minus 2,250. | Three ways: through, ask, stop.

=== px-searchsys
i “sofa for smal room under 300”. Five hidden wishes in six words.
w recall = nothing good is lost | position bias = the top is clicked more
u Shops, libraries, company search, and help pages.
m The bookseller | Words find “XR-200”, meaning finds “couch” for “sofa”. Take both. | Understand, fetch, rank, learn.

=== px-bot
i An airline's bot invented a discount. A tribunal said: then you must give it.
w escalation = handing on to a person | grounded = based on a source
u Customer service. The most common LLM system in companies.
m The folder | 100 chats: 60 solved, 25 handed over, 15 left without an answer. The 15 are your work. | Source or person, never guess.

=== px-llmserve
i One chat makes the card 5 percent busy. 64 chats make it 90 percent busy, and nearly nobody waits longer.
w TTFT = time to first token | KV cache = the model's notes about the conversation so far
u Running an open model for many users, for example with vLLM.
m The lift | 8 seats: when one gets off, the next sits down. | Keep every seat full.

=== px-feedsys
i 1 mistake in 1,000 sounds good. With a billion posts it is a million mistakes. Every day.
w appeal = please look again | prevalence = share of views that were harmful
u Social networks, comments, games, and marketplaces.
m The luggage | 1 billion, 0.01% to people: 100,000 a day, 200 a head: 500 people. | Many cheaply, few carefully, always a way back.

=== px-eta
i “In 30 minutes.” After 31 you begin to look out of the window.
w ETA = expected time of arrival | quantile = this share lies below it
u Delivery, taxis, doctors' waiting rooms, and support with "we answer within ...".
m The friend | 10 trips: 20 to 50 minutes. The eighth is 40: promise 40. | Promise what you can keep.

=== px-forecastsys
i 7 pm, the shelf is empty. Was that good planning, or 40 customers who went away?
w inventory = what lies in stock | censored = we only see that it was at least so much
u Supermarkets, bakeries, medicine in hospitals, and spare parts.
m The party | Demand 90 to 110. Earns more than it costs: take 105. | Forecast plus costs gives the order.

=== px-docsys
i 191 instead of 119. The machine was 99 percent sure. The sum knew better.
w extraction = taking out the fields | straight-through = no person had to look
u Accounting, insurance, hospitals, and authorities.
m The yellow note | 1,000 invoices, 900 pass the check, 100 go to a person. | Read, check, ask.

=== px-graphql
i Four people want the same data. One wants everything, one a single number, one in 2 milliseconds, one for ever.
w schema = what one may ask for | stream = piece after piece
u Building services for a model, and reading the documentation of others.
m The menu | A page needs name and photo. REST sends 40 fields, GraphQL sends 2. | Public: REST. Inside: gRPC. Live: WebSocket.

=== px-loadbal
i Black Friday. One server cannot do it. Ten can, if somebody shares out the work.
w health check = are you well? | stateless = remembers nothing between two requests
u Websites, services for models, and any place with more than one server.
m The bank | 300 a second, 3 servers: 100 each. One fails: 150 each. Can they do that? | One queue, many counters.

=== px-raft
i The cable is cut in the middle. Both halves believe they are the boss. Raft makes sure that only one can be.
w quorum = enough to decide | consensus = all agree on the same order
u The inside of Kubernetes (etcd), Kafka and many databases.
m The meeting | 7 members: 4 needed, 3 may be missing. | Odd numbers, more than half.

=== px-otel
i “The page is slow.” Ten teams say: not us. One picture settles it.
w trace = the whole way | span = one stretch of it
u Systems made of several services, also agents with many tool calls.
m The parcel | 900 ms altogether, 650 of it the model. Start there. | One number travels along.

=== px-rust
i Your line is Python. What runs is Rust. Without noticing it, you use five languages every day.
w compiled = translated before it runs | types = saying what kind of thing it is
u Planning what to learn next, and understanding why some libraries are so quick.
m The wall | One loop over 100 million numbers: Python 5 seconds, Rust 0.05. | One well, one to read.

=== px-gitrebase
i git log with 14 knots. Nobody can say when the mistake came in. bisect finds it in 7 steps out of 100.
w rebase = new base for my changes | bisect = search by halving
u Work in a team, and a tidy history before a review.
m The diaries | 100 commits, one broke it: halving needs about 7 looks. | Own branch: rebase. Shared branch: merge.

=== px-robustapi
i A billion log lines. One word. 40 milliseconds.
w shard = a part of the index on one computer | index = a list for finding quickly
u Search in logs, shops and documents, and the word half of a RAG search.
m The book | “Red” in 1 and 3, “cup” in 2 and 3: both in 3. | Search copy, not the truth.

=== px-patterns
i You have used all four long ago. They only had no name yet.
w pattern = a solution that proved itself often
u Reading code of large libraries, and tidying up your own.
m The plugs | REG["mean"] finds the function without a single if. | Name helps talking. Need decides.

=== px-propertytest
i You tested 1, 2, 3. The customer typed nothing at all.
w invariant = what is always true | shrink = make the failing case small
u Cleaning functions, parsers, sorting, and everything with odd inputs.
m The toddler | dedupe removes only neighbours: 1, 0, 1 stays. The rule finds it. | Say the rule, let it hunt.
`);
