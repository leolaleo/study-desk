/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== s-order
i "Show me the best ones." Every list on the web does this: sort, then show the first ten.
s Choose the column. | ASC or DESC. | Add a second one for ties. | LIMIT at the end.
w DESC = from large to small | ASC = from small to large | OFFSET = how many to skip
u Best sellers, latest orders, worst cases.
m Sort first, cut second. | By hand: 5, 9, 2 DESC LIMIT 2 → 9, 5. | No ORDER BY, no order.

=== s-distinct
i 40 orders, but how many people? Your aunt alone ordered nine times.
s Choose the columns. | DISTINCT in front. | Count with COUNT(DISTINCT ...).
w distinct = different | combination = values together | double = the same row again
u Lists for filters, number of users.
m Each face once. | By hand: a, b, a, c → 3 different. | First the reason, then DISTINCT.

=== s-alias
i A column named "ROUND(SUM(o.amount), 2)" lands in your chart. Your boss asks what language that is.
s Write the calculation. | AS and a clear name. | Short names for the tables. | Put the short name before each column.
w alias = a second name | prefix = c. in front of a column
u Every query that someone else will read.
m Clear outside, short inside. | By hand: amount * 2 AS double_amount. | Say it aloud. Is it clear?

=== s-exec
i You say: "Bring me the three largest apples from the box in the cellar." The other one hears: cellar, box, apples, sort, three.
s Which tables? | Which rows? | Which groups? | Which groups stay? | What is shown, and in which order?
w clause = a part of the query | execution order = the real order of work
u Reading and writing every query.
m From, where, group, having, select, order. | By hand: 12 rows, 8 after WHERE, 3 groups, 2 after HAVING. | Read a query from FROM on.

=== s-count
i "How was the month?" You do not read out 40 orders. You say: 40 orders, 2,300 in total, 57 on average.
s What should become one number? | Choose the function. | Filter with WHERE before. | Give it a name.
w aggregate = many become one | average = sum divided by count | total = everything added up
u Every report.
m Star counts rows, names count values. | By hand: 4, 6, NULL → COUNT(*) 3, COUNT(x) 2, SUM 10. | Always show the count next to the average.

=== s-like
i "The customer's name was something with Mc..." You type three letters, and there he is.
s Which part do you know? | Put % where anything may stand. | Think of small and capital letters.
w wildcard = stands for anything | pattern = what you look for | escape = take a sign literally
u Search boxes, cleaning, quick looks.
m % many, _ one. | By hand: 'T_m' finds Tim, Tom, not Team. | Begin with letters, and it is quick.

=== s-inlist
i "Is your birthday between May and July?" And: "Is your name Ana, Leo or Mei?" Two kinds of questions that every filter asks.
s List or range? | IN with brackets. | Or BETWEEN with two ends. | Dates: >= and <.
w range = from ... to | list = several single values | inclusive = the ends count
u Months, price ranges, selected cities.
m List: IN. Ruler: BETWEEN. | By hand: 3 BETWEEN 1 AND 3 → true. | For time: from, up to but not including.

=== s-math
i The conversion rate is 0. For every shop. For every month. Nobody buys anything? No. You divided whole by whole.
s Write the calculation. | Dividing? Multiply by 1.0 first. | Round at the end. | Think of NULL.
w integer = a whole number | cast = change the type | rest = what is left after dividing
u Prices, shares, conversions.
m Whole by whole is whole. | By hand: 9 / 4 → 2, 9.0 / 4 → 2.25. | A column of zeros? Look at the types.

=== s-insert
i A new notebook: you draw the columns first. Name, birthday, phone. Then the first friend writes in it.
s Think about what one row is. | Choose columns and types. | CREATE. | INSERT some rows and look.
w schema = the plan of the columns | default = the value if you say nothing | temporary = only for now
u Practice, small helper tables, new projects.
m Shelf first, books second. | By hand: 2 INSERTs with 3 and 2 rows → 5 rows. | Never DROP before you have looked at the name twice.

=== s-comments
i You open a query of 80 lines without a single break. It is yours. You do not remember a word of it.
s One sentence at the top. | One line per part. | Clear names. | Explain odd filters.
w convention = how all do it | formatter = a tool that arranges the code
u Work in a team, and your own future.
m Why, not what. | By hand: "WHERE city != 'Test'" → comment: test shop, since March. | Let a formatter do the boring part.

=== s-havingplus
i "How many orders, how many of them paid, how many over 100?" One table, three answers, one row.
s Decide on the groups. | One CASE for each question. | SUM for counting, AVG for shares. | Check: do the parts add up?
w flag = a 1 or 0 | pass = reading the table once | share = part of the whole
u Dashboards, comparing before and after.
m One walk, many counters. | By hand: 1, 0, 1, 1 → SUM 3, AVG 0.75. | Parts must add up to the total.

=== s-joincount
i The report says 150,000. The bank says 50,000. Nobody stole anything. The join has made three out of each one.
s What is one row on each side? | One to many? Then something is repeated. | Bring the many side to one row first. | Compare the total with the simple query.
w fan-out = one row becomes many | grain = what one row stands for | pre-aggregate = add up before joining
u Orders and items, users and clicks.
m Sum first, join second. | By hand: 20 euros with 4 items → 80, wrong. | Know the grain of both tables.

