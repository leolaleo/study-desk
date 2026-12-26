/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== d-last | data | 1 | pandas-select | Pick rows and columns
Write «grown(df)». Keep the rows with age of at least 18, and only the columns name and age, sorted by age, with a fresh index.
--- hints
df.loc[rows, columns] does both at once.
The rows are a condition: df["age"] >= 18.
Then sort_values and reset_index(drop=True).
--- sol
import pandas as pd
def grown(df):
    return df.loc[df["age"] >= 18, ["name", "age"]].sort_values("age").reset_index(drop=True)
--- setup
import pandas as pd
_d = pd.DataFrame({"id": [1, 2, 3], "name": ["Ana", "Leo", "Mei"], "age": [40, 12, 18]})
--- tests
grown(_d)["name"].tolist() == ["Mei", "Ana"] ## right people in order
list(grown(_d).columns) == ["name", "age"] ## only two columns
grown(_d).index.tolist() == [0, 1] ## fresh index

=== d-cols | data | 1 | np-shapes | Best student per subject
Write «winners(scores, names)». scores is a matrix with one row per student and one column per subject. Return a list with the name of the best student for each subject.
--- hints
You need one answer per column. Which axis?
argmax gives the position of the largest value.
[names[i] for i in scores.argmax(axis=0)]
--- sol
import numpy as np
def winners(scores, names):
    return [names[i] for i in scores.argmax(axis=0)]
--- setup
import numpy as np
--- tests
winners(np.array([[9, 2], [5, 8], [1, 1]]), ["Ana", "Leo", "Mei"]) == ["Ana", "Leo"] ## one per subject
winners(np.array([[1, 1, 1]]), ["Solo"]) == ["Solo"] * 3 ## one student wins all

=== d-dist | data | 2 | np-shapes | All distances, no loops
Write «distances(A, B)» for matrices with shapes (n, d) and (m, d). Return the (n, m) matrix of straight-line distances without a Python loop.
--- hints
You want every row of A against every row of B.
A[:, None] has shape (n, 1, d). Minus B gives (n, m, d).
Square, sum over the last axis, take the root.
--- sol
import numpy as np
def distances(A, B):
    return np.sqrt(((A[:, None] - B)**2).sum(-1))
--- setup
import numpy as np
_A = np.array([[0., 0], [3, 4]]); _B = np.array([[0., 0], [0, 1], [3, 0]])
--- tests
np.allclose(distances(_A, _B), [[0, 1, 3], [5, 18**.5, 4]]) ## right values
distances(np.zeros((7, 3)), np.ones((5, 3))).shape == (7, 5) ## right shape

=== d-onehot | data | 2 | np-einsum | One-hot from scratch
Write «onehot(labels, k)». labels is an integer array. Return a float matrix with one row per label, a 1 in the right column and 0 elsewhere. No loop.
--- hints
Start with zeros of shape (n, k).
Index rows and columns together: M[np.arange(n), labels] = 1.
np.eye(k)[labels] is even shorter.
--- sol
import numpy as np
def onehot(labels, k):
    return np.eye(k)[labels]
--- setup
import numpy as np
--- tests
onehot(np.array([0, 2]), 3).tolist() == [[1, 0, 0], [0, 0, 1]] ## right places
onehot(np.array([1, 1, 0]), 2).sum() == 3 ## one per row

=== d-moving | data | 2 | np-einsum | Moving average
Write «moving(x, n)» for a 1-D array. Return the average of each n neighbours, so the result has len(x) - n + 1 values. It must be quick for a large n.
--- hints
np.convolve(x, np.ones(n) / n, "valid") works for a small n.
For speed, think of a running total. The sum of a stretch is a difference of two totals.
c = np.cumsum(np.r_[0, x]); (c[n:] - c[:-n]) / n
--- sol
import numpy as np
def moving(x, n):
    c = np.cumsum(np.r_[0.0, x])
    return (c[n:] - c[:-n]) / n
--- setup
import numpy as np
--- tests
np.allclose(moving(np.array([1., 2, 3, 4]), 2), [1.5, 2.5, 3.5]) ## neighbours of two
np.allclose(moving(np.array([5., 7]), 2), [6]) ## the whole array
np.allclose(moving(np.arange(300_000.), 100_000)[:2], [49999.5, 50000.5]) ## a large window

=== d-fill | data | 1 | missing | Fill gaps and remember them
Write «fill(df, col)». Return a copy where missing values in col are replaced by the median, with an extra column named col + "_missing" that is True where the value was missing.
--- hints
Make the flag before you fill, or the information is gone.
df[col].isna() and df[col].median()
Work on df.copy() so the input stays as it is.
--- sol
import pandas as pd
def fill(df, col):
    d = df.copy()
    d[col + "_missing"] = d[col].isna()
    d[col] = d[col].fillna(d[col].median())
    return d
