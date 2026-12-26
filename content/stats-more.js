/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== counting | Counting: arrangements and choices | 8 | combinatorics, permutations, combinations, factorial
> Before you can find a chance, count how many ways things can happen.
& tree: does order matter? | yes, permutations: n! / (n−k)! | no, combinations: n! / (k! (n−k)!)
**Multiply** when you make one choice after another: 3 shirts and 4 trousers make 12 outfits.

**n!** (n factorial) is the number of ways to line up n things. **Permutations** count ordered picks, such as gold, silver and bronze. **Combinations** count groups where order does not matter, such as a team of three.
~~~
from math import factorial, perm, comb
from itertools import permutations, combinations
print("outfits", 3 * 4, "| line up 5 people", factorial(5))
print("medals from 8 runners", perm(8, 3))
print("teams of 3 from 8", comb(8, 3), "=", perm(8, 3), "/", factorial(3))
print(list(combinations("ABC", 2)))
print(list(permutations("ABC", 2)))

# birthday puzzle: how likely is a shared birthday among 23 people?
p = 1.0
for k in range(23):
    p *= (365 - k) / 365           # nobody shares so far
print(f"chance of a match with 23 people: {1 - p:.1%}")
print("pairs of people:", comb(23, 2))
~~~
The birthday result surprises everyone. There are 253 pairs, and each is a chance for a match.
! Ask "is AB the same as BA here?" If yes, use combinations. Mixing them up is the most common counting mistake.
* one choice then another → multiply
* n! = ways to line up n things
* order matters → permutation
* ==order does not matter → combination==
* "at least one" = 1 − none
? A grid search has 4 depths, 3 learning rates and 5 seeds with 5-fold validation. How many models are trained? || Each choice multiplies: 4 × 3 × 5 = 60 settings, and each is trained on 5 folds, so 300 models. This is why grids blow up quickly and random search is popular.
@ How many ways to choose 2 people from 5? | 10 | 20 | 25 | 7 || 5 × 4 / 2 = 10, since order does not matter.
@ A 4-digit PIN with digits 0 to 9 has how many options? | 10,000 | 5,040 | 40 | 210 || Ten choices, four times: 10 to the power 4.
@ Choosing a president and then a secretary from 6 people is | A permutation: 30 | A combination: 15 | 36 | 12 || The two roles differ, so order matters: 6 × 5.

=== prob-rules | Rules of probability | 9 | probability, independence, conditional probability, addition rule
> Three small rules cover most questions: OR adds, AND multiplies, NOT subtracts from one.
& venn: rain | wind | both
**OR**: P(A or B) = P(A) + P(B) − P(both). You subtract the overlap because it was counted twice. **AND**: P(A and B) = P(A) × P(B given A). **NOT**: P(not A) = 1 − P(A).

Two events are **independent** if knowing one tells you nothing about the other. Only then does AND become a plain multiplication. Events that cannot happen together are **mutually exclusive**, which is a different idea.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 200_000
d1, d2 = rng.integers(1, 7, n), rng.integers(1, 7, n)
A, B = d1 == 6, d2 == 6
print("or :", (A | B).mean().round(3), "rule:", round(1/6 + 1/6 - 1/36, 3))
print("and:", (A & B).mean().round(3), "rule:", round(1/36, 3))

high = d1 + d2 >= 10
print("P(total 10+)              ", high.mean().round(3))
print("P(total 10+ | first is 6) ", high[A].mean().round(3))      # not independent

# two cards without putting the first back
print("two aces:", round(4/52 * 3/51, 5))
fails = 1 - 0.99 ** 100
print(f"a part that works 99% of the time, 100 of them: {fails:.0%} chance that one fails")
~~~
When you are unsure, **simulate**. A few lines of code will confirm or correct your formula.
! Independent and mutually exclusive are not the same. If two events cannot both happen, then seeing one tells you the other did not, so they are strongly dependent.
* OR: add, ==minus the overlap==
* AND: P(A) × P(B given A)
* NOT: 1 − P(A)
* independent → multiply
* unsure? simulate it
? What is the difference between independent and mutually exclusive? || Independent means one event does not change the chance of the other, like two dice. Mutually exclusive means they cannot happen together, like rolling a 2 and a 5 on one die. If events are exclusive and possible, they cannot be independent.
@ P(A) = 0.5, P(B) = 0.4, P(both) = 0.2. P(A or B)? | 0.7 | 0.9 | 0.2 | 1.1 || 0.5 + 0.4 − 0.2.
@ In the numbers above, are A and B independent? | Yes, 0.5 × 0.4 = 0.2 | No | They are exclusive | Cannot tell || The product equals the chance of both.
@ Chance of no sixes in 4 rolls? | (5/6) to the power 4 | 4/6 | 1 − 4/6 | (1/6) to the power 4 || Each roll misses with chance 5/6, and rolls are independent.

=== expected | Expected value and variance | 9 | random variable, expected value, variance, covariance
> Expected value is the long-run average. Variance says how wild the ride is on the way there.
& bars: lose 1 euro: 90% 90 | win 5 euros: 9% 9 | win 50 euros: 1% 1
A **random variable** is a number decided by chance. Its **expected value** is each result times its chance, all added up. In the game above: −0.90 + 0.45 + 0.50 = 0.05 euros per play.

**Variance** is the expected squared distance from the mean. For independent variables, variances **add**. So the spread of a sum grows with √n, slower than the sum itself.
~~~
import numpy as np
x = np.array([-1, 5, 50]); p = np.array([.90, .09, .01])
mean = (x * p).sum(); var = ((x - mean)**2 * p).sum()
print("expected", mean.round(3), " std", var**.5)

rng = np.random.default_rng(0)
plays = rng.choice(x, p=p, size=(2000, 1000))
print("after 1000 plays: average", plays.mean(1).mean().round(3),
      "| people who lost money", (plays.sum(1) < 0).mean().round(2))

