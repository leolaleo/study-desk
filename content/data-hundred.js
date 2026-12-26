/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== d-lifecycle | The way of data: from question to decision | 6 | process, question, crisp, workflow, analyst
> Begin with the decision, not with the data.
& flow: question > data > clean > look > answer > decision
Most of the time goes into the middle steps, but most of the mistakes happen in the first and the last.
~~~
hours = {
    "understand the question": 4,
    "get the data": 8,
    "clean and join": 16,
    "explore": 6,
    "model or test": 4,
    "explain": 6,
}
total = sum(hours.values())
for k, v in hours.items():
    print(f"{k:<24}{'#' * v} {v / total:.0%}")
~~~
% Cooking for friends: first ask who comes and what they eat. Only then go shopping.
! "Just look what is in the data" often ends in twenty charts and no answer.
? What is a good first question to the person who asks? || "What will you do differently if the number is high, and what if it is low?" If the answer is "nothing", the work can be saved.
@ What comes first? | The question and the decision | The chart | The model | The cleaning || Without it you cannot know which data you need.
@ Where does most of the time go? | Getting and cleaning data | Colours | Meetings | Training models || That is normal and not wasted.
@ What does a good result end with? | What should be done | A long table | A formula | A new question only || Numbers alone do not decide anything.

=== d-tidy | One row, one thing: tidy tables | 6 | tidy, row, column, observation, layout
> Each row is one observation, each column is one property, each cell is one value.
& vs: Messy: name, jan, feb; one row per person | Tidy: name, month, sales; one row per person and month
Tidy tables look longer, but every tool can work with them: filter, group, chart.
~~~
import pandas as pd
messy = pd.DataFrame({"name": ["Ana", "Leo"], "jan": [5, 3], "feb": [7, 4]})
tidy = messy.melt(id_vars="name", var_name="month", value_name="sales")
print(tidy)
print(tidy.groupby("month", sort=False)["sales"].sum())
~~~
% A drawer with sections: spoons here, forks there. Nobody has to search.
! Colours and merged cells in Excel are not data. If red means "paid", make a column paid.
? When is the wide form better? || For people who read, and for a few models that want one row per person. Keep the tidy one as the original, and make the wide one from it.
@ What is one row in a tidy table? | One observation | One person always | One month | One file || What exactly it is, you decide first.
@ The columns are named jan, feb, mar. What is wrong? | The months are values, not names of columns | Too short | Not sorted | Nothing || melt makes a column month.
@ "12 kg" in a cell is | two things: number and unit | fine | a date | missing || Put the unit into the name of the column.

=== d-dtypes | Column types in pandas | 6 | dtype, int64, float, object, category, astype
> Each column has one type, and the type decides what you can do with it.
& grid: type ; for | int64, float64 ; numbers | object, string ; text | bool ; yes and no | datetime64 ; dates | category ; few different texts
Look at «df.dtypes» first. A price that is text cannot be added up, only stuck together.
~~~
import pandas as pd

df = pd.DataFrame(
    {"price": ["3", "4", "x"], "city": ["A", "B", "A"], "n": [1, 2, None]}
)
print(df.dtypes.to_dict())
df["price"] = pd.to_numeric(df["price"], errors="coerce")
df["city"] = df["city"].astype("category")
df["n"] = df["n"].astype("Int64")
print(df.dtypes.astype(str).to_dict())
print(df["price"].sum(), df["n"].tolist())
~~~
% The bins at home: paper, glass, bio. If you throw glass into the paper, nobody can use it.
! One missing value turns whole numbers into floats: 1 becomes 1.0. The type Int64, with a capital I, can hold both.
? What does errors="coerce" do, and what is the danger? || Everything that is not a number becomes missing. Count how many there are before and after, or you lose data without noticing.
@ What type is a column with "3" and "4" in quotes? | Text | int64 | float64 | bool || They look like numbers but are not.
@ What is category good for? | Few different values in many rows | Every text is different | Sums | Dates || It saves a lot of memory.
@ Why did 1 become 1.0? | There is a missing value | Someone rounded | A mistake in pandas | Too large || The usual int cannot be missing.

=== d-loadcheck | The first five minutes with a new file | 5 | head, info, describe, shape, duplicated
> Shape, head, types, missing values, doubles: always these five looks, always in this order.
& flow: shape > head and sample > dtypes > isna > duplicated > describe
It takes five minutes and saves whole afternoons.
~~~
import pandas as pd, numpy as np

df = pd.DataFrame(
    {"id": [1, 2, 2, 4], "age": [31, 25, 25, 999], "city": ["A", None, None, "B"]}
)
print(df.shape)
print(df.isna().sum().to_dict())
print("doubles:", df.duplicated().sum(), " same id:", df["id"].duplicated().sum())
print(df["age"].describe()[["min", "50%", "max"]].to_dict())
print(df["city"].value_counts(dropna=False).to_dict())
~~~
% A used car: tyres, oil, lights, papers. You do not drive off first and look later.
! head() shows only the tidy beginning. Look at «df.sample(5)» as well.
? What is suspicious about a maximum of 999 or a date 1970-01-01? || They are often stand-ins for "unknown". Someone had to fill the field. Turn them into missing values.
@ What does df.shape show? | Rows and columns | The first rows | Types | The size in MB || (1000, 12) means 1000 rows.
@ Which look finds stand-ins like 999? | describe | shape | columns | dtypes || Look at min and max.
@ Why sample and not only head? | The first rows are often special | It is faster | It sorts | It counts || Old rows can look different from new ones.

=== d-excel | Excel for people who also code | 6 | excel, pivot, xlookup, formula, spreadsheet
> Excel is good for looking and sharing. Code is good for repeating.
& vs: Excel: small tables; quick looks; others can open it | pandas: many rows; the same steps again; you can see what was done
Four things in Excel are worth learning: tables, XLOOKUP, SUMIFS, and pivot tables.
~~~
import pandas as pd

orders = pd.DataFrame(
    {"who": ["Ana", "Leo", "Ana"], "month": ["jan", "jan", "feb"], "eur": [10, 20, 30]}
)
city = pd.DataFrame({"who": ["Ana", "Leo"], "city": ["Austin", "Dallas"]})
print(orders.merge(city, on="who", how="left"))  # XLOOKUP
print(
    orders.loc[(orders.who == "Ana") & (orders.month == "jan"), "eur"].sum()
)  # SUMIFS
print(
    orders.pivot_table(
        index="who", columns="month", values="eur", aggfunc="sum", fill_value=0
    )
)
~~~
% A pocket knife and a workshop. You need both, but you do not build a cupboard with a pocket knife.
! Excel changes things without asking: 00123 becomes 123, and 3-4 becomes a date. Import such columns as text.
? How do you hand over a result in Excel without trouble? || One sheet with raw values, one with the result, one short sheet that explains the columns. No values typed by hand between the formulas.
@ Which formula finds a value in another table? | XLOOKUP | SUM | IF | LEN || In pandas it is merge.
@ What is the largest sheet? | About one million rows | 65 rows | No limit | 10,000 rows || 1,048,576 to be exact.
@ What is hard to see in Excel? | What was changed by hand | The totals | The colours | The columns || In code each step is written down.

=== d-series | Series, index and lining up | 5 | series, index, align, reset_index, set_index
> pandas lines up by label, not by position.
& grid: label, a, b, sum | x, 1, , missing | y, 2, 10, 12 | z, , 20, missing
That is why adding two columns from different tables is safe, and why it sometimes gives strange gaps.
~~~
import pandas as pd

a = pd.Series([1, 2], index=["x", "y"])
b = pd.Series([10, 20], index=["y", "z"])
print((a + b).to_dict())
print(a.add(b, fill_value=0).to_dict())
df = pd.DataFrame({"n": [3, 1, 2]}).sort_values("n")
print(df.index.tolist(), df.loc[0, "n"], df.iloc[0, 0])
print(df.reset_index(drop=True).index.tolist())
~~~
% Two lists of guests: you compare by name, not by who stands in line 3.
! After sorting or filtering, the labels stay as they were. «df.loc[0]» is then not the first row. «iloc[0]» is.
? When do you need reset_index? || After filtering, sorting or grouping, when you want clean numbers from 0 again, or when the groups should become normal columns.
@ What does loc use? | Labels | Positions | Types | Colours || iloc uses positions.
@ What happens to labels that only one side has? | The result is missing | They are zero | An error | They are dropped || fill_value helps.
@ What does set_index do? | Makes a column the labels | Sorts | Deletes a column | Counts || Handy for dates.

=== d-sorting | Sorting, top values and ranks | 5 | sort_values, nlargest, rank, order
> Sorting shows you the ends, and the ends tell you most.
& grid: you want ; you write | order ; sort_values("eur", ascending=False) | the top 3 ; nlargest(3, "eur") | the place ; rank(ascending=False)
Sort by several columns by giving a list, with an own direction for each.
~~~
import pandas as pd

df = pd.DataFrame(
    {
        "team": ["A", "B", "A", "B"],
        "name": ["Ana", "Leo", "Mei", "Tom"],
        "pts": [7, 9, 7, 4],
    }
)
print(
    df.sort_values(["team", "pts", "name"], ascending=[True, False, True]).name.tolist()
)
print(df.nlargest(2, "pts").name.tolist())
df["place"] = df["pts"].rank(ascending=False, method="min").astype(int)
print(df[["name", "place"]].values.tolist())
print(df.sort_values("name", key=lambda s: s.str.len()).name.tolist())
~~~
% The class lines up by height. In one second you see the tallest, the smallest and who sticks out.
! sort_values gives you a new table. Without «df = ...» the old order stays.
? What does method="min" do with equal values? || Both get the better place, and the next one is left out: 1, 2, 2, 4, as in sports. "dense" gives 1, 2, 2, 3.
@ How do you get the three largest? | nlargest(3, "x") | head(3) | max(3) | top(3) || Quicker than sorting everything.
@ What does ascending=False mean? | The largest first | The smallest first | Not sorted | By name || Descending order.
@ Two people have equal points. With "dense" the next place is | one further | two further | the same | missing || No place is skipped.

=== d-newcols | Making new columns | 5 | assign, where, np.where, cut, calculated column
> Write the rule once, and pandas uses it for the whole column.
& flow: price, n > price * n > total > where total > 100: "large"
For two cases use «np.where», for several «np.select» or «pd.cut».
~~~
import pandas as pd, numpy as np

df = pd.DataFrame({"price": [5, 20, 60], "n": [2, 3, 4]})
df = df.assign(
    total=df.price * df.n, share=lambda d: (d.total / d.total.sum()).round(2)
)
df["size"] = np.where(df.total > 50, "large", "small")
df["band"] = pd.cut(df.price, [0, 10, 50, 100], labels=["low", "mid", "high"])
df["tag"] = np.select([df.n < 3, df.price > 50], ["few", "dear"], default="normal")
print(df)
~~~
% Stamping letters: one stamp, a thousand letters. You do not write the date on each one.
! Do not loop over rows for this. It is a hundred times slower and has more places for mistakes.
? What does assign do better than df["x"] = ...? || It returns a new table, so you can chain steps, and the old one stays. With a lambda you can use a column that was made one step before.
@ Which tool for "large or small"? | np.where | A for loop | groupby | merge || One condition, two values.
@ What does pd.cut do? | Puts numbers into ranges | Cuts off rows | Shortens texts | Deletes columns || For example ages into groups.
@ In np.select two conditions fit. Which one wins? | The first | The last | Both | None || The order matters.

=== d-filtering | Filtering rows with several conditions | 5 | filter, boolean mask, query, isin, between
> A condition gives True or False for each row. The table keeps the True ones.
& grid: city, age, city is A, age over 30, both | A, 35, True, True, ==True== | A, 20, True, False, False | B, 40, False, True, False
Use & for and, | for or, ~ for not, and put each condition in brackets.
~~~
import pandas as pd

df = pd.DataFrame(
    {
        "city": ["A", "A", "B", "C"],
        "age": [35, 20, 40, 28],
        "mail": ["x@a", None, "y@b", None],
    }
)
print(df[(df.city == "A") & (df.age > 30)].index.tolist())
print(df[df.city.isin(["A", "C"]) & df.age.between(20, 30)].index.tolist())
print(df[~df.mail.isna()].index.tolist())
limit = 30
print(df.query("age > @limit and city != 'B'").index.tolist())
print((df.age > 30).mean())
~~~
% A sieve: you shake the sand, and only what fits through stays.
! «df.city == "A" & df.age > 30» without brackets is wrong or an error, because & comes before ==.
? What does the mean of a condition tell you? || The share of rows that fit, because True counts as 1. (df.age > 30).mean() is the share of people over 30.
@ Which sign means "and" in pandas? | & | and | && | + || With brackets around each side.
@ How do you ask for several cities? | isin([...]) | == [...] | in [...] | has [...] || One question for the whole list.
@ What does ~ do? | Turns True and False around | Rounds | Means about | Deletes || "Not".

=== d-groupfirst | Your first groupby | 5 | groupby, split, apply, combine, mean per group
> Split into groups, calculate for each, put together again.
& flow: all rows > split by city > mean of each > one row per city
Read it as a sentence: "for each city, the average amount".
~~~
import pandas as pd

df = pd.DataFrame(
    {
        "city": ["A", "B", "A", "B", "A"],
        "who": ["x", "y", "x", "z", "w"],
        "eur": [10, 20, 30, 40, 50],
    }
)
print(df.groupby("city")["eur"].mean())
print(
    df.groupby("city")
    .agg(orders=("eur", "size"), people=("who", "nunique"), total=("eur", "sum"))
    .reset_index()
)
print(df.groupby("city")["eur"].sum().sort_values(ascending=False).head(1).to_dict())
~~~
% Sorting laundry: whites, colours, wool. Then one wash for each pile.
! Rows with a missing group disappear without a word. Use «dropna=False» to see them.
? size or count? || size counts all rows of the group. count counts the values that are not missing, for each column.
@ What does groupby("city")["eur"].sum() give? | One total per city | One total | All rows | The number of cities || One row for each group.
@ How do you count different people? | nunique | size | sum | len || Somebody with five orders counts once.
@ What do you say for "for each month"? | groupby month | sort month | filter month | merge month || "For each" is always a groupby.

=== d-mergefirst | Your first join of two tables | 5 | merge, join, key, left, inner
> Two tables that share a column can be put side by side.
& venn: orders | customers | both known
**left** keeps all rows of the left table. **inner** keeps only those that have a partner.
~~~
import pandas as pd

o = pd.DataFrame({"id": [1, 2, 3], "who": ["ana", "leo", "zoe"], "eur": [10, 20, 30]})
c = pd.DataFrame(
    {"who": ["ana", "leo", "mei"], "city": ["Austin", "Dallas", "Houston"]}
)
print(o.merge(c, on="who", how="left"))
print(len(o.merge(c, on="who")), "rows with inner")
print(
    o.merge(c, on="who", how="outer", indicator=True)["_merge"].value_counts().to_dict()
)
~~~
% Two halves of a photo. The key is the torn edge that must fit.
! If a key appears twice in the right table, rows are doubled, and your totals are too high. Compare len before and after.
? What does validate="m:1" do? || It checks that each key appears only once on the right side, and stops with an error if not. A cheap insurance.
@ Which join keeps all orders? | left | inner | right | cross || Missing cities become gaps.
@ What must fit? | The key column | The number of rows | The order | The file name || For example the customer number.
@ After a left join you have more rows. Why? | The key is doubled on the right | A mistake in pandas | Missing keys | Too few columns || Clean the right table first.

=== d-savedata | Saving and loading data | 6 | to_csv, read_csv, parquet, index, save
> CSV for sharing, Parquet for yourself.
& grid: question ; CSV ; Parquet | open in Excel ; yes ; no | keeps the types ; no ; yes | size ; large ; small | speed ; slow ; quick
Write CSV with «index=False», or you get a strange column "Unnamed: 0" next time.
~~~
import pandas as pd, io

df = pd.DataFrame(
    {
        "zip": ["01067", "80331"],
        "day": pd.to_datetime(["2026-01-05", "2026-02-01"]),
        "eur": [1.5, 2],
    }
)
text = df.to_csv(index=False)
print(text)
again = pd.read_csv(io.StringIO(text))
print(again.dtypes.astype(str).to_dict(), again.zip[0])
right = pd.read_csv(io.StringIO(text), dtype={"zip": str}, parse_dates=["day"])
print(right.zip[0], right.day.dt.month.tolist())
~~~
% Moving house: CSV is a pile of clothes without labels. Parquet is boxes with a list on each.
! A postcode is not a number. 01067 read as a number becomes 1067.
? Why is Parquet so much smaller? || It stores column by column. Values in one column are similar, so they can be packed well, and you can read only the columns you need.
@ Why index=False? | Otherwise the row numbers are saved as a column | It is faster | It sorts | It is required || Then read_csv finds "Unnamed: 0".
@ What does CSV forget? | The types | The rows | The names of the columns | The order || Dates become text.
@ Which one for a table you use every day? | Parquet | CSV | A picture | Word || Quick, small, with types.

