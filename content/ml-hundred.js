/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== m-terms | The words: row, feature, label, model | 6 | feature, label, example, model, prediction
> Each row is an example. Features are what you know, the label is what you want to know.
& grid: size, rooms, garden, ==price== | 80, 3, no, ==210== | 120, 5, yes, ==340== | 95, 4, yes, ?
The model learns the way from features to label. Then it fills in the question mark.
~~~
from sklearn.linear_model import LinearRegression
X = [[80, 3, 0], [120, 5, 1], [60, 2, 0], [100, 4, 1]]     # features
y = [210, 340, 160, 290]                                   # label
m = LinearRegression().fit(X, y)                           # learn
print("guess for 95 m2:", m.predict([[95, 4, 1]]).round())
~~~
% A teacher shows cards: a picture on the front, the word on the back. Later you only see the front.
! The label must not hide among the features. "Price per square metre" already contains the price.
? What are X and y? || X, a capital letter, is the whole table of features. y, a small one, is a single column of labels. So it is in every book.
@ What is a feature? | Something you know before | What you want to know | The model | A row || The input.
@ What does fit do? | It learns from examples | It guesses | It cleans | It draws || predict comes later.
@ Spam or not spam is | the label | a feature | the model | a row || What we want to know.

=== m-whennot | When you should not use machine learning | 5 | when not to use ml, rules, simple, cost
> If a simple rule does it, take the rule.
& tree: a problem | a clear rule exists: write the rule | no data: collect first | a mistake is terrible: a person decides | many examples, fuzzy rule: machine learning
~~~
mails = [
    ("you have WON a prize", 1),
    ("lunch at 12?", 0),
    ("WON the match yesterday!", 0),
    ("claim your prize now", 1),
]
rule = lambda t: int("prize" in t.lower())
print("one-line rule:", sum(rule(t) == y for t, y in mails), "of", len(mails))
tax = lambda price: round(price * 0.19, 2)
print("tax needs no model:", tax(100))
~~~
% You do not need a chef to boil an egg.
! "We want to do something with AI" is not a problem. "We answer 400 mails a day by hand" is one.
? What does a model cost after it is finished? || Watching it, new data, new training, explanations, someone who knows it. A rule of three lines costs almost nothing.
@ Working out the tax. What do you take? | A formula | A neural network | A forest | Clustering || The rule is known.
@ A good reason for machine learning is | many examples and no clear rule | it is modern | the boss likes it | there is no data || For example recognising faces.
@ What do you do without any data? | Collect, or start with a rule | Train anyway | Guess the labels | Buy a GPU || A rule can collect data on the way.

=== m-params | Parameters and hyperparameters | 5 | parameter, hyperparameter, setting, weights
> Parameters are learned from data. Hyperparameters are set by you beforehand.
& vs: The model learns: weights, split points | You choose: depth of the tree, learning rate, number of neighbours
~~~
from sklearn.linear_model import Ridge
from sklearn.datasets import make_regression

X, y = make_regression(100, 3, noise=5, random_state=0)
for alpha in (0.1, 100):
    m = Ridge(alpha=alpha).fit(X, y)
    print("you set alpha =", alpha, "-> it learned", m.coef_.round(1))
print(Ridge().get_params())
~~~
% An oven: you set 180 degrees. How brown the cake becomes is found out in the oven.
! Never choose the settings with the test data. Take validation data or cross-validation.
? Why can the model not learn its settings itself? || On the training data it would always choose the most flexible ones and learn everything by heart. Settings need data the model has not seen.
@ The depth of a tree is | a hyperparameter | a parameter | a label | a feature || You set it.
@ The slope in linear regression is | a parameter | a hyperparameter | a score | a row || Learned from data.
@ With what do you choose settings? | Validation data | Test data | Training data only | By feeling || The test comes at the very end.

=== m-heart | Learning by heart: the first look at overfitting | 5 | overfitting, memorise, generalise, test
> A model that knows every training row by heart can still fail on a new one.
& plot: how flexible; error|training: 1,0.4 3,0.2 6,0.08 10,0|new data: 1,0.42 3,0.25 6,0.28 10,0.4
~~~
import numpy as np
from sklearn.tree import DecisionTreeClassifier as T
from sklearn.model_selection import train_test_split

r = np.random.default_rng(1)
X = r.normal(size=(800, 10))
y = (X[:, 0] + X[:, 1] > 0) ^ (r.random(800) < 0.15)
a, b, c, d = train_test_split(X, y, random_state=0)
for depth in (1, 4, 8, None):
    m = T(max_depth=depth, random_state=0).fit(a, c)
    print(
        "depth",
        depth,
        " known",
        round(m.score(a, c), 2),
        " new",
        round(m.score(b, d), 2),
    )
~~~
% A pupil learns last year's exam by heart. 100 points at home. In class there are other questions.
! 100% on the training data is not a reason to celebrate. It is a warning.
? What helps? || More data, a simpler model, stopping earlier, or a small punishment for complicated models. And always: look at data the model has not seen.
@ Known 100%, new 71%. What is it? | Learned by heart | Perfect | Too simple | Broken || The gap tells you.
@ Known 60%, new 60%. What is it? | Too simple | Learned by heart | Perfect | A leak || Bad on both.
@ What do you look at? | The score on new data | The score on known data | The time | The size || Only this counts later.

=== m-accuracy | Accuracy, and how it fools you | 5 | accuracy, imbalance, baseline, majority class
> Accuracy is the share of right answers. If one answer is very common, it means little.
& bars: always say "no" 99 | your model 98
With 1% fraud, a model that always says "no fraud" is right in 99% of cases, and finds nothing.
~~~
import numpy as np

r = np.random.default_rng(0)
y = r.random(10_000) < 0.01
lazy = np.zeros(10_000, bool)
model = np.where(y, r.random(10_000) < 0.8, r.random(10_000) < 0.02)
for name, p in (("always no", lazy), ("model", model)):
    print(f"{name:<10} right {np.mean(p == y):.1%}   frauds found {p[y].mean():.0%}")
~~~
% A weather man in the desert says "no rain" every day. 99% right. Nobody needs him.
! Always say next to the accuracy: how good is the lazy answer?
? When is accuracy fine? || If both classes are about equally common and both mistakes cost the same. That is rarer than you think.
@ 5% are ill. The lazy answer is right in | 95% | 5% | 50% | 100% || Always "healthy".
@ What is missing in "98% accurate"? | How good the lazy answer is | The name | The colour | Nothing || Compare.
@ What do you look at for rare cases? | How many of them were found | Only accuracy | The time | The number of columns || Recall and precision.

=== m-confusion | The confusion matrix | 5 | confusion matrix, true positive, false negative, errors
> Four boxes: right alarm, false alarm, missed, rightly quiet.
& grid: , says ill, says healthy | is ill, ==80==, 20 missed | is healthy, 50 false alarms, ==850==
~~~
from sklearn.metrics import confusion_matrix

y = [1] * 100 + [0] * 900
p = [1] * 80 + [0] * 20 + [1] * 50 + [0] * 850
tn, fp, fn, tp = confusion_matrix(y, p).ravel().tolist()
print("right alarm", tp, " false alarm", fp, " missed", fn, " quiet", tn)
print(
    "accuracy",
    (tp + tn) / 1000,
    " found",
    tp / (tp + fn),
    " alarms that were right",
    round(tp / (tp + fp), 2),
)
from collections import Counter

print(
    Counter(
        zip(["cat", "dog", "cat", "bird"], ["cat", "cat", "cat", "dog"])
    ).most_common()
)
~~~
% Airport control: the bag with a knife, the bag with a harmless spoon that rings, the knife that slips through, and all the others.
! Some books put the truth on top, others on the left. Read the labels before you read the numbers.
? What does it show with many classes? || Which ones are mixed up. If cat and lynx are always confused, more pictures of cars will not help.
@ A sick person is told "healthy". That is | a false negative | a false positive | a true negative | a true positive || Missed.
@ Where are the right answers? | On the diagonal | On the right | At the top | Everywhere || Truth equals guess.
@ 80 found, 20 missed. The recall is | 0.8 | 0.2 | 0.62 | 0.25 || 80 of 100.

=== m-precrec | Precision and recall with one picture | 5 | precision, recall, trade-off, fishing
> Recall: how many of the fish did you catch? Precision: how much of the catch is fish?
& venn: all fish | your net | caught fish
~~~
def pr(caught, junk, missed):
    return f"precision {caught / (caught + junk):.0%}, recall {caught / (caught + missed):.0%}"

print("small net:", pr(20, 0, 80))
print("large net:", pr(95, 200, 5))
import numpy as np

r = np.random.default_rng(0)
y = r.random(5000) < 0.1
s = r.normal(y * 1.5, 1)
for t in (0, 1, 2):
    p = s > t
    print("limit", t, f"precision {y[p].mean():.2f} recall {p[y].mean():.2f}")
~~~
% A wide net catches all fish, but also shoes and bottles. A small spear only hits fish, but few.
! You can get 100% recall easily: call everything a fish. So always give both numbers.
? Which one matters more? || Ask what is worse. Missing cancer: recall. Putting a good mail into spam: precision. If you cannot say, think about the cost of each mistake.
@ Screening for a dangerous illness needs | high recall | high precision only | accuracy | speed || Miss nobody.
@ A spam filter needs above all | high precision | high recall | both 0 | many rules || No important mail may get lost.
@ Raise the limit. What usually happens? | Precision up, recall down | Both up | Both down | Nothing || Fewer, but surer.

=== m-howmuch | How much data do I need? | 5 | data size, learning curve, enough data, rule of thumb
> Try with a tenth, a third, all. If the curve still climbs, more data helps.
& plot: rows; score|still climbing: 100,0.6 300,0.68 1000,0.76 3000,0.82|~flat: 100,0.7 300,0.74 1000,0.75 3000,0.752
~~~
from sklearn.linear_model import LogisticRegression as L
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.datasets import make_classification

X, y = make_classification(6000, 20, n_informative=8, class_sep=0.8, random_state=0)
A, B, a, b = X[:4000], X[4000:], y[:4000], y[4000:]
for n in (50, 200, 1000, 4000):
    print(
        n,
        " line",
        round(L(max_iter=500).fit(A[:n], a[:n]).score(B, b), 3),
        " forest",
        round(F(60, random_state=0).fit(A[:n], a[:n]).score(B, b), 3),
    )
~~~
% Learning a language: the first 1,000 words change everything. The words from 20,000 to 21,000 hardly matter.
! A million equal rows are not a million facts. Ten thousand different ones are worth more.
? Rough numbers? || Simple models on tables: some hundred to some thousand rows, at least 10 to 20 cases of the rare class for each column. A network from scratch: far more. With a ready-made network often a few hundred pictures.
@ How do you find out if more data helps? | Learning curve | Ask a friend | Count columns | Buy it || Train on growing parts.
@ The curve is flat. What helps? | Better features or another model | More of the same data | Waiting | More rows || It has learned what it can.
@ What counts for rare cases? | The number of rare cases | All rows | The columns | The disk || 20 frauds are 20 facts.

=== m-labels | Good labels | 6 | labelling, annotation, agreement, guidelines, ground truth
> A model can only be as good as the answers you teach it.
& flow: write a guide > two people label the same 100 > compare > talk about differences > label the rest
~~~
a = ["good", "bad", "good", "good", "bad", "good", "bad", "good", "good", "bad"]
b = ["good", "bad", "good", "bad", "bad", "good", "good", "good", "good", "bad"]
same = sum(x == y for x, y in zip(a, b)) / 10
luck = sum((a.count(k) / 10) * (b.count(k) / 10) for k in ("good", "bad"))
print(
    "agree",
    same,
    " by luck",
    round(luck, 2),
    " kappa",
    round((same - luck) / (1 - luck), 2),
)
print("they argue about:", [i for i, (x, y) in enumerate(zip(a, b)) if x != y])
~~~
% Two judges at a cooking show. If they never agree, the problem is not the cook.
! Do not ask "Is this good?" Ask "Would you eat it again?" Clear questions give clear labels.
? What does a kappa of 0.6 mean? || How much more they agree than by luck: 0 is luck, 1 is perfect. Above about 0.8 is very good. If people only reach 0.6, do not expect 0.95 from a model.
@ What do you do first? | Let two people label the same rows | Label all alone | Train | Buy labels || You see if the question is clear.
@ Low agreement means | the question is unclear | the model is bad | people are lazy | too much data || Improve the guide.
@ Why kappa and not only "80% agree"? | Part of it is luck | It is higher | It is easier | It is newer || With two answers you agree often by chance.

=== m-map | Which model for what? A small map | 5 | model choice, cheat sheet, overview, algorithm map
> Start with what you want: a number, a class, groups, or a text.
& tree: what do you want? | a number: line, boosting | a class: logistic, forest, boosting | groups: k-means, HDBSCAN | pictures, sound, text: a ready-made network
~~~
from sklearn.datasets import load_diabetes, load_breast_cancer
from sklearn.model_selection import cross_val_score as cv
from sklearn.linear_model import RidgeCV, LogisticRegression
from sklearn.ensemble import (
    HistGradientBoostingRegressor as R,
    HistGradientBoostingClassifier as C,
)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler as S

X, y = load_diabetes(return_X_y=True)
print(
    "number: line",
    cv(RidgeCV(), X, y).mean().round(2),
    " boosting",
    cv(R(max_iter=60), X, y).mean().round(2),
)
X, y = load_breast_cancer(return_X_y=True)
print(
    "class: logistic",
    cv(make_pipeline(S(), LogisticRegression()), X, y).mean().round(3),
    " boosting",
    cv(C(max_iter=60), X, y).mean().round(3),
)
~~~
% A toolbox. For a screw you take a screwdriver, even if the hammer was more expensive.
! The newest model is seldom the best one for a table with 5,000 rows.
? What do most people use on tables? || First a linear model as a yardstick, then gradient boosting. In many comparisons boosting wins on tables, with little work. Networks win on pictures, sound and text.
@ Predict the price of a house. What kind of task? | Regression | Classification | Clustering | Translation || A number.
@ First model for a table? | A linear one as a yardstick | A large network | A language model | k-means || Then boosting.
@ Groups without labels? | Clustering | Regression | Classification | Boosting || No answers are given.

=== m-logloss | Log loss and Brier: judging probabilities | 5 | log loss, brier score, probability, proper score
> Saying "90%" and being right is good. Saying "99%" and being wrong is punished hard.
& plot: probability given to the right answer; punishment|log loss: 0.05,3 0.1,2.3 0.25,1.39 0.5,0.69 0.75,0.29 0.9,0.11 1,0
~~~
import numpy as np

y = np.array([1, 1, 0, 1])

def ll(p):
    return -np.mean(np.where(y, np.log(p), np.log(1 - p))).round(3)

def brier(p):
    return np.mean((p - y) ** 2).round(3)

for name, p in {
    "careful": [0.7, 0.8, 0.3, 0.6],
    "brave and right": [0.95, 0.95, 0.05, 0.95],
    "brave, once wrong": [0.99, 0.99, 0.01, 0.01],
}.items():
    p = np.array(p)
    print(f"{name:<18} log {ll(p)}  brier {brier(p)}")
print(
    "honest is best:",
    min(
        (np.mean([0.3 * (1 - q) ** 2 + 0.7 * q**2]), q) for q in np.arange(0, 1.01, 0.1)
    )[1].round(1),
)
~~~
% A friend who always says "absolutely sure!" One time wrong, and you no longer believe him.
! A probability of exactly 0 or 1 for a wrong answer gives an endless log loss. Programs cut it off just before.
? What is a "proper" score? || One where you do best if you say what you really believe. Log loss and Brier are proper. Accuracy is not: it does not care if you said 51% or 99%.
@ Which mistake is punished most? | 99% sure and wrong | 60% sure and wrong | 60% and right | 50% || Log loss explodes.
@ Log loss of always saying 0.5? | 0.69 | 0.5 | 0 | 1 || The logarithm of 2.
@ What does Brier measure? | The mean squared distance to 0 or 1 | Accuracy | The order | Time || Between 0 and 1.

=== m-macromicro | Averages over many classes: macro and micro | 5 | macro, micro, weighted f1, multiclass metrics
> Macro: each class counts the same. Micro: each row counts the same.
& grid: class, rows, F1 | cat, 900, 0.95 | dog, 90, 0.80 | lynx, 10, ==0.20== | ==macro==, , ==0.65== | ==weighted==, , ==0.93==
~~~
import numpy as np
from sklearn.metrics import f1_score, classification_report

r = np.random.default_rng(0)
y = r.choice(3, 3000, p=[0.9, 0.09, 0.01])
p = np.where(r.random(3000) < np.array([0.97, 0.8, 0.2])[y], y, 0)
for a in ("micro", "macro", "weighted"):
    print(a, round(float(f1_score(y, p, average=a)), 3))
print("each:", f1_score(y, p, average=None).round(2))
~~~
% The average mark of the school: average over pupils, or over classes? The tiny class with bad marks shows only in one of them.
! "F1 = 0.93" without the word macro or weighted can hide that one class does not work at all.
? Which one should you take? || Macro, if the rare classes matter. Micro (for one label per row it is the same as accuracy), if each row matters the same. Best is to show the table for each class.
@ Which one sees the bad rare class? | Macro | Micro | Accuracy | None || Each class one voice.
@ F1 of 1.0, 1.0 and 0.1. Macro? | 0.7 | 1.0 | 0.1 | 0.99 || The plain mean.
@ Micro F1 with one label per row equals | accuracy | macro F1 | recall of the first class | 0 || Rows count the same.

=== m-fbeta | One number from two: F1, F-beta, MCC | 5 | f1, f beta, mcc, kappa, harmonic mean
> F1 is high only if precision and recall are both high. Beta says how much more recall is worth.
& grid: precision, recall, plain mean, F1 | 0.5, 0.5, 0.5, 0.5 | 1.0, 0.1, ==0.55==, ==0.18==
~~~
from math import sqrt

def f(p, r, b=1):
    return round((1 + b * b) * p * r / (b * b * p + r), 3)

print(f(1, 0.1), f(0.5, 0.5), " beta 2:", f(0.5, 0.9, 2), f(0.9, 0.5, 2))

def mcc(tp, fp, fn, tn):
    return round(
        (tp * tn - fp * fn) / sqrt((tp + fp) * (tp + fn) * (tn + fp) * (tn + fn)), 3
    )

print(
    "90 yes, 10 no, always yes: F1",
    f(0.9, 1),
    " MCC of a nearly blind model",
    mcc(89, 9, 1, 1),
)
~~~
% A chain is as strong as its weakest link. F1 looks at the weak link.
! F1 does not look at the rows that were rightly quiet, and it changes if you swap the classes. MCC uses all four boxes.
? Why the harmonic mean? || Because it is pulled down by the smaller number. With the plain mean a useless model with precision 1 and recall 0 would still get 0.5.
@ Precision 1, recall 0. F1? | 0 | 0.5 | 1 | 0.25 || The weak link.
@ Beta = 2 means | recall counts more | precision counts more | both the same | twice as good || For example in medicine.
@ MCC = 0 is | no better than luck | perfect | all wrong | an error || 1 is perfect.

=== m-lift | Lift and gain: whom do we call first? | 5 | lift, gain chart, decile, targeting, campaign
> Sort by score and call only the top part. Lift says how much better this is than calling by chance.
& plot: called in %; buyers reached in %|model: 0,0 10,38 20,58 30,72 50,88 100,100|~by chance: 0,0 100,100
~~~
import numpy as np

r = np.random.default_rng(0)
n = 10_000
y = r.random(n) < 0.1
s = r.normal(y * 1.3, 1)
o = y[np.argsort(-s)]
for q in (0.1, 0.2, 0.5):
    k = int(n * q)
    print(
        f"top {q:.0%}: reach {o[:k].sum() / y.sum():.0%} of buyers, lift {o[:k].mean() / y.mean():.1f}"
    )
gain = np.cumsum(np.where(o, 40, 0) - 5)
k = gain.argmax() + 1
print("best to call", k, "people, profit", gain.max(), " all:", gain[-1])
~~~
% You have ten minutes and a hundred apples. You look at the reddest first.
! A lift of 3 with 0.1% buyers still means 997 of 1,000 calls for nothing.
? Where do you stop calling? || Where one more call costs more than it brings: chance to buy times profit is smaller than the cost. The curve of the profit shows it directly.
@ 10% of the people contain 38% of the buyers. The lift is | 3.8 | 38 | 0.38 | 10 || 38 / 10.
@ What does the straight line show? | Calling by chance | The best model | The loss | The cost || The yardstick.
@ Call: cost 5, profit 40. Worth it from a chance of | 12.5% | 5% | 40% | 50% || 5 / 40.

=== m-groupcv | Groups must stay together when you split | 5 | group k-fold, leakage, patient, user, split
> If one person has many rows, all of them go to the same side.
& vs: Wrong: Ana's rows in training and in test; it recognises Ana | Right: Ana only in training, Leo only in test
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.model_selection import cross_val_score as cv, KFold, GroupKFold