a, b = rng.normal(0, 3, 100_000), rng.normal(0, 4, 100_000)
print("std of the sum:", (a + b).std().round(2), "not 7")      # 3 and 4 make 5
print("linear rule: E[2X + 1] =", (2*a + 1).mean().round(2))
~~~
## Useful rules
E[X + Y] = E[X] + E[Y], always, even if they are linked. Var(aX) = a² Var(X). Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y).
! A good expected value can still ruin you if you bet too much at once. Look at the spread as well as the average.
* E[X] = Σ value × chance
* E adds ==always==. Var adds only if independent
* std of sum of n: grows with √n
* average of n: std shrinks with √n
* covariance = do they move together?
? Why does averaging many noisy measurements help? || The expected value stays the same, but the variance of the average is the original variance divided by n. So the typical error shrinks with the square root of n. It works only if the errors are independent and not all wrong in the same direction.
@ A die pays its face value. Expected value? | 3.5 | 3 | 4 | 6 || (1 + 2 + 3 + 4 + 5 + 6) / 6.
@ X and Y are independent with std 3 and 4. Std of X + Y? | 5 | 7 | 1 | 25 || Variances add: 9 + 16 = 25, and the root is 5.
@ Var(3X) equals | 9 Var(X) | 3 Var(X) | Var(X) | Var(X) + 3 || Scaling is squared.

=== func-logs | Functions, exponentials and logs | 8 | logarithm, exponential, functions, log scale
> A log turns multiplying into adding, and squeezes huge ranges into something you can see.
& plot: x; y | exponential: 0,0.2 1,0.5 2,1.1 3,2.6 4,6 4.6,10 | straight line: 0,0 10,10 | logarithm: 0.3,0 1,1.8 3,3.9 6,5.2 10,6.2
An **exponential** grows by a fixed percent each step. A **logarithm** asks the opposite: how many steps did it take? log₁₀(1000) = 3, because 10 × 10 × 10 = 1000.

**e** is about 2.718. It is the natural base for growth, and the function eˣ is its own slope. That is why it appears all over machine learning.
~~~
import numpy as np
print(np.log10(1000), np.log2(8), np.log(np.e))
a, b = 8.0, 32.0
print(np.isclose(np.log(a * b), np.log(a) + np.log(b)))      # times becomes plus
print("log of a power:", np.log2(2**10))

money = 100 * 1.07 ** np.arange(0, 31, 10)
print("7% a year:", money.round(0), "doubles in about", round(np.log(2) / np.log(1.07), 1), "years")

pay = np.array([20_000, 40_000, 80_000, 1_000_000])
print("raw spread", pay.max() / pay.min(), " log spread", np.ptp(np.log(pay)).round(2))
p = np.full(2000, 0.01)
print("product", p.prod(), " sum of logs", np.log(p).sum().round(1))    # no underflow
~~~
## Three places you will meet logs
Long-tailed features such as income. Adding log probabilities in place of multiplying tiny numbers. Charts where equal steps mean equal percent changes.
! log(0) is minus infinity. For counts that can be zero, use log(1 + x), which is «np.log1p».
* log(ab) = log a + log b
* log(aᵇ) = b log a
* log undoes exp
* ==equal steps on a log scale = equal percent==
* zeros? use log1p
? Why do we maximise the log of the likelihood in place of the likelihood? || The likelihood is a product of many small numbers, which underflows to zero on a computer. The log turns it into a sum, which is stable and easy to differentiate. Because log always increases, both have their maximum at the same place.
@ log2(32) is | 5 | 16 | 6 | 64 || 2 to the power 5 is 32.
@ log(a) − log(b) equals | log(a / b) | log(a − b) | a / b | log(ab) || Division becomes subtraction.
@ On a log axis, a straight rising line means | Growth by a constant percent | Growth by a constant amount | No growth | Slowing down || Equal steps are equal ratios.

=== normal | The normal curve and z-scores | 8 | normal distribution, z-score, standardise, percentile, quantile
> Turn any value into "how many standard deviations from average", and you can compare anything.
& plot: standard deviations from the mean; how common | bell curve: -3,0.1 -2.5,0.3 -2,0.9 -1.5,2.2 -1,4 -0.5,6 0,6.8 0.5,6 1,4 1.5,2.2 2,0.9 2.5,0.3 3,0.1 | dots one std each side: -1,0 1,0
**z = (value − mean) / standard deviation**. A z of 1.5 means one and a half standard deviations above average, whether you measure height, marks or time.

About 68% of values lie within 1, 95% within 2 and 99.7% within 3 standard deviations. More exactly, 95% is 1.96.
~~~
from statistics import NormalDist
Z = NormalDist()
for k in (1, 1.96, 3):
    print(f"within {k}: {Z.cdf(k) - Z.cdf(-k):.1%}")

maths, art = NormalDist(60, 10), NormalDist(75, 5)
print("75 in maths: z", (75 - 60) / 10, f"better than {maths.cdf(75):.0%}")
print("82 in art:   z", (82 - 75) / 5, f"better than {art.cdf(82):.0%}")
print("score needed for the top 10% in maths:", round(maths.inv_cdf(.9), 1))

import numpy as np
x = np.random.default_rng(0).exponential(1, 5000)
z = (x - x.mean()) / x.std()
print("standardised but still skewed: smallest", z.min().round(1), "largest", z.max().round(1))
~~~
**cdf** answers "what share is below this value?" and **inv_cdf** answers "which value has this share below it?"
! Standardising does not make data normal. It moves and stretches the shape, but a skewed column stays skewed.
* z = (x − mean) / std
* ==68, 95, 99.7==
* 1.96 → 95% in the middle
* cdf: value → share below
* z-scores let you compare different units
? Ana scored 75 in maths and 82 in art. In which did she do better, compared with her class? || I compare z-scores. In maths the mean is 60 and the spread 10, so z is 1.5. In art the mean is 75 and the spread 5, so z is 1.4. She stood out slightly more in maths, even though the art mark is higher.
@ Mean 50, std 4. The z-score of 58 is | 2 | 8 | 1.16 | 4 || (58 − 50) / 4.
@ About what share lies more than 2 std above the mean in a normal curve? | 2.5% | 5% | 16% | 0.3% || 5% is outside both sides, half of it above.
@ After standardising a skewed column it is | Still skewed | Normal | Uniform | Between 0 and 1 || Only the centre and scale change.

