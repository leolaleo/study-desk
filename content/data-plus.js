/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== np-random | Random numbers you can repeat | 7 | random, seed, rng, shuffle, sample, normal
> Random numbers in a computer come from a recipe, and the seed says where the recipe starts.
& flow: seed 42 > recipe > 0.77, 0.44, 0.86 … > the same list every time
With the same seed you get the same "chance". That makes experiments repeatable. Make one generator at the top of your program and hand it to the functions that need it.
~~~
import numpy as np
rng = np.random.default_rng(42)
print(rng.random(3).round(2), np.random.default_rng(42).random(3).round(2))
print("dice", rng.integers(1, 7, 10))
print("pick", rng.choice(["Ana", "Leo", "Mei"], 2, replace=False))
heights = rng.normal(170, 8, 10_000)
print("mean", heights.mean().round(1), "spread", heights.std().round(1))
cards = np.arange(5); rng.shuffle(cards); print(cards, rng.permutation(5))
print("biased coin", rng.choice([0, 1], 10_000, p=[.3, .7]).mean().round(2))
~~~
% A long book full of random digits. The seed is the page where you start to read.
! Setting the seed inside a loop gives you the same "random" number each time.
? Your result is only good with seed 7. What does that tell you? || That it was luck. I run several seeds and report the average and the spread. A real effect survives a change of seed.
@ What does a seed do? | It fixes where the random list starts | It makes numbers bigger | It sorts them | It makes them truly random || Same seed, same numbers.
@ integers(1, 7) gives | 1 to 6 | 1 to 7 | 0 to 7 | 1 to 5 || The upper end is not included.
@ replace=False means | nothing is picked twice | the array is not changed | no missing values | the order stays || Like drawing names from a hat without putting them back.

=== np-broadcast | Broadcasting: small meets big | 8 | broadcasting, shape, axis, newaxis, vectorise
> When two arrays have different shapes, NumPy stretches the side that has length 1 so that they fit.
& grid: shapes ; does it fit? ; why | (4, 3) and (3) ; yes ; the 3 matches | (4, 3) and (4) ; no ; 3 is not 4 | (4, 3) and (4, 1) ; yes ; the 1 is stretched
Compare the shapes from the right. Two lengths fit if they are equal or if one of them is 1. Nothing is copied in memory, so it is quick.
~~~
import numpy as np
marks = np.array([[80, 60, 90], [70, 75, 85], [50, 95, 65], [90, 80, 70]])       # 4 students, 3 exams
print("exam averages", marks.mean(axis=0).round(1))
print(marks - marks.mean(axis=0).round(0))                 # (4,3) - (3,)
print(marks - marks.mean(axis=1, keepdims=True).round(0))  # (4,3) - (4,1)
try: marks - marks.mean(axis=1)
except ValueError as e: print("does not fit:", str(e)[:45])
a, b = np.array([1, 2, 3]), np.array([10, 20])
print(a[:, None] * b)                                      # every a with every b
p = np.array([[0, 0], [3, 4], [6, 8]])
print(np.sqrt(((p[:, None] - p[None]) ** 2).sum(-1)))      # all distances at once
~~~
% One stamp and a whole sheet of paper. You press the same stamp on every row.
! A wrong shape does not always give an error. (3,) and (3, 1) together make a 3 by 3 table without asking you.
? What does keepdims=True do? || It keeps the direction that was averaged as length 1. The result of a (4, 3) table by rows is (4, 1) and not (4,), so it fits back onto the table.
@ Which shape comes from (5, 1) and (1, 4)? | (5, 4) | (5, 1) | (1, 4) | An error || Both ones are stretched.
@ Do (6, 3) and (6,) fit? | No | Yes, to (6, 3) | Yes, to (6, 6) | Only for whole numbers || From the right, 3 and 6 do not match.
@ What does a[:, None] do to shape (3,)? | It becomes (3, 1) | It becomes (1, 3) | It becomes empty | Nothing || A new direction of length 1 at the end.

