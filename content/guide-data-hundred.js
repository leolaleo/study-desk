/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== d-lifecycle
i Your boss says: "Look at the sales data." You could work for a week. Or you ask one question back and need one day.
s Ask for the decision behind it. | Write the question in one sentence. | Get only the data for it. | Answer it, and say how sure you are.
w stakeholder = the person who needs the answer | scope = what is in and what is not | deliverable = what you hand over
u Every piece of work with data.
m Decision first, data second, chart last. | By hand: "Are sales good?" → "Should we order more for June?" | If the answer changes nothing, stop.

=== d-tidy
i You inherit a sheet from a colleague: months go to the right, comments stand below, and yellow means "ask Tom". You sigh. Then you make it tidy.
s Say in words: one row is one ... | Find values that hide in the names of columns. | Move them down into rows with melt. | One unit per column.
w observation = one thing that was seen | melt = columns become rows | grain = what one row stands for
u Before every chart and every group.
m Down is things, across is properties. | By hand: 2 people, 3 months wide → 6 tidy rows. | Say the sentence "one row is one ..." for each table.

=== d-dtypes
i 3 + 4 = 34. That is what happens when the numbers are secretly text. Two seconds with dtypes would have shown it.
s Print df.dtypes. | Compare with what you expect. | Convert with to_numeric, to_datetime or astype. | Count what was lost.
w dtype = the type of a column | object = usually text | coerce = force it, and make the rest missing
u Right after loading any file.
m First look at the types, then at the values. | By hand: to_numeric(["5", "?"]) → 5 and missing. | Text sorts 10 before 9.

=== d-loadcheck
i A new flat: you turn on every tap, flick every switch, open every window. Now, not when you have moved in.
s How many rows and columns? | Look at some rows from everywhere. | Types and missing values. | Doubles. | Smallest and largest.
w describe = short statistics of a column | duplicate = the same row again | sentinel = a number that means "unknown"
u The start of every analysis.
m Five looks before the first chart. | By hand: ages 31, 25, 999 → max 999 is no age. | Write down what you find, you will be asked.

=== d-excel
i Your colleague lives in Excel, you live in Python. You both want the same number. Learn five words of the other language.
s Mark the data and make it a table. | Fetch missing columns with XLOOKUP. | Sum with conditions with SUMIFS. | Turn and group with a pivot table.
w pivot table = groups and sums by dragging | cell = one box | absolute = $A$1, does not move when copied
u Working with teams that use spreadsheets.
m Look in Excel, repeat in code. | By hand: SUMIFS for Ana in January → 10. | If you do it a second time, script it.

=== d-series
i Two teachers have a list of the same class. One is sorted by name, the other by mark. pandas still adds the right points to the right child.
s Look at the index. | Do both sides have the same labels? | Calculate. | Look for new gaps.
w index = the labels of the rows | align = bring the same labels together | Series = one column with labels
u Every time you put columns together.
m Names, not seats. | By hand: {x:1} + {y:2} → two gaps. | After a filter, think of the old labels.

=== d-sorting
i 500 products. You do not read them all. You look at the first ten and the last ten, and you already know what is going on.
s Choose the column. | Choose the direction. | Add a second column for ties. | Look at both ends.
w ascending = from small to large | tie = the same value | rank = the place in the order
u Best sellers, worst errors, strange values.
m The truth sits at the ends. | By hand: 7, 9, 7 → places 2, 1, 2. | Always say how ties are decided.

=== d-newcols
i On each price label you should add "with tax". You could write 800 labels. Or change the rule in the printer.
s Say the rule in words. | Write it with whole columns. | Check it by hand for two rows.
w vectorised = for the whole column at once | condition = a column of True and False | band = a range of values
u Totals, groups, flags and ratios.
m Rule, not loop. | By hand: price 5, n 2 → total 10 → "small". | Check two rows by hand, every time.

=== d-filtering
i "All customers from Austin, over 30, with an email." Three sieves on top of each other, and in the end a small, exact list.
s Write one condition. | Put it in brackets. | Join the next one with & or | . | Count how many rows are left.
w mask = a column of True and False | isin = is it one of these? | query = the filter as a sentence
u Every analysis has at least one filter.
m Brackets, sign, brackets. | By hand: 4 rows, 1 fits → mean 0.25. | After each filter look at len(df).

=== d-groupfirst
i "How much did each city sell?" You make piles on the table, one per city, add up each pile, and write one line for each.
s Say "for each ...". That goes into groupby. | Choose the column. | Choose what to calculate. | Sort the result.
w group = rows with the same value | aggregate = many values become one | nunique = number of different ones
u Nearly every question from a business.
m Piles, sums, list. | By hand: A 10, A 30, B 20 → A 40, B 20. | "For each" means groupby.

=== d-mergefirst
i On one list are names and orders, on the other names and addresses. The postman needs both together.
s Find the shared column. | Is it unique on one side? | Join with left. | Count the rows and the gaps.
w key = the column that connects | inner = only pairs | indicator = shows where a row came from
u Adding names to numbers, everywhere.
m Left keeps, inner sweeps. | By hand: 3 orders, 2 known people → left 3 rows, inner 2. | Rows before, rows after. Always.

=== d-savedata
i You save your table, load it the next day, and the dates are text, the postcodes have lost their zero. What happened? CSV only knows signs.
s Save with index=False. | When loading, say the types of difficult columns. | Name the date columns. | Compare a few values.
w CSV = values with commas between them | Parquet = a packed table with types | parse = turn text into real values
u Every time data leaves your program.
m CSV forgets, Parquet remembers. | By hand: "007" as int → 7. | Save, load, compare once.

=== d-units
i A space probe was lost in 1999 because one team used pounds and the other used newtons. A unit in the name costs nothing.
s Guess the result first. | Calculate. | Compare: same number of zeros? | If not, look for units.
w unit = what is counted | sanity check = is this possible at all? | estimate = a good guess with reasons
u Every number you show to somebody.
m Guess first, then calculate. | By hand: 200 customers · 30 euros → about 6,000, not 60,000. | Factor 10, 60, 100 or 1000 off? Units.

