/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== bi-map
i Somebody sends a spreadsheet around by mail. A week later there are nine versions, and each has another total.
s Ask how often the question comes. | Ask who looks at it. | Ask how fresh it must be. | Then choose the tool.
w BI = business intelligence, numbers for daily decisions | dashboard = one page with the most important numbers | measure = a calculation that fits itself to the filter
u Before you build anything.
m Calculator, car, workshop | Stock per shop, every morning, 80 shops: which tool? BI. | How often, for whom, how fresh?

=== bi-star
i You write a diary of sales and note the full address of the shop next to each cup you sell. After an hour your hand hurts. A star writes only "shop 10".
s Find the event: a sale, a click, a visit. | Write its numbers into the middle. | Put descriptions around it. | One row per thing in the outer tables.
w fact = an event with numbers | dimension = a table that describes: who, what, where, when | key = the number that connects both
c sales holds only numbers and keys. | merge brings the description, and validate="m:1" shouts if a product were there twice. | Then you group by what you like.
u The first step in Power BI, Tableau and any warehouse.
m Sun and planets | A hospital visit: date, doctor, ward, minutes. What stands in the middle? The minutes and three keys. | Add up: middle. Filter: outside.

=== bi-import
i The report shows yesterday's stock. The customer stands at the counter and wants the last lamp today.
s How old may the number be? | How many people click? | How large is the table? | Start with a copy, change only with a reason.
w import = the data lies in the report | DirectQuery = each click asks the database | Direct Lake = the report reads the files of the lake without copying
u At the start of each Power BI project.
m Shopping for the week | Payroll once a month, 5 readers: which way? Import. | Copy first, live with a reason.

=== bi-pq
i On the first of each month someone deletes the three top rows, by hand, since 2019.
s Load the raw file and never change it. | Remove what is empty. | Turn wide into long. | Set the types. | Give each step a name.
w unpivot = turning columns into rows | append = tables below each other | query folding = the tool lets the database do the steps
c steps is a list of names and small functions. | melt makes one row per shop and month. | Numbers that are none become gaps, and the last step removes them.
u Files from colleagues, exports from old systems.
m A cooking video | A table with columns Mon, Tue, Wed: what comes first? Unpivot. | Same columns: append. Same key: merge.

=== bi-rel
i The report says 220, the till says 170. Nobody has stolen anything. One shop is in the list twice.
s Check that keys on the one side are unique. | Draw lines from one to many. | Keep a single direction. | Compare the total with the source.
w cardinality = one to many, one to one, many to many | cross-filter = how a filter runs along a line | role-playing = one table used for several purposes
c Shop 2 is there twice with two spellings. | The join doubles its sales, and 220 become 340. | duplicated finds the culprit.
u Each time a total does not fit.
m Water runs downhill | Customers and orders: which side is "one"? Customers. | Unique keys, one direction.

=== bi-dax
i The report shows an average margin of 30 percent. The company earns 11. Somebody has averaged percents.
s Do I filter by it? Column. | Does it change with the filter? Measure. | Shares always as sum by sum. | Give it a name that a guest understands.
w DAX = the formula language of Power BI | measure = a calculation at the moment of looking | filter context = the rows that are left after all clicks
c The first line lives in the table. | SUMX goes through the rows, multiplies and adds. | DIVIDE uses other measures by their names in brackets.
u Each number in a Power BI report.
m Price tag and assistant | Pen: 1 of 2, car: 10 of 100. Margin? 11 of 102, about 11 percent, not 30. | First add, then divide.

=== bi-calc
i "How much is that of the whole?" The most common question in a meeting. And the one that a simple SUM cannot answer.
s Write the simple measure first. | Say in words which filter must change. | Change it with CALCULATE. | Test in a small table.
w filter context = what is chosen at the moment | REMOVEFILTERS = take this filter away | KEEPFILTERS = add mine to the old one
c In DAX, the measure Revenue is used again and again. | In Python, a filter is a dictionary. | To take the city away, it is set to None, and January stays.
u Shares, comparisons, "only new customers".
m Change one lens | Austin 30, Houston 120 in January. Share of Austin? 30 of 150, 20 percent. | Same formula, other filter.

