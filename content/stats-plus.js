/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== sampling-bias | Samples: who is in, who is missing | 7 | sample, bias, survivorship, selection, representative, weights
> A small honest sample beats a huge one that leaves the wrong people out.
& flow: everybody > who could be reached? > who answered? > your data
Before you look at the numbers, ask how these rows got into your table. The missing ones are often missing for a reason, and this reason is part of the answer.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 1_000_000
happy = rng.normal(5, 2, n).clip(0, 10)                       # the truth: 5 of 10
answers = rng.random(n) < np.where(happy < 2, .6, .05)        # angry people write more often
print("truth", happy.mean().round(2))
print("answers from", answers.sum(), "volunteers:", happy[answers].mean().round(2))
small = rng.choice(happy, 200); print("200 people picked by chance:", small.mean().round(2))
young = rng.random(1000) < .8; uses = np.where(young, rng.random(1000) < .7, rng.random(1000) < .2)
print("raw share", uses.mean().round(2), " weighted to a country with 30% young people:", (.3 * uses[young].mean() + .7 * uses[~young].mean()).round(2))
~~~
% You ask in a gym if people like sport. A thousand answers, and all say yes.
! More data does not repair a bias. It only makes you more sure of the wrong number.
? What is survivorship bias? || You only see those who made it. Bombers that came back had holes in the wings, so people wanted to protect the wings. But the ones hit in the engine never came back. The engine needed protection.
@ Which sample is better? | 200 people picked by chance | 60,000 volunteers | Your 500 friends | The first 10,000 visitors || Chance gives everybody the same way in.
@ What do weights do? | They give groups their true share | They make the sample larger | They remove outliers | They add missing people || Groups that are too small in the sample count more.
@ You study only companies that still exist. That is | survivorship bias | a good sample | overfitting | a weighted sample || The failed ones are invisible.

=== covariance | Covariance and correlation | 7 | covariance, correlation, pearson, spearman, matrix, scatter
> Correlation says how closely two columns follow a straight line together, from −1 to 1.
& plot: hours studied; points | dots students: 1,3 2,4.2 3,4 4,6 5,5.6 6,7.4 7,7 8,8.8 9,9
For each row ask: is x above its average, and is y above its own? If both go the same way, the product is positive. Average these products and you have the covariance. Divide by the two spreads, and the units are gone.
~~~
import numpy as np, pandas as pd
x, y = np.array([1, 2, 3, 4, 5.]), np.array([2, 4, 5, 4, 5.])
dx, dy = x - x.mean(), y - y.mean()
print("products", dx * dy, " covariance", (dx * dy).mean(), " correlation", ((dx * dy).mean() / (x.std() * y.std())).round(3), "=", np.corrcoef(x, y)[0, 1].round(3))
rng = np.random.default_rng(0); t = rng.uniform(-3, 3, 500)
print("a clear curve, but correlation", np.corrcoef(t, t**2)[0, 1].round(2))
g = pd.DataFrame({"a": np.arange(1, 9), "b": np.exp(np.arange(1, 9))}); print("pearson", g.corr().iloc[0, 1].round(2), " spearman", g.corr("spearman").iloc[0, 1].round(2))
u, v = rng.normal(size=(2, 30)); print("two random columns", np.corrcoef(u, v)[0, 1].round(2), " with one far point", np.corrcoef(np.r_[u, 10], np.r_[v, 10])[0, 1].round(2))
~~~
% Two people dancing. Correlation tells you how well they move together. It does not tell you who leads.
! Zero correlation does not mean "no connection". It means no straight one. Draw it.
? When do you use Spearman? || When the connection goes always up or always down but not in a straight line, or when there are strong outliers. Spearman works with ranks, so only the order counts.
@ Correlation −0.9 means | when one goes up, the other goes down | no connection | an error | a weak connection || The sign is the direction, the size is the strength.
@ x and x² for x from −3 to 3 have correlation | near 0 | 1 | −1 | 2 || The left half falls, the right half rises.
@ Why divide by the spreads? | To get rid of the units | To avoid zeros | To make it larger | To sort || Then you can compare euros with kilos.

