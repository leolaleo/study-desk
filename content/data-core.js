/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== numpy | NumPy arrays and vectorised thinking | 9 | numpy, vectorization, broadcasting, arrays
> Work on whole arrays at once. The loop still happens, but in fast compiled code.
& grid: , a, b, row mean | row 1, 1, 3, ==2== | row 2, 5, 7, ==6== | column mean, ==3==, ==5==,
A NumPy array holds one data type in one block of memory. That is why «a * 2» on a million numbers is commonly tens of times faster than a Python loop.

**Broadcasting** stretches smaller shapes to fit bigger ones. A (100, 3) array minus a (3,) array subtracts one value per column. Shapes are compared from the right, and each pair must match or be 1.
~~~
import numpy as np
X = np.array([[1., 200.], [2., 300.], [3., 400.]])
print(X.shape, X.mean(axis=0))          # one mean per column

Z = (X - X.mean(axis=0)) / X.std(axis=0)  # standardise by broadcasting
print(Z.round(2))

ages = np.array([15, 22, 37, 12])
print(ages[ages >= 18])                  # boolean mask
print(np.where(ages >= 18, "adult", "minor"))
~~~
## Axis, the part people mix up
«axis=0» squashes the rows and leaves one answer per column. «axis=1» squashes the columns and leaves one answer per row.
! A slice such as «a[:3]» is a view, not a copy. Editing it edits the original. Use «.copy()» when you need your own.
* one dtype + one memory block = ==fast==
* axis=0 → down the rows → per column
* axis=1 → across → per row
* broadcasting: match from the right, or be 1
* mask: a[a > 0] and combine with & | ~
* (n, d) @ (d,) → (n,)
? What is broadcasting? || It is the rule that lets arrays of different shapes combine without copying data. Shapes are compared from the right, and each dimension must be equal or 1. A typical use is subtracting a per-column mean from a matrix.
@ X has shape (50, 4). What is X.mean(axis=0).shape? | (4,) | (50,) | (50, 4) | () || Axis 0 is collapsed, leaving one mean per column.
@ Can (5, 3) and (5,) be added directly? | No, 3 and 5 do not match from the right | Yes, always | Yes, giving (5, 5) | Only if they are ints || Compare the last dimensions: 3 against 5 fails. Reshape to (5, 1) first.
@ b = a[:2]; b[0] = 99. What happens to a? | a[0] becomes 99 | Nothing | a is deleted | An error || Basic slices are views of the same memory.

=== pandas-core | pandas: select, filter, group, join | 12 | pandas, groupby, merge, dataframe, pivot
> Nearly every analysis is select, filter, group, join and reshape, in some order.
& flow: all orders > split by city > add up each pile > one row per city
Use «loc» for labels and conditions, and «iloc» for positions. Use «groupby» for split, apply, combine. Use «merge» for SQL-style joins.
~~~
import pandas as pd
orders = pd.DataFrame({
    "cust": [1, 1, 2, 3, 3, 3],
    "city": ["Austin", "Austin", "Pune", "Pune", "Pune", "Pune"],
    "amt":  [50, 20, 75, 10, 40, 5]})
names = pd.DataFrame({"cust": [1, 2, 4], "name": ["Ana", "Ravi", "Li"]})

print(orders.loc[orders["amt"] > 15, ["cust", "amt"]])

summary = (orders.groupby("city", as_index=False)
                 .agg(total=("amt", "sum"), orders=("amt", "size")))
print(summary)

