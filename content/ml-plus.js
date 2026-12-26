/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== types-ml | Which kind of learning is it? | 6 | supervised, unsupervised, reinforcement, self-supervised, regression, classification
> Look at what you have as an answer: a number, a class, nothing at all, or a reward later.
& tree: do you have answers? | yes, a number: regression | yes, a class: classification | no answers: clusters, strange cases | only a reward later: reinforcement
The name of the problem decides everything after it: the model, the measure and the data you must collect. Many real questions can be asked in two or three ways.
~~~
import numpy as np
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.cluster import KMeans
rng = np.random.default_rng(0)
size = rng.uniform(30, 150, 200)[:, None]; price = 3 * size[:, 0] + rng.normal(0, 20, 200); sold_fast = (price < 280).astype(int)
print("regression     : price of 100 m²:", LinearRegression().fit(size, price).predict([[100]]).round(0))
print("classification : sold fast?", LogisticRegression(max_iter=1000).fit(size, sold_fast).predict_proba([[100]]).round(2)[0])
print("clustering     : group sizes", np.bincount(KMeans(3, n_init=5, random_state=0).fit_predict(size)))
wins, plays, chance = np.zeros(3), np.zeros(3), [.2, .5, .35]
for t in range(2000):
    a = rng.integers(3) if rng.random() < .1 else int(np.argmax(wins / np.maximum(plays, 1))); wins[a] += rng.random() < chance[a]; plays[a] += 1
print("reinforcement  : tried each option", plays.astype(int), "→ found the best:", int(plays.argmax()))
~~~
% School with an answer book, a box of photos to sort, and learning to ride a bicycle.
! "Predict a customer number" is not regression only because it is a number. Ask if half of it makes sense.
? What is self-supervised learning? || The data makes its own answers. You hide a word and let the model guess it, or hide a part of a picture. So you can learn from huge amounts of data without anybody writing labels. Language models start in that way.
@ Predicting the temperature of tomorrow is | regression | classification | clustering | reinforcement || The answer is a number on a scale.
@ Sorting customers into groups nobody has named is | clustering | regression | classification | testing || There are no answers in the data.
@ A robot learns to walk from falling down. That is | reinforcement learning | clustering | regression | supervised learning || It gets a reward or a punishment later.

=== target-design | Deciding what to predict | 8 | target, label, proxy, framing, horizon, decision
> The model answers exactly the question you wrote into the target, so write the right one.
& flow: decision > what must be known then? > target and time window > data that existed at that moment
Start at the end: who will do what with the answer, and when? "Will the customer leave?" is not yet a target. "No purchase in the 60 days after the first of the month" is one.
~~~
import pandas as pd, numpy as np
o = pd.DataFrame({"who": [1, 1, 1, 2, 2, 3], "day": pd.to_datetime(["2026-01-05", "2026-02-10", "2026-04-20", "2026-01-20", "2026-02-25", "2026-02-01"]), "eur": [20, 30, 25, 60, 10, 90]})
cut, days = pd.Timestamp("2026-03-01"), 60
past, future = o[o.day < cut], o[(o.day >= cut) & (o.day < cut + pd.Timedelta(days=days))]
t = past.groupby("who").agg(orders=("eur", "size"), spent=("eur", "sum"), last=("day", "max"))
t["days_silent"] = (cut - t.pop("last")).dt.days
t["left"] = (~t.index.isin(future.who)).astype(int); print(t)
rng = np.random.default_rng(0); n = 20_000; loyal = rng.random(n)
clicks = rng.poisson(5 * (1 - loyal)); worth = 100 * loyal
print("clicks and real value go against each other:", np.corrcoef(clicks, worth)[0, 1].round(2))
~~~
% You ask a genie for a million. He gives you a million mosquitoes. Say exactly what you want.
! A proxy is easy to measure and only near your goal. Whoever optimises clicks gets headlines that shout.
? What do you do when the real result comes only after a year? || I look for an early sign that is closely connected with it, check this connection on old data, train on the early sign, and keep measuring the real result so that I notice if they drift apart.
@ What must a target have? | A clear rule and a time window | A nice name | Many classes | A number || Otherwise two people would label the same case differently.
@ "Clicks" in place of "happy readers" is | a proxy | a feature | a baseline | a seed || Easy to measure, but not the same.
@ Which data may be used for the prediction? | Only what was known at that moment | Everything in the database | Only the newest | Only numbers || The rest is a look into the future.