=== ci | Confidence intervals | 9 | confidence interval, standard error, margin of error, estimate
> A single number hides doubt. An interval shows it.
& plot: 20 repeated studies; estimate | dots studies: 1,5.1 2,4.6 3,5.4 4,5 5,4.8 6,5.6 7,4.9 8,5.2 9,4.4 10,5 11,5.3 12,4.7 13,6.3 14,5.1 15,4.9 16,5.2 17,4.8 18,5.5 19,5 20,4.7 | ~truth: 1,5 20,5
Estimate, plus or minus a margin. For a mean: **mean ± 1.96 × std / √n** when n is large. With small samples use the t value, which is a little larger.

The "95%" describes the **method**. If you repeated the study many times, about 95% of the intervals would contain the true value.
~~~
import numpy as np
from scipy import stats
rng = np.random.default_rng(4)
x = rng.normal(170, 8, 25)
se = x.std(ddof=1) / 25**.5
t = stats.t.ppf(.975, df=24)
print(f"mean {x.mean():.1f}, 95% interval {x.mean() - t*se:.1f} to {x.mean() + t*se:.1f}")

hits = 0                                   # does the method keep its promise?
for _ in range(3000):
    s = rng.normal(170, 8, 25); m = t * s.std(ddof=1) / 5
    hits += abs(s.mean() - 170) <= m
print("intervals that caught the truth:", round(hits / 3000, 3))

k, n = 45, 300                             # a proportion
p = k / n; m = 1.96 * (p * (1 - p) / n) ** .5
print(f"{p:.1%} plus or minus {m:.1%}")
~~~
## What makes it narrower
More data, less noise, or accepting less confidence. To halve the width you need four times the data.
! Two intervals that overlap a little do not prove "no difference". Build the interval for the **difference** and see whether it contains zero.
* estimate ± 1.96 × standard error
* small sample → use t
* 95% = ==how often the method works==
* 4 × data → half the width
* compare groups: interval of the difference
? Your interval for the lift of a change is −0.5% to +4%. How do you explain it? || The change probably helps a little, but the data also fits no effect or a small loss. The best guess is around 1.8%. If a small loss would be harmless and a gain useful, we might go ahead. If not, we need more data to narrow the range.
@ To cut the interval's width in half you need | 4 times the data | 2 times the data | 10 times the data | Less data || Width shrinks with the square root of n.
@ A 99% interval compared with a 95% interval is | Wider | Narrower | The same | Always wrong || More confidence needs more room.
@ The interval for a difference is 1 to 5. At the 5% level the difference is | Significant, zero is not inside | Not significant | Exactly 3 | Too small || Zero is not a plausible value.

=== tests-which | Which test should I use? | 10 | t-test, anova, chi-square, mann-whitney, paired test
> Ask two questions: what kind of outcome is it, and how many groups are there?
& tree: my outcome is | a number: 2 groups, t-test; same people twice, paired t; 3 or more, ANOVA; very skewed, rank test | a category: counts in a table, chi-square; tiny counts, Fisher | two numbers: correlation or regression
All of these follow the same recipe: a **signal** (the difference) divided by the **noise** (how much it would wobble by chance). A large ratio is hard to explain by luck.

**Paired** tests compare each person with themselves. This removes differences between people and makes small effects easier to see.
~~~
import numpy as np
from scipy import stats
rng = np.random.default_rng(2)
before = rng.normal(70, 12, 30)
after = before + rng.normal(3, 4, 30)
print("unpaired p", stats.ttest_ind(before, after, equal_var=False).pvalue.round(3))
print("paired   p", stats.ttest_rel(before, after).pvalue.round(5))

a, b, c = rng.normal(5, 1, 20), rng.normal(5, 1, 20), rng.normal(6, 1, 20)
print("anova    p", f"{stats.f_oneway(a, b, c).pvalue:.5f}")

table = np.array([[30, 70], [45, 55]])               # rows: groups, columns: yes, no
chi2, p, dof, expected = stats.chi2_contingency(table)
print("chi-square p", round(p, 3), "expected", expected[0])

w1, w2 = rng.exponential(1, 40), rng.exponential(1.8, 40)
print("rank test p", stats.mannwhitneyu(w1, w2).pvalue.round(3))
~~~
## After ANOVA
A small p-value says "at least one group differs". It does not say which. Follow it with a test such as Tukey's, which allows for making many comparisons.
! Use Welch's t-test by default, «equal_var=False». It is just as good when the spreads are equal, and much safer when they are not.
* number + 2 groups → t-test (Welch)
* same people twice → ==paired==
* 3+ groups → ANOVA, then Tukey
* counts → chi-square
* skewed and small → rank test
? You measured 20 people before and after training. Which test, and why? || A paired t-test, because each person is their own comparison. People differ a lot from each other, and pairing removes that noise. If the differences are badly skewed or have outliers with so few people, I would use the Wilcoxon signed-rank test.
@ Is ice cream choice linked to age group? Use | Chi-square | Paired t-test | ANOVA | Correlation || Both are categories, so you compare counts.
@ ANOVA gives p = 0.01 for four groups. You know | At least one group differs | All groups differ | Group 4 is best | The effect is large || Follow up to find which.
@ Why does the paired test find the effect here? | It removes differences between people | It uses more data | It has no assumptions | It ignores noise || Each person acts as their own control.

=== power | Sample size and power | 9 | statistical power, sample size, effect size, type ii error, cohen's d
> Decide how much data you need before you start, or you may miss a real effect.
& plot: people per group; chance to detect | big effect: 5,20 15,58 25,79 40,94 60,99 100,100 | small effect: 5,7 25,17 50,29 100,51 150,69 200,80
**Power** is the chance of finding an effect that is really there. Aim for 80% or more. It rises with a bigger effect, more data, less noise and a looser alpha.

**Effect size** puts the difference on a common scale. **Cohen's d** is the difference in means divided by the standard deviation. Roughly 0.2 is small, 0.5 medium and 0.8 large.
~~~
import numpy as np
from scipy import stats
def n_per_group(d, power=.8, alpha=.05):
    z = stats.norm.ppf
    return 2 * ((z(1 - alpha/2) + z(power)) / d) ** 2
for d in (.8, .5, .2):
    print(f"effect {d}: about {n_per_group(d):.0f} per group")

rng = np.random.default_rng(0)
def simulate(d, n, runs=2000):              # works for any design
    a, b = rng.normal(0, 1, (runs, n)), rng.normal(d, 1, (runs, n))
    return (stats.ttest_ind(a, b, axis=1).pvalue < .05).mean()