=== lln | The law of large numbers | 6 | law of large numbers, average, convergence, standard error, sample size
> The more you repeat, the closer the average gets to the truth, but four times the work is only half the error.
& plot: number of throws; average | average of a die: 1,6 2,4.5 4,2.9 8,3.9 12,3.7 20,3.4 30,3.55 45,3.48 60,3.5 | ~truth 3.5: 1,3.5 60,3.5
A single throw is pure luck. A thousand throws are nearly certain. The typical error of an average is the spread divided by the square root of the number.
~~~
import numpy as np
rng = np.random.default_rng(3)
throws = rng.integers(1, 7, 100_000)
for n in (10, 100, 1000, 100_000): print(f"{n:7d} throws: average {throws[:n].mean():.3f}")
for n in (25, 100, 400):
    means = rng.integers(1, 7, (20_000, n)).mean(1)
    print(f"{n:4d} throws, typical error {means.std():.3f}   spread / √n = {throws.std() / np.sqrt(n):.3f}")
heads = rng.random(10_000) < .5; gap = heads.cumsum() - np.arange(1, 10_001) / 2
print("share of heads", heads.mean(), " but heads minus half:", gap[-1])
wild = rng.standard_cauchy(100_000); print("no law here:", [wild[:n].mean().round(1) for n in (100, 1000, 10_000, 100_000)])
~~~
% The casino does not know who wins tonight. It knows very well what it earns this year.
! After five reds, black is not "due". The wheel has no memory. The share gets closer to one half, not by repair but because the old luck is drowned.
? You want half the error. How much more data do you need? || Four times as much, because the error shrinks with the square root. For a tenth of the error it is a hundred times. So good measuring often helps more than more rows.
@ Four times the data makes the error | half as large | four times smaller | the same | zero || Square root of four is two.
@ After six heads in a row, the next throw is | still 50 to 50 | more likely tails | more likely heads | impossible to say || The coin does not remember.
@ Which average is the most stable? | Of 10,000 values | Of 10 values | Of the first value | They are all equal || Luck cancels out.

=== discrete | Counting chance: binomial, Poisson, geometric | 8 | bernoulli, binomial, poisson, geometric, distribution, scipy stats
> Ask what you count: successes out of n, events in a time, or tries until the first success.
& grid: you count, name, average | yes or no once, Bernoulli, p | how many of n, binomial, n times p | how many per hour, Poisson, λ | tries until the first yes, geometric, 1 / p
If you know the kind of question, you know the whole distribution, and you can say how surprising a result is.
~~~
import numpy as np
from scipy import stats as st
print("exactly 3 of 10 buy, at 20% each:", st.binom.pmf(3, 10, .2).round(3))
print("at least 1 of 10 buys:", (1 - st.binom.pmf(0, 10, .2)).round(3), "=", round(1 - .8**10, 3))
print("6 calls an hour on average. More than 10:", st.poisson.sf(10, 6).round(3))
print("tries until the first success at 5%: average", st.geom.mean(.05), " half of the people need at most", int(st.geom.median(.05)))
rng = np.random.default_rng(0)
print("simulated:", (rng.binomial(10, .2, 100_000) == 3).mean().round(3), (rng.poisson(6, 100_000) > 10).mean().round(3))
calls = rng.poisson(6, 1000); real = rng.poisson(rng.gamma(2, 3, 1000))
print("mean and variance: Poisson", calls.mean().round(1), calls.var().round(1), "| real life is often wider", real.mean().round(1), real.var().round(1))
~~~
% Fishing: how many of 10 throws catch a fish, how many fish per hour, how many throws until the first one.
! Poisson needs events that do not depend on each other. If one complaint brings ten more, it underestimates the bad days.
? When is a binomial nearly a Poisson? || When n is large and p is small, for example 10,000 visitors with a chance of 0.05 percent. Then only the product n times p matters, here 5, and the Poisson is easier.
@ 100 visitors, 3% buy. How many do you expect? | 3 | 30 | 0.03 | 97 || n times p.
@ Chance of at least one six in four throws? | 1 − (5/6)⁴ | 4/6 | (1/6)⁴ | 1/6 || First work out "none", then take it away from 1.
@ Emails per hour are typically | Poisson | Bernoulli | normal with a negative part | geometric || Events in a time.

