/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== bi-map | Which tool for which question? | 8 | BI, Power BI, Tableau, Looker, Excel, notebook
> A spreadsheet for a quick look, a BI tool for a question that comes back every week, a notebook for a question nobody has asked before.
& grid: tool ; strong at ; weak at | Spreadsheet ; quick, everybody knows it ; many rows, many hands | Power BI, Tableau, Looker ; same picture for all, always fresh ; one-off research | Notebook ; free analysis, statistics ; for readers without code
Power BI is at home in the Microsoft world, Tableau is loved for its pictures, Looker keeps all definitions in one text file. The thinking is the same in all three.
% Pocket calculator, dashboard in the car, workshop. You need all three, but not at the same moment.
! Building a dashboard for a question that is asked once. Three days of work, two clicks, then dust.
? Which one should I learn first? || The one that stands in the job adverts of your town. The second one then takes you two weeks, because model, measure and filter have only other names.
@ The sales manager wants the same numbers every Monday. What fits? | A BI tool | A new notebook each Monday | A photo of a table | A phone call || It comes back, for the same people: build it once.
@ Someone asks once: "Did the snow day cost us customers?" What fits? | A notebook | A dashboard with ten pages | A paid tool licence for the whole company | A weekly report || A free question, asked once.
@ What is the same in all BI tools? | Model, measures, filters | The colours | The price | The names of the buttons || Learn the ideas, then the names.

=== bi-star | The star in the middle: a model for reports | 6 | star schema, fact table, dimension table, relationship
> In the middle one long table with events: sales. Around it short tables with descriptions: product, shop, date. That is a star.
& hub: Sales: date, product, shop, amount > Products, Shops, Calendar, Customers
~~~
import pandas as pd

sales = pd.DataFrame(
    {
        "day": ["1 May", "1 May", "2 May", "2 May"],
        "prod": [1, 2, 1, 3],
        "shop": [10, 10, 20, 10],
        "amount": [30, 12, 45, 20],
    }
)
products = pd.DataFrame(
    {
        "prod": [1, 2, 3],
        "name": ["Lamp", "Cup", "Rug"],
        "group": ["Living", "Kitchen", "Living"],
    }
)
shops = pd.DataFrame({"shop": [10, 20], "city": ["Austin", "Houston"]})
star = sales.merge(products, on="prod", validate="m:1").merge(
    shops, on="shop", validate="m:1"
)
print(star.groupby(["city", "group"])["amount"].sum())
~~~
% A sun with planets. The sun is heavy and has many rows, the planets are light and explain it.
! One giant flat table with everything. It works on the first day. Then the product name changes, and you change it in two million rows.
? How do I know where a column belongs? || Can you add it up in a sensible way? Then into the middle. Do you filter or group by it? Then into a table around it.
@ Where does "amount" belong? | Into the fact table | Into the product table | Into the calendar | Into its own file || You add it up.
@ Where does "city" belong? | Into the shop table | Into the fact table | Into the amount column | Into the product name || You group by it, and it describes a shop.
@ How many rows per product has the product table? | Exactly one | One per sale | Two | As many as days || Otherwise sums are doubled when you join.

=== bi-import | Copy, ask live, or read directly? | 7 | Import, DirectQuery, Direct Lake, refresh, extract
> A report can carry its data with it, ask the database at each click, or read the files of the data lake. It is a choice between speed and freshness.
& grid: way ; speed ; freshness | Import ; very fast ; as old as the last refresh | DirectQuery ; as slow as the database ; always now | Direct Lake ; nearly as fast as import ; as fresh as the files
Tableau has the same choice with other names: extract (a copy) and live.
% Shopping for the week, ordering each meal by phone, or living above the market.
! Choosing live because it sounds better. Each click of each person now hits the database, and the page needs twelve seconds.
? How fresh is fresh enough? || Ask what somebody would do with a number that is five minutes old instead of one night. Mostly the answer is: nothing else.
@ The report is opened by 300 people, the data changes once a night. What fits? | Import | DirectQuery | A mail with a table | No tool can do that || A copy is quick, and the night is fresh enough.
@ A control room watches a machine every second. What fits? | A live connection | A copy from last night | A yearly report | A printed page || Here five minutes are too old.
@ What is called "extract" in Tableau? | A saved copy of the data | A deleted column | A kind of chart | A password || The counterpart of import.

=== bi-pq | Clean once, clean always: Power Query | 6 | Power Query, M, ETL, unpivot, merge, append, query folding
> You clean a file by hand once, and the tool writes down each step. Next month it does the same with the new file alone.
& flow: raw file > remove empty rows > set types > turn columns into rows > load
~~~
import pandas as pd

raw = pd.DataFrame(
    {
        "Shop": ["Austin", "Houston", None],
        "Jan": ["10", "20", None],
        "Feb": ["12", "n/a", None],
    }
)
steps = [
    ("remove empty rows", lambda d: d.dropna(how="all")),
    (
        "months into rows",
        lambda d: d.melt("Shop", var_name="Month", value_name="Sales"),
    ),
    ("set type", lambda d: d.assign(Sales=pd.to_numeric(d.Sales, errors="coerce"))),
    ("drop errors", lambda d: d.dropna(subset="Sales")),
]
d = raw
for name, f in steps:
    d = f(d)
    print(f"{name:18} {d.shape[0]} rows, {d.shape[1]} columns")
print(d)
~~~
In Power Query you click these steps, and they stand in a list on the right side. The idea is the same.
% A cooking video of yourself. Once filmed, anybody can cook it again.
! Months as columns. January, February, March side by side look nice for people and are a torture for each tool. Turn them into rows first.
? Merge or append? || Merge puts tables side by side with a key, like a join. Append puts them below each other, like twelve monthly files.
@ You have twelve files, one per month, all with the same columns. What do you do? | Append | Merge | Unpivot | Delete eleven || Below each other.
@ Why turn month columns into rows? | Then one filter works for all months | It looks nicer in the print | The file gets a password | Columns are not allowed || One column "Month", one column "Sales".
@ What is the gain of recorded steps? | They run again with the next file | They make the file larger | They replace the backup | They hide the mistakes || Work once, use often.

=== bi-rel | Lines between tables: relationships | 7 | cardinality, cross-filter direction, many-to-many, role-playing dimension
> A line has a "one" side and a "many" side. The filter flows downhill, from one to many: choose a city, and the sales follow.
& flow: you click "Austin" > shop table keeps one row > the filter runs along the line > only its sales remain
~~~
import pandas as pd
shops = pd.DataFrame({"shop": [1, 2, 2], "city": ["Austin", "Houston", "Houston TX"]})
sales = pd.DataFrame({"shop": [1, 2, 2], "amount": [100, 50, 70]})
print("true total:  ", sales.amount.sum())
print("after a join:", sales.merge(shops, on="shop").amount.sum())
print("double keys: ", shops.shop[shops.shop.duplicated()].tolist())
~~~
% Water runs downhill. Arrows in both directions are a whirlpool.
! Switching on "both directions" because a filter did not work. It works then, and somewhere else two ways lead to the same table and the numbers start to swim.
? Order date and delivery date, but only one calendar? || The calendar plays two roles. One line is active, the other sleeps, and a measure wakes it up when needed. Or you simply load the calendar twice.
@ In which direction does the filter normally flow? | From the one side to the many side | From many to one | In both directions always | Not at all || Choose a shop, get its sales.
@ The total is too high after a join. What do you check first? | Double keys on the one side | The colour of the chart | The font | The internet speed || Each double key doubles sales.
@ What is a role-playing dimension? | One table with several jobs, such as order date and delivery date | A table for actors | A table without rows | A hidden page || The calendar is the classic case.

=== bi-dax | Column or measure? First steps in DAX | 7 | DAX, calculated column, measure, SUM, DIVIDE, filter context
> A column is calculated once per row and saved. A measure is calculated when you look, for exactly the rows you have chosen.
& vs: Column ; per row ; saved ; costs memory | Measure ; per click ; not saved ; fits itself to the filter
~~~norun
Line Total = Sales[Qty] * Sales[Price]                 // a column: one value per row

Revenue  = SUMX ( Sales, Sales[Qty] * Sales[Price] )   // measures: calculated when you look
Cost     = SUM ( Sales[Cost] )
Margin % = DIVIDE ( [Revenue] - [Cost], [Revenue] )
~~~
Put Margin % next to the shops, and you get the margin per shop. Put it next to the months, and you get it per month. You wrote it once.
% A column is a price tag. A measure is a shop assistant who calculates what lies in your basket now.
! Averaging a percent column. The average of 10 percent and 50 percent is not 30 percent if one row is a pen and the other a car.
? Why DIVIDE and not the slash? || With zero below the line the slash gives an error or infinity. DIVIDE gives an empty cell, or what you want instead.
@ You need the margin in percent, for any filter. What do you write? | A measure | A column | A new table | A picture || It has to be calculated new for each choice.
@ You want to filter by "large" and "small" orders. What do you need? | A column | A measure | A second report | A bookmark || You can only slice by something that stands in the rows.
@ What does SUMX do? | It calculates row by row and adds up | It adds up only the first row | It counts empty cells | It sorts the table || The X at the end stands for: go through the rows.

=== bi-calc | CALCULATE: change the filter | 6 | CALCULATE, filter context, ALL, REMOVEFILTERS, context transition
> CALCULATE says: work out this number, but with another filter. That is the heart of DAX.
& flow: what the reader clicked > CALCULATE changes one filter > the number is worked out > only for this cell
~~~norun
Revenue      = SUM ( Sales[Amount] )
Austin only  = CALCULATE ( [Revenue], Shops[City] = "Austin" )
All shops    = CALCULATE ( [Revenue], REMOVEFILTERS ( Shops ) )
Share        = DIVIDE ( [Revenue], [All shops] )
~~~
~~~
import pandas as pd

s = pd.DataFrame(
    {
        "city": ["Austin", "Austin", "Houston"],
        "month": ["Jan", "Feb", "Jan"],
        "amount": [30, 50, 120],
    }
)

def revenue(**f):
    d = s
    for col, v in f.items():
        if v is not None:
            d = d[d[col] == v]
    return int(d.amount.sum())

for city in ["Austin", "Houston"]:
    here = dict(city=city, month="Jan")
    print(
        city,
        revenue(**here),
        " all shops:",
        revenue(**{**here, "city": None}),
        f" share {revenue(**here) / revenue(**{**here, 'city': None}):.0%}",
    )
~~~
% A pair of glasses. The reader puts on the glass "January, Austin". CALCULATE changes one lens and leaves the other.
! Writing City = "Austin" and wondering why the Houston row also shows Austin. The new filter replaces the old one on the same column.
? What if I want to keep the old filter as well? || Put KEEPFILTERS around the condition. Then both must hold, and the Houston row stays empty.
@ What does CALCULATE change? | The filter | The data in the table | The colours | The file name || The formula inside stays the same.
@ Share of the total: what stands below the line? | Revenue without the shop filter | Revenue with the shop filter | The number of shops | Always 100 || All shops, but still in January.
@ The row says Houston, the measure says City = "Austin". Which revenue do you see? | Austin's | Houston's | Both added | None || The new filter pushes the old one aside.

=== bi-time | This month against last year: time intelligence | 5 | time intelligence, date table, YTD, same period last year
> A calendar table without gaps makes comparisons easy: this month, last year, since January.
& cells: *Jan* *Feb* *Mar* *Apr* May Jun | year to date in April: everything from January to April
~~~norun
Revenue YTD = TOTALYTD ( [Revenue], 'Date'[Date] )
Last year   = CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
Growth      = DIVIDE ( [Revenue] - [Last year], [Last year] )
~~~
~~~
import pandas as pd
d = pd.DataFrame({"m": pd.period_range("2025-01", "2026-04", freq="M")})
d["rev"] = [10, 12, 9, 11, 14, 15, 13, 12, 16, 18, 20, 25, 13, 12, 12, 9]
d["ytd"] = d.groupby(d.m.dt.year).rev.cumsum()
d["last_year"] = d.rev.shift(12)
d["growth"] = (d.rev / d.last_year - 1).round(2)
print(d.tail(4).to_string(index=False))
~~~
% A ruler. If centimetres are missing, no measurement is right.
! Comparing half a month with a full one. On the 10th of May the report says minus 68 percent, and somebody panics.
? Why my own calendar table? || In your sales days without a sale are missing. The calendar has every day, and also week, quarter, holiday and your own financial year.
@ What must a date table have? | Each day exactly once, without gaps | Only days with sales | Only Mondays | Two rows per day || A ruler without holes.
@ Today is the 10th. What do you compare with? | The same ten days last year | The whole month last year | The best month ever | Nothing || Equal lengths.
@ What does YTD mean? | From the start of the year until now | Yesterday | The last twelve months | The year after || Year to date.

=== bi-semi | You cannot add up stock: numbers with a catch | 6 | semi-additive measure, inventory, balance, LASTDATE, distinct count
> Sales you may add up over days. Stock you may not: 100 lamps on Monday and 100 on Tuesday are not 200 lamps.
& grid: number ; over shops ; over days | sales ; add ; add | stock, account balance ; add ; take the last one | customers ; count again ; count again | percent ; divide new ; divide new
~~~
import pandas as pd