print("power with 64 per group, d = 0.5:", simulate(.5, 64).round(2))
print("power with 20 per group, d = 0.5:", simulate(.5, 20).round(2))

a, b = rng.normal(0, 1, (4000, 20)), rng.normal(.5, 1, (4000, 20))
sig = stats.ttest_ind(a, b, axis=1).pvalue < .05
print("true effect 0.5, average effect among 'significant' small studies:", (b.mean(1) - a.mean(1))[sig].mean().round(2))
~~~
The last line is important. Small studies that reach significance **exaggerate** the effect, because only the lucky ones pass.
! "Not significant" with low power tells you nothing. It does not mean there is no effect.
* power = chance to see a real effect, aim for ==80%==
* half the effect → 4 × the sample
* Cohen's d = difference / std
* small lucky studies exaggerate
* unusual design? simulate it
? A test with 30 users per group finds no significant effect. Can we say the feature does nothing? || No. With 30 per group only very large effects would be found. I would show the confidence interval, which probably includes both useful gains and losses, and work out how many users are needed to detect the smallest effect we care about.
@ Halving the effect you want to detect needs | 4 times the sample | 2 times | The same | Half || Sample size goes with 1 over the effect squared.
@ Power of 80% means | A 20% chance to miss a real effect | A 20% false alarm rate | The result is 80% true | 80% of data is used || Power is one minus the miss rate.
@ Cohen's d of 0.5 means | The means differ by half a standard deviation | p = 0.5 | A 50% increase | Half the people improved || It is a scale-free difference.

=== matrix-ops | Matrices as actions | 9 | matrix multiplication, transpose, inverse, determinant, rank
> A matrix is not just a table. It is an action: it can stretch, turn, flip or squash space.
& flow: point (1, 0) > multiply by the matrix > first column | flow: point (0, 1) > multiply by the matrix > second column
Read a matrix by its columns. Each one tells you where a basic direction ends up. Multiplying two matrices means doing one action, then the other. That is why the order matters: turn then stretch is not stretch then turn.

The **inverse** undoes the action. The **determinant** tells you how much area grows. If it is zero, space was squashed flat and there is no way back.
~~~
import numpy as np
turn = np.array([[0, -1], [1, 0]])          # a quarter turn left
stretch = np.array([[2, 0], [0, 1]])        # twice as wide
p = np.array([1, 1])
print("turn", turn @ p, " stretch", stretch @ p)
print("turn then stretch", stretch @ turn @ p, " stretch then turn", turn @ stretch @ p)

print("area grows by", np.linalg.det(stretch).round(1))
print("undo:", np.linalg.inv(turn) @ (turn @ p))

flat = np.array([[1, 2], [2, 4]])           # second row is twice the first
print("rank", np.linalg.matrix_rank(flat), "det", round(np.linalg.det(flat), 6))

A, b = np.array([[2., 1.], [1., 3.]]), np.array([5., 10.])
print("solve Ax = b:", np.linalg.solve(A, b))
print("(AB)T = BT AT:", np.allclose((A @ turn).T, turn.T @ A.T))
~~~
**Rank** is the number of truly different columns. If one column can be built from others, the rank is lower, and a regression on those columns has no single answer.
! Do not compute «inv(A) @ b». Use «solve(A, b)». It is faster and more accurate.
* columns = ==where the basic directions land==
* AB ≠ BA
* det = 0 → squashed, no inverse
* rank = number of independent columns
* solve, do not invert
? What does it mean when a feature matrix does not have full rank? || At least one column is an exact mix of the others, such as a total next to its parts, or all dummy columns plus an intercept. Then many sets of weights fit equally well. I drop a column or add a ridge penalty, which picks one stable answer.
@ (2, 3) times (3, 5) gives shape | (2, 5) | (3, 3) | (5, 2) | It fails || The inner 3s match and disappear.
@ A determinant of 0 means | The matrix has no inverse | It is all zeros | It is a rotation | It doubles area || Information was lost.
@ The first column of a matrix shows | Where the point (1, 0) goes | The largest value | Its rank | The inverse || Multiplying by (1, 0) picks that column.

=== bootstrap | The bootstrap | 8 | bootstrap, resampling, permutation test, confidence interval
> No formula for the uncertainty? Resample your own data thousands of times and look.
& flow: your sample > draw n rows with replacement > compute the number > repeat 5,000 times > take the middle 95%
Your sample is your best picture of the world. Drawing from it **with replacement** imitates collecting new samples. The spread of the results shows how much your number would wobble.

It works for almost anything: a median, a ratio, an AUC, the gap between two models.
~~~
import numpy as np
rng = np.random.default_rng(1)
times = rng.exponential(30, 80)                     # skewed waiting times
def boot(x, stat, runs=5000):
    i = rng.integers(0, len(x), (runs, len(x)))
    return np.percentile(stat(x[i], axis=1), [2.5, 97.5]).round(1)
print("median", np.median(times).round(1), "95% interval", boot(times, np.median))

y = rng.random(300) < .4                             # compare two models on the same rows
right_a = rng.random(300) < .80
right_b = np.where(rng.random(300) < .9, right_a, rng.random(300) < .9)
i = rng.integers(0, 300, (5000, 300))
gap = right_b[i].mean(1) - right_a[i].mean(1)        # same rows for both: paired
print("accuracy gap", (right_b.mean() - right_a.mean()).round(3), np.percentile(gap, [2.5, 97.5]).round(3))
~~~
Resample the **unit that is independent**. If one patient has many rows, draw patients, not rows.
! The bootstrap cannot repair a biased or tiny sample. It also does badly for extremes such as the maximum.
* resample ==with replacement==, same size
* repeat, then take the 2.5 and 97.5 percentiles
* works for median, AUC, ratios
* compare models on the same rows (paired)
* resample people, not their rows
? How do you put an interval around the difference in AUC between two models? || I draw test rows with replacement, compute both AUCs on the same drawn rows, take the difference, and repeat a few thousand times. The middle 95% of differences is the interval. Using the same rows for both removes the noise they share.
@ Bootstrap samples are drawn | With replacement, same size as the data | Without replacement | From the test set only | Half the size || Otherwise you would get the same data each time.
@ One patient has 50 rows. Resample | Patients | Rows | Columns | Hours || Rows of one patient are not independent.
@ The bootstrap is weak for estimating | The maximum | The mean | The median | A proportion || A resample can never exceed the largest value seen.

