/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== lda-qda | LDA and QDA: one hill for each class | 6 | lda, qda, discriminant, gaussian, covariance, bayes
> Describe each class as a hill of points, and give a new point to the hill on which it stands highest.
& plot: length; weight | dots class A: 2,2 2.6,3 3,2.4 3.4,3.4 2.4,2.6 3,3 | dots class B: 6,6 6.6,7 7,6.2 7.4,7.2 6.4,6.6 7,7 | ~border: 2,7.4 7.4,2
If all hills have the same shape, the border is a straight line. That is LDA. If each has its own shape, the border bends. That is QDA. There is nothing to tune, and it is quick.
~~~
import numpy as np
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis as LDA, QuadraticDiscriminantAnalysis as QDA
from sklearn.model_selection import cross_val_score
from sklearn.datasets import load_wine
rng = np.random.default_rng(0)
A, B = rng.multivariate_normal([0, 0], [[1, .8], [.8, 1]], 300), rng.multivariate_normal([1, -1], [[1, -.6], [-.6, 2]], 300)
X, y = np.r_[A, B], np.repeat([0, 1], 300)
def height(p, Z):
    m, C = Z.mean(0), np.cov(Z.T); d = p - m; return -.5 * np.sum(d @ np.linalg.inv(C) * d, 1) - .5 * np.log(np.linalg.det(C))
print("by hand", ((height(X, B) > height(X, A)) == y).mean().round(3), " QDA", round(QDA().fit(X, y).score(X, y), 3), " LDA", round(LDA().fit(X, y).score(X, y), 3))
W, w = load_wine(return_X_y=True); print("wine, 178 bottles:", cross_val_score(LDA(), W, w, cv=5).mean().round(3))
print("13 columns become", LDA(n_components=2).fit(W, w).transform(W).shape[1], "that separate the classes best")
~~~
% Two flocks of birds. A new bird lands in between. In which flock would it be less of a stranger?
! With many columns and few rows the shape of the hill cannot be measured well. Use shrinkage then.
? What is the difference between LDA and PCA for making data smaller? || PCA looks for directions in which the data spreads, without knowing the classes. LDA looks for directions that pull the classes apart. For telling classes apart, LDA is often better, but it gives at most one direction less than there are classes.
@ When is the border straight? | When all classes have the same shape | Always | With two columns | Never || Then the curved parts cancel out.
@ LDA with 3 classes gives at most how many directions? | 2 | 3 | 1 | As many as columns || One less than the classes.
@ QDA needs | more data than LDA | no data | equal shapes | no averages || It measures a shape for every class.

=== gam | GAMs: curves you can read | 7 | gam, additive, spline, interpretable, smooth, ebm
> Give every column its own curve and add the curves. It is flexible, and you can still see everything.
& flow: curve of age + curve of weather + curve of weekday > add them up > prediction
A straight line is often too simple, and a forest cannot be read. A GAM stands in between: each column may bend, but you can draw what it does.
~~~
import numpy as np
from sklearn.preprocessing import SplineTransformer
from sklearn.linear_model import RidgeCV, LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import make_pipeline
rng = np.random.default_rng(0); n = 1500
X = np.c_[rng.uniform(0, 24, n), rng.uniform(-5, 35, n)]                                    # hour, temperature
f1 = lambda h: 30 * np.exp(-(h - 17)**2 / 8); f2 = lambda t: 20 - .08 * (t - 22)**2
y = f1(X[:, 0]) + f2(X[:, 1]) + rng.normal(0, 4, n); a = np.arange(n) < 1000
gam = make_pipeline(SplineTransformer(n_knots=10), RidgeCV(np.logspace(-3, 2, 10)))
for name, m in (("line", LinearRegression()), ("GAM", gam), ("forest", RandomForestRegressor(100, min_samples_leaf=5, random_state=0))): print(f"{name:7s} R² {m.fit(X[a], y[a]).score(X[~a], y[~a]):.2f}")
def curve(col, values, base=(12, 15)):
    P = np.tile(np.array(base, float), (len(values), 1)); P[:, col] = values; r = gam.predict(P); return (r - r.min()).round(0)
