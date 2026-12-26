/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== b-groupmean | The simplest model: the mean of the group | 5 | group mean, baseline, segment, average
> "People like you pay about this much." That is already a model.
& grid: city, rooms, mean price | A, 2, 900 | A, 3, ==1200== | B, 2, 600 | B, 3, 750
~~~
import pandas as pd, numpy as np

r = np.random.default_rng(0)
n = 400
d = pd.DataFrame({"city": r.choice(["A", "B"], n), "rooms": r.integers(1, 5, n)})
d["rent"] = 300 + (d.city == "A") * 300 + d.rooms * 200 + r.normal(0, 80, n)
a, b = d[:300], d[300:]
t = a.groupby(["city", "rooms"]).rent.mean()
print(t.round().unstack())
p = b.apply(lambda x: t[x.city, x.rooms], axis=1)
print(
    "mistake: one mean for all",
    (b.rent - a.rent.mean()).abs().mean().round(),
    " mean of the group",
    (b.rent - p).abs().mean().round(),
)
~~~
% The doctor has no computer. But she has seen a thousand patients like you.
! Groups with two people have no real mean. Use fewer groups, or mix with the overall mean.
? What do big models do differently? || At heart nothing. Trees, forests and boosting only look for good groups themselves, and mix them cleverly.
@ What does the model say for a new flat in A with 3 rooms? | The mean of such flats | The dearest | Zero | The mean of all || Like the ones before.
@ What goes wrong with many columns? | The groups become tiny | It gets too good | The mean disappears | Nothing || Each flat would be alone.
@ What is it good for? | As a yardstick | Only for school | For pictures | For nothing || Everything else must beat it.

=== b-knnhand | Ask the neighbours: kNN by hand | 5 | knn, nearest neighbour, distance, vote
> To guess a new point, look at the closest known ones and let them vote.
& plot: sweet; crisp|dots apples: 7,8 8,7 6,9|dots plums: 8,3 7,2 9,3|dots new: 7.5,6
~~~
from math import dist
from collections import Counter

fruit = [
    ((7, 8), "apple"),
    ((8, 7), "apple"),
    ((6, 9), "apple"),
    ((8, 3), "plum"),
    ((7, 2), "plum"),
    ((9, 3), "plum"),
]

def guess(p, k):
    near = sorted(fruit, key=lambda f: dist(p, f[0]))[:k]
    return Counter(n for _, n in near).most_common(1)[0][0], [
        (n, round(dist(p, q), 1)) for q, n in near
    ]

print(guess((7.5, 6), 3))
print(guess((8, 4), 1))
~~~
% New in the street, you want to know when the rubbish is collected. You ask the three houses next to you.
! Metres and millimetres in two columns: the larger numbers decide alone. Bring them to the same scale first.
? How many neighbours? || 1 follows every mistake, 100 sees no details. Try odd numbers from 3 to 25 with cross-validation.
@ What does kNN learn in training? | Nothing, it keeps the examples | A line | A tree | Weights || All the work comes when guessing.
@ Neighbours: apple, apple, plum. The guess? | Apple | Plum | Both | None || 2 to 1.
@ k = 1 is | nervous | calm | always best | impossible || One wrong neighbour is enough.

=== b-linehand | The best line, by hand | 5 | least squares, regression by hand, residual, fit
> The best line makes the sum of the squared distances as small as possible.
& plot: hours; points|dots pupils: 1,50 2,60 3,65 4,80 5,85|~line: 0.5,45.5 5.5,90.5
~~~
x, y = [1, 2, 3, 4, 5], [50, 60, 65, 80, 85]
mx, my = sum(x) / 5, sum(y) / 5
slope = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sum((a - mx) ** 2 for a in x)
start = my - slope * mx
print("points =", start, "+", slope, "* hours")
sq = lambda s, m: sum((b - s - m * a) ** 2 for a, b in zip(x, y))
print(
    "squares: best",
    sq(start, slope),
    "  a bit steeper",
    sq(start, slope + 1),
    "  a bit higher",
    sq(start + 1, slope),
)
print("6 hours:", start + 6 * slope)
~~~
% A stick held by rubber bands, one to each point. Let go, and it swings into the best place.
! The line goes on for ever, the pupils do not. 20 hours do not make 221 points.
? Why squares? || Large mistakes count much more, plus and minus do not cancel out, and there is a simple formula. The price: one crazy point can pull the whole line.
@ Through which point does the line always go? | The mean of x and the mean of y | Zero | The first point | The highest point || The balance point.
@ Slope 9 means | 9 more points per hour | 9 hours | 9 pupils | 9% better || For each step to the right.
@ What pulls the line most? | A point far away from it | A point on it | The mean | The number of points || Because of the square.

=== b-stump | One question: the decision stump | 5 | decision stump, split, threshold, one rule, tree
> Try every column and every border, and keep the one question that separates best.
& tree: income over 2,500? | yes: 9 of 10 pay back | no: 4 of 10 pay back
~~~
rows = [
    (1800, 30, 0),
    (2200, 45, 0),
    (2600, 25, 1),
    (3000, 50, 1),
    (3500, 33, 1),
    (2400, 60, 1),
    (2000, 38, 0),
    (2900, 41, 0),
]
names = ["income", "age"]
best = (0,)
for c in (0, 1):
    for t in sorted({r[c] for r in rows}):
        right = sum((r[c] >= t) == r[2] for r in rows)
        right = max(right, len(rows) - right)
        if right > best[0]:
            best = (right, names[c], t)
print("best question:", best[1], ">=", best[2], "->", best[0], "of", len(rows), "right")
~~~
% The game "Guess who?". "Does the person wear glasses?" A good first question throws out half of the faces.
! One question is weak. But a hundred weak ones in a row are called boosting, and win competitions.
? How does a whole tree grow? || Ask the best question, split the rows, and do the same again in each part, until the parts are pure or too small.
@ What does the stump search for? | The best column and border | The mean | The nearest neighbour | All rules || By trying all.
@ How many questions does it ask? | One | Ten | As many as rows | None || That is why it is only a stump.
@ 8 rows, all different values, 2 columns. About how many borders? | 16 | 8 | 2 | 64 || Each value of each column.

=== b-sigmoid | From a score to a probability | 5 | sigmoid, log odds, logistic, score, probability
> Add up points, then bend the sum into a number between 0 and 1.
& plot: points; probability|sigmoid: -4,0.02 -2,0.12 -1,0.27 0,0.5 1,0.73 2,0.88 4,0.98
~~~
from math import exp, log

s = lambda z: 1 / (1 + exp(-z))
points = lambda hours, sleep: -6 + 1.0 * hours + 0.5 * sleep
for h, sl in ((2, 5), (4, 6), (4, 8), (7, 8)):
    z = points(h, sl)
    print(h, "h learned,", sl, "h slept:", z, "->", f"{s(z):.0%}")
print("one more hour always multiplies the odds by", round(exp(1), 2))
print("back:", round(log(0.88 / 0.12), 2))
~~~
% A light with a dimmer. At the ends it hardly changes, in the middle a small turn does a lot.
! "One more hour brings 27%" is wrong. In the middle it brings much, at the ends hardly anything.
? What are odds? || For against against: 0.75 is 3 to 1. In logistic regression each point multiplies the odds by the same factor. That is why people report "odds ratios".
@ 0 points give a probability of | 50% | 0% | 100% | 1% || The middle.
@ Can the result be over 1? | No | Yes | With many points | With minus || The curve gets flat.
@ Weight 0.7 means the odds go times | 2 | 0.7 | 7 | 1 || e to the 0.7 is about 2.

=== b-kmhand | k-means with a pencil | 5 | k-means, centre, assign, update, cluster
> Choose centres, give each point to the nearest, move the centres to the middle, repeat.
& cycle: each point to the nearest centre > centre to the mean of its points
~~~
import numpy as np

P = np.array([1, 2, 3, 10, 11, 12, 25.0])
c = np.array([1.0, 2, 3])
for step in range(1, 9):
    who = abs(P[:, None] - c).argmin(1)
    new = np.array([P[who == k].mean() for k in range(3)])
    print(
        "round",
        step,
        "groups",
        who.tolist(),
        "centres",
        new.round(1).tolist(),
        "distance",
        ((P - new[who]) ** 2).sum().round(1),
    )
    if (new == c).all():
        break
    c = new
~~~
% Three ice cream vans on a beach. Everyone goes to the nearest one. At night each van moves to the middle of its customers.
! A bad start can end badly. Programs start several times and take the best.
? How do you know the number of groups? || You do not. Try 2 to 8, look at the distances and the silhouette, and above all ask: can I give each group a sensible name?
@ What happens in the first step? | Each point goes to the nearest centre | Centres move | Points move | Groups are deleted || Then the centres move.
@ When is it finished? | When nobody changes the group | After 3 rounds | When all distances are 0 | Never || Then nothing moves any more.
@ What must you say beforehand? | How many groups | The labels | The mean | The distance between groups || That is the k.

=== b-nbhand | Naive Bayes with a word list | 5 | naive bayes, spam, word counts, smoothing
> For each word ask: is it more common in spam or in normal mail? Multiply all the answers.
& grid: word, in spam, in normal, speaks for | prize, 40%, 1%, ==spam== | lunch, 1%, 20%, ==normal== | the, 90%, 90%, nobody
~~~
from collections import Counter
from math import prod

spam = ["win a prize now", "claim your prize", "win money now"]
ok = ["lunch at noon", "win at chess", "your lunch is ready"]
cs, co = (Counter(w for t in x for w in t.split()) for x in (spam, ok))
words = len(cs | co)
p = lambda w, c: (c[w] + 1) / (sum(c.values()) + words)

def check(t):
    s, o = (0.5 * prod(p(w, c) for w in t.split()) for c in (cs, co))
    return round(s / (s + o), 2)

for t in ("win a prize", "lunch now", "your chess prize"):
    print(f"{t:<18} spam: {check(t)}")
~~~
% A detective collects clues. Each one alone is weak. Together they are enough.
! It is called naive because it treats clues as independent. "Hong" and "Kong" are counted as two clues.
? Why the plus one? || A word never seen in spam would have the chance 0, and 0 times anything is 0. One small word would decide everything. Plus one prevents that.
@ The word "the" is equally common in both. What does it do? | Nothing | It speaks for spam | It is deleted | It decides || Its ratio is 1.
@ What makes it "naive"? | Words are treated as independent | It is new | It is slow | It believes all mails || Not true, but good enough.
@ What is it good at? | Texts, quickly, with little data | Pictures | Prices | Time || Still a fine first try.

=== b-naivefc | Forecasting without a model | 5 | naive forecast, seasonal naive, drift, moving average, baseline
> "Tomorrow like today" and "Monday like last Monday" are hard to beat.
& grid: rule, forecast for Saturday | like yesterday, 80 | ==like last Saturday==, ==140== | mean of the week, 92
~~~
import numpy as np

r = np.random.default_rng(0)
n = 140
y = 100 + np.tile([0, 0, 5, 5, 20, 45, 35], 20) + np.arange(n) * 0.2 + r.normal(0, 6, n)
a, b = y[:-28], y[-28:]
F = {
    "like yesterday": y[-29:-1],
    "like last week's day": y[-35:-7],
    "mean of all": np.full(28, a.mean()),
    "mean of last 7": np.array(
        [y[n - 28 + i - 7 : n - 28 + i].mean() for i in range(28)]
    ),
    "mean of the last 4 such days": np.array(
        [y[[n - 28 + i - 7 * k for k in (1, 2, 3, 4)]].mean() for i in range(28)]
    ),
}
for k, f in F.items():
    print(f"{k:<30} off by {abs(b - f).mean():.1f}")
~~~
% The farmer's rule: tomorrow's weather will be like today's. Right in two of three days.
! If your clever model does not beat "like last week", throw it away. This happens more often than people admit.
? What is MASE? || Your mean error divided by the error of the naive rule. Below 1: better than naive. It works for every series, also with different sizes.
@ Best simple rule for sales with a weekly rhythm? | Like the same day last week | Like yesterday | The mean of all | Zero || Seasonal naive.
@ MASE of 1.3 means | worse than the simple rule | 30% better | perfect | 1.3 euros || Above 1 is bad.
@ For share prices the best simple rule is | like today | like last week | the mean | a line || Hardly anything beats it.

=== b-popular | Recommending what is popular | 5 | popularity, recommender, trending, baseline, bayesian average
> "The others like this" is the first recommender, and a surprisingly good one.
& bars: film A, 3 votes 4.9 | film B, 800 votes 4.6 | film C, 5,000 votes 4.1
~~~
films = {"A": (4.9, 3), "B": (4.6, 800), "C": (4.1, 5000), "D": (4.8, 60)}
mean, trust = 3.8, 50  # as if each had 50 average votes before
fair = {
    k: round((s * n + mean * trust) / (n + trust), 2) for k, (s, n) in films.items()
}
print("by stars:", sorted(films, key=lambda k: -films[k][0]))
print("fair:    ", sorted(fair, key=lambda k: -fair[k]), fair)

def hot(clicks, hours):
    return round(clicks / (hours + 2) ** 1.5, 1)

print("trending: 500 clicks in 24 h", hot(500, 24), "  80 clicks in 2 h", hot(80, 2))
~~~
% An unknown town, two restaurants. One is full, one is empty. You go into the full one.
! Popular things get even more popular, because everyone sees them. Give new ones a chance on purpose.
? When is it enough? || For new visitors you know nothing about, for the news page, and as a yardstick. A personal model must beat it, and many do so only by a little.
@ Why not simply sort by stars? | One friend with 5 stars would be on top | Stars are wrong | It is slow | It is unfair to B || Few votes, much luck.
@ What does the time in "trending" do? | Older clicks count less | More time, more points | Nothing | It sorts by name || What is happening now?
@ For whom is it best? | New visitors | Old friends | Experts | Nobody || You know nothing about them yet.

=== b-residual | Look at what is left: residuals | 5 | residual plot, diagnostics, pattern, model check
> Residual = truth minus guess. If you can see a pattern in it, the model has missed something.
& plot: x; truth minus guess|dots left: 1,8 2,3 3,-2 4,-5 5,-6 6,-4 7,-1 8,4 9,9|~zero: 1,0 9,0
~~~
import numpy as np

r = np.random.default_rng(0)
x = np.linspace(0, 10, 60)
y = 5 + x + 0.6 * (x - 5) ** 2 + r.normal(0, 1, 60)
for d, name in ((1, "line"), (2, "curve")):
    e = y - np.polyval(np.polyfit(x, y, d), x)
    print(
        f"{name:<6} left over in thirds: {[float(p.mean().round(1)) for p in np.split(e, 3)]}   neighbours alike: {np.corrcoef(e[:-1], e[1:])[0, 1]:.2f}"
    )
~~~
% After sweeping you look at the floor. Crumbs everywhere: fine. All of them in one corner: sweep there again.
! A mean of 0 says nothing. For least squares it is always 0.
? Which patterns are there? || A bow: a curve is missing. A funnel: large values wobble more, take the logarithm. Two bands: a yes-or-no column is missing. Waves over time: a season is missing.
@ Residuals show a bow. What is missing? | A curve | More rows | A larger font | Nothing || The line is too stiff.
@ They look like pure chance. What does it mean? | Nothing more to find there | The model is bad | It is perfect | Too few rows || Only noise is left.
@ A funnel suggests | taking the logarithm | deleting rows | a straight line | more columns || The spread grows with the value.

=== b-robustreg | Regression with crazy points | 5 | huber, ransac, theil-sen, robust regression, outlier
> Do not let one wrong point turn the whole line.
& plot: x; y|dots data: 1,2 2,3 3,4 4,5 5,6 6,7 7,30|~plain: 1,-2 7,19|~robust: 1,2 7,8
~~~
import numpy as np
from sklearn.linear_model import (
    LinearRegression as L,
    HuberRegressor as H,
    RANSACRegressor as R,
    TheilSenRegressor as T,
)

r = np.random.default_rng(0)
x = r.uniform(0, 10, (100, 1))
y = 1 + 2 * x[:, 0] + r.normal(0, 0.5, 100)
bad = x[:, 0] > 9.2
y[bad] -= r.uniform(10, 30, bad.sum())
for n, m in (
    ("plain", L()),
    ("Huber", H()),
    ("Theil-Sen", T(random_state=0)),
    ("RANSAC", R(random_state=0)),
):
    m.fit(x, y)
    c = getattr(m, "estimator_", m)
    print(
        f"{n:<10} slope {float(np.ravel(c.coef_)[0]):6.2f}   (true: 2, spoilt rows: {bad.sum()})"
    )
~~~
% In a discussion one person shouts. A good host does not let the loudest decide.
! First ask why the points are so far away. Perhaps they are the most important ones.
? What is the difference? || Huber: small mistakes squared, large ones only simply. Theil-Sen: the median of all slopes. RANSAC: draws a few points again and again and keeps the line most others agree with.
@ What does Huber do with a large mistake? | Counts it only simply, not squared | Deletes it | Squares it twice | Ignores the column || So it pulls less.
@ Which one asks "with which line do most points agree?" | RANSAC | Huber | Ridge | Lasso || By drawing at random.
@ The plain line and Huber differ a lot. What do you do? | Look at the far points | Take the plain one | Delete the data | Take the mean || They are the reason.

=== b-svmmargin | The widest street: support vectors | 5 | svm, margin, support vector, c parameter
> Among all lines that separate, take the one with the most room on both sides.
& plot: x; y|dots one class: 1,1 2,1 1,2.5 2,2|dots other class: 5,5 6,4 5.5,6 7,5|~middle of the street: 1,6 6.5,1
~~~
import numpy as np
from sklearn.svm import SVC

r = np.random.default_rng(0)
X = np.r_[r.normal(0, 1, (100, 2)), r.normal(3.2, 1, (100, 2))]
y = np.repeat([0, 1], 100)
for C in (0.01, 1, 1000):
    m = SVC(kernel="linear", C=C).fit(X, y)
    w = m.coef_[0]
    print(
        f"C {C:<6} street {2 / np.linalg.norm(w):.2f} wide, {len(m.support_)} points hold it, right {m.score(X, y):.2f}"
    )
i = SVC(kernel="linear", C=1).fit(X, y).support_
print(
    "trained on these points alone:",
    (
        SVC(kernel="linear", C=1).fit(X[i], y[i]).predict(X)
        == SVC(kernel="linear", C=1).fit(X, y).predict(X)
    ).mean(),
)
~~~
% You draw a road between two villages, as wide as possible. Only the houses at the edge decide where it goes.
! C sounds like nothing and decides a lot: small C allows mistakes and gives a wide, calm street.
? Why are they called support vectors? || They hold the street up like posts. All others could move away without changing anything.
@ What does an SVM look for? | The widest street | The mean | The nearest point | A tree || Room on both sides.
@ A point far away from the street is moved. What changes? | Nothing | Everything | The slope | C || It does not hold the street.
@ Large C means | hardly any mistakes allowed | a wide street | more data | no kernel || Narrow and strict.

=== b-treeprune | Cutting trees back | 5 | pruning, max depth, min samples leaf, ccp_alpha, tree
> A tree that may grow without limit learns every row by heart. Cut off branches that bring little.
& bars: 111 leaves, new data 78 | 5 leaves, new data 88 | 1 leaf, new data 59
~~~
import numpy as np
from sklearn.tree import DecisionTreeClassifier as T
from sklearn.model_selection import cross_val_score as cv

r = np.random.default_rng(0)
X = r.normal(size=(800, 8))
y = ((X[:, 0] > 0) & (X[:, 1] > -0.5) | (X[:, 2] > 1.2)) ^ (r.random(800) < 0.12)
for a in (0, 0.003, 0.01, 0.05, 0.2):
    m = T(ccp_alpha=a, random_state=0).fit(X, y)
    print(
        f"alpha {a:<6} leaves {m.get_n_leaves():>4}   known {m.score(X, y):.2f}   new {cv(T(ccp_alpha=a, random_state=0), X, y).mean():.3f}"
    )
~~~
% An apple tree is pruned in winter. Fewer branches, better apples.
! max_depth cuts everywhere at the same height. min_samples_leaf or pruning cut where it makes sense.
? Why not simply stop early? || A split that seems useless may prepare a very good one below it. Pruning lets the tree grow first and then decides backwards.
@ What does alpha cost? | A penalty for each leaf | Time | Rows | Columns || Leaves must pay for themselves.
@ Known 100%, new 71%. What do you do? | Prune | Grow more | Celebrate | Delete columns || Too many leaves.
@ min_samples_leaf = 20 means | each leaf has at least 20 rows | 20 leaves | depth 20 | 20 trees || No answer from two rows.

=== b-treereg | Trees for numbers | 5 | regression tree, step function, extrapolation, leaf mean
> Each leaf says one number: the mean of its rows. The result is a staircase.
& plot: size; price|truth: 20,100 60,300 100,500 140,700|~tree: 20,150 40,150 41,280 70,280 71,430 100,430 140,430
~~~
import numpy as np
from sklearn.tree import DecisionTreeRegressor as T
from sklearn.linear_model import LinearRegression as L

r = np.random.default_rng(0)
x = r.uniform(20, 100, (300, 1))
y = 5 * x[:, 0] + r.normal(0, 20, 300)
t, l = T(max_leaf_nodes=6).fit(x, y), L().fit(x, y)
for v in (50, 95, 140, 200):
    print(
        f"size {v}: truth {5 * v}  tree {t.predict([[v]])[0]:.0f}  line {l.predict([[v]])[0]:.0f}"
    )
f = T(max_leaf_nodes=6).fit(x, y - l.predict(x))
print(
    "line first, tree on what is left:",
    (l.predict([[140]]) + f.predict([[140]])).round()[0],
)
~~~
% A staircase instead of a ramp. Many steps come close to the ramp, but behind the last one the floor stays level.
! Trees, forests and boosting cannot go beyond what they have seen. If prices rise each year, they stay below.
? What do you do about growth? || Predict the change instead of the value, take the trend out first, or use a line for the trend and a tree for the rest.
@ What does a leaf say? | The mean of its rows | A line | The maximum | A class || One number for all in it.
@ Training sizes up to 100. What does the tree say for 200? | The same as for 100 | 1000 | 0 | An error || The last step.
@ How do you predict rising sales with trees? | Predict the change | More trees | Deeper trees | Fewer rows || Or take out the trend.

=== b-oob | A free test: out of bag | 6 | out of bag, bootstrap, random forest, validation
> Each tree of a forest misses about a third of the rows. Test it on exactly those.
& grid: row, tree 1, tree 2, tree 3 | A, seen, ==not seen==, seen | B, ==not seen==, seen, seen | C, seen, seen, ==not seen==
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score as cv

r = np.random.default_rng(0)
print(
    "missed by one draw:",
    np.mean([1 - len(set(r.integers(0, 1000, 1000))) / 1000 for _ in range(50)]).round(
        3
    ),
    "= 1/e",
    round(1 / np.e, 3),
)
X, y = load_breast_cancer(return_X_y=True)
m = F(200, oob_score=True, random_state=0).fit(X, y)
print(
    "training score",
    m.score(X, y),
    "  out of bag",
    round(m.oob_score_, 3),
    "  cross-validation",
    cv(F(100, random_state=0), X, y).mean().round(3),
)
~~~
% Each teacher was ill for a third of the lessons. Ask about the material only those who were not there.
! With groups or time it is too good, just like mixed cross-validation. Ana's other rows were in the bag.
? Why a third? || You draw n times with putting back. The chance to miss one row each time is (1 - 1/n) to the n, and that goes to 1/e, about 37%.
@ What is "out of bag"? | The rows a tree has not seen | Deleted rows | Test data | Wrong rows || About 37% for each tree.
@ What does it save? | A separate validation set | Memory | Trees | Labels || Nearly for free.
@ When does it deceive you? | With groups and time | With many trees | With numbers | Never || Similar rows were in the bag.

=== b-extratrees | More chance, less work: extra trees | 5 | extra trees, random split, forest variants, isolation
> Do not search for the best border. Draw some by chance and take the best of these.
& vs: Random forest: some columns, best border | Extra trees: some columns, one random border each
~~~
import numpy as np, time
from sklearn.ensemble import RandomForestClassifier as F, ExtraTreesClassifier as E
from sklearn.datasets import load_digits
from sklearn.model_selection import cross_val_score as cv

X, y = load_digits(return_X_y=True)
r = np.random.default_rng(0)
for n, m in (
    ("forest", F(100, random_state=0)),
    ("extra trees", E(100, random_state=0)),
):
    t = time.time()
    s = cv(m, X, y, cv=3).mean()
    print(f"{n:<12} right {s:.3f}   {time.time() - t:.1f} s")
