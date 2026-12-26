/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== linreg | Linear regression | 9 | linear regression, least squares, multicollinearity, regression
> Draw the line that makes the squared misses as small as possible.
& plot: size; price | line: 1,1.5 9,8.7 | dots homes: 1.5,2.3 2.5,2.2 3.5,4.4 4.5,4.1 5.5,6.3 6.5,5.7 7.5,8 8.5,7.6
The prediction is an intercept plus each feature times its weight. A weight reads as "holding the others fixed, one more unit of this feature goes with this much change in y".

## Assumptions, in plain words
The relationship is a straight line, errors are independent, their spread is constant, and for small-sample p-values they are roughly normal. The features themselves do not have to be normal.

**Multicollinearity**: when two features carry the same information, their weights become unstable. Predictions can still be fine. Check with VIF, where values above about 5 to 10 are a warning.
~~~
import numpy as np
rng = np.random.default_rng(0)
size = rng.uniform(50, 200, 80)
rooms = np.round(size / 30 + rng.normal(0, .7, 80))
price = 2.0 * size + 10 * rooms + 50 + rng.normal(0, 15, 80)

X = np.column_stack([np.ones(80), size, rooms])
w, *_ = np.linalg.lstsq(X, price, rcond=None)
print("intercept, per sqm, per room:", w.round(2))
resid = price - X @ w
print("R2:", round(1 - resid.var() / price.var(), 3))
~~~
! A coefficient is an association given the other features. It is not proof that changing the feature changes y.
* ŷ = b + w₁x₁ + w₂x₂
* minimise ==squared residuals==
* plot residuals: want a shapeless cloud
* VIF high → unstable weights
* outliers pull the line hard
? What do you look at after fitting a linear regression? || Residuals against predictions for curves or funnels, influential points, VIF for collinearity, and error on held-out data. Then the coefficients with their intervals, checking that signs make sense.
@ A funnel shape in the residual plot suggests | Error spread is not constant | A perfect fit | Collinearity | Leakage || This is called heteroscedasticity. A log transform of y or robust errors can help.
@ Two features are almost identical. The main effect is | Unstable coefficients | Zero error | Larger dataset | Better p-values || The model cannot decide how to share the credit.
@ Linear regression requires | The errors, not the features, to be roughly normal for small-sample tests | All features to be normal | No categorical data | At least 1,000 rows || The normality assumption is about errors.

=== logreg | Logistic regression | 9 | logistic regression, sigmoid, log loss, odds, classification
> A linear score squeezed into a probability between 0 and 1.
& plot: score; probability | S curve: -6,0 -4,.02 -3,.05 -2,.12 -1,.27 0,.5 1,.73 2,.88 3,.95 4,.98 6,1 | ~cut at 0.5: -6,.5 6,.5
Compute a weighted sum, then pass it through the **sigmoid**: 1 / (1 + e^(-z)). Train it with **log loss**, which punishes confident wrong answers very hard.

A weight acts on the **log odds**. Taking e^weight gives the **odds ratio**: 1.5 means each extra unit multiplies the odds by 1.5.
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
hours = rng.uniform(0, 10, 200)
passed = (rng.random(200) < 1 / (1 + np.exp(-(hours - 5)))).astype(int)
m = LogisticRegression().fit(hours.reshape(-1, 1), passed)
print("odds ratio per hour:", np.exp(m.coef_[0, 0]).round(2))
print("P(pass) at 3h and 7h:", m.predict_proba([[3], [7]])[:, 1].round(2))

