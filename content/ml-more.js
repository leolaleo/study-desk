/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== what-ml | What machine learning is | 7 | machine learning, supervised, unsupervised, reinforcement learning, ai
> In normal programming you write the rules. In machine learning you give examples, and the computer finds the rules.
& vs: Programming: you give rules and data; you get answers | Machine learning: you give data and answers; you get rules
**Supervised** learning has the right answers, called labels. If the answer is a number it is **regression**, and if it is a group it is **classification**. **Unsupervised** learning has no labels: it looks for structure. **Reinforcement** learning tries actions and learns from rewards. **Self-supervised** learning hides part of the data and learns to fill it in, which is how large language models begin.
~~~
from sklearn.tree import DecisionTreeClassifier, export_text
# weight in grams, skin (0 smooth, 1 bumpy)
X = [[150, 0], [170, 0], [140, 0], [130, 1], [120, 1], [160, 1]]
y = ["apple", "apple", "apple", "orange", "orange", "orange"]
model = DecisionTreeClassifier().fit(X, y)
print(export_text(model, feature_names=["weight", "bumpy"]))
print(model.predict([[155, 1]]))
~~~
Nobody told it that bumpy means orange. It found that rule in six examples.
## When not to use it
If a simple rule works, use the rule. If you have no examples, or a mistake could cause harm and nobody can check it, machine learning is the wrong tool.
% You did not learn to recognise dogs from a list of rules. You saw many dogs, and someone said "dog".
! A model only knows the world it was shown. Give it something new and it will still answer, with confidence.
* rules + data → answers = programming
* data + answers → ==rules== = learning
* number → regression, group → classification
* no labels → unsupervised
* simple rule works? use it
? How do you decide whether a problem needs machine learning? || I ask whether a pattern exists, whether I have enough good examples of it, whether the rule is too messy to write by hand, and whether mistakes are affordable. If a few if statements solve it, I write those, since they are easier to test and explain.
@ Predicting tomorrow's temperature is | Regression | Classification | Clustering | Reinforcement learning || The answer is a number.
@ Grouping customers with no labels is | Unsupervised learning | Supervised learning | Regression | Reinforcement learning || There is no right answer to learn from.
@ Hiding a word and predicting it is | Self-supervised learning | Clustering | Regression | Manual labelling || The label comes from the data itself.

=== baseline | Start with a baseline | 7 | baseline, dummy classifier, benchmark, heuristic
> A score means nothing until you know what a lazy guess would get.
& bars: always guess the common class 90 | one simple rule 92 | your model 93
A model with 93% accuracy sounds good. If 90% of the cases are the same class, the real gain is three points. The baseline turns a number into a story.

Good baselines are the most common class, the mean or median, last week's value, a rule an expert would use, and a small linear model.
~~~
from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_validate
X, y = make_classification(1500, 12, n_informative=5, weights=[.9], flip_y=.03, random_state=1)
for name, m in (("common class", DummyClassifier()), ("logistic", LogisticRegression(max_iter=500)),
                ("forest", RandomForestClassifier(80, random_state=0))):
    s = cross_validate(m, X, y, cv=5, scoring=["accuracy", "average_precision"])
    print(f"{name:13s} accuracy {s['test_accuracy'].mean():.3f}   average precision {s['test_average_precision'].mean():.3f}")
~~~
Accuracy hardly separates the models. The second metric does, because its baseline is the share of positives, about 10%.
! If your complex model barely beats the simple one, ship the simple one. It is easier to run, explain and repair.
* baseline ==before== any clever model
* common class, mean, last week, expert rule
* report gain over the baseline
* small gain? keep it simple
* it also proves your pipeline works
? Your team wants to start with a neural network. Why suggest a baseline first? || It takes an hour and tells us how hard the problem is. It checks the data and the metric from end to end, gives a fair bar for judging the network, and is sometimes good enough. If the network cannot beat it, that points to a bug or missing signal.
@ 95% of emails are normal. A 95% accurate filter might | Never catch any spam | Be excellent | Have high recall | Be overfitting || Saying "normal" every time scores 95%.
@ Good baseline for daily sales? | The same day last week | A deep network | Zero | A random number || It captures the weekly pattern for free.
@ The complex model gains 0.2% over a linear one. Usually | Keep the linear one | Always ship the complex one | Add more layers | Delete the test set || The extra cost is rarely worth it.

=== loss-functions | Loss functions: what the model tries to do | 9 | loss function, mse, mae, huber, hinge, cross entropy
> The loss is the model's idea of pain. It will do exactly what you punish, not what you meant.
& plot: how wrong the guess is; pain | squared: -3,9 -2,4 -1,1 0,0 1,1 2,4 3,9 | absolute: -3,3 0,0 3,3 | ~Huber: -3,2.5 -2,1.5 -1,0.5 0,0 1,0.5 2,1.5 3,2.5
**Squared error** hates large misses and aims for the **mean**. **Absolute error** treats all misses alike and aims for the **median**. **Huber** is squared near zero and absolute far away, so it is smooth and calm about outliers. **Log loss** is for probabilities. **Hinge** is for margins.

The loss guides training and must be smooth enough to follow. The **metric** is what you report. They are often different.
~~~
import numpy as np
y = np.array([10, 11, 12, 13, 60.0])                  # one odd value
c = np.linspace(5, 60, 5501)[:, None]
huber = lambda e, d=1: np.where(abs(e) <= d, .5*e**2, d*(abs(e) - .5*d))
for name, L in (("squared", lambda e: e**2), ("absolute", abs), ("huber", huber)):
    print(f"{name:9s} best single guess {c[L(y - c).mean(1).argmin(), 0]:.2f}")
print("mean", y.mean(), "median", np.median(y))

under, over = 3.0, 1.0                                 # running out costs 3 times more
cost = np.where(y - c > 0, under*(y - c), over*(c - y)).mean(1)
print("if too little costs 3 times more:", c[cost.argmin(), 0].round(1), " 75th percentile:", np.percentile(y, 75))
~~~
The last trick is useful. If one kind of mistake costs more, build that into the loss, and the model leans the right way.
! Predicting the median when someone needs a total is wrong. Medians do not add up. For totals, aim for the mean.
* squared → mean. absolute → ==median==
* Huber: a bit of both
* log loss for probabilities
* loss trains, metric reports
* unequal costs → unequal loss
? Your delivery time model is accurate on average, but customers complain about late arrivals. What would you change? || The loss treats early and late the same, while customers do not. I would predict a high percentile, such as the 90th, using quantile loss, and show that as the promised time. Then about nine in ten deliveries arrive by the promise.
@ Minimising absolute error predicts the | Median | Mean | Maximum | Mode || Half the errors fall on each side.
@ Which loss is least disturbed by one wild value? | Absolute | Squared | Fourth power | Exponential || Its penalty grows only in a straight line.
@ Training on log loss but reporting recall is | Normal | A mistake | Impossible | Data leakage || Recall is not smooth, so it cannot guide training directly.

