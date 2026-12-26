/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== m-split | ml | 1 | splits | Split by hand
Write «split(X, y, share=0.25, seed=0)» for NumPy arrays. Shuffle the row numbers with np.random.default_rng(seed), and return X_train, X_test, y_train, y_test. The rows of X and y must stay together.
--- hints
Do not shuffle X and y apart. Shuffle one list of row numbers.
order = rng.permutation(len(X))
The first int(len(X) * share) numbers are the test rows.
--- sol
import numpy as np
def split(X, y, share=0.25, seed=0):
    o = np.random.default_rng(seed).permutation(len(X))
    k = int(len(X) * share)
    return X[o[k:]], X[o[:k]], y[o[k:]], y[o[:k]]
--- setup
import numpy as np
_X = np.arange(40).reshape(20, 2); _y = _X[:, 0]
_a, _b, _c, _d = split(_X, _y)
--- tests
len(_a) == 15 and len(_b) == 5 ## right sizes
(_a[:, 0] == _c).all() and (_b[:, 0] == _d).all() ## rows stay together
sorted([*_c, *_d]) == list(range(0, 40, 2)) ## nothing lost or doubled
_c.tolist() != sorted(_c.tolist()) ## it is shuffled

=== m-linreg | ml | 2 | linreg | Linear regression in one formula
Write «fit(X, y)». Add a column of ones for the start value, and return the weights that minimise the squared error: first the start value, then one per feature. Use np.linalg, not scikit-learn.
--- hints
np.column_stack([np.ones(len(X)), X]) adds the ones.
The formula is (XᵀX)⁻¹Xᵀy. np.linalg.solve is safer than an inverse.
np.linalg.lstsq(A, y, rcond=None)[0] is the safest.
--- sol
import numpy as np
def fit(X, y):
    A = np.column_stack([np.ones(len(X)), X])
    return np.linalg.lstsq(A, y, rcond=None)[0]
--- setup
import numpy as np
_X = np.random.default_rng(0).normal(size=(50, 2))
--- tests
np.allclose(fit(_X, 3 + 2*_X[:, 0] - _X[:, 1]), [3, 2, -1]) ## finds the true weights
np.allclose(fit(np.array([[1.], [2.], [3.]]), np.array([1., 2, 2])), [2/3, .5]) ## a line through noisy points

=== m-logreg | ml | 2 | logreg | Logistic regression by gradient descent
Write «fit(X, y, lr=0.5, steps=3000)». Start with zero weights and a zero bias, minimise log loss, and return (w, b).
--- hints
p = 1 / (1 + np.exp(-(X @ w + b)))
The slopes are surprisingly simple: the error is p - y.
w -= lr * X.T @ (p - y) / n and b -= lr * mean(p - y)
--- sol
import numpy as np
def fit(X, y, lr=0.5, steps=3000):
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(steps):
        e = 1/(1 + np.exp(-(X @ w + b))) - y
        w -= lr * X.T @ e/len(X)
        b -= lr * e.mean()
    return w, b
--- setup
import numpy as np
_r = np.random.default_rng(0); _X = _r.normal(size=(2000, 2)); _p = 1/(1 + np.exp(-(2*_X[:, 0] - _X[:, 1] + .5))); _y = (_r.random(2000) < _p).astype(float)
_w, _b = fit(_X, _y)
--- tests
np.allclose(_w, [2, -1], atol=.3) ## weights near the truth
abs(_b - .5) < .25 ## bias near the truth
fit(_X, _y, steps=0)[1] == 0 ## starts at zero

=== m-knn | ml | 2 | knn-nb-svm | Nearest neighbours
Write «knn(X, y, new, k)». For each row in new, find the k closest rows of X and return the most common label as an integer array. If there is a tie, take the smaller label.
--- hints
Distances: ((new[:, None] - X)**2).sum(-1).
np.argsort(d, axis=1)[:, :k] gives the closest rows.
np.bincount(labels).argmax() takes the smaller label in a tie.
--- sol
import numpy as np
def knn(X, y, new, k):
    near = np.argsort(((new[:, None] - X)**2).sum(-1), axis=1)[:, :k]
    return np.array([np.bincount(y[i]).argmax() for i in near])