st = pd.DataFrame(
    {
        "day": [1, 1, 2, 2, 3, 3],
        "shop": list("ABABAB"),
        "stock": [100, 50, 90, 50, 80, 60],
    }
)
print("wrong sum:  ", st.stock.sum())
print("last day:   ", st[st.day == st.day.max()].stock.sum())
print("day average:", st.groupby("day").stock.sum().mean().round(1))
v = pd.DataFrame(
    {"month": ["Jan", "Jan", "Feb", "Feb"], "who": ["Ana", "Ben", "Ana", "Cy"]}
)
print(
    "customers per month:",
    v.groupby("month").who.nunique().to_dict(),
    " together:",
    v.who.nunique(),
)
~~~
% Weigh yourself every morning and add it up: after a week you weigh half a ton.
! A total row that adds everything. Look at the total row first, that is where this mistake lives.
? How does DAX take the last day? || CALCULATE with LASTNONBLANK or LASTDATE on the calendar. There are also ready-made functions such as CLOSINGBALANCEMONTH.
@ How do you add up an account balance over a month? | You do not, you take the last day | You add all days | You multiply by 30 | You take the highest day || A level, not a flow.
@ January 2 customers, February 2. How many together? | Between 2 and 4, count them again | Always 4 | Always 2 | None || Ana was there twice.
@ Which number may you add in both directions? | Sales | Stock | Percent | Number of different customers || It is a flow.

=== bi-row | Row by row or all at once: iterators and running totals | 6 | SUMX, RANKX, running total, moving average, visual calculation
> Some questions need a walk through the rows: the best three, the sum so far, the average of the last three months.
& bars: Jan 10 | Feb 22 | Mar 31 | Apr 42
~~~norun
Running total = CALCULATE ( [Revenue], FILTER ( ALL ( 'Date'[Date] ), 'Date'[Date] <= MAX ( 'Date'[Date] ) ) )
Rank          = RANKX ( ALL ( Products[Name] ), [Revenue] )
~~~
~~~sql
WITH m(month, rev) AS (VALUES (1, 10), (2, 12), (3, 9), (4, 11), (5, 14))
SELECT month, rev,
       SUM(rev) OVER (ORDER BY month) AS so_far,
       ROUND(AVG(rev) OVER (ORDER BY month ROWS 2 PRECEDING), 1) AS last_three,
       RANK() OVER (ORDER BY rev DESC) AS place
FROM m ORDER BY month;
~~~
% Climbing stairs and saying at each step how high you are.
! A rank that is calculated within the row's own filter. Then each product is number 1, because it is alone. ALL gives it company.
? Must it be so long in Power BI? || Visual calculations are shorter: you write RUNNINGSUM directly on the chart. It works only inside that chart, though.
@ Each product has rank 1. Why? | Each one is compared only with itself | All sell the same | The data is empty | Ranks begin with 1 by law || ALL is missing.
@ What does "ROWS 2 PRECEDING" look at? | This row and the two before | Only two rows after | All rows | Two columns || Three in total.
@ What is a running total good for? | Seeing whether you will reach the yearly goal | Sorting names | Finding double keys | Saving memory || The line climbs towards the goal.

=== bi-lod | Tableau: a calculation with its own level | 7 | LOD, FIXED, INCLUDE, EXCLUDE, table calculation
> The chart shows months, but you want the first purchase per customer. FIXED calculates on its own level, whatever the chart shows.
& grid: word ; calculates per ; example | FIXED ; exactly what you name ; first purchase per customer | INCLUDE ; chart plus something finer ; average per customer in each region | EXCLUDE ; chart minus something ; region total next to each shop
~~~norun
{ FIXED [Customer] : MIN([Order Date]) }        // the first purchase of each customer
AVG({ INCLUDE [Customer] : SUM([Sales]) })      // average sales per customer
{ EXCLUDE [Shop] : SUM([Sales]) }               // total of the region
~~~
~~~
import pandas as pd

o = pd.DataFrame(
    {
        "cust": ["Ana", "Ana", "Ben", "Ben", "Cy"],
        "month": [1, 3, 2, 3, 3],
        "sales": [10, 20, 5, 5, 40],
    }
)
o["first"] = o.groupby("cust").month.transform("min")
o["from new"] = o.sales.where(o.month == o["first"], 0)
print(o.groupby("month")[["sales", "from new"]].sum())
~~~
% A class photo, but each child holds a sign with the birthday. The photo is one picture, the sign belongs to the child.
! Filters and FIXED. A normal filter works after FIXED, so the number does not move. Turn the filter into a context filter if it should.
? And in Power BI? || There it is CALCULATE with ALLEXCEPT or REMOVEFILTERS. The same thought in another language.
@ You need the first order per customer, in a chart by month. What fits? | FIXED | EXCLUDE | A colour | A filter on January || Its own level: the customer.
@ What does EXCLUDE do? | It leaves a level of the chart out | It deletes rows | It hides the chart | It removes the customer from the database || So you get the total of the region at each shop.
@ A filter does not change your FIXED number. Why? | FIXED is calculated before it | The filter is broken | Tableau is offline | Numbers cannot be filtered || Make it a context filter.

=== bi-interact | Pages that answer: filters, drill, tooltips | 6 | slicer, drillthrough, bookmark, tooltip page, conditional formatting
> A good page gives the answer at once. A click goes one step deeper. More than that is for the workshop.
& flow: overview: is all well? > one click: where not? > right click: show me the orders > back
% A museum: first the big hall, then a door to a side room. Nobody hangs all pictures in the entrance.
! Twelve filters at the top. Nobody touches them, and each one is a way to a wrong number.
? What are bookmarks for? || They remember a state: filters, hidden parts, sorting. Tie one to a button, and the page tells a story in steps.
@ What is drillthrough? | Jumping from a number to a page with its details | Deleting a page | Printing in colour | Loading data at night || Right click on Austin, see its orders.
@ How many filters fit on a normal page? | A few that are really used | As many as there are columns | At least twelve | None, ever || Each filter needs a reason.
@ What does conditional formatting do? | It colours cells by their value | It checks the spelling | It locks the file | It deletes bad rows || So the eye goes to the problem first.

=== bi-rls | Everybody sees only their own: row-level security | 6 | RLS, roles, workspace, sensitivity label, gateway
> One report for all shops, but each manager sees only one shop. A rule filters the rows by who is logged in.
& flow: Mia logs in > rule: Shops[Manager] = her mail > the filter flows to sales > only Austin is left
~~~norun
[Manager] = USERPRINCIPALNAME ()        // the rule on the table Shops, in the role "Manager"
~~~
~~~
import pandas as pd

shops = pd.DataFrame(
    {"shop": [1, 2, 3], "manager": ["mia@x.com", "tom@x.com", "mia@x.com"]}
)
sales = pd.DataFrame({"shop": [1, 1, 2, 3], "amount": [10, 20, 99, 5]})

def report(user):
    mine = shops[shops.manager == user].shop
    return int(sales[sales.shop.isin(mine)].amount.sum())

for u in ["mia@x.com", "tom@x.com", "guest@x.com"]:
    print(u, report(u))
~~~
% One hotel, one key per guest. The house is the same for all, the door is not.
! Hiding a page and calling that safe. Hidden is not locked. Whoever can change the report or download its data still finds it.
? Who gets around the rule? || People with edit rights in the workspace. Readers should be viewers only. Test the rule with "view as role".
@ What does the rule filter? | Rows | Colours | Pages | Fonts || The table loses all rows of others.
@ Why is a hidden page not safe? | The data is still in the report | Hidden pages print in red | It costs more | It loads twice || Hiding is only tidy.
@ What must you do before sharing? | Test as another person | Rename the file | Delete the calendar | Change the colour || Look through the eyes of Tom.

=== bi-fast | Why does my report need twelve seconds? | 6 | performance, cardinality, VertiPaq, aggregation, Performance Analyzer
> Power BI saves columns, not rows, and packs equal values together. Few different values: small and quick. Many different ones: large and slow.
& bars: city 197 | hour alone 206 | date alone 322 | date and time 707
~~~
import numpy as np, zlib

rng = np.random.default_rng(0)
n = 200_000
sec = rng.integers(0, 365 * 86400, n)
cols = {
    "city": rng.integers(0, 20, n),
    "date and time": sec,
    "date alone": sec // 86400,
    "hour alone": sec % 86400 // 3600,
}
for name, c in cols.items():
    print(
        f"{name:14} {len(np.unique(c)):>7} different values   {len(zlib.compress(c.astype(np.int32).tobytes(), 1)) / 1000:6.0f} kB"
    )
~~~
% A suitcase. Twenty equal T-shirts fold well. Twenty different sculptures do not.
! Loading all columns because one day somebody may need them. The order number alone is often larger than all the rest.
? Where do I start? || Let the Performance Analyzer run. It says for each picture: how long the question took, how long the drawing took. Then you know which of the two to repair.
@ Which column makes a model large? | One with a different value in each row | One with 3 cities | An empty one | One with yes and no || There is nothing to pack together.
@ What helps with "date and time to the second"? | Split it, and often drop the time | Write it in bold | Save it twice | Turn it into text || 365 days instead of millions of seconds.
@ A page has 25 pictures and is slow. What is the quick step? | Fewer pictures on the page | A larger screen | More filters | Another colour || Each picture asks its own question.

=== bi-story | A dashboard that people really use | 7 | requirements, KPI, layout, adoption, usage metrics
> Before the first chart comes one question: what will you do when this number falls? No answer, no chart.
& flow: which decision? > which number? > since when is it bad? > who acts? > then draw
% A smoke detector. It hangs in the right place, it is silent when all is well, and everybody knows what to do when it beeps.
! Asking "What do you want to see?" The answer is "everything". Ask instead: "What did you decide last week, and what were you missing?"
? How do I know whether it is used? || Look at the numbers of visits. A page that nobody opened for 60 days is switched off for a week. If nobody calls, delete it.
@ Which question comes first? | What will you do when the number falls? | Which colour do you like? | How many pages do you want? | Which chart is modern? || A number without an action is decoration.
@ A number stands alone: 4,812. What is missing? | Something to compare with | A larger font | A second decimal place | A picture of a person || Is it much or little?
@ A page has not been opened for two months. What do you do? | Switch it off and see whether anybody calls | Add more charts | Send it by mail each day | Give it a new colour || Old pages cost care and trust.

=== bi-sense | What does the product want? Product sense | 6 | product sense, user, goal, north star metric, guardrail
> Before you measure, say in one sentence who uses the thing and what gets better for them. Then the right number is nearly obvious.
& tree: Music app: people find songs they love > Number to follow: hours listened per week > Guards: complaints, people who leave ; Number to follow > new listeners, days per week, minutes per day
% A restaurant. You do not count plates carried, you count guests who come again.
! Taking the number that is easy to raise. More messages sent is easy. More people who are glad about them is the point.
? What is a guardrail? || A number that must not get worse while you improve another. More adverts bring money today, and the guard "people who leave" tells you the price.
@ What comes before any metric? | Who uses it, and what for | Which database | The colour of the button | The number of employees || First the person, then the number.
@ Which number fits a dating app best? | Good conversations or meetings per week | Swipes per second | Number of photos | App downloads since the start || Swipes are effort, not success.
@ What is a guard for? | To notice what gets worse elsewhere | To protect the server room | To raise the main number | To count the team || Improvement in one place often costs in another.

=== bi-drop | "Sales fell by 10 percent. Why?" | 7 | root cause analysis, metric tree, segmentation, case interview
> Do not guess. Check the measurement, cut the number into parts, look where the drop lives, and only then look for a reason.
& flow: is it real? > since when? > which part of the formula? > which group? > what happened there?
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "week": ["old"] * 3 + ["new"] * 3,
        "way": ["app", "web", "shop"] * 2,
        "visits": [5000, 4000, 1000, 5100, 4050, 1000],
        "orders": [500, 320, 200, 510, 180, 200],
        "sales": [10000, 6400, 6000, 10200, 3600, 6000],
    }
)
d["rate"], d["basket"] = d.orders / d.visits, d.sales / d.orders
t = d.pivot(index="way", columns="week", values=["visits", "rate", "basket"])
for m in ["visits", "rate", "basket"]:
    print(m.ljust(7), (t[m]["new"] / t[m]["old"] - 1).map("{:+.0%}".format).to_dict())
~~~
One cell shouts: on the web the same people come, and fewer buy. Now you know what to ask: what was changed on the web page?
% A doctor asks where it hurts before she writes a prescription.
! Starting with a favourite reason: "It is the weather". Then you only find what fits.
? What do I check first of all? || Boring things: is data missing, is a day shorter, has a definition changed, was there a holiday? Half of all alarms end here.
@ What is the first step? | Check whether the drop is real | Call marketing | Lower the prices | Write an apology || Broken data also looks like a crash.
@ Sales are visits times rate times basket. Visits and basket are stable. Where do you look? | At the rate | At the visits | At the basket | At the weather || The remaining factor.
@ Only the web is hit, since Tuesday. What next? | What was changed on the web on Tuesday? | Which colour do customers like? | How was the last year? | How much does the app cost? || Place and time are found, now the event.

=== bi-launch | Should we build it? Cases about new features | 6 | feature evaluation, trade-off, sizing, experiment, decision
> Say what you expect, how large it could be, how you test it, and with which result you stop. All of that before the launch.
& stack: Decide: with which result do we launch? | Test: who sees it, how long? | Size: how many people, how much each? | Idea: for whom, and what gets better?
~~~
visitors = 200_000
rate, basket = 0.03, 40
for name, sees, better in [
    ("careful", 0.3, 0.02),
    ("likely", 0.5, 0.05),
    ("hopeful", 0.7, 0.10),
]:
    extra = visitors * sees * rate * better * basket
    print(f"{name:8} {extra:>8,.0f} more per month")
