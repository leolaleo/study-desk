/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== ml-workflow | The ML workflow and data leakage | 11 | machine learning, train test split, data leakage, scikit-learn, sklearn, pipeline, predictive modeling
> A model that looks brilliant in the notebook and fails in real life has usually seen the answers.
& flow: split first > explore train > build > tune on validation > test once
& cells: train train train train *validation* *test* | learn here | choose here | touch once
## The path
Frame the problem, pick the metric, get data, split, build a simple baseline, engineer features, train, tune on validation, test once, deploy, monitor.

**Training** data teaches. **Validation** data helps you choose. **Test** data is opened once, at the end.

**Leakage** is information in training that you will not have at prediction time. Three usual forms: a feature created after the outcome, preprocessing fitted on all rows, and the same person appearing in both train and test.
~~~
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier

X, y = make_classification(1000, 10, weights=[.8], random_state=0)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=.2, stratify=y, random_state=0)

base = DummyClassifier(strategy="most_frequent").fit(Xtr, ytr)
model = make_pipeline(StandardScaler(), LogisticRegression()).fit(Xtr, ytr)
print("baseline", base.score(Xte, yte), "model", model.score(Xte, yte))
~~~
The pipeline learns its scaling from training rows only, so nothing leaks.
% Leakage is a practice exam that contains the real exam's answers. The high score teaches you nothing.
! For time-based problems never split at random. Train on the past, test on the future.
* baseline first, always
* train = learn, valid = choose, ==test = once==
* fit scalers and imputers on train only (use Pipeline)
* leak sources: future info, global stats, same person twice
* time data → chronological split
? Your model has 99% accuracy. What do you do? || I get suspicious. I check class balance against a majority baseline, look for leaky features by reviewing the most important ones and when each value becomes known, look for duplicates across the split, and re-test on a time-based or group-based split.
@ Fitting a scaler on the full data before splitting is | Data leakage | Good practice | Regularisation | Stratifying || Test-set statistics influence training.
@ Predicting churn with a "cancellation reason" column is | Leakage from the future | A strong honest feature | Underfitting | Feature scaling || The reason only exists after the customer leaves.
@ Why build a dummy baseline? | To see whether the model beats doing nothing clever | To speed up training | To reduce features | To tune the learning rate || 95% accuracy is worthless if 95% of rows share one class.

=== bias-variance | Overfitting, underfitting and bias-variance | 9 | overfitting, underfitting, bias, variance, generalization
> Too simple misses the pattern. Too flexible memorises the noise. You want the middle.
& plot: how flexible the model is; error | training: 1,9 2,6 3,4 4,2.8 5,1.9 6,1.2 7,.7 8,.3 | new data: 1,9.5 2,6.8 3,5 4,4.2 5,4.3 6,5.2 7,6.8 8,9
**Bias** is error from wrong or simple assumptions. **Variance** is error from being too sensitive to the training sample. Expected squared error splits into bias squared, plus variance, plus noise you cannot remove.

## Read it from two numbers
Train error high and validation error high: **underfitting**. Train error low and validation error much higher: **overfitting**.

## Fixes
Underfitting: richer model, better features, less regularisation. Overfitting: more data, simpler model, regularisation, early stopping, dropout, or averaging many models.
~~~
import numpy as np
rng = np.random.default_rng(3)
f = lambda x: np.sin(3 * x)
x, xt = rng.uniform(-1, 1, 15), rng.uniform(-1, 1, 200)
y, yt = f(x) + rng.normal(0, .2, 15), f(xt) + rng.normal(0, .2, 200)
for d in (1, 3, 10):
    c = np.polyfit(x, y, d)
    tr = np.mean((np.polyval(c, x) - y)**2)
    te = np.mean((np.polyval(c, xt) - yt)**2)
    print(f"degree {d:2d}: train {tr:.3f}  test {te:.3f}")