--- setup
import numpy as np
_X = np.array([[0.], [1], [2], [10], [11]]); _y = np.array([0, 0, 1, 1, 1])
--- tests
knn(_X, _y, np.array([[.4], [10.4]]), 3).tolist() == [0, 1] ## votes of three
knn(_X, _y, np.array([[2.1]]), 1).tolist() == [1] ## the single closest
knn(_X, _y, np.array([[1.6]]), 2).tolist() == [0] ## a tie goes to the smaller label

=== m-gini | ml | 2 | trees | The best split
Write «best_split(x, y)» for one feature and 0/1 labels. Try the midpoint between each two neighbouring different values. Return the cut with the lowest weighted Gini impurity (the first one if there is a tie).
--- hints
Gini of a group: 2 * p * (1 - p), where p is the share of ones.
Weight each side by its number of rows.
Candidates: v = np.unique(x); (v[1:] + v[:-1]) / 2
--- sol
import numpy as np
def best_split(x, y):
    g = lambda a: 2*a.mean()*(1 - a.mean())
    v = np.unique(x)
    cuts = (v[1:] + v[:-1])/2
    cost = [(x < c).mean()*g(y[x < c]) + (x >= c).mean()*g(y[x >= c]) for c in cuts]
    return cuts[int(np.argmin(cost))]
--- setup
import numpy as np
--- tests
best_split(np.array([1., 2, 8, 9]), np.array([0, 0, 1, 1])) == 5 ## a clean cut
best_split(np.array([1., 2, 3, 4, 5]), np.array([0, 0, 0, 0, 1])) == 4.5 ## uneven groups
best_split(np.array([5., 1, 5, 1]), np.array([1, 0, 1, 0])) == 3 ## repeated values, any order

=== m-boost | ml | 3 | boosting | Boosting with stumps
Write «boost(x, y, rounds, lr)» for one feature. Start with the mean of y. In each round fit a stump (one cut, the mean on each side) to what is left, and add lr times its prediction. Return the final predictions for x.
--- hints
What is left is r = y - prediction.
Try each midpoint as a cut and keep the one with the smallest squared error on r.
Update: pred += lr * np.where(x < cut, left_mean, right_mean)
--- sol
import numpy as np
def boost(x, y, rounds, lr):
    pred = np.full(len(y), y.mean())
    v = np.unique(x)
    cuts = (v[1:] + v[:-1])/2
    for _ in range(rounds):
        r = y - pred
        fits = [np.where(x < c, r[x < c].mean(), r[x >= c].mean()) for c in cuts]
        pred = pred + lr * min(fits, key=lambda f: ((r - f)**2).sum())
    return pred
--- setup
import numpy as np
_x = np.linspace(0, 6, 60); _y = np.sin(_x)
--- tests
np.allclose(boost(_x, _y, 0, .1), _y.mean()) ## starts at the mean
np.allclose(boost(np.array([1., 2]), np.array([0., 10]), 1, 1.0), [0, 10]) ## one stump fits two points
((boost(_x, _y, 200, .3) - _y)**2).mean() < .001 ## many rounds follow the curve
((boost(_x, _y, 5, .3) - _y)**2).mean() > ((boost(_x, _y, 50, .3) - _y)**2).mean() ## more rounds, less error

=== m-auc | ml | 2 | roc-pr | AUC as a contest
Write «auc(y, score)». AUC is the chance that a random positive gets a higher score than a random negative. A tie counts as a half. Round to 3 places.
--- hints
Compare every positive with every negative.
pos[:, None] > neg gives a table of wins.
(wins + 0.5 * ties).mean()
--- sol
import numpy as np
def auc(y, score):
    y, s = np.array(y), np.array(score)
    p, n = s[y == 1][:, None], s[y == 0]
    return round(float(((p > n) + .5*(p == n)).mean()), 3)
--- tests
auc([0, 0, 1, 1], [.1, .4, .35, .8]) == 0.75 ## three of four contests won
auc([0, 1], [.5, .5]) == 0.5 ## a tie is half
auc([1, 0, 1], [.9, .1, .8]) == 1.0 ## perfect order

=== m-kfold | ml | 2 | cv-tuning | Folds by hand
Write «folds(n, k)». Return a list of k pairs (train, test) of row-number lists. The test parts must follow one another, cover every row once, and differ in size by at most one, with the larger parts first.
--- hints
Every row is in the test part exactly once.
n // k rows for each part, and the first n % k parts get one more.
Train is everything that is not in the test part.
--- sol
def folds(n, k):
    out, start = [], 0
    for i in range(k):
        size = n // k + (i < n % k)
        test = list(range(start, start + size))
        out.append(([j for j in range(n) if not start <= j < start + size], test))
        start += size
    return out