=== csv-messy | Reading messy CSV and Excel files | 7 | csv, excel, read_csv, encoding, separator, dtype, header
> Half of all trouble with data starts while reading it, so tell pandas exactly what the file looks like.
& flow: look at the raw text > set separator, header, types > read > check rows, columns, types
A file does not say what it means. Is 1.234 one point two or one thousand? Is 00123 a number or a postcode? You must decide, or pandas will guess.
~~~
import pandas as pd, io
raw = """report made on 2026-03-01
id;name;zip;amount;day
001;Ana;01067;1.234,50;01.03.2026
002;Leo;80331;n/a;02.03.2026
003;Zoë;10115;99,00;15.03.2026
total;;;1.333,50;
"""
bad = pd.read_csv(io.StringIO(raw), sep=";", skiprows=1); print(bad.dtypes.to_dict())
df = pd.read_csv(io.StringIO(raw), sep=";", skiprows=1, skipfooter=1, engine="python", decimal=",", thousands=".",
                 dtype={"id": str, "zip": str, "day": str}, na_values=["n/a"])
df["day"] = pd.to_datetime(df["day"], format="%d.%m.%Y")
print(df); print(df.dtypes.to_dict()); print("sum", df["amount"].sum(), "- the file says 1333.50")
assert df["id"].is_unique and len(df) == 3
~~~
% A parcel from abroad: first read the label, then open it.
! Postcodes and phone numbers are text. As numbers they lose the zero at the front, and nobody notices.
? A file shows strange signs like ZoÃ« in place of Zoë. What happened? || It was written as UTF-8 and read with another encoding. Read it again with encoding="utf-8". If that fails, try cp1252, which is common for files from Excel.
@ Why read a postcode as text? | To keep the zero at the front | It is faster | It saves memory | pandas needs it || 01067 would become 1067.
@ What does decimal="," do? | It reads 3,5 as three and a half | It splits columns at commas | It removes commas | It rounds || Many countries write numbers in that way.
@ What should you do right after reading? | Check rows, types and a sum | Train a model | Delete missing rows | Draw a chart || Mistakes are cheapest to find here.

=== pandas-apply | apply, map or vectorised? | 7 | apply, map, vectorised, where, cut, speed
> Ask first for a ready-made column operation. apply is a Python loop in nice clothes.
& bars: apply row by row 100 | list comprehension 25 | np.where on the column 1
Column operations run in fast C code. «map» changes single values with a dictionary. «apply» calls your function once for each row, which is flexible and slow.
~~~
import pandas as pd, numpy as np, time
rng = np.random.default_rng(0)
df = pd.DataFrame({"age": rng.integers(10, 90, 50_000), "city": rng.choice(["OSL", "PNQ"], 50_000)})
def group(r): return "young" if r["age"] < 30 else "old"
t = time.perf_counter(); a = df.apply(group, axis=1); slow = time.perf_counter() - t
t = time.perf_counter(); b = pd.Series(np.where(df["age"] < 30, "young", "old")); fast = time.perf_counter() - t
print("same:", (a == b).all(), " at least 10 times faster:", slow > 10 * fast)
print(df["city"].map({"OSL": "Oslo", "PNQ": "Pune"}).head(2).tolist())
print(pd.cut(df["age"], [0, 18, 65, 120], labels=["child", "adult", "senior"]).value_counts().to_dict())
print(np.select([df["age"] < 18, df["age"] < 65], ["free", "full"], "half")[:5])
print(df["city"].str.lower().head(2).tolist())
~~~
% Moving house: one trip with a lorry, or one trip on foot for every book.
! map gives NaN for every value that is missing in your dictionary, without a warning.
? When is apply fine? || When the table is small, or when I need a function that works on one text or one group at a time and has no column version. For millions of rows I look for where, select, map, str or dt first.
@ Which is usually the fastest? | np.where on whole columns | apply with axis=1 | A for loop over rows | iterrows || It runs in C and not row by row in Python.
@ What does pd.cut do? | It puts numbers into ranges | It deletes rows | It shortens text | It splits a table || For example ages into child, adult and senior.
@ What does map give for an unknown value? | NaN | The old value | An error | An empty text || Check for new missing values afterwards.

