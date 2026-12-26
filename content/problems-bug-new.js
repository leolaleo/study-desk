/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== z-copy | bug | 1 | py-copying | The twin list
«plan(week)» should return a new plan in which day 0 is "free". But the old plan changes as well. Repair it.
--- hints
b = a gives the same list a second name.
You need a copy.
list(week) or week[:] makes one.
--- start
def plan(week):
    new = week
    new[0] = "free"
    return new
--- sol
def plan(week):
    new = list(week)
    new[0] = "free"
    return new
--- tests
plan(["work", "sport"]) == ["free", "sport"] ## right result
(lambda w: (plan(w), w)[1])(["work"]) == ["work"] ## the old plan stays

=== z-indent | bug | 1 | py-indent | Home too early
«total(nums)» should add up all numbers. It only returns the first one. Repair it.
--- hints
When does the function end?
return ends it at once.
How far in does the line stand?
--- start
def total(nums):
    s = 0
    for n in nums:
        s += n
        return s
--- sol
def total(nums):
    s = 0
    for n in nums:
        s += n
    return s
--- tests
total([1, 2, 3]) == 6 ## all three
total([]) == 0 ## no numbers

=== z-elif | bug | 1 | py-flow | Everybody gets a C
«grade(p)» should give "A" from 90, "B" from 80, "C" from 70 and otherwise "D". Whoever has 95 gets a "C". Repair it.
--- hints
Which questions does 95 answer with yes?
All three run, one after the other.
elif only asks if the one before said no.
--- start
def grade(p):
    g = "D"
    if p >= 90:
        g = "A"
    if p >= 80:
        g = "B"
    if p >= 70:
        g = "C"
    return g
--- sol
def grade(p):
    if p >= 90:
        return "A"
    if p >= 80:
        return "B"
    if p >= 70:
        return "C"
    return "D"
--- tests
grade(95) == "A" ## the best mark
grade(80) == "B" ## exactly at the border
grade(12) == "D" ## none fits

=== z-round | bug | 1 | py-numbers | The missing cent
«cents(euros)» should turn 19.99 into 1999. It gives 1998. Repair it.
--- hints
What is 19.99 * 100 really? Print it.
int cuts off everything behind the point.
round goes to the nearest whole number.
--- start
def cents(euros):
    return int(euros * 100)
--- sol
def cents(euros):
    return round(euros * 100)
--- tests
cents(19.99) == 1999 ## no cent is lost
cents(0.29) == 29 ## another one of these
cents(5) == 500 ## whole euros

=== z-while | bug | 1 | py-while | The loop that never ends
«halves(n)» should count how often you can halve n until it is 1 or less. It runs forever for n = 5. Repair it.
--- hints
What happens to n: 5, 2.5, 1.25, 0.625?
Is it ever exactly 1?
Ask with > and not with !=.
--- start
def halves(n):
    count = 0
    while n != 1:
        n = n / 2
        count += 1
    return count
--- sol
def halves(n):
    count = 0
    while n > 1:
        n = n / 2
        count += 1
    return count
--- tests
halves(8) == 3 ## 4, 2, 1
halves(5) == 3 ## 2.5, 1.25, 0.625
halves(1) == 0 ## nothing to do

=== z-key | bug | 1 | py-dicts | The unknown guest
«age_of(book, name)» crashes with a KeyError if the name is not in the book. It should return None then. Repair it.
--- hints
Square brackets want the key to be there.
There is a softer question.
book.get(name)
--- start
def age_of(book, name):
    return book[name]
--- sol
def age_of(book, name):
    return book.get(name)
--- tests
age_of({"Ana": 30}, "Ana") == 30 ## there
age_of({"Ana": 30}, "Leo") is None ## not there

=== z-order | bug | 2 | py-sort | Sorted by the wrong thing
«ranking(people)» gets (name, points) and should put the most points first, in a draw the alphabet. It sorts names backwards in a draw. Repair it.
--- hints
reverse=True turns everything around, the names too.
Turn only the points around.
A minus in front of a number does that.
--- start
def ranking(people):
    return sorted(people, key=lambda p: (p[1], p[0]), reverse=True)