~~~
% One student only learns the chapter titles. Another memorises last year's answers word for word. Both fail a new exam.
! More data fixes high variance, not high bias. Plot a learning curve before asking for more data.
* high bias → both errors high
* high variance → ==big gap== train vs valid
* more data helps variance only
* bagging cuts variance, boosting cuts bias
? Training accuracy is 99% and validation is 75%. What now? || That gap is overfitting, once I have ruled out a split or leakage problem. I would try more data or augmentation, stronger regularisation, a simpler model, early stopping and fewer features, changing one thing at a time against cross-validation.
@ Train error 25%, validation 26%, humans reach 3%. The problem is | Underfitting | Overfitting | Leakage | Class imbalance || Both errors are high and close together, so bias is the issue.
@ Which helps high variance the most? | More training data | A bigger model | Fewer rows | Removing regularisation || More examples make memorising harder.
@ Random forests mainly reduce | Variance | Bias | Noise in labels | Training time || Averaging many different trees cancels their individual errors.

=== regularisation | Regularisation: L1, L2 and friends | 8 | regularization, lasso, ridge, elastic net, l1, l2
> Add a cost for large weights, so the model must earn its complexity.
& vs: L1, lasso: some weights become exactly 0; picks features | L2, ridge: all weights shrink; keeps every feature
**L2 (ridge)** adds the sum of squared weights. It shrinks all of them smoothly. **L1 (lasso)** adds the sum of absolute weights. It pushes some to exactly zero, so it also selects features. **Elastic net** mixes both.

The strength is usually called lambda or alpha. Higher means simpler. In scikit-learn's LogisticRegression, «C» is the inverse, so a **smaller C is stronger** regularisation.
~~~
import numpy as np
from sklearn.linear_model import Lasso, Ridge
rng = np.random.default_rng(0)
X = rng.normal(size=(100, 6))
y = 4*X[:, 0] - 2*X[:, 1] + rng.normal(0, .5, 100)   # only two matter
print("ridge", Ridge(alpha=10).fit(X, y).coef_.round(2))
print("lasso", Lasso(alpha=.2).fit(X, y).coef_.round(2))
~~~
## Why L1 gives zeros
L1's allowed region is a diamond with corners on the axes. The best point often lands on a corner, where some weights are zero. L2's region is a round ball with no corners.
! Scale features first. Otherwise a feature measured in tiny units needs a big weight and is punished unfairly.
* L2 = shrink all. ==L1 = zero some out==
* bigger λ → simpler model, more bias
* sklearn C = 1 / λ (small C = strong)
* scale features first
* also regularise: dropout, early stopping, augmentation
? When would you choose L1 over L2? || When I believe few features matter or I need a short, explainable model. With groups of highly correlated features L1 picks among them unstably, so I would use elastic net or L2.
@ Which can set coefficients exactly to zero? | L1 | L2 | Both equally | Neither || The diamond shape of L1 makes corner solutions likely.
@ In LogisticRegression, C = 0.01 compared with C = 100 is | Stronger regularisation | Weaker regularisation | More data | A higher learning rate || C is the inverse of the strength.
@ Raising lambda a lot leads to | Underfitting | Overfitting | Leakage | Faster convergence always || Weights shrink until the model is too simple.

=== metrics-class | Classification metrics that match the cost | 12 | precision, recall, f1, roc auc, confusion matrix, accuracy, evaluation
> Accuracy asks how often you are right. The business asks which mistakes hurt.
& grid: , predicted yes, predicted no | really yes, ==caught== (TP), missed (FN) | really no, false alarm (FP), ==left alone== (TN)
**Precision** = TP / (TP + FP): when we raise an alarm, how often is it real? **Recall** = TP / (TP + FN): of all real cases, how many did we catch? **F1** is their harmonic mean.

Missing a tumour is costly, so favour recall. Sending a good email to spam is costly, so favour precision.

**ROC AUC** is the chance that a random positive scores above a random negative. With rare positives it can look good while precision is poor, so also show **PR AUC**.
~~~
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score
y    = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
prob = [.9, .8, .4, .3, .6, .35, .3, .1, .1, .05]
for t in (0.5, 0.25):
    pred = [int(p >= t) for p in prob]
    tn, fp, fn, tp = confusion_matrix(y, pred).ravel()
    print(f"threshold {t}: TP{tp} FP{fp} FN{fn} TN{tn}",
          "precision", round(precision_score(y, pred), 2),
          "recall", round(recall_score(y, pred), 2),
          "f1", round(f1_score(y, pred), 2))