loss = lambda y, p: -(y*np.log(p) + (1-y)*np.log(1-p))
print("truth 1, said 0.9:", loss(1, .9).round(2), " said 0.01:", loss(1, .01).round(2))
~~~
## Still a top choice
It is fast, explainable, often well calibrated and a strong baseline. The boundary is a straight line in feature space, so curves need added features or another model.
! An odds ratio of 2 does not mean the probability doubles. Odds of 1 to 1 going to 2 to 1 is 50% going to 67%.
* z = w·x + b → σ(z) = 1 / (1 + e^−z)
* σ(0) = 0.5
* loss = ==log loss== (cross-entropy)
* e^w = odds ratio
* more than two classes → softmax
? Why not use linear regression for classification? || It can predict below 0 or above 1, extreme points tilt the line, and squared error does not suit yes/no outcomes. Logistic regression keeps outputs in range and its log loss is convex, so training finds the global best.
@ Sigmoid of 0 is | 0.5 | 0 | 1 | -1 || 1 / (1 + 1) = 0.5.
@ A weight of 0.7 has odds ratio about | 2.0 | 0.7 | 1.4 | 0.5 || e^0.7 is about 2.01.
@ Log loss is largest when the model is | Confident and wrong | Unsure | Confident and right | Slightly wrong || The penalty grows without limit as the predicted chance of the truth nears zero.

=== knn-nb-svm | kNN, naive Bayes and SVM | 9 | knn, naive bayes, svm, support vector machine, kernel
> Three classic ideas: copy your neighbours, count the evidence, or draw the widest road.
& vs: kNN: look at the closest examples; copy their vote | Naive Bayes: add up the evidence; word by word | SVM: draw a border; with the widest margin
**kNN** stores the data and lets the k closest points vote. Small k is jumpy, large k is smooth. Prediction is slow on big data, and it struggles with many features.

**Naive Bayes** multiplies the evidence from each feature as if features were independent. That is rarely true, yet it works well for text and needs little data.

**SVM** finds the boundary with the widest margin. Only the closest points, the **support vectors**, matter. The **kernel trick** gives curved boundaries without building the extra features.
~~~
from sklearn.datasets import make_moons
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
X, y = make_moons(400, noise=.25, random_state=0)
for name, m in {"kNN k=1": KNeighborsClassifier(1), "kNN k=15": KNeighborsClassifier(15),
                "naive Bayes": GaussianNB(), "SVM linear": SVC(kernel="linear"),
                "SVM rbf": SVC()}.items():
    print(f"{name:12s} {cross_val_score(m, X, y, cv=5).mean():.3f}")
~~~
% SVM is planning the widest possible road between two villages. Only the houses at the roadside decide where it goes.
! In naive Bayes a word never seen in training gives probability zero and wipes out everything else. Laplace smoothing adds one to each count.
* kNN: no training, slow predict, ==scale first==
* small k = high variance, large k = high bias
* NB: assumes independence, great text baseline
* SVM: widest margin, kernel = curved boundary
? What is the curse of dimensionality? || With many features, space becomes so large that points are far apart and distances look alike. Nearest-neighbour methods lose meaning and need far more data. Feature selection, PCA or models that do not rely on distance help.
@ kNN with k = 1 tends to | Overfit | Underfit | Ignore the data | Train slowly || Each point follows its single nearest neighbour, noise included.
@ "Naive" in naive Bayes means | Features are assumed independent given the class | It needs no data | It uses one feature | It ignores priors || That assumption makes the maths simple.
@ In an SVM, moving a point far from the boundary | Usually changes nothing | Always moves the boundary | Adds a class | Breaks training || Only support vectors define the boundary.

=== trees | Decision trees | 8 | decision tree, gini, entropy, information gain
> A tree is a game of twenty questions that the data writes for you.
& tree: distance over 40 km? | no: weekend?; no: on time; yes: late | yes: rain?; no: on time; yes: late
At each step the tree tries many splits and keeps the one that makes the groups purest. Purity is measured by **Gini**, 1 minus the sum of squared class shares, or by **entropy**.

Trees need no scaling, handle curves and interactions, and are easy to read. Alone, they overfit and change a lot when the data changes a little.
~~~
def gini(groups):
    total = sum(map(sum, groups))
    return sum(sum(g)/total * (1 - sum((c/sum(g))**2 for c in g)) for g in groups)