--- setup
import pandas as pd
_d = pd.DataFrame({"age": [10, None, 20, 90]})
--- tests
fill(_d, "age")["age"].tolist() == [10, 20, 20, 90] ## uses the median
fill(_d, "age")["age_missing"].tolist() == [False, True, False, False] ## keeps the flag
_d["age"].isna().sum() == 1 ## leaves the input alone

=== d-dedupe | data | 2 | cleaning | Keep the newest record
Write «latest(df)» for columns id, updated (text dates like 2026-03-01) and city. Keep only the newest row per id, sorted by id, with a fresh index.
--- hints
If the rows are in order of date, the last one per id is the newest.
sort_values("updated"), then drop_duplicates("id", keep="last").
Finish with sort_values("id").reset_index(drop=True).
--- sol
import pandas as pd
def latest(df):
    return (df.sort_values("updated").drop_duplicates("id", keep="last")
              .sort_values("id").reset_index(drop=True))
--- setup
import pandas as pd
_d = pd.DataFrame({"id": [2, 1, 2, 1], "updated": ["2026-03-05", "2026-01-01", "2026-02-01", "2026-04-01"], "city": ["B new", "A old", "B old", "A new"]})
--- tests
latest(_d)["city"].tolist() == ["A new", "B new"] ## the newest of each
latest(_d).index.tolist() == [0, 1] ## fresh index

=== d-share | data | 2 | pandas-core | Share within the group
Write «add_share(df)» for columns city and sales. Add a column share: each row's sales divided by the total of its city, rounded to 3 places. Keep the row order.
--- hints
You want one value per row, not one per group.
groupby(...).transform("sum") returns the group total on every row.
Then divide.
--- sol
import pandas as pd
def add_share(df):
    return df.assign(share=(df["sales"] / df.groupby("city")["sales"].transform("sum")).round(3))
--- setup
import pandas as pd
_d = pd.DataFrame({"city": ["A", "B", "A"], "sales": [30, 5, 10]})
--- tests
add_share(_d)["share"].tolist() == [0.75, 1.0, 0.25] ## shares add to 1 per city
add_share(_d)["city"].tolist() == ["A", "B", "A"] ## same order

=== d-wide | data | 2 | reshape | From long to wide
Write «wide(df)» for columns day, city, temp. Return a table with one row per day, one column per city, and 0 where a value is missing.
--- hints
pivot_table takes index, columns and values.
fill_value=0 fills the holes.
The result may keep city as the name of the columns. That is fine.
--- sol
import pandas as pd
def wide(df):
    return df.pivot_table(index="day", columns="city", values="temp", fill_value=0)
--- setup
import pandas as pd
_d = pd.DataFrame({"day": [1, 1, 2], "city": ["Rome", "Oslo", "Rome"], "temp": [20, 5, 22]})
--- tests
wide(_d).loc[1, "Oslo"] == 5 and wide(_d).loc[2, "Rome"] == 22 ## values in place
wide(_d).loc[2, "Oslo"] == 0 ## hole filled
wide(_d).shape == (2, 2) ## days by cities

=== d-tidy | data | 2 | reshape | From wide to long
Write «tidy(df)». The table has a column name and one column per year. Return columns name, year (as a whole number) and value, without missing values, sorted by name and year, with a fresh index.
--- hints
melt turns columns into rows.
df.melt(id_vars="name", var_name="year", value_name="value")
Then dropna, astype for year, sort, reset the index.
--- sol
import pandas as pd
def tidy(df):
    d = df.melt(id_vars="name", var_name="year", value_name="value").dropna(subset=["value"])
    return d.astype({"year": int}).sort_values(["name", "year"]).reset_index(drop=True)
--- setup
import pandas as pd
_d = pd.DataFrame({"name": ["Leo", "Ana"], "2025": [1.0, 2.0], "2026": [None, 3.0]})
--- tests
tidy(_d)["name"].tolist() == ["Ana", "Ana", "Leo"] ## sorted, no gaps
tidy(_d)["year"].tolist() == [2025, 2026, 2025] ## years are numbers
list(tidy(_d).columns) == ["name", "year", "value"] ## right columns

