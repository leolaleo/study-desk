/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== y-mutate | bug | 1 | py-slicing | The list you did not want to change
«add_total(nums)» should return a new list with the sum at the end. But the old list changes too. Repair it.
--- hints
Two names can stick to one list.
append changes the list itself.
Build a new list: nums + [...].
--- sol
def add_total(nums):
    return nums + [sum(nums)]
--- tests
add_total([1, 2]) == [1, 2, 3] ## right result
(lambda a: (add_total(a), a)[1])([5]) == [5] ## the old list stays
add_total([]) == [0] ## empty
--- start
def add_total(nums):
    nums.append(sum(nums))
    return nums

=== y-off | bug | 1 | py-loops | One too few
«pairs(items)» should return all neighbours. The last pair is missing. Repair it.
--- hints
How many neighbours do 4 things have? 3.
Which numbers does range(len(items) - 2) give?
range stops before its end.
--- sol
def pairs(items):
    return [(items[i], items[i + 1]) for i in range(len(items) - 1)]
--- tests
pairs([1, 2, 3, 4]) == [(1, 2), (2, 3), (3, 4)] ## all three
pairs([1, 2]) == [(1, 2)] ## one pair
pairs([1]) == [] ## no pair
--- start
def pairs(items):
    return [(items[i], items[i + 1]) for i in range(len(items) - 2)]

=== y-sortnone | bug | 1 | py-sort | Where is my list?
«top3(nums)» should return the three largest, the largest first. It crashes. Repair it.
--- hints
What does .sort() return?
Nothing: None. It changes the list itself.
sorted(nums, reverse=True) gives a new list.
--- sol
def top3(nums):
    return sorted(nums, reverse=True)[:3]
--- tests
top3([4, 9, 1, 7]) == [9, 7, 4] ## three of four
top3([2, 1]) == [2, 1] ## fewer than three
(lambda a: (top3(a), a)[1])([1, 2]) == [1, 2] ## the input stays
--- start
def top3(nums):
    nums = nums.sort(reverse=True)
    return nums[:3]

=== y-textnum | bug | 1 | py-types | Ten is smaller than nine?
«largest(values)» gets numbers as text, such as ["9", "10"], and returns the wrong one. Return the largest as an int.
--- hints
Text is compared letter by letter.
"1" comes before "9".
Turn them into numbers first.
--- sol
def largest(values):
    return max(int(v) for v in values)
--- tests
largest(["9", "10", "2"]) == 10 ## ten is larger
largest(["7"]) == 7 ## one value
largest(["-3", "-20"]) == -3 ## negative
--- start
def largest(values):
    return int(max(values))

=== y-fillzero | bug | 2 | missing | Zero is not "unknown"
«mean_age(df)» should be the average of the known ages. Somebody has filled the gaps with 0. Repair it.
--- hints
What do zeros do to the average?
mean() leaves out missing values by itself.
Remove the fillna.
--- sol
def mean_age(df):
    return df["age"].mean()
--- tests
mean_age(pd.DataFrame({"age": [20, 40, None]})) == 30 ## only the known ones
mean_age(pd.DataFrame({"age": [5.0]})) == 5 ## one value
mean_age(pd.DataFrame({"age": [None, 8, 10]})) == 9 ## a gap at the front
--- setup
import pandas as pd
--- start
def mean_age(df):
    return df["age"].fillna(0).mean()

=== y-chain | bug | 2 | pandas-select | The change that disappears
«raise_price(df)» should return a table in which all products of kind "tea" cost 1 more. Nothing changes. Repair it.
--- hints
df[mask] gives you a copy. You change the copy.
One step: df.loc[mask, "price"].
Copy the table first, so the input stays.
--- sol
def raise_price(df):
    df = df.copy()
    df.loc[df["kind"] == "tea", "price"] += 1
    return df
--- tests
raise_price(D)["price"].tolist() == [3, 5] ## only the tea
D["price"].tolist() == [2, 5] ## the input stays
raise_price(D).shape == (2, 2) ## the same size
--- setup
import pandas as pd
D = pd.DataFrame({"kind": ["tea", "cup"], "price": [2, 5]})
--- start
def raise_price(df):
    df = df.copy()
    df[df["kind"] == "tea"]["price"] += 1
    return df

=== y-avgavg | bug | 2 | sql-percent | The average of averages
«rate(days)» gets a list of (visits, sales) and should return the share of buyers over all days. A tiny day spoils it. Repair it.
--- hints
1 of 2 and 1 of 98: is that 25 percent?
Add up first, divide at the end.
Without visits return 0.
--- sol
def rate(days):
    v = sum(a for a, _ in days)
    return sum(b for _, b in days) / v if v else 0.0
--- tests
rate([(2, 1), (98, 1)]) == .02 ## 2 of 100
rate([(10, 5)]) == .5 ## one day
rate([]) == 0 ## no days
--- start
def rate(days):
    return sum(b / a for a, b in days) / len(days)