=== pandas-groups | Groups in depth: agg, transform, filter | 8 | groupby, agg, transform, filter, multiindex, share
> agg makes one row per group, transform gives every row its group's value, filter keeps or drops whole groups.
& grid: tool, result has, use it for | agg, one row per group, a summary | transform, as many rows as before, share of the group | filter, only some groups, drop small groups
Most questions with "per" are a group question. The trick is to know how many rows you want back.
~~~
import pandas as pd
df = pd.DataFrame({"shop": ["A", "A", "A", "B", "B", "C"], "month": [1, 1, 2, 1, 2, 2], "eur": [10, 30, 20, 50, 70, 5]})
print(df.groupby("shop").agg(total=("eur", "sum"), sales=("eur", "size"), best=("eur", "max")))
df["share"] = (df["eur"] / df.groupby("shop")["eur"].transform("sum")).round(2)
df["rank"] = df.groupby("shop")["eur"].rank(ascending=False).astype(int)
print(df)
print(df.groupby("shop").filter(lambda g: len(g) >= 2)["shop"].unique())
t = df.groupby(["shop", "month"])["eur"].sum()
print(t.loc["A"].to_dict(), t.loc[("B", 2)])
print(t.unstack(fill_value=0))
~~~
% A school: the average of each class (agg), each child compared with its class (transform), only classes with more than 20 children (filter).
! Rows with a missing value in the group column disappear. Use dropna=False to keep them.
? How do you find each customer's first order? || Sort by date and take the first row of each group, or mark it with transform: date equals the group's smallest date. The second way keeps the whole table.
@ You want each sale as a percent of its shop. Which tool? | transform | agg | filter | sort_values || Every row needs the total of its own group next to it.
@ How many rows does agg give? | One for each group | As many as before | Always one | One for each column || It is a summary.
@ What does unstack do? | It turns one index level into columns | It removes groups | It sorts | It undoes groupby || A long list becomes a table.

=== pandas-rolling | Rolling windows and resampling | 7 | rolling, resample, moving average, expanding, shift, time series
> A window slides over the days and shows you the calm line behind the jumps.
& plot: day; visitors | ~each day: 1,3 2,7 3,2 4,8 5,4 6,9 7,3 8,9 9,5 10,10 | 7-day average: 4,5 5,5.3 6,5.6 7,5.8 8,6 9,6.4 10,6.9
«rolling» looks back over the last few rows. «resample» makes bigger pieces of time, such as weeks out of days. «shift» moves the column, so that yesterday stands next to today.
~~~
import pandas as pd, numpy as np
rng = np.random.default_rng(1)
s = pd.Series(100 + np.arange(28) + 25 * (np.arange(28) % 7 >= 5) + rng.normal(0, 4, 28), index=pd.date_range("2026-03-02", periods=28)).round()
t = pd.DataFrame({"visits": s, "avg7": s.rolling(7).mean().round(1), "last_week": s.shift(7)})
t["change"] = (t["visits"] / t["last_week"] - 1).round(3)
print(t.iloc[[0, 6, 7, 13]])
print(s.resample("W").agg(["sum", "max"]))
print("running best", s.expanding().max().iloc[[0, 5, 27]].tolist())
print("spread day to day", s.std().round(1), " of the average", s.rolling(7).mean().std().round(1))
past = s.shift(1).rolling(7).mean(); print("safe feature for day 8:", past.iloc[7].round(1), "=", s.iloc[:7].mean().round(1))
~~~
% Look at the sea through half-closed eyes. The small waves go away, the tide stays.
! A window that includes today leaks the answer into a forecast. Shift first, then roll.
? Why a window of 7 days for shops? || Every window then holds each weekday once, so the weekly rhythm disappears and the direction becomes visible. With 5 days the weekend would come and go in the average.
@ Why are the first six values of rolling(7) empty? | There are not yet seven days | An error in the data | They are zero | The file starts on Monday || Use min_periods to allow smaller windows.
@ What does resample("W") do? | It makes one row per week | It picks random rows | It shifts by a week | It sorts || Then you say how: sum, mean or max.
@ How do you avoid looking into the future? | shift(1) before rolling | rolling before shift(-1) | sorting backwards | a larger window || Then today is not in its own average.

=== fuzzy | Matching names that are spelled differently | 8 | fuzzy matching, levenshtein, record linkage, similarity, duplicates
> Two spellings can mean the same thing, so measure how similar they are and do not only ask if they are equal.
& flow: clean both > compare only likely pairs > similarity score > sure: join, unsure: a person looks
First make them alike: small letters, no extra signs. Then count how many letters must change. Comparing everything with everything is too much, so compare only inside small groups, for example with the same postcode.
~~~
import re, difflib
def clean(s):
    s = re.sub(r"[^a-z0-9 ]", "", s.lower().replace("&", "and")); return " ".join(sorted(w for w in s.split() if w not in {"ltd", "inc", "gmbh", "the"}))
def edits(a, b):
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        new = [i]
        for j, y in enumerate(b, 1): new.append(min(row[j] + 1, new[-1] + 1, row[j - 1] + (x != y)))
        row = new
    return row[-1]