=== similarity | Distances and similarity | 7 | distance, euclidean, manhattan, cosine, jaccard, similarity
> "Similar" can mean near, pointing the same way, or sharing things. Choose what fits your question.
& grid: measure, asks, good for | Euclidean, how far in a straight line?, places and measured values | Manhattan, how far along the streets?, many columns and outliers | cosine, same direction?, texts and tastes | Jaccard, how much is shared?, sets and tags
Many methods stand or fall with this choice: nearest neighbours, clusters, search. Bring columns to the same scale before you measure distances.
~~~
import numpy as np
a, b, c = np.array([1., 2, 0]), np.array([10., 20, 0]), np.array([2., 1, 0])          # words about: sport, food, art
eu = lambda x, y: np.linalg.norm(x - y); cos = lambda x, y: x @ y / np.linalg.norm(x) / np.linalg.norm(y)
print("Euclid: a-b", eu(a, b).round(1), " a-c", eu(a, c).round(1), "→ c looks closer")
print("cosine: a-b", cos(a, b).round(2), " a-c", cos(a, c).round(2), "→ b has the same taste, only a longer text")
s, t = {"pizza", "jazz", "dogs"}, {"pizza", "jazz", "cats", "chess"}; print("Jaccard", round(len(s & t) / len(s | t), 2))
p = np.array([[30, 30_000], [60, 30_500], [31, 30_800.]])                              # age, income
d = np.linalg.norm(p[:, None] - p[None], axis=-1); print("raw: nearest to the first is", d[0, 1:].argmin() + 1)
z = (p - p.mean(0)) / p.std(0); d = np.linalg.norm(z[:, None] - z[None], axis=-1); print("scaled: nearest is", d[0, 1:].argmin() + 1)
~~~
% Two songs can be similar in speed, in mood or in language. First say which one you mean.
! Without scaling, the column with the largest numbers decides alone what is near.
? Why is cosine used for texts? || A long and a short text about the same thing have very different word counts but point in the same direction. Cosine ignores the length and compares only the mixture.
@ Which measure ignores the length of a vector? | Cosine | Euclidean | Manhattan | None || It looks only at the angle.
@ {1, 2, 3} and {2, 3, 4} have Jaccard | 0.5 | 1 | 0.25 | 3 || Two shared out of four in total.
@ Why scale before measuring? | Large numbers would decide alone | Distances must be whole numbers | To save time | To remove text || Income in thousands beats age every time.

=== threshold | Choosing the threshold | 7 | threshold, cost, decision, cutoff, precision, recall
> A model gives a chance. The point where you act comes from what the two mistakes cost.
& plot: threshold; cost | total cost: 0.05,8 0.1,5.2 0.2,3.4 0.3,3.1 0.4,3.6 0.5,4.6 0.6,5.8 0.7,7 0.8,8.2 0.9,9.3 | dots best: 0.3,3.1
0.5 is only a habit. If a missed case costs ten times as much as a false alarm, act at about one in eleven. The rule is: cost of a false alarm divided by the sum of both costs.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 20_000
p = rng.beta(1, 9, n); y = rng.random(n) < p                         # honest chances, about 10% yes
alarm, miss = 1, 10
cost = lambda t: (alarm * ((p >= t) & ~y) + miss * ((p < t) & y)).mean()
ts = np.linspace(.01, .9, 90); best = ts[np.argmin([cost(t) for t in ts])]
print("best by trying", best.round(2), " by the rule", round(alarm / (alarm + miss), 2))
for t in (.5, best): print(f"threshold {t:.2f}: cost {cost(t):.3f}, found {(y & (p >= t)).sum() / y.sum():.0%}, alarms that are right {(y & (p >= t)).sum() / max((p >= t).sum(), 1):.0%}")
k = 500; top = np.argsort(-p)[:k]; print(f"time for only {k} checks: take the highest ones, {y[top].mean():.0%} are right, the limit is then {p[top].min():.2f}")
~~~
% You take an umbrella at 30 percent rain. You do not wait for 51.
! The rule needs honest chances. Calibrate first, or find the threshold on validation data.
? The team can check only 100 cases a day. How do you choose? || Then the capacity is the threshold. I sort by the chance and take the top 100, or by chance times damage if the cases differ in value. The number that I report is precision among these 100.
@ A miss costs 9, a false alarm 1. Act from | 10% | 50% | 90% | 1% || 1 divided by 10.
@ What happens when you lower the threshold? | More is found, more false alarms | Less is found | The model learns | Nothing || You are quicker to say yes.
@ Where do you look for the threshold? | On validation data | On the test set | On the training data | In the paper || The test set must stay untouched.