=== d-units | Units, scales and silly mistakes | 5 | units, sanity check, order of magnitude, estimate
> Before you believe a number, ask: is it roughly the right size?
& bars: your estimate 100 | the result 104 | with a unit mistake 100000
Cents or euros, kilometres or miles, thousands or millions: most embarrassing mistakes are of this kind.
~~~
people = 340e6
cups_per_day = 1.5
print(f"{people * cups_per_day * 365 / 1e9:.0f} billion cups a year in the US, roughly")
speeds = [52, 48, 85, 50]  # one sensor sends km/h, the others mph
print([s for s in speeds if s > 1.5 * sorted(speeds)[len(speeds) // 2]])
prices = {"tea": 350, "cup": 899}  # in cents!
print({k: v / 100 for k, v in prices.items()})
~~~
% The bill in the café says 1,850 euros for two coffees. You do not need a calculator to know that something is wrong.
! Write the unit into the name: price_eur, weight_kg, time_s.
? How do you estimate something you do not know? || Break it into parts you can guess: how many people, how often, how much each. The mistakes partly cancel out, and you get the right number of zeros.
@ Best name for a column? | weight_kg | weight | w | column7 || Nobody has to ask.
@ Revenue jumps by a factor of 100. What do you check first? | Cents and euros | The colours | The weather | The font || Exactly 100 is suspicious.
@ What is an order of magnitude? | A factor of ten | A sorting | A unit | A large order || 10, 100, 1000.

=== d-rounding | Rounding and showing numbers honestly | 5 | round, significant digits, percent, precision
> Show as many digits as you really know, and not one more.
& vs: Too exact: 23.4781% of 41 people | Honest: about 23% (10 of 41)
Round only at the end. If you round in between, small mistakes add up.
~~~
x = [33.4, 33.3, 33.3]
print([round(v) for v in x], sum(round(v) for v in x), "instead of 100")
a = [1.4] * 10
print(round(sum(a)), sum(round(v) for v in a))
def show(v):
    for unit, size in (("B", 1e9), ("M", 1e6), ("k", 1e3)):
        if abs(v) >= size: return f"{v / size:.3g}{unit}"
    return f"{v:.3g}"
print([show(v) for v in (1234567, 98765, 12.3456, 7.2e9)])
~~~
% "The bridge is 100 years old." After three years you do not say "103", if 100 was a guess.
! Percentages that are rounded often add up to 99 or 101. Say so below the table.
? How many digits does a share from 40 people deserve? || None after the point. One single person more or less already changes it by 2.5 percent.
@ When do you round? | At the very end | After each step | Before you begin | Never || Calculate with everything, show little.
@ 10 of 41 people is best shown as | about 24% | 24.390244% | 0.2439 | 24.4% || Together with "10 of 41".
@ What does 3 significant digits of 98,765 give? | 98,800 | 98 | 98,765 | 99 || The first three digits count.

=== d-dupes | Finding and removing doubles | 6 | duplicates, drop_duplicates, dedupe, unique key
> First decide what makes a row "the same". Then decide which one stays.
& flow: what is the key? > count the doubles > look at a few > keep the newest
Exact doubles are easy. Nearly equal ones need a rule, for example the same email in small letters.
~~~
import pandas as pd

df = pd.DataFrame(
    {
        "mail": ["Ana@x.com", "ana@x.com ", "leo@x.com"],
        "city": ["A", "B", "C"],
        "t": [1, 2, 1],
    }
)
print(df.duplicated().sum(), "exact")
df["key"] = df.mail.str.strip().str.lower()
print(df[df.duplicated("key", keep=False)])
clean = df.sort_values("t").drop_duplicates("key", keep="last")
print(clean[["key", "city"]].values.tolist(), len(df) - len(clean), "removed")
~~~
% Two contacts "Mum" and "mum mobile" in your phone. The same person. But which number is the newer one?
! Two equal orders on one day can both be real. Not every double is a mistake.
? Why do doubles appear at all? || Data is loaded twice, people register again, or a join doubles rows. Find the reason, or they will be back tomorrow.
@ What does keep=False show? | All rows that have a double | None | Only the first | Only the last || Good for looking at them.
@ How do you keep the newest? | Sort by time and keep the last | keep="first" | Delete all | By chance || The order decides.
@ What comes before deleting? | Looking at some of them | A backup of the screen | A chart | Nothing || You want to know why they are there.

=== d-pipechain | Clean steps in a chain | 6 | method chaining, pipe, pipeline, readable
> Write the steps below each other in the order in which they happen.
& flow: raw > rename > filter > new column > group > sort
Each step gives a new table to the next one. No names like df2, df_new, df_final.
~~~
import pandas as pd
raw = pd.DataFrame({" City": ["a", "b", "a", None], "EUR ": ["10", "x", "30", "5"]})
def tidy_names(d): return d.rename(columns=lambda c: c.strip().lower())
out = (raw
    .pipe(tidy_names)
    .dropna(subset=["city"])
    .assign(eur=lambda d: pd.to_numeric(d.eur, errors="coerce"))
    .dropna(subset=["eur"])
    .groupby("city", as_index=False)["eur"].sum()
    .sort_values("eur", ascending=False))
print(out)
~~~
% A car wash: soap, brush, rinse, dry. You drive in at the front and come out clean at the back.
! If something looks odd, cut the chain in the middle and look. A chain of 25 steps should be two chains.
? What is pipe for? || To put your own function into the chain: .pipe(f, x=3) is f(table, x=3). So long steps get a name and can be tested.
@ What does each step get? | The result of the step before | The raw table | Nothing | A copy of all || That is the idea.
@ Why the lambda in assign? | It uses the table as it is at this moment | It is prettier | It is faster | It is required || The name raw would be the old table.
@ What is bad about df2, df3, df_final? | Nobody knows which one is right | They are slow | They are forbidden | They need more letters || And cells run in the wrong order make it worse.

=== d-sample | Working with a sample first | 6 | sample, stratified, reservoir, large files, nrows
> Try your code on a small part. Run it on everything when it works.
& flow: 1,000 rows: write the code > 100,000: check the speed > all of it
A random part is better than the first rows. The beginning of a file is often old or special.
~~~
import pandas as pd, numpy as np, random
df = pd.DataFrame({"kind": ["a"] * 950 + ["b"] * 50, "x": np.arange(1000)})
print(df.sample(100, random_state=0).kind.value_counts().to_dict())
print(df.groupby("kind").sample(frac=.1, random_state=0).kind.value_counts().to_dict())
def reservoir(stream, k, r=random.Random(1)):
    keep = []
    for i, v in enumerate(stream):
        if i < k: keep.append(v)
        elif (j := r.randint(0, i)) < k: keep[j] = v
    return keep
print(sorted(reservoir(range(10_000), 5)))
~~~
% Tasting the soup: one spoon is enough, if you have stirred it.
! Small groups can vanish in a sample. Take a part from each group.
? What is a reservoir sample good for? || For streams or files so large that you do not know how long they are. Each row has the same chance to be kept, and you need only one pass.
@ Why not simply the first 1,000 rows? | They are often not typical | They are slow to read | It is forbidden | They have no header || Files are often sorted by date.
@ What keeps rare groups in the sample? | Sampling in each group | A larger font | Sorting | Deleting the others || That is called stratified.
@ What does random_state do? | The same sample each time | A better sample | A larger one | Nothing || So others can repeat it.

=== d-chartlies | Charts that mislead | 6 | misleading, axis, truncated, dual axis, pie
> The same numbers can look like a drama or like nothing. Look at the axis first.
& vs: Axis from 97: 98 and 102; the second bar looks five times as high | From zero: 98 and 102; almost equal
Bars must start at zero, because we compare their length. Lines may start elsewhere, if you say so.
~~~
a, b = 98, 102
for start in (0, 97):
    print(
        f"axis from {start}: second bar is {(b - start) / (a - start):.2f} times as high"
    )
last, now = 0.001, 0.002
print(
    f"risk: +{(now / last - 1):.0%}, or {(now - last) * 1000:.0f} more in 1,000 people"
)
~~~
% A photo of a fish held close to the camera. The fish is real, its size is not.
! Two axes in one chart can show any relationship you like. Make two charts.
? How do you check a chart from somebody else? || Where does the axis begin? Which time is shown, and what came before? Is it a number or a rate? How many cases are behind it?
@ Which chart must start at zero? | A bar chart | A line chart | A scatter plot | A map || Length is what we compare.
@ "The risk has doubled!" What do you ask? | From what to what? | Which colour? | Who drew it? | How large is the chart? || From 1 to 2 in 1,000 is also double.
@ What is the trouble with two axes? | The scale is chosen freely | They are ugly | They are too small | Nothing || You can make the lines cross where you like.

=== d-colour | Colour and tables that are easy to read | 6 | colour, accessibility, palette, table design, contrast
> Use grey for everything and one strong colour for what matters.
& bars: other shops 40 | other shops 45 | other shops 38 | ours 62
About 1 man in 12 has trouble with red and green. Never let colour alone carry the message.
~~~
def light(hexa):
    r, g, b = (int(hexa[i : i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def contrast(a, b):
    x, y = sorted((light(a), light(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)

for t in ("#000000", "#767676", "#cccccc"):
    print(
        t,
        "on white:",
        round(contrast(t, "#ffffff"), 1),
        "fine" if contrast(t, "#ffffff") >= 4.5 else "too weak",
    )
~~~
% A choir in black, one singer in a red dress. You know at once where to look.
! A rainbow of ten colours tells nobody anything. Group the small ones as "other".
? What makes a table easy to read? || Numbers right, words left, the same number of digits, light lines or none, and sorted by the column that matters, not by the alphabet.
@ What is the best use of a strong colour? | One thing that matters | Everything | The background | The title only || The eye follows it.
@ Why not red and green alone? | Some people cannot tell them apart | They are ugly | They do not print | They are too bright || Add signs or words.
@ How should numbers stand in a table? | Right, with equal digits | Left | In the middle | By chance || Then you can compare them.

=== d-growth | Percent change, index and growth | 6 | percent change, growth rate, cagr, index, yoy
> Compare with a fair partner: the same month last year, not simply last month.
& plot: month; index, start = 100|shop A: 1,100 2,104 3,108 4,115|shop B: 1,100 2,98 3,103 4,101
An index sets the first value to 100. Then things of very different size fit into one chart.
~~~
import pandas as pd

s = pd.Series([100, 110, 99, 120], index=[2022, 2023, 2024, 2025])
print(s.pct_change().round(3).tolist())
print((s / s.iloc[0] * 100).round(1).tolist())
years = 3
print(f"on average {(s.iloc[-1] / s.iloc[0]) ** (1 / years) - 1:.1%} per year")
print(100 * 1.5 * 0.5, "after +50% and -50%")
m = pd.Series(range(1, 25))
print("against the same month last year:", m.pct_change(12).iloc[-1])
~~~
% Ice cream in December against November tells you nothing. Against last December it does.
! You cannot average growth rates. +50% and -50% is not 0, it is minus 25%.
? What does "1.8% per year on average" hide? || The way there. Two companies with the same average can have gone up steadily or been through a crash. Show the line, too.
@ From 80 to 100 is a change of | 25% | 20% | 80% | 1.25% || 20 divided by the old value 80.
@ What does an index of 120 mean? | 20% above the start | 120 pieces | 120% growth | Place 120 || The start is 100.
@ Which comparison suits seasonal sales? | The same month last year | The month before | The best month | The average of all shops || The season falls out.

=== d-hist | Histograms: the shape of a column | 6 | histogram, bins, distribution, skew, density
> A histogram shows where the values are, not only their average.
& bars: 0 to 10 euros 45 | 10 to 20 80 | 20 to 30 30 | 30 to 40 12 | 40 to 50 5
Look for one hill or two, a long tail, gaps, and a wall at one number.
~~~
import numpy as np
r = np.random.default_rng(1)
waits = np.r_[r.normal(5, 1, 600), r.normal(20, 2, 300)]       # two kinds of days
print("mean", waits.mean().round(1), "but almost nobody waits that long")
n, edges = np.histogram(waits, bins=12)
for a, b, k in zip(edges, edges[1:], n):
    print(f"{a:5.1f} to {b:5.1f} {'#' * (k // 10)}")
~~~
% Coats on hooks sorted by size: you see at once that there are many small ones and three giants.
! The width of the bins changes the picture. Try 10, 30 and 100.
? What does a hill at exactly 0 or 100 mean? || Often a limit: a form that allows only up to 100, or missing values that were filled with 0. It is a sign from the system, not from people.
@ What do two hills suggest? | Two groups are mixed | A mistake in Python | Too little data | A normal curve || Split them and look again.
@ Income has a long tail to the right. Which number describes it best? | The median | The mean | The maximum | The sum || A few very rich people pull the mean.
@ What is a bin? | A range of values | A waste of data | A missing value | A colour || All values in it are counted together.

=== d-boxplot | Box plots: many groups at a glance | 6 | boxplot, quartile, iqr, whisker, median
> A box holds the middle half of the values. The line in it is the median.
& cells: min Q1 *median* Q3 max | the box goes from Q1 to Q3, the whiskers go out to min and max
Points far outside are drawn one by one. «IQR» is the length of the box. More than 1.5 box lengths away counts as far.
~~~
import numpy as np

def box(v):
    q1, m, q3 = np.percentile(v, [25, 50, 75]).tolist()
    w = 1.5 * (q3 - q1)
    return dict(q1=q1, median=m, q3=q3, far=[x for x in v if x < q1 - w or x > q3 + w])

print(box([4, 5, 5, 6, 7, 7, 8, 9, 30]))
print(box([1, 2, 8, 9, 10, 11, 12, 18, 19]))
~~~
% A photo of a class: most children are in the middle, and at the edge stands one very tall one.
! A box plot hides two hills. Two very different groups can give the same box.
? What do you use when there are few points? || Show the points themselves, a little shaken so they do not cover each other. With 8 values a box pretends to know more than it does.
@ What is the line in the box? | The median | The mean | The maximum | The sum || Half of the values are below it.
@ How much of the data is in the box? | 50% | 25% | 75% | 100% || From the first to the third quarter.
@ When is a point drawn alone? | More than 1.5 IQR outside the box | When it is zero | When it is the median | Always || It is worth a look, not a mistake.

=== d-scatter | Scatter plots: do two things move together? | 6 | scatter, correlation, overplotting, trend
> One point for each thing: right is one number, up is the other.
& plot: size in m²; price in thousands|dots flats: 30,120 40,150 50,170 60,240 70,230 80,290 95,310 110,400|~rough line: 30,115 110,385
Look for direction, for how tight the cloud is, for curves, and for lonely points.
~~~
import numpy as np

x = np.array([1, 2, 3, 4, 5, 6, 7, 8.0])
r = np.random.default_rng(0)
for name, y in {
    "line": 2 * x + r.normal(0, 1, 8),
    "curve": (x - 4.5) ** 2,
    "one far point": np.r_[[3, 3, 3, 3, 3, 3, 3], 30],
}.items():
    print(f"{name:<14} r = {np.corrcoef(x, y)[0, 1]:.2f}")
~~~
% Throwing darts on two scales at the same time. The pattern of the holes tells the story.
! The curve has a correlation of 0 and still a perfect relationship. Always look at the picture.
? What if a hundred thousand points make one black blob? || Make the points see-through, take a sample, or count in small tiles with a heat map (hexbin).
@ What does r = 0 mean? | No straight-line relationship | No relationship at all | A mistake | A perfect one || Curves can hide behind it.
@ One far point can | create a correlation alone | change nothing | delete the others | only make the plot larger || Calculate once without it.
@ What helps against too many points? | See-through points or tiles | A larger font | More colours | Fewer axes || You see where it is dense.

=== d-heatmap | Heat maps: a table in colours | 5 | heatmap, matrix, correlation matrix, calendar
> Colour makes patterns in a large table visible at once.
& grid: , Mon, Tue, Sat | 8 h, 5, 6, 1 | 12 h, 20, 22, ==40== | 18 h, ==60==, 58, 35
Good for hours and weekdays, for correlations, for confusion matrices.
~~~
import numpy as np, pandas as pd

r = np.random.default_rng(0)
n = 3000
d = pd.DataFrame(
    {
        "day": r.integers(0, 7, n),
        "hour": r.choice([9, 12, 15, 18, 21], n, p=[0.1, 0.2, 0.15, 0.4, 0.15]),
    }
)
t = d.pivot_table(index="hour", columns="day", aggfunc="size", fill_value=0)
shade = " .:*#"
for h, row in t.iterrows():
    print(
        f"{h:>2} h  "
        + " ".join(shade[min(4, int(v / t.values.max() * 5))] * 2 for v in row)
    )
print("busiest:", t.stack().idxmax()[0], "h")
~~~
% A map of rain: nobody reads numbers, everyone sees where it is blue.
! For values around zero take two colours with white in the middle. Otherwise nobody sees plus and minus.
? Why sort the rows and columns? || By the alphabet the pattern is torn apart. Sorted by size or by similarity, blocks appear that you would never have seen.
@ When does a heat map help? | Two categories and one number | One number | Ten lines | A single text || For example day and hour.
@ Which colours for -1 to 1? | Two colours with a light middle | A rainbow | One colour | Grey only || Zero must be easy to see.
@ What makes patterns visible? | Sorting rows and columns well | More digits | A frame | A title || Similar things next to each other.

=== d-crosstab | Counting two things at once | 6 | crosstab, contingency, row percent, share
> A cross table counts how often two answers appear together.
& grid: , bought, not, share | mail A, 30, 70, 30% | mail B, 45, 105, 30%
Percent of the row, of the column or of everything: three different questions. Say which one you mean.
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "mail": ["A"] * 100 + ["B"] * 150,
        "buy": ["yes"] * 30 + ["no"] * 70 + ["yes"] * 45 + ["no"] * 105,
    }
)
print(pd.crosstab(d.mail, d.buy, margins=True))
print(pd.crosstab(d.mail, d.buy, normalize="index").round(2))
print(pd.crosstab(d.mail, d.buy, normalize="columns").round(2))
~~~
% "How many left-handed people play tennis" is not "how many tennis players are left-handed".
! More buyers from mail B does not mean that B is better. B went to more people.
? How do you know if a difference is more than luck? || With the chi-square test on the counts, not on the percentages. It compares with what you would expect if the two things had nothing to do with each other.
@ 30 of 100 or 45 of 150: which is better? | Both are equal | 45 | 30 | You cannot say || Both are 30%.
@ What does normalize="index" give? | Percent of each row | Percent of everything | Percent of each column | A sorted table || Each row adds up to 1.
@ What are margins? | The totals at the edge | The empty border | Mistakes | Colours || They help to check.

=== d-binning | Making groups out of numbers | 6 | binning, qcut, cut, quantile, age groups
> cut makes ranges of equal width, qcut makes groups with equally many people.
& vs: cut: 0-10, 10-20, 20-30; groups of different size | qcut: poorest quarter to richest quarter; the same number in each
Use ranges that mean something, if there are any: under 18, 18 to 64, over 65.
~~~
import pandas as pd

x = pd.Series([1, 2, 2, 3, 4, 8, 15, 90])
print(pd.cut(x, 3).value_counts(sort=False).tolist())
print(pd.qcut(x, 4, labels=["Q1", "Q2", "Q3", "Q4"]).value_counts(sort=False).tolist())
ages = pd.Series([17, 18, 64, 65])
print(
    pd.cut(
        ages, [0, 18, 65, 120], right=False, labels=["child", "adult", "senior"]
    ).tolist()
)
~~~
% Shoes in the shop: by size (cut), or in four shelves that are equally full (qcut).
! Grouping throws information away. For most models keep the number as it is.
? Why can a small change of the edges change the result? || Because people near an edge jump to another group. Try two different cuts. If the story changes, it was not a strong story.
@ Which one gives groups of equal size? | qcut | cut | groupby | round || q is for quantile.
@ Income is very skewed. What happens with cut? | Nearly all fall into one group | All groups are equal | It fails | It sorts || One very rich person stretches the ranges.
@ What does right=False change? | The left edge belongs to the group | The order | The colours | Nothing || 18 is then an adult.

=== d-weightedavg | Weighted averages | 6 | weighted average, weights, survey, mean of means
> Large groups must count more than small ones.
& grid: class, pupils, average | A, 10, 90 | B, 30, 70 | plain, , 80 | ==weighted==, , ==75==
The average of averages is only right if all groups have the same size.
~~~
import numpy as np, pandas as pd

d = pd.DataFrame({"n": [10, 30], "avg": [90, 70]})
print(d.avg.mean(), np.average(d.avg, weights=d.n))
s = pd.DataFrame(
    {"age": ["young", "old"], "asked": [80, 20], "real": [0.5, 0.5], "yes": [0.9, 0.3]}
)
print(
    "as asked",
    (s.yes * s.asked).sum() / 100,
    " as in the country",
    (s.yes * s.real).sum(),
)
~~~
% Mixing paint: a bucket of white and a spoon of red do not make pink from the middle.
! A table shows rates for ten countries. The bottom line is not the average of these ten numbers.
? How do surveys repair a bad sample? || They give weights: groups that answered too rarely count more. It helps with things you know, such as age. It cannot repair that angry people answer more often.
@ 10 pupils with 90 and 30 with 70 give | 75 | 80 | 85 | 70 || (900 + 2100) / 40.
@ When is the average of averages right? | When the groups are equally large | Always | Never | When they are sorted || Then all weights are equal.
@ What does a weight say? | How much a value counts | How heavy a file is | How sure you are | The order || For example the number of people.

=== d-pareto | The vital few: shares and Pareto | 6 | pareto, 80/20, cumulative share, lorenz, concentration
> Often a small part makes up most of the whole.
& plot: part of customers, largest first; share of sales|sales: 0,0 0.1,0.55 0.2,0.78 0.4,0.92 0.7,0.98 1,1|~all equal: 0,0 1,1
Sort from large to small, add up, divide by the total. Then read off: how many do I need for 80 percent?
~~~
import pandas as pd

s = pd.Series(
    {"Ana": 500, "Leo": 250, "Mei": 100, "Tom": 60, "Zoe": 50, "Ben": 40}
).sort_values(ascending=False)
c = s.cumsum() / s.sum()
print(c.round(2).to_dict())
print((c < 0.8).sum() + 1, "of", len(s), "customers bring 80%")
x = s.sort_values().values
n = len(x)
gini = 2 * sum((i + 1) * v for i, v in enumerate(x)) / (n * x.sum()) - (n + 1) / n
print("Gini", round(gini, 2))
~~~
% Your wardrobe: you wear a fifth of your clothes on most days.
! 80/20 is not a law of nature. Work it out for your data.
? What does it change? || You talk to the 20 most important customers yourself, and answer the thousand small ones with a good web page. And you ask what happens if the largest one leaves.
@ What do you do first? | Sort from large to small | Sort by name | Take a sample | Draw a pie || Then add up.
@ Two customers bring 75% of sales. What is that? | A risk and a chance | A mistake | Normal and unimportant | A Gini of 0 || If one leaves, it hurts.
@ What does Gini 0 mean? | All have the same | One has everything | Nobody has anything | A mistake || 1 would be: one has it all.

=== d-jsonnorm | From nested JSON to a flat table | 6 | json_normalize, explode, nested, flatten
> Decide first what one row should be. Then unfold the JSON to that level.
& flow: order with 3 items > one row per item > keep order number and customer
«json_normalize» opens dicts. «explode» makes one row for each thing in a list.
~~~
import pandas as pd

data = [
    {
        "id": 1,
        "who": {"name": "Ana", "city": "A"},
        "items": [{"p": "pen", "n": 2}, {"p": "cup", "n": 1}],
    },
    {"id": 2, "who": {"name": "Leo", "city": "B"}, "items": []},
]
print(pd.json_normalize(data, sep="_")[["id", "who_name", "who_city"]])
print(pd.json_normalize(data, record_path="items", meta=["id", ["who", "name"]]))
d = pd.DataFrame({"id": [1, 2], "tags": [["a", "b"], []]})
print(d.explode("tags"))
~~~
% Unpacking a suitcase: do you want a list of suitcases or a list of shirts?
! Order 2 has no items and disappears in the item table. explode keeps it with a gap.
? What do you do with two lists in one record? || Make two tables, each with the id. If you explode both, every thing of one list meets every thing of the other, and all counts are wrong.
@ What does record_path say? | Which list becomes the rows | Where the file is | The type | The order || meta brings the fields around it.
@ What does explode do? | One row for each thing in the list | Deletes lists | Joins texts | Sorts || The other columns are repeated.
@ An order with 3 items after explode: how often is the total counted? | 3 times | Once | Never | It is divided || Do not add up the total afterwards.

=== d-parsenum | Numbers hidden in text | 5 | parse numbers, currency, extract, units, clean
> "$1,200.50", "1.200,50 €" and "1.2k" are all numbers in disguise.
& flow: "$1,200.50" > take off signs > decide the comma > 1200.5
First find out which style you have. In much of Europe the comma is the decimal point.
~~~
import re, pandas as pd

def number(t):
    t = str(t).strip().lower()
    neg = t.startswith("(") or "-" in t
    f = {"k": 1e3, "m": 1e6}.get(t.rstrip(" €$)")[-1:], 1)
    d = re.sub(r"[^\d.,]", "", t)
    if not d:
        return None
    if "," in d and "." in d:
        d = (
            d.replace(",", "")
            if d.rfind(".") > d.rfind(",")
            else d.replace(".", "").replace(",", ".")
        )
    elif re.search(r",\d{1,2}$", d):
        d = d.replace(",", ".")
    else:
        d = d.replace(",", "")
    return (-1 if neg else 1) * float(d) * f

print(
    [number(t) for t in ("$1,200.50", "1.200,50 €", "1.2k", "(300)", "3,5 kg", "n/a")]
)
s = pd.Series(["12 x 30 cm", "5 x 8 cm"])
print(s.str.extract(r"(\d+) x (\d+)").astype(int).prod(axis=1).tolist())
~~~
% Foreign coins in your pocket: first see which country, then add up.
! "1.200" is 1.2 in New York and 1200 in Berlin. Text alone does not tell you. Ask where the data is from.
? How do you check such a cleaner? || Print every text that gave nothing, and compare the smallest and largest results with the original texts. Mistakes sit at the ends.
@ What is "1.200,50"? | 1200.5 in European style | 1.2 | An error | 120050 || The last sign is the decimal one.
@ What does (300) mean in accounting? | Minus 300 | 300 | A note | Missing || Brackets are minus.
@ What do you do with "n/a"? | Make it missing | Make it 0 | Delete the column | Leave it as text || 0 would be a lie.

=== d-surveys | Surveys: asking so that the answer is true | 6 | survey, likert, bias, question, response rate
> The way you ask changes what you hear.
& vs: Leading: "How much did you love our great service?" | Neutral: "How satisfied were you?"; 1 very unhappy to 5 very happy
Three things to watch: who answers, how the question sounds, and what people do not want to admit.
~~~
import pandas as pd

sent, back = 5000, 400
print(f"response rate {back / sent:.0%}")
a = pd.Series([5] * 180 + [4] * 60 + [3] * 20 + [2] * 40 + [1] * 100)
print(
    "mean",
    round(a.mean(), 1),
    " but:",
    a.value_counts(normalize=True).sort_index().round(2).to_dict(),
)
print(
    "top two:",
    round((a >= 4).mean(), 2),
    " promoters minus critics:",
    round((a == 5).mean() - (a <= 2).mean(), 2),
)
~~~
% Asking in the gym "How often do you exercise?" You only meet people who are there.
! A mean of 3.5 can mean "everyone so-so" or "half love it, half hate it". Show the bars.
? What if only 8% answer? || The 92% may think differently. Compare what you know about both groups, remind them once, and write the rate into the report. More answers of the same kind do not help.
@ Which question is neutral? | How satisfied were you? | Why is it so good? | You liked it, right? | Do you agree it is great? || It does not push.
@ What is missing in a survey among customers? | Those who have left | Young people | Women | The happy ones || They would tell you the most.
@ "Is it cheap and quick?" What is wrong? | Two questions in one | Too short | Too polite | Nothing || One answer cannot fit both.

=== d-interactive | Interactive charts and small apps | 5 | plotly, streamlit, altair, interactive, tooltip
> Let people ask their own small questions: point, filter, zoom.
& flow: data > chart with tooltips > filter > app that others can open
**Plotly** and **Altair** make charts you can touch. **Streamlit** turns a script into a small web app.
~~~norun
import plotly.express as px
fig = px.scatter(df, x="size", y="price", color="city", hover_data=["street"])
fig.write_html("flats.html")

# app.py, start it with: streamlit run app.py
import streamlit as st
city = st.selectbox("City", sorted(df.city.unique()))
st.metric("Median price", f"{df[df.city == city].price.median():,.0f}")
st.plotly_chart(px.histogram(df[df.city == city], x="price"))
~~~
% A museum with glass cases, or one where you may touch things.
! An app with fifteen filters means that you did not decide what matters.
? When is a still picture better? || When you have one message, in a report or on a slide. Most people never touch the filter, so the first view must already tell the story.
@ What does Streamlit do? | Turns a Python script into a web app | Cleans data | Trains models | Stores tables || No web knowledge needed.
@ What is a tooltip? | A small box when you point at something | A tool | A title | A table || Good for details.
@ What should the first view show? | The main message | All filters | An empty page | The raw table || Most people stop there.

=== d-funnel | Funnels: where do people drop out? | 6 | funnel, conversion, step, drop-off
> Follow the same people from step to step and look for the largest loss.
& bars: visit 1000 | product 600 | cart 180 | paid 90
Compare each step with the one before, not only with the beginning.
~~~
import pandas as pd

e = pd.DataFrame(
    {
        "u": [1, 1, 1, 2, 2, 3, 4, 4, 4, 4, 5],
        "step": [
            "visit",
            "cart",
            "paid",
            "visit",
            "cart",
            "visit",
            "visit",
            "cart",
            "cart",
            "paid",
            "paid",
        ],
    }
)
steps, left, out = ["visit", "cart", "paid"], None, []
for s in steps:
    now = set(e.u[e.step == s])
    left = now if left is None else left & now
    out.append(len(left))
print(dict(zip(steps, out)))
print([f"{b / a:.0%}" for a, b in zip(out, out[1:])], f"total {out[-1] / out[0]:.0%}")
~~~
% A hose with holes. You do not repair the smallest hole first.
! User 5 paid without a visit. That is a hole in the tracking, not a miracle. Count such cases.
? Why set a time limit? || Someone who visits today and buys in a year did not buy because of this visit. Say "within 7 days", and leave out people who have not had 7 days yet.
@ 1000, 600, 180, 90: where is the largest loss as a share? | From product to cart | From visit to product | From cart to paid | At the start || Only 30% go on.
@ Why count people and not clicks? | One person can click many times | Clicks are free | People are round | It is quicker || Otherwise the steps do not fit.
@ What is the total conversion here? | 9% | 50% | 90% | 18% || 90 of 1000.

=== d-retention | Retention: do they come back? | 6 | retention, cohort, churn, day 7, curve
> Group people by their first week and see how many are still there later.
& grid: started, week 0, week 1, week 2 | Jan 5, 100%, 40%, 30% | Jan 12, 100%, 45%, 36% | Jan 19, 100%, 52%,
If the curve gets flat, a core of people stays. If it goes to zero, new users only fill a leaking bucket.
~~~
import pandas as pd

d = pd.DataFrame(
    {"u": [1, 1, 1, 2, 2, 3, 3, 4, 4, 5], "week": [0, 1, 2, 0, 2, 1, 2, 1, 2, 1]}
)
d["start"] = d.groupby("u").week.transform("min")
d["age"] = d.week - d.start
t = d.groupby(["start", "age"]).u.nunique().unstack()
print(t)
print(t.div(t[0], axis=0).round(2))
~~~
% A gym in January: full. In March you see who really stays.
! The youngest groups have not had the time yet. An empty cell is "not yet", not zero.
? What does a table by starting week show that an average hides? || Whether newer people stay longer than older ones. The total can fall while each new group is better, simply because the mix changes.
@ What is a cohort? | People who started at the same time | All users | The best customers | A test || They are compared at the same age.
@ A curve that becomes flat means | a core stays | everybody leaves | a mistake | growth stops || That is what you hope for.
@ The last cells of a cohort table are empty because | the time has not come yet | all have left | data is lost | it is a holiday || Do not fill them with 0.

=== d-rfm | Customer groups with RFM | 6 | rfm, recency, frequency, monetary, segments
> Three numbers describe a customer well: how long ago, how often, how much.
& hub: customer | Recency: days since the last order | Frequency: number of orders | Monetary: money in total
Cut each into groups, and you get simple names: champions, new ones, sleeping ones, lost ones.
~~~
import pandas as pd

o = pd.DataFrame(
    {
        "who": ["ana"] * 5 + ["leo"] * 2 + ["mei"] + ["tom"] * 4,
        "day": pd.to_datetime(
            ["2026-05-0%d" % i for i in range(1, 6)]
            + [
                "2026-01-02",
                "2026-01-20",
                "2026-05-06",
                "2025-10-01",
                "2025-11-01",
                "2025-11-15",
                "2025-12-01",
            ]
        ),
        "eur": [50] * 5 + [10, 20, 15] + [80] * 4,
    }
)
now = pd.Timestamp("2026-05-10")
r = o.groupby("who").agg(
    R=("day", lambda d: (now - d.max()).days), F=("day", "size"), M=("eur", "sum")
)

def name(x):
    if x.R <= 30:
        return "champion" if x.F >= 4 else "new"
    return "wake up!" if x.M >= 200 else "sleeping"

r["group"] = r.apply(name, axis=1)
print(r)
~~~
% Your friends: the one you see each week, the new neighbour, and the old friend you should call again.
! The limits (30 days, 4 orders) are yours. For cars 30 days is nonsense, for bread it is long.
? Why not start with k-means? || Because everyone in the company understands "bought in the last 30 days, at least 4 times". A cluster number 3 needs a translator. Use clustering if the simple rule is not enough.
@ What does recency measure? | Time since the last order | Number of orders | Money | Age || Small is good.
@ Tom spent a lot, but long ago. What do you do? | Write to him personally | Forget him | Give him nothing | Ask for money || Winning him back is worth it.
@ Who sets the limits? | You, to fit the business | A law | pandas | The customers || Look at the usual distance between orders.

=== d-ltv | What is a customer worth? | 6 | ltv, cac, margin, churn, payback
> Lifetime value is what you earn from one customer before they leave.
& flow: margin per month 10 > leaves with 5% per month > stays 20 months > worth 200
With a steady rate of leaving, the average stay is 1 divided by the churn rate.
~~~
def ltv(margin, churn, discount=0.0):
    keep = (1 - churn) / (1 + discount)
    return margin / (1 - keep)
print(ltv(10, .05), round(ltv(10, .05, .01)))
cost = 90
print("worth it:", ltv(10, .05) / cost > 2, " paid back after", cost / 10, "months")
print([round(ltv(10, c)) for c in (.02, .05, .1)])
~~~
% An apple tree: what matters is how many apples it gives before it dies, not the first apple.
! Use the margin, not the sales. If 100 euros of sales leave you 10, the customer is worth ten times less than you think.
? What is weak about the simple formula? || New customers leave much faster than old ones, so one rate for all is wrong. Better: add up the real earnings of older groups month by month, and predict only the rest.
@ Churn 4% per month: how long do they stay on average? | 25 months | 4 months | 96 months | 40 months || 1 / 0.04.
@ What does CAC mean? | What it costs to win a customer | A kind of tax | The churn | A discount || It should be clearly below the LTV.
@ Halving the churn does what to the LTV? | It doubles it | It halves it | Nothing | It adds 50% || Keeping people is powerful.

=== d-northstar | Good metrics, bad metrics | 6 | north star, vanity metric, guardrail, goodhart
> A good metric moves when things really get better, and tells you what to do.
& vs: Vanity: total sign-ups ever; can only go up | Useful: people who finish a lesson each week; can fall, and then you act
Pick one main metric and two or three guards that must not get worse.
~~~
import pandas as pd

w = pd.DataFrame(
    {
        "new": [100, 120, 150, 200],
        "active": [80, 82, 79, 75],
        "complaints": [2, 2, 5, 9],
    }
)
w["total_signups"] = w.new.cumsum()
for c in ("total_signups", "active", "complaints"):
    print(f"{c:<14}", w[c].tolist(), "up" if w[c].iloc[-1] > w[c].iloc[0] else "down")
~~~
% Losing weight: the scale is one number. Health, sleep and mood are the guards.
! When a measure becomes a target, people learn to feed the measure. That is called Goodhart's law.
? How do you test a metric before you use it? || Ask: how could someone raise it without helping anybody? If you find an easy way, add a guard against it or choose another one.
@ Which is a vanity metric? | All downloads since the start | Weekly active users | Share of returned goods | Time until help comes || It can never fall.
@ What is a guardrail? | A metric that must not get worse | The main goal | A forecast | A limit of money || It stops you from winning in the wrong way.
@ Call centres are paid for short calls. What happens? | They hang up quickly | Service gets better | Nothing | Calls get longer || The measure gets better, the help does not.

=== d-season | Trend, season and rest | 6 | seasonality, trend, decomposition, stl, time series
> A time series is a slow trend, a repeating pattern and what is left over.
& stack: what you see | trend: slowly up | season: high on Saturdays | rest: surprises
Take the first two away, and the surprises become visible.
~~~
import numpy as np, pandas as pd

r = np.random.default_rng(0)
n = 70
s = pd.Series(
    100
    + np.arange(n) * 0.5
    + np.tile([0, 0, 0, 5, 15, 40, 30], 10)
    + r.normal(0, 2, n),
    index=pd.date_range("2026-01-05", periods=n),
)
s.iloc[40] -= 35
trend = s.rolling(7, center=True).mean()
season = (s - trend).groupby(s.index.dayofweek).median()
rest = s - trend - s.index.dayofweek.map(season).values
print(season.round().astype(int).tolist())
print("surprise:", rest.abs().idxmax().date(), round(rest[rest.abs().idxmax()]))
~~~
% Listening to a band: bass, melody, and one string that is out of tune.
! Holidays move from year to year. Easter is not in the same week, so mark such days yourself.
? Plus or times? || If December is always 200 higher, add. If it is always 30% higher, multiply, which means: take the logarithm first. Look if the waves grow with the trend.
@ What is left when trend and season are gone? | The rest, with the surprises | Nothing | The mean | The future || That is where you look for reasons.
@ Why a moving average over 7 days? | Each weekday is in it once | Seven is lucky | It is quicker | It is the maximum || The weekly pattern cancels out.
@ The waves get larger as the sales grow. What do you do? | Take the logarithm | Delete the waves | Take a mean | Nothing || Then times becomes plus.

=== d-timezones | Time zones without tears | 6 | timezone, utc, dst, tz_convert, localize
> Store everything in UTC. Convert only when you show it.
& flow: local time > tz_localize: say which zone it was > UTC in the table > tz_convert: show it in Austin
A time without a zone is like a price without a currency.
~~~
import pandas as pd

t = pd.to_datetime(["2026-03-07 23:30", "2026-07-07 23:30"])
u = t.tz_localize("America/Chicago").tz_convert("UTC")
print([str(x) for x in u])
print([str(x) for x in u.tz_convert("Asia/Kolkata")])
d = pd.date_range("2026-03-08 00:00", periods=4, freq="h", tz="America/Chicago")
print([x.strftime("%H:%M") for x in d])
a = pd.Timestamp("2026-03-07 12:00", tz="America/Chicago")
print((a + pd.Timedelta(days=1)).hour, (a + pd.DateOffset(days=1)).hour)
~~~
% Calling your family in India: you first ask "What time is it there?"
! On the night when the clocks change there is one hour missing in spring and one hour double in autumn.
? In which zone do you count "orders per day"? || In the zone of the business, not in UTC. For a shop in Texas a UTC day ends at 6 or 7 in the evening, and evening sales move to the next day.
@ What do you store? | UTC | Local time without a zone | Text | The day only || It has no summer time.
@ localize or convert: which one changes the moment? | Neither, localize names the zone, convert shows another clock | localize | convert | Both || Only the look changes.
@ Why is one day not always 24 hours? | Summer time starts or ends | Leap seconds | The moon | Rounding || Then it has 23 or 25.

=== d-asof | Joining on "the last value before" | 6 | merge_asof, as-of join, point in time, nearest
> An as-of join takes, for each row, the newest known value at that moment.
& grid: order at, price valid from, price taken | 10:05, 10:00, 3.00 | 10:20, 10:15, 3.20 | 09:50, none, missing
Both tables must be sorted by time. It is the right way to build training data without looking into the future.
~~~
import pandas as pd

o = pd.DataFrame(
    {
        "t": pd.to_datetime(
            ["2026-01-01 09:50", "2026-01-01 10:05", "2026-01-01 10:20"]
        ),
        "n": [1, 2, 3],
    }
)
p = pd.DataFrame(
    {"t": pd.to_datetime(["2026-01-01 10:00", "2026-01-01 10:15"]), "price": [3.0, 3.2]}
)
print(pd.merge_asof(o, p, on="t"))
print(pd.merge_asof(o, p, on="t", tolerance=pd.Timedelta("4min")).price.tolist())
print(pd.merge_asof(o, p, on="t", direction="nearest").price.tolist())
~~~
% What was the price of bread when you bought it? Not today's price, and not the average.
! direction="nearest" can take a value from the future. For models that is leakage.
? What does point-in-time correct mean? || For each training row you use only what was known at that moment. A customer's total spending today must not be used for a decision from last year.
@ What does an as-of join take? | The last value before the moment | The next value | The mean | The first value ever || The newest one that was known.
@ What must be true for both tables? | Sorted by time | The same length | No gaps | The same names || Otherwise you get an error.
@ What does tolerance do? | Limits how old the value may be | Rounds | Allows mistakes | Sorts || Too old means missing.

=== d-sessions | From clicks to visits | 6 | session, sessionize, event log, gap, clickstream
> A new visit begins when there was a long pause.
& cells: 10:00 10:04 10:10 *14:30* 14:31 | pause of more than 30 minutes: a new visit
Work out the pause to the last event of the same person, mark long pauses, and count them up.
~~~
import pandas as pd

e = pd.DataFrame(
    {
        "u": ["a"] * 5 + ["b"] * 2,
        "t": pd.to_datetime(
            ["10:00", "10:04", "10:10", "14:30", "14:31", "10:05", "10:50"],
            format="%H:%M",
        ),
    }
).sort_values(["u", "t"])
pause = e.groupby("u").t.diff()
e["visit"] = (pause.isna() | (pause > pd.Timedelta("30min"))).groupby(e.u).cumsum()
s = e.groupby(["u", "visit"]).t.agg(
    start="min", clicks="size", mins=lambda x: (x.max() - x.min()).seconds // 60
)
print(s.assign(start=s.start.dt.strftime("%H:%M")))
~~~
% A phone call: after a long silence you say "Are you still there?" After thirty minutes it is a new call.
! A visit with one click has a length of 0 minutes. Nobody knows how long the person really read.
? Why 30 minutes? || It is a custom, not a law. Draw the pauses as a histogram. Often there is a valley between short and long ones. Cut there.
@ What marks a new visit? | A long pause | A new page | A new day only | A purchase || Usually more than 30 minutes.
@ What does cumsum do here? | Numbers the visits | Adds up times | Sorts | Counts users || Each True adds 1.
@ Which step must come before diff? | Sorting by person and time | Rounding | Deleting | A chart || Otherwise the pauses are nonsense.

=== d-robust | Robust numbers: median, MAD, winsorizing | 6 | robust, median, mad, trimmed mean, winsorize
> Robust numbers hardly move when a few values are crazy.
& grid: data, mean, median | 5 6 7 8 9, 7, 7 | 5 6 7 8 900, ==185==, 7
MAD is the median distance from the median. Times 1.4826 it can be compared with a standard deviation.
~~~
import numpy as np

x = np.array([5, 6, 7, 8, 9, 6, 7, 900.0])
med = np.median(x)
mad = np.median(abs(x - med)) * 1.4826
print("std", x.std().round(1), " MAD", mad.round(2))
print("far away:", x[abs(x - med) / mad > 3.5])
lo, hi = np.percentile(x, [10, 80])
print("winsorized mean", np.clip(x, lo, hi).mean().round(2))
s = np.sort(x)
print("trimmed mean", s[1:-1].mean().round(2))
~~~
% Judges in figure skating: the highest and the lowest mark are thrown away.
! The usual rule "more than 3 standard deviations" often misses the outlier, because the outlier makes the standard deviation large.
? When should you not use the median? || When the total matters. A shop lives from the sum of all sales, and the few very large orders are part of it. Then report both.
@ What does the mean do with one value of a million? | It follows it | It ignores it | It becomes the median | Nothing || The median stays.
@ What does winsorizing do? | Pulls extreme values to a limit | Deletes them | Doubles them | Sorts || The row stays in the data.
@ How many crazy values can a median stand? | Almost half | One | None | All || Its breakdown point is 50%.

=== d-impute | Filling gaps with thought | 6 | imputation, knn imputer, mice, missing indicator, mnar
> Why is it missing? The answer decides how you may fill it.
& vs: By chance: a sensor fell out; filling is fine | For a reason: rich people skip the income question; the gap itself is a message
Fill from similar rows, and add a column that says "this was missing".
~~~
import numpy as np, pandas as pd
from sklearn.impute import KNNImputer, SimpleImputer

r = np.random.default_rng(0)
n = 400
h = r.normal(170, 10, n)
w = h - 100 + r.normal(0, 4, n)
d = pd.DataFrame({"h": h, "w": w})
gap = r.random(n) < 0.3
x = d.copy()
x.loc[gap, "w"] = np.nan
for name, m in (
    ("mean", SimpleImputer()),
    ("similar people", KNNImputer(n_neighbors=10)),
):
    f = m.fit_transform(x)[:, 1]
    print(
        f"{name:<15} mistake {abs(f - w)[gap].mean():.1f} kg, spread {f.std():.1f} instead of {w.std():.1f}"
    )
~~~
% A crossword: you do not write any letter, you look at the words around it.
! Filling with the mean makes the data look calmer than it is, and weakens every relationship.
? What is multiple imputation? || You fill the gaps several times with a bit of chance, run the analysis on each version, and combine the results. So the uncertainty of the guess stays visible.
@ What is the first question? | Why is it missing? | Which model? | How large is the file? | Who is it? || The reason decides.
@ What does a missing flag bring? | The model can learn from the gap | More memory | Prettier tables | Nothing || Sometimes the gap is the best clue.
@ Where do you fit the imputer? | On the training data only | On everything | On the test data | Anywhere || Otherwise it is leakage.

=== d-texteda | Looking at text data | 6 | text, word count, n-gram, length, keyness
> Before any model, count: how long, how often, which words are special for one group?
& bars: "the" in both 90 | "slow" in bad reviews 40 | "love" in good reviews 55
The most common words say nothing. Compare two groups, and the interesting ones appear.
~~~
from collections import Counter
from math import log

good = ["love this cup", "love the colour", "great cup love it"]
bad = ["slow delivery", "cup broken and slow answer", "slow slow slow"]
c = [Counter(w for t in g for w in t.split()) for g in (good, bad)]
n = [sum(x.values()) for x in c]
score = {
    w: log((c[0][w] + 0.5) / (n[0] + 1)) - log((c[1][w] + 0.5) / (n[1] + 1))
    for w in c[0] | c[1]
}
s = sorted(score, key=score.get)
print("bad:", s[:2], " good:", s[-2:][::-1])
print("lengths", [len(t.split()) for t in good + bad])
~~~
% Two bookshelves. You do not count how often "and" appears. You look for what stands only on one of them.
! Read fifty texts yourself. No chart replaces that.
? What do doubles tell you in texts? || Copied texts are often adverts, robots or templates. They can fill half of your data and make a model look better than it is.
@ Which words describe a group best? | Those much more common there than elsewhere | The most common | The longest | The first || Compare the two shares.
@ Why add 0.5? | So that words with 0 do not break the logarithm | To round | For luck | To sort || log(0) does not exist.
@ What do you do before any model? | Read some examples | Train it | Buy a server | Translate || You learn what is in it.

=== d-images | Pictures are numbers | 6 | image, pixel, rgb, channel, resize
> A picture is a table of brightness values, three of them for colour.
& nest: height | width | red, green, blue: 0 to 255
A photo with 12 million pixels has 36 million numbers. Models usually get a small version of it.
~~~
import numpy as np

im = np.zeros((4, 6, 3), np.uint8)
im[:, 3:] = [255, 200, 0]
im[0, 0] = 255
print(im.shape, im.nbytes, "bytes")
grey = im @ [0.299, 0.587, 0.114]
print(grey.astype(int)[0])
small = im.reshape(2, 2, 3, 2, 3).mean((1, 3))
print(small.shape)
flip = im[:, ::-1]
print(flip[0, 0], (im.astype(float) / 255).max())
print(np.uint8(250) + np.uint8(10))
~~~
% A mosaic: from far away a face, from close by small stones with one colour each.
! uint8 starts again at 0 after 255: 250 + 10 is 4. Change to float before you calculate.
? What should you check in a folder of pictures? || Broken files, sizes, black and white mixed with colour, rotated phone photos, doubles, and whether one class was always taken in the same room.
@ What is the shape of a colour picture? | height, width, 3 | width, height | 3 only | height · width || PyTorch wants the 3 first.
@ Why make pictures smaller? | Less work, and often enough | They look better | To hide faces | It is required by law || Details may be lost, so check.
@ What does dividing by 255 do? | Brings values between 0 and 1 | Makes it black | Rotates it | Saves space || Networks like small numbers.

=== d-audio | Sound and sensors as data | 6 | audio, sampling rate, spectrogram, fourier, sensor
> Sound is a long row of numbers. A spectrogram shows which tones are in it, and when.
& flow: wave > short windows > Fourier: which tones? > a picture of time and tone
The sampling rate says how many numbers per second. With 16,000 you can catch tones up to 8,000.
~~~
import numpy as np

sr = 8000
t = np.arange(sr) / sr
x = np.where(
    t < 0.5, np.sin(2 * np.pi * 440 * t), np.sin(2 * np.pi * 880 * t)
) + np.random.default_rng(0).normal(0, 0.3, sr)
w = 1000
for i in range(0, sr, 2000):
    f = abs(np.fft.rfft(x[i : i + w] * np.hanning(w)))
    print(f"{i / sr:.2f} s: loudest tone {f.argmax() * sr / w:.0f} Hz")
print("one hour:", 16000 * 3600 / 1e6, "million numbers")
~~~
% Sheet music: from left to right is time, up and down is the tone.
! Two recordings with different sampling rates cannot be mixed. Bring them to the same one first.
? Why short windows and not the whole recording? || The whole recording tells you which tones are in it, but not when. A window that is too short cannot tell low tones apart. About 25 thousandths of a second is usual for speech.
@ What does a sampling rate of 16,000 mean? | 16,000 values per second | 16,000 seconds | 16 tones | A loud sound || The highest tone is half of it.
@ What does a spectrogram show? | Tones over time | The volume only | The words | The length || Speech models often look at such pictures.
@ What does the Fourier transform find? | Which tones are in it | The speaker | The words | Mistakes || It takes the wave apart.

=== d-testing | Tests for data | 6 | data test, assertion, great expectations, pandera, check
> Write down what must always be true, and let the computer check it every day.
& flow: new data > checks > all fine: load > something wrong: stop and tell
Good checks: not empty, keys unique, no impossible values, about as many rows as yesterday.
~~~
import pandas as pd

def check(d, yesterday):
    rules = {
        "not empty": len(d) > 0,
        "id is unique": d.id.is_unique,
        "age 0 to 120": d.age.between(0, 120).all(),
        "city known": d.city.isin(["A", "B"]).all(),
        "rows like yesterday": 0.5 < len(d) / yesterday < 2,
        "few gaps": d.age.isna().mean() < 0.05,
    }
    return [k for k, ok in rules.items() if not ok]

print(
    check(pd.DataFrame({"id": [1, 2, 3], "age": [30, 41, 25], "city": list("ABA")}), 3)
)
print(
    check(
        pd.DataFrame({"id": [1, 1, 3], "age": [30, 410, 25], "city": list("ABX")}), 90
    )
)
~~~
% The baker presses each loaf before it goes on the shelf. One second, and no angry customers.
! A check that shouts every day is soon ignored. Tune it, or throw it away.
? Stop everything or only warn? || Stop if wrong data would do harm, for example with prices or doubles. Warn if it is only unusual. Put bad rows aside in a table of their own, so that the good ones can go on.
@ Where should the check stand? | Before the data is used | After the report | Once a year | Nowhere || The earlier, the cheaper.
@ Which check finds a broken download? | Number of rows compared to yesterday | The colour | The names of files | The type of id || Half as many rows is a sign.
@ What do you do with a noisy check? | Tune it | Ignore it | Add three more | Send it to all || Otherwise nobody looks any more.

=== d-pii | Personal data: handle with care | 7 | pii, gdpr, anonymize, pseudonym, k-anonymity
> Collect less, hide what you can, and delete what you no longer need.
& grid: data ; what you do | name, email ; replace with a code | date of birth ; keep only the year | postcode ; keep the first digits | free text ; look for names in it
Taking away names is not enough. Postcode, birthday and sex together often point to one single person.
~~~
import pandas as pd, hashlib, hmac

d = pd.DataFrame(
    {
        "name": ["Ana", "Leo", "Mei", "Tom"],
        "zip": ["78701", "78702", "78701", "75201"],
        "born": [1990, 1991, 1994, 1950],
    }
)
key = b"keep me somewhere safe"
d["code"] = [hmac.new(key, n.encode(), hashlib.sha256).hexdigest()[:8] for n in d.name]
s = d.assign(zip=d.zip.str[:2], decade=d.born // 10 * 10)
g = s.groupby(["zip", "decade"]).size()
print(g)
print("smallest group:", g.min(), "-> Tom can still be found")
print(s.drop(columns=["name", "born"]).columns.tolist())
~~~
% A photo with a black bar over the eyes. Everyone in the village still knows who it is.
! A plain hash of an email is not anonymous. Anyone can hash a list of emails and compare.
? What is k-anonymity? || Each combination of the visible fields must fit at least k people. With k = 5 nobody can be told apart from four others. It does not help if all five have the same illness.
@ What is the best protection? | Not to collect it at all | A long password | A hash | A copy || What you do not have cannot leak.
@ Pseudonymous means | a code instead of the name, but a way back exists | nobody can ever know | deleted | public || So the rules still apply.
@ Which three fields together often identify a person? | Postcode, birthday, sex | Shoe size, colour, day | Name of the pet | Country and age || Studies in the US have shown it.

=== d-documents | Getting data out of PDFs and scans | 6 | pdf, ocr, table extraction, scan, layout
> A PDF knows where each letter stands, but not what a table is.
& tree: PDF | text inside: pdfplumber, tables by position | only a picture: OCR reads the letters | difficult layout: a model that sees
First find out which kind you have: can you mark the text with the mouse?
~~~
words = [
    (10, 100, "Tea"),
    (200, 100, "3.50"),
    (10, 120, "Green"),
    (55, 121, "cup"),
    (200, 119, "8.00"),
    (10, 160, "Sum"),
    (200, 160, "11.50"),
]
rows = {}
for x, y, w in sorted(words, key=lambda t: (t[1], t[0])):
    k = next((r for r in rows if abs(r - y) < 6), y)
    rows.setdefault(k, []).append((x, w))
table = [
    (
        " ".join(w for x, w in sorted(r) if x < 150),
        float(next(w for x, w in r if x >= 150)),
    )
    for r in rows.values()
]
print(table)
print("adds up:", abs(sum(v for n, v in table if n != "Sum") - table[-1][1]) < 0.01)
~~~
% Reading a newspaper through a hole in a sheet of paper. You see words, and must guess the columns yourself.
! OCR mixes up 0 and O, 1 and l, 5 and S. Check the numbers with a sum.
? When do you use a model that can see? || When each document looks different. It is flexible, but it can invent a number. Ask for the place where it found it, and check sums and dates with normal code.
@ What is OCR? | Turning a picture of text into text | A file format | A table | A printer || It reads pixels.
@ How do you check a read invoice? | Do the lines add up to the total? | Look at the colour | Read it twice | Trust it || Totals are a present.
@ You cannot mark the text. What is it? | A scan | A table | Protected by law | Broken || Then you need OCR.

=== d-memory | Fitting more into memory | 5 | memory, dtype, category, downcast, chunks
> Smaller types can shrink a table to a tenth, without losing anything.
& bars: as loaded 100 | numbers downcast 55 | text as category 12
Look at «memory_usage(deep=True)» first. Text is almost always the largest part.
~~~
import pandas as pd, numpy as np

n = 100_000
r = np.random.default_rng(0)
d = pd.DataFrame(
    {
        "city": r.choice(["Austin", "Dallas", "Houston"], n),
        "n": r.integers(0, 100, n),
        "x": r.random(n),
    }
)
mb = lambda d: d.memory_usage(deep=True).sum() / 1e6
a = mb(d)
s = d.assign(
    city=d.city.astype("category"),
    n=pd.to_numeric(d.n, downcast="integer"),
    x=d.x.astype("float32"),
)
print(f"{a:.1f} MB -> {mb(s):.1f} MB", s.dtypes.astype(str).to_dict())
~~~
% Packing for a flight: roll the shirts, leave the hairdryer. The same trip, half the suitcase.
! float32 has about 7 exact digits. For money or ids that is not enough.
? What if it still does not fit? || Load only the columns you need, read in chunks and add up the parts, or let DuckDB ask the file directly. A bigger machine is the last idea, but sometimes the cheapest.
@ What usually takes the most memory? | Text columns | Numbers | The index | Dates || Each text is an object of its own.
@ When does category help? | Few different values | All values different | Numbers with decimals | Never || Each value is stored once.
@ What is int8 good for? | Whole numbers from -128 to 127 | All numbers | Text | Money || Above that it breaks.

=== d-chunks | Files larger than your memory | 6 | chunksize, streaming, out of core, aggregate, duckdb
> Read a part, keep only the small result, forget the part, go on.
& cycle: read 100,000 rows > sums and counts > add to the total
It works for everything that can be put together from parts: sums, counts, smallest, largest. An average needs sum and count.
~~~
import pandas as pd, io, numpy as np

r = np.random.default_rng(0)
f = io.StringIO(
    pd.DataFrame({"k": r.choice(list("abc"), 10_000), "x": r.random(10_000)}).to_csv(
        index=False
    )
)
total = None
for part in pd.read_csv(f, chunksize=2500):
    g = part.groupby("k").x.agg(["sum", "count"])
    total = g if total is None else total.add(g, fill_value=0)
print((total["sum"] / total["count"]).round(3).to_dict())
f.seek(0)
print(pd.read_csv(f).groupby("k").x.mean().round(3).to_dict())
~~~
% Counting the cars on a motorway: you do not need to park them all somewhere first.
! The average of the averages of the parts is wrong if the parts have different sizes.
? What about the median? || It cannot be put together from the medians of the parts. Use an approximation that keeps a small summary, such as t-digest, or let a database do it.
@ What must you keep for an average? | Sum and count | The average only | All rows | The median || Then you can put parts together.
@ Which of these cannot be put together exactly? | The median | The sum | The count | The maximum || You would need all values.
@ What does DuckDB do? | Asks large files with SQL without loading all | Draws | Cleans | Sends mails || Very handy on a laptop.

=== d-sketches | Rough answers for huge data | 6 | hyperloglog, approximate, count distinct, sketch, bloom filter
> A few kilobytes are enough to say "about 10 million different users", with 1 or 2 percent error.
& grid: question ; tool | how many different? ; HyperLogLog | have I seen this? ; Bloom filter | how often? ; count-min sketch | the median? ; t-digest
They use hashes: random-looking numbers. If the luckiest one starts with 20 zeros, you must have seen about a million.
~~~
import hashlib

def h(x):
    return int(hashlib.md5(str(x).encode()).hexdigest(), 16)

def distinct(items, b=10):
    m = 1 << b
    reg = [0] * m
    for x in items:
        v = h(x)
        j = v & (m - 1)
        v = (v >> b) & ((1 << 64) - 1)
        reg[j] = max(reg[j], 65 - v.bit_length())
    return 0.7213 / (1 + 1.079 / m) * m * m / sum(2.0**-r for r in reg)

print(
    f"about {distinct(i % 50_000 for i in range(120_000)):,.0f}, true: 50,000, with {1 << 10} small numbers"
)
bits = 0
for w in ("ana", "leo"):
    for s in range(3):
        bits |= 1 << h((s, w)) % 64
print([all(bits >> h((s, w)) % 64 & 1 for s in range(3)) for w in ("ana", "zoe")])
~~~
% Estimating a crowd from a photo. Nobody counts heads, and "about 5,000" is good enough.
! A Bloom filter can wrongly say "yes, seen". It never wrongly says "no".
? Why can these be joined together? || Two sketches of two days can be merged without the raw data: take the larger number at each place. So you can keep one per day and answer questions about any month.
@ What does HyperLogLog count? | How many different things | The sum | The order | The mean || With very little memory.
@ What can a Bloom filter do wrong? | Say yes although it is new | Say no although it was seen | Both | Neither || So "no" can be trusted.
@ When is "about" good enough? | When 1% does not change the decision | For bank accounts | For medicine doses | For votes || Money must be exact.

=== d-entity | Entity resolution: is it the same person? | 6 | entity resolution, record linkage, blocking, dedupe, match
> Compare only likely pairs, give each a score, and put the matches into groups.
& flow: clean > blocking: same postcode? > score each pair > threshold > groups
With a million records there are 500 billion pairs. Blocking makes that possible.
~~~
from difflib import SequenceMatcher as S
from itertools import combinations

R = [
    ("Ana Lopez", "78701", "ana@x.com"),
    ("A. Lopez", "78701", "ana@x.com"),
    ("Anna Lopes", "78701", ""),
    ("Leo Kim", "78701", "leo@y.com"),
    ("Ana Lopez", "10001", "al@z.com"),
]

def score(a, b):
    s = 0.5 * S(None, a[0].lower(), b[0].lower()).ratio()
    return s + (0.5 if a[2] and a[2] == b[2] else 0.25 if not (a[2] and b[2]) else 0)

for i, j in combinations(range(len(R)), 2):
    if R[i][1] == R[j][1]:
        v = score(R[i], R[j])
        print(
            R[i][0],
            "|",
            R[j][0],
            round(v, 2),
            "same" if v > 0.75 else "look" if v > 0.6 else "",
        )
~~~
% A class reunion: "Are you the Tom from 7b?" You compare name, face and stories, and are sure only when several things fit.
! Chains are dangerous: A fits B, B fits C, C fits D, and suddenly forty people are one customer.
? How do you know how good it is? || Label some hundred pairs by hand, especially the difficult ones. Then measure precision (are the matches right?) and recall (how many did we miss?).
@ What is blocking? | Comparing only pairs that share something | Locking the table | Deleting doubles | A security rule || It saves almost all of the work.
@ Which mistake is worse at a bank? | Joining two people into one | Missing a match | Both are fine | None || One would see the other's account.
@ What do you do in the grey zone? | Let a person look | Join them | Delete them | Ignore them || And learn from the decisions.

=== d-lineage | Lineage: where does this number come from? | 6 | lineage, provenance, catalog, metadata, impact
> For each number you should be able to say from which source it comes and what happened on the way.
& flow: shop database > raw_orders > clean_orders > revenue > dashboard
Backwards you find the reason for a mistake. Forwards you see what breaks if you change something.
~~~
uses = {
    "dashboard": ["revenue", "users"],
    "revenue": ["clean_orders"],
    "clean_orders": ["raw_orders", "rates"],
    "users": ["raw_users"],
}

def back(x, d=0):
    print("  " * d + x)
    for y in uses.get(x, []):
        back(y, d + 1)

back("dashboard")

def hit(x):
    out = {k for k, v in uses.items() if x in v}
    return out | {z for y in out for z in hit(y)}

print("if rates change:", sorted(hit("rates")))
~~~
% A river: is the water brown? Walk upstream until it is clear again.
! Documents about it get old in a week. Let it be read from the code, as dbt and similar tools do.
? What belongs into a data catalogue? || For each table: what one row is, who looks after it, how fresh it is, and which columns need care. Five good lines are better than a form with fifty fields that nobody fills in.
@ What do you look for backwards? | The reason for a wrong number | The price | The future | The font || Step by step to the source.
@ What do you look for forwards? | What a change will break | The source | The owner | The size || So you can warn people before.
@ Who should keep the lineage up to date? | The tools, from the code | A person with a drawing | Nobody | The boss || By hand it is soon wrong.

=== d-semantic | One number, one meaning | 5 | semantic layer, metric definition, single source of truth, governance
> Write each important metric down once, as code, and let every tool use that.
& tree: active user | definition: did something in the last 7 days | owner: product team | used by: 14 reports
Otherwise marketing has 12,000 active users, product has 9,500, and the meeting is about who is right.
~~~
import pandas as pd

e = pd.DataFrame(
    {
        "u": [1, 1, 2, 3, 4],
        "day": pd.to_datetime(
            ["2026-05-01", "2026-05-07", "2026-05-06", "2026-04-20", "2026-05-07"]
        ),
        "what": ["open", "learn", "open", "learn", "learn"],
    }
)
METRICS = {"active": dict(days=7, what=None), "learning": dict(days=7, what="learn")}

def metric(name, e, today):
    m = METRICS[name]
    d = e[e.day > today - pd.Timedelta(days=m["days"])]
    if m["what"]:
        d = d[d.what == m["what"]]
    return d.u.nunique()

print({k: metric(k, e, pd.Timestamp("2026-05-07")) for k in METRICS})
~~~
% A metre. Imagine every shop had its own.
! Do not define eighty metrics. Ten that everybody knows are worth more.
? How do you end a fight about two numbers? || Put both definitions next to each other in plain words. Almost always both are right, but answer different questions. Then give them two different names.
@ Where should a metric be defined? | In one place, as code | In each report | In people's heads | In an email || Then all numbers agree.
@ Two teams have different "active users". Why? | Different definitions | Someone is lying | Broken data | Chance || 7 days or 30, with or without robots.
@ What belongs to a definition? | Time window, filter, unit, owner | A colour | A logo | A deadline || Otherwise it can be read in two ways.

=== d-parallel | Many cores, many machines | 6 | dask, parallel, partition, ray, map reduce
> Split the work into parts that do not need each other.
& flow: file 1, 2, 3 ... > each core: clean and sum > shuffle by key > put together
The first step is easy to share. Everything that must bring equal keys together costs time, because data travels.
~~~
from collections import defaultdict

parts = [["tea cup tea"], ["cup pen"], ["tea pen pen"]]

def mapper(lines):
    return [(w, 1) for l in lines for w in l.split()]

shuffled = defaultdict(list)
for part in parts:  # each one could be its own computer
    for k, v in mapper(part):
        shuffled[k].append(v)
print({k: sum(v) for k, v in shuffled.items()})

def speedup(share, n):
    return 1 / ((1 - share) + share / n)

print([round(speedup(0.9, n), 1) for n in (2, 10, 100, 10_000)])
~~~
% Peeling potatoes: ten people are ten times as quick. Carrying one piano through a door: they are not.
! If 10% of the work cannot be shared, ten thousand computers give you at most a factor of 10. This is Amdahl's law.
? When should you stay on one machine? || Much longer than you think. A laptop with DuckDB or Polars handles hundreds of millions of rows. Many machines bring new problems: networks, failures, costs.
@ What is easy to share? | Work on separate parts | Sorting everything | One long sum in order | Waiting || No part needs another.
@ What is a shuffle? | Moving equal keys to the same place | Mixing cards | A random sample | Deleting || The expensive step.
@ 90% can be shared. What is the best speedup? | 10 | 90 | 100 | Endless || 1 / 0.1.

=== d-copywarn | Views and copies: why did my change vanish? | 6 | settingwithcopy, view, copy, loc, chained assignment
> Two square brackets after each other may change a copy, and the original stays as it was.
& vs: Unsure: df[df.n > 1]["x"] = 0; changes a throw-away copy | Sure: df.loc[df.n > 1, "x"] = 0; changes df itself
Choose rows and column in one single step with «loc». If you want a separate table, say «.copy()».
~~~
import pandas as pd, warnings

warnings.simplefilter("ignore")
df = pd.DataFrame({"n": [1, 2, 3], "x": [10, 20, 30]})
df[df.n > 1]["x"] = 0
print(df.x.tolist(), "nothing happened")
df.loc[df.n > 1, "x"] = 0
print(df.x.tolist())
part = df[df.n > 1].copy()
part["x"] = 99
print(df.x.tolist(), part.x.tolist())
~~~
% You write a note on a photocopy and wonder why the original has no note.
! The warning "SettingWithCopyWarning" is not noise. It means: I am not sure which one you are changing.
? What changes with newer pandas versions? || With copy-on-write every selection behaves like a copy. The double brackets then never change the original, and loc is the only way.
@ How do you change some rows safely? | df.loc[rows, "x"] = ... | df[rows]["x"] = ... | df.x[rows] == ... | df.head() || One step, no copy.
@ When do you write .copy()? | When you want a separate table | Always twice | Never | Before printing || Then nobody is surprised.
@ What does a view do? | It looks at the same data | It is a second set of data | It draws | It sorts || Changes may show on both sides.

=== d-multiindex | Tables with two labels | 5 | multiindex, stack, unstack, xs, swaplevel
> After grouping by two things, each row has two labels: city and month.
& nest: city: Austin | month: jan | sales: 120
unstack moves the inner label up into the columns, stack moves it down. reset_index turns labels into normal columns.
~~~
import pandas as pd

d = pd.DataFrame(
    {"city": ["A", "A", "B", "B"], "month": ["jan", "feb"] * 2, "eur": [1, 2, 3, 4]}
)
s = d.groupby(["city", "month"], sort=False).eur.sum()
print(s.loc["A"].to_dict(), s.loc[("B", "feb")], s.xs("jan", level="month").to_dict())
wide = s.unstack()
print(wide)
print(wide.stack().shape)
two = d.groupby("city").agg({"eur": ["min", "max"]})
two.columns = ["_".join(c) for c in two.columns]
print(two.reset_index())
~~~
% An address: street and number. Only both together lead to the door.
! Two rows of column names are hard to work with. Join them with an underscore as soon as they appear.
? When is a MultiIndex worth it? || For quick looks and for unstack. For everything else normal columns are easier to read, to join and to save. So most people write reset_index soon after.
@ What does unstack do? | Moves a row label into the columns | Deletes a label | Sorts | Adds up || Long becomes wide.
@ How do you get normal columns back? | reset_index() | set_index() | sort_index() | xs() || Then it is a plain table.
@ What does xs("jan", level="month") give? | Only January, for all cities | All months | The first row | A chart || A slice through one label.

=== d-recon | Two sources that disagree | 6 | reconciliation, compare, difference, outer join, control total
> Compare from the top down: total, then month, then the single row.
& flow: totals differ by 120 > only in May > only shop 3 > order 881 is missing in B
Join both tables with «outer» and look at three groups: only left, only right, both but different.
~~~
import pandas as pd

a = pd.DataFrame({"id": [1, 2, 3, 4], "eur": [10, 20, 30, 40]})
b = pd.DataFrame({"id": [1, 2, 4, 5], "eur": [10, 25, 40, 50]})
m = a.merge(b, on="id", how="outer", suffixes=("_a", "_b"), indicator=True)
print("total", a.eur.sum(), b.eur.sum())
print(
    "only a:",
    m.id[m._merge == "left_only"].tolist(),
    " only b:",
    m.id[m._merge == "right_only"].tolist(),
)
x = m[(m._merge == "both") & (m.eur_a != m.eur_b)]
print("different:", x[["id", "eur_a", "eur_b"]].values.tolist())
print("explained:", 30 - 50 + (20 - 25), "=", a.eur.sum() - b.eur.sum())
~~~
% The till has 12 euros too little. You do not count all coins again, you ask: since which hour?
! Equal totals do not prove that all is well. Two mistakes can cancel out.
? What are the usual reasons? || Different time zones, refunds counted or not, test orders, rounding, tax in or out, and one source that was loaded later. Go through this list first.
@ Where do you begin? | With the totals | With each row | With a new system | With the colours || Then you go deeper where they differ.
@ Which join shows what is missing on either side? | outer | inner | left | cross || Together with the indicator.
@ When are you finished? | When the whole difference is explained | When it is small | When you are tired | When the totals are equal || Every euro has a reason.

=== d-fake | Making test data yourself | 6 | synthetic data, faker, simulate, test data, generator
> If you make the data yourself, you know the right answer, and can check your analysis.
& flow: choose the truth: effect = 2 > make data with noise > run your analysis > does it find 2?
Fake data is also good for tests and demos, because no real person is in it.
~~~
import numpy as np, pandas as pd

r = np.random.default_rng(1)
n = 2000
age = r.normal(40, 10, n).clip(18, 80)
advert = r.random(n) < 1 / (1 + np.exp(-(age - 40) / 8))
spend = 20 + 0.5 * age + 2.0 * advert + r.normal(0, 5, n)  # the truth: +2
print("simple difference:", round(spend[advert].mean() - spend[~advert].mean(), 2))
X = np.c_[np.ones(n), age, advert]
print("with age in the model:", np.linalg.lstsq(X, spend, rcond=None)[0].round(2)[2])
~~~
% A teacher who writes the exam knows the answers. So he can also check the other teacher.
! Fake data only contains what you put in. Never use it to prove something about the world.
? What should good test data contain? || The ugly things: gaps, doubles, very long names, signs from other languages, dates at the end of the month, zero and minus. Nice data finds no mistakes.
@ Why make data yourself? | You know the true answer | It is more real | It is larger | It is allowed || So you can check your method.
@ What can fake data not do? | Tell you something new about the world | Test code | Fill a demo | Check a method || It only knows your ideas.
@ The simple difference is too large here. Why? | Older people see more adverts and spend more | A mistake in numpy | Too few rows | Noise || Age mixes into it.

=== d-report | Reports that write themselves | 6 | report, automation, template, html, schedule
> Everything you make every Monday by hand, a script can make before you are awake.
& flow: load > calculate > fill the template > send > tell someone if it failed
Separate the numbers from the text. Write the sentence with gaps, and fill the gaps with code.
~~~
import pandas as pd

d = pd.DataFrame(
    {"week": [1, 1, 2, 2], "shop": ["A", "B"] * 2, "eur": [100, 80, 90, 120]}
)
now, last = d[d.week == 2].set_index("shop").eur, d[d.week == 1].set_index("shop").eur
ch = now.sum() / last.sum() - 1
best = (now - last).idxmax()
word = "about the same" if abs(ch) < 0.03 else "up" if ch > 0 else "down"
print(f"Sales are {word}: {now.sum()} euros ({ch:+.0%}). Shop {best} gained the most.")
print(
    (now.to_frame().assign(change=(now / last - 1).map("{:+.0%}".format))).to_html(
        border=0
    )[:60],
    "...",
)
~~~
% A form letter: "Dear ____, your order ____ has been sent." The gaps change, the letter stays.
! A report that quietly shows last week's data is worse than none. Print the date of the data at the top.
? What should happen when the data is missing? || No nice empty report, but a clear message to you: what is missing and since when. And nothing to the readers, or a short honest note.
@ What do you separate? | Numbers and text | Rows and columns | Boss and team | Morning and evening || So both can be changed alone.
@ What must be on every report? | From when the data is | A logo | A long table | A joke || Old data looks like new data.
@ What if the change is only 1%? | Say "about the same" | Say "up!" | Leave out the report | Round to 10% || Small wobbles are not news.

=== d-arrow | Rows or columns: how data lies in memory | 6 | arrow, columnar, row store, parquet, vectorised
> Column storage keeps all values of one column next to each other. Sums get fast, single rows get slower.
& vs: By row: 1 Ana 30, 2 Leo 25; good for "show order 2" | By column: 1 2, Ana Leo, 30 25; good for "average age"
**Arrow** is a shared way to lay columns in memory. pandas, Polars, DuckDB and Spark can hand tables to each other without copying.
~~~
import numpy as np, time

n = 1_000_000
rows = np.zeros(n, dtype=[("id", "i8"), ("a", "f8"), ("pad", "S48")])
rows["a"] = 1
col = rows["a"].copy()

def t(f):
    s = time.perf_counter()
    [f() for _ in range(5)]
    return (time.perf_counter() - s) * 200

print(
    f"by row {t(lambda: rows['a'].sum()):.1f} ms, by column {t(lambda: col.sum()):.1f} ms"
)
import zlib

x = np.repeat(np.arange(100, dtype="i4"), 1000)
print(
    "a sorted column packs",
    x.nbytes // len(zlib.compress(x.tobytes())),
    "times smaller",
)
~~~
% A library by author or by colour. The books are the same, but every question has its own best order.
! Many small changes to single rows are bad for column files. Collect them and write once.
? Why do columns pack so well? || Neighbours are alike: the same country a thousand times, dates that rise by one. Instead of the values you store "Germany, 1000 times" or only the steps between them.
@ Which layout suits "average of one column"? | By column | By row | Both the same | Neither || Only the needed values are read.
@ What is Arrow? | A shared memory format for tables | A database | A chart library | A file with text || Tools can pass data without copying.
@ Which layout suits an app that shows one order? | By row | By column | A picture | A PDF || All fields of it lie together.

=== d-changepoint | When did it change? Finding the break | 6 | changepoint, cusum, shift, segment, monitoring
> Try every possible day as the border and take the one where both sides are calmest.
& plot: day; orders|orders: 1,50 2,52 3,49 4,51 5,63 6,65 7,62 8,64|~mean: 1,50.5 4.5,50.5 4.6,63.5 8,63.5
CUSUM is the simplest watchman: it adds up how far each day is from normal, and rings when the sum gets large.
~~~
import numpy as np

r = np.random.default_rng(2)
x = np.r_[r.normal(50, 4, 40), r.normal(54, 4, 30)]
cost = [x[:i].var() * i + x[i:].var() * (len(x) - i) for i in range(5, len(x) - 5)]
i = int(np.argmin(cost)) + 5
print("break at day", i, x[:i].mean().round(1), "->", x[i:].mean().round(1))
s = 0
for d, v in enumerate(x):
    s = max(0, s + (v - 50) - 2)  # 2 = small wobbles are forgiven
    if s > 20:
        print("CUSUM rings on day", d)
        break
fake = []
for _ in range(300):
    y = r.permutation(x)
    c = min(y[:j].var() * j + y[j:].var() * (len(y) - j) for j in range(5, len(y) - 5))
    fake.append(y.var() * len(y) - c)
print(
    "chance of such a clear break by luck:",
    np.mean(np.array(fake) >= x.var() * len(x) - min(cost)),
)
~~~
% A dripping tap: nobody notices the first drop. But the glass below it fills up.
! You always find a best border, even in pure noise. Test how often chance makes one just as good.
? What if there are several breaks? || Search the first, then search again in both halves, and stop when a new border helps too little. Methods such as PELT do this exactly and quickly.
@ What does a changepoint search look for? | A border with two calm sides | The largest value | The mean | A missing day || Each side has its own level.
@ What does CUSUM add up? | Distances from normal | All values | Days | Errors in the code || Small shifts in one direction pile up.
@ Why shuffle the days? | To see what luck can do | To save time | To sort | To hide the days || Shuffled days have no true break.

=== d-diffpriv | Differential privacy: honest numbers, hidden people | 6 | differential privacy, epsilon, laplace, noise, privacy budget
> Add a little random noise, so that nobody can tell whether you are in the data.
& flow: true count 812 > noise > published 815
How much noise depends on two things: how much one person can change the result, and how careful you want to be, called epsilon.
~~~
import numpy as np

r = np.random.default_rng(0)

def noisy(count, eps):
    return count + r.laplace(0, 1 / eps)

for eps in (0.1, 1, 10):
    print("eps", eps, [round(noisy(812, eps)) for _ in range(5)])
yes = 0.3
n = 20_000
truth = r.random(n) < yes
coin = r.random(n) < 0.5
said = np.where(coin, truth, r.random(n) < 0.5)
print(
    "heads: tell the truth, tails: flip again ->", round((said.mean() - 0.25) / 0.5, 3)
)
print(
    "asked 100 times, averaged:", round(np.mean([noisy(812, 1) for _ in range(100)]), 1)
)
~~~
% A photo of a crowd with a soft blur. You can count the people, but not recognise your neighbour.
! If someone may ask again and again, the noise averages out. That is why there is a budget for all questions together.
? What does epsilon mean in plain words? || How much more likely any published result can become through one single person: at most a factor of e to the epsilon. With 0.1 almost nothing changes, with 10 the promise is weak.
@ What is the promise? | One person hardly changes the result | The data is deleted | The number is exact | Names are coded || So nobody learns about you.
@ Smaller epsilon means | more noise, more protection | less noise | a faster answer | more data || It is a trade.
@ Why a budget? | Many answers together give the secret away | Noise costs money | For the tax | To be fair || Each question uses up some of it.

=== dx-question | From "have a look" to a real question | 4 | analysis question, scope, stakeholder
> A good question names what, for whom, when and what will be done with the answer.
& vs: Wish ; "Look at the customers" | Question ; "Which customers of last year have not bought since March, so that we can call them?"
Follow the example. "Customers of last year" says who. "Not bought since March" says what you measure and from when. "So that we can call them" says what happens next, and it also tells you what the answer must look like: a list with names and phone numbers, not a chart. Write the question down and read it back to the person who asked. Two minutes of talking can save two days of work.
% "Go shopping" or a list with milk, eggs and the budget.
! Starting to calculate because it feels like work. Ask first: what will you do differently after the answer?
? What if they do not know? || Offer two possible answers and ask which would surprise them. That shows what they really want to know.
@ Which part makes a question useful most? | What will be done with the answer | How long the table is | The chart type | The tool || Without an action the answer is decoration.
@ The answer will be used to call people. What should you deliver? | A list with names and numbers | A pie chart | One percentage | A model file || The action decides the form of the answer.
=== dx-grain | What is one row? | 3 | grain, granularity, unit of analysis
> Before you count, finish this sentence: "One row in this table is one ...".
& grid: table ; one row is | orders ; one order | order lines ; one product in one order | log ; one click
~~~
import pandas as pd

d = pd.DataFrame(
    {"order": [1, 1, 2], "item": ["cup", "rug", "cup"], "shipping": [5, 5, 5]}
)
print("wrong:", d.shipping.sum(), " right:", d.drop_duplicates("order").shipping.sum())
~~~
In the example, order 1 has two products, so it fills two rows. The shipping cost of 5 stands in both rows, but it was paid only once. A plain sum gives 15, the truth is 10. «drop_duplicates("order")» keeps one row per order before adding. To test your sentence, count the rows and count the different keys. If both numbers are equal, one row really is one of that thing.
% Counting heads or counting hands.
! Adding a value that belongs to the order although each row is an order line.
? How do I check it? || Is the key without doubles? If not, one row is something finer than you thought.
@ Order lines hold the shipping cost of the order. You add it up. What happens? | It is counted several times | It is right | It is too small | It becomes zero || Once per product.
@ A table has 500 rows and 320 different order numbers. What is one row? | Something finer than an order | Exactly one order | One customer | A mistake for sure || Some orders fill several rows, for example one per product.
=== dx-merge-check | Count before and after a join | 3 | merge validate, indicator, anti join
> A join can silently double rows or lose them. Three numbers protect you: rows before, rows after, rows without a partner.
& flow: count rows > join > count again > who had no partner?
~~~
import pandas as pd
o = pd.DataFrame({"id": [1, 2, 3], "cust": ["a", "b", "x"]})
c = pd.DataFrame({"cust": ["a", "b"], "city": ["Rome", "Oslo"]})
m = o.merge(c, on="cust", how="left", validate="m:1", indicator=True)
print(len(o), len(m), m["_merge"].value_counts().to_dict())
~~~
In the example, customer x is not in the second table. A left join keeps the order and leaves the city empty. «indicator=True» adds a column that says where each row was found. An inner join would have dropped the order without a word. The other danger is a key that is there twice on the right side. Then each matching order appears twice, and your sales double. «validate="m:1"» stops you before that happens.
% Counting the children before and after the trip.
! Only looking at the first five rows. They nearly always look fine.
? What does validate do? || "m:1" says: on the right side each key may be there only once. If not, it stops with an error.
@ How do you find rows without a partner? | indicator=True | sort_values | head() | describe() || Then a column says left_only.
@ After a left join you have more rows than before. Why? | A key is there several times on the right | Rows were lost | The left table was empty | Joins always add rows || Each partner on the right makes its own row.
=== dx-wide-long | Wide or long? Turning a table | 3 | melt, pivot, tidy data
> Wide is good for the eye, long is good for the computer. melt makes it long, pivot makes it wide.
& vs: Wide ; one column per month ; for reading | Long ; one row per month ; for groups and charts
~~~
import pandas as pd
w = pd.DataFrame({"shop": ["A", "B"], "Jan": [3, 5], "Feb": [4, 1]})
l = w.melt("shop", var_name="month", value_name="sales")
print(l)
print(l.pivot(index="shop", columns="month", values="sales"))
~~~
«melt» needs to know which column stays, here "shop". All other columns are turned into two: one says which month, one says how much. Now you can ask for the mean per month with a simple groupby, and a new month only means new rows, not a new column. «pivot» goes back. It sorts the new columns by the alphabet, so Feb comes before Jan. If order matters, put the columns in order yourself.
% A timetable on the wall and the list in your calendar.
! pivot with doubles gives an error. Use pivot_table and say how to combine them.
? How do I know that my table is wide? || If column names hold values, such as months or years, it is wide.
@ Which form do most chart tools want? | Long | Wide | Both glued together | None || One column for month, one for sales.
@ Why does Feb stand before Jan after pivot? | The columns are sorted by the alphabet | It is a mistake in the data | Feb has fewer days | melt changed the order || Texts are sorted by letters. pandas does not know that they are months.
=== dx-types-mem | A smaller table without losing anything | 3 | dtype, category, downcast, memory
> pandas often takes more room than needed. Fitting types can make the same table several times smaller.
& bars: text column 100 | as category 6 | whole numbers 64 bit 40 | as 16 bit 10
~~~
import numpy as np, pandas as pd

n = 100_000
d = pd.DataFrame(
    {
        "city": np.random.choice(["Austin", "Houston", "Dallas"], n),
        "qty": np.random.randint(0, 90, n),
    }
)
a = d.memory_usage(deep=True).sum()
d["city"] = d.city.astype("category")
d["qty"] = pd.to_numeric(d.qty, downcast="unsigned")
print("times smaller:", round(a / d.memory_usage(deep=True).sum()), d.dtypes.to_dict())
~~~
"Houston" stands in the table 33,000 times. As category, pandas saves the word once and writes a small number into each row. Whole numbers normally take 8 bytes each. Values from 0 to 89 fit into one byte, so «downcast» makes the column eight times smaller. The exact gain depends on your data and your pandas version. When you read a file, you can say it at once: «pd.read_csv("a.csv", dtype={"city": "category"})».
% Folding clothes instead of throwing them into the suitcase.
! Making numbers too small. 90 fits into one byte, 300 does not, and pandas may turn it round without a word.
? When is category bad? || When nearly every value is different, such as names or mails.
@ Which column gains most from category? | City with 50 values | Mail address | Row number | Free text || Few different values, many rows.
@ Which numbers fit into uint8? | 0 to 255 | -100 to 100 | 0 to 1,000 | All whole numbers || One byte has 256 different values.
=== dx-timebins | A histogram lies with its bins | 3 | histogram, bin width, binning
> The same data looks smooth, bumpy or two-humped, depending on how wide the bins are. Always try three widths.
& bars: wide bins: one hill 40 | medium: two hills 70 | narrow: only teeth 95
~~~
import numpy as np

r = np.random.default_rng(1)
x = np.r_[r.normal(0, 1, 300), r.normal(4, 1, 300)]
for b in (3, 12, 200):
    h = np.histogram(x, b)[0]
    print(
        b,
        "bins, hills:",
        sum((h[i] > h[i - 1]) & (h[i] > h[i + 1]) for i in range(1, len(h) - 1)),
    )
~~~
In the example, half of the numbers lie around 0 and half around 4. With 3 bins, both groups fall into neighbouring bars and no hill in between can be seen. With 12 bins there are two clear hills. With 200 bins, each bar holds only a few values, and chance makes 47 little teeth. So the hills you see depend on you as well as on the data. A density curve has the same problem with its own knob, the bandwidth.
% A photo that is too far away, right, too near.
! Taking the first picture the tool draws.
? Is there a rule? || bins="fd" in NumPy chooses a width from the spread of the data. It is a start, not a judgement.
@ Two groups are mixed in the data. Which bins hide it? | Very wide ones | Medium ones | Narrow ones | Coloured ones || One fat bar swallows both hills.
@ A histogram with 200 bars shows many teeth. What is the likely reason? | Too few values per bar | Many real groups | A broken file | The wrong colour || With few values per bar, chance decides the heights.
=== dx-logscale | When one bar eats all others: log scale | 3 | log scale, skew, axis
> On a log axis each step means "times ten". So small and huge values are visible together.
& bars: 10 becomes 1 | 100 becomes 2 | 10,000 becomes 4
~~~
import numpy as np
city = {"Village": 900, "Town": 45_000, "Houston": 2_300_000}
for k, v in city.items(): print(f"{k:8} {'#' * int(np.log10(v) * 4)} {v:,}")
~~~
On a normal axis, Houston with 2.3 million would fill the picture, and the village with 900 would be invisible. The logarithm asks "how many times ten?". 900 is almost 10 times 10 times 10, so its value is 2.95. For Houston it is 6.36. A straight line on a log axis means growth by the same percentage each year. That is why it is popular for prices, cases of an illness and computer power.
% Floors in a lift instead of metres on a ladder.
! Not writing "log scale" at the axis. People compare lengths and see too small a difference.
? What about zero? || It has no place on a log axis. Show it apart, or use log(1 + x) and say so.
@ On a log axis the steps are 1, 10, 100. What is equal? | The factor between steps | The difference | The number of points | The colour || Always times ten.
@ A line is straight on a log axis. What does that mean? | It grows by the same percentage each step | It grows by the same amount | It does not grow | The data is wrong || Equal steps on this axis are equal factors.
=== dx-smallmult | Many small charts instead of one tangle | 3 | small multiples, facets, comparison
> Twelve lines in one picture are spaghetti. Twelve small pictures with the same axes can be read at a glance.
& vs: One chart ; 12 colours, 1 legend, much searching | 12 small ones ; same scale, no legend, one look
Your eye can compare a shape with the one next to it, but it cannot follow twelve colours through crossings. With small charts, each group has its own space and its name right above it. In seaborn you write «col="region"» and get one picture per region. Same axes are the standard there. If one group is a hundred times larger, same axes make the others flat. Then show index numbers instead, and say so.
% A photo wall instead of twelve photos on top of each other.
! A different axis in each small picture. Then you compare nothing.
? How do I show the others as well? || Draw all lines in light grey and only one in colour, per picture.
@ What must be the same in all small charts? | The axes | The title | The highest value | The number of points || Only so can the eye compare.
@ One group is 100 times larger than the others. What helps? | Index numbers with the start at 100 | A different axis without telling | More colours | Leaving out the title || Then all begin at the same height and can be compared fairly.
=== dx-title | A title that says the result | 3 | chart title, annotation, takeaway
> "Sales by month" says what is drawn. "Sales have fallen since the price change" says why one should look.
& vs: Label ; Visits per week | Message ; Visits doubled after the video
A reader looks at the title first and often for only a few seconds. If the title already says the result, the chart becomes the proof. Write it last, when you know what the chart shows. A test: cover the picture and read only the title. Do you know something new? Then it is a message. In a dashboard that changes every day, a neutral title is better, because the message of today may be wrong tomorrow.
% A newspaper heading, not a file name.
! Claiming more than the picture shows. "Because of" needs proof, "since" does not.
? What else belongs on it? || A small note at the place where something happened, the source, and the period.
@ Which is a message title? | Returns are highest for shoes | Returns 2026 | Chart 4 | Returns by category in percent || It contains the result.
@ A dashboard is updated each night. Which title is safe? | Visits per week | Visits doubled last week | Visits are falling | We are winning || The numbers change, so a fixed message would soon be wrong.
=== dx-zero | May an axis start above zero? | 3 | axis, baseline, bar chart, truncation
> Bars must start at zero, because their length is the message. Lines may start elsewhere, because their slope is the message.
& vs: Bar cut at 95 ; 100 looks 2.5 times as tall as 97 | Bar from 0 ; 3 percent more is 3 percent more
Take bars for 97 and 100 with an axis from 95. The first bar is 2 high and the second is 5 high, so it looks more than twice as large. The true difference is 3 percent. With a line chart you look at ups and downs, not at the height above the floor. So a temperature curve may start at 15 degrees. Write the numbers on the axis clearly, so nobody has to guess.
% Judging how tall people are when they stand behind a wall.
! Cutting a bar chart to make a small difference look big. It works, once. Then nobody trusts you.
? And if the difference is small but important? || Show the difference itself: plus 3, minus 1. Or use dots and a range.
@ Which chart must start at zero? | Bars | Lines | Dots | Maps || The eye compares lengths.
@ Bars for 97 and 100 start at 95. How large does the second look? | 2.5 times the first | 3 percent larger | The same | 10 times the first || The heights are 2 and 5.
=== dx-aggregate | One number hides the group: compare inside | 4 | aggregation, stratify, breakdown
> If a total changes, look at the parts first. The mix may have changed, not the parts.
& grid: group ; last year ; this year | small orders ; 20 dollars ; 21 | large orders ; 200 dollars ; 205 | average of all ; 110 ; 58
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "y": [1, 1, 2, 2],
        "size": ["s", "l", "s", "l"],
        "n": [50, 50, 160, 40],
        "avg": [20, 200, 21, 205],
    }
)
d["sum"] = d.n * d.avg
g = d.groupby("y")[["sum", "n"]].sum()
print((g["sum"] / g.n).round(1).to_dict())
~~~
Look at the numbers. In year 1 there were 50 small orders of 20 dollars and 50 large ones of 200, so the average is 110. In year 2 both groups pay a little more, but now there are 160 small orders and only 40 large ones. The average drops to 57.8. Nobody spends less. The shop simply won many small customers, which may be good news. This is closely related to Simpson's paradox.
% The class average falls because three weak pupils joined. Nobody became worse.
! Reporting "customers spend half as much" when in truth there are many new small customers.
? How do I separate the two? || Calculate once with the old mix and new prices, once with the new mix and old prices.
@ Both groups rise, the average falls. Why? | The mix has changed | A mistake | The mean is always wrong | Prices fell || More people in the cheap group.
@ The average order fell. What do you check first? | How many orders each group has | The colour of the chart | The name of the column | Nothing || The mix of the groups may have changed.
=== dx-seasonadj | Is it really more, or only December? | 3 | seasonal index, year over year
> Divide each month by what is usual for this month. What remains is the true change.
& flow: value > divide by the usual factor > compare
~~~
import numpy as np
usual = np.array([.8, .9, 1.0, 1.0, 1.1, 1.2])
sales = np.array([80, 92, 104, 106, 119, 133])
print((sales / usual).round(1))
~~~
The raw sales climb from 80 to 133, a rise of 66 percent. But the end of the year is always strong here. December is usually 1.2 times a normal month, and the first month only 0.8. After dividing, the values go from 100 to 110.8. So the true growth is about 11 percent. Both numbers are correct, and they answer different questions. For ordering goods you need the raw one, for judging your work the adjusted one.
% Ice cream sales in July say nothing about your ice cream.
! Comparing December with November.
? Where do the factors come from? || From several past years: this month divided by the average month. Take the middle over the years.
@ Sales 120, usual factor 1.2. What is the adjusted value? | 100 | 144 | 120 | 118.8 || 120 divided by 1.2.
@ You must order goods for December. Which number do you need? | The raw forecast, with the season | The adjusted value | The yearly mean | The factor alone || The shelves must be filled for what customers really buy in December.
=== dx-index100 | Everything starts at 100: index numbers | 3 | index, base year, comparison
> To compare things of different size, set each start to 100. Then you see who grew faster.
& plot: year; index | A: 0,100 1,110 2,130 | B: 0,100 1,150 2,160
The rule is: value divided by the first value, times 100. A firm that goes from 2 to 3 million reaches 150. A firm that goes from 200 to 220 million reaches 110. The small one grew faster, but the big one added 20 million and the small one only 1. Both facts are true. Between two later points, do not subtract: from 150 to 165 is not 15 percent but 10 percent.
% A race where everybody stands on the same line.
! Choosing a start that makes you look good, such as the worst month ever.
? What do I lose? || The size. 160 can mean 16 or 16 million. Write the true end value next to it.
@ Sales go from 40 to 50. Index? | 125 | 110 | 50 | 150 || 50 / 40 = 1.25.
@ The index goes from 150 to 165. How many percent is that? | 10 | 15 | 65 | 1.1 || 165 divided by 150 is 1.10.
=== dx-dedupe-rule | Which double do you keep? | 4 | deduplicate, survivorship, latest record
> Deleting doubles is a decision: the newest, the fullest or a mixture? Write the rule down.
& flow: sort by date > per customer the last row > fill gaps from older rows
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "id": [1, 1, 2],
        "day": [1, 5, 2],
        "mail": ["a@x", None, "b@x"],
        "city": [None, "Rome", "Oslo"],
    }
)
print(d.sort_values("day").groupby("id").last())
~~~
Look: last() takes the last value that is not empty, per column. So the mail of the old row survives.
Customer 1 has two rows. The newer one, day 5, knows the city but has no mail address. The older one knows the mail. «last()» works on each column alone and skips gaps, so the result has both. If you want the newest row as it is, with its gaps, use «.tail(1)» or «drop_duplicates("id", keep="last")» after sorting. Both are right for different questions. Decide first, and write the rule next to the code.
% Two address books. You take the newer number, but keep the birthday from the old one.
! drop_duplicates() without thinking. It keeps the first, and the first is only the first.
? What must never be mixed? || Values that belong together, such as street and town. Take them from the same row.
@ What does groupby("id").last() do with gaps? | Takes the last value that exists | Keeps the gap | Deletes the row | Fills in zero || Column by column.
@ You want the newest row exactly as it is, gaps included. What do you take? | drop_duplicates with keep="last" after sorting | groupby last() | groupby mean() | dropna() || last() would fill gaps from older rows.
=== dx-units | Metres or feet? Units in tables | 3 | units, conversion, column names
> Put the unit into the column name: weight_kg, price_usd, time_ms.
& vs: weight ; 70 or 154? | weight_kg ; 70
~~~
import pandas as pd
d = pd.DataFrame({"weight": [70, 154, 65, 180], "unit": ["kg", "lb", "kg", "lb"]})
d["weight_kg"] = d.weight.where(d.unit == "kg", d.weight * 0.4536).round(1)
print(d)
~~~
The example keeps the kilograms and multiplies only the pounds by 0.4536. «where» means: keep the value if the condition is true, otherwise take the other one. After that, 154 pounds and 70 kilograms are nearly the same person. Do such a change once, at the start, and keep the old columns until you have checked it. In 1999 a Mars probe was lost because one team used pound-force and the other used newtons.
% A recipe that says "200". Of what?
! Averaging a column with two units. The result is a number, and it means nothing.
? How do I find mixed units? || The histogram has two hills, at a distance of 2.2 or 1.6 or 100.
@ Which column name is best? | duration_s | duration | time | dur || The unit stands in it.
@ A weight column has two hills, at 70 and at 155. What is likely? | Two units are mixed | Two kinds of scale are broken | All is well | The mean is wrong || 155 is about 70 times 2.2, the step from kilograms to pounds.
=== dx-pipe | A chain that reads like a story: pipe | 3 | method chaining, pipe, assign
> Each step on its own line, from top to bottom. pipe puts your own functions into the chain.
& flow: raw > clean names > new column > filter > sum
~~~
import pandas as pd

def tidy(d):
    return d.rename(columns=str.lower)

raw = pd.DataFrame({"Shop": ["A", "B", "A"], "Qty": [2, 0, 5], "Price": [3, 9, 4]})
print(
    raw.pipe(tidy)
    .query("qty > 0")
    .assign(total=lambda d: d.qty * d.price)
    .groupby("shop")
    .total.sum()
)
~~~
Read the example from top to bottom: make the names small, keep rows with a quantity above zero, add a column for the total, group by shop, add up. Shop A has 2 times 3 and 5 times 4, together 26. Shop B has no sales and disappears. Nothing is saved in between, so there are no names such as d2 and d_final. The function «tidy» can be tested alone and used in the next project again.
% A recipe step by step, not a letter with footnotes.
! A chain of 25 steps. If step 14 is wrong, you cannot look inside. Cut it into three.
? How do I look into the middle? || Put in .pipe(lambda d: print(d.shape) or d). It prints and passes the table on.
@ What does pipe(f) do? | Calls f with the table | Draws a pipe | Saves the table | Deletes rows || The result goes on in the chain.
@ Why is there a lambda in assign? | It uses the table as it is at that point | It is faster | assign accepts no numbers | It hides the column || The column names changed on the way, and lambda sees the current table.
=== dx-query | Filters you can read: query | 3 | query, boolean mask, filter
> d.query("age > 30 and city == 'Rome'") reads like a sentence.
& vs: Mask ; d[(d.age > 30) & (d.city == "Rome")] | query ; d.query("age > 30 and city == 'Rome'")
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "name": ["Ana", "Ben", "Cy"],
        "age": [34, 25, 41],
        "city": ["Rome", "Rome", "Oslo"],
    }
)
least = 30
print(d.query("age > @least and city == 'Rome'"))
print(d.query("city in ['Oslo'] or age < 26").name.tolist())
~~~
The mask version needs brackets around each part and the signs «&» and «|». In «query» you write the words «and», «or», «not» and «in», as in normal Python. The «@» fetches a value from outside the table. So you can change «least» in one place. For small tables, query is a little slower, because the text must be read first. Never put text from strangers into query, because it is run as an expression.
% Ordering in words instead of pointing at numbers on the menu.
! Column names with spaces. Put them into backticks, or better, rename them.
? What does the @ mean? || A variable from your Python code, not a column.
@ How do you use a Python variable in query? | With @ | With $ | In brackets | Not at all || @least.
@ city should be Rome or Oslo. What is shortest? | city in ['Rome', 'Oslo'] | city == 'Rome' + 'Oslo' | city = Rome or Oslo | city is both || in asks if the value is one of the list.
=== dx-cut | Numbers into groups: cut and qcut | 3 | cut, qcut, binning, quantiles
> cut uses fixed limits, qcut makes groups of equal size.
& vs: cut ; 0-18, 18-65, 65+ ; you choose the limits | qcut ; four groups of 25 percent ; the data chooses
~~~
import pandas as pd

a = pd.Series([3, 17, 18, 40, 66, 80, 22, 35])
print(
    pd.cut(
        a, [0, 18, 65, 120], labels=["child", "adult", "senior"], right=False
    ).tolist()
)
print(pd.qcut(a, 2, labels=["younger half", "older half"]).value_counts().to_dict())
~~~
With «right=False» each group includes its left limit. So 18 is an adult and 17 is a child. The standard is the other way round: the right limit belongs to the group. Values outside all limits become empty, for example an age of 130. «qcut» ignores your idea of sensible limits. It sorts the values and cuts so that each group holds the same number. If many values are equal, that may not work exactly.
% Shoe sizes, or "the smaller half of the class".
! Not looking at the limits: does 18 belong to the left or to the right? right=False decides.
? What is lost? || Detail. 19 and 64 become the same. For models keep the number.
@ You want four groups with equally many people. What do you take? | qcut | cut | sort | round || q as in quantile.
@ The limits are 0, 18, 65, 120. What becomes of the age 130? | It becomes empty (NaN) | It becomes senior | It becomes child | An error || No group includes it. Always count the empty ones afterwards.
=== dx-explode | A list in one cell | 3 | explode, split, one to many
> "red, blue" in one cell is two facts. Split it, and explode makes one row for each.
& flow: "red, blue" > split > [red, blue] > explode > two rows
~~~
import pandas as pd
d = pd.DataFrame({"id": [1, 2], "tags": ["red, blue", "blue"]})
e = d.assign(tags=d.tags.str.split(", ")).explode("tags")
print(e)
print(e.tags.value_counts().to_dict())
~~~
«str.split(", ")» turns the text into a list. «explode» then makes one row for each member and repeats the other columns. The number at the left, the index, is repeated too, which shows where a row came from. Now counting is simple: blue appears twice and red once. Before you add up another column such as the price, go back to one row per id. Otherwise an order with three tags counts three times.
% Unpacking a shopping bag onto the table.
! Adding up other columns after that. Each value is now there once per tag.
? How do I get back? || groupby("id").tags.agg(", ".join) packs the bag again.
@ A row with 3 tags. How many rows after explode? | 3 | 1 | 6 | 0 || One per tag.
@ Order 1 costs 10 and has 3 tags. After explode, what is the sum of the prices for it? | 30 | 10 | 3 | 13 || The price is repeated in each row. That is the trap.
=== dx-crosstab-pct | Percent of what? Rows, columns or all | 3 | crosstab, normalize, row percent
> The same table can give three different percents. Say of what.
& grid: question ; percent of | How many women smoke? ; women | How many smokers are women? ; smokers | How many are both? ; all
~~~
import pandas as pd

d = pd.DataFrame(
    {"sex": ["f"] * 10 + ["m"] * 10, "smokes": [1] * 2 + [0] * 8 + [1] * 3 + [0] * 7}
)
for n in ("index", "columns", "all"):
    print(n, pd.crosstab(d.sex, d.smokes, normalize=n).loc["f", 1].round(2))
~~~
There are 10 women and 2 of them smoke. There are 5 smokers in all, 2 women and 3 men. So 2 out of 10 women is 20 percent, 2 out of 5 smokers is 40 percent, and 2 out of 20 people is 10 percent. The top number is always 2. Only the bottom changes. In pandas, «normalize="index"» divides by the row, "columns" by the column and "all" by everybody.
% Half of the cake, or half of my piece?
! "40 percent of accidents are caused by young drivers" is not "40 percent of young drivers have accidents".
? How do I avoid a mix-up? || Say the sentence with "of all ...". If you stumble, the base is missing.
@ "20 percent of women smoke". What is the base? | All women | All smokers | All people | All men || Of all women.
@ How many percent of the smokers are women here? | 40 | 20 | 10 | 60 || 2 of the 5 smokers.
=== dx-corrmatrix | A square of correlations, read with care | 4 | correlation matrix, heatmap, multicollinearity
> A correlation table shows which columns move together. It shows no cause, no curves, and with 50 columns some are high by chance.
& grid: ; age ; income ; steps | age ; 1 ; 0.4 ; -0.3 | income ; 0.4 ; 1 ; 0.0 | steps ; -0.3 ; 0.0 ; 1
~~~
import numpy as np, pandas as pd
r = np.random.default_rng(0)
noise = pd.DataFrame(r.normal(size=(30, 40)))
c = noise.corr().to_numpy()[np.triu_indices(40, 1)]
print("pairs:", c.size, " strong by pure chance:", (abs(c) > .4).sum())
~~~
The example makes 40 columns of pure chance with only 30 rows. There are 780 pairs, and 33 of them look strongly connected, although nothing is connected at all. The more pairs you look at, the more lucky ones you find. More rows help: with 3,000 rows no chance pair would come near 0.4. So take the strong pairs as questions, draw them, and test them on new data.
% Gossip in a village: a hint where to look, not a proof.
! Looking for the largest number in a sea of numbers and telling a story about it.
? What is missed? || A curve. For y = x squared around zero the value is 0, and still y depends on x completely.
@ Correlation 0 means? | No straight-line connection | No connection at all | A mistake | Equal columns || Curves can hide.
@ Two features have a correlation of 0.98. What does that mean for a model? | They carry nearly the same information | One causes the other | Both must be deleted | The data is wrong || One of them is often enough, and a linear model is easier to read then.
=== dx-pareto2 | Sort bars by size, not by alphabet | 3 | bar chart, sorting, ordering
> A sorted bar chart answers "who is first?" without a single question.
& bars: Texas 90 | Ohio 60 | Iowa 25 | Maine 8
Sorted bars let the eye walk down the steps, and a gap between two steps is seen at once. In pandas one word is enough: «sort_values» before you draw. With long names, use lying bars, so the names can be read without turning your head. If you draw the same places for two years, sort by the newer year and keep that order in both pictures. Otherwise readers search again.
% Children in the class photo by height.
! Sorting things that have their own order. Months, ages and marks stay in their order.
? And with 40 bars? || Show the first ten and put the rest into "others". Say how many there are.
@ What do you never sort by size? | Months | Countries | Products | Shops || They have a natural order.
@ The names of the products are long. What helps? | Lying bars | Smaller letters | Names turned upside down | No names || There is room for the text on the left.
=== dx-pie | When is a pie chart fine? | 3 | pie chart, part to whole
> A pie works for two or three parts of one whole. For more, the eye cannot compare angles.
& vs: Good ; 75 percent yes, 25 no | Bad ; nine slices between 8 and 14 percent
A pie asks you to compare angles, and people are not good at that. They see a quarter, a half and three quarters well, because those are familiar shapes. 23 and 26 percent look the same. If you do use one, write the percents next to the slices and begin at twelve o'clock with the largest. The parts must add up to 100. A question where people can tick several answers does not fit into a pie.
% Cutting a real cake: a half and a quarter you see at once. 11 or 12 percent, nobody.
! Two pies next to each other to compare years. Take two lines or bars.
? Is it true that experts hate pies? || They hate bad ones. "Three quarters" is read from a pie very quickly.
@ How many slices are readable? | Two or three | Ten | Twelve | As many as you like || More than that: bars.
@ People could tick several answers. Why no pie? | The shares add up to more than 100 | Pies are ugly | There are too few colours | It takes too long || A pie shows parts of one whole.
=== dx-uncertainty | Show how sure you are | 3 | error bars, confidence band, fan chart
> A dot without a range looks like the truth. Draw the range, and say what it means.
& vs: Dot ; 52 | Dot with range ; 52, likely between 47 and 57
~~~
import numpy as np

r = np.random.default_rng(0)
for n in (10, 100, 1000):
    x = r.normal(50, 10, n)
    print(
        n, "people:", round(x.mean(), 1), "+-", round(1.96 * x.std(ddof=1) / n**0.5, 1)
    )
~~~
The formula has two parts: the spread of the people divided by the square root of their number, and 1.96, which stands for 95 percent. With 10 people the mean is only known to about 5 points, with 1,000 to about half a point. For very small groups, use a t value instead of 1.96, because the range should be a little wider. And note: the range describes doubt about the mean, not where single people lie.
% "I will come at six" or "between six and half past".
! Error bars without a legend. Spread of the people, or doubt about the mean? Those are two different things.
? What if the readers do not like it? || Show a few possible outcomes as thin lines. That is understood by everyone.
@ The range becomes narrower when? | There are more data | The bar is wider | The colour is darker | The mean is larger || Four times as many people, half the range.
@ You have 100 people and want half the range. How many do you need? | 400 | 200 | 150 | 10,000 || The range shrinks with the square root, so four times as many.
=== dx-colorblind | Colours that everybody can see | 3 | color blindness, palette, contrast
> About 1 in 12 men mixes up red and green. Use blue and orange, and add a second sign such as shape or text.
& vs: Red and green ; for many the same brown | Blue and orange ; different for nearly all
In a class of 24 with half boys, there is on average one boy who mixes up red and green. Among women it is about 1 in 200. Two colours that differ in brightness also stay different when printed in grey. Matplotlib has the palette "viridis", which goes from dark to light and was made with this in mind. In a line chart, write the name at the end of each line. Then nobody needs the colour at all.
% A traffic light has colour and place. The place helps when the colour does not.
! Colour as the only difference. Print it in grey: is it still readable?
? How do I choose colours? || Groups: different hues, at most six. Amounts: one hue from light to dark. Plus and minus: two hues with a light middle.
@ What helps besides colour? | Labels and shapes | More colours | Smaller letters | Shadows || A second sign.
@ What does printing a chart in grey test? | If the colours also differ in brightness | If the ink is good | If the data is right | If the title fits || Whoever cannot see the hue still sees light and dark.
=== dx-samplebias2 | Who is not in the data? | 3 | selection bias, survivorship, missing groups
> Each table has an invisible part: people who did not answer, products that disappeared, visitors who left before the page loaded.
& flow: all people > who was asked > who answered > what you see
In the Second World War, engineers looked at planes that came home and wanted to protect the places with the most bullet holes. The statistician Abraham Wald said the opposite. Planes hit in other places, such as the engine, never came back to be counted. So the clean spots were the dangerous ones. For your own table, draw the four steps of the picture and write a number at each arrow. How many people were lost there?
% Asking in the gym how sporty the town is.
! Learning from successful companies only. The failed ones did the same things and are no longer there to ask.
? How do I find the hole? || Compare your data with a known total: age, region, number of shops. Where does it differ?
@ You ask customers who still buy how satisfied they are. Who is missing? | Those who left | The youngest | Nobody | Those with the app || And they would have the most to say.
@ Planes that returned have no holes in the engine. What did Wald conclude? | Protect the engine | The engine is never hit | Take the armour off the engine | The count was wrong || Planes with a hit engine did not return, so they are missing in the data.
=== dx-anscombe | Four tables, the same numbers, four pictures | 4 | Anscombe, visualisation, summary statistics
> Mean, spread and correlation can be the same, and the data completely different. So always draw it.
& grid: picture ; what is there | 1 ; a cloud along a line | 2 ; a curve | 3 ; a line with one outlier | 4 ; one far point does it all
~~~
import numpy as np

x = np.array([10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5])
a = np.array([8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68])
b = np.array([9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74])
for y in (a, b):
    print(y.mean().round(2), y.std(ddof=1).round(2), np.corrcoef(x, y)[0, 1].round(2))
~~~
In the example, both y rows have the mean 7.5, the spread 2.03 and the correlation 0.82. If you plot the first one, you see a cloud around a line. The second is a clean curve that goes up and then down again. A straight line is a fair model for the first and a wrong one for the second. The three numbers cannot tell you that. A picture shows it in a second.
% Two people with the same height and weight. One is a dancer, one is a boxer.
! Sending a table of averages without having looked at a single picture.
? Whose idea was it? || Francis Anscombe, 1973, a statistician who was tired of hearing that charts are only decoration.
@ What do the four data sets share? | Mean, spread and correlation | Every value | The shape | The largest value || And they look quite different.
@ The correlation is 0.82. What do you do before trusting it? | Draw the points | Round it | Report it at once | Square it twice || A curve or one far point can produce the same number.
=== dx-changelog | A diary for your data work | 4 | documentation, decisions, reproducibility
> Write down what you threw out, what you filled and why. In three months somebody will ask, and it will be you.
& grid: day ; what ; why ; rows | 3 May ; test orders out ; mail ends with @us.com ; 212 | 4 May ; missing age left empty ; 9 percent, not by chance ; 0
A good entry is one line: "4 May, removed 212 test orders, because the mail ends with @us.com". It has a date, an action, a reason and a number. The number matters most. If the same step suddenly removes 9,000 rows next month, you will notice it. If you use git, a short commit message does part of the job. A small table in the README is better for people who do not read code.
% A ship's log: short, daily, honest.
! Trusting that the code explains it. The code says what, not why.
? Where does it belong? || Next to the code, in the same folder, with numbers: how many rows were touched.
@ What does code not tell you? | Why you decided so | What was calculated | Which columns there are | The order || The reason lives only in your head, for a week.
@ Why write down how many rows were touched? | You notice when it changes next time | It looks serious | The computer needs it | It makes the file larger || A step that suddenly hits many more rows is a warning.
=== dx-sanity | Can that be true? Five quick checks | 3 | sanity check, plausibility, totals
> Before you send a number: total, range, one row by hand, compare with yesterday, compare with the world.
& stack: Compare with the world | Compare with last week | Follow one row by hand | Smallest and largest value | Does the total fit?
Do the checks in this order, because the first ones are quick. The sum of the parts must give the total. The smallest and largest value must make sense: no age of 230, no negative price. Take one customer and follow the numbers by hand from the raw data to the result. Compare with last week: a jump of 40 percent has a reason or is a mistake. Then ask whether the number fits the real world.
% Checking the pockets before the washing machine runs.
! Checking only when the result is bad. Good news is wrong just as often.
? What is a world check? || 5,000 orders a day in a shop with one cashier? That is one every six seconds.
@ Which result deserves a check? | Every one, also the nice one | Only bad ones | Only large ones | None || Nice mistakes live longest.
@ Sales rose by 40 percent overnight. What is your first thought? | Look for a doubled load or a changed filter | Celebrate | Send it to the boss | Delete the day || Large jumps are more often mistakes in the data than real news.
=== dx-notebook | A notebook that still runs tomorrow | 3 | jupyter, restart and run all, hidden state
> Cells run in any order. So press "Restart and run all" before you trust the result.
& flow: cell 1 > cell 5 > back to cell 2 > the numbers belong to no order at all
A notebook has two parts: the text you see, and the memory of the Python behind it. When you delete a cell, only the text goes. Its variables stay in memory until you restart. So a notebook can look right and still not work for anyone else. The numbers in square brackets show in which order the cells really ran. If they jump from 5 to 2, be careful. After a restart they should read 1, 2, 3.
% A puzzle whose pieces were put in from the middle.
! Deleting a cell whose variable still lives in memory. It works today and not tomorrow.
? How do I keep it tidy? || Imports on top, one idea per cell, functions into a .py file as soon as you need them twice.
@ Why restart and run all? | To see if it works from top to bottom | To save memory | To make it faster | To delete the results || Hidden leftovers vanish.
@ The cell numbers read [1], [7], [3]. What does it tell you? | The cells were not run from top to bottom | Cells are missing | The code is wrong | It ran seven times faster || The numbers show the order in which they ran.
=== dx-schema | A contract for a table: check types and ranges | 3 | pandera, schema, validation
> Write down what a good table looks like. The program checks it each time and stops when something is off.
& grid: column ; rule | id ; no doubles, no gaps | age ; 0 to 120 | country ; one of 3 codes
~~~
import pandas as pd

rules = {
    "id": lambda s: s.is_unique and s.notna().all(),
    "age": lambda s: s.between(0, 120).all(),
    "country": lambda s: s.isin(["US", "IN", "DE"]).all(),
}
d = pd.DataFrame({"id": [1, 2, 2], "age": [30, 200, 41], "country": ["US", "IN", "DE"]})
print([c for c, ok in rules.items() if not ok(d[c])])
~~~
Each rule is a small function that answers yes or no. The last line runs all rules and lists the columns that fail. Here "id" fails, because 2 appears twice, and "age" fails because of 200. "country" is fine. In larger projects the package pandera does the same and tells you exactly which rows are wrong. Put the check right after loading. If you check at the end, you must search through every step for the cause.
% A bouncer with a short list.
! Rules that are so strict that they ring every day. Soon nobody listens.
? What should happen on a break? || Important: stop. Not so important: go on, but tell somebody.
@ Which rule belongs to an ID column? | No doubles, no gaps | Greater than 100 | Sorted by age | In capitals || It names each row once.
@ Where does such a check belong? | Directly after loading | At the very end | Only in the report | Nowhere if the code is good || Early on, the cause is still easy to find.
=== dx-fuzzytime | Two sensors, two clocks: joining nearly equal times | 3 | merge_asof, tolerance, time alignment
> Two devices never tick at the same moment. merge_asof takes the last value before, within a limit.
& flow: 10:00:03 > look back > 10:00:01 found > take it, if it is not too old
~~~
import pandas as pd
a = pd.DataFrame({"t": [3, 10, 30], "heart": [70, 75, 80]})
b = pd.DataFrame({"t": [1, 9, 12], "temp": [36.5, 36.7, 36.8]})
print(pd.merge_asof(a, b, on="t", tolerance=5))
~~~
Look at the output. At time 3, the last temperature was measured at time 1, two seconds earlier, so it is taken. At time 10 it is the one from 9. At time 30, the last value is from 12, which is 18 seconds old. That is more than the tolerance of 5, so the cell stays empty. Both tables must be sorted by time, otherwise pandas gives an error. With «by="patient"» it looks only inside the same patient.
% "What did the thermometer say just before the pulse was taken?"
! Rounding to the minute and then joining. You lose values and mix up neighbours.
? Why look only back? || Looking ahead would use something that was not known yet. For a forecast that is cheating.
@ What does tolerance do? | It rejects values that are too old | It rounds | It sorts | It deletes gaps || Better empty than wrong.
@ What must be true for both tables before merge_asof? | They are sorted by time | They have equal length | They have no gaps | They have the same columns || It walks through both tables side by side.
=== dx-weights | Your survey has too many students: weighting | 3 | survey weights, post-stratification
> If a group is over-represented, each of its answers counts less. Weight = share in the town divided by share in the survey.
& grid: group ; town ; survey ; weight | young ; 30 percent ; 60 ; 0.5 | old ; 70 ; 40 ; 1.75
~~~
yes = {"young": .8, "old": .3}
town, survey = {"young": .3, "old": .7}, {"young": .6, "old": .4}
print("raw:     ", round(sum(yes[g] * survey[g] for g in yes), 2))
print("weighted:", round(sum(yes[g] * town[g] for g in yes), 2))
~~~
Of the young, 80 percent say yes, of the old 30 percent. The survey has 60 percent young people, so the raw result is 60 percent yes. The town has only 30 percent young people. With the right shares it is 0.3 times 0.8 plus 0.7 times 0.3, which is 45 percent. So the majority changes its side. Weights also cost something: the more they differ, the less certain the result becomes, as if you had asked fewer people.
% A choir with too many tenors: they sing more softly.
! Huge weights. If three people stand for a million, their mood decides everything.
? What can weights not repair? || A group that is not there at all, and people who differ from others of their group.
@ A group is 10 percent of the town and 20 of the survey. Weight? | 0.5 | 2 | 0.1 | 1 || 10 / 20.
@ The weights differ very much. What happens to the uncertainty? | It grows | It shrinks | It stays the same | It becomes zero || A few people carry most of the result.
=== dx-imputeflag | Fill a gap, but leave a note | 3 | missing indicator, imputation
> When you fill a missing value, add a column that says "was missing". Often the gap itself is the message.
& flow: gap > fill with the middle value > note it in a second column
~~~
import pandas as pd
d = pd.DataFrame({"income": [30, None, 50, None, 40], "left": [0, 1, 0, 1, 0]})
d["income_missing"] = d.income.isna().astype(int)
d["income"] = d.income.fillna(d.income.median())
print(d)
print("left, if missing:", d[d.income_missing == 1].left.mean())
~~~
The two missing incomes were filled with 40, the middle of 30, 40 and 50. The new column keeps the information that they were guessed. In the last line you see why this is useful: everybody with a missing income has left. A model can learn from that column. Without it the signal would be gone. One more rule: take the middle value from the training data only and use the same number for the test data.
% An empty chair at the table says something, too.
! Filling with 0. For income, zero is a very loud number.
? Why are values missing? || By chance, because of something you know, or because of the value itself. The third is the difficult one.
@ Why the second column? | The gap itself can be a signal | To save memory | For the order | Because pandas wants it || Who does not answer is often different.
@ Where does the filling value come from in a real model? | From the training data only | From all data | From the test data | From the internet || The test data must stay unknown until the end.
=== dx-sankey | Where do they go? Flows between states | 3 | transition table, sankey, flows
> Count from which group to which group people move. A small square table shows it all.
& grid: from, to ; free ; paid ; gone | free ; 70 ; 10 ; 20 | paid ; 5 ; 85 ; 10
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "jan": ["free"] * 5 + ["paid"] * 3,
        "feb": ["free", "free", "paid", "gone", "free", "paid", "paid", "gone"],
    }
)
print(pd.crosstab(d.jan, d.feb, normalize="index").round(2))
~~~
Read one row at a time. Of the free users in January, 60 percent stayed free, 20 percent became paid and 20 percent left. Each row adds up to 1, because «normalize="index"» divides by the row. If you believe that the moves stay the same each month, you can multiply this table by itself and look two months ahead. That idea is called a Markov chain. A Sankey diagram draws the same table as streams of different width.
% Counting at the station who changes into which train.
! Only comparing totals. "Paid stays at 1,000" can mean that 300 left and 300 came.
? What is the diagonal? || Those who stayed. It is the first thing you read.
@ The total is the same as last month. What can still have happened? | Many left and as many came | Nothing | A mistake | Everybody stayed for sure || Totals hide movement.
@ What does each row of the table add up to? | 1, or 100 percent | 0 | The number of columns | The total of all users || Everybody who started there must have gone somewhere.
=== dx-rank-change | Top ten: who moved up? | 3 | rank, leaderboard, slope chart
> Compare ranks of two periods and show only the change. But small numbers jump by chance.
& flow: rank last month > rank this month > difference > arrow
~~~
import pandas as pd