=== mle | Maximum likelihood | 10 | maximum likelihood, mle, log likelihood, cross entropy, estimation
> Choose the settings under which the data you saw would be least surprising.
& plot: possible chance of heads; likelihood of 7 heads in 10 | likelihood: 0,0 0.2,0.1 0.3,0.4 0.4,1.7 0.5,4.7 0.6,8.6 0.7,10.7 0.8,8 0.9,2.3 1,0 | dots best guess: 0.7,10.7
**Probability** asks: given a fair coin, how likely are 7 heads? **Likelihood** turns it round: given 7 heads, which coin fits best?

Write the likelihood, take the log, then find the top. Many loss functions come from exactly this. Assume normal noise and you get **squared error**. Assume yes or no outcomes and you get **log loss**.
~~~
import numpy as np
from scipy.optimize import minimize
heads, n = 7, 10
p = np.linspace(.01, .99, 99)
ll = heads * np.log(p) + (n - heads) * np.log(1 - p)
print("best p on a grid:", p[ll.argmax()].round(2), "= share of heads", heads / n)

rng = np.random.default_rng(0); x = rng.normal(5, 2, 500)
def nll(t):                                # negative log likelihood of a normal
    mu, log_s = t
    return np.sum(log_s + (x - mu)**2 / (2 * np.exp(2 * log_s)))
r = minimize(nll, [0, 0])
print("found by search:", r.x[0].round(3), np.exp(r.x[1]).round(3))
print("known formula  :", x.mean().round(3), x.std().round(3))

y, q = np.array([1, 0, 1]), np.array([.9, .2, .6])
print("log loss = average negative log likelihood:", -np.mean(y*np.log(q) + (1-y)*np.log(1-q)).round(4))
~~~
## MAP: adding a prior
If you also have a belief about the weights, you multiply it in. A normal prior on the weights gives **L2** regularisation, and a Laplace prior gives **L1**.
! With little data, maximum likelihood is overconfident. Three heads in three flips gives p = 1, which claims tails can never happen.
* likelihood: data fixed, ==settings vary==
* log turns products into sums
* normal noise → squared error
* yes/no → log loss
* add a prior → regularisation
? Where does the squared error loss come from? || Assume each target equals the prediction plus normal noise with constant spread. The log likelihood of the data then contains minus the sum of squared errors. Making the likelihood as large as possible is the same as making the squared error as small as possible.
@ 3 successes in 12 tries. The maximum likelihood estimate of p is | 0.25 | 0.3 | 0.5 | 0.12 || It is the observed share.
@ L2 regularisation matches which prior on the weights? | Normal, centred at zero | Uniform | Exponential | None || Large weights become less believable.
@ Likelihood is a function of | The parameters, with data fixed | The data, with parameters fixed | The sample size | The test set || That is what separates it from probability.

=== bayes-inf | Bayesian inference | 10 | bayesian statistics, posterior, prior, beta binomial, credible interval
> Start with a belief, see some data, end with a better belief. Repeat for ever.
& flow: prior: what I believed > data: what I saw > posterior: what I believe now > becomes the next prior
The answer is not one number but a whole **distribution** over possible values.

For success rates there is an easy case. If the prior is Beta(a, b) and you see s successes and f failures, the posterior is Beta(a + s, b + f). The prior acts like a few imagined earlier trials.
~~~
import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
prior = (2, 20)                                       # "usually around 9%"
A = stats.beta(prior[0] + 30, prior[1] + 270)         # 30 of 300 clicked
B = stats.beta(prior[0] + 45, prior[1] + 255)         # 45 of 300 clicked
print("A mean", A.mean().round(3), "95% credible", np.round(A.interval(.95), 3))
print("B mean", B.mean().round(3), "95% credible", np.round(B.interval(.95), 3))

a, b = A.rvs(200_000, random_state=rng), B.rvs(200_000, random_state=rng)
print("P(B is better):", (b > a).mean().round(3))
print("expected loss if we choose B and are wrong:", np.maximum(a - b, 0).mean().round(5))

for s, n in ((3, 3), (300, 300)):                     # the prior matters less with more data
    print(s, "of", n, "gives", round((prior[0] + s) / (sum(prior) + n), 3))
~~~
## Credible or confidence?
A 95% **credible** interval means what people want it to mean: given the model and prior, there is a 95% chance the value is inside.
! The prior is a real assumption. State it, and check how much the answer changes with another reasonable one.
* posterior ∝ likelihood × prior
* Beta(a, b) + data → ==Beta(a + s, b + f)==
* more data → prior fades
* P(B better than A) is a direct answer
* show how sensitive it is to the prior
? What does a Bayesian A/B test give you that a p-value does not? || A direct statement such as "B is better with probability 96%" and the expected loss if we choose B and are wrong. Those fit decisions better than "how surprising is this data if there were no difference". The price is choosing a prior and explaining it.
@ Prior Beta(1, 1), then 4 successes and 6 failures. Posterior? | Beta(5, 7) | Beta(4, 6) | Beta(10, 10) | Beta(1, 11) || Add the successes to a and the failures to b.
@ With a huge amount of data the prior | Hardly matters | Dominates | Must be uniform | Doubles || The data outweighs it.
@ A 95% credible interval says | The value lies inside with 95% probability, given model and prior | 95% of the data lies inside | The test is 95% accurate | The null is false || That is the direct reading.

=== multi-test | Many tests, false discoveries | 9 | multiple testing, bonferroni, false discovery rate, benjamini hochberg, p-hacking
> Test enough things and something will look special by luck alone.
& plot: number of tests; chance of a false alarm | at least one: 1,5 5,23 10,40 20,64 40,87 60,95 100,99
One test at 5% has a 5% chance of a false alarm. Twenty independent tests have a 64% chance of at least one.

**Bonferroni** divides alpha by the number of tests. It is strict and simple. **Benjamini-Hochberg** controls the **false discovery rate**: of the things you call real, what share is wrong? It finds more, so it suits large searches.
~~~
import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
m, real = 1000, 100                                # 1000 features, 100 truly matter
effect = np.r_[np.full(real, 1.0), np.zeros(m - real)]
p = stats.ttest_1samp(rng.normal(effect, 1, (20, m)), 0).pvalue