=== leakage | Leakage: find it before it finds you | 8 | leakage, data leak, target leakage, temporal, group, duplicate
> If a score looks too good to be true, the answer has slipped into the questions.
& stack: The answer in another dress: "account closed on" | The future: averages with later days | The same person on both sides | Steps learned on all data: scaling, choosing columns
Leaks do not give an error. They give applause, until the model goes live. So hunt for them actively.
~~~
import numpy as np, pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
from sklearn.metrics import roc_auc_score
rng = np.random.default_rng(0); n = 1500
X = pd.DataFrame(rng.normal(size=(n, 4)), columns=list("abcd")); y = (X.a + rng.normal(0, 2, n) > 0).astype(int)
X["calls_to_support_after"] = y * rng.poisson(3, n)
print("each column alone:", {c: round(max(v := roc_auc_score(y, X[c]), 1 - v), 2) for c in X})
f = RandomForestClassifier(60, min_samples_leaf=5, random_state=0)
print("with the leak", cross_val_score(f, X, y, cv=3, scoring="roc_auc").mean().round(2), " without", cross_val_score(f, X.drop(columns="calls_to_support_after"), y, cv=3, scoring="roc_auc").mean().round(2))
D = pd.concat([X.iloc[:, :4]] * 2, ignore_index=True); mix = rng.permutation(2 * n); t = np.r_[y, y][mix]; D = D.iloc[mix]
print("every row twice:", cross_val_score(f, D, t, cv=3, scoring="roc_auc").mean().round(2), "← it has seen the twin")
print("rows that are there twice:", int(D.duplicated().sum()))
~~~
% The pupil gets 100 percent. Then you find the answers written on the inside of his arm.
! Dropping the most suspicious column is not enough. Ask of every column: when was it filled in?
? How do you search for leaks? || I check each column alone: a single one with nearly perfect power is suspect. I ask when each value is known. I look for doubles and for the same person on both sides. And I put all learned steps into a pipeline inside the cross-validation.
@ Which column leaks when you predict cancellation? | Date of the last invoice "final" | Age | City | Number of visits last month || It exists only because they left.
@ The scaling was learned on all data. That is | a small leak | correct | overfitting of the test | a baseline || The test data has whispered its average.
@ AUC 0.99 on a hard human problem. What do you do? | Look for a leak | Celebrate | Add layers | Stop the project || Nearly always there is one.

=== curse-dim | The curse of dimensionality | 7 | high dimensional, curse, distance, sparse, volume, neighbours
> With many columns, everything is far away from everything, and "the nearest neighbour" means less and less.
& plot: number of columns; nearest divided by farthest | ratio: 1,0 2,0.02 5,0.15 10,0.33 20,0.5 50,0.68 100,0.78 200,0.84
Each new column makes the space larger, but your rows stay the same number. So the space becomes empty. More columns can therefore make a model worse.
~~~
import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(0)
for d in (1, 2, 10, 100, 1000):
    x = rng.random((500, d)); r = np.linalg.norm(x[1:] - x[0], axis=1)
    print(f"{d:5d} columns: nearest / farthest = {r.min() / r.max():.2f}   side of a cube with 1% of the space: {.01 ** (1/d):.2f}")
