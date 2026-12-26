/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== descriptive | Centre, spread and shape | 8 | statistics, mean, median, variance, standard deviation, percentile
> One number for the middle, one for the spread, and a look at the shape. That is half of statistics.
& cells: 20 22 *23* 25 90 | middle value 23 = median; mean = 36, pulled up by the 90
The **mean** balances the data but is pulled by extremes. The **median** is the middle value and resists them. **Standard deviation** is the typical distance from the mean. The **IQR** is the width of the middle half.

For a sample we divide by n minus 1, not n. The sample mean sits closer to its own data than the true mean does, so dividing by n would make the spread look too small.
~~~
import numpy as np
pay = np.array([40, 42, 45, 47, 50, 400])
print("mean", pay.mean(), "median", np.median(pay))
print("sample std", pay.std(ddof=1).round(1))
q1, q3 = np.percentile(pay, [25, 75])
iqr = q3 - q1
print("outliers:", pay[(pay < q1 - 1.5*iqr) | (pay > q3 + 1.5*iqr)])
~~~
% If a billionaire walks into a cafe, the mean wealth jumps wildly. The median customer has not changed.
! NumPy's «std()» divides by n by default, while pandas divides by n minus 1. The same column can show two answers.
* mean → pulled by extremes. ==median → robust==
* variance = average squared distance, std = √variance
* IQR = Q3 − Q1, fence = 1.5 × IQR
* z = (x − mean) / std
* report latency with p50, p95, p99, not the mean
? When do you report the median instead of the mean? || When the data is skewed or has outliers, such as income, house prices or response times. The median describes the typical case. I often report both, since a gap between them shows skew.
@ Which is most affected by one extreme value? | Mean | Median | IQR | Mode || Every value enters the mean directly.
@ A z-score of 2 means | Two standard deviations above the mean | Twice the mean | The 2nd percentile | A p-value of 2 || z counts standard deviations from the mean.
@ Why n minus 1 in sample variance? | It corrects the bias from using the sample mean | It makes the maths simpler | It removes outliers | It is a rounding rule || One degree of freedom is used up estimating the mean.

=== probability | Probability and Bayes' rule | 10 | probability, bayes, conditional probability
> Bayes' rule tells you how much a new piece of evidence should change your mind.
& tree: 1,000 people | 10 ill: 9 test positive; 1 is missed | 990 healthy: 50 test positive; 940 test negative
**Conditional probability** P(A given B) is the chance of A once you know B happened. It is not the same as P(B given A).

**Bayes' rule**: P(A given B) = P(B given A) × P(A) / P(B). The term P(A) is the **prior**, or base rate. People often forget it.

## The classic test question
A fraud flag catches 99% of fraud and wrongly flags 1% of good payments. Only 1 in 1,000 payments is fraud. A payment is flagged. Is it fraud?
~~~
prior = 0.001
catch = 0.99          # P(flag given fraud)
false_alarm = 0.01    # P(flag given good)

p_flag = catch * prior + false_alarm * (1 - prior)
print(f"P(fraud given flag) = {catch * prior / p_flag:.1%}")
~~~
About 9%. In 100,000 payments there are 100 frauds and 99 are caught, but about 999 good payments are flagged too.
% Hoofbeats probably mean horses, not zebras, unless you live near zebras. That is the base rate.
! Do not multiply probabilities unless the events are independent.
* P(A|B) ≠ P(B|A)
* ==posterior = likelihood × prior / evidence==
* rare event + decent test = many false alarms
* independent: P(A and B) = P(A) × P(B)
* at least one = 1 − P(none)
? A test is 99% accurate for a disease that 1 in 1,000 people have. You test positive. What is the chance you have it? || About 9%, assuming 99% sensitivity and 99% specificity. In 100,000 people there are 100 cases and 99 test positive, but about 999 healthy people also test positive. So it is 99 out of 1,098. The low base rate dominates.
@ The prior in Bayes' rule is | The belief before seeing the evidence | The final answer | The error rate | The sample size || It is the base rate you start from.
@ Chance of at least one six in two fair dice rolls? | 11/36 | 2/6 | 1/36 | 12/36 || 1 minus (5/6 × 5/6) = 11/36.
@ Why does a good fraud model still create many false alarms? | Fraud is rare, so good payments vastly outnumber it | The model is broken | Bayes' rule fails for money | Recall is too low || A small error rate on a huge group gives large counts.

=== distributions | Distributions and the central limit theorem | 9 | normal distribution, binomial, poisson, central limit theorem, sampling
> Raw data can have any shape. Averages of many samples tend towards a bell curve.
& plot: value; how often | one die: 1,1 2,1 3,1 4,1 5,1 6,1 | average of many dice: 1,0 2,.2 2.5,.9 3,2.4 3.5,3.4 4,2.4 4.5,.9 5,.2 6,0
**Normal**: heights, measurement noise. **Binomial**: number of successes in n yes/no tries. **Poisson**: count of events in a fixed time, such as calls per hour. **Exponential**: waiting time between those events.

