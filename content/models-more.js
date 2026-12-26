/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== poly | Bending the line: polynomials and splines | 8 | polynomial regression, spline, nonlinear, interaction, gam
> A linear model can draw curves if you hand it curved ingredients.
& plot: x; y | ~straight line: 0,2 10,6.5 | spline: 0,1 1,3.4 2,5 3,5.4 4,4.7 5,3.8 6,3.6 7,4.4 8,6 9,7.8 10,9
"Linear" means linear in the **weights**. Add x² or x³ as extra columns, and the same method fits a curve. Add x₁ × x₂ and it learns that two things work together, an **interaction**.

High powers swing wildly at the edges. **Splines** join short, gentle curves at chosen points called knots, and stay calm. A model that adds one smooth curve per feature is a **GAM**. It is flexible, and you can still plot and explain each part.
~~~
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, SplineTransformer, StandardScaler
from sklearn.linear_model import Ridge
rng = np.random.default_rng(0)
x = np.sort(rng.uniform(0, 10, 60))[:, None]; f = lambda v: np.sin(v) * 3 + v / 2
y = f(x[:, 0]) + rng.normal(0, .5, 60)
t = np.linspace(0, 10, 200)[:, None]; far = np.array([[11.0]])
for name, m in (("line", make_pipeline(PolynomialFeatures(1), Ridge(1e-3))),
                ("power 12", make_pipeline(StandardScaler(), PolynomialFeatures(12), Ridge(1e-3))),
                ("spline", make_pipeline(SplineTransformer(n_knots=9, extrapolation="linear"), Ridge(1e-2)))):
    m.fit(x, y); print(f"{name:9s} error {np.mean((m.predict(t) - f(t[:, 0]))**2):6.3f}   at x = 11: {m.predict(far)[0]:8.1f} (true {f(11):.1f})")
print(PolynomialFeatures(2).fit(np.zeros((1, 2))).get_feature_names_out(["a", "b"]))
~~~
! Outside the data you trained on, a high power flies off. Never trust it there. Splines with straight ends are safer, but still a guess.
* linear in the weights, not in x
* x² makes curves, a × b makes teamwork
* high powers swing at the edges
* ==splines== = short curves joined smoothly
* use a penalty, choose knots by validation
? Your linear regression has a U shape in its residuals. What do you do? || The link is curved, so I add a squared term or a spline for that feature and check that the pattern disappears and the validation error falls. If several features bend, I try a GAM or boosted trees and compare.
@ Regression with x and x² is still called linear because | It is linear in its weights | It draws a line | It has two features | It has no noise || The weights are only multiplied and added.
@ Compared with a power of 12, a spline is | Calmer at the edges | Always a straight line | Unable to bend | Free of settings || Each piece is a gentle curve.
@ A feature a × b lets the model learn that | The effect of a depends on b | a causes b | a equals b | b is noise || That is an interaction.

=== kernels | The kernel trick in depth | 10 | kernel, svm, rbf, gamma, margin, support vectors
> Lift the points into a higher space where a flat sheet can separate them, without ever going there.
& vs: On a line: red, blue, red; no single cut works | Lifted with x²: blue is low, red is high; one flat cut works
An SVM only ever needs **dot products** between points. A **kernel** computes the dot product they would have in a much larger space, with a simple formula. You get the power without the cost.

The **RBF** kernel is a measure of closeness: 1 for the same point, falling to 0 with distance. **gamma** sets how quickly it falls. **C** sets how much each mistake costs.
~~~
import numpy as np
a, b = np.array([1., 2.]), np.array([3., 1.])
lift = lambda v: np.array([v[0]**2, np.sqrt(2)*v[0]*v[1], v[1]**2])
print("lifted dot product", lift(a) @ lift(b), " kernel shortcut", (a @ b)**2)

from sklearn.datasets import make_circles
from sklearn.svm import SVC
from sklearn.model_selection import cross_val_score
X, y = make_circles(400, noise=.12, factor=.5, random_state=0)
print("linear", cross_val_score(SVC(kernel="linear"), X, y, cv=5).mean().round(2))
for g in (.1, 1, 10, 1000):
    m = SVC(gamma=g).fit(X, y)
    print(f"gamma {g:6}: train {m.score(X, y):.2f}  valid {cross_val_score(SVC(gamma=g), X, y, cv=5).mean():.2f}  support vectors {m.n_support_.sum()}")
~~~
With a huge gamma every point only knows itself. Training is perfect and new points suffer.
! SVMs slow down badly past some tens of thousands of rows, since they compare pairs of points. Use a linear SVM or boosted trees for large data.
* kernel = ==dot product in a bigger space==
* RBF = closeness
* gamma large → wiggly, small → smooth
* C large → fewer mistakes allowed, overfits more
* scale the features first
? What do C and gamma do in an RBF SVM, and how do you set them? || Gamma sets how far one point's influence reaches: large means short reach and a wiggly border. C sets how hard the model tries to classify every training point. I search both on a log scale with cross-validation, because they depend on each other.
@ The kernel trick avoids | Building the high-dimensional features | Using labels | Choosing C | Scaling || It computes their dot product directly.
@ Very large gamma leads to | Overfitting | Underfitting | A straight border | Faster training || Each point only affects its own tiny area.
@ Which points define an SVM's border? | The support vectors | All points equally | The class means | Random ones || Others could move without changing it.

=== multiclass | More than two classes | 8 | multiclass, softmax regression, one vs rest, multilabel, macro average
> One winner among many, or several labels at once? These are two different problems.
& vs: Multiclass: exactly one is right; softmax; cat or dog or bird | Multilabel: any number may be right; one yes or no each; funny and sad and long
**Softmax regression** gives each class a score, turns scores into shares that add to 1, and picks the largest. **One against the rest** trains a yes or no model per class. For several labels at once, use one independent yes or no per label.