=== d-month | data | 2 | dates-data | Sales per month, no month skipped
Write «monthly(df)» for columns date (text) and sales. Return a Series with one total per month, indexed by text such as "2026-01". Months without sales between the first and last must show 0.
--- hints
Make real dates with pd.to_datetime and set them as the index.
resample("MS").sum() creates every month in between.
Change the index with .index.strftime("%Y-%m").
--- sol
import pandas as pd
def monthly(df):
    s = df.set_index(pd.to_datetime(df["date"]))["sales"].resample("MS").sum()
    s.index = s.index.strftime("%Y-%m")
    return s
--- setup
import pandas as pd
_d = pd.DataFrame({"date": ["2026-01-03", "2026-03-02", "2026-01-20"], "sales": [5, 7, 1]})
--- tests
monthly(_d).to_dict() == {"2026-01": 6, "2026-02": 0, "2026-03": 7} ## February shows 0

=== d-asof | data | 3 | merge-deep | The price at that moment
Write «priced(sales, prices)». sales has item and time, prices has item, time and price. Add to each sale the latest price known at or before its time. Return the prices as a list in the order of the sales, with None when no price was known yet.
--- hints
An ordinary merge needs equal times. You want the last earlier one.
pd.merge_asof needs both tables sorted by time, and by="item".
Keep the original order: reset_index first, sort back at the end. Turn NaN into None.
--- sol
import pandas as pd
def priced(sales, prices):
    s = sales.reset_index(drop=True).reset_index()
    m = pd.merge_asof(s.sort_values("time"), prices.sort_values("time"), on="time", by="item").sort_values("index")
    return [None if pd.isna(p) else p for p in m["price"]]
--- setup
import pandas as pd
_t = pd.to_datetime
_s = pd.DataFrame({"item": ["mug", "lamp", "mug"], "time": _t(["2026-03-10", "2026-01-01", "2026-02-01"])})
_p = pd.DataFrame({"item": ["mug", "mug", "lamp"], "time": _t(["2026-01-01", "2026-03-01", "2026-02-01"]), "price": [10.0, 12.0, 30.0]})
--- tests
priced(_s, _p) == [12.0, None, 10.0] ## last known price for each

=== d-outlier | data | 2 | outliers | Flag the outliers
Write «outliers(x)» for a list of numbers. Return the values below Q1 - 1.5 × IQR or above Q3 + 1.5 × IQR, in their original order.
--- hints
np.percentile(x, [25, 75]) gives Q1 and Q3.
IQR is the difference between them.
Keep the values outside the two fences.
--- sol
import numpy as np
def outliers(x):
    q1, q3 = np.percentile(x, [25, 75])
    lo, hi = q1 - 1.5*(q3 - q1), q3 + 1.5*(q3 - q1)
    return [v for v in x if v < lo or v > hi]
--- tests
outliers([10, 12, 11, 13, 12, 95, -40, 11]) == [95, -40] ## both sides, in order
outliers([1, 2, 3, 4]) == [] ## nothing strange

=== d-boot | data | 2 | bootstrap | A range for any number
Write «interval(x, stat, n=2000, seed=0)». Draw n samples of the same size with replacement, apply stat to each, and return the 2.5 and 97.5 percentiles as a tuple. Use np.random.default_rng(seed).
--- hints
rng.choice(x, len(x)) draws with replacement.
Collect stat(sample) for every sample in a list.
np.percentile(values, [2.5, 97.5])
--- sol
import numpy as np
def interval(x, stat, n=2000, seed=0):
    rng = np.random.default_rng(seed)
    v = [stat(rng.choice(x, len(x))) for _ in range(n)]
    lo, hi = np.percentile(v, [2.5, 97.5])
    return lo, hi
--- setup
import numpy as np
_x = np.random.default_rng(1).normal(50, 10, 200)
_i = interval(_x, np.mean)
--- tests
_i[0] < _x.mean() < _i[1] ## the estimate is inside
2.2 < _i[1] - _i[0] < 3.4 ## close to the known width
interval(np.array([7., 7, 7]), np.median) == (7, 7) ## no spread, no width

=== d-ab | data | 2 | abtest | Is B better?
Write «test(a_n, a_yes, b_n, b_yes)». Return (lift, z): the difference of the two shares (b minus a) and the z value with the pooled share, both rounded to 3 places.
--- hints
The pooled share is all yes divided by all people.
Standard error: sqrt(p * (1 - p) * (1/a_n + 1/b_n))
z = lift / standard error
--- sol
def test(a_n, a_yes, b_n, b_yes):
    lift = b_yes/b_n - a_yes/a_n
    p = (a_yes + b_yes)/(a_n + b_n)
    se = (p*(1 - p)*(1/a_n + 1/b_n))**.5
    return round(lift, 3), round(lift/se, 3)