joined = orders.merge(names, on="cust", how="left", validate="many_to_one")
print(joined)
~~~
## transform or agg?
«agg» gives one row per group. «transform» gives one value per original row, which is what you want for "each order as a share of its customer's total".
% groupby is sorting laundry into piles, doing one thing to each pile, then writing the results on one sheet.
! A merge can silently multiply rows when the key repeats on both sides. Check the row count before and after, or pass «validate».
* loc = labels and conditions, iloc = positions
* groupby → ==split, apply, combine==
* agg: one row per group, transform: same length back
* merge how= left, inner, right, outer
* always compare len(df) before and after a merge
* value_counts(normalize=True) = quick shares
? Your row count grew after a left merge. Why? || The key is not unique in the right table, so matching left rows were repeated. I would check duplicates with duplicated().sum(), decide which row is right or aggregate first, then merge with validate="many_to_one".
@ Which returns the same number of rows as the input? | groupby().transform() | groupby().agg() | value_counts() | pivot_table() || transform sends the group result back to each row.
@ A left join keeps | All left rows, with missing values where nothing matches | Only matching rows | All right rows | Only non-matching rows || Unmatched right columns become NaN.
@ df.iloc[0] selects | The first row by position | The row labelled 0 | The first column | The header || iloc is always positional, loc uses labels.

=== cleaning | Cleaning messy data | 10 | data cleaning, missing values, outliers, duplicates, data quality, etl
> Before asking what the data says, ask how it was collected and what is broken.
& flow: types > duplicates > missing > impossible > labels > outliers
Work in a fixed order: shape and types, duplicates, missing values, impossible values, inconsistent labels, then outliers. Write down each decision so someone else can repeat it.

## Three kinds of missing
**MCAR**: missing completely at random, such as a dropped tube. **MAR**: explained by other columns you have, such as older users skipping a field. **MNAR**: depends on the missing value itself, such as high earners hiding income. MNAR is the dangerous one because filling with an average adds bias.
~~~
import pandas as pd
df = pd.DataFrame({"id": [1, 2, 2, 3, 4],
                   "city": ["NYC", " nyc", " nyc", "Boston", None],
                   "age": [34, 29, 29, 210, None]})
print(df.isna().sum())
df = df.drop_duplicates()
df["city"] = df["city"].str.strip().str.upper()
df.loc[~df["age"].between(0, 110), "age"] = None   # impossible, not an outlier
df["age_missing"] = df["age"].isna()                # keep the signal
df["age"] = df["age"].fillna(df["age"].median())
print(df)
~~~
! In a modelling project, work out medians and scaling values on the training data only. Using the full data leaks information from the test set.
* order: types → duplicates → missing → impossible → labels → outliers
* MCAR random, MAR explained, ==MNAR hides itself==
* add an "is_missing" flag column
* skewed numbers? median, not mean
* outlier ≠ error. investigate before deleting
? How do you handle missing values? || First I ask why they are missing. If the gap is small and random I may drop rows. Otherwise I impute with a median or a model fitted on training data only, and add a missing flag because absence can be informative. For missing not at random I look for the cause and test how sensitive the result is.
@ High earners skip the income question. This is | MNAR | MCAR | MAR | A duplicate problem || The chance of being missing depends on the hidden value itself.
@ Best simple fill for a very skewed numeric column? | Median | Mean | Zero | Maximum || The median is not pulled by extreme values.
@ Age is 210 for one row. First step? | Treat it as an invalid value and check the source | Keep it as a normal outlier | Average it with the others | Delete the column || It is impossible, so it is an error, not a rare truth.

=== eda | Exploring data and choosing charts | 9 | eda, exploratory data analysis, visualization, matplotlib, seaborn, charts, plotly
> EDA is asking the data simple questions before asking a model hard ones.
& grid: your question, chart | which is bigger?, bars | how does it change?, line | do they move together?, dots | how is it spread?, histogram
Go in three passes. **One variable**: shape, centre, spread, odd values. **Two variables**: how each feature moves with the target. **Many**: groups, interactions and time.

## Match the chart to the question
Compare categories: bar chart. Change over time: line. Relationship of two numbers: scatter. Spread of one number: histogram or box plot. Part of a whole: stacked bar, and a pie only with two or three slices.
~~~
import pandas as pd
df = pd.DataFrame({"plan": ["free"]*4 + ["pro"]*4,
                   "days": [1, 3, 2, 40, 20, 25, 31, 28],
                   "churn": [1, 1, 1, 0, 0, 1, 0, 0]})