def bh(p, q=.05):
    order = np.argsort(p); ok = p[order] <= q * np.arange(1, len(p) + 1) / len(p)
    keep = np.zeros(len(p), bool)
    if ok.any(): keep[order[:np.where(ok)[0].max() + 1]] = True
    return keep
for name, k in (("no correction", p < .05), ("Bonferroni", p < .05 / m), ("Benjamini-Hochberg", bh(p))):
    print(f"{name:19s} found {k.sum():3d}, false {k[real:].sum():2d}, missed {real - k[:real].sum()}")
~~~
## p-hacking
Trying many outcomes, groups or cut-offs and reporting only the one that worked is multiple testing in disguise. Write your plan down first, and call everything else exploration.
! Looking at 15 customer segments after a failed test and finding one winner is not a discovery. It is a new idea to test on new data.
* 20 tests → 64% chance of a false alarm
* Bonferroni: ==alpha / number of tests==
* BH: controls the share of false finds
* few key tests → Bonferroni. large search → BH
* plan first, explore second
? Your team tested 30 metrics and two are significant. What do you say? || With 30 tests at 5% we expect one or two by luck, so this is close to what no effect looks like. I would correct for multiple tests, check whether the two were chosen in advance and make sense together, and treat them as ideas to confirm in a new test.
@ Bonferroni for 10 tests at 5% uses a cut-off of | 0.005 | 0.05 | 0.5 | 0.0005 || 0.05 divided by 10.
@ A false discovery rate of 5% means | About 5% of the things called real are not | 5% of all tests fail | Each test has a 5% error | Power is 95% || It looks only at your list of finds.
@ Trying many cut-offs and reporting the best is | p-hacking | Cross-validation | Bootstrapping | Pairing || The reported p-value no longer means what it says.

=== chain-rule | Partial derivatives and the chain rule | 9 | partial derivative, chain rule, gradient, automatic differentiation, jacobian
> A change ripples through a chain of steps. Multiply the ripple at each step to get the total.
& flow: weight w > times x: slope x > squash: slope σ(1−σ) > loss: slope p − y > total: multiply them
A **partial derivative** moves one input and holds the rest still. The **gradient** collects them all. The **chain rule** says: when steps follow each other, multiply their slopes. When a value is used in two places, **add** the two contributions.

**Automatic differentiation** does this for you. It records each step going forwards, then walks backwards multiplying slopes.
~~~
class V:                                   # a tiny automatic differentiation engine
    def __init__(self, x, parents=()): self.x, self.g, self.parents = x, 0.0, parents
    def __add__(a, b): return V(a.x + b.x, ((a, 1.0), (b, 1.0)))
    def __mul__(a, b): return V(a.x * b.x, ((a, b.x), (b, a.x)))
    def relu(a): return V(max(0, a.x), ((a, float(a.x > 0)),))
    def backward(self):
        order, seen = [], set()
        def visit(v):
            if id(v) not in seen:
                seen.add(id(v)); [visit(p) for p, _ in v.parents]; order.append(v)
        visit(self); self.g = 1.0
        for v in reversed(order):
            for p, slope in v.parents: p.g += slope * v.g     # multiply along, add where paths meet

w, x, b = V(2.0), V(3.0), V(-1.0)
y = (w * x + b).relu()
loss = y * y
loss.backward()
print("loss", loss.x, "dw", w.g, "db", b.g)

f = lambda w: max(0, w * 3 - 1) ** 2
print("numeric check", round((f(2 + 1e-6) - f(2 - 1e-6)) / 2e-6, 3))
~~~
That is the heart of PyTorch in fifteen lines.
! Always check a hand-written gradient against the numeric version, by nudging the input a little in both directions.
* partial = move one, hold the rest
* chain rule: ==multiply slopes along a path==
* two paths? add them
* backward pass gives all slopes in one go
* check with a small nudge
? Why does deep learning go backwards through the network, not forwards? || There are millions of weights but only one loss. Going backwards from that single number, one pass gives the slope for every weight. Going forwards would need a separate pass for each weight.
@ y = (3x + 1)². dy/dx at x = 1? | 24 | 8 | 16 | 6 || 2 × (3 + 1) × 3.
@ A value feeds two later steps. Its gradient is | The sum of both paths | The product | The larger one | The average || Each path carries part of the effect.
@ The gradient of f(a, b) = a² + 3b is | (2a, 3) | (2, 3) | (a², 3b) | 2a + 3 || Take one partial derivative per input.

=== svd | Eigenvectors and the SVD | 10 | eigenvectors, eigenvalues, svd, singular value decomposition, low rank
> Any table of numbers is a stack of simple patterns, ordered from most to least important.
& flow: table A > U: patterns across rows > S: strength of each > V: patterns across columns
An **eigenvector** keeps its direction when the matrix acts on it. Its **eigenvalue** says how much it stretches.

The **SVD** works for any table, square or not: A = U S Vᵀ. Keep only the strongest few parts and you get the best possible summary of that size. This one idea is behind PCA, image compression, topic models, recommenders and LoRA.
~~~
import numpy as np
A = np.array([[2., 1.], [1., 2.]])
val, vec = np.linalg.eigh(A)
print("eigenvalues", val, " check:", np.allclose(A @ vec[:, 1], val[1] * vec[:, 1]))

R = np.array([[5, 5, 1, 0], [4, 5, 0, 1], [1, 0, 5, 4], [0, 1, 4, 5.]])   # people by films
U, S, Vt = np.linalg.svd(R)
print("strengths", S.round(1))
k = 2
low = U[:, :k] * S[:k] @ Vt[:k]
print("rebuilt from 2 patterns\n", low.round(1))
print("kept", f"{(S[:k]**2).sum() / (S**2).sum():.1%}", "of the variation")