print("edits", edits("Meyer", "Maier"), edits("Anna", "Ana"))
ours = ["Smith & Sons Ltd.", "Blue Ocean GmbH", "Café Rosa"]
theirs = ["SMITH AND SONS", "Ocean, Blue", "Green Ocean", "Cafe Rosa Inc"]
for a in ours:
    s = sorted(((difflib.SequenceMatcher(None, clean(a), clean(b)).ratio(), b) for b in theirs), reverse=True)
    sc, b = s[0]; print(f"{a:18s} → {b:15s} {sc:.2f}", "join" if sc > .9 else "please check")
~~~
% At a class reunion: "Aren't you Katie Miller?" "Katherine Moeller, yes!" You ask, you do not refuse.
! A high score is no proof. Green Ocean and Blue Ocean are similar and two different companies.
? How do you choose the limit for joining by itself? || I label a few hundred pairs by hand, look at precision and recall for several limits, and choose two of them: above the high one it joins, below the low one it does not, and between them a person looks.
@ How many edits turn Anna into Ana? | 1 | 0 | 2 | 4 || One n is removed.
@ Why clean first? | So that only real differences count | To make names shorter | To save disk space | It is not needed || Big letters, dots and "Ltd" say nothing about the company.
@ Why compare only inside groups? | Everything with everything is too many pairs | It is more exact | Groups are alphabetical | The score needs it || 100,000 by 100,000 is ten billion comparisons.

=== geo | Places on a map | 8 | latitude, longitude, distance, haversine, map, coordinates
> A place is two numbers, and the earth is round, so distance needs its own formula.
& grid: number, says, goes from | latitude, how far north or south, −90 to 90 | longitude, how far east or west, −180 to 180
One degree of latitude is about 111 km everywhere. One degree of longitude is 111 km at the equator and zero at the pole. That is why you cannot simply use Pythagoras on degrees.
~~~
import numpy as np, pandas as pd
def km(lat1, lon1, lat2, lon2):
    a, b, c, d = map(np.radians, (lat1, lon1, lat2, lon2))
    h = np.sin((c - a) / 2)**2 + np.cos(a) * np.cos(c) * np.sin((d - b) / 2)**2
    return 6371 * 2 * np.arcsin(np.sqrt(h))
c = pd.DataFrame({"city": ["Oslo", "Berlin", "Rome", "Pune"], "lat": [59.91, 52.52, 41.90, 18.52], "lon": [10.75, 13.40, 12.50, 73.86]})
c["from_oslo"] = km(59.91, 10.75, c["lat"], c["lon"]).round(0); print(c)
print("one degree east at the equator", km(0, 0, 0, 1).round(0), "km, in Oslo", km(60, 0, 60, 1).round(0), "km")
rng = np.random.default_rng(0); lat, lon = 59.9 + rng.normal(0, .02, 500), 10.75 + rng.normal(0, .04, 500)
cell = pd.Series(zip(lat.round(2), lon.round(2))).value_counts(); print("busiest square", tuple(map(float, cell.index[0])), cell.iloc[0], "points")
print("within 1 km of the centre:", (km(59.9, 10.75, lat, lon) < 1).sum())
~~~
% Peel an orange and press the skin flat on the table. It tears. Every flat map lies a little.
! Some systems write (lat, lon), others (lon, lat). If your points are in the sea, you have swapped them.
? How do you find the nearest shop for a million customers? || Not by comparing all pairs. I use a tree made for places, such as BallTree with the haversine distance, or I put everything into grid squares and look only in the same and the neighbouring squares.
@ What does latitude tell you? | How far north or south | How far east or west | The height | The country || The equator is 0, the poles are 90.
@ Why not use Pythagoras with degrees? | A degree east is shorter near the poles | It is too slow | Degrees are text | It gives negative numbers || The lines meet at the poles.
@ Your points for Rome lie near Somalia. What is likely? | Latitude and longitude are swapped | The map is broken | The data is old | The earth is round || (41.9, 12.5) became (12.5, 41.9).