=== d-rounding
i "I will be there in 17.3 minutes." Nobody says that. It sounds exact, and it is not. Tables do it all the time.
s Calculate with all digits. | Ask how exact the data is. | Round for showing. | Keep the exact value somewhere.
w significant digits = the digits that tell you something | rounding error = the small loss | precision = how fine a number is
u Tables, slides, reports.
m Digits are promises. | By hand: 2/3 of 30 people → 67%, not 66.6667%. | Three digits are enough for almost everything.

=== d-dupes
i The newsletter arrives three times. The customer is annoyed, and the statistic says you have three readers.
s Which column or columns must be unique? | Make them comparable: small letters, no spaces. | Count and look. | Keep one by a clear rule.
w key = what makes a row unique | exact = every sign is equal | dedupe = remove doubles
u Customer lists, logs, data from several sources.
m Same key, one row. | By hand: 5 rows, 3 different keys → remove 2. | Write down how many you removed and why.

=== d-pipechain
i A recipe is a list of steps, not twenty bowls with sticky notes "bowl 7 new, really final".
s Put brackets around everything. | One step per line. | Give long steps a name with pipe. | Check in the middle.
w chain = one method after the other | pipe = put in your own function | in between = a result you do not need to keep
u Every cleaning that you want to understand next month.
m One line, one step. | By hand: 4 rows, 1 without city, 1 bad number → 2 left. | Never overwrite the raw data.

=== d-sample
i You paint a wall. First a small patch in the corner. Wrong colour? Ten minutes lost, not a weekend.
s Take a random part with a seed. | Write and check the code. | Run it on everything. | Compare the results.
w stratified = a fair part of each group | seed = makes chance repeatable | stream = data that comes one after the other
u Large files, expensive models, first drafts.
m Stir, then taste. | By hand: 5% of 200 rows → 10 rows. | Fast loops first, full data last.

=== d-chartlies
i The headline: "Prices explode!" The chart goes up like a wall. You look at the left side: from 3.10 to 3.14.
s Read the axis. | Read the time. | Number or share? | How many cases?
w truncated = cut off | relative = compared to before | absolute = the real difference
u Reading the news, and making honest slides.
m Axis first, picture second. | By hand: 50 to 55 from zero → 10% higher, from 45 → twice as high. | If it looks dramatic, check the zero.

=== d-colour
i A slide with twelve colours, a legend in tiny letters, and everybody looks at their phone. One yellow bar in a grey chart, and everybody looks at the bar.
s Make everything grey. | Ask: what should they see? | Give only that a colour. | Write the message as the title.
w contrast = how strongly two colours differ | legend = explains the colours | palette = a set of colours that fit
u Slides, dashboards, reports.
m Grey is your friend. | By hand: 5 lines, 1 message → 4 grey, 1 coloured. | Print it in black and white. Still clear?

=== d-growth
i "Sales are down 40%!" In January, after Christmas. As every year. Nobody has to be fired.
s What is a fair comparison? | New minus old, divided by old. | Over several years take the root, not the mean. | Show the line.
w YoY = compared with one year before | index = the start is 100 | CAGR = the steady yearly growth that leads to the same end
u Business reports, prices, growth of users.
m Divide by the old one. | By hand: 200 → 230: 30 / 200 = 15%. | Ask "compared to what?" each time.

=== d-hist
i "People wait 10 minutes on average." You go there and nobody waits 10 minutes. Some wait 5, some 20. The average is a place where nobody lives.
s Cut the range into bins. | Count how many fall into each. | Look at the shape. | Change the width and look again.
w tail = the thin end | skewed = longer on one side | bimodal = two hills
u The first chart for every column of numbers.
m Look at the hills, not only at the middle. | By hand: 1, 2, 2, 9 in bins of 5 → 3 and 1. | Mean and median far apart? Draw it.

=== d-boxplot
i Twelve shops, a thousand sales each. Twelve histograms are too much. Twelve small boxes next to each other, and you see which shop is different.
s Sort the values. | Mark the quarter points. | Draw the box and the line. | Mark what lies far away.
w quartile = a quarter point | IQR = from Q1 to Q3 | whisker = the line out of the box
u Comparing groups: shops, days, versions.
m Box = the normal people. | By hand: 1 2 3 4 5 6 7 → median 4. | Few values? Show the points.

=== d-scatter
i Do larger flats cost more? You put a finger on each flat: this wide, that high. After twenty fingers you see the line yourself.
s Choose what goes right and what goes up. | Draw the points. | Direction? Tight? Curved? | Who does not fit?
w trend = the general direction | overplotting = points cover each other | r = how close to a line, from -1 to 1
u Checking ideas such as "more adverts, more sales".
m Picture first, r second. | By hand: (1,1) (2,2) (3,3) → r = 1. | Moving together is not the same as causing.

=== d-heatmap
i 168 hours in a week, 168 numbers. Nobody reads that. Coloured in, it takes one second: Monday evening is on fire.
s Make a table with pivot. | Choose light for little, dark for much. | Sort the rows and columns. | Write only a few numbers in.
w cell = one row and one column | diverging = two colours from the middle | annotate = write the number in
u When do people come, which errors are mixed up, what goes together.
m Colour is a fast reader. | By hand: 60 of a maximum of 60 → the darkest. | Too many cells? Group them.

=== d-crosstab
i "60 percent of our buyers are women!" Great? 60 percent of our visitors are women, too. Then it says nothing.
s Which two questions? | Count the pairs. | Choose the direction of the percent. | Compare the rows.
w margin = totals | row percent = out of this row | contingency table = a cross table
u Surveys, A/B tests, groups of customers.
m Percent of what? | By hand: 12 of 40 and 9 of 30 → both 30%. | Say the sentence "of all ..., ... percent".

=== d-binning
i "Customers of 34" is one person. "Customers of 30 to 39" is a group you can talk about.
s Are there natural borders? | If not: equal width or equal size? | Set the edges and check who stands on them. | Give short names.
w quantile = a cut that leaves a certain share below | edge = the border | label = the name of the group
u Reports, charts, simple rules.
m cut cuts the ruler, qcut cuts the queue. | By hand: 1, 2, 3, 100 into two: cut 3 and 1, qcut 2 and 2. | Show the borders to the reader.