d = pd.DataFrame(
    {"a": [90, 80, 70, 10], "b": [60, 95, 71, 12]}, index=["Ana", "Ben", "Cy", "Di"]
)
r = d.rank(ascending=False).astype(int)
print(
    (r.a - r.b).map(lambda k: f"up {k}" if k > 0 else f"down {-k}" if k < 0 else "same")
)
~~~
Ana had 90 points and was first. Now she has 60 and is third, so she is "down 2". The code subtracts the new rank from the old one. A positive result means a better place, because rank 1 is the best. Before you praise anybody, look at the points as well. Between 71 and 60 there is a real step, but two places can also be a hair apart. If two people have equal points, say how you break the tie.
% The music charts.
! Praising place 3 over place 4 when they are 0.1 points apart.
? How do I show it well? || Two columns of names and lines between them. It is called a slope chart.
@ From rank 5 to rank 2. What is it? | Up 3 | Down 3 | Up 7 | The same || 5 minus 2.
@ Old rank 2, new rank 5. What does the arrow show? | Down 3 | Up 3 | Down 7 | Up 5 || 2 minus 5 is -3, and a larger rank number is a worse place.
=== dx-benchmark | Compared with what? | 3 | benchmark, target, baseline
> A number becomes information only next to another one: last year, the plan, the neighbours, or pure chance.
& hub: 12 percent > last year: 9, plan: 15, others: 11, pure chance: 10
Twelve percent of your customers leave each year. Last year it was 9, so it got worse. The branch has 15, so you are better than others. Both sentences are true, and they lead to different actions. So write down which comparison you will use before you see the result. For a model, the comparison is a simple rule. If always saying "no" is right in 90 percent of the cases, then 91 percent is not impressive.
% "I ran 10 km in 55 minutes." Good? For whom?
! Choosing the comparison after you know the result.
? Which one is best? || The one that fits the decision. For "has it helped?" compare with a similar group without the change.
@ "Our click rate is 2 percent." What is missing? | A comparison | A decimal | A colour | A longer name || Good or bad? Nobody knows.
@ A model is right in 91 percent. Always saying "no" gives 90. What do you say? | It is hardly better than doing nothing | It is excellent | It is broken | It needs no check || The simple rule is the fair comparison.
=== dx-quantiles | Averages for lucky people, quantiles for all | 3 | p95, percentiles, latency, service level
> "On average 2 seconds" hides the people who wait 20. Look at the 95th percentile: 95 of 100 were quicker.
& bars: middle 1 | p90 4 | p95 9 | p99 21
~~~
import numpy as np