=== bi-time
i Every year in January the same alarm: sales have crashed. Every year in January it is after Christmas.
s Build a calendar with each day. | Mark it as the date table. | Connect it with the sales. | Compare equal lengths only.
w YTD = year to date | date table = the calendar in the model | time intelligence = calculations that know the calendar
c period_range makes one row per month, without gaps. | cumsum per year adds up since January. | shift(12) fetches the value of twelve months ago.
u Every report with months.
m A ruler without holes | March 12, last March 9: growth? One third, 33 percent. | Same season, same length.

=== bi-semi
i The warehouse report says 45,000 lamps. The warehouse has space for 2,000.
s Flow or level? | Flow: add. | Level: last value or average. | Different people: count again. | Check the total row.
w additive = may be added everywhere | semi-additive = may be added over shops, not over time | distinct count = counting each one only once
c The first sum adds the same lamps three times. | The last day gives the true level. | nunique counts each person once.
u Stock, balances, members, open tickets.
m The scale in the morning | Balance: 500, 300, 400. What is it at the end of the month? 400. | Flow: add. Level: look.

=== bi-row
i "Are we still on the way to our goal?" No single month can answer that. The staircase can.
s Write the simple measure. | Say what each row must look at. | Open the filter with ALL. | Compare with a calculation by hand.
w iterator = a function that walks through rows, name ends with X | running total = the sum so far | window = the rows that this row may look at
c The DAX version opens the calendar and keeps all days up to now. | SQL does the same with OVER. | The window decides who may be seen.
u Goals, rankings, calm lines.
m Saying the height at each step | 10, 12, 9: so far? 10, 22, 31. | Who may this row look at?

=== bi-lod
i "How much of this month comes from new customers?" New is a fact about a person, not about a month.
s What does the chart show? | On which level lives my question? | Name this level in curly brackets. | Check two customers by hand.
w LOD = level of detail | FIXED = on exactly this level | context filter = a filter that comes before everything else
c transform writes the first month of the customer into each row. | where keeps the sales of the first month and writes 0 elsewhere. | Per month both columns are added.
u New customers, shares, averages per person.
m A sign for each child | Ana bought in 1 and 3. In month 3, is she new? No. | First the level, then the sum.

=== bi-interact
i You open the page, and after five seconds you must know: is all well or not? If you have to search, the page has failed.
s Write the question on top. | Three to five large numbers. | One picture for "where?". | Details behind a click. | Watch somebody use it, in silence.
w slicer = a filter on the page | drillthrough = a jump to the details | bookmark = a saved state of the page
u Each dashboard, in each tool.
m Hall and side room | Sales are down. Page 1 shows that. What shows page 2? In which shops. | Answer, place, details.

=== bi-rls
i A manager opens the report and sees the salaries of the other branch. Nobody hacked anything.
s One table says who may see what. | Write one rule with the login. | Give readers only the viewer role. | Test as three different people.
w RLS = row-level security | workspace = the shared room for reports | gateway = the bridge from the cloud to a database in the house
c The first step finds the shops of the person. | The second keeps only their sales. | An unknown person gets 0, not an error and not everything.
u Reports with salaries, patients, branches.
m Hotel and keys | New manager without an entry: what does she see? Nothing. That is right. | Filter rows, test as others.

=== bi-fast
i The page loads, the circle turns, the boss taps with a pen. Twelve seconds are long.
s Measure which picture is slow. | Throw out columns nobody uses. | Split date and time. | Fewer pictures per page. | Sum up old years.
w cardinality = the number of different values in a column | VertiPaq = the packing machine in Power BI | aggregation = a small table with ready sums
c sec is a second within a year, nearly each one different. | Split into day and hour, only few values are left. | The packed size shows the gain.
u When a report is slow, and better before.
m Folding a suitcase | Which column goes first: yes/no, city, order number? Order number. | Few different values, small model.