=== simpson | Simpson's paradox | 6 | simpson, paradox, confounder, group, mix
> A result in every group can turn around when you put the groups together.
& grid: treatment, mild cases, severe cases, all | A, 93% (81 of 87), 73% (192 of 263), 78% | B, 87% (234 of 270), 69% (55 of 80), ==83%==
It happens when the groups have different sizes and different difficulty. The total then compares two mixtures and not two treatments.
~~~
import pandas as pd
d = pd.DataFrame({"treatment": ["A", "A", "B", "B"], "case": ["mild", "severe"] * 2, "healed": [81, 192, 234, 55], "patients": [87, 263, 270, 80]})
d["rate"] = (d["healed"] / d["patients"]).round(3)
print(d.pivot(index="treatment", columns="case", values="rate"), "\n→ A is better in both")
t = d.groupby("treatment")[["healed", "patients"]].sum(); print((t["healed"] / t["patients"]).round(3).to_dict(), "→ B looks better in total")
share = d.groupby("case")["patients"].sum() / d["patients"].sum()
print("with the same mix for both:", {k: round((g.set_index("case")["healed"] / g.set_index("case")["patients"] * share).sum(), 3) for k, g in d.groupby("treatment")})
~~~
% The best surgeon in town has the highest death rate. She gets the hardest cases.
! Splitting is not always right. If a column is a result of the treatment, do not split by it.
? Which number do you trust, the groups or the total? || I ask what decided who got which treatment. Here doctors gave A to the severe cases, so severity mixes up the comparison, and the groups are right. Without knowing how the data came about, the numbers alone cannot tell.
@ A is better in both groups and worse in total. What happened? | A got more of the hard cases | A mistake in the sum | The sample is too small | B is better || The mix differs.
@ How can you compare fairly? | Give both the same mix of cases | Take the total | Delete the hard cases | Use the median || Then only the treatment differs.
@ What prevents the paradox in an experiment? | Deciding by chance who gets what | More patients | A lower p-value | Two doctors || Chance gives both sides the same mix.

=== effect-size | Effect size: does it matter? | 7 | effect size, cohen d, practical significance, confidence, lift
> The p-value says if there is an effect. The effect size says if anybody should care.
& vs: Statistically clear: p is tiny; can be a tiny effect with much data | Important in life: large enough to change a decision; look at the size and its range
With a million users, everything is significant. So report how large the difference is, with a range around it, and compare it with what it costs.
~~~
import numpy as np
from scipy import stats as st
rng = np.random.default_rng(0)
def report(a, b, name):
    d = b.mean() - a.mean(); se = np.sqrt(a.var(ddof=1) / len(a) + b.var(ddof=1) / len(b)); pooled = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)
    print(f"{name:20s} p = {st.ttest_ind(a, b).pvalue:7.1e}  difference {d:6.2f}  range {d - 1.96*se:6.2f} to {d + 1.96*se:6.2f}  Cohen's d {d/pooled:.2f}")
report(rng.normal(100, 15, 500_000), rng.normal(100.2, 15, 500_000), "huge data, tiny effect")
report(rng.normal(100, 15, 12), rng.normal(115, 15, 12), "12 people, large")
report(rng.normal(100, 15, 100), rng.normal(106, 15, 100), "100 people, medium")
old, new = .040, .044; print(f"4.0% to 4.4%: {new - old:.1%} points more, {new/old - 1:.0%} relative, {1/(new - old):.0f} visitors for one more sale")
~~~
% A diet works, and it is proven: you lose 30 grams in a year. True and useless.
! "Up to 50% more" often hides a step from 2 to 3 in a thousand. Always ask for the real numbers.
? The test is not significant. Is there no effect? || That does not follow. Look at the range: if it goes from −1 to +20 percent, the experiment was too small to say anything. If it goes from −0.1 to +0.1, then we know that the effect is tiny.
@ p = 0.0001 with a million users means | the effect is probably not zero | the effect is large | the effect is important | the test is wrong || How large it is, you must read elsewhere.
@ Cohen's d of 0.8 is usually called | large | tiny | negative | an error || About 0.2 is small, 0.5 medium, 0.8 large.
@ From 2% to 3% is | 1 point more, 50% relative | 1% relative | 50 points more | no change || Say both, so nobody is misled.