=== s-multijoin
i "Which customers buy paper?" The customer table knows no paper, the product table knows no people. You need the way in between.
s Draw the tables and keys. | Find the way. | Join step by step and count rows. | Then group.
w bridge = the table in between | many to many = many on both sides | chain = one join after the other
u Nearly every real question.
m Walk over the keys. | By hand: 2 orders with 3 items each → 6 rows. | Lost? Draw boxes and arrows.

=== s-leftfilter
i The list should show all customers, also those who bought nothing in May. But they are missing. One word stands in the wrong place.
s Which table must stay complete? | Conditions on the other one: into ON. | Conditions on this one: into WHERE. | Count the rows.
w preserved = the side that stays complete | anti join = who has no partner
u "All, even those with zero" reports.
m ON invites, WHERE throws out. | By hand: 5 customers, 2 with large orders → ON at least 5 rows, WHERE at least 2. | Zeros missing in the report? Look here.

=== s-cte
i A sentence, that, because someone put a sentence, which had a sentence in it, inside it, nobody understands. Now the same with full stops.
s What is the first small table? | Give it a name. | Build the next one on it. | End with a simple SELECT.
w CTE = common table expression, a named step | nested = one inside the other
u Every query with more than one step.
m Name your bowls. | By hand: totals 10, 20, 60, mean 30 → only 60 stays. | One step, one idea.

=== s-coalesce
i "Take the oat milk. If there is none, normal milk. If there is none, black." You have just said COALESCE.
s What can be missing? | In which order do you replace? | Is a default honest here?
w default = the replacement | fallback = plan B | coalesce = the first that exists
u Names, zeros in reports, safe division.
m First one that is there. | By hand: COALESCE(NULL, 'b') → b. | Zero or unknown? Decide with care.

=== s-setsales
i The chart goes smoothly from March to May. April? Nothing happened in April. That was the news, and the chart hides it.
s Make the list of all months. | LEFT JOIN the data. | Count a column from the data. | Fill with 0.
w spine = the backbone | calendar table = one row per day | gap = what does not appear
u Reports over time, retention tables, averages per day.
m Names first, then who came. | By hand: sales in Jan and Mar → Jan, Feb 0, Mar. | A smooth chart? Ask for the missing days.

=== s-firstlast
i When did we last hear from Mrs. Kim, and what did she buy? The same question for all customers at once.
s PARTITION BY the person. | ORDER BY the date, newest first. | Number the rows. | Keep number 1.
w partition = a pile | rn = the row number | latest = the newest
u Current address, last status, first purchase.
m Piles, sort, top one. | By hand: dates 3, 9, 5 → newest first 9 is number 1. | Add the id for ties.

=== s-runningtotal
i A jar on the shelf for the holiday. Not only "today 5", but "together 135". That second number makes you smile.
s One row per day or month. | SUM OVER with ORDER BY. | A second column for ties. | Share: divide by the sum of all.
w cumulative = added up so far | year to date = since January | window = the rows it looks at
u Budgets, goals, Pareto lists.
m Order inside OVER means "until now". | By hand: 3, 4, 5 → 3, 7, 12. | The last total must be the full sum.

=== s-sharewin
i "Who earns more than the average of the own department?" You compare each person with the own team, not with the whole company.
s What is the group? | Sum or mean OVER the group. | Divide or subtract. | Filter one level up.
w share = part of the whole | partition = the own group | outer query = the one around it
u Market share, salaries, best product of a category.
m You against your team. | By hand: 30 and 70 → 30%, 70%. | Shares add up to 100.

=== s-datebucket
i Forty dates in a row say nothing. Six bars, one for each month, say: May was strong.
s Choose the size: day, week, month. | Bring dates to its start. | Group. | Is the last month complete?
w truncate = cut down to the start | quarter = three months | bucket = one envelope
u Every report over time.
m Cut the date, then count. | By hand: Jan 5, Jan 30, Feb 2 → 2 and 1. | The running month is never complete. Say so.

=== s-dedupe
i The newsletter goes to Ana three times. She is about to cancel it. Three rows, one Ana.
s What makes two rows equal? | Number them, best one first. | Look, save, delete. | Add a UNIQUE rule.
w unique = only once | rowid = the inner number of a row | constraint = a rule of the table
u Contacts, imports that ran twice.
m Look, keep one, lock the door. | By hand: 4 rows, 2 different → delete 2. | Never DELETE without WHERE.

=== s-textclean
i "Austin", "austin ", "AUSTIN". A person sees one city. The database counts three.
s Look at the different values. | TRIM and LOWER. | REPLACE single signs. | Look again.
w domain = the part after @ | pad = fill up with zeros | concatenate = join
u Emails, cities, codes before a join.
m Wash before you count. | By hand: TRIM(' a b ') → "a b". | Clean on both sides of a join.

=== s-anti
i The dog that did not bark. In the famous story this was the clue: something that did not happen.
s What is the full list? | What do we have? | Take one away from the other. | Ask why they are missing.
w anti join = rows without a partner | complete list = the thing to compare with
u Customers who never bought, days without data, lost invoices.
m All minus there = missing. | By hand: 1..5 without 1, 2, 4 → 3, 5. | Ask for each report: what is not in it?