print(
    "costs 45,000 to build, months until paid back (likely):",
    round(45000 / (visitors * 0.5 * rate * 0.05 * basket), 1),
)
~~~
% Before you build a swimming pool you count how many warm days there are.
! Launching, and then looking for a number that went up. You always find one.
? And if two numbers disagree? || Decide before: which one is worth more? Write it down. "We launch if orders rise by at least 1 percent and complaints do not rise."
@ When do you fix the limit for success? | Before the test | After the test | When the boss asks | Never || Afterwards everybody is wise and biased.
@ How do you size an idea? | People who see it, times effect, times value | Number of meetings | Lines of code | Number of competitors || Three factors, careful to hopeful.
@ Orders rise 2 percent, complaints rise 30 percent. What now? | Look at the rule you wrote before | Launch at once | Hide the complaints | Repeat until it fits || That is why there is a guard.

=== bi-guess | How many piano tuners live in Chicago? Rough guesses | 6 | Fermi estimate, market sizing, order of magnitude
> Cut a big unknown into small things that you can guess. The errors partly cancel each other out, and the order of size is right.
& flow: people > households > pianos > tunings per year > tuners
~~~
import math, random

random.seed(1)

def between(a, b):
    return math.exp(random.uniform(math.log(a), math.log(b)))

def tuners():
    homes = between(2e6, 3e6) / between(2, 3)
    pianos = homes * between(0.02, 0.10)
    jobs = pianos * between(0.5, 1.5)
    return jobs / (between(2, 5) * 220)

r = sorted(tuners() for _ in range(20000))
print(
    "middle:",
    round(r[10000]),
    " most likely between",
    round(r[2000]),
    "and",
    round(r[18000]),
)
~~~
% Guessing the weight of a cow: head, legs, body, one after the other.
! Giving one exact number: "There are 83." Say "about a hundred, probably between 40 and 130".
? What do they want to see in an interview? || Not the right number. They want to see your cuts, honest limits and whether you check at the end: can that be true?
@ Why cut into parts? | Small things are easier to guess | It takes longer | It looks clever | The answer becomes exact || Everybody can guess people per household.
@ What belongs to a good guess? | A range | Three decimal places | A secret | A chart in 3D || From here to there.
@ What do you do at the end? | Compare with something you know | Round up | Delete the way | Add 10 percent || Does it fit with other cities or numbers?

=== bi-semantic | One definition for everybody: the semantic layer | 6 | semantic layer, metric store, LookML, Genie, natural language to data
> What is an "active customer"? If each report has its own answer, meetings become arguments. A semantic layer writes it down once, and all tools ask there.
& hub: One definition: active = bought in the last 30 days > Power BI, Tableau, Notebook, Chat assistant
~~~
metrics = {
    "active customers": {
        "sql": "COUNT(DISTINCT customer)",
        "where": "day >= DATE('now', '-30 day')",
        "owner": "Mia",
    },
    "revenue": {"sql": "SUM(amount)", "where": "status = 'paid'", "owner": "Tom"},
}

def ask(metric, by=None):
    m = metrics[metric]
    return (
        f"SELECT {by + ', ' if by else ''}{m['sql']} FROM orders WHERE {m['where']}"
        + (f" GROUP BY {by}" if by else "")
    )

print(ask("revenue", "city"))
print(ask("active customers"))
~~~
% One recipe book in the kitchen, instead of five cooks with five memories.
! Letting a chat assistant loose on raw tables. It writes a correct query on the wrong column, and nobody notices.
? Why does this matter more with AI? || Tools such as Genie in Databricks or Copilot in Power BI turn questions into queries. They are only as good as the names, descriptions and definitions that they find.
@ Two reports show different numbers of active customers. The most common reason? | Two definitions | A virus | A wrong colour | Too few customers || 30 days here, 90 there.
@ Who should ask the semantic layer? | All tools | Only the boss | Only the notebook | Nobody || That is its whole use.
@ What helps a chat assistant for data the most? | Clear names and written definitions | A friendly voice | More tables | A dark design || It can only choose what it understands.

=== bx-question | First the decision, then the chart | 3 | decision first, stakeholder questions
> Ask: "What will you do differently if the number is high?" No answer, no chart.
& flow: decision > question > number > chart > action
Somebody says: "We need a sales dashboard." If you begin to build, you will build it three times. Ask instead: "Imagine the number is high on Monday. What do you do? And if it is low?" Perhaps the answer is: "Then I order more staff for the weekend." Now you know everything: forecast for the weekend, per shop, by Thursday, one number with a limit. If the answer is "it would be nice to know", a mail once a month is enough. Ask also who looks, how often, and on which screen. Write the decision on top of the page. In a year somebody will ask what it was for.
% A thermometer in a room where nobody can open the window.
! Building what was said word for word: "a chart of everything".
? What else do I ask? || Who looks, how often, on which screen, and until when.
@ "We need a sales dashboard." What do you ask first? | What will you decide with it? | Which colours? | Which tool? | How many pages? || The rest follows.
@ "What will you do if the number is low?" "Nothing, really." What do you build? | Nothing, or one line in an existing report | A large dashboard | Three charts | An app || Without a decision the chart helps nobody.
=== bx-kpitree | Taking a number apart: the KPI tree | 3 | KPI tree, drivers, decomposition
> Sales = visitors x share who buy x basket. Now you see which part moved.
& tree: sales > visitors ; sales > share who buy ; sales > basket
~~~
a = dict(visitors=10_000, share=0.030, basket=50)
b = dict(visitors=12_000, share=0.024, basket=51)
s = lambda d: d["visitors"] * d["share"] * d["basket"]
print(s(a), "->", round(s(b)))
print({k: f"{b[k] / a[k] - 1:+.0%}" for k in a})
~~~
Sales fell from 15,000 to 14,688, two percent. That sounds harmless. Take it apart: visitors plus 20, share who buy minus 20, basket plus 2. So two large things happened and cancelled each other. Perhaps an advert brought many people who only wanted to look. Now you know whom to ask. The parts must multiply exactly to the whole, or something is missing. Do not add the percentages: 1.2 times 0.8 is 0.96, so minus 4 and not 0. Then go one step deeper: is the share lower everywhere or only for visitors from the advert? Often you are done after three steps.
% A clock taken apart into its wheels.
! Parts that do not multiply to the whole.
? Which part do I choose? || The one that moved and that somebody can influence.
@ Visitors +20 percent, share -20. Sales? | About -4 percent | 0 | +20 | -20 || 1.2 x 0.8 = 0.96.
@ Visitors plus 10 percent, share minus 10. What about sales with the same basket? | Minus 1 percent | 0 | Minus 10 | Plus 1 || 1.1 times 0.9 is 0.99.
=== bx-guardrail | A number that may not fall | 3 | guardrail metrics, counter metrics
> For each goal a second number that shows the harm: more clicks, but also more complaints?
& vs: Goal ; calls per hour | Guard ; solved at the first call
A call centre is paid by calls per hour. Soon the calls are short, and people have to ring three times. The number was reached and the goal missed. So put a guard beside each goal: calls per hour, but the share solved at the first call must not fall. Discounts raise sales, so watch the margin. A page with more clicks: watch the complaints. Imagine you wanted to cheat to reach the number. What would you do? The guard is the number that would betray you. One or two are enough. Agree before the start how far the guard may move, and what happens then.
% Driving faster, with an eye on the petrol.
! Rewarding one number alone. People are clever.
? How many guards? || One or two. With ten nobody looks.
@ Goal: shorter waiting time. Which guard? | Share of solved cases | Colour of the page | Number of phones | Weather || Otherwise people are just hung up on.
@ The goal is "more new customers". Which guard fits? | How many are still there after three months | Number of calls | Colour of the logo | Visitors of the page || Otherwise people are won who leave at once.
=== bx-leadlag | Seen early, seen late | 3 | leading, lagging indicators
> Sales tell what was. Appointments, trials and waiting lists tell what is coming.
& flow: visits > trials > contracts > money | early to late
Money on the account is a late number: it tells you what was good or bad two months ago. The number of trial users this week is an early one, because some of them will pay later. In a gym, people come less often for weeks before they cancel. If you see the falling visits, you can still call them. A good early number has two properties: it moves some weeks before the late one, and there is a reason for it. Check it with old data: when visits fell in March, did cancellations rise in April? Show both next to each other, and act on the early one.
% Clouds and the wet street.
! Steering only by the late ones. Then you drive with the rear mirror.
? How do I find an early one? || Which number moved some weeks before, and has a reason to?
@ Which is early? | Number of trial users this week | Last year's profit | Paid invoices | Yearly report || They pay later.
@ Which is an early sign for a good exam? | Practice tasks solved each week | The mark | The certificate | The party afterwards || You can still change it.
=== bx-ratio | A share needs its bottom | 3 | numerator, denominator, small numbers
> 50 percent of 2 is one person. Always show how many it was.
& grid: shop ; share ; of | A ; 50 percent ; 2 | B ; 12 percent ; 4,100
Shop A sends back 50 percent, shop B 12. Is A terrible? A had two orders, and one came back. B had 4,100. So always write "of how many". With fewer than 30 show a dash or join small shops. The second trap is a bottom that changes in silence. If "active user" is defined anew, the share jumps, although nobody did anything. Then keep both numbers for a while and draw a line at the day of the change. And if a share moves, look at both parts: did the top grow or did the bottom shrink? "30 percent more complaints per user" can simply mean that quiet users have left.
% "Half the family is ill": how large is the family?
! The bottom changes silently: "active users" is defined anew, and the share jumps.
? What do I do with small ones? || Join them, show a dash under 30, or a range.
@ "Returns doubled!" What do you ask? | From how many to how many? | Which colour? | Who said so? | Since when are we open? || From 1 to 2?
@ The share of complaints rises from 2 to 4 percent. Complaints stayed at 40. What happened? | The number of customers halved | Twice as many complaints | Nothing | A typing error || 40 of 2,000 became 40 of 1,000.
=== bx-yoyseason | Compared with what? | 3 | year over year, seasonality, comparison
> December against November is always up. Compare with last December, and with the same number of working days.
& plot: month; sales | last year: 9,50 10,52 11,60 12,90 | this year: 9,52 10,55 11,66 12,92
In the picture December has 92, November 66. "Plus 39 percent!" But last year it was 90 after 60, plus 50. So compared with last year December grew by only 2 percent, and the jump is simply Christmas. Compare a month with the same month one year before. Look at working days as well: a month with 23 of them sells more than one with 20. Easter moves between March and April, so take both months together. For quick alarms compare with the same weekday last week. For growth, take twelve months together against the twelve before. Then every season is in it exactly once.
% Comparing your height with your own from a year ago, not with your uncle's.
! Easter: once in March, once in April.
? And against the week before? || Good for sudden faults, bad for growth.
@ Ice cream, July against June: +30 percent. What does it tell? | Mostly the summer | Great work | A fault | Nothing can be compared || Take last July.
@ March is 15 percent below last March. Easter was in March last year and in April now. What do you do? | Compare March and April together | Raise the alarm | Forget it | Compare with February || Then Easter is in both years.
=== bx-index100 | Putting unlike things side by side: 100 | 3 | indexing, relative change
> Set the start to 100. Then a small shop and a large one stand in one chart, and one sees who grows.
& plot: month; index | Lima: 0,100 3,120 6,150 | Paris: 0,100 3,102 6,105
~~~
lima, paris = (20, 24, 30), (900, 918, 945)
print([[round(v / r[0] * 100) for v in r] for r in (lima, paris)])
~~~
Lima sells 20 and Paris 900. In one chart Lima is a flat line at the bottom. Set both to 100 at the start: Lima goes to 150 and Paris to 105. Now you see who grows. But look at the size too: Lima has won 10, Paris 45. Write the true number next to the name. The start matters a lot. If Lima was closed by a storm in that month, it will look like a hero for ever. So take an ordinary month or the mean of a year. And between two later points you must divide: from 120 to 150 is plus 25 percent, not plus 30.
% A race: everybody starts at the same line.
! Choosing a start on which one was ill. Then the other one shines for ever.
? What gets lost? || The size. Write it next to the name: Paris (900).
@ Start 80, now 100. Index? | 125 | 120 | 100 | 80 || 100 / 80.
@ The index goes from 120 to 150. How much growth is that? | 25 percent | 30 percent | 50 percent | 20 percent || 150 divided by 120.
=== bx-pareto | A few make most: Pareto | 3 | Pareto chart, 80/20, concentration
> Sort from large to small and add up. Often a fifth of the causes makes most of the trouble.
& bars: late 48 | broken 27 | wrong 12 | dirty 7 | other 6
~~~
from itertools import accumulate
v = dict(late=48, broken=27, wrong=12, dirty=7, other=6)
print(dict(zip(v, accumulate(v.values()))))
~~~
100 complaints: 48 late, 27 broken, 12 wrong thing, 7 dirty, 6 other. Sorted and added up: 48, 75, 87, 94, 100. The first two are three quarters of all trouble. If you halve "late", 24 complaints are gone. If you remove "dirty" completely, it is only 7. So begin at the left. Do not only count how often, but also how bad: one broken medicine weighs more than ten late books. Multiply the number by the damage and sort again. And when "late" has become small, make the picture anew. Then something else stands in front. The famous 80 to 20 is only a rough guide.
% In the wardrobe you wear the same five things.
! 80 and 20 as a law of nature. Look at your numbers.
? What do I do with the long tail? || Leave it, or join it as "other".
@ The two largest causes make 75 percent. What do you do first? | These two | All at once | The smallest | Buy a tool || Largest effect.
@ "Late" has 48 cases at 5 dollars, "broken" 27 at 40 dollars. What first? | Broken | Late | Both equally | Neither || 1,080 dollars against 240.
=== bx-cohortread | Are the new customers better? | 4 | cohort chart, retention reading
> Rows: month of the first order. Columns: months afterwards. Read downwards: do younger rows hold better?
& grid: started ; month 1 ; month 2 ; month 3 | Jan ; 40 ; 30 ; 25 | Feb ; 42 ; 33 ; 28 | Mar ; 51 ; 41 ; .
Each row is a class that started together. Read down the column "month 1": 40, 42, 51. The younger classes hold better, so something you did in March worked. Read along a row and you see how a class shrinks: 40, 30, 25. If it gets flat at some point, a loyal group remains, and that is good news. Do not compare the last cells of the rows: January has had three months and March only two. The total can deceive you: many new people cover that the old ones run away. Colour the cells from light to dark, and a change shows as a horizontal edge.
% School classes: compare each class with the others at the same age.
! Comparing the last cell of each row. The young ones have had less time.
? What does the total hide? || Many new ones can cover that the old ones run away.
@ In which direction do you see whether it became better? | Down a column | Along a row | Diagonally | Not at all || Same age, younger class.
@ All rows fall to 0 after six months. What does that mean? | Nobody stays, new people only cover it | Growth | A mistake in the chart | A loyal group || The line never gets flat.
=== bx-funnelread | Where do they get lost? Funnel | 3 | funnel, drop-off, conversion
> Count the same people from step to step. The largest gap is not always the one to repair: some only wanted to look.
& bars: visit 1000 | product 420 | basket 90 | paid 60
~~~
f = dict(visit=1000, product=420, basket=90, paid=60)
k = list(f)
print({f"{a}->{b}": f"{f[b] / f[a]:.0%}" for a, b in zip(k, k[1:])})
~~~
1,000 people visit, 420 look at a product, 90 fill the basket, 60 pay. The largest loss is at the start, but many only wanted to look, and that is normal. From basket to paying, 30 of 90 are lost, although these people wanted to buy. There one look at the page pays off: is there a surprise with the shipping cost? Count people and not clicks. Say how much time they have, for example 7 days, or yesterday's visitors always look bad. Then compare: phone against computer, new against old. If phones have 40 percent at paying and computers 75, you have found the place.
% A bucket line in which water is spilled.
! Counting clicks instead of people. Somebody who comes five times is five.
? What time is allowed? || Say it: "within 7 days". Otherwise yesterday's visitors always look bad.
@ From 90 baskets to 60 paid. Share? | 67 percent | 6 | 33 | 150 || 60 / 90.
@ Phones: 40 percent pay after the basket. Computers: 75. What do you do first? | Try to pay with a phone yourself | Buy adverts | Close the shop | Change the logo || Probably something is broken or too small there.
=== bx-grain | What is one row? The grain | 3 | grain, fact table, fan-out
> Before you add up: does one row stand for an order, a line of it, or a day? Mixing gives double money.
& vs: One row = an order ; add the total | One row = a line ; the total stands there three times
~~~
rows = [("o1", "tea", 30), ("o1", "cup", 30), ("o2", "tea", 12)]
print(
    "wrong:",
    sum(t for *_, t in rows),
    " right:",
    sum({o: t for o, _, t in rows}.values()),
)
~~~
Order o1 has two lines, tea and cup. In each stands the total of the order, 30. If you add up the column, you get 72 instead of 42. So first say the sentence: "One row is one line of an order." The total belongs to the order, so it may count only once per order. Such a mistake often comes in through a join, when orders are joined with their lines. A quick check: do my sales fit what everybody knows, for example the money on the bank account? And do the rows still have the same number after the join? If you write the sentence above each table, half of these mistakes never happen.
% Counting houses or counting flats?
! Joining orders with lines and summing the shipping cost.
? How do I notice it? || Compare with a number everybody knows, for example the bank.
@ An order has 3 lines, each with the shipping cost. The sum is ... | three times too high | right | a third | zero || It is counted per line.
@ Which column may you add up in a table of order lines? | The price of the line | The total of the order | The shipping cost of the order | The customer number || It belongs to exactly this row.
=== bx-filterctx | A measure looks at where it stands | 3 | filter context, DAX
> The same formula gives another number in each cell, because row, column and filters choose the rows first.
& flow: cell "Lima, May" > filter the table > SUM of what is left
~~~norun
Sales = SUM(orders[amount])
Share = DIVIDE([Sales], CALCULATE([Sales], ALL(shops)))
~~~
You write one formula: sum of the amounts. In the cell "Lima, May" the tool first throws away all rows that are not Lima and not May, and then adds up. So the same formula gives another number in each cell. In the total row there is no filter for the shop, and it is calculated over everything. For sums this fits, for averages it surprises: shops with 10 and 20 give a total of 18 if the second has more orders. That is right, the mean of 10 and 20 would be wrong. «ALL(shops)» takes the filter for the shop off, and you get the whole for a share. If a number looks odd, ask: which rows does this cell see?
% A lamp that lights only the shelf before which you stand.
! Wondering why the total is not the sum of the rows. For shares and averages it is calculated anew.
? What does ALL do? || It takes the filter off. So one gets the whole for the bottom of the share.
@ Average per shop: 10 and 20. Total shows 18. Why? | It is calculated over all orders | A bug | Rounding | Filter off || The second shop has more orders.
@ "Number of customers" is 80 in Lima, 70 in Rome, 100 in total. A mistake? | No, 50 bought in both | Yes, it must be 150 | Yes, it must be 75 | Only on Mondays || The total counts each person once.
=== bx-distinct | You cannot add people | 3 | distinct count, non-additive measures
> Monday 100 people, Tuesday 100. Together 200? Some came on both days.
& venn: Monday | Tuesday
~~~
mon, tue = set(range(100)), set(range(60, 160))
print(len(mon) + len(tue), len(mon | tue))
~~~
On Monday 100 people came, on Tuesday 100. Together 160, because 40 came on both days. So you cannot add people, only visits and money. If you add up daily users over a month, one loyal person is counted 30 times. For the month you must go back to the single people and count them anew. With billions of rows this is slow, so big companies store a small sketch per day that can be joined. It is about 1 or 2 percent off. In reports write at such numbers: "Shops do not add up to the total, since some people visit several." Otherwise somebody will find "the mistake" every month.
% Counting guests at breakfast and dinner.
! Adding daily users to get monthly users.
? What does one store then? || The people per day, or a small sketch that can be joined (HyperLogLog).
@ Daily users add up to 3,000 in a month. Real people? | Between the largest day and 3,000 | 3,000 | More than 3,000 | Exactly a tenth || Many come more than once.
@ 1,000 daily users each day of a 30-day month. How many monthly users? | Between 1,000 and 30,000 | 30,000 | 1,000 | 33 || It depends on how many are the same.
=== bx-datedim | A table with nothing but days | 3 | date table, calendar dimension
> One row per day, with month, week, weekday, holiday. Then days without sales are also visible.
& grid: date ; weekday ; week ; holiday | 24 Dec ; Thu ; 52 ; no | 25 Dec ; Fri ; 52 ; yes
~~~
import pandas as pd