=== chi-square | Counts in tables: the chi-square test | 7 | chi square, contingency table, independence, expected, goodness of fit
> Compare what you counted with what you would expect if the two things had nothing to do with each other.
& grid: , likes tea, likes coffee | morning person, 40 (expected 30), 20 (expected 30) | night person, 20 (expected 30), 40 (expected 30)
For averages you use a t-test. For counts in groups you use this one. For each cell: difference, squared, divided by the expected count. Add them up. A large sum means it is hard to explain by chance.
~~~
import numpy as np
from scipy import stats as st
seen = np.array([[40, 20], [20, 40]])
expected = seen.sum(1, keepdims=True) @ seen.sum(0, keepdims=True) / seen.sum()
chi = ((seen - expected)**2 / expected).sum()
print("expected\n", expected, "\nchi-square", chi.round(2), " p", st.chi2.sf(chi, 1).round(5), " scipy:", st.chi2_contingency(seen, correction=False)[1].round(5))
print("strength (Cramér's V):", np.sqrt(chi / seen.sum()).round(2))
die = [18, 22, 16, 25, 19, 20]; print("fair die?", st.chisquare(die).pvalue.round(2), " this one?", st.chisquare([10, 12, 11, 9, 13, 65]).pvalue)
rng = np.random.default_rng(0); who = np.repeat([0, 1], 60); what = np.repeat([0, 1, 0, 1], [40, 20, 20, 40])
fake = [abs((what[rng.permutation(120)][who == 0] == 0).sum() - 30) for _ in range(5000)]; print("by shuffling, a gap of 10 or more:", np.mean(np.array(fake) >= 10).round(4))
~~~
% You expected six of each colour in the bag of sweets. You got ten red ones and two green ones. Is that still luck?
! With very small expected counts, under about five, the test is not reliable. Use Fisher's exact test or join groups.
? What does the test not tell you? || It does not say how strong the connection is, which cell causes it, or what the reason is. For the strength I take Cramér's V, for the cells I look at the differences between counted and expected.
@ Expected count in a cell is | row total times column total divided by all | always 5 | the average of the table | the largest cell || That is what no connection would give.
@ Which data fits this test? | Counts of people in groups | Body heights | Times in seconds | Prices || It works with counts.
@ A large chi-square means | counted and expected differ a lot | the groups are equal | the sample is small | the average is high || Then chance is a bad explanation.

=== permutation | Tests by shuffling, and tests with ranks | 8 | permutation test, mann whitney, wilcoxon, nonparametric, ranks, shuffle
> If the groups do not matter, I may mix up the labels. How often does chance give a gap this large?
& cycle: mix up the labels > measure the gap again > write it down > after 10,000 times: is the real gap rare?
This test needs no bell curve and no formula, and it works for every number you can think of: medians, ratios, even the score of a model.
~~~
import numpy as np
from scipy import stats as st
rng = np.random.default_rng(0)
a, b = np.array([12, 15, 11, 18, 14, 13, 90]), np.array([22, 25, 20, 28, 24, 26, 23])
def permute(a, b, f, n=10_000):
    real, both = f(b) - f(a), np.r_[a, b]; k = len(a)
    fake = np.array([f(p[k:]) - f(p[:k]) for p in (rng.permutation(both) for _ in range(n))])
    return real, (np.sum(abs(fake) >= abs(real)) + 1) / (n + 1)