To average scores over classes: **macro** treats every class the same, so small classes count. **Micro** and **weighted** follow the large classes.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, f1_score
from sklearn.model_selection import train_test_split
z = np.array([2.0, 1.0, 0.1]); e = np.exp(z - z.max())
print("softmax", (e / e.sum()).round(3), " adds to", (e / e.sum()).sum())

X, y = load_digits(return_X_y=True)
Xa, Xt, ya, yt = train_test_split(X / 16, y, random_state=0)
p = LogisticRegression(max_iter=500).fit(Xa, ya).predict(Xt)
C = confusion_matrix(yt, p); np.fill_diagonal(C, 0)
i, j = np.unravel_index(C.argmax(), C.shape)
print(f"most common mix-up: {i} read as {j}, {C.max()} times")

true, guess = [0]*90 + [1]*10, [0]*90 + [0]*8 + [1]*2            # small class mostly missed
print("weighted F1", round(f1_score(true, guess, average="weighted"), 2), " macro F1", round(f1_score(true, guess, average="macro"), 2))
~~~
The weighted score hides that the small class is mostly missed. The macro score shows it.
! With many classes, look at the confusion matrix before anything else. The mix-ups usually tell you what to fix.
* one right answer → ==softmax==
* several right answers → a sigmoid per label
* macro: every class equal
* weighted: large classes dominate
* read the confusion matrix
? Your 20-class model has 90% accuracy but users complain. What do you check? || The score per class and the confusion matrix. A few large classes may carry the average while small ones fail, or two similar classes may be mixed up all the time. I report macro F1, collect data for weak classes, and consider merging classes that even people confuse.
@ A film can be both comedy and drama. This is | Multilabel | Multiclass | Regression | Clustering || More than one label can be right.
@ Which average shows failure on a rare class best? | Macro F1 | Accuracy | Weighted F1 | Micro F1 || Every class counts equally.
@ Softmax outputs always | Add up to 1 | Are 0 or 1 | Are negative | Equal the scores || They are shares.

=== density | Clusters by density and by tree | 9 | dbscan, hdbscan, hierarchical clustering, dendrogram, linkage
> Not all groups are round. Follow the crowd, or build a family tree.
& tree: all points | group A: a1; a2 | group B: b1; b2, b3
**DBSCAN**: a point with enough neighbours close by is a **core** point. Core points that touch form a group. Points near no core are **noise**. It finds any shape and does not ask how many groups. **HDBSCAN** copes with groups of different density.

**Hierarchical**: start with every point alone and keep joining the two closest groups. The history of joins is a tree, the **dendrogram**. Cut it at any height to get as many groups as you like.
~~~
import numpy as np
from sklearn.cluster import DBSCAN, HDBSCAN, AgglomerativeClustering
from sklearn.datasets import make_moons, make_blobs
from sklearn.metrics import adjusted_rand_score as match
from sklearn.neighbors import NearestNeighbors
rng = np.random.default_rng(0)
X, y = make_moons(400, noise=.06, random_state=0); X = np.vstack([X, rng.uniform(-1.5, 2.5, (20, 2))]); y = np.r_[y, [-1]*20]
d = np.sort(NearestNeighbors(n_neighbors=5).fit(X).kneighbors(X)[0][:, -1])
print("distance to the 5th neighbour: middle", np.median(d).round(2), " 95th percentile", np.percentile(d, 95).round(2))
for eps in (.05, .2, 1.5):
    l = DBSCAN(eps=eps, min_samples=5).fit_predict(X)
    print(f"eps {eps}: groups {l.max() + 1}, noise {np.sum(l == -1)}, match with truth {match(y, l):.2f}")

B, t = make_blobs([200, 200], centers=[[0, 0], [6, 0]], cluster_std=[.3, 1.6], random_state=0)
print("two densities, HDBSCAN:", f"{match(t, HDBSCAN(min_cluster_size=20).fit_predict(B)):.2f}")
M, m = make_moons(300, noise=.04, random_state=0)
for link in ("ward", "single"):
    print(f"moons, tree with {link:6s} joins: {match(m, AgglomerativeClustering(2, linkage=link).fit_predict(M)):.2f}")
~~~
To choose eps, plot the sorted distance to the fifth neighbour and look for the bend.
! Distance stops meaning much in many dimensions. Reduce them first, with PCA or UMAP.
* DBSCAN: enough neighbours → ==core → grow==
* noise points are labelled −1
* eps from the bend in neighbour distances
* dendrogram: cut high = few groups
* ward joins make round groups, single makes chains
? k-means or DBSCAN? || k-means when groups are roughly round, similar in size, and I need every point in a group. DBSCAN when shapes are odd, there is noise to set aside, or I do not know how many groups there are, and the density is fairly even. In high dimensions I reduce first.
@ DBSCAN labels lonely points as | −1, noise | A new group each | 0 | The nearest group || They are left out on purpose.
@ eps set far too large gives | One big group | Only noise | Perfect groups | An error || Everything becomes a neighbour of everything.
@ Cutting a dendrogram higher gives | Fewer groups | More groups | Noise | Smaller distances || More joins have already happened.

=== xgb-deep | How XGBoost really works | 11 | xgboost, gradient boosting, second order, histogram, shrinkage, lightgbm
> Each new tree is fitted to the slope and the curve of the loss, and pays a price for every leaf.
& flow: current guess > slope g and curve h of the loss > best split by gain > leaf value −G / (H + λ) > add a small part of it
For each row, compute **g**, how the loss changes if the guess rises, and **h**, how fast that slope changes. For squared error, g is guess minus truth and h is 1.