Z = np.c_[X, r.normal(size=(len(X), 300)) * 5]
print(
    "with 300 useless columns: forest",
    cv(F(60, random_state=0), Z, y, cv=3).mean().round(3),
    " extra",
    cv(E(60, random_state=0), Z, y, cv=3).mean().round(3),
)
~~~
% Ten friends look for the restaurant. Nobody plans the perfect way, each one simply walks. Together they find it anyway, and sooner.
! It is not better by law. On some tables the normal forest wins, so try both.
? Why can more chance help? || The trees become more different, and their mistakes cancel out better. A single tree gets a bit worse, the forest often a bit better.
@ What is drawn by chance here? | The border, too | Only the rows | The label | The score || One for each column.
@ What is the gain? | Speed and more different trees | Fewer trees | Better single trees | No settings || The mean becomes calmer.
@ How do you know which one is better for your table? | Compare with cross-validation | Extra trees always win | The forest always wins | Ask the seller || It takes one minute.

=== b-adaboost | AdaBoost: learning from mistakes | 5 | adaboost, weights, weak learner, boosting
> After each small rule, the rows it got wrong become heavier for the next one.
& cycle: train a small rule > which are wrong? > make them heavier > next rule
~~~
import numpy as np

x = np.arange(10)
y = np.array([1, 1, 1, -1, -1, -1, 1, 1, 1, -1])
w = np.ones(10) / 10
F = np.zeros(10)
for step in range(1, 4):
    e, t, s = min(
        (w[(np.where(x < t, s, -s) != y)].sum(), t, s)
        for t in np.arange(-0.5, 10)
        for s in (1, -1)
    )
    h = np.where(x < t, s, -s)
    a = 0.5 * np.log((1 - e) / e)
    w = w * np.exp(-a * y * h)
    w /= w.sum()
    F += a * h
    print(
        f"rule {step}: border {t}, error {e:.2f}, voice {a:.2f}   together wrong: {(np.sign(F) != y).sum()}   heaviest rows {np.where(w > w.mean() * 1.3)[0].tolist()}"
    )
~~~
% You learn words with cards. The ones you got wrong go to the front of the pile.
! Wrong labels become heavier and heavier. With noise in the labels AdaBoost chases ghosts.
? How is gradient boosting different? || There the next tree learns what is left over (the slope of the error), not weights. AdaBoost is the special case for one certain error.
@ What happens to a wrong row? | It gets heavier | It is deleted | It is flipped | Nothing || The next rule looks at it.
@ A rule with an error of 0.5 gets a voice of | 0 | 1 | 0.5 | -1 || A coin has nothing to say.
@ What harms it most? | Wrong labels | Many rows | Few columns | Small trees || It never lets go of them.

=== b-gbhand | Gradient boosting in ten lines | 5 | gradient boosting by hand, residual, learning rate, shrinkage
> Start with the mean. Let each small tree learn what is still wrong, and add a tenth of it.
& flow: mean > what is left? > small tree > add 0.1 of it > what is left? > ...
~~~
import numpy as np
from sklearn.tree import DecisionTreeRegressor as T

r = np.random.default_rng(0)
x = r.uniform(0, 10, (400, 1))
y = np.sin(x[:, 0]) * 5 + x[:, 0] + r.normal(0, 1, 400)
a, b = slice(0, 300), slice(300, 400)
for rate in (0.1, 1):
    p = np.full(400, y[a].mean())
    out = []
    for i in range(1, 201):
        p += rate * T(max_depth=2).fit(x[a], (y - p)[a]).predict(x)
        if i in (1, 10, 50, 200):
            out.append(
                f"{i}: {((y - p)[a] ** 2).mean():.2f}/{((y - p)[b] ** 2).mean():.2f}"
            )
    print("rate", rate, " trees: known/new ", "   ".join(out))
~~~
% Golf: the first stroke goes roughly to the green. Each following one is shorter and repairs the one before.
! Rate 1 looks quick and then learns the noise. Small rate, more trees, and stop early.
? Why is it called gradient? || For squared errors "what is left" is exactly the slope of the error, downhill. For other errors one takes their slope. So the same idea works for classes, ranks and quantiles.
@ What does the second tree learn? | What the first left over | The same | The mean | The labels again || Truth minus guess so far.
@ A smaller rate needs | more trees | fewer trees | no trees | deeper trees || Small steps.
@ What is the first guess? | The mean | 0 always | A deep tree | Chance || Then it gets better.

=== b-hier | A family tree of the data | 5 | hierarchical clustering, dendrogram, linkage, ward, agglomerative
> Join the two closest things, again and again, until all are one family.
& tree: all | cats: lion, tiger | dogs: wolf, fox
Cut the tree at a height, and you get the groups. You can choose the number of groups afterwards.
~~~
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster

names = ["wolf", "dog", "fox", "lion", "tiger", "cat"]
P = np.array([[40, 160], [30, 100], [7, 75], [190, 200], [200, 250], [4, 45.0]]) / [
    100,
    100,
]
Z = linkage(P, "average")
label = {i: n for i, n in enumerate(names)}
for i, (a, b, d, _) in enumerate(Z):
    label[len(names) + i] = f"({label[int(a)]} {label[int(b)]})"
    print(f"{d:.2f}  {label[len(names) + i]}")
for k in (2, 3):
    print(k, "groups:", dict(zip(names, fcluster(Z, k, "maxclust").tolist())))
~~~
% Tidying a drawer: first the two forks go together, then forks with knives, then cutlery with ladles.
! It compares everything with everything. With 100,000 rows memory runs out. Take a sample or another method.
? What is linkage? || How the distance between two groups is measured. Single: the closest pair, makes long chains. Complete: the farthest pair. Average: in between. Ward: grows the spread as little as possible, often the best.
@ When do you choose the number of groups? | Afterwards, by cutting | Before | Never | During || Cut higher or lower.
@ A long vertical line in the tree means | two groups far apart | a mistake | many points | the same group || A good place to cut.
@ What is its weakness? | Many rows | Few rows | Numbers | Names || All pairs are needed.

=== b-kmpp | A good start and small portions | 5 | k-means++, minibatch, initialization, scale
> Start with centres far away from each other, and learn from small portions if there are many rows.
& flow: first centre by chance > next one far away > next one far from both > k-means
~~~
import numpy as np, time
from sklearn.cluster import KMeans as K, MiniBatchKMeans as M

r = np.random.default_rng(0)
C = r.uniform(-30, 30, (15, 2))
X = C[r.integers(0, 15, 60_000)] + r.normal(size=(60_000, 2))
for init in ("random", "k-means++"):
    v = [
        K(15, init=init, n_init=1, random_state=s).fit(X[:3000]).inertia_ / 3000
        for s in range(12)
    ]
    print(f"{init:<11} best {min(v):.1f}  usual {np.median(v):.1f}  worst {max(v):.1f}")
for n, m in (
    ("all rows", K(15, n_init=1, random_state=0)),
    ("portions", M(15, n_init=3, random_state=0)),
):
    t = time.time()
    m.fit(X)
    print(f"{n}: {-m.score(X) / len(X):.2f} in {time.time() - t:.2f} s")
~~~
% You put up five posters in a town. Not all at the station. The second one far from the first, and so on.
! Even with a good start: run it several times and keep the best.
? How are the first centres drawn? || By chance, but a point twice as far from the nearest centre has four times the chance. So outliers get some, too, and that is its small weakness.
@ What does k-means++ improve? | The start | The number of groups | The distance | The labels || Then normal k-means runs.
@ What does a mini batch save? | Time | Groups | Columns | Accuracy || For a tiny loss of quality.
@ Two centres start in the same group. What can happen? | One group is cut in two, two others are joined | Nothing | An error | A better result || Stuck in a poor solution.

=== b-pcahand | PCA by hand: the best direction | 5 | pca, principal component, projection, variance, by hand
> Find the direction in which the points are spread the most, and write each point as one number along it.
& plot: height; arm span|dots people: 155,153 160,161 165,164 170,172 175,174 180,183 185,184|~direction 1: 150,149 190,190
~~~
import numpy as np

r = np.random.default_rng(0)
h = r.normal(170, 9, 300)
X = np.c_[h, h + r.normal(0, 3, 300)]
Z = X - X.mean(0)
best = max(
    (np.var(Z @ [np.cos(a), np.sin(a)]), np.degrees(a))
    for a in np.linspace(0, np.pi, 181)
)
print("tried out: best angle", best[1], "spread", best[0].round(1))
val, vec = np.linalg.eigh(np.cov(Z.T, bias=True))
print(
    "formula:   angle",
    (np.degrees(np.arctan2(*vec[::-1, -1])) % 180).round(1),
    "spread",
    val[-1].round(1),
    " keeps",
    f"{val[-1] / val.sum():.0%}",
)
one = Z @ vec[:, -1]
back = np.outer(one, vec[:, -1]) + X.mean(0)
print(
    "person",
    X[0].round(1),
    "-> one number",
    one[0].round(1),
    "-> back",
    back[0].round(1),
)
~~~
% A fish drawn from the side is easy to recognise. From the front it is only a small oval. PCA looks for the side view.
! A column in millimetres always wins. Scale first, unless all columns have the same unit.
? How many directions do you keep? || Until 90% of the spread is explained, or as many as give the best score in cross-validation. For a picture for people: two.
@ What does the first direction show? | The largest spread | The mean | The label | The smallest error of y || That is where the points differ.
@ The second direction stands | at a right angle to the first | parallel | anywhere | in the middle || Nothing is said twice.
@ What does PCA know about the label? | Nothing | Everything | The mean | The class || It only looks at X.

=== b-itemknn | People who bought this also bought | 5 | item based, collaborative filtering, cosine, co-occurrence
> Two things are similar if the same people like them.
& grid: , tea, cup, pen | Ana, 1, 1, 0 | Leo, 1, 1, 0 | Mei, 0, 1, 1 | Tom, 1, ?, 0
~~~
import numpy as np

items = ["tea", "cup", "pen", "book", "milk"]
B = np.array(
    [
        [1, 1, 0, 0, 1],
        [1, 1, 0, 0, 0],
        [1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1],
        [0, 0, 1, 1, 1],
        [0, 0, 1, 0, 1],
        [0, 0, 0, 1, 1],
        [0, 0, 0, 0, 1],
    ]
)
n = np.linalg.norm(B, axis=0)
S = B.T @ B / np.outer(n, n)
np.fill_diagonal(S, 0)
for i, x in enumerate(items[:3]):
    print(
        x,
        "goes with",
        [(items[j], round(float(S[i, j]), 2)) for j in np.argsort(-S[i])[:2]],
    )
me = np.array([1, 0, 0, 0, 0])
s = S @ me
s[me > 0] = -1
print("you have tea, take:", items[s.argmax()])
print(
    "bought together, only counted:",
    dict(zip(items, (B.T @ B)[0].tolist())),
    " here milk would win",
)
~~~
% The shopkeeper: "Most people who take the pasta take this sauce, too."
! If you only count how often two things are bought together, milk always wins. Divide by how popular each one is.
? Why items and not people? || Things change slowly, people quickly. The table of similar things can be worked out at night and used all day. Amazon made this popular.
@ What makes two things similar? | The same people like them | The same colour | The same price | The same name || Nothing about the thing itself.
@ Why divide by the length? | Popular things would win everywhere | For speed | To round | For the names || Milk.
@ A brand new product has | no neighbours yet | many neighbours | the best score | a mistake || Cold start.

=== b-content | Recommending by properties | 6 | content based, item features, profile, similarity
> Describe each thing with properties, take the mean of what you liked, and look for similar ones.
& flow: films you liked > your mean: 0.9 space, 0.1 love > nearest film you have not seen
~~~
import numpy as np

films = {
    "Star Trip": [1, 0, 0.8],
    "Moon Base": [0.9, 0.1, 0.6],
    "Kiss in May": [0, 1, 0.1],
    "Love on Mars": [0.7, 0.8, 0.3],
    "Car Chase": [0.1, 0.1, 1],
}
N, V = list(films), np.array(list(films.values()))
U = V / np.linalg.norm(V, axis=1, keepdims=True)

def advise(liked, disliked=()):
    me = sum(U[N.index(x)] for x in liked) - 0.5 * sum(
        (U[N.index(x)] for x in disliked), np.zeros(3)
    )
    s = U @ (me / np.linalg.norm(me))
    return [
        (N[i], round(float(s[i]), 2))
        for i in np.argsort(-s)
        if N[i] not in (*liked, *disliked)
    ][:2]

print(advise(["Star Trip"]))
print(advise(["Star Trip"], ["Car Chase"]))
print(advise(["Kiss in May"]))
~~~
% "You like dark chocolate? Then try this one with 85%."
! It only shows more of the same. If you once bought a toaster, you will see toasters for months.
? How do you mix it with "people like you"? || Use properties for new things and people for known ones, or give both to one model as features. This is called hybrid, and almost everyone does it.
@ What can it do that "also bought" cannot? | Recommend brand new things | Surprise | Know your friends | Work without data on things || Properties are there from day one.
@ What is its weakness? | Always more of the same | It is slow | It needs many people | It needs ratings of others || No surprises.
@ What is your profile here? | The mean of what you liked | Your age | Your photo | Your friends || A point among the things.

=== b-ets | Exponential smoothing by hand | 5 | exponential smoothing, holt, holt-winters, alpha, level trend
> New level = a bit of today plus the rest of the old level.
& bars: today 30 | yesterday 21 | 2 days ago 15 | 3 days ago 10 | 4 days ago 7
~~~
import numpy as np

r = np.random.default_rng(0)
n = 120
s = np.tile([-8, -5, 0, 2, 4, 12, -5], 18)[:n]
y = 50 + 0.4 * np.arange(n) + s + r.normal(0, 3, n)

def smooth(y, a=0.3):
    l = y[0]
    [l := a * v + (1 - a) * l for v in y]
    return l

def hw(y, h, a=0.2, b=0.05, g=0.2, m=7):
    l, t = y[:m].mean(), (y[m : 2 * m].mean() - y[:m].mean()) / m
    S = list(y[:m] - l)
    for i, v in enumerate(y):
        old = l
        l = a * (v - S[i % m]) + (1 - a) * (l + t)
        t = b * (l - old) + (1 - b) * t
        S[i % m] = g * (v - l) + (1 - g) * S[i % m]
    return np.array([l + (k + 1) * t + S[(len(y) + k) % m] for k in range(h)])

a, b = y[:-14], y[-14:]
print(
    "only level:",
    abs(b - smooth(a)).mean().round(1),
    "  like last week:",
    abs(b - np.tile(a[-7:], 2)).mean().round(1),
    "  level + trend + week:",
    abs(b - hw(a, 14)).mean().round(1),
)
~~~
% Your opinion of a restaurant. Today's meal counts most, the one from last year hardly at all.
! A large alpha runs after every wobble. A small one sleeps through real changes.
? What do Holt and Winters add? || Holt adds a trend that is smoothed, too. Winters adds a season: one correction for each weekday or month. Three small rules, and it often keeps up with much larger models.
@ Alpha 1 means | like the last value | the mean of all | zero | a line || Only today counts.
@ Alpha 0.3: the weight of yesterday? | 0.21 | 0.3 | 0.7 | 0.09 || 0.3 · 0.7.
@ What does Winters add? | The season | The trend | The noise | The mean || Weekdays, months.

=== b-tsfeat | Turning time into a table | 6 | lag features, rolling features, supervised forecasting, boosting
> Yesterday, last week, the mean of the last days: as columns, and any model can forecast.
& grid: day, 1 day ago, 7 days ago, mean of 7, weekday, y | 8, 45, 50, 48, Mon, 52 | 9, 52, 47, 49, Tue, 46
~~~
import numpy as np, pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor as H

r = np.random.default_rng(0)
n = 700
d = pd.DataFrame({"t": np.arange(n)})
d["dow"] = d.t % 7
d["promo"] = r.random(n) < 0.1
d["y"] = (
    100
    + np.array([0, 0, 5, 5, 20, 45, 30])[d.dow] * (1 + 0.3 * np.sin(d.t / 58))
    + 40 * d.promo * (d.dow > 3)
    + r.normal(0, 5, n)
)
for k in (7, 14, 21):
    d[f"lag{k}"] = d.y.shift(k)
d["mean4"] = (d.lag7 + d.lag14 + d.lag21) / 3
d["roll"] = d.y.shift(7).rolling(28).mean()
d = d.dropna()
f = ["dow", "promo", "lag7", "lag14", "mean4", "roll"]
a, b = d[:-100], d[-100:]
m = H(max_iter=150, learning_rate=0.06).fit(a[f], a.y)
print(
    "like last week",
    (b.y - b.lag7).abs().mean().round(1),
    "  mean of 3 weeks",
    (b.y - b.mean4).abs().mean().round(1),
    "  table + boosting",
    (b.y - m.predict(b[f])).abs().mean().round(1),
)
~~~
% A diary turned into a form: "How was yesterday? How was the same day last week? Is it a holiday?"
! If you forecast 7 days ahead, "yesterday" is not known yet. All looks back must be at least 7 days.
? One model for each day ahead, or one step again and again? || Own models for each distance are steadier. Step by step uses its own guesses as input, and mistakes add up. Try both.
@ Forecast 14 days ahead. The smallest allowed lag? | 14 | 1 | 7 | 0 || Newer values are not known.
@ Which columns are known for the future? | Weekday, holiday, planned offers | Yesterday's sales | The weather, exactly | The error || The calendar is certain.
@ What do trees need for growing sales? | Changes instead of values | More trees | No lags | A longer name || They cannot go beyond what they know.

=== b-fcmetric | Judging forecasts fairly | 5 | mape, wape, mase, bias, forecast error, smape
> Percent errors explode near zero. Take WAPE or MASE, and look at the direction as well.
& grid: truth, forecast, error in % | 100, 110, 10% | 1, 3, ==200%== | 0, 2, ==endless==
~~~
import numpy as np

y = np.array([100, 80, 1, 120, 2, 90.0])
f = np.array([110, 90, 3, 130, 5, 95.0])
past = np.array([90, 100, 5, 110, 3, 85, 100, 95.0])
print(
    "MAE",
    abs(y - f).mean().round(1),
    " MAPE",
    f"{(abs(y - f) / y).mean():.0%}",
    " WAPE",
    f"{abs(y - f).sum() / y.sum():.0%}",
)
print(
    "direction:",
    f"{(f - y).sum() / y.sum():+.0%}",
    "(always too high)",
    "  MASE",
    (abs(y - f).mean() / abs(np.diff(past)).mean()).round(2),
)
g = np.linspace(0.01, 200, 4000)
s = np.random.default_rng(0).lognormal(4, 0.8, 5000)
print(
    "best single number: for MAE",
    np.median(s).round(),
    " for squares",
    s.mean().round(),
    " for MAPE",
    g[
        [np.mean(abs(s - v) / s) for v in g[::20]].index(
            min(np.mean(abs(s - v) / s) for v in g[::20])
        )
        * 20
    ].round(),
)
~~~
% Two postmen are 10 minutes off. One always late, the other sometimes early, sometimes late. Only one of them can be repaired at once.
! Who is judged by MAPE will forecast too low. Too low can cost at most 100%, too high can cost endlessly much.
? What does the shop really want? || Neither. It wants: how much does too much cost, how much too little? Bread that is left costs little, missing bread loses a customer. That leads to quantiles.
@ Which measure breaks at zero? | MAPE | MAE | WAPE | RMSE || You cannot divide by 0.
@ MASE 0.8 means | 20% better than the simple rule | 80% right | 0.8 euros | worse || Below 1 is good.
@ The errors are all plus. What is that? | A bias, easy to repair | Luck | Noise | Perfect || Move the forecast.

=== b-knnweight | Neighbours with weight, and quick search | 5 | weighted knn, kd-tree, ball tree, distance weighting
> Close neighbours should speak louder. And you do not have to measure to everyone.
& vs: Equal: 3 far ones outvote 2 close ones | Weighted: 1 by distance; the close ones win
~~~
import numpy as np, time
from sklearn.neighbors import KNeighborsRegressor as K, NearestNeighbors as N

r = np.random.default_rng(0)
X = r.random((600, 2)) * 4
y = np.sin(X[:, 0]) + np.cos(X[:, 1])
T = r.random((300, 2)) * 4
t = np.sin(T[:, 0]) + np.cos(T[:, 1])
for k in (3, 15, 60):
    print(
        "k",
        k,
        " equal",
        abs(K(k).fit(X, y).predict(T) - t).mean().round(3),
        " weighted",
        abs(K(k, weights="distance").fit(X, y).predict(T) - t).mean().round(3),
    )
for d in (2, 30):
    A, Q = r.random((20_000, d)), r.random((300, d))
    o = []
    for alg in ("brute", "kd_tree"):
        m = N(n_neighbors=5, algorithm=alg).fit(A)
        s = time.time()
        m.kneighbors(Q)
        o.append(f"{alg} {(time.time() - s) * 1000:.0f} ms")
    print(d, "columns:", "  ".join(o))
~~~
% You ask for the way. The one who lives here counts more than the three tourists.
! Search trees help with few columns. From about 20 on they are no better than trying all.
? What do large systems do? || They search approximately: HNSW or IVF find 95 to 99% of the true neighbours, a thousand times faster. That is what vector databases do.
@ Distance 1 and distance 4: how do they weigh? | 4 to 1 | 1 to 4 | Equal | 16 to 0 || 1 by distance.
@ When does a KD-tree help? | Few columns, many rows | Many columns | Texts | Always || In high dimensions it fails.
@ What happens with weights if k is large? | Less harm from far ones | More harm | Nothing | An error || They whisper.

=== b-svr | A tube around the line: support vector regression | 5 | svr, epsilon, tube, kernel regression
> Small mistakes inside the tube cost nothing. Only what sticks out counts.
& plot: x; y|curve: 0,2 2,4 4,5 6,4.5 8,3|~upper edge: 0,3 2,5 4,6 6,5.5 8,4|~lower edge: 0,1 2,3 4,4 6,3.5 8,2
~~~
import numpy as np
from sklearn.svm import SVR

r = np.random.default_rng(0)
x = np.sort(r.uniform(0, 6, 120))[:, None]
f = np.sin(x[:, 0])
y = f + r.normal(0, 0.15, 120)
y[::17] += 2
for eps in (0.01, 0.2, 0.6):
    m = SVR(C=5, epsilon=eps).fit(x, y)
    print(
        f"tube {eps:<5} keeps {len(m.support_):>3} of 120 points   error to the truth {abs(m.predict(x) - f).mean():.3f}"
    )
print(
    "polynomial with squares:",
    abs(np.polyval(np.polyfit(x[:, 0], y, 5), x[:, 0]) - f).mean().round(3),
)
~~~
% Parking: a hand's width to the left or right, nobody cares. Only if you stand on the line do you get a ticket.
! Three settings hang together: C, epsilon and gamma. Without scaling and tuning it disappoints.
? When do you still take it? || With some hundred to a few thousand rows and smooth curves, for example in laboratories. For more rows it gets slow, and boosting is easier.
@ A mistake inside the tube costs | nothing | a little | its square | C || That is the idea.
@ A wider tube means | fewer support vectors | more support vectors | more columns | a steeper line || Fewer points stick out.
@ Why do outliers do less harm than with squares? | They count simply, not squared | They are deleted | They are inside | They do harm || Like the absolute error.

=== b-lgbleaf | LightGBM: growing leaf by leaf | 5 | lightgbm, histogram, leaf-wise, num_leaves, goss
> It puts numbers into 255 boxes and always splits the leaf that brings most.
& vs: Level by level: all leaves of a level; balanced | Leaf by leaf: only the best one; deep on one side
~~~
import numpy as np, time
from sklearn.ensemble import (
    HistGradientBoostingRegressor as H,
    GradientBoostingRegressor as G,
)

r = np.random.default_rng(0)
n = 8000
X = r.normal(size=(n, 10))
y = np.where(X[:, 0] > 1, 5 * np.sin(3 * X[:, 1]), X[:, 2]) + r.normal(0, 0.5, n)
a, b = slice(0, 6000), slice(6000, n)
for name, m in (
    ("every border", G(n_estimators=60, max_depth=5, learning_rate=0.1)),
    (
        "255 boxes",
        H(max_iter=60, max_leaf_nodes=31, learning_rate=0.1, early_stopping=False),
    ),
    (
        "255 boxes, 8 leaves",
        H(max_iter=60, max_leaf_nodes=8, learning_rate=0.1, early_stopping=False),
    ),
):
    t = time.time()
    m.fit(X[a], y[a])
    print(f"{name:<20} R2 {m.score(X[b], y[b]):.3f}  {time.time() - t:.1f} s")
