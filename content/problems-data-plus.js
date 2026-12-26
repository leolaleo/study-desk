/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== e-missing | data | 1 | missing | How much is missing?
Write «gaps(df)». Return a Series with the share of missing values of each column, only for columns that have any, the largest first.
--- hints
isna() gives True and False.
The mean of True and False is a share.
Filter above 0, then sort_values(ascending=False).
--- sol
def gaps(df):
    s = df.isna().mean()
    return s[s > 0].sort_values(ascending=False)
--- tests
gaps(pd.DataFrame({"a": [1, None], "b": [1, 2], "c": [None, None]})).to_dict() == {"c": 1.0, "a": 0.5} ## two columns
list(gaps(pd.DataFrame({"a": [1, None], "c": [None, None]})).index) == ["c", "a"] ## sorted
len(gaps(pd.DataFrame({"a": [1]}))) == 0 ## nothing is missing
--- setup
import pandas as pd

=== e-range | data | 1 | numpy | Between 0 and 1
Write «squeeze(x)» for a NumPy array. Bring all values between 0 (smallest) and 1 (largest). If all are equal, return zeros.
--- hints
Subtract the smallest first.
Then divide by the difference between largest and smallest.
Look out for a difference of 0.
--- sol
import numpy as np
def squeeze(x):
    x = np.asarray(x, float)
    d = x.max() - x.min()
    return (x - x.min()) / d if d else np.zeros_like(x)
--- tests
squeeze([2, 4, 6]).tolist() == [0.0, 0.5, 1.0] ## three values
squeeze([5, 5]).tolist() == [0.0, 0.0] ## all equal
squeeze([-1, 1]).tolist() == [0.0, 1.0] ## negative

=== e-topcity | data | 1 | pandas-core | The largest order of each city
Write «largest(df)» for columns city and eur. Return a dict: city to largest amount.
--- hints
One value per city: groupby.
Take the column eur, then max.
to_dict() at the end.
--- sol
def largest(df):
    return df.groupby("city")["eur"].max().to_dict()
--- tests
largest(pd.DataFrame({"city": ["A", "B", "A"], "eur": [1, 5, 3]})) == {"A": 3, "B": 5} ## two cities
largest(pd.DataFrame({"city": ["A"], "eur": [2]})) == {"A": 2} ## one row
largest(pd.DataFrame({"city": ["A", "A"], "eur": [-1, -5]})) == {"A": -1} ## negative
--- setup
import pandas as pd

=== e-first | data | 2 | pandas-groups | Mark each first order
Write «mark_first(df)» for columns who and day. Return the table in its old order with a new column first: True for the earliest day of each person.
--- hints
You need the smallest day of the person next to each row.
transform keeps the number of rows.
Compare day with this value.
--- sol
def mark_first(df):
    return df.assign(first=df["day"] == df.groupby("who")["day"].transform("min"))
--- tests
mark_first(D)["first"].tolist() == [False, True, True] ## one for each person
list(mark_first(D).index) == [0, 1, 2] ## old order
"first" not in D ## the input stays as it was
--- setup
import pandas as pd
D = pd.DataFrame({"who": ["a", "a", "b"], "day": pd.to_datetime(["2026-02-01", "2026-01-01", "2026-03-01"])})

=== e-zgroup | data | 2 | pandas-groups | Compared with your own group
Write «z_in_group(df)» for columns team and points. Return a Series: how many spreads (std with ddof=0) is each value above the average of its team? If the spread is 0, the result is 0.
--- hints
Average and spread per team with transform.
Subtract, then divide.
Replace a spread of 0 before dividing.
--- sol
def z_in_group(df):
    g = df.groupby("team")["points"]
    s = g.transform(lambda v: v.std(ddof=0)).replace(0, 1)
    return (df["points"] - g.transform("mean")) / s
--- tests
z_in_group(D).round(2).tolist() == [-1.0, 1.0, 0.0] ## two teams
abs(z_in_group(D).sum()) < 1e-9 ## in balance
len(z_in_group(D)) == 3 ## one value for each row
--- setup
import pandas as pd
D = pd.DataFrame({"team": ["x", "x", "y"], "points": [1, 3, 9]})

=== e-weekly | data | 2 | pandas-rolling | From days to weeks
Write «weekly(s)» for a Series with dates as index. Return the sum per week (weeks end on Sunday) as a list.
--- hints
resample makes larger pieces of time.
"W" means weeks that end on Sunday.
Then sum and tolist.
--- sol
def weekly(s):
    return s.resample("W").sum().tolist()