r = np.random.default_rng(0)
who = np.repeat(np.arange(60), 10)
ill = r.integers(0, 2, 60)[who]
X = r.normal(size=(60, 8))[who] + r.normal(
    0, 0.3, (600, 8)
)  # has nothing to do with being ill
m = F(60, random_state=0)
print(
    "rows mixed:",
    cv(m, X, ill, cv=KFold(5, shuffle=True, random_state=0)).mean().round(2),
    "  people kept together:",
    cv(m, X, ill, cv=GroupKFold(5), groups=who).mean().round(2),
)
~~~
% An exam with the questions you practised yesterday. A good mark, but what does it say?
! A famous mistake in medicine: several pictures of one patient in both parts. 95% in the paper, 60% in the hospital.
? What counts as a group? || Everything that is more alike inside than outside: person, hospital, machine, shop, day, camera. Ask: will the real cases come from new groups?
@ A patient has 5 X-rays. How do you split? | All five to one side | By chance | 3 and 2 | By date || The model must not recognise the patient.
@ Rows mixed 0.98, groups 0.5. What did it learn? | To recognise people | The illness | Nothing at all | Too little || Worth nothing for new patients.
@ Which tool? | GroupKFold | KFold | LeaveOneOut | shuffle || With groups=...

=== m-timecv | Splitting along time | 5 | time series split, rolling origin, backtest, gap
> Learn from the past, test on the future. Never the other way round.
& cells: train train train *test* | then train on all four and test on the fifth, step by step to the right
~~~
import numpy as np
from sklearn.model_selection import TimeSeriesSplit, KFold, cross_val_score as cv
from sklearn.neighbors import KNeighborsRegressor as K

for a, b in TimeSeriesSplit(3, gap=2).split(range(20)):
    print("learn 0 to", a[-1], " test", b[0], "to", b[-1])
r = np.random.default_rng(0)
t = np.arange(400)[:, None]
y = r.normal(size=400).cumsum()
f = lambda c: -cv(K(3), t, y, cv=c, scoring="neg_mean_absolute_error").mean().round(2)
print(
    "error, days mixed:",
    f(KFold(5, shuffle=True, random_state=0)),
    "  along time:",
    f(TimeSeriesSplit(5)),
)
~~~
% Nobody learns history from the newspaper of tomorrow.
! Mixed days look wonderful: the model fills a gap between yesterday and tomorrow. In real life there is no tomorrow.
? What is the gap for? || If your features look back 7 days, or the label is known only after 30 days, the first test days would touch the training days. Leave that much out between them.
@ Predict June. With which data do you train? | Before June | All except June | July and August | By chance || The future is not there yet.
@ What does a rolling test show? | How it does at several times | One lucky number | The training error | The season || Several tests, one after another.
@ The label "left within 30 days" needs a gap of | 30 days | 0 days | 1 year | 1 hour || Until it is known.

=== m-comparefair | Is model B really better? | 5 | compare models, paired, repeated cv, noise, significance
> A difference of 0.4 points can be luck. Compare on the same rows, several times.
& bars: seed 1 +0.6 | seed 2 -0.2 | seed 3 +0.4 | seed 4 +0.1
~~~
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import RepeatedStratifiedKFold as RS, cross_val_score as cv
from sklearn.linear_model import LogisticRegression as L
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler as S

X, y = load_breast_cancer(return_X_y=True)
c = RS(n_splits=5, n_repeats=3, random_state=0)
a, b = cv(make_pipeline(S(), L()), X, y, cv=c), cv(F(40, random_state=0), X, y, cv=c)
d = a - b
print(
    "A",
    a.mean().round(3),
    "B",
    b.mean().round(3),
    " A wins",
    (d > 0).sum(),
    "of",
    len(d),
    " difference",
    d.mean().round(3),
    "±",
    (2 * d.std(ddof=1) / 5**0.5).round(3),
)
~~~
% Two runners on different days, one with wind. Let them run side by side.
! The parts of cross-validation share rows, so the usual t-test believes too much. Be careful with "significant".
? What if they are equal? || Take the simpler, quicker, cheaper one. A tie is a present: you may choose by other things.
@ Why the same splits for both? | Luck hits both alike | It is quicker | It is a law | It is not needed || The difference becomes clearer.
@ +0.2 points, wobble ±1. What do you do? | Take the simpler model | Take the better one | Test on the training data | Celebrate || No real difference.
@ On how many test rows is 0.1% one single person? | 1,000 | 100 | 10 | 1,000,000 || 1 of 1,000.

=== m-nested | Nested cross-validation: honest after tuning | 5 | nested cv, optimism, tuning bias, inner loop
> If you try 200 settings and report the best score, it is too good. Judge the whole search from outside.
& nest: outer part: only for judging | inner parts: choose the settings | train
~~~
import numpy as np
from sklearn.svm import SVC
from sklearn.model_selection import (
    GridSearchCV,
    cross_val_score as cv,
    StratifiedKFold as K,
)

r = np.random.default_rng(0)
inner, outer = K(4, shuffle=True, random_state=1), K(4, shuffle=True, random_state=2)
best, honest = [], []
for _ in range(6):
    X, y = r.normal(size=(60, 10)), np.repeat(
        [0, 1], 30
    )  # pure chance: the truth is 0.5
    g = GridSearchCV(
        SVC(),
        {"C": [0.1, 1, 10, 100], "gamma": [0.003, 0.01, 0.03, 0.1, 0.3]},
        cv=inner,
    ).fit(X, y)
    best.append(g.best_score_)
    honest.append(cv(g, X, y, cv=outer).mean())
print(
    "best score of the search:",
    np.mean(best).round(3),
    "  nested:",
    np.mean(honest).round(3),
    "  truth: 0.5",
)
~~~
% The best of 200 photos looks better than you do. Your friends see you without choosing.
! The more settings you try, and the less data you have, the more flattering the best one is.
? Do you always need it? || No. With enough data one untouched test set at the end is simpler. Nested is for small data, where you cannot give away a test set.
@ Why is the best score too high? | It was chosen because it was lucky | The computer is wrong | Too much data | It is not || The winner's curse.
@ What does the outer loop do? | It only judges | It chooses settings | It trains the final model | It sorts || It never helps to choose.
@ With pure chance the honest score should be | 0.5 | 0.6 | 1 | 0 || A coin.

=== m-targetlog | Changing the target: logs and back | 5 | log target, transformed target, skew, retransformation, rmsle
> If prices reach from 10 to 10 million, let the model learn the logarithm. Then it cares about percent, not euros.
& flow: price > log > model > guess > back with exp
~~~
import numpy as np
from sklearn.compose import TransformedTargetRegressor as TT
from sklearn.linear_model import LinearRegression as L

r = np.random.default_rng(0)
X = r.uniform(0, 5, (2000, 1))
y = np.exp(3 + X[:, 0] + r.normal(0, 0.5, 2000))
A, B, a, b = X[:1500], X[1500:], y[:1500], y[1500:]
for name, m in (("plain", L()), ("log", TT(L(), func=np.log, inverse_func=np.exp))):
    p = m.fit(A, a).predict(B)
    print(
        f"{name:<6} typical mistake {np.median(abs(p / b - 1)):.0%}   negative guesses {(p < 0).sum()}   total {p.sum() / b.sum():.2f} of the truth"
    )
print("repair the total: times", np.exp(0.5**2 / 2).round(3))
~~~
% "10 euros off" is a lot for a book and nothing for a house. In percent both are fair.
! After going back, the guess is the median, not the mean. The total comes out too small. Multiply by a correction if you need totals.
? What about zeros? || log(0) does not exist. Take log(1 + x), or a model made for zeros and long tails, such as Tweedie or Poisson.
@ When do you take the log? | Long tail, only plus values | Minus values | Always | For classes || Prices, times, counts.
@ After exp the guess is rather the | median | mean | maximum | sum || So totals are too small.
@ The model on the log scale looks at mistakes in | percent | euros | square metres | days || Factors.

=== m-interact | Features that work together | 5 | interaction, feature cross, ratio, product, combination
> Sometimes two columns say nothing alone, and everything together.
& grid: , holiday, no holiday | sun, ==500==, 120 | rain, 90, 110
~~~
import numpy as np
from sklearn.linear_model import LinearRegression as L
from sklearn.ensemble import HistGradientBoostingRegressor as H

r = np.random.default_rng(0)
n = 3000
w, h = r.uniform(40, 120, n), r.uniform(1.5, 2, n)
y = w / h**2 + r.normal(0, 0.5, n)
A = np.c_[w, h]
B = np.c_[A, w / h**2]
f = lambda m, X: round(m.fit(X[:2000], y[:2000]).score(X[2000:], y[2000:]), 3)
print(
    "line:",
    f(L(), A),
    " with the ratio:",
    f(L(), B),
    " | boosting:",
    f(H(), A),
    f(H(), B),
)
s, d = r.integers(0, 2, n), r.integers(0, 2, n)
z = (s ^ d) * 1.0
print(
    "either-or: line",
    round(L().fit(np.c_[s, d], z).score(np.c_[s, d], z), 2),
    " with product",
    round(L().fit(np.c_[s, d, s * d], z).score(np.c_[s, d, s * d], z), 2),
)
~~~
% Salt is fine. Chocolate is fine. Salted chocolate is something else altogether.
! Do not multiply everything with everything. 100 columns make 4,950 pairs, and most are noise.
? Which ones are worth trying? || Ratios that people use: price per square metre, spending by income, clicks per visit. Also differences: today minus the usual value.
@ Weight and height: which feature helps with health? | Weight by height squared | The sum | The names | The order || The body mass index.
@ Which model finds products by itself? | Trees and boosting, roughly | Linear regression | The mean | None || But a clear ratio still helps them.
@ How many pairs do 10 columns have? | 45 | 100 | 20 | 10 || 10 · 9 / 2.

=== m-datefeat | Getting features out of dates | 5 | date features, cyclical encoding, sin cos, holiday, recency
> A date is not a number. Hidden in it are weekday, month, holiday, and "how long ago".
& flow: 2026-12-24 > Thursday, December, week 52, holiday tomorrow, 30 days after signing up
~~~
import pandas as pd, numpy as np

d = pd.DataFrame(
    {"t": pd.to_datetime(["2026-12-24 23:00", "2026-12-25 01:00", "2026-06-15 12:00"])}
)
d["day"], d["month"], d["hour"], d["weekend"] = (
    d.t.dt.dayofweek,
    d.t.dt.month,
    d.t.dt.hour,
    d.t.dt.dayofweek >= 5,
)
d["since"] = (d.t - pd.Timestamp("2026-06-01")).dt.days
d["sin"], d["cos"] = np.sin(2 * np.pi * d.hour / 24), np.cos(2 * np.pi * d.hour / 24)
print(d.drop(columns="t").round(2))
gap = lambda i, j: np.hypot(d.sin[i] - d.sin[j], d.cos[i] - d.cos[j]).round(2)
print(
    "23 h and 1 h: as numbers 22 apart, on the circle",
    gap(0, 1),
    "; 23 h and 12 h",
    gap(0, 2),
)
~~~
% A clock is round. 23 and 1 are neighbours, although 23 - 1 is 22.
! The year as a feature is dangerous: a tree has never seen 2027 and treats it like 2026.
? Do trees need sine and cosine? || Seldom. They can cut the hours into pieces themselves. For linear models, networks and nearest neighbours the circle helps.
@ Why sine and cosine? | So that 23 and 1 are close | It is shorter | To save space | For dates in text || The hours lie on a circle.
@ Which feature shows loyalty? | Days since the last purchase | The day number | The year | The second || Recency.
@ Which date feature breaks in the new year? | The year | The weekday | The month | The hour || It was never seen.

=== m-hash | Too many categories: hashing and rare ones | 5 | hashing trick, high cardinality, rare categories, frequency encoding
> With 100,000 different values you put the rare ones together, count them, or hash them into fixed boxes.
& flow: "Austin" > hash > box 417 of 1024
~~~
import hashlib, numpy as np
from collections import Counter

box = lambda t, n=8: int(hashlib.md5(t.encode()).hexdigest(), 16) % n
print({c: box(c) for c in ("Austin", "Dallas", "Houston", "Never seen before")})
r = np.random.default_rng(0)
x = [f"city{i}" for i in r.zipf(1.6, 5000) if i < 3000]
c = Counter(x)
print(
    len(c),
    "different,",
    sum(v == 1 for v in c.values()),
    "only once,",
    sum(v >= 20 for v in c.values()),
    "at least 20 times",
)
small = [v if c[v] >= 20 else "other" for v in x]
print(
    "after joining:",
    len(set(small)),
    " share of other",
    round(small.count("other") / len(x), 2),
)
~~~
% Coat hooks in a school: 20 numbers for 300 coats. Now and then two share a hook. It works.
! A new value in real life must not break the model. Plan a place for "unknown".
? What are the other ways? || The count of the value as a number, the mean target (with care, out of fold), or a learned vector (embedding). LightGBM and CatBoost can also handle categories themselves.
@ What does hashing give? | A fixed number of columns | One column for each value | A secret | A sum || However many values come.
@ What is a collision? | Two values in the same box | An error | A missing value | A new city || More boxes, fewer collisions.
@ A category seen once is best | put into "other" | given an own column | deleted with its row | called 0 || Nothing can be learned from it.

=== m-colinear | Columns that say the same | 5 | multicollinearity, vif, correlated features, redundancy, coefficients
> If two columns are nearly equal, the model cannot tell which one deserves the thanks.
& vs: Metres alone: +3.0 | Metres and feet together: +5.5 and -0.24; the sum is right, each alone is nonsense
~~~
import numpy as np

r = np.random.default_rng(0)

def fit(n=200):
    m = r.normal(80, 20, n)
    f = m * 10.76 + r.normal(0, 5, n)
    y = 3 * m + r.normal(0, 20, n)
    X = np.c_[np.ones(n), m, f]
    return (
        np.linalg.lstsq(X, y, rcond=None)[0],
        np.linalg.lstsq(X[:, :2], y, rcond=None)[0],
        X,
    )

for _ in range(3):
    b, one, X = fit()
    print("both:", b[1:].round(2), "  alone:", one[1:].round(2))
r2 = np.corrcoef(X[:, 1], X[:, 2])[0, 1] ** 2
print("VIF", round(1 / (1 - r2)))
~~~
% Two people carry a table. You see that it moves, but not who is doing the work.
! The guesses stay good. Only the explanation breaks. If you want to explain, repair it. If you only want to guess, it may stay.
? What helps? || Drop one of the two, join them (mean, ratio), or use ridge, which shares the weight fairly. Lasso picks one of them, more or less by luck.
@ What suffers? | The meaning of the weights | The quality of the guesses | The speed | The labels || They jump from sample to sample.
@ VIF of 1 means | not connected with others | very connected | an error | 100% || Above 5 to 10 look closer.
@ Which one shares the weight? | Ridge | Lasso | A tree | The mean || Both get about half.

=== m-permimp | Which column matters? Shuffle it | 5 | permutation importance, feature importance, shuffle, bias
> Shuffle one column and see how much worse the model gets.
& bars: income 0.21 | age 0.09 | city 0.02 | random number 0.00
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.inspection import permutation_importance as pi

r = np.random.default_rng(0)
n = 1500
X = np.c_[r.integers(0, 2, n), r.normal(size=n), r.random(n)]
y = (X[:, 0] + 0.8 * X[:, 1] + r.normal(0, 0.7, n) > 0.5).astype(int)
m = F(100, random_state=0).fit(X[:1000], y[:1000])
p = pi(m, X[1000:], y[1000:], n_repeats=10, random_state=0)
for i, name in enumerate(("yes/no", "number", "pure chance")):
    print(
        f"{name:<12} built-in {m.feature_importances_[i]:.2f}   shuffled {p.importances_mean[i]:.3f} ± {p.importances_std[i]:.3f}"
    )
~~~
% Take one player off the field. Does the team lose now? Then he was important.
! The built-in importance of forests likes columns with many values, even pure chance. Shuffle on new data instead.
? What if two columns say the same? || Then neither seems important: shuffle one, and the other one helps out. Shuffle both together, or keep only one.
@ What do you measure? | How much the score falls | The size of the weights | The time | The correlation || After shuffling.
@ On which data? | New data | Training data | Any | None || Otherwise it praises what was learned by heart.
@ Column shuffled, score the same. Then | the model does not need it | the model is broken | it is the best one | shuffle again || Or a twin helps out.

=== m-pdp | What does the model do when x grows? | 5 | partial dependence, ice, pdp, marginal effect
> Set one column to a value for all rows, average the guesses, and repeat with the next value.
& plot: age; guess|average: 20,30 30,42 40,50 50,52 60,45 70,33|~one person: 20,38 30,49 40,60 50,63 60,52 70,40
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor as H

r = np.random.default_rng(0)
n = 3000
age = r.uniform(20, 70, n)
g = r.integers(0, 2, n)
y = np.where(g, age, 90 - age) + r.normal(0, 5, n)
X = np.c_[age, g]
m = H(max_iter=80).fit(X, y)

def at(v, rows):
    Z = X[rows].copy()
    Z[:, 0] = v
    return m.predict(Z).mean().round()

for v in (25, 45, 65):
    print(
        "age",
        v,
        " all",
        at(v, slice(None)),
        " group 0",
        at(v, g == 0),
        " group 1",
        at(v, g == 1),
    )
~~~
% You turn one knob on the mixing desk and listen, while all others stay.
! The average can be flat although each group moves strongly, in opposite directions. Draw single rows (ICE) as well.
? When does it lie? || When columns hang together. Set the size to 30 square metres for all, and you get houses with 30 square metres and 9 rooms. The model has never seen such things.
@ What is held still? | All other columns | The one column | Nothing | The label || Only one moves.
@ What does ICE show? | One line for each row | The average | The error | The data || So you see groups.
@ A flat average means | perhaps two groups cancel out | surely no effect | a bad model | a leak || Look at single lines.

=== m-multilabel | Several labels at the same time | 5 | multilabel, tags, binary relevance, hamming, sigmoid
> A film can be funny and sad. Ask one yes-or-no question for each label.
& grid: film, funny, sad, love | A, 1, 0, 1 | B, 0, 1, 1 | C, 0, 0, 0
~~~
import numpy as np
from sklearn.multioutput import MultiOutputClassifier as M, ClassifierChain as C
from sklearn.linear_model import LogisticRegression as L
from sklearn.metrics import hamming_loss, f1_score, accuracy_score

r = np.random.default_rng(0)
X = r.normal(size=(3000, 6))
a = X[:, 0] + r.normal(0, 0.5, 3000) > 0.5
b = np.where(a, r.random(3000) < 0.9, X[:, 1] > 1)
Y = np.c_[a, b].astype(int)
for name, m in (("each alone", M(L())), ("chain", C(L()))):
    p = m.fit(X[:2000], Y[:2000]).predict(X[2000:])
    print(
        f"{name:<11} wrong ticks {hamming_loss(Y[2000:], p):.3f}  all right {accuracy_score(Y[2000:], p):.3f}  F1 {f1_score(Y[2000:], p, average='macro'):.3f}"
    )
~~~
% Ticking boxes on a form: "Choose all that apply."
! Softmax forces a decision for one. For several labels each one needs its own sigmoid and its own limit.
? What is a chain good for? || If labels hang together (beach and sun), the second question may see the answer to the first. The order matters a bit.
@ Difference to multiclass? | Several answers can be right | There are more classes | It is slower | No labels || Tick all that apply.
@ Which last layer? | Sigmoid for each label | One softmax | None | The mean || Independent questions.
@ What is the Hamming loss? | Share of wrong ticks | Share of wrong rows | The size | The time || Counted per box.

=== m-missingml | Missing values and models | 6 | missing values, native handling, indicator, imputer, pipeline
> Some models can live with gaps, others stop. And the gap itself can be a clue.
& grid: model ; gaps | boosting (hist, XGBoost, LightGBM) ; learns where to send them | linear, SVM, networks ; you must fill | your pipeline ; the same filling for new data
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier as H
from sklearn.linear_model import LogisticRegression as L
from sklearn.impute import SimpleImputer as I
from sklearn.pipeline import make_pipeline as P

r = np.random.default_rng(0)
n = 4000
x = r.normal(size=(n, 3))
rich = r.random(n) < 0.3
y = (x[:, 0] + 2 * rich + r.normal(0, 0.7, n) > 1).astype(int)
x[rich & (r.random(n) < 0.8), 1] = np.nan  # rich people skip question 2
for name, m in (
    ("fill with mean", P(I(), L())),
    ("fill + flag", P(I(add_indicator=True), L())),
    ("boosting as it is", H(max_iter=60)),
):
    print(f"{name:<18}", round(m.fit(x[:3000], y[:3000]).score(x[3000:], y[3000:]), 3))
~~~
% "No answer" is also an answer. Ask any parent.
! Work out the filling on training data only, and keep it in the pipeline. Otherwise tomorrow's rows are filled differently.
? May you delete rows with gaps? || If there are few, and they are missing by chance, yes. But in real life new rows with gaps will come, and the model must say something about them, too.
@ Which model takes gaps directly? | Hist gradient boosting | Linear regression | SVM | k-means || It learns a direction for them.
@ What does add_indicator do? | Adds a column "was missing" | Deletes gaps | Fills with 0 | Marks errors || The gap becomes a clue.
@ Where is the mean for filling from? | The training data | All data | The test data | A book || Never look at the test.

=== m-ordinal | Predicting an order: small, medium, large | 5 | ordinal regression, ordered classes, rating, threshold
> Between "class" and "number" lies the order. Being off by one is less bad than being off by four.
& flow: features > one hidden number > cut points > 1 star, 2 stars, ... 5 stars
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression as L, LinearRegression as R

r = np.random.default_rng(0)
n = 4000
x = r.normal(size=(n, 4))
h = x @ [1, 0.8, 0.5, 0] + r.logistic(0, 0.7, n)
y = np.digitize(h, [-1.5, -0.4, 0.6, 1.8])
A, B, a, b = x[:3000], x[3000:], y[:3000], y[3000:]
cls = L(max_iter=500).fit(A, a).predict(B)
num = R().fit(A, a).predict(B).round().clip(0, 4)
cum = sum(
    L().fit(A, a > k).predict_proba(B)[:, 1] for k in range(4)
).round()  # "more than k?" for each k
for name, p in (("as classes", cls), ("as a number", num), ("more than k?", cum)):
    print(
        f"{name:<13} exactly right {np.mean(p == b):.2f}   off by {np.mean(abs(p - b)):.2f} on average"
    )