=== sk-api | scikit-learn: fit, transform, predict, pipeline | 9 | scikit-learn, pipeline, columntransformer, fit transform, estimator
> Every tool in scikit-learn speaks the same three words. Learn them once and you know them all.
& flow: raw table > numbers: fill, scale > categories: fill, one-hot > model > prediction
**fit** learns from data. **transform** changes data using what was learned. **predict** gives answers. A **Pipeline** chains them so that everything learned comes from training data only. A **ColumnTransformer** treats different columns in different ways.
~~~
import pandas as pd, numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV

rng = np.random.default_rng(0); n = 400
df = pd.DataFrame({"age": rng.normal(40, 12, n), "pay": rng.lognormal(10, .5, n),
                   "plan": rng.choice(["free", "pro", "team"], n)})
y = (df["age"] / 40 + (df["plan"] == "pro") + rng.normal(0, .5, n) > 1.5).astype(int)
df.loc[rng.random(n) < .1, "age"] = np.nan

prep = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "pay"]),
    (OneHotEncoder(handle_unknown="ignore"), ["plan"]))
model = make_pipeline(prep, LogisticRegression())
search = GridSearchCV(model, {"logisticregression__C": [.1, 1, 10]}, cv=5).fit(df, y)
print(search.best_params_, round(search.best_score_, 3))

new = pd.DataFrame({"age": [None], "pay": [30000.0], "plan": ["brand new plan"]})
print("copes with a gap and an unseen plan:", search.predict_proba(new).round(2))
~~~
Save the whole pipeline with «joblib.dump». Then live data goes through exactly the same steps.
! Call «fit_transform» on training data and only «transform» on test data. Fitting again on the test set leaks information.
* fit learns, transform changes, predict answers
* ==Pipeline = no leaks==
* ColumnTransformer: numbers one way, words another
* step__parameter to tune inside
* handle_unknown="ignore" for new categories
? Why put preprocessing inside the pipeline and not do it beforehand? || Because cross-validation then refits the preprocessing inside each fold, using only that fold's training rows. If I scale or fill beforehand, every fold has already seen the others. It also means one object to save, so live data is treated the same way.
@ On the test set you call | transform | fit | fit_transform | Nothing || It must use what was learned from training.
@ handle_unknown="ignore" helps when | A new category appears later | Values are missing | Numbers are large | Classes are uneven || It becomes a row of zeros and does not crash.
@ To tune C in a step named svc inside a pipeline, use | svc__C | svc.C | C_svc | svc-C || Step name, two underscores, parameter.

=== splits | Splitting data the right way | 9 | train test split, validation, stratified, group split, time split, nested cross validation
> Your test set must look like the future you will face, not like a shuffled copy of the past.
& tree: how will it be used? | new random rows: random, stratified split | new people or shops: split by group | later in time: split by date | new places: hold out whole regions
Ask what "new" means for your problem. If the model will meet **new patients**, no patient may appear on both sides. If it will predict **next month**, train on earlier months only.
~~~
import numpy as np
from sklearn.model_selection import train_test_split, GroupKFold, KFold, TimeSeriesSplit, cross_val_score
from sklearn.neighbors import KNeighborsClassifier
rng = np.random.default_rng(0)
people = np.repeat(np.arange(300), 4)                         # 4 rows per person
label = rng.integers(0, 2, 300)[people]                        # labels are random!
X = rng.normal(size=(300, 5))[people] + rng.normal(0, .1, (1200, 5))
m = KNeighborsClassifier(3)
print("shuffled rows  ", cross_val_score(m, X, label, cv=KFold(5, shuffle=True, random_state=0)).mean().round(2))
print("split by person", cross_val_score(m, X, label, cv=GroupKFold(5), groups=people).mean().round(2))

y = np.r_[np.ones(20), np.zeros(180)]
a, b = train_test_split(y, test_size=.2, stratify=y, random_state=0)
print("share of positives, train and test:", a.mean(), b.mean())
for tr, te in TimeSeriesSplit(3, gap=1).split(np.arange(12)):
    print("train", tr, "test", te)
~~~
The labels are pure noise, so the honest score is about 0.5. The shuffled split says nearly perfect, because the model recognises the person.
## How much for each?
Often 70, 15 and 15 percent. With millions of rows, 98, 1 and 1 is plenty. With a few hundred rows, use cross-validation.
! Do not look at the test set to make choices, not even once "just to see". Each look turns it a little more into training data.
* what is ==new== in real life? split by that
* stratify keeps class shares
* group: same person on one side only
* time: past trains, future tests, leave a gap
* test set is opened once
? You have chest X-rays from five hospitals. How do you split? || Never by image, since one patient has several. If the model will be used in new hospitals, I hold out whole hospitals, because machines and patients differ. I also report patient-level results inside the known hospitals, so both kinds of use are clear.
@ Rows from one person in both train and test make the score | Too good | Too low | Fair | Random || The model can recognise the person.
@ Why leave a gap in a time split? | Features may use days that overlap with the test period | To save memory | To balance classes | It is required || It stops leaks at the border.
@ stratify=y keeps | The class shares equal in both parts | Rows in order | Groups together | The features scaled || Useful when one class is rare.

=== roc-pr | ROC and precision-recall curves | 9 | roc curve, auc, precision recall curve, average precision, threshold
> A curve shows every threshold at once, so you can judge the model before you pick one.
& plot: false alarm rate; share of real cases found | good model: 0,0 0.05,0.45 0.1,0.65 0.2,0.82 0.4,0.94 0.7,0.99 1,1 | ~coin flip: 0,0 1,1
**ROC** plots cases found against false alarms among the negatives. The area under it, **AUC**, is the chance that a random positive scores higher than a random negative.