=== eda-full | A first look from start to end | 10 | eda, explore, checklist, summary, quality
> Exploring is a conversation with the data: ask a simple question, look at the answer, ask the next one.
& flow: size and types > what is missing? > each column alone > two together > write down what you found
Do not start with a model. An hour of looking tells you which columns are broken, which are strange, and what could work.
~~~
import pandas as pd, numpy as np
rng = np.random.default_rng(3); n = 1000
df = pd.DataFrame({"age": rng.normal(42, 14, n).round(), "city": rng.choice(["Oslo", "Pune", "oslo "], n, p=[.5, .4, .1]), "visits": rng.poisson(3, n)})
df["spend"] = (df["visits"] * 12 + rng.exponential(10, n)).round(2)
df.loc[rng.choice(n, 80, False), "age"] = np.nan; df.loc[5, "age"] = 430; df = pd.concat([df, df.iloc[:7]], ignore_index=True)
def look(d):
    return pd.DataFrame({"type": d.dtypes.astype(str), "missing": d.isna().mean().round(3), "different": d.nunique(), "example": d.iloc[0]})
print(df.shape); print(look(df))
print("doubles:", df.duplicated().sum(), " cities:", df["city"].unique())
print(df.describe().loc[["min", "50%", "max"]].round(1))
df = df.drop_duplicates().assign(city=lambda d: d["city"].str.strip().str.title(), age=lambda d: d["age"].where(d["age"].between(0, 110)))
print(df.groupby("city")["spend"].agg(["size", "median"]).round(1))
print(df[["age", "visits", "spend"]].corr().round(2)["spend"].to_dict())
~~~
% A doctor asks questions and looks at you before she sends you into the machine.
! Averages hide a lot. Always look at the smallest, the largest and a drawing.
? What do you write down at the end of a first look? || Size and period of the data, what is missing and why, strange values and what I did with them, the three strongest patterns with a chart each, and the questions I must ask the people who made the data.
@ What do you check first? | Rows, columns and types | The best model | The correlation | The colours || Everything else depends on it.
@ The largest age is 430. What is it probably? | A typing mistake for 43 | A very old person | A new category | A missing value || Make it missing or correct it, and write it down.
@ "Oslo" and "oslo " are | the same city, badly written | two cities | a missing value | an error in pandas || Trim spaces and unify big and small letters.

=== why-moved | Why did the number change? | 9 | metric tree, decomposition, mix effect, root cause, kpi
> Take the number apart into its pieces, and find out which piece moved.
& tree: revenue | visitors: new; returning | share who buy | money per order
A total can fall although every part is fine, only because the mix changed. So split it twice: into the factors that are multiplied, and into the groups that are added.
~~~
import pandas as pd, numpy as np
d = pd.DataFrame({"device": ["phone", "laptop"] * 2, "week": [1, 1, 2, 2], "visits": [4000, 6000, 9000, 6000], "orders": [80, 300, 180, 300], "eur": [2400, 15000, 5400, 15000]})
w = d.groupby("week")[["visits", "orders", "eur"]].sum()
w["rate"], w["basket"] = w["orders"] / w["visits"], w["eur"] / w["orders"]; print(w.round(4))
d["rate"] = d["orders"] / d["visits"]; print(d.pivot(index="device", columns="week", values="rate"), "← nobody got worse")
a, b = (d[d["week"] == k].set_index("device") for k in (1, 2)); sa, sb = a["visits"] / a["visits"].sum(), b["visits"] / b["visits"].sum()
mix = ((sb - sa) * a["rate"]).sum(); inside = (sb * (b["rate"] - a["rate"])).sum()
print(f"rate changed by {w['rate'][2] - w['rate'][1]:.4f} = mix {mix:.4f} + inside the groups {inside:.4f}")
parts = {k: np.log(w[k][2] / w[k][1]) for k in ("visits", "rate", "basket")}; tot = np.log(w["eur"][2] / w["eur"][1])
print({k: round(v, 3) for k, v in parts.items()}, "add up to", round(sum(parts.values()), 3), "=", round(tot, 3))
~~~
% The average height in the room falls. Nobody shrank. A school class came in.
! The first story that fits is often wrong. Check when it started, and what else changed on that day.
? Sales fell by 10 percent yesterday. What do you do first? || First I check if the data is complete. Then I compare with the same weekday, split the number into visitors, share of buyers and basket, then by device, country and channel, and look for the one piece that explains most of it. Then I look for what happened at that time.
@ All groups stay the same but the total rate falls. Why? | The mix of groups changed | A mistake in the code | It is impossible | The groups are too small || More visitors came from the group with the lower rate.
@ Revenue is visitors times | share who buy times money per order | orders times visitors | price minus cost | clicks || Three factors, three places to look.
@ What comes first when a number falls? | Check that the data is complete | Call the boss | Change the price | Train a model || A missing file looks exactly like a disaster.
`);