=== d-weightedavg
i Two pizzerias have 5 stars and 4.5 stars. One has 3 ratings, the other 3,000. You already weigh them in your head.
s Which average, and of how many? | Multiply value and size. | Add up. | Divide by the sum of the sizes.
w weight = how much something counts | mean of means = the trap | poststratify = correct a survey with weights
u Reports over regions, ratings, surveys.
m Go back to the people. | By hand: 2 · 5 + 8 · 10 = 90, by 10 → 9. | Never average percentages of different sizes.

=== d-pareto
i In every shared flat one person does most of the washing up. Count the plates and you can prove it.
s Sort from large to small. | Add up step by step. | Divide by the total. | Find 80%.
w cumulative = added up so far | concentration = much with few | Gini = a number for inequality
u Customers, products, errors in a program, causes of complaints.
m Few do much. | By hand: 60, 30, 10 → 60%, 90%, 100%. | Find the few, then act.

=== d-jsonnorm
i An API gives you a Russian doll. You need a sheet of paper with rows. Doll by doll, you put them side by side.
s What is one row? | Open the dicts. | Unfold one list. | Keep the id for later joins.
w flatten = make it flat | record = one thing in the list | meta = fields from the level above
u Data from APIs, logs, answers of language models.
m One list, one table. | By hand: 2 orders with 3 and 0 items → 3 rows, or 4 with explode. | Always carry the id along.

=== d-parsenum
i The column "price" cannot be added up. There are dollars, euros, dots, commas, a "k", and one "ask Tom".
s List the different styles. | Take off signs and spaces. | Decide on the decimal sign. | Look at what did not work.
w locale = the customs of a country | extract = take a part out of a text | decimal sign = what separates the fraction
u Prices, sizes, lists copied from the web.
m The last sign is the point. | By hand: "2.5k" → 2500. | Never fill failures with zero.

=== d-surveys
i "Do you like my cooking?" asks your grandmother. The answer is always yes. Ask instead: "What should I cook next time?"
s What do you want to decide? | One thing per question. | Try it on five people. | Look at who did not answer.
w Likert = a scale from "not at all" to "very much" | response rate = who answered | leading = pushes towards an answer
u Customer feedback, research, votes in a team.
m Ask five friends first. | By hand: 30 of 200 answered → 15%. | Look at who is silent.

=== d-interactive
i Your boss asks: "And only for Dallas? And only in June?" The fifth time, you give her a page where she can click it herself.
s Which questions come back? | Make one chart with one filter. | Give it a good first view. | Watch somebody use it.
w widget = a button or list | dashboard = several charts on one page | deploy = put it where others can open it
u Tools for colleagues, demos of models.
m Show first, then let them play. | By hand: 3 filters with 4 values each → 64 views. Which one matters? | If nobody clicks, make it a picture.

=== d-funnel
i 1,000 people enter the shop, 90 leave with a bag. Where did the others turn around? At the door, the shelf or the till?
s Write down the steps. | Count people at each step, in order. | Divide by the step before. | Look closely at the worst step.
w conversion = the share that goes on | drop-off = who leaves | window = the time they have
u Shops, sign-ups, applications for jobs.
m Find the biggest hole. | By hand: 200, 100, 80 → 50%, 80%. | Repair the worst step first.

=== d-retention
i 500 new friends at a party. How many do you still call after a month? That number says more than the party.
s Find each person's first week. | Work out the age in weeks. | Count who is active at each age. | Divide by the start.
w retention = who is still there | churn = who left | cohort = started together
u Apps, subscriptions, courses.
m Flat is good, zero is bad. | By hand: 50 started, 20 there in week 4 → 40%. | Compare groups at the same age.

=== d-rfm
i A baker knows it without a computer: Mrs. Kim comes daily, the young man is new, and Mr. Lopez has not been here since Easter.
s Days since the last order. | Count orders. | Add up money. | Give each combination a name and an action.
w segment = a group with a name | recency = how fresh | monetary = how much money
u Emails, offers, loyalty programs.
m Fresh, frequent, fat purse. | By hand: last order 3 days ago, 1 order → new. | Each group needs its own action.

=== d-ltv
i You pay 90 euros for adverts to win one subscriber who pays 15 a month. Good or bad? You need to know how long they stay.
s Margin per month. | Share that leaves per month. | Divide. | Compare with the cost of winning them.
w LTV = worth over the whole time | churn = share that leaves | payback = when the cost is back in
u Budgets for adverts, prices, decisions on service.
m Margin divided by leaving. | By hand: 6 euros, 10% leave → 60. | Keeping is cheaper than winning.

=== d-northstar
i The school wants better marks. The teacher gives easier tests. The number is happy. The children know less.
s What should really get better? | How would you see it within a week? | How could one cheat? | Add guards.
w north star = the one main metric | proxy = a stand-in for what you mean | Goodhart = targets spoil measures
u Teams, dashboards, tests of new ideas.
m Can it fall? Then it can teach you. | By hand: sign-ups 570 in total, active 75 → trouble. | One star, a few fences.

=== d-season
i The café sold less on Monday than on Saturday. A crisis? No, a Monday. But less than on other Mondays, that would be news.
s Smooth over one whole period. | Take it away. | Average each weekday. | Look at the rest.
w trend = the slow direction | season = a pattern with a fixed length | residual = the rest
u Sales, visitors, energy, looking for outages.
m Compare Mondays with Mondays. | By hand: Saturday 140, usual level 100, usual Saturday +40 → rest 0. | First take the calendar out.

=== d-timezones
i The chart shows that nobody buys between 2 and 3 on March 8. A mystery? No. That hour did not exist.
s Find out which zone the data is in. | localize. | convert to UTC and store. | Convert to the reader's zone at the end.
w UTC = the world's shared clock | DST = summer time | naive = a time without a zone
u Logs, users in many countries, reports per day.
m Inside UTC, outside local. | By hand: 23:30 in Chicago in winter, 6 hours behind → 05:30 UTC next day. | Ask "which clock?" for each time column.