**Precision-recall** plots how right you are against how many you find. When positives are rare, use this one: its baseline is the share of positives, so it does not flatter you.
~~~
import numpy as np
from sklearn.metrics import roc_auc_score, average_precision_score, roc_curve
rng = np.random.default_rng(0)
def data(pos, neg): return np.r_[np.ones(pos), np.zeros(neg)], np.r_[rng.normal(1.5, 1, pos), rng.normal(0, 1, neg)]
for pos, neg in ((1000, 1000), (1000, 99_000)):
    y, s = data(pos, neg)
    print(f"{pos/(pos+neg):4.0%} positive: ROC AUC {roc_auc_score(y, s):.3f}, average precision {average_precision_score(y, s):.3f}")

y, s = data(300, 300)
p, q = s[y == 1], s[y == 0]
print("AUC by counting pairs:", (p[:, None] > q).mean().round(4), "=", round(float(roc_auc_score(y, s)), 4))
fpr, tpr, t = roc_curve(y, s)
print("most cases found with under 5% false alarms:", tpr[fpr <= .05].max().round(2))
print("AUC after cubing the scores is the same:", round(float(roc_auc_score(y, s**3)), 4))
~~~
The same model has the same ROC AUC in both cases, yet with 1% positives most alarms are false. The second number tells you that.
! AUC only judges order. A model that says 0.51 for all positives and 0.50 for all negatives has a perfect AUC and useless probabilities.
* ROC: found vs false alarms
* AUC = chance a positive ==ranks above== a negative
* rare positives → precision-recall
* PR baseline = share of positives
* order only, not calibration
? Two models have the same AUC. How do you choose? || I look at the part of the curve that I will use. If the team can only check 100 cases a day, I compare precision in the top 100. I also check calibration, speed, stability over time, and how each does for important groups.
@ AUC of 0.8 means | A random positive outranks a random negative 80% of the time | 80% accuracy | 80% recall | 80% precision || It is about pairs, not about one threshold.
@ With 1% positives, a random model has average precision of about | 0.01 | 0.5 | 0.99 | 0 || The baseline is the share of positives.
@ Multiplying all scores by 10 changes AUC? | No | Yes, by 10 | It falls | Only for trees || The order stays the same.

=== encoding | Turning categories into numbers | 9 | one-hot encoding, target encoding, ordinal encoding, frequency encoding, embeddings, hashing
> A model only reads numbers. How you turn words into numbers can create patterns that are not there.
& tree: how many categories? | two: 0 or 1 | a few: one-hot | ordered: 1, 2, 3 | hundreds or more: target or count encoding; embeddings
**Ordinal** numbers say that large is more than medium. If the categories have no order, a linear model will believe a false one. **One-hot** gives each category its own column. **Target encoding** replaces a category with the average answer for it, which is strong but leaks easily.
~~~
import numpy as np, pandas as pd
from sklearn.preprocessing import OneHotEncoder, TargetEncoder
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
df = pd.DataFrame({"city": ["Oslo", "Pune", "Oslo", "Rome"], "size": ["S", "L", "M", "S"]})
print(pd.get_dummies(df["city"]).astype(int))
print(df["size"].map({"S": 0, "M": 1, "L": 2}).tolist())

rng = np.random.default_rng(0); n = 2000
shop = rng.integers(0, 500, n).astype(str); y = rng.integers(0, 2, n)      # shop means nothing here
naive = pd.Series(y).groupby(shop).transform("mean").to_numpy()[:, None]     # uses its own answer
print("leaky target encoding  ", cross_val_score(LogisticRegression(), naive, y, cv=5).mean().round(2))
safe = make_pipeline(TargetEncoder(random_state=0), LogisticRegression())
print("target encoding in folds", cross_val_score(safe, shop[:, None], y, cv=5).mean().round(2))

def smooth(mean, count, overall, k=20): return (count * mean + k * overall) / (count + k)
print("shop with 1 sale, 100% returned:", round(smooth(1.0, 1, .1), 3))
~~~
The shop is random noise. The leaky version still "finds" something. The safe one correctly finds nothing.
! Always decide what happens to a category you have never seen. It will appear on the first day in real life.
* no order → one-hot
* order → 0, 1, 2
* many values → target encoding ==inside folds==
* smooth small groups towards the overall mean
* plan for unknown categories
? Why does a rare category need smoothing in target encoding? || A shop with one sale and one return has an average of 100%, but that is one event, not a pattern. Smoothing mixes its average with the overall average, weighted by how much data it has, so small groups stay near the middle until there is evidence.
@ Coding red = 1, green = 2, blue = 3 for a linear model | Invents an order | Is best practice | Removes a feature | Saves the colours || It would treat blue as three times red.
@ Target encoding must be worked out | Inside each training fold | On all the data | On the test set | After predicting || Otherwise each row sees its own answer.
@ Tree boosting libraries such as CatBoost and LightGBM | Can handle categories directly | Need one-hot always | Cannot use categories | Need scaling || They have built-in methods for it.

=== scaling | Scaling and transforming numbers | 8 | feature scaling, standardization, min-max, log transform, robust scaler
> If one feature is in thousands and another in decimals, the big one shouts and the small one is not heard.
& grid: scaler, does, use when | StandardScaler, mean 0 and spread 1, the usual choice | MinMaxScaler, squeezes to 0 to 1, images and fixed ranges | RobustScaler, uses median and quartiles, outliers present | log1p, pulls in long tails, money and counts
Models that use **distances** (kNN, SVM, k-means), **gradients** (linear models, networks) or **penalties** (ridge, lasso) need scaling. Models that split by **order** (trees, forests, boosting) do not.
~~~
import numpy as np
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, RobustScaler, MinMaxScaler
X, y = load_wine(return_X_y=True)
print("feature sizes range from", X.mean(0).min().round(2), "to", X.mean(0).max().round(0))
for name, m in (("kNN", KNeighborsClassifier()), ("forest", RandomForestClassifier(60, random_state=0))):
    print(f"{name:7s} raw {cross_val_score(m, X, y, cv=5).mean():.2f}   scaled {cross_val_score(make_pipeline(StandardScaler(), m), X, y, cv=5).mean():.2f}")

x = np.array([[1.], [2], [3], [4], [1000]])
for s in (MinMaxScaler(), StandardScaler(), RobustScaler()):
    print(f"{type(s).__name__:15s}", s.fit_transform(x).ravel().round(2))
~~~
Look at the last part. One outlier squashes the other four values together under min-max. The robust scaler keeps them apart.
! Learn the mean and spread from training data only, and use the same numbers for test and live data.
* distance, gradient, penalty → ==scale==
* trees → no need
* StandardScaler by default
* outliers → RobustScaler or log
* fit on train only
? Why does ridge regression need scaled features? || The penalty adds up squared weights, and a weight depends on the feature's units. Distance in kilometres needs a weight a thousand times larger than in metres, so it is punished more for the same effect. Scaling makes the penalty fair.
@ Which model is unaffected by scaling? | Random forest | kNN | SVM | Neural network || Splits depend only on order.
@ One extreme value ruins | MinMaxScaler the most | RobustScaler the most | log1p the most | None of them || The extreme sets the range for everyone.
@ Test data should be scaled with | The training mean and spread | Its own mean and spread | The combined data | Nothing || Live data will be treated that way too.