A leaf with total G and H gets the value **−G / (H + λ)**. The **gain** of a split is how much the two sides improve on the whole, minus **γ** for adding a leaf. If the gain is negative, do not split.
~~~
import numpy as np
rng = np.random.default_rng(0)
X = rng.uniform(-3, 3, (1500, 3)); logit = 2*np.sin(X[:, 0]) + X[:, 1]*(X[:, 2] > 0)
y = (rng.random(1500) < 1/(1 + np.exp(-logit))).astype(float)
lam, gamma, lr = 1.0, .2, .3
def grow(X, g, h, depth):
    G, H = g.sum(), h.sum(); best = (0, None)
    if depth:
        for j in range(X.shape[1]):
            for c in np.quantile(X[:, j], np.linspace(.05, .95, 19)):          # histogram of cut points
                L = X[:, j] < c; GL, HL = g[L].sum(), h[L].sum()
                gain = .5*(GL**2/(HL+lam) + (G-GL)**2/(H-HL+lam) - G**2/(H+lam)) - gamma
                if gain > best[0]: best = (gain, (j, c, L))
    if best[1] is None: return -G/(H + lam)
    j, c, L = best[1]; return j, c, grow(X[L], g[L], h[L], depth-1), grow(X[~L], g[~L], h[~L], depth-1)
def predict(t, X):
    if not isinstance(t, tuple): return np.full(len(X), t)
    out = np.empty(len(X)); L = X[:, t[0]] < t[1]; out[L], out[~L] = predict(t[2], X[L]), predict(t[3], X[~L]); return out
F = np.zeros(1500); tr = np.arange(1500) < 1000
loss = lambda m: np.mean(np.log(1 + np.exp(-(2*y[m]-1)*F[m])))
for i in range(1, 31):
    p = 1/(1 + np.exp(-F)); t = grow(X[tr], (p - y)[tr], (p*(1-p))[tr], 3); F += lr * predict(t, X)
    if i in (1, 5, 15, 30): print(f"{i:2d} trees: train {loss(tr):.3f}  valid {loss(~tr):.3f}")
~~~
That is a working mini XGBoost. The real one adds speed tricks: cut points from histograms, a learned direction for missing values, and many cores.
## What the main settings mean
«learning_rate»: how much of each tree to keep. «max_depth»: how many features can work together. «min_child_weight»: the least H in a leaf. «subsample» and «colsample_bytree»: randomness. «reg_lambda» and «gamma»: the price of complexity.
! Early stopping needs its own validation set. If you also report the score on it, the score is too good.
* g = slope, h = curve of the loss
* leaf = −G / (H + λ)
* split only if ==gain > γ==
* missing values go the better way
* early stopping picks the number of trees
? Why does XGBoost use the second derivative as well? || The slope says which way to go, and the curve says how far. Together they give the best leaf value directly, like a Newton step, and they work for any smooth loss. It also tells the algorithm how much evidence a leaf holds, which min_child_weight uses.
@ For squared error loss, the leaf value with λ = 0 is | The average of the residuals | The median of y | Always 1 | The maximum || −G/H becomes the mean of truth minus guess.
@ Raising γ makes trees | Smaller | Deeper | Faster to overfit | Random || A split must earn more to be kept.
@ Validation loss rises after tree 200. You should | Stop near 200 | Train to 1,000 | Raise the learning rate | Drop validation || More trees now fit noise.

=== glm | Counts, rates and skewed amounts: GLMs | 9 | generalized linear model, poisson regression, gamma regression, link function, offset
> Not every target is a bell curve. Match the model to the kind of number you predict.
& grid: target, use, link | any number, linear regression, none | yes or no, logistic, log odds | counts: 0 1 2, Poisson, log | positive and skewed, Gamma, log | many zeros and amounts, Tweedie or two models, log
A **generalised linear model** has three parts: a weighted sum, a **link** that turns it into the right range, and a distribution for the noise.

With a log link, effects **multiply**. A weight of 0.10 means about 10.5% more, since e^0.10 is 1.105. If people were observed for different lengths of time, model the **rate** and give each row its exposure.
~~~
import numpy as np
from sklearn.linear_model import PoissonRegressor, LinearRegression
from sklearn.metrics import mean_poisson_deviance
rng = np.random.default_rng(0); n = 4000
age, city = rng.uniform(-1, 1, n), rng.integers(0, 2, n)
months = rng.integers(1, 25, n)                                   # how long each was observed
rate = np.exp(-3 + .8 * city - .5 * age)
claims = rng.poisson(rate * months)
X = np.column_stack([age, city])
m = PoissonRegressor(alpha=0, max_iter=500).fit(X, claims / months, sample_weight=months)
print("weights", m.coef_.round(2), " true: -0.5 and 0.8")
print("living in the city multiplies the rate by", np.exp(m.coef_[1]).round(2))
lin = LinearRegression().fit(X, claims / months, sample_weight=months)
print("smallest predictions: linear", lin.predict(X).min().round(4), " Poisson", m.predict(X).min().round(4))
print("claims: mean", claims.mean().round(2), "variance", claims.var().round(2), "(larger, so use care with p-values)")
~~~
! A Poisson model assumes that the variance equals the mean. Real counts are often more spread out. Then use a negative binomial model, or your error bars will be too small.
* weighted sum → link → right kind of noise
* log link → effects ==multiply==
* e^weight = the factor
* rate = count / exposure
* variance ≫ mean → negative binomial
? Why not predict the number of accidents with ordinary linear regression? || It can predict negative counts, treats an error at 2 like one at 200, and assumes that effects add. Accident counts are whole, never negative, vary more when they are larger, and factors usually multiply. Poisson regression with exposure fits all of that.
@ With a log link, a weight of 0.7 means the target is multiplied by about | 2 | 0.7 | 1.7 | 7 || e to the 0.7 is about 2.01.
@ Two shops were watched for 1 and 12 months. To compare counts you need | An exposure | A larger sample | A square root | One-hot encoding || Counts depend on how long you looked.
@ Which target suits a Gamma model? | Repair cost, always above zero with a long tail | Yes or no | Number of children | Temperature in Celsius || Positive and skewed.

