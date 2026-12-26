/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== data-kinds | Kinds of data and tidy tables | 7 | data types, tidy data, categorical, numerical, ordinal, grain
> Before touching data, know what one row means and what kind of value each column holds.
& tree: a column | numbers: counts; measurements | categories: no order (city); ordered (small, medium, large) | other: dates; text; images
**Numeric** data can be counted or measured, so averages make sense. **Categorical** data names a group. Some categories have a natural order, such as "low, medium, high". A postcode looks like a number but is a category: averaging postcodes means nothing.

A **tidy** table follows three rules. Each row is one observation. Each column is one variable. Each cell holds one value.
~~~
import pandas as pd
messy = pd.DataFrame({"name": ["Ana", "Ravi"], "maths": [80, 60], "art": [70, 90]})
tidy = messy.melt(id_vars="name", var_name="subject", value_name="mark")
print(tidy)
print(tidy.groupby("subject")["mark"].mean())

size = pd.Categorical(["small", "large", "medium"],
                      categories=["small", "medium", "large"], ordered=True)
print(size.min(), size.codes)
~~~
## Say the grain out loud
Finish this sentence before any analysis: "One row is one ...". One order? One item in an order? One customer on one day? Most wrong totals come from skipping this step.
! Do not store numbers for categories and then average them. A mean colour of 2.3 is nonsense.
* one row = ==one what?== (the grain)
* numeric: average it. category: count it
* ordered categories: small, medium, large
* tidy: row = observation, column = variable
* ids and postcodes are labels, not amounts
? Why does tidy data make analysis easier? || Every tool can treat all tables the same way: group by one column, plot another, join on a key. If the variable is hidden in column names, such as one column per year, you must reshape before you can group or plot by year.
@ A postcode is best treated as | A category | A decimal number | A count | A date || Arithmetic on postcodes has no meaning.
@ "The grain of a table" means | What one row represents | Its file size | The number of columns | The colour coding || State it before you add anything up.
@ Columns named 2023, 2024 and 2025 suggest the table | Is not tidy: year is a variable | Is tidy | Has missing data | Needs a primary key || Year should be a column with values.

=== np-shapes | Array shapes: reshape, stack, index | 9 | numpy shape, reshape, concatenate, stack, boolean index
> Most NumPy errors are shape errors. Learn to see the shape in your head.
& cells: 0 1 2 3 4 5 | reshape(2, 3): [0 1 2] on top, [3 4 5] below | reshape(3, 2): [0 1] then [2 3] then [4 5]
**reshape** rearranges the same numbers in a new layout. The total count must match. Use «-1» once to say "work this one out".

A shape of «(3,)» is a flat row of three. «(3, 1)» is a column. They behave differently when combined, and that is a common source of surprises.
~~~
import numpy as np
a = np.arange(12)
m = a.reshape(3, -1)
print(m, m.shape)
print("transpose", m.T.shape, "flatten", m.ravel().shape)

x = np.array([1, 2, 3])
print(x.shape, x[:, None].shape, x[None, :].shape)

print(np.concatenate([m, m]).shape, np.stack([m, m]).shape)
print(np.vstack([x, x]).shape, np.column_stack([x, x]).shape)

print(m[1], m[:, 1], m[1, 2], m[[0, 2]][:, [0, 3]], sep="\n")
rows = np.array([0, 1, 2]); best = m.argmax(axis=1)
print("best per row:", m[rows, best])
~~~
«concatenate» joins along an axis that already exists. «stack» makes a new axis.
! «(3,) + (3, 1)» does not fail. It quietly gives a (3, 3) table. Print shapes when a result looks odd.
* reshape keeps the numbers, changes the layout
* -1 = ==work it out for me==
* x[:, None] turns a row into a column
* concatenate: same axis. stack: new axis
* m[rows, cols] picks one per pair
? A prediction array has shape (100, 1) and the target has shape (100,). You subtract them. What happens? || Broadcasting stretches both to (100, 100), so the error is computed for every pair and the loss is wrong, with no error message. The fix is to flatten the predictions first, for example with ravel.
@ np.arange(12).reshape(4, -1).shape | (4, 3) | (4, 12) | (3, 4) | It fails || 12 divided by 4 is 3.
@ Stacking two (3, 4) arrays with np.stack gives | (2, 3, 4) | (6, 4) | (3, 8) | (3, 4) || stack adds a new first axis.
@ (3,) plus (3, 1) has shape | (3, 3) | (3,) | (3, 1) | It fails || Each side is stretched along the missing axis.

=== pandas-start | pandas: first steps | 9 | pandas, dataframe, series, read_csv, head, info
> A DataFrame is a spreadsheet you control with code. A Series is one of its columns.
& nest: DataFrame | columns: name, age, city | each column is a Series | index: a label for every row
Always begin with the same four looks: how big is it, what types, what does it look like, what is missing.
~~~
import pandas as pd, io
raw = """name,age,city,joined
Ana,31,Austin,2026-01-05
Ravi,,Pune,2026-02-10
Mei,28,Pune,2026-02-11
Omar,45,Austin,2026-03-01"""
df = pd.read_csv(io.StringIO(raw), parse_dates=["joined"])

print(df.shape)
print(df.dtypes)
print(df.head(2))
print(df.isna().sum())