print("bikes by hour 8, 12, 17, 22:", curve(0, [8, 12, 17, 22])); print("by temperature 0, 10, 22, 34:", curve(1, [0, 10, 22, 34]))
~~~
% A mixing desk: each instrument has its own slider. You hear the sum, and you can look at each slider.
! Effects that work only together, such as rain only on weekends, are missed unless you add that pair.
? When do you choose a GAM? || When somebody must understand or approve the model, for example in medicine or insurance, and the effects are clearly not straight. Often it is nearly as good as boosting. If a pair of columns matters together, I add it by hand.
@ What does "additive" mean? | The curves are added up | New data is added | Only sums are predicted | It has two layers || Each column gives its own part.
@ What can a GAM show you? | A drawing for each column | A single rule | Nothing | Only the average || Its shape is the whole explanation.
@ What does it miss by itself? | Two columns working together | Curves | Averages | Noise || Such pairs must be added.

=== quantile-reg | Predicting a range: quantile regression | 7 | quantile, pinball loss, interval, uncertainty, median
> Do not only predict the middle. Also predict the value that is passed only one time out of ten.
& plot: hour; minutes | 90% are below: 1,3 3,5 5,9 7,14 9,20 | the middle: 1,2 3,3 5,5 7,7 9,9 | ~10% are below: 1,1.4 3,2 5,2.8 7,3.6 9,4.4
Normal training punishes too high and too low in the same way, so it lands in the middle. Punish too low nine times as much, and the line climbs until 90 percent of the cases lie below it.
~~~
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
rng = np.random.default_rng(0); n = 3000
x = rng.uniform(0, 10, n)[:, None]; y = 10 + 2 * x[:, 0] + rng.exponential(1 + x[:, 0], n); a = np.arange(n) < 2000
wait = rng.exponential(10, 5000); g = np.linspace(0, 40, 401)
pin = lambda q, c, y: np.mean(np.maximum(q * (y - c), (q - 1) * (y - c)))
for q in (.5, .9): print(f"best single guess for {q}: {g[np.argmin([pin(q, c, wait) for c in g])]:.1f}   real quantile {np.quantile(wait, q):.1f}")
m = {q: GradientBoostingRegressor(loss="quantile", alpha=q, n_estimators=80, max_depth=2, random_state=0).fit(x[a], y[a]) for q in (.1, .5, .9)}
for v in (1, 9): print(f"x = {v}: from {m[.1].predict([[v]])[0]:.0f} to {m[.9].predict([[v]])[0]:.0f}, middle {m[.5].predict([[v]])[0]:.0f}")
inside = (y[~a] >= m[.1].predict(x[~a])) & (y[~a] <= m[.9].predict(x[~a])); print(f"inside the range: {inside.mean():.0%} (wanted 80%)")
~~~
% "The plumber comes between 8 and 12." Annoying, but honest. "At 9:47" would be a lie.
! Separate models for 10 and 90 percent can cross. Sort the results, or train them together.
? A shop orders bread. Too few costs 3, too many costs 1. Which quantile should it order? || The one at 3 divided by 3 plus 1, so 75 percent. Then the extra cost of one more loaf and the loss of one missing loaf are in balance. This is called the newsvendor problem.
@ The 90% quantile is the value | below which 90% of the cases lie | that is 90% of the average | with 90% error | of the 90th row || One in ten is above it.
@ How do you get a high quantile? | Punish "too low" more | Use more data | Square the errors | Sort the columns || The line climbs until the pains are in balance.
@ The 50% quantile is | the median | the average | the maximum | zero || Half below, half above.