=== imbalance | When one class is rare | 9 | imbalanced data, class weights, smote, undersampling, threshold tuning
> When 99 in 100 cases are normal, a lazy model learns to say "normal".
& flow: pick an honest metric > try class weights > move the threshold > resample inside folds > collect more rare cases
**Class weights** make a mistake on the rare class count more. **Threshold moving** changes the cut-off from 0.5 to what your costs suggest. **Undersampling** drops common rows, and **oversampling** or **SMOTE** adds rare ones.

For many models the threshold is the real fix. The model often ranks cases well already, and only the cut-off is wrong.
~~~
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import recall_score, precision_score, average_precision_score
X, y = make_classification(12_000, 10, n_informative=4, weights=[.97], flip_y=.01, class_sep=.9, random_state=3)
Xa, Xt, ya, yt = train_test_split(X, y, stratify=y, random_state=0)
Xa, Xv, ya, yv = train_test_split(Xa, ya, stratify=ya, random_state=0)
def show(name, p, t=.5):
    d = p >= t
    print(f"{name:22s} recall {recall_score(yt, d):.2f} precision {precision_score(yt, d):.2f} ranking {average_precision_score(yt, p):.3f}")
plain = LogisticRegression().fit(Xa, ya)
show("plain, cut at 0.5", plain.predict_proba(Xt)[:, 1])
show("class weights", LogisticRegression(class_weight="balanced").fit(Xa, ya).predict_proba(Xt)[:, 1])

miss, alarm = 20, 1                               # a miss costs 20 false alarms
pv = plain.predict_proba(Xv)[:, 1]
cuts = np.linspace(.01, .9, 90)
cost = [miss * ((pv < c) & (yv == 1)).sum() + alarm * ((pv >= c) & (yv == 0)).sum() for c in cuts]
best = cuts[np.argmin(cost)]
show(f"plain, cut at {best:.2f}", plain.predict_proba(Xt)[:, 1], best)
~~~
The ranking score hardly changes. Weights and thresholds mostly move you along the same curve.
! Weights and resampling distort probabilities. If you need a true probability, recalibrate afterwards.
* never judge by accuracy
* class_weight="balanced" is one word
* threshold = ==cost of a miss vs an alarm==
* SMOTE only inside training folds
* more real rare cases beat every trick
? A fraud model has 99.5% accuracy. Is that good? || I cannot tell. If 0.5% of payments are fraud, saying "fine" every time scores the same. I ask for recall and precision at the threshold in use, the average precision, and the money saved compared with the current rules.
@ A miss costs 50 times a false alarm. The threshold should be | Low | Exactly 0.5 | High | 1 || You accept more alarms to miss fewer cases.
@ Class weights mostly change | The trade-off between misses and alarms | The amount of data | The features | The test set || The order of cases stays much the same.
@ Copying rare rows before the split causes | The same row in train and test | Better honesty | Fewer rows | Scaling || That is leakage.

=== learning-curves | Learning and validation curves | 8 | learning curve, validation curve, diagnosis, more data
> Two simple plots tell you whether to get more data, a bigger model or a smaller one.
& plot: training rows; score | training: 50,1 100,0.98 300,0.95 600,0.93 1000,0.92 | validation: 50,0.62 100,0.71 300,0.81 600,0.86 1000,0.88
A **learning curve** plots the score as you add data. If the two lines are still closing, more data will help. If they have met at a low score, more data is a waste, and you need better features or a richer model.

A **validation curve** plots the score as you turn one setting, such as tree depth. You look for the peak before the two lines part.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import learning_curve, validation_curve
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
X, y = load_digits(return_X_y=True)
for name, m in (("naive Bayes", GaussianNB()), ("SVM", SVC(gamma=.001))):
    n, tr, va = learning_curve(m, X, y, train_sizes=[.1, .3, .6, 1.], cv=4, shuffle=True, random_state=0)
    print(name); [print(f"  {a:5d} rows  train {b:.2f}  valid {c:.2f}") for a, b, c in zip(n, tr.mean(1), va.mean(1))]
d = [2, 4, 8, 12, 20]
tr, va = validation_curve(DecisionTreeClassifier(random_state=0), X, y, param_name="max_depth", param_range=d, cv=4)
print("depth", d); print("train", tr.mean(1).round(2)); print("valid", va.mean(1).round(2))
~~~
Naive Bayes flattens early: it is too simple. The SVM keeps rising: it can use the data.
! Fix the validation data while you add training rows. If both change, the curve tells you nothing.
* lines far apart → overfit → ==more data helps==
* lines together and low → underfit → richer model
* still rising at the right edge → get data
* validation curve: find the peak
* cheap to make, saves weeks
? Your manager offers money to label 10,000 more rows. How do you decide? || I plot a learning curve on the current data. If validation is still climbing at the right edge, I estimate the gain from the slope and say yes. If it is flat, I spend the money on better features, cleaner labels or rare cases.
@ Both curves meet at 70%. More data will | Hardly help | Help a lot | Cause overfitting | Raise training score || The model has reached its limit.
@ Training 99%, validation 80% and still rising. Best move? | Get more data | Use a simpler metric | Stop | Remove validation || The gap is closing with data.
@ On a depth curve, validation peaks at 8 and falls after. Choose | About 8 | The deepest | 1 | Any || After that it memorises.

=== calibration | Calibration: can you trust the probability? | 9 | calibration, brier score, platt scaling, isotonic regression, reliability diagram
> If the model says 70% a hundred times, it should be right about seventy times.
& plot: what the model says; what really happens | ~perfect: 0,0 1,1 | too confident: 0,0.12 0.1,0.2 0.3,0.36 0.5,0.5 0.7,0.64 0.9,0.8 1,0.88
You need good probabilities when you use the number itself: expected cost, combining with other odds, or telling a person their risk. If you only rank, order is enough.