--- tests
[t for _, t in folds(5, 2)] == [[0, 1, 2], [3, 4]] ## larger part first
all(sorted(a + b) == list(range(10)) for a, b in folds(10, 3)) ## nothing missing
len(folds(6, 6)) == 6 and folds(6, 6)[2][1] == [2] ## one row each

=== m-target | ml | 3 | encoding | Target encoding without leaking
Write «encode(cat, y, fold)» for three arrays. The value for a row is the mean of y for its category, using only rows from other folds. If the category does not appear there, use the overall mean of the other folds.
--- hints
Handle one fold at a time.
rest = fold != f. Means come from cat[rest] and y[rest] only.
Make a dict of category means, and .get(c, overall) for unseen ones.
--- sol
import numpy as np
def encode(cat, y, fold):
    out = np.zeros(len(y))
    for f in np.unique(fold):
        r = fold != f
        m = {c: y[r][cat[r] == c].mean() for c in np.unique(cat[r])}
        for i in np.where(~r)[0]:
            out[i] = m.get(cat[i], y[r].mean())
    return out
--- setup
import numpy as np
_c = np.array(["a", "a", "b", "a", "b", "z"]); _y = np.array([1., 0, 1, 1, 0, 1]); _f = np.array([0, 0, 0, 1, 1, 1])
--- tests
encode(_c, _y, _f)[:3].tolist() == [1, 1, 0] ## learns from the other fold only
np.isclose(encode(_c, _y, _f)[3], .5) ## mean of the two a rows
np.isclose(encode(_c, _y, _f)[5], 2/3) ## unseen category gets the overall mean

=== m-pca | ml | 3 | pca | PCA with SVD
Write «pca(X, k)». Centre the columns, and return (scores, share): the data in the first k directions, shape (n, k), and the share of variance explained by each of them.
--- hints
Subtract the column means first.
U, s, Vt = np.linalg.svd(Z, full_matrices=False)
Scores are Z @ Vt[:k].T, shares are s**2 / (s**2).sum().
--- sol
import numpy as np
def pca(X, k):
    Z = X - X.mean(0)
    U, s, Vt = np.linalg.svd(Z, full_matrices=False)
    return Z @ Vt[:k].T, (s**2/(s**2).sum())[:k]
--- setup
import numpy as np
_r = np.random.default_rng(0); _t = _r.normal(size=300); _X = np.column_stack([3*_t, -3*_t, .1*_r.normal(size=300)]) + 100
_s, _v = pca(_X, 2)
--- tests
_s.shape == (300, 2) ## right shape
_v[0] > .99 ## one direction holds almost everything
abs(np.corrcoef(_s[:, 0], _t)[0, 1]) > .999 ## it finds the hidden cause
abs(_s.mean()) < 1e-9 ## the scores are centred

=== m-dropout | ml | 2 | dl-regularise | Dropout done right
Write «dropout(x, p, train, rng)». In training, set each value to 0 with probability p and divide the others by 1 - p. When not training, return x unchanged.
--- hints
Why divide? So that the average size stays the same.
keep = rng.random(x.shape) >= p
x * keep / (1 - p)
--- sol
import numpy as np
def dropout(x, p, train, rng):
    if not train:
        return x
    return x * (rng.random(x.shape) >= p)/(1 - p)
--- setup
import numpy as np
_o = dropout(np.ones(100_000), .3, True, np.random.default_rng(0))
--- tests
abs((_o == 0).mean() - .3) < .01 ## drops the right share
abs(_o.mean() - 1) < .01 ## keeps the average
dropout(np.array([5., 6]), .9, False, None).tolist() == [5, 6] ## does nothing when testing