=== bi-story
i 340 dashboards, and in the meeting somebody asks: "Which of them is right?"
s Ask for the last decision. | Draw it on paper first. | Compare each number with a goal or last year. | Name a person who acts. | Tidy up twice a year.
w KPI = a number that stands for a goal | baseline = what you compare with | adoption = whether people really use it
u At the first talk with a department.
m Smoke detector | "Number of visits: 12,000." What do you add? Last week 15,000, goal 14,000. | Decision, number, limit, person.

=== bi-sense
i The team celebrates: twice as many notifications opened. A month later people have switched them off.
s Name the user. | Say what gets better for them. | Choose one number for that. | Split it into parts. | Add two guards.
w north star = the one number that stands for the use of the product | guardrail = a number that must not get worse | product sense = feeling what users really need
u Interviews, planning, and before each test.
m Guests who come again | A learning app: lessons opened or lessons remembered after a week? The second. | Person, use, number, guard.

=== bi-drop
i Monday, 9 o'clock, a message from the boss with three question marks. Breathe. Then start with the measurement.
s Is it real? | Since when, sudden or slow? | Split into factors. | Split into groups. | Look for the event. | Say how sure you are.
w metric tree = a number split into its factors | segment = a group: country, device, new or old | root cause = the reason behind the reason
c Per way, the rate and the basket are calculated. | pivot puts old and new side by side. | Only one cell moves a lot: rate, web.
u Every week in the job, and in nearly every interview.
m Where does it hurt? | Visits the same, rate from 8 to 4.4 percent: how many orders of 4,000 visits? 176 instead of 320. | Real, when, where, why.

=== bi-launch
i "Wouldn't it be great if ...?" Yes. For how many people, and how often?
s Whom does it help? | Size it with three guesses. | Choose one number and one guard. | Fix the limit. | Test, then decide.
w sizing = a rough calculation of how large something can become | trade-off = one thing gets better, another worse | payback = the time until the costs are back in
c Three scenes with different shares and effects. | The formula multiplies people, share, rate, effect and basket. | The last line turns it into months.
u Planning, interviews, talks with product managers.
m Pool and warm days | 10,000 people, half see it, 2 percent more of 100 orders each day: 1 more order a day. | Size, limit, test.

=== bi-guess
i "How much does it cost to give everybody in Texas an ice cream?" 30 million people, 2 dollars: 60 million. You just did it.
s Say what you are looking for. | Cut into three to five factors. | Guess low and high. | Multiply. | Check whether it can be true.
w Fermi = a physicist who loved rough guesses | order of magnitude = ten, hundred or thousand? | sanity check = can this be true?
c between picks a value between two limits. | Each run multiplies all guesses once. | 20,000 runs show the middle and the spread.
u Interviews, first budget, checking claims from others.
m A cow in parts | Coffees per day in your town? People, share who buy, cups. | Cut, guess, multiply, check.

=== bi-semantic
i Two people, two slides, two numbers with the same name. The meeting is over before it began.
s List the ten most used numbers. | Write each definition in one sentence. | Give each one an owner. | Let all tools ask there.
w semantic layer = the place where the meaning of numbers is written | LookML = the language of Looker for it | owner = the person who may change it
c metrics holds the formula, the condition and the owner. | ask builds the query from it. | Nobody has to remember that only paid orders count.
u As soon as more than one team works with the same data.
m One recipe book | "Revenue": with or without returns? Decide once, write it down. | One name, one meaning, one owner.

=== bx-question
i Six weeks of work. Opened three times. Twice by you.
w stakeholder = somebody with an interest in it | action = what is done then
u Every request for a chart, a report or a number.
m Window | For "website visitors": which decision? | Decide, ask, count, draw.