=== y-rollleak | bug | 2 | pandas-rolling | The average that knows today
«feature(s)» should be the average of the three days before each day, for a forecast. It contains today. Repair it.
--- hints
What does rolling(3) look at? Today and two days before.
Move everything down by one first.
s.shift(1).rolling(3).mean().
--- sol
def feature(s):
    return s.shift(1).rolling(3).mean()
--- tests
feature(pd.Series([1, 2, 3, 100])).iloc[3] == 2 ## without the 100
feature(pd.Series([1, 2, 3, 4])).isna().sum() == 3 ## the first three are unknown
feature(pd.Series([3, 3, 3, 3, 9])).iloc[4] == 3 ## the 9 is not in it
--- setup
import pandas as pd
--- start
def feature(s):
    return s.rolling(3).mean()

=== y-broadcast | bug | 2 | np-broadcast | A table out of nowhere
«center(m)» should subtract from each row its own average. For square tables the result is wrong. Repair it.
--- hints
Shapes (3, 3) and (3,): from which side does NumPy compare?
It subtracts the averages from the columns.
keepdims=True makes (3, 1).
--- sol
import numpy as np
def center(m):
    return m - m.mean(axis=1, keepdims=True)
--- tests
np.allclose(center(np.array([[1., 3.], [10., 20.]])), [[-1, 1], [-5, 5]]) ## each row for itself
np.allclose(center(np.arange(9.).reshape(3, 3)).sum(1), 0) ## each row adds up to 0
center(np.ones((2, 5))).shape == (2, 5) ## not square
--- start
import numpy as np
def center(m):
    if m.shape[0] != m.shape[1]:
        return m - m.mean(axis=1)[:, None]
    return m - m.mean(axis=1)

=== y-seed | bug | 1 | np-random | Always the same dice
«throws(n)» should give n throws of a die (1 to 6). It gives the same number n times, and never a 6. Repair both.
--- hints
The generator is made new in each round, with the same seed.
Make it once, before the loop.
integers(1, 7): the upper end is not included.
--- sol
import numpy as np
def throws(n):
    rng = np.random.default_rng(0)
    return [int(rng.integers(1, 7)) for _ in range(n)]
--- tests
len(set(throws(100))) == 6 ## all six sides come up
throws(5) == throws(5) ## still repeatable
all(1 <= t <= 6 for t in throws(200)) ## only 1 to 6
--- start
import numpy as np
def throws(n):
    out = []
    for _ in range(n):
        rng = np.random.default_rng(0)
        out.append(int(rng.integers(1, 6)))
    return out

=== y-select | bug | 2 | leakage | Choosing before splitting
«honest_score(X, y)» should show about 0.5, because the labels are pure chance. It shows much more. Repair it: choose the columns inside each fold.
--- hints
The best 10 columns were chosen with all labels, also those of the test part.
Put choosing and model into one pipeline.
cross_val_score then does both in each fold.
--- sol
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
def honest_score(X, y):
    return cross_val_score(make_pipeline(SelectKBest(k=10), LogisticRegression()), X, y, cv=5).mean()
--- tests
honest_score(X, y) < .65 ## no magic any more
0 <= honest_score(X, y) <= 1 ## a share
isinstance(float(honest_score(X, y)), float) ## one number
--- setup
import numpy as np
_r = np.random.default_rng(1)
X, y = _r.normal(size=(80, 1000)), np.arange(80) % 2
--- start
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
def honest_score(X, y):
    best = SelectKBest(k=10).fit_transform(X, y)
    return cross_val_score(LogisticRegression(), best, y, cv=5).mean()

=== y-tz | bug | 2 | py-datetime | Two hours too early
«minutes_late(planned, real)» gets two ISO texts with time zones. It throws the zones away and is wrong. Repair it.
--- hints
10:00+02:00 and 08:00+00:00 are the same moment.
fromisoformat understands the zone.
Do not remove it. Subtract directly.
--- sol
from datetime import datetime
def minutes_late(planned, real):
    return int((datetime.fromisoformat(real) - datetime.fromisoformat(planned)).total_seconds() // 60)
--- tests
minutes_late("2026-03-01T10:00:00+02:00", "2026-03-01T08:00:00+00:00") == 0 ## the same moment
minutes_late("2026-03-01T10:00:00+00:00", "2026-03-01T10:15:00+00:00") == 15 ## late
minutes_late("2026-03-01T23:50:00+00:00", "2026-03-02T00:10:00+00:00") == 20 ## over midnight
--- start
from datetime import datetime
def minutes_late(planned, real):
    a = datetime.fromisoformat(planned).replace(tzinfo=None)
    b = datetime.fromisoformat(real).replace(tzinfo=None)
    return int((b - a).total_seconds() // 60)
`);