=== s-types
i A column "date" as text: 2026-03-01, 1.3.26, "yesterday". Nobody can sort that. The right type would have refused two of them.
s What values make sense? | The strictest type that fits. | Is NULL allowed? | Time zone needed?
w NUMERIC = exact decimal numbers | TIMESTAMPTZ = a moment with zone | cast = change the type
u Designing tables, repairing imports.
m A good type says no. | By hand: '100' and '20' sorted as text → '100', '20'. | Ids that you never add up may be text.

=== s-self-hier
i "Who is your manager?" The answer is in the same list as you. You only have to look at a second line.
s Write the table twice with two names. | Connect boss number with person number. | LEFT if the top should stay. | Compare or count.
w self join = a table with itself | hierarchy = who is above whom | role = person or boss
u Teams, categories in categories, replies to comments.
m One table, two hats. | By hand: Leo → boss 3, number 3 is Mara → Leo, Mara. | Good names: e and m, not a and b.

=== s-casebands
i Nobody says "customers of 31, 32, 33 ...". One says "in their thirties". CASE says it for you.
s Choose the borders. | Write WHEN from high to low. | ELSE for the rest. | Group by the label.
w band = a range with a name | label = the name | ELSE = everything else
u Age groups, price levels, traffic lights in reports.
m First hit wins. | By hand: 120 with >= 100, >= 40 → large. | Always write the ELSE.

=== s-avgtrap
i Shop A has 50% buyers! Ten people were there. Shop B has 10%, of almost a thousand. How good are we together?
s Average of what? | Keep numerator and denominator. | Add up both. | Divide at the very end.
w numerator = the number above | denominator = the number below | weighted = large groups count more
u Conversion rates, ratings, margins.
m Sum by sum. | By hand: 1 of 2 and 1 of 8 → 2 of 10 = 20%, not 31%. | Never store only the rate.

=== s-seclast
i "Who has the second highest salary?" Simple. Until you see that two people share the first place.
s Ask about ties. | DENSE_RANK for values, ROW_NUMBER for rows. | Filter outside. | What if there is none?
w tie = equal | dense = without gaps | offset = skip
u Interviews, sports tables, second best price.
m Ties first, code second. | By hand: 5, 5, 4, 3 → second highest value 4. | Say your choice aloud.

=== s-lateral
i "For every shop, the three best sellers." "For every patient, the last blood test." For each ... its own small answer.
s Which table is outside? | Write the small query for one row. | Put in the link. | Index on the link.
w lateral = looks to the side, to the row before | correlated = connected with the outer row
u Latest events per user, nearest shops.
m For each: ask again. | By hand: 3 customers, 2 rows each → at most 6. | Few outside: lateral. Many: ROW_NUMBER.

=== s-overlap
i "Is the room free at half past nine?" It looks like four cases to draw. It is one sentence.
s Write start and end. | Start before end, both ways. | Each pair once. | Is the end included?
w interval = from ... to | half-open = with the start, without the end | concurrent = at the same time
u Bookings, shifts, parallel users.
m Each before the other's end. | By hand: 1-4 and 3-6: 1 < 6 and 3 < 4 → yes. | Largest running sum = rooms you need.

=== s-attribution
i You saw a poster, then a mail, then you searched and bought. Who gets the flowers?
s Collect contacts before the purchase. | Number from both ends. | Share the money by a rule. | Totals equal?
w touch = a contact | attribution = who gets the thanks | window = how long a contact counts
u Marketing budgets.
m Goal and passes. | By hand: 60 euros, 3 contacts → 20 each. | A rule is not a proof.

=== s-anomaly
i An order of 160 euros. Large? For paper clips yes, for laptops no. Everything has its own normal.
s Choose the group. | Mean and spread. | Distance divided by spread. | Look at the top ones.
w z = how many spreads away | anomaly = something unusual | baseline = what is normal
u Fraud, broken sensors, mistakes in prices.
m Normal for whom? | By hand: mean 10, spread 2, value 18 → z = 4. | The group makes the outlier.

=== s-merge-scd
i Ana moves from Austin to Dallas. Suddenly all her old orders were made in Dallas. The report from last year has changed overnight.
s Has something changed? | Close the old row. | Open a new one. | Join with key and date.
w SCD = a table that changes slowly | valid from, to = the time of a version | dimension = who, what, where
u Customers, prices, teams, contracts.
m Cross out, do not erase. | By hand: 3 changes → 4 rows. | From belongs to it, to does not.

=== s-stats
i Does age have to do with spending? You could pull all rows into Python. Or ask the database five short questions.
s One row per person. | Work out the five averages. | Put them together. | How many rows were there?
w covariance = how two things swing together | slope = how steep the line is | sufficient = enough to know all
u Huge tables, checks without Python.
m Five sums make a line. | By hand: x 1, 3: mean 2, mean of squares 5 → variance 1. | Always show n.

=== s-ab
i "Version B sells more!" How many people? The same kind of people? And could it be luck? Three questions, one query.
s Who was in which group? | One row per person with 0 or 1. | Check the split. | Rates, difference, z.
w assignment = who gets which version | unit = person, not click | z = distance in units of luck
u Every company that tests changes.
m People, split, then rates. | By hand: 10% and 13%, difference 3 points. | Decide the end before you begin.