=== d-asof
i The thermometer writes every ten minutes, the visitors come whenever they like. How warm was it when Ana came? You look at the last note before.
s Sort both tables by time. | For each row look back. | Take the first value you meet. | Too old? Leave it empty.
w as-of = as it was then | tolerance = the largest allowed distance | point in time = known at that moment
u Prices, sensors, features for models.
m Look back, never forward. | By hand: values at 8 and 12, question at 11 → the one from 8. | "What did we know then?" is the test.

=== d-sessions
i A list of a million clicks. No one wrote "Ana came in" and "Ana left". You see it from the silence between.
s Sort by person and time. | Pause to the event before. | Longer than 30 minutes: mark it. | Add up the marks.
w event = one thing that happened | session = one visit | gap = the pause
u Websites, apps, machines, taxi rides.
m Silence makes the border. | By hand: 9:00, 9:10, 10:00 → 2 visits. | Look at the pauses before you choose the limit.

=== d-robust
i Nine friends in a café, then a billionaire walks in. On average everybody is rich now. Nobody can pay the bill any better.
s Take the median. | Distances from it. | Their median is the MAD. | More than 3.5 of them away? Look at it.
w robust = not easily disturbed | trim = cut off the ends | breakdown point = how much nonsense a number can stand
u Sensors, prices, response times.
m The middle one does not care about the loudest one. | By hand: 1, 2, 3, 100 → median 2.5, mean 26.5. | Show mean and median together.

=== d-impute
i Your friend does not answer the question "Are you happy?" You could write down the average of all others. Or you could think about why.
s How much is missing, and where? | Is there a pattern? | Fill from similar rows. | Keep a flag.
w impute = fill in | MNAR = missing for a reason that you cannot see | indicator = a yes/no column
u Medicine, surveys, sensors.
m A gap is information. | By hand: neighbours weigh 60, 62, 64 → fill 62. | Never fill the thing you want to predict.

=== d-texteda
i Ten thousand reviews on Monday morning. Your boss wants to know "what they say". You count, compare, and read fifty of them.
s Look at lengths and doubles. | Count words and pairs. | Compare good with bad. | Read examples for the top words.
w n-gram = n words in a row | stop word = a word that says little | keyness = special for this group
u Reviews, tickets, answers in surveys.
m Compare, do not only count. | By hand: "slow" 5 of 10 words against 0 of 10 → very special. | Fifty texts by eye.

=== d-images
i Go very close to a screen. The face disappears and you see red, green and blue dots. That is all the computer ever sees.
s Look at the shape. | Look at some pictures. | Same size for all. | Values between 0 and 1.
w pixel = one point | channel = one of the three colours | resolution = how many points
u Quality checks, medicine, documents.
m Row, column, colour. | By hand: 100 x 200 colour → 60,000 numbers. | Always look at the pictures, also at the strange ones.

=== d-audio
i You hear a chord and a friend says: "C, E and G." The friend's ear has done a Fourier transform.
s Bring everything to one sampling rate. | Cut into short windows. | Find the tones in each. | Put them next to each other.
w Hz = swings per second | window = a short piece | spectrogram = a picture of sound
u Speech, machines that sound broken, heartbeats.
m Wave in, picture out. | By hand: 50 swings in half a second → 100 Hz. | Listen to some files yourself.

=== d-testing
i On Friday the numbers fell to zero. All weekend people were worried. On Monday: a file was empty. A small check would have said so on Friday.
s What has gone wrong before? | Turn it into a rule. | Run it at every load. | Stop, warn or put aside.
w assertion = something that must be true | quarantine = put aside | threshold = the limit
u Every job that runs by itself.
m Trust, but press the bread. | By hand: 1000 rows yesterday, 40 today → stop. | Each new mistake becomes a new check.

=== d-pii
i You find a diary without a name. On page three it says: "My birthday on 4 May, in our small village." You know who it is.
s Do I need this field? | Hide or coarsen it. | How small are the groups? | When will it be deleted?
w PII = data about a person | pseudonym = a stand-in for the name | coarsen = make it less exact
u Every project with people in the data.
m Less is safer. | By hand: 3 people share zip and decade → k = 3. | Ask a lawyer when in doubt. This lesson is not one.

=== d-documents
i 300 invoices as PDFs, and someone says: "Just put them into a table." You sigh, and then you look for the rule in the layout.
s Text or picture? | Get words with their places. | Same height is one row. | Check with the totals.
w OCR = reading pictures | layout = where things stand | bounding box = the frame around a word
u Invoices, forms, old reports.
m Same height, same row. | By hand: y = 100, 101, 140 → 2 rows. | Every number needs a check.

=== d-memory
i "Memory error." The file has 2 GB, your computer 8. How can that be? In memory a table can be five times as large as on the disk.
s Measure per column. | Text with few values: category. | Numbers: the smallest type that fits. | Load only what you need.
w downcast = take a smaller type | deep = count the text too | chunk = a part of the file
u Large files on a normal laptop.
m Text is heavy. | By hand: a million int64 → 8 MB, int8 → 1 MB. | Drop columns first, then shrink types.

=== d-chunks
i You eat an elephant one bite at a time. And after each bite you only write down how heavy it was.
s Choose the size of a part. | Calculate small results. | Add them to the total. | Finish with one last division.
w out of core = larger than memory | combine = put results together | summary = small, but enough
u Logs, exports, a year of sensor data.
m Keep sums, not rows. | By hand: (sum 10, n 2) + (sum 20, n 3) → 30 / 5 = 6. | Ask: can it be put together from parts?

=== d-sketches
i "How many different people visited us this year?" To know it exactly you would need a list of all of them. For "about 12 million" a note on your hand is enough.
s Hash each thing. | Look at how many zeros it starts with. | Keep only the record for each of 1,024 places. | Work out the estimate.
w sketch = a tiny summary | distinct = different | false positive = a wrong yes
u APPROX_COUNT_DISTINCT in databases, ad networks, caches.
m Rare luck means many tries. | By hand: 3 zeros at the start → seen about 8. | Exact is expensive. Ask if you need it.

=== d-entity
i Your phone knows "Mum", "Maria Lopez" and "m.lopez@mail.com". You know it is one person. The computer needs three good reasons.
s Bring everything into the same form. | Form blocks. | Score the pairs. | High: join. Middle: ask. Low: leave.
w block = a small group that is compared | threshold = the limit for "same" | linkage = joining records of one thing
u Customer lists, hospitals, product catalogues.
m Several weak clues make one strong one. | By hand: 1,000 records in 100 blocks of 10 → 4,500 pairs instead of 499,500. | Better two entries than one mixed person.

