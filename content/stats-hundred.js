/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== st-meanmed | Mean, median, mode | 5 | mean, median, mode, average, middle
> Mean: share everything equally. Median: the one in the middle. Mode: the most common one.
& cells: 2 3 *3* 4 13 | the middle is 3, the mean is 5
A few huge values pull the mean, but hardly move the median.
~~~
from statistics import mean, median, mode
pay = [2, 3, 3, 4, 13]
print(mean(pay), median(pay), mode(pay))
pay[-1] = 1300
print(mean(pay), median(pay), mode(pay))
print(median([1, 2, 3, 4]), mode(["red", "blue", "red"]))
~~~
% Ten people in a bus. A millionaire gets on. The mean becomes rich, the median still takes the bus.
! "Average" can mean each of the three. Ask which one.
? When is the mean the better one? || When the total matters: average cost times number of people is the full bill. With the median this does not work.
@ What is the median of 1, 5, 100? | 5 | 35 | 100 | 1 || The one in the middle.
@ House prices with some palaces. Which one do you show? | The median | The mean | The mode | The largest || Palaces pull the mean up.
@ Average of colours? | Mode | Mean | Median | None is possible || The most common colour.

=== st-spread | How far apart? Range, variance, standard deviation | 6 | spread, variance, standard deviation, range
> The standard deviation is the typical distance from the mean.
& vs: Calm: 9 10 11; mean 10, spread small | Wild: 0 10 20; mean 10, spread large
Distances, squared, averaged, and the root of it. Squaring makes minus into plus and counts large distances more.
~~~
import numpy as np

for x in ([9, 10, 11], [0, 10, 20]):
    d = np.array(x) - np.mean(x)
    print(x, "distances", d, "squares", d**2, "std", round(np.sqrt((d**2).mean()), 2))
x = [4, 8, 6, 5, 3]
print(np.std(x).round(2), np.std(x, ddof=1).round(2), max(x) - min(x))
~~~
% Two rivers are one metre deep on average. In one you can walk across. The other has a hole of four metres.
! The variance has squared units: euros squared. Take the root to be back in euros.
? Why divide by n - 1? || The mean was worked out from the same data, so the distances come out a little too small. Dividing by n - 1 repairs that. For large n nobody notices.
@ What does a standard deviation of 0 mean? | All values are equal | The mean is 0 | A mistake | No data || No distance at all.
@ Which one has the larger spread? | 0, 10, 20 | 9, 10, 11 | 10, 10, 10 | 1, 2, 3 || Further away from the mean.
@ The variance is 25. The standard deviation is | 5 | 625 | 12.5 | 25 || The root.

=== st-percentile | Percentiles: where do you stand? | 5 | percentile, quantile, quartile, rank
> The 90th percentile is the value that 90 percent lie below.
& bars: p10 12 | p25 20 | p50 31 | p75 48 | p90 80
~~~
import numpy as np
t = np.array([12, 15, 17, 20, 22, 25, 31, 33, 40, 48, 52, 80, 300])
print(np.percentile(t, [25, 50, 75, 90]).round(1).tolist())
print("you waited 40:", round((t < 40).mean() * 100), "% were quicker")
print("mean", t.mean().round(1), " 99th", np.percentile(t, 99).round(1))
~~~
% The doctor's chart for children: "75th percentile" means that of 100 children the same age, 75 are smaller.
! The 90th percentile is not 90 percent of the points. In an easy exam, 95 points can be the 50th.
? Why do websites watch p95 and p99? || The mean looks fine even when every twentieth visitor waits for ages. And who has many clicks meets the slow ones for sure.
@ 50th percentile is another name for | the median | the mean | the maximum | half of the maximum || Half lie below.
@ You are at the 80th percentile. What does it mean? | 80% are below you | You have 80 points | 20% are below you | You are 80th || Only one fifth is above.
@ "p99 = 3 s" means | 1 of 100 waits longer than 3 s | 99 people wait | All wait 3 s | The mean is 3 s || The slowest hundredth.

=== st-sample | Population and sample | 5 | sample, population, estimate, random, parameter
> You want to know about all, but you can ask only some.
& flow: all 340 million > a random 1,000 > a number for the 1,000 > a good guess for all
Random means: each one has the same chance. Then even a small part is a good picture.
~~~
import numpy as np

r = np.random.default_rng(0)
everyone = r.random(1_000_000) < 0.42
for n in (10, 100, 1000, 10_000):
    print(n, [round(float(r.choice(everyone, n).mean()), 3) for _ in range(5)])
print("only those online at night:", round(0.42 * 1.4, 2))
~~~
% One spoon of soup is enough for a large pot, if it was stirred well.
! A million clicks from your own website are not a random sample of the country.
? Does the sample have to be larger for a larger country? || Hardly. 1,000 people describe a city as well as a continent. What counts is that they are chosen by chance.
@ What makes a sample good? | Chance | Size alone | Speed | Volunteers || Each one the same chance.
@ What is a parameter? | The true value for all | The value from the sample | A question | A mistake || We only guess it.
@ From 100 to 10,000 people the error becomes | 10 times smaller | 100 times smaller | the same | 2 times smaller || The root of 100.

=== st-vartypes | What kind of number is it? | 6 | categorical, ordinal, interval, ratio, scale
> Not every number may be averaged.
& grid: kind ; example ; allowed | names ; city, colour ; count | order ; small, medium, large ; sort, median | distance ; temperature in °C ; difference, mean | with a true zero ; weight, age ; "twice as much"
~~~
import pandas as pd

zipc = pd.Series([78701, 78702, 10001])
print("mean postcode:", zipc.mean(), "is nonsense")
size = pd.Categorical(["L", "S", "M", "S"], ["S", "M", "L"], ordered=True)
print(size.min(), size.max(), pd.Series(size).value_counts(sort=False).to_dict())
print("20 C is not twice as warm as 10 C:", round((20 + 273.15) / (10 + 273.15), 2))
~~~
% Numbers on football shirts. Number 10 is not twice as good as number 5.
! Stars from 1 to 5 are an order. The step from 1 to 2 need not be as large as from 4 to 5.
? May one average stars anyway? || Everyone does it, and for a quick comparison it is fine. Show the bars as well, because 3.0 can mean "all said 3" or "half 1, half 5".
@ What may you do with postcodes? | Count them | Average them | Add them | Multiply them || They are names made of digits.
@ Which one has a true zero? | Weight | Temperature in °C | Year | Clothing size || 0 kg means none.
@ "Small, medium, large" is | an order | a distance | a name without order | a true number || You may sort it.

=== st-probword | What does "30 percent chance" mean? | 5 | probability, chance, frequency, odds, risk
> In 100 situations like this one, it happens about 30 times.
& bars: happens 30 | does not 70
Probability lies between 0 (never) and 1 (always). Odds compare: 30% are odds of 3 to 7.
~~~
import random

random.seed(1)
days = [random.random() < 0.3 for _ in range(1000)]
for n in (10, 100, 1000):
    print(n, "days:", sum(days[:n]) / n)
p = 0.3
print("odds", round(p / (1 - p), 2), " back:", round(0.4286 / 1.4286, 2))
print("no rain on 3 days:", round(0.7**3, 3))
~~~
% The weather app says 30%. It rains. The app was not wrong. It would be wrong if it rained on 80 of 100 such days.
! After five times heads, tails is not "due". The coin has no memory.
? How do you check someone who gives probabilities? || Collect all cases where they said 30%. About 30 in 100 should have happened. This is called calibration.
@ What is a probability of 1? | It surely happens | It never happens | 1 percent | Fifty-fifty || 100%.
@ Odds of 1 to 4 are a probability of | 20% | 25% | 40% | 14% || 1 of 5.
@ A fair coin showed 5 heads. The next heads has | 50% | less than 50% | more than 50% | 0% || No memory.

=== st-tree | Probability trees | 4 | tree, multiply, add, branches, conditional
> Multiply along a branch, add up the ends.
& tree: coin | heads 0.5: red ball 0.2, blue ball 0.8 | tails 0.5: red ball 0.6, blue ball 0.4
~~~
paths = {
    ("heads", "red"): 0.5 * 0.2,
    ("heads", "blue"): 0.5 * 0.8,
    ("tails", "red"): 0.5 * 0.6,
    ("tails", "blue"): 0.5 * 0.4,
}
print(paths, "sum", round(sum(paths.values()), 10))
red = paths["heads", "red"] + paths["tails", "red"]
print("red:", red, " tails, if I see red:", round(paths["tails", "red"] / red, 3))
import random

random.seed(0)
n = hit = 0
for _ in range(50_000):
    t = random.random() < 0.5
    if random.random() < (0.6 if t else 0.2):
        n += 1
        hit += t
print("tried out:", round(hit / n, 3))
~~~
% A river that splits again and again. All the water together is 1.
! The branches from one point must add up to 1. If not, you forgot a case.
? How do you go backwards? || Take the branch you want and divide by all branches that fit what you saw. That is already Bayes' rule.
@ Along a branch you | multiply | add | divide | subtract || Both things must happen.
@ Different ends that both count: you | add | multiply | take the larger | divide || One or the other.
@ 0.5 · 0.2 + 0.5 · 0.6 = | 0.4 | 0.8 | 0.3 | 0.6 || 0.1 + 0.3.

=== st-independent | Independent or not? | 5 | independent, dependent, correlation of events, joint
> Two things are independent if knowing one does not change the chance of the other.
& vs: Independent: two dice | Dependent: two cards from one deck; the first is missing for the second
Only then may you simply multiply.
~~~
from fractions import Fraction as F
print("two sixes:", F(1, 6) * F(1, 6))
print("two aces, card put back:", F(4, 52) ** 2, " not put back:", F(4, 52) * F(3, 51))
fail = .001
print("two servers, independent:", fail ** 2, " in the same room with one plug:", fail)
~~~
% Two friends oversleep. Independent? Not if they share one alarm clock.
! The most expensive mistake: to multiply small chances that hang together. Then "impossible" things happen every few years.
? How do you check it in data? || Compare the share of A among all with the share of A among those with B. If both are equal, they are independent, as far as you can see.
@ When may you multiply P(A) · P(B)? | Only if they are independent | Always | Never | If both are small || Otherwise take P(B if A).
@ Drawing cards without putting them back is | dependent | independent | impossible | unfair || The deck changes.
@ P(A) = 0.3 and P(A if B) = 0.3. Then | they are independent | they exclude each other | B causes A | A causes B || B changes nothing.

=== st-points | Percent and percentage points | 5 | percent, percentage point, relative, absolute, basis points
> From 10% to 12% is 2 percentage points, and also 20 percent more.
& vs: Points: 12 - 10 = 2 points | Percent: 2 / 10 = 20% more
Both are true. Points tell you the real size, percent makes it look large.
~~~
a, b = 0.10, 0.12
print(f"{(b - a) * 100:.0f} points, {(b / a - 1):.0%} more")
print(
    "5% off, then 5% off:",
    round(1 - 0.95 * 0.95, 4),
    " +20% then -20%:",
    round(1.2 * 0.8, 2),
)
print("price with 19% tax is 119, without:", 119 / 1.19)
print(
    "fewer ill: 2 of 1000 to 1 of 1000 =",
    f"{1 - 1 / 2:.0%} less, but only {1000} people treated for 1 helped",
)
~~~
% A slice of pizza grows from one tenth to a bit more. "20% more pizza!" You are still hungry.
! To go back from 119 to 100 you divide by 1.19. You do not take away 19%.
? What is the "number needed to treat"? || 1 divided by the difference in points. From 2% to 1% is one point, so 100 people must be treated to help one. It is the most honest number in medicine.
@ From 40% to 50% is | 10 points and 25% more | 10% more | 25 points | 50% more || 10 / 40.
@ +50% and then -50% is | 75% of the start | 100% | 50% | 150% || 1.5 · 0.5.
@ A price with 25% tax is 125. Without tax? | 100 | 93.75 | 99 | 75 || 125 / 1.25.

=== st-line | A straight line: slope and start | 5 | line, slope, intercept, linear, function
> y = start + slope times x. The slope says how much y rises when x goes up by one.
& plot: km; price|taxi: 0,4 10,24|dots three rides: 0,4 5,14 10,24
~~~
def taxi(km):
    return 4 + 2 * km

print([taxi(k) for k in (0, 1, 5, 10)])
x1, y1, x2, y2 = 2, 8, 7, 18
m = (y2 - y1) / (x2 - x1)
print("slope", m, "start", y1 - m * x1)
print("same price as a flat 15:", (15 - 4) / 2, "km")
~~~
% A taxi: 4 to get in, 2 for each kilometre. Getting in is the start, the kilometres are the slope.
! Do not follow a line too far. A child who grows 6 cm a year will not be 3 metres at 40.
? Why are lines so important in machine learning? || Because a small piece of any smooth curve looks like a line. Linear regression, gradients, and each neuron before its activation are all lines.
@ y = 3 + 5x. What is y at x = 2? | 13 | 10 | 16 | 8 || 3 + 10.
@ Slope -2 means | y falls by 2 for each step | y is -2 | x falls | the start is -2 || Going down.
@ Points (0, 1) and (4, 9). The slope is | 2 | 8 | 4 | 9 || 8 / 4.

=== st-growth | Growth that doubles | 6 | exponential growth, doubling, rule of 72, compound
> Growing by a fixed percent means multiplying again and again. It starts slowly and then explodes.
& plot: years; money|10% on top: 0,100 5,161 10,259 15,418 20,673|~plus 10 each year: 0,100 20,300
Rule of 72: divide 72 by the percent, and you know the time to double.
~~~
import math

for p in (2, 7, 10):
    print(
        p,
        "%: rule",
        round(72 / p, 1),
        " exact",
        round(math.log(2) / math.log(1 + p / 100), 1),
    )
print("paper folded 42 times:", round(0.0001 * 2**42 / 1000), "km")
print("100 at 7% for 30 years:", round(100 * 1.07**30))
~~~
% A pond with lilies that double each day. On day 29 it is half full. On day 30 it is full.
! Nothing doubles for ever. Sooner or later the pond ends, and the curve bends.
? How do you recognise it in a chart? || On a logarithmic axis steady percent growth is a straight line. If the line bends down there, the growth is slowing, even if the numbers still rise.
@ 8% per year. When has it doubled? | After about 9 years | After 8 years | After 12.5 years | After 50 years || 72 / 8.
@ Doubling each day, full on day 10. Half full on day | 9 | 5 | 8 | 1 || One doubling before.
@ Which axis makes growth by percent straight? | Logarithmic | Normal | Round | None || Equal steps are equal factors.

=== st-notation | Reading formulas without fear | 6 | sigma notation, sum, subscript, formula, symbols
> A formula is a short sentence. The big Σ only says: add these up.
& grid: sign ; say | Σ ; add up all | xᵢ ; the i-th value | x̄ ; the mean of x | n ; how many | ŷ ; the guess for y | abs x ; the size, without the minus
~~~
x = [2, 4, 9]
y = [3, 4, 7]
n = len(x)
mean = sum(x) / n  # x̄ = Σ xᵢ / n
var = sum((xi - mean) ** 2 for xi in x) / n  # σ² = Σ (xᵢ - x̄)² / n
mae = sum(abs(a - b) for a, b in zip(x, y)) / n  # Σ |xᵢ - yᵢ| / n
print(mean, round(var, 2), round(mae, 2))
prod = 1
for xi in x:
    prod *= xi  # Π xᵢ
print(prod)
~~~
% Music notes. They look wild until somebody shows you that this dot is simply an A.
! The same letter means different things in different books. Look for the line that begins with "where".
? How do you read a long formula? || From the inside out, with a tiny example: put in three numbers and calculate by hand. Then write it as a loop. After that it has lost its horror.
@ What does Σ mean? | Add up | Multiply | Divide | The mean || Π would be multiply.
@ What does the hat in ŷ mean? | A guess | The maximum | The mean | A mistake || The prediction.
@ Σ xᵢ² for 1, 2, 3 is | 14 | 36 | 6 | 12 || 1 + 4 + 9.

=== st-bayes100 | Bayes with 1,000 people | 6 | bayes, base rate, false positive, screening
> Do not calculate with percents. Imagine 1,000 people and count heads.
& tree: 1,000 people | 10 are ill: 9 positive, 1 negative | 990 are healthy: 89 positive, 901 negative
The test finds 90% of the ill and is wrong for 9% of the healthy. Positive are 9 + 89 = 98. Of these only 9 are ill.
~~~
def after(prior, hit, false):
    ill = prior * hit
    well = (1 - prior) * false
    return ill / (ill + well)

print("1 of 100 is ill:", round(after(0.01, 0.9, 0.09), 3))
print("1 of 2 is ill:  ", round(after(0.5, 0.9, 0.09), 3))
p = 0.01
for i in range(3):
    p = after(p, 0.9, 0.09)
    print("positive test", i + 1, round(p, 3))
~~~
% A smoke alarm: when it rings, it is usually toast. Because toast is burnt much more often than houses are.
! A "90% accurate" test does not mean "90% that you are ill". The number of healthy people is forgotten.
? What if you test twice? || If the second test is independent, the chance jumps, because the few wrong ones rarely fail twice. If it makes the same mistake for the same reason, it brings nothing.
@ Why are most positives healthy here? | There are many more healthy people | The test is broken | Bad luck | People lie || 9% of 990 is a lot.
@ What is the base rate? | How common it is before the test | The error of the test | The price | The mean || Here 1 of 100.
@ What raises the chance most? | A second independent test | A larger font | Hoping | The same test read again || New information.

=== st-monty | Three doors: information changes chances | 6 | monty hall, conditional probability, simulation
> Switch the door. Your first choice stays at 1/3, so the other one has 2/3.
& vs: Stay: right only if the first guess was right; 1 of 3 | Switch: right each time the first guess was wrong; 2 of 3
The host knows where the car is and always opens a door with a goat. That is the information.
~~~
import random

random.seed(0)

def game(switch, host_knows=True):
    car, me = random.randrange(3), random.randrange(3)
    rest = [d for d in range(3) if d != me]
    opened = (
        random.choice([d for d in rest if d != car])
        if host_knows
        else random.choice(rest)
    )
    if opened == car:
        return None
    return (3 - me - opened if switch else me) == car

for knows in (True, False):
    r = {
        s: [g for g in (game(s, knows) for _ in range(30_000)) if g is not None]
        for s in (False, True)
    }
    print(
        "host knows" if knows else "host guesses",
        {("switch" if s else "stay"): round(sum(v) / len(v), 2) for s, v in r.items()},
    )
~~~
% A hundred doors, you take one, the host opens 98 with goats. Would you still stay with yours?
! If the host opens a door by luck, it is 50 to 50. The same picture, but a different story behind it.
? What do we learn for data? || It matters how you came to know something. The same table means different things, depending on who chose which rows you may see.
@ What is the chance if you switch? | 2/3 | 1/2 | 1/3 | 3/4 || Right whenever the first guess was wrong.
@ Why does the opened door tell you something? | The host knows and avoids the car | Goats are loud | By luck | It does not || His choice is not random.
@ Host opens by luck and shows a goat. Now? | Both are equal | Switch gives 2/3 | Stay gives 2/3 | Zero || No knowledge in it.

=== st-birthday | Surprising coincidences | 6 | birthday paradox, coincidence, collision, pairs
> With 23 people it is more likely than not that two share a birthday, because there are 253 pairs.
& plot: people; chance of a shared birthday|chance: 1,0 10,0.12 20,0.41 23,0.51 30,0.71 40,0.89 57,0.99
Work out the chance that all are different, and take it away from 1.
~~~
p = 1
n = 0
while p > 0.5:
    p *= (365 - n) / 365
    n += 1