Forests tend to avoid 0 and 1. Naive Bayes and many modern deep networks are too confident. **Platt scaling** fits a small logistic curve on held-out data. **Isotonic** fits a free rising curve and needs more data. **Temperature scaling** divides the scores of a network by one number.
~~~
import numpy as np
from sklearn.datasets import make_classification
from sklearn.calibration import CalibratedClassifierCV, calibration_curve
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import brier_score_loss, roc_auc_score
X, y = make_classification(8000, 20, n_informative=3, n_redundant=10, random_state=2)
Xa, Xt, ya, yt = train_test_split(X, y, random_state=0)
for name, m in (("naive Bayes", GaussianNB()), ("calibrated", CalibratedClassifierCV(GaussianNB(), method="isotonic", cv=3))):
    p = m.fit(Xa, ya).predict_proba(Xt)[:, 1]
    real, said = calibration_curve(yt, p, n_bins=5)
    print(f"{name:12s} Brier {brier_score_loss(yt, p):.3f}  AUC {roc_auc_score(yt, p):.3f}")
    print("   says ", said.round(2), "\n   real ", real.round(2))
~~~
The order of cases (AUC) hardly moves, but what the numbers mean improves a lot.
! Calibrate on data the model was not trained on. And check each important group: a model can be right overall and wrong for one of them.
* 70% should happen ==70% of the time==
* reliability plot: said vs real
* Brier score = average squared gap, lower is better
* Platt, isotonic, temperature
* needs held-out data
? Two fraud models have the same AUC. The bank multiplies the probability by the amount to rank cases. Which matters more now? || Calibration, because the number itself is used in the sum. If one model says 90% when the truth is 60%, it pushes its cases up unfairly. I compare reliability plots and Brier scores, and calibrate on held-out data.
@ Calibration changes AUC | Very little or not at all | A lot | It doubles it | It sets it to 1 || A rising curve keeps the order.
@ A model says 0.9 and is right 70% of the time. It is | Overconfident | Underconfident | Calibrated | Underfitting || It promises more than it delivers.
@ When does calibration matter least? | When you only take the top 100 by score | When you compute expected cost | When you show a patient their risk | When you combine models || Only the order is used.

=== feature-selection | Choosing features | 9 | feature selection, mutual information, recursive elimination, lasso, boruta
> Fewer good features are faster, cheaper, easier to explain, and often just as accurate.
& grid: way, how it works, watch out | filter, score each column alone, misses teamwork | wrapper, try sets and compare, slow | built in, the model drops them (lasso or trees), depends on the model
Start with the obvious: remove constant columns, exact copies, ids, and anything you will not have at prediction time.

A feature that is useless alone can be vital together with another. Filters miss that.
~~~
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif, mutual_info_classif
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(0)
X, y = rng.normal(size=(100, 5000)), rng.integers(0, 2, 100)           # pure noise
top = SelectKBest(f_classif, k=20).fit_transform(X, y)                  # wrong: before the split
print("chosen on all data   ", cross_val_score(LogisticRegression(), top, y, cv=5).mean().round(2))
right = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression())
print("chosen inside folds  ", cross_val_score(right, X, y, cv=5).mean().round(2))

a, b, c = (rng.integers(0, 2, 2000) for _ in range(3))
Z, t = np.column_stack([a, b, c]).astype(float), a ^ b                  # needs a and b together
print("scores one by one    ", mutual_info_classif(Z, t, discrete_features=True).round(3))
m = RandomForestClassifier(50, random_state=0)
print("all three", cross_val_score(m, Z, t, cv=3).mean().round(2), " without a", cross_val_score(m, Z[:, 1:], t, cv=3).mean().round(2))
~~~
The first result is a famous mistake. There is nothing to find, yet choosing features before splitting shows a high score.
! Selecting features is part of training. Do it inside the cross-validation, never before.
* drop constants, copies, ids, future info
* filter = quick, misses teamwork
* lasso and trees choose while training
* ==select inside the folds==
* check: does the score hold with fewer?
? You have 3,000 features and 200 rows. What do you do? || I remove useless and duplicate columns, use what I know about the field to keep likely ones, and use a model with strong regularisation such as lasso or ridge. All selection happens inside cross-validation, and I check whether the same features are chosen in each fold.
@ Choosing the best 20 of 5,000 noise columns before splitting gives | A falsely high score | A score of 50% | An error | Fewer rows || The test rows helped choose.
@ A feature scores zero alone. Drop it? | Not without checking combinations | Always | Only in trees | Yes, it is noise || It may matter together with another.
@ Main gain from fewer features? | Simpler, faster and easier to keep running | Always higher accuracy | More data | No need for testing || Accuracy often stays about equal.

=== error-analysis | Error analysis: learn from mistakes | 8 | error analysis, slicing, confusion matrix, label errors, data-centric
> Read fifty mistakes by hand. It will teach you more than fifty experiments.
& cycle: collect the mistakes > tag the reason for each > count the reasons > fix the biggest > measure again
Put each error into a group you name as you go: blurry picture, sarcasm, wrong label, rare city. Then count. The largest group that you can fix comes first.

Also **slice**: work out the score for each group. An average of 92% can hide a group at 60%.
~~~
import pandas as pd, numpy as np
rng = np.random.default_rng(0); n = 3000
df = pd.DataFrame({"device": rng.choice(["phone", "laptop", "tablet"], n, p=[.6, .35, .05]),
                   "new": rng.random(n) < .3, "y": rng.integers(0, 2, n)})
ok = rng.random(n) < np.where(df.device == "tablet", .62, np.where(df.new, .86, .95))
df["right"] = ok
print("overall", df.right.mean().round(3))
s = df.groupby(["device", "new"]).right.agg(["mean", "size"])
s["errors"] = ((1 - s["mean"]) * s["size"]).round().astype(int)
s["gain_if_fixed"] = ((.95 - s["mean"]).clip(0) * s["size"] / n).round(3)
print(s.sort_values("gain_if_fixed", ascending=False).round(3))

p = pd.Series({"sure and wrong": .98, "unsure": .52})        # which to look at first
print("look first at confident mistakes: they are often wrong labels")
print(p[p > .9])
~~~
Notice that the worst group is not always the best one to fix. New users on phones have better accuracy than tablets, but there are far more of them.
! Look at the ones it got right too. A model can be right for a silly reason, such as snow in the background for "wolf".
* read ~50 errors by hand
* name a reason, ==count the reasons==
* slice the score by group
* size × gap = what to fix first
* confident and wrong → check the label
? Your model has stopped improving. What do you do before trying a bigger one? || I read a sample of errors and tag the causes, then look at scores by segment. If many are labelling mistakes, I clean labels. If one segment fails, I collect data or add features for it. If people cannot decide either, we may be near the limit of the data.
@ Best order for fixing error groups? | By size times gap | By name | Smallest first | The lowest accuracy only || That is the total gain available.
@ Confident mistakes are often | Wrong labels | Good predictions | Missing values | Slow || They are worth checking first.
@ Overall 92%, one group at 60%. You should | Report and work on that group | Report only 92% | Delete the group | Lower the threshold for all || The average hides a failure.