d = pd.DataFrame({"date": pd.date_range("2026-12-24", periods=4)})
d["weekday"], d["week"] = d.date.dt.day_name().str[:3], d.date.dt.isocalendar().week
print(d.to_string(index=False))
~~~
Orders only exist on days when somebody orders. If nobody buys on Sunday, Sunday is missing, and the chart draws a line straight from Saturday to Monday. A table with every single day repairs this: join the orders to it, and empty days become 0. In it stands all you may want to know about a day: weekday, week, month, holiday, school holiday, the year of the company. Then nobody has to calculate "is this a holiday?" in every report. Mind the week: 1 January can belong to week 53 of the old year. For "the same day last year" take 364 days back, so that Monday meets Monday.
% A wall calendar beside a pile of receipts.
! Gaps in it. "Same day last year" then counts wrongly.
? What do companies add? || Their own year: ours starts in October.
@ Why does the chart miss Sundays? | No orders, no row | Sunday is forbidden | Rounding | Too small || The calendar brings them back as 0.
@ Why 364 and not 365 days back? | It is the same weekday | It is shorter | A year has 364 days | For leap years only || 364 is exactly 52 weeks.
=== bx-scd | Where did she live back then? | 3 | slowly changing dimensions, history
> Ana moved. If you overwrite the city, all old sales move along. Keep two rows with from and until.
& grid: name ; city ; from ; until | Ana ; Rome ; 2023 ; May 2026 | Ana ; Oslo ; May 2026 ; open
~~~
H = [("Ana", "Rome", "2023-01", "2026-05"), ("Ana", "Oslo", "2026-05", "9999-12")]
city = lambda n, m: next(c for a, c, f, u in H if a == n and f <= m < u)
print(city("Ana", "2025-03"), city("Ana", "2026-08"))
~~~
Ana lived in Rome and moved to Oslo in May 2026. If you overwrite the city, the report for 2025 suddenly shows her old orders in Oslo. Rome loses sales it really had. So one keeps two rows: Rome, from January 2023 until May 2026, and Oslo, from May 2026, open end. When an order from March 2025 comes, the row that was valid then is taken. In the picture it is one query: from is before the day, until is after it. This is called "type 2". For a corrected typing mistake you overwrite, because she never lived in "Rmoe". And do it only for things you want to look back on.
% A photo album instead of one picture that is painted over.
! Keeping history for everything, even for telephone numbers.
? When is overwriting right? || For corrected typing errors.
@ Report by city for 2025. Which city counts for Ana? | Rome | Oslo | Both | None || She lived there then.
@ An order from June 2026. Which row fits? | Oslo | Rome | Both | None || Oslo is valid from May 2026.
=== bx-targets | Is 72 good? Goals beside the number | 3 | targets, benchmarks, context
> A number alone is mute. Put beside it: goal, last year, or the range that is normal.
& bars: now 72 | goal 80 | last year 61
"72" says nothing. "72, goal 80, last year 61" says: better than before, but not there yet. Three kinds of comparison help: a goal, the past, or the normal range. For the normal range look at the last 12 months. If it always wobbled between 65 and 78, 72 is an ordinary day and nobody has to run. A good goal has a reason: "We open two shops, so plus 10 percent." A goal from thin air is ignored or tricked. Write who set it and until when. And if the goal is reached every month without effort, it is no goal but a decoration.
% Fever: 38 means something because we know 37.
! Goals pulled out of thin air: "plus 30 percent, as always".
? What is a fair goal? || What one can reach by own work, from the last 12 months plus a reason.
@ What makes 72 speak? | A comparison | A larger font | Red colour | Two decimals || Better or worse than what?
@ The number wobbled between 65 and 78 all year. Today it is 68. What do you do? | Nothing, that is normal | Alarm | A meeting | Change the goal || It lies within its usual range.
=== bx-redgreen | Traffic lights that tell the truth | 3 | RAG status, colour blindness, thresholds
> Fix the limits before you see the numbers. Add a sign or a word: one man in twelve cannot tell red from green.
& grid: state ; sign ; limit | good ; tick ; over 95 | watch ; dot ; 90 to 95 | act ; cross ; under 90
If you look at the numbers first and then choose the limits, everything becomes green. So fix them before: over 95 percent in time is good, 90 to 95 is watch, under 90 is act. And write beside "act" who does what. About one man in twelve cannot tell red from green, and many print in grey. So add a sign: a tick, a dot, a cross. Beware of the watermelon: green outside, red inside. The project is "green" for months and is then half a year late. Ask "What would have to happen for it to become red?" If nobody can answer, the light is painted on.
% Traffic lights also have a place, not only a colour.
! Everything green, and inside red: "watermelon reports".
? How many reds? || If all is red, nothing is. Few and serious.
@ What helps besides colour? | A sign or a word | More red | Blinking | Nothing || Not everybody sees the difference.
@ All 20 lights are green, and customers are angry. What is likely? | The limits do not measure what matters | The customers are wrong | It is a good month | The lamps are broken || Ask which number would show their trouble.
=== bx-table-vs | When a plain table wins | 3 | tables, lookup, formatting
> Looking up exact values: table. Seeing a shape: chart. In tables: numbers to the right, few lines, sorted by sense.
& vs: "What did Lima sell in May?" ; table | "Is Lima growing?" ; line
"What did Lima sell in May?" You want to look up one exact value, so a table is right. "Is Lima growing?" is a shape, and a line shows it in a second. In a table, numbers stand to the right with the same decimals, so that large ones stick out. Text stands to the left. Take away frames and leave thin lines. Sort by sense: largest first, and by the alphabet only if people look for a name. Put the sum at the bottom and make it bold. If you want both, put a tiny line behind each row. 12 rows are read, 200 are only searched, so give those a search field.
% A telephone book and a landscape picture.
! Twelve decimals, all centred, all framed.
? Can one do both? || A tiny line in the last column of the table.
@ How do numbers stand in a column? | To the right, same decimals | Centred | To the left | Mixed || So one can compare their size.
@ 200 products, and everybody looks for his own. How do you sort? | By name, with a search field | By chance | By colour | By price in words || Who looks for a name expects the alphabet.
=== bx-axiscut | The axis that begins at 95 | 3 | truncated axis, honest charts
> Bars must begin at 0, because we compare lengths. Lines may begin elsewhere, if you say so.
& bars: from zero: A 96 | from zero: B 98
~~~
a, b, start = 96, 98, 95
print("true:", round(b / a, 2), " it looks like:", (b - start) / (a - start), "times")
~~~
96 and 98 differ by 2 percent. If the bars begin at 95, one is 1 long and the other 3, and it looks like three times as much. For bars the length is the message, so they begin at 0. For lines the slope is the message, and they may begin elsewhere. A fever curve from 35 to 41 degrees is honest, one from 0 would hide the fever. Write it on the axis. Two axes in one chart are dangerous: by stretching one you can make any two lines meet or part. Draw two small charts instead. When you read charts in the news, look at the lowest number on the axis first.
% A mountain photographed from the ditch.
! Two axes in one chart. With them you can prove anything.
? When does a line need no zero? || Body temperature: from 35 to 41. Zero would hide the fever.
@ Bars start at 95. 96 and 98 look like ... | 1 to 3 | equal | 96 to 98 | 2 to 1 || 1 and 3 units long.
@ Bars start at 90, the values are 92 and 96. How does it look? | Three times as large | 4 percent larger | Twice as large | The same || The bars are 2 and 6 long.
=== bx-chartpick | Which chart? Four questions | 3 | chart choice
> Over time: line. Comparing: bars. Connection: dots. Shares: bars again, seldom a pie.
& tree: Show? > over time: line ; Show? > compare: bars ; Show? > connection: dots ; Show? > spread: histogram
Ask what somebody shall see. How something moves over time: a line, with time on the x axis. Who is larger: bars, sorted. Whether two things belong together: dots. How something is spread: a histogram. Which part of the whole: bars as well, a pie only with two or three parts. Horizontal bars are underrated, because long names fit and nobody has to tilt the head. Gauges use a lot of room for one number. 3D makes the front pieces larger than they are. If you hesitate, draw two versions and ask somebody: "What do you see first?" Take the one whose answer is your message.
% Fork, knife, spoon.
! Pies with nine pieces, gauges, 3D.
? Which one is underrated? || Horizontal bars, sorted. Long names fit, and everybody can read them.
@ Sales of 12 shops, who is ahead? | Sorted bars | Pie | Line | Dots || Compare lengths.
@ You want to show that expensive flats are mostly larger. Which chart? | Dots, price against size | A pie | Sorted bars | A gauge || It shows how two numbers go together.
=== bx-titleclaim | The title is the message | 3 | action titles, annotation
> Not "Sales by month" but "Sales have fallen since the price rise in May". And an arrow at May.
& vs: Label ; Sales by month | Message ; Sales fall since May
"Sales by month" makes the reader search. "Sales have fallen since the price rise in May" tells her where to look, and the chart proves it. An arrow at May helps. The title must be visible in the picture. If May is one of five weak months, the sentence is wrong. And "since" is not "because of". For a page that changes each day, let the title calculate itself: "Up 4 percent on last week", with "down" if it falls. A quick test for a talk: read only the titles of all slides, one after the other. Do they tell the story? If not, some slides have no message.
% A newspaper headline, not "Text about a football match".
! A message the picture does not show.
? And if it changes daily? || Then let the title calculate itself: "Up 4 percent on last week".
@ Which title helps most? | "Lima overtook Paris in June" | "Chart 3" | "Data" | "Sales overview 2026" || One knows what to look at.
@ You read only the titles of your slides: "Data", "Method", "Results". What is missing? | The messages | The colours | The dates | More slides || They name drawers and not what is in them.
=== bx-grey | Make the rest quiet | 3 | visual hierarchy, highlight, decluttering
> Everything grey, one thing in colour. Take away frames, grid, legend where a name at the line will do.
& bars: Rome 31 | Oslo 29 | Lima 58 | Bonn 27
Four cities, and you talk about Lima. If all have their own colour, the eye does not know where to go, and the reader looks back and forth between lines and legend. Make three grey and one blue, write the names at the ends, and delete the legend. Then frames, thick grid lines and backgrounds go. Take each thing away, look, and put it back only if you miss it. Colour should mean something: the same city has the same colour on all pages. Red means danger for many people, so do not use it for a city. And a single coloured bar among grey ones says more than any arrow.
% In a quiet room one hears a whisper.
! Eight colours because the tool offers them.
? What may stay? || What one would miss. Take it away, look, put it back if needed.
@ Which line should have colour? | The one you talk about | All | None | The longest || The eye goes there.
@ Lima is blue on page 1 and orange on page 2. What is the problem? | Readers think it is something else | Orange is ugly | Nothing | Too few colours || A colour belongs to a thing on all pages.
=== bx-firstscreen | Five seconds: what does the page say? | 3 | dashboard layout, visual hierarchy
> Top left the most important number, then how it moved, then the reasons. The rest behind a click.
& stack: details on click | reasons: three charts | how it moves: one line | the number with its goal
In five seconds people see one or two things. So put the most important number top left, large, with its goal. Below it a line: how does it move? Beside it at most three charts with the reasons. All details wait behind a click. Test it like this: show the page to somebody for five seconds, close it and ask "What did you see?" If she says "many boxes", tidy up. 30 tiles of the same size say "everything is equally important", which means nothing is. Ask which tile nobody would miss, and begin there. On a phone, only the first number and its line stay visible.
% A shop window, not the store room.
! 30 tiles of the same size.
? How do I test it? || Show it for five seconds, take it away, ask: "What did you see?"
@ What belongs at the top left? | The most important number | The logo | A filter | The date of printing || There the eye begins.
@ The boss says: "Many boxes." What do you do? | Leave one number, one line, three reasons | Add colours | Make the boxes smaller | Explain it longer || The page has to speak by itself.
=== bx-filtersafe | Filters that nobody forgets | 3 | slicers, defaults, state
> Show clearly what is filtered. A wise beginning. A button "back to start".
& flow: opened > good beginning > chosen filters visible > back with one click
Two people quote 410 and 380 from the same page. Both are right: one had set "without returns". So the set filters must be visible at the top, in words: "May 2026, all shops, without returns". At the first opening everybody should see the same sensible beginning, for example the last full month. A button "back to start" saves many questions. Hidden filters on single tiles are the worst: page 3 shows only Germany and nobody knows. When you send a link or a picture, the filters should travel along. And limit the choice. Ten filters with 40 values each are more ways than anybody can test, and most show an empty page.
% Sunglasses on your nose: you forget that you wear them.
! A hidden filter "only Germany" on page 3.
? Which beginning is good? || Last full month, all shops. So that everybody sees the same at first.
@ Two people quote two numbers from one page. First question? | Which filters are set? | Who is right? | Which screen? | Which font? || Mostly it is that.
@ Somebody sends you a screenshot with a strange number. What must be on it? | The set filters | The logo | The author's photo | The battery || Otherwise you cannot find the same number again.
=== bx-freshness | How old is this number? | 3 | data freshness, trust, timestamps
> Write on every page: "Data until yesterday, 23:59, loaded at 6:10." And a warning when it did not arrive.
& vs: Without ; "looks low today" | With ; "today is only until 9 o'clock"
It is 10 in the morning, and sales are "down 80 percent". Nobody has done anything wrong, the day has only just begun. So never draw the running day like a full one. Leave it out, or compare with the same hour last week. Write on each page: "Data until yesterday 23:59, loaded today at 6:10". If the load failed, the page must say so in red, or people decide with old numbers and do not know it. A small check is enough: is the newest row older than expected? If different numbers have different ages, for example sales daily and costs monthly, write it at each of them.
% The date on the milk.
! Showing the running day like a full one: each morning sales collapse.
? What do I do with today? || Leave it out, or compare with the same hour of last week.
@ At 10 o'clock sales are 80 percent down. What is it? | The day is not over | A crisis | A theft | A strike || Compare the same hour.
@ The page looks fine, but the data are three days old. What was missing? | A visible date and a warning | A new design | More data | A second page || Old numbers look just like new ones.
=== bx-reconcile | Why does finance have another number? | 3 | reconciliation, definitions
> Find three causes one by one: other definition, other day, other rows. Then write the bridge.
& bars: yours 1000 | returns -60 | tax -190 | later orders 12 | finance 762
~~~
bridge = [("ours", 1000), ("returns", -60), ("tax", -190), ("booked later", 12)]
print(sum(v for _, v in bridge))
~~~
You say 1,000, finance says 762. Do not argue, build a bridge. Start at 1,000. Returns: minus 60. Tax: minus 190. Orders booked in the next month: plus 12. That is 762, and the case is closed. Look for causes in this order: definition (with or without tax?), time (order date or payment date?), rows (test orders, other currency, doubles?). Known percentages betray themselves: 19 or 20 percent smells of tax. If a rest of 0.1 percent is left, write it down and stop. At the end agree which number is shown where, and write it on the card of the number. Otherwise you build the same bridge every month.
% Two bills for one dinner: with and without drinks.
! Changing your number until it fits.
? What helps for ever? || One written definition per number, with a name next to it.
@ Two numbers differ by exactly 19 percent. First idea? | Tax | Chance | Broken disk | Holidays || Many differences have a face.
@ Your number is always 3 days "ahead" of theirs. What do you suspect? | Another date is used, for example payment | Tax | Doubles | A slow computer || Order day and payday lie some days apart.
=== bx-adhoc | "Can you quickly ...?" | 3 | ad hoc requests, prioritisation
> Ask for the decision, the date and how exact. Then: five minutes, or into the list, or "here you can see it yourself".
& tree: Request > exists already: link ; Request > decision soon: do it ; Request > only curious: list
"Can you quickly give me the numbers for 40 countries?" Three questions before you start: What do you decide with it? By when? Is rough enough? Often the answer is: "For the talk at three, I only need the largest three." That takes five minutes instead of a day. If the report already exists, send the link and show how to use it. If nobody decides anything, it goes on the list. Save each query with a name and date. When the same question comes for the third time, build a report. And say kindly what you put aside for it: "Then the forecast will be ready on Friday."
% A cook does not cook a new dish for each guest.
! Saying yes to everything. Then the important things are never ready.
? What do I save from it? || The query. The third time it becomes a report.
@ "Quickly the numbers for 40 countries." What do you ask? | What is it for, and is rough enough? | Nothing | Why me? | Which font? || Often three countries are enough.
@ The same question comes for the third time. What do you do? | Build a small report from it | Refuse | Answer more slowly | Do it by hand again || After that people help themselves.
=== bx-selfserve | Letting people ask for themselves | 3 | self-service analytics, governance
> A clean table, clear names, three examples and an hour of practice. Not 400 raw tables and good luck.
& flow: clean table > names one understands > examples > practice > questions welcome
You give people access to 400 raw tables. After a month there are nine versions of "sales". Better: three clean tables with names one understands. "is_regular_customer" instead of "cst_flg_2". A sentence for each column. Three finished examples that one can copy and change. An hour of practice with their own question. Then most of them find their way, and your list of small requests gets shorter. The definitions of the most important numbers stay with the team and are built in, so nobody has to invent them anew. Offer an open hour each week. The questions you hear there tell you which name is still unclear.
% A salad bar, not the vegetable field.
! Everybody builds his own "sales". Soon there are nine.
? What stays in the hands of the team? || The definitions of the ten most important numbers.
@ What makes it work? | Few well-kept tables | All tables open | More licences | A mail || People find their way.
@ Which column name helps most? | first_order_date | fod | date1 | x_dt_f || It says what is in it without a manual.
=== bx-usage | Who looks at it at all? | 3 | usage analytics, retiring reports
> Count openings per report. No one for 60 days: ask, archive, delete.
& bars: sales 410 | stock 160 | project X 3 | old test 0
Every tool counts who opens what. Look at it once a quarter. 340 reports, and 22 of them make up nearly all visits. The others cost money each night, and they also contradict each other. For a report nobody has opened in 60 days: ask the owner, hide it for a month, then delete it. Some are only needed once a year, for example for the tax. So ask first. Those that are used every day deserve your care. Make them quick, repair unclear names, and watch that the data arrive. And look at who does not come: if the team it was built for never opens it, talk to them.
% Clothes one has not worn for a year.
! Being afraid to delete. Hide it for a month: does anybody shout?
? What do I do with those used often? || Make them quicker, clearer and safe against faults.
@ A report has had no visitor for 60 days. What do you do? | Ask, then archive | Make it prettier | Copy it | Add pages || Nobody misses it.
@ A report has two visitors a year, both in January. What could it be? | A yearly report that is really needed | Rubbish for sure | A mistake | A popular one || Ask before you delete.
=== bx-insight | From a number to a sentence that helps | 3 | insight, so what, recommendation
> What? So what? Now what? "Returns are up by a third. It is size M of the blue shirt. Take it off sale and measure it."
& flow: what > why does it matter > what do we do
"Returns are up by 33 percent" is a fact. So what? "That costs 9,000 dollars a month, and it is nearly only size M of the blue shirt." Now what? "Stop selling it, measure it, and look again in two weeks." Three sentences, and somebody can act. The first is what tools give you by themselves. The second and third are your work. Say how sure you are: "certain" for the count, "likely" for the reason, "a guess" for what comes next. If you have ten findings, choose the one that changes a decision and put the rest into a list. A finding without a next step is only interesting.
% The doctor does not stop at "38.9".
! "Sales rose in May and fell in June." Everybody can see that.
? How sure must I be? || Say it: sure, likely, a guess. And what would make you surer.
@ What is missing? "Returns are up by 33 percent." | Why it matters and what to do | More decimals | A chart | A greeting || So what? Now what?
@ "Customers from Oslo open our mails more often." Which question is still open? | So what, and now what? | How many letters has Oslo? | Which colour? | Who is Oslo? || Nobody knows yet what to do with it.
=== bx-exec | One minute with the boss | 3 | executive summary, pyramid principle
> Answer first, three reasons, what you need. Details only when asked.
& stack: details in the drawer | what I need from you | three reasons | the answer
You meet the boss in the lift. "How is it going with the returns?" The wrong start: "So, first I loaded the data ..." The right one: "They are up by a third, and it is one shirt." Then the reasons: size M runs small, customers write it, it began in March. Then what you need: "May I stop selling it until Friday?" That is 30 seconds. The method, the tables and the doubts wait in your bag. If you do not know something, say: "We do not know that yet. It would take two days." This sounds surer than a long detour. Practise the first sentence aloud, with at most 15 words.
% A newspaper: the headline tells you how it ended.
! Beginning with the method: "First I loaded the data ..."
? What if the answer is "we do not know"? || Say so, and what it would cost to know.
@ What do you say first? | The answer | How you did it | Who helped | The history || The minute is short.
@ What belongs in the first sentence? | The answer | The data source | Thanks | The history || Whoever is called away then knows the most important thing.
=== bx-causalclaim | "Since the new page, sales are up" | 3 | correlation, before after, language
> Before you say "because": What else changed? Did others rise as well? Would it have come anyway?
& tree: up since May > new page? ; up since May > season? ; up since May > advertising?
In May the new page came, and sales went up. Before you write "because", ask three questions. What else changed in May? Perhaps an advert or the warm weather. Did others rise as well, for example the country without the new page? Would it have come anyway, because it always rises in May? In the example shops with and without the new page rose equally. So the page was probably not the reason. Honest words are "since", "at the same time" and "we suspect". If the decision is large, plan a test next time: half of the visitors get the new page, drawn by chance. Then you may say "because".
% The cock crows, and the sun rises.
! "Led to" in the title, though it was only at the same time.
? What may I say? || "Since the change", "at the same time", and "to know it, we would need a test".
@ Both shops with and without the new page rose equally. What follows? | The page was probably not the cause | It was | It harmed | Nothing at all || The others rose without it.
@ What would show best that the page was the reason? | A test with groups drawn by chance | A second chart | A longer time | The boss believes it || Then both groups differ only in the page.
=== bx-privacydash | The one person in the department | 3 | small cells, privacy in reports
> "Average salary, women, Bonn: 1 person." Now everybody knows it. Hide groups under 5 or 10.
& grid: team ; people ; shown | A ; 42 ; yes | B ; 3 ; no
~~~
T = {"A": (42, 61), "B": (3, 90)}
print({k: (v if n >= 5 else "fewer than 5") for k, (n, v) in T.items()})
~~~
"Average salary, women, Bonn: 72,000 (1 person)." Everybody knows who it is. So groups under 5 are not shown. But if the total and all other groups are visible, the hidden one can be calculated. So hide a second group too. Filters make it worse: "women", "Bonn", "older than 60" soon leave one person. The rule must hold after each click, not only at the start. In the example team B with 3 people shows "fewer than 5". Even a group of 6 tells a lot if all six earn the same. For health or salaries, ask the person responsible for data protection before you build it.
% A mask is no use when there is only one person in the room.
! Total minus all others: the hidden one can be calculated. Hide a second one as well.
? What about filters? || They make small groups out of large ones. The rule must hold after each filter.
@ Group of 2, average shown. What does each of the two know? | The salary of the other | Nothing | Only his own | The total of all || Average times 2 minus his own.
@ Five of six teams are shown, and also the total. What about the hidden one? | It can be calculated | It is safe | It is empty | It is the largest || Total minus the others.
=== bx-perf-visual | A page that opens in two seconds | 3 | dashboard performance, aggregation
> Fewer tiles, sums prepared beforehand, no million dots. Every tile is a question to the database.
& bars: 24 tiles 14 | 8 tiles 5 | 8 tiles, prepared sums 1.5
Each tile sends a question to the database. 24 tiles are 24 questions, and the page needs 14 seconds. With 8 tiles it is 5. If the monthly sums are calculated at night, 1.5. For "sales per month and shop" you need 12 times 90 = 1,080 rows and not 40 million. Nobody can see a million dots either, so show a sample or count them in cells. Find the slowest tile with the recorder of your tool, because often one of them takes half of the time. Watch out for columns with very many different values, such as exact times. Round them to the day. People close a page after a few seconds and do not come back.
% A menu with eight dishes comes to the table faster.
! Loading single rows, although only monthly sums are shown.
? How do I find the slow one? || The performance recorder of the tool shows seconds per tile.
@ You show sales per month. What do you load? | Sums per month | All receipts | All customers | Photos || That is 12 rows instead of 40 million.
@ 40 million rows per second-exact time, and you show days. What helps? | Round to the day and sum up at night | More colours | A larger screen | More tiles || The chart needs only one row per day.
=== bx-doc-metric | A visiting card for each number | 3 | metric definition, data dictionary
> Name, sentence, formula, what does not count, source, person. Six lines, and half of all quarrels are gone.
& grid: line ; example | name ; active customer | sentence ; bought in the last 90 days | not counted ; test accounts | person ; Mia
Two people argue for an hour whether there are 8,000 or 11,000 active customers. Both are right: one counts 90 days, the other a year. A card with six lines ends it. Name: active customer. Sentence: bought something in the last 90 days. Formula: number of different customer ids. Not counted: test accounts, staff, cancelled orders. Source: table orders, loaded at 6. Person: Mei. The fourth line is forgotten most and causes most trouble. Put the card behind a small "i" beside the number. If the definition changes, write the date and keep the old number for a while, so that nobody is frightened by the jump.
% The label on a medicine bottle.
! "Everybody knows what that means."
? Where does it stand? || Where the number is shown: a small i beside it.
@ What is forgotten most often? | What does not count | The name | The colour | The size || There the quarrel begins.
@ Two numbers for "active customers" differ. What do you compare first? | The definitions | The colours | The computers | The people || Most differences sit in one line of the card.
=== bx-sizing | How large is the prize? | 3 | opportunity sizing, back-of-the-envelope
> How many people, how often, how much each, how much of it can we really get? Rough, in five minutes, before three months of work.
& flow: 40,000 orders > 5 percent break off > half can be saved > 30 dollars each > 30,000 a month
~~~
print(40_000 * .05 * .5 * 30)
~~~
Somebody wants to win back people who break off their order. Before three months of work, take five minutes. 40,000 orders a month, 5 percent break off: 2,000. How many can we really win back? Half would be very good: 1,000. Each brings 30 dollars: 30,000 a month. Now compare with the cost: 3 people for 3 months are perhaps 90,000. After three months it has paid off. Then calculate a bad case: if only 10 percent can be won back, it is 6,000 a month, and it takes over a year. The third number, how much we can get, is nearly always guessed too high. So test it on a small scale first.
% Asking what the fish weighs before buying the big boat.
! Taking the best case everywhere.
? What do I compare it with? || With what it costs: 3 people, 3 months.
@ Which number is most often too high? | How much of it we can get | Number of orders | The price | The month || Half would already be a lot.
@ Which number do you test first with a small trial? | How many can really be won back | The number of orders | The wage | The number of months || It is the least certain and changes the result most.
=== bx-prio | What first? Effect and effort | 3 | prioritisation, RICE, impact effort
> Two axes: what does it bring, what does it cost? Begin at the top left. Say aloud what you will not do.
& grid: idea ; brings ; costs ; first? | clear button ; 8 ; 1 ; yes | new app ; 9 ; 40 ; later | dark mode ; 2 ; 3 ; no
~~~
I = {"button": (8, 1), "app": (9, 40), "dark mode": (2, 3)}
print(sorted(I, key=lambda k: -I[k][0] / I[k][1]))
~~~
Three ideas. The clear button brings 8 and costs 1 day. The app brings 9 and costs 40. Dark mode brings 2 and costs 3. Divide: 8, 0.23 and 0.67. So the button first, then dark mode, and the app at the end. The numbers are guesses, and that does not matter. What matters is that you guess together and talk about it. Large things such as the app never win like this, so cut off a slice: only the order page for phones, 5 days, brings 5. Suddenly it is second. Say aloud what will not be done. Otherwise it is expected silently, and somebody is disappointed in March.
% Fruit: first what hangs low and is ripe.
! Whoever shouts loudest comes first.
? And the large things? || Cut off a slice that already helps.
@ Brings 6, costs 2, or brings 9, costs 9. What first? | The first | The second | Both | None || 3 per unit against 1.
@ An important large project never gets to the top. What do you do? | Cut off a small useful slice | Wait | Guess higher numbers | Delete it || The slice brings something soon and costs little.
=== bx-interview-users | Watch people use it | 3 | user testing, observation
> "Please find out how Lima did in May." Then be silent. Five people show most of the problems.
& flow: task > be silent > note where they stop > repair > five more
You built the page, so you know where everything is. Give somebody a task: "Please find out how Lima did in May." Then say nothing, even if it hurts. She looks at the chart, clicks on the title, nothing happens, she frowns. That is gold. If you help now, you never learn it. Ask her to think aloud. Afterwards ask: "What did you expect when you clicked there?" After five people you have seen most of the problems, because the large ones hit nearly everybody. Repair the three worst and watch five more. Never ask "Do you like it?". People are polite.
% Watching guests looking for the light switch.
! Helping. "You just have to click up there ..."
? What do I ask afterwards? || "What did you expect when you clicked there?"
@ What do you do while the person searches? | Be silent and write down | Point | Explain | Apologise || That is where the problem is.
@ She searches for the filter for 20 seconds. What do you say? | Nothing, and write it down | "Up there on the right" | "Everybody finds it" | "Sorry" || That is exactly the place that needs repair.
=== bx-newfeature | Nobody uses the new thing | 3 | adoption, activation, diagnosis
> Four doors: did they see it, understand it, try it, come back? Count the people at each one.
& bars: saw it 60 | clicked 12 | used it once 9 | again 2
60 people saw the new thing, 12 clicked, 9 tried it, 2 came back. The first loss is large, but many never needed it. The last one says more: people tried it and did not need it again. A larger button would only send more people to something that does not help. So talk to some of the 7 who stayed away. If 50 had seen it and only 3 had clicked, the name or the place would be the question. Say beforehand what "come back" means, for example a second time within 14 days. A thing for the yearly tax is used once a year, and that is fine.
% A new cafe: does nobody pass, does nobody enter, or does nobody return?
! Making the button larger when nobody comes back a second time.
? Which door is worst? || The last one. There the thing itself does not help.
@ 60 saw it, 12 clicked, 9 tried, 2 came back. Where is the main question? | Why nobody returns | The colour | The name | The server || They tried it and did not need it again.
@ 200 saw it, 150 clicked, 10 finished the first step. Where do you look? | At the first step, it seems too hard | At the colour of the button | At the name | At the price of the app || Interest is there, but using it fails.
=== bx-pricing | What happens if the price goes up? | 3 | price elasticity, margin
> 10 percent dearer, 5 percent fewer buyers: more money. 10 percent dearer, 20 percent fewer: less. Try it, do not guess.
& plot: price; profit | profit: 8,360 12,840 16,1000 20,840 24,360
~~~
for p in (10, 11, 12, 13):
    n = 200 - 10 * (p - 6)
    print(p, "sold", n, "sales", p * n, "profit", (p - 6) * n)
