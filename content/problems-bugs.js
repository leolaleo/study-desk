/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== x-loop | bug | 1 | py-loops | The loop that skips
This should remove all negative numbers. It misses some. Find out why and fix it.
--- start
def positives(nums):
    nums = nums[:]
    for n in nums:
        if n < 0:
            nums.remove(n)
    return nums
--- hints
Try it with [-1, -2, 3].
What happens to the positions when you remove something during a loop?
Build a new list with the numbers you want to keep.
--- sol
def positives(nums):
    return [n for n in nums if n >= 0]
--- tests
positives([-1, -2, 3]) == [3] ## neighbours are both removed
positives([0, -5, 2, -5]) == [0, 2] ## keeps zero and the order

=== x-float | bug | 1 | py-numbers | Three times ten cents
This check says that 0.1 + 0.2 + 0.3 is not 0.6. Fix it for amounts that are equal to within a tiny margin.
--- start
def adds_up(parts, total):
    return sum(parts) == total
--- hints
Print sum([0.1, 0.2, 0.3]).
Decimals are stored in binary and are slightly off.
Use math.isclose, with abs_tol for values near zero.
--- sol
import math
def adds_up(parts, total):
    return math.isclose(sum(parts), total, abs_tol=1e-9)
--- tests
adds_up([.1, .2, .3], .6) ## tiny errors do not matter
not adds_up([.1, .2], .31) ## real differences still count
adds_up([.1, .2, -.3], 0) ## works near zero

=== x-scale | bug | 2 | scaling | Scaling that peeks
This prepares data for a fair test, but the test rows have influenced the training rows. Fix it, and keep the return order.
--- start
import numpy as np
def prepare(X, n_train):
    X = (X - X.mean(0)) / X.std(0)
    return X[:n_train], X[n_train:]
--- hints
Which rows are used for the mean?
Split first.
Use the mean and spread of the training rows for both parts.
--- sol
import numpy as np
def prepare(X, n_train):
    a, b = X[:n_train], X[n_train:]
    m, s = a.mean(0), a.std(0)
    return (a - m)/s, (b - m)/s
--- setup
import numpy as np
_X = np.array([[0.], [2.], [100.]])
--- tests
prepare(_X, 2)[0].ravel().tolist() == [-1, 1] ## training part has mean 0 and spread 1
prepare(_X, 2)[1].ravel().tolist() == [99] ## the test part uses the same scale

=== x-softmax | bug | 2 | neuron | Rows or columns?
This softmax should turn each row into shares that add to 1. It returns the wrong numbers for a batch. Fix it.
--- start
import numpy as np
def softmax(Z):
    e = np.exp(Z - Z.max())
    return e / e.sum(axis=0)
--- hints
Print the row sums.
axis=0 adds down the columns.
Use axis=1 with keepdims=True, for the maximum as well.
--- sol
import numpy as np
def softmax(Z):
    e = np.exp(Z - Z.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)
--- setup
import numpy as np
--- tests
np.allclose(softmax(np.array([[1., 2, 3], [5, 5, 5]])).sum(1), 1) ## each row adds to 1
np.allclose(softmax(np.array([[0., 0], [1000, 1000]])), .5) ## rows do not disturb each other

=== x-merge | bug | 2 | merge-deep | Too much revenue
The total is too high, because some customers appear twice in the customer table. Fix the function so that each order counts once.
--- start
import pandas as pd
def revenue(orders, customers):
    m = orders.merge(customers, on="cust", how="left")
    return int(m["amount"].sum())
--- hints
Compare the number of rows before and after the merge.
The key must be unique on the right side.
customers.drop_duplicates("cust") before the merge.
--- sol
import pandas as pd
def revenue(orders, customers):
    m = orders.merge(customers.drop_duplicates("cust"), on="cust", how="left", validate="many_to_one")
    return int(m["amount"].sum())
--- setup
import pandas as pd
_o = pd.DataFrame({"cust": [1, 2, 9], "amount": [10, 20, 5]}); _c = pd.DataFrame({"cust": [1, 1, 2], "city": ["A", "A", "B"]})
--- tests
revenue(_o, _c) == 35 ## each order once, unknown customers too

=== x-metric | bug | 2 | imbalance | 99 percent accurate
This report hides that the model never finds a single fraud. Change it to return (precision, recall) for class 1, with 0.0 when a value cannot be computed.
--- start
def report(truth, pred):
    return sum(t == p for t, p in zip(truth, pred)) / len(truth)