print(n, "people:", round(1 - p, 3), " pairs:", n * (n - 1) // 2)
import math

print("ids with 32 bits: a clash is likely after about", round(1.18 * math.sqrt(2**32)))
print(
    "one event of 1 in a million per day, 8 billion people:",
    8_000_000_000 // 1_000_000,
    "a day",
)
~~~
% Not "someone has MY birthday", but "any two have the same". That is a very different question.
! If you search through many comparisons, you always find something strange. That is no discovery.
? What does it have to do with computers? || Hashes and random ids clash much sooner than you think: after about the square root of the number of possibilities.
@ Why are 23 enough? | There are 253 pairs | People are born in summer | A mistake | 23 is prime || Each pair is a chance.
@ How do you calculate "at least one"? | 1 minus "none" | Add up all | Multiply all | Take the largest || Much easier.
@ 1 in a million happens in a city of 8 million | 8 times a day | never | once in a life | once a year || If it is per person and day.

=== st-exponential | Waiting times: the exponential | 6 | exponential distribution, waiting time, memoryless, rate
> If things happen by chance at a steady rate, short waits are common and long ones rare.
& plot: minutes; how common|rate 1 in 5 minutes: 0,1 2,0.67 5,0.37 10,0.14 15,0.05 20,0.02
The chance to wait longer than t is e to the power of -t divided by the mean.
~~~
import numpy as np

r = np.random.default_rng(0)
w = r.exponential(5, 100_000)
print(
    "mean",
    w.mean().round(2),
    "median",
    np.median(w).round(2),
    " more than 10:",
    (w > 10).mean().round(3),
    np.exp(-2).round(3),
)
print("after waiting 10, still", (w[w > 10] - 10).mean().round(2), "to go")
arrive = np.cumsum(w)
print("arrivals per hour:", np.histogram(arrive, np.arange(0, 600, 60))[0])
~~~
% Waiting for a shooting star. After ten minutes without one, the next is not any closer.
! Buses with a timetable do not work like this. There it does get closer.
? What is the link to Poisson? || Two views of the same thing: Poisson counts how many come in an hour, the exponential measures the time between them.
@ What does "no memory" mean? | Having waited does not help | You forget the time | Always 5 minutes | The mean is unknown || The rest is as long as at the start.
@ Mean 5 minutes. The chance to wait more than 5? | 37% | 50% | 5% | 63% || e to the -1.
@ Which is larger, mean or median? | The mean | The median | Both are equal | It depends on the day || A long tail to the right.

=== st-lognormal | Times and incomes: the long tail | 5 | lognormal, skew, multiplicative, geometric mean, log
> When many small factors are multiplied, a long tail to the right appears. The logarithm makes it a normal bell.
& bars: under 20k 18 | 20-40k 34 | 40-60k 22 | 60-100k 16 | over 100k 10
~~~
import numpy as np

r = np.random.default_rng(1)
x = np.prod(r.uniform(0.8, 1.3, (50_000, 30)), axis=1)
print(
    "mean", x.mean().round(2), "median", np.median(x).round(2), "max", x.max().round(0)
)
l = np.log(x)
print("of the logs: mean", l.mean().round(2), "median", np.median(l).round(2))
print("geometric mean", np.exp(l.mean()).round(2))
g = [1.5, 0.5]
print("+50%, -50%: mean", np.mean(g), " geometric", np.sqrt(np.prod(g)).round(3))
~~~
% A snowball: the larger it is, the more snow it picks up.
! The mean of a long tail depends on a few giants, and jumps from sample to sample.
? When do you take the geometric mean? || For factors and growth: the root of the product. It answers "which steady factor gives the same end?"
@ Adding many small things gives a bell. Multiplying gives | a long tail | a bell, too | a flat line | two hills || Its logarithm is a bell.
@ What do you do before a t-test on incomes? | Think about the logarithm | Round | Delete the rich | Nothing || It makes the shape calmer.
@ +100% and then -50% has the geometric mean | 1.0 | 1.25 | 0.5 | 1.5 || The root of 2 · 0.5.

=== st-tails | Fat tails: when the extreme is normal | 6 | heavy tail, kurtosis, power law, pareto, black swan
> In a bell world the tallest person is 2.7 m. In a fat-tail world one is as tall as a mountain.
& vs: Thin tail: height, weight; one more person changes nothing | Fat tail: wealth, views, cities; one can outweigh all others
~~~
import numpy as np

r = np.random.default_rng(3)
n = 10_000
thin = r.normal(100, 15, n)
fat = (r.pareto(1.2, n) + 1) * 20
for name, x in (("thin", thin), ("fat", fat)):
    print(
        name,
        "largest is",
        f"{x.max() / x.sum():.2%} of all",
        " means of 5 parts:",
        x.reshape(5, -1).mean(1).round().astype(int).tolist(),
    )
s = np.sort(fat)[::-1]
print("top 1% own", f"{s[:n // 100].sum() / s.sum():.0%}")
~~~
% If you add the heaviest person on earth to a full stadium, nothing happens. Add the richest one, and everybody is a millionaire on average.
! "This happens once in 10,000 years" was often said with a bell curve in mind. Then it happened three times in one decade.
? How do you see a fat tail? || Draw both axes logarithmic. A straight line downwards is a hint of a power law. And watch the mean: if it jumps with every new giant, be careful.
@ Which one has a fat tail? | Views of videos | Height | Body temperature | Weight of apples || A few have billions.
@ What does the mean do in a fat tail? | It jumps with giants | It is steady | It is zero | It equals the median || Do not trust it.
@ How many samples do you need? | Many more than usual | Fewer | 10 | The same || Giants are rare and decide all.

=== st-se | Standard error: how sure is the mean? | 6 | standard error, sampling distribution, root n, precision
> Standard error = standard deviation divided by the root of n.
& flow: spread of people 10 > n = 100 > spread of the mean 10 / 10 = 1
The standard deviation describes people. The standard error describes how much your mean would wobble if you did it again.
~~~
import numpy as np

r = np.random.default_rng(0)
for n in (25, 100, 400):
    means = r.normal(50, 10, (5000, n)).mean(1)
    print(n, "formula", 10 / n**0.5, " tried out", means.std().round(2))
x = r.normal(50, 10, 100)
se = x.std(ddof=1) / 10
print("mean", x.mean().round(1), "give or take", (1.96 * se).round(1))
~~~
% One voice in a choir is off here and there. The sound of a hundred voices is steady.
! More people do not make the standard deviation smaller. They make the standard error smaller.
? Why four times as many people for half the error? || Because of the root. It is why the last bit of accuracy is so expensive, and why polls stop at about 1,000 people.
@ Std 20, n = 100. The standard error? | 2 | 20 | 0.2 | 200 || 20 / 10.
@ For half the error you need | 4 times as many | twice as many | half as many | 10 times as many || Root of 4 is 2.
@ Error bars in a chart can show | spread or error, so ask which | always the spread | always the error | mistakes || They mean very different things.

=== st-ttest | The t-test by hand | 5 | t-test, two sample, welch, difference of means
> t = difference of the means divided by its standard error. Beyond about 2 it is hard to call it luck.
& flow: means 52 and 47 > difference 5 > error of the difference 2 > t = 2.5
~~~
import numpy as np
from math import sqrt
from scipy import stats

a = np.array([54, 49, 58, 51, 55, 50, 57, 53.0])
b = np.array([48, 50, 45, 52, 47, 46, 51, 44.0])
d = a.mean() - b.mean()
se = sqrt(a.var(ddof=1) / 8 + b.var(ddof=1) / 8)
print("difference", d, "error", round(se, 2), "t", round(d / se, 2))
print(stats.ttest_ind(a, b, equal_var=False).pvalue.round(4))
before, after = np.array([80, 65, 90, 72.0]), np.array([78, 62, 87, 71.0])
print(
    "pairs:",
    stats.ttest_rel(before, after).pvalue.round(3),
    " as if two groups:",
    stats.ttest_ind(before, after).pvalue.round(3),
)
~~~
% Two people whisper in a room. Whether you hear a difference depends on how loud the room is.
! The same people measured twice are pairs. Test the differences, or you drown the effect in the differences between people.
? Does the data have to be normal? || For small groups it should be roughly so, without giants. From about 30 per group the means are normal enough. With strong outliers use ranks or shuffling.
@ What stands below the line in t? | The error of the difference | The mean | n | The variance only || Signal by noise.
@ Weight before and after a diet needs | a paired test | two groups | a chi-square test | no test || The same people.
@ Why Welch? | The spreads may differ | It is newer | It is quicker | For counts || The safe choice.

=== st-errors12 | Two ways to be wrong | 5 | type i, type ii, alpha, beta, false positive, one sided
> Type 1: an alarm without a fire. Type 2: a fire without an alarm.
& grid: , no fire, fire | alarm, type 1: alpha, right | no alarm, right, type 2: beta
~~~
import numpy as np
from scipy import stats

r = np.random.default_rng(0)

def share(effect, n=30, alpha=0.05):
    a = r.normal(0, 1, (3000, n))
    b = r.normal(effect, 1, (3000, n))
    return (stats.ttest_ind(a, b, axis=1).pvalue < alpha).mean().round(3)

print("no effect, alarm anyway:", share(0), " with alpha 0.01:", share(0, alpha=0.01))
print(
    "real effect found:",
    share(0.5),
    " with alpha 0.01:",
    share(0.5, alpha=0.01),
    " with n = 80:",
    share(0.5, 80),
)
~~~
% A judge: an innocent person in prison, or a guilty one set free. You cannot make both impossible with the same evidence.
! "Not significant" does not mean "no effect". Perhaps you had too few people to see it.
? One-sided or two-sided? || Two-sided asks "different?", one-sided "better?". One-sided finds effects more easily, but you must choose before you see the data, and it is blind to harm.
@ Smaller alpha means | fewer false alarms, more missed fires | fewer of both | more false alarms | nothing || Unless you take more people.
@ What makes both errors smaller? | More data | A smaller alpha | A larger alpha | A prettier chart || More evidence.
@ A smoke alarm that never rings has | no type 1 errors | no type 2 errors | no errors | only alpha || And all type 2 errors.

=== st-pwrong | What a p-value does not say | 6 | p-value, misinterpretation, asa, significance
> p says how surprising the data would be if there were no effect. Nothing more.
& grid: people say ; true? | 3% chance that there is no effect ; no | the effect is large ; no | it will happen again ; no | rare, if nothing were going on ; ==yes==
~~~
import numpy as np
from scipy import stats

r = np.random.default_rng(0)
n = 100_000
a, b = r.normal(0, 1, n), r.normal(0.02, 1, n)
print(
    "tiny effect, huge n: p =",
    f"{stats.ttest_ind(a, b).pvalue:.0e}",
    " effect",
    (b.mean() - a.mean()).round(3),
)
real = r.random(20_000) < 0.1
x = r.normal(np.where(real, 2.8, 0), 1)
sig = abs(x) > 1.96
print(
    "ideas that are true: 10%. Of the significant ones true:",
    round(real[sig].mean(), 2),
)
p = [stats.ttest_ind(r.normal(0, 1, 30), r.normal(0.5, 1, 30)).pvalue for _ in range(8)]
print("the same study 8 times:", np.round(p, 3).tolist())
~~~
% "If the streets were dry, a wet car would be strange." The car is wet. That does not tell you how much it rained.
! 0.049 and 0.051 are the same evidence. Nature knows no line at 0.05.
? What should stand next to p? || The size of the effect with its interval, the number of people, and how many other things were tested. Often the interval alone is enough.
@ p = 0.03 means | data like this is rare without an effect | 97% that the effect is real | 3% mistakes in the data | a strong effect || It assumes that there is no effect.
@ A huge n makes | tiny effects significant | p larger | the effect larger | everything true || Look at the size.
@ The same study again. p will be | quite different | the same | exactly half | always below 0.05 || p jumps a lot.

=== st-spearman | Correlation by rank | 5 | spearman, kendall, rank correlation, monotonic
> Replace the values by their places, then correlate. Curves and giants do no harm any more.
& grid: x, y, place x, place y | 1, 1, 1, 1 | 2, 8, 2, 2 | 3, 27, 3, 3 | 10, 1000, 4, 4
~~~
import numpy as np
from scipy import stats

x = np.array([1, 2, 3, 4, 5, 10.0])
y = x**3
print(
    "Pearson",
    np.corrcoef(x, y)[0, 1].round(2),
    " Spearman",
    stats.spearmanr(x, y).statistic.round(2),
)
a = np.array([1, 2, 3, 4, 5, 6.0])
b = np.array([2, 1, 4, 3, 6, -50.0])
print(
    "with one giant: Pearson",
    np.corrcoef(a, b)[0, 1].round(2),
    "Spearman",
    stats.spearmanr(a, b).statistic.round(2),
    "Kendall",
    stats.kendalltau(a, b).statistic.round(2),
)
~~~
% A race: you only note who came first, second, third. How many seconds lay between them does not matter.
! A U-shape gets 0 here as well. Ranks only see "always up" or "always down".
? What does Kendall count? || Pairs. How many pairs are in the same order in both lists, minus those that are not, divided by all pairs. Easy to explain, and good for small lists.
@ Spearman 1 means | the same order | a straight line | equal values | chance || The curve may be any shape that rises.
@ When do you prefer it to Pearson? | Curves, giants, rankings | For exact lines | Never | For dates || It is more robust.
@ A U-shaped relationship has a Spearman of | about 0 | 1 | -1 | 0.5 || Down and then up.

=== st-regread | Reading a regression table | 6 | regression output, coefficient, standard error, confidence, r squared
> Each row says: if this goes up by one and the rest stays the same, y changes by so much.
& grid: name, coef, error, t | start, 11.6, 8.0, 1.4 | size, 3.1, 0.1, 34 | age, -0.1, 0.1, ==-1.1==
~~~
import numpy as np

r = np.random.default_rng(0)
n = 200
size = r.normal(80, 20, n)
age = r.uniform(0, 50, n)
y = 20 + 3 * size - 0.2 * age + r.normal(0, 25, n)
X = np.c_[np.ones(n), size, age]
b, *_ = np.linalg.lstsq(X, y, rcond=None)
e = y - X @ b
s2 = e @ e / (n - 3)
se = np.sqrt(np.diag(s2 * np.linalg.inv(X.T @ X)))
for name, c, s in zip(("start", "size", "age"), b, se):
    print(f"{name:<6}{c:8.2f} ± {1.96 * s:.2f}   t {c / s:5.1f}")
print("R2", (1 - e @ e / ((y - y.mean()) ** 2).sum()).round(2))
~~~
% A mixing desk: you move one slider and leave all others where they are.
! "The rest stays the same" is often impossible in real life. More rooms with the same size? Then the rooms are smaller.
? Is the largest coefficient the most important one? || No, it depends on the unit. Metres or centimetres change it by 100. Standardise the columns first, or compare t values.
@ Coefficient 3 for size in m² means | 3 more for each extra m² | 3 in total | 3% | a price of 3 || Others held still.
@ Interval from -0.9 to 0.1. What do you say? | The direction is not sure | It is negative | It is zero | It is important || Zero lies inside.
@ What does R² = 0.8 say? | 80% of the ups and downs are explained | 80% are right | A cause was found | 80 rows || On this data.

=== st-derivrules | Derivatives: four rules are enough | 6 | derivative, power rule, product rule, chain rule, slope
> The derivative is the slope at a point. Four small rules cover almost all of deep learning.
& grid: function ; slope | x² ; 2x | xⁿ ; n · xⁿ⁻¹ | eˣ ; eˣ | ln x ; 1/x | f(g(x)) ; f'(g) · g'
~~~
import math

def slope(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)

for name, f, d, x in (
    ("x^3", lambda x: x**3, lambda x: 3 * x**2, 2),
    ("e^x", math.exp, math.exp, 1),
    ("ln x", math.log, lambda x: 1 / x, 4),
    ("x*e^x", lambda x: x * math.exp(x), lambda x: math.exp(x) + x * math.exp(x), 1),
    ("(3x+1)^2", lambda x: (3 * x + 1) ** 2, lambda x: 2 * (3 * x + 1) * 3, 1),
):
    print(f"{name:<9} measured {slope(f, x):8.4f}  rule {d(x):8.4f}")
~~~
% The speedometer. The road is x, the time goes on, and the needle shows the slope right now.
! At a sharp corner, such as |x| at 0 or ReLU at 0, there is no single slope. Programs simply choose one, usually 0.
? How do you check your own derivative? || Measure it: move x a tiny bit to both sides and divide. If rule and measurement differ, the rule is wrong. This is called gradient checking.
@ The derivative of x² at x = 3 is | 6 | 9 | 3 | 2 || 2 · 3.
@ Where is the slope zero? | At the top or the bottom of a hill | Where x is 0 | Everywhere | Where y is 0 || Flat ground.
@ The derivative of 5 is | 0 | 5 | 1 | x || A flat line.

=== st-integral | Integrals: adding up tiny strips | 5 | integral, area, density, expected value, trapezoid
> An integral is an area: cut it into thin strips and add them up.
& bars: strip 1 2 | strip 2 5 | strip 3 7 | strip 4 6 | strip 5 3
In statistics the area under the curve is a probability. The whole area is 1.
~~~
import numpy as np

f = lambda x: np.exp(-(x**2) / 2) / np.sqrt(2 * np.pi)
for n in (4, 20, 1000):
    x = np.linspace(-1, 1, n + 1)
    mid = (x[1:] + x[:-1]) / 2
    print(n, "strips:", (f(mid) * 2 / n).sum().round(5))
x = np.linspace(-8, 8, 4001)
w = x[1] - x[0]
print(
    "whole area",
    (f(x) * w).sum().round(4),
    " mean of x²:",
    (x**2 * f(x) * w).sum().round(4),
)
v = np.array([0, 10, 20, 20, 5])
print("km from speed:", ((v[1:] + v[:-1]) / 2 * 0.25).sum())
~~~
% From the speedometer to the distance: speed times a short time, again and again, all added up.
! A density can be larger than 1. Only the area is a probability, not the height.
? How do slope and area belong together? || They undo each other. The slope of the area function is the function itself. So you can often find an area by asking: whose slope is this?
@ The area under a density is | 1 | 0 | 100 | the mean || All chances together.
@ More strips make the result | more exact | larger | smaller | random || Smaller corners are missing.
@ The chance of exactly 1.70000... m is | 0 | 1 | the height of the curve | 0.5 || A line has no area.

=== st-projection | Shadows: projection and angle | 5 | projection, dot product, cosine, orthogonal, angle
> The projection is the shadow of one arrow on the line of another.
& plot: x; y|a: 0,0 3,4|~line of b: 0,0 6,0|dots shadow: 3,0
Linear regression is exactly this: the shadow of y on everything the columns can make.
~~~
import numpy as np

a, b = np.array([3.0, 4]), np.array([6.0, 0])
s = (a @ b) / (b @ b) * b
print("shadow", s, " rest", a - s, " right angle:", (a - s) @ b)
print("cosine", (a @ b / np.linalg.norm(a) / np.linalg.norm(b)).round(2))
X = np.c_[np.ones(4), [1, 2, 3, 4]]
y = np.array([2, 3, 5, 6.0])
P = X @ np.linalg.inv(X.T @ X) @ X.T
print(
    "shadow of y",
    (P @ y).round(2),
    " rest is at right angles:",
    (X.T @ (y - P @ y)).round(8),
    " twice = once:",
    np.allclose(P @ P, P),
)
~~~
% The sun stands high. Your shadow on the ground is the point of the ground closest to your head.
! A dot product of 0 means a right angle, not "nothing there".
? Why is the shortest way at a right angle? || Walk along the line: as long as the rest leans in one direction, you can still get closer. Only at a right angle no step helps.
@ The rest and the line form | a right angle | 45 degrees | no angle | a circle || That is what makes it closest.
@ Projecting twice gives | the same as once | zero | double | the rest || The shadow of a shadow.
@ Cosine 1 means | the same direction | a right angle | opposite | length 1 || Angle 0.

=== st-norms | How long is a vector? Norms | 5 | norm, l1, l2, max norm, distance, unit vector
> L2 is the straight way, L1 the way through the streets, max the longest single part.
& grid: norm ; of (3, -4) ; picture | L1 ; 7 ; taxi | L2 ; 5 ; bird | max ; 4 ; king in chess
~~~
import numpy as np

v = np.array([3.0, -4])
print(np.abs(v).sum(), np.linalg.norm(v), np.abs(v).max())
print("length 1:", v / np.linalg.norm(v))
w = np.array([[1, 1, 1, 1.0], [2, 0, 0, 0]])
print(
    "same L1:", abs(w).sum(1), " L2:", np.linalg.norm(w, axis=1), "-> L2 likes to share"
)
e = np.array([1, 1, 1, 10.0])
print("L1 error", abs(e).mean(), " L2 error", np.sqrt((e**2).mean()).round(2))
~~~
% Manhattan: the bird flies diagonally, the taxi follows the streets.
! In a column of metres and one of euros, the distance only listens to the larger numbers. Scale first.
? Why does L1 make zeros? || The set of all points with the same L1 length is a diamond with corners on the axes. The best point often sits on a corner, and there some coordinates are exactly 0.
@ The L1 norm of (2, -3) is | 5 | 1 | 3.6 | 6 || 2 + 3.
@ Which norm is hit hardest by one giant? | L2 | L1 | Both the same | None || It squares.
@ A unit vector has | length 1 | only ones | one part | no direction || Divide by its length.

=== st-systems | Solving equations with matrices | 5 | linear equations, solve, inverse, rank, determinant
> Several equations with several unknowns are one line: A x = b.
& grid: coffee, cake, together | 2, 1, 9 | 1, 1, 6 | ==3==, ==3==, prices
~~~
import numpy as np

A = np.array([[2.0, 1], [1, 1]])
b = np.array([9.0, 6])
print(np.linalg.solve(A, b), " det", np.linalg.det(A).round(2))
B = np.array([[1.0, 2], [2, 4]])
print("rank", np.linalg.matrix_rank(B), "det", np.linalg.det(B))
C = np.array([[1.0, 1], [1, 1.0001]])
print(
    np.linalg.solve(C, [2, 2]).round(2),
    np.linalg.solve(C, [2, 2.0001]).round(2),
    "cond",
    np.linalg.cond(C).round(),
)
~~~
% Two bills from the café: 2 coffees and 1 cake 9, 1 coffee and 1 cake 6. So the extra coffee costs 3.
! Do not work out the inverse to solve this. «solve» is quicker and more exact.
? What does a high condition number warn you of? || That tiny changes in the data give wildly different answers. Two columns say nearly the same. Regression with such columns has coefficients you cannot trust.
@ The determinant is 0. What does it mean? | No single solution | The solution is 0 | A fast solution | x = b || The rows repeat each other.
@ What does rank count? | Rows that say something new | All rows | Zeros | Columns || Here only 1 of 2.
@ Best way in NumPy? | np.linalg.solve(A, b) | np.linalg.inv(A) * b | A / b | A - b || Not the inverse.

=== st-beta | The Beta distribution: what do I believe about a rate? | 5 | beta distribution, prior, posterior, rate, conjugate
> Beta(a, b) describes a belief about a share: a counts hits, b counts misses.
& plot: rate; belief|after 1 of 2: 0.1,0.5 0.3,1.2 0.5,1.5 0.7,1.2 0.9,0.5|after 30 of 100: 0.2,0.6 0.25,4.5 0.3,8.6 0.35,5 0.4,0.9
Start with a guess, add the new hits and misses, done.
~~~
from scipy.stats import beta

a, b = 1, 1
for hits, n in ((1, 2), (30, 100), (300, 1000)):
    d = beta(a + hits, b + n - hits)
    lo, hi = d.interval(0.95)
    print(f"{hits} of {n}: {d.mean():.2f}  between {lo:.2f} and {hi:.2f}")
d = beta(20 + 3, 80 + 0)
print("3 of 3, but shops usually have 20%:", d.mean().round(3))
~~~
% A new restaurant has one review with 5 stars. You are friendly, but not convinced yet.
! Beta(1, 1) is flat: "everything is possible". If you do know something, put it in.
? What does conjugate mean? || Prior and result are of the same family, so updating is only adding. Beta fits yes/no, Gamma fits counts, the normal curve fits means. For everything else you need sampling.
@ Beta(1, 1) and then 3 hits, 7 misses gives | Beta(4, 8) | Beta(3, 7) | Beta(10, 2) | Beta(1, 1) || Add them.
@ More data makes the curve | narrower | wider | flat | move to 0.5 || You are more sure.
@ The mean of Beta(2, 8) is | 0.2 | 0.25 | 2 | 0.8 || 2 of 10.

=== st-shrink | Shrinkage: pull small groups to the middle | 5 | shrinkage, empirical bayes, james-stein, partial pooling
> Trust large groups, and pull small ones towards the common mean.
& grid: player, hits, raw, better | A, 4 of 5, ==80%==, 34% | B, 300 of 1000, 30%, 30%
~~~
import numpy as np

r = np.random.default_rng(0)
k = 500
true = r.beta(30, 70, k)
n = np.where(r.random(k) < 0.5, r.integers(5, 30, k), r.integers(100, 400, k))
raw = r.binomial(n, true) / n
print("top 5 raw have n =", n[np.argsort(-raw)[:5]].tolist())
m = raw @ n / n.sum()
s = 80  # as if each had 80 average tries before
shr = (raw * n + m * s) / (n + s)
print(
    "error raw",
    np.abs(raw - true).mean().round(3),
    " shrunk",
    np.abs(shr - true).mean().round(3),
)
print("top 5 shrunk have n =", n[np.argsort(-shr)[:5]].tolist())
~~~
% The best and the worst schools in every ranking are tiny. Ten pupils can be a great year by luck.
! A ranking of raw rates is mostly a ranking of who is small.
? How large should the pull be? || Compare the spread between the groups with the noise inside them. If the groups differ little, pull hard. Empirical Bayes learns this from the data itself.
@ Who is pulled most? | Small groups | Large groups | The best | Nobody || They know least about themselves.
@ Why does it help overall? | Extreme raw values are mostly luck | It is prettier | It adds data | It makes all equal || The luck is taken out.
@ 4 of 5 with 20 average tries at 30% added gives | 40% | 80% | 30% | 55% || (4 + 6) / 25.

=== st-mvn | The normal curve in many dimensions | 5 | multivariate normal, covariance matrix, ellipse, mahalanobis
> Several values that swing together make a tilted cloud. The covariance matrix describes its shape.
& plot: height; weight|dots people: 160,55 165,62 168,60 172,70 175,74 178,72 183,84 188,90
~~~
import numpy as np

r = np.random.default_rng(0)
m = np.array([172, 72.0])
S = np.array([[64, 60], [60, 100.0]])
L = np.linalg.cholesky(S)
x = m + r.normal(size=(20_000, 2)) @ L.T
print(np.cov(x.T).round(0).tolist())

def far(p):
    d = np.array(p) - m
    return np.sqrt(d @ np.linalg.solve(S, d)).round(2)

print("188 cm, 92 kg:", far([188, 92]), "  160 cm, 85 kg:", far([160, 85]))
h = 180
print(
    "weight if 180 cm:",
    m[1] + S[0, 1] / S[0, 0] * (h - m[0]),
    "+-",
    np.sqrt(S[1, 1] - S[0, 1] ** 2 / S[0, 0]).round(1),
)
~~~
% A swarm of bees that is longer in one direction. To be far outside depends on the direction.
! Each value alone can look normal, and the pair is still strange: 160 cm and 85 kg.
? What does the Cholesky root do? || It turns independent random numbers into ones that swing together. L is a kind of square root of the covariance matrix.
@ What does Mahalanobis measure? | Distance in units of the cloud's own shape | Metres | The angle | The number of points || The direction counts.
@ What stands on the diagonal of the covariance matrix? | The variances | The means | Ones | Zeros || The swings of each one alone.
@ Knowing the height makes the weight | less uncertain | more uncertain | unchanged | equal || The rest spread is smaller.

=== st-qq | Is it really normal? QQ plots | 6 | qq plot, normality, shapiro, ks test, residuals
> Sort your values and put them against what a bell curve would give. On a line? Fine.
& plot: bell; yours|dots yours: -2,-1.2 -1,-0.8 0,-0.2 1,0.9 1.5,1.9 2,3.8|~line: -2,-2 2,2
The ends tell the story: up at the right means a long tail.
~~~
import numpy as np
from scipy import stats

r = np.random.default_rng(0)
for name, x in {
    "bell": r.normal(0, 1, 200),
    "long tail": r.exponential(1, 200),
    "fat ends": r.standard_t(2, 200),
}.items():
    z = np.sort((x - x.mean()) / x.std())
    q = stats.norm.ppf((np.arange(200) + 0.5) / 200)
    print(
        f"{name:<10} lowest {z[0]:5.1f} (bell {q[0]:.1f})  highest {z[-1]:4.1f} (bell {q[-1]:.1f})  p {stats.shapiro(x).pvalue:.3f}"
    )
print(
    "KS distance of two samples:",
    stats.ks_2samp(r.normal(0, 1, 300), r.normal(0.5, 1, 300)).statistic.round(2),
)
~~~
% Two rows of children sorted by size. Each stands opposite the partner of the same place. Are they equally tall?
! With 100,000 rows every test for normality says "no", because no real data is perfectly normal. Look at the picture.
? When does it matter at all? || For the errors in small samples, for prediction intervals, and for tails. For means of large samples it hardly matters. The raw columns of a regression need not be normal.
@ Points on the line mean | the shapes match | a perfect model | equal means | no error || The same distribution.
@ The right end bends up. What is it? | A long right tail | A short tail | Two hills | A mistake || More giants than a bell has.
@ What does KS measure? | The largest gap between two cumulative curves | The difference of means | The p-value | The slope || One number for two shapes.

=== st-seqtest | Peeking at a running test | 5 | sequential testing, peeking, always valid, alpha spending
> If you look every day and stop at the first p below 0.05, you will find "effects" that do not exist.
& bars: look once 5 | look 5 times 13 | look 20 times 24 | look every day 30
~~~
import numpy as np

r = np.random.default_rng(0)
T, n = 3000, 2000
d = r.normal(0, 1, (T, n)).cumsum(1) / np.sqrt(
    np.arange(1, n + 1)
)  # z after each person, no effect at all
for looks in (1, 5, 20):
    at = np.linspace(n / looks, n, looks).astype(int) - 1
    print(looks, "looks: false alarms", (abs(d[:, at]) > 1.96).any(1).mean().round(3))
at = np.linspace(400, n, 5).astype(int) - 1
print(
    "5 looks with the stricter limit 2.41:",
    (abs(d[:, at]) > 2.41).any(1).mean().round(3),
)
~~~
% Flip a coin until heads are ahead, then stop. "Look, the coin prefers heads!"
! "Let it run one more week, it is almost significant" is the same mistake in slow motion.
? How can you look and still be honest? || Plan the looks and use stricter limits (Pocock, O'Brien-Fleming), or use methods made for constant looking: sequential tests, always-valid p-values, e-values.
@ Why does peeking hurt? | Each look is a new chance for luck | It costs time | It changes the data | It does not || Luck needs to win only once.
@ What are you always allowed to stop for? | Clear harm | Boredom | p = 0.049 | A nice chart || Safety first.
@ Five planned looks need | a stricter limit | the same limit | a looser limit | no limit || About 2.41 instead of 1.96.

=== st-delta | The spread of a ratio | 5 | delta method, ratio metric, clicks per view, variance, unit
> A ratio of two sums needs its own error, because above and below both swing.
& flow: people > clicks and views for each > ratio of the sums > error by person, not by view
~~~
import numpy as np

r = np.random.default_rng(0)

def world(n=2000):
    v = r.poisson(np.exp(r.normal(1.5, 0.8, n))) + 1
    p = r.beta(2, 8, n)
    return r.binomial(v, p), v

c, v = world()
R = c.sum() / v.sum()
n = len(c)
naive = np.sqrt(R * (1 - R) / v.sum())
delta = np.sqrt(((c - R * v) ** 2).mean() / n) / v.mean()
true = np.std([(lambda c, v: c.sum() / v.sum())(*world()) for _ in range(500)])
print(f"ratio {R:.3f}  naive {naive:.4f}  delta {delta:.4f}  tried out {true:.4f}")
~~~
% Ten children, a hundred balloons each? No. One child has 900 of them. If it goes home, everything changes.
! Views of the same person are not independent. If you count views as if they were people, your error is far too small.
? What is the delta method in one sentence? || Near the mean every smooth function looks like a line, so the spread of the function is the spread of the input times the slope.
@ What is the unit? | The person | The view | The click | The day || It was assigned by chance.
@ The naive error is | too small | too large | right | zero || It believes in more independent data than there is.
@ Another way to get the error? | Bootstrap over people | More decimals | Count views twice | A t-test on clicks || Draw whole people.

=== st-did | Difference in differences | 5 | did, parallel trends, natural experiment, policy, control group
> Change here minus change there. What happened to both falls out.
& grid: , before, after, change | with advert, 100, 130, 30 | without, 80, 95, 15 | effect, , , ==15==
~~~
import numpy as np

r = np.random.default_rng(0)
n = 400
town = np.repeat([0, 1], n)
base = np.where(town, 100, 80)
b = base + r.normal(0, 10, 2 * n)
a = base + 15 + 15 * town + r.normal(0, 10, 2 * n)
g = lambda x, t: x[town == t].mean()
print(
    "after only:",
    round(g(a, 1) - g(a, 0), 1),
    "  before and after only:",
    round(g(a, 1) - g(b, 1), 1),
)
print("both:", round((g(a, 1) - g(b, 1)) - (g(a, 0) - g(b, 0)), 1))
~~~
% Your plant with the new fertiliser grew 10 cm. The neighbour's without it grew 7 cm. The sun shone on both.
! It works only if both would have gone the same way without the advert. Look at the months before.
? How do you check the parallel lines? || Draw many months before. Did both move alike? Then pretend the advert had come earlier: the method should find nothing there.
@ Shop A 50 to 80, shop B 40 to 60. The effect in A? | 10 | 30 | 20 | 50 || 30 - 20.
@ What does it assume? | Both would have moved alike | Both are equally large | Chance decided | No seasons || Parallel lines.
@ What falls out? | What hits both, such as the season | The advert | All noise | The first month || Common changes.

=== st-dag | Arrows: what causes what | 6 | dag, confounder, collider, mediator, causal graph
> Draw arrows before you choose columns. Some you must include, some you must leave out.
& tree: ice cream and drowning | confounder: heat causes both, include it | mediator: lies on the way, leave it out for the full effect | collider: caused by both, never include it
~~~
import numpy as np

r = np.random.default_rng(0)
n = 50_000
N = lambda: r.normal(size=n)

def coef(y, *xs):
    return np.linalg.lstsq(np.c_[np.ones(n), np.c_[tuple(xs)]], y, rcond=None)[0][
        1
    ].round(2)

heat = N()
ice = heat + N()
drown = heat + N()
print("confounder: without", coef(drown, ice), "with", coef(drown, ice, heat))
sport = N()
fit = sport + N()
joy = fit + N()
print(
    "mediator: full effect",
    coef(joy, sport),
    "with fitness held still",
    coef(joy, sport, fit),
)
talent, looks = N(), N()
star = talent + looks > 1.5
print(
    "collider: all",
    np.corrcoef(talent, looks)[0, 1].round(2),
    "among stars",
    np.corrcoef(talent[star], looks[star])[0, 1].round(2),
)
~~~
% Why are handsome actors bad at acting? They are not. But to become an actor, one of the two is enough.
! "Put all columns in to be safe" is not safe. A collider creates a connection out of nothing.
? Where do the arrows come from? || Not from the data. From knowledge: what comes first in time, what experts say, what was tested. Data can only contradict some drawings.
@ Heat causes ice cream sales and drowning. Heat is a | confounder | collider | mediator | result || A common cause.
@ What happens if you filter on a collider? | A false connection appears | Nothing | The effect is exact | The noise disappears || As with the actors.
@ To get the full effect of sport on joy you leave out | fitness | age | sex | nothing || It lies on the way.

=== st-iv | A push from outside: instruments | 6 | instrumental variable, two stage least squares, compliance, encouragement
> Find something that pushes the cause, but touches the result only through it.
& flow: lottery ticket > goes to the course > earns more
Effect = what the push does to the result, divided by what it does to the cause.
~~~
import numpy as np

r = np.random.default_rng(0)
n = 100_000
will = r.normal(size=n)
ticket = r.integers(0, 2, n)
course = (will + 1.2 * ticket + r.normal(size=n) > 1).astype(float)
pay = 2.0 * course + 1.5 * will + r.normal(size=n)
print(
    "simple comparison:", (pay[course == 1].mean() - pay[course == 0].mean()).round(2)
)
top = pay[ticket == 1].mean() - pay[ticket == 0].mean()
low = course[ticket == 1].mean() - course[ticket == 0].mean()
print(
    "push on pay",
    top.round(2),
    " push on course",
    low.round(2),
    " effect",
    (top / low).round(2),
)
~~~
% You cannot force people to do sport. But you can give half of them a free ticket, by lottery.
! If the push also works another way (the ticket makes people happy), the result is wrong, and the data does not tell you.
? For whom does the result hold? || For those who were moved by the push. Those who would have gone anyway, and those who never go, are not in it.
@ A good instrument | moves the cause and nothing else | is strongly tied to the result directly | is the result | is a cause of all || Only through that one door.
@ Push on result 0.6, push on cause 0.3. The effect? | 2 | 0.18 | 0.9 | 0.3 || 0.6 / 0.3.
@ What is a weak instrument? | It hardly moves the cause | A cheap one | A broken one | One with few letters || Then you divide by nearly zero.

=== st-interfere | When people influence each other | 6 | interference, network effects, spillover, cluster randomization, switchback
> If group A changes what group B experiences, comparing them gives the wrong answer.
& vs: Normal test: each person for itself | Taxi app: more rides for A leave fewer drivers for B
~~~
import numpy as np

r = np.random.default_rng(0)

def day(share):  # 100 drivers; the discount makes people ask 50% more often
    a, b = r.poisson(120 * share * 1.5), r.poisson(120 * (1 - share))
    s = min(1, 100 / (a + b))
    return a * s, b * s

A, B = np.mean([day(0.5) for _ in range(4000)], 0)
print(f"A/B test says: +{A / B - 1:.0%}")
full, none = np.mean([sum(day(1)) for _ in range(4000)]), np.mean(
    [sum(day(0)) for _ in range(4000)]
)
print(f"for the whole city it is: +{full / none - 1:.0%}")
~~~
% Half of the cars get a map that avoids the jam. They win. If all get it, the jam is simply on the other road.
! The larger your group is, the more it touches the others. A tiny test can look great and be worth nothing for all.
? What can you do? || Give chance to whole cities or groups of friends (cluster), or switch the whole city on and off by the hour (switchback). You need more data, but you get the right question.
@ Where is there interference? | Markets, social networks, shared stock | Colour of a button | Separate countries | Old data || They share something.
@ What is a switchback? | All together, on and off by time | Going back a version | Two apps | Half and half || Chance decides about hours.
@ A test says +50%, all together get +3%. Why? | A took from B | A mistake in the code | Too few people | The season || The pie was only cut differently.

=== st-hte | For whom does it work? | 5 | heterogeneous effects, subgroups, interaction, cate
> The average effect can hide that it helps some and harms others.
& bars: all +2 | new customers +9 | old customers -3
~~~
import numpy as np

r = np.random.default_rng(0)
n = 20_000
new = r.random(n) < 0.4
t = r.random(n) < 0.5
y = 50 + t * np.where(new, 9, -3) + r.normal(0, 20, n)
eff = lambda m: (
    y[m & t].mean() - y[m & ~t].mean(),
    1.96 * np.sqrt(y[m & t].var() / (m & t).sum() + y[m & ~t].var() / (m & ~t).sum()),
)
for name, m in (("all", np.ones(n, bool)), ("new", new), ("old", ~new)):
    e, s = eff(m)
    print(f"{name}: {e:+.1f} ± {s:.1f}")
g = r.integers(0, 20, n)
z = [eff(g == k)[0] / eff(g == k)[1] * 1.96 for k in range(20)]
print("20 groups made by luck: largest z minus mean", round(max(z) - np.mean(z), 1))
~~~
% One size of shoes fits "on average". Ask the feet.
! If you look at 20 subgroups, one will shine by luck. Name two or three beforehand, and check the rest in a new test.
? What must you compare? || The two effects with each other, not two p-values. "Significant for women, not significant for men" does not show a difference. Test the interaction.
@ Average effect 0. Can it still matter? | Yes, plus and minus cancel out | No | Only with a large n | Only for one day || Look inside.
@ What is an interaction? | The effect depends on something else | A talk | Two groups | A mistake || For example on new or old.
@ 20 subgroups, one has p = 0.03. You | test it again | publish it | stop the test | delete the others || Probably luck.

=== st-autocorr | Days that resemble each other | 5 | autocorrelation, effective sample size, lag, acf, time series
> If today looks like yesterday, 100 days are not 100 independent facts.
& plot: distance in days; similarity|weather: 0,1 1,0.8 2,0.64 3,0.51 5,0.33 8,0.17|~pure chance: 0,1 1,0 8,0
~~~
import numpy as np

r = np.random.default_rng(0)
n = 400

def ar(p):
    x = np.zeros(n)
    for i in range(1, n):
        x[i] = p * x[i - 1] + r.normal()
    return x

acf = lambda x, k: np.corrcoef(x[:-k], x[k:])[0, 1]
x = ar(0.8)
print("similar to the day before:", [round(float(acf(x, k)), 2) for k in (1, 2, 5, 10)])
m = [ar(0.8) for _ in range(600)]
print(
    "error: naive",
    np.mean([v.std() / n**0.5 for v in m]).round(3),
    " true",
    np.std([v.mean() for v in m]).round(3),
)
print("400 days are worth about", round(n * (1 - 0.8) / (1 + 0.8)))
~~~
% Asking the same friend ten times is not the same as asking ten friends.
! Two series that wander about on their own often look strongly correlated. Compare the changes, not the levels.
? What do you do about it? || Work with weekly means, use errors made for it (Newey-West), or bootstrap whole blocks of days instead of single ones.
@ Autocorrelation at lag 1 compares | each day with the day before | two shops | the first with the last | means || Shifted by one.
@ High autocorrelation makes the naive error | too small | too large | right | zero || It believes in too much data.
@ Two rising curves correlate at 0.95. What does it show? | Perhaps only that both rise | A cause | A law | A mistake || Look at the changes.

=== st-extreme | The largest of many: extreme values | 5 | extreme value, gumbel, maximum, return period, winner's curse
> The more often you try, the larger the largest value, even if nothing has changed.
& plot: tries (log); expected maximum|bell curve: 1,0 10,1.54 100,2.51 1000,3.24 10000,3.85
~~~
import numpy as np

r = np.random.default_rng(0)
for n in (10, 100, 1000):
    print(n, "tries: largest is about", r.normal(size=(2000, n)).max(1).mean().round(2))
years = r.gumbel(100, 20, 50)
a = years.std() * 6**0.5 / np.pi
b = years.mean() - 0.5772 * a
for T in (10, 100):
    print(f"flood once in {T} years: {b - a * np.log(-np.log(1 - 1 / T)):.0f}")
true = r.normal(0, 1, (5000, 20))
seen = true + r.normal(0, 1, (5000, 20))
w = seen.argmax(1)
i = np.arange(5000)
print(
    "winner of 20: seen",
    seen[i, w].mean().round(2),
    " really",
    true[i, w].mean().round(2),
)
~~~
% A class of 30 has one tall child. A country has a giant. The children do not grow because there are more of them.
! The winner of 20 tests looks better than it is. Expect less when you use it.
? What does "flood of the century" mean? || A chance of 1% each year. Not "once, then peace for 99 years". In 30 years the chance to see one is 26%.
@ Why is the best of 20 models too good on paper? | It also had the most luck | It is overtrained by law | It is the last one | It is not || The winner's curse.
@ A 100-year flood in the next 100 years: | 63% | 100% | 1% | 50% || 1 - 0.99 to the power of 100.
@ With more tries the maximum | grows slowly | stays | doubles each time | falls || Without any real change.

=== st-capture | How many fish are in the lake? | 5 | capture recapture, lincoln petersen, population size, coverage
> Mark some, let them go, catch again. The share of marked ones tells you the total.
& flow: mark 50 > let go > catch 40 > 5 are marked > 50 · 40 / 5 = 400
~~~
import random

random.seed(2)
N = 400
res = []
for _ in range(1000):
    marked = set(random.sample(range(N), 50))
    again = random.sample(range(N), 40)
    m = sum(f in marked for f in again)
    res.append(51 * 41 / (m + 1) - 1)
res.sort()
print(
    "on average",
    round(sum(res) / 1000),
    " most between",
    round(res[50]),
    "and",
    round(res[950]),
)
a, b, both = 30, 24, 18  # mistakes found by two readers
print("mistakes in the text, about", a * b // both, " found so far", a + b - both)
~~~
% Two friends look for spelling mistakes. They find almost the same ones? Then hardly any are left.
! It only works if all are equally easy to catch. Shy fish make the lake look too small.
? Where else can it be used? || Counting homeless people, bugs in a program, victims in a war, doubles between two lists. Always two independent looks at the same thing.
@ 20 marked, 30 caught, 6 of them marked. How many? | 100 | 50 | 600 | 26 || 20 · 30 / 6.
@ Two readers find almost only the same mistakes. Then | few are left | many are left | both are lazy | nothing follows || High overlap.
@ What spoils the estimate? | Some are harder to catch | A round lake | Even numbers | Good weather || Not equal chances.

=== st-meta | Putting many studies together | 6 | meta-analysis, forest plot, inverse variance, publication bias, funnel
> Take a weighted mean: exact studies count more. And ask which studies you never saw.
& grid: study, effect, error, weight | A, 0.5, 0.25, 16 | B, 0.2, 0.10, 100 | C, 0.3, 0.20, 25 | ==together==, ==0.25==, 0.08, 141
~~~
import numpy as np

e, s = np.array([0.5, 0.2, 0.3]), np.array([0.25, 0.10, 0.20])
w = 1 / s**2
print("together", (e @ w / w.sum()).round(3), "error", (1 / np.sqrt(w.sum())).round(3))
r = np.random.default_rng(0)
se = r.uniform(0.05, 0.4, 3000)
x = r.normal(0.1, se)
pub = x / se > 1.96
f = lambda m: (x[m] / se[m] ** 2).sum() / (1 / se[m] ** 2).sum()
print(
    "true 0.1; all studies",
    round(f(np.ones(3000, bool)), 2),
    "; only the published ones",
    round(f(pub), 2),
)
print("small published studies say", x[pub & (se > 0.3)].mean().round(2))
~~~
% Ten people estimate the weight of a cow. You listen more to the farmer than to the tourist.
! Boring results stay in the drawer. What is printed is a selection, and it looks too good.
? What does a funnel plot show? || Each study as a point: effect to the right, accuracy upwards. It should look like an upside-down funnel. If one lower corner is empty, small boring studies are missing.
@ What decides the weight? | How exact a study is | How famous | How new | How long || 1 by error squared.
@ What is publication bias? | Boring results are not printed | Mistakes in print | A long wait | Too many authors || The drawer is full.
@ Error 0.1 or 0.2: the first one counts | 4 times as much | twice as much | the same | half || 1 / 0.01 against 1 / 0.04.

=== st-decision | Deciding with numbers | 5 | decision theory, expected utility, cost, value of information, loss
> Multiply each result by its chance, add up, take the best. Then ask what more knowledge would be worth.
& grid: , rain 30%, sun 70%, expected | umbrella, 5, 6, 5.7 | no umbrella, -10, 10, 4
~~~
import numpy as np

p = np.array([0.3, 0.7])
v = {"umbrella": [5, 6], "none": [-10, 10]}
e = {k: round(float(p @ x), 2) for k, x in v.items()}
print(e, "-> take", max(e, key=e.get))
perfect = p @ np.max(list(v.values()), 0)
print("a perfect forecast would be worth", round(float(perfect - max(e.values())), 2))
print(
    "limit: take it if rain is above",
    next(
        q / 100
        for q in range(101)
        if q / 100 * 5 + (1 - q / 100) * 6 > q / 100 * -10 + (1 - q / 100) * 10
    ),
)
cost_miss, cost_alarm = 500, 20
print("alarm from a probability of", round(cost_alarm / (cost_alarm + cost_miss), 3))
~~~
% A lottery ticket: expected value minus 50 cents. An insurance: also minus. You buy one for fun, the other to sleep well. Both can be right.
! The expected value ignores ruin. A bet that wins on average but can cost you your house is not a good bet.
? What is the value of information? || How much better you would decide if you knew more. If a study costs more than that, do not do it, just decide.
@ 30% chance to win 100, otherwise lose 20. Expected? | 16 | 30 | 80 | -20 || 30 - 14.
@ A test cannot change your decision. What is it worth? | Nothing | A lot | Its price | It depends || Then save the money.
@ Missing a fire costs much more than a false alarm. The limit should be | low | high | 0.5 | 1 || Ring early.

=== st-taylor | Taylor: every curve is a line, up close | 5 | taylor, approximation, linearise, second order
> Near a point you can replace a function by its value, its slope and its bend.
& plot: x; y|e to the x: -1,0.37 0,1 1,2.72 1.5,4.48|~line: -1,0 0,1 1.5,2.5|~with bend: -1,0.5 0,1 1,2.5 1.5,3.6
f(x) ≈ f(a) + slope · step + half of the bend · step².
~~~
import math

for h in (1, 0.1, 0.01):
    print(
        h,
        "line off by",
        f"{abs(math.exp(h) - (1 + h)):.1e}",
        " with bend",
        f"{abs(math.exp(h) - (1 + h + h * h / 2)):.1e}",
    )
f = lambda x: x**4 - 3 * x
d = lambda x: 4 * x**3 - 3
dd = lambda x: 12 * x * x
x = 2
for i in range(4):
    x -= d(x) / dd(x)
    print("Newton step", i + 1, round(x, 5))
~~~
% The earth is a ball, but your garden is flat. Up close, flat is good enough.
! Far from the point the replacement is nonsense. That is why gradient descent takes small steps.
? Where is it hidden in machine learning? || Gradient descent uses the line. XGBoost and Newton use the bend, too. The delta method uses the line for errors.
@ What does the first order use? | Value and slope | Only the value | The bend | The area || A straight line.
@ Step 10 times smaller: the error of the line becomes | 100 times smaller | 10 times smaller | the same | larger || It goes with the square.
@ Why small steps in training? | The line is only true nearby | To save power | For rounding | By law || Then trust it.

=== st-hessian | Bowls and saddles: the Hessian | 5 | hessian, curvature, saddle point, eigenvalue, conditioning
> The Hessian holds the bend in every direction. Its eigenvalues tell you: bowl, hill or saddle.
& grid: eigenvalues ; shape | all plus ; bowl: a minimum | all minus ; hill: a maximum | mixed ; saddle
~~~
import numpy as np

def hess(f, x, h=1e-4):
    n = len(x)
    I = np.eye(n) * h
    return np.array(
        [
            [
                (
                    f(x + I[i] + I[j])
                    - f(x + I[i] - I[j])
                    - f(x - I[i] + I[j])
                    + f(x - I[i] - I[j])
                )
                / (4 * h * h)
                for j in range(n)
            ]
            for i in range(n)
        ]
    )

for name, f in {
    "bowl": lambda x: x[0] ** 2 + 3 * x[1] ** 2,
    "saddle": lambda x: x[0] ** 2 - x[1] ** 2,
    "valley": lambda x: 50 * x[0] ** 2 + 0.5 * x[1] ** 2,
}.items():
    e = np.linalg.eigvalsh(hess(f, np.zeros(2)))
    print(
        name, e.round(2), "steepest by flattest", (abs(e).max() / abs(e).min()).round(1)
    )
x = np.array([1.0, 1])
lr = 0.018
for i in range(50):
    x -= lr * np.array([100 * x[0], x[1]])
print("valley after 50 steps:", x.round(3))
~~~
% A mountain pass: along the road it is the highest point, across it the lowest.
! A slope of zero does not mean you are at the bottom. It could be a saddle.
? Why is a long narrow valley so slow? || The steep direction only allows small steps, and with these you creep along the flat one. Adam and momentum were invented for this.
@ Eigenvalues 3 and -1 mean | a saddle | a minimum | a maximum | a line || Up one way, down the other.
@ What does a high ratio of steepest to flattest do? | Slow training | Quick training | A better minimum | Nothing || A narrow valley.
@ How large is the Hessian for a million weights? | a million times a million | a million | 2 | 1000 || That is why one avoids it.

=== st-jacobian | Jacobians and changing variables | 6 | jacobian, change of variables, determinant, density, flow
> The Jacobian is the slope for functions with several inputs and outputs. Its determinant says how much space is stretched.
& flow: small square > function > stretched square, area times |det J|
If space is stretched, the density gets thinner by the same factor.
~~~
import numpy as np

r = np.random.default_rng(0)
A = np.array([[2.0, 1], [0, 1.5]])
p = r.random((200_000, 2)) @ A.T
print(
    "area grows by",
    np.linalg.det(A).round(3),
    " share in a box of area 0.25:",
    ((p[:, 0] > 1) & (p[:, 0] < 1.5) & (p[:, 1] > 0.5) & (p[:, 1] < 1)).mean().round(3),
    "=",
    round(0.25 / 3, 3),
)

def J(f, x, h=1e-6):
    return np.array([(f(x + h * e) - f(x - h * e)) / (2 * h) for e in np.eye(len(x))]).T

polar = lambda p: np.array([p[0] * np.cos(p[1]), p[0] * np.sin(p[1])])
print("polar at radius 3:", np.linalg.det(J(polar, np.array([3.0, 0.7]))).round(3))
z = r.normal(size=200_000)
x = np.exp(z)
print(
    "density of e^z at 2:",
    ((x > 1.95) & (x < 2.05)).mean().round(3) / 0.1,
    "formula",
    (np.exp(-np.log(2) ** 2 / 2) / np.sqrt(2 * np.pi) / 2).round(3),
)
~~~
% Dough with raisins: roll it out to double the size, and the raisins lie half as close.
! If you change the variable and forget the factor, your probabilities no longer add up to 1.
? Where do you meet it today? || In normalising flows and flow matching, in the reparameterisation trick, and in backpropagation, which is nothing but Jacobians times vectors.
@ The determinant is 4. What happens to the density? | It is divided by 4 | Times 4 | Plus 4 | Nothing || More room for the same mass.
@ A function from 3 to 2 numbers has a Jacobian of | 2 rows, 3 columns | 3 rows, 2 columns | 1 number | 6 rows || Outputs down, inputs across.
@ Determinant 0 means | space is squashed flat | nothing moves | it doubles | it turns || There is no way back.

=== st-lagrange | The best under a condition: Lagrange | 5 | lagrange multiplier, constraint, kkt, dual, shadow price
> At the best allowed point, the slope of the goal and the slope of the fence point the same way.
& plot: width; height|fence, 2w + 2h = 20: 1,9 9,1|~area 25 touches: 3.5,7.14 5,5 7.14,3.5|dots best: 5,5
~~~
import numpy as np
from scipy.optimize import minimize

r = minimize(
    lambda x: -x[0] * x[1],
    [1, 2],
    constraints={"type": "eq", "fun": lambda x: 2 * x[0] + 2 * x[1] - 20},
)
print("best field", r.x.round(3), "area", -r.fun.round(3))
best = lambda f: (f / 4) ** 2
print(
    "one more metre of fence brings", round(best(21) - best(20), 2), " lambda =", 5 / 2
)
a = np.array([0.9, 0.6, 0.2])
lo, hi = -5, 5
for _ in range(60):
    t = (lo + hi) / 2
    lo, hi = (t, hi) if np.maximum(a - t, 0).sum() > 1 else (lo, t)
print("closest shares that add up to 1:", np.maximum(a - t, 0).round(2))
~~~
% A dog on a leash wants to get to the sausage. In the end the leash is tight and points straight at the sausage.
! If the condition is not tight (the leash hangs loose), it has no effect, and its multiplier is 0.
? What does lambda mean? || The price of the condition: how much the best value improves if you loosen it a little. In business this is called the shadow price.
@ Lambda is 2.5. One more metre of fence brings about | 2.5 more area | 2.5 metres | nothing | 25 || The shadow price.
@ A condition that is not tight has lambda | 0 | 1 | infinite | -1 || It does not matter.
@ Which rectangle has the largest area for a given fence? | The square | The long one | The flat one | All the same || 5 by 5.

=== st-fisher | Fisher information: how sharp is the peak? | 5 | fisher information, cramer rao, likelihood, curvature, standard error
> A sharp peak of the likelihood means the data knows exactly. A flat one means it hardly knows.
& plot: rate; log-likelihood|n = 100: 0.2,-6 0.25,-1.4 0.3,0 0.35,-1.2 0.4,-4.5|n = 10: 0.2,-0.6 0.3,0 0.4,-0.45
~~~
import numpy as np

def ll(p, k, n):
    return k * np.log(p) + (n - k) * np.log(1 - p)

for n in (10, 100, 1000):
    k = 0.3 * n
    h = 1e-4
    bend = -(ll(0.3 + h, k, n) - 2 * ll(0.3, k, n) + ll(0.3 - h, k, n)) / h**2
    print(
        n,
        "bend",
        round(bend),
        " error 1/root(bend)",
        round(bend**-0.5, 4),
        " known formula",
        round((0.3 * 0.7 / n) ** 0.5, 4),
    )
r = np.random.default_rng(0)
x = r.normal(0, 1, (20_000, 25))
print(
    "mean",
    x.mean(1).std().round(3),
    " median",
    np.median(x, 1).std().round(3),
    " best possible",
    1 / 5,
)
~~~
% Finding the top of a mountain in the dark. On a needle you know exactly where you are. On a plateau you do not.
! The best possible limit holds only if the model is right. With outliers the "worse" median wins.
? What is the Cramér-Rao bound? || No fair estimate can wobble less than 1 by the root of the information. It tells you when you can stop looking for a better formula.
@ Four times the data gives a bend of | 4 times | 2 times | the same | half || The error is then halved.
@ A flat peak means | a large uncertainty | a small one | a mistake | a zero || Many values fit equally well.
@ Error = 1 by root of | the bend | the height | n only | the mean || Sharp is sure.

=== st-bounds | Guarantees without a bell: Hoeffding | 6 | hoeffding, chebyshev, concentration, bound, guarantee
> Even without knowing the distribution, you can say how far off a mean can be at most, with high certainty.
& grid: tool ; needs ; promise | Markov ; only plus values ; weak | Chebyshev ; the variance ; better | Hoeffding ; limits a and b ; strong
~~~
import numpy as np
from math import log, sqrt, exp, ceil

n, e = 1000, 0.05
print(
    "Hoeffding: off by more than 0.05 at most",
    round(2 * exp(-2 * n * e * e), 4),
    " Chebyshev",
    round(0.25 / (n * e * e), 3),
)
r = np.random.default_rng(0)
print("really", (abs(r.binomial(n, 0.5, 200_000) / n - 0.5) >= e).mean().round(4))

def need(e, d, models=1):
    return ceil(log(2 * models / d) / (2 * e * e))

print(
    "tests needed for ±2%, sure to 95%:",
    need(0.02, 0.05),
    " and to choose among 1000 models:",
    need(0.02, 0.05, 1000),
)
~~~
% A shop promises: "at most 20 minutes". Usually it is 5. But the promise holds even on a bad day.
! Such limits are careful. In reality it is mostly better, so do not use them as an estimate.
? Why do 1000 models need only twice the data? || Because the number of models goes in only by its logarithm. This is the heart of learning theory: many ideas are allowed, if there is enough data.
@ What does Hoeffding need? | Values between two limits | A bell curve | The variance | Large n only || For example 0 and 1.
@ Error limit half as large needs | 4 times the data | twice | the same | half || e is squared.
@ From 1 to 1000 models the need grows | like the logarithm | 1000 times | not at all | by the square || That is good news.

=== st-mutual | Mutual information: any kind of connection | 5 | mutual information, dependence, nonlinear, entropy, feature
> How many bits do you save when guessing y, if you know x? Zero only if they are really independent.
& venn: x alone | y alone | mutual information
~~~
import numpy as np
from sklearn.feature_selection import mutual_info_regression as mi

r = np.random.default_rng(0)
n = 3000
x = r.uniform(-1, 1, n)
for name, y in {
    "line": x + r.normal(0, 0.2, n),
    "U-shape": x**2 + r.normal(0, 0.05, n),
    "nothing": r.normal(size=n),
}.items():
    print(
        f"{name:<8} correlation {np.corrcoef(x, y)[0, 1]:5.2f}   mutual information {mi(x[:, None], y, random_state=0)[0]:.2f}"
    )
p = np.array([[0.4, 0.1], [0.1, 0.4]])
q = p.sum(1, keepdims=True) * p.sum(0)
print("by hand:", (p * np.log2(p / q)).sum().round(3), "bits")
~~~
% Twenty questions. How many questions do you save if somebody whispers the colour to you?
! Estimated from data it is a little above 0 even for pure chance. Shuffle y and compare.
? Why is it not always used instead of correlation? || It has no direction (up or down), is harder to estimate, needs more data, and "0.7 nats" tells most people nothing. Great for a search, less so for a report.
@ Mutual information 0 means | independent | r = 0 | equal | opposite || Really no connection.
@ What does it find that correlation misses? | A U-shape | A line | The mean | An outlier || Any kind of pattern.
@ How do you see if a small value is luck? | Shuffle y and compare | Round it | Square it | Take the log || Shuffled there is no connection.

=== st-walk | Random walks | 5 | random walk, brownian, drift, gambler's ruin, square root
> After n steps by chance you are typically root of n away, not n.
& plot: steps; distance|typical distance: 0,0 25,5 100,10 225,15 400,20|~straight on: 0,0 30,30
~~~
import numpy as np

r = np.random.default_rng(0)
w = r.choice([-1, 1], (5000, 400)).cumsum(1)
print("after 100 and 400 steps:", w[:, 99].std().round(1), w[:, -1].std().round(1))
lead = (w > 0).mean(1)
print(
    "ahead almost all the time (over 90% or under 10%):",
    ((lead > 0.9) | (lead < 0.1)).mean().round(2),
)

def ruin(p, start=10, goal=20):
    q = (1 - p) / p
    return (1 - q**start) / (1 - q**goal) if p != 0.5 else start / goal

print(
    "reach 20 before 0, from 10:",
    ruin(0.5),
    " with 49%:",
    round(ruin(0.49), 2),
    " from 100 to 200 with 49%:",
    round(ruin(0.49, 100, 200), 3),
)
~~~
% A drunk man at a lamp post. After an hour he is still near it, though he has walked far.
! Long leads are normal, even for a fair coin. A line that stays up for months proves nothing.
? Why do small disadvantages destroy you? || 49% feels like fair. But over many steps the drift grows like n, the luck only like root n. The bank always has more steps than you.
@ After 100 fair steps you are typically | 10 away | 100 away | 50 away | 0 away || The root.
@ For double the distance you need | 4 times as many steps | twice as many | the same | 8 times as many || Square.
@ The best forecast for tomorrow in a pure random walk is | today's value | the mean | zero | yesterday's change || It has no memory of a direction.

=== st-queue | Why queues explode | 6 | queueing, utilisation, little's law, m/m/1, waiting time
> The closer you get to full, the longer you wait, and near 100% it goes through the roof.
& plot: how busy in %; waiting time|wait: 10,0.11 50,1 70,2.3 80,4 90,9 95,19
For the simplest queue: waiting = busy / (1 - busy) times the length of one job.
~~~
import numpy as np

r = np.random.default_rng(0)
n = 200_000
for rho in (0.5, 0.8, 0.95):
    come, need = r.exponential(1, n).cumsum(), r.exponential(rho, n)
    free = w = 0
    for c, s in zip(come, need):
        st = max(c, free)
        w += st - c
        free = st + s
    print(
        f"{rho:.0%} busy: waits {w / n / rho:5.1f} jobs   formula {rho / (1 - rho):.1f}"
    )
print("Little: 120 guests an hour, each stays 0.5 hours ->", 120 * 0.5, "in the room")
~~~
% The motorway at 80% flows. At 95% somebody touches the brake, and everything stands still.
! A team that is planned to 100% is not efficient. It is a traffic jam.
? What helps besides more counters? || Even arrivals, jobs of similar size, one queue for all counters instead of one for each, and the short ones first. Variation is what costs time.
@ From 80% to 90% busy the wait | more than doubles | grows by 10% | stays | halves || 4 to 9.
@ Little's law: how many are inside? | Arrivals per time · time inside | Arrivals + time | Time by arrivals | Root of arrivals || It always holds.
@ One queue for three counters is | better than three queues | worse | the same | forbidden || No counter is idle while somebody waits.

=== st-varred | Fewer simulations, same accuracy | 5 | variance reduction, importance sampling, antithetic, control variate
> Do not sample more, sample smarter: go where it matters and correct with weights.
& vs: Plain: a million tries, 3 hits | Importance: go to the rare area, weight each hit
~~~
import numpy as np
from math import erfc, sqrt

r = np.random.default_rng(0)
n = 100_000
print("true chance of z > 4:", f"{erfc(4 / sqrt(2)) / 2:.3e}")
print("plain:     ", f"{(r.normal(size=n) > 4).mean():.3e}")
x = r.normal(4, 1, n)
w = np.exp(-(x**2) / 2 + (x - 4) ** 2 / 2)
print("importance:", f"{((x > 4) * w).mean():.3e}")
u = r.random(1000)
f = np.exp
one = [f(r.random(1000)).mean() for _ in range(500)]
anti = [((f(u) + f(1 - u)) / 2).mean() for u in r.random((500, 500))]
print(
    "wobble plain", np.std(one).round(4), " with opposite pairs", np.std(anti).round(4)
)
~~~
% You look for a rare flower. You do not walk through the whole country, you go to the mountain, and remember afterwards that you did.
! If you go to the wrong place, a few giant weights decide everything. Look at the largest weight.
? What is a control variate? || You also measure something whose true mean you know. If it came out too high by chance, your result probably did, too, so you correct it. CUPED in A/B tests is the same trick.
@ What corrects importance sampling? | Weights | More samples | Rounding | Sorting || True density by used density.
@ When is it worth it? | Rare events | Fair coins | Small sums | Always || Plain sampling sees nothing there.
@ Pairs u and 1 - u help because | their errors cancel out | they are quicker | they are random | they are equal || One high, one low.

=== st-copula | Joining shapes: copulas | 5 | copula, dependence, tail dependence, marginal, joint
> Separate two questions: what does each one look like alone, and how do they move together?
& flow: each value > its place from 0 to 1 > how do the places go together? > back with any shape
~~~
import numpy as np
from scipy import stats

r = np.random.default_rng(0)
n = 200_000
rho = 0.7
z = r.multivariate_normal([0, 0], [[1, rho], [rho, 1]], n)
chi = r.chisquare(3, n)[:, None]
g = stats.norm.cdf(z)
t = stats.t.cdf(z / np.sqrt(chi / 3), 3)
wait, cost = stats.expon.ppf(g[:, 0], scale=5), stats.lognorm.ppf(
    g[:, 1], 0.8, scale=100
)
print(
    "rank correlation stays:",
    stats.spearmanr(g).statistic.round(2),
    stats.spearmanr(wait, cost).statistic.round(2),
)
both = lambda u: ((u > 0.99).all(1).mean() / 0.01).round(2)
print("if one is in its worst 1%, the other is too: normal", both(g), " t", both(t))
~~~
% Two dancers. Their clothes are one thing, how they move together is another.
! The normal copula says that disasters hardly ever come together. In 2008 many banks believed it.
? What is tail dependence? || Whether things fall together when it gets really bad. In quiet times shares move apart, in a crash all go down. A single correlation number cannot say this.
@ What does a copula describe? | How places move together | Each shape alone | The mean | The time || Without the single shapes.
@ How do you get to places from 0 to 1? | With the cumulative curve | By dividing by the maximum | By rounding | By sorting only || The share that lies below.
@ Which one has more joint disasters? | The t copula | The normal copula | Both none | Independent || Fat ends together.

=== st-bayesab | A/B tests the Bayesian way | 6 | bayesian ab test, posterior, probability of being best, expected loss
> Instead of "p = 0.04" you say: "B is better with 96%, and if I am wrong, I lose very little."
& bars: B is better 96 | A is better 4
~~~
import numpy as np

r = np.random.default_rng(0)

def ab(xa, na, xb, nb, a=20, b=180):
    A, B = r.beta(a + xa, b + na - xa, 200_000), r.beta(a + xb, b + nb - xb, 200_000)
    return f"B better {(B > A).mean():.0%}, loss if B {np.maximum(A - B, 0).mean() * 1e4:.1f} per 10,000, lift {np.percentile(B / A - 1, [5, 95]).round(2)}"

print(ab(100, 1000, 131, 1010))
print(ab(10, 100, 13, 101))
arms = r.beta([31, 38, 35], [271, 264, 267], (100_000, 3)).argmax(1)
print("best of three:", (np.bincount(arms) / 1e5).round(2))
~~~
% "Will the new bakery be better?" "Nine out of ten, and if not, it is only a roll."
! The prior matters with little data. Write down where it comes from, and show what happens with another one.
? May you peek all the time here? || The statement "96%" stays honest given the prior. But if you stop at every good moment, you will still be wrong more often than you think when most ideas are worthless. A sceptical prior helps.
@ What can you say directly? | The chance that B is better | The p-value | The truth | The cause || That is what everyone wants to know.
@ What is the expected loss? | What it costs on average if you choose B and are wrong | The price of the test | The p-value | The time || Small loss: decide.
@ With much data the prior | hardly matters | decides | must be zero | disappears by law || The data drowns it.

=== st-ot | How far apart are two distributions? | 5 | wasserstein, optimal transport, earth mover, kl divergence, distance
> Optimal transport asks: how much earth must be carried how far to turn one pile into the other?
& vs: KL: compares heights; endless if they do not overlap | Transport: measures the way; always sensible
~~~
import numpy as np
from scipy.stats import wasserstein_distance as wd
from scipy.optimize import linear_sum_assignment as lsa

r = np.random.default_rng(0)
a = r.normal(0, 1, 5000)
for d in (0, 1, 5):
    print(
        "shifted by",
        d,
        " transport",
        wd(a, r.normal(d, 1, 5000)).round(2),
        " KL",
        d * d / 2,
    )
print(
    "sorted and compared:",
    np.abs(np.sort(a) - np.sort(a * 2)).mean().round(2),
    wd(a, a * 2).round(2),
)
x, y = r.random((5, 2)), r.random((5, 2))
c = np.linalg.norm(x[:, None] - y, axis=2)
i, j = lsa(c)
print(
    "who goes where:",
    j.tolist(),
    "cost",
    c[i, j].sum().round(2),
    " in order",
    c[i, i].sum().round(2),
)
~~~
% Moving sand from one heap to another with a shovel. Cost = amount times distance.
! In many dimensions it is expensive and needs a lot of data. One uses approximations (Sinkhorn, sliced).
? Why did it help GANs? || If two piles do not touch, KL gives no direction. Transport says: "you are 5 metres away, come this way". That gives a useful slope.
@ In one dimension you can | sort both and compare | only guess | use the mean | use the maximum || First with first, last with last.
@ Everything is shifted by 3. The transport distance is | 3 | 9 | 0 | 4.5 || Every grain by 3.
@ What does KL do without overlap? | It becomes endless | 0 | 1 | It measures the way || Then it says nothing about how far.

=== st-fourier | Every signal is a sum of waves | 5 | fourier, frequency, spectrum, period, fft
> Take a signal apart into waves, and you see its hidden rhythms.
& bars: 7 days 62 | 3.5 days 9 | 30 days 21 | other 8
~~~
import numpy as np

r = np.random.default_rng(0)
n = 420
t = np.arange(n)
x = (
    100
    + 10 * np.sin(2 * np.pi * t / 7)
    + 5 * np.sin(2 * np.pi * t / 30)
    + r.normal(0, 6, n)
)
F = np.fft.rfft(x - x.mean())
f = np.fft.rfftfreq(n)
p = abs(F) ** 2
for i in np.argsort(-p)[:2]:
    print(f"rhythm of {1 / f[i]:.1f} days, size {2 * abs(F[i]) / n:.1f}")
G = np.where(abs(F) > 400, F, 0)
y = np.fft.irfft(G, n) + x.mean()
clean = x - x
print(
    "waves kept:", (G != 0).sum(), "of", len(F), " noise left:", (x - y).std().round(1)
)
s = np.sin(2 * np.pi * 0.9 * np.arange(10))
print(
    "too few samples look slow:",
    np.allclose(s, -np.sin(2 * np.pi * 0.1 * np.arange(10))),
)
~~~
% White light through a glass prism: suddenly you see red, yellow, green, blue.
! If you measure too rarely, a quick wave looks like a slow one. You need more than two points per swing.
? Where is it used in machine learning? || For seasons in forecasts, for sound, for quick convolutions, and in position codes for transformers, which are nothing but waves of different lengths.
@ A peak at 1/7 per day means | a weekly rhythm | 7 a day | a monthly rhythm | noise || One swing in seven days.
@ What happens if you sample too rarely? | Wrong slow waves appear | Nothing | The wave gets louder | It stops || Like wheels in films that turn backwards.
@ Keep only the large waves. What do you get? | A smoother signal | More noise | The derivative | The mean || The noise is spread over all others.

=== st-game | When others decide, too: game theory | 6 | nash equilibrium, prisoner's dilemma, game theory, mixed strategy
> The best choice depends on what the others do. A Nash equilibrium is where nobody wants to change alone.
& grid: , she is quiet, she talks | he is quiet, 1 / 1, 10 / 0 | he talks, 0 / 10, ==5 / 5==
~~~
import numpy as np

A = np.array(
    [[-1, -10], [0, -5]]
)  # years in prison, for him; the game is the same for her
print(
    "nash:",
    [
        (i, j)
        for i in range(2)
        for j in range(2)
        if A[i, j] == A[:, j].max() and A[j, i] == A[:, i].max()
    ],
    "(1 = talk)",
)
R = np.array([[0, -1, 1], [1, 0, -1], [-1, 1, 0]])
p = np.array([0.5, 0.3, 0.2])
print("against a rock lover:", (R @ p).round(2), "-> paper")
c = np.array([1.0, 0, 0])
for _ in range(20_000):
    c[np.argmax(R @ c)] += 1  # always the best answer to all moves so far
print("fictitious play ends near", (c / c.sum()).round(2))
~~~
% Everybody stands up at the concert to see better. Now all are standing, and nobody sees better.
! The equilibrium does not have to be good for anybody. It is only stable.
? Where does it meet machine learning? || GANs are a game between two networks, auctions decide which advert you see, and models that learn from each other by self-play look for such a point.
@ What is a Nash equilibrium? | Nobody gains by changing alone | The best for all | A draw | The first move || Stable, not fair.
@ Best strategy for rock, paper, scissors? | Each a third, by chance | Always rock | Copy the other | Paper on Mondays || Then nobody can use you.
@ Why do both talk in the dilemma? | It is better for each one, whatever the other does | They like it | They agreed | By mistake || And together it is worse.

=== st-outcomes | What can happen? Counting cases | 6 | sample space, outcomes, events, equally likely, dice
> Write down all cases that can happen. Then count the ones you want.
& grid: +, 1, 2, 3 | 1, 2, 3, ==4== | 2, 3, ==4==, 5 | 3, ==4==, 5, 6
If all cases are equally likely, the chance is: wanted cases divided by all cases.
~~~
from itertools import product

two = list(product(range(1, 7), repeat=2))
print(len(two), "cases")
for s in (2, 7, 12):
    hit = [c for c in two if sum(c) == s]
    print("sum", s, len(hit), "of 36 =", round(len(hit) / 36, 3))
kids = list(product("GB", repeat=2))
some = [k for k in kids if "G" in k]
print("two children, at least one girl:", some, "both girls:", round(1 / len(some), 2))
~~~
% A wardrobe: 3 shirts and 2 trousers lie on the bed. You see all 6 ways and point at the ones you like.
! The sums 2 to 12 are not equally likely. There is one way to throw 12 and six ways to throw 7.
? What if there are too many cases to write down? || Count with rules (times for "and then"), or let the computer try it out many times. Both should give the same.
@ How many cases have two dice? | 36 | 12 | 11 | 6 || 6 · 6.
@ The chance for a sum of 7 is | 1/6 | 1/11 | 1/12 | 7/36 || 6 of 36.
@ When may you divide wanted by all? | If all cases are equally likely | Always | Never | With dice only || Otherwise you need the weights.

=== st-cdf | The cumulative curve | 6 | cdf, cumulative distribution, ecdf, quantile, inverse sampling
> The cumulative curve says for each value: how much lies below it? It climbs from 0 to 1.
& plot: minutes; share finished|finished: 0,0 10,0.1 20,0.35 30,0.62 40,0.8 60,0.94 90,1
Read upwards: "35% took less than 20 minutes." Read sideways: "half were done after 26 minutes."
~~~
import numpy as np

r = np.random.default_rng(0)
t = np.sort(r.gamma(4, 7, 500))
F = np.arange(1, 501) / 500
print("below 20:", F[t <= 20].max(), " half after", t[np.searchsorted(F, 0.5)].round(1))
print("between 20 and 40:", round(float(F[t <= 40].max() - F[t <= 20].max()), 3))
u = r.random(100_000)
wait = -5 * np.log(1 - u)
print("made from uniform numbers: mean", wait.mean().round(2))
~~~
% A marathon: at each moment you count how many have reached the finish. The count never goes down.
! Where the curve is steep, many values lie. A flat part is a gap, not a high value.
? What is so nice about it? || You need no bins, you can read off every percentile, and two groups can be compared in one picture. And turned around, it makes random numbers of any shape from plain ones.
@ The curve at 30 shows 0.62. What does it say? | 62% are at or below 30 | 30% are below 62 | 62 values | The mean is 30 || How much lies below.
@ How do you find the median? | Go to 0.5 and read sideways | At the steepest place | At the end | In the middle of the axis || Half lie below.
@ Can it go down? | Never | At outliers | At night | If values are negative || More to the right means at least as many.

=== tx-meanlies | Nobody has the average number of legs | 3 | mean, typical value, skew
> Most people have more legs than the average. The mean is a balance point, not a typical person.
& bars: 2 legs 999 | 1 leg 1
Imagine 999 people with 2 legs and one person with 1 leg. The mean is 1.999. So 999 of 1,000 people have more than the mean. This is not a trick but how a mean works: it uses the size of every value. The median is the person in the middle of the row, and here it is 2. The most common value, the mode, is 2 as well. For things that are lopsided, such as income, show the median. And show the mean only if the total matters.
% A seesaw: the balance point can be where nobody sits.
! "The average customer is 38, has 1.7 children and lives in Kansas." Nobody is like that.
? When is the mean right? || When the total counts: money, load, energy. Mean times number is the total.
@ Why do most people have more legs than average? | A few have fewer and pull the mean below 2 | Counting errors | Some have three | It is not true || 1.999 is below 2.
@ One billionaire enters a room of 50 teachers. What hardly changes? | The median income | The mean income | The total | The largest value || The person in the middle is still a teacher.
=== tx-geo | Average growth: the geometric mean | 3 | geometric mean, compound growth, returns
> Plus 50 percent and then minus 50 percent is not zero. You have 75 left. Growth is multiplied.
& flow: 100 > x 1.5 = 150 > x 0.5 = 75
~~~
import math

g = [1.5, 0.5]
print(
    "arithmetic mean:",
    sum(g) / 2,
    " true yearly factor:",
    round(math.prod(g) ** (1 / 2), 3),
)
print("100 becomes", 100 * math.prod(g))
~~~
First the money grows from 100 to 150. Then it loses half of 150, which is 75, and not half of 100. Multiply the factors: 1.5 times 0.5 is 0.75. The yearly factor is the root of 0.75, about 0.866. Two years with minus 13.4 percent give exactly the same end. So ask for the factor per year: end divided by start, and then the root for the number of years. For ten years it is the tenth root.
% Two gears: their effects multiply.
! Averaging returns by adding. The advert says "on average 0 percent", your money is a quarter less.
? What is the harmonic mean for? || For speeds. 60 km there at 60 and back at 30 gives 40 on average, not 45.
@ +100 percent, then -50 percent. What remains of 100? | 100 | 150 | 50 | 125 || 200, and half of it.
@ 100 becomes 400 in two years. What is the average yearly factor? | 2 | 4 | 1.5 | 200 || The root of 4 is 2: from 100 to 200 to 400.
=== tx-trimmed | Throw out the best and the worst mark: trimmed mean | 3 | trimmed mean, robust, jury
> Cut the lowest and highest 10 percent and average the rest. One crazy value then has no power.
& cells: *1* 7 7 8 8 9 *10* | cut the ends, average the middle: 7.8
~~~
from scipy.stats import trim_mean
x = [7, 8, 7, 9, 8, 7, 8, 9, 8, 400]
print("mean", sum(x) / len(x), " trimmed", trim_mean(x, .1))
~~~
The ten values are 7, 7, 7, 8, 8, 8, 8, 9, 9 and 400. With the share 0.1, one value is cut at each end, so 7 and 400 go. The other eight add up to 64, and 64 divided by 8 is 8.0. The plain mean is 47.1, a number that no value comes near. Note that the cut is made at both ends, even if only one end looks strange. Otherwise you would push the result in one direction.
% Figure skating: the highest and lowest mark do not count.
! Trimming until the result is nice. Fix the share before you look.
? Trimmed mean or median? || The median is a trimmed mean that cuts nearly all. In between, you use more of the data.
@ What is the gain? | Single crazy values lose their power | It is larger | It needs no data | It is always exact || The middle remains.
@ 20 values, trimmed by 0.1. How many values are left? | 16 | 18 | 19 | 10 || Two are cut at each end.
=== tx-cv | Is a spread of 5 much? The coefficient of variation | 3 | coefficient of variation, relative spread
> Divide the spread by the mean. 5 grams of 10 is wild, 5 of 1,000 is precise.
& grid: thing ; mean ; spread ; share | pill ; 10 g ; 5 ; 50 percent | parcel ; 1,000 g ; 5 ; 0.5 percent
~~~
import numpy as np

mice, cows = np.array([18, 22, 20, 25]), np.array([680, 720, 700, 750])
for n, x in (("mice", mice), ("cows", cows)):
    print(
        n,
        "spread",
        x.std(ddof=1).round(1),
        " share",
        (x.std(ddof=1) / x.mean()).round(2),
    )
~~~
The cows differ by 30 kg and the mice by only 3 grams. That sounds as if cows differ more. Compared with their weight it is the other way round: the mice vary by 14 percent and the cows by 4. The unit disappears in the division, so you can compare grams with kilograms or dollars with minutes. If the mean is near zero, the result explodes and says nothing. So use it only for amounts that are always positive.
% One minute late for a train or for a holiday.
! Using it for temperatures in Celsius. The zero is not a true zero there.
? What does it tell the buyer in a shop? || How hard a product is to plan. Above 1, the demand is chaotic.
@ Mean 50, spread 10. Value? | 0.2 | 5 | 500 | 40 || 10 / 50.
@ Why can you compare mice and cows with it? | The unit cancels out | Both are animals | The spread is equal | It uses the median || Grams divided by grams is a plain number.
=== tx-zeros | The curve with too many zeros | 3 | zero inflation, two processes, count data
> If most customers buy nothing, two questions are mixed: do they buy at all, and if yes, how much?
& bars: 0 items 70 | 1 item 15 | 2 items 9 | 3 or more 6
Say 70 of 100 visitors buy nothing and 30 buy 2 items on average. The mean is 0.6 items. A model that predicts 0.6 for everybody is wrong for every single person. With two steps you first ask how likely a purchase is, 0.30, and then how much is bought, 2. Multiplied, you get 0.6 again, but now you know where it comes from. An advert may change the first number, and a larger basket the second.
% A pond without fish, or a bad day for fishing.
! Fitting one bell over it. The mean of 0.6 describes nobody.
? How do I model it? || First a yes or no model, then a second one only for those with more than zero.
@ Two kinds of zeros are? | Never buys, and did not buy this time | Small and large | Right and wrong | Old and new || The pond and the day.
@ 20 percent buy, and buyers spend 50 on average. What is the mean per visitor? | 10 | 50 | 20 | 70 || 0.20 times 50.
=== tx-bayesodds | Bayes in your head: odds | 4 | odds, likelihood ratio, Bayes factor
> New odds = old odds x strength of the evidence. That is all of Bayes in one multiplication.
& flow: old odds 1 to 99 > test is 9 times as likely for the ill > 9 to 99 > about 8 percent
~~~
def update(p, ratio):
    o = p / (1 - p) * ratio
    return o / (1 + o)

p = 0.01
for i in range(3):
    p = update(p, 9)
    print("after positive test", i + 1, round(p, 2))
~~~
In a group of 100, one person is ill, so the odds are 1 to 99. The test is positive 9 times as often for ill people as for healthy ones. Multiply only the left side: 9 to 99. That is 9 of 108, about 8 percent. A second, independent positive test gives 81 to 99, which is 45 percent, and a third one 729 to 99, which is 88. To turn odds of a to b into a chance, divide a by a plus b.
% A detective: each clue makes the suspicion so many times stronger.
! Multiplying clues that say the same thing. Two witnesses who talked to each other are one.
? What is the strength of a clue? || How likely it is if the suspicion is true, divided by how likely it is if not.
@ Odds 1 to 4, evidence strength 8. New odds? | 2 to 1 | 1 to 32 | 9 to 4 | 8 to 1 || 1 x 8 to 4.
@ The odds are 3 to 2. What chance is that? | 60 percent | 66 percent | 150 percent | 40 percent || 3 of 3 plus 2.
=== tx-prosecutor | "One in a million, so he did it" | 4 | prosecutor's fallacy, conditional probability
> The chance of the match if innocent is not the chance of innocence if matched. In a town of 10 million, ten people match.
& vs: Match if innocent ; 1 in a million | Innocent if match ; 9 of 10
In a town of 10 million, a match by chance happens to 1 in a million, so to about ten innocent people. The guilty one matches too. That makes 11 people with a match, and without any other clue each of them is as likely as the others. So the chance of guilt is 1 in 11 and not 999,999 in a million. Other clues change this quickly. If only 100 people were in the building, a chance match is very unlikely, and the same test becomes strong.
% "Every dog has four legs" does not mean that everything with four legs is a dog.
! Turning a condition around. It happens in courts, in medicine and in every newspaper.
? How do I check it? || Count heads: how many in the town would match by chance? Then the guilty one is one of them.
@ 10 million people, match chance 1 in a million, no other clue. Chance that he is the one? | About 1 in 11 | Nearly 100 percent | 1 in a million | 50 percent || Ten chance matches and the true one.
@ Only 100 people could have done it. How does the same match look now? | Much stronger | Weaker | The same | Useless || Among 100 people, a chance match of 1 in a million hardly ever happens.
=== tx-regmean | The curse of the cover: back to the middle | 3 | regression to the mean, luck, selection
> Whoever was extremely good had skill and luck. Next time the skill stays, the luck does not.
& flow: choose the best > part of it was luck > measure again > closer to the middle
~~~
import numpy as np

r = np.random.default_rng(1)
skill = r.normal(0, 1, 10_000)
a = skill + r.normal(0, 1, 10_000)
b = skill + r.normal(0, 1, 10_000)
top = a > np.quantile(a, 0.99)
print(
    "best 1 percent, first:", a[top].mean().round(2), " again:", b[top].mean().round(2)
)
~~~
Each person has a true skill, and each measurement adds luck. The best 1 percent of the first round had 3.79 on average. In the second round the same people had 1.87. Nobody changed. In this example skill and luck are equally strong, so about half of the lead is lost. It works from below too: the worst ones get better by themselves. That is why "the worst shops improved after our training" proves nothing without a second group.
% After the best meal of your life, the next one is a little less good.
! "I shouted at them, and they got better." After a very bad day, nearly every day is better.
? How do I tell a true effect? || With a second group that was just as bad and was not shouted at.
@ Why do the best fall back? | Part of their result was luck | They get lazy | They are ill | The test changes || Luck does not repeat.
@ The worst 10 shops get a training and improve. What would you compare with? | Equally bad shops without training | The best shops | Last year's weather | Nothing || They would have improved a little anyway.
=== tx-gambler | Red has come five times: now black? | 3 | gambler's fallacy, independence
> The wheel has no memory. After five reds, black is as likely as ever.
& vs: What we feel ; now it must be black | What is true ; still the same chance
~~~
import random
random.seed(1)
x = [random.random() < .5 for _ in range(200_000)]
after = [x[i] for i in range(5, len(x)) if all(x[i - 5:i])]
print("heads after five heads:", round(sum(after) / len(after), 3))
~~~
The program throws a fair coin 200,000 times and looks only at throws that come after five heads in a row. Heads comes in 49.6 percent of them, so half, apart from chance. Why does the share still move towards a half in the long run? Suppose you begin with five heads. After 1,000 more throws, about 500 are heads, so 505 of 1,005, which is 50.2 percent. The five have not been paid back. They have become unimportant.
% A coin does not keep a diary.
! Raising the bet after each loss. The loss grows quicker than your purse.
? But does it not even out? || Over many throws the share comes near to half. Not by making up for it, but by drowning the old ones.
@ Chance of heads after ten heads with a fair coin? | One half | Nearly zero | Nearly one | One tenth || It has no memory.
@ You start with 5 heads. After 1,000 more throws, what is expected? | About 505 heads | Exactly 500 | 495, to make up for it | 1,005 || The five stay, and half of the new ones are added.
=== tx-birthday2 | How soon do two numbers collide? | 3 | birthday problem, collisions, hash
> With N possible values, a double is likely after about 1.2 times the root of N. With 365 days: 23 people.
& grid: values ; double likely after | 365 ; 23 | 1 million ; 1,180 | 4 billion ; 77,000
~~~
import math

for n in (365, 10**6, 2**32):
    print(f"{n:>11,}: {math.ceil(math.sqrt(2 * n * math.log(2))):,}")
~~~
23 people make 253 pairs, and each pair has a chance of 1 in 365. So a common birthday is more likely than not. The number of pairs grows with the square of the people, and that is why the root appears in the rule. For ids, choose the number of possible values so large that the root is still far beyond your needs. A UUID has about 5 times 10 to the power of 36 values. You would need more than 10 to the power of 18 of them before a double is likely.
% In a class of 30, two have the same birthday. Every year again.
! Using short random codes for orders. With 1 million codes the first double comes after about 1,200 orders.
? Why so soon? || You do not compare with one value, but each with each. 23 people make 253 pairs.
@ How many pairs have 23 people? | 253 | 23 | 46 | 529 || 23 x 22 / 2.
@ You need 1 million codes without a double. Are 1 billion possible codes enough? | No, many doubles are nearly sure | Yes, that is 1,000 times more | Yes, always | Only with letters || The root of a billion is about 32,000, far below a million.
=== tx-coupon | How many packets until the album is full? | 3 | coupon collector, expected value
> For n pictures you need about n times (ln n + 0.6) packets. The last picture costs the most.
& bars: first half of the album 35 | next quarter 35 | last tenth 115 | last picture 50
~~~
n = 50
print(
    "for all:",
    round(sum(n / k for k in range(1, n + 1))),
    " for the last one alone:",
    n,
)
print("for the first 45:", round(sum(n / k for k in range(6, n + 1))))
~~~
At the start nearly every picture is new. When 45 of 50 are there, only 5 are missing, and a packet with one picture helps in 1 of 10 cases. For the very last one it is 1 in 50, so 50 packets on average. Add up 50/50, 50/49 and so on down to 50/1, and you get 225. The first 45 take 111 and the last five take 114. So the last tenth costs as much as all the rest.
% A sticker album. The striker is there seven times, the goalkeeper never.
! Planning a survey "until all kinds have come". The rare ones take for ever.
? What helps? || Swapping. With friends the last pictures cost only a fraction.
@ How many packets does the last of 50 pictures take on average? | 50 | 1 | 2 | 225 || A chance of 1 in 50 each time.
@ Why are the last few so expensive? | Most packets bring something you already have | The price rises | They are not printed | The album is thick || The chance of a new one becomes tiny.
=== tx-secretary | When do you stop looking? The 37 percent rule | 3 | optimal stopping, secretary problem
> Look at the first 37 percent only to learn. Then take the first one who is better than all of them.
& flow: 100 flats > look at 37, take none > take the next one that beats them all
~~~
import random

random.seed(0)

def win(skip, n=100):
    x = random.sample(range(n), n)
    best = max(x[:skip], default=-1)
    return next((v for v in x[skip:] if v > best), x[-1]) == n - 1

for s in (5, 37, 80):
    print(s, round(sum(win(s) for _ in range(6000)) / 6000, 2))
~~~
The program plays 6,000 rounds with 100 flats each. If you look at only 5 before you decide, you take one too early and get the best in 16 percent of cases. With 80, the best one has mostly passed already. With 37 you get the very best in about 37 of 100 rounds. The other rounds hurt: if the best one was among the first 37, you end up with the very last flat. The number is 1 divided by e, and e is 2.718.
% Mushroom picking on a path without turning back.
! Using it when you may come back later. Then simply look at all and take the best.
? And if a good one is enough? || Then stop much earlier. The rule is only for "the very best or nothing".
@ What do you do with the first 37? | Look and learn | Take the best of them | Skip without looking | Choose by chance || They set the level.
@ What happens if the best flat was among the first 37? | You end with the last one | You get it anyway | You begin again | You get the second best || Nobody after it is better, so you never say yes.
=== tx-inspection | Why does the bus always take so long? The waiting paradox | 4 | inspection paradox, length bias
> If buses come every 10 minutes on average but irregularly, you wait more than 5. You more often arrive in a long gap.
& cells: 1 *19* 1 *19* 1 *19* | mean gap 10, but you nearly always land in a 19
~~~
import numpy as np

r = np.random.default_rng(0)
gap = r.exponential(10, 200_000)
t = np.cumsum(gap)
me = r.uniform(0, t[-1], 100_000)
print(
    "mean gap",
    gap.mean().round(1),
    " my wait",
    (t[np.searchsorted(t, me)] - me).mean().round(1),
)
~~~
Buses with gaps of 1 and 19 minutes have a mean gap of 10. But 19 of every 20 minutes lie inside a long gap. So you nearly always arrive in a long one and wait 9.5 minutes on average. In the code the gaps are random, and there the wait is as long as the mean gap itself. If the buses came exactly every 10 minutes, you would wait 5. So a bus company can shorten your wait without one more bus, only by being regular.
% Throwing a dart at a wall with small and large pictures: you hit the large ones.
! Asking people in full trains how full trains are. Most sit in the full ones.
? Where else? || Class sizes asked from pupils, long illnesses found in a check, your friends who have more friends than you.
@ Why do you land in long gaps? | They take up more time | You are unlucky | Buses hide | Clocks go wrong || More time, more hits.
@ Buses come exactly every 10 minutes. How long do you wait on average? | 5 minutes | 10 | 0 | 20 || All gaps are equal, and you arrive somewhere in the middle.
=== tx-power2 | A test that could never find anything | 3 | statistical power, underpowered
> Power is the chance to find an effect that is really there. With 20 people you overlook most small effects.
& bars: 20 people 9 | 100 people 29 | 400 people 81
~~~
import numpy as np
from scipy.stats import ttest_ind

r = np.random.default_rng(0)
for n in (20, 100, 400):
    print(
        n,
        np.mean(
            [
                ttest_ind(r.normal(0.2, 1, n), r.normal(0, 1, n)).pvalue < 0.05
                for _ in range(800)
            ]
        ).round(2),
    )
~~~
The true effect is 0.2 of a spread, which is small but real. Each line plays the test 800 times. With 20 people per group, only about 1 test in 10 finds it. With 100 it is about 3 in 10, and with 400 about 8 in 10. So if a study with 20 people finds nothing, that says nearly nothing. A rule of thumb for 80 percent power: 16 divided by the squared effect. Here 16 divided by 0.04 gives 400 per group.
% Looking for a small coin with a candle.
! "No significant difference, so both are the same." You only had a candle.
? How much is enough? || Usual is 80 percent. Calculate it before, with the smallest effect that would matter to you.
@ Power 30 percent. The effect is real. How often do you miss it? | In 70 percent of cases | 30 percent | Never | 5 percent || The rest.
@ The effect is 0.4 of a spread. How many people per group, by the rule of thumb? | 100 | 400 | 40 | 16 || 16 divided by 0.16.
=== tx-winner | The winner always disappoints: winner's curse | 3 | winner's curse, effect inflation
> Effects that are found in small studies are too large on average. Only the lucky large ones cross the line.
& flow: true effect 2 percent > small tests swing > only those above 5 are celebrated > afterwards it is 2 again
~~~
import numpy as np
r = np.random.default_rng(0)
seen = r.normal(2, 3, 100_000)
print("true 2, average of the significant ones:", seen[seen > 1.96 * 3].mean().round(1))
~~~
The true effect is 2, and the test has a noise of 3. Only results above 5.9 count as significant. Those have an average of 7.3, more than three times the truth. The others, near the truth, are thrown away as "not significant". So the smaller the test, the more a found effect exaggerates. This explains why famous small studies often become weaker when others repeat them, and why the promised growth does not show up in the yearly numbers.
% At an auction the winner is the one who overestimated the most.
! Promising the boss the plus 9 percent from the test. Promise less.
? How do I correct it? || Repeat the test, or pull the estimate towards zero, more strongly the smaller the test was.
@ Why are found effects too large? | Only lucky large ones pass the limit | People lie | Computers round up | Small tests are cheaper || Selection by size.
@ How do you make the exaggeration smaller? | Run larger tests | Use a stricter limit only | Report only winners | Test more ideas at once || With less noise, results near the truth can also pass.
=== tx-equivalence | Proving that two things are equal | 3 | equivalence test, TOST, non-inferiority
> "Not different" is no proof of "equal". Fix a margin first, then show that the whole range lies inside it.
& vs: Range -8 to +9 ; you know nothing | Range -0.5 to +0.7, margin 1 ; practically equal
Look at the two ranges. From -8 to +9 means the new page could be much worse or much better. You simply do not know. From -0.5 to +0.7 means any difference is tiny. Both tests say "not significant", and they mean opposite things. So fix the margin first, for example 1 percent. If the whole range lies between -1 and +1, you may call them equal in practice. If you only care that the new one is not worse, one side is enough.
% "I saw no mouse" and "I looked into every corner, there is no mouse".
! Celebrating p = 0.6 as proof of equality.
? Who chooses the margin? || Those who know what matters, before the test. For a page that saves money: at most 1 percent worse.
@ When are two versions "equal enough"? | The whole range lies inside the margin | p is above 0.05 | The means are the same | The groups are small || The range decides.
@ A small, cheap model shall replace a large one. What do you want to show? | It is at most a little worse | It is significantly better | p is above 0.05 | Both are identical || Fix the loss you can accept, and show that the range stays above it.
=== tx-confounder | Ice cream makes sharks bite | 3 | confounder, common cause, correlation
> Two things rise together because a third one drives both: the summer.
& tree: Summer > more ice cream ; Summer > more swimmers > more shark bites
On hot days people buy more ice cream and more people swim. Both numbers rise, but banning ice cream would not save anybody. If you look only at days with 30 degrees, the link disappears. That is what "adjusting for the weather" means. The hard part is a common cause that you did not measure. You cannot adjust for it, and you may not even think of it. In an experiment, chance divides the people, so all causes, known and unknown, are spread evenly.
% Two clocks strike together. Neither makes the other strike.
! Putting every column into the model "to be safe". Some columns, such as results of the effect, make it worse.
? How do I get rid of it? || Compare within groups with the same third thing: only hot days with hot days. Best of all is chance: a true experiment.
@ What is a confounder? | A common cause of both | A typing error | A result of both | An outlier || It stands behind them.
@ Why does drawing groups by chance help so much? | Also unknown causes are spread evenly | It is cheaper | It needs no people | It removes the effect || Nothing but chance decides who is in which group.
=== tx-collider | Why are handsome men unkind? Colliders | 3 | collider, selection bias, Berkson
> If you only look at people who passed a gate, two independent things suddenly seem to be opposites.
& flow: handsome or kind > you date only if at least one is true > among your dates: handsome means less kind
~~~
import numpy as np

r = np.random.default_rng(0)
a, b = r.normal(size=(2, 50_000))
gate = a + b > 1
print(
    "all:",
    np.corrcoef(a, b)[0, 1].round(2),
    " after the gate:",
    np.corrcoef(a[gate], b[gate])[0, 1].round(2),
)
~~~
In all people, a and b have nothing to do with each other. The gate lets in those whose sum is above 1. Whoever comes in with a low a must have a high b. So among the guests, the correlation is -0.61. It is not a mistake in the numbers, it is made by the way the people were chosen. In your data the choosing has often happened before you see the table: only patients in a hospital, only hired people, only customers who wrote a review.
% A club for tall or rich people. Inside, the small ones are rich.
! Controlling for something that is a result of both. You build the gate yourself.
? Where is the gate in data? || Hospital patients, hired people, published studies, products that survived.
@ Among admitted students, sport and marks are opposites. Why? | Each one of them opened the door | Sport makes stupid | A mistake | Chance only || Who had neither is not there.
@ Your data only has people who were hired. What may look wrong there? | Links between the skills that led to hiring | The number of columns | The dates | Nothing || The door was opened by one skill or the other.
=== tx-mediator | How does it work? The step in between | 3 | mediator, direct effect, indirect effect
> Training > more steps > better sleep. If you hold the steps fixed, you delete the effect you are looking for.
& flow: training > more steps (in between) > better sleep
Suppose training leads to 3,000 more steps, and the steps lead to better sleep. If you compare only people with equal steps, you compare people for whom the training did not do its work. The effect seems to vanish. So first measure the whole effect without adjusting. If you then want to know how much of it runs through the steps, that is a second question, called mediation, and it needs stronger assumptions. Draw the arrows on paper before you choose the columns.
% If you hold the domino in the middle, the last one does not fall.
! Adjusting for everything that is measured. What lies on the way must stay free.
? How do I tell it from a confounder? || By time. A confounder comes before both, a mediator lies between.
@ The way is: medicine > lower pressure > fewer strokes. Adjust for pressure? | No, it is the way | Yes, always | Only for men | Yes, twice || It would hide the effect.
@ Common cause or step in between: which one do you adjust for? | The common cause | The step in between | Both | None || The step is part of the effect you want to measure.
=== tx-matching | Find a twin: matching | 3 | matching, propensity score, observational study
> For each person with the treatment look for one without it who is as similar as possible. Then compare the pairs.
& flow: treated person, 45, smoker > twin: untreated, 46, smoker > difference > average over pairs
~~~
import numpy as np

r = np.random.default_rng(0)
age = r.uniform(20, 80, 4000)
t = r.random(4000) < age / 100
y = 50 - 0.5 * age + 5 * t + r.normal(0, 2, 4000)
print("simple:", (y[t].mean() - y[~t].mean()).round(1))
twin = [np.abs(age[~t] - a).argmin() for a in age[t]]
print("with twins:", (y[t] - y[~t][twin]).mean().round(1), " truth 5")
~~~
Older people get the treatment more often, and older people have lower values anyway. So the simple comparison gives -0.7, as if the treatment did harm. The code looks for each treated person's untreated twin with nearly the same age. Now the difference is 5.1, close to the true 5. After matching, always check that both groups really look alike: same mean age, same share of smokers. And be careful where no twin exists. For an age that only treated people have, you can say nothing.
% Comparing the runner with her sister, not with the grandfather.
! Forgetting what nobody has measured. Twins on paper can be very different in life.
? What is a propensity score? || The chance to get the treatment, calculated from all columns. One number instead of twenty to compare.
@ What can matching not repair? | Differences that were not measured | Different ages | Different group sizes | Smokers || Only what is in the table.
@ What do you check after matching? | That both groups look alike in the columns | That p is small | That all rows are used | That the twins are related || Only then is the comparison fair.
=== tx-rdd | Just above and just below the line | 3 | regression discontinuity, cutoff, causal
> Whoever has 60 points gets a scholarship, 59 does not. Around the line both are nearly the same people. Compare them.
& plot: points; later income | below: 50,20 55,22 59,23.6 | above: 60,29 65,31 70,33
Somebody with 59 points and somebody with 60 differ by one lucky answer. So chance has nearly made an experiment for you. You fit one line below the limit and one above, and look at the jump exactly at 60. Here it goes from about 24 to 29. Two checks are important. Count the people just below and just above: if there are far more at 60, somebody pushed the points. And look at age or income before: these must not jump.
% Two neighbours, one on this side of the border, one on the other.
! Looking far away from the line. 90 and 20 points are different people.
? When does it fail? || When people can choose their side, for example by asking for one more point.
@ What is compared? | People just above and just below | The best and the worst | All with all | Before and after || There chance decides.
@ There are 500 people with 60 points and only 50 with 59. What do you suspect? | Points were pushed over the line | A typing error | The line is at 59 | Nothing || Then the people on both sides are no longer alike.
=== tx-synthetic | A country made of other countries: synthetic control | 3 | synthetic control, comparative case study
> There is only one Texas. Mix other states so that the mixture followed Texas before the law. After it, the gap is the effect.
& plot: year; value | Texas: 1,5 2,6 3,7 4,10 5,12 | mixture: 1,5 2,6 3,7 4,8 5,9
~~~
import numpy as np
from scipy.optimize import nnls

r = np.random.default_rng(0)
o = np.cumsum(r.normal(1, 0.5, (12, 5)), 0)
me = o @ [0.6, 0.4, 0, 0, 0]
me[8:] += 3
w = nnls(o[:8], me[:8])[0]
print("weights", w.round(1), " effect", (me[8:] - o[8:] @ w).mean().round(1))
~~~
The code builds one state out of others and lets the computer find the recipe. It uses only the first eight years, before the event, and finds 0.6 of the first and 0.4 of the second. After the event the state lies 3 above its mixture, which is exactly what was put in. In real life the fit is never that perfect. So people repeat the calculation for each of the other states. If yours has the largest gap of 20 states, that would happen by chance in 1 of 20 cases.
% A double for a film star: put together from several people.
! A mixture that did not fit before the event. Then the gap afterwards says nothing.
? How sure can one be? || Do the same with states where nothing happened. If the gap there is as large, it was noise.
@ What must hold before the event? | Both lines run together | Both are zero | They cross | They are far apart || Otherwise no comparison.
@ Which years are used to find the recipe? | Only those before the event | All years | Only those after it | The best ones || The mixture must not know what happened afterwards.
=== tx-switchback | Testing when all share one road: switchback | 3 | switchback test, interference, marketplace
> With taxis, groups disturb each other. So the whole city gets A for an hour, then B, then A, by chance.
& cells: *A* B B *A* B *A* | each hour the whole city has one version
Imagine a new rule sends drivers to customers more quickly. If only half of the drivers get it, they snatch the customers from the others. The new group looks great and the old one terrible, although in total nothing was won. With switchback, all drivers have the same rule at the same time. You compare hours, not people. So your number of units is small: two weeks with blocks of two hours give 168 blocks. Mix them so that each version gets mornings and evenings.
% Two radio stations on one frequency: they must take turns.
! Splitting drivers into two groups. Group A takes the customers away from group B, and both numbers are wrong.
? What is the weak point? || What A did at five is still felt at six. Leave out the first minutes after each change.
@ When do you need it? | When people influence each other | With few colours | Always | Never on weekends || Shared drivers, shared stock.
@ Two weeks, blocks of two hours. How many units do you compare? | 168 | 14 | 336 | 2 || 12 blocks per day times 14 days.
=== tx-sequential | May I look every day? Yes, with the right limits | 3 | sequential testing, alpha spending, always valid
> Looking daily and stopping at p < 0.05 finds nonsense in 20 to 30 percent of cases. Sequential tests raise the bar for early looks.
& bars: one look 5 | 5 looks 14 | 20 looks 25
~~~
import numpy as np

r = np.random.default_rng(0)

def wrong(looks, z, runs=4000):
    x = r.normal(size=(runs, 1000)).cumsum(1)
    n = np.linspace(1000 / looks, 1000, looks).astype(int)
    return (np.abs(x[:, n - 1] / np.sqrt(n)) > z).any(1).mean().round(2)

print(
    "1 look",
    wrong(1, 1.96),
    " 20 looks",
    wrong(20, 1.96),
    " 20 looks, higher bar",
    wrong(20, 2.95),
)
~~~
There is no effect at all in the example. With one look, 5 percent of the tests give a false alarm, as promised. With 20 looks and the same limit it is 24 percent. With a higher limit of 2.95 instead of 1.96, it is 2 percent, even below 5, so this limit is a little too strict. Better methods, such as O'Brien-Fleming, are very strict at the first look and almost normal at the last one. Fix the plan for the looks before you start.
% Tasting the soup is allowed. Serving it at the first "hm, nice" is not.
! Stopping as soon as the line is green.
? What does it cost? || A little more time at the end. In exchange you may stop early when something is clearly bad.
@ Why is daily looking dangerous? | Each look is another chance for luck | Data gets tired | It costs money | The server slows down || Many tickets, one prize.
@ What must be fixed before the test starts? | How often you look and which limit counts | The winner | The colour of the button | The names of the users || Otherwise you can always find a lucky moment.
=== tx-cupedsimple | Less noise with yesterday's data: CUPED | 3 | CUPED, variance reduction, covariate
> If you know how much somebody bought before the test, take that out. The same test then needs fewer people.
& flow: result > minus what was to be expected from before > less noise > smaller range
~~~
import numpy as np

r = np.random.default_rng(0)
before = r.normal(100, 20, 5000)
after = before + r.normal(0, 8, 5000)
theta = np.cov(before, after)[0, 1] / before.var(ddof=1)
print(
    "spread",
    after.std().round(1),
    " after CUPED",
    (after - theta * (before - before.mean())).std().round(1),
)
~~~
People differ a lot: one always spends 50, another 150. That difference is noise for your test, and you know it from before. The code finds how strongly before and after move together, theta, and subtracts that part. The spread falls from 21.6 to 8.0. The range of the result becomes about 2.7 times narrower, as if you had seven times as many people. The average effect stays the same, because the past cannot depend on the group. New users without a past gain nothing.
% Weighing a cat on your arm and taking off your own weight.
! Using data from during the test. Then you take out a part of the effect.
? How much does it help? || With a correlation of 0.7 you need half as many people.
@ Which data may be used? | Only from before the start | From during the test | From after it | Any || It cannot know the group.
@ For whom does it not help? | New users without a history | Regular customers | Large groups | Old browsers || There is nothing to subtract.
=== tx-logodds | Odds, log odds, and what "twice the odds" means | 3 | odds ratio, logistic, risk
> Odds 2 to 1 means 67 percent. "Twice the odds" is not "twice the chance", except when the thing is rare.
& grid: chance ; odds ; doubled odds as chance | 1 percent ; 0.01 ; 2 percent | 50 ; 1 ; 67 | 90 ; 9 ; 95
~~~
for p in (0.01, 0.5, 0.9):
    o = 2 * p / (1 - p)
    print(p, "->", round(o / (1 + o), 3))
~~~
Odds of 1 to 99 doubled are 2 to 99, which is a chance of 2 percent. So for rare things "odds" and "chance" almost agree. With a chance of 50 percent the odds are 1 to 1. Doubled, they are 2 to 1, and that is 67 percent, not 100. In logistic regression, a coefficient of 0.7 means that the odds are multiplied by e to the power of 0.7, which is about 2. So to explain it to people, turn it back into two chances: "from 50 to 67 percent".
% Betting offices speak in odds, doctors in percent.
! A headline "risk doubled" from an odds ratio of 2, when the thing happens to every second person.
? Why does logistic regression use log odds? || They run from minus to plus without end, so a straight line fits.
@ Odds are 3 to 1. What chance is that? | 75 percent | 33 | 30 | 25 || 3 of 4.
@ Chance 50 percent, odds ratio 2. What is the new chance? | 67 percent | 100 percent | 52 percent | 25 percent || Odds of 2 to 1 are two of three.
=== tx-absrel | "Risk halved!" From what to what? | 3 | absolute risk, relative risk, NNT
> From 2 in 10,000 to 1 in 10,000 is "minus 50 percent" and also "one person in 10,000". Say both.
& vs: Relative ; minus 50 percent | Absolute ; 1 fewer per 10,000 ; 10,000 people must be treated for it
~~~
old, new = 2 / 10_000, 1 / 10_000
print(
    "relative",
    (new - old) / old,
    " absolute",
    round(old - new, 5),
    " needed to treat",
    round(1 / (old - new)),
)
~~~
Both sentences describe the same medicine. "Halved" sounds large, because it compares 1 with 2. "One fewer in 10,000" sounds small, because it counts people. The number needed to treat puts it into one figure: 1 divided by the absolute difference. Here 10,000 people must take it so that one is helped. If the risk falls from 20 to 10 in 100, it is also halved, but only 10 people must be treated. So a relative number without a starting point says nearly nothing.
% Half price! On a pen.
! Reading the benefit relative and the side effects absolute. That is an old trick of leaflets.
? Which question do I ask? || "Out of how many?" It is the best question in every talk about risk.
@ From 4 in 1,000 to 3 in 1,000. How many must be treated for one? | 1,000 | 25 | 4 | 3 || One fewer per 1,000.
@ Risk falls from 20 in 100 to 10 in 100. How many must be treated for one? | 10 | 50 | 100 | 2 || The difference is 0.10, and 1 divided by 0.10 is 10.
=== tx-sens | A test is good. Is the result right? | 3 | sensitivity, specificity, predictive value
> Sensitivity: how many ill people are found. Predictive value: how many alarms are right. The second depends on how rare the illness is.
& grid: ; ill 10 ; healthy 990 | test positive ; 9 ; 50 | test negative ; 1 ; 940
Take 1,000 people, and 10 are ill. The test finds 9 of them, so its sensitivity is 90 percent. Of the 990 healthy people, 50 also get an alarm, about 5 percent. Now look at the alarms: 9 are right and 50 are wrong. So a person with an alarm is ill with a chance of only 15 percent. If 500 of the 1,000 were ill, the same test would be right in about 95 percent of its alarms. The test is the same, only the group changed.
% A metal detector at the beach: it beeps well, and mostly for bottle caps.
! "The test is 95 percent exact, so I am 95 percent ill."
? What does a second test do? || It works in a group where the illness is no longer rare. So its alarm says much more.
@ 9 true and 50 false alarms. How many alarms are right? | 15 percent | 90 percent | 95 percent | 50 percent || 9 of 59.
@ The same test is used in a group with many ill people. What happens to the value of an alarm? | It rises | It falls | It stays the same | It becomes 5 percent || There are more true alarms and fewer false ones.
=== tx-likert | Is the average of "agree" and "disagree" allowed? | 4 | Likert scale, ordinal data, top box
> From "good" to "very good" need not be as far as from "bad" to "medium". Show the shares, not only the mean.
& bars: very bad 10 | bad 5 | medium 10 | good 45 | very good 30
The numbers 1 to 5 are only names for an order. Whether the step from 4 to 5 is as large as from 1 to 2, nobody knows. In the picture, 75 percent chose good or very good, and 15 percent bad or very bad. Both numbers can be explained in one sentence, and 3.8 cannot. If you compare two groups, draw the five shares as one bar per group. To test for a difference, take a method for ranks, such as Mann-Whitney.
% Places in a race: between first and second may lie a second or an hour.
! "Mean 3.8, up from 3.7." Did all move a little, or did a few angry ones leave?
? What is a good short number? || Top box: the share who chose the best or the two best answers.
@ What does a mean of 3 hide? | Whether all say 3 or half 1 and half 5 | The number of questions | The language | Nothing || Two different worlds.
@ The answers are 10, 5, 10, 45 and 30 percent from very bad to very good. What is the top-two share? | 75 percent | 30 percent | 45 percent | 3.8 || 45 plus 30.
=== tx-nps | Would you recommend us? What the NPS tells | 3 | NPS, survey metric, noise
> Share of 9 and 10 minus share of 0 to 6. It is easy to say and jumps strongly with few answers.
& cells: 0 1 2 3 4 5 6 *7* *8* 9 10 | minus the left, plus the right, 7 and 8 do not count
~~~
import numpy as np

r = np.random.default_rng(0)

def nps(n):
    x = r.choice([1, 0, -1], n, p=[0.4, 0.3, 0.3])
    return 100 * x.mean()

for n in (50, 1000):
    print(
        n,
        "answers: from",
        round(np.quantile([nps(n) for _ in range(2000)], 0.05)),
        "to",
        round(np.quantile([nps(n) for _ in range(2000)], 0.95)),
    )
~~~
In the example 40 percent say 9 or 10, and 30 percent say 0 to 6, so the true score is 10. With 50 answers, 9 of 10 surveys land between -10 and 30. So the score can go from "bad" to "great" without any change in the shop. With 1,000 answers the range is 6 to 14. Note also that a person who moves from 6 to 7 changes the score, while one who moves from 0 to 6 does not, although that step is much larger.
% A thermometer with very thick lines.
! Praising a team for 3 points more with 60 answers.
? What is more useful? || The sentence people write next to it.
@ 40 percent say 9 or 10, 30 percent 0 to 6. NPS? | 10 | 70 | 40 | 30 || 40 minus 30.
@ Somebody changes from 0 to 6. What happens to the NPS? | Nothing | It rises by 6 | It rises a little | It falls || Both answers count as minus.
=== tx-stratified | Drawing fairly from every group | 3 | stratified sampling, proportion, allocation
> Instead of drawing blindly from all, draw a fixed part from each group. Small groups then cannot be missed.
& tree: 1,000 people > 900 city: draw 90 ; 1,000 people > 100 village: draw 10
Of 1,000 people, 900 live in the city and 100 in the village. A blind sample of 100 has about 10 villagers, but by chance it could be 5 or 16. If you draw 90 and 10, the shares are exactly right. For a model it works the same way: «train_test_split(X, y, stratify=y)» keeps the share of the rare class equal in both parts. If you draw more villagers on purpose, because you want to say something about them, give them a smaller weight in the total.
% Tasting each layer of the cake, not only the top.
! Drawing equally many from each group and then taking a plain mean. The village then counts too much.
? Is it also more exact? || Yes, if people within a group are similar.
@ Why divide into groups first? | So that small ones are surely in it | To need more people | To hide something | To make it blind || Chance could leave them out.
@ Only 2 percent of the rows are fraud. Which option keeps that share in both parts? | stratify=y | shuffle=False | test_size=0.02 | random_state=2 || It draws the same share from each class.
=== tx-cluster | 100 pupils are not 100 opinions: clusters | 3 | cluster sampling, design effect, intraclass correlation
> Pupils of one class are alike. 4 classes with 25 pupils tell you less than 100 pupils from all over the country.
& bars: 100 single people 100 | 4 classes of 25, somewhat alike 29
~~~
def worth(n, size, rho):
    return n / (1 + (size - 1) * rho)

for rho in (0, 0.1, 0.5):
    print("alike", rho, "-> 100 pupils are worth", round(worth(100, 25, rho)))
~~~
The formula divides by 1 plus (size of the group minus 1) times the likeness. With 25 pupils and a likeness of 0.1 that is 3.4, so 100 pupils count like 29. A likeness of 0.1 is common for school classes: same teacher, same lessons. So it is better to ask 5 pupils in 20 classes than 25 pupils in 4 classes. For a test, the rule is simple: if you draw classes by chance, you must also calculate with classes.
% Asking one family of ten what they think of the mother's cooking.
! Calculating as if all rows were independent. The range is then far too narrow.
? What do I do? || Compare averages of classes, or use a model that knows the classes.
@ What makes people in a cluster worth less? | They are alike | They are young | They are many | They are far away || They repeat each other.
@ You can ask 100 pupils. Which plan tells you most? | 5 pupils in each of 20 classes | 25 pupils in 4 classes | 100 pupils in 1 school | 50 in 2 classes || Many small groups repeat each other less.
=== tx-errorprop | Where do small errors go? Adding uncertainty | 3 | error propagation, quadrature
> Independent errors do not add up fully. They add like the sides of a triangle: 3 and 4 give 5.
& flow: error 3 and error 4 > squares: 9 + 16 > root: 5
~~~
import numpy as np
r = np.random.default_rng(0)
a, b = r.normal(100, 3, 200_000), r.normal(50, 4, 200_000)
print("a + b:", (a + b).std().round(1), " a - b:", (a - b).std().round(1))
~~~
A triangle with sides 3 and 4 and a right angle has a long side of 5. Independent errors behave the same way, because they rarely point in the same direction at the same time. For sums and differences, take the errors as they are. For products and quotients, take the errors in percent: 3 percent and 4 percent give 5 percent. The largest error rules. With 10 and 1 you get 10.05. So improve the worst measurement first, and leave the good one alone.
% Two drunk walkers rarely stagger in the same direction.
! Thinking that a difference has a smaller error. The errors add there, too.
? And if they are not independent? || If both come from the same bad scale, they can add fully or cancel out.
@ Errors 6 and 8, independent. Error of the sum? | 10 | 14 | 2 | 48 || Root of 36 + 64.
@ The errors are 10 and 1. Which one should you improve? | The 10 | The 1 | Both equally | None || The total is 10.05, and nearly all of it comes from the 10.
=== tx-simulate | If you cannot calculate it, play it | 3 | simulation, Monte Carlo, probability
> You do not need a formula. Let the computer play the game 100,000 times and count.
& flow: play once > write down > 100,000 times > share
~~~
import random
random.seed(2)
def game():
    a = sorted(random.randint(1, 6) for _ in range(3))
    return a[2] > a[0] + a[1]
print(sum(game() for _ in range(100_000)) / 100_000)
~~~
The question is: with three dice, how often is the largest larger than the other two together? The function throws three dice, sorts them and answers yes or no. After 100,000 games the share is 0.278. You can also list all 216 cases by hand, and 60 of them fit, which is 0.2778. So the simulation is right. Its error is about the root of p times (1 - p) divided by n, here 0.0014. That tells you the third digit is not safe.
% Trying a new board game before you buy it.
! Playing 100 times and believing the second digit.
? How exact is it? || The error falls with the root. 100 times as many games give one more digit.
@ You want one more exact digit. How many times more games? | 100 | 10 | 2 | 1,000 || Root of 100 is 10.
@ Why does a simulation help even if you have a formula? | It checks the formula | It is always more exact | It needs no computer | It gives the same digits || If both agree, a mistake in one of them is unlikely.
=== tx-lognormal | A bell on the wrong axis: lognormal | 3 | lognormal, multiplicative, income
> Things that grow by factors make a bell only after taking the logarithm: incomes, file sizes, prices of houses.
& vs: Normal axis ; steep hill and a long tail | Log axis ; a beautiful bell
~~~
import numpy as np

r = np.random.default_rng(0)
x = np.exp(r.normal(10, 1, 100_000))
print(
    "mean",
    round(x.mean()),
    " middle",
    round(np.median(x)),
    " share of the top 1 percent",
    (np.sort(x)[-1000:].sum() / x.sum()).round(2),
)
~~~
Suppose your income changes by a few percent each year. After 30 years it is the start multiplied by 30 factors. Taking the logarithm turns the product into a sum, and a sum of many small parts gives a bell. In the example the middle is about 22,000 and the mean is 36,000. The top 1 percent holds 9 percent of everything. For a model, predict the logarithm, and turn the result back with exp. What you get back is then close to the median, not to the mean.
% Chance adds: a bell. Chance multiplies: this.
! Reporting the mean. It belongs to the few at the top.
? Why does it come up so often? || Growth in percent, year after year, is a product of many small factors.
@ Which thing is probably lognormal? | House prices | Heights of men | Marks from 1 to 6 | Weekdays || They grow by percent.
@ You predict log(price) and get 12. How do you get the price? | exp(12) | log(12) | 12 squared | 12 times 10 || exp undoes the logarithm.
=== tx-powerlaw | A few have nearly everything: power laws | 3 | power law, Zipf, heavy tail
> The second city has about half of the first, the third a third. With such data there is no typical size.
& bars: place 1 100 | place 2 50 | place 3 33 | place 10 10
If the largest city has 8 million people, the second has about 4 million, the third 2.7 and the tenth 0.8. This is Zipf's law, and words follow it too: "the" is by far the most common English word. In such data a few items carry most of the sum. The mean depends on whether a giant is in your sample. So report how much the largest ten hold together. Be careful with the name: many things that look like a power law are lognormal.
% Books: a few are read by millions, and most by their mother.
! Calculating a spread. In extreme cases it does not settle down, however much data you have.
? How do I see one? || Rank and size, both on log axes: a straight line.
@ Word 1 comes 1,000 times. How often roughly word 4? | 250 | 999 | 500 | 4 || A quarter.
@ What is a useful number for such data? | The share of the largest ten | The mean | The spread | The smallest value || A few giants make most of the total.
=== tx-mixture | Two hills in one picture | 3 | mixture, bimodal, latent group
> If a histogram has two hills, two groups are probably hiding in it. Look for the column that separates them.
& bars: 160 cm 40 | 166 cm 70 | 171 cm 55 | 177 cm 72 | 184 cm 38
The heights have one hill near 166 cm and one near 177. The mean of 171 falls into the gap. If the table has a column for sex, colour the bars by it, and the riddle is solved. If not, a Gaussian mixture looks for two bells that together explain the picture. For each person it gives a chance, for example 80 percent bell 1. You must say how many bells there are, or compare several numbers with the BIC, a score that punishes too many.
% A choir from far away. Close up you hear high and low voices.
! Describing both with one mean. It lies in the valley, where nobody is.
? And if no column separates them? || A mixture model can guess the group for each person, with a chance.
@ Where does the mean lie with two equal hills? | In the valley between them | On the left one | On the right one | At zero || Where the fewest are.
@ What does a mixture model give for each person? | A chance for each group | A height | A name | A p-value || Near the valley, both groups are possible.
=== tx-robustreg | A line that ignores the drunk point | 3 | robust regression, Theil-Sen, Huber
> Normal regression squares the errors, so one far point pulls strongly. Theil-Sen takes the middle of all slopes.
& plot: x; y | normal: 0,0 10,14 | robust: 0,0 10,10 | dots points: 1,1 3,3 5,5 7,7 9,30
~~~
import numpy as np
from scipy.stats import theilslopes

x = np.arange(10.0)
y = x.copy()
y[9] = 60
print(
    "normal slope",
    np.polyfit(x, y, 1)[0].round(2),
    " robust",
    theilslopes(y, x)[0].round(2),
)
~~~
The points lie on the line y = x, only the last one was moved from 9 to 60. The normal line now climbs by 3.78 per step instead of 1. It fits no point well. Theil-Sen connects every pair of points, 45 pairs here, and notes the slope of each. The nine pairs with the bad point are wrong, but 36 are right, and the middle slope is 1. It works as long as fewer than about 29 percent of the points are bad.
% In a vote each has one voice, also the one who shouts.
! Deleting the point without looking. It may be the most interesting one.
? What is the price? || A little less exact when the data is well behaved.
@ Why does one point pull so hard? | Its error is squared | It is red | It is the last one | Lines love outliers || 10 times as far, 100 times as strong.
@ 10 points: how many pairs does Theil-Sen look at? | 45 | 10 | 100 | 9 || 10 times 9 divided by 2.
=== tx-interaction | It depends: interactions | 3 | interaction effect, moderation, regression
> Coffee helps the tired and disturbs the rested. One average effect then says "nothing".
& grid: ; no coffee ; coffee | tired ; 40 ; 60 | rested ; 70 ; 50
~~~
import numpy as np

c, t = np.array([0, 1, 0, 1]), np.array([1, 1, 0, 0])
y = np.array([40, 60, 70, 50])
X = np.c_[np.ones(4), c, t, c * t]
print(
    dict(
        zip(
            ["start", "coffee", "tired", "both"],
            np.linalg.solve(X, y).round(1).tolist(),
        )
    )
)
~~~
Read the four numbers. A rested person without coffee has 70. Coffee changes that by -20. Being tired costs 30. If you just added both, a tired person with coffee would have 20. But the true value is 60, so 40 is added when both come together. This extra number is the interaction. In a formula you write it as the product of the two columns. Decision trees find such things by themselves, but a linear model only does so if you give it the product.
% Salt is good in soup and bad in tea.
! Looking for it in every column pair. With 20 columns there are 190, and nine look exciting by chance.
? How do I see one? || Draw one line per group. If the lines are not parallel, there is one.
@ Lines of two groups cross. What does it mean? | The effect depends on the group | No effect | An error | Too few data || It turns around.
@ How do you give an interaction to a linear model? | Add the product of the two columns | Add both columns twice | Delete one column | Round both || The product is only active when both are there.
=== tx-dummy | Colours as numbers: dummy variables | 3 | dummy variable, one-hot, reference category
> A column with red, green, blue becomes two columns of 0 and 1. The third is the one you compare with.
& grid: colour ; green ; blue | red ; 0 ; 0 | green ; 1 ; 0 | blue ; 0 ; 1
Red has 0 in both columns, green has 1 in the first and blue has 1 in the second. Why not a third column for red? If green and blue are both 0, you know it is red. A third column would always be 1 minus the other two. Then a regression with a constant has endlessly many equal solutions. This is called the dummy trap. In pandas, «get_dummies(d, drop_first=True)» does it. Tree models do not mind the extra column.
% Three light switches for four rooms: the last one is where no light burns.
! Writing red 1, green 2, blue 3. Then blue is three times red.
? How do I read the numbers? || "Green: 4.2" means: 4.2 more than red, all else equal.
@ 4 colours. How many columns in a regression with a constant? | 3 | 4 | 1 | 2 || One is the comparison.
@ Why is the third column too much in a linear model? | It can be calculated from the others and the constant | It is too long | Zeros are forbidden | Red is not a number || The model could not decide which column gets the credit.
=== tx-residcheck | Look at what the line did not catch | 3 | residual plot, assumptions, heteroscedasticity
> Draw the errors against the prediction. A calm cloud is good. A curve or a funnel says: something is missing.
& vs: Cloud ; fine | Curve ; the line should bend | Funnel ; large values are less certain
A residual is the true value minus the prediction. If the model caught everything that can be caught, only noise is left, and noise has no shape. A U shape means: at both ends the line is too low, in the middle too high. Add a squared column or take a tree model. A funnel means the errors grow with the value, as for prices. Then the usual ranges are wrong. Also draw the errors over time, because a slow drift shows you that the world has changed.
% Shaking the tent after you have put it up.
! Being content with a high R squared. A curve can have 0.95 and still be wrong everywhere.
? What do I do with a funnel? || Take the logarithm of the target, or give uncertain points less weight.
@ The errors form a U. What is missing? | A curve in the model | More rows | A colour | Nothing || The line cuts through a bend.
@ The errors get larger for larger predictions. Which step often helps? | Take the logarithm of the target | Delete the large values | Add noise | Use fewer rows || Percent errors become equal errors on the log axis.
=== tx-extrap | Do not walk beyond the map: extrapolation | 3 | extrapolation, range of data
> Inside your data a model joins dots. Outside it guesses. A line does not know where the world ends.
& plot: age; height | data: 2,85 6,115 10,140 14,163 | the line goes on: 14,163 30,250
~~~
import numpy as np
a, h = np.array([2, 6, 10, 14]), np.array([85, 115, 140, 163])
print("height at 30:", np.polyval(np.polyfit(a, h, 1), 30).round(), "cm")
~~~
Between 2 and 14 years, children grow about 6.6 cm per year, and a line fits well. If you extend it to 30, you get a person of 2.68 metres. The line cannot know that growing stops. Trees make the opposite mistake: outside the data they repeat the last value they know. With many columns it is harder to notice. A person of 20 with 15 years of work experience is outside, although 20 and 15 are both normal by themselves.
% Driving on where the map stops.
! Forecasting with a good R squared far outside. It was measured inside.
? How do I warn others? || Show in the chart where the data ends, and draw the rest dashed.
@ When is a model extrapolating? | When inputs lie outside the training range | Always | At night | With few columns || Nobody has been there.
@ What does a decision tree predict far outside the data? | Its value at the edge | A growing line | Zero | An error || It has no slope, so it stays flat.
=== tx-weibull | Does it break because it is old, or by chance? | 3 | Weibull, hazard, bathtub curve
> New things fail from faults, old ones from wear, in the middle it is chance. The curve looks like a bathtub.
& plot: age; risk | risk: 0,9 1,4 2,2 5,2 8,3 9,6 10,10
The curve has three parts. Early on the risk is high, because of faults from the factory. In the middle it is low and constant, and failures come by chance. Later it rises, because parts wear out. The number k tells you which part you are in. If k is above 1, changing parts in time makes sense. If k is 1, a five-year-old part is as good as a new one, so changing it is a waste. Many parts are still running, and those rows must be used too.
% A car: the first weeks, the calm years, the end.
! Changing parts early that only fail by chance. The new one brings the risk of the first days again.
? How does the Weibull curve show it? || One number k: below 1 childhood illness, equal to 1 chance, above 1 wear.
@ k = 3. What does that say? | Wear: the risk rises with age | Chance | Faults at the start | Three failures || Older is riskier.
@ k is 1. Should you replace the parts early? | No, an old one is as good as a new one | Yes, every year | Yes, at once | Only the new ones || The risk does not depend on age.
=== tx-poissoncheck | Is that many accidents normal? | 3 | Poisson, count data, rare events
> If something happens 4 times a week on average, then 8 is not yet a scandal. The spread is the root of the mean.
& bars: 1 7 | 2 15 | 3 20 | 4 20 | 5 16 | 6 10 | 8 3
~~~
from scipy.stats import poisson

print(
    "8 or more at mean 4:",
    poisson.sf(7, 4).round(3),
    " 10 or more:",
    poisson.sf(9, 4).round(3),
)
print("usual range at mean 100:", poisson.ppf([0.025, 0.975], 100))
~~~
Eight or more accidents at a mean of 4 happen in about 5 of 100 weeks. That is two or three weeks in every normal year. Ten or more would happen in fewer than 1 of 100 weeks, and that is worth a look. For larger means there is a quick rule: mean plus or minus two roots. At 100 per day, everything between 80 and 120 is usual. So "sales rose from 100 to 110" is not news.
% Raindrops on tiles: some tiles get three, some none.
! Calling a commission after each peak. The next week falls by itself.
? When does the rule not hold? || When events call each other: infections, orders after an advert.
@ Mean 25 per day. Usual spread? | 5 | 25 | 2.5 | 12 || Root of 25.
@ You usually have 100 orders a day. Today there are 112. What do you say? | That is a usual day | A great success | An alarm | A mistake || The root of 100 is 10, and 112 lies within two of them.
=== tx-controlchart | When must I react? The control chart | 3 | control chart, common cause, special cause
> Draw the mean and lines at three spreads above and below. Inside is noise, outside is a reason to look.
& plot: day; value | value: 1,10 2,12 3,9 4,11 5,19 6,10 | upper line: 1,16 6,16
~~~
import numpy as np

x = np.array([10, 12, 9, 11, 10, 11, 19, 10])
m = x[:6].mean()
s = np.abs(np.diff(x[:6])).mean() / 1.128
print(
    "limits",
    (m - 3 * s).round(1),
    (m + 3 * s).round(1),
    " look at:",
    x[(x > m + 3 * s)],
)
~~~
The limits come from calm days: the first six values. The code looks at the steps from day to day, takes their mean and divides by 1.128, a fixed number that turns steps into a spread. Mean plus and minus three spreads gives 5.7 and 15.3. The 19 lies outside. If you calculated the limits with the 19 inside, the spread would grow, and the alarm might stay silent. So set the limits in a normal time and keep them.
% A mother who can tell crying from screaming.
! Reacting to every up and down. That makes the process worse, not better.
? Is one point outside enough? || Yes. Also suspicious: eight points in a row on the same side.
@ A value lies inside the lines. What do you do? | Nothing | Call a meeting | Change the machine | Delete it || It is the usual noise.
@ Why are the limits calculated without the 19? | It would widen the limits and hide itself | It is a weekend | Six is a lucky number | It is too new || An outlier makes the spread larger.
=== tx-kappa3 | Correlation in a sentence | 3 | correlation strength, interpretation, r squared
> r = 0.5 sounds like half. But it explains only a quarter of the movement, because one squares it.
& bars: r 0.3 9 | r 0.5 25 | r 0.7 49 | r 0.9 81
~~~
import numpy as np
r = np.random.default_rng(0)
x = r.normal(size=100_000)
for k in (.3, .5, .9):
    y = k * x + (1 - k * k) ** .5 * r.normal(size=x.size)
    print(k, "both above average:", ((x > 0) & (y > 0)).mean().round(2) * 2)
~~~
Square r and you get the share of the spread that moves along. For 0.5 it is 25 percent, and 75 percent comes from other things. The code shows what this feels like. With r = 0.3, somebody who is above average in x is above average in y in 60 of 100 cases. Guessing would give 50. With r = 0.9 it is 86. So even a strong link leaves mistakes for single people. And r says nothing about the cause.
% Tall parents often have tall children. Often.
! Predicting single people with r = 0.3. For groups it is useful, for one person hardly.
? What is strong? || It depends on the field. In physics 0.9 is weak, in psychology 0.4 is a lot.
@ r = 0.6. How much of the spread is explained? | 36 percent | 60 | 6 | 80 || 0.6 squared.
@ With r = 0.3, how often is somebody above average in x also above average in y? | In about 60 of 100 cases | In 30 of 100 | In 90 of 100 | Always || Only ten points better than a coin.
=== tx-pvalue-dist | What do p-values look like when nothing is there? | 4 | p-value distribution, uniform, p-hacking
> Without any effect each p-value is equally likely. So 5 of 100 are below 0.05. With an effect they pile up near zero.
& bars: 0 to 0.2 20 | 0.2 to 0.4 20 | 0.4 to 0.6 20 | 0.6 to 0.8 20 | 0.8 to 1 20
~~~
import numpy as np
from scipy.stats import ttest_ind
r = np.random.default_rng(0)
for d in (0, .5):
    p = [ttest_ind(r.normal(d, 1, 40), r.normal(0, 1, 40)).pvalue for _ in range(2000)]
    print("effect", d, np.histogram(p, 5, (0, 1))[0])
~~~
The first line shows 2,000 tests without any effect. The five boxes hold about 400 each, so every p-value is equally likely. The second line has a real effect, and most p-values fall into the first box. So a single p of 0.03 can come from either world. The whole picture tells more. If you make 1,000 tests and 200 are below 0.05, you would expect 50 by chance, so roughly 150 of the 200 may be real. The Benjamini-Hochberg method uses this idea.
% Throwing a die with 20 sides: each 1 is a "discovery".
! Many papers with p just below 0.05. A hill at 0.04 smells of trying until it fits.
? How do I use this? || Make a histogram of the p-values of all your tests. Flat: nothing there. A peak at zero: something.
@ 100 tests, nothing is true. How many below 0.05? | About 5 | 0 | 50 | 95 || That is what 5 percent means.
@ 1,000 tests, 200 below 0.05. How many of them would chance alone give? | About 50 | 200 | 0 | 150 || 5 percent of 1,000.
=== tx-weightedp | Expected value: what is a ticket worth? | 3 | expected value, lottery, decision
> Multiply each result by its chance and add up. That is what one ticket brings on average.
& flow: 1 in 100 wins 50 > 0.01 x 50 = 0.50 > ticket costs 2 > minus 1.50 each time
The ticket wins 50 in 1 of 100 cases, so on average it brings 0.50 and costs 2. After a thousand tickets you will have lost about 1,500 dollars, give or take. After one ticket you have lost 2 or won 48. The expected value only talks about the long run. It also does not see risk. A sure 100 dollars and a coin flip for 0 or 200 have the same expected value, and most people prefer the first one.
% The average of a thousand Saturdays, not of this one.
! Thinking the expected value is what will happen. You get 0 or 50, never 0.50.
? Is insurance stupid then? || On average you lose. But you swap a rare ruin for a small sure loss. That can be wise.
@ Win 10 with chance 0.2, otherwise nothing. Expected? | 2 | 10 | 0.2 | 8 || 10 x 0.2.
@ A sure 100, or a coin flip for 0 or 200. What is the difference? | The risk, not the expected value | The expected value | Nothing at all | The coin gives more || Both bring 100 on average, but one can end with nothing.
=== tx-moe | How many people must a poll ask? | 3 | margin of error, poll, sample size
> The margin is about 1 divided by the root of n. 1,000 people: 3 percent. It hardly depends on the size of the country.
& bars: 100 people 10 | 400 5 | 1,000 3 | 10,000 1
~~~
for n in (100, 400, 1000, 10_000):
    print(n, "people: +-", round(100 / n**0.5, 1), "percent at most")
~~~
The rule of thumb comes from the worst case, when half say yes. Then the spread of one answer is 0.5, and 1.96 times 0.5 is about 1. So the margin is 1 divided by the root of n. For 1,000 people that is 3.2 percent. If a party has 40 percent now and had 39 last month, the change is smaller than the margin. For the difference between two polls, the margin is even about 1.4 times as large.
% One spoon is enough for a cup and for a pot, if it was stirred.
! 10,000 clicks on a web page are worse than 1,000 people drawn by chance. The margin knows nothing about that.
? How do I halve the margin? || Ask four times as many.
@ The margin with 400 people? | 5 percent | 0.4 | 20 | 40 || 1 divided by 20.
@ Two polls with 1,000 people show 39 and 40 percent. What do you say? | This can easily be chance | The party is clearly growing | One poll is false | Ask 10 people more || The change lies far inside the margin.
=== tx-peakweek | The best week is no accident: maximum of many | 3 | maximum, multiple comparisons, records
> The more weeks you look at, the larger the best one, without any change behind it.
& bars: best of 1 0 | best of 10 1.5 | best of 100 2.5 | best of 1,000 3.2
~~~
import numpy as np
r = np.random.default_rng(0)
for n in (1, 10, 100, 1000): print(n, r.normal(size=(2000, n)).max(1).mean().round(1))
~~~
Each value comes from the same bell with mean 0. The best of 10 is on average 1.5 spreads above the mean, and the best of 1,000 is 3.2. Nothing improved, there were only more tries. The same happens with models. If you try 1,000 settings on the same test data, the winner looks better than it is. That is why you choose with one part of the data and measure the winner on another part that nobody has touched.
% The tallest child of a class and of a school.
! Setting the target at the record of all times.
? How do I judge a record? || Ask how many tries there were. A record in 5 years is something else than one in 5 days.
@ Why is the largest city's tallest man taller? | More people, more tries | Better food | Chance only | He cheats || The maximum grows with the number.
@ You tried 500 settings and took the best score. What is true about that score? | It is too optimistic | It is exact | It is too low | It is worth nothing || Part of it is luck, so measure the winner on fresh data.
`);