print("means  : gap %.1f  p %.3f" % permute(a, b, np.mean), "← the 90 spoils it")
print("medians: gap %.1f  p %.3f" % permute(a, b, np.median))
print("ranks  : p", st.mannwhitneyu(a, b).pvalue.round(3), "  t-test: p", st.ttest_ind(a, b).pvalue.round(3))
right1, right2 = rng.random(300) < .80, rng.random(300) < .86
flip = rng.random((10_000, 300)) < .5; d = right2.astype(int) - right1
print("two models on the same 300 cases: gap", d.mean().round(3), " p", (abs((d * np.where(flip, 1, -1)).mean(1)) >= abs(d.mean())).mean().round(3))
~~~
% "I can taste the difference between the two colas!" Fine. We swap the cups in secret, twenty times.
! The labels must really be exchangeable. If two rows belong to the same person, shuffle people and not rows.
? What is the difference between a permutation test and the bootstrap? || The permutation test mixes the labels and asks if there is a difference at all. The bootstrap draws again from the data and shows how exact my estimate is. The first gives a p-value, the second a range.
@ What do you shuffle? | The labels of the groups | The columns | The values and the labels | Nothing || Without an effect the labels mean nothing.
@ Why do ranks help against outliers? | 90 is only "the largest" | They delete it | They make it smaller by a log | They take the average || How far away it is does not count.
@ Of 10,000 shuffles, 30 have a gap as large as the real one. p is about | 0.003 | 0.3 | 30 | 0.997 || 30 divided by 10,000.

=== anova | Comparing many groups: ANOVA | 7 | anova, f test, between, within, tukey, groups
> If the groups differ more from each other than people differ inside a group, the groups matter.
& vs: Between the groups: how far apart are the averages? | Inside the groups: how much do people differ anyway?
Testing every pair one by one gives false alarms. ANOVA asks one question first: is there any difference at all? Only then you look which ones.
~~~
import numpy as np
from scipy import stats as st
rng = np.random.default_rng(2)
g = [rng.normal(m, 6, 30) for m in (50, 51, 57)]
allv = np.concatenate(g); k, n = len(g), len(allv)
between = sum(len(x) * (x.mean() - allv.mean())**2 for x in g) / (k - 1)
within = sum(((x - x.mean())**2).sum() for x in g) / (n - k)
print("between", between.round(1), " within", within.round(1), " F =", (between / within).round(2), " p", st.f.sf(between / within, k - 1, n - k).round(5), " scipy", st.f_oneway(*g).pvalue.round(5))
t = st.tukey_hsd(*g); print("pairs:", {f"{i+1}-{j+1}": round(float(t.pvalue[i, j]), 3) for i in range(3) for j in range(i + 1, 3)})
false = np.mean([min(st.ttest_ind(*p).pvalue for p in ((a, b), (a, c), (b, c))) < .05 for a, b, c in rng.normal(size=(700, 3, 30))])
print("three t-tests without any effect cry wolf in", f"{false:.0%}", "of the cases")
~~~
% Three classrooms, three noise levels. Is one really louder, or is there always some noise?
! A small p only says "not all equal". It does not say which one is different.
? What do you do when the spreads of the groups are very different? || Then I use Welch's ANOVA or a test with ranks, Kruskal-Wallis. With equal group sizes the normal ANOVA is quite robust, with unequal sizes and spreads it is not.
@ F is large when | groups are far apart and people inside are similar | everybody is different | the sample is small | all averages are equal || Between divided by within.
@ Why not three t-tests? | The chance of a false alarm grows | They are too slow | They need ranks | They give the same || Each test has its own 5 percent.
@ What does Tukey's test tell you? | Which pairs differ | If the data is normal | The size of the sample | The median || It corrects for the many comparisons.