=== m-adam | ml | 3 | optimisers | One step of Adam
Write «adam(w, g, m, v, t, lr=0.001, b1=0.9, b2=0.999, eps=1e-8)». Return the new (w, m, v). t starts at 1. Do not forget the correction for the slow start.
--- hints
m is a running mean of the slopes, v of the squared slopes.
Correct both: m / (1 - b1**t) and v / (1 - b2**t).
w - lr * m_hat / (sqrt(v_hat) + eps)
--- sol
def adam(w, g, m, v, t, lr=0.001, b1=0.9, b2=0.999, eps=1e-8):
    m = b1*m + (1 - b1)*g
    v = b2*v + (1 - b2)*g*g
    return w - lr*(m/(1 - b1**t))/((v/(1 - b2**t))**.5 + eps), m, v
--- setup
def _run(n):
    w = m = v = 0.0
    for t in range(1, n + 1): w, m, v = adam(w, 2*(w - 3), m, v, t, lr=.05)
    return w
--- tests
abs(adam(1.0, 100.0, 0, 0, 1)[0] - 0.999) < 1e-6 ## the first step has size lr, whatever the slope
abs(_run(1000) - 3) < .01 ## finds the bottom at 3

=== m-conv | ml | 2 | cnn | A convolution by hand
Write «conv(img, k)» for 2-D arrays. Slide the filter over the image without padding, with step 1, and return the matrix of sums. Do not flip the filter.
--- hints
The output is smaller: (H - h + 1, W - w + 1).
Each value is (patch * k).sum().
Two loops are fine here.
--- sol
import numpy as np
def conv(img, k):
    h, w = k.shape
    H, W = img.shape
    return np.array([[(img[i:i+h, j:j+w] * k).sum() for j in range(W - w + 1)] for i in range(H - h + 1)])
--- setup
import numpy as np
_i = np.array([[0, 0, 1, 1]] * 3)
--- tests
conv(_i, np.array([[-1, 1]])).tolist() == [[0, 1, 0]] * 3 ## finds the edge
conv(np.ones((5, 6)), np.ones((3, 3))).shape == (3, 4) ## right size
conv(np.arange(9).reshape(3, 3), np.array([[1, 0], [0, 2]]))[0, 0] == 8 ## not flipped

=== m-backprop | ml | 3 | backprop | Backpropagation in a tiny network
The network is h = tanh(x · w1), p = h · w2, loss = (p - y)², all single numbers. Write «grads(x, y, w1, w2)» and return the slopes of the loss for (w1, w2).
--- hints
Walk forward first and keep h and p.
Backwards: dp = 2 * (p - y). For w2 multiply by h.
For w1: dp * w2 * (1 - h²) * x
--- sol
import math
def grads(x, y, w1, w2):
    h = math.tanh(x*w1)
    p = h*w2
    dp = 2*(p - y)
    return dp*w2*(1 - h*h)*x, dp*h
--- setup
import math
_f = lambda x, y, a, b: (math.tanh(x*a)*b - y)**2
_e = 1e-6
_num = lambda x, y, a, b: ((_f(x, y, a+_e, b) - _f(x, y, a-_e, b))/(2*_e), (_f(x, y, a, b+_e) - _f(x, y, a, b-_e))/(2*_e))
_near = lambda p, q: all(abs(a - b) < 1e-5 for a, b in zip(p, q))
--- tests
_near(grads(1., 2., .5, -1.), _num(1., 2., .5, -1.)) ## agrees with a numeric check
_near(grads(-2., .3, .7, 1.5), _num(-2., .3, .7, 1.5)) ## and for other numbers
grads(0., 0., 1., 1.) == (0, 0) ## no input, no slope

=== m-tfidf | ml | 2 | embeddings | TF-IDF from scratch
Write «tfidf(docs)» for a list of word lists. Return one dict per document: word to tf × idf, with tf = count ÷ words in the document and idf = ln(number of documents ÷ documents with the word). Round to 3 places.
--- hints
First count in how many documents each word appears. Use set(doc) so a word counts once per document.
Then go through each document.
A word that is in every document gets 0.
--- sol
import math
from collections import Counter
def tfidf(docs):
    df = Counter(w for d in docs for w in set(d))
    return [{w: round(c/len(d)*math.log(len(docs)/df[w]), 3) for w, c in Counter(d).items()} for d in docs]
--- tests
tfidf([["the", "cat"], ["the", "dog"]]) == [{"the": 0.0, "cat": 0.347}, {"the": 0.0, "dog": 0.347}] ## common words weigh nothing
tfidf([["a", "a", "b"], ["c"]])[0]["a"] == 0.462 ## repeats count
tfidf([]) == [] ## no documents

