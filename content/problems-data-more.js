/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== o-top | data | 1 | pandas-start | The three warmest cities
«d» has the columns city and temp. Write «warmest(d)»: a list with the names of the three warmest cities, the warmest first.
--- hints
nlargest finds the largest rows.
d.nlargest(3, "temp") gives rows.
["city"].tolist() makes a list.
--- sol
def warmest(d):
    return d.nlargest(3, "temp")["city"].tolist()
--- tests
warmest(__import__("pandas").DataFrame({"city": ["A", "B", "C", "D"], "temp": [10, 30, 20, 25]})) == ["B", "D", "C"] ## three of four
warmest(__import__("pandas").DataFrame({"city": ["A"], "temp": [1]})) == ["A"] ## only one there

=== o-newcol | data | 1 | d-newcols | Price with tax
Write «add_tax(d, rate)»: a new table with an additional column «total» = net * (1 + rate), rounded to 2 digits. The old table stays as it is.
--- hints
assign makes a new table.
d["net"] * (1 + rate) works for the whole column.
.round(2).
--- sol
def add_tax(d, rate):
    return d.assign(total=(d["net"] * (1 + rate)).round(2))
--- tests
add_tax(__import__("pandas").DataFrame({"net": [10, 5.5]}), 0.1)["total"].tolist() == [11.0, 6.05] ## 10 percent
(lambda d: (add_tax(d, 0), list(d.columns))[1])(__import__("pandas").DataFrame({"net": [1]})) == ["net"] ## the old one stays

=== o-filter2 | data | 1 | d-filtering | Young and from Austin
Write «pick(d)»: the names (list) of people with city "Austin" and age below 30.
--- hints
Each condition in round brackets.
& means and.
d[condition]["name"].
--- sol
def pick(d):
    return d[(d["city"] == "Austin") & (d["age"] < 30)]["name"].tolist()
--- tests
pick(__import__("pandas").DataFrame({"name": ["Ana", "Leo", "Omar"], "city": ["Austin", "Austin", "Dallas"], "age": [34, 23, 17]})) == ["Leo"] ## one fits
pick(__import__("pandas").DataFrame({"name": [], "city": [], "age": []})) == [] ## empty table

=== o-count-share | data | 1 | pandas-groups | How are the answers spread?
Write «shares(s)»: a dictionary answer to share in percent (whole number, rounded) from a column s.
--- hints
value_counts(normalize=True) gives shares.
times 100, round, astype(int).
to_dict().
--- sol
def shares(s):
    return (s.value_counts(normalize=True) * 100).round().astype(int).to_dict()
--- tests
shares(__import__("pandas").Series(["yes", "yes", "no", "yes"])) == {"yes": 75, "no": 25} ## four answers
shares(__import__("pandas").Series(["a"])) == {"a": 100} ## one answer

=== o-group-two | data | 2 | pandas-groups | Sum and number at the same time
«d» has shop and eur. Write «report(d)»: a table with the index shop and the columns total and n (number), sorted by total downwards.
--- hints
groupby("shop")["eur"].
agg(total="sum", n="count").
sort_values("total", ascending=False).
--- sol
def report(d):
    g = d.groupby("shop")["eur"].agg(total="sum", n="count")
    return g.sort_values("total", ascending=False)
--- tests
report(__import__("pandas").DataFrame({"shop": ["a", "b", "a"], "eur": [1, 5, 2]})).values.tolist() == [[5, 1], [3, 2]] ## b in front
list(report(__import__("pandas").DataFrame({"shop": ["x"], "eur": [1]})).columns) == ["total", "n"] ## names of the columns

=== o-fill-group | data | 2 | missing | Fill gaps with the mean of the group
«d» has kind and weight, some weights are missing. Write «fill(d)»: the column weight as a list, gaps filled with the mean of the same kind.
--- hints
groupby("kind")["weight"].transform("mean") gives a value for every row.
fillna takes a whole column.
tolist().
--- sol
def fill(d):
    m = d.groupby("kind")["weight"].transform("mean")
    return d["weight"].fillna(m).tolist()
--- tests
fill(__import__("pandas").DataFrame({"kind": ["cat", "cat", "dog", "dog"], "weight": [4, None, 20, 30]})) == [4, 4, 20, 30] ## the cat gets 4
fill(__import__("pandas").DataFrame({"kind": ["a", "a", "a"], "weight": [1, 3, None]})) == [1, 3, 2] ## the mean of two