~~~
A cup costs you 6. At 10 you sell 160 and earn 640. At 12 you sell 140 and earn 840. At 16 only 100 people buy, but you earn 1,000. At 20 it is 840 again. So the best price here is 16, although sales would be highest at 13. Many people look at sales and stop too early. You do not know the curve beforehand, and asking "what would you pay?" gives nice words. Try it: two similar towns, two prices, four weeks. Watch what comes later too: do the customers return? And secret different prices for the same thing make people angry when they find out.
% Salt in soup: more is better, up to a point.
! Looking at sales. The goods cost something, too.
? How does one find out? || Two similar towns, two prices, four weeks. And tell nobody he paid more than his neighbour without a reason.
@ Price +10 percent, amount -5 percent. Sales? | About +4.5 percent | +10 | -5 | +15 || 1.1 x 0.95.
@ Cost 6, price 16, 100 sold. What is the profit? | 1,000 | 1,600 | 600 | 100 || 10 per cup times 100.
=== bx-retentionmath | A leaking bucket: churn and lifetime | 3 | churn, customer lifetime, LTV
> 5 percent leave each month: on average they stay 20 months. Halving the leak doubles the time.
& plot: percent leaving a month; months they stay | stay: 2,50 5,20 10,10 20,5
~~~
for c in (0.10, 0.05, 0.025):
    print(c, "stay", 1 / c, "months, bring", round(12 / c), "at 12 a month")