~~~
% A thermometer with marks: cold, cool, warm, hot. Below it is one single column of liquid.
! Accuracy says 1 star instead of 5 is as wrong as 4 instead of 5. Use the mean distance or weighted kappa.
? Which way is best? || Often a plain regression with well chosen cut points is hard to beat. The "more than k?" way gives real probabilities for each level.
@ Which is an order? | Stars from 1 to 5 | Colours | Names | Cities || One more, one less.
@ What is bad about treating it as classes? | It forgets the order | It is slow | It needs more data only | Nothing || 1 and 5 are just different names.
@ Which measure fits? | Mean distance | Accuracy only | AUC | R² || Off by one is a small mistake.

=== m-reprod | The same result tomorrow | 5 | reproducible, random seed, version, determinism, notebook
> Write down data, code, versions and seed. Otherwise you will never find your best model again.
& flow: data version > + code version > + settings > + seed > the same result
~~~
import numpy as np, hashlib, json, sys
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.datasets import make_classification

X, y = make_classification(600, 12, flip_y=0.15, random_state=0)
s = [
    F(30, random_state=k).fit(X[:400], y[:400]).score(X[400:], y[400:])
    for k in range(8)
]
print("only the seed changes:", min(s), "to", max(s))
print(
    "same seed twice:",
    F(30, random_state=3).fit(X[:400], y[:400]).score(X[400:], y[400:]) == s[3],
)
print(
    json.dumps(
        {
            "data": hashlib.md5(X.tobytes()).hexdigest()[:8],
            "model": "forest 30",
            "seed": 3,
            "python": sys.version[:4],
            "numpy": np.__version__,
        }
    )
)
~~~
% Grandmother's cake: "a bit of flour". Nobody has ever managed to bake it again.
! Do not search for the best seed. That is luck, not skill. Report the mean over several.
? Why is it sometimes different on a GPU even with a seed? || Many small sums run side by side and are added in a changing order, and rounding depends on the order. There are strict settings, but they cost speed.
@ What does a seed do? | Makes chance repeatable | Improves the model | Speeds up | Saves the data || The same numbers each time.
@ What do you report? | Mean and spread over several seeds | The best seed | The worst seed | None || Honest.
@ What belongs to a result? | Data, code, versions, settings, seed | Only the score | The date | The colour || Then it can be repeated.

=== m-first | Your first model in ten lines | 5 | first model, train test, iris, start, hands on
> Load, split, fit, score. Every project has these four lines in it.
& flow: load the data > split it > fit on the first part > score on the second
~~~
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)  # 150 flowers, 4 measurements each
X_learn, X_new, y_learn, y_new = train_test_split(X, y, test_size=0.3, random_state=0)
model = KNeighborsClassifier(5).fit(X_learn, y_learn)
print("right on new flowers:", round(model.score(X_new, y_new), 3))
print("one flower:", load_iris().target_names[model.predict([[5.0, 3.4, 1.5, 0.2]])[0]])
wrong = X_new[model.predict(X_new) != y_new]
print("wrong ones:", wrong.tolist())
~~~
% Your first pancake. It does not have to be round. It has to be a pancake.
! Do not stop at the score. Look at the wrong ones. There you learn the most.
? What should you do next? || Change one thing: another number of neighbours, another model, one column less. Guess beforehand what will happen. If you guessed right, you have understood it.
@ Which line learns? | fit | score | split | load || From the first part.
@ Why keep 30% aside? | To test on flowers it has not seen | To save time | They are ugly | For the chart || An honest exam.
@ What do you look at after the score? | The wrong cases | The clock | The name | Nothing || They show what is difficult.

=== m-shap | SHAP: sharing the credit fairly | 6 | shap, shapley, explanation, additive, contribution
> For one guess, SHAP says how much each feature pushed it up or down from the average.
& bars: average guess 200 | size +70 | garden +25 | noise -30 | this house 265
Ask for each order in which the features could come in: how much does the guess change? Then average.
~~~
import numpy as np
from itertools import permutations

r = np.random.default_rng(0)
X = r.integers(0, 2, (500, 3)).astype(float)
f = lambda Z: 200 + 70 * Z[:, 0] + 20 * Z[:, 1] - 30 * Z[:, 2] + 10 * Z[:, 0] * Z[:, 1]
x = np.array([1.0, 1, 1])

def value(known):
    Z = X.copy()
    Z[:, list(known)] = x[list(known)]
    return f(Z).mean()

phi = np.zeros(3)
for o in permutations(range(3)):
    for k in range(3):
        phi[o[k]] += (value(o[: k + 1]) - value(o[:k])) / 6
print(
    "average",
    value(()).round(1),
    " size, garden, noise:",
    phi.round(1),
    " sum",
    (value(()) + phi.sum()).round(1),
    "= guess",
    f(x[None])[0],
)
~~~
% Three friends share a taxi. Who pays how much? Think through every order of getting in, and take the mean.
! SHAP explains the model, not the world. "Pushed the price up" does not mean "causes a higher price".
? What if features hang together? || Then the credit is shared between them in a way that depends on the method, and "impossible" mixtures are asked. Read groups of features together.
@ What do all contributions and the average add up to? | The guess | 100 | 0 | The error || That is the promise.
@ What does a value of -30 say? | This feature lowered this guess by 30 | It is wrong by 30 | It is not important | It costs 30 || For this one row.
@ Why all orders? | To be fair | To save time | By chance | To sort || Who comes first would otherwise get too much.

=== m-counterf | What would have to be different? | 5 | counterfactual explanation, recourse, minimal change
> The most useful explanation is often: "With 300 more per month it would have been a yes."
& flow: refused > smallest possible change > accepted
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression as L

r = np.random.default_rng(0)
n = 1000
X = np.c_[r.normal(3000, 800, n), r.poisson(2, n), r.uniform(20, 65, n)]
y = (X[:, 0] / 800 - X[:, 1] + r.normal(0, 0.5, n) > 1.8).astype(int)
m = L(max_iter=3000).fit((X - X.mean(0)) / X.std(0), y)
p = lambda z: m.predict_proba(((np.atleast_2d(z)) - X.mean(0)) / X.std(0))[:, 1]
me = np.array([2600.0, 2, 40])
print("now:", p(me).round(2))
best = None
for inc in range(0, 2001, 50):
    for less in range(0, 3):
        if p(me + [inc, -less, 0])[0] > 0.5 and (
            best is None or inc / 500 + less < best[0]
        ):
            best = (inc / 500 + less, inc, less)
print("smallest change: income +", best[1], ", loans -", best[2])
~~~
% "You missed the bus by two minutes" is more useful than an essay on traffic.
! Do not suggest what nobody can change: "Be five years younger."
? What makes a good suggestion? || It is small, possible, legal, and close to real people in the data. Give two or three different ways, so that the person can choose one.
@ What does it search for? | The smallest change that turns the answer | The most important feature | The mean | A new model || From no to yes.
@ Which feature must not be changed? | Age | Savings | Number of loans | Duration of the contract || Not in your hands.
@ For whom is it made? | For the person concerned | For the computer | For the boss only | For the test set || Something they can do.

=== m-advval | Do training and test look alike? | 6 | adversarial validation, drift, covariate shift, distribution
> Train a model to tell training rows from test rows. If it can, the two are different.
& flow: train rows = 0, test rows = 1 > classifier > AUC 0.5: alike; AUC 0.9: different > look at the most important column
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.model_selection import cross_val_predict as cp
from sklearn.metrics import roc_auc_score as auc

r = np.random.default_rng(0)
a, b = r.normal(size=(800, 4)), r.normal(size=(800, 4))
f = lambda: F(80, min_samples_leaf=5, random_state=0)

def look(a, b):
    X = np.r_[a, b]
    y = np.r_[np.zeros(len(a)), np.ones(len(b))]
    return (
        round(float(auc(y, cp(f(), X, y, cv=5, method="predict_proba")[:, 1])), 2),
        f().fit(X, y).feature_importances_.argmax(),
    )

print("alike:", look(a, b)[0])
b[:, 2] += 1.2
s = look(a, b)
print("shifted:", s[0], " guilty column:", s[1])
~~~
% You show a friend two boxes of photos. If he can say at once which box a photo is from, they are not the same kind.
! A date or a running number always gives an AUC of 1. Leave such columns out.
? What do you do then? || Drop or repair the guilty column, give more weight to training rows that look like the test rows, or choose validation rows that look like the test set.
@ AUC 0.5 here means | alike | different | bad data | perfect || It cannot tell them apart. Good.
@ What do you look at next? | The most important column | The font | The labels | The time || It betrays the difference.
@ Which rows get more weight? | Training rows that look like the test | All | The oldest | None || They count most for later.

=== m-noise | Wrong labels in your data | 5 | label noise, confident learning, cleanlab, mislabeled
> Let the model judge rows it has not seen. Where it is very sure and disagrees with the label, look by hand.
& flow: cross-validated guesses > "95% cat", label says dog > look by hand > repair
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression as L
from sklearn.model_selection import cross_val_predict as cp

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
bad = r.random(len(y)) < 0.05
z = y.copy()
z[bad] = (y[bad] + r.integers(1, 10, bad.sum())) % 10
p = cp(L(max_iter=300, C=0.3), X, z, cv=4, method="predict_proba")
own = p[np.arange(len(z)), z]
top = np.argsort(own)[:80]
print(
    "wrong labels in the data:",
    bad.sum(),
    " among my 80 most suspicious:",
    bad[top].sum(),
)
m = (
    lambda t: (
        L(max_iter=300, C=0.3).fit(X[:1300], t[:1300]).predict(X[1300:]) == y[1300:]
    )
    .mean()
    .round(3)
)
fix = z.copy()
fix[top] = p[top].argmax(1)
print("score before", m(z), " after repair", m(fix))
~~~
% A teacher corrects the answer key. Ten good pupils all have the same "wrong" answer to question 7.
! Never let the model repair everything on its own. The rare, strange cases are often right.
? How many mistakes are normal? || Even famous data sets have several percent. In the test set they are worse than in training, because they make good models look bad.
@ Which rows do you check first? | Sure model, other label | Unsure model | All | The first 100 || There the contradiction is strongest.
@ Why guesses from cross-validation? | The model must not have seen the row | It is quicker | For the chart | By law || Otherwise it repeats the mistake.
@ Where do wrong labels hurt most? | In the test set | In the name | In the plot | Nowhere || You choose the wrong model.

=== m-weak | Labels from rules: weak supervision | 6 | weak supervision, snorkel, labelling functions, heuristics
> Write ten rough rules instead of labelling ten thousand rows by hand. Then let them vote.
& grid: mail, rule prize, rule !!!, rule friend, vote | A, spam, spam, -, spam | B, -, spam, ok, ? | C, -, -, ok, ok
~~~
import numpy as np

r = np.random.default_rng(0)
n = 5000
y = r.integers(0, 2, n) * 2 - 1
acc, cover = np.array([0.9, 0.75, 0.6, 0.6, 0.85]), np.array([0.4, 0.7, 0.9, 0.8, 0.2])
V = np.where(
    r.random((n, 5)) < cover,
    np.where(r.random((n, 5)) < acc, y[:, None], -y[:, None]),
    0,
)
plain = np.sign(V.sum(1) + r.choice([-0.1, 0.1], n))
w = np.ones(5)
for _ in range(10):
    g = np.sign(V @ w)
    ok = np.array(
        [(V[V[:, j] != 0, j] == g[V[:, j] != 0]).mean() for j in range(5)]
    ).clip(0.05, 0.95)
    w = np.log(ok / (1 - ok))
for name, v in (("simple vote", plain), ("weighted vote", np.sign(V @ w))):
    print(f"{name:<14} right {(v == y).mean():.3f}")
~~~
% A jury of half-experts. None is reliable, but together, with weights, they are surprisingly good.
! Label at least a few hundred by hand anyway, for the test. Otherwise you only measure how well the model copies the rules.
? Why train a model afterwards, if the rules vote already? || The model also sees rows where no rule speaks, and it learns signs that nobody wrote a rule for.
@ What does a labelling rule return? | A label or "I do not know" | A score only | A model | A text || Silence is allowed.
@ How do you find out who is reliable? | By how often they agree with the others | By name | By age | Not at all || Without the true labels.
@ What do you test with? | Labels made by hand | The rules | The votes | The training rows || Honest judge.

=== m-costsens | When mistakes cost different amounts | 5 | cost sensitive, class weight, expected cost, bayes decision
> Do not choose the most likely class. Choose the one with the smallest expected cost.
& grid: , really ok, really broken | say ok, 0, 1000 | say broken, 50, 50
Replace the part as soon as the chance of breaking is above 50 / 1000 = 5%.
~~~
import numpy as np

r = np.random.default_rng(0)
n = 20_000
y = r.random(n) < 0.04
s = r.normal(y * 2.0, 1)
p = 1 / (1 + (0.96 / 0.04) * np.exp(2 - 2 * s))  # true probability
cost = lambda t: np.where(p > t, 50, np.where(y, 1000, 0)).mean().round(1)
for t in (0.5, 0.2, 0.05, 0.01):
    print("limit", t, " cost per part", cost(t), " replaced", f"{(p > t).mean():.0%}")
amount = r.lognormal(4, 1.2, n)
print(
    "fraud: limit by amount",
    {int(a): round(5 / a, 3) for a in (20, 100, 1000)},
    "(a check costs 5)",
)
~~~
% You take an umbrella at 30% rain. You do not wait for 51%.
! class_weight moves the limit, too, but spoils the probabilities. Better: honest probabilities, then the right limit.
? What if each case has its own cost? || Then each one gets its own limit. A payment of 1,000 euros is checked from 0.5%, one of 20 euros only from 25%.
@ A miss costs 900, an alarm 100. The limit? | about 0.11 | 0.5 | 0.9 | 0.01 || 100 / 900.
@ Which probabilities do you need? | Calibrated ones | Any | Only 0 and 1 | None || 30% must be 30%.
@ False alarms get more expensive. The limit goes | up | down | to 0 | nowhere || Ring less often.

=== m-monotone | Teaching the model common sense: monotone rules | 5 | monotonic constraint, domain knowledge, trust, xgboost
> You can force the model: more debt must never improve the score.
& plot: debts; risk|free: 0,0.1 1,0.18 2,0.15 3,0.3 4,0.27 5,0.5|~forced: 0,0.1 1,0.16 2,0.17 3,0.28 4,0.29 5,0.5
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor as H

r = np.random.default_rng(0)
x = r.uniform(0, 5, (150, 1))
y = 0.1 * x[:, 0] + r.normal(0, 0.15, 150)
g = np.linspace(0, 5, 200)[:, None]
T = r.uniform(0, 5, (5000, 1))
for name, c in (("free", [0]), ("only upwards", [1])):
    m = H(max_iter=60, min_samples_leaf=5, monotonic_cst=c).fit(x, y)
    q = m.predict(g)
    print(
        f"{name:<13} goes down {(np.diff(q) < -1e-9).sum()} times   error {np.abs(m.predict(T) - .1 * T[:, 0]).mean():.3f}"
    )
~~~
% A new taxi driver may choose the way. But he must not go through the river.
! Only force what is surely true. "Older people pay more" is a guess, not a law.
? Does it cost accuracy? || Rarely. With little data it even helps, because the model may not follow the noise. And people trust it more, since it does nothing silly.
@ What does "only upwards" mean? | More x never lowers the guess | The line is straight | x grows | The error falls || Flat is allowed.
@ A good candidate for it? | Size of a flat and price | Weekday and sales | Name and age | Colour and price || More space never makes it cheaper.
@ When does it help most? | With little, noisy data | With endless data | Never | With pictures || It holds the model back.

=== m-reject | Letting the model say: I do not know | 5 | reject option, abstain, selective prediction, human in the loop
> Give the easy cases to the model and the unsure ones to a person.
& bars: model decides, 1% wrong 70 | person decides 30
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression as L
from sklearn.model_selection import train_test_split as sp

X, y = load_digits(return_X_y=True)
r = np.random.default_rng(0)
X = X + r.normal(0, 4, X.shape)
a, b, c, d = sp(X, y, random_state=0)
p = L(max_iter=2000, C=0.01).fit(a, c).predict_proba(b)
sure, ok = p.max(1), p.argmax(1) == d
o = np.argsort(-sure)
for q in (1, 0.9, 0.7, 0.5):
    k = int(len(o) * q)
    print(f"decides {q:.0%}: right {ok[o[:k]].mean():.1%}, limit {sure[o[k - 1]]:.2f}")
~~~
% A good young doctor says: "I will ask a colleague." That is why she is good.
! People begin to trust the machine blindly. Mix in some easy cases, so that they stay awake.
? How do you choose the limit? || By the time people have, or by the error you can bear. And check whether the unsure cases all come from the same group of people.
@ What is coverage? | The share the model decides itself | The error | The insurance | The share of features || The rest goes to people.
@ Less coverage usually means | fewer mistakes | more mistakes | the same | slower training || Only the sure ones are left.
@ What do you do with the cases people decided? | Use them for training | Delete them | Hide them | Nothing || They are the most valuable labels.

=== m-slices | Good on average, bad for some | 5 | slice, subgroup, worst group, evaluation, hidden stratification
> Cut the test set into parts and look at the worst one.
& grid: part, rows, right | all, 1000, 94% | phone, 700, 97% | tablet, 250, 91% | ==old phones==, 50, ==62%==
~~~
import pandas as pd, numpy as np

r = np.random.default_rng(0)
n = 4000
d = pd.DataFrame(
    {
        "device": r.choice(["phone", "tablet", "old"], n, p=[0.7, 0.25, 0.05]),
        "country": r.choice(["US", "IN", "DE"], n),
        "night": r.random(n) < 0.3,
    }
)
d["ok"] = r.random(n) < np.where((d.device == "old") & d.night, 0.5, 0.95)
print("all", d.ok.mean().round(3))
rows = []
for c in (["device"], ["country"], ["night"], ["device", "night"]):
    for k, g in d.groupby(c):
        rows.append(
            (
                " ".join(map(str, k)),
                len(g),
                g.ok.mean(),
                g.ok.mean() + 1.64 * (g.ok.std() / len(g) ** 0.5),
            )
        )
print(
    pd.DataFrame(rows, columns=["part", "n", "right", "at best"])
    .query("n >= 30")
    .nsmallest(3, "at best")
    .round(2)
    .to_string(index=False)
)
~~~
% A river, on average one metre deep. The one place with four metres is what you want to know about.
! Tiny parts look terrible or wonderful by luck. Always show how many rows there were.
? How do you choose the parts? || Who are your users? Where did it go wrong before? Which groups must not be harmed? Then let a small tree search for more, trained on "was it a mistake?".
@ What hides a bad small group? | The average | The table | The colour | The test || It is only 5% of the rows.
@ Which mix was the bad one here? | Old device at night | Germany | Tablet | Daytime || Only both together.
@ Two parts of 8 rows with 50%. What do you say? | Too few to say anything | Very bad | Perfect | Delete them || Collect more.

=== m-offon | Better offline, worse in real life | 6 | offline online gap, proxy, serving, experiment, feedback
> A better test score is a hint. Only a trial with real people is proof.
& flow: offline score > shadow run > small trial > everyone
~~~
import numpy as np

r = np.random.default_rng(0)
n = 40
true = r.normal(0, 1, n)  # real worth of 40 ideas
for noise, name in ((0.3, "test close to life"), (4, "test far from life")):
    off = true + r.normal(0, noise, n)
    best = np.argsort(-off)[:5]
    print(
        f"{name:<20} agrees {np.corrcoef(off, true)[0, 1]:.2f}   my five best are really worth {true[best].mean():+.2f}   how many harm: {(true[best] < 0).sum()}"
    )
~~~
% The driving simulator is good. You would still not send somebody straight onto the motorway.
! Old data only shows what the old system had let through. A new idea looks bad there, because nobody could ever click on it.
? Why do they differ? || The features arrive late or look different, people react to the model, the measure is not what matters (clicks instead of happiness), the data is old, or the model is too slow and people leave.
@ What is a shadow run? | The model runs along, nobody sees the answers | A night shift | A copy of the data | A secret test of people || You compare quietly.
@ Offline +2%, online 0. What do you do? | Look for the reason and learn | Ignore the online test | Launch anyway | Give up on ML || The gap teaches you a lot.
@ What should an offline measure be able to do? | Predict who wins online | Be simple | Be large | Be new || Check it with past trials.

=== m-feedback | Models that shape their own data | 6 | feedback loop, exposure bias, runaway, exploration, logging
> The model decides what we see, and what we see becomes its next training data.
& cycle: model shows A > people click A > data says A is good > model shows more A
~~~
import numpy as np

r = np.random.default_rng(0)
like = np.array([0.50, 0.52, 0.55, 0.60, 0.58])  # number 3 is really the best

def run(explore, T=5000):
    shown, liked = np.ones(5) * 2, np.ones(5)
    for _ in range(T):
        i = r.integers(5) if r.random() < explore else (liked / shown).argmax()
        shown[i] += 1
        liked[i] += r.random() < like[i]
    return shown.argmax()

for e in (0, 0.1):
    w = [run(e, 2000) for _ in range(60)]
    print("explore", e, " most shown film:", np.bincount(w, minlength=5).tolist())