=== o-dates-diff | data | 2 | dates-data | How long did it take?
«d» has the texts start and end such as "2026-01-28". Write «days(d)»: a list with the days in between.
--- hints
pd.to_datetime makes dates.
Dates can be subtracted.
.dt.days gives whole days.
--- sol
import pandas as pd
def days(d):
    return (pd.to_datetime(d["end"]) - pd.to_datetime(d["start"])).dt.days.tolist()
--- tests
days(__import__("pandas").DataFrame({"start": ["2026-01-28"], "end": ["2026-02-03"]})) == [6] ## over the end of the month
days(__import__("pandas").DataFrame({"start": ["2026-01-01", "2028-02-28"], "end": ["2026-01-01", "2028-03-01"]})) == [0, 2] ## a leap year

=== o-merge-left | data | 2 | merge-deep | Which orders have no customer?
«orders» and «people» share the column id. Write «lost(orders, people)»: a list with the ids of orders that have no match in people, sorted.
--- hints
merge with how="left" keeps all orders.
indicator=True writes where a row comes from.
"left_only" are the lost ones.
--- sol
def lost(orders, people):
    m = orders.merge(people, on="id", how="left", indicator=True)
    return sorted(m.loc[m["_merge"] == "left_only", "id"].tolist())
--- tests
lost(__import__("pandas").DataFrame({"id": [1, 2, 9]}), __import__("pandas").DataFrame({"id": [1, 2], "name": ["a", "b"]})) == [9] ## nobody has 9
lost(__import__("pandas").DataFrame({"id": [1]}), __import__("pandas").DataFrame({"id": [1]})) == [] ## all fit

=== o-wide | data | 2 | reshape | One row per student
«d» has name, subject and mark. Write «wide(d)»: a table with one row per name and one column per subject. Missing marks become 0.
--- hints
pivot_table(index, columns, values).
fill_value=0.
The names become the index.
--- sol
def wide(d):
    return d.pivot_table(index="name", columns="subject", values="mark", fill_value=0)
--- tests
wide(__import__("pandas").DataFrame({"name": ["Ana", "Ana", "Tom"], "subject": ["art", "bio", "bio"], "mark": [5, 3, 4]})).values.tolist() == [[5, 3], [0, 4]] ## Tom has no art
list(wide(__import__("pandas").DataFrame({"name": ["A"], "subject": ["x"], "mark": [1]})).columns) == ["x"] ## one subject

=== o-rolling | data | 2 | pandas-rolling | A calmer line
Write «smooth(s, n)»: the mean of the last n values as a list with 2 digits. At the beginning take what is there.
--- hints
s.rolling(n).
min_periods=1 allows short windows.
.mean().round(2).tolist().
--- sol
def smooth(s, n):
    return s.rolling(n, min_periods=1).mean().round(2).tolist()
--- tests
smooth(__import__("pandas").Series([1, 2, 6]), 2) == [1.0, 1.5, 4.0] ## windows of two
smooth(__import__("pandas").Series([5]), 3) == [5.0] ## only one value

=== o-lag | data | 2 | d-asof | Yesterday in the same row
«d» has day and eur, not sorted. Write «change(d)»: a list with eur minus the eur of the day before, in order of the days, the first one None.
--- hints
Sort by day first.
diff() subtracts the row before.
Turn the empty first value into None.
--- sol
def change(d):
    x = d.sort_values("day")["eur"].diff()
    return [None if v != v else v for v in x]
--- tests
change(__import__("pandas").DataFrame({"day": ["2", "1", "3"], "eur": [15, 10, 5]})) == [None, 5, -10] ## sorted first
change(__import__("pandas").DataFrame({"day": ["1"], "eur": [1]})) == [None] ## nothing before it

=== o-explode | data | 2 | dx-explode | Tags in one field
Each row of the column s is a text such as "red, big". Write «tags(s)»: a dictionary tag to number, small letters, without spaces around.
--- hints
str.split(",") makes lists.
explode makes one row per item.
str.strip().str.lower().value_counts().
--- sol
def tags(s):
    return s.str.split(",").explode().str.strip().str.lower().value_counts().to_dict()
--- tests
tags(__import__("pandas").Series(["red, big", "Red"])) == {"red": 2, "big": 1} ## Red counts as red
tags(__import__("pandas").Series(["a"])) == {"a": 1} ## one tag