print("before split:", gini([[5, 5]]))
print("split A:", round(gini([[4, 1], [1, 4]]), 3))
print("split B:", round(gini([[5, 2], [0, 3]]), 3), "(lower is purer)")

from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text
d = load_iris()
t = DecisionTreeClassifier(max_depth=2, random_state=0).fit(d.data, d.target)
print(export_text(t, feature_names=list(d.feature_names)))
~~~
! A tree cannot predict beyond the range it saw. For growing sales, it repeats the last level it knew.
* split → lowest weighted ==Gini== or entropy
* Gini = 1 − Σp²; pure = 0; 50/50 = 0.5
* control: max_depth, min_samples_leaf, pruning
* no scaling needed
* cannot extrapolate
? How does a decision tree choose a split? || For each feature it tries thresholds, computes the weighted impurity of the two child groups, and picks the split that reduces impurity the most. For regression it reduces squared error. It is greedy, so it does not look ahead.
@ Gini of a node with 5 yes and 5 no? | 0.5 | 0 | 1 | 0.25 || 1 - (0.25 + 0.25) = 0.5.
@ Best single control for an overfit tree? | Limit depth or minimum leaf size | Scale the features | Add more classes | Raise the learning rate || Smaller trees memorise less.
@ Why do trees not need scaling? | Splits only use the order of values | They use distances | They normalise inside | They only take categories || Any order-preserving change gives the same splits.

=== forests | Random forests and bagging | 8 | random forest, bagging, ensemble, feature importance
> Ask many different trees and take the vote. Their mistakes cancel out.
& flow: random rows, random features > tree 1, tree 2 … tree 300 > vote > answer
**Bagging** trains each tree on a random sample of rows drawn with replacement. A **random forest** also shows each split only a random subset of features. This keeps trees different, and averaging different trees lowers variance.

Each tree leaves out about 37% of rows. Those **out-of-bag** rows give a free validation score.
~~~
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.inspection import permutation_importance
d = load_breast_cancer()
print("one tree", cross_val_score(DecisionTreeClassifier(random_state=0), d.data, d.target, cv=5).mean().round(3))
Xtr, Xte, ytr, yte = train_test_split(d.data, d.target, random_state=0)
rf = RandomForestClassifier(150, oob_score=True, random_state=0).fit(Xtr, ytr)
print("forest out-of-bag", round(rf.oob_score_, 3))
imp = permutation_importance(rf, Xte, yte, n_repeats=5, random_state=0).importances_mean
for i in imp.argsort()[::-1][:3]:
    print(" ", d.feature_names[i], imp[i].round(3))
~~~
% One friend guessing the number of sweets in a jar is often far off. The average of fifty friends is usually close.
! Built-in importance favours features with many distinct values. Prefer permutation importance on held-out data or SHAP values.
* bagging = random rows, with replacement
* forest = bagging + ==random features per split==
* more trees: safer, slower, not more overfit
* OOB ≈ free validation (about 37% left out)
* importance: use permutation or SHAP
? Why is a random forest better than one tree? || A deep tree has low bias but high variance. Averaging many trees trained on different rows and feature subsets keeps bias low and cuts variance, because their errors are only partly correlated.
@ Why sample features at each split? | To make the trees less alike | To save memory only | To handle missing data | To scale features || Averaging helps most when errors are not correlated.
@ Adding more trees to a forest usually | Levels off without overfitting more | Overfits badly | Raises bias a lot | Makes it linear || The average settles down. The cost is time.
@ Out-of-bag score comes from | Rows a tree did not train on | The test set | Training rows | Random labels || Each tree is checked on its own left-out rows.