--- tests
test(1000, 100, 1000, 130) == (0.03, 2.103) ## a clear lift
test(1000, 100, 1000, 100) == (0.0, 0.0) ## no difference
test(500, 60, 1000, 100)[1] < 0 ## worse gives a minus

=== d-bayes | data | 1 | probability | What does a positive test mean?
Write «chance(prior, catch, false_alarm)». Return the probability of being ill after a positive test, rounded to 3 places. catch is the share of ill people who test positive. false_alarm is the share of healthy people who do.
--- hints
Imagine 1,000 people and count.
Positive tests come from two groups: ill people caught, and healthy people with a false alarm.
prior * catch / (prior * catch + (1 - prior) * false_alarm)
--- sol
def chance(prior, catch, false_alarm):
    hit = prior * catch
    return round(hit / (hit + (1 - prior) * false_alarm), 3)
--- tests
chance(.01, .9, .05) == 0.154 ## rare illness
chance(.5, .9, .1) == 0.9 ## common illness
chance(.01, 1, 0) == 1.0 ## a perfect test

=== d-weighted | data | 1 | descriptive | Weighted average
Write «gpa(rows)» for a list of (grade, credits). Return the average weighted by credits, rounded to 2 places, and 0.0 for an empty list.
--- hints
A course with 6 credits counts twice as much as one with 3.
Sum of grade × credits, divided by the sum of credits.
Guard against dividing by zero.
--- sol
def gpa(rows):
    c = sum(k for _, k in rows)
    return round(sum(g*k for g, k in rows)/c, 2) if c else 0.0
--- tests
gpa([(4.0, 3), (3.0, 6)]) == 3.33 ## weights count
gpa([]) == 0.0 ## empty list

=== c-clean | data | 1 | cleaning | Clean a money column
Write «clean_money(values)». Turn strings such as "$1,200.50", " 300 " and "N/A" into floats. Anything that is not a number becomes None.
--- hints
Handle one value first, in a small helper.
Remove the dollar sign, commas and spaces before converting.
try float(...), and return None on ValueError. Convert the value to str first in case it is None.
--- sol
def clean_money(values):
    def one(v):
        s = str(v).replace("$", "").replace(",", "").strip()
        try:
            return float(s)
        except ValueError:
            return None
    return [one(v) for v in values]
--- tests
clean_money(["$1,200.50"]) == [1200.5] ## removes symbols
clean_money([" 300 ", "N/A"]) == [300.0, None] ## handles spaces and text
clean_money([None, "", 7]) == [None, None, 7.0] ## handles missing values and numbers

=== c-groupby | data | 1 | pandas-core | Revenue by city
You get a DataFrame with columns city, amount and status. Write revenue(df) returning a DataFrame with columns city and revenue. Count paid rows only, largest revenue first, with a fresh index.
--- hints
Three steps: filter, group, sort.
Named aggregation gives you the column name: .agg(revenue=("amount", "sum")).
Finish with .sort_values("revenue", ascending=False).reset_index(drop=True).
--- sol
import pandas as pd

def revenue(df):
    return (df[df["status"] == "paid"]
            .groupby("city", as_index=False)
            .agg(revenue=("amount", "sum"))
            .sort_values("revenue", ascending=False)
            .reset_index(drop=True))
--- setup
import pandas as pd
_d = pd.DataFrame({"city":["A","B","A","B"],"amount":[10,50,20,99],"status":["paid","paid","paid","refund"]})
--- tests
list(revenue(_d).columns) == ["city", "revenue"] ## has the right columns
revenue(_d)["revenue"].tolist() == [50, 30] ## counts paid rows only, largest first
revenue(_d).index.tolist() == [0, 1] ## has a fresh index
len(_d) == 4 ## leaves the input unchanged

=== c-standardise | data | 1 | numpy | Standardise without leaking
Write «scale(train, test)» for two NumPy matrices. Return both, standardised with the mean and std of train only. A column with zero spread should become zeros, not NaN.
--- hints
Which table are you allowed to learn from?
You want one mean per column, so which axis?
Replace a std of 0 with 1 before dividing: np.where(s == 0, 1, s).
--- sol
import numpy as np

def scale(train, test):
    m = train.mean(axis=0)
    s = train.std(axis=0)
    s = np.where(s == 0, 1, s)
    return (train - m) / s, (test - m) / s
--- setup
import numpy as np
_a = np.array([[0., 5.], [2., 5.]]); _b = np.array([[4., 6.]])
--- tests
np.allclose(scale(_a, _b)[0], [[-1, 0], [1, 0]]) ## scales the training data
np.allclose(scale(_a, _b)[1], [[3, 1]]) ## uses training values on the test data
not np.isnan(scale(_a, _b)[0]).any() ## handles a constant column
`);