=== s-udf
i "Total" was typed in by hand. Then someone changed the quantity. Since then 4 times 2.50 is 7.50.
s What follows from other columns? | Let the database work it out. | Rules used often: into a function. | Measure the speed.
w generated = made by itself | UDF = a function of your own | deterministic = the same input, the same result
u Totals, search columns, shared rules.
m Do not store what follows. | By hand: 3 · 4 stored as 12, qty → 5 → 15 by itself. | Built-in first.

=== s-fulltext
i 200,000 reviews, one word: "smell". With LIKE you wait. With an index you have it before your finger leaves the key.
s Build the index. | Search with words and AND, OR. | Sort by score. | Add vectors for meaning if needed.
w inverted index = from word to place | stemming = bringing words to their root | rank = the order by quality
u Search boxes, tickets, documents.
m Look at the back of the book. | By hand: cat in 1, 4; dog in 4, 6 → both in 4. | Exact words: text search. Meaning: vectors.

=== s-perm
i The intern needs "the numbers". Does the intern need the private emails of all customers? No. So do not give them.
s Which roles are there? | What does each one need? | Views for sensitive tables. | Look over the list twice a year.
w grant = give a right | revoke = take it back | policy = a rule for rows
u Every database with more than one user.
m Few keys, few worries. | By hand: 3 roles for 40 people instead of 40 lists. | Reading and writing are different keys.

=== s-debugquery
i The number is too high. The query has 90 lines. You can stare at it, or cut it into six pieces.
s Run the innermost part. | Count rows. | Add one step, count again. | Check one case by hand.
w sanity check = can this be true? | suspect = where mistakes like to hide
u Your own queries, and those you inherit.
m Bulb, switch, fuse. | By hand: 40 → 34 → 51? The join added rows. | Always keep one customer you know well.

=== s-metrics
i "We have a million users!" Since 2015, together. How many were there yesterday? That is the honest number.
s What does active mean? | Different people per day. | Different people per month. | Divide.
w DAU = daily active users | MAU = monthly active users | stickiness = how often they return
u Apps, games, websites.
m Faces, not visits. | By hand: Mon a b, Tue a → DAU 2 and 1, together 2 people. | Say the definition every time.

=== s-qualify
i You drive in England. Same car, same road signs, but the wheel is on the other side. Ten minutes, then it works.
s Which database is it? | What is the idea? | Look up the local word. | Test it on a small case.
w dialect = the local form of SQL | shortcut = less to write | portable = works everywhere
u A new job, a new database.
m Ideas travel, words do not. | By hand: LIMIT 3 → TOP 3. | Keep a small sheet with your date functions.

=== s-cross
i A canteen: 2 soups, 3 main dishes, 2 desserts. How many different menus? You do not write them down, you multiply.
s Two small lists. | CROSS JOIN. | LEFT JOIN the real data. | Gaps become 0.
w Cartesian product = all pairs | grid = the complete table | combination = one pair
u Reports with zeros, test data, price lists.
m Multiply, do not add. | By hand: 2 colours · 3 sizes = 6. | Large tables: never without ON.

=== s-nullorder
i 12 customers. One is Ana. "All others" should be 11. The query says 8. Three have vanished without a sound.
s Which columns can be NULL? | Look at each comparison. | Use IS NULL or IS DISTINCT FROM. | Do the parts add up to the total?
w three-valued logic = true, false, unknown | IS DISTINCT FROM = different, and NULL counts
u Every filter with <> or NOT IN.
m Unknown is not equal, and not different. | By hand: A, B, NULL with <> 'A' → only B. | Check: rows with + rows without = all.

=== s-returning
i Friday, 4:55 pm. "Just quickly change one price." Enter. "8,421 rows updated." Your stomach drops.
s SELECT first. | BEGIN. | Change it and compare the number. | COMMIT, or ROLLBACK.
w commit = make it final | rollback = undo | soft delete = mark as deleted
u Every change by hand.
m Look, change, look, save. | By hand: SELECT shows 3 rows, UPDATE says 3 → fine. | Not on Friday.

=== s-metadata
i First day at work: 1,400 tables, no list, and the colleague who knows it all is on holiday.
s List the tables. | Look for a column name. | Ten rows, count, dates. | Which other tables have the same key?
w metadata = data about data | catalogue = the list of what there is | owner = who looks after it
u Every new job, every new source.
m Map, walk, ask. | By hand: 40 rows, 40 different ids → a key. | Write down what you find out.

=== s-hist
i The average order is 60 euros. Is that many of 60, or many of 20 and a few of 160? You need the shape.
s Choose a width. | Round down. | Count. | Percentiles for the promise.
w bucket = a range | percentile = the share that lies below | p90 = 90 percent are below
u Waiting times, prices, order sizes.
m Down to the bucket, then count. | By hand: 5, 42, 47, 90 with 40 → 1, 2, 1. | Mean plus p90, always together.

=== s-session
i The log knows a million clicks and no visits. But between the clicks there is silence, and silence can be measured.
s Time since the last click. | Mark long pauses. | Add up the marks. | Group by person and visit.
w session = a visit | mark = a 1 at the start | threshold = the limit
u Web logs, machines, chats.
m Mark the start, add up. | By hand: marks 1 0 0 1 0 → visits 1 1 1 2 2. | Learn this pattern by heart.