X = rng.normal(size=(400, 2)); y = (X[:, 0] + X[:, 1] > 0).astype(int)
for extra in (0, 10, 100, 500):
    print(f"kNN with {extra:3d} useless columns: {cross_val_score(KNeighborsClassifier(5), np.c_[X, rng.normal(size=(400, extra))], y, cv=5).mean():.2f}")
low = rng.normal(size=(500, 3)) @ rng.normal(size=(3, 1000)); r = np.linalg.norm(low[1:] - low[0], axis=1)
print("1000 columns made from only 3 real ones:", (r.min() / r.max()).round(2), "← not cursed")
~~~
% Lose a coin on a line, on a football field, in a tower block. Each time the search gets hopeless faster.
! More features is not more information. Useless columns drown the useful ones, above all for distances.
? Why do pictures with a million pixels work at all? || Because the pixels are not free. Neighbours are nearly equal, and real pictures fill only a tiny part of all possible ones. The true number of directions is small, and networks find them.
@ What happens to distances with many columns? | They become nearly equal | They become zero | They get more exact | They turn negative || Nearest and farthest are almost the same.
@ What helps against it? | Fewer or combined columns | More columns | A larger k only | Rounding || Choose features, or use PCA and embeddings.
@ Which method suffers most from useless columns? | kNN | A decision tree | L1 regression | A random forest || It counts every column in the distance.

=== full-project | A complete project from start to end | 10 | project, end to end, pipeline, workflow, example
> A finished simple project teaches more than ten half-finished clever ones.
& flow: question > data and split > baseline > pipeline > tune > test once > save and explain
Here everything comes together in one short program. Read it slowly. Each line is a lesson that you already know.
~~~
import numpy as np, pandas as pd
from sklearn.compose import make_column_transformer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score as ap
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
rng = np.random.default_rng(0); n = 3000
d = pd.DataFrame({"km": rng.gamma(3, 60, n), "items": rng.poisson(3, n) + 1, "day": rng.choice(["Mon", "Wed", "Fri"], n), "rain": rng.random(n) < .3})
z = .012 * d.km + 1.2 * (d.day == "Fri") + 1.5 * d.rain * (d.km > 200) - 5; d["late"] = rng.random(n) < 1 / (1 + np.exp(-z)); d.loc[rng.random(n) < .05, "km"] = np.nan
X, y = d.drop(columns="late"), d["late"]; Xa, Xt, ya, yt = train_test_split(X, y, test_size=.25, stratify=y, random_state=0)
num, cat = ["km", "items"], ["day", "rain"]
def make(m): return make_pipeline(make_column_transformer((make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), num), (OneHotEncoder(handle_unknown="ignore"), cat)), m)
models = {"always the same": DummyClassifier(), "logistic": LogisticRegression(max_iter=500), "boosting": HistGradientBoostingClassifier(max_iter=60, learning_rate=.08, max_leaf_nodes=8, random_state=0)}
val = {k: cross_val_score(make(m), Xa, ya, cv=4, scoring="average_precision").mean() for k, m in models.items()}
print({k: round(v, 3) for k, v in val.items()}); best = max(val, key=val.get)
final = make(models[best]).fit(Xa, ya); p = final.predict_proba(Xt)[:, 1]
print("chosen:", best, "| test, opened once:", round(ap(yt, p), 3), "| late in total:", f"{yt.mean():.0%}")
top = p >= np.quantile(p, .9); print(f"the 10% with the highest risk contain {yt[top].sum() / yt.sum():.0%} of all late ones")
print("a new order:", final.predict_proba(pd.DataFrame({"km": [None], "items": [2], "day": ["Sun"], "rain": [True]}).astype({"km": float}))[0, 1].round(2))
~~~
% Your first complete meal: soup, main course, dessert. None is perfect. But people are full.
! Many projects die between "it works in my notebook" and "somebody uses it". Plan the last step first.
? How would you tell about such a project in two minutes? || The question and who has it. The data and its size. The simple baseline. What I tried and what was better, with the honest test number. What it changes in practice. What it cannot do, and what I would do next.
@ What comes before the first real model? | A baseline | Tuning | The deployment | A neural network || Otherwise you do not know if you have gained anything.
@ How often do you open the test set? | Once, at the end | After each change | Never | Every week || Then the number is honest.
@ Why is everything in one pipeline? | So new data gets the same treatment | It looks nice | It is faster | It needs no data || And nothing leaks between the folds.