g = np.add.outer(np.sin(np.arange(60) / 6), np.cos(np.arange(80) / 9)) + np.random.default_rng(0).normal(0, .1, (60, 80))
u, s, vt = np.linalg.svd(g)
print("numbers stored: full", g.size, " with 2 parts", 2 * (60 + 80 + 1))
print("power method:", end=" ")
v = np.ones(2) * [1, .2]
for _ in range(20): v = A @ v; v /= np.linalg.norm(v)
print(v.round(3), "is the top eigenvector")
~~~
Two patterns explain the film table: people who like the first two films, and people who like the last two.
! Eigenvectors have no fixed sign. A program may return v or −v. Both are correct.
* eigenvector: stretched, ==not turned==
* A = U S Vᵀ works for any table
* keep the top k = best low-rank copy
* PCA = SVD of centred data
* sign can flip
? How is the SVD linked to PCA? || Centre the columns, then take the SVD. The rows of Vᵀ are the principal directions, the squared singular values divided by n − 1 are the variances along them, and U times S gives the coordinates. It is more stable than building the covariance matrix first.
@ Keeping the top 10 singular values gives | The best rank 10 approximation | An exact copy | Ten clusters | Ten original columns || No other rank 10 table is closer in squared error.
@ Av = 3v. Then 3 is | An eigenvalue | An eigenvector | The rank | The determinant || v keeps its direction and is stretched by 3.
@ LoRA is based on the idea that | A weight change can be low rank | Weights are integers | Matrices are square | Eigenvalues are zero || Two thin matrices are enough.

=== entropy | Entropy, cross-entropy and KL | 10 | entropy, cross entropy, kl divergence, information theory, mutual information, perplexity
> Entropy measures surprise. The less you can guess, the more information the answer carries.
& bars: fair coin, 1 bit 100 | 90/10 coin, 0.47 bits 47 | 99/1 coin, 0.08 bits 8 | two heads, 0 bits 0
A rare event is surprising: −log₂(p) bits. **Entropy** is the average surprise. A fair coin has 1 bit, and a coin with two heads has none.

**Cross-entropy** is your average surprise when the truth is P but you believed Q. The extra cost of believing the wrong thing is the **KL divergence**: cross-entropy minus entropy. It is never negative.
~~~
import numpy as np
H  = lambda p: -sum(x * np.log2(x) for x in p if x > 0)
CE = lambda p, q: -sum(a * np.log2(b) for a, b in zip(p, q) if a > 0)
KL = lambda p, q: CE(p, q) - H(p)
p = [.7, .2, .1]
print("entropy", H(p).round(3), " cross-entropy with a poor guess", CE(p, [.1, .2, .7]).round(3))
print("KL(p, q)", KL(p, [.4, .4, .2]).round(3), " KL(q, p)", KL([.4, .4, .2], p).round(3), "not the same")

print("classifier loss, truth is class 0:", CE([1, 0, 0], [.7, .2, .1]).round(3), "= -log2(0.7)")
print("perplexity", round(2 ** H([.25] * 4), 1), "like choosing among 4 equal words")

joint = np.array([[.4, .1], [.1, .4]])            # weather and umbrella
mi = H(joint.sum(1)) + H(joint.sum(0)) - H(joint.ravel())
print("mutual information", mi.round(3), "bits")
~~~
Because the true labels do not change, making cross-entropy smaller is the same as making KL smaller. That is why classifiers and language models are trained with it.
! KL is not a distance. KL(P, Q) and KL(Q, P) differ, and it becomes infinite when Q says "impossible" to something that happens.
* surprise = −log p
* entropy = ==average surprise==
* cross-entropy = surprise under wrong beliefs
* KL = the extra cost, never negative
* perplexity = 2^entropy
? What does a perplexity of 20 mean for a language model? || On average the model is as unsure about the next token as if it had to choose evenly among 20 options. Lower is better. It can only be compared between models that use the same tokens and the same test text.
@ Which has the highest entropy? | A fair die | A fair coin | A coin with two heads | A 90/10 coin || Six equal options are the hardest to guess.
@ For a one-hot truth, cross-entropy is | Minus the log of the probability given to the right class | The number of errors | Always 1 | The sum of all probabilities || Only the true class contributes.
@ Zero mutual information means | The variables are independent | They are identical | Both are constant only | Perfect correlation || Knowing one tells nothing about the other.

=== causal-methods | Causal inference without an experiment | 11 | causal inference, difference in differences, instrumental variable, regression discontinuity, propensity score, dag
> When you cannot flip a coin, look for a place where the world flipped one for you.
& grid: method, idea, you must believe | difference in differences, compare changes, both groups had the same trend | regression discontinuity, compare just above and below a cut-off, nobody can choose their side | instrument, use a random nudge, the nudge acts only through the treatment | matching, compare look-alikes, nothing important is unmeasured
First draw a **causal graph**: boxes for variables, arrows for causes. It tells you what to adjust for. Adjust for a **confounder**, which causes both. Do not adjust for a **mediator**, which carries the effect. Never adjust for a **collider**, which is caused by both.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 20_000
ill = rng.normal(size=n)                                         # confounder
drug = (ill + rng.normal(size=n) > 0).astype(float)              # sicker people get the drug
health = -2 * ill + 1.0 * drug + rng.normal(size=n)              # true effect: +1
print("plain comparison", (health[drug == 1].mean() - health[drug == 0].mean()).round(2))
X = np.column_stack([np.ones(n), drug, ill])
print("after adjusting ", np.linalg.lstsq(X, health, rcond=None)[0][1].round(2))

before = {"city A": 20.0, "city B": 30.0}; after = {"city A": 26.0, "city B": 33.0}   # A got the policy
print("difference in differences:", (after["city A"] - before["city A"]) - (after["city B"] - before["city B"]))

skill, luck = rng.normal(size=n), rng.normal(size=n)             # collider
hired = skill + luck > 1.5
print("skill and luck, everyone", np.corrcoef(skill, luck)[0, 1].round(2),
      "| among those chosen", np.corrcoef(skill[hired], luck[hired])[0, 1].round(2))