=== d-lineage
i "This number is wrong!" says the boss. Which of eleven tables, four scripts and two people is to blame? With a map you need five minutes.
s Write down what each step reads. | And what it writes. | Join the arrows. | Walk back or forward.
w upstream = where it comes from | downstream = where it goes | metadata = data about data
u Finding mistakes, planning changes, audits.
m Walk up the river. | By hand: A uses B, B uses C. C breaks → B and A. | No owner, no trust.

=== d-semantic
i "We have 3 kilometres to go." "No, 2." One counts to the station, the other to the hotel. Nobody is wrong, and everybody is angry.
s Say it in one sentence. | Fix time, filter and unit. | Write it as code. | Give it an owner and a name.
w semantic layer = the place where metrics are defined | owner = who decides | source of truth = the one that counts
u Companies with more than one dashboard.
m One name, one rule. | By hand: active = 7 days, 5 people in 30 days, 3 in 7 → 3. | New definition? New name.

=== d-parallel
i The whole family clears the table. It goes quickly, until everybody stands in front of the same dishwasher.
s Which parts are independent? | Share them out. | Bring together what belongs together. | Measure: was it worth it?
w partition = one part of the data | shuffle = data moves between machines | speedup = how many times as fast
u Huge logs, training data, many files.
m Share the potatoes, not the piano. | By hand: 60 min, all can be shared, 4 cores → 15 min. | One strong machine first.

=== d-copywarn
i You correct a number, run the chart again, and the old number is still there. You did change something. Just not the right one.
s Rows and column in one loc. | Want a separate table? copy. | Check the original after the change.
w view = a window on the same data | copy = data of its own | chained = two selections in a row
u Every time you change part of a table.
m One bracket pair, one change. | By hand: x = 10, 20; loc[n > 1] = 0 → 10, 0. | See the warning? Rewrite the line.

=== d-multiindex
i "Sales" alone says little. "Sales, Austin, January" is a place on a map with two streets.
s Group by two columns. | Look with loc or xs. | unstack for reading. | reset_index for working.
w level = one of the labels | stack = put columns down into rows | slice = a part for one label
u Results of groupby, pivot tables.
m unstack up, stack down. | By hand: 2 cities · 3 months → 6 rows, or 2 rows with 3 columns. | Not sure? reset_index.

=== d-recon
i The shop says 1,000 orders, the bank says 988. Both are sure. Your job: find the twelve.
s Compare totals. | Split by month or shop. | Compare rows where it differs. | Explain the whole difference.
w reconcile = find out why two numbers differ | control total = a sum to check with | cancel out = two mistakes hide each other
u Money, moving to a new system, checking reports.
m Big to small. | By hand: 100 against 90, one order of 15 missing, one of 5 too many → explained. | Write the reasons down, they come back.

=== d-fake
i You want to know if your scale is right. You do not put yourself on it. You put a one-kilo stone on it.
s Decide the truth. | Write how the data comes about. | Add noise and gaps. | Run the analysis and compare.
w synthetic = made, not collected | ground truth = the real answer | noise = small random differences
u Testing methods, demos, tests of programs.
m Put in 2, get out 2? | By hand: y = 3x with no noise → the slope must be 3. | If your method fails on fake data, it fails on real data.

=== d-report
i Every Monday the same: open, copy, paste, make bold, send. Forty minutes, fifty times a year. That is a whole week of your life.
s Do it by hand once and write down the steps. | Write each step as code. | Fill a template. | Let it run by itself and watch for failures.
w template = a text with gaps | schedule = when it runs | alert = a message if something is wrong
u Weekly numbers, invoices, health checks.
m Same twice? Script it. | By hand: 180 → 210 = +17%. | Date on top, alarm behind.

=== d-arrow
i You want to know the average price in a shopping basket. Would you rather look at each receipt, or have a strip of paper with all prices on it?
s What do you ask more often: rows or columns? | Choose the format. | Sort so that equal things are together. | Measure.
w columnar = stored by column | compression = pack smaller | zero-copy = share without copying
u Data warehouses, Parquet, quick tools on a laptop.
m Rows for apps, columns for analysis. | By hand: 1 of 20 columns needed → read 5%. | Sorting is free compression.

=== d-changepoint
i "Since when is the coffee machine so slow?" Nobody knows. It was never sudden. But the log knows the day.
s Choose what "calm" means. | Try each border. | Take the best one. | Ask: could it be luck? What happened that day?
w changepoint = the moment of the break | segment = a part between two breaks | drift = slow change
u Machines, sales, speed of a website, sensors.
m Two calm halves. | By hand: 1 1 1 5 5 5 → the border after 3. | After the day, look for the reason.

=== d-diffpriv
i "Have you ever cheated in an exam? Flip a coin. Heads: tell the truth. Tails: flip again and say what it shows." Now nobody can hold your yes against you.
s How much can one person change it? | Choose epsilon. | Add noise of that size. | Count each question against the budget.
w epsilon = how strong the promise is | Laplace = the shape of the noise | budget = how many questions are allowed
u Census data, phones that send usage statistics.
m Blur the crowd, keep the count. | By hand: one person changes a count by 1, epsilon 0.5 → noise of about 2. | Large groups stay clear, small ones disappear.

=== dx-question
i "Can you quickly pull some numbers?" Two days later: "That is not what I meant."
w scope = what belongs to it and what does not | stakeholder = somebody who needs the answer
u The first meeting of every project, emails that say "quick question", and choosing your own project topic.
m A shopping list | "How are sales?" becomes: "Are sales in May below the plan, and in which shop?" | What, who, when, and then?

=== dx-grain
i The report says 40,000 customers. The town has 31,000 people.
w grain = what one row stands for | key = the column that names each row once
u Before every sum, average or join, and when you explain a table to somebody.
m Heads or hands | 3 orders with 2 lines each: rows? 6. | Say the sentence first.