=== s-pathrec
i To build a bike you need two wheels. For each wheel 32 spokes. How many spokes do you order for 100 bikes?
s Choose the start. | Join the children. | Carry number and path. | Stop at circles.
w recursion = a rule that uses itself | depth = how many levels down | cycle = a circle in the data
u Parts lists, teams, folders, networks.
m Open the next doll. | By hand: 1 · 2 · 32 = 64. | Path in the pocket, no circles.

=== s-incremental
i The postman does not bring all letters of your life every day. Only the new ones. And sometimes one from last week.
s Read the newest date. | Go back a little. | Load and replace. | Compare the total now and then.
w incremental = only the new part | idempotent = twice is like once | late data = arrives after its day
u Every nightly job on large tables.
m Bookmark, one page back. | By hand: mark 14, back 3 → load from 11 on. | Once a month, compare with the full load.

=== s-indexuse
i You made an index, and nothing got faster. The database did not even look at it. You had wrapped the column in a function.
s Read the plan. | SCAN on a large table? | Set the column free. | Check the order of the columns.
w sargable = an index can be used | scan = read everything | covering = the index knows it all
u Slow reports, slow pages.
m Leave the column alone. | By hand: price * 2 > 10 → price > 5. | Phone book: last name first.

=== s-planwarehouse
i One query by a new colleague: SELECT * FROM events. 90 terabytes. The bill comes on Monday, and it has a comma in it.
s Which columns do you need? | Which days? | Look at the estimate before you run it. | Set a limit for costs.
w partition = a part of the table | prune = leave out | scan = read
u BigQuery, Snowflake, Athena, Redshift.
m Few columns, few days. | By hand: 2 of 40 columns, 1 of 100 days → 1/2000. | Look at the meter first.

=== s-skewjoin
i Two boxes with 500 left and 500 right shoes. How you search decides whether you need ten minutes or the whole weekend.
s How large are both sides? | Index, sorted, or neither? | Is one key gigantic? | Read the plan.
w hash = a number made from the key | probe = look up | skew = unequal load
u Slow queries on large data.
m Look up, sort, or lay out. | By hand: 1000 · 1000 pairs = a million, hash = 2000 steps. | Check the top ten keys first.

=== s-concurrency
i One lamp left. Two people click "buy" in the same second. Who gets it? And who gets the apology?
s Where do you read and then write? | Let the database calculate. | Or check a version. | Try again if it failed.
w race = the result depends on who is quicker | lock = the others wait | lost update = a change disappears
u Stock, bank accounts, seats, counters.
m Do not carry old numbers home. | By hand: 5 - 1 - 1 = 3, not 4. | Ask at each write: what if two do this?

=== s-dimmodel
i Every question sounds the same: how much, by month, by city, by product. Build the table so that this question is easy.
s What happens? One sentence for one row. | Which numbers? | Who, what, where, when? | Try three typical questions.
w fact = what happened, with numbers | dimension = how you look at it | grain = what one row means
u Data warehouses, BI tools.
m The event in the middle, questions around. | By hand: 2 orders with 3 items → 6 fact rows. | One table, one grain.

=== s-costopt
i The report takes 40 minutes. Everyone gets coffee. Then someone reads the plan, moves one filter, and it takes 20 seconds.
s Measure. | Plan: where are the most rows? | Change one thing. | Measure again, and compare the result.
w bottleneck = the narrow place | materialise = store the result | statistics = what the database believes about the data
u Nightly jobs, dashboards, large tables.
m Less in, less work. | By hand: 20,000 rows to 9, then 9 lookups. | The same result? Check that, too.

=== s-graphsql
i How are you connected to the President? Over your teacher, her cousin, his mayor... Probably fewer than six steps.
s Table of pairs. | Both directions. | Walk from the start, no circles. | Smallest number of steps.
w node = a person or thing | edge = a connection | reachable = there is a way
u Friends, fraud rings, routes, dependencies.
m One hop per round. | By hand: A-B, B-C → A to C in 2. | Limit the steps, or wait for ever.

=== s-approx
i "About how many people came?" "Around 12 million." Nobody asks: "Including Mr. Miller?"
s Is roughly enough? | Mean or share: sample rows. | Different things: sample by hash or use APPROX. | Say in the report that it is an estimate.
w sample = a part | hash = a mixing number, always the same for the same input | estimate = a good guess
u Logs, web statistics, quick looks.
m Spoon for the taste, hash for the heads. | By hand: 750 different in a sixteenth → 12,000. | Write "about".

=== s-datediff
i The baker knows: Mrs. Kim comes every second day. Today is day five. He starts to wonder.
s Order per person. | LAG for the date before. | Subtract. | Mean and longest gap.
w gap = the time between | interval = a length of time | rhythm = the usual gap
u Loyalty, repairs, visits.
m Two dates make one length. | By hand: Feb 3 minus Jan 10 = 24. | Months are elastic, days are not.

=== s-ratiochange
i "Good month?" "406." "Is that good?" Only next to 468 from the month before does it say something.
s One row per month. | All months there? | LAG. | Divide by the old value.
w MoM = against last month | YoY = against last year | moving average = the mean of the last few
u Every business report.
m New minus old, by old. | By hand: 290 to 462 = +59%. | Show the difference and the percent.