~~~
Water runs in at the top and out through a hole. If 5 of 100 leave each month, people stay 1 / 0.05 = 20 months on average, and at 12 dollars a month each brings 240. If you make the hole half as large, it is 40 months and 480 dollars. New customers do not change that. With 50 new ones a month and 5 percent leaving, the number stops growing at 1,000, because then 50 leave as well. So look for the hole before you open the tap further. Most leave in the first weeks, so help there first. Winning somebody for 200 who brings 120 is a loss on each.
% Before pouring more water: close the hole.
! Paying 200 dollars to win a customer who brings 120.
? Does everybody leave equally? || No, most in the first weeks. Look at the curve.
@ 4 percent leave a month. How long do they stay on average? | 25 months | 4 | 96 | 12 || 1 / 0.04.
@ 30 new ones a month, 3 percent leave. Where does the number level off? | 1,000 | 90 | 300 | 10,000 || 30 divided by 0.03.
=== bx-northstar | One star for all | 3 | north star metric, alignment
> One number that rises when customers really have a benefit. Not clicks, not registrations.
& hub: Nights spent > good offers, trust, easy booking
A firm for holiday flats could count clicks, registrations or money. It counts nights spent, because a night only happens if the guest found something and the host was content. For a language app, "lessons finished per learner and week" fits. "Downloads" would not: many download and never learn. Money comes afterwards. Test your star with three questions. Does everybody understand it? Can each team do something for it? Could one cheat? If one can, put a guard beside it. For your own learning a good star could be "problems solved without help per week", and not "hours at the desk".
% Sailors look at the same star from different ships.
! Money as the star. It comes afterwards.
? What makes it good? || Everybody understands it, everybody can do something, it cannot easily be cheated.
@ Which fits a language app? | Lessons finished per week and learner | Downloads | Colours | Employees || There somebody learns.
@ Which one is the best star for a library? | Books borrowed per member | Number of shelves | Cards issued | Visits to the web page || A borrowed book is the benefit people come for.
=== bx-surveytrap | What people say, and what they do | 3 | survey bias, stated versus revealed
> "Would you use it?" Everybody says yes. Ask: "When did you last ...?" And count what they do.
& vs: Say ; 80 percent would pay | Do ; 3 percent pay
"Would you use this app?" 80 of 100 say yes. Three months later 3 pay. Nobody lied. People like to be kind, and they do not know their future well. So ask about the past: "When did you last look for a recipe? What did you do?" That happened or it did not. One question at a time: "Is it quick and easy?" are two. Do not point to the answer: "How do you find our great new menu?" And think of those who are not there: customers who left would tell you the most. If you can count what people do, count. Use questions for the why.
% Everybody eats healthily. In surveys.
! Asking only customers who are still there.
? Which question is good? || About the past, one thing at a time, without pointing to the answer.
@ Which question is best? | "How often did you cook last week?" | "Do you like cooking?" | "You cook often, don't you?" | "Would you cook more?" || A fact from the past.
@ "Do you like our fast app?" How do you ask better? | "How long did it take you to order last time?" | "It is fast, isn't it?" | "Do you like us?" | "Yes or no?" || One thing, in the past, without a hint.
=== bx-tooltip2 | Words in the chart: labels that help | 3 | labels, units, number format
> Units, thousands with commas, no needless decimals, names at the line. 1.2 million instead of 1,234,567.89.
& vs: Hard ; 1234567.891 | Easy ; 1.2 million
~~~
def short(n):
    for v, s in ((1e9, " billion"), (1e6, " million"), (1e3, "k")):
        if abs(n) >= v: return f"{n / v:.1f}".rstrip("0").rstrip(".") + s
    return f"{n:g}"