r = np.random.default_rng(0)
t = r.lognormal(0, 1, 10_000)
print(
    "mean",
    t.mean().round(1),
    " middle",
    np.median(t).round(1),
    " p95",
    np.quantile(t, 0.95).round(1),
    " p99",
    np.quantile(t, 0.99).round(1),
)
~~~
In the example the middle person waits 1.0 seconds and the mean is 1.6. Both sound fine. But 5 of 100 people wait longer than 5.2 seconds and 1 of 100 longer than 10. Now think of a page that asks 50 services and waits for the slowest. The chance that all 50 stay below their p99 is 0.99 to the power of 50, about 60 percent. So 4 of 10 pages feel slow, although each service is fast "99 percent of the time".
% A river that is one metre deep on average.
! Averaging the p95 of ten servers. It does not work. You need all values, or a histogram.
? Which one should be the goal? || p95 for normal services. p99 if one page asks 50 services, because then somebody always waits.
@ p95 is 9 seconds. What does it mean? | 5 of 100 wait longer than 9 seconds | 95 seconds | 9 percent wait | All wait 9 seconds || The slowest 5 percent.
@ A page needs 50 services, each slow in 1 of 100 cases. How often is the page slow? | In about 40 of 100 cases | In 1 of 100 | In 50 of 100 | Never || One slow service is enough, and with 50 there are many chances.
=== dx-cumplot | Who is below? The cumulative chart | 3 | ECDF, cumulative distribution
> The curve shows for each value how many percent are below it. No bins, no tricks.
& plot: minutes; percent below | waiting: 0,0 2,30 4,60 6,80 10,95 20,100
~~~
import numpy as np
x = np.sort([4, 1, 7, 3, 9, 2, 5, 3])
y = np.arange(1, len(x) + 1) / len(x)
for a, b in zip(x, y): print(a, f"{b:.0%}", "#" * int(b * 20))
~~~
To build the curve you need no choices. Sort the values, and give the first one 1/8, the second one 2/8 and so on. The value 3 appears twice, so the curve jumps by two steps there. A steep part means many people have such values, and a flat part means hardly anybody. You can put two groups into one picture. The curve that lies further to the left has the smaller values. In seaborn it is called «ecdfplot».
% Filling a stadium: at each moment you see how many are already in.
! Reading the height as "how many have this value". It says "how many have at most this value".
? How do I read the middle? || Go in at 50 percent, across to the curve, down to the value.
@ The curve is at 80 percent at 6 minutes. What does it mean? | 80 percent waited at most 6 minutes | 80 people waited 6 minutes | 6 percent waited 80 | Most waited 80 minutes || At most.
@ The curve is flat between 5 and 8. What does it mean? | Hardly any values lie there | Most values lie there | The data is wrong | The mean is 6.5 || The curve only rises where there are values.
=== dx-scatter-over | Ten thousand dots on one spot: overplotting | 3 | overplotting, alpha, hexbin, jitter
> If dots cover each other you see only a black blob. Make them transparent, shake them, or count them in cells.
& vs: Black blob ; 10,000 dots on top of each other | Hexagons ; dark where many are
Three tools, from light to strong. With «alpha=0.1» a dot is nearly transparent, so ten dots on one place look dark. With jitter, whole numbers are moved a little, so 25 places become 25 small clouds. With «hexbin» the area is cut into cells and each cell is coloured by its count. For a few hundred points alpha is enough. For a million points only counting works, and it is also much quicker to draw.
% A crowd seen from above: you count better in squares.
! Drawing only a sample without saying so.
? What is jitter? || A tiny random shift so that equal points lie side by side. Only for the picture, never for the calculation.
@ Many people give 1 to 5 stars. The scatter plot shows 25 dots. What helps? | Jitter or counting | Larger dots | A third axis | A pie chart || All lie on 25 places.
@ You have two million points. What fits best? | Count them in cells | Jitter | Larger dots | One colour per point || Only counting shows how many lie on top of each other.
=== dx-mapnorm | A map that only shows where people live | 4 | choropleth, rate, population
> If you colour states by number of cases, you draw a map of the population. Take cases per 100,000 people.
& grid: state ; cases ; people ; per 100,000 | Texas ; 3,000 ; 30 million ; 10 | Vermont ; 130 ; 0.65 million ; 20
~~~
d = {"Texas": (3000, 30e6), "Vermont": (130, .65e6)}
for k, (c, p) in d.items(): print(f"{k:8} cases {c:5}  per 100,000: {c / p * 1e5:.0f}")
~~~
Texas has 23 times as many cases as Vermont, and yet the risk for one person in Vermont is twice as high. The count answers "where do we need the most beds?". The rate answers "where is it more dangerous to live?". Both are good questions, so choose the one you mean. Choose the right people to divide by as well. For accidents, kilometres driven are often fairer than the number of inhabitants.
% Counting cars per street and finding: the longest street has the most.
! Small places. One case in a village of 300 gives a dark red spot.
? What about large empty areas? || They shout, although nobody lives there. A tile map gives each state the same size.
@ Which number belongs on a coloured map? | A rate | A count | An ID | A sum of money without people || Per person or per area.
@ You plan how many hospital beds each state needs. What do you look at? | The number of cases | The rate per 100,000 | The colour | The area of the state || Beds are needed per patient, so here the count is right.
=== dx-story3 | Three slides are enough | 3 | storytelling, structure, recommendation
> What is happening, why, and what should we do. Everything else goes into the appendix.
& flow: this happens > this is why > this is what I suggest
An example with returns. Slide one: "Returns of shoes rose from 10 to 18 percent." Slide two: "Most come from one new brand, and customers write that it runs small." Slide three: "Add a size hint for that brand and look again in four weeks." Each slide has one message and one picture. Tables, methods and further cuts wait in the appendix. If somebody asks, you go there. If nobody asks, you saved everybody time.
% A doctor: you have this, it comes from that, take this.
! Telling the story of your work: first I loaded, then I cleaned. Nobody asked.
? And the doubts? || They belong on slide two, in one sentence: how sure you are and what would change your mind.
@ What comes first? | The most important result | The method | The data source | Thanks || Begin with the end.
@ Where does the table with all brands belong? | In the appendix | On slide one | On every slide | Nowhere, delete it || It helps with questions but it is not the message.
=== dx-abtable | Counts that do not add up: subtotal traps | 3 | totals, distinct count, overlap
> Customers per shop do not add up to all customers, because some go to two shops. Say it below the table.
& venn: Shop A 60 | Shop B 50 | both 20
~~~
A, B = set(range(60)), set(range(40, 90))
print(len(A), "+", len(B), "is not", len(A | B), " in both:", len(A & B))
~~~
Sales add up: 100 dollars in shop A and 50 in shop B are 150. People do not, because one person can be in both shops. The same trap waits in time. Monthly visitors of twelve months do not add up to the visitors of the year, since most came in several months. In SQL, «COUNT(DISTINCT customer)» must be calculated again for each total. You cannot build it from the smaller counts.
% Members of the chess club and of the football club. Tom is in both.
! Letting the tool add up a column of distinct counts.
? How do I explain it? || "Total customers: 90. Shops add up to 110, because 20 visited both."
@ 60 in A, 50 in B, 20 in both. How many together? | 90 | 110 | 130 | 70 || 60 + 50 - 20.
@ Each month has 1,000 different visitors. How many in the year? | Between 1,000 and 12,000 | Exactly 12,000 | Exactly 1,000 | 1,000 divided by 12 || It depends on how many came again.
=== dx-parquet-part | A folder that answers quickly: partitions | 3 | parquet, partitioning, predicate pushdown
> Save a large table as folders by day. If you ask for one day, only one folder is opened.
& tree: sales > day=2026-12-01 > part.parquet ; sales > day=2026-12-02 > part.parquet
~~~norun
df.to_parquet("sales", partition_cols=["day"])
pd.read_parquet(
    "sales", filters=[("day", "==", "2026-12-01")], columns=["shop", "amount"]
)
~~~
pandas creates one folder per value and writes the value into the folder's name. When you ask for one day, the reader looks at the names first and does not even open the others. The second saving comes from «columns». Parquet stores each column by itself, so only the two you name are read. Aim for files of about 100 to 1,000 MB each. If a day holds only a few rows, partition by month instead.
% A filing cabinet with a drawer per month.
! Partitioning by customer. A million tiny folders are slower than one large file.
? Which column is right? || One that nearly every question filters by, with a few hundred different values.
@ By what do you partition sales? | By day or month | By customer number | By price | By nothing, ever || That is how one asks.
@ Each day has only 200 rows. What is a better partition? | By month or year | By hour | By customer | By row number || Many tiny files are slow, because each one must be opened.
=== dx-anonshare | Sharing data without sharing people | 3 | aggregation, suppression, synthetic data
> Often nobody needs the rows. Share sums, hide groups below ten, and offer made-up rows for trying out.
& stack: Real rows: only inside | Sums, small groups hidden | Made-up rows for testing
~~~
import pandas as pd

