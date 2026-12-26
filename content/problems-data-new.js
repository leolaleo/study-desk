/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== v-coffee | data | 1 | pandas-core | Coffee per person
«df» has the columns who and cups, one row for each day. Write «coffee(df)» that returns a dict: person to average cups per day, rounded to 1 place.
--- hints
One pile for each person.
mean gives the average of each pile.
round, then to_dict.
--- sol
def coffee(df):
    return df.groupby("who")["cups"].mean().round(1).to_dict()
--- setup
import pandas as pd
--- tests
coffee(pd.DataFrame({"who": ["Ana", "Leo", "Ana"], "cups": [2, 4, 3]})) == {"Ana": 2.5, "Leo": 4.0} ## two people
coffee(pd.DataFrame({"who": ["Mei"], "cups": [1]})) == {"Mei": 1.0} ## one row

=== v-late | data | 1 | pandas-select | Who came late?
«df» has the columns name and minute (minutes after 9:00, below 0 means early). Write «late(df)»: a list of the names of all who came more than 5 minutes late, the latest first.
--- hints
Filter the rows with a condition in brackets.
Then sort by minute, large to small.
tolist makes a plain list of a column.
--- sol
def late(df):
    x = df[df["minute"] > 5]
    return x.sort_values("minute", ascending=False)["name"].tolist()
--- setup
import pandas as pd
D = pd.DataFrame({"name": ["Ana", "Leo", "Mei", "Tom"], "minute": [-3, 12, 5, 30]})
--- tests
late(D) == ["Tom", "Leo"] ## two of four
late(D[D["minute"] < 5]) == [] ## nobody

=== v-sleep | data | 1 | numpy | Enough sleep?
«h» is a table: one row for each person, one column for each night, with hours. Write «rested(h)»: the numbers of the rows with an average of at least 7 hours, as a list.
--- hints
mean(axis=1) gives one number for each row.
Compare it with 7.
np.where gives the places of the True values.
--- sol
import numpy as np
def rested(h):
    m = np.asarray(h, float).mean(axis=1)
    return np.where(m >= 7)[0].tolist()
--- tests
rested([[8, 7], [5, 6], [6, 8]]) == [0, 2] ## two of three
rested([[1, 2]]) == [] ## nobody

=== v-names | data | 2 | strings-cat | Ana, ana, ANA
People typed their city by hand: " Austin", "austin", "AUSTIN ". Write «clean_count(s)» for a Series: remove spaces around, write each with a capital first letter, and return a dict of city to number. Missing ones are left out.
--- hints
.str gives you the text tools for a whole column.
strip, then title.
value_counts leaves out missing values by itself.
--- sol
def clean_count(s):
    return s.str.strip().str.title().value_counts().to_dict()
--- setup
import pandas as pd
--- tests
clean_count(pd.Series([" Austin", "austin", "AUSTIN ", "dallas"])) == {"Austin": 3, "Dallas": 1} ## one city, three ways
clean_count(pd.Series(["new york", None])) == {"New York": 1} ## two words and a gap