=== boost-tune | Tuning boosting step by step | 8 | hyperparameters, learning rate, early stopping, depth, xgboost, lightgbm
> Fix the learning rate, let early stopping find the number of trees, then tune the size of the trees, then the brakes.
& flow: learning rate 0.1 > trees by early stopping > size of the trees > brakes: L2, rows, columns > lower rate, more trees
Boosting has twenty settings, but five of them do nearly all the work. In this order you need ten tries and not a thousand.
~~~
import numpy as np, time
from sklearn.datasets import make_friedman1
from sklearn.ensemble import HistGradientBoostingRegressor as H
from sklearn.model_selection import train_test_split
X, y = make_friedman1(3000, n_features=15, noise=1.5, random_state=0)
Xa, Xt, ya, yt = train_test_split(X, y, random_state=0); Xa, Xv, ya, yv = train_test_split(Xa, ya, random_state=0)
def fit(**k): m = H(**{"max_iter": 400, "early_stopping": True, "n_iter_no_change": 15, "random_state": 0, **k}).fit(Xa, ya); return m, np.mean((m.predict(Xv) - yv)**2)
print("start", round(fit()[1], 3)); best = {}
for name, values in (("max_leaf_nodes", (4, 8, 16, 31)), ("min_samples_leaf", (5, 20, 60)), ("l2_regularization", (0, 1, 10)), ("max_features", (.4, .7, 1.))):
    s = {v: fit(**best, **{name: v})[1] for v in values}; best[name] = min(s, key=s.get); print(f"{name:18s}", {k: round(v, 3) for k, v in s.items()}, "→", best[name])
m, v = fit(**best, learning_rate=.03, max_iter=1500); print("slower:", round(v, 3), "with", m.n_iter_, "trees")
print("test:", round(np.mean((m.predict(Xt) - yt)**2), 3), " noise that nobody can explain: 2.25")
~~~
% Tuning a guitar: first the rough one, then string by string, at the end the fine turn. Not all pegs at once.
! Early stopping needs data that is not used for anything else. Tuning a lot on the same part makes it look better than it is.
? Your boosting overfits. What do you change? || Smaller trees first, then more rows per leaf, then a stronger L2 and only a part of the rows and columns for each tree. And a smaller learning rate with early stopping. If nothing helps, I look for a leak or for columns that give away the person.
@ What does early stopping find? | The number of trees | The depth | The learning rate | The features || It stops when new data gets no better.
@ Half the learning rate needs about | twice as many trees | half the trees | the same | no trees || Smaller steps, more of them.
@ Which setting controls how complicated a tree is? | The number of leaves | The seed | The number of rows | The loss || Or the depth.