=== gmm | Soft clusters: Gaussian mixtures and EM | 10 | gaussian mixture, em algorithm, soft clustering, bic, latent variable
> k-means says "you belong here". A mixture says "70% here, 30% there".
& cycle: guess the groups > how much does each point belong to each group? > update each group from its points > still changing?
A **Gaussian mixture** says the data came from several bell curves mixed together. We do not know which point came from which. The **EM algorithm** solves this chicken and egg problem by taking turns.

**E step**: with the current curves, work out how much each point belongs to each. **M step**: move and reshape the curves using those shares. It never gets worse, but it can stop at a poor answer, so try several starts.
~~~
import numpy as np
from sklearn.mixture import GaussianMixture
from scipy.stats import norm
rng = np.random.default_rng(0)
x = np.r_[rng.normal(160, 5, 300), rng.normal(178, 7, 200)]
mu, sd, w = np.array([150., 190.]), np.array([10., 10.]), np.array([.5, .5])
for i in range(60):
    r = w * norm.pdf(x[:, None], mu, sd); r /= r.sum(1, keepdims=True)        # E: shares
    n = r.sum(0); mu = (r * x[:, None]).sum(0) / n                             # M: update
    sd = np.sqrt((r * (x[:, None] - mu)**2).sum(0) / n); w = n / len(x)
print("means", mu.round(1), " spreads", sd.round(1), " shares", w.round(2))
print("a height of 168 belongs", (w * norm.pdf(168, mu, sd) / (w * norm.pdf(168, mu, sd)).sum()).round(2))

for k in range(1, 5):
    print(k, "groups, BIC", round(GaussianMixture(k, n_init=3, random_state=0).fit(x[:, None]).bic(x[:, None])))
g = GaussianMixture(2, random_state=0).fit(x[:, None])
print("new made-up heights:", g.sample(4)[0].ravel().round(0))
~~~
The lowest **BIC** suggests how many groups to use: it rewards fit and charges for each extra number.
! If a curve lands on a single point it can shrink to zero width, and the likelihood shoots up. A small minimum spread, «reg_covar», prevents this.
* soft membership, not hard
* E: shares. M: ==update the curves==
* k-means = mixture with equal round groups and hard choices
* choose k with BIC
* can also create new data and spot rare points
? How is k-means related to a Gaussian mixture? || k-means is the special case in which all groups are round with the same size, and each point must belong fully to one of them. The mixture allows stretched groups, different sizes and partial membership, and it gives probabilities. It costs more and has more settings.
@ In the E step you compute | How much each point belongs to each group | New means | The number of groups | The final labels || The groups are held fixed.
@ Lower BIC means | A better balance of fit and simplicity | More groups always | Worse fit | More data || Extra parts must earn their place.
@ EM can end | At a local best, so use several starts | Always at the global best | After one step | With fewer points || The start matters.

=== tsne | Seeing high dimensions: t-SNE and UMAP | 8 | t-sne, umap, manifold learning, embedding visualization
> Flatten a globe onto paper: some distances must break. Know which ones you can trust.
& vs: You can trust: who is near whom; small tight groups | Do not trust: distance between groups; size of a group; the axes
**t-SNE** turns distances into "who would pick whom as a neighbour", and arranges dots on a page so that the same neighbours stay close. **UMAP** has a similar goal, is faster, and keeps a bit more of the overall shape.

**Perplexity** in t-SNE, or **n_neighbors** in UMAP, is roughly how many neighbours each point cares about. Try a few values. If a pattern appears in only one of them, doubt it.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE, trustworthiness
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
X, y = load_digits(return_X_y=True); X, y = X[:500], y[:500]
same = lambda Z: cross_val_score(KNeighborsClassifier(5), Z, y, cv=5).mean().round(2)
P = PCA(2).fit_transform(X)
T = TSNE(2, perplexity=30, init="pca", random_state=0, max_iter=400).fit_transform(X)
print("neighbours share a label:   original", same(X), " PCA", same(P), " t-SNE", same(T))
print("neighbours kept (0 to 1):   PCA", round(trustworthiness(X, P), 3), " t-SNE", round(trustworthiness(X, T), 3))
~~~
## A good recipe
Scale, reduce to about 50 dimensions with PCA, then run t-SNE or UMAP. Colour the dots by what you know. Use the picture to ask questions, not to prove answers.
! Clear blobs can appear in pure noise when perplexity is small. Check any "cluster" in the original data.
* keeps ==neighbours, not distances==
* gaps between groups mean little
* perplexity 5 to 50, try several
* PCA first, then t-SNE or UMAP
* a picture to explore, not a proof
? A colleague shows a UMAP plot and says two groups are "very different because they are far apart". What do you reply? || The distance between groups on such a plot is not reliable, and it changes with the settings and the seed. I would measure the difference in the original space, check whether a simple model can separate the groups, and look at which features differ.
@ In a t-SNE plot, the size of a cluster | Means little | Shows its variance | Shows its importance | Equals its row count || The method evens out densities.
@ Before t-SNE on 5,000 features, first | Reduce with PCA | Add features | One-hot encode | Remove labels || It is faster and less noisy.
@ A pattern visible at only one perplexity is | Suspicious | Proven | The best one | Always real || Real structure should last across settings.

=== arima | ARIMA and exponential smoothing | 10 | arima, exponential smoothing, autocorrelation, stationarity, holt winters, sarima
> Tomorrow looks like today, corrected by recent surprises.
& grid: letter, means, plain words | AR (p), past values, momentum | I (d), differences, look at changes | MA (q), past errors, learn from surprises | seasonal, same but one season back, last December
**Autocorrelation** asks how much today looks like k days ago. A spike at 7 means a weekly rhythm.

**Exponential smoothing** keeps a running level: new level = α × today + (1 − α) × old level. **Holt-Winters** adds a trend and a season. It is simple and very hard to beat for a single series.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 200
season = np.array([0, 2, 4, 3, 1, -5, -5.])
y = 50 + .15*np.arange(n) + season[np.arange(n) % 7] + rng.normal(0, 1.5, n)
acf = lambda s, k: np.corrcoef(s[:-k], s[k:])[0, 1].round(2)
d = np.diff(y)
print("raw: lag 1, 7", acf(y, 1), acf(y, 7), "| differences: lag 1, 7", acf(d, 1), acf(d, 7))