d = pd.DataFrame(
    {"town": ["A"] * 25 + ["B"] * 4, "ill": [1] * 5 + [0] * 20 + [1] * 3 + [0]}
)
g = d.groupby("town").ill.agg(["size", "sum"])
print(g.where(g["size"] >= 10))
~~~
In town B there are only 4 people and 3 are ill. If you publish that, everybody in B knows a lot about the neighbours. So the code hides groups below ten. But if you also publish the total of 29 people with 8 ill, anybody can subtract and get B back. So hide a second group as well, or show no total. Leaving out names is not enough either. Postcode, birth date and sex together point to one single person surprisingly often.
% Telling that somebody in the village is ill, or that somebody in the country is.
! Hiding one small group and showing the total. By subtracting, everybody has it back.
? Is made-up data safe? || Safer, not safe. If the generator learned rows by heart, they are in it.
@ Why hide groups below ten? | One could recognise single people | They are unimportant | They cost memory | They are always wrong || Four people in a village.
@ One hidden group, but the total is shown. What is the problem? | One can subtract and get it back | The total is wrong | The table is too short | None || Total minus the visible groups is the hidden one.
=== dx-lookback | Yesterday's data arrives today: late rows | 3 | late arriving data, lookback, completeness
> The last days are never complete. Mark them, or wait, or correct them by the usual share.
& bars: 7 days ago 100 | 2 days ago 92 | yesterday 70 | today 20
~~~
arrived = {1: 0.70, 2: 0.92, 3: 0.98}
seen = {1: 350, 2: 480, 3: 500}
for d in arrived:
    print(d, "days ago: seen", seen[d], " likely", round(seen[d] / arrived[d]))