~~~
% The path over the grass. The first people walk there by chance. Soon it is a path, and everybody takes it.
! "The police find most crime where they look most." The model then sends them there again.
? How do you break the circle? || Show something by chance now and then, write down how likely each thing was to be shown, and give rare ones more weight. Keep a small group without the model for comparison.
@ Where does the loop begin? | The model decides what is seen | People are wrong | The data is old | The server || So it makes its own proof.
@ What does exploring cost? | A few worse suggestions | Nothing | Everything | The data || In return you learn the truth.
@ What should you write down? | How likely each thing was to be shown | The weather | The font | Only the clicks || To correct for it later.

=== m-reject-inf | You only see those who got in | 6 | selection bias, reject inference, survivorship, censored
> If you only lend money to safe people, your data knows nothing about the others.
& venn: asked | got a loan | end is known
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression as L

r = np.random.default_rng(0)
n = 40_000
inc, calm = r.normal(size=n), r.normal(size=n)
bad = r.random(n) < 1 / (1 + np.exp(1 + inc + 1.2 * calm))
old = inc + 0.8 * calm + r.normal(0, 0.3, n) > 0.8  # the old rule also looked at "calm"
m = L().fit(inc[old, None], bad[old])
p = m.predict_proba(inc[:, None])[:, 1]
print(
    "expected among the refused",
    p[~old].mean().round(2),
    " really",
    bad[~old].mean().round(2),
)
lucky = ~old & (r.random(n) < 0.03)
k = old | lucky
w = np.where(lucky, 1 / 0.03, 1)[k]
print(
    "with 3% let in by chance:",
    L()
    .fit(inc[k, None], bad[k], sample_weight=w)
    .predict_proba(inc[:, None])[:, 1][~old]
    .mean()
    .round(2),
)
~~~
% The planes that came back had holes in the wings. So put armour on the engines: those hit there did not come back.
! A test set from the same accepted people does not show the problem. It has the same blind eye.
? What helps? || Let in a small share by chance and learn the truth. If that is impossible: be careful outside the known area, use outside data, and do not promise numbers for people you have never seen.
@ For whom is the model unsure? | For those who were always refused | For the accepted | For nobody | For everyone alike || No answers were ever seen.
@ What is the price of learning about them? | Some bad loans | Nothing | A new computer | Time only || Think of it as tuition.
@ The holes in the returning planes show | where a hit is not deadly | where all are hit | where to add armour | nothing || The others are missing.

=== m-early | Early stopping and patience | 5 | early stopping, patience, validation curve, best iteration
> Watch the error on unseen data and stop when it no longer falls.
& plot: rounds; error|training: 1,0.6 50,0.3 100,0.2 200,0.1 300,0.05|unseen: 1,0.62 50,0.36 100,0.33 200,0.36 300,0.42|dots stop: 100,0.33
~~~
import numpy as np
from sklearn.ensemble import GradientBoostingClassifier as G
from sklearn.datasets import make_classification
from sklearn.metrics import log_loss

X, y = make_classification(1500, 15, n_informative=5, flip_y=0.15, random_state=0)
a, v, t = slice(0, 700), slice(700, 1100), slice(1100, 1500)
m = G(n_estimators=300, learning_rate=0.1, max_depth=4, random_state=0).fit(X[a], y[a])
val = np.array([log_loss(y[v], p) for p in m.staged_predict_proba(X[v])])
test = [log_loss(y[t], p) for p in m.staged_predict_proba(X[t])]
best, wait = 0, 0
for i, e in enumerate(val):
    if e < val[best]:
        best = i
    elif i - best >= 20:
        break
print(
    "stopped at",
    i + 1,
    " best round",
    best + 1,
    " test error there",
    round(test[best], 3),
    " after all 300:",
    round(test[-1], 3),
)
~~~
% Toast. You watch it. Golden: out. Nobody waits until it is black to be sure that golden was better.
! The data you stop with has been used. Judge the end result on other data.
? What is patience? || How many rounds without progress you wait. Too small: you stop at a small bump. Too large: you waste time. 20 to 50 for boosting, 3 to 10 epochs for networks.
@ Training error falls, the other one rises. What do you do? | Stop, take the best round | Go on | Train longer | Take the last round || It learns by heart now.
@ Patience 20 means | wait 20 rounds without progress | 20 rounds in total | 20 models | 20 seconds || Then stop.
@ Which round do you keep? | The one with the smallest unseen error | The last | The first | The middle || Not the one where you stopped.

=== m-scorecard | A score that fits on a sheet of paper | 5 | scorecard, sparse linear, interpretable, points, risk score
> Sometimes five questions with points are nearly as good as a large model, and everyone can check them.
& grid: question, points | over 65?, 2 | smokes?, 3 | does sport?, -2 | ==sum 3 or more==, ==look closer==
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression as L
from sklearn.ensemble import HistGradientBoostingClassifier as H
from sklearn.metrics import roc_auc_score as auc

r = np.random.default_rng(0)
n = 6000
X = np.c_[r.random((n, 8)) < 0.4].astype(float)
z = X @ [1.1, 1.6, -0.9, 0.5, 0.1, 0, 0, 0] - 1.5
y = r.random(n) < 1 / (1 + np.exp(-z))
A, B = slice(0, 4000), slice(4000, n)
l = L(penalty="l1", C=0.03, solver="liblinear").fit(X[A], y[A])
pts = np.round(l.coef_[0] / 0.4).astype(int)
s = X @ pts
print(
    "points",
    pts.tolist(),
    " AUC",
    round(float(auc(y[B], s[B])), 3),
    "  boosting",
    round(float(auc(y[B], H().fit(X[A], y[A]).predict_proba(X[B])[:, 1])), 3),
)
for k in sorted(set(s[B]))[::2]:
    print(
        "sum",
        int(k),
        " risk",
        f"{y[B][s[B] == k].mean():.0%}",
        " people",
        int((s[B] == k).sum()),
    )
~~~
In scikit-learn 1.10 and newer, «penalty="l1"» is written «l1_ratio=1». The desk runs an older version, so the code here uses the old name.
% The recipe on the packet: 3 lines. The cookbook for professionals: 400 pages. For Tuesday evening the packet is enough.
! Rounding changes the result. Always test the rounded card itself.
? When is it the better choice? || In an emergency, without a computer, when a judge or patient wants to see the reason, or when the large model is only a little better.
@ What is the great advantage? | Everyone can check it | It is always better | It needs no data | It is newer || In ten seconds, on paper.
@ How do you get few questions? | With an L1 penalty | With more layers | By luck | With more rows || Most weights become 0.
@ 0.80 against 0.81. What do you take? | Often the card | Always the large model | Neither | Both || Think of trust and care.

=== m-weights | Some rows count more: sample weights | 5 | sample weight, survey weight, recency weight, inverse propensity
> A weight of 3 means: treat this row as if it were there three times.
& bars: this year 100 | last year 60 | two years ago 36 | three years ago 22
~~~
import numpy as np
from sklearn.linear_model import LinearRegression as L

r = np.random.default_rng(0)
age = r.integers(0, 6, 3000)
x = r.normal(size=3000)
slope = 3 - 0.4 * age
y = slope * x + r.normal(0, 1, 3000)  # today the slope is 3
for name, w in (
    ("all the same", np.ones(3000)),
    ("newer counts more", 0.5**age),
    ("only this year", (age == 0) * 1.0),
):
    print(
        f"{name:<18} slope {L().fit(x[:, None], y, sample_weight=w).coef_[0]:.2f}   rows it is worth {w.sum() ** 2 / (w ** 2).sum():.0f}"
    )
a, b = np.array([1.0, 2]), np.array([10.0, 40])
print(
    "weight 3 = three copies:", np.average(b, weights=[3, 1]), np.mean([10, 10, 10, 40])
)
~~~
% Advice from people who moved here last week, and from someone who left ten years ago. You listen to both, but not equally.
! The more unequal the weights, the fewer rows really count. Watch the "rows it is worth".
? When do you use them? || Old data, rare groups, samples that are out of balance, rows with sure and unsure labels, or different costs of mistakes.
@ Weight 0 means | the row is ignored | it counts double | an error | the label is 0 || As if it were not there.
@ What do very unequal weights cost? | Real data size | Nothing | Memory | Columns || The guess wobbles more.
@ Halving the weight per year: after 3 years | 1/8 | 1/2 | 1/3 | 0 || 0.5 three times.

=== m-diverse | Why different models help each other | 5 | ensemble diversity, error correlation, blending, averaging
> The mean of several models is better if they make different mistakes.
& vs: Same mistakes: three copies; nothing gained | Different mistakes: they cancel out
~~~
import numpy as np

r = np.random.default_rng(0)
n = 100_000
for rho in (1, 0.7, 0.3, 0):
    c = r.normal(size=n)
    e = np.sqrt(rho) * c + np.sqrt(1 - rho) * r.normal(size=(5, n))
    print(f"errors alike {rho:.1f}: one model 1.00, mean of five {e.mean(0).std():.2f}")
t = r.random(n) < 0.5
v = np.array([np.where(r.random(n) < 0.7, t, ~t) for _ in range(5)])
print("five voters, each 70% right, together:", ((v.sum(0) > 2) == t).mean().round(3))
~~~
% Three friends guess the weight of a cake. If all three ask the same baker, you have asked one person.
! Ten versions of the same boosting model cost ten times as much and bring almost nothing.
? How do you get different models? || Other families (line, trees, network), other features, other data, other goals. A weaker but very different model often helps more than a second strong one.
@ When does averaging bring nothing? | If all make the same mistakes | If they are different | With large data | With numbers || Copies.
@ Five independent models: the error falls to | 45% | 20% | 90% | 0% || 1 by the root of 5.
@ Whom do you take as the third one? | The different one | The copy of the best | The slowest | None || New mistakes cancel old ones.

=== m-topk | Judging lists: hit rate, MAP, NDCG | 5 | ndcg, map, mrr, hit rate, recall at k, ranking metrics
> In a list the top places count more, because people hardly scroll.
& grid: place, good?, worth | 1, no, 0 | 2, ==yes==, 0.63 | 3, no, 0 | 4, ==yes==, 0.43
~~~
from math import log2

def at(k, good, n):
    hits = [i for i, g in enumerate(good[:k]) if g]
    dcg = sum(1 / log2(i + 2) for i in hits)
    ideal = sum(1 / log2(i + 2) for i in range(min(n, k)))
    return dict(
        hit=bool(hits),
        precision=len(hits) / k,
        recall=len(hits) / n,
        mrr=round(1 / (hits[0] + 1), 2) if hits else 0,
        ap=round(sum((j + 1) / (i + 1) for j, i in enumerate(hits)) / min(n, k), 2),
        ndcg=round(dcg / ideal, 2),
    )

print("good at the bottom", at(5, [0, 1, 0, 1, 0], 2))
print("good at the top   ", at(5, [1, 1, 0, 0, 0], 2))
~~~
% A menu: everyone reads the first three dishes. Number 27 could be free, and nobody would notice.
! Do not compare NDCG@5 with NDCG@10. The number of places belongs to the name.
? Which one do you take? || One right answer: MRR or hit rate. Several good ones: recall for searching, MAP for order. "Very good, good, so-so": NDCG, because it knows degrees.
@ The first good hit is at place 4. MRR? | 0.25 | 4 | 0.4 | 1 || 1 by 4.
@ What does NDCG do with place? | Lower places count less | All the same | Lower places count more | It ignores it || By the logarithm.
@ A perfect order has an NDCG of | 1 | 0 | 5 | the number of hits || Compared with the ideal.

=== m-automl | AutoML: what it does and what it does not | 5 | automl, model search, flaml, autogluon, baseline
> AutoML tries models and settings for you. The question, the data and the check remain yours.
& vs: It can: models, settings, mixing | It cannot: choose the goal, find a leak, talk to people
~~~
import time, numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score as cv
from sklearn.linear_model import LogisticRegression as L
from sklearn.ensemble import (
    RandomForestClassifier as F,
    HistGradientBoostingClassifier as H,
)
from sklearn.neighbors import KNeighborsClassifier as K
from sklearn.pipeline import make_pipeline as P
from sklearn.preprocessing import StandardScaler as S

X, y = load_breast_cancer(return_X_y=True)
r = np.random.default_rng(0)
make = [
    lambda: P(S(), L(C=10 ** r.uniform(-2, 2))),
    lambda: F(40, max_depth=int(r.integers(3, 12)), random_state=0),
    lambda: H(max_iter=40, learning_rate=10 ** r.uniform(-1.5, -0.3)),
    lambda: P(S(), K(int(r.integers(1, 20)))),
]
t, best = time.time(), (0, None)
n = 0
while time.time() - t < 3:
    m = make[r.integers(4)]()
    s = cv(m, X, y, cv=3).mean()
    n += 1
    best = max(best, (s, str(m[-1] if hasattr(m, "steps") else m)), key=lambda z: z[0])
print("tried", n, " best", round(best[0], 3), best[1][:60])
~~~
% A dishwasher. Wonderful. But it does not cook, and it does not tell you that the soup is too salty.
! A search over 500 models finds a leak faster than any human, and shows you 0.999 with pride.
? How do people use it wisely? || As a yardstick: one hour of AutoML shows what is possible. If your own simple model is close, take yours. If not, look at what it does differently.
@ What stays your work? | Goal, data, checking | Trying settings | Mixing models | Nothing || The difficult part.
@ AutoML shows 0.999. Your first thought? | A leak | A miracle | Ship it | More time || Look at the features.
@ A good use is | a quick yardstick | replacing thinking | choosing the goal | labelling || What is possible?

=== m-bvcalc | Bias and variance, really measured | 5 | bias variance decomposition, bootstrap, model complexity
> Train the same model on many different samples. Wrong on average: bias. Jumping about: variance.
& bars: straight line: bias 70 | straight line: variance 5 | wild curve: bias 3 | wild curve: variance 60
~~~
import numpy as np

r = np.random.default_rng(0)
f = lambda x: np.sin(2 * x)
g = np.linspace(0.2, 2.8, 40)
print("degree  bias²  variance  sum")
for d in (1, 3, 5, 12):
    P = []
    for _ in range(200):
        x = r.uniform(0, 3, 25)
        P.append(np.polynomial.Polynomial.fit(x, f(x) + r.normal(0, 0.3, 25), d)(g))
    P = np.array(P)
    b, v = ((P.mean(0) - f(g)) ** 2).mean(), np.median(P.var(0))
    print(
        f"{d:>4} {b if d < 12 else np.median((np.median(P, 0) - f(g)) ** 2):8.3f} {v:8.3f} {b * (d < 12) + v:8.3f}"
    )
~~~
% Two archers. One always hits the same spot, far left. The other scatters all around the centre.
! You cannot see this in a single training. It needs many samples, or at least many folds.
? What do you do with it? || High bias: a stronger model, better features. High variance: more data, more brakes, or the mean of many models. The two need opposite cures.
@ A line through a curve has | high bias | high variance | neither | both small || Wrong again and again in the same way.
@ What does bagging lower? | Variance | Bias | Noise | Time || The mean of many wobbling ones.
@ What can no model remove? | The noise | Bias | Variance | Overfitting || It is in the world itself.

=== m-doubled | Double descent: larger can be better again | 6 | double descent, interpolation, overparameterized, benign overfitting
> Beyond the point where the model fits every training row, the error on new data can fall a second time.
& plot: size of the model; error on new data|error: 5,0.6 15,0.35 30,0.5 40,2.2 60,0.6 120,0.35 300,0.28
~~~
import numpy as np

r = np.random.default_rng(0)
n = 40
res = {}
for p in (5, 15, 30, 40, 60, 200, 1000):
    e = []
    for _ in range(60):
        w = r.normal(size=8) / 2
        X, T = r.normal(size=(n, 8)), r.normal(size=(300, 8))
        y = np.tanh(X @ w) + r.normal(0, 0.3, n)
        R, b = r.normal(size=(8, p)), r.uniform(0, 6, p)
        F = lambda Z: np.cos(Z @ R / 3 + b)
        e.append(
            (
                (F(T) @ np.linalg.lstsq(F(X), y, rcond=None)[0] - np.tanh(T @ w)) ** 2
            ).mean()
        )
    print(
        f"{p:>5} features: error on new data {np.median(e):8.3f}",
        "<- as many as rows" if p == n else "",
    )
~~~
% A tight suitcase: at exactly full, everything is crumpled. With a much larger one, all lies loosely again.
! This does not mean that overfitting is no longer a topic. On tables with noise, brakes still help almost always.
? Why does it work? || There are now endless solutions that fit. The training picks the smallest, smoothest one among them. More room means that a smoother one exists.
@ Where is the error worst? | When features equal rows | With very few features | With endless features | Always at the end || The model must bend itself to hit each point.
@ What picks the good solution? | The habit of the training to choose small weights | Luck | The test set | The label || Implicit regularisation.
@ What makes the peak disappear? | A penalty such as ridge | More noise | Fewer rows | Shuffling || The brake keeps it calm.

=== m-vc | How much can a model learn by heart? | 6 | vc dimension, capacity, shattering, rademacher
> Capacity: how well can the model fit pure random labels? The better, the more data it needs.
& bars: line in 2D 3 | line in 10D 11 | sine curve 100
~~~
import numpy as np
from itertools import product
from sklearn.svm import SVC

r = np.random.default_rng(0)

def all_ways(P):
    return all(
        len(set(y)) == 1 or SVC(kernel="linear", C=1e8).fit(P, y).score(P, y) == 1
        for y in product([0, 1], repeat=len(P))
    )

print(
    "3 points, any labels, one line:",
    all_ways(np.array([[0, 0], [1, 0], [0, 1.0]])),
    "  4 points:",
    all_ways(np.array([[0, 0], [1, 0], [0, 1], [1, 1.0]])),
)
for d in (2, 10, 50):
    X = r.normal(size=(100, d))
    s = np.mean(
        [
            (lambda y: abs((np.linalg.lstsq(X, y, rcond=None)[0] @ X.T * y).mean()))(
                r.choice([-1, 1], 100)
            )
            for _ in range(50)
        ]
    )
    print(d, "features: agrees with pure noise by", s.round(2))
~~~
% A key cutter who can make a key for any lock. Impressive, but "it fits" no longer tells you anything.
! Counting the weights is not enough. sin(ax) has one weight and can learn anything by heart.
? What is it good for in practice? || Shuffle your labels and train. If the model still reaches 100%, it can learn everything by heart, and a high training score proves nothing.
@ What does the VC dimension count? | How many points can be split in every way | The weights | The layers | The rows || For a line in the plane: 3.
@ Labels shuffled, training score 100%. Then | the model has a lot of capacity | the labels were right | it generalises | it is a leak || It learns noise.
@ More capacity needs | more data or a brake | less data | a new computer only | no test || Otherwise it fits anything.

=== m-dml | Double machine learning: causes with many columns | 5 | double machine learning, orthogonal, residual, causal, nuisance
> Predict y from the other columns, predict the treatment from them too, and compare only what is left of both.
& flow: y minus its guess > d minus its guess > slope of the two rests = effect
~~~
import numpy as np
from sklearn.ensemble import RandomForestRegressor as F
from sklearn.linear_model import LassoCV
from sklearn.model_selection import cross_val_predict as cp

r = np.random.default_rng(0)
n = 2000
X = r.normal(size=(n, 10))
g = np.sin(X[:, 0] * 2) + X[:, 1] ** 2 / 2
d = g + r.normal(0, 1, n)
y = 1.0 * d + 2 * g + r.normal(0, 1, n)  # the true effect is 1
print(
    "simple slope",
    np.polyfit(d, y, 1)[0].round(2),
    "  with all columns as lines",
    np.linalg.lstsq(np.c_[d, X, np.ones(n)], y, rcond=None)[0][0].round(2),
)
m = F(80, min_samples_leaf=5, random_state=0, n_jobs=1)
ry, rd = y - cp(m, X, y, cv=3), d - cp(m, X, d, cv=3)
t = (rd @ ry) / (rd @ rd)
se = np.sqrt((rd**2 * (ry - t * rd) ** 2).sum()) / (rd @ rd)
print("double ML", t.round(2), "±", (2 * se).round(2))
~~~
% Take the wind out of both runners' times. What is left is what the shoes did.
! It only repairs what is in the columns. A hidden common cause stays hidden.
? Why the cross-fitting? || The guesses for a row must come from a model that has not seen the row. Otherwise the forest swallows part of the effect, and the interval is wrong.
@ What is compared in the end? | The two rests | The raw values | The guesses | The columns || What the other columns do not explain.
@ What does it assume? | All common causes are in the columns | A straight line | No noise | Chance decided || The same as every method without an experiment.
@ Why "double"? | Two predictions: of y and of the treatment | Twice the data | Two computers | Two effects || Both are cleaned.

=== m-fed | Learning without collecting the data | 5 | federated learning, fedavg, privacy, edge, non-iid
> The model travels to the data. Only what was learned comes back, not the data itself.
& cycle: send the model out > each phone learns a bit > send the changes back > average
~~~
import numpy as np

r = np.random.default_rng(0)
w_true = np.array([2.0, -1, 0.5])
homes = []
for i in range(20):
    n = r.integers(10, 200)
    X = r.normal(r.normal(0, 1, 3), 1, (n, 3))
    homes.append((X, X @ w_true + r.normal(0, 0.5, n)))
w = np.zeros(3)
total = sum(len(y) for _, y in homes)
for rnd in range(1, 21):
    new = np.zeros(3)
    for X, y in homes:
        v = w.copy()
        for _ in range(3):
            v -= 0.05 * 2 * X.T @ (X @ v - y) / len(y)
        new += v * len(y) / total
    w = new
    if rnd in (1, 5, 20):
        print("round", rnd, w.round(2))