--- sol
def ranking(people):
    return sorted(people, key=lambda p: (-p[1], p[0]))
--- tests
ranking([("Leo", 5), ("Ana", 5), ("Mei", 9)]) == [("Mei", 9), ("Ana", 5), ("Leo", 5)] ## Ana before Leo
ranking([]) == [] ## nobody

=== z-divide | bug | 1 | py-try | Nobody has voted yet
«share(yes, all_votes)» should be a percentage, rounded to whole numbers. On an empty evening it crashes. Return 0 then. Repair it.
--- hints
What happens with 0 votes?
You cannot divide by zero.
Ask before you divide.
--- start
def share(yes, all_votes):
    return round(100 * yes / all_votes)
--- sol
def share(yes, all_votes):
    if all_votes == 0:
        return 0
    return round(100 * yes / all_votes)
--- tests
share(1, 4) == 25 ## a quarter
share(0, 0) == 0 ## no votes
share(3, 3) == 100 ## all

=== z-nan | bug | 2 | missing | Is it empty or not?
«empty(v)» should be True for a missing number (NaN). It always says False. Repair it.
--- hints
NaN is equal to nothing, not even itself.
There is a question of its own for it.
math.isnan(v)
--- start
def empty(v):
    return v == float("nan")
--- sol
import math
def empty(v):
    return math.isnan(v)
--- tests
empty(float("nan")) ## it is missing
not empty(0.0) ## zero is a number
not empty(3.5) ## an ordinary one

=== z-concat | bug | 2 | pandas-core | Two times the same row number
«both(a, b)» puts two tables under each other. After that «both(a, b).loc[0]» gives two rows. Repair it.
--- hints
Each table brings its own row numbers.
Both begin at 0.
ignore_index=True numbers everything again.
--- start
import pandas as pd
def both(a, b):
    return pd.concat([a, b])
--- sol
import pandas as pd
def both(a, b):
    return pd.concat([a, b], ignore_index=True)
--- setup
A = pd.DataFrame({"x": [1, 2]})
B = pd.DataFrame({"x": [3]})
--- tests
both(A, B).loc[0, "x"] == 1 ## one row for each number
both(A, B).index.tolist() == [0, 1, 2] ## numbered through

=== z-refit | bug | 2 | scaling | A new ruler for the test
«prepare(train, test)» scales both lists to average 0 and spread 1. But the test is measured with a ruler of its own. Repair it.
--- hints
Where do average and spread come from?
Only from the training.
Use the same two numbers twice.
--- start
import numpy as np
def prepare(train, test):
    a, b = np.array(train, float), np.array(test, float)
    return (a - a.mean()) / a.std(), (b - b.mean()) / b.std()
--- sol
import numpy as np
def prepare(train, test):
    a, b = np.array(train, float), np.array(test, float)
    m, s = a.mean(), a.std()
    return (a - m) / s, (b - m) / s
--- tests
prepare([0, 2], [4, 6])[1].tolist() == [3.0, 5.0] ## far above the training
prepare([0, 2], [4, 6])[0].tolist() == [-1.0, 1.0] ## the training as before

=== z-target | bug | 2 | leakage | The answer in the question
«features(df)» should choose the columns for a model that guesses whether someone will cancel. The column cancel_date is only filled in after someone has cancelled. Repair it: leave out cancelled and cancel_date.
--- hints
Which column do you only know afterwards?
Would you have it on the day of the guess?
Two columns have to go.
--- start
def features(df):
    return df.drop(columns=["cancelled"])
--- sol
def features(df):
    return df.drop(columns=["cancelled", "cancel_date"])
--- setup
import pandas as pd
D = pd.DataFrame({"age": [30], "months": [5], "cancelled": [1], "cancel_date": ["2026-05-01"]})
--- tests
features(D).columns.tolist() == ["age", "months"] ## only what you know beforehand

=== z-argmax | bug | 1 | multiclass | The best or its place?
«label(p, names)» should return the name of the class with the highest chance. It crashes. Repair it.
--- hints
max gives the highest chance itself, such as 0.7.
You need the place of it.
p.index(max(p))
--- start
def label(p, names):
    return names[max(p)]