~~~
From experience you know that after one day only 70 percent of the rows are there. You see 350, so the true value is probably 350 divided by 0.70, which is 500. That is the same as on other days, and the "drop" was only delay. The correction is a guess with its own doubt, and it is largest for the newest day. So draw those days as a dotted line. This is used in health reports every week.
% Election night: after ten minutes nobody has won.
! Reading the drop at the right edge of the chart as bad news. It is there every day.
? How do I learn the shares? || Save each evening what you know about each day. After a month you see how they fill up.
@ The line always falls at the right edge. Why? | The last days are not complete | Business is bad | The chart is too narrow | It is always Friday || Rows are still on their way.
@ Yesterday shows 210 rows, and usually 70 percent have arrived by now. What is likely? | 300 | 147 | 210 | 280 || 210 divided by 0.7.
=== dx-metrictree | Take a number apart: the metric tree | 4 | metric tree, decomposition, drivers
> Every large number is a product or a sum of smaller ones. Draw it, and you know where to look.
& tree: Sales > Visitors > new, returning ; Sales > Share who buy ; Sales > Money per order > items, price
~~~
old, new = dict(v=1000, r=0.05, b=40), dict(v=1100, r=0.045, b=41)
f = lambda d: d["v"] * d["r"] * d["b"]
cur = dict(old)
last = f(old)
print("start", last)
for k in old:
    cur[k] = new[k]
    print(k, round(f(cur) - last, 1))
    last = f(cur)