=== s-string-agg
i "Which hobbies does Ana have?" Three rows in the table, one sentence for people: reading, chess, swimming.
s Choose the group. | Which text, which sign between? | Sort before, if the order matters.
w concatenate = put texts together | separator = the sign between | aggregate = many become one
u Reports, labels, quick looks.
m Rows to a line, for eyes only. | By hand: a, b, c → "a, b, c". | One cell, one value in the store.

=== s-privacy
i "Average salary in the legal team: 146,000." There is exactly one lawyer. She reads the report, too. So does everybody else.
s Count each group. | Below the limit: hide or join. | Can it be worked out from the rest? | Who gets to read this?
w suppression = hiding small groups | threshold = the limit | complement = the rest
u Personnel, health, schools.
m Fewer than five: do not show. | By hand: 100 - 40 - 30 - 25 = 5. | Try to break your own report.

=== sx-think
i You stare at an empty window. The cursor blinks. Say the question aloud.
w clause = a part of the query, such as WHERE | plan = the order of thoughts
u Every query with more than two lines, and SQL questions in interviews, where you should think aloud.
m Foreign words | "Sales per city in May": FROM sales WHERE May GROUP BY city. | Words first, then code.

=== sx-alias-group
i "column total does not exist". But it stands there, in the first line!
w alias = a new name | wrap = put a query inside another
u Filtering by a calculated column, and understanding the error "column does not exist".
m The baby | Is AS total known in GROUP BY? In some databases only. | Born in SELECT.

=== sx-intdiv
i Your click rate is exactly zero. For all 200 adverts.
w integer = a whole number | cast = change the type
u Rates, shares, averages by hand, and conversion of visitors into buyers.
m No knife | 5 / 10 * 100? 0. And 100 * 5 / 10? 50. | Decimal first.

=== sx-countif
i "How many orders, how many of them large, how many returned?" Three questions, one query.
w condition = something that is true or false | FILTER = count only these rows
u Overviews with several key numbers per shop, day or product.
m Three buttons | Values 1, 0, NULL: COUNT 2, SUM 1. | SUM of 1 and 0.

=== sx-dateparts
i The best May of all time! It was three Mays.
w truncate = cut down to the month | ISO date = year, month, day in this order
u Monthly reports, growth from year to year, and charts over time.
m Photo album | '2026-12-24' cut to the month: 2026-12. | Year and month together.

=== sx-between
i Every month the report has one weak day. Always the last.
w half-open = with the start, without the end | timestamp = date and time
u Reports per month, bills, filters in a dashboard, and every question with a start and an end.
m Until the 31st | Which day does < '2026-03-01' end on? The last of February. | From, and below the next.

=== sx-null3
i 100 customers. 60 from Texas, 25 not from Texas. Where are 15?
w unknown = the third answer | IS NULL = the only safe question
u Counting that does not add up, filters with "not", and joins on columns with gaps.
m The curtain | NULL = NULL? Unknown. | Neither yes nor no.

=== sx-antijoin
i "All customers have ordered!" says the query. It has said so since a row without a customer slipped in.
w anti join = keep those without a partner | EXISTS = is there at least one?
u Customers who never bought, products without sales, and patients without a test result.
m Cloakroom | 3 not in (1, NULL)? Unknown, so not returned. | NOT EXISTS.

=== sx-semijoin
i The mailing list has 5,000 addresses. 1,900 different ones.
w semi join = keep rows that have a partner, without adding it | subquery = a query inside another
u Customers who bought a certain product, students with at least one failed exam.
m Children? | 2 customers, 5 orders, both ordered: rows? 2. | Yes or no, not how often.

=== sx-latest
i Three addresses for Ana. The parcel should go to the one that is valid.
w partition = a group for the window | QUALIFY = filter on a window directly, in some databases
u The current address, the last status of an order, and removing doubles from a load.
m Stack of letters | 3 customers, 10 rows: rows after r = 1? 3. | Number, then keep 1.

=== sx-dedupdel
i "I deleted the doubles." "And where are the customers?"
w transaction = all or nothing | unique index = forbids doubles
u Cleaning customer lists, repeated loads, and forms that were sent twice.
m Look into the box | a, b, a, a: deleted? 2. | SELECT before DELETE.

=== sx-pivotcase
i The boss wants months at the top. The database only knows downwards.
w pivot = rows become columns | conditional = only if
u Small reports with a column per month, and features for a model, one row per customer.
m Boxes | 3 months: how many CASE lines? 3. | One line per column.

=== sx-calendar
i The chart jumps from Friday to Monday as if there were no weekend.
w recursive = a query that uses its own result | calendar table = a table with one row per day
u Averages per day, charts over time, and finding days on which the import failed.
m Class register | 7 days, 2 with sales: rows? 7. | Calendar left, facts right.

=== sx-percenttotal
i You calculate the total in one window, copy it, and paste it into the next.
w window = the rows a row may look at | share = part divided by the whole
u Shares of products, market shares, and "what percent of the budget".
m The bill | 10, 30, 60: shares? 10, 30, 60 percent. | Part by SUM OVER ().

=== sx-growthsafe
i "Division by zero" at three in the morning, because one shop had opened in April.
w LAG = the value of the row before | NULLIF = empty if equal
u Monthly reports, dashboards with arrows, and growth of users.
m Door frame | 50 to 75: 50 percent. | LAG, and NULLIF below.