=== stacking | Combining models: voting, bagging, stacking | 8 | ensemble, voting, stacking, blending
> Different models make different mistakes. Combine them and the mistakes partly cancel.
& flow: data > linear model, forest, kNN > their predictions > small final model > answer
**Voting** averages the predictions. **Bagging** averages one kind of model on different samples. **Boosting** builds models in turn. **Stacking** trains a small model on the predictions of the others, so it learns whom to trust.

The key word is **different**. Five copies of the same model add nothing.
~~~
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier, StackingClassifier, VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score
X, y = make_classification(600, 15, n_informative=8, flip_y=.05, class_sep=.7, random_state=5)
base = [("linear", LogisticRegression()), ("forest", RandomForestClassifier(30, random_state=0)),
        ("svm", make_pipeline(StandardScaler(), SVC(probability=True, random_state=0)))]
for n, m in base + [("vote", VotingClassifier(base, voting="soft")), ("stack", StackingClassifier(base, LogisticRegression(), cv=3))]:
    print(f"{n:7s}{cross_val_score(m, X, y, cv=3, scoring='roc_auc').mean():.4f}")

from math import comb
print("5 independent voters, each right 70%:", round(sum(comb(5, k) * .7**k * .3**(5-k) for k in (3, 4, 5)), 3))
~~~
In stacking, the final model must learn from predictions made on rows the base models did **not** train on. scikit-learn handles this with «cv».
! Each extra model costs time, memory and maintenance for ever. A 0.2% gain wins a contest, and is rarely worth it in real life.
* average = quick and safe
* stacking = ==learn whom to trust==
* needs different models
* use out-of-fold predictions
* worth the cost? ask first
? Why must stacking use out-of-fold predictions? || A base model looks far better on its own training rows than on new ones. If the final model sees those rosy predictions, it learns to trust the one that overfits most. Out-of-fold predictions show how each behaves on unseen data.
@ Averaging helps most when the models' errors are | Not alike | Identical | All zero | All in one direction || Shared mistakes cannot cancel.
@ In stacking the final model's inputs are | The base models' predictions | The raw images only | The labels | Random numbers || It learns how to weigh them.
@ Five independent 70% voters together reach about | 84% | 70% | 100% | 35% || The majority is right more often than any one.

=== interpret | Explaining a model | 10 | interpretability, shap, permutation importance, partial dependence, lime
> Ask three questions: which features matter, in which direction, and why this answer for this person?
& grid: question, tool | what matters overall?, permutation importance | how does it act?, partial dependence plot | why this one case?, SHAP values | what would change the answer?, counterfactual
**Permutation importance**: shuffle one column and see how much the score drops. **Partial dependence**: change one feature for everyone and watch the average prediction. **SHAP**: share one prediction fairly among the features, so that the parts add up to it.
~~~
import numpy as np
from itertools import combinations
from math import factorial
from sklearn.ensemble import RandomForestRegressor
from sklearn.inspection import permutation_importance
rng = np.random.default_rng(0)
X = rng.uniform(0, 1, (800, 3)); y = 10 * X[:, 0] + 5 * np.sin(6 * X[:, 1]) + rng.normal(0, .3, 800)
m = RandomForestRegressor(80, random_state=0).fit(X[:600], y[:600])
print("shuffle test:", permutation_importance(m, X[600:], y[600:], n_repeats=5, random_state=0).importances_mean.round(2))
for v in (.1, .25, .5, .75):                                   # partial dependence of feature 1
    Z = X[600:].copy(); Z[:, 1] = v; print(f"  feature 1 at {v}: average prediction {m.predict(Z).mean():.1f}")

x, bg = X[700], X[:100]                                        # SHAP from its definition
def value(S):                                                  # known features from x, others from the background
    Z = bg.copy(); Z[:, list(S)] = x[list(S)]; return m.predict(Z).mean()
phi = [sum(factorial(len(S)) * factorial(2 - len(S)) / 6 * (value(S + (i,)) - value(S))
           for r in range(3) for S in combinations([j for j in range(3) if j != i], r)) for i in range(3)]
print("average", value(()).round(2), "+ parts", np.round(phi, 2), "=", round(value(()) + sum(phi), 2), " prediction", m.predict([x])[0].round(2))
~~~
! These tools explain the **model**, not the world. Two linked features can share or steal credit, and a high importance does not mean that changing the feature changes the outcome.
* shuffle test on ==held-out data==
* partial dependence = average effect
* SHAP parts add up to the prediction
* linked features share credit
* explains the model, not the cause
? A loan is refused and the person asks why. What do you give them? || The few features that pushed the score down the most, in plain words, and what realistic change would have led to approval. I make sure these are real reasons in the model, not a story made up afterwards, and that no unfair stand-in feature is behind them.
@ Permutation importance should be measured on | Held-out data | Training data only | The label | Random data || On training data, overfitted features look important.
@ SHAP values for one case add up to | The prediction minus the average prediction | 1 | The accuracy | Zero always || They share out that difference.
@ Two nearly identical features each show low importance. Perhaps | They cover for each other | Both are useless | The model is broken | They are the target || Shuffling one leaves the other to do its work.

=== tuning-bayes | Smarter tuning: random, halving, Bayesian | 9 | hyperparameter optimization, optuna, successive halving, bayesian optimization, random search
> Do not search everywhere. Drop bad settings early and look near the good ones.
& flow: try 27 settings on little data > keep the best 9 > more data > keep 3 > full data > 1 winner
**Random search** beats a grid for the same cost, because it tries more different values of the settings that matter. **Successive halving** gives every setting a small budget, drops the worst, and gives more to the rest. **Bayesian** search builds a quick model of "setting to score" and tries where it expects to gain. Tools: Optuna, Ray Tune.
~~~
import numpy as np
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import Matern
from scipy.stats import norm
import warnings; warnings.filterwarnings("ignore")
score = lambda x: -(x - .73)**2 * 8 + .15 * np.sin(18 * x) + 1       # hidden: best setting unknown
grid = np.linspace(0, 1, 400)
rng = np.random.default_rng(1)
X = list(rng.random(3)); Y = [score(x) for x in X]
for step in range(9):
    gp = GaussianProcessRegressor(Matern(length_scale=.2, nu=2.5), alpha=1e-6, normalize_y=True).fit(np.c_[X], Y)
    mu, sd = gp.predict(grid[:, None], return_std=True)
    z = (mu - max(Y)) / (sd + 1e-9)
    gain = (mu - max(Y)) * norm.cdf(z) + sd * norm.pdf(z)            # expected improvement
    X.append(grid[gain.argmax()]); Y.append(score(X[-1]))