=== markov | Markov chains | 7 | markov chain, state, transition matrix, steady state, pagerank
> Where you go next depends only on where you are now, not on how you got there.
& grid: from / to, sun, rain | sun, 80%, 20% | rain, 40%, 60%
Write the chances into a table. Multiply by it once for tomorrow, twice for the day after. After many steps the start is forgotten, and you see the long-run share of each state.
~~~
import numpy as np
P = np.array([[.8, .2], [.4, .6]])                       # rows: today, columns: tomorrow
d = np.array([1., 0.])                                   # today: sun
for k in (1, 2, 5, 30): print(k, "days later", (d @ np.linalg.matrix_power(P, k)).round(3))
w, v = np.linalg.eig(P.T); s = np.real(v[:, np.argmax(np.real(w))]); print("long run", (s / s.sum()).round(3))
T = np.array([[.70, .20, .10], [.15, .80, .05], [0, 0, 1]])   # free user, paying user, gone (never comes back)
print("expected months until gone, starting free / paying:", np.linalg.inv(np.eye(2) - T[:2, :2]).sum(1).round(1))
from collections import defaultdict
nxt = defaultdict(list); w = "the cat sat on the mat and the cat ran to the cat".split()
for a, b in zip(w, w[1:]): nxt[a].append(b)
print("after 'the' comes", {x: nxt["the"].count(x) for x in dict.fromkeys(nxt["the"])})
~~~
% A board game with a die: only your square counts. Nobody asks how you came there.
! Real life often remembers. A customer who left twice is not like a new one. Then put more into the state.
? How is PageRank a Markov chain? || Imagine a person who clicks links by chance and sometimes jumps to any page. The pages are the states. The long-run share of time on a page is its importance.
@ Today is sunny. Chance of rain tomorrow? | 20% | 40% | 60% | 80% || Read the row "sun".
@ What is the long-run share? | It no longer depends on the start | It is always 50% | It is the first row | It never exists || After many steps the start is forgotten.
@ What is an absorbing state? | One you never leave | The most common one | The start | An error || For example "customer is gone".

=== cuped | Faster experiments: pairs, layers and CUPED | 8 | cuped, variance reduction, stratification, paired test, experiment
> Take away the differences you can explain beforehand, and a small effect becomes visible sooner.
& bars: users needed, simple test 100 | after CUPED with correlation 0.7 51 | with correlation 0.9 19
People differ a lot before the test even starts. If you know last month's value of each person, subtract what it predicts. The effect stays, the noise goes.
~~~
import numpy as np
from scipy import stats as st
rng = np.random.default_rng(0)
def world(n, lift):
    before = rng.gamma(4, 25, n); group = rng.integers(0, 2, n)
    after = 20 + .8 * before + rng.normal(0, 25, n) + lift * group; return before, group, after
before, g, after = world(20000, 4)
theta = np.cov(before, after)[0, 1] / before.var(ddof=1); clean = after - theta * (before - before.mean())
for name, y in (("plain", after), ("CUPED", clean)):
    a, b = y[g == 0], y[g == 1]; se = np.sqrt(a.var() / len(a) + b.var() / len(b)); print(f"{name}: effect {b.mean() - a.mean():5.2f} plus or minus {1.96*se:.2f}")
print("variance left:", (clean.var() / after.var()).round(2), "= 1 - correlation²:", (1 - np.corrcoef(before, after)[0, 1]**2).round(2))
found = {n: 0 for n in ("plain", "CUPED")}
for _ in range(400):
    b, g, a = world(1000, 4); c = a - np.cov(b, a)[0, 1] / b.var(ddof=1) * b
    for n, y in (("plain", a), ("CUPED", c)): found[n] += st.ttest_ind(y[g == 0], y[g == 1]).pvalue < .05
print("how often 1,000 users are enough:", {k: f"{v/400:.0%}" for k, v in found.items()})
~~~
% To test two shoe soles, give each runner one of each. Then it does not matter who runs more.
! Use only data from before the experiment. Anything measured later may already contain the effect.
? What does stratification mean? || I first sort people into layers, for example new and old customers, and then divide each layer by chance into both groups. So both groups have the same mix, and the differences between layers no longer add noise.
@ Which column may you use for CUPED? | Spending in the month before | Spending during the test | Clicks on the new button | Money refunded afterwards || It must not know anything about the test.
@ Correlation 0.7 leaves how much of the variance? | About half | 70% | 30% | All of it || 1 − 0.49 = 0.51.
@ Why does a paired test need fewer people? | Each person is compared with themselves | It ignores outliers | It uses ranks | It has no p-value || The differences between people cancel out.
`);