=== o-outcap | data | 2 | outliers | Cap the wild values
Write «cap(x)»: a NumPy array in which values below the 5% quantile are raised to it and values above the 95% quantile are lowered to it.
--- hints
np.quantile(x, [0.05, 0.95]).
np.clip(x, low, high).
Both in two lines.
--- sol
import numpy as np
def cap(x):
    lo, hi = np.quantile(x, [0.05, 0.95])
    return np.clip(x, lo, hi)
--- tests
cap(list(range(101))).max() == 95 ## the top is cut
cap(list(range(101))).min() == 5 ## the bottom is raised
cap([3, 3, 3]).tolist() == [3, 3, 3] ## nothing to do

=== o-corrpair | data | 2 | dx-corrmatrix | Which two columns move together?
Write «pair(d)»: the names of the two different columns with the strongest correlation (no matter which sign), as a sorted tuple.
--- hints
d.corr().abs().
Look only at pairs a, b with a before b.
max with a key.
--- sol
from itertools import combinations
def pair(d):
    c = d.corr().abs()
    return tuple(sorted(max(combinations(d.columns, 2), key=lambda p: c.loc[p])))
--- tests
pair(__import__("pandas").DataFrame({"a": [1, 2, 3, 4], "b": [1, 3, 2, 4], "c": [4, 3, 2, 1]})) == ("a", "c") ## exactly opposite
pair(__import__("pandas").DataFrame({"y": [1, 2, 3], "x": [2, 4, 6]})) == ("x", "y") ## only one pair

=== o-bootstrap | data | 2 | bootstrap | How sure is this mean?
Write «ci(x, seed)»: draw 2,000 times len(x) values with putting back, take the mean each time and return the 2.5% and 97.5% quantile as a list with 1 digit. Use np.random.default_rng(seed).choice(x, (2000, len(x))).
--- hints
One call gives 2,000 rows.
.mean(1) per row.
np.quantile(m, [.025, .975]).round(1).
--- sol
import numpy as np
def ci(x, seed):
    m = np.random.default_rng(seed).choice(x, (2000, len(x))).mean(1)
    return np.quantile(m, [0.025, 0.975]).round(1).tolist()
--- tests
ci([5, 5, 5], 0) == [5.0, 5.0] ## no spread
(lambda a: a[0] < 5.5 < a[1])(ci(list(range(1, 11)), 1)) ## the mean lies inside
(lambda a, b: a[1] - a[0] > b[1] - b[0])(ci([0, 10] * 5, 0), ci([0, 10] * 500, 0)) ## more data, narrower

=== o-simpson | data | 2 | simpson | Better in each group, worse overall
Write «rates(d)»: d is {group: {"A": (won, all), "B": (won, all)}}. Return (winners per group as a dictionary, winner overall) by the share of wins.
--- hints
Share = won / all.
Overall: add up won and all first.
max(("A", "B"), key=...).
--- sol
def rates(d):
    per = {g: max("AB", key=lambda k: v[k][0] / v[k][1]) for g, v in d.items()}
    whole = max("AB", key=lambda k: sum(v[k][0] for v in d.values()) / sum(v[k][1] for v in d.values()))
    return per, whole
--- tests
rates({"easy": {"A": (81, 87), "B": (234, 270)}, "hard": {"A": (192, 263), "B": (55, 80)}}) == ({"easy": "A", "hard": "A"}, "B") ## the famous kidney stones
rates({"x": {"A": (1, 2), "B": (1, 4)}}) == ({"x": "A"}, "A") ## one group

=== o-abz | data | 2 | abtest | Is the new button better?
Write «z(a, n, b, m)»: conversions a of n and b of m. Return the z value of the two-proportion test (b minus a) with 2 digits, with a common share.
--- hints
Common share p = (a + b) / (n + m).
Spread = sqrt(p (1-p) (1/n + 1/m)).
z = difference / spread.
--- sol
from math import sqrt
def z(a, n, b, m):
    p = (a + b) / (n + m)
    return round((b / m - a / n) / sqrt(p * (1 - p) * (1 / n + 1 / m)), 2)
--- tests
z(100, 1000, 130, 1000) == 2.1 ## noticeable
z(50, 500, 50, 500) == 0.0 ## no difference
z(130, 1000, 100, 1000) == -2.1 ## the other way round