print("Bayesian, 12 tries:", round(max(Y), 4), " true best:", score(grid).max().round(4))
print("random,   12 tries:", np.mean([score(rng.random(12)).max() for _ in range(500)]).round(4), "on average")
~~~
Expected improvement balances two wishes: try where the guess is high, and try where we know little.
## Practical order
Learning rate first, on a log scale. Then the size of the model. Then regularisation. Fix the seed, limit the time, and write down every run.
! Hundreds of tries on the same validation set will overfit it. Keep a final test set, and prefer settings that sit on a broad, flat peak.
* random before grid
* halving: ==drop losers early==
* Bayesian: learn where to look next
* learning rate on a log scale
* many tries → validation gets used up
? You have 24 hours of GPU time and each full run takes 2 hours. How do you tune? || I do not spend it on 12 full runs. I sample many settings, run each for a few minutes, drop the worst half and give the rest more time, again and again. I search the learning rate on a log scale and keep the last hours for the top two with different seeds.
@ Learning rates should be sampled | On a log scale | Evenly from 0 to 1 | Only at 0.1 | In whole numbers || The useful range covers several powers of ten.
@ Successive halving saves time by | Stopping poor settings early | Using fewer features | Skipping validation | Buying GPUs || Most of the budget goes to the promising ones.
@ Expected improvement prefers points that are | Promising or uncertain | Already tried | Far from everything | The lowest || It balances use and exploration.

=== semi-active | Learning with few labels | 9 | semi-supervised, active learning, weak supervision, pseudo labels, self-training, transfer learning
> Labels cost money. Use the unlabelled data, borrow from other tasks, and label only what teaches the most.
& grid: you have, try | a related big model, transfer learning | lots of unlabelled data, self-training | a budget to label more, active learning | experts with rules, weak supervision
**Self-training**: train on what you have, let the model label the cases it is sure about, train again. **Active learning**: let the model ask for the labels it is least sure about. **Weak supervision**: write rough rules, combine their votes, and train on the result.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
X, y = load_digits(return_X_y=True); X = X / 16
Xa, Xt, ya, yt = train_test_split(X, y, random_state=0)
def run(how, rounds=8, start=30, step=20):
    out = []
    for seed in range(4):
        rng = np.random.default_rng(seed); have = list(rng.choice(len(Xa), start, replace=False)); s = []
        for _ in range(rounds):
            m = LogisticRegression(max_iter=300, C=5).fit(Xa[have], ya[have]); s.append(m.score(Xt, yt))
            rest = np.setdiff1d(np.arange(len(Xa)), have)
            if how == "ask":
                p = np.sort(m.predict_proba(Xa[rest]), 1); pick = rest[np.argsort(p[:, -1] - p[:, -2])[:step]]   # smallest gap
            else: pick = rng.choice(rest, step, replace=False)
            have += list(pick)
        out.append(s)
    return np.mean(out, 0).round(3)
print("labels ", [30 + 20 * i for i in range(8)])
print("random ", run("random")); print("ask    ", run("ask"))
~~~
Asking about unsure cases usually reaches the same score with fewer labels.
! Self-training can teach a model its own mistakes. Accept only very confident labels, and always test on real, human labels.
* pretrained model first
* self-training: only ==very sure== guesses
* active: label where it is unsure
* add some random picks too, for balance
* never test on machine-made labels
? You have 100,000 photos and money to label 2,000. What is your plan? || I start from a pretrained model, label a random 500 for a fair test set and another few hundred to begin. Then in rounds I label the ones the model is least sure about, mixed with some random ones and rare classes, and watch the learning curve to see when to stop.
@ Active learning asks for labels of | The least certain cases | The easiest cases | The newest cases | All cases || Those carry the most new information.
@ The main risk of self-training is | Repeating its own mistakes | Too many labels | Slow prediction | Too little data || Wrong guesses become training data.
@ The test set should be labelled by | People, on a random sample | The model itself | Rules | Active learning picks || Otherwise the score is not honest.

=== shift | When the world changes: distribution shift | 9 | distribution shift, covariate shift, label shift, concept drift, domain adaptation, importance weighting
> A model is a photo of the past. Shift is what happens when the scene has moved.
& grid: name, what changed, example | covariate shift, the inputs, a new camera | label shift, how common each class is, flu season | concept drift, the meaning, new kinds of fraud
Name the kind of shift first, because the remedy differs. For inputs, reweight or collect new data. For class shares, adjust the probabilities. For meaning, you need fresh labels.

A neat test: train a classifier to tell old data from new. If it cannot, there is no visible shift. If it can, its top features show what moved.
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(0)
old, new = rng.normal(0, 1, (2000, 3)), rng.normal([1, 0, 0], 1, (2000, 3))
D, who = np.vstack([old, new]), np.r_[np.zeros(2000), np.ones(2000)]
c = RandomForestClassifier(60, min_samples_leaf=20, random_state=0)
print("can we tell old from new? AUC", cross_val_score(c, D, who, cv=3, scoring="roc_auc").mean().round(2), " feature:", c.fit(D, who).feature_importances_.argmax())

f = lambda X: X[:, 0]**2                                          # a curve, but we fit a line
p = LogisticRegression().fit(D, who).predict_proba(old)[:, 1]; w = p / (1 - p)   # looks like new → count more
for name, sw in (("plain", None), ("reweighted", w)):
    m = LinearRegression().fit(old, f(old), sample_weight=sw)
    print(f"{name:11s} error on new data {np.mean((m.predict(new) - f(new))**2):.2f}")