The **central limit theorem** says that the mean of a large enough independent sample is roughly normal, whatever the raw shape, as long as the variance is finite. This is why confidence intervals and many tests work.
~~~
import numpy as np
rng = np.random.default_rng(0)
raw = rng.exponential(scale=10, size=100_000)      # very skewed
means = rng.exponential(10, size=(5_000, 50)).mean(axis=1)
print("raw   mean, median:", raw.mean().round(1), np.median(raw).round(1))
print("means mean, median:", means.mean().round(1), np.median(means).round(1))
print("spread of means:", means.std().round(2), "theory:", round(10 / 50**0.5, 2))
~~~
## Standard error
The spread of the sample mean is std / √n. To halve your uncertainty you need four times the data.
! The theorem is about averages. A bigger sample does not make the raw data normal.
* binomial: successes in n tries
* poisson: ==events per time==, mean = variance
* CLT: averages → bell curve
* standard error = std / √n
* normal: about 68% / 95% / 99.7% within 1 / 2 / 3 std
? Explain the central limit theorem to a non-technical person. || If you take many random samples and write down each average, those averages form a bell shape around the true value, even when the original data is lopsided. That lets us say how far off our average is likely to be.
@ Support tickets arriving per hour fits | Poisson | Binomial | Uniform | Normal with a negative mean || Poisson counts events in a fixed interval.
@ To halve the standard error you need | 4 times the data | 2 times the data | Half the data | 10 times the data || It falls with the square root of n.
@ With a huge skewed sample, the raw data is | Still skewed | Now normal | Uniform | Impossible to average || Only the distribution of the mean becomes normal.

=== hypothesis | Hypothesis tests, p-values, confidence intervals | 11 | hypothesis testing, p-value, confidence interval, t-test, chi-square, statistical modeling
> A test asks one thing: if nothing were going on, how surprising would this data be?
& tree: suppose nothing is going on. How surprising is this data? | very: reject that idea | not very: we cannot tell
The **null hypothesis** says there is no effect. The **p-value** is the probability of a result at least this extreme if the null were true. It is not the probability that the null is true.

**Type I error**: a false alarm, controlled by alpha, often 0.05. **Type II error**: a missed real effect. **Power** is 1 minus the Type II rate, often set to 80%.
~~~
import numpy as np
rng = np.random.default_rng(1)
a = rng.normal(100, 15, 200)
b = rng.normal(105, 15, 200)
diff = b.mean() - a.mean()

# permutation test: shuffle the labels and see how often chance does this well
both = np.concatenate([a, b])
null = []
for _ in range(4000):
    rng.shuffle(both)
    null.append(both[200:].mean() - both[:200].mean())
p = np.mean(np.abs(null) >= abs(diff))
print(f"difference {diff:.2f}, p-value about {p:.4f}")