--- hints
With 1 fraud in 100, always saying "no" is right 99 times.
Count hits, false alarms and misses.
Guard both divisions.
--- sol
def report(truth, pred):
    tp = sum(t == 1 and p == 1 for t, p in zip(truth, pred))
    said, real = sum(pred), sum(truth)
    return (tp/said if said else 0.0, tp/real if real else 0.0)
--- tests
report([0]*99 + [1], [0]*100) == (0.0, 0.0) ## the lazy model is exposed
report([1, 1, 0, 0], [1, 0, 1, 0]) == (0.5, 0.5) ## counts both kinds of mistake

=== x-gd | bug | 2 | gradients | Walking uphill
This should find the x with the smallest (x - 4)². It runs away. Fix it.
--- start
def minimise(x=0.0, lr=0.1, steps=200):
    for _ in range(steps):
        slope = 2 * (x - 4)
        x = x + lr * slope
    return x
--- hints
Print x for the first five steps.
The slope points uphill.
Subtract it.
--- sol
def minimise(x=0.0, lr=0.1, steps=200):
    for _ in range(steps):
        slope = 2 * (x - 4)
        x = x - lr * slope
    return x
--- tests
abs(minimise() - 4) < 1e-6 ## finds the bottom
abs(minimise(100.0) - 4) < 1e-6 ## from the other side too

=== x-null | bug | 2 | sql-null | The missing customers
The task was: names of customers whose email does not end in 'site.org', including those with no email at all, in order of name. This query loses the people without an email. Fix it.
--- start
SELECT name
FROM customers
WHERE email NOT LIKE '%site.org'
ORDER BY name;
--- hints
What does NULL NOT LIKE '...' give?
Neither true nor false, so the row is dropped.
Add OR email IS NULL, or use COALESCE(email, '').
--- sol
SELECT name
FROM customers
WHERE email NOT LIKE '%site.org' OR email IS NULL
ORDER BY name;

=== x-leftjoin | bug | 2 | sql-joins | The LEFT JOIN that forgot people
The task was: every customer's name and the number of their refunds as refunds, with 0 for most, ordered by name. This query shows only a few people. Fix it.
--- start
SELECT c.name, COUNT(*) AS refunds
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.status = 'refund'
GROUP BY c.customer_id, c.name
ORDER BY c.name;
--- hints
A WHERE on the right table throws out the rows without a match.
Move the condition into ON.
COUNT(*) counts the empty row as well. Count a column of orders instead.
--- sol
SELECT c.name, COUNT(o.order_id) AS refunds
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status = 'refund'
GROUP BY c.customer_id, c.name
ORDER BY c.name;

=== x-int | bug | 1 | sql-advanced | A share of zero
The task was: the percent of all orders that were refunded, as pct, rounded to 1 place. It shows 0. Fix it.
--- start
SELECT ROUND(SUM(status = 'refund') / COUNT(*) * 100, 1) AS pct
FROM orders;
--- hints
Run the parts on their own: what is 5 / 40 here?
Whole number divided by whole number gives a whole number.
Multiply by 100.0 before dividing.
--- sol
SELECT ROUND(100.0 * SUM(status = 'refund') / COUNT(*), 1) AS pct
FROM orders;

=== x-late | bug | 3 | py-scope | Three functions, one number
This should return three functions that multiply by 1, 2 and 3. All of them multiply by 3. Fix it.
--- start
def makers():
    out = []
    for k in (1, 2, 3):
        out.append(lambda x: x * k)
    return out
--- hints
When does the lambda look up k?
When it is called, and by then the loop has finished.
Freeze the value with a default: lambda x, k=k: x * k
--- sol
def makers():
    return [lambda x, k=k: x * k for k in (1, 2, 3)]
--- tests
[f(10) for f in makers()] == [10, 20, 30] ## each keeps its own number

=== x-causal | bug | 3 | attention | The model that sees the future
This mask should stop each word from looking at later words. After training the text it writes is nonsense, although the loss was tiny. Fix the mask. Rows are the words that look, columns are the words looked at.
--- start
import numpy as np
def weights(scores):
    n = len(scores)
    s = np.where(np.tril(np.ones((n, n)), k=-1) == 1, -np.inf, scores)
    e = np.exp(s - s.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)
--- hints
Print the weights for a 3 by 3 matrix of zeros.
Word 0 should see only itself. What does it see now?
Later words are above the diagonal: np.triu(..., k=1).
--- sol
import numpy as np
def weights(scores):
    n = len(scores)
    s = np.where(np.triu(np.ones((n, n)), k=1) == 1, -np.inf, scores)
    e = np.exp(s - s.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)