print(df["age"].mean())                  # skips missing values
df["age_next"] = df["age"] + 1           # new column, whole column at once
df = df.rename(columns={"city": "town"}).sort_values("age", ascending=False)
print(df[["name", "town", "age_next"]])
print(df["town"].value_counts())
~~~
«df["age"]» gives a Series. «df[["age"]]», with two pairs of brackets, gives a DataFrame with one column.
! pandas lines up rows by **index**, not by position. Adding two Series with different indexes gives missing values where labels do not match.
* shape, dtypes, head, isna().sum() ==first==
* df["a"] = Series, df[["a"]] = DataFrame
* new column: df["b"] = df["a"] * 2
* read_csv(parse_dates=[...]) for dates
* most methods return a new table
? You receive a new CSV. What are your first five lines? || Read it, then print the shape, the types, the first rows and the missing counts. I check that the number of rows is what I expected and that numbers and dates were read as numbers and dates, since a single stray word can turn a whole column into text.
@ A numeric column was read as text. Likely cause? | At least one value is not a number | The file is too big | The index is missing | pandas is old || One "N/A" or "1,200" is enough.
@ df[["age"]] returns | A DataFrame | A Series | A list | A number || The inner brackets are a list of columns.
@ How does Series.mean() treat missing values? | It skips them | As zero | It returns an error | As the maximum || Pass skipna=False to change that.

=== pandas-select | Selecting and changing rows safely | 9 | loc, iloc, boolean mask, query, copy on write
> Ask for rows with a yes or no question, and change them in one step.
& flow: ask a question: age ≥ 30 > get True or False per row > keep the True rows
A comparison on a column gives a **mask**: one True or False per row. Put it inside «loc» to keep the True rows. Combine masks with «&», «|» and «~», and put brackets around each part.

**loc** uses labels and includes the end. **iloc** uses positions and leaves out the end.
~~~
import pandas as pd
df = pd.DataFrame({"name": ["Ana", "Ravi", "Mei", "Omar"], "age": [31, 24, 28, 45],
                   "city": ["Austin", "Pune", "Pune", "Dallas"]}, index=["a", "b", "c", "d"])

print(df.loc[(df["age"] > 25) & (df["city"] != "Dallas"), ["name", "age"]])
print(df.loc[df["city"].isin(["Pune", "Dallas"])])
print(df.query("age > 25 and city == 'Pune'"))
print(df.loc["a":"c", "name"].tolist(), df.iloc[0:2, 0].tolist())