print(df.describe().round(1))
print(df.groupby("plan")["churn"].mean())
print(df[["days", "churn"]].corr().round(2))
~~~
## Simpson's paradox
A trend inside every group can reverse when the groups are pooled, because group sizes differ. Always split by the obvious segment before you report an average.
! A bar chart whose axis does not start at zero exaggerates differences. Lines may start elsewhere, bars may not.
* one variable → two → many
* compare: bar | trend: line | relation: scatter | spread: histogram
* mean far above median → ==right skew==
* always segment: Simpson's paradox
* a chart title should state the finding
? You get a dataset you have never seen. What do you look at, in order? || I check the grain, meaning what one row is, then size, types, missing values and duplicates. I look at each variable's distribution, the target balance, then each feature against the target and over time. I segment by key groups to catch Simpson's paradox, look for leakage, and end with a short list of findings and questions.
@ Mean income is far above the median. The shape is | Right skewed | Left skewed | Symmetric | Uniform || A few very large values pull the mean up.
@ Best chart for monthly revenue over three years? | Line chart | Pie chart | Scatter plot | Histogram || A line shows change over ordered time.
@ Each department favours women, yet overall numbers favour men. This is | Simpson's paradox | Overfitting | The central limit theorem | Regression to the mean || Uneven group sizes flip the pooled trend.

=== product-sense | Metrics and business cases | 10 | product sense, kpi, business analysis, metrics, funnel, cohort, retention, stakeholder
> Turn "sales are down" into questions that data can answer.
& tree: revenue | visitors: ads; search; returning | conversion: product page; checkout | order size: price; items
## A metric dropped. Now what?
1. **Is it real?** Check tracking, delays, definitions. 2. **When?** Sudden suggests a release or outage, slow suggests behaviour or competition. 3. **Where?** Split by platform, region, new or old users. 4. **Which part?** Break the metric into its pieces. 5. **Why?** Test ideas in order of likelihood. 6. **So what?** Recommend an action.
~~~
import pandas as pd
d = pd.DataFrame({"week": [1, 1, 2, 2], "device": ["ios", "android"]*2,
                  "visits": [5000, 5000, 5000, 5000], "orders": [250, 250, 250, 150]})
d["conv"] = d.orders / d.visits
print(d.pivot(index="device", columns="week", values="conv"))
w = d.groupby("week")[["visits", "orders"]].sum()
print((w.orders / w.visits).round(3))      # overall fell, and android explains it
~~~
## Good metrics
A **north star** reflects value to users. **Guardrails** stop you from winning in a harmful way. A **funnel** shows where people drop. A **cohort** table shows whether newer users stay longer. LTV to CAC compares the value of a customer with the cost to win one.
! Averages hide the story. Always cut by at least two segments before you explain a change.
* real? → when? → where? → which part? → why? → action
* revenue = visitors × conversion × ==average order==
* north star + guardrails
* retention by cohort, not overall
* finish with a recommendation
? Daily active users fell 10% yesterday. What do you do? || First I check that it is real: tracking, data delay, holidays. Then I split by platform, version, country and new or returning users to locate it. If one platform explains it I look for a release or outage. If it is broad, I check outside events and marketing changes. I report the size, likely cause, confidence and next step.
@ First step when a metric drops? | Check that the data is right | Blame the last release | Run an A/B test | Retrain the model || Broken tracking is a common cause.
@ Guardrail metrics exist to | Catch harm while you improve the main metric | Replace the main metric | Speed up queries | Hide bad news || For example, more clicks but also more refunds.
@ To see whether newer users stay longer, use | A cohort retention table | A pie chart | Total signups | Average age || It compares groups by when they joined.

=== dashboards | Dashboards, Excel and BI tools | 8 | tableau, power bi, excel, dashboard, looker, dax, business intelligence, reporting
> A dashboard should answer one person's question in five seconds.
& grid: ==Revenue 1.2 M +4%==, Trend this year | By region, By product | Details, at the bottom
Ask who will use it, what they decide, and how often. Put the key number top left with its change, the trend beside it, the breakdown below, and details last. Remove anything that would not change a decision.