X, y = np.vstack([h[0] for h in homes]), np.concatenate([h[1] for h in homes])
print("all data in one place", np.linalg.lstsq(X, y, rcond=None)[0].round(2))
~~~
% The teacher drives from village to village instead of putting all children on a bus.
! The changes can still betray something. Add noise and secret sums, or the promise is half empty.
? What is the hardest part? || Every phone has different data (one writes English, one Tamil), some switch off in the middle, and sending costs time. Averaging can then even do harm.
@ What leaves the phone? | Changes of the model | The photos | The names | Everything || The data stays.
@ What is FedAvg? | A weighted mean of the models | A kind of tax | A database | A phone || Weighted by the amount of data.
@ What makes it difficult? | Different data in each place | Too much memory | Labels are secret | Nothing || Called non-IID.

=== m-dptrain | Training that keeps secrets | 5 | dp-sgd, membership inference, privacy, clipping, noise
> Limit how much one person can push the model, and add noise to each step.
& flow: gradient of each person > cut to length 1 > add up > noise > step
~~~
import numpy as np

r = np.random.default_rng(0)
d = 200
n = 100
X = r.normal(size=(n, d))
y = r.integers(0, 2, n) * 1.0
Z = r.normal(size=(n, d))
q = r.integers(0, 2, n) * 1.0
sig = lambda t: 1 / (1 + np.exp(-t.clip(-30, 30)))

def train(noise=None):
    w = np.zeros(d)
    for _ in range(300):
        g = (sig(X @ w) - y)[:, None] * X
        if noise is None:
            w -= 0.05 * g.mean(0)
        else:
            g *= np.minimum(1, 1 / np.linalg.norm(g, axis=1))[:, None]
            w -= 0.05 * (g.sum(0) + noise * r.normal(size=d)) / n
    return w

loss = lambda w, X, y: -np.log(np.where(y == 1, sig(X @ w), 1 - sig(X @ w)) + 1e-9)
for name, k in (("normal", None), ("cut + noise", 8)):
    w = train(k)
    a, b = loss(w, X, y), loss(w, Z, q)
    print(
        f"{name:<12} a spy guesses 'was in the training' right in {max(((a < t).mean() + (b >= t).mean()) / 2 for t in np.r_[a, b]):.0%}"
    )
~~~
% A choir recording where nobody may be louder than the others, and there is a soft hum over it. You hear the song, but not Ana.
! It costs accuracy, above all for small groups. Their voices are the first to drown.
? Why is learning by heart dangerous? || Someone can find out whether a person was in the data (for example in a cancer study), and language models have repeated phone numbers from their training text.
@ What does clipping do? | Limits the push of each person | Shortens the text | Deletes data | Speeds up || Nobody is louder than 1.
@ A spy who guesses right in 50% of cases has | learned nothing | learned half | won | the data || A coin.
@ What does the noise cost? | Accuracy | Nothing | Rows | Labels || The price for the secret.

=== m-continual | Learning new things without forgetting the old | 5 | continual learning, catastrophic forgetting, replay, ewc
> If a network learns task B, it overwrites task A, unless you do something about it.
& plot: training; score on A|only B: 0,0.97 1,0.75 2,0.5 3,0.4|with some old examples: 0,0.97 1,0.93 2,0.92 3,0.92
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier as M

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
te = r.random(len(y)) < 0.3
A, B = y < 5, y >= 5

def run(keep):
    m = M(hidden_layer_sizes=(64,), random_state=0)
    for _ in range(40):
        m.partial_fit(X[A & ~te], y[A & ~te], classes=range(10))
    a0 = m.score(X[A & te], y[A & te])
    old = r.permutation(np.where(A & ~te)[0])[:keep]
    i = np.r_[np.where(B & ~te)[0], np.repeat(old, 5)] if keep else np.where(B & ~te)[0]
    for _ in range(40):
        m.partial_fit(X[i], y[i])
    return (
        round(a0, 2),
        round(m.score(X[A & te], y[A & te]), 2),
        round(m.score(X[B & te], y[B & te]), 2),
    )

for k in (0, 25, 100):
    print("old examples kept:", k, "  0-4 before, 0-4 after, 5-9:", run(k))
~~~
% You learn Spanish and suddenly your French is gone. Unless you read a French page every evening.
! Measure the old tasks each time. The new score looks great while the old one falls in silence.
? What else can you do? || Hold important weights still (EWC), add new parts instead of changing old ones (adapters), or let the old model teach the new one (distillation). A small box of old examples is hard to beat.
@ What is catastrophic forgetting? | New learning wipes out the old | A full disk | A lost file | Old age || The weights are shared.
@ The simplest cure? | Mix in old examples | Train longer | Larger rate | Delete B || Called replay.
@ What must you measure? | Old and new tasks | Only the new one | Only time | The loss || Otherwise you do not notice.

=== m-proto | Learning from five examples | 6 | few-shot, prototype, metric learning, one-shot, embedding
> With a good way of seeing, a new class needs only a few examples: take their mean and compare.
& flow: picture > numbers from a trained network > mean of 5 examples = prototype > nearest prototype wins
~~~
import numpy as np
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis as D

r = np.random.default_rng(0)
d = 60
mean = np.zeros((40, d))
mean[:, :8] = r.normal(0, 1.5, (40, 8))  # only 8 of 60 numbers tell the class

def pics(c, n):
    return mean[c] + r.normal(
        0, np.r_[np.ones(8), np.full(d - 8, 4.0)], (n, d)
    )  # the rest is light, dirt, background

old = range(30)
see = (
    D(n_components=8)
    .fit(np.vstack([pics(c, 40) for c in old]), np.repeat(old, 40))
    .transform
)

def shot(k, f):
    s = []
    for _ in range(60):
        new = r.choice(range(30, 40), 5, False)
        P = np.array([f(pics(c, k)).mean(0) for c in new])
        T = f(np.vstack([pics(c, 20) for c in new]))
        s.append(
            (((T[:, None] - P) ** 2).sum(2).argmin(1) == np.repeat(range(5), 20)).mean()
        )
    return round(float(np.mean(s)), 2)

for k in (1, 5, 20):
    print(
        k,
        "examples of each new class:  raw numbers",
        shot(k, lambda Z: Z),
        "  learned view",
        shot(k, see),
    )
~~~
% You see a kiwi bird for the first time. One picture, and you recognise it for ever. Because you already know what birds are.
! The learned view only helps if the new classes are similar to the old ones. A view learned on faces is little use for X-rays.
? How is a good view learned? || With pairs: bring the same together, push different ones apart (contrastive, triplet). Large ready-made networks such as CLIP or DINO are such views for pictures.
@ What is a prototype? | The mean of the examples of a class | The first example | A rule | A network || The typical one.
@ What makes few examples enough? | A good view learned elsewhere | Luck | A large test | More classes || The hard part is done.
@ 5-shot means | 5 examples per class | 5 classes | 5 tries | 5 layers || Often with "10-way" for ten classes.

=== m-multiobj | Several goals at once: the Pareto front | 6 | multi-objective, pareto, trade-off, latency, accuracy
> If nothing is better in every way, you are on the front. There you have to choose, not calculate.
& plot: milliseconds; error|front: 1,0.2 3,0.12 10,0.08 40,0.07|dots worse: 8,0.16 20,0.12 30,0.1
~~~
import numpy as np, time
from sklearn.datasets import load_digits
from sklearn.ensemble import RandomForestClassifier as F
from sklearn.linear_model import LogisticRegression as L
from sklearn.neighbors import KNeighborsClassifier as K
from sklearn.tree import DecisionTreeClassifier as T

X, y = load_digits(return_X_y=True)
a, b = X[:1200], X[1200:]
res = []
for name, m in {
    "tree": T(max_depth=8, random_state=0),
    "logistic": L(max_iter=300, C=0.01),
    "forest 10": F(10, random_state=0),
    "forest 100": F(100, random_state=0),
    "forest 300": F(300, random_state=0),
    "neighbours": K(3),
}.items():
    m.fit(a, y[:1200])
    t = time.perf_counter()
    s = m.score(b, y[1200:])
    res.append((name, (time.perf_counter() - t) * 1000, 1 - s))
for n, t, e in sorted(res, key=lambda z: z[1]):
    print(
        f"{n:<11}{t:7.1f} ms  error {e:.3f}",
        (
            ""
            if any(t2 <= t and e2 <= e and n2 != n for n2, t2, e2 in res)
            else " <- front"
        ),
    )
~~~
% Buying a car: cheap, fast, safe. Some cars are worse in everything. Cross them out. Then the talking begins.
! Do not squeeze everything into one number too early. "0.7 · quality + 0.3 · speed" hides a decision that people should make.
? How do you choose on the front? || Set limits (at most 50 ms), then take the best one left. Or look for the knee, where a bit more quality suddenly becomes very expensive.
@ On the front means | nothing beats it in all goals | it is the best in all | it is the cheapest | it is average || To gain one thing you lose another.
@ A costs more and is worse than B. Then | cross out A | cross out B | both stay | take the mean || A is dominated.
@ What is the knee? | Where more gets suddenly expensive | The end | The worst point | The start || Often a good choice.

=== m-ope | Would the new rule have been better? Judging from old logs | 6 | off-policy evaluation, inverse propensity, doubly robust, bandit
> Use only the moments where the old system did, by chance, what the new one would do, and weigh them up.
& flow: log: what was shown, how likely, result > new rule agrees? > result / chance > mean
~~~
import numpy as np

r = np.random.default_rng(0)
n = 20_000
young = r.random(n) < 0.5
like = np.array([[0.10, 0.30], [0.25, 0.12]])  # old/young against offer 0/1
pold = np.where(young, 0.2, 0.8)
a = (r.random(n) < pold).astype(int)
y = r.random(n) < like[young.astype(int), a]  # old rule: mostly the wrong offer
new = np.where(young, 0, 1)
p = np.where(a == 1, pold, 1 - pold)
print("old rule brought", y.mean().round(3))
print(
    "true worth of each rule:  new",
    np.where(young, 0.25, 0.30).mean().round(3),
    "  opposite",
    np.where(young, 0.12, 0.10).mean().round(3),
)
for name, rule in (("new", new), ("opposite", 1 - new)):
    w = (a == rule) / p
    print(
        f"{name:<9} estimated from the log {np.mean(w * y):.3f} ± {2 * np.std(w * y) / n ** .5:.3f}   largest weight {w.max():.0f}"
    )
~~~
% You want to know if the left road is quicker. You ask only those who took it, and count them more because there were few.
! If the old system never showed something, the log says nothing about it. A chance of 0 cannot be repaired.
? What is doubly robust? || You mix a model of the results with the weights. It is right if at least one of the two is right, and it wobbles less.
@ What must stand in the log? | How likely each choice was | Only the clicks | The name | The colour || Without it no fair weight.
@ Shown with chance 0.1, new rule agrees. The weight? | 10 | 0.1 | 1 | 0.9 || 1 by 0.1.
@ Giant weights mean | a shaky result | a good result | a mistake in Python | a large log || A few rows decide.

=== m-dro | Training for the worst group | 6 | group dro, worst group accuracy, spurious correlation, robustness
> The mean is happy if the large group is fine. Give the group with the largest error more weight in each round.
& cycle: error of each group > raise the weight of the worst > train a bit
~~~
import numpy as np

r = np.random.default_rng(0)

def data(n, same):
    y = r.integers(0, 2, n) * 2 - 1
    bg = np.where(r.random(n) < same, y, -y)
    return (
        np.c_[0.8 * y + r.normal(0, 1, n), 1.5 * bg + r.normal(0, 0.5, n), np.ones(n)],
        y,
        bg,
    )

X, y, bg = data(4000, 0.95)
T, ty, tb = data(20_000, 0.5)
g = (y == bg).astype(int)  # cows stand on grass in 95% of the photos

def fit(dro):
    w, q = np.zeros(3), np.array([0.5, 0.5])
    for _ in range(1500):
        p = 1 / (1 + np.exp(y * (X @ w)))
        L = np.array([np.log1p(np.exp(-y * (X @ w)))[g == k].mean() for k in (0, 1)])
        q = q * np.exp(0.05 * L)
        q /= q.sum()
        s = (
            np.where(g == 0, q[0] / (g == 0).sum(), q[1] / (g == 1).sum())
            if dro
            else np.full(len(y), 1 / len(y))
        )
        w += 0.3 * (s * p * y) @ X
    ok = np.sign(T @ w) == ty
    return (
        w[:2].round(2),
        f"cow on grass {ok[ty == tb].mean():.2f}, cow on the beach {ok[ty != tb].mean():.2f}",
    )

print("mean: ", *fit(False))
print("worst group:", *fit(True))
~~~
% A coach who trains only the fast runners has a good mean time. In a relay the slowest decides.
! It needs strong brakes. A model that learns all by heart has error 0 in every group, and nothing is left to weigh.
? What if you do not know the groups? || Train once, look which rows are wrong, treat these as the hard group and give them more weight in a second training (Just Train Twice).
@ What does the normal training learn? | The grass | The cow | Nothing | The beach || It is right in 95% of the cases.
@ Who gets more weight? | The group with the largest error | The largest group | The first | Everyone the same || In each round anew.
@ What is the price? | A little of the mean | Nothing | All of it | The labels || In exchange the worst one gets better.

=== m-tabdl | Networks for tables, and models that already know tables | 6 | tabular deep learning, tabpfn, ft-transformer, foundation model
> On tables boosting is hard to beat. For small tables there are now models trained beforehand on millions of made-up tables.
& grid: rows ; try first | under 10,000 ; boosting and TabPFN | medium ; boosting | with texts or pictures ; networks | millions ; both, then mix
~~~
import numpy as np
from sklearn.datasets import load_breast_cancer, make_classification, make_friedman1
from sklearn.ensemble import HistGradientBoostingRegressor as H
from sklearn.neural_network import MLPRegressor as M
from sklearn.linear_model import RidgeCV
from sklearn.pipeline import make_pipeline as P
from sklearn.preprocessing import StandardScaler as S, QuantileTransformer as Q

X, y = make_friedman1(1500, 10, noise=1, random_state=0)
r = np.random.default_rng(0)
X = np.c_[X, np.round(X[:, 0] * 3), r.lognormal(size=(1500, 3)) * 100]
A, B, a, b = X[:1100], X[1100:], y[:1100], y[1100:]
pred = {}
for name, m in {
    "line": P(S(), RidgeCV()),
    "boosting": H(max_iter=150),
    "network": P(
        Q(output_distribution="normal", n_quantiles=200),
        M(
            hidden_layer_sizes=(64, 64),
            max_iter=400,
            early_stopping=True,
            alpha=0.01,
            random_state=0,
        ),
    ),
}.items():
    pred[name] = m.fit(A, a).predict(B)
pred["boosting + network"] = (pred["boosting"] + pred["network"]) / 2
for k, p in pred.items():
    print(f"{k:<19} R2 {1 - ((b - p) ** 2).mean() / b.var():.3f}")
~~~
% A sports car on a field path. The tractor is not beautiful, but it arrives.
! Networks need prepared columns: scaled numbers, embeddings for categories, no giants. Trees do not care.
? How does TabPFN work? || It was trained once on a huge number of artificial tables. For your table it gets the training rows as input, like a prompt, and guesses the new rows in one go, without training. Good for small tables. Check the current limits of rows and columns, and the licence.
@ First strong model for a normal table? | Gradient boosting | A large network | A language model | k-means || Little work, strong.
@ What does TabPFN do with your training rows? | It reads them as input | It trains for hours | It deletes them | It ignores them || Learning in context.
@ What do networks need on tables? | Scaling and embeddings | Nothing | Pictures | Fewer rows || Trees are easier to feed.

=== m-robust | Fooling a model with tiny changes | 6 | adversarial examples, fgsm, robustness, attack, adversarial training
> Change each input a tiny bit in the worst direction, and a sure model says something wrong.
& flow: picture of a 3 > slope of the error > tiny step against the model > "8, 95% sure"
~~~
import numpy as np
from sklearn.datasets import load_digits

X, y = load_digits(return_X_y=True)
X = X / 16
k = np.isin(y, [3, 8])
X, t = X[k], (y[k] == 8) * 2 - 1
A, B, a, b = X[:250], X[250:], t[:250], t[250:]

def fit(eps):
    w, c = np.zeros(64), 0.0
    for _ in range(2000):
        Z = (A - eps * a[:, None] * np.sign(w)).clip(0, 1)
        p = 1 / (1 + np.exp(a * (Z @ w + c)))
        w += 0.5 * (p * a) @ Z / len(a)
        c += 0.5 * (p * a).mean()
    return w, c

for name, e in (("normal", 0), ("trained with attacks", 0.15)):
    w, c = fit(e)
    print(
        f"{name:<21}",
        "  ".join(
            f"{'chance' if q else 'attack'} {s}: {(np.sign((B + (s * np.sign(np.random.default_rng(0).normal(size=B.shape)) if q else -s * b[:, None] * np.sign(w))).clip(0, 1) @ w + c) == b).mean():.2f}"
            for s, q in ((0, 0), (0.15, 1), (0.15, 0))
        ),
    )
~~~
% A magician's trick: he does not change much. But exactly what you are not looking at.
! Random noise does almost nothing. That a model stands noise does not show that it stands an attacker.
? Is there a full protection? || No. Training with attacks helps, but costs some normal accuracy, and new attacks come. For safety: several checks, limits on trying, and people for important cases.
@ What makes the change so strong? | It is aimed in the worst direction | It is large | It is random | It is colourful || Many tiny steps, all the same way.
@ What does adversarial training do? | It practises with attacks | It deletes attacks | It adds noise only | It hides the model || Learn from the worst cases.
@ Random noise of the same size does | much less | much more | the same | nothing ever || It has no aim.

=== m-mdl | Why the simple explanation wins: Occam in bits | 5 | minimum description length, occam, bic, aic, model selection
> Count the bits: for the model, plus for its mistakes. The shortest total message wins.
& bars: straight line 62 | curve of degree 3 41 | degree 9 58
~~~
import numpy as np

r = np.random.default_rng(1)
n = 40
x = np.linspace(-1, 1, n)
y = 1 - 2 * x + 3 * x**3 + r.normal(0, 0.25, n)
print("degree  error   AIC    BIC")
for d in (0, 1, 2, 3, 4, 6, 9):
    e = ((np.polyval(np.polyfit(x, y, d), x) - y) ** 2).mean()
    k = d + 2
    print(
        f"{d:>4}  {e:7.3f} {n * np.log(e) + 2 * k:7.1f} {n * np.log(e) + np.log(n) * k:7.1f}"
    )
import zlib

a = b"ab" * 500
b = r.integers(97, 99, 1000, dtype=np.uint8).tobytes()
print("packed: pattern", len(zlib.compress(a)), " chance", len(zlib.compress(b)))
~~~
% A phone call to a friend: "It is a chessboard" instead of reading out 64 squares.
! AIC and BIC only compare models on the same rows and with the same target. A small AIC alone means nothing.
? AIC or BIC? || AIC wants good predictions and allows a bit more. BIC looks for the true model and punishes harder when n is large. With enough data cross-validation tells you directly.
@ What is added up? | Bits for the model and for its mistakes | Rows and columns | Errors only | Weights only || The whole message.
@ The error of degree 9 is the smallest. Why does it not win? | Its description is too long | It is wrong | It is slow | It has no error || Each weight costs.
@ What does a text that packs well have? | A pattern | Many letters | Chance | No letters || Learning is packing.

=== m-datavalue | Which training rows helped, which did harm? | 6 | data valuation, influence functions, data shapley, leave one out
> Leave a row out, train again, and look: better or worse? That is the worth of the row.
& bars: row 12 +0.8 | row 40 +0.1 | row 77 -1.2
Try the simple way first: look at the rows with the largest error. Here it finds the spoilt rows even better.
~~~
import numpy as np

r = np.random.default_rng(0)
n = 120
X = np.c_[np.ones(n), r.normal(size=(n, 3))]
y = X @ [1, 2, -1, 0.5] + r.normal(0, 0.5, n)
bad = r.choice(n, 10, False)
y[bad] += r.choice([-4, 4], 10)
V = np.c_[np.ones(200), r.normal(size=(200, 3))]
v = V @ [1, 2, -1, 0.5]
H = np.linalg.inv(X.T @ X + 0.1 * np.eye(4))
w = H @ X.T @ y
loss = lambda w: ((V @ w - v) ** 2).mean()
e, h = X @ w - y, np.einsum("ij,jk,ik->i", X, H, X)
quick = np.array([loss(w + H @ X[i] * e[i] / (1 - h[i])) for i in range(n)]) - loss(
    w
)  # formula, no new training
i = 5
m = np.arange(n) != i
print(
    "formula",
    quick[i].round(6),
    " really left out",
    (
        loss(np.linalg.solve(X[m].T @ X[m] + 0.1 * np.eye(4), X[m].T @ y[m])) - loss(w)
    ).round(6),
)
worst = np.argsort(-abs(e))[:10]
harm = np.argsort(quick)[:10]
print(
    "spoilt rows found: by harm",
    len(set(harm) & set(bad)),
    " by size of the error",
    len(set(worst) & set(bad)),
    "of 10",
)
k = np.setdiff1d(np.arange(n), harm)
print(
    "error before",
    loss(w).round(4),
    " without the 10 worst",
    loss(np.linalg.lstsq(X[k], y[k], rcond=None)[0]).round(4),
)
~~~
% A team without this one player: do they win more often or less? That is his worth.
! Do not delete everything with a negative worth. It is worth measured on your validation set, and rare cases look like harm.
? And with large networks? || You cannot train again a million times. Influence functions and similar methods estimate it from gradients. They are rough, but good for finding strange rows, or the training texts behind an answer.
@ A negative worth means | the model gets better without it | it is rare | it is old | it is the best || It did harm.
@ Why not train again each time? | It takes far too long | It is forbidden | It is wrong | It is boring || So one estimates.
@ What is it good for? | Finding wrong rows, paying for data | Choosing colours | Faster servers | More columns || Which data was worth it?