df.loc[df["age"] >= 40, "group"] = "40 plus"      # change in one step
df["group"] = df["group"].fillna("under 40")
print(df)
print(df.assign(decade=lambda d: d["age"] // 10 * 10).nlargest(2, "age"))
~~~
! Do not write «df[mask]["col"] = value». It changes a temporary copy. Use one step: «df.loc[mask, "col"] = value».
* mask = True or False per row
* ( ) & ( ) | ( ), ==never and / or==
* loc labels, end included. iloc positions, end left out
* isin([...]) for a list of values
* change with df.loc[rows, col] = value
? Why does chained assignment fail in pandas? || The first step, df[mask], creates a separate object, and the assignment then changes that object, not the original table. A single loc call gives pandas the rows and the column together, so it knows exactly what to change.
@ Which filters rows correctly? | df[(df.a > 1) & (df.b < 5)] | df[df.a > 1 and df.b < 5] | df[df.a > 1 & df.b < 5] | df(df.a > 1) || Each condition needs brackets, and & works row by row.
@ df.iloc[0:2] returns how many rows? | 2 | 3 | 1 | 0 || Positions leave out the end.
@ df.loc["a":"c"] with rows a, b, c, d returns | Three rows | Two rows | Four rows | An error || Label slices include the end.

=== missing | Missing values: find, understand, fill | 10 | missing data, imputation, knn imputer, fillna, interpolation
> Ask why a value is missing before you decide what to put there.
& tree: why is it missing? | pure chance: drop or fill | depends on known columns: fill using those columns | depends on the hidden value: find the cause; test your result
There are four common moves. **Drop** the rows if they are few and random. **Fill** with one number, such as the median. **Predict** the value from other columns. **Flag** it, so the model knows it was missing.

For data over time, use the last known value or a straight line between neighbours.
~~~
import numpy as np, pandas as pd
from sklearn.impute import SimpleImputer, KNNImputer
df = pd.DataFrame({"height": [150, 160, np.nan, 180, 190],
                   "weight": [50, 58, 66, np.nan, 90]})
print((df.isna().mean() * 100).round(0).to_dict(), "percent missing")

print("median\n", pd.DataFrame(SimpleImputer(strategy="median", add_indicator=True).fit_transform(df)))
print("nearest rows\n", KNNImputer(n_neighbors=2).fit_transform(df).round(1))

temp = pd.Series([20, np.nan, np.nan, 26])
print(temp.ffill().tolist(), temp.interpolate().tolist())

full = pd.Series(np.random.default_rng(0).normal(50, 10, 1000))
holes = full.mask(np.random.default_rng(1).random(1000) < .3)
print("spread before", round(full.std(), 1), "after filling with the mean", round(holes.fillna(holes.mean()).std(), 1))
~~~
The last line shows a hidden cost: filling with one number makes the data look less varied than it is.
! Learn the fill value from the training data only. Never fill the thing you are trying to predict.
* why first, then how
* median for skewed numbers, most common for categories
* add an ==is_missing== flag
* mean fill shrinks the spread
* time data: ffill or interpolate
? When is dropping rows with missing values a bad idea? || When many rows are affected, or when missing is linked to something that matters. If ill patients skip a test more often, dropping them leaves a healthier sample and a wrong answer. I compare the rows with and without missing values before I decide.
@ Filling 30% of a column with its mean makes the spread | Smaller | Larger | The same | Negative || Many values now sit exactly at the centre.
@ Best fill for a sensor that reports each minute and skips two readings? | Interpolate between neighbours | Column mean | Zero | Drop the day || Nearby times are the best guide.
@ add_indicator=True does what? | Adds columns that mark what was missing | Drops the rows | Shows a chart | Fills with zeros || The model can then learn from the absence itself.

=== outliers | Outliers: error or discovery? | 8 | outliers, iqr, z-score, winsorize, robust statistics
> An outlier is a question, not a mistake. Find out what it is before you remove it.
& plot: value; how often | most data: 0,0 2,1 3,3 4,6 5,7 6,6 7,3 8,1 10,0 | dots the odd ones: 14,0.4 15.5,0.4
Two simple rules. **IQR rule**: outside 1.5 times the middle spread from the quartiles. **z-score rule**: more than 3 standard deviations from the mean. The second is weaker, because the outlier itself pulls the mean and stretches the deviation. The **median** and **MAD** resist that.
~~~
import numpy as np
x = np.array([10, 11, 12, 12, 13, 14, 15, 300])
q1, q3 = np.percentile(x, [25, 75]); fence = 1.5 * (q3 - q1)
print("IQR rule  ", x[(x < q1 - fence) | (x > q3 + fence)])

z = (x - x.mean()) / x.std()
print("z rule    ", x[abs(z) > 3], "largest z:", z.max().round(2))

mad = np.median(abs(x - np.median(x)))
robust = 0.6745 * (x - np.median(x)) / mad
print("robust z  ", x[abs(robust) > 3.5])

capped = np.clip(x, *np.percentile(x, [5, 90]))
print("mean before", x.mean(), "after capping", capped.mean().round(1), "median", np.median(x))
~~~
The plain z rule misses 300 completely. It hides itself.
## Then decide
**Impossible** value, such as an age of 300: fix it or treat it as missing. **Real but rare**, such as a huge order: keep it, and use a log or a robust method. **A different population**, such as test accounts: separate it.
! Never delete points only because they spoil a neat result. Write down what you removed and why.
* look at the row before deciding
* IQR: outside Q1 − 1.5×IQR or Q3 + 1.5×IQR
* z-score can ==hide== a big outlier
* impossible → fix. rare → keep
* report results with and without
? Your average order value doubled this week. How do outliers come into it? || One very large order can double an average. I compare the median, list the largest orders, and check whether they are real, a test or a wrong currency. If they are real I report the median next to the mean and mention the large orders separately.
@ Why can a z-score miss a huge outlier? | The outlier inflates the standard deviation | z only works on text | It uses the median | It needs 1,000 rows || A larger spread makes every z smaller.
@ Which is most robust to outliers? | Median | Mean | Standard deviation | Range || Half the data would have to change to move it far.
@ A person's height is 1.7 in a column of centimetres. This is | A unit error to fix | A rare true value | A reason to drop the column | Random noise || It was entered in metres.

=== strings-cat | Cleaning text and categories | 9 | string cleaning, str accessor, categorical, fuzzy matching, mapping
> To a computer, "NYC", "nyc " and "New York" are three different cities. Your job is to make them one.
& flow: raw labels > trim and lower case > map known variants > check what is left > group rare ones
Clean in that order. After each step, look at «value_counts()». It is the fastest way to spot variants.

Store repeated labels as **category** type. pandas then keeps each label once and uses small numbers inside, which saves a lot of memory.
~~~
import pandas as pd, difflib
s = pd.Series([" NYC", "nyc", "New York", "new yrok", "Boston", "boston ", None, "Salem"])
c = s.str.strip().str.lower()
c = c.replace({"nyc": "new york"})
print(c.value_counts(dropna=False))

known = ["new york", "boston", "salem"]
def nearest(v):                               # catch small typing mistakes
    if pd.isna(v): return "unknown"
    m = difflib.get_close_matches(v, known, n=1, cutoff=.8)
    return m[0] if m else v
c = c.map(nearest); print(c.tolist())

rare = c.value_counts()[lambda n: n < 2].index
print(c.where(~c.isin(rare), "other").tolist())

e = pd.Series(["Tel: 555-0101", "call 5550199"])
print(e.str.replace(r"\D", "", regex=True).tolist())
big = pd.Series(["red", "blue"] * 50_000)
print(big.memory_usage(deep=True) // 1024, "KB", big.astype("category").memory_usage(deep=True) // 1024, "KB")
~~~
! Fuzzy matching makes mistakes too: "Austria" is close to "Australia". Review the matches by hand before you trust them.
* strip → lower → map → check
* value_counts(dropna=False) after each step
* ==category type== for repeated labels
* group rare labels as "other"
* keep the raw column, clean into a new one
? How would you clean a country column typed by hand by thousands of people? || I trim and lower the text, count the values, and map the common variants with a dictionary. For the rest I suggest matches with fuzzy matching and review them. I keep the raw value, save the mapping as a file so it can be reused, and ask for a drop-down list at the source.
@ Best first look at a messy label column? | value_counts(dropna=False) | mean() | plot a line | describe the index || You see every variant and how often it appears.
@ Changing repeated text to category type mainly | Saves memory and speeds up grouping | Fixes typing mistakes | Sorts the rows | Removes duplicates || Each label is stored once.
@ Fuzzy matches should be | Reviewed before use | Always accepted | Never used | Applied to numbers || Different names can look alike.

=== dates-data | Dates and times in pandas | 10 | datetime, resample, rolling, time zone, to_datetime
> Once text becomes a real date, you can ask for weekdays, months, gaps and moving averages.
& flow: text "2026-03-05" > to_datetime > .dt parts > resample by week > rolling average
**resample** is a group by on time: daily to weekly, for example. **rolling** looks back over a moving window. **shift** gives you an earlier value.
~~~
import pandas as pd, numpy as np
d = pd.to_datetime(pd.Series(["2026-03-05", "2026-03-09", "not a date"]), errors="coerce")
print(d.dt.day_name().tolist(), d.isna().sum(), "could not be read")
print((d[1] - d[0]).days, "days apart")

days = pd.date_range("2026-01-01", periods=60)
sales = pd.Series(np.arange(60) % 7 * 10 + 100, index=days)
print(sales.resample("W").sum().head(3))
print(sales.rolling(7).mean().dropna().head(2))
print((sales / sales.shift(7) - 1).dropna().abs().max(), "change from the same day last week")
print(sales.loc["2026-02"].mean().round(1), "February mean")

t = pd.Timestamp("2026-03-08 09:00", tz="America/Chicago")
print(t.tz_convert("UTC"), t.tz_convert("Asia/Kolkata"))
~~~
## Time zones
Store times in **UTC** and convert only when you show them. Clocks that change for summer make a day of 23 or 25 hours, so local times can repeat or not exist.
! «03/04/2026» means 3 April in some countries and 4 March in others. Say which: «format="%d/%m/%Y"».
* to_datetime(..., errors="coerce") → bad ones become NaT
* .dt.day_name(), .dt.month, .dt.hour
* resample = group by time
* rolling(7).mean() = moving average
* ==store UTC==, show local
? What can go wrong when you compare this week's sales with last week's? || Different numbers of working days or holidays, an unfinished current week, late-arriving data, and times stored in another time zone so that evening sales fall on the next day. I compare full weeks, same weekdays, in the business's own time zone.
@ errors="coerce" does what with bad dates? | Turns them into missing values | Stops with an error | Uses today | Keeps the text || You can then count and check them.
@ Daily data to monthly totals uses | resample | rolling | shift | melt || It groups by time period.
@ Best way to store event times? | In UTC | In each user's local time | As text | As the day name || One standard avoids gaps and repeats.

=== reshape | Reshape: wide, long and pivot | 9 | melt, pivot, pivot_table, stack, crosstab
> The same data can be wide for reading or long for working. Learn to switch between them.
& vs: Wide, good for people: one column per month; easy to scan | Long, good for code: one row per person and month; easy to group and plot
**melt** goes from wide to long. **pivot** goes from long to wide. **pivot_table** does the same but combines repeated entries with a function such as the mean.
~~~
import pandas as pd
wide = pd.DataFrame({"store": ["A", "B"], "jan": [10, 7], "feb": [12, 9]})
long = wide.melt(id_vars="store", var_name="month", value_name="sales")
print(long)
print(long.pivot(index="store", columns="month", values="sales"))

visits = pd.DataFrame({"day": ["mon", "mon", "tue", "tue", "tue"],
                       "page": ["home", "shop", "home", "home", "shop"],
                       "secs": [30, 80, 20, 40, 100]})
print(visits.pivot_table(index="day", columns="page", values="secs",
                         aggfunc="mean", margins=True, margins_name="all").round(0))
print(pd.crosstab(visits["day"], visits["page"], normalize="index").round(2))
tags = pd.DataFrame({"id": [1, 2], "tags": [["a", "b"], ["b"]]})
print(tags.explode("tags"))
~~~
«explode» gives each item of a list its own row.
! «pivot» fails if a row and column pair appears twice. That is a helpful warning. Find out why before you switch to «pivot_table», which would average them quietly.
* melt: wide → long
* pivot: long → wide, ==no repeats allowed==
* pivot_table: combines repeats
* crosstab counts pairs
* explode: list → rows
? When do you want long data and when wide? || Long for almost all work in code: grouping, plotting with one colour per category, and joining. Wide for a final table people read, for a heatmap, or for a model that needs one row per item with a column per feature.
@ Columns jan, feb, mar should become one month column. Use | melt | pivot | merge | explode || melt turns column names into values.
@ pivot raises an error about duplicates. It means | A row and column pair appears more than once | The data is too long | A column is missing | The index is sorted || Two values want the same cell.
@ crosstab with normalize="index" shows | Shares within each row | Raw counts | Column totals only | A chart || Each row adds to 1.

=== merge-deep | Joining tables without losing or doubling rows | 9 | merge, concat, validate, indicator, many-to-many, asof
> Every join can lose rows or multiply them. Count before and after, every time.
& grid: key repeats?, name, rows after | no and no, one to one, same | left only, many to one, same as left | both, many to many, ==multiplies==
**concat** stacks tables on top of each other or side by side. **merge** matches on a key. The options «validate» and «indicator» are your safety belt.
~~~
import pandas as pd
orders = pd.DataFrame({"order": [1, 2, 3, 4], "cust": ["a", "b", "b", "z"]})
people = pd.DataFrame({"cust": ["a", "b", "b"], "city": ["Pune", "Oslo", "Rome"]})  # b twice!

m = orders.merge(people, on="cust", how="left", indicator=True)
print(m, "\nrows", len(orders), "to", len(m))
print(m["_merge"].value_counts().to_dict())
try:
    orders.merge(people, on="cust", validate="many_to_one")
except pd.errors.MergeError as e:
    print("caught:", str(e)[:60])

print(orders[~orders["cust"].isin(people["cust"])])          # no match at all

trades = pd.DataFrame({"t": [3, 7], "qty": [1, 2]})
prices = pd.DataFrame({"t": [1, 5, 6], "price": [10, 11, 12]})
print(pd.merge_asof(trades, prices, on="t"))                 # latest price before each trade
~~~
«merge_asof» joins on the nearest earlier time, which is what you need for prices, sensors and leak-free features.
! Keys must have the same type. The number 1 and the text "1" never match, and no error is shown.
* len() ==before and after==
* validate="many_to_one" stops surprises
* indicator=True shows what matched
* key repeats on both sides → rows multiply
* merge_asof = latest earlier value
? After a join your revenue is 20% too high. How do you find the reason? || I compare the row count before and after. If it grew, the key repeats in the table I joined. I list the repeated keys, decide which row is right or aggregate that table to one row per key, join again with validate, and confirm the revenue matches the source.
@ indicator=True adds | A column saying which side each row came from | An index | A chart | A key || It holds left_only, right_only or both.
@ Keys "7" (text) and 7 (number) in a merge | Do not match | Match | Raise an error always | Are converted || Convert both to one type first.
@ For each trade, the last known price before it. Use | merge_asof | concat | pivot | crosstab || It matches on the nearest earlier key.

=== charts-pick | Choosing and designing a clear chart | 9 | data visualization, chart design, bar chart, colour, annotation
> Decide the one thing the reader should see. Then remove everything that does not help them see it.
& grid: your question, best chart | which is bigger?, sorted bars | how did it change?, line | are they related?, scatter | how is it spread?, histogram or box | what share?, one stacked bar | where are the busy times?, heatmap
People judge **position and length** very well, angle and area badly, and colour shade worst of all. That is why bars beat pies.

## Five small rules
Sort the bars. Start bars at zero. Label directly in place of a legend. Use grey for most things and one strong colour for the point. Write the finding as the title.
~~~
data = {"Email": 42, "Search": 71, "Social": 23, "Direct": 55}
print("Search brings the most visitors")
top = max(data, key=data.get)
for k, v in sorted(data.items(), key=lambda p: -p[1]):
    print(f"{k:7s} {'█' * (v // 3)} {v}{'  <-- the point' if k == top else ''}")

a, b = 50, 52                              # the same change on two scales
print("true growth", f"{(b - a) / a:.0%}")
print("looks like ", f"{(b - 48) / (a - 48) - 1:.0%}", "if the bars start at 48")
~~~
! A second y axis lets you make any two lines look related. Use two charts, one above the other.
* one chart, ==one message==
* position and length beat angle and colour
* bars start at zero, always
* grey + one strong colour
* title = the finding, not the topic
? Someone shows you a pie chart with nine slices. What do you suggest? || A sorted bar chart. Nine angles cannot be compared by eye and need nine colours plus a legend. Bars put the values on one line, can be labelled directly, and show the order at once. Small ones can be grouped as "other".
@ People compare which most accurately? | Lengths on a common baseline | Angles | Areas | Shades of colour || That is why bars work so well.
@ A bar chart starting at 48 for values 50 and 52 | Exaggerates the difference | Is best practice | Hides the difference | Is a histogram || The second bar looks twice as tall.
@ Best title? | "Weekend sales fell by a third" | "Sales by day" | "Figure 2" | "Sales data" || It tells the reader what to see.

=== matplotlib | Drawing charts with Matplotlib and Seaborn | 9 | matplotlib, seaborn, subplots, plotly, histogram
> A figure is the page. Axes are the boxes on it. You draw on the axes.
& nest: Figure: the whole page | Axes: one plot | title, labels, ticks | your lines, bars and dots
Use the object style: «fig, ax = plt.subplots()», then call methods on «ax». It stays clear when you have several plots.

**Seaborn** sits on top. It takes a tidy table and column names, and handles colours and grouping. **Plotly** makes charts you can hover over and zoom.
~~~norun
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np, pandas as pd

rng = np.random.default_rng(0)
df = pd.DataFrame({"hours": rng.uniform(0, 10, 80), "group": rng.choice(["A", "B"], 80)})
df["score"] = 40 + 5 * df["hours"] + (df["group"] == "B") * 8 + rng.normal(0, 6, 80)

fig, (left, right) = plt.subplots(1, 2, figsize=(10, 4), layout="constrained")
left.scatter(df["hours"], df["score"], alpha=0.6)
left.set(title="More hours, higher scores", xlabel="Hours studied", ylabel="Score")
left.spines[["top", "right"]].set_visible(False)

sns.histplot(df, x="score", hue="group", bins=15, ax=right)
right.axvline(df["score"].median(), ls="--")
fig.savefig("study.png", dpi=200)
plt.show()
~~~
## A quick tour
«ax.plot» lines, «ax.scatter» dots, «ax.bar» bars, «ax.hist» spread, «ax.imshow» images and heatmaps. In Seaborn: «relplot», «displot», «catplot» and «heatmap».
! In a script, call «savefig» before «show». After the window closes the figure can be empty.
* fig = page, ==ax = one plot==
* plt.subplots(rows, cols)
* ax.set(title=, xlabel=, ylabel=)
* seaborn wants tidy data
* savefig before show
? Matplotlib, Seaborn or Plotly? || Seaborn for quick looks at tidy data and good defaults. Matplotlib when I need full control for a report. Plotly when people should explore the chart themselves in a browser. They also mix: Seaborn draws on Matplotlib axes, so I can adjust the details.
@ What does plt.subplots(2, 3) return? | A figure and a 2 by 3 grid of axes | Six files | One plot | A table || Each axes is one plot.
@ Seaborn works best with | Tidy data and column names | Nested lists | Images only | SQL text || You map columns to x, y and colour.
@ alpha=0.3 on a crowded scatter plot | Shows where dots overlap | Makes dots larger | Adds a line | Sorts the data || Darker areas mean more points.

=== apis-json | Getting data from APIs | 9 | api, rest, requests, json_normalize, pagination, rate limit
> An API is a waiter: you ask in the right form, and it brings back data.
& flow: your request > the server checks your key > sends JSON back > you flatten it to a table
A request has an address, some parameters and often a key. The reply has a **status code**. 200 means fine. 401 means who are you? 404 means not found. 429 means slow down. 500 means the server broke.
~~~
import pandas as pd, json
reply = json.loads("""{"page": 1, "next": null, "items": [
  {"id": 1, "user": {"name": "Ana", "city": "Pune"}, "tags": ["new", "vip"]},
  {"id": 2, "user": {"name": "Leo"}, "tags": []}]}""")

flat = pd.json_normalize(reply["items"])      # user.name becomes a column
print(flat)

def all_pages(fetch):                          # follow pages until there are none
    page = 1
    while page:
        r = fetch(page)
        yield from r["items"]
        page = r["next"]
fake = {1: {"items": [1, 2], "next": 2}, 2: {"items": [3], "next": None}}
print(list(all_pages(fake.get)))

def retry(call, tries=4):                      # wait longer after each failure
    for k in range(tries):
        try: return call()
        except ConnectionError: print("failed, wait", 2 ** k, "seconds")
    raise RuntimeError("gave up")
state = {"n": 0}
def shaky():
    state["n"] += 1
    if state["n"] < 3: raise ConnectionError
    return "data"
print(retry(shaky))
~~~
With the «requests» library a real call is «requests.get(url, params={...}, headers={...}, timeout=10)», followed by «r.raise_for_status()» and «r.json()».
! Never put an API key in your code. Read it from an environment variable, and always set a timeout.
* 200 ok, 401 key, 404 missing, ==429 slow down==, 500 server
* json_normalize flattens nested data
* follow pages until next is empty
* retry with longer waits
* timeout on every call
? How do you load a million records from an API that returns 100 at a time? || I loop through the pages, respect the rate limit, retry with growing waits, and save each page as I go so I can continue after a crash. I also record the last id or date, so the next run only fetches what is new.
@ Status 429 means | Too many requests, slow down | Success | Wrong password | Page not found || Wait, then try again.
@ Where should an API key live? | An environment variable or secret store | In the script | In the README | In the file name || Code gets shared and copied.
@ pd.json_normalize turns {"user": {"name": "Ana"}} into a column called | user.name | name | user | Ana || Levels are joined with a dot.

=== scraping | Reading web pages politely | 8 | web scraping, beautifulsoup, html, robots.txt, selenium
> Scraping reads the page a person would see. Check for an API first, and be a polite guest.
& flow: is there an API or download? > read the site's rules > fetch slowly > pick out the parts > save raw and clean
A web page is a tree of tags. You choose the parts you want by tag, class or id. **BeautifulSoup** is the usual library. If the page builds itself with JavaScript, you need a browser tool such as **Playwright**.
~~~
from html.parser import HTMLParser
page = """<ul><li class="book"><a href="/1">Deep Learning</a> <span>40</span></li>
<li class="book"><a href="/2">Statistics</a> <span>25</span></li><li>advert</li></ul>"""

class Books(HTMLParser):
    def __init__(self):
        super().__init__(); self.rows, self.field = [], None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "li" and a.get("class") == "book": self.rows.append({})
        elif tag == "a": self.field = "title"; self.rows[-1]["link"] = a["href"]
        elif tag == "span": self.field = "price"
    def handle_data(self, text):
        if self.field: self.rows[-1][self.field] = text; self.field = None
b = Books(); b.feed(page)
print(b.rows)

import urllib.robotparser as rp
r = rp.RobotFileParser(); r.parse(["User-agent: *", "Disallow: /private"])
print(r.can_fetch("me", "/books"), r.can_fetch("me", "/private/x"))
~~~
With BeautifulSoup the same job is «soup.select("li.book a")».
## Be polite and legal
Read the terms and «robots.txt». Wait between requests. Do not collect personal data without a lawful reason. Do not go around logins or paywalls.
! Pages change without warning. Save the raw HTML, and add a check that fails loudly when you find zero rows.
* ==API first==, scraping second
* robots.txt and terms, then code
* select by tag, class, id
* wait between requests
* store the raw page
? What should you check before scraping a site? || Whether it offers an API or a download, what its terms and robots.txt allow, and whether the data includes personal details or protected content. Then I plan a slow request rate, identify myself, and store only what I need.
@ The page shows data but the HTML has none. Why? | JavaScript adds it after loading | The site is broken | Your parser is slow | The data is encrypted || Use a browser tool, or find the request it makes.
@ robots.txt tells you | Which paths automated visitors should avoid | The site's password | The price of the data | The server's speed || It is a request to respect.
@ Your scraper returns zero rows today. Good code will | Stop and alert you | Save an empty file quietly | Delete old data | Try a new site || Silent failure is the worst kind.

=== file-formats | CSV, JSON, Parquet and friends | 8 | parquet, csv, arrow, feather, avro, compression, columnar
> CSV is easy to open. Parquet is small, fast and remembers types.
& vs: Row by row (CSV, Avro): good for adding records; must read everything | Column by column (Parquet, ORC): read only the columns you need; similar values compress well
In a column format all the ages sit together, then all the cities. A query on two columns out of a hundred reads only those two. Similar values side by side also compress far better.
~~~
import pandas as pd, numpy as np, io, gzip, json
rng = np.random.default_rng(0)
n = 20_000
df = pd.DataFrame({"city": rng.choice(["Austin", "Pune", "Oslo"], n), "temp": rng.integers(10, 35, n)})
rows = df.to_csv(index=False).encode()
cols = b"\n".join(df[c].astype(str).str.cat(sep=",").encode() for c in df)
print("csv", len(rows) // 1024, "KB")
print("squeezed by row", len(gzip.compress(rows)) // 1024, "KB, by column", len(gzip.compress(cols)) // 1024, "KB")

codes, labels = pd.factorize(df["city"])     # what Parquet does: a small dictionary
print("as small codes:", codes.astype("int8").nbytes // 1024, "KB plus", list(labels))

back = pd.read_csv(io.StringIO("id,when\n007,2026-01-01"))
print(back.dtypes.to_dict(), back.iloc[0].to_dict())      # types and zeros are lost
~~~
Save with «df.to_parquet("x.parquet")» and read part of it with «pd.read_parquet("x.parquet", columns=["temp"])».
! CSV forgets types: 007 becomes 7 and dates become text. Pickle files can run code when opened, so never open one from a stranger.
* CSV: universal, slow, ==no types==
* Parquet: columns, compressed, typed
* JSON: nested data, bulky
* Arrow = shared format in memory
* pickle only from yourself
? Your team shares a 10 GB CSV every day. What would you change? || I would switch to Parquet, split into folders by date. It is usually several times smaller, keeps types, and lets each person read only the columns and days they need. CSV can stay as an export for people who open it in a spreadsheet.
@ A query needs 2 of 100 columns. Fastest format? | Parquet | CSV | JSON | Plain text || Only those two columns are read.
@ What does CSV lose? | Data types | Rows | Column names | Commas || Everything is stored as text.
@ Why avoid pickle files from others? | Opening one can run harmful code | They are too large | They need Excel | They expire || Loading a pickle can execute instructions.

=== pandas-speed | Faster pandas on bigger data | 10 | pandas performance, vectorization, dtypes, chunks, apply
> Replace row by row work with whole-column work, and shrink your types before you buy more memory.
& bars: loop with iterrows 100 | apply on rows 40 | list comprehension 5 | whole column 1
The bars show the rough pattern, not exact figures: whole-column operations are often a hundred times faster than looping over rows.

## Three levers
**Vectorise**: use column maths, «np.where», «map» and «merge». **Shrink types**: category for labels, int32 or int8 for small numbers. **Read less**: only the needed columns, or in chunks.
~~~
import pandas as pd, numpy as np, time
rng = np.random.default_rng(0); n = 60_000
df = pd.DataFrame({"price": rng.uniform(1, 100, n), "qty": rng.integers(1, 9, n),
                   "city": rng.choice(["Austin", "Pune"], n)})
def clock(label, f):
    t = time.perf_counter(); r = f(); print(f"{label:9s}{time.perf_counter() - t:7.3f}s"); return r

a = clock("apply", lambda: df.head(6000).apply(lambda r: r.price * r.qty * (.9 if r.qty > 5 else 1), axis=1))
b = clock("columns", lambda: df.price * df.qty * np.where(df.qty > 5, .9, 1))
print("apply did only a tenth of the rows. Same answer:", np.allclose(a, b[:6000]))

small = df.astype({"price": "float32", "qty": "int8", "city": "category"})
print(df.memory_usage(deep=True).sum() // 1024, "KB to", small.memory_usage(deep=True).sum() // 1024, "KB")

df.to_csv("big.csv", index=False)
total = sum((c.price * c.qty).sum() for c in pd.read_csv("big.csv", chunksize=20_000))
print("in chunks:", round(total), " all at once:", round((df.price * df.qty).sum()))
~~~
! Appending to a DataFrame inside a loop copies the whole table each time. Collect rows in a list, then build the DataFrame once.
* no iterrows. ==think in columns==
* if/else on a column → np.where or np.select
* category, int8, float32 save memory
* chunksize for files that do not fit
* build once, not row by row
? A script loops over a million rows and takes 20 minutes. What do you do? || I profile it to confirm that the loop is the cost, then rewrite the logic as column operations: conditions with np.where or np.select, lookups with map or merge, running values with cumsum or shift. If the logic truly needs a loop, I use Numba or work on NumPy arrays.
@ Best replacement for a row by row if/else? | np.where | iterrows | A while loop | print || It works on the whole column at once.
@ Growing a DataFrame inside a loop is slow because | It copies the table each time | pandas has no loops | Memory is read only | Columns are sorted || Collect first, build once.
@ Text column with 5 different labels in 10 million rows. Use | category | object | float64 | datetime || Each label is stored once with a small code.

=== polars-duckdb | Beyond pandas: DuckDB and Polars | 9 | polars, duckdb, lazy evaluation, out of core, arrow
> One laptop can handle far more than you think, if the tool uses every core and reads only what it needs.
& grid: tool, good at, speaks | pandas, small data and huge ecosystem, Python | Polars, fast single machine work, Python expressions | DuckDB, SQL on files with no server, SQL | Spark, data across many machines, SQL and Python
**DuckDB** is a database that lives inside your program. It can query CSV and Parquet files directly. **Polars** is a DataFrame library that uses all cores and plans the work before doing it.

That planning is called **lazy evaluation**. The tool sees your whole request, then filters early and skips columns you never use.
~~~norun
import duckdb, polars as pl

duckdb.sql("""
    SELECT city, AVG(temp) AS mean_temp
    FROM 'weather/*.parquet'
    WHERE year = 2026
    GROUP BY city ORDER BY mean_temp DESC
""").df()                                     # result as a pandas table

result = (
    pl.scan_parquet("weather/*.parquet")      # nothing is read yet
      .filter(pl.col("year") == 2026)
      .group_by("city")
      .agg(pl.col("temp").mean().alias("mean_temp"))
      .sort("mean_temp", descending=True)
      .collect()                              # now it runs, in parallel
)
~~~
All three can share data through **Apache Arrow** with little or no copying, so you can mix them in one project.
## A simple guide
Under a few hundred megabytes: whatever you know best. Up to roughly a hundred gigabytes: DuckDB or Polars on one machine. Beyond that, or if many people share it: a warehouse or Spark.
! Polars has no index, and missing values are «null». Code copied from pandas will not run without changes.
* DuckDB = SQL on files, ==no server==
* Polars = fast, uses all cores
* lazy: plan first, run at collect()
* Arrow lets them share data
* one machine before a cluster
? Why can Polars or DuckDB beat pandas on the same laptop? || They use all cores, process data in small batches that fit the processor's cache, and plan the whole query first, so filters run early and unused columns are never read. pandas mostly runs one step at a time on one core and keeps everything in memory.
@ In Polars, scan_parquet followed by filter does what before collect? | Builds a plan and reads no data | Reads the whole file | Writes a file | Starts a server || Work begins at collect.
@ DuckDB needs a server? | No, it runs inside your program | Yes, always | Only on Windows | Only for joins || It is embedded, much like SQLite.
@ 30 GB of Parquet and one laptop. Sensible first choice? | DuckDB or Polars | A 50-node cluster | Excel | Plain Python lists || They can work through data larger than memory.

=== data-quality | Data quality checks and contracts | 9 | data quality, great expectations, pandera, data contract, validation, freshness
> Test your data like you test your code, because bad data does not raise an error.
& flow: data arrives > run the checks > all pass: continue | flow: any fail > stop > tell the owner > keep the bad rows aside
Six things to check. **Complete**: are values missing? **Unique**: do keys repeat? **Valid**: is each value possible? **Consistent**: do totals agree across tables? **Fresh**: is it from today? **Volume**: is the row count normal?
~~~
import pandas as pd
def check(df, rules):
    out = []
    for name, test in rules.items():
        bad = df[~test(df)]
        out.append((name, len(bad)))
    return pd.DataFrame(out, columns=["rule", "bad_rows"])

orders = pd.DataFrame({"id": [1, 2, 2, 4], "amount": [20, -5, 30, None],
                       "status": ["paid", "paid", "refund", "???"]})
rules = {
    "id is unique":      lambda d: ~d["id"].duplicated(keep=False),
    "amount is present": lambda d: d["amount"].notna(),
    "amount is positive": lambda d: d["amount"].fillna(1) > 0,
    "status is known":   lambda d: d["status"].isin(["paid", "refund"]),
}
report = check(orders, rules); print(report)
print("PASS" if report["bad_rows"].sum() == 0 else "FAIL: stop and look")

history = [1000, 1040, 990, 1010]; today = 420      # volume check
mean = sum(history) / len(history)
print("volume alert:", abs(today - mean) / mean > .3)
~~~
Libraries such as **Pandera**, **Great Expectations** and **dbt tests** do this with less code. A **data contract** is an agreement with the team that produces the data: these columns, these types, this meaning, and a warning before any change.
! Do not only warn. If a serious check fails, stop the pipeline. A late report is better than a wrong one.
* complete, unique, valid, consistent, fresh, volume
* check at the ==entry==, not at the end
* serious → stop. minor → warn
* keep bad rows for inspection
* contract = agreement with the source
? A dashboard showed wrong numbers for a week before anyone noticed. How do you prevent that? || I add checks where data enters: freshness, row count against recent days, unique keys, allowed values, and a total compared with the source system. Serious failures stop the update and alert an owner. Then I write the missed case as a new test.
@ Row count is half of normal today. This is a | Volume problem | Uniqueness problem | Type problem | Join problem || Something upstream probably failed.
@ Best place for data checks? | As soon as data arrives | After the dashboard is published | Only in the notebook | Once a year || Problems are cheaper to fix early.
@ A data contract is | An agreement on columns, types and meaning | A licence to sell data | A database lock | A chart style || It protects both teams from silent changes.

=== np-einsum | Advanced NumPy: einsum, strides, tricks | 10 | einsum, strides, broadcasting tricks, vectorization, numba
> When you can name the axes, any array calculation becomes one readable line.
& grid: einsum, meaning | i,i->, dot product | ij,jk->ik, matrix multiply | ij->ji, transpose | bij,bjk->bik, one multiply per batch item | ij->i, sum each row
In **einsum** you give each axis a letter. Letters that appear in the input but not after the arrow are summed. This is how attention is often written in research code.

**Broadcasting tricks** replace double loops. To compare every row of A with every row of B, add an axis: «A[:, None] - B».
~~~
import numpy as np
rng = np.random.default_rng(0)
A, B = rng.normal(size=(3, 4)), rng.normal(size=(5, 4))
print(np.allclose(np.einsum("ij,kj->ik", A, B), A @ B.T))

batch = rng.normal(size=(2, 3, 4)); W = rng.normal(size=(4, 6))
print(np.einsum("bij,jk->bik", batch, W).shape)

d1 = np.sqrt(((A[:, None] - B) ** 2).sum(-1))                  # clear, uses more memory
sq = (A**2).sum(1)[:, None] + (B**2).sum(1) - 2 * A @ B.T      # same thing, less memory
print(np.allclose(d1, np.sqrt(np.maximum(sq, 0))), d1.shape)

x = np.arange(8)
win = np.lib.stride_tricks.sliding_window_view(x, 3)           # windows without copying
print(win.mean(axis=1), win.shape)

idx = np.array([0, 1, 1, 2]); val = np.array([5., 1., 2., 7.])
out = np.zeros(3); np.add.at(out, idx, val)                    # sum by group
print(out, np.bincount(idx, val))
print(np.log(np.exp(-1000)) if False else "use logsumexp:", -1000 + np.log(np.exp(0) + np.exp(0)))
~~~
## Safe maths
Add logs in place of multiplying tiny probabilities. Subtract the largest value before taking an exponential. This avoids overflow to infinity and underflow to zero.
! «A[:, None] - B» for 100,000 by 100,000 rows needs terabytes. Work in blocks, or use the second formula.
* einsum: missing letter after the arrow → ==summed==
* A[:, None] - B = every pair
* sliding_window_view = windows, no copy
* np.bincount(idx, weights) = fast group sum
* work in logs for tiny numbers
? What does the einsum "bqd,bkd->bqk" compute, and where is it used? || For each item b in the batch, it takes the dot product of every query q with every key k over the feature axis d. The result is a table of scores per batch item. It is the first step of attention.
@ np.einsum("ij->j", M) gives | The sum of each column | The sum of each row | The transpose | The trace || Axis i is missing after the arrow, so it is summed.
@ A is (100, 3) and B is (50, 3). A[:, None] - B has shape | (100, 50, 3) | (100, 3) | (150, 3) | (50, 100) || Every pair of rows, with three differences each.
@ Multiplying 1,000 small probabilities in floating point | Underflows to zero | Is exact | Overflows | Gives 1 || Add their logs in place of multiplying.
`);