=== bx-kpitree
i "Sales are flat." Beneath, two large things cancel out.
w driver = a part that moves the whole | decompose = take apart
u Explaining why a number moved, and finding what one can change.
m The clock | Take apart: cost of a trip. Nights x price + travel. | Whole = parts, find the moved one.

=== bx-guardrail
i Calls became shorter. Because the staff hang up.
w guardrail = a limit at the roadside | trade = give one for the other
u Goals, bonuses, tests of a page, and models that optimise something.
m Petrol | Goal more sales by discounts: guard? Margin. | Goal and its shadow.

=== bx-leadlag
i The number falls in March. The cause was in December.
w leading = runs ahead | lagging = comes behind
u Sales, staff, machines, health, and your own learning.
m Clouds | For a gym: early sign of quitting? Fewer visits. | Early to act, late to check.

=== bx-ratio
i The best shop of the country has three customers.
w numerator = top | denominator = bottom
u Returns, conversion, complaints, and success rates.
m Family | 3 of 12: 25 percent, with "of 12" beside it. | Never a share alone.

=== bx-yoyseason
i "Plus 40 percent!" In December. In a toy shop.
w seasonal = comes back each year | base = what one compares with
u Monthly reports, news, and goals.
m Height | 100 last July, 104 now: +4 percent. | Same season, same days.

=== bx-index100
i One line crawls at the bottom, the other flies at the top. Who grows faster?
w index = compared with a start of 100 | start = the common line
u Shops, countries, prices and shares of very different size.
m The race | 50 to 45: 90. | Divide by the start, times 100.

=== bx-pareto
i 40 kinds of complaint, three people, one month.
w cumulative = added up so far | tail = many small ones
u Complaints, faults, costs, sales per customer, and bugs.
m Wardrobe | 60, 20, 10, 10: after two 80. | Sort, add up, begin on the left.

=== bx-cohortread
i Active users rise and rise. Nobody stays longer than eight weeks.
w cohort = those who began together | retain = keep
u Apps, subscriptions, shops, and courses.
m Classes | Month 1: 40, 42, 51: better since March. | Column down: same age.

=== bx-funnelread
i 1,000 come, 60 pay. Where were the others?
w drop-off = lost at this step | window = time in which it counts
u Shops, sign-ups, applications, and courses.
m Bucket line | 420 to 90: 21 percent. | Same people, step by step.

=== bx-grain
i Sales tripled overnight. So did the lines.
w grain = what one row means | fan-out = rows multiply by joining
u Before every sum and after every join.
m Houses | Say it: "One row is one ... per ...". | Sentence first, sum second.

=== bx-filterctx
i One formula, 400 cells, 400 different answers.
w context = which rows count here | measure = a formula that calculates on the spot
u Power BI, Tableau, and pivot tables.
m The lamp | Total of "number of customers": sum of the shops? No, some buy in both. | Filter first, calculate second.

=== bx-distinct
i Your app has more monthly users than the town has people.
w distinct = each only once | additive = may be added up
u Users per day and month, patients per department, and reach of adverts.
m Breakfast | 80 and 70, 50 on both: 100. | Orders yes, people no.

=== bx-datedim
i Sunday: no line in the chart. Closed or data broken?
w dimension = a table that describes | holiday = a day that explains
u The first table in every data model.
m Wall calendar | Which column would you add? Pay day. | Every day a row.

=== bx-scd
i Last year's report has changed. Nobody touched it.
w slowly changing = changes now and then | valid = from until
u Customers, prices, staff and departments in a data warehouse.
m Album | How many rows after a second move? 3. | From, until, new row.

=== bx-targets
i A large, beautiful 72 on the screen. People nod.
w target = where one wants to go | benchmark = what others reach
u Dashboards, yearly plans, and talks about results.
m Fever | Your last number at work: compared with what? | Never one number alone.