v = np.sort(r.normal(size=1000))
g = r.normal(size=1000)
print(
    "borders to try:",
    len(v) - 1,
    "->",
    len(np.unique(np.quantile(v, np.linspace(0, 1, 33)))) - 2,
    "with 32 boxes",
)
~~~
% Digging for treasure: you do not dig the whole garden one metre deep. You go on where it already glitters.
! num_leaves is the most important setting. 2 to the power of depth is the upper limit, take much less.
? What do the boxes save? || Instead of sorting all values, you add up slopes for each box. And the boxes of the right side are parent minus left side, nearly for free.
@ What decides which leaf is split next? | The largest gain | The age | The level | Chance || Leaf-wise.
@ Why boxes? | Fewer borders to try | Prettier trees | More accuracy | For text || 255 instead of millions.
@ The danger of leaf-wise growth? | Deep trees that learn by heart | Too slow | Too small | No danger || Limit leaves and rows per leaf.

=== b-catboost | CatBoost: categories without cheating | 6 | catboost, ordered target encoding, symmetric trees, leakage
> Replace each category by the mean target of the rows before it, never by its own.
& grid: row, city, y, mean of the rows before | 1, A, 1, start value | 2, A, 0, 1.0 | 3, B, 1, start value | 4, A, 1, 0.5
~~~
import numpy as np

r = np.random.default_rng(0)
n = 4000
c = r.integers(0, 1500, n).astype(np.intp)
x = r.normal(size=n)
y = (x + r.normal(0, 1, n) > 0).astype(float)  # the category means nothing

def greedy(c, y):
    s, k = np.bincount(c, y, 1500), np.bincount(c, minlength=1500)
    return (s / np.maximum(k, 1))[c]

def ordered(c, y, a=1):
    s, k, o = np.zeros(1500), np.zeros(1500), np.empty(len(c))
    for i in r.permutation(len(c)):
        o[i] = (s[c[i]] + a * 0.5) / (k[c[i]] + a)
        s[c[i]] += y[i]
        k[c[i]] += 1
    return o

for name, f in (("own target inside", greedy), ("only rows before", ordered)):
    print(
        f"{name:<18} seems to explain the target: correlation {np.corrcoef(f(c, y), y)[0, 1]:.2f}   (truth: 0)"
    )
~~~
% Asking about a restaurant: you may use the opinions of earlier guests. Not your own from tomorrow.
! Still give it the categories as they are. If you make 0-1 columns out of them first, you throw away its strength.
? What are symmetric trees? || On each level the same question is asked everywhere. A tree of depth 6 is just a table with 64 fields. Very quick to use, and it learns less by heart.
@ What is the trick? | Only rows before count | All rows count | Categories are deleted | Random numbers || So nobody sees the own answer.
@ A category appears once. What does the greedy mean give? | Exactly the own target | 0.5 | 0 | An error || A perfect cheat.
@ When is CatBoost a good first choice? | Many text categories | Pictures | Few rows only | Time series only || Hardly any preparation.

=== b-customobj | Your own goal for boosting | 6 | custom objective, gradient, hessian, asymmetric loss, xgboost
> Boosting only needs two things from you: the slope and the bend of your error.
& flow: guess > slope and bend for each row > tree > leaf value = - sum of slopes / sum of bends
~~~
import numpy as np
from sklearn.tree import DecisionTreeRegressor as T

r = np.random.default_rng(0)
n = 1500
X = r.normal(size=(n, 3))
y = 20 + 5 * X[:, 0] + r.normal(0, 4, n)
A, B = slice(0, 1000), slice(1000, n)
low, high = 5.0, 1.0  # too low costs 5 times as much

def boost(obj):
    p = np.full(n, y[A].mean())
    for _ in range(80):
        g, h = obj(p, y)
        t = T(max_leaf_nodes=6, min_samples_leaf=15).fit(
            X[A], (-g / h)[A], sample_weight=h[A]
        )
        leaf = t.apply(X)
        for k in np.unique(leaf):
            m = leaf == k
            ma = m.copy()
            ma[1000:] = False
            p[m] -= 0.1 * g[ma].sum() / h[ma].sum()
    e = (y - p)[B]
    return f"cost {np.where(e > 0, low * e ** 2, high * e ** 2).mean():.1f}   too low in {np.mean(e > 0):.0%}"

print("squares   ", boost(lambda p, y: (p - y, np.ones(n))))
print(
    "own goal  ",
    boost(
        lambda p, y: (np.where(p < y, low, high) * (p - y), np.where(p < y, low, high))
    ),
)
~~~
% The satnav can do "quickest" and "shortest". You want "no steep hills with the pram". You have to tell it how much a hill costs.
! Check your slope by measuring it with tiny steps. A wrong sign trains the model in the wrong direction, in silence.
? What if the bend is 0? || As with the absolute error. Then one takes 1, or sets the leaves to the median afterwards. Many tools do this for you.
@ What does XGBoost need from you? | Slope and bend for each row | A picture | A new tree | Labels twice || grad and hess.
@ Too low costs more. The guesses become | higher | lower | the same | random || On the safe side.
@ When do you need an own goal? | When mistakes cost different amounts | Always | For classes | Never || And no ready-made one fits.

=== b-zeroinf | Many zeros: two questions | 5 | zero inflated, hurdle model, two-part model, tweedie, negative binomial
> First: does anything happen at all? Then: how much, if it does?
& tree: a customer | buys nothing: 80% | buys: 20%, then how much?
~~~
import numpy as np
from sklearn.ensemble import (
    HistGradientBoostingClassifier as C,
    HistGradientBoostingRegressor as R,
)
from sklearn.linear_model import TweedieRegressor as TW

r = np.random.default_rng(0)
n = 12_000
X = r.normal(size=(n, 3))
buy = r.random(n) < 1 / (1 + np.exp(2 - 1.2 * X[:, 0]))
y = np.where(buy, np.exp(3 + 0.6 * X[:, 1] + r.normal(0, 0.8, n)), 0)
a, b = slice(0, 9000), slice(9000, n)
print("zeros", f"{(y == 0).mean():.0%}")
p1 = R(max_iter=60).fit(X[a], y[a]).predict(X[b])
k = np.where(buy[a])[0]
p2 = C(max_iter=60).fit(X[a], buy[a]).predict_proba(X[b])[:, 1] * R(
    loss="gamma", max_iter=60
).fit(X[k], y[k]).predict(X[b])
p3 = TW(power=1.5, alpha=0.01, max_iter=500).fit(X[a], y[a]).predict(X[b])

def top(p):
    o = np.argsort(-p)[:300]
    return f"{y[b][o].sum() / y[b].sum():.0%}"

for name, p in (("one model", p1), ("two questions", p2), ("Tweedie", p3)):
    print(
        f"{name:<14} negative guesses {(p < 0).sum():>3}   total {p.sum() / y[b].sum():.2f}   the top 10% bring {top(p)}"
    )
~~~
% Fishing: did you catch anything today? And if so, how heavy was it? Two different stories.
! The mean of "mostly 0, sometimes 100" is 10. Nobody ever spends 10.
? Which one is right? || Hurdle: zeros come from one process, all else from another. Zero-inflated: some zeros are "never", some are "not today". Tweedie: one single formula for zeros and amounts, common in insurance.
@ 80% zeros. What do you ask first? | Does it happen at all? | How much? | When? | Who? || Then the amount.
@ Chance 0.2, amount if yes 50. Expected? | 10 | 50 | 0.2 | 250 || Multiply.
@ Tweedie with power 1.5 is for | zeros and plus amounts | classes | dates | minus values || Insurance claims.

=== b-cox | Who leaves sooner? Cox regression | 6 | cox, hazard ratio, survival regression, censoring, concordance
> Compare each one who leaves with all who are still there at that moment.
& flow: Ana leaves in month 3 > who was still there? > how was Ana different from them? > next one
A hazard ratio of 2 means: at every moment twice the risk.
~~~
import numpy as np

r = np.random.default_rng(0)
n = 800
X = np.c_[r.integers(0, 2, n), r.normal(size=n)]
true = np.array([0.7, -0.5])
T = r.exponential(12 / np.exp(X @ true))
C = r.uniform(0, 24, n)
t, e = np.minimum(T, C), T <= C
o = np.argsort(-t)
X, t, e = X[o], t[o], e[o]
w = np.zeros(2)
for _ in range(15):
    s = np.exp(X @ w)
    S = np.cumsum(s)
    M = np.cumsum(s[:, None] * X, 0) / S[:, None]
    Q = (
        np.cumsum(s[:, None, None] * X[:, :, None] * X[:, None, :], 0)
        / S[:, None, None]
        - M[:, :, None] * M[:, None, :]
    )
    w = w + np.linalg.solve(Q[e].sum(0), (X[e] - M[e]).sum(0))
print(
    "still unknown:",
    f"{(~e).mean():.0%}",
    " weights",
    w.round(2),
    "true",
    true,
    " hazard ratios",
    np.exp(w).round(2),
)
i, j = np.where((t[:, None] < t[None]) & e[:, None])
print("right order in", f"{np.mean((X @ w)[i] > (X @ w)[j]):.0%}", "of the pairs")
~~~
% At a party you do not ask how long it lasts. You look at each person who leaves and compare with those who stay.
! Do not leave out people who are still there. "Not yet gone after 20 months" is valuable knowledge.
? What does proportional mean? || That the factor stays the same all the time: twice the risk in month 1 and in month 30. If it changes (a new medicine helps only at first), you need more than one number.
@ A hazard ratio of 0.5 means | half the risk at every moment | 50% die | half the time | 0.5 months || Compared with the others.
@ What is censored? | The end is not known yet | A deleted row | A secret | A mistake || At least so long.
@ Whom do you compare a leaver with? | All who were still there | Nobody | The mean of all | Those gone before || The risk set.

=== b-hierfc | Forecasts that add up | 5 | hierarchical forecasting, reconciliation, bottom up, top down, mint
> The shops must add up to the country. Forecast on all levels, then make them fit.
& tree: country 100 | north 55: A 30, B 25 | south 45: C 45
~~~
import numpy as np

r = np.random.default_rng(0)
S = np.array([[1, 1, 1, 1], [1, 1, 0, 0], [0, 0, 1, 1]] + np.eye(4).tolist())
true = np.array([30, 25, 25, 20.0])
E = {k: [] for k in ("separate", "bottom up", "made to fit")}
sd = np.array([4, 4, 4, 5, 5, 5, 5.0])
for _ in range(4000):
    y = S @ true
    f = y + r.normal(0, sd)
    W = np.diag(1 / sd**2)
    E["separate"].append(f - y)
    E["bottom up"].append(S @ f[3:] - y)
    E["made to fit"].append(S @ np.linalg.solve(S.T @ W @ S, S.T @ W @ f) - y)
print("mistake for      country  north  south  shops")
for k, v in E.items():
    v = np.abs(v).mean(0)
    print(f"{k:<16}", *[f"{x:6.1f}" for x in (v[0], v[1], v[2], v[3:].mean())])
f = np.array([104, 58, 44, 31, 24, 27, 19])
print(
    "example before:",
    f,
    "sum of the shops",
    f[3:].sum(),
    " after:",
    (S @ np.linalg.solve(S.T @ S, S.T @ f)).round(1),
)
~~~
% Three departments plan their holidays, and the boss plans for all. In the end the sheets have to agree.
! "Top down" (share the total by old percentages) hides that one shop is just growing.
? Why does it get better, not only tidier? || The total is calm and easy to forecast, the shops know the details. Together each level corrects the other. The more exact ones get more weight (MinT).
@ What does bottom up do? | Adds up the lowest level | Shares out the total | Takes the mean | Nothing || Simple, but noisy at the top.
@ What must be true at the end? | The parts add up to the whole | All are equal | The error is 0 | The total is a round number || Coherent.
@ Which forecast gets more weight? | The more exact one | The larger one | The newest | The first || By its past errors.

=== b-probfc | Forecasting a whole curve of chances | 5 | probabilistic forecast, crps, prediction interval, quantiles, newsvendor
> Not "120 tomorrow", but "between 95 and 150 in 8 of 10 cases".
& plot: days ahead; sales|middle: 1,120 3,121 5,122 7,123|~low: 1,110 3,102 5,97 7,93|~high: 1,131 3,141 5,149 7,156
~~~
import numpy as np

r = np.random.default_rng(0)
y = r.normal(100, 15, 4000)

def crps(m, s):
    x = r.normal(m, s, (2, 4000))
    return (abs(x[0] - y).mean() - abs(x[0] - x[1]).mean() / 2).round(2)

for name, m, s in (
    ("right", 100, 15),
    ("too sure", 100, 4),
    ("too shy", 100, 40),
    ("wrong place", 115, 15),
):
    inside = np.mean(abs(y - m) < 1.2816 * s)
    print(f"{name:<12} 80% range holds {inside:.0%}   CRPS {crps(m, s)}")
price, cost = 3.0, 1.0
q = (price - cost) / price
order = lambda k: (price * np.minimum(y, k) - cost * k).mean().round(1)
print(
    "bread: order the",
    f"{q:.0%} point =",
    np.quantile(y, q).round(),
    " profit",
    order(np.quantile(y, q)),
    " instead of",
    order(100),
    "with the mean",
)
~~~
% "I will be there at 8" or "between 8 and 8:20, if there is a jam 8:40". The second friend is a better friend.
! A range that is always right because it is huge is worth nothing. It must be right often enough and as narrow as possible.
? What is CRPS? || One number for a whole curve: like the absolute error, but it rewards being narrow and in the right place. For a forecast of one single number it is exactly the absolute error.
@ An 80% range should hold in | 80% of cases | all cases | 50% | 20% || Not more, not less.
@ Bread left over is cheap, missing bread is dear. Order | more than the middle | the middle | less | nothing || A high quantile.
@ Range holds in 40% instead of 80%. It is | too narrow | too wide | right | shifted || Too sure of itself.

=== b-kalman | The Kalman filter: guess, look, correct | 5 | kalman filter, state space, tracking, sensor fusion
> Mix your forecast and the measurement. Trust the one that wobbles less.
& cycle: predict where it is > measure > mix > predict again
~~~
import numpy as np

r = np.random.default_rng(0)
n = 100
v = 1 + np.cumsum(r.normal(0, 0.05, n))
pos = np.cumsum(v)
z = pos + r.normal(0, 5, n)
z[60:70] = np.nan  # GPS lost in the tunnel
F, Hm, Q, Rn = (
    np.array([[1, 1], [0, 1.0]]),
    np.array([[1, 0.0]]),
    np.diag([0, 0.05**2]),
    25.0,
)
x, P = np.array([0, 1.0]), np.eye(2) * 10
out = []
for m in z:
    x, P = F @ x, F @ P @ F.T + Q
    if not np.isnan(m):
        K = (P @ Hm.T / (Hm @ P @ Hm.T + Rn)).ravel()
        x = x + K * (m - x[0])
        P = P - np.outer(K, Hm @ P)
    out.append((x[0], np.sqrt(P[0, 0]), K[0]))
o = np.array(out)
print(
    "error of the GPS",
    np.nanmean(abs(z - pos)).round(1),
    "  of the filter",
    abs(o[:, 0] - pos).mean().round(1),
)
print("trust in the GPS at the start", o[0, 2].round(2), "later", o[50, 2].round(2))
print("unsure before, in, after the tunnel:", o[[58, 69, 80], 1].round(1))
~~~
% Walking in the dark through your flat. You count steps, and now and then touch the wall. Both together get you to bed.
! Wrong assumptions about the noise make it stubborn or nervous. If it ignores the sensor, it believes itself too much.
? What does the K say? || How much you follow the measurement: 0 not at all, 1 completely. It is the own uncertainty divided by both uncertainties together.
@ Very exact sensor. K is | near 1 | near 0 | 0.5 | negative || Follow it.
@ What happens in the tunnel? | It goes on and gets less sure | It stops | It goes back | It jumps || Only predicting.
@ What is it like at heart? | A weighted mean | A tree | A network | A sort || Of forecast and measurement.

=== b-dtw | Comparing curves that are out of step | 5 | dtw, dynamic time warping, time series similarity, shape
> Stretch time a little, so that peak meets peak.
& plot: time; loudness|speaker 1: 0,0 2,3 4,8 6,3 8,0 10,0|speaker 2, slower: 0,0 3,1 5,4 7,8 9,3 10,1
~~~
import numpy as np

def dtw(a, b, w=99):
    D = np.full((len(a) + 1, len(b) + 1), np.inf)
    D[0, 0] = 0
    for i in range(1, len(a) + 1):
        for j in range(max(1, i - w), min(len(b), i + w) + 1):
            D[i, j] = abs(a[i - 1] - b[j - 1]) + min(
                D[i - 1, j], D[i, j - 1], D[i - 1, j - 1]
            )
    return D[-1, -1]

t = np.linspace(0, 1, 60)
bump = lambda c, s=0.08: np.exp(-(((t - c) / s) ** 2))
a, late, two = bump(0.4), bump(0.55), bump(0.25, 0.05) + bump(0.75, 0.05)
print(
    "point by point:  late",
    abs(a - late).sum().round(1),
    " two peaks",
    abs(a - two).sum().round(1),
)
print(
    "stretched:       late", dtw(a, late).round(1), " two peaks", dtw(a, two).round(1)
)
r = np.random.default_rng(0)
mk = lambda k: (
    bump(r.uniform(0.15, 0.85), 0.05)
    if k == 0
    else bump(r.uniform(0.1, 0.4), 0.05) + bump(r.uniform(0.55, 0.9), 0.05)
) + r.normal(0, 0.05, 60)
y = r.integers(0, 2, 60)
X = [mk(k) for k in y]
for n, d in (
    ("plain", lambda a, b: ((a - b) ** 2).sum()),
    ("stretched", lambda a, b: dtw(a, b, 15)),
):
    print(
        n,
        "nearest neighbour right:",
        np.mean(
            [
                y[min((j for j in range(8)), key=lambda j: d(X[i], X[j]))] == y[i]
                for i in range(8, 60)
            ]
        ).round(2),
    )
~~~
% Two people sing the same song, one slower. You hear at once that it is the same.
! Without a limit it stretches everything until it fits. Allow only a small window.
? What do people use instead today? || For classes of curves ROCKET: thousands of random filters and a simple linear model. Very quick and very good. DTW with one neighbour is still the honest yardstick.
@ What does DTW change? | The timing | The height | The number of points | The label || It stretches and squeezes.
@ The same curve, a bit later. The distance is | small | large | endless | negative || Peak meets peak.
@ Why a window? | So that not everything fits everything | For colours | For more points | For the mean || And it is quicker.

=== b-spectral | Clusters by connections | 5 | spectral clustering, graph, laplacian, eigenvector, similarity
> Do not ask who is close to the centre. Ask who is connected with whom.
& flow: points > connect neighbours > numbers from the network > k-means on them
~~~
import numpy as np
from sklearn.cluster import KMeans, SpectralClustering as SC
from sklearn.metrics import adjusted_rand_score as ari
from sklearn.neighbors import kneighbors_graph as kg