=== cluster-check | Are the clusters real? | 7 | silhouette, stability, gap, validation, number of clusters
> Every clustering gives you groups, even from pure noise. So test them before you name them.
& cycle: cluster the data > cluster another random part > do the same people stay together? > yes: believe it a bit more
Three questions: are the groups well apart, do they come back with other data, and can an expert say what they mean? A nice drawing is not a proof.
~~~
import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score, adjusted_rand_score
rng = np.random.default_rng(0)
real, _ = make_blobs(600, centers=4, cluster_std=1.1, random_state=3); noise = rng.uniform(real.min(0), real.max(0), real.shape)
def stable(X, k, times=12):
    s = []
    for _ in range(times):
        a, b = (KMeans(k, n_init=4, random_state=int(rng.integers(1e6))).fit(X[rng.choice(len(X), len(X) // 2, False)]) for _ in range(2)); s.append(adjusted_rand_score(a.predict(X), b.predict(X)))
    return np.mean(s)
for name, X in (("four real groups", real), ("pure noise", noise)):
    print(name)
    for k in (2, 3, 4, 5, 6): l = KMeans(k, n_init=4, random_state=0).fit_predict(X); print(f"   k = {k}: silhouette {silhouette_score(X, l):.2f}   comes back {stable(X, k):.2f}")
~~~
% You see faces in clouds. That does not mean that somebody is up there.
! Customers are often one large cloud without gaps. Then clusters are useful drawers and not natural kinds. Say so.
? How do you choose the number of clusters for a marketing team? || I look at silhouette and stability to see what the data allows. Then I ask how many groups the team can really treat differently. If five are stable but they have three campaigns, I take three and check that they make sense.
@ What does k-means find in pure noise? | Groups anyway | Nothing | One group | An error || It always cuts.
@ Silhouette near 1 means | points lie well inside their group | the groups overlap | there is one group | bad data || Near 0 means on the border.
@ What does stability check? | If the same groups come back with other data | The speed | The size of the groups | The colours || Real structure comes back.

=== rules | What is bought together? Association rules | 6 | apriori, support, confidence, lift, basket, association
> A rule is only interesting if two things come together more often than chance would bring them.
& flow: bread → butter > support: how often both? > confidence: how often butter, if bread? > lift: more than usual?
Confidence alone misleads: 90 percent of those who buy lamps also buy bags, because everybody takes a bag. Lift divides by the usual share. Above 1 means together, below 1 means apart.
~~~
from itertools import combinations
from collections import Counter
import numpy as np
rng = np.random.default_rng(0); baskets = []
for _ in range(2000):
    b = {i for i, p in {"bag": .8, "bread": .4, "butter": .1, "beer": .2, "chips": .1, "tea": .2}.items() if rng.random() < p}
    if "bread" in b and rng.random() < .5: b.add("butter")
    if "beer" in b and rng.random() < .4: b.add("chips")
    baskets.append(b)
n = len(baskets); one = Counter(i for b in baskets for i in b)
often = {i for i, c in one.items() if c / n >= .05}                       # a rare thing cannot be in a frequent pair
two = Counter(p for b in baskets for p in combinations(sorted(b & often), 2)); R = []
for (a, b), c in two.items():
    for x, y in ((a, b), (b, a)): R.append((c / one[x] / (one[y] / n), c / one[x], c / n, x, y))
for l, c, s, x, y in sorted(R, reverse=True)[:4]: print(f"{x:6s} → {y:6s} support {s:.2f}  confidence {c:.2f}  lift {l:.2f}")
print("high confidence, no meaning:", next(f"{x} → {y}: confidence {c:.2f}, lift {l:.2f}" for l, c, s, x, y in R if (x, y) == ("tea", "bag")))
~~~
% People with umbrellas carry shoes. True for 100 percent, and not worth a word.
! A lift is no reason. Moving butter next to the bread may change nothing, because people take it anyway.
? How does Apriori save work? || If butter alone is rare, then no pair with butter can be frequent. So it first counts single things, keeps the frequent ones, builds pairs only from them, then triples, and so on. Most combinations are never counted.
@ Lift 1 means | no connection | a strong connection | they never come together | an error || Exactly as often as by chance.
@ Confidence of A → B is | the share of A baskets that also have B | the share of all baskets with both | the number of B | always 1 || Look only at the baskets with A.
@ Why ask for a minimum support? | Rare pairs are mostly luck | To get more rules | To sort them | It is not needed || Three baskets prove nothing.

=== topic-models | Topics in many texts | 7 | topic model, lda, latent dirichlet, nmf, bertopic, words
> A topic is a list of words that often come together, and each text is a mixture of topics.
& hub: one text | 70% sport | 20% money | 10% health
Nobody tells the computer what sport is. It sees that ball, team and goal appear in the same texts. You read the strongest words and give the topic a name.
~~~
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from sklearn.decomposition import LatentDirichletAllocation, NMF
rng = np.random.default_rng(0)
T = {"sport": "ball team goal match coach win player".split(), "money": "bank market price loan share profit tax".split(), "food": "oven sugar flour bake butter taste salt".split()}
docs, mix = [], []
for _ in range(300):
    m = rng.dirichlet([.3] * 3); mix.append(m); docs.append(" ".join(rng.choice(T[list(T)[rng.choice(3, p=m)]]) for _ in range(30)))
v = CountVectorizer(); X = v.fit_transform(docs); w = np.array(v.get_feature_names_out())
lda = LatentDirichletAllocation(3, random_state=0, max_iter=15); D = lda.fit_transform(X)
for k, c in enumerate(lda.components_): print("topic", k, w[c.argsort()[::-1][:5]].tolist())
print("first text:", D[0].round(2), " true mixture:", np.round(mix[0], 2), "(the order of the topics is free)")
t = TfidfVectorizer(); n = NMF(3, init="nndsvd", random_state=0).fit(t.fit_transform(docs)); print("NMF:", [np.array(t.get_feature_names_out())[c.argsort()[::-1][:2]].tolist() for c in n.components_])
~~~
% You empty a box of torn newspapers and sort the pieces: this smells of sport, this of the stock market.
! The number of topics is your choice. With too many, one topic is split into five that all look alike.
? What would you use today for short texts such as tweets? || Topic models need many words per text. For short ones I take embeddings, cluster them, and describe each cluster by its typical words or let a language model name it. That is the idea of BERTopic.
@ What is a topic for the computer? | A list of words with weights | A headline | A folder | A sentence || The name is given by people.
@ Can one text have several topics? | Yes, as a mixture | No | Only long ones | Only two || That is the main idea.
@ Which words do you remove first? | Very common ones such as "the" | Rare names | Verbs | Numbers with meaning || They are in all topics and say nothing.

=== nmf-ica | Parts and sources: NMF and ICA | 7 | nmf, ica, blind source separation, parts, cocktail party
> PCA finds large directions. NMF finds parts that are only added. ICA finds sources that were mixed.
& grid: method, finds, for example | PCA, directions of the largest spread, making data smaller | NMF, building blocks without minus, parts of faces or topics | ICA, independent sources, voices in one recording
All three write your table as a product of two smaller ones. The difference is the condition. A different condition gives a different view of the same data.
~~~
import numpy as np
from sklearn.decomposition import FastICA, PCA, NMF
rng = np.random.default_rng(0); t = np.linspace(0, 8, 2000)
S = np.c_[np.sin(3 * t), np.sign(np.sin(5 * t)), (t * 1.7 % 1) * 2 - 1]; S /= S.std(0)                 # three voices
X = S @ np.array([[1, .5, 1.5], [1, 2, 1], [1.5, 1, 2]]).T + rng.normal(0, .03, S.shape)            # three microphones
best = lambda E: np.abs(np.corrcoef(E.T, S.T)[:3, 3:]).max(0).round(2)
print("how well is each voice found again?   raw", best(X), "  PCA", best(PCA(3).fit_transform(X)), "  ICA", best(FastICA(3, random_state=0, whiten="unit-variance").fit_transform(X)))
parts = np.array([[1, 1, 0, 0, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 1, 1.]]); V = rng.gamma(1, 1, (200, 3)) * (rng.random((200, 3)) < .6) @ parts
m = NMF(3, init="nndsvda", random_state=0, max_iter=800).fit(V); print("NMF blocks\n", (m.components_ / m.components_.max(1, keepdims=True)).round(1)); print("PCA has minus signs:", (PCA(3).fit(V).components_ < -.1).any())
~~~
% At a party three people talk at once. Your ears pick out one voice. ICA does this with microphones.
! ICA cannot tell you the order, the loudness or the sign of the sources. A voice may come out upside down.
? Why does ICA fail when all sources are bell curves? || A mixture of bell curves is again a bell curve and looks the same from every side. ICA searches for directions that look as little like a bell curve as possible. If there are none, it has nothing to hold on to.
@ Which method can separate voices? | ICA | PCA | k-means | LDA || It looks for independent sources.
@ Why does NMF give readable parts? | It can only add, never subtract | It is faster | It sorts | It uses labels || A face is nose plus eyes, not nose minus ear.
@ What do all three have in common? | They write the table as a product of smaller ones | They need labels | They give classes | They scale || Matrix factorisation.

=== ts-global | One model for many time series | 8 | forecasting, global model, lag features, hierarchical, backtest, demand
> Do not train a thousand small models. Put all series into one table and let them learn from each other.
& flow: every shop and day is a row > lags, weekday, shop features > one boosting model > forecast for all
One shop has too little data to learn Christmas. A thousand shops together know it well. The trick is to use values relative to the size of each series.
~~~
import numpy as np, pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor
rng = np.random.default_rng(0); days = pd.date_range("2025-01-01", periods=200)
rows = []
for s in range(40):
    size, week = rng.lognormal(3, .8), 1 + .5 * np.isin(days.dayofweek, [4, 5]) + .15 * np.sin(np.arange(200) / 25)
    rows.append(pd.DataFrame({"shop": s, "day": days, "y": rng.poisson(size * week)}))
d = pd.concat(rows, ignore_index=True); g = d.groupby("shop")["y"]
for k in (7, 14): d[f"lag{k}"] = g.shift(k)
d["avg"] = g.transform(lambda v: v.shift(7).rolling(14).mean()); d["dow"] = d.day.dt.dayofweek; d = d.dropna(); d = d[d.avg > 0]
for k in ("lag7", "lag14"): d[k + "_r"] = d[k] / d.avg                       # relative to the size of the shop
F = ["lag7_r", "lag14_r", "dow"]
for start in ("2025-05-15", "2025-06-15"):                                    # backtest: two different starting days
    a, b = d[d.day < start], d[(d.day >= start) & (d.day < pd.Timestamp(start) + pd.Timedelta(days=7))]
    m = HistGradientBoostingRegressor(max_iter=80, random_state=0).fit(a[F], a.y / a.avg, sample_weight=a.avg); p = m.predict(b[F]) * b.avg
    w = lambda f: (abs(b.y - f).sum() / b.y.sum()).round(3); print(start, " same day last week", w(b.lag7), "  one model for all", w(p))
~~~
% One child knows its own birthday. A whole kindergarten knows how birthdays work.
! For a forecast seven days ahead, only values that are at least seven days old may be used.
? How do you treat a new shop without history? || The global model helps, because it knows how shops behave in general. I give it features such as size, city and type, and take the level from similar shops until there are a few weeks of its own data.
@ Why divide by the average of the shop? | So large and small shops look alike | To save memory | To remove weekends | To sort || The model learns the pattern and not the size.
@ What is a backtest? | Forecasting from several past days as if it were today | Testing the server | Training twice | A test of the last row || So you see if it works in general.
@ Which lag is allowed for 7 days ahead? | 7 or more | 1 | 0 | Any || Newer values are not known yet.

=== hmm | Hidden Markov models | 8 | hmm, viterbi, hidden state, sequence, emission
> You see only the signs. The hidden state behind them changes slowly, and you work out the most likely story.
& flow: hidden: healthy > healthy > ill > ill | flow: seen: normal > cold > dizzy > dizzy
Two tables are enough: how likely a state follows another, and which signs each state shows. The Viterbi method finds the best path without trying them all.
~~~
import numpy as np
A = np.array([[.96, .04], [.06, .94]])             # honest or loaded die: it rarely changes
B = np.array([[1/6] * 6, [.07] * 5 + [.65]])         # the loaded one shows a six two times out of three
start = np.array([.5, .5]); rng = np.random.default_rng(1)
z = [0]; [z.append(int(rng.random() < A[z[-1], 1])) for _ in range(299)]; z = np.array(z); x = np.array([rng.choice(6, p=B[s]) for s in z])
def viterbi(x):
    s, back = np.log(start) + np.log(B[:, x[0]]), []
    for o in x[1:]: m = s[:, None] + np.log(A); back.append(m.argmax(0)); s = m.max(0) + np.log(B[:, o])
    p = [int(s.argmax())]
    for b in back[::-1]: p.append(int(b[p[-1]]))
    return np.array(p[::-1])
def forward(x):
    a, out = start * B[:, x[0]], []
    for i, o in enumerate(x): a = a if i == 0 else (a @ A) * B[:, o]; a /= a.sum(); out.append(a[1])
    return np.array(out)
v = viterbi(x); show = lambda q: "".join("HL"[i] for i in q[60:120])
print("rolled", "".join(str(i + 1) for i in x[60:120])); print("true  ", show(z)); print("found ", show(v))
print("right:", (v == z).mean().round(2), "| judging each roll alone:", (np.where(x == 5, 1, 0) == z).mean().round(2), "| now loaded with chance", forward(x)[-1].round(2))
~~~
% You do not see the weather, but you see whether people come in with wet umbrellas.
! It assumes that only the last state counts. For language that is too little, so networks took over there.
? Where are HMMs still used? || Where the states have a clear meaning and data is small: finding genes, phases of sleep, calm and wild periods on markets, errors in machines, and cleaning up GPS tracks. They are quick, and you can read them.
@ What do you see in an HMM? | Only the signs | The states | Both | Neither || The states are hidden.
@ What does Viterbi find? | The most likely path of states | The average | The next number | The best die || Without trying every path.
@ Why not judge each roll alone? | A single six says little | It is too slow | It needs labels | It is forbidden || The neighbours help to decide.

=== ranking | Learning to rank | 8 | ranking, ndcg, search, pairwise, listwise, relevance
> In search only the order matters, and the first places matter most.
& grid: way, learns from, idea | one by one, a score for each result, predict how good it is | in pairs, which of two is better, swap the wrong ones | whole list, the measure of the list, change what counts at the top
A result on place one is seen by everybody, on place ten by nearly nobody. NDCG gives good results fewer points the lower they stand, and compares with the perfect order.
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression
def ndcg(rel, k=5): d = 1 / np.log2(np.arange(2, k + 2)); g = lambda r: ((2.**r[:k] - 1) * d[:len(r[:k])]).sum(); return g(np.asarray(rel)) / max(g(np.sort(rel)[::-1]), 1e-9)
print("best on top", ndcg([3, 1, 0, 0]), " on place 2", round(ndcg([1, 3, 0, 0]), 2), " on place 4", round(ndcg([1, 0, 0, 3]), 2))
rng = np.random.default_rng(0); Q = 200
X = rng.normal(size=(Q, 10, 4)); s = X @ [1.5, 1, 0, 0] + rng.normal(0, .7, (Q, 10)); rel = np.digitize(s, [0, 1.5, 3])      # 200 searches, 10 results each, marks 0 to 3
P, y = [], []
for q in range(150):
    for i in range(10):
        for j in range(10):
            if rel[q, i] > rel[q, j]: P += [X[q, i] - X[q, j], X[q, j] - X[q, i]]; y += [1, 0]            # which of the two is better?
m = LogisticRegression(fit_intercept=False).fit(P, y); score = X[150:] @ m.coef_[0]
mean = lambda sc: np.mean([ndcg(r[np.argsort(-c)]) for r, c in zip(rel[150:], sc)]).round(3)
print("by chance", mean(rng.random((50, 10))), "| one column", mean(X[150:, :, 0]), "| learned from pairs", mean(score), "| weights", m.coef_[0].round(1))
~~~
% A waiter recommends three dishes. If the best one stands on page nine, nobody will ever eat it.
! Clicks are not the truth. People click on what stands at the top. Correct for the position, or you only learn your old order.
? Why not simply predict clicks with a normal classifier? || That works as a start. But it spends effort on exact chances far down the list, where nobody looks. A ranking loss cares only about the order, and most of all about the top. And results are compared only within the same search.
@ NDCG = 1 means | the perfect order | one result | no clicks | the worst order || It is divided by the best possible value.
@ What does pairwise learning ask? | Which of two results is better? | How good is each one? | How many results are there? | Who clicked? || Then the order follows.
@ Which place counts the most? | The first | The last | All the same | The middle || Lower places are discounted.

=== mixed-effects | Rows in groups: mixed models | 7 | mixed effects, random effects, hierarchical, multilevel, shrinkage, partial pooling
> Small groups borrow strength from all the others, large groups may speak for themselves.
& vs: Too little trust: one average for all schools; ignores real differences | Too much trust: each school alone; 3 pupils decide everything
The way in between is called partial pooling. Each group's estimate is pulled towards the common average, the more so the less data it has.
~~~
import numpy as np
rng = np.random.default_rng(0); G = 200
true = rng.normal(60, 5, G); size = rng.integers(2, 60, G); data = [rng.normal(t, 12, n) for t, n in zip(true, size)]
own = np.array([d.mean() for d in data]); overall = np.concatenate(data).mean()
inside = np.mean([d.var(ddof=1) for d in data]); between = max(own.var() - np.mean(inside / size), .01)
trust = between / (between + inside / size); mixed = trust * own + (1 - trust) * overall
err = lambda e: np.sqrt(np.mean((e - true)**2)).round(2)
print("error: one average for all", err(np.full(G, overall)), "| each alone", err(own), "| in between", err(mixed))
for n in (3, 50): print(f"a group with {n} rows trusts itself {between / (between + inside / n):.0%}")
print("'best' school by its own average has", size[own.argmax()], "pupils and really", true[own.argmax()].round(0), "points; its average was", own[own.argmax()].round(0))
~~~
% A new restaurant with one five-star review, or an old one with 4.7 from two thousand people?
! Treating 30 rows from 3 patients like 30 patients makes you far too sure. Count the groups.
? What is the difference between a fixed and a random effect? || A fixed effect is a value I want to know itself, for example the effect of a medicine. A random effect is one of many exchangeable groups, such as schools. I assume they come from one distribution, and so they can share information.
@ A group with only 2 rows is | pulled strongly to the common average | left alone | deleted | doubled || It knows too little about itself.
@ The top of a list of averages is often full of | very small groups | very large groups | average groups | errors || Luck is loudest where data is small.
@ 10 measurements from each of 5 people are | 5 independent people | 50 independent people | 10 people | 1 person || Rows from the same person are similar.
`);