print("end", round(last, 1))
~~~
Before, 1,000 visitors with a rate of 0.05 and 40 dollars each gave 2,000. Now it is 2,029.50, nearly the same. But the tree shows more: extra visitors brought 200, fewer buyers cost 220, and larger baskets brought about 50. So the real news is that fewer visitors buy. The code changes one part after the other and writes down how much the total moves each time. The three steps add up to the whole difference.
% A clock: if it is slow, you look at the wheels, not at the hands.
! Parts that cannot be measured. A tree without numbers is a drawing.
? Does the order matter? || A little, because the parts work together. For exact shares there is the average over all orders.
@ Sales = visitors x rate x basket. Rate halves. What do sales do? | They halve | They stay | They double | They fall by a quarter || The others stay the same.
@ The total is almost the same as before. Is everything as it was? | No, parts can cancel each other | Yes, for sure | Only if it is Monday | The tree cannot say || A plus of 200 and a minus of 220 hide behind a small change.
=== dx-outlier-rule | Too far out? Two simple rules | 4 | IQR rule, MAD, outlier detection
> The box rule: more than 1.5 box lengths outside the box is suspicious. Suspicious does not mean wrong.
& cells: 1 2 2 3 3 4 4 5 *40* | the box is 2 to 4, so everything above 7 is suspicious
~~~
import numpy as np