def holt_winters(y, a=.3, b=.05, c=.3, m=7, ahead=14):
    lev, tr, s = y[:m].mean(), (y[m:2*m].mean() - y[:m].mean())/m, list(y[:m] - y[:m].mean())
    for t in range(m, len(y)):
        old = lev; lev = a*(y[t] - s[t-m]) + (1-a)*(lev + tr)
        tr = b*(lev - old) + (1-b)*tr; s.append(c*(y[t] - lev) + (1-c)*s[t-m])
    return np.array([lev + (h+1)*tr + s[len(y) - m + h % m] for h in range(ahead)])
train, test = y[:-14], y[-14:]
print("Holt-Winters error", abs(test - holt_winters(train)).mean().round(2), "| same day last week", abs(test - np.tile(train[-7:], 2)).mean().round(2))

w = np.diff(train[7:] - train[:-7])                                # season out, then trend out
A = np.column_stack([w[1:-1], w[:-2]]); print("AR weights on what is left", np.linalg.lstsq(A, w[2:], rcond=None)[0].round(2))
~~~
In Python, use «statsmodels» for ARIMA with proper intervals, or «statsforecast» for many series at once.
! Forecast intervals should widen as you look further ahead. If they stay the same width, do not trust them.
* ACF spike at 7 = weekly rhythm
* difference until the level stops drifting
* smoothing: α high = quick to react
* Holt-Winters = ==level + trend + season==
* always compare with last season
? How do you choose between ARIMA and boosted trees for forecasting? || For one or a few series with clear patterns, ARIMA or Holt-Winters is quick, needs little data and gives intervals. For many related series with prices, promotions and holidays, one boosted model across all of them usually wins. I compare both with a rolling test against the seasonal naive.
@ α close to 1 in exponential smoothing | Follows the latest value closely | Ignores new data | Removes the season | Gives a flat line || Old levels are forgotten quickly.
@ A strong ACF spike at lag 12 in monthly data suggests | A yearly season | No pattern | A trend only | An error || Twelve months ago looks like now.
@ The "I" in ARIMA handles | A changing level, by taking differences | Interactions | Missing values | Images || It is the number of times you difference.

=== matfac | Matrix factorisation for recommendations | 10 | matrix factorization, embeddings, collaborative filtering, implicit feedback, als, two tower
> Describe each person and each film with a few hidden tastes. A good match has a large dot product.
& flow: person: likes action 0.9, romance 0.1 > dot product > film: action 0.8, romance 0.2 > predicted: 0.74
Most of the table of people by items is empty. Factorisation finds short vectors whose dot products match the ratings we have. Then it fills in the gaps. Nobody names the tastes. They appear by themselves.

Add a **bias** for each person and item: some people rate everything high, and some films are liked by all. Clicks and views are **implicit** feedback: no click does not mean dislike.
~~~
import numpy as np
rng = np.random.default_rng(0)
P, Q = rng.normal(0, 1, (300, 3)), rng.normal(0, 1, (200, 3))
full = 3.5 + rng.normal(0, .4, 300)[:, None] + rng.normal(0, .4, 200) + .5*(P @ Q.T) + rng.normal(0, .3, (300, 200))
u, i = np.where(rng.random(full.shape) < .15); r = full[u, i]           # only 15% is known
cut = rng.random(len(r)) < .8
def train(k, lam=.05, lr=.02, epochs=25):
    U, V = rng.normal(0, .1, (300, k)), rng.normal(0, .1, (200, k)); bu, bi, m = np.zeros(300), np.zeros(200), r[cut].mean()
    for _ in range(epochs):
        for b in np.array_split(rng.permutation(np.where(cut)[0]), 60):
            a, c = u[b], i[b]; e = r[b] - (m + bu[a] + bi[c] + (U[a]*V[c]).sum(1)); g = e[:, None]
            dU, dV = g*V[c] - lam*U[a], g*U[a] - lam*V[c]
            np.add.at(U, a, lr*dU); np.add.at(V, c, lr*dV); np.add.at(bu, a, lr*(e - lam*bu[a])); np.add.at(bi, c, lr*(e - lam*bi[c]))
    p = m + bu[u] + bi[i] + (U[u]*V[i]).sum(1)
    return np.sqrt(np.mean((p - r)[~cut]**2)), V
print("guess the average:", np.sqrt(np.mean((r[cut].mean() - r[~cut])**2)).round(3))
for k in (1, 3, 20): print(f"{k:2d} hidden tastes: error on held-out ratings {train(k)[0]:.3f}")
~~~
Modern systems use the same idea at scale. A **two-tower** network turns user features into one vector and item features into another, and a vector index finds the best matches in milliseconds.
! Split by time, not at random. Otherwise the model uses tomorrow's likes to predict today's.
* person vector · item vector = match
* add biases for generous people and popular items
* no click ≠ dislike
* too many tastes → ==overfits==
* two towers: works for new items with features
? What does it mean that no click is not the same as dislike? || The person may never have seen the item. If I train on "clicked is 1, everything else 0", I teach the model that unseen means bad. So I sample some unclicked items as weak negatives, give clicks more weight, or use only items that were actually shown.
@ The predicted rating comes from | Average, biases and a dot product | Only the item's average | A decision tree | A distance in kilometres || Each part explains some of the rating.
@ A new film with no ratings is a problem for plain factorisation because | It has no learned vector | It is unpopular | Its bias is large | It is too long || Item features, as in two towers, solve this.
@ Going from 3 to 200 hidden tastes on small data usually | Overfits | Always helps | Removes bias | Speeds it up || There are more numbers than the data can support.