--- sol
def label(p, names):
    return names[p.index(max(p))]
--- tests
label([.1, .7, .2], ["cat", "dog", "bird"]) == "dog" ## the second one
label([1.0], ["yes"]) == "yes" ## only one

=== z-prompt | bug | 2 | hallucination | The clever answer without a source
«build(question, pieces)» makes a prompt. The model invents things when nothing was found. Repair it: if «pieces» is empty, return None, so that the program can say "I do not know". Otherwise the pieces, numbered from 1, one on each line, then the question.
--- hints
What does the prompt look like without pieces?
Check first.
enumerate(pieces, 1) counts from 1.
--- start
def build(question, pieces):
    text = "\n".join(pieces)
    return text + "\n" + question
--- sol
def build(question, pieces):
    if not pieces:
        return None
    text = "\n".join(f"[{i}] {p}" for i, p in enumerate(pieces, 1))
    return text + "\n" + question
--- tests
build("Price?", ["It costs 5."]) == "[1] It costs 5.\nPrice?" ## numbered
build("Price?", []) is None ## nothing found

=== z-groupsql | bug | 1 | sql-group | Which name is that?
The task: for each city the number of customers as n, sorted by city. The query shows only one row. Repair it.
--- hints
How many piles are there without GROUP BY?
One for everything.
Tell SQL for what you want a pile.
--- start
SELECT city, COUNT(*) AS n
FROM customers
ORDER BY city;
--- sol
SELECT city, COUNT(*) AS n
FROM customers
GROUP BY city
ORDER BY city;

=== z-wherehaving | bug | 2 | sql-group | The filter at the wrong place
The task: cities whose customers are on average older than 35, with the average as avg_age rounded to 1 place, sorted by city. The query first throws out everybody under 35. Repair it.
--- hints
Is it about one person or about the pile?
WHERE looks at single rows.
HAVING looks at finished piles.
--- start
SELECT city, ROUND(AVG(age), 1) AS avg_age
FROM customers
WHERE age > 35
GROUP BY city
ORDER BY city;
--- sol
SELECT city, ROUND(AVG(age), 1) AS avg_age
FROM customers
GROUP BY city
HAVING AVG(age) > 35
ORDER BY city;

=== z-orbracket | bug | 2 | sql-filter | AND before OR
The task: products that cost less than 30 and are from Home or Tech, name and category, sorted by name. The query also shows expensive things. Repair it.
--- hints
AND is worked out before OR, like times before plus.
Put brackets around what belongs together.
Or use IN.
--- start
SELECT name, category
FROM products
WHERE category = 'Tech' OR category = 'Home' AND price < 30
ORDER BY name;
--- sol
SELECT name, category
FROM products
WHERE category IN ('Tech', 'Home') AND price < 30
ORDER BY name;

=== z-sumjoin | bug | 3 | sql-joins | Money that multiplies
The task: the total amount of all orders of Ana, as total. The query joins the items as well and counts orders with several items twice. Repair it.
--- hints
How many rows does an order with two items have after the join?
You do not need the items at all.
Leave out the table that you do not use.
--- start
SELECT SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items i ON i.order_id = o.order_id
WHERE c.name = 'Ana';
--- sol
SELECT SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
WHERE c.name = 'Ana';

=== g-uint | bug | 2 | vi-bright | Black holes in the clouds
«brighter(p, d)» should add d to the pixels and keep them between 0 and 255. Bright pixels turn dark. Repair it.
--- hints
Which type has p?
uint8 begins at 0 again after 255.
Change the type before adding.
--- start
import numpy as np

def brighter(p, d):
    q = p + np.uint8(d)
    return np.clip(q, 0, 255).astype(np.uint8)
--- sol
import numpy as np

def brighter(p, d):
    q = p.astype(int) + d
    return np.clip(q, 0, 255).astype(np.uint8)