=== mx-rulefirst | Write the rule you would use yourself | 3 | heuristic baseline, rules, start simple
> Before any model: how would a person decide? Write that as two or three lines. This is the number to beat.
& flow: your own rule > measure it > a model must be clearly better, or stay with the rule
~~~
mails = [
    ("win money now", 1),
    ("lunch tomorrow", 0),
    ("money back please", 0),
    ("win a phone", 1),
]
rule = lambda t: int("win" in t)
print("the rule is right in", sum(rule(t) == y for t, y in mails), "of", len(mails))
~~~
The rule in the example calls a mail spam if it contains "win". It took one minute to write, and on these four mails it is right each time. On 10,000 real mails it would fail often, and exactly that number is what you need. Suppose the rule reaches 85 percent and your model 87. Now you can ask an honest question: are 2 points worth a system that somebody must train, watch and repair? For a shop with ten mails a day, probably not.
% Before you buy a robot, sweep once with a broom.
! Telling proudly of 91 percent when the rule has 90.
? And if the rule wins? || Great. It costs nothing, everybody understands it, and it never needs training.
@ What is a rule good for? | A number that a model must beat | Decoration | Slowing down | Making data || It costs an hour.
@ The rule has 85 percent, the model 86. What do you ask? | Is one point worth the extra work? | How do I hide the rule? | Which colour has the chart? | Nothing || A model costs time every month, a rule hardly any.
=== mx-target-def | What exactly is "will leave"? | 3 | label definition, prediction window, target
> Fix three times: what I know today, what I want to know, and by when. Otherwise the label is fog.
& cells: past past past *today* gap next next next | features from the past, label from the next 30 days
"Will leave" can mean many things. Did he cancel? Did he buy nothing for 60 days? Did he say so on the phone? Write one sentence: "On each Monday, for every customer who bought in the last 90 days, will there be no purchase between day 8 and day 37 from now?" Now two people would give the same label to the same customer. Then count: how many yes are there? If only 12 customers of 10,000 are yes, change the sentence before you train anything.
% A bet: on what, until when, and who decides?
! A label that includes the past. "Is he gone?" is easy if you look at yesterday.
? Why leave a gap? || Because somebody needs time to act. A warning that comes on the last day helps nobody.
@ A forecast for the next 30 days uses data until? | Today | The end of the 30 days | Next week | Any time || Nothing from the future.
@ What is a good test of your definition? | Two people give the same labels | It is short | It sounds modern | It has no numbers || If they disagree, the model cannot learn it either.
=== mx-timetravel | Features from the future | 4 | point-in-time, leakage, as-of join
> For each training row ask: did I know this value on that day? If not, it is time travel.
& flow: row from 1 March > customer score, calculated on 1 June > the model knows the ending
The row says 1 March, but the score in it was calculated on 1 June, when everybody knew who had left. In training this column is wonderful. In real use, on the day of the question, it does not exist yet. The cure is to save each value with its date and to take, for each row, the last value before that day. In pandas this is «merge_asof», in SQL a join with «changed_at <= row_day». Be careful with tables that are overwritten every night. They only know today.
% Reading the last page of a crime novel and boasting that you knew it.
! Columns such as "number of complaints" that are always filled with today's value.
? How do I notice? || One column is far too good. And in real life the model is suddenly bad.
@ Which feature is a trap for predicting a cancellation? | Date of the last call to the cancellation desk | Age of the contract | City | Number of purchases until that day || It happens because of the cancellation.
@ A table is overwritten each night. What is the danger? | Old rows get today's values | It is too small | It has no names | It is too quick || The value of March is gone, and you put the one from today into an old row.
=== mx-split-three | Three piles: learn, tune, judge | 3 | train, validation, test
> Learn from the first, choose settings on the second, look at the third once, at the very end.
& stack: Test: once, at the end | Validation: choose settings | Training: learn
Think of school. The training pile is the textbook, the validation pile is the practice exam, and the test pile is the final exam. You may take practice exams as often as you like. But each time you change something because of a score, you learn a little about that pile. After 50 rounds, the validation score is too good. The test score is honest because it has never influenced a decision. If time matters, do not split by chance: test on the newest data.
% Textbook, practice exam, real exam.
! Looking at the test pile ten times and taking the best. Then it is a practice exam.
? How large? || With 10,000 rows about 70, 15, 15. With millions a few percent are enough for judging.
@ Which pile may you use only once? | Test | Training | Validation | All || Afterwards it is worn out.
@ The data has dates, and the model will predict the future. Which rows go into the test? | The newest | A random part | The oldest | The largest || That is what will happen in real use.
=== mx-seedvar | Lucky split: how much does the score wobble? | 3 | variance of score, repeated cross-validation, seeds
> Split again with other seeds. If the score jumps by 3 points, a gain of 1 point is nothing.
& bars: seed 1 81 | seed 2 84 | seed 3 79 | seed 4 83
~~~
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X, y = make_classification(300, 10, flip_y=0.2, random_state=0)
s = [
    LogisticRegression().fit(a, c).score(b, d)
    for a, b, c, d in (train_test_split(X, y, random_state=i) for i in range(30))
]
print(
    "from",
    min(s).__round__(2),
    "to",
    max(s).__round__(2),
    " spread",
    np.std(s).round(3),
)
~~~
The same model on the same 300 rows gets between 0.80 and 0.93, only because other rows landed in the test. The test has 75 rows here, so one mistake more or less changes the score by 1.3 points. If you compare two models, use the same splits for both and look at the difference in each split. If B wins in 28 of 30 splits, that means something, even if both scores wobble a lot. For small tests, always write the wobble next to the score.
% A runner is not judged by one run with tailwind.
! Trying seeds until the score is nice. The seed is not a setting.
? What do I report? || Mean and spread over several splits.
@ Model A 0.82, B 0.83, wobble 0.03. Who wins? | Nobody knows | B | A | Both lose || The gap is smaller than the noise.
@ The test has 50 rows. By how much does one more mistake change the score? | 2 points | 0.5 points | 50 points | Nothing || One of 50 is 2 percent.
=== mx-learnfeat | One feature is worth three models | 3 | feature engineering, domain knowledge, ratios
> Think about what an expert looks at. "Debt divided by income" says more than both alone.
& flow: debt, income > expert: "how many months would you need?" > debt / income
~~~
import numpy as np
from sklearn.tree import DecisionTreeClassifier

r = np.random.default_rng(0)
d, i = r.uniform(1, 50, (2, 4000))
y = (d / i > 1.5).astype(int)
for n, X in (("both", np.c_[d, i]), ("ratio", np.log(d / i)[:, None])):
    print(
        n,
        round(
            DecisionTreeClassifier(max_depth=2)
            .fit(X[:3000], y[:3000])
            .score(X[3000:], y[3000:]),
            3,
        ),
    )
~~~
The truth in this example is: more than 1.5 means trouble. With both columns the tree has only two levels, and it can cut only straight along each column. The true border is slanted, so it gets 0.91. With the ratio, one single cut is enough, and it gets 1.0. A deep forest would come close too, but it needs more data and is hard to explain. Other good ideas: the change since last month, the days since the last purchase, the share of the total.
% A doctor looks at height and weight together.
! Making 500 features by machine and thinking about none.
? Where do ideas come from? || Sit next to somebody who does the job, and ask: "What did you look at just now?"
@ Why does the ratio help so much? | It holds the thought behind the decision | It is shorter | Numbers get smaller | It is random || The model need not discover it.
@ What is a good feature for "is this customer getting less active?" | Purchases this month divided by the monthly average before | The customer number | The first name | The total since birth || It compares him with himself.
=== mx-meanenc | A town becomes a number: target encoding | 3 | target encoding, smoothing, high cardinality
> Replace the town by the average result of that town. Pull small towns towards the total mean, and never use a row's own result.
& flow: town > mean of its other rows > mixed with the total mean > number
~~~
def enc(good, n, total=0.10, weight=20):
    return round((good + weight * total) / (n + weight), 3)

print("large town:", enc(300, 1000), " tiny town, 1 of 1:", enc(1, 1))
~~~
3,000 towns would need 3,000 columns of 0 and 1. The average needs only one. The large town has 300 of 1,000, so its own mean of 0.30 hardly moves: 0.296. The tiny town has 1 of 1, which would be 100 percent. With 20 invented average cases added it becomes 0.143, near the total of 0.10. The weight of 20 says how much you trust small towns. If a row's own result is inside the average, the model sees a piece of the answer. In small towns this is a large piece.
% Judging a restaurant with one review: the review counts, but not alone.
! Calculating it on all rows, including the test. The answer is then in the feature.
? How is it done cleanly? || In folds: for each part use the averages from the others. sklearn's TargetEncoder does it.
@ Why pull small towns to the mean? | One case says little | To save memory | For the order | Because of the law || 100 percent of one is luck.
@ A town has 1 row, and its own result is used. What does the feature hold? | The answer itself | The total mean | Zero | The town's size || The average of one row is that row.
=== mx-cyclic | 23 o'clock lies next to 0 | 3 | cyclical features, sine cosine
> For a model 23 and 0 are far apart. Put the hour on a circle, with sine and cosine.
& cycle: 0 > 6 > 12 > 18
~~~
import numpy as np

f = lambda h: np.array([np.sin(h / 24 * 2 * np.pi), np.cos(h / 24 * 2 * np.pi)])
print(
    "23 to 0:",
    np.linalg.norm(f(23) - f(0)).round(2),
    " 12 to 0:",
    np.linalg.norm(f(12) - f(0)).round(2),
)
~~~
Think of the hand of a clock. Its tip has two numbers: how far right and how far up. That is what sine and cosine give. 23 and 0 lie close together, with a distance of 0.26, and 12 lies on the opposite side, at 2.0. For months divide by 12, for weekdays by 7, for wind direction by 360. Do not forget to use both columns together. If a scaler or a selection step throws one of them out, the circle is broken.
% A clock is round, not a ruler.
! Taking only the sine. Then 3 and 9 o'clock look the same.
? Do trees need it? || Less. They can cut at 22 and at 5. For lines and networks it helps a lot.
@ Why two columns? | One alone has doubles | Two are prettier | For the minutes | To save time || Sine and cosine together are unique.
@ You put months 1 to 12 on a circle. Which one is as close to December as November? | January | June | February | December || On the circle, January is the next neighbour.
=== mx-missinfo | The question nobody answered | 3 | missingness as signal, informative missing
> Ask first why a value is missing. "No answer" is often an answer.
& tree: missing > by chance: the sensor paused ; missing > for a reason: did not want to say ; missing > does not exist: no second phone
Statisticians know three kinds. A value is missing completely by chance, such as a broken sensor. Or it depends on something you can see, for example older people skip a question about apps. Or it depends on the value itself, such as very high incomes that nobody wants to tell. The third kind is the hard one, because you cannot see it in the table. Compare rows with and without the gap: do they differ in the result? If yes, keep the information in its own column.
% A pupil who is silent when asked about homework.
! Filling everything with the mean before you have looked.
? Can models live with gaps? || Boosted trees, yes: they learn to which side the gaps belong.
@ The income is missing mostly for the unemployed. What kind of gap? | One with a reason | By chance | A typing error | None || So keep a column "missing".
@ Very rich people skip the income question. What does filling with the mean do? | It makes them look average | It repairs everything | It deletes them | Nothing || The gap depends on the value itself, so the mean is too low for them.
=== mx-imbalthr | 99 percent say no: move the line | 4 | class imbalance, threshold moving, cost
> For rare things a model says 0.03 and still is alarmed. The limit need not be 0.5. Choose it by the costs.
& flow: missed fraud costs 200 > false alarm costs 5 > limit at 5 / 205 = 0.02
~~~
import numpy as np

r = np.random.default_rng(0)
y = r.random(100_000) < 0.01
p = np.clip(r.beta(1, 40, y.size) + y * r.beta(3, 12, y.size), 0, 1)
for t in (0.5, 0.2, 0.1, 0.05):
    print(t, "cost:", 200 * (y & (p < t)).sum() + 5 * (~y & (p >= t)).sum())
~~~
The scores here are not honest chances, so the best limit is not 0.02. Then you find it by trying, on held-back data.
Compare the costs in the output. With the limit 0.5, nearly all fraud is missed, and that costs 194,200. With 0.1 it is 24,945, the best of the four. With 0.05 there are so many false alarms that the costs rise again. The formula for the limit is: cost of a false alarm divided by the sum of both costs. It only works if a score of 0.02 really means 2 of 100. If not, try limits on the validation data and take the cheapest.
% A smoke detector rings already at a little smoke. A fire costs more than a scare.
! Copying the rare rows until both are equal, and then believing the percentages. They are far too high now.
? When does resampling make sense? || When the data is too large, or the method cannot use weights. Then calibrate afterwards.
@ False alarm 1, miss 9. At which chance should it ring? | From 0.1 | 0.5 | 0.9 | 0.01 || 1 / (1 + 9).
@ The formula says 0.02, trying says 0.1. Why can they differ? | The scores are not honest chances | The costs are wrong | 0.1 is rounder | The data is too large || Calibrate the scores first, and both agree.
=== mx-multimetric | One number for the boss, five for you | 3 | metric selection, guardrails, decision metric
> Choose one number that decides, and a few that must not get worse: speed, small groups, number of alarms per day.
& hub: Decides: saved money > alarms per day, speed, error for small groups, stability
Say the deciding number is "money saved by found fraud". Model B saves 3 percent more than A. But it also rings 900 times a day, and your team can check 200. So the guard "at most 200 alarms per day" stops it. Write both kinds down before you train: one number to improve, and limits that must hold, such as answer time below 100 ms, or no group with an error twice as high. Then a result can be read by anybody, and nobody argues afterwards.
% Buying a car: the price decides, but it must have brakes.
! Choosing the metric after you have seen the results.
? Why not many deciding numbers? || Because one is always better and another worse, and then the loudest voice decides.
@ What is a guard number? | One that must not get worse | The main goal | The highest one | A secret || It stops bad bargains.
@ Model B is better but breaks a limit that you fixed before. What do you do? | Not use it like this | Use it quietly | Delete the limit | Average both || The limit was there for a reason. Repair the model first.
=== mx-errorbucket | Read a hundred mistakes | 3 | error analysis, error taxonomy
> Take 100 wrong cases, give each a short name, count the names. The longest bar is your next task.
& bars: blurred photo 41 | wrong label 27 | two things in the picture 18 | others 14
Open a sheet with three columns: number of the case, what went wrong, a short name for it. Do not think of names before. After 20 cases they come by themselves. A mistake can have two names. In the picture, solving blur could remove at most 41 of 100 mistakes. Wrong labels are 27, and there the model may even have been right. So correct the labels first: it is cheap, and it changes your score without any new model. Repeat the reading after each larger change.
% A plumber looks for the wet place, not for a better tap.
! Trying a larger model first. If 27 percent of labels are wrong, it does not help.
? How long does it take? || Two hours. It saves two weeks.
@ 41 of 100 mistakes are blurred photos. What next? | Do something about blur | A larger network | A new metric | More colours || The largest bar.
@ 27 of 100 "mistakes" are wrong labels. What does this mean? | The true score is better than you think | The model is bad | You need more layers | The test is too large || In some of these cases the model was right and the label was not.
=== mx-ceiling | How good can it get at all? | 3 | irreducible error, human performance, ceiling
> If two doctors agree in 88 percent, a model cannot honestly reach 97. Find the ceiling first.
& stack: 100 percent: does not exist | 88: two experts agree | 84: your model | 70: simple rule
Give 200 cases to two experts who do not talk to each other. If they agree in 88 percent, then at least 12 percent of the cases are unclear even to people. The room between the simple rule at 70 and the ceiling at 88 is 18 points. Your model at 84 has already used 14 of them. That sounds quite different from "84 percent, so 16 are missing". A model can beat a single expert if its labels are better, for example the final result of an operation.
% You cannot read a letter better than it was written.
! Three months for the way from 84 to 85, while the ceiling is 86.
? How do I raise the ceiling? || Better pictures, more columns, clearer rules for the labels.
@ Two experts agree in 80 percent. The model has 95. What do you suspect? | A leak | A miracle | A good day | Bad experts || It knows something it should not.
@ Rule 60, ceiling 90, model 81. How much of the possible gain is used? | 70 percent | 81 percent | 90 percent | 21 percent || 21 of 30 points.
=== mx-datavsmodel | More data or a better model? | 3 | learning curve, data-centric
> Train with a quarter, a half and all of your data. If the curve still rises, get data. If it is flat, change model or features.
& plot: rows in thousands; score | still rising: 1,60 2,68 4,75 8,81 | flat: 1,70 2,72 4,73 8,73
The first curve climbs from 60 to 81 with 8 times as much data, about 7 points for each doubling. Another 8,000 rows may bring 6 more. The second one stands still at 73. More rows of the same kind bring nothing there, so look for new columns or another model. Draw the training score too. If it is far above the validation score, the model learns by heart, and more data helps. If both are low and close together, the model is too simple.
% Hungry or thirsty? Food does not help the thirsty.
! Collecting more of the same easy cases. Collect those where it fails.
? How much is "more"? || Think in doublings. The next point often needs twice as much as the last one.
@ The curve is flat. What helps least? | Twice as many rows of the same kind | Better features | Another model | Cleaner labels || It has seen enough of that.
@ Training score 74, validation score 73, both low. What helps? | Better features or a stronger model | Twice as many rows | A smaller model | Another seed || The model cannot even describe the data it has seen.
=== mx-pipeline2 | One box from raw to answer: pipelines | 3 | sklearn Pipeline, ColumnTransformer, leakage
> Put scaling, filling and model into one object. Then nothing leaks from test to training, and nothing is forgotten later.
& flow: raw row > fill > scale > model > answer
~~~
import pandas as pd
from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

d = pd.DataFrame(
    {
        "age": [20, None, 60, 45],
        "city": ["Rome", "Oslo", "Oslo", "Rome"],
        "buys": [0, 0, 1, 1],
    }
)
prep = make_column_transformer(
    (make_pipeline(SimpleImputer(), StandardScaler()), ["age"]),
    (OneHotEncoder(handle_unknown="ignore"), ["city"]),
)
m = make_pipeline(prep, LogisticRegression()).fit(d[["age", "city"]], d.buys)
print(m.predict(pd.DataFrame({"age": [70], "city": ["Bern"]})))
~~~
Without a pipeline you must remember four things: the mean used for filling, the scale, the list of towns, and the model. In the example, one object holds all of them. When a new person of 70 from Bern comes, the box fills, scales and encodes in the right way, although it has never seen Bern. In cross-validation, everything is learned anew in each fold from the training rows only. Save the whole box with joblib, and note the version of scikit-learn next to it.
% A coffee machine: beans in, coffee out. You do not carry the powder across the room.
! Scaling all data first and then splitting. The test has then already whispered.
? What does handle_unknown do? || A new town gives only zeros instead of a crash.
@ When is the scaler fitted in cross-validation with a pipeline? | In each fold, on training rows only | Once on everything | Never | On the test rows || That is the point of the box.
@ You scale all rows and split afterwards. What has gone wrong? | The mean contains the test rows | The rows are mixed | The scale is too small | Nothing || The training has learned something about the test.
=== mx-dummyreg | Always say the average: how bad is that? | 3 | dummy regressor, R squared, baseline
> R squared compares you with somebody who always says the mean. 0 means: no better than that. Below 0: worse.
& bars: always the mean 0 | your model 62 | perfect 100
~~~
import numpy as np
y, p = np.array([3., 5, 7, 9]), np.array([4., 5, 6, 9])
print("R2:", 1 - ((y - p) ** 2).sum() / ((y - y.mean()) ** 2).sum())
print("bad model:", 1 - ((y - y[::-1]) ** 2).sum() / ((y - y.mean()) ** 2).sum())
~~~
The true values are 3, 5, 7 and 9, with a mean of 6. Always saying 6 gives squared errors of 9, 1, 1 and 9, together 20. The model is wrong by 1 in two places, so its sum is 2. Then 1 minus 2 divided by 20 is 0.9. The second model says the values in the wrong order and is far worse than the mean, so it gets -3. R squared does not tell you the size of the errors in dollars or minutes. Report the mean error as well.
% Weather forecast against "like every year".
! Thinking that R squared cannot be negative. On new data it can.
? What does 0.62 mean? || 62 percent of the squared distance to the mean is gone.
@ A model has R squared 0 on new data. It is as good as? | Always saying the mean | Chance | A perfect one | Nothing at all || That is the zero line.
@ Squared errors of your model: 5. Around the mean: 50. What is R squared? | 0.9 | 0.1 | 5 | 0.5 || 1 minus 5 divided by 50.
=== mx-mape | Percent errors and their traps | 3 | MAPE, WAPE, asymmetric
> Percent errors are easy to explain and break near zero. 1 instead of 2 is minus 50, 2 instead of 1 is plus 100.
& grid: true ; said ; error | 100 ; 110 ; 10 percent | 1 ; 3 ; 200 percent | 0 ; 1 ; infinite
~~~
import numpy as np