=== dx-merge-check
i 1,000 orders go in, 1,034 come out. Thirty-four orders that nobody placed.
w left join = keep all rows of the left table | partner = the row that fits on the other side
u Every join of orders and customers, patients and lab values, or shops and regions.
m Counting children | 3 rows, one key twice on the right: up to 4 rows after. | Before, after, alone.

=== dx-wide-long
i You want a filter for the month. There is no column "month", there are twelve.
w melt = columns become rows | pivot = rows become columns
u Getting spreadsheets ready for charts, and turning results into a table for a report.
m Wall and calendar | 2 shops, 12 months wide: how many long rows? 24. | Eye: wide. Computer: long.

=== dx-types-mem
i "Out of memory". The table has eight columns and three of them say "Yes" or "No" as text.
w dtype = the kind and size of a column | category = a list of values plus small numbers
u Tables that hardly fit into memory, and making groupby faster.
m Folding | Text "Yes" 50 bytes, category 1: a million rows save 49 MB. | Few values: category.

=== dx-timebins
i Average waiting time 12 minutes. In truth half wait 2 minutes and half 22. Wide bins do not tell you.
w bin = a drawer for a range of values | bimodal = with two hills
u Looking at waiting times, ages, prices and errors of a model.
m Three photos | Values 1,1,2,8,9,9: one bin or three? With three you see the gap. | Try three widths.

=== dx-logscale
i You draw the income of 100 people, and one is a billionaire. 99 bars have the height zero.
w scale = how values become lengths | skewed = most are small, a few are huge
u City sizes, incomes, prices over many years, and the learning rate of a model.
m Lift | log10 of 1,000? 3. | Equal steps, equal factors.

=== dx-smallmult
i "The green line, no, the other green." The meeting has lost the thread, and the tangle.
w facet = one small picture per group | legend = the list that explains colours
u Sales per region, one curve per patient, learning curves of several models.
m Photo wall | How many colours can one tell apart? About 6. | More than 5 lines: split.

=== dx-title
i Slide 14. Everybody looks at the picture and nobody knows what to see.
w annotation = a note inside the picture | takeaway = what should stay in the head
u Slides, reports, posters and the pictures in your README.
m Heading | "Temperature by hour" becomes "It is hottest at 5, not at noon". | Say it, then show it.

=== dx-zero
i Party A has 51 percent, B has 49. On TV the bar of A is three times as tall.
w baseline = where the bars begin | truncate = cut off
u Every bar chart you draw, and every chart you read in the news.
m Behind a wall | Bars 98 and 100 from 96: looks like? 2 to 4, double. | Length needs zero.

=== dx-aggregate
i "Alarm, the average order has halved!" In the same week there was an offer for students.
w mix = how large the groups are | breakdown = the total split into parts
u Falling averages, grades, wages, and success rates of hospitals.
m New pupils | 10 at 100 and 10 at 10: 55. 10 and 40: 28. | Parts first, then the total.

=== dx-seasonadj
i Every January the same panic, every July the same party.
w seasonal factor = how much this month usually differs | adjusted = with the usual taken out
u Monthly sales, jobs data in the news, energy use, and visitor numbers.
m Ice cream | 90 in January with factor 0.75: 120. | Divide by the usual.

=== dx-index100
i Apple stock and bread price in one picture. Only possible if both start at 100.
w base = the moment that counts as 100 | index = value divided by the base, times 100
u Comparing shares, prices or visitor numbers of things that differ in size.
m Starting line | 200, 250, 300 becomes 100, 125, 150. | Same start, honest base.

=== dx-dedupe-rule
i Anna is there three times. Which Anna gets the letter?
w survivor = the value that is kept | golden record = the one good row at the end
u Customer lists from several systems, contact data, and patient records.
m Two address books | Old: phone 1, mail x. New: phone 2, no mail. Result: phone 2, mail x. | Write the rule down.

=== dx-units
i In 1999 a Mars probe was lost because one team calculated in pounds and the other in newtons.
w unit = what a number counts | convert = change into another unit
u Joining data from the USA and Europe, sensor data, and prices in several currencies.
m 200 of what? | 154 lb in kg? About 70. | Unit in the name.

=== dx-pipe
i df2, df3, df3b, df_final, df_final2. In a chain none of them is needed.
w chain = one step after the other | assign = add a column
u Clean notebooks, and steps that you repeat for each new file.
m A recipe | raw.pipe(f).pipe(g) is g(f(raw)). | One step, one line.

=== dx-query
i Six brackets, three signs &, and one of them is missing.
w mask = a row of yes and no | query = a filter written as text
u Quick filters in notebooks and long chains of steps.
m Ordering in words | "x > 1 and x < 4" on 1,2,3,4: 2 and 3. | Words before brackets.

=== dx-cut
i Nobody wants a table with 97 ages. Everybody wants three groups.
w bin = a group of values | quantile = a limit that cuts off a share
u Age groups in reports, price classes, and the best ten percent of customers.
m Shoe sizes | 1,2,3,100 with qcut in 2: {1,2}, {3,100}. | Fixed limits or equal size?

=== dx-explode
i "How many people like blue?" The cell says "red, blue, green". Counting does not work like this.
w explode = one row per part | delimiter = the sign between the parts
u Tags of articles, several diagnoses in one field, and lists that come out of JSON.
m Shopping bag | "a;b;c" and "a": rows? 4. | One fact, one row.

=== dx-crosstab-pct
i The same table, the same person, three percentages. All are right.
w base = what counts as 100 percent | crosstab = counting by two things
u Surveys, medical studies, and checking percentages in the news.
m Half of what? | 2 of 10 women, 5 smokers: 20 percent of women, 40 percent of smokers. | Always: percent of ...

=== dx-corrmatrix
i 780 pairs, all pure noise, and some look exciting.
w heatmap = a table in colours | spurious = there by chance only
u A first overview of many columns, and finding features that say the same.
m Gossip | 40 columns: how many pairs? 780. | Hint, not proof.

=== dx-pareto2
i Alabama, Alaska, Arizona. For the alphabet nobody needs a chart.
w natural order = the order that belongs to the thing | others = the rest, put together
u Sales per product, reasons for complaints, and importance of features.
m Class photo | Bars C 5, A 9, B 7: order? A, B, C. | By size, unless time.