=== m-sample | ml | 2 | decoding | Choose the next word
Write «probs(scores, temperature, top_k)». Keep only the top_k highest scores, divide by the temperature, and return softmax probabilities in the original order, with 0 for the words left out.
--- hints
Which scores are too low? Find the k-th largest with np.sort(s)[-k].
Set the others to -inf before softmax.
Subtract the maximum before np.exp.
--- sol
import numpy as np
def probs(scores, temperature, top_k):
    s = np.array(scores, float)/temperature
    s[s < np.sort(s)[-top_k]] = -np.inf
    e = np.exp(s - s.max())
    return e/e.sum()
--- setup
import numpy as np
--- tests
np.allclose(probs([2., 1, 0], 1, 3), [.665, .245, .09], atol=.001) ## plain softmax
np.allclose(probs([0., 3, 3], 1, 2), [0, .5, .5]) ## leaves out the lowest
probs([2., 1, 0], .1, 3)[0] > .999 ## cold is almost certain
probs([2., 1, 0], 100, 3).std() < .01 ## hot is almost equal

=== m-bpe | ml | 3 | tokenizers | One merge of a tokeniser
Write «merge_once(words)». words is a list of lists of pieces. Find the most common pair of neighbours (ties: the pair that comes first in the alphabet), join it everywhere, and return (pair, new_words).
--- hints
Count zip(w, w[1:]) over all words.
min(counts, key=lambda p: (-counts[p], p)) handles the tie.
Walk through each word with a while loop. After a merge jump two places.
--- sol
from collections import Counter
def merge_once(words):
    c = Counter(p for w in words for p in zip(w, w[1:]))
    best = min(c, key=lambda p: (-c[p], p))
    out = []
    for w in words:
        n, i = [], 0
        while i < len(w):
            if tuple(w[i:i+2]) == best:
                n.append(w[i] + w[i+1]); i += 2
            else:
                n.append(w[i]); i += 1
        out.append(n)
    return best, out
--- tests
merge_once([list("low"), list("lower")]) == (("l", "o"), [["lo", "w"], ["lo", "w", "e", "r"]]) ## joins the most common pair
merge_once([list("aaa")])[1] == [["aa", "a"]] ## no overlap
merge_once([["lo", "w"], ["lo", "w"], ["n"]])[1] == [["low"], ["low"], ["n"]] ## works on merged pieces

=== m-rrf | ml | 2 | rag-advanced | Join two search results
Write «fuse(lists, k=60)». Each list holds document ids, best first. A document scores the sum of 1 ÷ (k + rank) over the lists it appears in, with ranks from 1. Return all ids, best first. Ties: smaller id first.
--- hints
Collect the scores in a dict.
enumerate(ids, 1) gives ranks from 1.
sorted(score, key=lambda d: (-score[d], d))
--- sol
def fuse(lists, k=60):
    s = {}
    for ids in lists:
        for r, d in enumerate(ids, 1):
            s[d] = s.get(d, 0) + 1/(k + r)
    return sorted(s, key=lambda d: (-s[d], d))
--- tests
fuse([[1, 2, 3], [3, 4, 1]]) == [1, 3, 2, 4] ## found by both comes first
fuse([[5], [2]]) == [2, 5] ## a tie
fuse([]) == [] ## nothing found

=== m-lora | ml | 2 | finetune | How small is LoRA?
Write «lora(d_in, d_out, rank)». Return (full, small, percent): the number of weights in the full matrix, in the two thin matrices, and small as a percent of full rounded to 2 places.
--- hints
A full matrix has d_in × d_out weights.
The thin ones are d_in × rank and rank × d_out.
100 * small / full
--- sol
def lora(d_in, d_out, rank):
    full, small = d_in*d_out, rank*(d_in + d_out)
    return full, small, round(100*small/full, 2)
--- tests
lora(4096, 4096, 8) == (16777216, 65536, 0.39) ## a typical layer
lora(10, 20, 1) == (200, 30, 15.0) ## a small one

=== m-bandit | ml | 3 | bandits | Explore or exploit
Write «ucb(counts, wins, t)». Return the position of the option to try next. Any option never tried comes first (the first such). Otherwise take the largest win share + sqrt(2 × ln(t) ÷ count).
--- hints
Look for a count of 0 before you divide.
The second part is large for options tried rarely.
max(range(n), key=...) returns the position.
--- sol
import math
def ucb(counts, wins, t):
    if 0 in counts:
        return counts.index(0)
    return max(range(len(counts)), key=lambda i: wins[i]/counts[i] + math.sqrt(2*math.log(t)/counts[i]))