=== anomaly | Finding what does not belong | 9 | anomaly detection, isolation forest, one-class, local outlier factor, autoencoder, novelty
> Learn what normal looks like, then measure how far each case is from it.
& tree: do you have labels? | yes, enough: classifier for rare cases | only normal examples: model of normal | none: isolation forest; distance to neighbours
**Isolation forest**: cut the data at random. Odd points end up alone after few cuts. **Local outlier factor**: compare how crowded it is around a point with how crowded it is around its neighbours. **Reconstruction**: compress and rebuild. What does not fit the usual pattern is rebuilt badly.
~~~
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from sklearn.decomposition import PCA
from sklearn.metrics import average_precision_score as ap
rng = np.random.default_rng(0)
t = rng.normal(0, 1, (1000, 2))
normal = np.column_stack([t[:, 0], t[:, 0]*.9 + rng.normal(0, .15, 1000), t[:, 1], t[:, 1] - t[:, 0] + rng.normal(0, .15, 1000)])
odd = rng.normal(0, 1, (20, 4))                        # each value is normal, the combination is not
X, y = np.vstack([normal, odd]), np.r_[np.zeros(1000), np.ones(20)]
print("largest single value among odd ones:", abs(odd).max().round(1), " among normal:", abs(normal).max().round(1))
pca = PCA(2).fit(normal)
s = {"one column at a time": abs((X - X.mean(0)) / X.std(0)).max(1),
     "isolation forest": -IsolationForest(random_state=0).fit(X).score_samples(X),
     "local outlier factor": -LocalOutlierFactor(20).fit(X).negative_outlier_factor_,
     "rebuild error (PCA)": ((X - pca.inverse_transform(pca.transform(X)))**2).sum(1)}
for k, v in s.items(): print(f"{k:21s} average precision {ap(y, v):.2f}")
~~~
Checking columns one by one finds nothing here. The odd points break the **relationships**, not the ranges.
! Unusual is not the same as bad. A rare event can be a sale, not a fraud. Always let people judge a sample.
* learn normal, measure distance
* isolation: ==few cuts to be alone==
* watch combinations, not only columns
* set the cut-off by how many cases people can check
* few labels? use them to tune and test
? How do you test an anomaly detector when you have no labels? || I have experts review the top cases and a random sample to estimate precision, plant some realistic fake anomalies to see how many are caught, and check that alerts are stable from day to day. Each reviewed case becomes a label for a later supervised model.
@ In an isolation forest, odd points have | Short paths | Long paths | No path | Equal paths || They are separated quickly.
@ Each value is normal but the combination is odd. Which fails? | Checking each column alone | Rebuild error | Local outlier factor | A joint model || The ranges look fine one at a time.
@ The team can review 50 alerts a day. Set the threshold to | Give about 50 alerts | Flag everything | 0.5 always | Flag nothing || Capacity decides the useful cut-off.

=== gp | Gaussian processes | 10 | gaussian process, kernel, uncertainty, bayesian optimization, kriging
> A Gaussian process predicts a curve and tells you exactly where it is unsure.
& plot: x; prediction | mean: 0,2 1,3.2 2,4.4 3,4.6 4,4 5,3.2 6,3 7,3.3 8,4 9,4.6 10,4.8 | ~upper: 0,4 1,3.5 2,4.5 3,4.8 4,5 5,4.6 6,3.1 7,4.2 8,5.6 9,6.6 10,7.2 | ~lower: 0,0 1,2.9 2,4.3 3,4.4 4,3 5,1.8 6,2.9 7,2.4 8,2.4 9,2.6 10,2.4 | dots data: 1,3.2 2,4.4 3,4.6 6,3
Say that nearby inputs should have similar outputs. The **kernel** states how similar and how near. From that and a few data points, the maths gives a full bell curve at every x: a mean and a spread. Near the data the band is thin, and far away it grows.
~~~
import numpy as np
rng = np.random.default_rng(0)
f = lambda x: np.sin(x) + x / 5
k = lambda a, b, ell=1.0: np.exp(-.5 * (a[:, None] - b)**2 / ell**2)
X = np.array([1., 2., 3., 6., 7.]); y = f(X) + rng.normal(0, .05, 5)
T = np.array([2.5, 4.5, 6.5, 12.0])
K = k(X, X) + .05**2 * np.eye(5)
mean = k(T, X) @ np.linalg.solve(K, y)
var = 1 - np.sum(k(T, X) * np.linalg.solve(K, k(X, T)).T, axis=1)
for t, m, s in zip(T, mean, np.sqrt(var)): print(f"x = {t:4}: {m:6.2f} plus or minus {1.96*s:.2f}   truth {f(t):.2f}")

def evidence(ell):                                     # how well a length scale explains the data
    K = k(X, X, ell) + .05**2 * np.eye(5)
    return -.5 * y @ np.linalg.solve(K, y) - .5 * np.linalg.slogdet(K)[1]
print({e: evidence(e).round(1) for e in (.2, .5, 1, 2, 5)})
~~~
Settings such as the length scale are chosen by the **evidence**, so no validation set is needed.
## Where they shine
Small data, costly experiments, and Bayesian optimisation. Exact ones need n³ time, so beyond a few thousand rows you need approximations.
! Far from the data the prediction returns to the prior mean with a wide band. That is honest, not a bug.
* kernel = ==how alike are two inputs?==
* gives mean + uncertainty
* thin band near data, wide far away
* great for few, costly points
* n³ cost, so small data
? Each lab experiment costs 5,000 euros. How can a Gaussian process help? || I fit it to the experiments so far. It predicts the result for untried settings and says how sure it is. I run the next experiment where the expected gain is largest, which is either promising or uncertain, update, and repeat. This often needs far fewer runs than a grid.
@ Far from any data, a Gaussian process | Becomes very unsure | Is very sure | Crashes | Predicts the maximum || The band widens to the prior.
@ A larger length scale gives | Smoother curves | Wilder curves | No curve | Less data || Points influence each other from further away.
@ Main limit of exact Gaussian processes? | Cost grows with the cube of the rows | No uncertainty | Only two features | Needs labels in text || Solving the n by n system is slow.