--- setup
import numpy as np
P = np.array([10, 200, 250], dtype=np.uint8)
--- tests
brighter(P, 40).tolist() == [50, 240, 255] ## no black holes
brighter(P, -50).tolist() == [0, 150, 200] ## darker works too

=== g-axis | bug | 1 | ma-tensor | The wrong average
«per_word(x)» gets numbers of shape (sentences, words). It should give the average of each sentence. Repair it.
--- hints
How long should the answer be?
axis=0 adds down, over the sentences.
The axis you name disappears.
--- start
def per_word(x):
    return x.mean(axis=0)
--- sol
def per_word(x):
    return x.mean(axis=1)
--- setup
import numpy as np
X = np.array([[1, 2, 3], [4, 5, 9]])
--- tests
per_word(X).tolist() == [2, 6] ## one number for each sentence
per_word(X).shape == (2,) ## two sentences

=== g-bracket | bug | 1 | r-seq | One too early
«pairs(a)» should give all neighbours as pairs: [1, 2, 3] becomes [(1, 2), (2, 3)]. It stops with an error. Repair it.
--- hints
What is a[i + 1] at the last place?
The last pair begins at the last place but one.
So range must end earlier.
--- start
def pairs(a):
    return [(a[i], a[i + 1]) for i in range(len(a))]
--- sol
def pairs(a):
    return [(a[i], a[i + 1]) for i in range(len(a) - 1)]
--- tests
pairs([1, 2, 3]) == [(1, 2), (2, 3)] ## two pairs
pairs([5]) == [] ## one alone has no neighbour

=== g-swap | bug | 2 | vi-shapes | x and y
«paint(pic, x, y)» should set the pixel at column x and row y to 1. For wide pictures it stops with an error. Repair it.
--- hints
What comes first in NumPy, the row or the column?
y is the row.
So the brackets must be [y, x].
--- start
def paint(pic, x, y):
    out = pic.copy()
    out[x, y] = 1
    return out
--- sol
def paint(pic, x, y):
    out = pic.copy()
    out[y, x] = 1
    return out
--- setup
import numpy as np
Z = np.zeros((2, 4), int)
--- tests
paint(Z, 3, 1).tolist() == [[0, 0, 0, 0], [0, 0, 0, 1]] ## column 3, row 1
Z.sum() == 0 ## the original stays

=== g-logzero | bug | 2 | ma-log2 | Minus endless
«loss(p)» gets the chances a model gave to the right answers and returns the average of -log(p). For a chance of 0 it stops or becomes endless. Keep every p between 1e-12 and 1. Repair it.
--- hints
np.log(0) is minus endless.
np.clip holds values between two limits.
Clip first, then take the log.
--- start
import numpy as np

def loss(p):
    return float(-np.log(np.array(p)).mean())
--- sol
import numpy as np

def loss(p):
    p = np.clip(np.array(p, float), 1e-12, 1)
    return float(-np.log(p).mean())
--- tests
loss([1, 1]) == 0 ## all sure and right
round(loss([0]), 2) == 27.63 ## very wrong, but a number
round(loss([0.5, 0.5]), 4) == 0.6931 ## fifty-fifty

=== g-samekey | bug | 2 | r-join | More rows than orders
«with_city(orders, people)» should add the city to every order. If a person is twice in «people», orders appear twice. Keep the first row of each id. Repair it.
--- hints
Which table has doubles?
drop_duplicates keeps the first one.
Clean before you merge.
--- start
def with_city(orders, people):
    return orders.merge(people, on="id", how="left")
--- sol
def with_city(orders, people):
    once = people.drop_duplicates("id")
    return orders.merge(once, on="id", how="left")
--- setup
import pandas as pd
O = pd.DataFrame({"id": [1, 1, 2, 9], "eur": [5, 6, 7, 8]})
Q = pd.DataFrame({"id": [1, 1, 2], "city": ["Rome", "Roma", "Oslo"]})
--- tests
len(with_city(O, Q)) == 4 ## as many rows as before
with_city(O, Q)["city"].tolist()[:3] == ["Rome", "Rome", "Oslo"] ## the first one counts
with_city(O, Q)["eur"].sum() == 26 ## the sum is still right
`);