--- tests
ucb([3, 0, 0], [1, 0, 0], 3) == 1 ## tries new options first
ucb([100, 100], [90, 10], 200) == 0 ## takes the better one
ucb([1000, 2], [600, 1], 1002) == 1 ## gives the rare one a chance

=== c-metrics | ml | 2 | metrics-class | Precision and recall from scratch
Write «scores(y_true, y_pred)» for lists of 0 and 1. Return (precision, recall, f1), each rounded to 3 places. Use 0.0 when a denominator is zero.
--- hints
Count three things: true positives, false positives, false negatives.
zip the two lists and use sum with a condition.
Guard each division: tp / (tp + fp) if tp + fp else 0.0
--- sol
def scores(y_true, y_pred):
    pairs = list(zip(y_true, y_pred))
    tp = sum(t == 1 and p == 1 for t, p in pairs)
    fp = sum(t == 0 and p == 1 for t, p in pairs)
    fn = sum(t == 1 and p == 0 for t, p in pairs)
    pr = tp / (tp + fp) if tp + fp else 0.0
    rc = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * pr * rc / (pr + rc) if pr + rc else 0.0
    return round(pr, 3), round(rc, 3), round(f1, 3)
--- tests
scores([1,1,0,0],[1,0,0,0]) == (1.0, 0.5, 0.667) ## gets a simple case right
scores([1,1,1,0,0],[1,1,0,1,0]) == (0.667, 0.667, 0.667) ## counts false alarms
scores([1,1],[0,0]) == (0.0, 0.0, 0.0) ## survives no positive predictions

=== c-gd | ml | 2 | gradients | Fit a line by gradient descent
Write «fit(x, y, lr=0.1, steps=2000)» using NumPy. Start from w = 0 and b = 0, minimise mean squared error, and return (w, b).
--- start
import numpy as np

def fit(x, y, lr=0.1, steps=2000):
    w, b = 0.0, 0.0
    # your code here
    return w, b
--- hints
Each step: predict, find the error, compute two slopes, update.
error = w * x + b - y
The slopes are 2 * mean(error * x) and 2 * mean(error).
--- sol
import numpy as np

def fit(x, y, lr=0.1, steps=2000):
    w, b = 0.0, 0.0
    for _ in range(steps):
        e = w * x + b - y
        w -= lr * 2 * np.mean(e * x)
        b -= lr * 2 * np.mean(e)
    return w, b
--- setup
import numpy as np
_x = np.linspace(0, 1, 30)
--- tests
np.allclose(fit(_x, 3*_x + 2), (3, 2), atol=.01) ## recovers a known line
np.allclose(fit(_x, -4*_x + 1), (-4, 1), atol=.01) ## works for a falling line
abs(fit(_x, 3*_x + 2, steps=1)[1] - 0.7) < 1e-6 ## takes the correct first step

=== c-softmax | ml | 2 | neuron | A softmax that does not overflow
Write «softmax(z)» for a 1-D NumPy array. It must sum to 1 and must work for values as large as 1000.
--- hints
e to the power 1000 is too large to store. Can you shift the values first?
Subtracting the same number from every score does not change the result.
Subtract z.max() before np.exp.
--- sol
import numpy as np

def softmax(z):
    e = np.exp(z - z.max())
    return e / e.sum()
--- setup
import numpy as np
--- tests
np.allclose(softmax(np.array([0., 0.])), [.5, .5]) ## equal scores share equally
np.isclose(softmax(np.array([1., 2., 3.])).sum(), 1) ## sums to 1
np.allclose(softmax(np.array([1000., 1000.])), [.5, .5]) ## handles very large scores

=== c-attention | ml | 3 | attention | Scaled dot-product attention
Write «attention(Q, K, V, causal=False)» in NumPy. Return (output, weights). With causal=True, a token must not look at later tokens.
--- hints
Write the four steps in English first: score, mask, softmax, mix.
Scores are Q @ K.T divided by the square root of the key size.
Set scores above the diagonal to -np.inf before softmax. np.triu(np.ones_like(s), k=1) marks them.
--- sol
import numpy as np