--- tests
weekly(pd.Series(1, index=pd.date_range("2026-03-02", periods=14))) == [7, 7] ## two full weeks
weekly(pd.Series([5, 6], index=pd.to_datetime(["2026-03-08", "2026-03-09"]))) == [5, 6] ## Sunday and Monday
weekly(pd.Series([1, 2], index=pd.to_datetime(["2026-03-02", "2026-03-16"]))) == [1, 0, 2] ## an empty week
--- setup
import pandas as pd

=== e-streak | data | 3 | pandas-rolling | Longest run above the limit
Write «longest_above(s, limit)». Return the length of the longest run of neighbours in a pandas Series that are above the limit.
--- hints
Make True and False first.
Each time the value changes, a new run begins: (b != b.shift()).cumsum().
Sum b per run and take the largest.
--- sol
def longest_above(s, limit):
    b = s > limit
    return int(b.groupby((b != b.shift()).cumsum()).sum().max()) if len(s) else 0
--- tests
longest_above(pd.Series([1, 5, 6, 0, 7, 8, 9]), 4) == 3 ## the second run
longest_above(pd.Series([1, 2]), 9) == 0 ## none
longest_above(pd.Series([9, 9]), 1) == 2 ## all of them
--- setup
import pandas as pd

=== e-explode | data | 2 | strings-cat | Count the tags
Write «tag_counts(s)» for a Series of texts such as "red, blue". Return a dict: tag to number, without spaces around the tags.
--- hints
str.split makes lists.
explode makes one row for each element.
Then strip and value_counts.
--- sol
def tag_counts(s):
    return s.str.split(",").explode().str.strip().value_counts().to_dict()
--- tests
tag_counts(pd.Series(["red, blue", "blue"])) == {"blue": 2, "red": 1} ## two rows
tag_counts(pd.Series(["a"])) == {"a": 1} ## one tag
tag_counts(pd.Series(["x,x", " x"])) == {"x": 3} ## the same three times
--- setup
import pandas as pd

=== e-bins | data | 2 | pandas-apply | Age groups
Write «groups(ages)». Return a list of "child" (below 18), "adult" (18 to 64) and "senior" (65 and older).
--- hints
pd.cut puts numbers into ranges.
right=False means: the left end belongs to the range.
Ends: 0, 18, 65, and something very large.
--- sol
import pandas as pd
def groups(ages):
    return pd.cut(pd.Series(ages), [0, 18, 65, 1000], right=False, labels=["child", "adult", "senior"]).astype(str).tolist()
--- tests
groups([17, 18, 64, 65]) == ["child", "adult", "adult", "senior"] ## exactly at the borders
groups([0]) == ["child"] ## a baby
groups([99, 30]) == ["senior", "adult"] ## old order

=== e-corr | data | 1 | covariance | Correlation by hand
Write «corr(x, y)» without np.corrcoef.
--- hints
Subtract the average from both.
Average of the products, divided by both spreads.
Or: dx @ dy / sqrt(dx @ dx * dy @ dy).
--- sol
import numpy as np
def corr(x, y):
    a, b = np.asarray(x, float), np.asarray(y, float)
    a, b = a - a.mean(), b - b.mean()
    return a @ b / np.sqrt((a @ a) * (b @ b))
--- tests
abs(corr([1, 2, 3], [2, 4, 6]) - 1) < 1e-9 ## a perfect line up
abs(corr([1, 2, 3], [3, 2, 1]) + 1) < 1e-9 ## a perfect line down
abs(corr([1, 2, 3, 4], [1, 3, 2, 5]) - np.corrcoef([1, 2, 3, 4], [1, 3, 2, 5])[0, 1]) < 1e-9 ## the same as NumPy

=== e-bino | data | 2 | discrete | How surprising is it?
Write «at_least(k, n, p)»: the chance of at least k successes in n tries with chance p each. Use only math.comb.
--- hints
The chance of exactly i is comb(n, i) * p**i * (1 - p)**(n - i).
Add them up from k to n.
For k = 0 it must be 1.
--- sol
from math import comb
def at_least(k, n, p):
    return sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k, n + 1))
--- tests
abs(at_least(1, 4, 1 / 6) - (1 - (5 / 6) ** 4)) < 1e-12 ## at least one six in four throws
abs(at_least(0, 5, .3) - 1) < 1e-12 ## certain
abs(at_least(2, 2, .5) - .25) < 1e-12 ## both