se = np.sqrt(a.var(ddof=1)/200 + b.var(ddof=1)/200)
print(f"95% interval: {diff - 1.96*se:.2f} to {diff + 1.96*se:.2f}")
~~~
## Which test?
Two means: t-test (Welch's version if spreads differ). Same people before and after: paired t-test. Three or more means: ANOVA. Two categorical variables: chi-square.
! A tiny p-value does not mean a big effect. With millions of rows, trivial differences become significant. Always report the size and interval.
* p = P(data this extreme | ==null is true==)
* Type I = false alarm, Type II = missed effect
* power = 1 − β, aim for 80%
* 95% CI: 95% of such intervals catch the truth
* significant ≠ important
? Explain a p-value to someone who has never heard of it. || If the change truly did nothing, the p-value is how often we would still see a difference this large just by luck. A small value means luck is a poor explanation. It does not tell us how big or valuable the effect is, so I also show the estimated lift with its range.
@ p = 0.03 means | If the null were true, data this extreme would appear about 3% of the time | There is a 3% chance the null is true | The effect is 3% | The test is 97% accurate || The p-value assumes the null. It is not a probability about the null.
@ Failing to detect a real improvement is | A Type II error | A Type I error | A p-value | Overfitting || Type II is a miss. Type I is a false alarm.
@ Is plan type related to churn, both categories? Use | Chi-square test | Paired t-test | ANOVA | Linear regression || Chi-square compares observed and expected counts.

=== abtest | A/B testing end to end | 11 | a/b testing, experimentation, experiment design, causal, lift
> Randomise, decide the rules before you look, and do not peek.
& tree: all visitors, split by chance | A, the old page: 10.0% buy | B, the new page: 11.2% buy
## The steps
1. State the change and one **primary metric**. 2. Add **guardrail metrics** such as load time or refunds. 3. Choose the smallest effect worth having. 4. Compute the sample size. 5. Randomise by user. 6. Run whole weeks. 7. Check the split is as planned. 8. Analyse and decide.
~~~
from math import sqrt, erf

def sample_size(p, lift):          # per group, alpha 0.05 two-sided, power 0.80
    q = p + lift
    return (1.96 + 0.84)**2 * (p*(1-p) + q*(1-q)) / lift**2
print("needed per group:", round(sample_size(0.10, 0.01)))

def two_prop(x1, n1, x2, n2):
    p1, p2 = x1/n1, x2/n2
    pool = (x1 + x2) / (n1 + n2)
    z = (p2 - p1) / sqrt(pool*(1-pool)*(1/n1 + 1/n2))
    return p2 - p1, 2 * (1 - 0.5*(1 + erf(abs(z)/sqrt(2))))
print(two_prop(1500, 15000, 1650, 15000))
~~~
## What goes wrong
**Peeking**: stopping as soon as p falls below 0.05 raises false alarms far above 5%. **Sample ratio mismatch**: a planned 50/50 split arriving as 52/48 on large traffic means a bug. **Novelty**: people click new things for a while. **Many metrics**: test 20 and one will look significant by luck.
% Checking an experiment every hour and stopping at good news is like flipping a coin until you are ahead, then quitting.
! Randomise by user, not by page view, if one user could see both versions.
* primary metric + guardrails, ==written down first==
* smaller effect → much bigger sample
* no peeking (or use sequential tests)
* sample ratio mismatch = stop and debug
* many tests: Bonferroni or FDR correction
? Conversion rose 2% but the p-value is 0.20. What do you tell the team? || The data does not rule out luck. I would show the interval, check whether the test had enough power for a 2% lift, and avoid calling it a win or proof of no effect. Then we either run longer if that was planned, or decide on cost, risk and other evidence.
@ Halving the smallest effect you want to detect changes the sample needed by about | 4 times more | 2 times more | Half | No change || Sample size grows with 1 over the effect squared.
@ A 50/50 test shows 52,000 users against 48,000. You should | Investigate the assignment before trusting results | Ship the larger group | Ignore it | Delete 4,000 users || A gap that large is very unlikely by chance, so something is broken.
@ Why is peeking harmful? | Repeated looks raise the false positive rate | It lowers traffic | It makes p-values larger | It breaks randomisation || Each look is another chance for luck to cross the line.

=== causation | Correlation, causation and regression to the mean | 8 | correlation, causal inference, confounding
> Two things moving together is a clue, not a cause.
& tree: hot weather | more ice cream sold | more sunburn
**Pearson correlation** measures straight-line association from -1 to 1. **Spearman** uses ranks and catches any steady rise or fall. A curve such as a U shape can have correlation near zero and still be a perfect relationship.

A link between A and B can mean A causes B, B causes A, a **confounder** C causes both, or you only looked at a selected group.
~~~
import numpy as np
x = np.linspace(-3, 3, 101)
print("U shape correlation:", round(np.corrcoef(x, x**2)[0, 1], 3))

rng = np.random.default_rng(0)
heat = rng.normal(size=2000)                 # the confounder
ice  = heat + rng.normal(scale=.5, size=2000)
sun  = heat + rng.normal(scale=.5, size=2000)
print("ice cream vs sunburn:", round(np.corrcoef(ice, sun)[0, 1], 2))
print("after removing heat:", round(np.corrcoef(ice - heat, sun - heat)[0, 1], 2))
~~~
## When you cannot randomise
Common tools are difference in differences, matching or propensity scores, regression discontinuity and instrumental variables. Each rests on an assumption you must state.
! Regression to the mean: the worst stores this month usually improve next month without any help. Compare with a control group.
* r = straight-line link only, −1 to 1
* ==confounder== causes both
* correlation → clue, experiment → cause
* extreme now → less extreme next time
* no experiment? diff-in-diff, matching, discontinuity
? Users who use feature X stay longer. Should we push everyone to X? || Not yet. Keen users may choose X and also stay longer, so engagement could be the confounder. I would run an experiment that encourages X for a random group, or if that is impossible, compare similar users with matching or difference in differences.
@ y = x² for x from -3 to 3 has Pearson correlation near | 0 | 1 | -1 | 9 || The falling and rising halves cancel out, though y depends fully on x.
@ Ice cream sales and sunburn both rise in summer. Heat is a | Confounder | Mediator of ice cream | Random error | Null hypothesis || Heat drives both variables.
@ The best evidence for cause is | A randomised experiment | A high correlation | A large dataset | A dashboard || Randomising balances confounders on average, seen and unseen.

=== linalg | Vectors, matrices and dot products | 9 | linear algebra, vector, matrix, eigenvalues, cosine similarity
> A dot product measures agreement. Most of machine learning is a great many dot products.
& grid: , action, romance, comedy | film, 0.9, 0.1, 0.3 | you, 0.8, 0.0, 0.5 | multiplied, 0.72, 0.00, 0.15 | added up, ==0.87==, ,
A **vector** is a list of numbers, such as one customer's features. A **matrix** is a stack of vectors, such as the whole table. Multiplying a matrix by weights gives one prediction per row.

**Cosine similarity** is the dot product after scaling both vectors to length 1. It compares direction and ignores size, which is why search over text embeddings uses it.
~~~
import numpy as np
X = np.array([[1., 2.], [3., 0.]])   # 2 customers, 2 features
w = np.array([0.5, 1.0])
print("predictions:", X @ w)

def cosine(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print(cosine(np.array([1, 1]), np.array([5, 5])))    # same direction
print(cosine(np.array([1, 0]), np.array([0, 1])))    # unrelated

vals, vecs = np.linalg.eigh(np.array([[2., 1.], [1., 2.]]))
print("eigenvalues:", vals)
~~~
## Eigenvectors in one line
They are the directions a matrix only stretches and does not turn. In PCA, the eigenvectors of the covariance matrix are the directions of greatest spread.
! Check shapes first. (n, d) times (d, k) gives (n, k). The inner sizes must match.
* a · b = ==how much they agree==
* cosine = direction only, −1 to 1
* (n, d) @ (d, k) → (n, k)
* eigenvector: stretched, not turned
* rank = number of truly independent columns
? Why use cosine similarity for embeddings rather than plain distance? || Meaning is mostly carried by direction, and length can reflect things like text length. Cosine removes length. If vectors are already normalised, ranking by cosine, dot product and Euclidean distance gives the same order.
@ Shape of (32, 10) @ (10, 4)? | (32, 4) | (10, 10) | (32, 10, 4) | It fails || The inner 10s match and disappear.
@ Cosine similarity of [1, 0] and [0, 1]? | 0 | 1 | -1 | 0.5 || Perpendicular vectors share no direction.
@ Eigenvectors of a covariance matrix show | Directions of spread in the data | Class labels | Missing values | The mean || That is the core idea behind PCA.

=== gradients | Derivatives and gradient descent | 10 | gradient descent, calculus, optimization, learning rate
> Training means walking downhill on the error surface, one small step at a time.
& plot: weight; error | error: 0,9 1,5.5 2,3 3,1.5 4,1 5,1.5 6,3 7,5.5 8,9 | dots steps downhill: 0.5,7.1 1.7,3.6 2.6,2 3.2,1.3 3.7,1.05
A **derivative** is a slope: how much the output changes for a tiny change in the input. A **gradient** is the list of slopes, one per weight. It points uphill, so we step the other way.

Update rule: weight = weight minus learning rate × gradient.
~~~
import numpy as np
rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 100)
y = 3 * x + 2 + rng.normal(0, 0.1, 100)

w, b, lr = 0.0, 0.0, 0.5
for step in range(300):
    err = (w * x + b) - y
    w -= lr * 2 * np.mean(err * x)
    b -= lr * 2 * np.mean(err)
print(f"learned w={w:.2f}, b={b:.2f} (true values 3 and 2)")
~~~
## Batch sizes
**Full batch** uses all rows for each step. **Stochastic** uses one. **Mini-batch**, often 32 to 512 rows, is the usual choice because it is fast on a GPU and a little noise helps.
% You are on a foggy hillside. You feel the slope under your feet and step downwards. The learning rate is your stride.
! Learning rate too high: the loss jumps about or becomes NaN. Too low: training crawls.
* gradient points uphill → step ==against== it
* w ← w − lr × ∂loss/∂w
* lr too big: bounces. too small: crawls
* mini-batch = usual choice
* scale features first → rounder bowl, faster descent
? Your training loss becomes NaN. What do you check? || First the learning rate, then exploding gradients, which clipping can control. After that, bad inputs such as NaN or infinity, log or division of zero, unscaled features, and overflow in half precision.
@ The gradient points | Towards the steepest increase | To the minimum | Towards zero | In a random direction || That is why we subtract it.
@ Loss jumps up and down and grows. Likely cause? | Learning rate too high | Learning rate too low | Too much data | Too few epochs || Steps overshoot the valley.
@ Why scale features before gradient descent? | Similar scales let one learning rate suit all weights | It removes outliers | It adds features | It balances classes || Unequal scales make a narrow valley and a zigzag path.
`);