=== survival | Time until something happens | 9 | survival analysis, kaplan meier, censoring, hazard, cox regression, churn
> "Not yet" is information. Survival methods use it, while ordinary averages throw it away.
& plot: months; still active | plan A: 0,1 2,0.9 4,0.78 6,0.7 8,0.62 10,0.57 12,0.52 | plan B: 0,1 2,0.8 4,0.6 6,0.45 8,0.35 10,0.28 12,0.22
Some customers have left. Others are still here, so all we know is that they stayed **at least** this long. That is **censoring**. Dropping them, or treating today as their end, makes the time look too short.

**Kaplan-Meier** steps through time: at each departure, multiply by the share that stayed, counting only those still being watched. The **hazard** is the risk right now for those still here. **Cox regression** says how features multiply that hazard.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 3000
true = rng.exponential(12, n)                           # months until leaving, mean 12
seen_for = rng.uniform(0, 18, n)                        # when each customer joined
time, left = np.minimum(true, seen_for), true <= seen_for
print(f"{1 - left.mean():.0%} have not left yet")
print("average of those who left", time[left].mean().round(1), "| treating today as the end", time.mean().round(1), "| truth 12")
print("total time / departures:", (time.sum() / left.sum()).round(1))

def kaplan_meier(time, event):
    S, out = 1.0, []
    for t in np.unique(time[event]):
        S *= 1 - (event & (time == t)).sum() / (time >= t).sum(); out.append((t, S))
    return np.array(out)
c = kaplan_meier(time, left)
for m in (3, 6, 12): print(f"still here after {m:2d} months: {c[c[:, 0] <= m][-1, 1]:.2f}   truth {np.exp(-m / 12):.2f}")
print("median stay", c[c[:, 1] <= .5][0, 0].round(1), " truth", (12 * np.log(2)).round(1))
~~~
In Python, use «lifelines» or «scikit-survival».
! The method assumes that people who drop out of view are like those who stay. If sick patients leave the study early, the curve is too hopeful.
* censored = ==has not happened yet==
* never drop them
* Kaplan-Meier: multiply the shares that stayed
* hazard = risk now, for those still here
* Cox: features multiply the hazard
? Why not just model "left within 12 months: yes or no"? || People who joined 5 months ago have no answer yet, so I would have to throw them away, and I lose when each departure happened. Survival methods use everyone for as long as they were watched, and give the risk at every point in time.
@ A customer still active after 8 months is | Censored at 8 months | An error | Lost at 8 months | Ignored || We know the stay is at least 8.
@ Averaging only those who left makes the stay look | Too short | Too long | Correct | Infinite || Long stayers have not left yet.
@ A hazard ratio of 2 means | Twice the risk at any moment | Twice the lifetime | 2% risk | Half the risk || It multiplies the current risk.

=== bandits | Bandits: learn while you earn | 9 | multi-armed bandit, exploration, exploitation, thompson sampling, ucb, epsilon greedy
> Try new things to learn, use what works to earn. A bandit balances both, all the time.
& cycle: choose an option > see the reward > update your belief > choose again
An A/B test splits traffic evenly until the end, even when one side is clearly worse. A **bandit** moves traffic towards the better option as it learns.

**Epsilon-greedy**: mostly the best so far, sometimes a random one. **UCB**: be hopeful about options you know little about. **Thompson sampling**: draw a guess from your belief about each option and take the highest. It is simple and hard to beat.
~~~
import numpy as np
rates = np.array([.04, .05, .07, .045]); best = rates.max()
def play(rule, steps=8000, seed=0):
    rng = np.random.default_rng(seed); win, n = np.zeros(4), np.zeros(4); lost = 0
    for t in range(1, steps + 1):
        a = rule(win, n, t, rng); r = rng.random() < rates[a]
        win[a] += r; n[a] += 1; lost += best - rates[a]
    return lost, n
even = lambda w, n, t, g: t % 4
eps  = lambda w, n, t, g: g.integers(4) if g.random() < .1 else np.argmax(w / np.maximum(n, 1))
ucb  = lambda w, n, t, g: np.argmin(n) if n.min() == 0 else np.argmax(w/n + np.sqrt(.12*np.log(t)/n))
ts   = lambda w, n, t, g: np.argmax(g.beta(1 + w, 1 + n - w))
for name, r in (("even split", even), ("epsilon-greedy", eps), ("UCB", ucb), ("Thompson", ts)):
    runs = [play(r, seed=s) for s in range(4)]
    print(f"{name:15s} sales lost {np.mean([x[0] for x in runs]):5.0f}   share given to the best {np.mean([x[1][2] / 8000 for x in runs]):.0%}")
~~~
**Regret** is what you lost by not always choosing the best. Good methods make it grow slower and slower.
## Contextual bandits
They also look at the situation, such as the time of day or the kind of user, and choose per case. News pages and adverts use them.
! Bandits suit quick rewards. If the effect shows after weeks, or you need a clean estimate of the difference, run an A/B test.
* explore = learn, exploit = earn
* regret = loss from ==not picking the best==
* Thompson: sample a belief, pick the highest
* context → choose per situation
* slow rewards or clean proof → A/B test
? When would you use a bandit in place of an A/B test? || When there are many options, rewards arrive fast, and showing a worse option costs money, such as headlines or banners that live for a day. When I need to understand the effect, or it changes over weeks, or many metrics matter, I prefer a fixed test.
@ Thompson sampling explores because | Uncertain options sometimes draw high values | It picks at random always | It ignores rewards | It has a timer || As doubt shrinks, so does exploring.
@ Regret measures | Reward lost compared with always choosing the best | The number of errors | Time taken | Variance || Lower is better.
@ Rewards appear after 60 days. Better to use | An A/B test | Epsilon-greedy | UCB | Thompson || The bandit cannot learn in time.