=== boosting | Gradient boosting: XGBoost, LightGBM, CatBoost | 10 | xgboost, lightgbm, catboost, gradient boosting, boosting
> Build small trees one after another, each fixing what is still wrong.
& flow: first guess > what is left? > tree 2 fixes some > what is left? > tree 3 fixes some > add all up
& bars: error after tree 1 100 | after tree 5 60 | after tree 50 22 | after tree 300 14
Start with a simple guess. Fit a small tree to the errors, add a fraction of it, repeat. That fraction is the **learning rate**. Boosting mainly lowers bias, while forests lower variance.

Boosted trees remain a very strong default for tabular business data.
~~~
import numpy as np
from sklearn.tree import DecisionTreeRegressor
rng = np.random.default_rng(0)
x = np.sort(rng.uniform(0, 6, 200)).reshape(-1, 1)
y = np.sin(x[:, 0]) + rng.normal(0, .2, 200)
pred, lr = np.full(200, y.mean()), 0.3
for i in range(1, 31):
    tree = DecisionTreeRegressor(max_depth=2).fit(x, y - pred)   # learn the leftovers
    pred += lr * tree.predict(x)
    if i in (1, 5, 30):
        print(f"after {i:2d} trees, training MSE {np.mean((y - pred)**2):.3f}")
~~~
## Tuning order
Set a learning rate near 0.05, use **early stopping** to find the number of trees, then tune depth or leaves, minimum child size, row and column sampling, then L1 and L2. **LightGBM** is quick on large data, **CatBoost** handles categories well, **XGBoost** is mature and widely used.
% A golfer putts, sees how far is left, then putts again. Each stroke fixes the last one's error.
! Unlike a forest, too many boosting rounds do overfit. Use early stopping on validation data.
* forest = parallel, cuts variance
* boosting = ==one after another==, cuts bias
* small learning rate + more trees
* early stopping always
* fits negative gradient (residuals for squared error)
? Random forest or XGBoost? || Forest when I want a strong result with little tuning. Boosting when accuracy matters and I can tune with early stopping. On small noisy data a forest is safer. I would run both against a linear baseline and also weigh speed and explainability.
@ In boosting each new tree is fitted to | The current errors | A random label set | The original target only | The test set || For squared loss, the negative gradient is the residual.
@ Lowering the learning rate usually needs | More trees | Fewer trees | No validation | Feature scaling || Smaller steps need more of them.
@ Which can overfit by adding more trees? | Gradient boosting | Random forest | Both equally | Neither || Boosting keeps chasing leftover noise.

=== clustering | Clustering: k-means, DBSCAN, hierarchical | 9 | clustering, k-means, dbscan, segmentation, unsupervised
> Find groups nobody labelled, then check whether the groups are useful.
& cycle: place k centres > each point picks the nearest > move centres to the middle
**k-means**: choose k centres, assign each point to the nearest, move each centre to its group's mean, repeat until it settles. It likes round, similar-sized groups and needs scaled data.

**DBSCAN** grows groups from dense areas and marks loners as noise. It finds odd shapes and does not need k. **Hierarchical** clustering builds a tree you can cut at any level.
~~~
from sklearn.datasets import make_blobs, make_moons
from sklearn.cluster import KMeans, DBSCAN
from sklearn.metrics import silhouette_score, adjusted_rand_score
X, _ = make_blobs(300, centers=4, random_state=7)
for k in range(2, 7):
    km = KMeans(k, n_init=10, random_state=0).fit(X)
    print(k, "inertia", round(km.inertia_), "silhouette", f"{silhouette_score(X, km.labels_):.2f}")
Xm, ym = make_moons(300, noise=.05, random_state=0)
print("moons  kmeans", f"{adjusted_rand_score(ym, KMeans(2, n_init=10, random_state=0).fit_predict(Xm)):.2f}",
      " dbscan", f"{adjusted_rand_score(ym, DBSCAN(eps=.2).fit_predict(Xm)):.2f}")