~~~
## The threshold is a business choice
0.5 is only a default. Pick it from the cost of each mistake or from how many cases a team can review.
% Recall is a wide fishing net: it catches everything, boots included. Precision is a spear: few catches, nearly all fish.
! ROC AUC judges ranking, not whether probabilities are right. If you act on the probability itself, check calibration.
* precision = TP / all I flagged
* recall = TP / ==all real cases==
* F1 = 2PR / (P + R)
* lower threshold → recall up, precision usually down
* rare class → PR curve
? Which metric for fraud detection and why? || Not accuracy, since fraud is rare. I would track recall at a fixed precision or at the review team's daily capacity, and PR AUC to compare models. I would then set the threshold from the cost of a missed fraud against the cost of a blocked good customer.
@ 1% of cases are positive. A model that always says "no" has | 99% accuracy and 0% recall | 1% accuracy | 99% recall | 50% AUC and 99% precision || It never catches a positive, yet looks accurate.
@ TP 40, FP 10, FN 40. Precision and recall? | 0.80 and 0.50 | 0.50 and 0.80 | 0.80 and 0.80 | 0.40 and 0.10 || 40/50 and 40/80.
@ Lowering the threshold usually | Raises recall and lowers precision | Raises both | Lowers recall | Changes ROC AUC || More cases are flagged, real and false. AUC does not depend on one threshold.
@ ROC AUC of 0.5 means | Ranking no better than chance | Half the predictions are right | A perfect model | 50% recall || A random positive beats a random negative half the time.

=== metrics-reg | Regression metrics | 7 | rmse, mae, r2, mape, regression metrics
> Pick the error measure that matches how much a big miss hurts.
& bars: MAE, typical miss 4 | RMSE, big misses count more 9
**MAE** is the average size of the error, easy to explain. **RMSE** squares errors first, so big misses count more. **R²** is the share of variation explained compared with always guessing the mean. **MAPE** is percent error, and breaks when actual values are near zero.
~~~
import numpy as np
y    = np.array([100, 150, 200, 250])
good = np.array([110, 140, 210, 240])      # four small misses
odd  = np.array([100, 150, 200, 290])      # one big miss
for name, p in (("steady", good), ("one big miss", odd)):
    e = y - p
    r2 = 1 - (e**2).sum() / ((y - y.mean())**2).sum()
    print(f"{name:13s} MAE {np.abs(e).mean():5.1f}  RMSE {np.sqrt((e**2).mean()):5.1f}  R2 {r2:.3f}")
~~~
Both have the same MAE. RMSE shows that the second one has a large miss.
! R² can be negative on test data. That means the model is worse than guessing the mean.
* MAE: typical miss, same units
* RMSE ≥ MAE, ==punishes big misses==
* R² = 1 − model error / mean-guess error
* MAPE breaks near zero
* always compare with a naive baseline
? RMSE is much larger than MAE. What does that tell you? || A few errors are very large. I would look at those rows, since they may be outliers, a segment the model does not understand, or data errors, and ask whether the business cares about those misses.
@ Which reacts most to one huge error? | RMSE | MAE | Median absolute error | None || Squaring makes large errors dominate.
@ R² of -0.2 on the test set means | Worse than predicting the mean | 20% error | A strong negative relationship | A coding error for sure || The baseline of guessing the mean beats the model.
@ Demand is often zero. Avoid | MAPE | MAE | RMSE | WAPE || Dividing by zero or near zero blows up.

=== cv-tuning | Cross-validation and tuning | 9 | cross validation, hyperparameter tuning, grid search, optuna, k-fold
> One split can be lucky. Several splits tell you how lucky.
& grid: round, part 1, part 2, part 3, part 4 | 1, ==check==, learn, learn, learn | 2, learn, ==check==, learn, learn | 3, learn, learn, ==check==, learn | 4, learn, learn, learn, ==check==
**K-fold** cuts data into k parts, trains on k minus 1 and checks on the one left out, k times. Report the mean and the spread. Use **stratified** folds for uneven classes, **group** folds when one person has many rows, and **time series** folds when order matters.