print([short(x) for x in (1234567.89, 45000, 312)])
~~~
"1234567.891" makes the eye count digits. "1.2 million" is understood at once. The exact number may appear when the mouse is over it. Put the unit into the title or beside the number, and use as many digits as the decision needs, mostly two or three. The old trap: from 40 to 44 percent. That is 4 percentage points, or 10 percent more. If you write "plus 4 percent", half of the readers understand it wrongly. And dates: 03/04 is March in the USA and April in Europe, so write 4 Mar. Small groups of digits belong together, so 45,000 and not 45000.
% Handwriting for the reader, not for the writer.
! Percent or percentage points? From 10 to 12 is 2 points, or 20 percent.
? How exact? || As exact as the decision needs.
@ From 40 to 44 percent. What is right? | 4 percentage points | 4 percent | 44 percent more | 10 points || In percent it would be 10.
@ The share climbs from 20 to 25 percent. How many percent more is that? | 25 percent, or 5 points | 5 percent | 125 percent | 20 percent || 5 of 20 is a quarter.
=== bx-bimodelcheck | Five looks before you release a report | 3 | report QA, checklist
> One known number right? Filter to one day right? Empty month? Other person's rights? On the phone?
& grid: look ; ok? | sum equals finance ; yes | one day by hand ; yes | month without data ; yes | rights as a guest ; yes | small screen ; no
Your report runs and looks good. Now take ten minutes to break it. Take one small day and count by hand: 7 orders, 212 dollars. Does the report say the same? Compare a yearly sum with finance. Choose a month without data: does it show 0, an error or the old number? Log in as somebody with few rights: does he see salaries? Open it on a phone. The day by hand finds most mistakes, because doubles and wrong filters show at once. Let somebody else do it, since you look past your own mistakes. Then write the list down. Next time it takes five minutes.
% The pilot walks once around the plane.
! Trying only what you built it for.
? Who does it? || Somebody else. You look past your own mistakes.
@ Which test finds most? | One day counted by hand | The colours | The name | The logo || There the logic breaks.
@ Why a small day and not a large one? | You can count it by hand | It is quicker to load | It has no mistakes | Large days are secret || 7 orders can be checked, 7,000 cannot.
=== bx-varcomp | Was it price or amount? | 3 | price volume mix, variance analysis
> Sales rose by 260. Hold one thing still at a time: how much from more pieces, how much from a higher price?
& bars: last year 1000 | more pieces 100 | higher price 160 | this year 1260
~~~
q0, p0, q1, p1 = 100, 10, 110, 11.4545
print(
    "amount:",
    (q1 - q0) * p0,
    " price:",
    round((p1 - p0) * q1),
    " total:",
    round(q1 * p1 - q0 * p0),
)
~~~
Last year 100 pieces at 10 dollars, 1,000. This year 110 at 11.45, 1,260. Where do the 260 come from? Hold the price still: 10 more pieces at 10 dollars are 100. Now the price: 110 pieces, each 1.45 dearer, are 160. Together 260, and nothing is left over. If you turned the order round, the split would be a bit different, because both work together. Choose one order and always use it. With several products a third part comes in: people buy more of the dear kind. The mean price climbs then, although no price tag has changed. This is called mix.
% The bath is fuller: more water, or somebody in it?
! Forgetting the mixture: suddenly more people buy the dear kind, without any price change.
? Is the split unique? || No, it depends on the order. Choose one and keep to it.
@ Pieces the same, price +5 percent. What explains the rise? | Only the price | Only the amount | Both | Neither || Nothing else moved.
@ No price has changed, but the mean price climbs. Why? | More people buy the dear kind | A mistake | Inflation | Fewer days || The mixture has moved.
=== bx-whatif | What if? A slider in the report | 3 | what-if parameters, scenario
> Instead of one forecast three: careful, likely, hopeful. Or a slider for the assumption that matters most.
& plot: month; money | hopeful: 0,100 6,150 | likely: 0,100 6,127 | careful: 0,100 6,94
~~~
for name, g in (("careful", -0.01), ("likely", 0.04), ("hopeful", 0.07)):
    print(name, round(100 * (1 + g) ** 6))
~~~
"In half a year we have 127." This sounds sure and is not. With minus 1 percent a month it is 94, with plus 4 it is 127, with plus 7 it is 150. If you show three lines, everybody sees at once how much depends on one assumption. Find out which one that is: change each by 10 percent and look at the end. The one that moves it most gets a slider, the others stay fixed. Say what "careful" means in words: "if the new shop opens three months late". And ask what one would do in the bad case. Then the picture leads to a decision instead of a discussion about digits.
% Packing for sun, clouds and rain.
! Twelve sliders. Nobody knows any more what they are looking at.
? Which assumption deserves it? || The one which, changed by 10 percent, changes the result most.
@ How many scenarios does one show? | Three | One | Twenty | None || Low, likely, high.
@ Twelve sliders in a report. What is the trouble? | Nobody knows any more what moves the result | It is too quick | Sliders are forbidden | The lines are too thin || Keep the one or two that matter most.
=== bx-anomalyflag | Tell me when something is odd | 3 | alerting in BI, control limits
> Nobody looks at 60 numbers daily. Let the machine look: outside the normal range for that weekday, send a line.
& plot: day; orders | orders: 1,100 2,104 3,98 4,101 5,62 6,103 | lower limit: 1,85 6,85
~~~
from statistics import mean, stdev

mon = [100, 104, 98, 101, 99]
now = 62
m, s = mean(mon), stdev(mon)
print("alarm" if abs(now - m) > 3 * s else "calm", round(m), round(m - 3 * s))
~~~
The last five Mondays had 100, 104, 98, 101 and 99 orders. Mean 100, spread 2.3. Three spreads below that is 93. Today there are 62, so a line is sent: "Monday, 62 orders, usual is 93 to 107". Compare Mondays with Mondays, or each Sunday gives an alarm. Five values are few, so take 8 to 12 weeks if you have them, and the median, so that an old accident does not spoil the limit. Put holidays into the calendar. If more than one of ten alarms is false, people stop reading them. And write what to look at first: "Did the data arrive?" Often this is all.
% A smoke detector instead of a night watchman with 60 rooms.
! Comparing Sunday with Saturday.
? And holidays? || Put them into the calendar table, or each year brings a false alarm.
@ What do you compare this Monday with? | Earlier Mondays | Yesterday | The yearly mean | The goal || Same kind of day.
@ The alarm rings: 0 orders since midnight. What do you check first? | Whether the data have arrived | The prices | The competitors | The weather || No data looks just like no orders.
=== bx-mapsense | Not everything with a place needs a map | 3 | map charts, normalisation
> A map shows where. If the question is "who has most?", bars are better. Large empty countries shout, small ones vanish.
& vs: Where do floods happen? ; map | Which region sells most? ; bars
A map answers "where". Floods along a river, shops near a motorway, a gap in the network: there you need it. "Which of our 30 regions sells most?" is a question about order, and sorted bars answer it at a glance. On a map, large empty regions shout, and Berlin is a dot. If it must be a map, take rates per 1,000 people, five steps from light to dark, and put the sorted list beside it. A hexagon map gives each region the same size. Also ask whether the reader knows the map at all. In a foreign country, few people can find a region by its shape.
% A town map does not tell you who is richest.
! Counting totals. It always shows where many people live.
? What helps if it must be one? || Per 1,000 people, light to dark, and a sorted list beside it.
@ "Which of our 30 regions is worst?" What do you draw? | Sorted bars | A coloured map | A globe | A pie || Order is the question.
@ The question is "Is there a gap in our network of shops?" What fits? | A map | Sorted bars | A line | A pie || A gap is something about places.
=== bx-career-case | A case in 20 minutes: a way through | 3 | case interview, structure
> Ask back, say your plan aloud, take it apart, look at the largest part, end with a suggestion and a doubt.
& flow: ask back > plan > tree > largest part > numbers > suggestion + doubt
"Orders are down 10 percent. Go!" First two questions: since when, and everywhere or in one place? "Since Tuesday, only on phones." Now you say your plan aloud: "I take orders apart into visitors, share who order, and so on." Draw the tree. The largest part is the share on phones. "Did something change on Tuesday?" "A new version of the app." So you suggest: go back to the old version for half of the users and compare. And a doubt: "If it is not that, I would look at paying." In such a talk nobody wants the right number. They want to see how you think, so think aloud.
% Climbing: first look at the wall, then the first grip.
! Calculating at once, in silence.
? What if I do not know a number? || Say an assumption and why it is plausible. Go on.
@ "Orders are down 10 percent. Go!" First sentence? | "Since when, and everywhere or in one place?" | "It is the price." | "I need Python." | "10 percent is little." || First find out where.
@ You do not know how many people live in the city. What do you do? | Say an assumption and why | Be silent | Give up | Say a number without a reason || "About two million, similar to Houston. Is that fine?"
=== bx-agile | Agile in five minutes: small steps, often shown | 3 | agile, iteration, feedback
> Do not plan a year. Build something small, show it after two weeks, learn, go on.
& cycle: plan a little > build > show > learn
A team plans a large report for a year. After twelve months it is finished, and the customer says: "We needed something else." Another team shows after two weeks a page with one number. The customer says: "Good, but per shop." After four weeks it is there. So mistakes stay small. In data work the end is often unknown: does the data even contain the answer? So put a limit on time instead of a promise: "Three days, then we know whether it is worth it." The goal stays fixed, the way may change. If the goal changes every week as well, this is not agile but confusion.
% Salt a soup: a little, taste, a little more.
! “We are agile” as an excuse for having no goal. The way may change, the goal should be known.
? Does it fit data work? || Partly. Research has unknown ends. Put a limit on time: “three days, then we know more”.
@ What does the customer see after two weeks? | Something small that works | A plan with 60 pages | Nothing | The whole system || Only what one can touch gives real feedback.
@ You do not know if a forecast is possible at all. What do you agree on? | A few days of trying, then decide | A finished model in a month | Nothing | A year || Time is fixed, the result is open.
=== bx-scrum | Scrum: the words you hear in the first week | 3 | scrum, sprint, daily, backlog, retro
> Backlog: the list. Sprint: two weeks. Daily: 15 minutes in the morning. Review: show it. Retro: what do we do better?
& flow: backlog > planning > sprint, 2 weeks > review > retro > again
The backlog is a list of everything one could do, with the most important on top. At the start of a sprint the team takes as much as fits into two weeks. Each morning there are 15 minutes standing up: finished, today, what blocks me. At the end the team shows what works (review) and talks about how it worked together (retro). The daily is no report to the boss. "The access to the database has been missing since Monday" is the most useful sentence in it, because somebody can help at once. If something urgent comes in the middle, something else has to go out. If this happens all the time, Kanban fits better.
% A football team: training plan, match, talking about it afterwards.
! The daily as a report to the boss. It is there for the team: what blocks me, who can help?
? What do I say in the daily? || What I finished, what comes today, what stops me. Three sentences.
@ Where do you say “The database access is still missing”? | In the daily, as a blocker | After four weeks | In the retro only | Nowhere || The sooner it is said, the sooner somebody helps.
@ Something urgent comes in the middle of a sprint. What is fair? | Something of the same size goes out | Everybody works at night | It is ignored | The sprint is doubled || Two weeks do not get longer.
=== bx-kanban | Kanban and Jira: a board that shows what is stuck | 4 | kanban, jira, work in progress, tickets
> Three columns: to do, doing, done. The trick is a limit on the middle one: at most three at once.
& grid: To do ; Doing (max 3) ; Done | churn model ; shop report ; access | price test ; clean dates ; first chart
~~~
for wip in (2, 5, 10):
    print(wip, "things at once, 1 finished a day: each takes", wip, "days")