=== sx-streak
i Your own study chain works exactly like this.
w streak = days without a gap | island = a group without holes
u Days of learning in a row, days without an accident, and good months.
m Footprints | 1, 2, 3, 5: streaks? Two, the longest has 3. | Day minus number.

=== sx-uniondist
i Two people bought the same thing on the same day. The query believes in one.
w stack = put below each other | distinct = each only once
u Joining monthly files, data from several shops, and lists of all mail addresses.
m Receipts | 5 and 5 rows, all different: UNION ALL 10. | ALL, unless you mean it.

=== sx-stringagg
i The mail to the customer should say: "You bought cup, rug and pen."
w aggregate = many rows into one | separator = the sign in between
u Lists in reports, mails such as "you ordered: ...", and looking at a group quickly.
m Beads | a, b, c with '-': a-b-c. | For eyes, not for joins.

=== sx-coltypes
i The top list says: 9 dollars, 87 dollars, 850 dollars, 1,200 dollars. At the bottom.
w implicit = done silently | CAST = change the type on purpose
u Files that were loaded as text, ids with zeros at the front, and version numbers.
m Dictionary | '5' > '40' as text? Yes. | Look at the type first.

=== sx-exceptcheck
i You rewrote a query of 300 lines. Now prove that nothing has changed.
w EXCEPT = in the first, not in the second | reconcile = check that two sources agree
u Moving to a new database, checking a rewritten query, and comparing yesterday with today.
m Against the light | {1,2,3} except {2,3,4}: 1. | Both ways.

=== sx-explainsimple
i The query runs for four minutes. You add an index and hope. Better: ask first.
w plan = the steps the database will take | index = a sorted list for finding things
u Finding out why a query is slow, and checking if a new index is used.
m Taxi route | 1 million rows, SCAN for one id: rows read? A million. | Ask, then tune.

=== sx-sargable
i There is an index. The query ignores it. You feel insulted, and it is your own function.
w sargable = written so that an index helps | predicate = a condition
u Slow reports on large tables, and SQL questions in interviews.
m Five letters | WHERE price * 2 > 10 becomes: price > 5. | Leave the column alone.

=== sx-compound
i The phone book is full of Annas. They stand on 900 different pages.
w composite = over several columns | prefix = the first part
u Speeding up the most important queries of an app.
m All Annas | (a, b, c): does it help a = 1 and b = 2? Yes. | From the left.

=== sx-covering
i You look up a page number, go to the page, and there is the one word you had already seen in the index.
w covering = holds everything the query needs | lookup = the walk to the table
u The one query that an app runs thousands of times per minute.
m Back of the book | (id, name) and SELECT name WHERE id = 5: covered? Yes. | For your hottest query only.

=== sx-cardinality2
i Yesterday 2 seconds, today 20 minutes. The same query. In between: 5 million new rows.
w estimate = the guessed number of rows | statistics = what the database knows about its columns
u A query that was quick yesterday and takes an hour today.
m Cooking for four | Guess 10, truth 1,000,000: factor? 100,000. | Compare guess and truth.

=== sx-isolation
i Seat 14A has been sold twice. Both have a ticket, both are right.
w race = the result depends on who is quicker | lock = nobody else may change it now
u Tickets, stock in a shop, appointments, and money on an account.
m Last biscuit | Stock 1, two UPDATEs with > 0: second changes? 0 rows. | One step, not two.

=== sx-savepoint
i 10,000 rows are loaded, number 7,311 is broken. Start again from the beginning?
w rollback = undo | commit = make it final
u Imports in which single bad rows should not ruin the whole load, and tests that clean up after themselves.
m Before the boss | A, mark, B, back to mark, C, commit: A and C. | Mark, try, go back.

=== sx-constraints
i Order 881 belongs to customer 4,512. There is no customer 4,512.
w constraint = a rule of the table | enforce = really check it
u Designing tables for an app, and protecting data that many programs write to.
m Key and lock | INSERT price -5 with the CHECK: refused. | Rules at the lowest place.

=== sx-surrogate
i The table uses the phone number as key. Then a family shares a phone.
w surrogate = a made-up key | UUID = a very long random number
u Designing tables, joining data from several systems, and addresses of pages in an app.
m Student number | Is a passport number natural? Yes, and it changes too. | Keys without meaning.

=== sx-softdelete
i "I deleted the wrong customer." "When?" "Two minutes ago." You smile.
w soft delete = hide instead of remove | view = a saved query that behaves like a table
u Accounts, documents and orders that people may want back.
m The attic | 3 rows, 1 with a date: active? 2. | Hide, but filter everywhere.

=== sx-viewmat
i Forty people open the same report at 9. Forty times the same calculation.
w materialize = save the result | refresh = calculate anew
u Heavy dashboards, daily key numbers, and giving colleagues a simple table to ask.
m Cake in the freezer | Data at 8, refresh at 6: what do you see? 6 o'clock. | Question or answer?

=== sx-paramquery
i A pupil is called Robert'); DROP TABLE students;-- . The school has a bad day.
w injection = foreign orders inside data | placeholder = a sign where the value goes in
u Every program that puts user input, file contents or the output of a language model into a query.
m The box | "O'Brien" glued: error. With ?: fine. | Data never becomes code.

=== sx-sample
i "I looked at the data." At the first hundred rows, all from the first of January.
w sample = a small part that stands for the whole | hash = a mixed number from an id
u Trying out a slow query, looking at typical rows, and dividing people into groups for a test.
m The pot | 1 percent of 5 million: 50,000. | Mix, then take.