=== dx-pie
i Eleven colours, eleven slices, and a legend as long as a novel.
w part to whole = pieces that add up to 100 | angle = what a pie asks the eye to compare
u Yes and no answers, shares of two groups, and simple overview slides.
m A real cake | Parts 60, 30, 10: pie possible? Yes, just. | Few parts, one whole.

=== dx-uncertainty
i 51 to 49 in the poll. The winner is sure? With plus or minus 3, no.
w error bar = a line that shows the range | band = the same for a line
u Survey results, tests of a new page, forecasts, and scores of a model.
m Six or half past six | Range 5 with 100 people. With 400? 2.5. | No number without a range.

=== dx-colorblind
i "Red is bad, green is good." For your boss both are brown.
w hue = the kind of colour | palette = a set of colours that fit
u Every chart that somebody else will see, and warnings in apps.
m Traffic light | Test: turn the picture grey. | Colour plus something else.

=== dx-samplebias2
i In the war, engineers looked at the holes in returning planes. One man said: put armour where there are no holes. The others did not return.
w survivorship = you see only what is left | coverage = who can be in the data at all
u Surveys, reviews, studies about success, and training data for models.
m In the gym | An online survey about using the internet: result? Everybody does. | Ask for the missing.

=== dx-anscombe
i Everything is the same, to the second digit. Then you draw it, and one of them is a curve.
w summary = a few numbers for many | outlier = a point far away
u The first look at every new data set, and checking whether a straight line fits.
m Dancer and boxer | 0,10 and 5,5: same mean? Yes, 5. | Draw before you judge.

=== dx-changelog
i "Why are there 212 orders less than in the shop system?" Silence.
w decision = a choice between several ways | reproducible = somebody else gets the same
u Long projects, handing work over to somebody else, and explaining your result in a review.
m Ship's log | Write one line for today. | What, why, how many.

=== dx-sanity
i "Sales up 340 percent!" The boss has already told the press. A file was loaded twice.
w plausible = it could be true | range = smallest to largest
u The last five minutes before you send any result.
m Pockets | Average age 230: what happened? Days or a typing error. | Too good? Look again.

=== dx-notebook
i It worked for three weeks. You closed the lid. Now nothing works.
w state = what is in memory at the moment | kernel = the Python that runs behind the notebook
u Before you save, share or hand in any notebook.
m Puzzle | Cells: x = 1; x = x + 1. Run the second twice: 3. | Top to bottom, or not at all.

=== dx-schema
i The supplier has renamed a column. For four days zeros flowed into the report.
w schema = the plan of a table | constraint = a rule for values
u Files that arrive every day, data from partners, and the entrance of a model.
m Bouncer | Age -3: which rule? 0 to 120. | Check at the door.

=== dx-fuzzytime
i The pulse has one value per second, the blood pressure one per 15 minutes. Still you want one table.
w asof = as of this moment, the last known | tolerance = how old it may be
u Heart rate and temperature, share prices and news, machines with several sensors.
m Just before | Times 5 and 9 against 8 with tolerance 2: 9 gets 8, 5 gets nothing. | Look back, with a limit.

=== dx-weights
i 80 percent want a skate park. Asked were visitors of the youth club.
w weight = how much an answer counts | over-represented = more than its share
u Election polls, customer surveys, and training data in which one group is rare.
m The choir | 50 in the town, 25 in the survey: weight 2. | Town by survey.

=== dx-imputeflag
i Those who do not state their income leave twice as often. After filling, that is no longer visible.
w impute = fill in a likely value | indicator = a column with 0 and 1
u Customer data, medical forms, and any table that goes into a model.
m Empty chair | Values 1, gap, 9: fill with the middle, 5, and flag 1. | Fill and tell.

=== dx-sankey
i Calm on the surface, a whirlpool below.
w transition = a move from one state to another | diagonal = same before and after
u Customers between price plans, patients between stages, and steps in a web shop.
m At the station | 100 free, 10 become paid: rate? 10 percent. | Look at the moves.

=== dx-rank-change
i "We have fallen from 1 to 4!" With 81.2, 81.1, 81.0 and 80.9 points.
w rank = the place in the order | slope chart = lines between two columns
u Sales rankings, league tables, and the most viewed articles of a week.
m The charts | Ranks 1,2,3 become 3,1,2: who rose? The second and the third. | Rank shows order, not distance.

=== dx-benchmark
i The doctor says: your value is 140. You look at her and wait for the second sentence.
w benchmark = a value to compare with | target = the value you want to reach
u Key numbers in a report, results of a test, and the quality of a model.
m 55 minutes | Returns 8 percent, last year 5, branch 12: what do you say? Worse than before, better than others. | Never a number alone.

=== dx-quantiles
i The team is proud of 2 seconds. The customer on the phone has waited 40.
w percentile = the value below which a share lies | tail = the slow end
u Waiting times of websites, delivery times, and answers of language models.
m The river | 1,1,1,1,16: mean 4, middle 1. | Look at the tail.

=== dx-cumplot
i "What share of customers waits more than 10 minutes?" You read it off with your finger.
w cumulative = added up so far | ECDF = the name of this curve
u Comparing waiting times of two versions, and reading off "90 percent are done after x minutes".
m The stadium | Values 1, 2, 2, 8: at 2? 75 percent. | Up is share, right is value.

=== dx-scatter-over
i The picture shows a line at the edge. In truth 9,000 of 10,000 dots lie in the middle.
w alpha = how transparent a dot is | hexbin = counting in small hexagons
u Ratings with stars, large measurements, and predictions against true values.
m Crowd in squares | 100 points on (3, 4): you see 1. | Transparent, shaken or counted.

=== dx-mapnorm
i A map of pizzerias, of burglaries, of dentists. All look the same.
w choropleth = areas coloured by a value | rate = count divided by people
u Health maps, crime, sales per region, and elections.
m The longest street | 50 of 10,000 against 30 of 3,000: 0.5 and 1 percent. | Divide by people first.

=== dx-story3
i Forty slides. On slide 38 the boss wakes up: "Why did you not say that at once?"
w appendix = the pages for questions | recommendation = what you suggest
u Talks to managers, project meetings, and your answer to "tell me about a project" in an interview.
m The doctor | Say your last analysis in three sentences. | What, why, do.