=== o-samplesize | data | 2 | power | How many people do I need?
Write «need(sd, diff)»: people per group for 80% power at 5%: 2 * (1.96 + 0.84)^2 * sd^2 / diff^2, rounded up.
--- hints
Put the numbers into the formula.
math.ceil rounds up.
Half the difference needs four times as many.
--- sol
from math import ceil
def need(sd, diff):
    return ceil(2 * (1.96 + 0.84) ** 2 * sd ** 2 / diff ** 2)
--- tests
need(10, 5) == 63 ## a large effect
need(10, 2.5) == 251 ## half of it, four times as many
need(1, 1) == 16 ## the rule of 16

=== o-json | data | 2 | d-jsonnorm | From boxes to a table
«rows» is a list such as {"id": 1, "user": {"city": "Austin"}}. Write «cities(rows)»: a dictionary city to number. If the city is missing, count it as "?".
--- hints
Go through the rows.
r.get("user", {}).get("city", "?").
Counter counts.
--- sol
from collections import Counter
def cities(rows):
    return dict(Counter(r.get("user", {}).get("city", "?") for r in rows))
--- tests
cities([{"user": {"city": "Austin"}}, {"user": {}}, {}]) == {"Austin": 1, "?": 2} ## two unknown
cities([]) == {} ## no rows

=== o-npmask | data | 1 | numpy | Only the positive ones
Write «gain(a)»: the sum of all positive numbers of a NumPy array, without a loop.
--- hints
a > 0 gives yes and no for each place.
a[a > 0] picks.
.sum().
--- sol
def gain(a):
    return a[a > 0].sum()
--- tests
gain(__import__("numpy").array([3, -5, 2])) == 5 ## 3 and 2
gain(__import__("numpy").array([-1])) == 0 ## none
gain(__import__("numpy").array([[1, -1], [2, 0]])) == 3 ## also in a table

=== o-broadcast | data | 2 | np-broadcast | Every row minus its own mean
Write «centre(m)»: take the mean of each row away from this row of a 2D array.
--- hints
m.mean(axis=1) gives one number per row.
keepdims=True keeps it as a column.
Then the subtraction fits.
--- sol
def centre(m):
    return m - m.mean(axis=1, keepdims=True)
--- tests
centre(__import__("numpy").array([[1, 3], [10, 20]])).tolist() == [[-1, 1], [-5, 5]] ## two rows
centre(__import__("numpy").array([[7.0]])).tolist() == [[0]] ## one value

=== o-argsort | data | 2 | np-shapes | The two best of each row
Write «best2(m)»: for each row of a 2D array the places of the two largest values, the largest first, as lists.
--- hints
np.argsort sorts and gives places.
A minus turns it into largest first.
[:, :2] takes the first two columns.
--- sol
import numpy as np
def best2(m):
    return np.argsort(-np.asarray(m), axis=1, kind="stable")[:, :2].tolist()
--- tests
best2([[1, 9, 5], [7, 2, 8]]) == [[1, 2], [2, 0]] ## two rows
best2([[3, 3, 1]]) == [[0, 1]] ## equal ones in order

=== o-onehotcat | data | 2 | strings-cat | Rare words become "other"
Write «lump(s, n)»: replace all values of a column that appear fewer than n times by "other". Return a list.
--- hints
value_counts per value.
s.map(counts) writes the number beside each row.
where keeps or replaces.
--- sol
def lump(s, n):
    return s.where(s.map(s.value_counts()) >= n, "other").tolist()
--- tests
lump(__import__("pandas").Series(["a", "a", "b", "c"]), 2) == ["a", "a", "other", "other"] ## b and c are rare
lump(__import__("pandas").Series(["a", "b"]), 1) == ["a", "b"] ## all stay

=== o-hourtz | data | 2 | d-timezones | What time is it there?
«s» is a list of world times such as "2026-01-01 03:30". Write «hours(s, zone)»: the hours of the day in this zone as a list.
--- hints
pd.to_datetime(s, utc=True).
tz_convert(zone).
.hour of an index gives the hours.
--- sol
import pandas as pd
def hours(s, zone):
    return pd.to_datetime(s, utc=True).tz_convert(zone).hour.tolist()
--- tests
hours(["2026-01-01 03:30"], "America/Chicago") == [21] ## still yesterday there
hours(["2026-07-01 12:00", "2026-01-01 12:00"], "Europe/Berlin") == [14, 13] ## summer and winter time