## Spreadsheets worth knowing
«XLOOKUP» (or INDEX with MATCH), «SUMIFS», «COUNTIFS», «IFERROR», pivot tables, conditional formatting, Power Query for repeat cleaning.

## Power BI and Tableau
Build a **star schema**: one fact table of events in the middle, dimension tables such as date, product and customer around it. In Power BI, a **measure** is worked out for the current filter, while a **calculated column** is stored per row. In Tableau, a **level of detail** expression fixes the grain, such as {FIXED [Customer] : SUM([Sales])}.
~~~
import pandas as pd
sales = pd.DataFrame({"region": ["N", "N", "S", "S"], "sales": [100, 300, 50, 50],
                      "profit": [50, 30, 25, 5]})
g = sales.groupby("region").sum()
print("right:", (g.profit / g.sales).round(2).to_dict())
sales["m"] = sales.profit / sales.sales
print("wrong:", sales.groupby("region").m.mean().round(2).to_dict())   # average of ratios
~~~
! Never average percentages across groups of different size. Sum the tops, sum the bottoms, then divide.
* one audience, one decision
* key number → trend → breakdown → detail
* star schema: ==facts + dimensions==
* measure = by filter, column = per row
* ratio of sums, not average of ratios
? How do you decide what goes on a dashboard? || I ask who it is for, which decision they make and how often. I agree on definitions, sketch it, and keep only numbers that would change an action. I add context such as target and last period, then check usage after launch and remove what no one opens.
@ Total margin across stores should be | Total profit divided by total sales | Average of store margins | Largest margin | Median sales || Averaging ratios ignores store size.
@ In a star schema the centre holds | The fact table | The date table | User accounts | The dashboard || Facts are events, and dimensions describe them.
@ A Power BI measure is | Calculated for the current filter context | Stored for each row | A chart type | A data source || It changes as the user filters.

=== storytelling | Explaining results to people | 7 | communication, storytelling, presentation, stakeholder management
> Start with the answer. Then say why, and what to do next.
& flow: the answer > the evidence > how sure? > what to do next
## The shape of a good update
**Headline**: what we found, with a number. **Evidence**: one or two charts. **Caveat**: how sure we are. **Action**: what you recommend and what it costs.

Weak: "We built an XGBoost model with an AUC of 0.84." Strong: "If the team calls the 200 riskiest customers each week, we expect to reach about 60% of those about to leave. I suggest a four-week trial."
~~~
base, treated, saved = 0.10, 2000, 0.03      # churn, customers called, points saved
value, cost = 400, 6                         # dollars per customer kept, per call
gain = treated * saved * value
print(f"keep about {treated*saved:.0f} customers, worth {gain:,.0f} dollars")
print(f"calls cost {treated*cost:,} dollars, net {gain - treated*cost:,.0f}")
~~~
## Say uncertainty plainly
"We are fairly confident the lift is between 1% and 4%" is better than "p = 0.03". Bring one backup slide with the details for the person who asks.
! Do not hide a bad result. "The model did not beat the simple rule, so I suggest we keep the rule" earns lasting trust.
* ==answer first==, then evidence
* one idea per chart, title = the finding
* translate metrics into money, time or people
* give a range, not false precision
* end with a decision to make
? Explain precision and recall to a sales manager. || Suppose the model gives you 100 customers to call. Precision is how many of those were really about to leave, so it tells you how much calling time is wasted. Recall is how many of all the leaving customers made it onto the list, so it tells you how many we missed. A longer list raises recall and wastes more calls.
@ What should come first in a results email? | The recommendation or main finding | The method | The data source | The code link || Busy readers may stop after one sentence.
@ Best chart title? | "Android checkout errors cut orders by 40%" | "Orders by device" | "Chart 3" | "Data analysis" || A title should state the finding.
@ Your model did not beat the simple rule. You | Say so and recommend the rule | Hide it | Change the metric until it wins | Report training accuracy || Honest results build trust and save cost.
`);