r = np.random.default_rng(0)
n = 300
a = r.uniform(0, 2 * np.pi, n)
y = np.repeat([0, 1], n // 2)
X = np.c_[np.cos(a), np.sin(a)] * np.where(y, 1, 0.4)[:, None] + r.normal(
    0, 0.04, (n, 2)
)
print(
    "two rings: k-means",
    round(ari(y, KMeans(2, n_init=5, random_state=0).fit_predict(X)), 2),
    "  spectral",
    round(
        ari(
            y,
            SC(
                2, affinity="nearest_neighbors", n_neighbors=8, random_state=0
            ).fit_predict(X),
        ),
        2,
    ),
)
W = kg(X, 8).toarray()
W = np.maximum(W, W.T)
d = W.sum(1)
L = np.eye(n) - W / np.sqrt(np.outer(d, d))
val, vec = np.linalg.eigh(L)
print("smallest numbers:", val[:4].round(3) + 0.0, "-> two zeros = two parts")
print(
    "by hand:",
    round(ari(y, KMeans(2, n_init=5, random_state=0).fit_predict(vec[:, :2])), 2),
)
~~~
% Two circles of friends in one room. They stand mixed, but if you follow who talks to whom, you see both at once.
! The way you connect the points decides everything. Too few neighbours: it falls apart. Too many: all is one.
? How do you see the number of groups? || In the smallest eigenvalues: the number of zeros is the number of separate parts, and the first large gap suggests k.
@ Where does k-means fail? | Rings and moons | Round heaps | Two points | Large data only || It only knows centres.
@ What is built first? | A network of neighbours | A tree | A line | A mean || Who is connected with whom.
@ What is its limit? | Many thousands of rows | Few rows | Rings | Numbers || Eigenvectors of a large table.

=== b-kproto | Clustering when the columns are mixed | 6 | gower, k-medoids, mixed data, categorical clustering
> For numbers take the distance, for categories "same or not", and add up fairly.
& grid: column, Ana, Leo, distance | age, 30, 40, 10 of 50 = 0.2 | city, Austin, Dallas, 1 | has a dog, yes, yes, 0 | ==mean==, , , ==0.4==
~~~
import numpy as np, pandas as pd

r = np.random.default_rng(0)
n = 150
k = np.repeat([0, 1, 2], 50)
d = pd.DataFrame(
    {
        "age": r.normal([25, 45, 45], [4, 6, 6], (50, 3)).T.ravel(),
        "eur": r.normal([20, 80, 30], 10, (50, 3)).T.ravel(),
        "how": np.where(
            r.random(n) < 0.85, np.array(["app", "shop", "shop"])[k], "web"
        ),
        "kids": np.where(r.random(n) < 0.85, np.array(["no", "yes", "no"])[k], "yes"),
    }
)
G = np.zeros((n, n))
for c in d:
    v = np.array(d[c].tolist())
    G += (
        (abs(v[:, None] - v) / np.ptp(v)).astype(float)
        if d[c].dtype == float
        else (v[:, None] != v)
    )
G /= 4
best = None
for s in range(10):
    m = r.choice(n, 3, False)
    for _ in range(20):
        w = G[:, m].argmin(1)
        m = np.array(
            [
                np.where(w == j)[0][G[np.ix_(w == j, w == j)].sum(1).argmin()]
                for j in range(3)
            ]
        )
    if best is None or G[:, m].min(1).sum() < best[0]:
        best = (G[:, m].min(1).sum(), m, w)
print(d.iloc[best[1]].round(0).to_string(index=False))
print("groups found:", pd.crosstab(k, best[2]).values.tolist())
~~~
% How similar are two people? A bit of age, a bit of town, a bit of "do you like dogs?".
! Turning categories into 0-1 columns and running k-means works badly: ten columns for the town drown the age.
? What is a medoid? || A real member as the centre: "a typical customer is Mrs. Kim". You can call her. The mean customer with 1.7 children and 40% dog does not exist.
@ Distance of two different cities? | 1 | 0 | 0.5 | The kilometres || Same or not.
@ Why divide the age by its range? | So that each column counts the same | To save space | For the sign | For the name || From 0 to 1.
@ The advantage of a medoid? | It is a real example | It is faster | It is smaller | It needs no distance || You can show it.

=== b-fm | Factorization machines and implicit feedback | 5 | factorization machine, implicit feedback, bpr, negative sampling
> Clicks only say yes. So learn: what was clicked should stand above what was not.
& flow: Ana clicked A > draw a B she did not click > push A up and B down > repeat
~~~
import numpy as np

r = np.random.default_rng(0)
U, I, k = 200, 100, 8
P, Q = r.normal(size=(U, 4)), r.normal(size=(I, 4))
score = P @ Q.T + r.normal(0, 0.7, (U, 100)) + np.linspace(1.5, -1.5, I)
like = np.argsort(-score)[:, :12]
test, train = like[:, ::4], [set(np.delete(like[u], [0, 4, 8])) for u in range(U)]
p, q, b = r.normal(0, 0.1, (U, k)), r.normal(0, 0.1, (I, k)), np.zeros(I)
pairs = [(u, i) for u in range(U) for i in train[u]]

def hit(S):
    S = S.copy()
    [S[u].put(list(train[u]), -9e9) for u in range(U)]
    return np.mean(
        [np.isin(np.argsort(-S[u])[:10], test[u]).sum() / 3 for u in range(U)]
    ).round(3)

print(
    "by chance",
    round(10 / 91, 3),
    " popular",
    hit(np.tile(np.bincount([i for _, i in pairs], minlength=I), (U, 1)).astype(float)),
)
for ep in range(60):
    for n in r.permutation(len(pairs)):
        u, i = pairs[n]
        j = r.integers(I)
        if j in train[u]:
            continue
        g = 1 / (1 + np.exp(p[u] @ (q[i] - q[j]) + b[i] - b[j]))
        pu = p[u].copy()
        p[u] += 0.05 * (g * (q[i] - q[j]) - 0.02 * p[u])
        q[i] += 0.05 * (g * pu - 0.02 * q[i])
        q[j] += 0.05 * (-g * pu - 0.02 * q[j])
        b[i] += 0.05 * g
        b[j] -= 0.05 * g
print("learned from pairs (BPR):", hit(p @ q.T + b))
~~~
% You see what a guest eats from the buffet. What he left may taste bad to him, or he did not see it.
! "Not clicked" is not "does not like". Treat it as weak evidence only.
? What does a factorization machine add? || It gives a vector to everything, also to the hour, the device, the category, and multiplies all pairs. So it can use side information, and new things get a chance.
@ What does a click tell you? | Only a yes | Stars from 1 to 5 | A no | The price || Implicit feedback.
@ What does BPR learn? | An order: clicked above not clicked | Stars | Clusters | A mean || From pairs.
@ Where do the "no" examples come from? | Drawn at random from what was not clicked | From stars | From surveys | There are none needed || Negative sampling.

=== b-coldstart | Nobody knows you yet: cold start | 6 | cold start, onboarding, hybrid, bandit, new item
> For new people: popular things, a few questions, the little you know. For new things: their properties and a fair chance.
& flow: day 1: popular in your town > 3 clicks: similar things > 30 clicks: your own model
~~~
import numpy as np

r = np.random.default_rng(0)
G, I = 4, 60
taste = r.dirichlet([0.3] * G, 500)
kind = r.dirichlet([0.3] * G, I)
L = taste @ kind.T
pop = L.mean(0)

def advise(u, clicks):
    if not clicks:
        return pop
    me = kind[clicks].mean(0)
    w = len(clicks) / (len(clicks) + 3)
    return (1 - w) * pop / pop.max() + w * (kind @ me) / (kind @ me).max()

best = np.sort(L, 1)[:, -5:].mean()
for n in (0, 1, 3, 10):
    print(
        n,
        "clicks known: how good are the 5 suggestions?",
        f"{np.mean([L[u][np.argsort(-advise(u, list(r.choice(I, n, False, L[u] / L[u].sum())) if n else []))[:5]].mean() for u in range(500)]) / best:.0%}",
    )
ask = np.argsort(-kind.max(1))[:12]
print(
    "good first questions show clearly different kinds:",
    kind[ask].argmax(1)[:8].tolist(),
)
~~~
% A new barber asks: "Short or long?" Two questions, and he can begin.
! Ten questions at the door, and half of the guests turn round. Ask two, and learn the rest by watching.
? And new things? || Show them to a few people on purpose, more often if it goes well (a bandit). Until then guess from text and picture: "looks like things that you liked".
@ First visit, you know nothing. What do you show? | What is popular | Nothing | By chance only | The dearest || Perhaps popular in that town.
@ When do you switch to the personal model? | Little by little, with each click | After a year | At once | Never || Mix by the amount of knowledge.
@ How does a new product get clicks? | By being shown on purpose | By waiting | By its age | Not at all || Explore.

=== b-linucb | Bandits that look at who you are | 6 | contextual bandit, linucb, thompson sampling, explore exploit
> For each option: guess how good it is for this person, add a bonus for not knowing, take the highest.
& bars: offer A: guess 40, bonus 2 | offer B: guess 35, bonus 12 | offer C: guess 20, bonus 5
~~~
import numpy as np

r = np.random.default_rng(0)
d, K, T = 4, 4, 3000
W = r.normal(0, 0.5, (K, d))

def run(kind, seed):
    r = np.random.default_rng(seed)
    A = np.array([np.eye(d)] * K)
    b = np.zeros((K, d))
    lost = 0
    for t in range(T):
        x = r.normal(size=d)
        inv = np.linalg.inv(A)
        th = np.einsum("kij,kj->ki", inv, b)
        s = th @ x
        if kind == "ucb":
            s = s + 0.6 * np.sqrt(np.einsum("i,kij,j->k", x, inv, x))
        if kind == "thompson":
            s = np.array(
                [r.multivariate_normal(th[k], 0.25 * inv[k]) @ x for k in range(K)]
            )
        a = (
            r.integers(K)
            if kind == "chance" or (kind == "10% chance" and r.random() < 0.1)
            else s.argmax()
        )
        y = W[a] @ x + r.normal(0, 0.5)
        A[a] += np.outer(x, x)
        b[a] += y * x
        lost += (W @ x).max() - W[a] @ x
    return lost

for k in ("chance", "10% chance", "ucb", "thompson"):
    print(f"{k:<11} lost in {T} rounds: {np.mean([run(k, s) for s in range(2)]):7.0f}")
~~~
% A waiter with a new dish. He offers it to people who look curious, not to everyone and not to nobody.
! If the world changes, old knowledge must fade. Otherwise it stays with yesterday's favourite.
? UCB or Thompson? || UCB: be hopeful, take the highest possible value. Thompson: draw a possible world and act as if it were true. Thompson is easy to run in parallel and usually as good.
@ What does the bonus reward? | What is not well known yet | What is cheap | What was chosen often | What is old || It gets smaller with each try.
@ What is the context? | What you know about the person | The weather only | The prize | The code || For example age, device, time.
@ What is regret? | What you lost against the best choice | A feeling | The error of the model | The price || Added up over time.

=== b-kde | Smoothing points into a landscape | 5 | kernel density estimation, kde, bandwidth, density
> Put a small hill on each point and add up all the hills.
& plot: minute; how dense|wide hills: 0,0.02 3,0.08 6,0.1 9,0.09 12,0.08 15,0.03|narrow hills: 0,0 2,0.05 4,0.18 6,0.05 8,0.02 10,0.05 12,0.15 14,0.02
~~~
import numpy as np
from sklearn.neighbors import KernelDensity as K
from sklearn.model_selection import GridSearchCV as G

r = np.random.default_rng(1)
x = np.r_[r.normal(4, 1, 120), r.normal(12, 1.2, 80)][:, None]
g = np.linspace(-1, 18, 300)[:, None]
for h in (0.15, 5):
    d = np.exp(K(bandwidth=h).fit(x).score_samples(g))
    print("hill width", h, " tops:", ((d[1:-1] > d[:-2]) & (d[1:-1] > d[2:])).sum())
s = G(K(), {"bandwidth": np.geomspace(0.2, 4, 15)}, cv=20).fit(x[r.permutation(200)])
h = s.best_params_["bandwidth"]
d = np.exp(K(bandwidth=h).fit(x).score_samples(g))
print(
    "chosen by cross-validation:",
    h.round(2),
    " tops:",
    ((d[1:-1] > d[:-2]) & (d[1:-1] > d[2:])).sum(),
)
print(
    "strange points:",
    np.exp(K(bandwidth=h).fit(x).score_samples([[4], [8], [20]])).round(4).tolist(),
)
~~~
% Footprints in the snow. Where many walked, there is a hollow. You see the paths, not the single steps.
! In many columns there is hardly any density left: everything is far away from everything. Up to about five it works.
? How wide should the hills be? || Too narrow: each point is an own top. Too wide: all one hill. Let cross-validation choose, or start with the rule 1.06 · spread · n to the -1/5.
@ What does the width decide? | How smooth it gets | How many points | The mean | The colour || The most important setting.
@ A place with very low density is | strange | common | the mean | a top || So one finds outliers.
@ Difference to a histogram? | No edges, smooth | Fewer points | It counts exactly | No difference || Each point brings its own hill.

=== b-lof | Strange compared with its neighbours | 5 | local outlier factor, lof, local density, anomaly
> A point is strange if it is much lonelier than its own neighbours are.
& plot: x; y|dots town: 1,1 1.1,1.2 0.9,1.1 1.2,0.9|dots village: 6,6 7,8 8,6 6,8|dots strange: 2,2
~~~
import numpy as np
from sklearn.neighbors import LocalOutlierFactor as L, NearestNeighbors as N
from sklearn.ensemble import IsolationForest as I
from sklearn.metrics import average_precision_score as ap

r = np.random.default_rng(0)
X = np.r_[
    r.normal(0, 0.1, (200, 2)),
    r.normal([6, 6], 1.5, (200, 2)),
    r.normal(0, 0.1, (10, 2)) + np.array([0.8, 0.8]),
]
y = np.r_[np.zeros(400), np.ones(10)]
lof = -L(20).fit(X).negative_outlier_factor_
far = N(n_neighbors=20).fit(X).kneighbors()[0].mean(1)
iso = -I(random_state=0).fit(X).score_samples(X)
for n, s in (
    ("lonely compared with neighbours", lof),
    ("simply far away", far),
    ("isolation forest", iso),
):
    print(f"{n:<32} finds them: {ap(y, s):.2f}")
print(
    "typical values: normal",
    np.median(lof[:400]).round(2),
    " strange",
    np.median(lof[400:]).round(1),
)
~~~
% One neighbour 200 metres away is normal in the countryside. In the city it would be a ghost house.
! For new points you need «novelty=True». Otherwise it only judges those it was trained on.
? What does the number say? || 1: as dense as the neighbours. 1.5: clearly lonelier. 5: very strange. But the limit depends on your data, so look at the top list.
@ LOF of 1 means | normal | very strange | an error | alone || As dense as its neighbours.
@ When is it better than "far away"? | If there are dense and thin areas | If all is equally dense | Never | With one column || Town and village.
@ If many strange ones stand together, | they hide each other | they are found more easily | they are deleted | nothing happens || Take more neighbours than such a group has.

=== b-bayeslin | Linear regression that knows its doubts | 5 | bayesian linear regression, posterior, predictive, uncertainty
> Not one line, but all lines that fit, with the likely ones thicker.
& plot: x; y|dots data: 2,3 3,4.2 4,4.8|~upper: 0,3 3,4.8 8,12|~lower: 0,-0.5 3,3.4 8,6|middle: 0,1.2 3,4 8,8.9
~~~
import numpy as np

r = np.random.default_rng(0)
s2 = 0.25
P = np.eye(2) / 4  # before: weights around 0, spread 2

def post(x, y):
    A = np.c_[np.ones(len(x)), x]
    V = np.linalg.inv(P + A.T @ A / s2)
    return V @ A.T @ y / s2, V

for n in (3, 30):
    x = r.uniform(2, 4, n)
    m, V = post(x, 1 + 1 * x + r.normal(0, 0.5, n))
    print(
        f"{n} points: start {m[0]:.2f} ± {V[0, 0] ** .5:.2f}, slope {m[1]:.2f} ± {V[1, 1] ** .5:.2f}",
        "  guess at 3:",
        *(f"{m @ a:.1f} ± {np.sqrt(a @ V @ a + s2):.1f}" for a in [np.array([1, 3.0])]),
        "  at 10:",
        *(
            f"{m @ a:.1f} ± {np.sqrt(a @ V @ a + s2):.1f}"
            for a in [np.array([1, 10.0])]
        ),
    )
~~~
% A map drawn by a traveller. Where he walked, there are streets. Beyond that he wrote "here, perhaps, mountains".
! The doubts are only as honest as the model. If the truth is a curve, the straight model is wrong and sure of itself.
? What does it have to do with ridge? || Ridge is exactly its most likely line, if you believe beforehand that the weights are small. The penalty is the belief.
@ Where is the doubt largest? | Far from the data | In the middle of the data | At zero always | Nowhere || At 10 it has seen nothing.
@ Ridge matches which belief? | Weights are small | Weights are large | No noise | Weights are equal || A normal curve around 0.
@ With more data the belief from before | matters less | matters more | must be deleted | becomes 0 || The data speaks louder.

=== b-gpkernel | Building kernels like toys | 5 | gaussian process, kernel composition, periodic, rbf, forecasting
> Add kernels: "and also". Multiply them: "but only together".
& grid: kernel ; says | RBF ; smooth | periodic ; repeats | linear ; goes on in a line | periodic x RBF ; repeats, but slowly changes
~~~
import numpy as np, warnings

warnings.simplefilter("ignore")
from sklearn.gaussian_process import GaussianProcessRegressor as GP
from sklearn.gaussian_process.kernels import (
    RBF,
    ExpSineSquared as Per,
    DotProduct as Lin,
    WhiteKernel as W,
)

r = np.random.default_rng(0)
t = np.arange(0, 8, 1 / 12)[:, None]
y = 2 * t[:, 0] + 3 * np.sin(2 * np.pi * t[:, 0]) + r.normal(0, 0.4, len(t))
a, b = t[:, 0] < 6, t[:, 0] >= 6
for n, k in (
    ("smooth", 10 * RBF(1.0) + W(0.2)),
    ("line + repeats", Lin() + 5 * Per(1.0, 1.0) + W(0.2)),
):
    g = GP(k, normalize_y=True, random_state=0).fit(t[a], y[a])
    p, s = g.predict(t[b], return_std=True)
    print(
        f"{n:<15} two years ahead: off by {abs(p - y[b]).mean():.2f}   says itself ± {s.mean():.2f}   score of the kernel {g.log_marginal_likelihood_value_:.0f}"
    )
~~~
% Building blocks. A long one for the trend, a round one for the season, a rough one for the noise.
! It needs n³ steps. Beyond a few thousand rows you need tricks (inducing points).
? How do you choose without a test set? || By the marginal likelihood: how well does this kernel explain the data, on average over all its functions? It punishes kernels that could explain anything.
@ Trend and season: which kernel? | Linear + periodic | Only RBF | Only noise | RBF x noise || "And also" is plus.
@ What does RBF do far from the data? | It returns to the mean | It goes on in a line | It repeats | It explodes || It knows nothing there.
@ What does the noise kernel describe? | The error of measuring | The trend | The season | The gap || Each point for itself.

=== b-ngboost | Boosting that also predicts the spread | 6 | ngboost, natural gradient, distributional regression, uncertainty
> Two series of trees: one for the middle, one for how unsure it is.
& flow: features > trees for the mean > trees for the log of the spread > a bell for each row
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor as H
from sklearn.tree import DecisionTreeRegressor as T

r = np.random.default_rng(0)
n = 4000
X = r.uniform(-2, 2, (n, 3))
sd = np.exp(0.8 * X[:, 1])
y = 3 * X[:, 0] + r.normal(0, sd)
A, B = slice(0, 3000), slice(3000, n)
m, s = np.full(n, y[A].mean()), np.full(n, np.log(y[A].std()))
for _ in range(150):
    z = (y - m) * np.exp(-s)
    gm, gs = -(y - m), 0.5 * (1 - z**2)  # natural gradients
    m -= 0.1 * T(max_depth=3, min_samples_leaf=20).fit(X[A], gm[A]).predict(X)
    s -= 0.1 * T(max_depth=3, min_samples_leaf=20).fit(X[A], gs[A]).predict(X)
nll = lambda m, s: (s + 0.5 * ((y[B] - m) * np.exp(-s)) ** 2 + 0.919).mean().round(2)
one = H(max_iter=100, max_depth=3).fit(X[A], y[A])
q = np.log((y[A] - one.predict(X[A])).std())
print(
    "same spread for all:",
    nll(one.predict(X[B]), q),
    "  own spread:",
    nll(m[B], s[B]),
    "  perfect:",
    nll(3 * X[B, 0], np.log(sd[B])),
)
for lo, hi in ((-2, -1), (1, 2)):
    k = (X[B, 1] > lo) & (X[B, 1] < hi)
    print(
        f"column 2 from {lo} to {hi}: true spread {sd[B][k].mean():.2f}, predicted {np.exp(s[B][k]).mean():.2f}"
    )
~~~
% Two taxi drivers: "20 minutes." One for a free road, one for the rush hour. The second should add: "or 40."
! It only knows the shape you give it. If the errors are not bell-shaped, choose another one, or use quantiles.
? What is natural about the gradient? || It measures steps by how much the distribution changes, not by the numbers. A step in the spread and one in the mean become comparable, and the training is calm.
@ How many things does it predict for each row? | Two: middle and spread | One | Three classes | None || For a bell curve.
@ With what is it judged? | Log-likelihood or CRPS | Accuracy | R² only | Time || The whole curve counts.
@ When is the same spread for all wrong? | When some cases are harder than others | Never | With many rows | With few columns || Heteroscedastic.

=== b-dpmm | As many clusters as the data needs | 6 | dirichlet process, chinese restaurant process, bayesian nonparametric, gaussian mixture
> A new guest sits at a full table with a high chance, and opens a new one with a small chance.
& bars: table 1, 10 guests 62 | table 2, 5 guests 31 | new table 7
~~~
import numpy as np
from sklearn.mixture import BayesianGaussianMixture as B, GaussianMixture as G

r = np.random.default_rng(0)

def crp(n, a):
    t = []
    [
        (
            t.__setitem__(k, t[k] + 1)
            if (k := r.choice(len(t) + 1, p=np.array(t + [a]) / (i + a))) < len(t)
            else t.append(1)
        )
        for i in range(n)
    ]
    return t

for a in (1, 5):
    print(
        "alpha",
        a,
        " tables after 100 and 1000 guests:",
        np.mean([len(crp(100, a)) for _ in range(20)]).round(1),
        np.mean([len(crp(1000, a)) for _ in range(5)]).round(1),
    )
X = np.r_[
    r.normal([0, 0], 0.5, (200, 2)),
    r.normal([4, 0], 0.5, (100, 2)),
    r.normal([2, 4], 0.5, (50, 2)),
]
m = B(
    n_components=10, weight_concentration_prior=0.01, random_state=0, max_iter=500
).fit(X)
print(
    "allowed 10 groups, used:",
    (m.weights_ > 0.02).sum(),
    np.sort(m.weights_)[::-1][:4].round(2),
)
print(
    "BIC says:",
    min(range(1, 8), key=lambda k: G(k, random_state=0, n_init=3).fit(X).bic(X)),
)
~~~
% A restaurant where people prefer full tables. A few long tables, many small ones. Like real life.
! "It finds the number by itself" is half true. Alpha still decides how gladly it opens a new table.
? Why is that better than trying k from 1 to 20? || You get all in one run, the number may grow with new data, and you keep the doubt: "4 or 5 groups". For many tasks BIC is simpler and good enough.
@ How grows the number of tables with the guests? | Slowly, like the logarithm | Like the guests | Not at all | It doubles || New ones get rarer.
@ A larger alpha gives | more groups | fewer groups | larger groups only | the same || New tables open more easily.
@ What happens to groups that are not needed? | Their weight goes to about 0 | They stay empty with a warning | They are split | They get all points || They are simply not used.

=== b-vi | Fitting a simple shape to a difficult one | 5 | variational inference, elbo, approximation, posterior, bayesian
> Instead of drawing for hours, take a bell curve and push it until it fits the true belief best.
& flow: difficult belief > simple shape with two knobs > turn them until the ELBO is highest
~~~
import numpy as np

r = np.random.default_rng(0)
x = r.normal(size=30)
y = (r.random(30) < 1 / (1 + np.exp(-(1.5 * x)))) * 1.0
logp = (
    lambda w: -(
        np.log1p(np.exp(-np.where(y == 1, 1, -1) * np.multiply.outer(w, x)))
    ).sum(-1)
    - w**2 / 8
)  # likelihood + belief
m, s = 0.0, 0.0
for t in range(3000):
    e = r.normal(size=16)
    w = m + np.exp(s) * e
    g = ((y - 1 / (1 + np.exp(-np.multiply.outer(w, x)))) @ x) - w / 4
    m += 0.01 * g.mean()
    s += 0.01 * ((g * e).mean() * np.exp(s) + 1)
g = np.linspace(-3, 8, 2000)
p = np.exp(logp(g) - logp(g).max())
p /= p.sum()
em = (g * p).sum()
print(f"exact:       {em:.2f} ± {np.sqrt((p * (g - em) ** 2).sum()):.2f}")
print(f"variational: {m:.2f} ± {np.exp(s):.2f}")
S = np.array([[1, 0.9], [0.9, 1]])
print(
    "two linked values: true spread 1, independent bells say",
    np.sqrt(1 / np.linalg.inv(S)[0, 0]).round(2),
)
~~~
% A suit off the rack, let out and taken in. Not made to measure, but ready in five minutes.
! It is usually too sure of itself: the simple shape hides inside the true one and misses the ends.
? What is the ELBO? || How well the shape explains the data, minus how far it is from the belief before. It is always below the true value. The higher, the closer. VAEs are trained with exactly this.
@ What is the gain against sampling? | Speed | Accuracy | Simplicity of the truth | More data || Minutes instead of hours.
@ What is the usual mistake? | Too little spread | Too much spread | A wrong mean always | No mistake || Too sure.
@ Where is it built in? | In variational autoencoders | In k-means | In SQL | In trees || The ELBO is their loss.

=== b-crf | Labels that must fit each other: CRF | 5 | conditional random field, viterbi, sequence labelling, ner, structured
> Do not judge each word alone. Look for the best whole row of labels.
& flow: B-PER > I-PER > O > B-LOC | after O there may be no I-PER
~~~
import numpy as np

L = ["O", "B", "I"]
words = ["Dr", "Ana", "Lopez", "lives", "here"]
E = np.array(
    [[1.2, 1.0, 0.1], [0.4, 2.0, 0.3], [1.1, 0.2, 1.0], [2, 0.1, 0.1], [2, 0.1, 0.2]]
)  # what each word alone says
T = np.array([[0.5, 0.3, -9], [0, -1, 1.0], [0.2, -1, 0.5]])
start = np.array([0, 0, -9])  # what may follow what

def viterbi(E):
    s, back = start + E[0], []
    for e in E[1:]:
        q = s[:, None] + T
        back.append(q.argmax(0))
        s = q.max(0) + e
    p = [s.argmax()]
    for b in back[::-1]:
        p.append(b[p[-1]])
    return p[::-1], s.max()

p, best = viterbi(E)
print("each alone:  ", [L[i] for i in E.argmax(1)])
print("best whole row:", [L[i] for i in p])
a = start + E[0]
for e in E[1:]:
    a = np.log(np.exp(a[:, None] + T).sum(0)) + e
Z = np.log(np.exp(a).sum())
from itertools import product

print(
    "chance of this row:",
    np.exp(best - Z).round(2),
    " check over all",
    len(L) ** 5,
    "rows:",
    np.isclose(
        Z,
        np.log(
            sum(
                np.exp(
                    start[q[0]]
                    + sum(E[i, q[i]] for i in range(5))
                    + sum(T[q[i], q[i + 1]] for i in range(4))
                )
                for q in product(range(3), repeat=5)
            )
        ),
    ),
)
~~~
% A sentence in bad handwriting. You guess single words by looking at the ones next to them.
! Good networks need it less, because they see the context themselves. But it still prevents impossible rows of labels.
? Why not try all rows? || With 9 labels and 30 words there are 9 to the 30. Viterbi goes from left to right and only remembers the best way to each label. That is 30 times 81 small steps.
@ What does the table T say? | What likes to follow what | What each word means | The order of words | The length || The transitions.
@ What does Viterbi find? | The best whole row | The best single label | The mean | All rows || With little work.
@ Why "conditional"? | It models labels given the words | It has conditions in the contract | It is slow | It is random || Not the words themselves.

=== b-randfeat | Kernels for many rows: random features | 5 | random fourier features, nystrom, kernel approximation, scaling
> Turn the kernel into a few hundred ordinary columns, then use a linear model.
& flow: x > 300 random waves > linear model | n³ becomes n
~~~
import numpy as np
from sklearn.svm import SVC
from sklearn.linear_model import RidgeClassifier as R
from sklearn.kernel_approximation import RBFSampler as F, Nystroem as N
from sklearn.pipeline import make_pipeline as P

r = np.random.default_rng(0)
n = 7000
X = r.normal(size=(n, 4))
y = (np.sin(2 * X[:, 0]) + X[:, 1] * X[:, 2] > 0).astype(int)
a, b = slice(0, 6000), slice(6000, n)
for name, m in (
    ("linear", R()),
    ("full kernel", SVC(gamma=0.3, C=3)),
    ("300 waves", P(F(gamma=0.3, n_components=300, random_state=0), R())),
    ("300 examples", P(N(gamma=0.3, n_components=300, random_state=0), R())),
):
    print(f"{name:<13} right {m.fit(X[a], y[a]).score(X[b], y[b]):.3f}")
print(
    "table of all pairs:",
    f"{6000 ** 2:,} numbers;   300 columns: {6000 * 300:,};   with a million rows: {10 ** 12:,} or {3 * 10 ** 8:,}",
)
w, c = r.normal(0, np.sqrt(0.6), (4, 5000)), r.uniform(0, 2 * np.pi, 5000)
z = lambda v: np.sqrt(2 / 5000) * np.cos(v @ w + c)
print(
    "kernel",
    np.exp(-0.3 * ((X[0] - X[1]) ** 2).sum()).round(3),
    " from waves",
    (z(X[0]) @ z(X[1])).round(3),
)
~~~
% You do not have to know every guest personally. Three hundred typical ones are enough to guess what the rest will like.
! More columns, more accuracy, more work. Double them until the score no longer rises.
? Waves or examples? || Nyström uses real rows as examples and often needs fewer columns, because it follows the data. The random waves do not look at the data, so they are easy to share out over many machines.
@ What does the trick save? | The large table of all pairs | The labels | The test | The columns || n times n does not fit.
@ What comes after it? | A linear model | Another kernel | A tree only | Nothing || Quick, also for millions.
@ Where do the frequencies come from? | From a distribution that fits the kernel | From the labels | From the user | From zero || A bell for the RBF kernel.

=== b-qlearn | Learning by trying: Q-learning by hand | 6 | q-learning, reinforcement learning, bellman, epsilon greedy, value
> Q says how good a step is: what you get now, plus the best you can get from there.
& cells: start . . hole . *goal* | each step costs 1, the goal brings 10
~~~
import numpy as np

r = np.random.default_rng(0)
M = ["S...", ".X.X", "...X", "X..G"]
mv = [(0, 1), (1, 0), (0, -1), (-1, 0)]
Q = np.zeros((4, 4, 4))

def step(s, a):
    i, j = s[0] + mv[a][0], s[1] + mv[a][1]
    i, j = (i, j) if 0 <= i < 4 and 0 <= j < 4 else s
    c = M[i][j]
    return (i, j), {"X": -10, "G": 10}.get(c, -1), c in "XG"

hist = []
for ep in range(2000):
    s, done, tot = (0, 0), False, 0
    while not done:
        a = r.integers(4) if r.random() < 0.2 else Q[s].argmax()
        t, R, done = step(s, a)
        tot += R
        Q[s][a] += 0.2 * (R + (0 if done else 0.95 * Q[t].max()) - Q[s][a])
        s = t
    hist.append(tot)
print(
    "mean result, first 50:",
    np.mean(hist[:50]).round(1),
    "  last 500:",
    np.mean(hist[-500:]).round(1),
)
s, way, done = (0, 0), [(0, 0)], False
while not done:
    s, _, done = step(s, Q[s].argmax())
    way.append(s)
print("best way:", way)
print("value of the start:", Q[0, 0].max().round(2))
~~~
% A child learns to ride a bike. Falling hurts, arriving is great. Nobody writes down the angles.
! A bad reward teaches bad things. If you pay for each box moved, it moves the same box back and forth.
? Why do you also need chance? || Without it the first way that works stays for ever, even if a better one is next to it. With it you pay a little for each try. Lower it slowly.
@ What does Q(state, step) say? | How good this step is in the long run | How long it takes | What is allowed | The name || Reward now plus later.
@ What does 0.95 (gamma) do? | Later counts a bit less | The speed of learning | The chance to try | The noise || A bird in the hand.
@ When is a table no longer enough? | With very many states | With two rewards | With holes | Never || Then a network guesses Q.

=== b-mcts | Thinking ahead by playing: tree search | 6 | mcts, monte carlo tree search, ucb, alphago, planning
> Play thousands of random games from here, and look more closely at the moves that win.
& cycle: choose a promising move > play to the end > write down who won > pass it up the tree
~~~
import math, random

random.seed(0)
W = [
    (0, 1, 2),
    (3, 4, 5),
    (6, 7, 8),
    (0, 3, 6),
    (1, 4, 7),
    (2, 5, 8),
    (0, 4, 8),
    (2, 4, 6),
]
win = lambda b: next(
    (b[x] for x, y, z in W if b[x] != "." and b[x] == b[y] == b[z]), None
)
free = lambda b: [i for i in range(9) if b[i] == "."]
put = lambda b, i, p: b[:i] + p + b[i + 1 :]
other = {"X": "O", "O": "X"}

def think(b, me, n):
    N, S, kids = {}, {}, {}
    for _ in range(n):
        path, c, p = [(b, me)], b, me
        while not win(c) and free(c):
            k = kids.setdefault((c, p), [(put(c, i, p), other[p]) for i in free(c)])
            new = [q for q in k if q not in N]
            c, p = (
                random.choice(new)
                if new
                else max(
                    k,
                    key=lambda q: S[q] / N[q]
                    + 1.4 * math.sqrt(math.log(N[path[-1]]) / N[q]),
                )
            )
            path.append((c, p))
            if new:
                break
        while not win(c) and free(c):
            c, p = put(c, random.choice(free(c)), p), other[p]
        for q in path:
            N[q] = N.get(q, 0) + 1
            S[q] = S.get(q, 0) + (
                1 if win(c) == other[q[1]] else 0.5 if not win(c) else 0
            )
    k = kids[b, me]
    m = max(k, key=lambda q: N[q])
    return next(i for i in range(9) if m[0][i] != b[i]), round(S[m] / N[m], 2)

print("must block at 2:", think("XX..O....", "O", 2000))
print("can win at 5:   ", think("XX.OO...X", "O", 2000))
print("empty board:    ", think("." * 9, "X", 4000))
~~~
% A chess player says: "I feel that this move is good." Then he thinks it through, for three moves. Not for all thirty.
! Pure chance games judge badly if one single answer is deadly. More games, or a network as adviser, help.
? What did AlphaGo add? || Two networks: one says which moves are worth looking at, the other how good a position is, without playing to the end. The search improves the network, and the network the search.
@ Which move does it take at the end? | The one tried most often | The first one | The last one | Any || Most steady.
@ What does the root part of the formula reward? | Moves that were seldom tried | Moves that win | Long games | Nothing || Curiosity.
@ Why is it good for large games? | It does not have to look at everything | It knows all games | It needs no computer | It never loses || It grows where it pays off.

=== b-pagerank | Who is important in a network? PageRank | 5 | pagerank, centrality, random walk, eigenvector, graph
> You are important if important ones point at you.
& hub: C | A points here | B points here | D points here
~~~
import numpy as np

E = [
    ("A", "B"),
    ("A", "C"),
    ("B", "C"),
    ("C", "A"),
    ("D", "C"),
    ("E", "D"),
    ("F", "D"),
    ("G", "D"),
]
N = sorted({x for e in E for x in e})
n = len(N)
A = np.zeros((n, n))
for a, b in E:
    A[N.index(b), N.index(a)] = 1
M = A / A.sum(0)

def rank(jump, d=0.85, k=100):
    p = np.ones(n) / n
    for _ in range(k):
        p = d * M @ p + (1 - d) * jump
    return p

p = rank(np.ones(n) / n)
print("number of links:", dict(zip(N, A.sum(1).astype(int).tolist())))
print("PageRank:       ", dict(zip(N, p.round(2).tolist())))
print("important for E:", dict(zip(N, rank(np.eye(n)[N.index("E")]).round(2).tolist())))
r = np.random.default_rng(0)
x, c = 0, np.zeros(n)
for _ in range(50_000):
    x = r.integers(n) if r.random() > 0.85 else r.choice(n, p=M[:, x])
    c[x] += 1
print("by walking:     ", dict(zip(N, (c / c.sum()).round(2).tolist())))
~~~
% In the village everyone knows who counts. Not the one with the most friends, but the one the mayor asks.
! D has three links, but only from unknown ones. A has one, from the most important. Counting links is not enough.
? What is the jump for? || The walker gets bored and starts somewhere else in 15% of the steps. Without it he would be caught in dead ends and circles. If he always jumps back to one page, you get what is important for that page.
@ What does PageRank measure? | How often a random walker is there | The number of links | The size | The age || The share of time.
@ Why is A more important than D here? | C, the most important, points at A | A has more links | A comes first | D is new || Who links counts.
@ Used beyond the web for | people, genes, suggestions, texts | only pages | prices | colours || Any network.

=== b-node2vec | Places in a network as numbers | 5 | node embedding, deepwalk, node2vec, link prediction, graph
> Walk around at random and treat the walks as sentences. Then learn word vectors.
& flow: network > random walks > "sentences" of nodes > vectors > similar = nearby
~~~
import numpy as np

r = np.random.default_rng(0)
n = 60
g = np.repeat([0, 1, 2], 20)
P = np.where(g[:, None] == g, 0.3, 0.02)
A = np.triu(r.random((n, n)) < P, 1)
hid = np.triu(A & (r.random((n, n)) < 0.2), 1)
A = A & ~hid
A = A | A.T
A[A.sum(1) == 0, 0] = True
nb = [np.where(a)[0] for a in A]
C = np.zeros((n, n))
for s in range(n):
    for _ in range(40):
        w = [s]
        for _ in range(15):
            w.append(r.choice(nb[w[-1]]) if len(nb[w[-1]]) else s)
        for i in range(16):
            for j in range(max(0, i - 3), i):
                C[w[i], w[j]] += 1
                C[w[j], w[i]] += 1
S = np.log(np.maximum(C * C.sum() / (C.sum(1, keepdims=True) * C.sum(0) + 1e-9), 1))
U, s, _ = np.linalg.svd(S)
V = U[:, :8] * np.sqrt(s[:8])
V /= np.linalg.norm(V, axis=1, keepdims=True)
D = V @ V.T
np.fill_diagonal(D, -9)
print(
    "nearest neighbour is from the same group:", (g[D.argmax(1)] == g).mean().round(2)
)
i, j = np.where(hid)
no = np.array(
    [(a, b) for a in range(n) for b in range(a) if not A[a, b] and not hid[b, a]]
)
q = no[r.integers(len(no), size=3000)]
print(
    "a hidden link looks closer than a missing one in",
    f"{(r.choice(D[i, j], 3000) > D[q[:, 0], q[:, 1]]).mean():.0%}",
    "of the cases",
)
~~~
% Tell me with whom you walk, and I will tell you who you are.
! A new person in the network has no vector yet. Methods such as GraphSAGE work it out from the neighbours and properties.
? What does node2vec add to DeepWalk? || Two knobs for the walk: stay close to home (roles, structure) or go far (groups). So you decide what "similar" should mean.
@ What are the "sentences"? | Random walks | Texts by people | Links | Labels || Nodes instead of words.
@ What can you do with the vectors? | Groups, new links, features for a model | Only draw | Only sort | Nothing || Like any numbers.
@ Who has similar vectors? | Those met on the same walks | Those with the same name | Neighbours in the list | All || The same surroundings.

=== b-gcnhand | A graph network in twenty lines | 5 | gnn, graph convolution, message passing, node classification
> Each node takes the mean of its neighbours and itself, then turns it a little. Twice, and it knows its surroundings.
& flow: own numbers > mean with neighbours > weights > mean with neighbours > weights > class
~~~
import numpy as np

r = np.random.default_rng(0)
n = 200
y = r.integers(0, 2, n)
P = np.where(y[:, None] == y, 0.06, 0.01)
A = np.triu(r.random((n, n)) < P, 1)
A = (A | A.T) * 1.0 + np.eye(n)
d = A.sum(1)
G = A / np.sqrt(np.outer(d, d))
X = np.c_[np.where(y == 1, 1, -1)[:, None] * 0.4 + r.normal(size=(n, 5)), np.ones(n)]
tr = r.permutation(n)[:20]
te = np.setdiff1d(np.arange(n), tr)

def run(G):
    q = np.random.default_rng(1)
    W, V = q.normal(0, 0.3, (6, 8)), q.normal(0, 0.3, 8)
    for _ in range(400):
        H = np.tanh(G @ X @ W)
        o = G @ H @ V
        p = 1 / (1 + np.exp(-o))
        e = np.zeros(n)
        e[tr] = (p - y)[tr] / len(tr)
        b = G.T @ e
        gV = H.T @ b
        gW = (G @ X).T @ (np.outer(b, V) * (1 - H**2))
        V -= 0.3 * (gV + 0.01 * V)
        W -= 0.3 * (gW + 0.01 * W)
    return ((p > 0.5) == y)[te].mean().round(2)

print(
    "only the own numbers:",
    run(np.eye(n)),
    "   with the neighbours:",
    run(G),
    "   (20 labels, 180 to guess)",
)
Z = X[:, :5].copy()
for k in range(1, 31):
    Z = (A / d[:, None]) @ Z
    if k in (1, 2, 5, 30):
        print("after", k, "rounds the nodes differ by", Z.std(0).mean().round(3))
~~~
% A rumour in a village. After one evening you know what your neighbours know. After two, what their neighbours know.
! More layers are not better: after ten rounds all have become the same (over-smoothing).
? How do attention and GCN differ? || GCN: every neighbour counts by a fixed rule. GAT: the network learns which neighbour matters. GraphSAGE draws only a few neighbours, so that it works for giant networks.
@ What does one layer do? | It mixes in the direct neighbours | It sorts nodes | It deletes links | It adds nodes || One step on the network.
@ Two layers see | neighbours of neighbours | everything | only themselves | two nodes || Two steps.
@ What is over-smoothing? | All nodes become alike | Too little training | A flat picture | Too few links || Too many rounds.

=== b-symbolic | Finding a formula: symbolic regression | 6 | symbolic regression, genetic programming, sindy, interpretable, equation
> Do not look for weights, look for the formula itself: which parts, put together, explain the data?
& flow: many building blocks: x, x², sin x, 1/x > keep the few that count > a formula you can read
~~~
import numpy as np

r = np.random.default_rng(0)
L = np.linspace(0.2, 3, 25)
T = 2 * np.pi * np.sqrt(L / 9.81) * (1 + r.normal(0, 0.005, 25))
b = np.polyfit(np.log(L), np.log(T), 1)
print(f"pendulum: T = {np.exp(b[1]):.2f} * L^{b[0]:.2f}     (physics: 2.01 * L^0.5)")
dt = 0.01
x = np.empty((2000, 2))
x[0] = 10, 5
for i in range(1999):
    u, v = x[i]
    x[i + 1] = x[i] + dt * np.array(
        [1.0 * u - 0.1 * u * v, 0.075 * u * v - 1.5 * v]
    )  # hares and foxes
dx = np.diff(x, axis=0) / dt
dx = dx + r.normal(0, 0.05, dx.shape)
u, v = x[:-1].T
names = ["1", "h", "f", "h*h", "h*f", "f*f", "sin h"]
B = np.c_[np.ones(1999), u, v, u * u, u * v, v * v, np.sin(u)]
for k, who in enumerate(("hares", "foxes")):
    on = np.ones(7, bool)
    for _ in range(10):
        w = np.zeros(7)
        w[on] = np.linalg.lstsq(B[:, on], dx[:, k], rcond=None)[0]
        on = abs(w) > 0.03
    print(
        f"change of {who} =",
        " ".join(f"{w[i]:+.3f}*{names[i]}" for i in np.where(on)[0]),
    )
~~~
% Kepler looked at tables of numbers for years. In the end he had one line: T² = a³.
! With enough building blocks you can explain anything. Take the shortest formula that is good enough, and test it outside the data.
? How do the large tools work? || PySR and others breed formulas: they mix and change them by chance, and the good, short ones survive. At the end you get a list: longer formula, smaller error. You choose the bend.
@ What is the result? | A formula you can read | A black box | A table | A tree || Something for a textbook.
@ Why remove small weights again and again? | So that only a few parts stay | To save memory | To add noise | For speed || Sparse.
@ What shows that the formula is right? | It also holds outside the data | It is long | The error is 0 | It has a sine || Laws travel.

=== b-garch | Calm and stormy times: predicting the spread | 6 | garch, volatility clustering, arch, value at risk
> The direction of prices is hardly predictable. How wild tomorrow will be is.
& plot: day; spread|calm, storm, calm: 1,1 20,1.1 25,2.8 32,2.2 45,1.4 60,1.1
~~~
import numpy as np
from scipy.optimize import minimize

r = np.random.default_rng(0)
n = 3000
w, a, b = 0.05, 0.1, 0.85
h, x = np.empty(n), np.empty(n)
h[0] = 1
for t in range(n):
    if t:
        h[t] = w + a * x[t - 1] ** 2 + b * h[t - 1]
    x[t] = np.sqrt(h[t]) * r.normal()
ac = lambda z: np.corrcoef(z[1:], z[:-1])[0, 1].round(2)
print("like the day before: changes", ac(x), "  their size", ac(abs(x)))

def path(p):
    s = np.empty(n)
    s[0] = x.var()
    [
        s.__setitem__(t, p[0] + p[1] * x[t - 1] ** 2 + p[2] * s[t - 1])
        for t in range(1, n)
    ]
    return s

def nll(q):
    p = np.exp(q)
    return 1e9 if p[1] + p[2] >= 1 else (np.log(s := path(p)) + x**2 / s).sum() / 2

p = np.exp(
    minimize(
        nll, np.log([0.1, 0.1, 0.7]), method="Nelder-Mead", options={"maxiter": 150}
    ).x
)
print("found", p.round(2), " true", [w, a, b])
s = np.sqrt(path(p))
wild = s > np.quantile(s, 0.8)
for name, lim in (
    ("one limit for all days", 1.65 * x.std()),
    ("limit by the forecast", 1.65 * s),
):
    bad = x < -lim
    print(
        f"{name:<23} broken on {bad[~wild].mean():.1%} of calm and {bad[wild].mean():.1%} of wild days (wanted 5%)"
    )
~~~
% The weather at sea. Nobody knows if the next wave comes from the left or right. But after a high one comes another high one.
! It says nothing about up or down. And it assumes that tomorrow's storm is like yesterday's. This is no investment advice.
? What do the three numbers mean? || A small base, a part for yesterday's shock (a), a part for yesterday's calm or wildness (b). a + b close to 1: storms last long. After 1 / (1 - a - b) days they have mostly blown over.
@ What can be forecast? | The size of the swings | The direction | The exact price | Nothing || Wild days come in groups.
@ a + b = 0.98 means | storms last long | no storms | a mistake | storms end at once || A long memory.
@ A fixed limit is broken | mostly in wild times | equally always | on calm days | never || It does not breathe with the sea.

=== b-hawkes | Events that cause more events | 5 | hawkes process, self-exciting, point process, aftershock, cascade
> Each event raises the chance of the next one for a while, then it fades.
& plot: time; chance of an event|with a cascade: 0,0.5 2,0.5 2.1,1.8 3,1.2 3.1,2.4 4,1.6 6,0.8 9,0.5
~~~
import numpy as np
from scipy.optimize import minimize

r = np.random.default_rng(0)
mu, a, b, T = 0.5, 0.6, 1.5, 800  # each event brings 0.6 more on average
t, x = [], 0.0
while True:
    top = mu + a * b * sum(np.exp(-b * (x - s)) for s in t[-60:])
    x += r.exponential(1 / top)
    if x > T:
        break
    if r.random() < (mu + a * b * sum(np.exp(-b * (x - s)) for s in t[-60:])) / top:
        t.append(x)
t = np.array(t)
c = np.histogram(t, np.arange(0, T, 5))[0]
print(
    len(t),
    "events; expected",
    mu * T / (1 - a),
    "  counts per 5 units: mean",
    c.mean().round(1),
    "variance",
    c.var().round(1),
    "(pure chance: equal)",
)

def nll(q):
    m, a, b = np.exp(q)
    A = 0
    l = np.log(m)
    for d in np.diff(t):
        A = np.exp(-b * d) * (1 + A)
        l += np.log(m + a * b * A)
    return m * T + a * (1 - np.exp(-b * (T - t))).sum() - l

p = np.exp(minimize(nll, [0, -1, 0], method="Nelder-Mead").x)
print(
    "found: own events",
    p[0].round(2),
    " children per event",
    p[1].round(2),
    " fades with",
    p[2].round(2),
)
print("caused by others:", f"{1 - p[0] * T / len(t):.0%}")
~~~
% One person claps. Then the hall claps. One coughs, and suddenly everyone has to cough.
! If each event brings more than one other on average, it explodes. The number of children must stay below 1.
? How do you tell "caused by others" from "it was a busy day"? || Hard. Both make heaps. Let the base rate change with hour and weekday first. What is still in heaps after that is the cascade.
@ Children per event 0.5. How many in total from one? | 2 | 0.5 | 1.5 | endless || 1 / (1 - 0.5).
@ Compared with Poisson the counts are | more in heaps | more even | equal | zero || Variance larger than the mean.
@ Where does it fit? | Aftershocks, shares of a post, calls | Rolling dice | Heights | Prices of houses || One event calls the next.

=== b-lp | From forecast to decision: optimisation | 5 | linear programming, optimization, assignment, integer programming, prescriptive
> A forecast says what will happen. Optimisation says what you should do, within your limits.
& flow: forecast of demand > limits: hours, stock, money > best plan > price of each limit
~~~
import numpy as np
from scipy.optimize import (
    linprog,
    milp,
    LinearConstraint as C,
    Bounds,
    linear_sum_assignment as assign,
)

gain = np.array([5.0, 4, 3])
need = np.array([[2, 3, 1], [4, 1, 2], [3, 4, 2.0]])
have = np.array([50, 110, 80.0])
s = linprog(-gain, A_ub=need, b_ub=have, method="highs")
print(
    "make",
    s.x.round(1),
    " profit",
    round(-s.fun, 1),
    "  one more hour is worth",
    (-s.ineqlin.marginals).round(2),
)
m = milp(
    -gain,
    constraints=C(need, -np.inf, have),
    integrality=np.ones(3),
    bounds=Bounds(0, np.inf),
)
print("whole pieces only:", m.x, " profit", -m.fun)
cost = np.array([[9, 2, 7], [6, 4, 3], [5, 8, 1.0]])
i, j = assign(cost)
print(
    "who does which job:",
    j.tolist(),
    "cost",
    cost[i, j].sum(),
    "  each takes the cheapest free one:",
    2 + 3 + 5,
)
risk, val = np.array([0.9, 0.6, 0.5, 0.4]), np.array([30, 80, 90, 20])
print(
    "two inspectors, choose by risk x harm:",
    np.argsort(-risk * val)[:2].tolist(),
    " not by risk alone:",
    np.argsort(-risk)[:2].tolist(),
)
~~~
% The weather report says rain. Whether you take the car, the umbrella or stay at home is another question.
! An exact plan from a wrong forecast is exactly wrong. Plan for several futures, not only for the mean.
? What does the price of a limit tell you? || How much more you would earn with one more hour. 0 means: there is enough of it. That is worth more in a meeting than the plan itself.
@ What does a model need so that it helps? | A decision that hangs on it | More layers | A chart | A name || Otherwise it is only interesting.
@ A shadow price of 0 means | the limit does not hurt | it is free to buy | a mistake | no profit || Something is left over.
@ Whole pieces only makes the problem | harder | easier | smaller | wrong || Rounding is not enough.

=== b-evolve | Searching without slopes: evolution and cooling | 5 | genetic algorithm, simulated annealing, cma-es, black box optimization
> Change a little by chance, keep what is good, and sometimes accept something worse to get out of a hole.
& plot: steps; length of the tour|only better ones: 0,52 100,34 300,31 1000,31|~cooling: 0,52 100,45 300,33 600,28 1000,27
~~~
import numpy as np

r = np.random.default_rng(1)
C = r.random((25, 2))
D = np.linalg.norm(C[:, None] - C, axis=2)
ln = lambda t: D[t, np.roll(t, -1)].sum()

def tour(hot, seed):
    q = np.random.default_rng(seed)
    t = q.permutation(25)
    l = ln(t)
    for k in range(12_000):
        i, j = sorted(q.integers(0, 26, 2))
        s = t.copy()
        s[i:j] = s[i:j][::-1]
        m = ln(s)
        if m < l or q.random() < np.exp(-(m - l) / (hot * 0.9993**k + 1e-9)):
            t, l = s, m
    return l

for name, h in (("only better ones", 0), ("cooling", 0.5)):
    v = [tour(h, s) for s in range(3)]
    print(f"{name:<17} mean {np.mean(v):.2f}  best {min(v):.2f}")
f = lambda X: 20 + (X**2 - 10 * np.cos(2 * np.pi * X)).sum(
    -1
)  # full of holes, best value 0
P = r.uniform(-5, 5, (60, 2))
for g in range(80):
    e = P[np.argsort(f(P))[:15]]
    P = np.r_[
        e[:3],
        e[r.integers(15, size=57)] * 0.5
        + e[r.integers(15, size=57)] * 0.5
        + r.normal(0, 1.5 * 0.93**g, (57, 2)),
    ]
print("evolution found", P[f(P).argmin()].round(3), "value", f(P).min().round(4))
~~~
% Hot metal: the atoms still jump about and find good places. Cooled slowly it gets hard, quickly it gets brittle.
! If you do have a slope, use it. With a million weights blind searching is hopeless.
? When do you take it? || When each try gives only one number and no slope: routes, timetables, shapes of a wing, settings of a machine. If each try is expensive, Bayesian optimisation is better.
@ Why accept something worse at times? | To get out of a hole | By mistake | To save time | To sort || Later less and less.
@ What does "cooling" mean here? | Accept worse ones more rarely | The computer | Fewer cities | Smaller numbers || At the end only better ones.
@ What does evolution keep? | The best, mixed and changed a little | All | The oldest | The mean || Generation by generation.

=== b-growth | Growth that levels off: the S-curve | 5 | logistic growth, s-curve, curve fitting, saturation, scipy
> At first it doubles, in the middle it is fastest, then the ceiling comes near.
& plot: week; users|users: 0,2 4,8 8,27 12,60 16,86 20,96 24,99|~without a ceiling: 0,2 4,8 8,30 10,62 12,120
~~~
import numpy as np
from scipy.optimize import curve_fit

r = np.random.default_rng(0)
S = lambda t, top, speed, mid: top / (1 + np.exp(-speed * (t - mid)))
t = np.arange(25)
y = S(t, 100, 0.45, 11) + r.normal(0, 1.5, 25)
for k in (9, 13, 25):
    p, C = curve_fit(
        S,
        t[:k],
        y[:k],
        p0=[y[:k].max() * 2, 0.3, k],
        maxfev=20_000,
        bounds=([0, 0, 0], [5000, 3, 60]),
    )
    print(f"known until week {k - 1:<3} ceiling {p[0]:6.0f} ± {2 * C[0, 0] ** .5:.0f}")
g = np.polyfit(t[1:10], np.log(y[1:10].clip(1)), 1)
print(
    "endless growth would give in week 24:",
    f"{np.exp(np.polyval(g, 24)):,.0f}",
    " real:",
    y[24].round(),
)
~~~
% A sunflower. In June you could believe it will reach the moon.
! Before the middle you cannot know the ceiling. Any number is a guess, and it should be shown with its range.
? How do you see that the middle has passed? || Look at the new ones per week. As long as they rise, you are before it. When they fall for the first time, about half has been reached.
@ Where is the growth fastest? | In the middle | At the start | At the end | Everywhere the same || At half of the ceiling.
@ New users per week fall for the first time. What does it say? | About half is reached | It is over | A mistake | The start || The turning point.
@ Before the turning point the ceiling is | very uncertain | exact | zero | the last value || Look at the range.

=== ox-coef | Reading a line: "all else equal" | 3 | coefficient interpretation, linear regression
> The number at a column says: one more of this, and the answer changes by so much, if everything else stays the same.
& flow: price = 50,000 + 2,000 x square metres - 1,000 x age
~~~
import numpy as np
r = np.random.default_rng(0)
m, a = r.uniform(40, 150, 500), r.uniform(0, 50, 500)
y = 50_000 + 2000 * m - 1000 * a + r.normal(0, 5000, 500)
print(np.linalg.lstsq(np.c_[np.ones(500), m, a], y, rcond=None)[0].round(-1))
~~~
The house data was made with 2,000 per metre and -1,000 per year, and the regression finds 1,990 and -1,000. "All else equal" means: compare two flats of the same age, one a metre larger. It does not mean that adding a metre to your flat earns 2,000. To compare the importance of columns, scale each one first. Then the number tells you what one typical step does. And with a yes or no column, the number is the difference between the two groups.
% A shopping bill: each line has its own price.
! Comparing numbers with different units. 2,000 per metre and 1,000 per year say nothing about which matters more.
? What is "all else equal" worth? || Only as much as the columns you have. What is missing hides in the others.
@ Coefficient of age is -1,000. What does it mean? | One year older: 1,000 less, all else equal | Old houses cost 1,000 | Age does not matter | 1,000 years || Per year.
@ How do you find out which column matters more? | Scale the columns first, then compare | Compare the raw numbers | Take the longest name | Take the first || Per metre and per year are different units.
=== ox-multicol | Two columns that fight each other | 3 | multicollinearity, unstable coefficients, ridge
> If two columns say nearly the same, their numbers become wild: plus 900 and minus 880. The forecast stays good, the story is nonsense.
& vs: Alone ; size: +20 | Together with rooms ; size: +900, rooms: -880
~~~
import numpy as np

r = np.random.default_rng(0)
a = r.normal(size=60)
b = a + r.normal(0, 0.01, 60)
y = a + b + r.normal(size=60)
X = np.c_[a, b]
print(
    "plain",
    np.linalg.lstsq(X, y, rcond=None)[0].round(1),
    " ridge",
    np.linalg.solve(X.T @ X + np.eye(2), X.T @ y).round(1),
)
~~~
a and b are nearly the same column. The truth is 1 times a plus 1 times b. The regression says 3.1 and -1.2. Together that is 1.9, which is nearly right, so the forecast is good. But the single numbers are nonsense, and with other rows they would be different again. Ridge puts a price on large numbers, and so it chooses the calm solution 1 and 1. A warning sign is the VIF: above 5 or 10, a column can be calculated from the others.
% Two people carry a table. Who carries how much? You only see that it is up.
! Telling a story from the numbers. Tomorrow, with new rows, they may have changed signs.
? What helps? || Throw one out, join both, or put on a brake (ridge), which shares it out evenly.
@ What stays good in spite of the fight? | The forecast | The coefficients | The story | Nothing || For rows of the same kind.
@ You only want to forecast, not explain. Must you repair this? | Not necessarily, the forecast stays good | Yes, at once | It is impossible | Only on Mondays || The sum of both is well known, only the split is not.
=== ox-weightedls | Listen more to the sure ones: weighted regression | 3 | weighted least squares, variance
> If some points are measured more exactly, give them more weight: 1 divided by the squared error.
& grid: point ; error ; weight | exact ; 1 ; 1 | rough ; 5 ; 0.04
~~~
import numpy as np

x = np.array([1.0, 2, 3, 4])
y = np.array([1.0, 2, 3, 9])
s = np.array([0.1, 0.1, 0.1, 5])
for w in (np.ones(4), 1 / s):
    print(np.polyfit(x, y, 1, w=w).round(2))
~~~
The fourth point is 9 with an error of 5, the others are exact to 0.1. Without weights the bad point pulls the slope up to 2.5. With weights the slope is 1.0, because the last point hardly has a say. The usual weight is 1 divided by the squared error: error 5 gives 0.04, error 1 gives 1. Take care with tools: «np.polyfit» wants 1 divided by the error and squares it itself, while scikit-learn's «sample_weight» wants the squared form.
% You believe the ruler more than the thumb.
! Weights from the look of the points: "this one does not fit, so less".
? Where do I get them? || From the device, or from the number of cases behind each average.
@ Error 2. Which weight? | 0.25 | 0.5 | 2 | 4 || 1 / 2 squared.
@ An average of 100 people and one of 25. Which weights fit? | 4 to 1 | 2 to 1 | 1 to 1 | 1 to 4 || The squared error falls with the number of people.
=== ox-stepwise | Why step by step selection misleads | 3 | stepwise selection, p-hacking, lasso
> Throwing columns in and out until all stars shine finds nice nonsense. The stars were calculated as if you had only tried once.
& flow: 50 noise columns > try many combinations > 5 "significant" ones remain
Take 50 columns of pure noise. Each one has a chance of 5 in 100 to look significant, so 2 or 3 shine by luck. A step by step search looks at hundreds of combinations and keeps the lucky ones. The usual p-value does not know about that search. It is as if somebody shoots at a wall and then paints the target around the hole. Honest ways: decide on the columns before you look, let lasso choose inside cross-validation, or check the final model on data that was locked away.
% Rolling dice until a six comes, and then reporting: "I threw a six."
! Trusting p-values after a search.
? What instead? || Think first, then lasso inside cross-validation, then a fresh data set.
@ What is wrong with the stars after a search? | They ignore the search | They are too small | They are red | Nothing || They were made for one try.
@ What would make the chosen columns believable? | They also work on fresh data | They have many stars | The search took long | There are few of them || Luck does not repeat on new rows.
=== ox-treeread | Reading a tree aloud | 3 | decision tree, rules, interpretability
> From the top to a leaf is one sentence: "If more than 3 visits and no complaint, then 80 percent stay."
& tree: more than 3 visits? > yes, and no complaint: 80 percent stay ; more than 3 visits? > no: 30 percent stay
~~~
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text

d = load_iris()
print(
    export_text(
        DecisionTreeClassifier(max_depth=2).fit(d.data, d.target),
        feature_names=d.feature_names,
    )
)
~~~
Read the iris tree: "If the petal is at most 2.45 cm long, it is class 0. Otherwise, if it is at most 1.75 cm wide, class 1, else class 2." Three leaves, three sentences. The tree found these limits by trying many cuts and keeping the ones that leave the purest groups. Each further floor can double the leaves: depth 3 gives up to 8, depth 12 up to 4,096. Nobody can read that. If you need a rule for people, stop at depth 3 or 4.
% Twenty questions.
! A tree with 12 floors. Each leaf holds two people, and it knows them by heart.
? What is a leaf worth? || As much as the number of people in it. Always look at it.
@ How do you read a rule from a tree? | From the top down to a leaf | From left to right | From the leaf's colour | Not at all || One way, one sentence.
@ At most how many leaves has a tree of depth 4? | 16 | 4 | 8 | 40 || Each floor doubles them: 2, 4, 8, 16.
=== ox-treejump | Trees see stairs, not slopes | 3 | decision tree, extrapolation, step function
> A tree gives one number per box. It cannot go higher than the highest value it has seen.
& plot: x; y | truth: 0,0 10,10 14,14 | tree: 0,1 3,1 3,4 6,4 6,8 10,8 14,8
~~~
import numpy as np
from sklearn.ensemble import RandomForestRegressor
x = np.arange(100.)[:, None]
m = RandomForestRegressor(100, random_state=0).fit(x, x[:, 0])
print(m.predict([[50], [150], [1000]]).round())
~~~
The forest learned y = x for values from 0 to 99. For 50 it says 50. For 150 and for 1,000 it says 98 both times, because every new value falls into the last box. A line would have said 150 and 1,000. For growing sales, give the forest the change against last year: "plus 8 percent" is a number it has seen before. Then add the change to the last value. A linear model for the trend plus a forest for the rest also works.
% A lift stops only at floors, and there is none above the top.
! Forecasting growing sales with trees. Next year is never higher than the record.
? How do I help? || Predict the change instead of the value, or take out the trend first with a line.
@ Trained up to 100. What does a forest say for 1,000? | About 99 | 1,000 | 0 | 500 || The highest floor.
@ Sales have grown every year. What should a boosted model predict? | The change against last year | The total | The year | The maximum || Changes stay in a range that it has seen.
=== ox-boostrate | Small steps, many trees | 3 | learning rate, number of trees, early stopping
> Each new tree corrects only a little. Half the step needs twice the trees and is mostly better.
& bars: step 0.3, 100 trees 84 | step 0.1, 300 trees 87 | step 0.03, 1,000 trees 87.5
~~~
import numpy as np
from sklearn.datasets import make_friedman1
from sklearn.ensemble import GradientBoostingRegressor as G

X, y = make_friedman1(900, noise=1, random_state=0)
for lr, n in ((1, 30), (0.3, 100), (0.05, 600)):
    print(
        lr,
        n,
        round(
            G(learning_rate=lr, n_estimators=n, random_state=0)
            .fit(X[:600], y[:600])
            .score(X[600:], y[600:]),
            3,
        ),
    )
~~~
With step 1 each tree corrects the whole error it sees, also the noise, and after 30 trees the score is only 0.75. With 0.05 and 600 trees it is 0.93. Think of parking a car: many small turns of the wheel end better than one big one. The price is time, since each tree must be trained and asked. Use early stopping: put 10 percent aside, and stop when nothing has improved for 50 trees. Then you only have to choose the step.
% Salting soup: pinch by pinch.
! Fixing the number of trees by hand. Let it stop when the held-back data no longer improves.
? Which step do people take? || 0.05 to 0.1 while trying, 0.01 to 0.03 at the end.
@ You halve the learning rate. What with the trees? | About twice as many | Half | The same | None || Smaller steps, longer way.
@ What decides when to stop adding trees? | The score on held-back data | The training score | The clock | The number of columns || The training score always gets better, so it cannot tell you.
=== ox-leafsize | The most important knob of a tree | 3 | min samples leaf, overfitting, regularisation
> How many rows must at least lie in a leaf? With 1 it learns by heart, with 50 it stays calm.
& plot: rows per leaf; error | training: 1,0 5,3 20,6 100,9 | test: 1,12 5,9 20,8 100,10
The training error is 0 with one row per leaf and grows from there. The test error first falls from 12 to 8 and then rises to 10. The best point lies at 20 rows. Left of it the tree learns noise, right of it the tree is too coarse. In scikit-learn the knob is called «min_samples_leaf», in LightGBM «min_data_in_leaf». A leaf with 50 rows also gives you an honest percentage: 30 of 50. With one row it can only say 0 or 100.
% A rumour from one person or from fifty.
! Turning ten knobs at once. This one and the learning rate bring most of it.
? What is a good start? || About 1 percent of the rows, or 20 to 100 for large tables.
@ Leaf size 1. What happens to the training error? | It goes to zero | It rises | It stays | It is negative || It learns every row.
@ Training error 0, test error 12. What do you do with the leaf size? | Make it larger | Make it smaller | Leave it at 1 | Set it to 0 || The tree has learned single rows by heart.
=== ox-histgb | Why modern boosting is so quick: bins | 3 | histogram boosting, binning, LightGBM
> Instead of trying each value as a cut, sort the values into 255 boxes and try only the borders.
& vs: Exact ; 1 million possible cuts | Boxes ; 254 cuts ; nearly as good
~~~
import numpy as np, time
from sklearn.ensemble import (
    GradientBoostingClassifier as Old,
    HistGradientBoostingClassifier as New,
)

r = np.random.default_rng(0)
X = r.normal(size=(6000, 10))
y = (X[:, 0] * X[:, 1] > 0).astype(int)
t = []
for M in (Old, New):
    s = time.perf_counter()
    M().fit(X, y)
    t.append(time.perf_counter() - s)
print("the one with boxes is quicker:", t[1] < t[0])
~~~
For each cut, the old way looks at every single value: with a million rows, up to a million possible cuts per column. The new way first sorts each column into at most 255 boxes. Then each row is only a small number, one byte, and a tree only adds up per box. If the left half is known, the right one comes by subtracting. This saves half of the work again. LightGBM, XGBoost with «hist» and scikit-learn's Hist models all work like this, and they also accept gaps.
% Shoe sizes: nobody makes a shoe for 42.317.
! Thinking a finer cut is a better cut. Most of the time the difference is noise.
? What is a side effect? || Outliers do no harm. They land in the last box.
@ How many cuts are tried per column with 255 boxes? | 254 | A million | 2 | 255 million || The borders.
@ How much memory does one value need after sorting into 255 boxes? | One byte | Eight bytes | 255 bytes | None || A byte can hold 256 different numbers.
=== ox-catnative | Categories without a hundred columns | 3 | native categorical, optimal split
> Good boosters sort the categories by their average result and then cut the row once.
& flow: towns > sort by average > cut: {Bern, Oslo} against {Rome, Lima}
~~~
means = {"Rome": 0.30, "Oslo": 0.05, "Lima": 0.22, "Bern": 0.08}
o = sorted(means, key=means.get)
print(o)
print("cuts to try:", len(o) - 1, " instead of all groupings:", 2 ** (len(o) - 1) - 1)
~~~
Oslo has 0.05, Bern 0.08, Lima 0.22 and Rome 0.30. After sorting, only three cuts are possible, and the best one is among them. That was proven for yes or no targets and for squared errors. So 7 groupings need not be tried, and for 20 towns it is 19 instead of 524,287. A town with one row gets 0 or 100 percent, so the tools set a minimum of rows or pull towards the mean. CatBoost goes further and only uses rows that came earlier.
% Sorting pupils by height before making two teams.
! A category that is only there once. It gets a very sure and very wrong average.
? Do I still need one-hot? || For lines and networks. For LightGBM, CatBoost and sklearn's Hist model you can hand over the column as a category.
@ 20 towns. How many cuts after sorting? | 19 | 20 | 2 | 1 million || Between neighbours.
@ How many cuts must be tried for 30 towns after sorting? | 29 | 30 | 435 | Over a billion || One between each pair of neighbours.
=== ox-knnscale | Neighbours in metres and grams | 3 | kNN, scaling, distance
> Without scaling the column with large numbers decides alone who is near.
& vs: Raw ; income 50,000 against 51,000 beats age 20 against 70 | Scaled ; both count
~~~
import numpy as np
me, a, b = np.array([30, 50_000]), np.array([31, 52_000]), np.array([75, 50_100])
d = lambda s: [round(float(np.linalg.norm((me - p) / s)), 2) for p in (a, b)]
print("raw", d(1), " scaled", d(np.array([15, 10_000])))
~~~
I am 30 and earn 50,000. Person a is 31 and earns 52,000. Person b is 75 and earns 50,100. In raw numbers b is nearer, because 100 dollars is less than 2,000, and 45 years hardly count. After dividing by the usual spread of each column, 15 years and 10,000 dollars, a is at 0.21 and b at 3.0. That fits our feeling. StandardScaler does this for you. A column with a few huge values needs more care: take the logarithm first.
% Measuring the way to school in millimetres and the age in years.
! Scaling with the numbers of the test. Take mean and spread from training only.
? Who needs scaling? || Everything with distances or brakes: neighbours, k-means, SVM, ridge, networks. Trees do not.
@ Which model does not care about scaling? | A decision tree | kNN | k-means | SVM || It only asks: more or less?
@ A column has the spread 10. Two people differ by 20 in it. How far apart are they after scaling? | 2 | 20 | 200 | 0.5 || 20 divided by 10.
=== ox-knncurse | In many dimensions all are strangers | 3 | curse of dimensionality, nearest neighbour
> With 1,000 columns the nearest and the farthest neighbour are nearly equally far away.
& bars: 2 columns 4 | 10 columns 38 | 1,000 columns 92
~~~
import numpy as np

r = np.random.default_rng(0)
for d in (2, 10, 1000):
    x = np.linalg.norm(r.random((2000, d)) - 0.5, axis=1)
    print(d, "nearest / farthest:", (x.min() / x.max()).round(2))
~~~
The code draws 2,000 random points and compares the nearest with the farthest from the middle. With 2 columns the nearest is far closer. With 10 columns it has 35 percent of the distance, and with 1,000 columns 90 percent. So everybody is almost equally far away. The reason: a distance adds up many small differences, and such sums are nearly the same for all. What helps: fewer columns, for example by PCA, or an embedding, where only a few directions really carry meaning.
% In a village you know your neighbour. In an endless hotel all rooms are far.
! Using neighbours on raw high-dimensional data and wondering why it is random.
? Why does it work with embeddings? || Their points lie on a small winding surface inside. Truly random points do not.
@ Why does "near" lose its meaning? | All distances become alike | Computers get tired | Numbers grow | Points vanish || Nothing stands out.
@ What helps against it? | Fewer, better columns | More noise columns | A larger k | Longer names || With PCA or an embedding only the important directions stay.
=== ox-nbwhy | Naive, and still right | 3 | naive Bayes, independence assumption
> It acts as if words had nothing to do with each other. That is wrong, but the order of the results is often right.
& flow: "free" x 4, "win" x 6, "meeting" x 0.2 > 4.8 to 1 for spam
~~~
from math import prod

f = {"free": 4, "win": 6, "meeting": 0.2}
for t in ("free win", "free meeting"):
    o = prod(f[w] for w in t.split())
    print(t, "->", round(o / (1 + o), 2))
~~~
Suppose spam and normal mail are equally common. "free" is 4 times as common in spam and "win" 6 times. Naive Bayes multiplies: 4 times 6 is 24 to 1, a chance of 0.96. For "free meeting" it is 4 times 0.2, so 0.8 to 1, and the chance is 0.44. The mistake: "free" and "win" often come together, so the second one tells you less than 6. The result is too sure of itself, but still on the right side. A word never seen would give a zero, so one adds 1 to every count.
% Three witnesses who all heard it from the same aunt. It counts them three times.
! Believing its chances. 0.9999 is usually 0.9.
? When is it a good choice? || Few data, many words, in a second. As a first number it is hard to beat.
@ What is naive about it? | It treats clues as independent | It is old | It needs no data | It uses only one word || "New" and "York" are not.
@ Why does one add 1 to every count? | A single unknown word would make everything zero | To get round numbers | It is quicker | Words begin at 1 || Multiplying by zero wipes out all other clues.
=== ox-svmkernel | Bend the room, then cut straight | 3 | SVM, kernel, RBF, gamma
> Points in a ring cannot be cut with a line. Add the distance from the middle as height, and a flat cut is enough.
& flow: ring in the plane > height = distance squared > cut at one height
~~~
from sklearn.datasets import make_circles
from sklearn.svm import SVC

X, y = make_circles(400, noise=0.1, factor=0.4, random_state=0)
for k in ("linear", "rbf"):
    print(k, SVC(kernel=k).fit(X[:300], y[:300]).score(X[300:], y[300:]))
~~~
One group lies inside, the other in a ring around it. The best straight cut is right in 56 percent, nearly a coin. Now give each point a height: its squared distance from the middle. The inner points lie low, the outer ones high, and a flat cut separates all of them. The kernel does this without calculating the height. It only asks how near two points are. Gamma says how far this nearness reaches. Tune gamma and C together on a log scale, and scale the columns first.
% Pull the middle of the cloth upwards, and you can slide a board through.
! A large gamma. Each point then builds its own little island.
? Does the computer really build the high room? || No. It only needs the likeness of two points, and that has a short formula.
@ What does the RBF kernel measure? | How near two points are | Their sum | The number of columns | The angle to zero || Near is 1, far is 0.
@ What does a very small gamma do? | Each point reaches far, and the border gets smooth | Each point is an island | The model becomes a tree | Nothing || Small gamma: wide reach, calm border.
=== ox-kmeanslimits | What k-means cannot see | 3 | k-means, spherical clusters, limits
> It likes round heaps of similar size. Bananas, rings and one huge next to one tiny group it cuts wrongly.
& vs: Round heaps ; perfect | Two half moons ; cut across the middle
~~~
from sklearn.cluster import DBSCAN, KMeans
from sklearn.datasets import make_moons
from sklearn.metrics import adjusted_rand_score as ari

X, y = make_moons(400, noise=0.05, random_state=0)
print(
    "k-means",
    round(ari(y, KMeans(2, n_init=10, random_state=0).fit_predict(X)), 2),
    " DBSCAN",
    round(ari(y, DBSCAN(eps=0.2).fit_predict(X)), 2),
)
~~~
k-means only knows one thing: distance to a centre. So its borders are always straight lines between centres. The two half moons are cut across the middle, and the agreement with the truth is only 0.27 (1 is perfect, 0 is chance). DBSCAN goes from point to neighbouring point, as if walking over stepping stones, and finds each moon completely. But it needs a good step size, here 0.2, and it struggles if one group is dense and another thin. HDBSCAN copes better with that.
% Cutting biscuits with a round cutter, also from bananas.
! Not looking at the picture. The numbers never complain.
? What do I take instead? || DBSCAN or HDBSCAN for shapes, mixtures for stretched heaps.
@ Two rings, one inside the other. k-means finds? | Two halves | Both rings | One group | Nothing || It cuts through the middle.
@ Two groups have equal shape, but one has 10,000 points spread wide and one 50 points close by. What may k-means do? | Cut the large one and swallow the small one | Find both exactly | Refuse | Find three || It likes groups of similar size.
=== ox-choosek | How many groups are there? | 3 | elbow, silhouette, choosing k
> Error always falls with more groups. Look for the bend, and for the number with the clearest separation.
& plot: groups; error | error: 1,100 2,60 3,25 4,21 5,18 6,16
~~~
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score

X, _ = make_blobs(500, centers=4, cluster_std=0.8, random_state=3)
for k in range(2, 7):
    print(
        k,
        round(
            silhouette_score(X, KMeans(k, n_init=10, random_state=0).fit_predict(X)), 2
        ),
    )
~~~
The data was made with 4 heaps. The silhouette asks each point: how near are my own people, and how near is the next group? It is highest at 4, with 0.78. In real data the picture is seldom so clear. Then ask what the groups are for. If marketing can write three letters, seven groups are no use. A second check is stability: group two random halves of the data. If quite different groups come out, there are probably none.
% Drawers in the kitchen: enough, not one per spoon.
! Believing there is one true number. Often the use decides: can marketing write four letters or seven?
? A better test? || Do it twice with half of the data. Do the same groups come out?
@ What does a silhouette near 0 say? | Groups overlap | Perfect groups | One group only | An error || Near 1 is clear.
@ The groups change completely when you use half of the data. What does it tell you? | They are probably not real groups | You need more groups | k-means is broken | Half is enough || Real groups come out again.
=== ox-segname | Give the group a name and a face | 3 | segmentation, profiling, personas
> A number is no group. Describe it by what differs most from the average, and test whether you would treat it differently.
& grid: group ; much more ; much less ; name | 2 ; night orders ; returns ; night owls | 3 ; vouchers ; full price ; bargain hunters
~~~
import pandas as pd
d = pd.DataFrame({"g": [1, 1, 2, 2], "night": [1, 2, 9, 8], "voucher": [5, 6, 5, 4]})
print((d.groupby("g").mean() / d.drop(columns="g").mean()).round(2))
~~~
The table divides the mean of each group by the mean of all. 1.0 means "like everybody". Group 2 orders at night 1.7 times as often as the average, and vouchers are nothing special with 0.9. So the name "night owls" fits. Then ask: what would we do differently for them? Perhaps send the mail at 9 in the evening. If you can think of nothing, the group is not worth a name. Look at five real customers of each group too. Do they fit the name?
% A nickname that everybody understands at once.
! Names that judge. "Cheapskates" will one day stand on a slide in front of customers.
? When is a group useless? || If you would do exactly the same for it as for the others.
@ What describes a group best? | How it differs from the average | Its number | Its size only | The first member || The difference is the story.
@ A group has 1.0 in all columns. What is special about it? | Nothing, it is like the average | It is the best | It is empty | It is perfect || Only differences from the average describe a group.
=== ox-pcaread | What does the first axis mean? | 3 | PCA, loadings, interpretation
> Look at which columns weigh most in it. "Everything large" and "sweet against salty" are typical answers.
& bars: chocolate 70 | cake 66 | crisps -20
~~~
import numpy as np

r = np.random.default_rng(0)
s = r.normal(size=400)
X = np.c_[s + r.normal(0, 0.3, 400), s + r.normal(0, 0.3, 400), r.normal(size=400)]
u, d, v = np.linalg.svd((X - X.mean(0)) / X.std(0), full_matrices=False)
print(
    "weights of axis 1:",
    np.abs(v[0]).round(2),
    " share:",
    (d**2 / (d**2).sum()).round(2),
)
~~~
In the example, columns 1 and 2 move together and column 3 does its own thing. The first axis has the weights 0.71, 0.71 and 0.03, so it stands for "what the first two share". It explains 64 percent of the spread. The second axis is mostly column 3 with 33 percent. So two numbers per row hold 97 percent of the information of three. If some weights are plus and others minus, the axis is an opposite, such as "sweet against salty".
% A recipe for a spice mix: mostly this, a little of that.
! Forgetting to scale. Then the first axis is simply the column with the largest numbers.
? May I turn the sign? || Yes, plus and minus are arbitrary. Only the opposites count.
@ What does a large weight in axis 1 say? | This column shapes it | It is unimportant | It is the target | It has errors || That is what it is made of.
@ Weights: price +0.6, quality +0.6, discount -0.5. What does the axis mean? | Expensive and good against discount | Only the price | Nothing | The number of rows || Plus and minus stand at opposite ends.
=== ox-isoforest | How quickly are you alone? Isolation forest | 3 | isolation forest, anomaly score
> Cut the room by chance again and again. Whoever is alone after few cuts is strange.
& flow: random cuts > normal point: 12 cuts > strange one: 3 cuts
~~~
import numpy as np
from sklearn.ensemble import IsolationForest

r = np.random.default_rng(0)
X = np.r_[r.normal(0, 1, (300, 2)), [[6, 6]]]
s = -IsolationForest(random_state=0).fit(X).score_samples(X)
print("strangest:", X[s.argmax()], s.max().round(2), " typical:", np.median(s).round(2))
~~~
Imagine drawing random lines through a crowd. Somebody who stands alone at the edge is soon the only one in his part. In the middle of the crowd you need many lines. The forest does this 100 times and takes the average. The score here is 0.84 for the point (6, 6), and 0.42 for a typical point. Around 0.5 means normal, close to 1 means strange. The setting «contamination» only decides how many are called strange. So look at the sorted scores and choose the limit yourself.
% Playing "who is it?": with "has a green beard" you are done at once.
! Saying in advance "1 percent are strange". The tool then finds 1 percent, always.
? What is it good at? || Many columns, no labels, quick. It is weak when strange means "in the middle between two groups".
@ What is typical of a strange point? | It needs few cuts | Many cuts | No cuts | It is in the centre || It stands apart.
@ You set contamination to 0.05 on perfectly clean data. What happens? | 5 percent are still called strange | Nothing is found | The model stops | All are strange || The setting fixes the share, not the truth.
=== ox-recsysdiv | Ten times the same film | 3 | diversity, re-ranking, recommendation
> The ten best guesses are often ten variants. Take the best one, then the next that is good and different.
& flow: best first > for the rest: value minus likeness to the chosen > next
~~~
val = {"Star 1": 0.9, "Star 2": 0.88, "Star 3": 0.87, "Cooking": 0.7, "Cats": 0.6}
like = lambda a, b: 0.9 if a[:4] == b[:4] else 0
out = []
while len(out) < 3:
    out.append(
        max(
            (x for x in val if x not in out),
            key=lambda x: val[x] - 0.5 * max([like(x, o) for o in out], default=0),
        )
    )
print(out)
~~~
The three highest scores all belong to "Star". The program takes "Star 1" first. For the others it now subtracts half of their likeness: "Star 2" falls from 0.88 to 0.43, and "Cooking" with 0.70 comes next. The method is called MMR, maximal marginal relevance. The factor 0.5 is your knob: 0 gives twins, 1 gives a wild mixture. The same trick helps when you choose text passages for a language model: five times the same paragraph does not help it.
% A buffet with seven kinds of potato salad.
! Measuring only hits. A list with variety loses a little there and wins in real life.
? How much variety? || Test it. Too much looks like chance.
@ Why not simply the ten highest scores? | They are too similar | They are wrong | They are too few | They cost more || One mistake is then ten mistakes.
@ Where else does this trick help? | Choosing passages for a language model | Sorting a list of numbers | Saving files | Checking spelling || Different passages bring more knowledge than copies.
=== ox-implicit | A click is not a like | 3 | implicit feedback, negative sampling
> You see what people did, not what they disliked. "Not clicked" can mean: not seen.
& vs: Stars ; rare, honest, few people | Clicks ; many, noisy, no "no"
Somebody was shown 20 films and clicked on 1. For the other 19 there are three stories: she did not see them, she saw them and was not interested, or she likes them but had no time. Only the second one is a no. So treat them as weak evidence. Count 90 percent watched as strong and 5 percent watched as nearly nothing, or even as a small no. Things at the top of the list get more clicks simply because they are at the top. Take this into account as well.
% A guest who did not touch the soup. Did he not like it, or did he not see it?
! Treating everything not clicked as a no.
? What does one do? || Draw some unseen things as weak "no", and count long watching as a stronger "yes".
@ What is missing in click data? | A true no | Numbers | Users | Time || Nobody tells you.
@ Why do things at the top get more clicks? | People see them first | They are always better | They are cheaper | It is a counting error || This is called position bias.
=== ox-twotower | Millions of things in milliseconds: two towers | 3 | two-tower model, retrieval, embeddings
> One network turns the user into a vector, another the thing. Near means fits. The things are calculated in advance.
& flow: user > vector > nearest 500 of 10 million things > a careful model sorts 500
~~~
import numpy as np

r = np.random.default_rng(0)
things = r.normal(size=(100_000, 32)).astype("f4")
user = things[4711] + r.normal(0, 0.3, 32)
s = things @ user
top = np.argpartition(-s, 5)[:5]
print("the right one is among the best 5:", 4711 in top)
~~~
There are 100,000 things, each a list of 32 numbers. The user is a vector as well. One multiplication gives 100,000 scores, and the program takes the best five. With ten million things you would use an index such as HNSW, which looks at only a few thousand. The two towers never talk to each other, so they cannot know details like "she has seen this one yesterday". That is the job of the second model, which has time to look at 500 candidates with all columns.
% Two people describe themselves on a card, and one compares cards.
! Putting "how often did this user see this thing?" into a tower. A tower sees only its own side.
? Why a second model? || The cards are rough. For 500 candidates there is time to look carefully.
@ Why is it so quick? | Vectors of things are ready beforehand | It guesses | It has no user | It uses fewer things || Only one new vector per request.
@ What must happen when a new thing is added? | Its vector is calculated once and put into the index | All users are trained anew | Nothing works until tomorrow | The old things are deleted || The user tower does not change.
=== ox-survcurve | How many are still here? The survival curve | 3 | Kaplan-Meier, censoring, retention
> At each step multiply the share that stays. Those who have only just come count as long as you can see them.
& plot: months; still here | curve: 0,100 1,90 2,81 3,76 6,60
~~~
data = [(1, 1), (2, 1), (2, 0), (3, 1), (4, 0), (4, 0)]
s = 1
for t in sorted({t for t, e in data if e}):
    n = sum(a >= t for a, _ in data)
    d = sum(a == t and e for a, e in data)
    s *= 1 - d / n
    print("month", t, "at risk", n, "left", d, "still here", round(s, 2))
~~~
There are six customers. Two have not left yet when the data ends, and one was last seen after 2 months. At month 1, six are at risk and one leaves: 5/6 is 0.83. At month 2, five are at risk and one leaves: 0.83 times 4/5 is 0.67. At month 3, three are at risk and one leaves: 0.44. The person last seen at month 2 helps until then and does not count as a loss. If you simply count "3 of 6 are gone", you ignore how long the others will still stay.
% A relay race in which some runners have only just started.
! Leaving out those who are still there. Then customers seem to leave much earlier.
? What is censored? || You know: he stayed at least 4 months. How long in the end, nobody knows yet.
@ Share 0.9, next step 1 of 9 leaves. New share? | 0.8 | 0.9 | 0.1 | 0.89 || 0.9 x 8/9.
@ What does a person count who was last seen after 2 months and had not left? | At risk until month 2, no loss | A loss at month 2 | Nothing at all | Two losses || This is what censored means.
=== ox-elastic | Price up, sales down: by how much? | 3 | price elasticity, log-log regression
> Elasticity -2 means: 1 percent more price, 2 percent fewer sales. In a regression with logarithms it is the slope.
& grid: elasticity ; price +10 percent ; money | -0.5 ; sales -5 ; rises | -1 ; -10 ; stays | -2 ; -20 ; falls
~~~
import numpy as np

r = np.random.default_rng(0)
p = r.uniform(5, 15, 300)
q = 1000 * p**-1.6 * np.exp(r.normal(0, 0.2, 300))
print("found:", np.polyfit(np.log(p), np.log(q), 1)[0].round(2))
~~~
The data was made with -1.6, and the slope in the log picture gives -1.62. So 1 percent more price means 1.6 percent fewer sales. Should you raise the price? With -1.6 you lose more sales than you win per piece, and the money falls. Above -1, for example -0.5 for bread, it rises. What counts for the shop is profit and not money taken in: if each piece costs you 8 of the 10 dollars, selling fewer pieces for more can still be right.
% A rubber band: how far does it stretch?
! Calculating it from normal sales data. Prices were low because it was Christmas. Then you measure Christmas.
? How do I get it honestly? || Change prices by chance, in some shops or weeks.
@ Elasticity -0.5, price +10 percent. Money? | It rises | It falls | It stays | It doubles || You lose only 5 percent of sales.
@ Elasticity -1.5, price down by 10 percent. What do sales do, roughly? | They rise by 15 percent | They fall by 15 percent | They rise by 1.5 percent | Nothing || Minus 10 times minus 1.5.
=== ox-knapsack | From forecast to choice: the full suitcase | 3 | optimization, knapsack, linear programming
> A forecast says what each thing brings. A second step chooses the best set within budget.
& flow: value per customer (forecast) > cost per visit > budget 100 > best choice
~~~
from scipy.optimize import milp, LinearConstraint, Bounds
import numpy as np

v, c = np.array([60, 100, 120, 40]), np.array([10, 20, 30, 15])
x = milp(
    -v,
    constraints=LinearConstraint(c, ub=50),
    integrality=np.ones(4),
    bounds=Bounds(0, 1),
).x
print("take", np.flatnonzero(x > 0.5), " value", v @ x)
~~~
Four visits are possible with values 60, 100, 120 and 40, and they need 10, 20, 30 and 15 hours. You have 50. By value per hour you would take the first, then the second, and the third no longer fits. You could still add the fourth and get 200. The computer looks at all combinations in a clever way and finds 100 + 120 = 220. With 4 things there are 16 combinations, with 50 there are more than a quadrillion. Solvers cut away most of them without looking.
% Packing for a flight with 20 kilos.
! Always taking the best value first. The large piece may block two good small ones.
? Which tools? || SciPy for small ones, OR-Tools for routes and timetables.
@ Values 60, 100, 120, weights 10, 20, 30, limit 50. Best? | 100 and 120 | 60 and 120 | 60 and 100 | Only 120 || 220 with weight 50.
@ How many combinations are there for 10 things? | 1,024 | 100 | 20 | 10 || Each thing is in or out: 2 to the power of 10.
=== ox-newsvendor | How many newspapers do you order? | 3 | newsvendor, quantile, asymmetric cost
> If too few costs 3 and too many costs 1, do not order the average, order the 75 percent level: 3 / (3 + 1).
& flow: cost of too few 3 > cost of too many 1 > quantile 0.75 > a little more than the average
~~~
import numpy as np

d = np.random.default_rng(0).normal(100, 20, 100_000)
cost = lambda q: np.where(d > q, 3 * (d - q), q - d).mean().round(1)
print(
    "average 100:",
    cost(100),
    " 75 percent level",
    np.quantile(d, 0.75).round(),
    ":",
    cost(np.quantile(d, 0.75)),
)
~~~
On average 100 papers are sold, with a spread of 20. If you order 100, half of the days you run out, and each missing paper costs 3. The cost is 31.9 per day. At the 75 percent level, 114 papers, it is 25.4. You throw away more papers, but you miss fewer buyers. The rule is: cost of too few divided by the sum of both costs. For fresh fish, where throwing away is expensive, the level lies below the average.
% Potato salad for a party: better a bowl too much than hungry guests.
! Handing over a mean forecast when the costs are lopsided.
? What do I need from the model? || A whole range, or directly a quantile forecast.
@ Too few costs 9, too many 1. Which level? | 90 percent | 50 | 10 | 99 || 9 / 10.
@ Throwing away costs 4, a missed sale costs 1. Which level do you order? | 20 percent | 80 percent | 50 percent | 100 percent || 1 divided by 5, so less than the average.
=== ox-simulated | Improve by trying: hill climbing and cooling | 3 | simulated annealing, local search
> Change a little. Better? Keep it. Worse? At the beginning sometimes keep it, too, later never.
& flow: hot: accepts bad steps > cooler > cold: only good ones
~~~
import math, random
random.seed(1)
f = lambda x: math.sin(3 * x) + .1 * (x - 4) ** 2
x, T = 0.0, 2.0
while T > .001:
    y = x + random.gauss(0, .5)
    if f(y) < f(x) or random.random() < math.exp((f(x) - f(y)) / T): x = y
    T *= .995
print("found x =", round(x, 2), " value", round(f(x), 2))
~~~
The program stops at x = 5.74 with the value -0.70. But look at the function: at x = 3.67 the value is -0.99, which is better. So it ended in a neighbouring hollow, although it cooled slowly. This is normal for the method: it often finds something good, not always the best. What helps: run it ten times with different seeds and keep the best result, or cool more slowly. The formula exp(-worse / T) says how often a bad step is accepted. At T = 1 and "worse by 1" it is 37 percent.
% Shaking a box of puzzle pieces, first hard, then gently.
! Cooling too quickly. Then it sits in the first hollow.
? When do I use it? || Routes, timetables, layouts, when no slope exists.
@ Why accept worse steps at first? | To get out of small hollows | By mistake | To save time | For fairness || Otherwise you stay in the first one.
@ One run ended in a hollow that is not the deepest. What do you do? | Run it several times and keep the best | Trust it | Give up | Cool more quickly || Different starts end in different hollows.
=== ox-abmsim | Many small people in the computer | 3 | agent-based model, simulation, emergence
> Give each agent two simple rules and let them walk. Together something appears that nobody programmed.
& flow: rule: at least a third should be like me > each moves if unhappy > strict separation appears
This example is from Thomas Schelling. Two kinds of people live on a chess board. Each is content if at least a third of the neighbours are like him, so nobody demands much. The unhappy ones move to a free field. After some rounds the board shows large separate areas. Nobody wanted that. You can change the third to a quarter and see where it tips over. The rules are simple, but the result is hard to guess, and that is why one lets it run many times and looks at the spread.
% Birds in a flock: no bird has the plan.
! Believing the numbers. Such models show what can happen, not what will.
? What are they good for? || Epidemics, traffic, crowds, and for asking "what if?".
@ What does emergent mean? | It arises from many simple rules | It is programmed | It is urgent | It is random only || Nobody ordered it.
@ How do you deal with the chance in such a model? | Run it many times and look at the spread | Run it once | Remove all agents | Take the best run || One run is only one of many possible stories.
=== ox-markovattr | Who gets the applause? Removing one channel | 3 | Markov attribution, removal effect
> Take one advert away in your mind. How many sales would be lost? That is its share.
& tree: start > Search > sale 0.3 ; start > Mail > sale 0.1, Search 0.5
~~~
def sale(mail=True, search=True):
    s = 0.3 if search else 0
    m = (0.1 + 0.5 * s) if mail else 0
    return 0.5 * s + 0.5 * m

a = sale()
print(
    "all",
    a,
    " without search",
    round(1 - sale(search=False) / a, 2),
    " without mail",
    round(1 - sale(mail=False) / a, 2),
)
~~~
In the picture, half of the people start with search and half with mail. From search, 30 percent buy. From mail, 10 percent buy at once and half go on to search. Together 27.5 percent buy. Without search only 5 percent are left, so 82 percent of the sales are lost. Without mail it is 15 percent, a loss of 45. The two add up to more than 100, because one sale can need both. To share out the money, scale them so that they add up to 100.
% Who won the match? Take out one player at a time.
! Giving everything to the last click. The one who made the pass goes home with nothing.
? Is it the truth? || No, it is only a better distribution. For truth switch a channel off for some regions.
@ What is the removal effect? | Sales lost without the channel | Cost of the channel | Number of clicks | The first contact || Take it out and look.
@ Why do the losses add up to more than 100 percent? | Some sales need both channels | It is a mistake | There are more than 100 buyers | Mail is stronger || Such a sale is lost in both cases.
=== ox-mmm | What do adverts bring? Marketing mix | 3 | marketing mix model, adstock, saturation
> Adverts work after a delay, fade slowly, and the tenth dollar brings less than the first.
& flow: spending > lingers (adstock) > flattens (saturation) > sales
~~~
import numpy as np

x = np.array([10.0, 0, 0, 0, 10, 10])
a = np.zeros(6)
for i in range(6):
    a[i] = x[i] + 0.5 * (a[i - 1] if i else 0)
print("lingering:", a.round(1))
print("effect:   ", (a / (a + 8)).round(2))
~~~
You pay 10 in week 1 and then nothing. People remember the advert: 5 is left in week 2, then 2.5 and 1.2. This is adstock. Then comes saturation: a value of 10 gives an effect of 0.56, and 15.3 only 0.66, not half as much again. So spending twice as much does not bring twice as much. The model has to find both numbers, how long it lingers and where it flattens, from two or three years of weekly data. That is little, so people add what they know from tests.
% Perfume: strong at first, then a trace, and three sprays are not three times as nice.
! Only observational data. When all channels rise before Christmas, nobody can separate them. Mix in tests.
? What is the gain without cookies? || It needs only weekly sums, no trace of persons.
@ Half remains per week. 8 dollars today. In 2 weeks? | 2 | 4 | 0 | 16 || 8, 4, 2.
@ Spending doubles, and the effect rises by only 20 percent. What is this called? | Saturation | Adstock | Seasonality | A bug || The best viewers were already reached.
=== ox-monotree | One column, one curve: partial dependence | 3 | partial dependence, ICE, explain
> Set one column to 20, 30, 40 for all rows, average the predictions, and draw the line.
& plot: age; predicted price | mean of all: 0,300 10,270 20,250 40,246
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor

r = np.random.default_rng(0)
X = r.uniform(0, 1, (2000, 3))
y = np.sin(6 * X[:, 0]) + X[:, 1]
m = HistGradientBoostingRegressor().fit(X, y)
for v in (0.1, 0.26, 0.5, 0.8):
    Z = X.copy()
    Z[:, 0] = v
    print(v, m.predict(Z).mean().round(2))
~~~
The function behind the data is a wave in the first column plus the second column. For each value the code writes, for example, 0.26 into the first column of all 2,000 rows, lets the model predict and takes the mean. The means rise to 1.48 and fall to -0.49, so the wave becomes visible, although the model itself is a black box. But a mean can hide things: if the effect is +5 for half and -5 for the other half, the line is flat. Then draw one line per row.
% Turning one knob on the oven and leaving all others.
! Impossible combinations: 20 rooms on 30 square metres. The curve then shows fairy tales.
? What does one line per row show? || If the lines cross, the effect depends on other columns.
@ What is held fixed? | Nothing but the chosen column is changed | Everything incl. it | The target | The model is retrained || All others keep their values.
@ The curve is flat. Has the column no effect? | Perhaps, but opposite effects can cancel out | Surely none | It is the most important | The model is broken || Look at the lines of single rows.
=== ox-gpintuit | Certain near points, humble far away | 3 | Gaussian process, uncertainty, kernel
> It draws all smooth curves through your points. Where they agree you know something, where they fan out you do not.
& plot: x; y | mean: 0,1 2,3 4,2 7,2 | upper: 0,1.1 2,3.1 4,2.1 7,4 | lower: 0,0.9 2,2.9 4,1.9 7,0
~~~
import numpy as np
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF

m = GaussianProcessRegressor(RBF(1.0), alpha=1e-4, optimizer=None).fit(
    [[0], [2], [4]], [1, 3, 2]
)
print(m.predict([[2], [3], [9]], return_std=True)[1].round(2))
~~~
Three points are known: at 0, 2 and 4. At 2 the doubt is only 0.01. At 3, between two points, it is 0.59, and at 9, far from everything, it is 1.0, which means: I know nothing. The width of the RBF, here 1.0, says how far a point has influence. With a larger width the curve is smoother and the doubt grows more slowly. So the model tells you two things at each place: a guess and how far you can trust it.
% A rope held at three posts: tight there, swinging in between.
! Using it for 100,000 points. The work grows with the third power.
? Where is it a star? || When each measurement costs a day or a thousand dollars.
@ Where is it least sure? | Far from all points | At the points | Always the same | In the middle of two near points || Nothing holds the rope.
@ Where would you measure next to learn the most? | Where the doubt is largest | At a known point | At 2 | Nowhere || A measurement at a known place teaches nothing.
=== ox-bayesopt | Where do I try next? Bayesian optimisation | 3 | Bayesian optimization, acquisition, expensive experiments
> Take a guess with doubt, and try where the result may be good or where you know nothing.
& cycle: guess with doubt > choose the most promising place > try > learn
Say you train a network and each try takes a day. After five tries a Gaussian process gives a guess and a doubt for every setting. Place A promises 8 plus or minus 0.1, place B 7.5 plus or minus 2. At A you win at most a little. At B it could be 9.5, or 5.5, but then you have learned something. The rule "guess plus one doubt" gives 8.1 and 9.5, so you try B. As you know more, the doubt shrinks, and the search settles near the best place.
% Looking for the best pizza in town with ten evenings.
! Using it when a try costs a second. Then chance is simpler.
? What is the balance? || Known good places against white spots on the map. A small number sets it.
@ Place A: 8 plus or minus 0.1. Place B: 7.5 plus or minus 2. Which one promises more? | B | A | Both the same | None || It could be 9.5.
@ The factor in front of the doubt is set to 0. What does the search do? | It only stays near what it already knows | It tries wild places | It stops | It becomes random || Without doubt in the rule there is no curiosity.
=== ox-tabnetwork | When does a network beat trees on tables? | 3 | tabular deep learning, foundation models, TabPFN
> Trees win on ragged tables. Networks win with much smooth data, with text or pictures in columns, or when pretrained on many tables.
& grid: situation ; first try | 2,000 rows, mixed ; a pretrained table model or trees | 1 million, ragged ; trees | with photos and text ; network
Tables are ragged: one column jumps at 18, another has gaps, a third holds shoe sizes nobody needs. Trees like such steps and ignore useless columns. Networks prefer smooth curves and need scaled, filled data. Newer models such as TabPFN were trained on millions of invented tables. They read your 3,000 rows and answer at once, often as well as a tuned booster. For a million rows they are too slow or do not fit. So compare on your own data and count the hours each one took.
% Mountain bike or racing bike.
! Tuning the network for a week and the trees not at all.
? What is a pretrained table model? || It has seen millions of made-up tables and guesses for yours without training. Good for a few thousand rows.
@ A ragged table with a million rows. First try? | Boosted trees | A deep network | A language model | k-means || Quick and strong.
@ A table has a column with free text. Which way is good? | Text to numbers with an embedding, then trees or a network | Delete the text | Sort it by the alphabet | One column per letter || Networks are good at reading the text, trees at the rest.
=== ox-oddsscore | A scorecard for the wall | 3 | scorecard, points, logistic regression
> Turn a logistic regression into points: age over 60 is 3 points, smoker 2. From 5 points on, call the doctor.
& grid: fact ; points | over 60 ; 3 | smoker ; 2 | pain ; 4
~~~
import math

w = {"over 60": 1.1, "smoker": 0.7, "pain": 1.5}
pts = {k: round(v / 0.37) for k, v in w.items()}
print(pts)
risk = lambda p: 1 / (1 + math.exp(-(-3.3 + 0.37 * p)))
print({p: round(risk(p), 2) for p in (0, 3, 5, 9)})
~~~
The coefficients are 1.1, 0.7 and 1.5. Dividing by 0.37 and rounding gives 3, 2 and 4 points. Now a nurse can add them in her head. The second line turns points back into a chance: 0 points is 4 percent, 5 points is 19 and 9 points is 51. So "from 5 points on, call the doctor" means "from about one in five". A computer is not needed, everybody can check it, and mistakes are seen. Hospitals use many such scores, for example for the risk of a stroke.
% A sheet of paper that works without electricity.
! Rounding without testing. Compare with the original model afterwards.
? Is it much worse? || Often only a point or two, and it is used.
@ Over 60 and pain. How many points? | 7 | 3 | 4 | 9 || 3 + 4.
@ Why is such a card used more often than a better black box? | Everybody can calculate and check it | It is always right | It has more digits | It needs no patients || A tool that people trust is used.
=== ox-anomalytime | Strange for a Tuesday | 3 | anomaly detection, seasonality, residual
> A value is strange only compared with what was expected at that moment.
& flow: expected for Tuesday 3 p.m. > minus true value > compare with the usual gap
~~~
import numpy as np

r = np.random.default_rng(0)
h = np.tile(np.sin(np.arange(24) / 24 * 6.28) * 20 + 50, 14) + r.normal(0, 2, 336)
h[300] += 14
e = np.array([np.median(h[i % 24 : i : 24]) if i >= 24 else h[i] for i in range(336)])
g = h - e
print(
    "strange hours:", np.flatnonzero(np.abs(g) > 5 * np.median(np.abs(g[48:])) / 0.67)
)
~~~
The curve goes up and down each day, and hour 300 was raised by 14. The absolute value there is nothing special, at noon it is often higher. The code takes the middle value of the same hour on all days before and looks at the gap. The usual gap is about 2, and 14 stands out clearly. The middle value is used because one crazy day would pull a mean. If your week has a rhythm, compare with the same hour of the same weekday, and for holidays keep a list.
% Noise at noon is a school break. Noise at midnight is a reason to look.
! One fixed limit for day and night.
? How do I avoid 50 alarms? || Ask for two strange values in a row, and join alarms of the same cause.
@ 80 visitors at 3 a.m., usual 10. Strange? | Yes, for this hour | No, 80 is normal | Only on Sundays | Never || Compare with the hour.
@ Why the median of the past days and not the mean? | One crazy day does not disturb it | It is larger | It is newer | The mean is forbidden || Old outliers would spoil the expectation.
=== ox-linkpred | Who will know whom? Links in networks | 3 | link prediction, common neighbours, graph
> Two people with many common friends will probably meet. Rare common friends count more.
& hub: Ana and Ben > Cy, Di, Eve
~~~
import math
f = {"Ana": {"Cy", "Di"}, "Ben": {"Cy", "Di"}, "Fay": {"Star"}, "Gus": {"Star"}}
size = {"Cy": 3, "Di": 4, "Star": 5000}
s = lambda a, b: round(sum(1 / math.log(size[x]) for x in f[a] & f[b]), 2)
print("Ana-Ben", s("Ana", "Ben"), " Fay-Gus", s("Fay", "Gus"))
~~~
Ana and Ben share Cy, who knows 3 people, and Di, who knows 4. Each common friend counts 1 divided by the logarithm of his contacts, so together 1.63. Fay and Gus share only a star with 5,000 contacts, and that is worth 0.12. This score is called Adamic-Adar. It is simple and hard to beat on small networks. For the test, hide the newest links and see how many of them stand high in your list. Remember that most pairs will never be linked, so look at the top of the list.
% You meet at a birthday, not because both know the pope.
! Testing with links that were there before. Hide the newest ones and predict these.
? Where is it used? || Friends, proteins that work together, products, fraud rings.
@ Which common friend says most? | One with few contacts | A star with thousands | All the same | None || A small circle.
@ Why does a common friend with 5,000 contacts say little? | Half the world shares him | He is not real | He is too far away | He has no friends || A rare common contact is a much stronger clue.
=== ox-coldstart2 | A new shop without a past | 3 | cold start, similar items, priors
> For something new, borrow from the most similar old ones, and trust its own numbers more with each week.
& plot: weeks; weight of own data | own: 0,0 2,29 5,50 10,67 30,86
~~~
def mix(own, n, like, k=5): return round((n * own + k * like) / (n + k), 1)
print([mix(80, n, 50) for n in (0, 2, 5, 20, 100)])
~~~
The formula is a fair mixture. With n weeks of own data and k = 5, the own number counts n and the borrowed one counts 5. At the start the shop gets 50 from its twin. After two weeks with 80 the estimate is 58.6, after 20 weeks it is 74, and after 100 it hardly needs the twin. This is called shrinkage, and it is the same idea as with small towns in target encoding. Choose k by looking back: which k would have predicted your last ten new shops best?
% A new pupil: at first you think of his brother.
! Taking the average of all shops. A village shop is not a tenth of all shops.
? What is k? || How many weeks its own data needs to count as much as the borrowed guess.
@ k = 5, after 5 weeks. How much counts the own data? | Half | Nothing | All | A fifth || 5 / (5 + 5).
@ The twin says 50, own data says 80 after 5 weeks, k = 5. What is the estimate? | 65 | 80 | 50 | 130 || Both count equally, so the middle.
=== ox-conformalsimple | A range that keeps its promise | 3 | conformal prediction, coverage
> Look at the last 500 errors. If 90 percent were below 12, then "forecast plus or minus 12" holds in 90 percent.
& flow: held-back rows > absolute errors > 90 percent level > plus or minus for new rows
~~~
import numpy as np

r = np.random.default_rng(0)
e = np.abs(r.laplace(0, 5, 500))
q = np.quantile(e, 0.9)
print(
    "+-", q.round(1), " holds in", (np.abs(r.laplace(0, 5, 20_000)) < q).mean().round(2)
)
~~~
Take 500 rows that the model has not seen and write down how far it was off. Sort these errors. The value below which 90 percent lie is 11.7. So for a new row you say "forecast plus or minus 11.7". The check with 20,000 new rows gives 91 percent. The promise holds on average over all rows, not for each group. For large houses the range may be too narrow and for small ones too wide. Then divide the error by a guess of the difficulty first.
% A tailor who adds as much cloth as was missing in the past.
! Using errors on training rows. They are too small.
? Does it work with every model? || Yes, also with one you do not understand. The world must only stay the same.
@ Which errors do you need? | From held-back rows | From training | Made-up ones | None || Honest errors.
@ You want 95 instead of 90 percent. What happens to the range? | It becomes wider | It becomes narrower | It stays | It disappears || A stronger promise needs more room.
=== ox-distillrule | Asking a black box for its rules: surrogate | 3 | surrogate model, explain black box
> Let the large model label the data, train a small tree on these answers, and read the tree.
& flow: large model > answers for 10,000 rows > small tree learns them > read three rules
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier, export_text

r = np.random.default_rng(0)
X = r.uniform(0, 1, (4000, 3))
y = ((X[:, 0] > 0.6) & (X[:, 1] < 0.3)) ^ (r.random(4000) < 0.1)
p = (
    RandomForestClassifier(100, min_samples_leaf=20, random_state=0)
    .fit(X, y)
    .predict(X)
)
t = DecisionTreeClassifier(max_depth=2).fit(X, p)
print("agrees in", t.score(X, p).__round__(2))
print(export_text(t))
~~~
The large forest was trained on noisy labels. The small tree does not learn the labels but the forest's answers, and it agrees in practically all cases. Its rule reads: "column 1 at most 0.30 and column 0 above 0.59". That is almost exactly the rule that was built into the data: above 0.6 and below 0.3. So you have found out what the forest has learned. Measure the agreement on new rows, not on those used for training. And remember: you explain the model, not the world.
% A child explains what the professor said.
! Reading the rules when the small one agrees in only 70 percent.
? What if it does not agree well? || Then the large model does something that has no short rule. That is a message, too.
@ What does the small tree learn? | The answers of the large model | The truth | The code | Nothing || It imitates.
@ What does the agreement compare? | The small model with the large one | The small model with the truth | Two people | Two data sets || It says how faithfully the small one imitates.
=== ox-weakstrong | Many weak ones become one strong one | 3 | boosting, bagging, wisdom of crowds
> 101 people who are each right in 60 percent decide together correctly in 98 percent, if they do not copy each other.
& bars: 1 person 60 | 11 people 75 | 101 people 98
~~~
from scipy.stats import binom
for n in (1, 11, 101): print(n, round(binom.sf(n // 2, n, .6), 2))
~~~
Each person is right in 60 percent. For 101 people, about 61 are right on average, and the majority is wrong only if fewer than 51 are. That happens in 2 of 100 cases. For 3 people you need two right ones: 0.36 times 1.2, which is 0.648. The condition is hard: the mistakes must be independent. If all read the same newspaper, 101 people are worth hardly more than one. And if each is right in only 40 percent, the crowd is almost always wrong.
% Guess the weight of the ox: the crowd wins.
! All trained on the same data in the same way. That is one person with 101 hats.
? How do forests make them different? || Each tree gets other rows, and at each cut only some of the columns.
@ What does the crowd need? | Mistakes at different places | Geniuses | One leader | Equal opinions || Then they cancel out.
@ Each person is right in only 40 percent. What about a large majority vote? | It is almost always wrong | It is right in 98 percent | It is 50 to 50 | It is 40 percent right || The crowd strengthens what the single ones do, also mistakes.
=== ox-hierreg | Schools in a district: partly together | 3 | hierarchical model, partial pooling
> Not one mean for all, not 200 separate ones. Each school keeps its own value, pulled to the middle, small ones more.
& vs: All together ; ignores differences | All apart ; small ones jump | Partly together ; best of both
~~~
import numpy as np

r = np.random.default_rng(0)
true = r.normal(50, 5, 2000)
n = r.integers(3, 60, 2000)
seen = true + r.normal(0, 15, 2000) / np.sqrt(n)
w = 25 / (25 + 225 / n)
mix = w * seen + (1 - w) * 50
e = lambda x: ((x - true) ** 2).mean().round(1)
print("all same", e(50), " apart", e(seen), " partly", e(mix))
~~~
There are 2,000 schools with 3 to 60 pupils. Giving all the same mean has an error of 25. Taking each raw mean has 13.3. Pulling each one towards the middle has 7.2, nearly half. The weight is the true spread divided by itself plus the noise. With 3 pupils the noise is 75, the weight 0.25, and the school keeps a quarter of its difference. With 60 pupils it keeps 87 percent. That is why the best and worst places in raw rankings are so often tiny: they jump the most.
% A class teacher: treats each child as itself, and knows what children are like.
! A ranking of raw means. The best and the worst are always small schools.
? Where do the numbers for the pull come from? || From the data: how much do schools differ, how noisy is each one?
@ Which school is pulled most? | One with few pupils | A large one | The best one | None || Its own number is shaky.
@ A shop has one review with 5 stars, another has 400 with an average of 4.7. Which one do you put first? | The one with 400 reviews | The one with 5.0 | Both equally | Neither || One vote is pulled strongly to the middle.
=== ox-monitorcheap | The cheapest check of a model in use | 3 | input drift, null rate, sanity monitoring
> Before you look at scores: do the inputs still look the same? Count gaps, new categories, means.
& grid: column ; last month ; today ; alarm? | age, gaps ; 2 percent ; 41 percent ; yes | price, mean ; 40 ; 41 ; no
Yesterday 2 percent of the ages were missing, today 41. No model can give good answers with that, and you know it after one minute. Four checks catch most trouble: number of rows, share of gaps per column, new categories, and the mean with the smallest and largest value. Compare with the same weekday last week, because Sundays differ from Mondays. Set the alarm so that it rings perhaps once a month. If it rings daily, people will switch it off.
% Checking the petrol before you look for a fault in the engine.
! Waiting for true results. They come in three months.
? What do I do on an alarm? || First ask whoever sends the data. In nine of ten cases somebody changed a form.
@ What can you check on the first day? | The inputs | The true results | The profit of the year | Nothing || They are there at once.
@ Why compare with the same weekday? | Sundays look different from Mondays anyway | It is the law | Only one day is saved | To save time || Otherwise each weekend gives a false alarm.
=== ox-choice | Do not ask for the best model | 3 | model selection, constraints, checklist
> Ask: how quick must it be, who must understand it, how much data, what does a mistake cost? Then two or three remain.
& flow: 40 models > quick enough: 15 > explainable: 4 > try 3 > take 1
A bank must tell people why they were refused. So a model that nobody can explain is out, however good it is. A shop that sorts photos has no such duty, but it needs answers in 50 ms. Write four limits on paper: time per answer, who must understand it, number of rows, price of a mistake. Then only a few models fit. For most tables these are a linear model, a small tree and a boosted model. Try all three, and only add effort if the gap is worth it.
% Buying shoes: first the size, then the colour.
! Copying the winner of a competition. It had 30 models and three weeks.
? And if two are equal? || Take the one that your colleague can repair while you are on holiday.
@ What do you ask first? | What the situation demands | Which model is newest | What others use | The colour of the logo || Limits first.
@ What is a good answer to "which model is the best"? | It depends: how much data, how quick, who must understand it? | Always the newest | A deep network | The one from the last project || Then name two or three that fit the limits.
=== ox-ratioexposure | Ten accidents: many or few? Exposure | 3 | offset, Poisson regression, rate
> Counts only mean something per hour, per kilometre, per person. A count model takes this as "exposure".
& grid: driver ; accidents ; km ; per million km | Ana ; 2 ; 200,000 ; 10 | Ben ; 1 ; 20,000 ; 50
Ana had 2 accidents in 200,000 km, so 10 per million. Ben had 1 in 20,000, so 50 per million. By counts Ana looks worse, by rate Ben is five times as risky. A Poisson model predicts counts and gets log(km) as an "offset": double the kilometres, double the expected accidents. Then you can ask about age or weather. Be careful with Ben: a single accident is weak evidence. His true rate could be far lower or higher.
% Who breaks more plates: the one who washes up once or daily?
! Comparing raw counts of a small and a large shop.
? How does the model use it? || It adds log(km) with a fixed weight of 1. Then the rest explains the rate.
@ 2 in 200,000 km or 1 in 20,000. Who is riskier? | The second | The first | Both the same | Nobody || Five times the rate.
@ How sure is Ben's rate of 50? | Very unsure, it rests on one accident | Exact | It is surely too low | It is surely 10 || With one accident more or less it would be 100 or 0.
=== ox-spline | Bending a line without breaking it: splines | 3 | spline, knots, GAM
> Several small curves are joined so smoothly that you do not see the seams. The places are called knots.
& plot: x; y | curve: 0,2 2,5 4,6 6,5 8,3 10,4
~~~
import numpy as np
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import SplineTransformer

r = np.random.default_rng(0)
x = r.uniform(0, 10, (300, 1))
y = np.sin(x[:, 0]) + r.normal(0, 0.2, 300)
for n, m in (
    ("line", Ridge()),
    ("spline", make_pipeline(SplineTransformer(n_knots=8), Ridge(1e-3))),
):
    print(n, round(m.fit(x[:200], y[:200]).score(x[200:], y[200:]), 2))
~~~
The truth is a sine wave. One straight line explains nothing (-0.01), the spline 94 percent. Between two knots runs a simple curve of the third degree. At each knot, height, slope and bend of both pieces must agree, and so the seams cannot be seen. The new columns go into an ordinary linear model, so it stays quick and can be explained column by column. Beyond the last data point a spline can shoot off. A "natural" spline goes on as a straight line there.
% A flexible ruler held by a few pins.
! A polynomial of degree 9. It runs wild at both ends.
? How many knots? || Rather a few too many and a brake on the bending.
@ What are knots? | The places where pieces meet | Mistakes | Outliers | Layers || There the curve may change.
@ What must be equal on both sides of a knot? | Height, slope and bend | Only the height | The number of points | Nothing || That is why the join is smooth.
=== ox-svdrec | A table with holes becomes two thin ones | 3 | matrix factorization, latent factors
> Each person gets 20 numbers, each film gets 20. Multiply them, and you can fill the holes.
& flow: table with holes > persons x 20 and films x 20 > multiply > guess for each hole
~~~
import numpy as np

r = np.random.default_rng(0)
P, F = r.normal(size=(60, 3)), r.normal(size=(40, 3))
T = P @ F.T
seen = r.random(T.shape) < 0.4
A, B = r.normal(0, 0.1, (60, 3)), r.normal(0, 0.1, (40, 3))
for _ in range(20):
    for i in range(60):
        Q = B[seen[i]]
        A[i] = np.linalg.solve(Q.T @ Q + 0.01 * np.eye(3), Q.T @ T[i, seen[i]])
    for j in range(40):
        Q = A[seen[:, j]]
        B[j] = np.linalg.solve(Q.T @ Q + 0.01 * np.eye(3), Q.T @ T[seen[:, j], j])
print("error on the holes:", np.abs(A @ B.T - T)[~seen].mean().round(3))
~~~
60 persons and 40 films make 2,400 cells, and only about 40 percent are filled. The code first fixes the films and finds the best numbers for each person from what she has seen. Then it fixes the persons and improves the films. After 20 rounds, the empty cells are guessed with an error of 0.017. This works so well because the table was built from three hidden numbers without noise. Real people are not that tidy. The small 0.01 is a brake, so that somebody with two ratings does not get wild numbers.
% "You like dark and slow, the film is dark and slow."
! Treating empty cells as zero. Empty means unknown.
? What do the numbers mean? || Nobody named them. Sometimes one recognises something: old against new, light against heavy.
@ What is learned? | Small vectors for persons and films | A tree | A list of rules | Only averages || Their product is the guess.
@ Somebody has rated nothing yet. What can the method say? | Nothing personal, so start with popular things | Everything | Exactly 0 | The last film || Without ratings there are no numbers for the person.
=== ox-glmlink | One family, many targets: links | 3 | GLM, link function, gamma, logistic
> Choose the target's kind (yes or no, count, amount), and a link turns a straight line into a fitting range.
& grid: target ; family ; link | yes or no ; Bernoulli ; logit | count ; Poisson ; log | amount above 0 ; Gamma ; log
A straight line can give any number, also -3. But a chance must lie between 0 and 1, and a count cannot be negative. The link bends the line so that it fits. For counts, the line predicts the logarithm. The line may say -3, and exp(-3) is 0.05 visitors, a possible value. The meaning of the numbers changes too: 0.69 no longer means "0.69 more" but "times 2", because exp(0.69) is 2. For amounts of money such as damages, the Gamma family allows the spread to grow with the value.
% Adapters for plugs: the current is the same.
! A normal line for counts. It happily predicts minus two visitors.
? What does the log link do to the meaning? || Effects multiply. A number of 0.1 means about 10 percent more.
@ Which family for the number of calls per hour? | Poisson | Bernoulli | Normal | None || Whole numbers from 0.
@ In a Poisson model a column has the number -0.22. What does one unit more do? | About 20 percent fewer | 0.22 fewer | 22 more | Nothing || exp(-0.22) is about 0.80.
=== ox-qlearnintro | A robot learns the way home | 3 | Q-learning, reward, value
> For each place and each step it keeps a number: how good was it in the end? It takes the best and sometimes something new.
& cells: start . . . *home* | after many tries each cell knows which way is good
~~~
import random

random.seed(0)
Q = [[0, 0] for _ in range(6)]
for _ in range(300):
    s = 0
    while s < 5:
        a = random.randint(0, 1) if random.random() < 0.2 else int(Q[s][1] >= Q[s][0])
        n = max(0, s + (1 if a else -1))
        Q[s][a] += 0.5 * ((n == 5) + 0.9 * max(Q[n]) * (n < 5) - Q[s][a])
        s = n
print([round(q[1], 2) for q in Q[:5]])
~~~
There are six places in a row, and home is on the right. At first all numbers are 0. The robot stumbles home by chance and gets a reward of 1. The place next to home now knows: right is good. In the next rounds this knowledge walks back, place by place. At the end the numbers are 1.0, 0.9, 0.81, 0.73 and 0.66, always times 0.9. In 20 percent of the steps it tries something by chance. Without that it might never find a better way.
% Breadcrumbs that become stronger the nearer they lie to home.
! A reward that can be cheated. The cleaning robot empties its bin in order to clean again.
? What is the 0.9? || Future reward counts a little less. So the shorter way wins.
@ Why are cells near home worth more? | The reward is closer | They are larger | They are older | By chance || Less is lost on the way.
@ The factor is 0.9 and home gives 1. What is a place worth that is four steps away? | About 0.73 | 0.9 | 0.6 | 0.4 || The last step gives 1, and each step before it counts times 0.9: 0.9 cubed.
=== ox-hmmsimple | You see umbrellas and guess the weather | 3 | hidden Markov model, states, Viterbi
> The true state is hidden. You see only signs, and you know that states like to stay.
& flow: rain > rain > sun (hidden) ; umbrella > umbrella > none (seen)
~~~
import numpy as np

move = np.array([[0.8, 0.2], [0.3, 0.7]])
show = np.array([[0.9, 0.1], [0.2, 0.8]])
p = np.array([0.5, 0.5])
for seen in (0, 0, 1, 1):
    p = (p @ move) * show[:, seen]
    p /= p.sum()
    print("umbrella" if seen == 0 else "none    ", "rain:", p[0].round(2))
~~~
You know two things. The weather likes to stay: after rain comes rain in 80 percent. And signs are not perfect: with rain you see an umbrella in 90 percent, with sun in 20. After the first umbrella, rain has a chance of 0.85, after the second 0.92. Then nobody carries one, and it falls to 0.28 and 0.09. Each round has two parts: first move the belief one day on, then multiply with how well the sign fits. Then divide, so that both chances add up to 1.
% Sitting in a cellar and guessing the weather from people's shoes.
! Deciding by a single sign. One wet shoe can be a puddle.
? Where is it used? || Speech, genes, sleep phases, machines that are slowly breaking.
@ What is hidden? | The weather | The umbrella | The number of days | The rule || You only see the signs.
@ What are the two steps of each round? | Move on, then compare with the sign | Sort, then delete | Guess, then forget | Add, then round || First the expected change, then the new clue.
`);