**Hyperparameters** are settings you choose, such as tree depth. Weights are learned. **Random search** often beats grid search for the same budget, because usually only a few settings matter. **Bayesian** tools such as Optuna use past trials to pick the next.
~~~
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score, RandomizedSearchCV
X, y = load_breast_cancer(return_X_y=True)
rf = RandomForestClassifier(n_estimators=60, random_state=0)
s = cross_val_score(rf, X, y, cv=5, scoring="roc_auc")
print(f"AUC {s.mean():.3f} plus or minus {s.std():.3f}")

search = RandomizedSearchCV(rf, {"max_depth": [3, 5, None],
                                 "min_samples_leaf": [1, 3, 10]},
                            n_iter=4, cv=3, scoring="roc_auc", random_state=0).fit(X, y)
print(search.best_params_, round(search.best_score_, 3))
~~~
! The best cross-validation score after many trials is a bit too optimistic, because you picked the winner. Confirm on an untouched test set or use nested cross-validation.
* k-fold: k = 5 or 10
* stratified | group | ==time series== folds
* report mean ± spread
* random search > grid for the same budget
* tuning winner's score is optimistic
? How do you validate a model for data with several rows per patient? || With group k-fold, so all rows of one patient stay in one fold. Otherwise the model can recognise the patient, and the score reflects memory rather than performance on new patients.
@ Sales forecasting needs | Time series split | Shuffled k-fold | Leave-one-out at random | No validation || The model must never train on the future.
@ Which is a hyperparameter? | Tree depth | A regression coefficient | A network weight | The predicted value || You set it before training.
@ Two models score 0.81 and 0.82, each varying by 0.03 across folds. You | Cannot claim a real difference | Ship the second as clearly better | Average their scores | Need fewer folds || The gap is smaller than the noise.

=== features | Feature engineering and imbalanced classes | 10 | feature engineering, one-hot encoding, target encoding, imbalance, smote, feature selection
> On tabular data, a good feature usually beats a fancier model.
& tree: 2026-12-24 18:40 | hour: 18 | weekday: Thursday | is holiday: 1 | days since last visit: 3
**Categories**: one-hot for few values, target or count encoding for many. **Numbers**: log for long tails, ratios such as spend per visit. **Dates**: day of week, days since last order. **Text**: TF-IDF or embeddings.

**Scaling** matters for models using distances or gradients: kNN, SVM, linear models, neural nets. Trees do not need it.

## Uneven classes
First choose a proper metric. Then try class weights, then moving the threshold, then resampling. If you oversample or use SMOTE, do it inside each training fold only.
~~~
import numpy as np, pandas as pd
df = pd.DataFrame({"when": pd.to_datetime(["2026-01-03", "2026-01-05", "2026-01-10"]),
                   "spend": [10, 1000, 50], "visits": [2, 10, 5],
                   "plan": ["free", "pro", "free"]})
df["weekend"] = df["when"].dt.dayofweek >= 5
df["log_spend"] = np.log1p(df["spend"]).round(2)
df["per_visit"] = df["spend"] / df["visits"]
print(pd.get_dummies(df.drop(columns="when"), columns=["plan"]))
~~~
! Target encoding on the full data leaks the answer. Compute it out of fold, with smoothing for rare categories.
* few categories: one-hot. many: target / count encoding
* ==trees do not need scaling==
* log1p for long tails
* imbalance: metric → class weights → threshold → resample
* SMOTE inside the training fold only
? You have a zip code column with 30,000 values. How do you use it? || One-hot is too wide. I would try out-of-fold smoothed target encoding, count encoding, joining useful facts such as region or density, or a learned embedding in a neural net. I would also check whether zip code acts as a proxy for a protected group.
@ Which needs feature scaling? | k-nearest neighbours | Random forest | Decision tree | XGBoost || kNN uses distances, so large-unit features would dominate.
@ SMOTE before the train/test split causes | Leakage | Better tests | Fewer rows | Scaling || Synthetic points mix information from test rows into training.
@ First step with 1% positives? | Choose a metric that reflects the rare class | Delete the majority class | Use accuracy | Add layers || Without the right metric you cannot tell whether any fix helped.
`);