=== bx-redgreen
i 14 lights are green. The project fails on Monday.
w threshold = the limit | watermelon = green outside, red inside
u Project reports, machines, delivery, and dashboards.
m Lights | Limits for "parcels in time"? | Limits first, colour second, sign always.

=== bx-table-vs
i The boss wants to look up one number. You give her a cloud of bubbles.
w lookup = find one value | sparkline = a tiny line in a cell
u Reports, invoices, and pages for looking things up.
m Phone book | Sort shops by? Sales, not alphabet, mostly. | Value: table, shape: chart.

=== bx-axiscut
i "Our lead is gigantic!" It is two percent.
w truncate = cut off | honest = looks as large as it is
u Drawing honest charts, and reading those of others.
m The ditch | Start at 90: 6 to 8. | Bars from zero, lines with a word.

=== bx-chartpick
i The tool offers 48 kinds. You need five.
w compare = longer or shorter | connection = does one go with the other
u Every chart in a report, a paper or a talk.
m Cutlery | Price against size of flats: dots. | Question first, kind second.

=== bx-titleclaim
i Everybody looks at the chart. Everybody sees something else.
w headline = the message in one line | annotate = write at the place
u Slides, reports, posters and dashboards.
m Newspaper | Give your last chart a headline. | Say it, then show it.

=== bx-grey
i Your chart shouts from eleven corners at once.
w clutter = things that say nothing | highlight = make stand out
u Every chart that shall say one thing.
m Quiet room | Remove three things from your last chart. | Grey, one colour, names at the line.

=== bx-firstscreen
i It has 30 charts. The boss asks: "And, how are we doing?"
w layout = what stands where | tile = one box on the page
u Dashboards, start pages, and posters.
m Shop window | Draw your page with four boxes. | Number, line, reasons, details.

=== bx-filtersafe
i "I have 4.1 million!" "I have 3.6!" Both look at your page.
w slicer = a filter to click | default = what is set at the start
u Dashboards and reports with choices.
m Sunglasses | What does your page show at the first opening? | Visible, sensible, back to start.

=== bx-freshness
i Panic at 9:05. At 23:00 everything is normal. Every day.
w fresh = from when | partial = not yet complete
u Every dashboard and each automatic mail.
m Milk | What does your page say about its age? | Until when, loaded when.

=== bx-reconcile
i The meeting is about sales. Forty minutes about whose number is right.
w reconcile = explain the difference | bridge = from one number to the other
u The first month in every job with numbers.
m Dinner | 1,000 to 762: write the steps. | Definition, day, rows.

=== bx-adhoc
i Tuesday: eleven "quick" questions. Your real work: zero.
w ad hoc = just for now | rough = good to about 5 percent
u Daily life of everybody who can write SQL.
m The cook | Answer kindly: "Quick, by today, everything!" | What for, when, how exact.

=== bx-selfserve
i "Everybody can do it alone now!" 400 tables, none explained.
w self-service = help yourself | governance = who looks after it
u Teams in which many people need numbers.
m Salad bar | Rename "cst_flg_2" for people. "is regular customer". | Few, clean, explained.

=== bx-usage
i 340 reports. 22 are used. You look after all 340.
w archive = away, but not lost | usage = how often opened
u Tidying up, and deciding what to improve.
m Clothes | 22 of 340: 6 percent. | Count, ask, clear out.

=== bx-insight
i "Interesting," says the boss, and closes the laptop.
w insight = something one can act on | recommend = suggest an action
u Reports, talks, and the last page of each analysis.
m The doctor | Three sentences for your last chart. | What, so what, now what.

=== bx-exec
i Lift, seventh floor, she asks: "And?"
w summary = the most important, short | pyramid = the point on top
u Talks with managers, job interviews, and the first line of a mail.
m Headline | Say your last result in 15 words. | Answer, reasons, request.

=== bx-causalclaim
i New logo in March. Sales up in April. Easter was in April.
w cause = without it, it would not have happened | same time = no proof
u Reports on successes, news, and studies.
m The cock | Name two other reasons for your last success. | Since is not because.