=== sx-approx
i "How many different people were on the page this year?" The database thinks, for forty minutes.
w sketch = a tiny summary | distinct = different ones
u Visitors of large websites, different search words, and quick overviews.
m Longest queue | 1 million, 2 percent off: between 980,000 and 1,020,000. | Trends rough, money exact.

=== sx-arrays
i The event table has 40 million rows, and in each cell lies a small shop.
w array = a list in one cell | unnest = unpack into rows
u Events in BigQuery, tags of articles, and tools that a language model has called.
m Open the box | [a,b,c] and [d]: rows? 4. | Unpack, then count.

=== sx-window-named
i Three lines, each 90 signs long, and one differs by a single word.
w clause = a part of the query | named window = a window with a name
u Reports with running total, running count and rank side by side.
m The usual place | Change the window once: how many functions follow? All. | Say it once.

=== sx-firstlast
i The column "last price" is always today's price. Very fresh, very wrong.
w frame = from where to where the window goes | unbounded = up to the very end
u Opening and closing prices, first and latest status, and start and end of a visit.
m Mountain path | 5, 9, 7: true last? 7, trap on day 1? 5. | Turn the order round.

=== sx-ntile
i "Send it to the best quarter of our customers." Which are these?
w quartile = a quarter of the sorted rows | deal = give out in order
u The best quarter of customers, scores for how recently and how often somebody buys.
m Dealing cards | 8 rows, NTILE(2): 4 and 4. | Equal size, not equal value.

=== sx-weekday
i The canteen wants to know how much to cook on Fridays.
w weekday = the day of the week | rhythm = what repeats
u Planning staff, opening hours, and comparing a holiday week with a normal one.
m Trains | Two purchases of 10 on one Monday: average Monday 20. | First sum, then mean.

=== sx-pctdiff-groups
i "The new page is 8 percent better." Per click. Per person it is worse.
w control = the group without a change | rate = buyers divided by people
u Tests of a new page, mail campaigns, and trying a new model on some of the users.
m Heads | 3 people, 1 buyer with 5 orders: rate? One third. | One row per person.

=== sx-gapsfill
i Between 3 and 7 o'clock the thermometer said nothing. That does not mean there was no temperature.
w forward fill = carry the last value on | limit = how long you may
u Sensors, prices, exchange rates at weekends, and the status of a machine.
m The price sign | 7, NULL, 9: 7, 7, 9. | Last known, with a limit.

=== sx-merge2
i The file comes every night. Half of it is new, half is corrected, and nobody says which.
w upsert = update or insert | excluded = the new row that did not fit
u Nightly loads, keeping two systems equal, and settings of users.
m Class list | Table: cup 3. New: cup 5, pen 2. After: cup 5, pen 2. | Known: change. New: add.

=== sx-jsonpath
i The app sends everything in one large text. "It is all in there!" Yes. In there.
w path = the way to a value | $ = the start of the document
u Events from apps, answers of web services, and logs of language models.
m Directions | {"a":{"b":3}} at $.a.b: 3. | Path, value, type.

=== sx-testsql
i The report was wrong for two weeks. Nobody was asked, because nobody asks a table.
w assertion = something that must hold | dbt = a tool that runs SQL steps with tests
u Nightly pipelines, dbt projects, and checking work done by an AI.
m Smoke detector | Which test for "each order has a customer"? WHERE customer IS NULL. | Silence is good.

=== sx-costread
i "I only had a quick look at the table." 25 dollars.
w columnar = each column is saved apart | scan = read from the disk
u Working with BigQuery, Snowflake, Athena or Databricks at a company.
m Buffet | 2 TB, half of the columns, 6 dollars per TB: 6 dollars. | Name your columns.

=== sx-dialect
i The query from the course does not run at work. The idea is right, the accent is wrong.
w dialect = a local form of a language | portable = runs in many places
u Changing jobs or databases, and copying an answer from the internet.
m Bread roll | SELECT TOP 3 in PostgreSQL: LIMIT 3. | Ideas stay, names change.

=== sx-tz
i The evening business always counts for the next day. The Friday report is wrong by a third.
w UTC = the common time of the world | day boundary = the moment when a new day begins
u Daily reports, evening sales, and teams in several countries.
m New Year's Eve | 5:59 UTC in winter in Houston: 23:59, yesterday. | Convert, then cut.

=== sx-readlong
i The colleague has gone. The query has stayed. It has names such as t1, t2 and tmp_x.
w CTE = a WITH block, a named step | refactor = make it clearer without changing the result
u Your first weeks in a new job, checking queries written by an AI, and code reviews.
m The photo first | WITH a, b, c SELECT: how many sentences? Four. | End first, then top to bottom.

=== sx-topn-other
i 47 countries in one chart. You can read three of them.
w top N = the largest N | others = the rest in one row
u Charts of products, countries and reasons with a long tail.
m Winners' stand | 50, 30, 15, 5 with top 2: others 20. | First few, then the rest.

=== sx-pk-find
i No description, no colleague, 38 columns. Where do you begin?
w profile = get to know a table | composite key = several columns together
u A new table without documentation, before the first join.
m Old house | n 100, a 100, b 7: key? a. | Rows equal to different values.
`);