x = np.array([1, 2, 2, 3, 3, 4, 4, 5, 40])
q1, q3 = np.quantile(x, [0.25, 0.75])
i = q3 - q1
print("box rule:", x[(x < q1 - 1.5 * i) | (x > q3 + 1.5 * i)])
print("mean rule:", x[abs(x - x.mean()) > 3 * x.std()])
~~~
Work it out by hand. A quarter of the values lie below 2, and a quarter lie above 4, so the box is 2 long. One and a half boxes are 3. Everything below -1 or above 7 is suspicious, and 40 is found. The mean rule fails: with the 40, the mean is about 7 and the spread is about 12, so the limit lies above 40. The box does not move, because it does not care how far away the outlier is.
% A sheep that stands far from the herd. Lost, ill, or on an adventure?
! Mean plus three spreads. The outlier itself pulls the mean and the spread up and hides behind them.
? What do I do with it? || Look at it. A typing error you repair, a millionaire you keep, and you say what you did.
@ Why does the mean rule fail here? | The 40 makes the spread large | The mean is always wrong | There are too many values | 40 is normal || It protects itself.
@ Why is the box rule not fooled by the 40? | The quarters do not depend on how far away it is | It uses more numbers | It deletes 40 first | It is newer || 40 or 4,000, the box from 2 to 4 stays the same.
=== dx-dupcol | Two columns with the same story | 3 | redundant columns, consistency
> If city and postcode are both in the table, they can contradict each other. Find the rows where they do.
& grid: postcode ; city ; fits? | 77005 ; Houston ; yes | 77005 ; Austin ; no
~~~
import pandas as pd

d = pd.DataFrame(
    {"zip": ["77005", "77005", "78701"], "city": ["Houston", "Austin", "Austin"]}
)
n = d.groupby("zip").city.nunique()
print("postcodes with two cities:", n[n > 1].index.tolist())
~~~
The code groups by postcode and counts how many different cities belong to each. In clean data every postcode has one city, so any count above 1 is a contradiction. In real life some postcodes do cover two towns, so look before you call it a mistake. You can use the same trick for other pairs: product number and product name, customer number and date of birth, country and currency.
% Two clocks in one room. If they differ, you know nothing.
! Repairing one of the two by guessing. Ask which system is the source.
? What is the clean way? || Save only the postcode and look up the city in one small table.
@ A postcode belongs to two cities in your data. What is likely? | One entry is wrong | The town has moved | Postcodes are secret | All is well || The two columns contradict each other.
@ Which pair can be checked in the same way? | Product number and product name | Price and weather | Name and shoe size | Date and colour || One number should always belong to the same name.
=== dx-readable | Tables for the human eye | 3 | table design, alignment, number format
> Numbers to the right, text to the left, few lines, few digits, and the important row in bold.
& vs: Before ; 1234567.891 | After ; 1.2 million
~~~
import pandas as pd
d = pd.DataFrame({"shop": ["Austin", "Rome"], "sales": [1234567.891, 98765.4]})
print(d.to_string(index=False, formatters={"sales": "{:>12,.0f}".format}))
~~~
The format "{:>12,.0f}" has four parts. «>» pushes to the right, 12 is the width, the comma separates thousands, and «.0f» means no digits after the point. For the example, 1,234,568 is fine in a table, and "1.2 million" is better in a sentence. Round only for showing. If you round first and add afterwards, the total may no longer fit the parts.
% A menu: dishes left, prices right, in one line.
! Seven digits after the point. Nobody needs them, and they look more exact than the data is.
? How many digits? || Two or three that matter: 1.2 million, 34 percent, 0.0042.
@ Why numbers to the right? | Then the places stand below each other | It looks modern | It saves paper | Excel demands it || So you see which one is larger.
@ When do you round? | At the very end, for showing | Before adding up | At every step | Never || Rounding early lets small errors grow.
=== dx-geo | Where? Data with a place on the map | 4 | geospatial, latitude, longitude, coordinates
> Two numbers for every point on earth: how far north, how far east. Latitude goes from -90 to 90, longitude from -180 to 180.
& grid: City ; Latitude ; Longitude | Houston ; 29.76 ; -95.37 | Delhi ; 28.61 ; 77.21 | Sydney ; -33.87 ; 151.21
The equator has latitude 0, so Houston at 29.76 lies north and Sydney at -33.87 lies south. Longitude is counted from Greenwich in England. The distance between two points is not a simple subtraction, because one degree of longitude is about 111 km at the equator and nearly nothing at the poles. For real distances use the haversine formula or a library such as GeoPandas. A quick plot with longitude on x and latitude on y already looks like a map.
% Floor and door number in a very large house.
! Swapping the two. Many tools want longitude first. Houston would then lie at 95 degrees south, a place that does not exist.
? How exact do I need it? || Two digits after the point are about 1 km, four are about 10 metres.
@ Where is a place with latitude -33 and longitude 151? | In the south and the east | In the north and the west | At the North Pole | In Europe || Minus means south. Plus 151 means far east.
@ Which value goes on the x axis of a simple map? | Longitude | Latitude | The height | The postcode || It runs from west to east, as x does.
=== dx-haversine | How far is it? Distance on a ball | 3 | haversine, great circle distance, km
> The earth is round, so Pythagoras does not fit. The haversine formula measures along the curve.
& flow: two places > angle between them > times 6,371 km > distance
~~~
from math import radians, sin, cos, asin, sqrt

def km(a, b, c, d):
    a, b, c, d = map(radians, (a, b, c, d))
    h = sin((c - a) / 2) ** 2 + cos(a) * cos(c) * sin((d - b) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))

print("Houston to Delhi", round(km(29.76, -95.37, 28.61, 77.21)), "km")
print(
    "one degree east at the equator",
    round(km(0, 0, 0, 1)),
    " in Oslo",
    round(km(60, 0, 60, 1)),
)
~~~
The function first turns degrees into radians, because sin and cos want them. h is a number between 0 and 1 that says how far apart the two places are on the ball. «asin(sqrt(h))» gives half the angle, and twice the angle times 6,371, the radius of the earth in km, gives the distance. The earth is not a perfect ball, so the result can be wrong by up to about 0.5 percent. For most data work that is good enough.
% A string over a globe, not a ruler over a map.
! Treating degrees as kilometres. A degree east is 111 km at the equator and only half of that in Oslo.
? And by road? || The road is longer, often by 30 percent. For real times you need a routing service.
@ Why is one degree of longitude shorter in Oslo? | The circles become smaller towards the pole | The roads are bad | It is colder | It is not shorter || At the pole all of them meet in one point.
@ What is the number 6,371 in the formula? | The radius of the earth in km | The distance to Delhi | The number of degrees | The height of a satellite || Angle times radius is the length of the curve.
=== dx-projection | Why Greenland is not that large: projections | 3 | map projection, crs, epsg, mercator
> A ball cannot be made flat without pulling at it. Each projection keeps something right: shape, area or distance. Never all.
& vs: Mercator ; shapes and directions right, areas wrong | Equal area ; sizes right, shapes squeezed
~~~
from math import cos, radians

for name, lat in [("Kenya", 0), ("Texas", 31), ("Greenland", 72)]:
    print(name, "is drawn", round(1 / cos(radians(lat)) ** 2, 1), "times too large")
~~~
On a globe, the circles around the earth become smaller towards the poles. Mercator draws all of them equally long. At 72 degrees north a circle is stretched by a factor of about 3.2 from west to east. To keep shapes right, the map must stretch north and south by the same factor. 3.2 times 3.2 is about 10.5, and that is how much too large the area looks. In truth Africa is about 14 times as large as Greenland.
% Pressing an orange peel flat on the table.
! Joining two maps with different systems. The points lie hundreds of metres beside each other. Bring both to the same EPSG number first.
? Which one for what? || Storing: EPSG 4326, that is latitude and longitude. Areas: an equal-area one. Web maps: 3857.
@ You compare areas of forests. Which projection? | An equal-area one | Mercator | None, use degrees | The most beautiful one || Mercator makes everything in the north too large.
@ Two maps with different EPSG numbers do not lie on top of each other. What do you do? | Convert both to the same system | Move one by hand | Delete the points | Make the dots larger || In GeoPandas this is done with to_crs.
=== dx-shapes | Points, lines, areas: GeoJSON and shapefiles | 4 | geojson, polygon, shapefile, geopandas
> A shop is a point, a road is a line, a city is an area. GeoJSON writes them as text, GeoPandas is pandas with a column for shapes.
& tree: Shape > point: shop, tree ; Shape > line: road, river ; Shape > polygon: city, field
~~~
def inside(x, y, P):
    hit = False
    for (a, b), (c, d) in zip(P, P[1:] + P[:1]):
        if (b > y) != (d > y) and x < (c - a) * (y - b) / (d - b) + a: hit = not hit
    return hit
field = [(0, 0), (4, 0), (4, 3), (0, 3)]
print(inside(2, 1, field), inside(5, 1, field))
~~~
The function sends a ray from the point to the right and counts how often it crosses a border. Each crossing turns inside into outside and back. For (2, 1) there is one crossing, so it is inside. For (5, 1) there is none. This also works for areas with a strange outline. In GeoJSON the order of the two numbers is longitude first, then latitude. Many beginners mix them up and find their shop in the sea.
% Pins, strings and paper pieces on a cork board.
! A shapefile is not one file but at least three: .shp, .shx, .dbf. Send all, or it does not open.
? How does one test “inside or outside”? || Draw a line to the right and count the borders. Odd: inside. Even: outside.
@ Which shape is a delivery area? | A polygon | A point | A line | A number || It has a border and an inside.
@ Which number comes first in GeoJSON? | Longitude | Latitude | The height | The postcode || First x, then y: east or west comes before north or south.
=== dx-spatialjoin | A join without a key: which point lies in which area? | 3 | spatial join, spatial index, r-tree, postgis
> There is no common number. The place itself is the key: this shop lies in this district.
& flow: 1 million points > box test, quick > exact test for the few > district for each point
~~~
import numpy as np

r = np.random.default_rng(0)
x, y = r.random((2, 10000)) * 10
area = {"north": (0, 5, 10, 10), "south": (0, 0, 10, 5)}
for n, (a, b, c, d) in area.items():
    print(n, ((x >= a) & (x < c) & (y >= b) & (y < d)).sum())
~~~
The example has 10,000 points and two areas, and each point is tested with four comparisons. For real districts with thousands of corners the exact test is slow. So the work is done in two steps. First you ask if the point is in the box around the area. Only for the few that pass you run the exact test. A spatial index sorts the boxes like a tree, so most of them are never touched. In GeoPandas: «gpd.sjoin(points, areas, predicate="within")».
% Putting letters into the postman's bags by looking at the city map.
! Testing every point against every area. A million times 40,000 post codes takes days. A spatial index takes seconds.
? How does it look in a database? || PostGIS: JOIN areas ON ST_Contains(area.shape, shop.point).
@ Why test the box around the area first? | It is quick and removes most | It is exact | It looks better | The law wants it || Four comparisons instead of hundreds.
@ A point lies exactly on the border of two areas. What should you do? | Decide on a rule and count again afterwards | Ignore it | Count it twice without a word | Delete both areas || Check that the rows after the join equal the points before.
=== dx-hexgrid | Hexagons over the city: H3 and geohash | 3 | h3, geohash, hexagon grid, binning
> Instead of single points you count per cell. All cells are equally large, and each hexagon has six neighbours at the same distance.
& cells: 3 *9* 4 2 *12* 7 1 5 3 | trips per cell, two busy ones
~~~
import numpy as np
import pandas as pd

r = np.random.default_rng(0)
p = pd.DataFrame(r.normal([29.76, -95.37], 0.02, (5000, 2)), columns=["lat", "lon"])
cell = (p * 50).round() / 50
print(cell.value_counts().head(3))
~~~
The code uses squares, because that needs no extra package. It rounds the coordinates to steps of 0.02 degrees and counts how many trips share a cell. The library H3 does the same with hexagons and gives each cell a short name, so a groupby is enough. Geohash uses rectangles instead. One warning: a cell of equal degrees is not equally wide everywhere, as it shrinks towards the poles. H3 cells are nearly equal in size.
% A honeycomb over the city map.
! Comparing districts of different size. The large ones always win. Equal cells are fair.
? How large should a cell be? || So that most have at least 30 events. Too small: all empty. Too large: everything the same.
@ What is the advantage of hexagons over squares? | All neighbours are equally far away | They are prettier | They need less memory | They are smaller || With squares the corner neighbours are farther away.
@ What does the example use as cells? | Squares made by rounding | Real hexagons | City districts | Circles || Rounding latitude and longitude puts points into a square grid.
=== dx-geoml | A model that knows places | 4 | spatial features, spatial leakage, spatial cross validation
> Do not give raw degrees to a linear model. Give distances: to the station, to the sea, to the centre. And split by area, not by row.
& vs: Random split ; the neighbour is in the training, looks too good | Split by area ; honest
~~~
import numpy as np
from sklearn.neighbors import KNeighborsRegressor as K

r = np.random.default_rng(0)
X = r.random((1500, 2)) * 10
y = np.sin(X[:, 0] * 3) * 4 + r.normal(0, 1, 1500)
i = r.random(1500) < 0.8
a = X[:, 0] < 8
print(
    "random split",
    round(K(5).fit(X[i], y[i]).score(X[~i], y[~i]), 2),
    "  new area",
    round(K(5).fit(X[a], y[a]).score(X[~a], y[~a]), 2),
)
~~~
The number at the end is R squared. 1 is perfect, 0 is as good as always guessing the mean, and below 0 is worse than that. With the random split, each test point has close neighbours in the training data, and the model gets 0.76. In the second test, the whole strip on the right was kept apart. There the model has never seen a neighbour and falls to -2.0. If it will be used in new areas, only that number is honest. scikit-learn has «GroupKFold» for this.
% Guessing the rent when you know the flat next door is easy. In a foreign city it is not.
! Random splitting. The model copies the neighbour, and in a new city it fails.
? Which features help? || Distance to things, number of shops within 500 metres, the mean of the neighbours, but only from the training part.
@ The model is to be used in new cities. How do you split? | Keep whole cities apart for testing | By random rows | By price | Not at all || Test what will really happen.
@ What does an R squared of -2.0 say? | Worse than always guessing the mean | Twice as good | Almost perfect | It is a typing error || Below 0, the plain mean would have done better.
=== dx-choropleth | A map that does not lie | 4 | choropleth, normalise, color classes, map design
> Colour rates, not counts. Otherwise you only draw where many people live.
& vs: Number of pizzas ; a map of people | Pizzas per 1,000 people ; a map of appetite
~~~
import pandas as pd

d = pd.DataFrame(
    {"city": ["Big", "Small"], "sick": [900, 60], "people": [3_000_000, 50_000]}
)
d["per_100k"] = d.sick / d.people * 1e5
print(d)
~~~
The large city has 900 sick people and the small one has 60. On a map of counts, the large city is dark red. Per 100,000 people it is 30 against 120, so the small city has four times the rate. The way you cut the colours matters too. Equal steps, equal numbers of regions per colour, or natural gaps can turn the same data into three different maps. Say in the legend which one you used.
% Who eats most? The class with 200 children, or the one where each child eats three pieces?
! Tiny places with wild rates. 1 case among 200 people is a rate of 500. Mark places with few people or put them together.
? How many colours? || Five steps from light to dark. The eye cannot tell more apart on a map.
@ A map shows most accidents in the largest cities. What is missing? | Dividing by people or by cars | More colour | A legend with 20 steps | 3D || Where there is more of everything, there is also more of this.
@ Which choice can change the look of the map with the same data? | Where the colour steps are cut | The file name | The size of the screen | The order of the rows || The limits between the colours decide who is dark.
=== dx-vault | Star, data vault, one big table: three ways to build a warehouse | 4 | data vault, star schema, one big table, medallion
> Star: easy to ask. Data vault: remembers every source and every change. One big table: quickest to read. Many houses use all three, one after the other.
& flow: raw, as it came > clean and with history > star or big table for questions
Think of a customer who moves. The raw layer keeps the message as it came. The vault adds a new satellite row with the new address and the date, and the old one stays. So you can always say what was known on a certain day. The star at the end shows analysts one table for sales and a few around it for customer, product and time. Many teams call the three layers bronze, silver and gold.
% Warehouse, kitchen, plate.
! A vault for a company with three tables. It is meant for dozens of sources that change all the time.
? What are hubs, links and satellites? || Hub: the thing (customer 7). Link: who belongs to whom. Satellite: what was known about it, and when.
@ Analysts complain about 30 joins. What do you build for them? | A star or one big table on top | More hubs | A faster mouse | A second vault || Below for remembering, above for asking.
@ A customer moves. What does a satellite do? | It gets a new row, the old one stays | The old address is overwritten | The hub is deleted | Nothing || History is kept as rows with dates.
=== dx-mesh | Data mesh and data products | 4 | data mesh, data product, ownership, domain
> The team that makes the data also looks after them, like a product: with a name, a description, a promise and somebody to call.
& hub: Shared rules > Orders team, Parcel team, Customer team
Imagine the orders team changes a column and tells nobody. The next morning five reports are empty. With a data product, the team has promised what the table looks like and when it is ready. A change is announced and the old version runs on for a while. The shared rules say how things are named, who may see what, and how a customer is identified. Without the last point, tables of two teams can never be joined.
% A market with stalls instead of one overloaded kitchen.
! Only giving everything back to the teams. Without shared rules every stall has its own currency.
? When does it make sense? || When one central team is asked by 30 others and everybody waits for weeks. In a small company it is only extra work.
@ What belongs to a data product? | An owner and a promise about freshness and meaning | A price | An app | A logo || Whoever uses it must be able to rely on it.
@ Two teams number customers differently. Which part of the mesh was forgotten? | The shared rules | The logo | The central team | The backup || Only a common key makes the products fit together.
=== dx-crisp | CRISP-DM: six steps of every data project | 3 | crisp-dm, project lifecycle, process
> Understand the business, understand the data, prepare, model, check, put it to work. And back again, often.
& cycle: business > data > prepare > model > check > use
Think of a shop that wants fewer returns. Business: how much do returns cost, and what could we change? Data: which orders came back, and is the reason saved? Prepare: join orders and returns, clean the sizes. Model: which orders are risky? Check: is it better than a simple rule? Use: show a size hint in the shop. While checking you may notice that a reason is missing, and you go back to the data. That is normal, not a failure.
% Cooking for guests: who comes, what is in the fridge, cut, cook, taste, serve.
! Beginning with step four. It is the most fun and takes only a tenth of the time.
? Where does most time go? || Understanding and preparing the data, often more than half.
@ The model is excellent but nobody uses it. Which step was skipped? | Understanding the business | Modelling | Preparing | Checking the accuracy || Nobody asked what decision it should help.
@ While checking, you find that an important column is missing. What do you do? | Go back to the data step | Publish anyway | Start a new company | Invent the values || The steps form a circle, not a one-way road.
=== dx-streamwin | Spark Streaming: a table that never ends | 4 | spark structured streaming, micro batch, watermark, checkpoint
> You write the same query as for a normal table. Spark runs it again and again on the new rows and keeps the state in between.
& flow: Kafka > every 10 seconds a small heap > sum per window > table > remember where I was
~~~
import pandas as pd

heaps = [[("09:01", 5), ("09:04", 7)], [("09:03", 2), ("09:06", 4)]]
state = {}
for h in heaps:
    for t, v in h:
        w = t[:4] + ("0" if t[4] < "5" else "5")
        state[w] = state.get(w, 0) + v
    print("after this heap:", state)
~~~
Watch the example. The first heap brings 5 and 7 for the window 09:00, so it holds 12. In the second heap comes a late row from 09:03 with 2. It belongs to the first window, which grows to 14. The row from 09:06 opens the window 09:05. A watermark of ten minutes means: when the newest row is from 09:20, everything before 09:10 is closed. Rows that arrive even later are dropped, and memory becomes free.
% A cashier who counts the drawer every ten minutes and notes the sum.
! No watermark. Then Spark waits for ever for late rows, and the memory fills up.
? What does the checkpoint do? || It notes how far we got. After a crash it goes on there, without counting twice.
@ The row from 09:03 comes late, in the second heap. What happens? | It is still added to its own window | It is lost | It goes to 09:05 | Everything begins again || As long as the watermark has not closed the window.
@ The newest row is from 09:20 and the watermark is 10 minutes. A row from 09:03 arrives. What happens? | It is dropped | It opens a new window | It is added to 09:20 | The job stops || Its window was already closed at 09:10.
`);