=== rl | Reinforcement learning basics | 11 | reinforcement learning, q-learning, policy, mdp, bellman, reward
> No teacher gives the right move. You act, you get rewards, and you learn which choices pay off later.
& cycle: see the state > choose an action > get a reward and a new state > update what you know
A **policy** says what to do in each state. The **value** of a state is the total reward you expect from there on, with later rewards counted a little less by the **discount** γ.

The **Bellman** idea: the value of now is the reward now plus the value of what comes next. **Q-learning** stores a value for each state and action, and nudges it towards reward + γ × best next value.
~~~
import numpy as np
grid = ["S..#", ".#..", "...G"]                       # S start, # wall, G goal
R, C = 3, 4; moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]; arrows = "^v<>"
def step(s, a):
    r, c = s[0] + moves[a][0], s[1] + moves[a][1]
    if not (0 <= r < R and 0 <= c < C) or grid[r][c] == "#": r, c = s      # bump: stay
    return (r, c), (10 if grid[r][c] == "G" else -1), grid[r][c] == "G"
rng = np.random.default_rng(0); Q = np.zeros((R, C, 4)); steps = []
for ep in range(400):
    s, done, n = (0, 0), False, 0
    while not done and n < 100:
        a = rng.integers(4) if rng.random() < max(.05, 1 - ep/150) else Q[s].argmax()
        s2, r, done = step(s, a)
        Q[s][a] += .3 * (r + .95 * (0 if done else Q[s2].max()) - Q[s][a])      # the Q-learning update
        s, n = s2, n + 1
    steps.append(n)
print("steps to the goal: first 10 tries", np.mean(steps[:10]), " last 10", np.mean(steps[-10:]))
for r in range(R): print(" ".join(grid[r][c] if grid[r][c] in "#G" else arrows[Q[r, c].argmax()] for c in range(C)))
~~~
## Beyond tables
**DQN** replaces the table with a network. **Policy gradient** methods change the policy directly, and **PPO** does so in small safe steps. Training language models from human preferences uses these ideas.
! You get what you reward, not what you want. A cleaning robot paid per piece of dirt may tip out the bin to clean it again.
* state → action → reward → next state
* value = reward now + ==γ × value next==
* Q-learning: learn the value of each action
* explore early, exploit later
* the reward design is the hard part
? What makes reinforcement learning harder than supervised learning? || No one says which action was right. Rewards can come much later, so it is unclear which step earned them. The data depends on the agent's own behaviour, so it must explore, and training is unstable. It also needs very many tries, which is why simulators are so useful.
@ A discount of γ = 0 makes the agent | Care only about the next reward | Plan far ahead | Never explore | Ignore rewards || Future rewards count for nothing.
@ In Q-learning the target is | Reward plus γ times the best next value | The label | The average reward | The number of steps || That is the Bellman idea.
@ An agent finds a trick to score without doing the task. This is | Reward hacking | Overfitting only | Exploration | Discounting || The reward did not match the goal.

=== graph-ml | Learning on graphs | 9 | graph, pagerank, node embedding, community detection, link prediction, network analysis
> Sometimes who you are connected to says more than who you are.
& hub: Ana | Leo | Mei | Omar | Sara
A graph has **nodes** (people, pages, molecules) and **edges** (friendships, links, bonds). Useful simple features: **degree**, how many connections; **shared neighbours**, how many friends two people have in common; **PageRank**, important if important nodes point to you.

**Node embeddings**, such as node2vec, walk around the graph and treat the walks as sentences. Nodes that appear together get similar vectors.
~~~
import numpy as np
edges = [(0,1),(0,2),(1,2),(1,3),(2,3), (4,5),(4,6),(5,6),(5,7),(6,7), (3,4)]      # two groups and one bridge
A = np.zeros((8, 8)); [A.__setitem__((a, b), 1) or A.__setitem__((b, a), 1) for a, b in edges]
print("degree", A.sum(1).astype(int))

P = A / A.sum(0); rank = np.full(8, 1/8)
for _ in range(50): rank = .15/8 + .85 * P @ rank              # PageRank: follow links, sometimes jump
print("PageRank", rank.round(3))

L = np.diag(A.sum(1)) - A                                       # the graph Laplacian
print("two groups found by the second eigenvector:", (np.linalg.eigh(L)[1][:, 1] > 0).astype(int))

common = A @ A; np.fill_diagonal(common, 0); common[A == 1] = 0
i, j = np.unravel_index(common.argmax(), common.shape)
print(f"suggest a link between {i} and {j}: {int(common[i, j])} shared neighbours")

H = np.eye(8)                                                   # message passing, the heart of a GNN
for _ in range(2): H = (A + np.eye(8)) @ H; H /= H.sum(1, keepdims=True)
print("after 2 rounds node 0 has heard from", int((H[0] > 0).sum()), "nodes")
~~~
A **graph neural network** repeats one step: gather messages from your neighbours, mix them with your own, and update. After k rounds a node knows about everything within k steps.
! Splitting nodes at random leaks, since neighbours in training and test share information. Remove the edges between them, or split by time.
* node, edge, degree
* PageRank: ==important friends make you important==
* shared neighbours → likely new link
* GNN: gather, mix, update
* too many rounds: all nodes look alike
? How could a graph help to find fraud? || Fraudsters share things: devices, addresses, cards. I connect accounts through those shared items and add features such as the number of accounts per device, distance to known fraud, and the size of the connected group. An account that looks normal alone can stand out by its company.
@ After 3 rounds of message passing a node knows about nodes up to | 3 steps away | 1 step away | Everywhere | 9 steps away || Each round reaches one step further.
@ PageRank gives a high score to pages that | Important pages link to | Have the most text | Are newest | Link to many others || Importance flows along links.
@ Too many rounds in a graph network cause | All nodes to look the same | Faster learning | More edges | Better detail || This is called over-smoothing.
`);