=== o-rfm | data | 3 | d-rfm | Good, sleeping, lost
«d» has customer, day (number) and eur. Write «groups(d, today)»: a dictionary customer to "good" (last purchase at most 30 days ago and at least 2 purchases), "new" (at most 30 days ago, one purchase) or "away".
--- hints
groupby("customer")["day"].agg(["max", "count"]).
itertuples goes through the rows.
Three cases.
--- sol
def groups(d, today):
    g = d.groupby("customer")["day"].agg(["max", "count"])
    near = today - g["max"] <= 30
    return {c: "away" if not near[c] else "good" if g["count"][c] > 1 else "new" for c in g.index}
--- tests
groups(__import__("pandas").DataFrame({"customer": ["a", "a", "b", "c"], "day": [80, 95, 90, 10], "eur": [1, 1, 1, 1]}), 100) == {"a": "good", "b": "new", "c": "away"} ## one of each
groups(__import__("pandas").DataFrame({"customer": ["a"], "day": [70], "eur": [1]}), 100) == {"a": "new"} ## exactly 30 days

=== o-funnelrates | data | 2 | d-funnel | Where do we lose them?
«steps» is a list of (name, people) in order. Write «worst(steps)»: the name of the step at which the largest share gets lost compared with the step before.
--- hints
Pairs of neighbours.
Share that stays = now / before.
The smallest share is the worst.
--- sol
def worst(steps):
    pairs = zip(steps, steps[1:])
    return min(pairs, key=lambda p: p[1][1] / p[0][1])[1][0]
--- tests
worst([("visit", 1000), ("cart", 200), ("pay", 150)]) == "cart" ## only a fifth goes on
worst([("a", 10), ("b", 9), ("c", 3)]) == "c" ## a third

=== o-geodist | data | 2 | dx-haversine | The nearest shop
«me» is (lat, lon), «shops» a dictionary name to (lat, lon). Write «nearest(me, shops)»: the name of the nearest one. For short distances the flat formula is enough, but shrink longitude by cos(lat).
--- hints
A degree north is always equally long.
A degree east is shorter by cos(latitude).
min with a key.
--- sol
from math import cos, radians, hypot
def nearest(me, shops):
    k = cos(radians(me[0]))
    return min(shops, key=lambda n: hypot(shops[n][0] - me[0], (shops[n][1] - me[1]) * k))
--- tests
nearest((60, 10), {"north": (60.8, 10), "east": (60, 11.2)}) == "east" ## east looks farther but is nearer
nearest((0, 0), {"a": (1, 0), "b": (0, 2)}) == "a" ## at the equator

=== o-validate | data | 2 | data-quality | A short health check
Write «check(d)»: a list of messages, in this order and only if true: "empty table", "doubled ids" (column id), "negative price" (column price), "gaps" (any missing cell).
--- hints
One question after the other.
d["id"].duplicated().any().
d.isna().any().any() asks all cells.
--- sol
def check(d):
    q = [("empty table", len(d) == 0), ("doubled ids", d["id"].duplicated().any()),
         ("negative price", (d["price"] < 0).any()), ("gaps", d.isna().any().any())]
    return [name for name, bad in q if bad]
--- tests
check(__import__("pandas").DataFrame({"id": [1, 1], "price": [5, -1]})) == ["doubled ids", "negative price"] ## two problems
check(__import__("pandas").DataFrame({"id": [1, 2], "price": [5, 6]})) == [] ## healthy
check(__import__("pandas").DataFrame({"id": [1, 2], "price": [5, None]})) == ["gaps"] ## a hole

=== o-weekpart | data | 1 | dates-data | Weekday or weekend?
Write «kind(days)» for a list of texts such as "2026-01-03": a list with "weekend" or "week".
--- hints
pd.to_datetime(days).dayofweek.
5 and 6 are Saturday and Sunday.
np.where chooses.
--- sol
import numpy as np
import pandas as pd
def kind(days):
    return np.where(pd.to_datetime(days).dayofweek > 4, "weekend", "week").tolist()
--- tests
kind(["2026-01-03", "2026-01-05"]) == ["weekend", "week"] ## Saturday and Monday
kind(["2026-01-04"]) == ["weekend"] ## Sunday