~~~
## Choosing k
Look for the bend in the elbow plot, prefer a high silhouette, and above all ask whether each group would be treated differently.
! k-means always returns k groups, even in pure noise. Finding clusters does not prove that real groups exist.
* assign → move centres → repeat
* scale first; use k-means++ and several starts
* ==silhouette== −1 to 1, higher is better
* DBSCAN: eps + min_samples, finds noise
* name each cluster in plain words
? How would you segment customers? || Start with the decision the segments should support. Build behaviour features such as recency, frequency and spend, log and scale them, try k-means and compare k with silhouette and stability. Then profile each group in plain words and check that the team would act differently for each.
@ k-means works best with | Round groups of similar size | Crescent shapes | Heavy noise | Categorical data || It assigns by distance to a centre.
@ Which method labels outliers as noise? | DBSCAN | k-means | Linear regression | PCA || Points in sparse areas join no cluster.
@ A silhouette near 1 means | Points sit well inside their own cluster | Clusters overlap | k is too large | The model failed || Points are close to their own group and far from the next.

=== pca | PCA and dimensionality reduction | 8 | pca, dimensionality reduction, t-sne, umap
> Rotate the data to face the directions where it varies most, then keep the first few.
& plot: height; weight | ~second direction: 4,6.6 6,3.4 | first direction: 1,1.2 9,8.8 | dots people: 1.6,2 2.5,2.1 3.4,3.9 4.3,3.7 5.2,5.7 6,5.4 6.9,7.2 7.8,7 8.6,8.6
**PCA** finds new axes, each a mix of the original features. The first captures the most variance, the next captures the most of what is left while staying perpendicular.

Use it to speed up models, remove collinearity and compress. For pictures of clusters use **t-SNE** or **UMAP**, but do not read meaning into the distances between their groups.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
X = StandardScaler().fit_transform(load_digits().data)
p = PCA().fit(X)
total = p.explained_variance_ratio_.cumsum()
print("original features:", X.shape[1])
print("components for 90% of variance:", np.argmax(total >= .9) + 1)
~~~
% Photograph a bicycle. From the side you see everything important, from the front almost nothing. PCA finds the side view.
! PCA ignores the target. A direction with little variance can still be the one that predicts y.
* standardise → covariance → ==eigenvectors== → project
* pick components for about 90 to 95% variance
* new axes are perpendicular, uncorrelated
* t-SNE / UMAP = pictures, not features to trust
* loses easy explanation of features
? When would you not use PCA? || When people need to understand each feature, when the model is tree-based and handles many features already, or when the useful signal may sit in low-variance directions. The structure must also be roughly linear.
@ Before PCA you should usually | Standardise features | One-hot the target | Remove the test set | Sort the rows || Otherwise the feature with the largest units dominates.
@ PCA components are | Uncorrelated with each other | Always original columns | Class labels | Clusters || They are perpendicular directions.
@ Good tool for a 2-D picture of embeddings? | UMAP or t-SNE | Linear regression | Gini | Early stopping || They keep local neighbourhoods visible.

=== timeseries | Time series forecasting | 9 | time series, forecasting, arima, prophet, seasonality
> The past explains the future only if you respect the order of time.
& stack: What you see | Trend: slowly up | Season: every week again | Noise: the rest
A series is often **trend + seasonality + leftover**. A **stationary** series keeps the same mean and spread over time. Differencing, which is today minus yesterday, often gets you there.

Models: a **seasonal naive** baseline, exponential smoothing, **ARIMA**, boosted trees with lag features, and deep models for many related series.
~~~
import numpy as np, pandas as pd
rng = np.random.default_rng(0)
days = pd.date_range("2026-01-01", periods=140)
y = pd.Series(50 + .2*np.arange(140) + 10*(days.dayofweek >= 5) + rng.normal(0, 2, 140), index=days)
train, test = y[:-14], y[-14:]