q, prior_old, prior_new = .30, .10, .40                           # label shift: disease became common
odds = q / (1 - q) * (prior_new / (1 - prior_new)) / (prior_old / (1 - prior_old))
print("30% becomes", round(odds / (1 + odds), 2))
~~~
! Reweighting only works where old data still has some similar cases. It cannot teach the model about something it never saw.
* inputs moved, class shares moved, or ==meaning moved==
* old-vs-new classifier finds the shift
* weight old rows that look new
* new meaning needs new labels
* test on the latest data, always
? A skin model works in one clinic and fails in another. How do you find out why? || I train a classifier to tell images of the two clinics apart and look at what it uses: camera, light, skin tone, age. I compare how common each diagnosis is, and check scores within matching groups. That tells me whether to recalibrate, collect images from the second clinic, or both.
@ Fraudsters invent a new trick. This is | Concept drift | Covariate shift | Label noise | Underfitting || The link between input and label changed.
@ A classifier that cannot tell old from new data (AUC 0.5) suggests | No visible shift in the inputs | Strong shift | A bug | Overfitting || The two sets look the same.
@ Disease becomes four times as common, symptoms unchanged. You should | Adjust the predicted probabilities | Retrain from zero | Do nothing | Remove features || This is label shift, and a prior correction is enough.

=== theory | Why learning works at all | 10 | generalization, vc dimension, no free lunch, bias variance, double descent, inductive bias
> Seeing 1,000 examples can tell you about a million others, but only if you assume something.
& plot: size of the model; error on new data | classic then modern: 1,8 2,5 3,3.4 4,3 5,3.8 6,5.8 7,8.5 8,5.4 9,3.8 10,2.9 12,2.3 14,2
**No free lunch**: averaged over all imaginable problems, no method beats guessing. A method works because its assumptions, its **inductive bias**, fit the real world. Trees assume steps. CNNs assume that a pattern means the same anywhere in the picture.

**Generalisation gap**: roughly, it grows with the flexibility of the model and shrinks with √n. That is the reasoning behind more data and simpler models.

**Double descent**: past the point where a model can memorise everything, the error can fall again. Among the many perfect fits, training tends to find a smooth one. This helps to explain why huge networks work.
~~~
import numpy as np
rng = np.random.default_rng(0)
n, d = 100, 10
X, Xt = rng.normal(size=(n, d)), rng.normal(size=(2000, d))
truth = rng.normal(size=d)
y = X @ truth + rng.normal(0, 1, n)
W = rng.normal(size=(d, 3000))
feat = lambda A, k: np.maximum(0, A @ W[:, :k]) / np.sqrt(k)
for k in (10, 30, 60, 90, 100, 110, 150, 400, 3000):
    w = np.linalg.pinv(feat(X, k), rcond=1e-10) @ y                    # smallest weights that fit
    tr = np.mean((feat(X, k) @ w - y)**2)
    te = np.mean((feat(Xt, k) @ w - Xt @ truth)**2)
    print(f"{k:5d} features  train {tr:5.2f}  new data {te:8.2f}")
~~~
Watch the error on new data shoot up near 100 features, where the model can only just fit all 100 points, then come down again.
! Double descent does not mean "always go bigger". With good regularisation the peak often disappears, and a small model may still win.
* no method is best for everything
* ==inductive bias== = the built-in assumptions
* gap grows with flexibility, shrinks with √n
* double descent: worst when it just barely fits
* choose a model whose assumptions fit your problem
? What does the "no free lunch" idea mean in practice? || There is no single best algorithm. Each does well when its assumptions match the data. So I use what I know about the problem to choose, compare a few quite different models with honest validation, and do not trust claims that one method always wins.
@ A CNN's inductive bias is that | Nearby pixels matter and patterns can appear anywhere | Features are independent | The data is linear | Order does not matter || That fits pictures well.
@ In double descent, error on new data peaks when the model | Can just barely fit the training data | Is tiny | Is very large | Has no features || It is forced into a wild shape.
@ The generalisation gap usually shrinks with | More data | A more flexible model | More tries on the test set | Fewer rows || More examples leave less room for luck.

=== conformal | Honest uncertainty: conformal prediction | 9 | conformal prediction, prediction interval, uncertainty, coverage, quantile
> Wrap any model in a promise: the true answer is inside this range nine times out of ten.
& flow: train any model > measure its errors on fresh data > take the 90% error size > prediction plus or minus that
A **prediction interval** covers a single new case. It is wider than a confidence interval, which is about an average.

**Conformal prediction** needs no assumption about the shape of the errors. It only asks that new data comes from the same source as the calibration data. For classes, it gives a **set** of possible answers: a small set when the case is easy, a larger one when it is not.
~~~
import numpy as np
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.datasets import load_digits
rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 3000)[:, None]; y = np.sin(x[:, 0]) * 3 + rng.standard_t(3, 3000)
m = RandomForestRegressor(60, min_samples_leaf=10, random_state=0).fit(x[:1500], y[:1500])
def cut(s, a=.1): return np.quantile(s, min(1, np.ceil((len(s) + 1) * (1 - a)) / len(s)))
q = cut(abs(y[1500:2200] - m.predict(x[1500:2200])))             # calibration errors
inside = abs(y[2200:] - m.predict(x[2200:])) <= q
print(f"prediction plus or minus {q:.2f} covers {inside.mean():.1%} of new cases (promised 90%)")

X, t = load_digits(return_X_y=True); mix = rng.permutation(len(t))
X, t = X[mix] + rng.normal(0, 7, X.shape), t[mix]                 # shuffled, blurry pictures
c = RandomForestClassifier(60, random_state=0).fit(X[:700], t[:700])
P = c.predict_proba(X); s = 1 - P[np.arange(len(t)), t]
q = cut(s[700:1200]); sets = P[1200:] >= 1 - q
print("true digit in the set:", sets[np.arange(len(sets)), t[1200:]].mean().round(3))
print("set sizes:", dict(zip(*map(np.ndarray.tolist, np.unique(sets.sum(1), return_counts=True)))))
~~~
Large sets are a natural signal: send those cases to a person.
! The 90% is an average over all cases. It can be 97% for easy groups and 75% for a hard one. Check the coverage in each group.
* interval for ==one new case==, not the average
* calibrate on fresh data
* works with any model
* unsure → wider range or bigger set
* promise breaks if the data shifts
? A hospital wants a range with each prediction. How do you give one you can defend? || I hold back a calibration set, measure how large the errors are, and take the 90% point as the margin. That promises 90% coverage without assuming a bell curve. I check coverage for each patient group and recalibrate when the data changes.
@ Compared with a confidence interval for the mean, a prediction interval is | Wider | Narrower | The same | Always zero || It includes the spread of single cases.
@ Conformal prediction assumes that | New data comes from the same source as calibration data | Errors are normal | The model is linear | Classes are balanced || That is its main condition.
@ A prediction set of five classes means | The model is unsure | An error | High accuracy | Five models || It needs that many to keep its promise.
`);