def attention(Q, K, V, causal=False):
    s = Q @ K.T / np.sqrt(K.shape[-1])
    if causal:
        s = np.where(np.triu(np.ones_like(s), k=1) == 1, -np.inf, s)
    e = np.exp(s - s.max(axis=-1, keepdims=True))
    w = e / e.sum(axis=-1, keepdims=True)
    return w @ V, w
--- setup
import numpy as np
_r = np.random.default_rng(0); _q, _k, _v = _r.normal(size=(3, 5, 4))
--- tests
attention(_q, _k, _v)[0].shape == (5, 4) ## output has the right shape
np.allclose(attention(_q, _k, _v)[1].sum(axis=1), 1) ## each row of weights adds to 1
np.allclose(np.triu(attention(_q, _k, _v, True)[1], 1), 0) ## causal mode hides the future
np.allclose(attention(np.zeros((2,4)), _k, _v)[0], _v.mean(axis=0)) ## equal scores give a plain average

=== c-kmeans | ml | 3 | clustering | k-means by hand
Write «kmeans(X, centres, steps=20)». X is (n, d), centres is (k, d). Repeat: assign each point to the nearest centre, then move each centre to the mean of its points. Keep a centre where it is if it has no points. Return (centres, labels).
--- hints
You need a table of distances with one row per point and one column per centre.
X[:, None] - centres broadcasts to shape (n, k, d).
labels = ((X[:, None] - C)**2).sum(axis=2).argmin(axis=1)
--- sol
import numpy as np

def kmeans(X, centres, steps=20):
    C = centres.astype(float).copy()
    for _ in range(steps):
        labels = ((X[:, None] - C)**2).sum(axis=2).argmin(axis=1)
        for k in range(len(C)):
            if (labels == k).any():
                C[k] = X[labels == k].mean(axis=0)
    return C, labels
--- setup
import numpy as np
_X = np.array([[0,0],[0,2],[10,10],[10,12]], float); _C = np.array([[1,1],[9,9]], float)
--- tests
np.allclose(kmeans(_X, _C)[0], [[0,1],[10,11]]) ## centres move to the group means
kmeans(_X, _C)[1].tolist() == [0,0,1,1] ## labels are right
np.allclose(kmeans(_X, np.array([[1,1],[500,500.]]), 1)[0][1], [500,500]) ## an empty group stays put
_C.tolist() == [[1,1],[9,9]] ## does not change the input

=== c-chunks | ml | 2 | rag | Chunk text with overlap
Write «chunk(words, size, overlap)». words is a list. Return a list of lists, each up to size words, where neighbours share overlap words. Do not add a final chunk that only repeats words already covered.
--- hints
How far does the start move each time?
The step is size - overlap.
Stop as soon as a chunk reaches the end of the list.
--- sol
def chunk(words, size, overlap):
    out, i = [], 0
    while i < len(words):
        out.append(words[i:i + size])
        if i + size >= len(words):
            break
        i += size - overlap
    return out
--- tests
chunk(list("abcdef"), 4, 2) == [list("abcd"), list("cdef")] ## neighbours overlap
chunk(list("abc"), 5, 1) == [list("abc")] ## short text gives one chunk
chunk([], 5, 1) == [] ## empty text gives none
chunk(list("abcdefg"), 3, 0) == [list("abc"), list("def"), ["g"]] ## works without overlap

=== c-recallk | ml | 2 | llm-eval | Recall at k for search
Write «recall_at_k(results, relevant, k)». results is a list of ranked id lists, one per question. relevant is a list of sets of correct ids. Return the average share of correct ids found in the top k, rounded to 3 places.
--- hints
Solve it for one question first.
Take the top k as a set and intersect it with the correct set.
len(set(r[:k]) & rel) / len(rel), then average.
--- sol
def recall_at_k(results, relevant, k):
    s = [len(set(r[:k]) & rel) / len(rel) for r, rel in zip(results, relevant)]
    return round(sum(s) / len(s), 3)
--- tests
recall_at_k([[1,2,3]], [{1}], 1) == 1.0 ## finds the first hit
recall_at_k([[1,2,3],[4,5,6]], [{3},{4}], 2) == 0.5 ## averages over questions
recall_at_k([[1,2,3]], [{1,3,9}], 3) == 0.667 ## gives partial credit
`);