=== online-learning | Learning one row at a time | 7 | online learning, incremental, partial_fit, sgd, streaming, forgetting
> An online model learns from each new example and then forgets the example.
& cycle: predict > see the truth > correct a little > next one
You need it when data never stops, when it does not fit into memory, or when the world changes all the time. First predict, then learn: so each row is a fair test.
~~~
import numpy as np
from sklearn.linear_model import SGDClassifier
rng = np.random.default_rng(0); n = 6000
X = rng.normal(size=(n, 3)); w = np.where(np.arange(n)[:, None] < 3000, [2., -1, 0], [-1., 2, 0])     # the world turns around in the middle
y = ((X * w).sum(1) + rng.normal(0, .5, n) > 0).astype(int)
old = SGDClassifier(loss="log_loss", random_state=0).fit(X[:1000], y[:1000])
live = SGDClassifier(loss="log_loss", learning_rate="constant", eta0=.02, random_state=0); right = np.zeros(n)
live.partial_fit(X[:50], y[:50], classes=[0, 1])
for i in range(50, n, 10):
    b = slice(i, i + 10); right[b] = live.predict(X[b]) == y[b]; live.partial_fit(X[b], y[b])         # test first, then learn
for a, b in ((1000, 3000), (3000, 3300), (3300, 6000)): print(f"rows {a}-{b}: trained once {old.score(X[a:b], y[a:b]):.2f}   learning on {right[a:b].mean():.2f}")
mean = var = 0.
for k, v in enumerate(X[:, 0], 1): d = v - mean; mean += d / k; var += d * (v - mean)
print("mean and spread with three numbers in memory:", round(mean, 3), round((var / n)**.5, 3), "=", X[:, 0].mean().round(3), X[:, 0].std().round(3))
~~~
% A shopkeeper who knows her customers. She does not study a file at the end of the year. She notices something every day.
! Whoever learns from everything also learns from nonsense. A broken sensor or a trickster can spoil the model overnight.
? When is it better to train again every night? || Nearly always, if the data fits and the world does not change within hours. A fresh training can be tested before it goes out, and it can be repeated. Online learning is for real streams.
@ What is the fair order? | Predict, then learn | Learn, then predict | Learn twice | Only learn || So each row is new for the model.
@ A higher learning rate means | it adapts faster and is more restless | it forgets nothing | it needs more memory | it stops || It believes the newest examples more.
@ What does partial_fit do? | It learns from a small pile and goes on | It trains from the beginning | It tests | It deletes the model || The weights are only moved a bit.

=== uplift | Uplift: who changes because of you? | 8 | uplift, causal, treatment effect, heterogeneous, targeting, t-learner
> Do not ask who will buy. Ask who will buy only because you wrote to them.
& grid: , buys without a letter, does not buy without | buys with a letter, always: saved money, ==persuadable: write!== | does not buy with a letter, do not disturb!, never: saved money
For each person you see only one of the two worlds. So you need an experiment: some get the letter by chance, others do not. Then a model learns the difference.
~~~
import numpy as np
from sklearn.ensemble import RandomForestClassifier
rng = np.random.default_rng(0); n = 20_000
age, loyal = rng.uniform(18, 80, n), rng.random(n); X = np.c_[age, loyal]
base = .05 + .5 * loyal; effect = np.where((age < 40) & (loyal < .6), .20, np.where(loyal > .85, -.06, 0.))      # the hidden truth
t = rng.integers(0, 2, n); y = rng.random(n) < base + effect * t; a = np.arange(n) < n // 2
m = {k: RandomForestClassifier(100, min_samples_leaf=100, random_state=0).fit(X[a & (t == k)], y[a & (t == k)]) for k in (0, 1)}
will, up = m[1].predict_proba(X[~a])[:, 1], m[1].predict_proba(X[~a])[:, 1] - m[0].predict_proba(X[~a])[:, 1]
def gain(score, share=.25):
    s = score >= np.quantile(score, 1 - share); yy, tt = y[~a][s], t[~a][s]; return (yy[tt == 1].mean() - yy[tt == 0].mean()) * s.sum()