=== bx-privacydash
i Only averages, no names. And yet you know what Tom earns.
w small cell = few people in it | suppress = do not show
u Salaries, health, surveys among staff, and schools.
m The mask | Average of two 50, mine 40: the other? 60. | Under five: hide, and a second one.

=== bx-perf-visual
i While loading, people fetch coffee. After a week they stay with the coffee.
w aggregate = add up beforehand | tile = one question each
u Power BI, Tableau, and every page with data.
m The menu | 40 million rows or 12 months x 90 shops: 1,080. | Few, prepared, no raw rows.

=== bx-doc-metric
i What is a customer? Seven people, six answers.
w definition = what it means exactly | exception = what does not count
u The ten most important numbers of a company.
m The label | Write one for "new user". | Six lines beside each number.

=== bx-sizing
i Idea A sounds brilliant, B boring. B brings ten times as much.
w sizing = how large is it roughly | effort = what it costs us
u Deciding what is worth building, and case interviews.
m The fish | 1 percent instead of 5: 6,000. | People, how often, how much, how likely.

=== bx-prio
i 31 wishes, one quarter, two people.
w impact = what it brings | effort = what it costs
u Lists of wishes, planning a week, and your own learning.
m Fruit | Sort your three open tasks. | Brings by costs, and say no.

=== bx-interview-users
i You find it at once. You built it, after all.
w observe = watch without helping | expect = think it will happen
u Dashboards, apps, forms, and also your study desk.
m Light switch | Which task would you give for your page? | Task, silence, note.

=== bx-newfeature
i Half a year of work. 2 percent use it.
w adopt = begin to use | activate = first real benefit
u New functions in apps, new reports, and new offers.
m The cafe | 50 saw it, 3 clicked: which door? Entering. | See, understand, try, return.

=== bx-pricing
i One dollar more. 5 percent leave. Good or bad?
w elastic = people react strongly | margin = what is left
u Shops, subscriptions, courses, and tickets.
m Salt | Cost 6, price 12, 140 sold: profit 840. | Amount and margin, not only sales.

=== bx-retentionmath
i 1,000 new ones each month, and the number does not grow.
w churn = leaving | lifetime = how long they stay
u Subscriptions, apps, gyms, and insurance.
m The hole | 50 a month new, 5 percent leave: rest at 1,000. | One by the leak.

=== bx-northstar
i Five teams, five goals, five directions.
w north star = the common direction | cheat = make it rise without benefit
u Products, teams, clubs, and your own goals.
m The star | For a library: books read, not cards issued. | Benefit, understandable, movable.

=== bx-surveytrap
i 80 percent say: "Great idea, I would buy it!" Then you build it.
w stated = said | revealed = shown by doing
u Surveys, interviews, reviews, and planning a product.
m Healthy | Rewrite: "Do you like our fast app?" | Past, one thing, neutral.

=== bx-tooltip2
i 0.0473829. Of what? Per what?
w percentage point = difference of two percents | unit = what is counted
u Charts, reports, and apps with numbers.
m Handwriting | 2,000,000 in short? 2 million. | Unit, round, name at the place.

=== bx-bimodelcheck
i "Row 7 is negative." In front of 30 people.
w release = give to others | by hand = counted without the tool
u Before each release of a report, also a small one.
m The pilot | Which day do you take? A small one. | Known, small, empty, stranger, phone.

=== bx-varcomp
i "We grew by 26 percent!" Did we sell more, or only dearer?
w variance = here: the difference to be explained | mix = shares of the kinds
u Explaining sales, costs and wages from one year to the next.
m Bath | 50 at 4, then 60 at 4: all from the amount, 40. | One thing at a time.

=== bx-whatif
i "Plan: 1,254,318 dollars." As if you knew.
w scenario = one possible story | assumption = taken as true
u Budgets, plans, and talks about the future.
m Packing | What is the greatest unknown in your plan? | Three stories, one slider.