~~~
If you finish one thing a day and have two on the table, each is done after two days. With ten on the table each needs ten days. You do not work more slowly, but everything waits. That is why the middle column has a limit, for example three. If it is full, nobody begins something new. You help to finish something. So you see where it is stuck: four cards wait for "access", and now it is worth talking about access. A good card says who wants what, why, and how one sees that it is finished. "Churn model" is no card. "List of 200 customers for Mei by Friday" is one.
% A kitchen with four hobs. Whoever puts on ten pots burns eight.
! Starting something new because the old thing is stuck. Then two are stuck.
? What stands on a good ticket? || Who wants what, why, and how one sees that it is finished.
@ Ten things are begun, none finished. What do you do? | Finish one before a new one begins | Begin an eleventh | Make a new column | Work at night || Fewer at once means each one is done sooner.
@ 12 things are begun and you finish 2 a day. How long does each take on average? | 6 days | 12 days | 2 days | 24 days || Things in work divided by things finished per day.
=== bx-estimatework | “How long will it take?” An honest answer | 4 | estimation, uncertainty, story points
> Give a span, say what it depends on, and offer a first piece soon. “Two to five days. By Wednesday I know which.”
& bars: best case 2 | likely 3 | with surprises 7
~~~
b, l, w = 2, 3, 7
print(
    "expected:", round((b + 4 * l + w) / 6, 1), "days, but say: 2 to 7, most likely 3"
)
~~~
Best case 2 days, likely 3, with surprises 7. The formula weights the likely one four times: 3.5. Say the span, not the mean: "2 to 7, most likely 3". And say what it depends on: "If I get access today, rather 3." If the data are new to you, ask for a day to look. After this day the guess is much better, because you know whether a column means what its name says. Cut the work into pieces and show the first one soon. If you notice that it will take longer, tell them the same day. People can live with later. They cannot live with surprises.
% A drive to the airport: 30 minutes, but on Friday afternoon you leave an hour earlier.
! Giving the best case and hoping. After the third time nobody believes you.
? What always takes longer with data? || Getting access, and finding out that a column does not mean what its name says.
@ The data are unknown to you. What is the best answer? | “Give me a day to look, then I will say” | “Two weeks” | “No idea” | “Quick” || A small look makes the guess ten times better.
@ Best 4, likely 5, worst 12 days. What does the formula say? | 6 | 5 | 7 | 21 || 4 plus 20 plus 12 is 36, divided by 6.
=== bx-okr | OKR: a goal and how one sees it | 4 | okr, objectives, key results, goals
> The objective is a sentence that one likes to read. Key results are two to four numbers that show whether we got there.
& tree: “Buying is easy” > done in under 2 minutes ; “Buying is easy” > 70% finish, was 55 ; “Buying is easy” > half as many questions
The goal: "Buying is easy." Nobody can measure that, but everybody likes to read it. So three numbers beside it: finished in under 2 minutes, 70 percent finish instead of 55, half as many calls for help. These are results. "Rebuild the page" is a task. It may be done and change nothing. At the end of three months you look: from 55 to 64, so 9 of 15 points, 60 percent of the way. In many companies 70 percent counts as good, because the goals are set high. Ask how it is seen in yours. Two to four numbers are enough. With ten, nobody remembers them.
% A mountain, and three signs on the way.
! Tasks as results. “Send 5 mails” is work. “30% open them” is a result.
? What if we reach 70 percent? || Often that is meant: the goals are high on purpose. Ask how it is done in your company.
@ Which one is a key result? | Share of finished purchases from 55 to 70% | Build a new page | Hold ten meetings | Be better || A number, from where to where.
@ Which one is a task and not a result? | "Send 5 mails" | "30 percent open them" | "Answer time from 8 to 4 hours" | "70 percent finish" || You can send mails without anything getting better.
=== bx-stake | Saying no, and other conversations | 3 | stakeholder management, expectations, saying no
> Ask for the reason behind the wish. Offer two ways. Write down in two sentences what was agreed.
& flow: “I need a dashboard” > what will you decide with it? > one number is enough > done in an hour
"I need 40 charts by tomorrow." If you say yes, you work all night, and if you say no, somebody is angry. Ask: "Which decision is waiting for them?" "Whether we close the shop in Dallas." For that one chart is enough, and it is done in an hour. If it really is much work, show the exchange: "Yes, and then the price test moves to next week. What matters more to you?" So the other person decides, and you are not the one who refuses. Afterwards write two sentences: what you do, by when. That avoids the talk "But I thought ...". A friendly early no is better than a late yes.
% A doctor does not begin with the pill the patient names.
! Saying yes and then being late. A friendly early no costs less.
? How do I say no? || “Yes, and then the price test moves to next week. Which is more important to you?”
@ Somebody wants 40 charts by tomorrow. What do you ask? | Which decision is waiting for it? | Which colours? | Which font? | Why me? || Usually one of the 40 is enough.
@ Your boss brings a third urgent thing. What do you say? | "Which of the three goes first?" | "Yes" to all | "No" | Nothing || She sees the whole list and can choose.
=== bx-clv | What is a customer worth? Lifetime value | 4 | customer lifetime value, clv, ltv, cac, retention
> What a customer leaves in all the time to come, minus costs. It tells how much one may spend to win one.
& flow: 20 a month > 60% of it stays > 90% come back each month > about 10 months > 120
~~~
month, margin, stay = 20, 0.6, 0.90
print(
    "rough:",
    round(month * margin / (1 - stay)),
    " exact over 36 months:",
    round(sum(month * margin * stay**t for t in range(36))),
)
~~~
20 dollars a month, 60 percent of it stays with you, so 12. 90 percent come back each month, so on average people stay 10 months. 10 times 12 is 120. That is what a customer is worth. If it costs 40 to win one, you do well. If it costs 150, you lose with each new one, however quickly you grow. The simple formula counts for ever. Over 36 months it is 117, nearly the same. But the mean hides a lot: a tenth of the customers often brings half of the money. So calculate it for groups: those who came through a friend, those who came through a discount. The second often leave quickly.
% A fruit tree: not the first apple counts but all the harvests.
! One average for all. A tenth of the customers often brings half of the money. Look at groups.
? What is a good relation? || People often say: value at least three times what it costs to win somebody. It is a rule of thumb, not a law.
@ 90% stay each month. How long do people stay on average? | About 10 months | 90 months | 1 month | For ever || 1 divided by 0.10.
@ 95 percent stay instead of 90. What is a customer worth now? | 240 | 126 | 120 | 60 || They stay 20 months instead of 10.
=== bx-credit | Lending money: how a credit score works | 4 | credit scoring, probability of default, scorecard, fair lending
> From the past one learns how often people like this did not pay back. Income and habits go in, a number comes out, and the number must be explained.
& flow: payments so far, debts, income > chance of not paying: 4% > times loss > price or no
~~~
import numpy as np

amount, lost = 10000, 0.45
for p in (0.01, 0.04, 0.15):
    print(
        f"chance {p:.0%}: expected loss",
        round(p * lost * amount),
        "-> interest at least",
        f"{p * lost:.1%}",
    )
~~~
10,000 dollars are lent. Of 100 people like this, 4 do not pay back, and then about 45 percent of the money is lost. Expected loss: 0.04 times 0.45 times 10,000 = 180. So the interest must bring at least 1.8 percent only for that. With a chance of 15 percent it is 6.8. The model learns from people who got a loan. About those who were refused nobody knows anything, so it can be wrong about them for ever. The law sets limits: origin, religion and sex are forbidden, and so are columns that betray them, such as the postcode. In the USA a refused person must be told the main reasons.
% Lending your bicycle: you remember who brought it back.
! Only learning from people who got a loan. About those who were refused nobody knows anything. This is called reject inference.
? May one use everything? || No. Origin, religion and sex are forbidden in many countries, and also things that give them away, such as the post code.
@ A person is refused. What do they have a right to in many countries? | To hear the main reasons | To the source code | To money | To nothing || “Debts too high for the income” is a reason. “The computer” is not.
@ Chance 2 percent, loss share 50 percent, 20,000 dollars. What is the expected loss? | 200 | 400 | 2,000 | 100 || 0.02 times 0.5 times 20,000.
=== bx-insure | Insurance: many small sums against one large one | 4 | insurance, frequency severity, claims, pricing, telematics
> How often does it happen times how much does it cost. Two models, because the two behave quite differently.
& flow: 5 of 100 have an accident > 3,000 each > 150 per person > plus costs > 200
~~~
import numpy as np

r = np.random.default_rng(0)
n = r.poisson(0.05, 20000)
cost = np.array([r.lognormal(7.5, 1, k).sum() for k in n])
print(
    "how often",
    round(n.mean(), 3),
    " each",
    round(cost.sum() / n.sum()),
    " per person",
    round(cost.mean()),
    " dearest year",
    round(cost.max()),
)
~~~
Of 1,000 drivers 50 have an accident, 3,000 dollars each. So 150,000 altogether and 150 per person. With costs it becomes about 200. For one person it is 0 or thousands, never 150. The insurance can only do this because it has very many. With 10 customers a single bad year would ruin it. One models two things: how often (Poisson) and how much (Gamma or lognormal). In the example the mean is 148, but the dearest single year cost 89,523. A normal curve would never expect that. For such rare giants an insurance has an insurance itself.
% A village where everybody puts something in a pot for the one whose roof burns.
! Forecasting costs with a normal curve. Most have 0, few have very much. Take Poisson for how often and Gamma for how much.
? Why does it cost young drivers more? || The frequency is higher. Whether it may depend on certain things is decided by law, not by the model.
@ 5% have a claim, 3,000 each. What is the fair price without costs? | 150 | 3,000 | 5 | 600 || 0.05 times 3,000.
@ Why do frequency and size get two models? | Different things drive them | It looks better | One would be forbidden | To save time || Driving much means more accidents, a dear car means larger ones.
=== bx-looker | Looker, Qlik, Fabric, Metabase: what is behind the names | 4 | looker, qlik, microsoft fabric, metabase, superset, bi tools
> All of them do the same three things: fetch data, define a measure, draw it. Whoever knows one learns the next in a week.
& grid: Tool ; Special about it | Power BI ; DAX, lives in Microsoft Fabric | Tableau ; drawing freely | Looker ; measures as code, LookML | Looker Studio ; free, in the browser | Qlik ; click on one, all others follow | Metabase, Superset ; open, on your own server
All these tools fetch data, define numbers and draw. Power BI has the language DAX and lives in the world of Microsoft. Tableau is strong in free drawing. Looker writes the definitions down in one place, so that "sales" means the same everywhere. Metabase is simple and free to run yourself. Learn one properly: a clean table, five well-defined numbers, a page that answers a question. Then you learn a second one in a week, because the ideas are the same. Which one first? Look at 20 adverts in your city and count. And put the project on a page that one can open, because a line in the CV proves little.
% Driving: the handbrake is somewhere else, the road is the same.
! Learning five tools a little. One properly, with a project one can show.
? Which one first? || Look at 20 adverts where you want to work, and count.
@ What do they all need before the first chart? | A clear definition of the numbers | A dark theme | An AI | Ten colours || “Turnover, with or without tax?”
@ You know Tableau, the job wants Power BI. What do you say? | "The ideas are the same, here is a page I built in a week" | "I cannot do that" | "Tableau is better" | Nothing || Show it, and the question is answered.
`);