=== o-percentile | data | 1 | st-percentile | Better than how many?
Write «better(x, all)»: how many percent of the values in «all» are smaller than x, as a whole number, rounded.
--- hints
Compare the whole array with x.
The mean of yes and no is a share.
times 100 and round.
--- sol
import numpy as np
def better(x, all):
    return round(np.mean(np.asarray(all) < x) * 100)
--- tests
better(80, [50, 60, 70, 90]) == 75 ## better than three of four
better(1, [5, 6]) == 0 ## the smallest
better(10, [1, 2]) == 100 ## the best

=== o-gini | data | 3 | d-pareto | How unevenly is it spread?
Write «gini(x)» with 2 digits: 0 if all have the same, near 1 if one has everything. Formula for sorted x with places i = 1..n: 2 * sum(i * x) / (n * sum(x)) - (n + 1) / n.
--- hints
Sort first.
np.arange(1, n + 1) gives the places.
Put it into the formula.
--- sol
import numpy as np
def gini(x):
    x = np.sort(np.asarray(x, float))
    n = len(x)
    return round(2 * (np.arange(1, n + 1) * x).sum() / (n * x.sum()) - (n + 1) / n, 2)
--- tests
gini([5, 5, 5, 5]) == 0.0 ## all the same
gini([0, 0, 0, 10]) == 0.75 ## one has it all
gini([1, 3]) == 0.25 ## in between

=== o-stack-compare | data | 2 | d-crosstab | Table of pairs in percent
Write «share(d)»: d has group and answer ("yes"/"no"). Return a dictionary group to percent of yes, whole numbers.
--- hints
d["answer"] == "yes" gives true and false.
The mean of it is a share.
groupby works on this column too.
--- sol
def share(d):
    return ((d["answer"] == "yes").groupby(d["group"]).mean() * 100).round().astype(int).to_dict()
--- tests
share(__import__("pandas").DataFrame({"group": ["a", "a", "b"], "answer": ["yes", "no", "yes"]})) == {"a": 50, "b": 100} ## half and all
share(__import__("pandas").DataFrame({"group": ["x"], "answer": ["no"]})) == {"x": 0} ## nobody

=== o-dedupe-newest | data | 2 | d-dupes | The newest entry counts
«d» has id, day and city. Write «newest(d)»: a dictionary id to city of the row with the latest day.
--- hints
Sort by day.
drop_duplicates("id", keep="last").
set_index("id")["city"].to_dict().
--- sol
def newest(d):
    k = d.sort_values("day").drop_duplicates("id", keep="last")
    return k.set_index("id")["city"].to_dict()
--- tests
newest(__import__("pandas").DataFrame({"id": [1, 1, 2], "day": [5, 9, 1], "city": ["A", "B", "C"]})) == {1: "B", 2: "C"} ## moved to B
newest(__import__("pandas").DataFrame({"id": [1, 1], "day": [9, 5], "city": ["B", "A"]})) == {1: "B"} ## order does not matter

=== o-memory | data | 2 | d-memory | How small can the numbers be?
Write «small(a)»: the name of the smallest whole-number type (int8, int16, int32, int64) in which all numbers of the list a fit.
--- hints
np.iinfo("int8").min and .max.
Try from small to large.
next takes the first that fits.
--- sol
import numpy as np
def small(a):
    return next(t for t in ("int8", "int16", "int32", "int64") if np.iinfo(t).min <= min(a) and max(a) <= np.iinfo(t).max)
--- tests
small([0, 100]) == "int8" ## one byte
small([-200, 5]) == "int16" ## two bytes
small([3_000_000_000]) == "int64" ## large

=== o-cumshare | data | 2 | d-pareto | How many make 80 percent?
Write «vital(x)»: how many of the largest values are needed to reach at least 80 percent of the sum?
--- hints
Sort from large to small.
np.cumsum adds up step by step.
Count how many steps are still below 80 percent, plus 1.
--- sol
import numpy as np
def vital(x):
    c = np.cumsum(np.sort(x)[::-1])
    return int((c < 0.8 * c[-1]).sum()) + 1
--- tests
vital([50, 30, 10, 5, 5]) == 2 ## 50 and 30
vital([1, 1, 1, 1, 1]) == 4 ## all the same
vital([7]) == 1 ## only one