=== dx-abtable
i The reader adds up in the head and thinks you cannot count.
w distinct = each one only once | overlap = those who are in both
u Visitors per day and month, customers per shop, and patients per department.
m Two clubs | 30, 30, all in both: together 30. | People do not add up, sales do.

=== dx-parquet-part
i "Only yesterday, please." And the computer reads seven years.
w partition = a part in its own folder | pushdown = filtering before loading
u Large logs, sales over years, and tables in a data lake.
m Cabinet | 365 folders, one day asked: share read? 1 of 365. | Partition by the question.

=== dx-anonshare
i "Town B: 3 of 4 have the illness." Now go to town B and look who is at home.
w suppress = do not show | synthetic = made up by a program
u Health data, school data, salaries, and publishing a data set with your project.
m Village and country | Total 29, A 25, B hidden: B is? 4. Oh. | Fewer details, larger groups.

=== dx-lookback
i Every morning the same question: "Why did we collapse yesterday?"
w late row = arrives after its day | completeness = the share that is already there
u Dashboards with daily numbers, reported cases of an illness, and returns of goods.
m Election night | 70 seen, usually 70 percent there: 100. | Do not trust the right edge.

=== dx-metrictree
i "Raise the sales!" Which wheel do you want to turn?
w driver = a part that moves the whole | decompose = take apart
u Explaining a change in sales, costs or users to managers.
m The clock | 100 x 0.1 x 50 = 500. Rate 0.2: 1,000. | Look at the wheels.

=== dx-outlier-rule
i One customer bought 40 lamps. Mistake? A hotel.
w IQR = the length of the box, from 25 to 75 percent | suspicious = look at it
u Cleaning measurements, looking for typing errors, and finding unusual payments.
m The sheep | Box 10 to 20: limit above? 35. | Look, then decide.

=== dx-dupcol
i Birthday 1990 and age 12 in the same row. One of them is lying.
w redundant = says the same twice | source = where the truth comes from
u Checking customer data, product lists and tables that were put together by hand.
m Two clocks | Price 5, quantity 3, total 14: which rule is broken? 5 x 3 = 15. | One fact, one place.

=== dx-readable
i The table is right, and nobody reads it. It has 14 lines and a grid like a prison.
w align = put into one line | significant digits = the digits that say something
u Tables in reports, emails and slides.
m The menu | 0.123456 as percent? 12 percent. | Right, few, calm.

=== dx-geo
i 80 percent of business data have a place in them, people like to say. Whoever does not use it misses half the story.
w latitude = north or south | longitude = east or west
u Delivery routes, shops near a customer, weather data and maps in dashboards.
m The house | 29.76, -95.37: north, west, Houston. | Check three points on a map before you calculate.

=== dx-haversine
i The plane from Houston to Delhi flies almost over the North Pole. On the flat map this looks like a mistake.
w great circle = the shortest way on a ball
u The nearest shop, delivery areas, and distances as a feature for a model.
m The string | 111 km per degree north, everywhere. | Ball, not paper.

=== dx-projection
i On most maps Greenland is as large as Africa. In truth Africa is 14 times larger.
w CRS = which system the numbers are in | EPSG = the number of the system
u Choosing a base map, measuring areas, and joining map data from several sources.
m The peel | Greenland: 1 / cos(72°)² is about 10 times. | Area? Then equal area.

=== dx-shapes
i “Which customers live in our delivery area?” That is not a question for SUMIF.
w polygon = an area with corners | geometry = the column with the shape
u Delivery areas, school districts, and finding out in which region a customer lives.
m The cork board | A ray from inside crosses 1 border: odd, inside. | Pin, string, paper.

=== dx-spatialjoin
i 12,000 accidents, 900 schools. How many happened within 200 metres of a school?
w spatial index = a search tree for places | buffer = a border strip around a shape
u Customers per district, accidents per road, and trees per park.
m The postman | 10,000 points, 2 areas: 20,000 box tests, done. | The place is the key.

=== dx-hexgrid
i Taxi companies do not see streets. They see honeycombs, and in each a number: how many people wait here?
w bin = a box for counting | resolution = how small the cells are
u Taxi demand, delivery zones, mobile phone data, and heatmaps of a city.
m The honeycomb | 5,000 trips, 200 cells: 25 each on average. | Equal cells, then compare.

=== dx-geoml
i 0.9 on the test, 0.1 in Dallas. The test was full of neighbours.
w spatial leakage = the neighbour gives it away
u Rents, air quality, harvests, soil samples, and every model that uses places.
m The flat | Random 0.9, new area below 0: only the second is true. | Split as it will be used.

=== dx-choropleth
i Most maps on the internet are the same map: here live many people.
w choropleth = a map with coloured areas | rate = per so and so many
u Maps in reports and dashboards, and reading maps in the news with care.
m The classes | 900 of 3 million: 30 per 100,000. 60 of 50,000: 120. | Divide first, then colour.

=== dx-vault
i “What was her address when she ordered?” One system can tell you. The other overwrote it.
w satellite = facts with a date | bronze, silver, gold = raw, clean, ready
u Banks, insurances and other places that must prove what they knew and when.
m The plate | 30 joins in the kitchen, 0 at the table. | Remember below, simple above.

=== dx-mesh
i “Who looks after this table?” Silence. Then: “Sarah, but she left in 2022.”
w owner = the one who answers | domain = one area of the business
u Large companies with many teams, and good questions to ask in your first week at a job.
m The market | orders_daily: owner Mei, ready at 6, 99% of days. | A name, a promise, a person.

=== dx-crisp
i From 1996, and still in most job interviews. Good ideas are allowed to be old.
w deploy = put it to work
u Planning a project, explaining it in an interview, and structuring your README.
m The guests | A week: 1 day asking, 3 days data, 1 day model. | Begin with who comes.

=== dx-streamwin
i “How many orders in the last 5 minutes?” The answer is old as soon as it is written down.
w micro-batch = a small heap | watermark = how long we wait for late ones
u Live dashboards, warnings for fraud, sensors in machines, and clicks on a website.
m The cashier | Window 09:00: 5 + 7, later + 2 = 14. | Same query, never finished.
`);