last = np.repeat(train.iloc[-1], 14)
seasonal = np.tile(train.iloc[-7:].values, 2)       # same weekday last week
for name, p in (("last value", last), ("seasonal naive", seasonal)):
    print(f"{name:15s} MAE {np.abs(test.values - p).mean():.2f}")
print("lag feature example:\n", pd.DataFrame({"y": y, "lag_7": y.shift(7)}).iloc[7:10])
~~~
## Honest validation
Use rolling origin: train to March and test April, train to April and test May, and so on.
! Rolling averages must use past values only. Write «y.shift(1).rolling(7).mean()». Leaving out the shift leaks today's answer.
* series = trend + seasonality + noise
* baseline: ==seasonal naive==, beat it first
* ARIMA(p, d, q): lags, differences, past errors
* rolling-origin validation, never shuffle
* shift(1) before rolling()
? How would you forecast daily demand for 500 stores? || Start with seasonal naive as the baseline. Then one global boosted-tree model with lags, rolling averages, calendar, holidays, promotions and store features, checked with rolling-origin validation. I would report error per store group, give prediction intervals, and monitor drift.
@ The right first baseline for data with a weekly pattern? | Same day last week | Overall mean | Random value | Zero || It already captures the weekly pattern.
@ Differencing is used to | Remove trend and help make a series stationary | Add seasonality | Fill gaps | Scale to 0 and 1 || It models changes in place of levels.
@ Shuffled k-fold on time series | Trains on the future | Is best practice | Removes noise | Adds stationarity || It leaks later information into training.

=== recsys | Recommenders and anomaly detection | 8 | recommendation system, collaborative filtering, matrix factorization, anomaly detection, fraud detection
> Recommenders fill the empty cells of a user by item table. Anomaly detectors look for what does not belong.
& grid: , film 1, film 2, film 3 | Ana, 5, ?, 1 | Leo, 5, 4, 1 | Mei, 1, 2, 5 | guess for Ana, , ==about 4==,
**Content-based**: suggest items like those you liked. **Collaborative filtering**: people like you also liked this. **Matrix factorisation** gives each user and item a short vector, and their dot product predicts interest.

Large systems use two stages: fast **retrieval** of a few hundred candidates, then careful **ranking**. Judge with precision at k and NDCG offline, then an A/B test.

**Anomaly detection** suits rare events with few labels. **Isolation forest** works because odd points are separated in very few random cuts.
~~~
import numpy as np
from sklearn.ensemble import IsolationForest
R = np.array([[5, 4, 0, 1], [4, 5, 1, 0], [1, 0, 5, 4.]])   # users by items, 0 = unseen
u = R / np.linalg.norm(R, axis=1, keepdims=True)
print("user similarity to user 0:", (u @ u[0]).round(2))

rng = np.random.default_rng(0)
X = np.vstack([rng.normal(0, 1, (200, 2)), [[7, 7], [-6, 8]]])
flag = IsolationForest(contamination=.01, random_state=0).fit_predict(X)
print("flagged rows:", np.where(flag == -1)[0])
~~~
! Cold start: a new user or item has no history. Fall back on popular items, item content or a few onboarding questions.
* content-based vs ==collaborative==
* user vector · item vector = predicted interest
* retrieval → ranking (two stages)
* NDCG@k rewards good items near the top
* isolation forest: odd = easy to isolate
? How would you handle the cold start problem? || For new users, use popularity by region or device and a short preference step. For new items, use content features or embeddings so they inherit from similar items, and reserve some exploration traffic to learn quickly.
@ "Users like you also bought" is | Collaborative filtering | Content-based filtering | Clustering only | Regression || It uses behaviour across users.
@ NDCG improves when | Relevant items appear nearer the top | More items are shown | Users are clustered | Ratings are higher || Lower positions are discounted.
@ Isolation forest flags points that | Need few random splits to separate | Lie near the mean | Have labels | Repeat often || Unusual points sit alone and get cut off early.
`);