=== e-perm | data | 3 | permutation | A test by shuffling
Write «perm_p(a, b, n=2000, seed=0)». Shuffle the labels n times and return the share of shuffles with a difference of the averages at least as large as the real one (without sign).
--- hints
Put both lists into one array.
rng.permutation mixes. The first len(a) values are the new a.
Compare abs(fake) >= abs(real) - 1e-12 and take the average.
--- sol
import numpy as np
def perm_p(a, b, n=2000, seed=0):
    rng, both, k = np.random.default_rng(seed), np.r_[a, b].astype(float), len(a)
    real = abs(np.mean(a) - np.mean(b))
    fake = [abs(p[:k].mean() - p[k:].mean()) for p in (rng.permutation(both) for _ in range(n))]
    return float(np.mean(np.array(fake) >= real - 1e-12))
--- tests
perm_p([1, 2, 3, 4, 5], [11, 12, 13, 14, 15]) < .03 ## a clear difference
perm_p([1, 5, 3], [3, 1, 5]) == 1 ## no difference at all
.05 < perm_p([1, 2, 9], [3, 8, 10]) <= 1 ## could be luck

=== e-markov | data | 2 | markov | Weather in the long run
«P[i][j]» is the chance to go from state i to j. Write «long_run(P)» and return the shares after a very long time as an array.
--- hints
Start with any shares that add up to 1.
Multiply by P again and again.
np.linalg.matrix_power(P, 200) does it at once. Any row is the answer.
--- sol
import numpy as np
def long_run(P):
    return np.linalg.matrix_power(np.asarray(P, float), 512)[0]
--- tests
np.allclose(long_run([[.8, .2], [.4, .6]]), [2 / 3, 1 / 3]) ## sun and rain
np.allclose(long_run([[.5, .5], [.5, .5]]), [.5, .5]) ## equal
abs(long_run([[.9, .1, 0], [.2, .7, .1], [0, .3, .7]]).sum() - 1) < 1e-9 ## adds up to 1

=== e-haversine | data | 2 | geo | Distance on the globe
Write «km(lat1, lon1, lat2, lon2)» with an earth radius of 6371 km.
--- hints
All angles in radians first.
h = sin²(dlat / 2) + cos(lat1) cos(lat2) sin²(dlon / 2).
The distance is 2 * 6371 * asin(sqrt(h)).
--- sol
from math import radians, sin, cos, asin, sqrt
def km(lat1, lon1, lat2, lon2):
    a, b, c, d = map(radians, (lat1, lon1, lat2, lon2))
    h = sin((c - a) / 2) ** 2 + cos(a) * cos(c) * sin((d - b) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))
--- tests
abs(km(59.91, 10.75, 52.52, 13.40) - 838) < 2 ## Oslo to Berlin
km(10, 10, 10, 10) == 0 ## the same place
abs(km(0, 0, 0, 180) - 20015) < 2 ## half around the world

=== e-broadcast | data | 2 | np-broadcast | Fair marks
«m» is a table: students in rows, exams in columns. Write «fair(m)»: subtract from each mark the average of its exam, then add the average of all marks. Round to 1 place.
--- hints
The average of each exam is mean(axis=0).
Shapes (n, k) and (k,) fit together.
Add m.mean() at the end.
--- sol
import numpy as np
def fair(m):
    m = np.asarray(m, float)
    return (m - m.mean(axis=0) + m.mean()).round(1)
--- tests
fair([[80, 40], [60, 20]]).tolist() == [[60.0, 60.0], [40.0, 40.0]] ## a hard exam becomes fair
fair([[1, 1]]).tolist() == [[1.0, 1.0]] ## one student
fair([[1, 2], [3, 4], [5, 6]]).shape == (3, 2) ## the same shape

=== e-simpson | data | 3 | simpson | The same mix for both
«df» has the columns side ("A" or "B"), group, good and n. Write «adjusted(df)»: for each side the average success rate (good / n) of the groups, weighted by the size of the group over both sides. Return a dict.
--- hints
First the weight of each group: its n over both sides, divided by all n.
Then the rate in each row.
Multiply the rate by the weight of the group and add up per side.
--- sol
def adjusted(df):
    w = df.groupby("group")["n"].sum() / df["n"].sum()
    return (df["good"] / df["n"] * df["group"].map(w)).groupby(df["side"]).sum().to_dict()
--- tests
(lambda r: r["A"] > r["B"])(adjusted(D)) ## A is better with the same mix
abs(adjusted(D)["A"] - .8325) < .001 ## the exact value
D.groupby("side")["good"].sum().div(D.groupby("side")["n"].sum())["A"] < D.groupby("side")["good"].sum().div(D.groupby("side")["n"].sum())["B"] ## without it, B looked better
--- setup
import pandas as pd
D = pd.DataFrame({"side": ["A", "A", "B", "B"], "group": ["mild", "severe"] * 2, "good": [81, 192, 234, 55], "n": [87, 263, 270, 80]})
`);