~~~
The drug looks harmful until you allow for who receives it. And among the chosen, skill and luck look like opposites, only because of how they were chosen.
! No statistical test can prove these assumptions. Write them down, argue for them, and show how the answer moves if they are a little wrong.
* draw the arrows first
* confounder → adjust. mediator → do not. ==collider → never==
* diff-in-diff: same trend without the change
* cut-off: compare close neighbours
* state the assumption out loud
? A city raises its minimum wage and you must judge the effect on jobs. How? || I find a similar city that did not change, and compare the change in jobs in both, which is difference in differences. I plot several earlier years to check that both moved together before. If they did, the extra change after the policy is my estimate.
@ Sicker people get a drug more often. Illness is a | Confounder | Mediator | Collider | Instrument || It affects both the drug and the outcome.
@ Difference in differences relies on | Parallel trends without the treatment | Random assignment | Equal starting levels | Large samples only || Levels may differ, trends should not.
@ Looking only at admitted patients can create a false link. This is | Collider bias | Overfitting | Regression to the mean | Low power || Being admitted is caused by several things.

=== monte-carlo | Monte Carlo and MCMC | 10 | monte carlo, mcmc, metropolis hastings, simulation, sampling, importance sampling
> If you cannot solve it, sample it. Random draws can answer questions that formulas cannot.
& flow: write how the world works > draw random inputs > run it > repeat many times > look at the results
**Monte Carlo** replaces hard maths with averages of random draws. The error shrinks with √n, whatever the number of dimensions. This is why it wins on large problems.

**MCMC** draws from a distribution you can only score, not sample. It wanders: propose a small step, always accept if it is better, and sometimes accept if it is worse. In the long run it visits each place as often as it deserves.
~~~
import numpy as np
rng = np.random.default_rng(0)
xy = rng.random((400_000, 2))
print("pi is about", (4 * ((xy**2).sum(1) < 1).mean()).round(3))

a, b, c = (rng.triangular(*t, 100_000) for t in ((3, 5, 12), (2, 3, 6), (4, 6, 14)))   # low, likely, high
total = a + b + c
print("project days: likely sum", 5 + 3 + 6, " median", np.median(total).round(1), " 90% sure by", np.percentile(total, 90).round(1))

def log_post(p, s=14, n=20): return -np.inf if not 0 < p < 1 else s*np.log(p) + (n-s)*np.log(1-p)
p, chain, ok = .5, [], 0
for _ in range(20_000):                         # Metropolis
    q = p + rng.normal(0, .12)
    if np.log(rng.random()) < log_post(q) - log_post(p): p, ok = q, ok + 1
    chain.append(p)
chain = np.array(chain[2000:])                  # drop the warm-up
print("posterior mean", chain.mean().round(3), "exact", round(15 / 22, 3), " accepted", round(ok / 20_000, 2))
~~~
Notice the project plan: adding the most likely times gives 14 days, but the honest answer is later, because delays are larger than savings.
! Steps in a chain are linked, so 20,000 of them carry less information than 20,000 separate draws. Run several chains and check that they agree.
* simulate → average → answer
* error ∝ ==1 / √n==
* MCMC: propose, compare, accept or stay
* drop the warm-up, run several chains
* tools: Stan, PyMC, NumPyro
? When is simulation better than a formula? || When the problem has several uncertain parts that interact, unusual rules, or no known formula, such as the finish date of a project or the power of a complex experiment. It is also a good way to check a formula I derived.
@ To make a Monte Carlo estimate 10 times more precise you need | 100 times more draws | 10 times more draws | Twice as many | A better seed || Error falls with the square root of n.
@ Metropolis accepts a worse step | Sometimes, depending on how much worse | Never | Always | Only at the start || That lets it explore the whole distribution.
@ Warm-up draws are dropped because | The chain has not yet reached its usual area | They are negative | They are too precise | They repeat || The start point was arbitrary.

=== convex | Optimisation: convex, constrained, second order | 10 | convex optimization, lagrange multiplier, newton method, constraints, saddle point
> In a bowl, every path down leads to the bottom. In a mountain range, it depends where you start.
& vs: Convex, a bowl: one lowest point; any start works; linear and logistic regression | Not convex: many dips; saddle points; neural networks
A function is **convex** if the line between any two points on it never goes below the curve. Then any local minimum is the global one.

**Newton's method** uses the curve as well as the slope, and jumps close to the bottom in a few steps. But it needs the matrix of second derivatives, which is far too large for deep networks.
~~~
import numpy as np
from scipy.optimize import minimize
f, g, h = lambda x: x**4 - 3*x**3 + 2, lambda x: 4*x**3 - 9*x**2, lambda x: 12*x**2 - 18*x
for start in (-1.0, 4.0):
    x = start
    for _ in range(500): x -= .01 * g(x)
    print(f"gradient descent from {start}: x={x:.3f}, f={f(x):.3f}")      # one start gets stuck
x = 4.0
for i in range(6): x -= g(x) / h(x)
print(f"Newton, 6 steps from 4: x={x:.6f}")

# best split of 10 units between two projects with falling returns
gain = lambda v: -(3 * np.sqrt(v[0]) + 2 * np.sqrt(v[1]))
r = minimize(gain, [5, 5], bounds=[(0, None)] * 2, constraints={"type": "eq", "fun": lambda v: v.sum() - 10})
print("best split", r.x.round(2), " extra gain per unit:", (1.5 / np.sqrt(r.x[0])).round(3), (1 / np.sqrt(r.x[1])).round(3))
~~~
At the best split, one more unit helps both projects equally. That shared value is the **Lagrange multiplier**: the price of the limit, or how much you would gain if it were loosened by one.
! A slope of zero is not always a minimum. From −1 the search stops at 0, a flat spot that is not the lowest point.
* convex = bowl = ==one answer==
* slope zero: minimum, maximum or saddle
* Newton: slope and curve, few costly steps
* constraint → Lagrange multiplier = its price
* deep nets are not convex, yet good dips are common
? Neural network training is not convex. Why does gradient descent still work? || In very high dimensions most flat points are saddles, not traps, and noise from mini-batches helps to leave them. Large networks also seem to have many good minima of similar quality. So we do not need the single best point, only a good one that also works on new data.
@ Which has one global minimum for sure? | Logistic regression with log loss | A deep network | k-means | A GAN || Its loss is convex.
@ A Lagrange multiplier tells you | How much the best value improves if the limit is loosened | The learning rate | The number of steps | The gradient at zero || It is the price of the constraint.
@ Why not use Newton's method for a large network? | The matrix of second derivatives is far too large | It only works on images | It has no minimum | It needs labels || A million weights would need a million by million matrix.
`);