=== v-rank | data | 1 | numpy | Who is the median?
Write «middle_name(names, points)»: the name of the person with the middle number of points. The number of people is odd.
--- hints
argsort gives the places in sorted order.
The middle of these places is number len // 2.
Look the name up there.
--- sol
import numpy as np
def middle_name(names, points):
    order = np.argsort(points)
    return names[order[len(order) // 2]]
--- tests
middle_name(["Ana", "Leo", "Mei"], [30, 10, 20]) == "Mei" ## 20 is in the middle
middle_name(["Ana"], [5]) == "Ana" ## alone

=== v-rain | data | 2 | pandas-rolling | Three dry days
«rain» is a Series of millimetres per day. Write «dry_spell(rain)»: the number of days on which it was the third dry day in a row (or more). Dry means 0.
--- hints
First yes or no: is it 0?
A window of 3 days: how many of them are dry?
All 3 means the sum is 3.
--- sol
def dry_spell(rain):
    dry = (rain == 0).astype(int)
    return int((dry.rolling(3).sum() == 3).sum())
--- setup
import pandas as pd
--- tests
dry_spell(pd.Series([0, 0, 0, 0, 5, 0, 0])) == 2 ## the third and the fourth day
dry_spell(pd.Series([1, 2])) == 0 ## never dry
dry_spell(pd.Series([0, 0, 0])) == 1 ## just enough

=== v-merge | data | 2 | merge-deep | Who forgot to pay?
«people» has the column name, «paid» has the columns name and eur. Write «missing(people, paid)»: a sorted list of names that are not in paid.
--- hints
Join and keep all people: how="left".
indicator=True tells you where each row comes from.
"left_only" means: not found on the right.
--- sol
def missing(people, paid):
    m = people.merge(paid, on="name", how="left", indicator=True)
    return sorted(m.loc[m["_merge"] == "left_only", "name"])
--- setup
import pandas as pd
P = pd.DataFrame({"name": ["Ana", "Leo", "Mei"]})
--- tests
missing(P, pd.DataFrame({"name": ["Leo"], "eur": [5]})) == ["Ana", "Mei"] ## two forgot
missing(P, pd.DataFrame({"name": ["Ana", "Leo", "Mei"], "eur": [5, 5, 5]})) == [] ## all paid

=== v-change | data | 2 | pandas-groups | Heavier or lighter?
«df» has the columns who, week and kg. Write «change(df)»: a dict of person to the change from the first to the last week, rounded to 1 place. The rows are not sorted.
--- hints
Sort by week first.
Then first and last of each group.
Take one from the other.
--- sol
def change(df):
    g = df.sort_values("week").groupby("who")["kg"]
    return (g.last() - g.first()).round(1).to_dict()
--- setup
import pandas as pd
--- tests
change(pd.DataFrame({"who": ["dog", "cat", "dog"], "week": [3, 1, 1], "kg": [9.5, 4.0, 8.0]})) == {"cat": 0.0, "dog": 1.5} ## the dog has grown
change(pd.DataFrame({"who": ["dog", "dog", "dog"], "week": [2, 1, 3], "kg": [9, 7, 8]})) == {"dog": 1} ## only the ends count

=== v-vote | data | 1 | descriptive | What do most people say?
Write «typical(x)» for a list of numbers. Return a dict with mean, median and mode, rounded to 1 place. If several values are equally common, take the smallest.
--- hints
The statistics toolbox knows mean and median.
multimode gives all most common values.
min takes the smallest of them.
--- sol
import statistics as st
def typical(x):
    return {"mean": round(st.mean(x), 1), "median": round(st.median(x), 1), "mode": round(min(st.multimode(x)), 1)}
--- tests
typical([1, 2, 2, 100]) == {"mean": 26.2, "median": 2.0, "mode": 2} ## one giant value
typical([1, 2, 3]) == {"mean": 2, "median": 2, "mode": 1} ## all come once

=== v-spread | data | 1 | descriptive | Same average, different bus
Two buses are both 5 minutes late on average. Write «steadier(a, b)» for two lists of delays: return "a", "b" or "same", depending on which has the smaller standard deviation (rounded to 6 places).
--- hints
np.std measures how much the values jump about.
Small means: always similar.
Round before you compare.
--- sol
import numpy as np
def steadier(a, b):
    x, y = round(float(np.std(a)), 6), round(float(np.std(b)), 6)
    return "same" if x == y else "a" if x < y else "b"
--- tests
steadier([5, 5, 6, 4], [0, 10, 0, 10]) == "a" ## bus a is reliable
steadier([1, 3], [11, 13]) == "same" ## moved, but equally steady
steadier([0, 9], [4, 4]) == "b" ## b never changes

=== v-share | data | 2 | reshape | What does the money go for?
«df» has the columns month, kind and eur. Write «shares(df)»: a table with months as rows, kinds as columns, and the share of each kind in the month in percent, rounded to whole numbers, 0 where nothing is.
--- hints
pivot_table with aggfunc="sum" makes the table.
Divide each row by its own sum.
div(..., axis=0) goes down the rows.
--- sol
def shares(df):
    t = df.pivot_table(index="month", columns="kind", values="eur", aggfunc="sum", fill_value=0)
    return (t.div(t.sum(axis=1), axis=0) * 100).round().astype(int)
--- setup
import pandas as pd
T = pd.DataFrame({"month": [1, 1, 2, 2, 2], "kind": ["rent", "food", "rent", "food", "food"], "eur": [300, 100, 300, 100, 200]})
--- tests
shares(T).loc[1].to_dict() == {"food": 25, "rent": 75} ## January
shares(T).loc[2].to_dict() == {"food": 50, "rent": 50} ## food twice

=== v-lift | data | 2 | probability | Bread and butter
«baskets» is a list of sets. Write «lift(baskets, a, b)»: how much more often are a and b together than by pure chance? That is share(a and b) divided by share(a) times share(b), rounded to 2 places. Return 0 if one of them never appears.
--- hints
Work out three shares.
a in basket asks if something is inside.
1 means: no connection.
--- sol
def lift(baskets, a, b):
    n = len(baskets)
    pa = sum(a in x for x in baskets) / n
    pb = sum(b in x for x in baskets) / n
    both = sum(a in x and b in x for x in baskets) / n
    return round(both / (pa * pb), 2) if pa and pb else 0
--- tests
lift([{"bread", "butter"}, {"bread", "butter"}, {"milk"}, {"tea"}], "bread", "butter") == 2.0 ## twice as often as by chance
lift([{"a", "b"}, {"a"}, {"b"}, set()], "a", "b") == 1.0 ## no connection
lift([{"a"}], "a", "b") == 0 ## never bought

=== v-birthday | data | 2 | discrete | The same birthday
Write «same_birthday(n)»: the chance that at least two of n people have the same birthday (365 days), rounded to 3 places.
--- hints
Work out the opposite: all are different.
The second one has 364 of 365 free days, the third one 363.
1 minus the opposite.
--- sol
def same_birthday(n):
    different = 1.0
    for i in range(n):
        different *= (365 - i) / 365
    return round(1 - different, 3)
--- tests
same_birthday(23) == 0.507 ## already more than half
same_birthday(1) == 0.0 ## alone
same_birthday(400) == 1.0 ## more people than days

=== v-sim | data | 2 | np-random | Ask the dice
Write «chance_sum(target, n=20000, seed=0)»: throw two dice n times with NumPy and return the share of throws with this sum, rounded to 2 places.
--- hints
np.random.default_rng(seed) makes the random numbers.
integers(1, 7, size=(n, 2)) are n throws of two dice.
Add up each row and compare.
--- sol
import numpy as np
def chance_sum(target, n=20000, seed=0):
    dice = np.random.default_rng(seed).integers(1, 7, size=(n, 2))
    return round(float((dice.sum(axis=1) == target).mean()), 2)
--- tests
abs(chance_sum(7) - 1 / 6) < .02 ## the most common sum
chance_sum(13) == 0.0 ## impossible
abs(chance_sum(2) - 1 / 36) < .02 ## only one way

=== v-weights | data | 1 | numpy | Marks with weights
«marks» is a table of students and exams, «w» holds the weight of each exam. Write «final(marks, w)»: the weighted average of each student, rounded to 1 place, as a list.
--- hints
Marks times weights, added up.
Divide by the sum of the weights.
@ does both, multiplying and adding.
--- sol
import numpy as np
def final(marks, w):
    m, w = np.asarray(marks, float), np.asarray(w, float)
    return (m @ w / w.sum()).round(1).tolist()
--- tests
final([[80, 100], [60, 60]], [1, 3]) == [95.0, 60.0] ## the second exam counts three times
final([[50]], [2]) == [50.0] ## one exam

=== v-peak | data | 2 | dates-data | The busiest hour
«times» is a list of texts such as "2026-03-01 14:05". Write «rush_hour(times)»: the hour (0 to 23) with the most entries. In a draw the earlier one.
--- hints
pd.to_datetime makes real times.
.hour takes out the hour.
mode() gives the most common ones, sorted.
--- sol
import pandas as pd
def rush_hour(times):
    return int(pd.Series(pd.to_datetime(times)).dt.hour.mode()[0])
--- tests
rush_hour(["2026-03-01 14:05", "2026-03-02 14:50", "2026-03-02 09:00"]) == 14 ## two against one
rush_hour(["2026-03-01 18:00", "2026-03-01 08:00"]) == 8 ## a draw

=== v-topn | data | 2 | pandas-groups | The two best of each class
«df» has the columns cls, name and points. Write «best_two(df)»: a dict of class to a list of the two best names, the best first. In a draw the alphabet decides.
--- hints
Sort the whole table once: points down, name up.
head(2) takes the first two of each group.
Then collect the names in lists.
--- sol
def best_two(df):
    s = df.sort_values(["points", "name"], ascending=[False, True])
    return s.groupby("cls").head(2).groupby("cls")["name"].apply(list).to_dict()
--- setup
import pandas as pd
D = pd.DataFrame({"cls": list("AAABB"), "name": ["Tom", "Ana", "Leo", "Mei", "Kim"], "points": [7, 9, 7, 5, 8]})
--- tests
best_two(D) == {"A": ["Ana", "Leo"], "B": ["Kim", "Mei"]} ## Leo comes before Tom
best_two(D[D["cls"] == "B"]) == {"B": ["Kim", "Mei"]} ## one class

=== v-gapfill | data | 2 | missing | The broken thermometer
A thermometer sometimes gives nothing. Write «repair(s)» for a Series: fill at most 2 gaps in a row with a straight line between the neighbours. Longer gaps keep their other values missing. Return a list, rounded to 1 place, with None for missing.
--- hints
interpolate draws the straight line.
limit=2 stops after two values.
limit_area="inside" does not go beyond the ends.
--- sol
import pandas as pd
def repair(s):
    f = s.interpolate(limit=2, limit_area="inside").round(1)
    return [None if pd.isna(v) else v for v in f]
--- tests
repair(pd.Series([10, None, 20])) == [10.0, 15.0, 20.0] ## in the middle
repair(pd.Series([None, 5, None])) == [None, 5.0, None] ## nothing at the ends
repair(pd.Series([0, None, None, None, 4])) == [0.0, 1.0, 2.0, None, 4.0] ## the third one stays empty

=== v-regress | data | 2 | covariance | How much does one hour bring?
Write «slope(x, y)»: the slope of the best line, as covariance divided by the variance of x, rounded to 2 places. If all x are the same, return 0.
--- hints
Take the average away from both.
Products of both distances, added up.
Divide by the squared distances of x.
--- sol
import numpy as np
def slope(x, y):
    a = np.asarray(x, float) - np.mean(x)
    b = np.asarray(y, float) - np.mean(y)
    return round(float(a @ b / (a @ a)), 2) if a.any() else 0
--- tests
slope([1, 2, 3], [50, 60, 70]) == 10.0 ## ten points for each hour
slope([1, 2, 3], [6, 4, 2]) == -2.0 ## goes down
slope([5, 5], [1, 9]) == 0 ## nothing to compare

=== v-outlier2 | data | 2 | outliers | The typing mistake
Heights in cm, but someone typed 17 for 170. Write «suspicious(x)»: all values that are more than 3.5 robust spreads from the median. The robust spread is 1.4826 times the median of the distances from the median. If it is 0, return an empty list.
--- hints
First the median.
Then the distances from it, and their median.
Compare each distance with 3.5 spreads.
--- sol
import numpy as np
def suspicious(x):
    a = np.asarray(x, float)
    d = abs(a - np.median(a))
    s = 1.4826 * np.median(d)
    return a[d > 3.5 * s].tolist() if s else []
--- tests
suspicious([170, 165, 180, 17, 175, 168]) == [17.0] ## the slip is found
suspicious([170, 172, 174]) == [] ## all normal
suspicious([5, 5, 5, 9]) == [] ## no spread

=== v-heat | data | 2 | reshape | When do people read?
«df» has the columns day and hour, one row for each visit. Write «grid(df)»: a table with days as rows and hours as columns, with the number of visits, 0 where nobody came.
--- hints
pd.crosstab counts pairs.
Rows first, then columns.
It writes the zeros by itself.
--- sol
import pandas as pd
def grid(df):
    return pd.crosstab(df["day"], df["hour"])
--- setup
G = pd.DataFrame({"day": ["Mon", "Mon", "Tue", "Mon"], "hour": [9, 9, 20, 20]})
--- tests
grid(G).loc["Mon", 9] == 2 ## twice on Monday morning
grid(G).loc["Tue", 9] == 0 ## nobody
grid(G).shape == (2, 2) ## two days, two hours

=== v-ci | data | 2 | bootstrap | Is the coin fair?
You throw a coin n times and see k heads. Write «fair(k, n)»: is 0.5 inside the 95 percent range? The range is p plus and minus 1.96 times the root of p(1 - p) / n.
--- hints
p is k / n.
Work out the width.
Is 0.5 between both ends?
--- sol
def fair(k, n):
    p = k / n
    w = 1.96 * (p * (1 - p) / n) ** 0.5
    return p - w <= 0.5 <= p + w
--- tests
fair(6, 10) ## may well be chance
not fair(600, 1000) ## that is no chance any more
fair(510, 1000) ## close enough

=== v-cohort | data | 3 | pandas-groups | Do they stay?
«df» has the columns who and month (whole numbers), one row for each purchase. Write «stay(df)»: a dict of "months after the first purchase" to the share of all customers who bought in that month, rounded to 2 places.
--- hints
Write the first month of each person next to every row.
Take it away: months since the beginning.
Count different people for each step and divide by all.
--- sol
def stay(df):
    age = df["month"] - df.groupby("who")["month"].transform("min")
    n = df["who"].nunique()
    return (df.groupby(age)["who"].nunique() / n).round(2).to_dict()
--- setup
import pandas as pd
D = pd.DataFrame({"who": ["Ana", "Ana", "Leo", "Leo", "Mei", "Mei"], "month": [1, 2, 3, 5, 4, 5]})
--- tests
stay(D) == {0: 1.0, 1: 0.67, 2: 0.33} ## two come back after one month
stay(D[D["who"] == "Ana"]) == {0: 1.0, 1: 1.0} ## one person

=== g-hourcircle | data | 2 | ma-trig | The clock as a circle
«df» has a column hour (0 to 23). Write «circle(df)»: return a copy with the new columns sin and cos of the angle 2·π·hour / 24, rounded to 3 digits.
--- hints
np.sin works on a whole column.
A full day is 2·π.
assign gives a copy with new columns.
--- sol
import numpy as np

def circle(df):
    a = 2 * np.pi * df["hour"] / 24
    return df.assign(sin=np.sin(a).round(3), cos=np.cos(a).round(3))
--- setup
import pandas as pd
H = pd.DataFrame({"hour": [0, 6, 23]})
--- tests
circle(H)["sin"].tolist() == [0, 1, -0.259] ## height on the wheel
circle(H)["cos"].tolist() == [1, 0, 0.966] ## 23 is next to 0
list(H.columns) == ["hour"] ## the original stays

=== g-zscore | data | 1 | ma-variance | How unusual is it?
«df» has the columns name and value. Write «unusual(df, k)»: the sorted names whose value is more than k standard deviations (ddof=0) away from the mean.
--- hints
Distance to the mean, divided by the standard deviation.
std(ddof=0) in pandas.
abs for both sides.
--- sol
def unusual(df, k):
    z = (df["value"] - df["value"].mean()) / df["value"].std(ddof=0)
    return sorted(df.loc[z.abs() > k, "name"])
--- setup
import pandas as pd
V = pd.DataFrame({"name": list("abcdef"), "value": [10, 11, 9, 10, 10, 40]})
--- tests
unusual(V, 2) == ["f"] ## one stands out
unusual(V, 3) == [] ## with a stricter limit nobody

=== g-split-groups | data | 2 | vi-data | Cameras stay together
«df» has the columns photo and camera. Write «split(df, test_cameras)»: return (train, test) as lists of photos, so that no camera is in both.
--- hints
isin asks: is the value in this list?
~ turns yes and no around.
Take the column photo and make a list.
--- sol
def split(df, test_cameras):
    t = df["camera"].isin(test_cameras)
    return df.loc[~t, "photo"].tolist(), df.loc[t, "photo"].tolist()
--- setup
import pandas as pd
C = pd.DataFrame({"photo": [1, 2, 3, 4], "camera": ["a", "a", "b", "c"]})
--- tests
split(C, ["b", "c"]) == ([1, 2], [3, 4]) ## whole cameras
split(C, []) == ([1, 2, 3, 4], []) ## no test

=== g-meltmarks | data | 2 | r-shape | From wide to long
«df» has one row for each pupil: name, maths, art. Write «long(df)»: a table with the columns name, subject, mark, sorted by name and then by subject, with a fresh index.
--- hints
melt turns columns into rows.
id_vars, var_name and value_name give the names.
sort_values, then reset_index(drop=True).
--- sol
def long(df):
    m = df.melt(id_vars="name", var_name="subject", value_name="mark")
    return m.sort_values(["name", "subject"]).reset_index(drop=True)
--- setup
import pandas as pd
M = pd.DataFrame({"name": ["Leo", "Ana"], "maths": [2, 1], "art": [3, 4]})
--- tests
long(M).values.tolist() == [["Ana", "art", 4], ["Ana", "maths", 1], ["Leo", "art", 3], ["Leo", "maths", 2]] ## four rows
list(long(M).columns) == ["name", "subject", "mark"] ## the new names

=== g-chi | data | 3 | r-chisq | Umbrella and rain
Write «chi2(table)» for a table of counts (list of rows): the sum of (seen - expected)² / expected, rounded to 2 digits. Expected is row sum times column sum by the total.
--- hints
NumPy: sum(axis=1) and sum(axis=0).
np.outer multiplies every row sum with every column sum.
Divide by the total for the expected counts.
--- sol
import numpy as np

def chi2(table):
    t = np.array(table, float)
    e = np.outer(t.sum(axis=1), t.sum(axis=0)) / t.sum()
    return round(float(((t - e) ** 2 / e).sum()), 2)
--- tests
chi2([[30, 20], [15, 35]]) == 9.09 ## a clear link
chi2([[10, 10], [20, 20]]) == 0 ## no link at all

=== g-funnel2 | data | 2 | ma-percent | Where do they leave?
«steps» is a Series: index is the step, values are the people, for example visit 200, cart 50, pay 20. Write «kept(steps)»: a dict from each step (without the first) to the percent of the step before, rounded to 1 digit.
--- hints
shift(1) moves the values down by one.
Now each step stands beside the one before.
iloc[1:] leaves out the first.
--- sol
def kept(steps):
    p = (steps / steps.shift(1) * 100).round(1)
    return p.iloc[1:].to_dict()
--- setup
import pandas as pd
F = pd.Series([200, 50, 20], index=["visit", "cart", "pay"])
--- tests
kept(F) == {"cart": 25.0, "pay": 40.0} ## always of the step before
kept(F.iloc[:1]) == {} ## only one step

=== k-margin | data | 1 | bi-dax | First add, then divide
«df» has the columns shop, sales, cost. Write «margin(df)»: a dict from shop to its margin in percent, (sales - cost) / sales, rounded to 1 digit, from the sums per shop.
--- hints
First groupby and sum.
Then divide the sums.
Do not average percents of rows.
--- sol
def margin(df):
    s = df.groupby("shop")[["sales", "cost"]].sum()
    return ((s.sales - s.cost) / s.sales * 100).round(1).to_dict()
--- setup
import pandas as pd
D = pd.DataFrame({"shop": ["A", "A", "B"], "sales": [2, 100, 50], "cost": [1, 90, 25]})
--- tests
margin(D) == {"A": 10.8, "B": 50.0} ## the pen does not count as much as the car
margin(D.iloc[2:]) == {"B": 50.0} ## one row

=== k-ytd | data | 2 | bi-time | Since January
«s» is a Series with a monthly PeriodIndex. Write «ytd(s)»: a Series of the same length with the sum since January of the same year.
--- hints
s.index.year gives the year of each row.
groupby takes this, too.
cumsum adds up step by step.
--- sol
def ytd(s):
    return s.groupby(s.index.year).cumsum()
--- setup
import pandas as pd
M = pd.Series([5, 7, 1, 2], index=pd.period_range("2025-11", periods=4, freq="M"))
--- tests
ytd(M).tolist() == [5, 12, 1, 3] ## new year, new start
len(ytd(M)) == 4 ## no month is lost

=== k-stock | data | 2 | bi-semi | How many lamps are there?
«df» has the columns day, shop, stock. Not every shop reports each day. Write «stock_now(df)»: the sum of the last known stock of each shop.
--- hints
Sort by day first.
groupby("shop").last() takes the last row of each.
Then add up over the shops.
--- sol
def stock_now(df):
    last = df.sort_values("day").groupby("shop")["stock"].last()
    return int(last.sum())
--- setup
import pandas as pd
D = pd.DataFrame({"day": [3, 1, 2, 1], "shop": ["A", "A", "A", "B"], "stock": [80, 100, 90, 50]})
--- tests
stock_now(D) == 130 ## 80 in A, 50 in B
stock_now(D[D.shop == "B"]) == 50 ## only one shop

=== k-newshare | data | 2 | bi-lod | Who is new here?
«df» has the columns customer, month (a number), sales. A customer is new in the month of the first purchase. Write «from_new(df)»: a dict from month to the sales of new customers in it, with 0 where there are none.
--- hints
transform("min") writes the first month into each row.
Keep sales only where month equals this first month.
Then add up per month.
--- sol
def from_new(df):
    first = df.groupby("customer")["month"].transform("min")
    s = df["sales"].where(df["month"] == first, 0)
    return s.groupby(df["month"]).sum().astype(int).to_dict()
--- setup
import pandas as pd
D = pd.DataFrame({"customer": ["Ana", "Ana", "Ben", "Cy", "Ben"], "month": [1, 2, 2, 2, 3], "sales": [10, 20, 5, 7, 9]})
--- tests
from_new(D) == {1: 10, 2: 12, 3: 0} ## in month 3 nobody is new
from_new(D[D.customer == "Ana"]) == {1: 10, 2: 0} ## only once new

=== k-kanon | data | 2 | gv-mask | Hidden in the crowd
Write «alone(df, columns)»: how many rows are the only ones with their combination of values in «columns»?
--- hints
groupby(columns) joins equal combinations.
transform("size") writes the group size next to each row.
Count those with size 1.
--- sol
def alone(df, columns):
    size = df.groupby(columns)[columns[0]].transform("size")
    return int((size == 1).sum())
--- setup
import pandas as pd
D = pd.DataFrame({"zip": ["770", "770", "771", "771"], "born": [1990, 1990, 1984, 1985]})
--- tests
alone(D, ["zip", "born"]) == 2 ## both in 771 stand alone
alone(D, ["zip"]) == 0 ## with the postcode only, nobody

=== k-ratio | data | 1 | gv-bias | Four fifths
«chosen» is a dict from group to (chosen, all). Write «ratio(chosen)»: the lowest rate divided by the highest, rounded to 2 digits.
--- hints
Calculate a rate for each group.
min and max of these rates.
Divide small by large.
--- sol
def ratio(chosen):
    rates = [c / n for c, n in chosen.values()]
    return round(min(rates) / max(rates), 2)
--- tests
ratio({"A": (20, 40), "B": (9, 30)}) == 0.6 ## look closely
ratio({"A": (5, 10), "B": (50, 100)}) == 1.0 ## the same rate
`);