=== bx-anomalyflag
i The payment page was broken for three days. It stood in the report. Nobody opened it.
w normal range = where values usually lie | flag = mark
u Orders, logins, sensors, costs, and data loads.
m Smoke detector | Mean 100, spread 5: lower limit? 85. | Same weekday, three spreads, one line.

=== bx-mapsense
i The map is beautiful. The answer is in Luxembourg, three dots wide.
w normalise = per person or area | area effect = large areas seem important
u Reports with regions, countries or shops.
m The town | For "distance to the next shop": map. | Where: map. Who: bars.

=== bx-career-case
i Four people look at you. "Take your time." 20 minutes.
w structure = a way one can see | assumption = said aloud
u Interviews for analysts, data scientists and product people.
m The wall | Try: "Fewer people use our lift. Why?" | Ask, plan, split, suggest.

=== bx-agile
i After one year everything was finished, exactly as planned. Nobody needed it any more.
w iteration = one round
u Projects in companies, theses, and your own study projects.
m The soup | 26 rounds a year are 26 chances to turn round. | Small, show, learn.

=== bx-scrum
i “After the retro we groom the backlog for the next sprint.” After this lesson you know what that means.
w sprint = a fixed short time | backlog = everything still to do, sorted
u Your first weeks in a team, and talking about teamwork in an interview.
m The team | Yesterday the data, today the chart, missing: access to the shop. | Done, next, blocked.

=== bx-kanban
i A look at the board on Friday: 14 in “doing”. Three people in the team.
w ticket = a card with one task | WIP = work in progress
u Teams with many small requests, and your own to-do list.
m The hobs | Finished per day 1, at once 5: each needs 5 days. | Stop starting, start finishing.

=== bx-estimatework
i Asked in the lift: “It is only a small thing, isn't it?”
w story points = effort compared with other tasks, not hours
u Work, projects at university, and offers to customers.
m The airport | Best 2, likely 3, worst 7: about 3.5. | A span, a reason, a date for news.

=== bx-okr
i “We were very busy this quarter.” With what? And what is different now?
w objective = where to | key result = a number that proves it
u Goals of teams and companies, and your plan for a semester.
m The mountain | 55 to 70, reached 64: 60% of the way. | Goal in words, proof in numbers.

=== bx-stake
i Three weeks of work. She opened it once. She had only wanted to know whether April was better than March.
w stakeholder = somebody it matters to | scope = what is part of it
u Daily work with colleagues and bosses, and group projects.
m The doctor | 40 charts, one question: “Do we close the shop in Dallas?” | Why, two ways, two sentences.

=== bx-clv
i 50 dollars for one new customer. Much? If she stays two years, it was a gift.
w CAC = what a new customer costs | churn = the share that leaves
u Budgets for adverts, deciding about discounts, and judging young companies.
m The tree | 12 a month, 10 months: 120. Winning her costs 40: fine. | Margin divided by the share that leaves.

=== bx-credit
i Three numbers decide whether somebody gets a flat. So somebody should be able to explain them.
w default = does not pay back | scorecard = points for each answer
u Banks, buying on instalments, and talking about fair models.
m The bicycle | 4% times 45% times 10,000 = 180 expected loss. | Chance times loss, and a reason.

=== bx-insure
i You pay for years for something you hope never happens. This is exactly how it works.
w frequency = how often | severity = how expensive
u Insurance, guarantees, repairs, and planning a reserve.
m The pot | 1,000 people, 50 claims of 3,000: 150 each. | How often times how much.

=== bx-looker
i The advert asks for Looker. You know Power BI. Apply. Say: “the same thoughts, another place for the buttons”.
w semantic layer = where the measures are defined once
u Choosing what to learn, and talking about tools in an interview.
m The car | 20 adverts: Power BI 9, Tableau 7, Looker 3. | Learn the road, not the dashboard.
`);