=== o-interp | data | 2 | missing | A hole between two measurements
A list with numbers and None. Write «bridge(x)»: gaps between two known values are filled on a straight line. Gaps at the edges stay None. Round to 2 digits.
--- hints
pandas can do it: Series(x, dtype=float).interpolate.
limit_area="inside" leaves the edges alone.
Turn empty ones back into None.
--- sol
import pandas as pd
def bridge(x):
    s = pd.Series(x, dtype=float).interpolate(limit_area="inside").round(2)
    return [None if v != v else v for v in s]
--- tests
bridge([10, None, None, 16]) == [10, 12, 14, 16] ## two in between
bridge([None, 5, None]) == [None, 5, None] ## the edges stay

=== o-bins | data | 1 | d-binning | Into which drawer?
Write «band(ages)»: a list with "child" (below 13), "teen" (13 to 19), "adult" (20 and above). Use pd.cut or np.digitize.
--- hints
Borders 13 and 20.
np.digitize gives 0, 1 or 2.
Use the number as a place in a list of words.
--- sol
import numpy as np
def band(ages):
    return [["child", "teen", "adult"][i] for i in np.digitize(ages, [13, 20])]
--- tests
band([5, 13, 19, 20]) == ["child", "teen", "teen", "adult"] ## exactly at the borders
band([]) == [] ## nobody

=== o-rowsum-check | data | 2 | dx-sanity | Does the total row fit?
«d» has columns a, b and total. Write «wrong(d)»: a list with the row numbers in which a + b differs from total by more than 0.01.
--- hints
Work it out for whole columns.
abs() because it can be too much or too little.
d.index[...].tolist().
--- sol
def wrong(d):
    return d.index[(d["a"] + d["b"] - d["total"]).abs() > 0.01].tolist()
--- tests
wrong(__import__("pandas").DataFrame({"a": [1, 2], "b": [1, 2], "total": [2, 5]})) == [1] ## the second row
wrong(__import__("pandas").DataFrame({"a": [0.1], "b": [0.2], "total": [0.3]})) == [] ## tiny error is fine

=== o-cohort-tab | data | 3 | d-retention | Who is still there after a month?
«d» has user and month (whole numbers). Write «keep(d)»: a dictionary first month to list of shares (2 digits) for the months 0, 1, 2 ... after the start, as long as anybody is there.
--- hints
first = groupby("user")["month"].transform("min").
age = month - first.
Count different users per first and age.
--- sol
def keep(d):
    f = d.groupby("user")["month"].transform("min")
    n = d.assign(f=f, age=d["month"] - f).groupby(["f", "age"])["user"].nunique().unstack(fill_value=0)
    n = n.reindex(columns=range(n.columns.max() + 1), fill_value=0)
    return {int(m): [round(float(v), 2) for v in (r / r[0])[: r.to_numpy().nonzero()[0][-1] + 1]] for m, r in n.iterrows()}
--- tests
keep(__import__("pandas").DataFrame({"user": ["a", "b", "a", "c"], "month": [1, 1, 2, 2]})) == {1: [1.0, 0.5], 2: [1.0]} ## half came back
keep(__import__("pandas").DataFrame({"user": ["a", "a"], "month": [1, 3]})) == {1: [1.0, 0.0, 1.0]} ## away for one month

=== o-stdscale | data | 1 | st-spread | Marks from two teachers
Write «z(x)»: how many spreads is each value away from the mean, with 1 digit, as a list (np.std).
--- hints
Minus the mean.
Divided by the spread.
.round(1).tolist().
--- sol
import numpy as np
def z(x):
    x = np.asarray(x, float)
    return ((x - x.mean()) / x.std()).round(1).tolist()
--- tests
z([10, 20, 30]) == [-1.2, 0.0, 1.2] ## the middle one is 0
z([1, 3]) == [-1.0, 1.0] ## two values

=== o-parse | data | 2 | d-parsenum | Numbers from a messy column
Write «num(s)»: turn texts such as "$1,200", "45%", "n/a" into numbers: 1200.0, 0.45, None.
--- hints
Throw away $ and commas.
A % at the end: divide by 100.
try and except for the rest.
--- sol
def num(s):
    t = s.strip().replace("$", "").replace(",", "")
    try:
        return float(t[:-1]) / 100 if t.endswith("%") else float(t)
    except ValueError:
        return None
--- tests
num("$1,200") == 1200.0 ## money
num("45%") == 0.45 ## a share
num("n/a") is None ## nothing known
`);