print("letters to 25% of the people. Extra sales if you choose")
print("  those who will probably buy  ", gain(will).round(0)); print("  those with the highest uplift", gain(up).round(0)); print("  anybody, by chance           ", gain(rng.random((~a).sum())).round(0))
~~~
% The rooster crows and the sun rises. The sun would also have come without him.
! Never measure success by "80 percent of those we wrote to have bought". They might have bought anyway.
? Why do you need an experiment for this? || I must know what the same kind of person does without the letter. If the sellers chose who got one, the two groups differ from the start, and the model learns the taste of the sellers and not the effect of the letter.
@ Who should get the coupon? | Those who buy only with it | The best customers | Everybody | Those who never buy || Only there does it change something.
@ Uplift is | the chance with minus the chance without | the chance to buy | the discount | the number of letters || The difference that you make.
@ What are "do not disturb" people? | They leave because you write | They never answer | They always buy | They have no email || Your letter reminds them to cancel.

=== fairness-metrics | Measuring fairness | 8 | fairness, equal opportunity, demographic parity, bias, audit, groups
> There are several fair rules, and they often cannot all be true at once. So choose openly.
& grid: rule, asks | equal selection, is the same share chosen in each group? | equal chance for the good, do the suitable ones have the same chance? | equal meaning, does a score of 70% mean the same for all?
First measure for each group. Then talk about which mistake hurts whom. Only after that change something: the data, the training or the threshold.
~~~
import numpy as np, pandas as pd
rng = np.random.default_rng(0); n = 20_000
g = rng.choice(["A", "B"], n, p=[.7, .3]); skill = rng.normal(0, 1, n); good = skill > .3
test = skill + rng.normal(0, .6, n) - .5 * (g == "B")                    # the test is unfair to B
def audit(yes):
    d = pd.DataFrame({"group": g, "good": good, "yes": yes})
    return pd.DataFrame({"chosen": d.groupby("group").yes.mean(), "good ones found": d[d.good].groupby("group").yes.mean(), "chosen and right": d[d.yes].groupby("group").good.mean()}).round(2)
print("one limit for all\n", audit(test > .5))
lim = {k: np.quantile(test[(g == k) & good], .3) for k in "AB"}; print("limits with the same chance for the good ones:", {k: round(float(v), 2) for k, v in lim.items()})
print(audit(test > np.vectorize(lim.get)(g)))
zip_ = np.where(rng.random(n) < .85, g == "B", g != "B"); print("without the column 'group' the postcode still tells it in", f"{(zip_ == (g == 'B')).mean():.0%} of the cases")
~~~
% Cutting a cake: the same for all, more for the hungry, or more for the one who baked? All three are "fair".
! Leaving out the column with the group does not help. Other columns, such as the postcode, know it as well.
? Why can not all rules hold at the same time? || If the share of suitable people differs between groups and the model makes mistakes, then equal meaning of the score and equal error rates contradict each other. That is mathematics. So people must decide which rule fits the case.
@ "The good ones in both groups have the same chance" is called | equal opportunity | equal selection | calibration | accuracy || It looks only at those who are suitable.
@ Is it enough to delete the column "gender"? | No, others give it away | Yes | Only with trees | Only with much data || They are called proxies.
@ What do you do first? | Measure each group | Change the limits | Delete the data | Train a larger model || You cannot repair what you do not see.
`);