y, p = np.array([100.0, 50, 1, 2]), np.array([90.0, 55, 3, 1])
print(
    "MAPE",
    (np.abs(y - p) / y).mean().round(2),
    " WAPE",
    (np.abs(y - p).sum() / y.sum()).round(2),
)
~~~
Look at the example. The first two errors are 10 percent each. The third says 3 instead of 1, which is 200 percent, although it is only 2 pieces. So the MAPE is 0.68, and this one tiny product decides nearly everything. WAPE adds all errors, 10 + 5 + 2 + 1 = 18, and divides by all sales, 153. That gives 0.12. MAPE also has a taste: saying too little can cost at most 100 percent, saying too much has no limit. So models learn to say too little.
% Being late by five minutes for a day trip and for the bus.
! Choosing the model with the best MAPE. It likes models that always say too little.
? What is better? || WAPE: all errors added up, divided by all sales. Small products no longer shout.
@ Which value makes MAPE break? | A true value of 0 | A large one | A negative error | 100 || Division by zero.
@ Why does MAPE like forecasts that are too low? | Errors downwards end at 100 percent, upwards never | Low numbers are nicer | It rounds down | It ignores them || Saying 0 costs 100 percent, saying 5 times too much costs 400.
=== mx-rankmetric | Is the order right? AUC in one sentence | 3 | AUC, ranking, concordance
> AUC is the chance that a random positive gets a higher score than a random negative. It knows nothing about your limit.
& flow: draw one ill, one healthy > does the ill one have the higher score? > in 87 of 100 cases: AUC 0.87
~~~
from itertools import product
ill, well = [.9, .6, .4], [.5, .3, .2, .1]
wins = sum((a > b) + .5 * (a == b) for a, b in product(ill, well))
print(wins, "of", len(ill) * len(well), "=", round(wins / 12, 3))
~~~
There are 3 ill and 4 healthy people, so 12 pairs. The ill person with 0.4 loses against the healthy one with 0.5, and all the other pairs are right. So 11 of 12, 0.917. If you multiply all scores by 10, the AUC stays the same, because only the order counts. So a good AUC does not mean the scores are honest chances. With very rare cases, 1 in 1,000, even an AUC of 0.95 can mean that most alarms are false. Look at precision there.
% A beauty contest in pairs.
! A high AUC with rare things and thinking you are done. Look at how many alarms are right.
? AUC 0.5? || A coin. 0.3 means you have the sign the wrong way round.
@ AUC 0.87 means? | In 87 of 100 pairs the order is right | 87 percent are right | 87 ill people | The limit is 0.87 || Pairs, not people.
@ You multiply all scores by 10. What happens to the AUC? | Nothing | It becomes ten times larger | It becomes 0.5 | It falls || Only the order of the scores matters.
=== mx-calibplot | "70 percent" ten times: how often is it true? | 3 | reliability diagram, calibration
> Collect all cases with 70 percent. If about 70 of 100 come true, the model is honest.
& plot: said; came true | honest: 0,0 100,100 | too sure: 0,12 30,38 70,62 100,85
Sort the cases into ten boxes: 0 to 10 percent, 10 to 20, and so on. In each box compare what the model said on average with how often it came true. If all points lie on the diagonal, the model is honest. The second line in the picture is too flat: where it says 100, only 85 come true, and where it says 0, there are 12. That is typical for models that are too sure. For the repair use rows that were not used for training. scikit-learn has «CalibratedClassifierCV».
% A weather woman whose "70 percent" is wet on 7 of 10 days.
! Using scores of a random forest or a network as chances without checking.
? How do I repair it? || Learn a small curve on held-back data that turns the score into a true chance. Platt or isotonic.
@ Of 200 cases with "90 percent" 140 came true. The model is? | Too sure | Honest | Too shy | Broken || 70 instead of 90.
@ On all days with "30 percent rain" it rained in 31 of 100. How is the forecast? | Well calibrated | Too sure | Wrong in 69 cases | Useless || 30 was said and 31 came. That is what honest means.
=== mx-featdrop | Take one out and see: drop-column importance | 3 | feature importance, permutation, drop column
> Train without one column. If nothing gets worse, you do not need it.
& bars: without age -6 | without city -2 | without shoe size 0
Without age the score falls by 6, without the city by 2, and without the shoe size not at all. So shoe size can go. For 100 columns you train 100 models, which costs time but is honest. Do it with several seeds: a fall of 0.1 is noise. Two columns such as "age" and "year of birth" hide each other. Taking one out changes nothing, because the other fills in. So put columns that say the same into a group and take the whole group out.
% Pull out one stone and see whether the wall stands.
! Two columns that say the same. Take one out, and nothing happens. Take both, and it falls.
? What else can I do? || Shuffle the column in the test. Quicker, but it makes impossible combinations.
@ Two equal columns. Each alone out: nothing changes. What follows? | One of them is enough | Both are useless | Both are vital | A mistake || Together they matter.
@ Age and year of birth are both in the model. What do you do for a fair test? | Take both out together | Take out one | Double both | Round both || They say the same, so they belong in one group.
=== mx-simpler | The simplest one within the noise | 3 | one standard error rule, parsimony
> Take the best score, subtract its wobble, and choose the simplest model that still lies above it.
& plot: size; score | score: 1,78 2,84 4,86 8,86.5 16,86.6 | limit: 1,85 16,85
The scores are 78, 84, 86, 86.5 and 86.6. The best is 86.6 with a wobble of 1.6, so the limit is 85. The first size above it is 4 with 86. Size 16 is four times as large and only 0.6 better, which is less than the noise. This is called the one-standard-error rule. Take the wobble of the mean here: the spread over the folds divided by the root of their number. "Simple" can mean fewer columns, shallower trees or a stronger brake.
% The smallest suitcase that holds everything.
! Three points behind the comma for ten times the size.
? Why is simple better at equal score? || Quicker, easier to explain, and it falls less far when the world changes.
@ Best 86.6 with wobble 1.6. Which size do you take: 2 has 84, 4 has 86, 16 has 86.6? | 4 | 16 | 2 | All || 86 is above 85.
@ Best 92 with wobble 1. Sizes: 5 has 90, 10 has 91.5, 50 has 92. Which one? | 10 | 5 | 50 | None || The limit is 91, and 10 is the smallest above it.
=== mx-randomsearch | Why chance beats the grid | 3 | random search, hyperparameters
> If only one of two settings matters, a 3 x 3 grid tries it at three places, chance at nine.
& vs: Grid 3 x 3 ; 9 tries, 3 different values of each | Chance ; 9 tries, 9 different values of each
~~~
import numpy as np
r = np.random.default_rng(1)
f = lambda a, b: -(a - .37) ** 2 + .001 * b
grid = max(f(a, b) for a in (0, .5, 1) for b in (0, .5, 1))
rand = np.mean([max(f(*r.random(2)) for _ in range(9)) for _ in range(500)])
print("grid", round(grid, 4), " chance", rand.round(4))
~~~
In the example only a matters much, and the best value is 0.37. The grid tries 0, 0.5 and 1 for a, each three times with another b. So nine tries bring only three different values. Chance brings nine, and the best is on average four times closer. A second fact: if 5 percent of all settings are good, 60 random tries hit at least one of them with a chance of 95 percent. That holds no matter how many settings there are.
% Looking for mushrooms: walk freely, not along three paths.
! Searching the learning rate between 0 and 1 evenly. Search on a log scale: 0.0001, 0.001, 0.01.
? What is even better? || Methods that learn from past tries, such as Optuna. And stopping bad tries early.
@ How should you draw a learning rate? | On a log scale | Evenly from 0 to 1 | Always 0.01 | By alphabet || Factors count.
@ How many different values of each setting does a 4 x 4 grid try? | 4 | 16 | 8 | 1 || 16 tries, but only 4 values per setting.
=== mx-monotone | More income must not hurt: monotone rules | 3 | monotonic constraints, domain knowledge
> Tell the model: with more income the risk may only fall. It then ignores noise that says otherwise.
& plot: income; risk | free: 1,60 2,48 3,52 4,40 5,43 6,30 | with rule: 1,60 2,50 3,50 4,41 5,41 6,30
~~~
import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor as H

r = np.random.default_rng(0)
x = r.uniform(0, 1, (300, 1))
y = -x[:, 0] + r.normal(0, 0.5, 300)
g = np.linspace(0, 1, 50)[:, None]
for c in (0, -1):
    p = H(monotonic_cst=[c]).fit(x, y).predict(g)
    print("rule", c, " rises somewhere:", bool((np.diff(p) > 1e-9).any()))
~~~
Without the rule, the curve jumps up and down, because some boxes hold a few unlucky people. With the rule the model takes the average of neighbours that are in the wrong order. 50 and 50 instead of 48 and 52 is an example from the picture. On the training data, the score falls a little. On new data it often rises, since the bumps were noise. In scikit-learn, 1 means only up, -1 only down and 0 no rule. LightGBM and XGBoost know the same setting.
% A staircase that only goes down.
! Forcing a rule that is not true. Age and risk is not a staircase, it is a bowl.
? Why do banks love it? || They can explain it: nobody is refused because he earns more.
@ What does the rule remove? | Bumps from noise | All errors | The column | The need for data || The direction is fixed.
@ Between age and accident risk there is a bowl: young and old have more. Which rule fits? | None | Only up | Only down | Up and then stop || A monotone rule allows one direction only.
=== mx-groupfair | Good on average, bad for Mrs. Okafor | 3 | subgroup performance, slices, robustness
> Print the score per group: age, language, device, region. The mean hides those for whom it fails.
& bars: all 91 | young 94 | old 90 | screen reader users 61
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "group": ["phone"] * 80 + ["old browser"] * 20,
        "ok": [1] * 76 + [0] * 4 + [1] * 11 + [0] * 9,
    }
)
g = d.groupby("group").ok.agg(["mean", "size"])
print(g.round(2), "\nall:", d.ok.mean())
~~~
The total is 87 percent, and nobody would complain. But the old browsers get only 55 percent. They are 20 of 100 cases, so they hardly move the total. This can have simple causes: a field that is empty there, or too few examples in training. How sure is the 55? With 20 people, the range goes from about 34 to 74, so it is worth a look but no proof. Compare also which mistakes happen: a missed illness and a false alarm hurt differently.
% The average temperature in the hospital is normal.
! Groups with 8 people. There 61 percent can be chance. Show the number next to it.
? Which groups? || Those who are often forgotten, and those who suffer most from a mistake.
@ All 87, one group 55 with 400 people. What do you do? | Look into this group | Nothing | Delete the group | Report 87 || 400 is not chance.
@ A group has 8 people and 50 percent. What do you do first? | Get more cases of this group | Report a scandal | Ignore it | Delete the group || 4 of 8 can easily be chance.
=== mx-stalemodel | Models go off like milk | 3 | model decay, retraining, concept drift
> The world changes, the model does not. Measure how old a model may become: train on 2023, test on each later month.
& plot: months after training; score | score: 1,88 3,87 6,83 9,78 12,72
Take the data until the end of 2023 for training. Then test on January, on February and so on, always with the same model. You get the curve in the picture: 88 after one month, 83 after six, 72 after twelve. Now you can plan: with a limit of 82, train again about every six months. Watch two things in use: did the input change (new products, other ages), and did the link between input and result change? For the second one you need the true results, and they often come late.
% A city map from ten years ago.
! Retraining every night because one can. Each training can also go wrong.
? When do I train again? || When the score falls below a limit, when the input has moved, or after big events.
@ The score falls from 88 to 78 in 9 months. The limit is 82. When do you train again? | After about 6 months | After 12 | Never | Each day || Shortly before it falls below.
@ The true results come only after three months. What can you watch until then? | Whether the input has changed | Nothing | The colour of the page | The training score || If the inputs look different, the score will probably follow.
=== mx-shadow | Let it run along in silence: shadow mode | 3 | shadow deployment, silent launch
> The new model gets the same questions as the old one, but nobody sees its answers. You compare for a week.
& flow: question > old model answers > new one also calculates, only for the log > compare
Let the new model run next to the old one for a week and save both answers. Of 1,000 cases perhaps 940 are equal. Read the 60 others with an expert: who was right? You also see things no test shows: the new one needs 700 ms on Monday mornings, or it fails when a field is empty. The step after that is a canary: 5 percent of the users get the new answers, and you can switch back at any time.
% A learner on the back seat who says quietly what she would do.
! Skipping it because the test was good. Real data has fields that are empty at 3 a.m.
? What does it not show? || How people react. For that you need a true test with a few users.
@ Who sees the answers of the shadow model? | Only the team | All customers | Half of the customers | Nobody, ever || It is written down.
@ What comes after shadow mode? | A few real users get the new model | All users at once | Deleting the old one | A new logo || This step is called a canary release.
=== mx-feedbackloop | The model eats what it cooked | 3 | feedback loop, exploration, bias amplification
> The model shows what was clicked. Only what is shown can be clicked. Soon it knows only its own taste.
& cycle: show > click > learn > show the same
~~~
import numpy as np

r = np.random.default_rng(0)
true = np.array([0.05, 0.06])
n, c = np.array([10.0, 10]), np.array([1.0, 0])
for _ in range(5000):
    i = (c / n).argmax()
    n[i] += 1
    c[i] += r.random() < true[i]
print("shown:", n.astype(int), " the better one is number 2")
~~~
At the start, article 1 has one click in ten views, and article 2 has none. The program always shows the one with the better rate. So article 2 is never shown again, although it is the better one: 6 percent against 5. After 5,000 rounds it still has only 10 views. With 5 percent of chance views it would get about 125 tries in this time, and slowly the truth would appear. Methods such as Thompson sampling do this cleverly: they try more often what they know little about.
% A friend who always orders the same dish and says it is the best on the menu.
! Training on your own results without marking them.
? How do I get out? || Show something by chance in 2 to 5 percent of cases, and learn from exactly these.
@ What breaks the loop? | A little chance | A larger model | More of the same data | A faster server || Otherwise the second never gets its turn.
@ A bank never sees if refused people would have paid. What is missing for learning? | The results of the refused | The income | The model | A faster computer || Only the accepted ones deliver results.
=== mx-offpolicy | Would the new rule have been better? Weighing old logs | 3 | inverse propensity, off-policy evaluation
> Old logs show only what the old rule did. Weight each case by 1 divided by its chance of being shown.
& flow: shown with chance 0.1 and clicked > counts 10 times > estimate for the new rule
~~~
import numpy as np

r = np.random.default_rng(0)
a = r.random(200_000) < 0.1
click = r.random(a.size) < np.where(a, 0.08, 0.05)
new_rule = a
print(
    "estimate for always showing A:",
    (click * new_rule / 0.1).mean().round(3),
    " truth 0.08",
)
~~~
Offer A was shown to only 10 percent of the people, by chance. If you want to know what happens when everybody gets A, let each of these people speak for ten. So each click counts 1 divided by 0.1, which is 10. The estimate is 0.08, exactly the truth. The danger is small chances. With 0.001, a single lucky click counts 1,000 times, and the result jumps wildly. People often cut the weights at 20 or so. It is then a little wrong but far steadier.
% Rare voices are turned up so that they are heard as loudly as the others.
! Chances near zero. One single click then counts 10,000 times.
? What must have been written down? || The chance with which each thing was shown. Without it this does not work.
@ Shown with chance 0.2. Weight? | 5 | 0.2 | 2 | 20 || 1 / 0.2.
@ Something was never shown to anybody. What can the logs say about it? | Nothing | That it is bad | That it is good | Its exact rate || You cannot divide by a chance of zero.
=== mx-costcurve | When does a prediction pay? Money, not points | 3 | decision analysis, profit curve
> Put a price on each of the four boxes. Then draw the profit against the limit and take the top.
& grid: ; buys ; does not buy | we call ; +40 ; -5 | we do not call ; 0 ; 0
~~~
import numpy as np

r = np.random.default_rng(0)
y = r.random(5000) < 0.1
s = r.normal(y * 1.5, 1)
o = np.argsort(-s)
profit = np.cumsum(np.where(y[o], 40, -5))
print(
    "call the best",
    profit.argmax() + 1,
    "of 5000, profit",
    profit.max(),
    " all:",
    profit[-1],
)
~~~
Sort all people by score and call from the top. At first nearly every call wins, and the profit climbs. Later there are more and more wrong calls. After 1,141 of 5,000 people the profit is highest, 11,260. If you call everybody, you lose 1,285. In the table, 40 is what is left after paying for the call. So a call is worth it from 5 divided by 45, about 11 percent. If you can only call 200 people, only the first 200 places matter, and a good order at the top is all you need.
% Fishing: at some point the next hour costs more than the fish.
! Comparing models by AUC when the shop can only call 200 people a day.
? What if nobody knows the prices? || Ask for a range and draw both ends. Often the decision is the same.
@ A call costs 5, a hit brings 40. From which chance is it worth it? | 12.5 percent | 50 | 5 | 40 || 5 / 40.
@ A hit leaves 40 after costs, a miss costs 5. From which chance is a call worth it? | About 11 percent | 50 percent | 5 percent | 40 percent || 5 divided by 45.
=== mx-transferable | Knowledge from the neighbour: transfer | 3 | transfer learning, pretrained, fine-tuning
> Start with a model that has already learned something similar. You then need a tenth of the data.
& bars: from zero, 1,000 examples 62 | from the neighbour, 1,000 examples 88
A network that knows a million photos has learned edges, textures and shapes. These help with your 1,000 photos of leaves too. You keep this knowledge and only replace the last layer, which says "maple" or "oak". Freeze the rest: its numbers do not change. If you have more data, unfreeze it and train on with a small learning rate, so that the old knowledge is not wiped out. The bars show an example: 88 against 62 with the same 1,000 photos.
% Whoever plays the violin learns the viola quickly.
! A teacher from a very different world. A network for holiday photos helps little with X-rays, but still a little.
? How much do I change? || Few examples: only the last layer. Many: everything, with small steps.
@ When does transfer help most? | Little own data and a similar task | Billions of own rows | A completely different task | Without a computer || The neighbour has done the work.
@ Why a small learning rate when you train the whole network on? | Large steps would destroy what it knows | It is quicker | The data is small, so it is free | It saves memory || The old knowledge should only be adjusted a little.
=== mx-augment | Making more out of few: augmentation | 3 | data augmentation, invariance
> Change the example so that the answer stays the same: turn, crop, swap words. The model learns what does not matter.
& hub: One photo > turned, darker, cropped, mirrored
You have 200 photos of cats. A cat that is a bit darker, a bit smaller or looks to the left is still a cat. So from each photo you can make ten versions, and the model learns that light and direction do not matter. It is best to make them new in each round, by chance, and only for the training pile. The validation and test pile stay as they are, because they should show real life. For text, translate to another language and back.
% Seeing a friend in a hat, in rain, from behind.
! Changes that change the answer. A mirrored 6 is no 6, and a mirrored X-ray has the heart on the wrong side.
? Does it work with tables? || Hardly. Small noise helps a little. Making up rows is risky.
@ Which change is wrong for handwritten digits? | Turning by 180 degrees | A little darker | Moved by two points | A little noise || 6 becomes 9.
@ Which piles are changed by augmentation? | Only training | All three | Only test | Only validation || The test must look like real life.
=== mx-selflabel | Teaching yourself with your own guesses: pseudo-labels | 3 | pseudo-labeling, semi-supervised
> Train on few labels, let the model label the rest, keep only what it is very sure of, train again.
& cycle: train > guess > keep the sure ones > train again
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.semi_supervised import SelfTrainingClassifier

X, y = load_digits(return_X_y=True)
r = np.random.default_rng(0)
i = r.permutation(len(y))
a, t = i[:1200], i[1200:]
z = y[a].copy()
z[60:] = -1
m = LogisticRegression(max_iter=300)
one = m.fit(X[a[:60]] / 16, y[a[:60]]).score(X[t] / 16, y[t])
two = SelfTrainingClassifier(m, threshold=0.6).fit(X[a] / 16, z).score(X[t] / 16, y[t])
print("60 labels:", round(one, 3), " with guesses:", round(two, 3))
~~~
Here it hardly helps. That happens often, so measure it before you believe in it.
Only 60 of the 1,200 digits have a label. The model learns from these and then looks at the other 1,140. Where it is at least 60 percent sure, its guess counts as a label, and it trains again. The result is 0.844 instead of 0.843, so nothing was won. Why? The guesses it is sure about are easy digits that it knew already. Set the limit higher, and fewer mistakes get in, but you also learn less that is new.
% A pupil who corrects his own homework, but only the pages he is sure of.
! Being wrong and sure. The mistake then becomes a teacher.
? When does it help? || When groups are clearly separated and the unlabelled data is of the same kind.
@ Which guesses are kept? | The very sure ones | All | The unsure ones | None || Few mistakes should get in.
@ Why did the guesses add so little here? | Sure guesses are mostly easy cases it already knew | There were too many labels | The digits are too small | The limit was 100 percent || New knowledge comes from the hard cases.
=== mx-activepick | Which example should a person label next? | 3 | active learning, uncertainty sampling
> Ask about the ones where the model wavers. Fifty clever questions are worth hundreds of random ones.
& flow: model > where is it near 50 percent? > a person labels these > train again
The model gives three photos 0.98, 0.51 and 0.03. For the first and last it is sure, and a label would hardly teach it anything. For 0.51 it is guessing, so each label there moves its border. A usual round: train on 100 labels, let it score 10,000 photos, take the 50 most uncertain ones plus some random ones, label them, train again. Keep the test pile purely random. If you test on the difficult cases only, the score looks far too bad.
% A pupil asks about what he does not understand, not about what he knows.
! Only wavering cases. Mix in some random ones, otherwise you miss what the model does not even suspect.
? How do I avoid ten equal questions? || Choose uncertain cases that also differ from each other.
@ Chances 0.98, 0.51, 0.03. Which one do you label? | 0.51 | 0.98 | 0.03 | All || There it wavers.
@ Why must the test pile stay random? | Otherwise the score does not describe real cases | It is easier | The model wants it | It saves labels || Chosen cases are harder than normal ones.
=== mx-noisylabels | One label in ten is wrong | 3 | label noise, confident learning
> Let the model judge the training data in folds. Where it is very sure and the label says something else, look again.
& flow: predict in folds > sure and different > a list of 200 rows > check by hand
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_predict