--- setup
import numpy as np
--- tests
np.allclose(weights(np.zeros((3, 3))), [[1, 0, 0], [.5, .5, 0], [1/3, 1/3, 1/3]]) ## each word sees itself and earlier ones

=== b-default | bug | 1 | py-types | The list that remembers
An assistant wrote this. Calling it twice gives surprising results. Find the bug and fix it without changing how it is called.
--- start
def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags
--- hints
Call it twice and print both results.
When is the default list created?
Use tags=None and build the list inside the function.
--- sol
def add_tag(tag, tags=None):
    tags = [] if tags is None else tags
    tags.append(tag)
    return tags
--- tests
add_tag("a") == ["a"] and add_tag("b") == ["b"] ## separate calls stay separate
add_tag("x", ["y"]) == ["y", "x"] ## a passed list still works

=== b-leak | bug | 2 | timeseries | The feature that sees today
This feature should be the average of the previous 3 days, for predicting today. The model scored far too well. Fix the leak.
--- start
import pandas as pd

def add_feature(df):
    df = df.sort_values("day").copy()
    df["avg3"] = df["sales"].rolling(3).mean()
    return df
--- hints
For day 4, which days should be averaged?
Right now day 4 uses days 2, 3 and 4.
Shift the sales by one before rolling.
--- sol
import pandas as pd

def add_feature(df):
    df = df.sort_values("day").copy()
    df["avg3"] = df["sales"].shift(1).rolling(3).mean()
    return df
--- setup
import pandas as pd
_s = pd.DataFrame({"day":[1,2,3,4,5],"sales":[10,20,30,1000,50]})
--- tests
add_feature(_s)["avg3"].iloc[3] == 20 ## day 4 uses days 1 to 3
add_feature(_s)["avg3"].isna().sum() == 3 ## first three days have no value

=== b-ratio | bug | 1 | dashboards | The margin that lies
This reports overall margin, but the number is wrong. Fix it and return a value rounded to 3 places.
--- start
def overall_margin(rows):
    # rows: list of (sales, profit)
    return round(sum(p / s for s, p in rows) / len(rows), 3)
--- hints
Try one huge store and one tiny store.
An average of ratios ignores size.
Total profit divided by total sales.
--- sol
def overall_margin(rows):
    return round(sum(p for s, p in rows) / sum(s for s, p in rows), 3)
--- tests
overall_margin([(1000, 100), (10, 9)]) == 0.108 ## weights stores by size
overall_margin([(100, 20)]) == 0.2 ## works for one store

=== b-split | bug | 2 | cv-tuning | The patient in both sets
Rows belong to patients and one patient has several rows. This split puts the same patient in train and test. Fix it so that no patient is in both. About a third of patients should be in test.
--- start
import random

def split(rows, seed=0):
    # rows: list of (patient_id, value)
    rows = rows[:]
    random.Random(seed).shuffle(rows)
    cut = len(rows) // 3
    return rows[cut:], rows[:cut]      # train, test
--- hints
What should be shuffled: rows or patients?
Get the unique patient ids, shuffle those, pick a third.
Then filter the rows by whether their patient is in the test group.
--- sol
import random

def split(rows, seed=0):
    ids = sorted({p for p, _ in rows})
    random.Random(seed).shuffle(ids)
    test = set(ids[:len(ids) // 3])
    return [r for r in rows if r[0] not in test], [r for r in rows if r[0] in test]
--- setup
_rows = [(p, v) for p in range(9) for v in range(4)]
--- tests
not ({p for p, _ in split(_rows)[0]} & {p for p, _ in split(_rows)[1]}) ## no patient is in both
len(split(_rows)[0]) + len(split(_rows)[1]) == 36 ## no rows are lost
len({p for p, _ in split(_rows)[1]}) == 3 ## a third of patients are in test

=== s-fanout | bug | 3 | sql-joins | Revenue counted twice
The task was: total paid revenue, as revenue, from orders that contain at least one Tech product. This attempt counts some orders twice and forgets the Tech rule. Fix both.
--- start
SELECT SUM(o.amount) AS revenue
FROM orders o
JOIN order_items i ON i.order_id = o.order_id
WHERE o.status = 'paid';
--- hints
Order 101 has two items. How many rows does it give after the join?
You only need to know whether a Tech item exists.
Use WHERE order_id IN (SELECT ...) or EXISTS in place of a join.
--- sol
SELECT SUM(o.amount) AS revenue
FROM orders o
WHERE o.status = 'paid'
  AND o.order_id IN (
    SELECT i.order_id
    FROM order_items i
    JOIN products p ON p.product_id = i.product_id
    WHERE p.category = 'Tech');
`);