X, y = load_digits(return_X_y=True)
r = np.random.default_rng(0)
bad = r.choice(len(y), 90, replace=False)
z = y.copy()
z[bad] = (z[bad] + r.integers(1, 10, 90)) % 10
p = cross_val_predict(
    LogisticRegression(max_iter=300, C=0.1), X / 16, z, method="predict_proba"
)
s = np.argsort(p[np.arange(len(z)), z])[:90]
print("of the 90 most suspicious, truly wrong:", np.isin(s, bad).sum())
~~~
In the example, 90 of 1,797 labels were made wrong on purpose. Each digit is judged by a model that did not see it in training. Then the rows are sorted: at the top are those where the model gives the written label a tiny chance. Of the first 90, 80 are truly wrong. So you check 90 rows instead of 1,797 and find most mistakes. The package cleanlab does this with more care. In famous test sets, a few percent of the labels are wrong too.
% A second pair of eyes that only marks the strange pages.
! Deleting the list without looking. Some of them are right and rare. Those are gold.
? Wrong labels in training or in the test: which is worse? || In the test. There they decide who wins.
@ What is suspicious? | The model is sure, and the label says something else | The model is unsure | All rare ones | The first rows || The clash counts.
@ Why must each row be judged by a model that has not seen it? | Otherwise it repeats the wrong label from memory | It is quicker | The rows are secret | It needs fewer labels || A model that learned the mistake by heart finds it normal.
=== mx-splitleak | The same patient in both piles | 3 | group leakage, GroupKFold
> If one patient has ten pictures and some lie in training, some in the test, the model recognises the patient, not the illness.
& vs: By picture ; 97 percent, a dream | By patient ; 81 percent, the truth
~~~
import numpy as np
from sklearn.model_selection import GroupKFold

g = np.repeat([1, 2, 3, 4], 3)
for a, b in GroupKFold(2).split(g, groups=g):
    print("train", set(g[a].tolist()), " test", set(g[b].tolist()))
~~~
The numbers 1 to 4 are patients with three pictures each. GroupKFold never cuts through a patient: 1 and 3 teach, 2 and 4 are the test, and then the other way round. If you split by picture, the model can learn "this skin with this scar was ill" and find the same scar in the test. 97 percent then fall to 81 with new patients. The question that helps is always: what will be new in real life?
% Recognising the exam by the coffee stain on the paper.
! Checking for equal rows only. Neighbouring photos of a video are not equal and still twins.
? How do I find the group? || Ask what a new case will be in real life: a new patient, a new shop, a new day?
@ What belongs together in one pile? | Everything from one patient | Everything from one day of the week | Equal labels | Nothing || New means a new patient.
@ The model will be used in new hospitals. By what do you split? | By hospital | By picture | By patient only | By age || Each hospital has its own machines, and the model must cope with new ones.
=== mx-ablate | What did it, the new trick or the longer training? Ablation | 3 | ablation study, controlled comparison
> Change one thing at a time. If you add three tricks, also test each alone and each left out.
& grid: version ; score | all three ; 88 | without A ; 87.9 | without B ; 84 | without C ; 88
Read the table. All three tricks give 88. Without A it is 87.9, so A brings nearly nothing. Without C it stays 88, so C can go. Without B it falls to 84: B is what counts. Without this test you might have told everybody about C. Two tricks can also replace each other. Then each one alone can be left out, but not both. That is why it helps to test each one alone too. And use several seeds, because 0.1 is less than the noise.
% Taking one spice out of the soup and tasting again.
! Giving the new model ten hours of tuning and the old one the default settings.
? What do I do with C? || Out. It costs and brings nothing.
@ Without B it falls by 4. What follows? | B carries the gain | B is useless | A is important | Nothing || The others bring little.
@ Without A nothing changes, without B nothing changes, without both it falls by 5. What follows? | A and B do the same job | Both are useless | The test is broken | C is important || One of them is enough.
=== mx-reproduce | Would the same come out tomorrow? | 3 | reproducibility, seeds, versions, data snapshot
> Write down four things: code version, data version, settings, seed. Then you can do it again.
& grid: thing ; where | code ; commit number | data ; date or hash | settings ; a file | seed ; in the file
Imagine your score was 0.91 in March and is 0.88 today, and you do not know why. With the four notes you can go back and change one thing at a time. The commit number names the exact code. The hash of a file is like its fingerprint: if one letter changes, the hash changes. Keep the versions of your packages too, in a lock file. Tools such as MLflow write all this down for each run. A table with one line per run is a good start.
% A recipe with amounts, not "some flour".
! Setting only the seed. Other package versions also change the result.
? Must it be equal to the last digit? || On graphics cards often not possible. The same within the wobble is enough.
@ What is most often missing? | The version of the data | The name | The colour | The time of day || The table has changed since.
@ What does the hash of a data file tell you? | If the file is still exactly the same | How large it is | Who made it | If it is correct || Any change in the file gives another hash.
=== mx-interpret-local | Why this one? Explaining one decision | 3 | local explanation, SHAP, counterfactual
> Global: which columns matter in general. Local: why was this person refused? The second one is what people ask.
& bars: missed payments -31 | debts -12 | income +8 | years in job +5
The bars say how much each value pushed this one decision away from the average. Missed payments pushed by 31 points towards "no", the income 8 towards "yes". Another person can have quite different bars. SHAP works them out by adding columns in many orders and taking the average change. They explain what the model did, not what is true. If postcode has a long bar, it may stand for something else, such as income or origin. That is a reason to look closer.
% The school report of all, and the talk about your child.
! Taking an explanation of the model for an explanation of the world.
? What helps the person most? || "With one missed payment less it would have been a yes." Something she can change.
@ Which question is local? | Why was Mr. Li refused? | Which columns matter? | How good is the model? | How many rows? || One person.
@ What should a refused person be told? | Something that he can change | All 300 weights | The name of the model | Nothing || For example: one missed payment less would have been a yes.
=== mx-latency-budget | Good, but too slow | 3 | latency, model size, cascades
> A model that needs 800 ms for a decision that may take 50 is no model. Ask for the time before you train.
& flow: small model: sure? answer in 5 ms > unsure? large model, 400 ms > on average 45 ms
~~~
for sure in (0.5, 0.8, 0.9):
    print(f"small one sure in {sure:.0%}: average {sure * 5 + (1 - sure) * 405:.0f} ms")
~~~
The small model needs 5 ms and is sure in 90 percent of the cases. Only the other 10 percent go to the large one, and these need 5 plus 400 ms. The average is 45 ms. But averages hide something: one user in ten waits 405 ms. If every answer must come within 50 ms, this does not work, and you need another plan. Measure at the place where the user sits, with real load, and look at the slowest 5 percent and not only at the mean.
% Reception first, specialist only if needed.
! Measuring only the model. Fetching the data often takes longer.
? What else makes it quicker? || Fewer columns, fewer trees, answers prepared at night for known customers.
@ Small 5 ms, large 400, sure in 90 percent. Average? | 45 ms | 400 | 5 | 200 || 0.9 x 5 + 0.1 x 405.
@ The average is 45 ms, but the limit is 50 ms for every single answer. Is it fine? | No, one in ten needs 405 ms | Yes, 45 is below 50 | Yes, on Sundays | It cannot be known || A limit for every answer is not a limit for the average.
=== mx-documentation | A leaflet for your model | 3 | model card, intended use, limits
> On one page: what for, not for what, trained on what, how good, for whom worse, who answers questions.
& stack: Who answers questions? | For whom is it worse? | How good, measured how? | Trained on what? | What for, and what not?
An example in six lines. For: sorting mails of a shop into five boxes. Not for: decisions about people, other languages. Trained on: 40,000 mails from 2024. How good: 91 percent on 2,000 mails from January 2025. Worse for: very short mails, 74 percent. Questions: Mei, mei@example.com. This is called a model card. On Hugging Face, nearly every model has one, so you can look at examples. If the "worse for" line is empty, nobody has looked yet.
% The leaflet in the medicine box.
! Writing it at the very end. Write "what not for" on the first day.
? Who reads it? || You, in a year. And the colleague who wants to use it for something quite different.
@ Which line prevents most harm? | What it is not made for | The logo | The training time | The number of layers || Wrong use is the most common harm.
@ The line "worse for" is empty on a model card. What do you think? | Nobody has checked it | The model is perfect | It is a new model | It is forbidden || Every model has weak spots.
=== mx-onlineoffline | Better on paper, worse in the shop | 3 | offline online gap, A/B test, proxy metric
> Offline you ask: does it guess old clicks? Online you ask: do people buy? These are two questions.
& vs: Offline ; quick, cheap, looks back | Online ; slow, true, looks forward
The old logs show clicks on what the old system had placed at the top. A new model that would show other things gets no points for them, because nobody could click on them. So offline tests favour models that behave like the old one. Use offline numbers to throw out bad ideas quickly, and an online test to choose the winner. If in five past tests the offline winner also won online four times, trust it a bit more. If it was two of five, look for a better offline number.
% Dry swimming and the sea.
! Choosing among ten models by the third digit offline. Take three quite different ones into the test.
? How do I make offline more honest? || Collect past online tests: which offline number agreed most often with the result?
@ Why can a better model earn less? | Old clicks are not future wishes | Computers lie | Tests are unfair | Money is random || The proxy is not the goal.
@ Why do offline tests favour models like the old one? | Only things that the old one showed could be clicked | They use less data | The old one is better | Clicks are random || For new suggestions there are no clicks in the logs.
=== mx-kfold-by-hand | Everybody is the test once: cross-validation | 3 | k-fold, cross-validation, mean score
> Cut the data into five parts. Each part is the test once, while the other four teach.
& cells: *test* learn learn learn learn | next round the second part is the test, and so on, five times
With a single split you may be lucky or unlucky. With five parts you train five models, and each row is judged by a model that has never seen it. At the end you have five scores. Their mean is your estimate, and their spread shows how much it wobbles. The price is five times the computing. For rare classes use StratifiedKFold, for several rows per person GroupKFold, and for time series a split that always tests on later data.
% Five friends cook in turn, and the other four judge.
! Tuning on the five scores and reporting the best one as the truth. Keep a last pile aside.
? 5 or 10 parts? || 5 is usual. 10 for small data. With very large data one split is enough.
@ With 5 parts, how often is each row in the test? | Once | Five times | Four times | Never || And four times in training.
@ You have only 100 rows. Why is cross-validation better than one split? | All 100 rows are used for judging | It is quicker | It needs no labels | It makes the model larger || One split would judge on about 20 rows only.
=== mx-stackexchange | Asking several experts: blending | 3 | ensemble, blending, diversity
> The mean of three different models is often better than the best one. What counts is that they make different mistakes.
& bars: model A 84 | model B 83 | model C 81 | mean of all 87
~~~
import numpy as np

r = np.random.default_rng(0)
t = r.normal(size=100_000)
a, b = t + r.normal(0, 1, t.size), t + r.normal(0, 1, t.size)
c = a + r.normal(0, 0.1, t.size)
e = lambda p: ((p - t) ** 2).mean().round(2)
print(
    "alone",
    e(a),
    " with a different one",
    e((a + b) / 2),
    " with a copy",
    e((a + c) / 2),
)
~~~
Model a and model b each have an error of 1.0, and their mistakes have nothing to do with each other. The mean of both has only 0.5. Model c is nearly a copy of a, and mixing them changes nothing. So a slightly weaker but different model can help more than another strong one of the same kind. Good partners are a tree model, a linear model and a network. Stacking goes one step further: a small model learns how much to listen to each, on held-back predictions.
% Three witnesses from three windows see more than three at one window.
! Averaging five nearly equal models. That is one opinion, said five times.
? What does it cost? || Three times the memory, three times the care. For a competition yes, for daily life think twice.
@ What makes a mixture strong? | Different mistakes | Equal models | Many layers | Large numbers || Mistakes then cancel out.
@ Which partner helps a boosted tree model most? | A linear model that errs in other places | The same model with one more tree | A copy | None || Different mistakes cancel each other.
=== mx-openset | A question the model has never heard of | 4 | out-of-distribution, open set, abstain
> A classifier for cats and dogs, asked about a car, says "dog, 92 percent". It needs a way to say: neither.
& flow: new input > does it look like the training data? > no: "I do not know this" > to a person
~~~
import numpy as np

r = np.random.default_rng(0)
train = r.normal(0, 1, (500, 2))

def known(x):
    d = np.sort(np.linalg.norm(train - x, axis=1))[4]
    return bool(d < 0.8)

print(known([0.2, 0.1]), known([9, 9]))
~~~
A softmax must share 100 percent among the classes it knows. A car has to go somewhere, and it may even look very certain. The example measures something else: how far away is the fifth nearest training point? The point (0.2, 0.1) has neighbours close by, so it is known. (9, 9) is far from everything. For photos, you do the same with the numbers from the last layer of a network. Choose the limit so that, for example, 1 percent of normal cases are handed to a person.
% A sorter for screws who gets a banana.
! Trusting a high percentage. The shares must add up to 100, even if nothing fits.
? What is a simple test? || Distance to the nearest training examples. Far from all: hand it on.
@ Why does it say "dog, 92 percent" to a car? | It may only choose among cat and dog | It is broken | Cars look like dogs | It guesses for fun || There is no third door.
@ You add a class called "other" with 50 photos of cars. Is the problem solved? | No, a photo of a tree is again unknown | Yes, for ever | Yes, if the photos are large | Cars are the only problem || "Everything else" cannot be shown in 50 examples.
=== mx-costofcomplex | Every column wants to be fed | 3 | technical debt, feature maintenance
> Each feature is a promise: it must come every day, on time, in the same meaning. Keep those that earn it.
& bars: 10 features 80 | 40 features 86 | 300 features 86.4
With 10 columns the score is 80, with 40 it is 86 and with 300 it is 86.4. The last 260 columns bring 0.4 points. But each of them comes from some system, and one day one of these changes its unit, comes late or is switched off. If each column is fine on 99.9 percent of days, then with 300 columns something is broken on about one day in four. With 40 it is one day in 25. So remove columns until the score really falls.
% Pets: one dog is joy, thirty are a job.
! Adding a column because it brings 0.02 percent, from a system that will be switched off in May.
? What do I write down per column? || Source, owner, and what happens when it is missing.
@ 300 columns bring 0.4 more than 40. What do you do? | Stay with 40 | Take 300 | Take 3,000 | None || The rest is only work.
@ Each column is fine on 99.9 percent of days. How often is something broken with 300 columns? | About one day in four | One day in 1,000 | Never | Every day || 0.999 to the power of 300 is about 0.74.
=== mx-tabvsimg | Which kind of data, which kind of model? | 3 | tabular, images, text, model choice
> Tables: boosted trees. Pictures: a pretrained network. Text: a language model. Few rows: something simple.
& grid: data ; first try | table, 5,000 rows ; boosted trees | 80 rows ; straight line with a brake | photos ; pretrained vision network | mails ; language model or embeddings
Why do tables like trees? Each column has its own meaning and scale, and the important question is often "above or below a limit?". That is just what a tree asks. In a photo, a single pixel means nothing. Its neighbours give it sense, and networks look at neighbourhoods. A pretrained network has already seen millions of photos, so 1,000 of your own can be enough. With 80 rows, any flexible model learns by heart. There a straight line with a brake (ridge) is safer.
% Hammer for nails, scissors for paper.
! A deep network for a table with 900 rows, because it sounds modern.
? And tables with a text column? || Turn the text into numbers with an embedding model and put them next to the other columns.
@ 5,000 rows of customers, 20 columns. First try? | Boosted trees | A vision network | A large language model | A network with 50 layers || Tables like trees.
@ You have 80 rows and 10 columns. What do you try first? | A linear model with a brake | A deep network | A language model | 500 deep trees || With few rows, simple models generalise better.
=== mx-probclass | Yes or no, or how likely? | 3 | predict_proba, scores, decision
> Ask a model for the chance, not for yes or no. The decision belongs to you, and it can change tomorrow.
& flow: model says 0.31 > your limit today 0.25 > call > tomorrow the limit is 0.40 > do not call
~~~
from sklearn.linear_model import LogisticRegression
m = LogisticRegression().fit([[1], [2], [3], [4]], [0, 0, 1, 1])
p = m.predict_proba([[2.6]])[0, 1]
print("chance", round(float(p), 2), " with limit 0.5:", p > .5, " with 0.6:", p > .6)
~~~
The model gives 0.52 for the value 2.6. With the limit 0.5 this is a yes, with 0.6 a no. The model has not changed, only your decision. If calling a customer is cheap, take a low limit. If each call costs a lot, take a high one. When you save the chance, you can ask later: what would have happened with 0.4 last month? One condition: the chance must be honest. Check that 52 of 100 such cases really come true.
% The weather report says 30 percent. Whether you take the umbrella is your business.
! Saving only yes and no. Then you can never change the limit for the past.
? Who sets the limit? || The one who pays for both kinds of mistakes.
@ What do you save for later? | The chance | Only yes or no | Only the limit | Nothing || From it you can make every decision.
@ Calls become more expensive. What do you change? | The limit | The model | The data | The labels || The chances stay the same, the decision becomes stricter.
=== mx-onevsrest | Yes or no, ten times: many classes | 3 | one vs rest, multiclass, multilabel
> From a yes-or-no model you make a ten-class model: one question per class, the most certain yes wins.
& tree: photo > is it a cat? 0.7 ; photo > a dog? 0.2 ; photo > a bird? 0.4
One question per class: cat 0.7, dog 0.2, bird 0.4. For "exactly one" you take the largest, cat. The three numbers need not add up to 1, because three separate models gave them. Networks do it differently. For exactly one class they use softmax, which makes the numbers add up to 1. For several labels at once they use a sigmoid per class, so each has its own yes or no. Choosing the wrong one is a common mistake: with softmax, a film cannot be fully funny and fully sad.
% Ten doctors, each knows one illness. The surest one speaks.
! Mixing up "exactly one" and "several at once". A film can be funny and sad. Then each question has its own limit.
? How many models for one against one? || For 10 classes 45, each pair once. Each is small.
@ A photo with a cat and a dog. Which kind of task? | Several labels at once | Exactly one class | Regression | Clustering || Both can be true.
@ A text can have several tags at once. What stands at the end of the network? | One sigmoid per tag | A softmax over all tags | One single number | Nothing || Each tag gets its own chance.
=== mx-holdoutcustomers | A group that never gets it: long-term control | 4 | holdout group, long-term effect
> Keep 2 percent of customers without any of your models for a year. Only then do you know what all of it together brings.
& vs: 98 percent ; all models, all tests | 2 percent ; the old world ; compare after a year
Say your team made 30 tests in a year, and each brought 1 percent. Then sales should be a third higher. But one test moved sales from Monday to Tuesday, one took buyers from another, and some effects faded after two weeks. The 2 percent who live in the old world show the truth: perhaps 9 percent. With 1 million customers, that is 20,000 people, enough for a clear answer. Renew the group each year, so that nobody stays behind for ever.
% One bed in the garden without fertiliser.
! Adding up the gains of 30 tests. 30 times 1 percent is never 35 percent at the end.
? Is that fair to the 2 percent? || For adverts yes. For safety or medicine no, nobody may be left out there.
@ Why do single gains not add up? | They overlap and fade | People calculate wrongly | Tests are illegal | The year is too short || Many take from the same pot.
@ 30 tests brought 1 percent each, the control group says 9 percent in total. Which number do you report? | 9 percent | 35 percent | 30 percent | 1 percent || The control group measures everything together.
=== mx-rowsvscols | More columns than rows | 3 | p larger than n, overfitting, shrinkage
> With 50 patients and 20,000 genes you always find something that fits, also in pure noise.
& bars: true signal 0 | best of 20,000 noise columns 55
~~~
import numpy as np
r = np.random.default_rng(0)
X, y = r.normal(size=(50, 20_000)), r.normal(size=50)
c = np.abs((X - X.mean(0)).T @ (y - y.mean())) / (50 * X.std(0) * y.std())
print("best correlation in pure noise:", c.max().round(2))
~~~
The code makes 20,000 columns of pure chance for 50 patients. The best one has a correlation of 0.55 with the result, which looks like a discovery. With 20,000 tries, somebody always wins the lottery. Now imagine you take the 20 best columns and then cross-validate. They were chosen with the help of all patients, so the score may look like 90 percent, on noise. In a pipeline, the choosing happens inside each fold, and the score falls to 50 percent, the truth.
% With enough clouds you find one that looks like your uncle.
! Choosing the 20 best columns on all data and then cross-validating. The choice has already seen the test.
? What works? || Strong brakes such as L1 and L2, choosing inside the folds, and a second data set.
@ 50 rows, 20,000 columns of noise. Best correlation? | About 0.55 | 0 | 0.01 | 1.0 || Chance has many tries.
@ You chose the best columns on all data and then cross-validated. What is the score like? | Far too good | Honest | Too low | Zero || The choice has already used the test rows.
`);
