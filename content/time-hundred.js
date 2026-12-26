/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== wx-what | Data with a clock: what is different? | 3 | time series, order, dependence
> The rows know each other. Today looks like yesterday. So you may not shuffle, and not learn from tomorrow.
& plot: day; umbrellas sold | sales: 1,20 2,22 3,21 4,35 5,37 6,24 7,23
~~~
import numpy as np

rng = np.random.default_rng(0)
walk = rng.normal(0, 1, 500).cumsum()
mix = rng.permutation(walk)
c = lambda x: round(float(np.corrcoef(x[:-1], x[1:])[0, 1]), 2)
print("in order:", c(walk), " shuffled:", c(mix))
~~~
500 days, each a little up or down from the day before. Compare each day with the next: 0.99, nearly the same. Shuffle the rows: 0. The numbers are the same, but the information is gone. So order counts here, unlike in a table of customers. Three things follow. You split by time and never by lot. You may use for a forecast only what was known on that day. And neighbours tell nearly the same, so 500 days are not 500 independent proofs. If one week was odd, it was one event and not seven. What do you want from the series? To describe it, to find odd days, or to look ahead. Decide this first, because each needs other tools.
% A film, not a pile of photos.
! A random split into training and test. Then the model has seen tomorrow.
? What does one want from it? || To describe, to find odd days, or to look ahead.
@ What may you not do with it? | Shuffle the rows | Draw it | Add it up | Save it || The order is the information.
@ Which one is no time series? | Heights of 500 people on one day | Your weight each morning | Rain per hour | Visitors per week || The order of the people has no meaning.
=== wx-draw | First look: draw it | 3 | line plot, exploring series
> Before any formula: a line. Look for a direction, a rhythm, jumps, holes, and odd days.
& plot: month; visitors | visitors: 1,40 2,42 3,55 4,58 5,60 6,75 7,90 8,88 9,20 10,62 11,60 12,70
Before any formula draw a line and look for five things. Direction: does it rise over the year? Rhythm: summers higher than winters? Jumps: from one day to the next at another level, perhaps a new counter. Holes: days without values. Odd days: September with 20 instead of 70. Then ask people: "What was in September?" "The road was closed." No program could have told you. Then draw again: each weekday as its own line, or this year on top of last year. Pay attention to the axis. If it begins at 90, a small wiggle looks like a mountain. And leave holes as gaps, so that nobody believes a line that was never measured.
% The doctor looks at you before she takes blood.
! Joining a hole of three weeks with a straight line and not seeing it.
? What do I draw second? || The same by weekday, or years on top of each other.
@ In September stands 20 instead of about 70. What first? | Ask what happened | Delete it | Forecast | Take the mean || Closed? Measured wrongly?
@ From 1 March on all values are 30 higher, for ever. What do you suspect first? | Something was changed in measuring or counting | A strong spring | Chance | A rhythm || A jump that stays often comes from a new device or rule.
=== wx-parts | Three layers in one line | 3 | decomposition, trend, seasonality
> Direction + rhythm + rest. Take them apart, and each one becomes simple.
& stack: the rest | the rhythm | the direction
~~~
import numpy as np

t = np.arange(28)
y = 50 + 0.5 * t + np.array([0, 1, 2, 1, 5, 12, 9])[t % 7]
trend = np.convolve(y, np.ones(7) / 7, "valid")
r = y[3:-3] - trend
print(
    "per week up:",
    round(trend[7] - trend[0], 1),
    " rhythm:",
    [round(float(r[(t[3:-3] % 7) == d].mean()), 1) for d in range(7)],
)
~~~
Sales rise by half a piece a day and have a pattern in the week: Saturday plus 12. Take a mean over 7 days, and the week disappears: what is left rises by 3.5 a week. Subtract it from the sales and take the mean for each weekday: Monday -4.3, Saturday +7.7. That is the rhythm. What remains after both is the rest. In this example it is nothing, in real life a holiday or a mistake hides there. Now each part is easy to tell: "We grow by 3.5 a week, Saturday is 12 above Monday." If the swings get larger as the level rises, the parts are multiplied, and then the logarithm helps. In Python STL does it with one line.
% Music: melody, beat, and noise in the hall.
! Calling the rest "noise" without looking at it. Often a holiday hides there.
? Add or multiply? || If the swings grow with the level, multiply. Or take the log.
@ Which part says "Saturdays more"? | The rhythm | The direction | The rest | None || It comes back each week.
@ Sales on Saturday are higher than on Friday. Are we growing? | It cannot be said, that is the weekly rhythm | Yes | No | Only in summer || Compare with last Saturday, or look at the direction.
=== wx-seasons | Which rhythms are in there? | 3 | seasonality, multiple seasons
> Day, week, month, year. A shop has several at once. Know them before you calculate.
& grid: data ; rhythm | electricity ; day, week, year | bakery ; week | salary payments ; month
Power use has three rhythms on top of each other: day (people sleep), week (offices closed) and year (heating). A bakery has mainly the week, salaries the month. You must know them before you calculate, because a mean over 7 days helps against the week and not against the year. How do you find an unknown one? Shift the line by 1, 2, 3 days and compare it with itself. At 7 it fits well, and at 14 again: a weekly rhythm. Be careful with months. February has 28 days, so its sum is 10 percent smaller than January's, without anything having happened. Take values per day. For a yearly rhythm you need at least two years, better three.
% Heartbeat, breath, sleep: three clocks in one body.
! Months of different length. February "falls" each year.
? How do I find an unknown one? || Compare the line with itself, shifted by 1, 2, 3 ... days. Where it fits, there is the rhythm.
@ Hourly visits to a news page. Which rhythms? | Day and week | Only year | None | Only month || Night and weekend.
@ January 310 pieces, February 280 in 28 days. Did it fall? | No, both are 10 a day | Yes, by 10 percent | Yes, a lot | It cannot be known || Divide by the number of days.
=== wx-acf | Comparing a line with itself | 3 | autocorrelation, ACF, lags
> Shift the line by k steps and ask how well it fits onto itself. Peaks at 7, 14, 21: a week.
& bars: 1 day 41 | 7 days 85 | 14 days 83
~~~
import numpy as np

rng = np.random.default_rng(0)
t = np.arange(210)
y = np.array([0, 0, 1, 1, 3, 6, 5])[t % 7] + rng.normal(0, 0.8, 210)
y -= y.mean()
print(
    {
        k: round(float((y[k:] * y[:-k]).sum() / (y * y).sum()), 2)
        for k in (1, 2, 3, 7, 14)
    }
)
~~~
Lay the line on a second copy of itself and shift the copy by one day: it fits with 0.41. By 2 days: -0.28. By 7 days: 0.85, very well. By 14: 0.83. So the data have a weekly rhythm, and nobody had to tell you. Such a row of numbers is called autocorrelation. How large must a value be to count? Roughly above 2 divided by the root of n. With 210 days this is 0.14, so everything between -0.14 and 0.14 may be chance. If the line rises strongly, all values are high, because neighbours are always close in height. Then take the direction out first, for example with the steps from day to day. After modelling, look at the rest again. There should be no peak left.
% Laying tracing paper on a pattern and moving it.
! With a strong direction everything fits everything. Take the direction out first.
? When is a peak only chance? || Below about 2 / root of n. With 210 days: 0.14.
@ The peaks are at 12, 24, 36 in monthly data. Rhythm? | A year | A week | 12 years | None || 12 months.
@ The rest after your model has a peak at 7. What does it mean? | The weekly rhythm is not fully caught | All is well | The data are wrong | Too many days || Something that repeats is still in it.
=== wx-naive | The simplest forecast that is hard to beat | 3 | naive, seasonal naive baseline
> Tomorrow as today. Or: next Friday as last Friday. Every clever model must beat that first.
& plot: day; sales | last week: 1,20 2,22 3,21 4,30 5,44 6,50 7,18 | this week: 1,21 2,21 3,23 4,31 5,43 6,52 7,17
~~~
import numpy as np

rng = np.random.default_rng(1)
t = np.arange(140)
y = 20 + np.array([0, 2, 1, 10, 24, 30, -2])[t % 7] + rng.normal(0, 2, 140)
mae = lambda p, a: round(float(abs(p - a).mean()), 1)
print(
    "as yesterday:",
    mae(y[6:-1], y[7:]),
    " as a week ago:",
    mae(y[:-7], y[7:]),
    " mean:",
    mae(y.mean(), y[7:]),
)
~~~
Sales with a strong weekend. "Tomorrow as today" is off by 10.1 pieces, because after Sunday comes Monday. "As on the same day last week" is off by only 2.0. Always taking the mean: 10.5. So the simplest useful forecast costs one line and has an error of 2. If your clever model comes with 1.9, ask whether it is worth the trouble. If it comes with 2.5, throw it away. That happens more often than one thinks. So always write both numbers side by side, and nobody has to ask "is that good?". For share prices "as yesterday" is nearly unbeatable. Whoever shows you a chart with a beautiful fit has often only drawn yesterday's value again.
% "The weather tomorrow is like today" is right surprisingly often.
! Showing an error of 12 percent without saying what the simple way would have.
? For share prices? || There "as yesterday" is nearly unbeatable. Mistrust everybody who says otherwise.
@ Daily sales with a weekly rhythm. Which simple forecast? | As last week on the same day | As yesterday | Always zero | The largest || The rhythm is in it.
@ Your model is off by 3 pieces, "as last week" by 2. What do you use? | "As last week" | Your model | The mean of both by law | None || The simple one is better and costs nothing.
=== wx-split | Practise like in real life: cut by time | 3 | temporal split, holdout
> Learn from the past, test on the last part. Never the other way round, never mixed.
& cells: train train train train *gap* test test | the gap is as long as you need to look ahead
~~~
days = list(range(1, 101))
test, gap = 14, 7
train = days[: -(test + gap)]
print("learn 1 to", train[-1], " leave out", gap, " test", days[-test], "to 100")
~~~
You have 100 days and want to forecast a week ahead. Test on the last 14 days, 87 to 100. Learn from days 1 to 79. And the seven in between, 80 to 86? They are left out. If on day 80 you want to know day 87, you do not know days 81 to 86 yet. If the model had learned from them, it would have cheated a little. The same trap lies in the preparation: when you scale with the mean of all 100 days, the test days are in it. So calculate everything from the learning part only. One test period can be luck. So do it several times: learn until May and test June, learn until June and test July.
% The exam comes after the lessons.
! Scaling or filling holes with numbers from the whole line. Tomorrow leaks in.
? What is the gap for? || If you always forecast 7 days ahead, the last 7 days are not yet known in real life.
@ How do you test a forecast for next month? | On the last month, learned from before | On random days | On the first month | Not at all || As in real use.
@ You fill holes with the mean of the whole line and then split. What is wrong? | Test days sit in the mean | Nothing | The mean is too small | Holes are gone || Tomorrow has leaked into yesterday.
=== wx-rolling | Not one exam but ten: moving the start | 3 | rolling origin, backtesting
> Forecast from January, then from February, then from March. Ten starts show whether it was luck.
& cells: T T T *x* . . | T T T T *x* . | T T T T T *x*
~~~
import numpy as np

y = 100 + np.random.default_rng(3).normal(0, 1, 60).cumsum()
E = [abs(y[s : s + 5] - y[s - 1]).mean() for s in range(30, 55, 5)]
print([round(float(e), 1) for e in E], " mean", round(float(np.mean(E)), 1))
~~~
One start in March, and your model is off by 0.4. Wonderful? From another start it is 2.0. The five starts in the example give 0.6, 2.0, 0.6, 1.8, 0.4, so on average 1.1. A single start could have shown you anything. So move the start through the past: learn until January and forecast February, learn until February and forecast March. Each time only what was known then goes in. Report the mean and the worst. If two models differ by less than the starts among themselves, call it a tie. It takes longer, because you train ten times. Then train anew only every third time, and forecast with the old one in between. Choose the starts so that Christmas and summer are both in it.
% Trying a recipe on ten evenings, not on one.
! Choosing the one start at which your model wins.
? Learn from everything or only from the last year? || Try both. If the world changes, the short one is better.
@ Why several starts? | One can be luck | More text | It is quicker | The law || Some months are easy.
@ Model A: 1.1 on average over 12 starts. Model B: 1.0, but it won only 5 of 12. What do you say? | About equal | B is clearly better | A is bad | Test on one start || The difference is smaller than the noise.
=== wx-mae | How far off? Errors one can feel | 3 | MAE, RMSE, bias
> Mean distance: "off by 12 pieces on average". And with sign: do we always guess too high?
& grid: truth ; guess ; off | 100 ; 110 ; +10 | 120 ; 125 ; +5 | 90 ; 105 ; +15
~~~
import numpy as np

y, p = np.array([100, 120, 90]), np.array([110, 125, 105])
e = p - y
print(
    "off by",
    abs(e).mean(),
    " direction",
    e.mean(),
    " with squares",
    round(float((e**2).mean() ** 0.5), 1),
)
~~~
Truth 100, 120, 90. Forecast 110, 125, 105. Off by 10, 5 and 15, so on average 10 pieces. That is a number everybody at the bakery understands. Now with sign: +10, +5, +15, mean also 10. So we always guess too high. Take off 10, and the error falls at once to about 3. If the signs had been mixed, the mean with sign would be near 0, and nothing could be repaired that easily. The third number, 10.8, squares the errors first. It rises when there are a few very large ones. If one empty shelf is worse than ten small slips, look at this one. Always say beside it what the simple forecast has.
% Darts: how far from the middle, and always to the left?
! Only the mean distance. Always too high can be repaired in a minute.
? When squares? || When one large mistake is worse than ten small ones.
@ Errors +10, +5, +15. What do you see? | Always too high | Always too low | Perfect | No direction || All plus.
@ Errors are -8, +8, -8, +8. What do you see? | Off by 8, no direction | Off by 0 | Always too high | Always too low || With sign it cancels, without sign it does not.
=== wx-mape | Percent errors and their trap | 3 | MAPE, WAPE, MASE
> Percent are easy to tell, but near zero they explode, and too low is punished less than too high. Better: all errors by all sales.
& vs: Mean of percents ; 1 sold, 3 guessed: 200 percent | All by all ; 2 of 1,001
~~~
import numpy as np

y, p = np.array([1, 1000]), np.array([3, 1000])
print(
    "MAPE",
    (abs(p - y) / y).mean(),
    " WAPE",
    round(float(abs(p - y).sum() / y.sum()), 3),
)
~~~
One day 1 piece was sold and 3 were guessed: 200 percent off. The other day 1,000 and 1,000: 0 percent. The mean is 100 percent, and that sounds like a disaster, although you were off by 2 pieces out of 1,001. The better number adds up all errors and divides by all sales: 0.2 percent. If nothing was sold, the percent cannot be calculated at all. And there is a hidden pull: guess too low, and you can be at most 100 percent wrong, too high has no limit. A model chosen by this number therefore learns to guess low, and the shelf is empty. MASE compares with the simple forecast instead. 0.75 means: a quarter better than "as last time".
% Being two minutes late: for an egg terrible, for a flight nothing.
! Choosing a model by it: it learns to guess low.
? What is MASE? || Your error divided by that of the simple forecast. Under 1: you are better.
@ Truth 0, guess 2. Percent error? | Cannot be calculated | 2 percent | 200 | 0 || Division by zero.
@ Sold 10, 0, 20. Guessed 12, 1, 17. What is the WAPE? | 20 percent | 6 percent | It cannot be calculated | 50 percent || Errors 2 + 1 + 3 = 6, sales 30.
=== wx-ma | Calming the line: moving average | 3 | moving average, smoothing
> The mean of the last 7 days takes away the week and shows the direction. It comes a bit late.
& plot: day; value | raw: 1,20 2,35 3,18 4,40 5,22 6,38 7,25 | calm: 4,28 5,28 6,30 7,31
~~~
import numpy as np

y = np.array([10, 12, 11, 10, 13, 30, 31, 12, 14, 13, 12, 15, 33, 34])
print(np.convolve(y, np.ones(7) / 7, "valid").round(1))
~~~
Two weekends stick out of ten calm days. The mean of seven days in a row gives 16.7, 17, 17.3 up to 19: a calm line that rises slowly. The weekend is gone, because each window contains exactly one of each weekday. With a window of 5 it sometimes has two weekend days and sometimes none, and the line keeps wobbling. The price: it comes late. If sales jump today, the mean only shows a seventh of it today, and the whole after a week. For describing you can put the window in the middle, but then it looks into the future. For forecasting it must lie behind. And say in the chart that it is a mean, otherwise somebody misses the peaks.
% Looking with half-closed eyes.
! Window of 5 with a weekly rhythm: the weekend keeps shining through. Take 7.
? In the middle or behind? || For describing in the middle, for forecasting only from behind.
@ Weekly rhythm. Which window? | 7 | 5 | 10 | 3 || Then each weekday is in it once.
@ Sales jump from 10 to 17 and stay there. What does the 7-day mean show on the first day? | 11 | 17 | 10 | 13.5 || Six times 10 and once 17, divided by 7.
=== wx-ses | Remember, but less and less: smoothing | 3 | exponential smoothing, alpha
> New guess = a part of today + the rest of the old guess. Old things fade by themselves.
& bars: today 30 | yesterday 21 | before 15 | earlier 10 | still earlier 7
~~~
def smooth(y, a):
    s = y[0]
    for v in y[1:]:
        s = a * v + (1 - a) * s
    return round(s, 1)

y = [100, 102, 98, 150, 152, 149]
print("slow .1:", smooth(y, 0.1), " quick .7:", smooth(y, 0.7))
~~~
You have a feeling for "how much we usually sell". Today comes a new number, and you change the feeling a little. With part 0.1 you take 10 percent of the new and keep 90 of the old. The example jumps from 100 to 150. After three days the slow one says 113.6 and the quick one with 0.7 already 148.3. If the jump was a single odd day, the slow one was right. If it stays, the quick one. The computer tries all values on the past and takes the one with the smallest error, often between 0.1 and 0.4. You need to store only a single number per product, and that is why it still runs in thousands of warehouses. It has no direction and no rhythm. For them there is Holt-Winters.
% Footprints in the sand: the newest are clearest.
! A quick one runs after every wobble, a slow one sleeps through the jump.
? Who chooses the part? || The computer: the value with the smallest error in the past.
@ Part 0.9. What does it mean? | Nearly only today counts | Nearly only the past | All count equally | Nothing || New ones weigh 90 percent.
@ Old feeling 50, today 70, part 0.2. New feeling? | 54 | 60 | 66 | 70 || 0.2 times 70 plus 0.8 times 50.
=== wx-hw | Level, direction, rhythm: Holt-Winters | 3 | Holt-Winters, ETS
> Three memories, each with its own speed: where are we, how quickly do we rise, what is usual on a Friday?
& hub: Forecast > level, direction, rhythm
~~~
import numpy as np

t = np.arange(48)
y = 100 + 2 * t + 15 * np.sin(2 * np.pi * t / 12)
m, T = y[:12].mean(), (y[12:24].mean() - y[:12].mean()) / 12
L, S = m + 5.5 * T, list(y[:12] - m - T * (t[:12] - 5.5))
for i in range(12, 48):
    l0 = L
    L = 0.3 * (y[i] - S[i % 12]) + 0.7 * (L + T)
    T = 0.1 * (L - l0) + 0.9 * T
    S[i % 12] = 0.3 * (y[i] - L) + 0.7 * S[i % 12]
print("next:", round(L + T + S[0]), " truth:", 100 + 2 * 48)
~~~
Three notes, each updated a little every month. Level: where are we? Direction: how much do we rise per month? Rhythm: what is usual in this month? The forecast adds them up: level 194, direction 2, usual for this month 0, so 196. The truth is 196. When a new number comes, it corrects all three notes a bit. The largest danger is the direction. If you let +2 a month run for five years, you get a dream. So one damps it: next month 2, then 1.8, then 1.6. If the swings grow with the level, the rhythm is multiplied and not added. In Python «ExponentialSmoothing» does it in two lines. You need at least two full rounds of the rhythm, so two years for months.
% A sailor who knows place, speed and tide.
! Carrying the direction on for ever. Damp it: it becomes flatter with time.
? How good is it? || In large comparisons amazingly hard to beat for single lines.
@ What does the third memory hold? | What is usual on this day | The level | The error | The date || The rhythm.
@ Level 200, direction +5, this month usually -20. What is the forecast for next month? | 185 | 225 | 180 | 215 || 200 + 5 - 20.
=== wx-stationary | Does the line stay itself? Stationary | 3 | stationarity, differencing, unit root
> Same mean, same spread, at all times. Many methods need that. The step from day to day often has it, even if the line does not.
& plot: day; value | line: 1,10 2,13 3,15 4,19 5,22 6,24 | steps: 2,3 3,2 4,4 5,3 6,2
~~~
import numpy as np

y = np.random.default_rng(0).normal(0.5, 1, 400).cumsum()
d = np.diff(y)
print(
    "line, halves:",
    y[:200].mean().round(1),
    y[200:].mean().round(1),
    "  steps:",
    d[:200].mean().round(1),
    d[200:].mean().round(1),
)
~~~
The first half of the line has a mean of 55, the second of 143. So "the mean" says nothing about this line. Now take the step from one day to the next: 0.5 in the first half, 0.4 in the second. The steps are calm. A line is called stationary when its mean and spread stay the same over time. Many methods only work then, because they assume that what held yesterday holds tomorrow. So one calculates with the steps and adds them up again at the end. If a rhythm is left, subtract the value of a week or a year ago. Two rounds are nearly always enough. If only the swings grow, take the logarithm first. A quick look: draw it and cover one half. Would you guess the other half's level?
% A river: the water moves on, the river stays the same.
! Two rising lines nearly always "go together". Compare the steps, not the lines.
? What if the rhythm is left? || Subtract the same day of last week, or month of last year.
@ The line rises evenly. What is even? | Its steps | The line | Its mean | Nothing || Each step is about the same.
@ The line is 100, 103, 106, 109. What are its steps? | 3, 3, 3 | 100, 103, 106 | 9 | 0, 0, 0 || Each day 3 more, so the steps are calm.
=== wx-spurious | Cheese and doctorates: false friends | 3 | spurious correlation, trends
> Two things that both grow with the years look connected. Compare their changes: it is gone.
& vs: Lines ; 0.95 together | Changes ; 0.02
~~~
import numpy as np

r = np.random.default_rng(4)
a, b = (r.normal(0.3, 1, 300).cumsum() for _ in range(2))
c = lambda x, y: round(float(np.corrcoef(x, y)[0, 1]), 2)
print("lines:", c(a, b), " changes:", c(np.diff(a), np.diff(b)))
~~~
Two lines of 300 days, both invented by chance, both rising a little. They go together with 0.95. A newspaper would write "A drives B". Now compare the changes from day to day: 0.02, nothing at all. Everything that grows with the years goes together with everything else that grows: prices, your age, the number of phones. So with two lines always look at the steps. If they go together too, it gets interesting, and then ask what lies behind it. Statistics programs do not warn you. They show many stars, because they think that 300 days are 300 independent proofs. If somebody shows you two lovely parallel lines with two axes, ask for the changes.
% Two children grow. One does not make the other grow.
! A regression of one rising line on another. It is always "highly significant".
? And if the changes fit together as well? || Then it is interesting. Now look for the reason.
@ Umbrellas and ice cream both rise for ten years. What do you compare? | The changes | The lines | The names | The colours || The common direction deceives.
@ Lines 0.9 together, changes 0.6 together. What now? | Look for a reason, there is something | Throw it away | It proves a cause | All is chance || The common direction does not explain 0.6.
=== wx-ar | Today from yesterday: AR | 3 | autoregression, AR(1)
> Tomorrow = a part of today + a bit of chance. Part 0.9: slowly back to normal. Part 1: never back.
& plot: days after a shock; still there | 0.5: 0,100 1,50 2,25 3,12 | 0.9: 0,100 1,90 2,81 3,73 6,53
~~~
import numpy as np

r = np.random.default_rng(0)
y = [0.0]
for _ in range(2000):
    y.append(0.8 * y[-1] + r.normal())
y = np.array(y)
print("found part:", round(float((y[1:] @ y[:-1]) / (y[:-1] @ y[:-1])), 2))
~~~
Tomorrow is a part of today plus a bit of chance. If the part is 0.5 and you are 8 above normal today, tomorrow you expect 4, then 2, then 1. With 0.9 it takes far longer: after two days 81 percent are still there. With 1.0 the line never comes home, it wanders. That is the case for many prices. The code invents a line with 0.8 and finds 0.8 again. Notice what happens when you look far ahead: after some steps the forecast says only "the usual mean". This is honest, because the line itself knows no more. How many yesterdays go in? Often the last day, the second and the one a week ago. Try it on later data and not by feeling.
% A swing after one push.
! Looking far ahead with it. After a few steps it only says "the mean".
? How many yesterdays? || As many as help on the test. Often 1, 2 and 7.
@ Part 0.5, today 8 above normal. Tomorrow about? | 4 above | 8 above | 0 | 16 above || Half remains.
@ Part 0.8, today 10 above normal. How far above in two days? | 6.4 | 8 | 2 | 10 || 10 times 0.8 times 0.8.
=== wx-arima | Three letters, three questions: ARIMA | 3 | ARIMA, p d q, model selection
> AR: how many yesterdays? I: how often do I take steps? MA: how many past mistakes? Then the same for the season.
& grid: letter ; asks | p ; how many old values | d ; how many times steps | q ; how many old errors
~~~
import numpy as np

r = np.random.default_rng(2)
y = (0.6 * r.normal(0, 1, 300)).cumsum() + 50
d = np.diff(y)
phi = float(d[1:] @ d[:-1] / (d[:-1] @ d[:-1]))
print("next:", round(y[-1] + phi * d[-1], 2), " last:", round(y[-1], 2))
~~~
Three letters, three questions. AR: how many earlier values help? I: must I take the steps first, because the line wanders? MA: how many of my last mistakes help? ARIMA(1, 1, 1) means one of each. If there is a season, the same three questions come once more for "a year ago". How do you choose? Look whether the line has a steady level. If not, d = 1. Then let the computer try small numbers for p and q and take the one with the lowest AIC, which counts errors and punishes size. It uses only the past for that. Afterwards test on later data against the simple forecast. In the example it says 40.36 after 40.37, so nearly "as yesterday", and for a wandering line that is right.
% Three knobs on an old radio.
! Turning them until the test fits. Let AIC choose on the past, test on what comes later.
? What does auto_arima do? || Tries many settings and takes the one with the smallest price for error and size.
@ d = 1 means ... | calculate with the steps | one day ahead | one error | one season || Once the difference.
@ Your line rises and has no steady level. Which letter takes care of it? | I (d = 1) | AR | MA | None || It works with the steps instead of the values.
=== wx-exog | What the line does not know: outside causes | 3 | exogenous variables, holidays, promotions
> Holiday, price, weather. But only things you will know at the time of the forecast.
& flow: past + holidays + planned price > model > forecast
~~~
import numpy as np

r = np.random.default_rng(0)
sale = r.random(200) < 0.2
y = 50 + 30 * sale + r.normal(0, 4, 200)
X = np.c_[np.ones(200), sale]
print("normal and extra by the sale:", np.linalg.lstsq(X, y, rcond=None)[0].round(1))
~~~
On sale days 80 are sold, else 50. The line of the past alone cannot know that there is a sale on Friday. You know it. So give the model a column "sale yes or no", and it learns: normally 49.6, with a sale 30.5 more. Which columns are allowed? Only those you will know on the day you forecast. Holidays, opening hours, own prices: yes. The weather of tomorrow: no, only its forecast. Many cheat here without noticing. They test with the measured weather and are disappointed later. So store what the weather forecast said at the time. Few good columns are better than many. For umbrellas rain, for ice cream temperature, for both the holidays.
% The baker knows that Easter is coming. The line does not.
! Using the real weather of tomorrow in the test. In life you only have the forecast of it.
? Which ones are safe? || Calendar and own plans. They are surely known.
@ Which cause may you use for next month? | The planned sale | The number of visitors next month | The profit next month | Tomorrow's returns || You know your own plan.
@ Which column is allowed for a forecast one month ahead? | Public holidays | Tomorrow's true temperature | The competitor's future price | Sales next week || The calendar is known for years.
=== wx-features | Turning a line into a table | 3 | lag features, rolling features, supervised
> Each row: what was yesterday, a week ago, the mean of the last 7, weekday. Target: today. Now any model can do it.
& grid: today ; yesterday ; a week ago ; weekday | 31 ; 22 ; 30 ; Thu | 43 ; 31 ; 44 ; Fri
~~~
import pandas as pd

d = pd.DataFrame({"y": [20, 22, 21, 30, 44, 50, 18, 21, 23, 24]})
d["yesterday"], d["week"], d["mean3"] = (
    d.y.shift(1),
    d.y.shift(7),
    d.y.shift(1).rolling(3).mean().round(1),
)
print(d.dropna().to_string())
~~~
Any model for tables can forecast if you build the table cleverly. One row per day. The target is today's sale. The columns say what was known before: yesterday, a week ago, mean of the last three days, weekday, holiday. «shift(1)» pushes the numbers down by one row, so that yesterday stands beside today. The trap: «rolling(3).mean()» without a shift contains today itself. The model is then nearly perfect and worthless. Always shift first, then roll. If you forecast 7 days ahead, yesterday is not yet known on that day. So all columns must be at least 7 days old. The first seven rows have holes, because there is no week before. Drop them.
% A diary turned into a form.
! Rolling mean without shift: today is already in it. Then you are "nearly perfect".
? For 14 days ahead? || Then only values that are at least 14 days old may be in there.
@ You forecast 7 days ahead. Which column is allowed? | Value 7 days ago | Value yesterday | Value today | Value tomorrow || Yesterday is not known by then.
@ You forecast 3 days ahead. Which column is allowed? | The value of 3 days before the target day | Yesterday's value | Today's mean | The value of one day before || On the day of the forecast younger ones are not known.
=== wx-gbmts | Trees that forecast, and what they cannot | 3 | gradient boosting for forecasting, extrapolation
> Boosted trees win many contests with thousands of lines. But they never say a number larger than they have seen.
& plot: month; sales | truth: 1,10 2,20 3,30 4,40 5,50 6,60 | trees: 1,10 2,20 3,30 4,40 5,40 6,40
~~~
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor

t = np.arange(40)[:, None]
y = 2 * t.ravel()
m = GradientBoostingRegressor().fit(t, y)
print("month 60, truth 120:", round(m.predict([[60]])[0]))
~~~
Teach trees the line 0, 2, 4 up to 78. Then ask for month 60, where 120 would be right. They say 78, the largest number they have seen. A tree puts each case into a box, and the answer of a box is a mean of old values. There is no box for something larger. For products that wobble around a level this does not matter, and there trees win many competitions, because they use holidays, prices and weekdays so well. If something grows, do not give them the level. Let them learn the change since last week or the ratio to last year. Growth of 5 percent has been there before, so there is a box for it. At the end you calculate back.
% A scale that ends at 100 kg.
! A growing firm and raw sales as the target.
? What helps? || Forecast the change, or the ratio to last year, instead of the level.
@ Sales grow every month. What should the trees learn? | The growth | The level | The date as text | Nothing || Growth stays in the known range.
@ Sales were between 100 and 500 so far. What is the most such a tree will say? | About 500 | 1,000 | Any number | 100 || It cannot get above what it has seen.
=== wx-global | One model for 10,000 lines | 3 | global models, cross-learning
> Instead of one small model per product, one for all. New products profit from the old ones.
& hub: One model > milk, bread, umbrellas, new product
A shop has 10,000 products. 10,000 small models, each with two years of data? Or one for all, which sees 7 million rows? The large one learns what they have in common: Saturdays are strong, umbrellas and boots rise together, December is odd. A new product with three weeks of data profits at once, because the model knows its relatives. For this all lines must be on the same scale. Divide each by its own mean, otherwise milk with 5,000 a day drowns the spare part with 2. Tell the model what it is dealing with: group, price, age. If you have only five long lines that have nothing to do with each other, take one model each. In doubt test both on the last weeks.
% A teacher who has seen 1,000 children understands the new one more quickly.
! Mixing without the same scale: the large lines drown the small ones.
? When is one per line better? || Few, long lines that have nothing to do with each other.
@ A product is three weeks old. What helps? | A model that knows similar products | Its own ARIMA | Waiting a year | Zero || Three weeks are too few.
@ What do you do before putting all lines into one model? | Divide each by its own mean | Sort them by name | Delete the small ones | Add them all up || Then size no longer decides.
=== wx-hier | Shops, cities, country: the sums must fit | 3 | hierarchical forecasting, reconciliation
> Forecast each level, then adjust so that shops add up to the city and cities to the country.
& tree: country > north ; country > south ; north > shop 1 ; north > shop 2
~~~
import numpy as np

S = np.array([[1, 1, 1], [1, 1, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]])
f = np.array([100, 58, 30, 24, 38])
b = np.linalg.lstsq(S, f, rcond=None)[0]
print((S @ b).round(1), "country, north, shops")
~~~
The country forecast says 100. The three shops say 30, 24 and 38, together 92. The boss asks which one is true. Both cannot be. So one looks for numbers that fit together and change each forecast as little as possible. In the example the country becomes 98, the north 58, the shops 32, 26 and 40. Now everything adds up. Each level brings something: the country sees the direction clearly, because chance cancels out there. The shop knows that there is a road works in front of its door. In tests the matched numbers are often better at all levels than each forecast alone. The simple ways are adding up from below or sharing out from above. They work too, but they waste what the other levels know.
% Pocket money: the single amounts must give what mother pays out.
! Simply adding the shops. Small ones are noisy, and the errors add up as well.
? What is the prize? || The levels help each other: the country knows the direction, the shops know the detail.
@ Country 100, shops add up to 92. What is needed? | An adjustment | Nothing | A new country | More shops || Both cannot be true.
@ Shops 10 and 20, the city 33. What is a fair adjustment? | 11, 21 and 32 | 10, 20 and 33 | 0, 0 and 33 | 16, 17 and 40 || They add up, and each one is changed only a little.
=== wx-intervals | Not a line but a fan | 3 | prediction intervals, quantiles
> Say: "between 80 and 120, in 8 of 10 cases". The further ahead, the wider.
& plot: week; sales | high: 0,100 1,108 2,113 3,118 4,122 | middle: 0,100 1,101 2,102 3,103 4,104 | low: 0,100 1,94 2,91 3,88 4,86
~~~
import numpy as np

r = np.random.default_rng(0)
W = 100 + r.normal(0, 4, (5000, 9)).cumsum(1)
for h in (1, 4, 9):
    print(h, "steps:", np.quantile(W[:, h - 1], [0.1, 0.9]).round())
~~~
"We sell 100." Exactly 100 it will never be. Better: "between 95 and 105, in 8 of 10 cases". Further ahead one knows less: after 4 weeks 90 to 110, after 9 weeks 85 to 115. The width grows with the root of the distance, so four times as far is about twice as wide. Where do you get it from? Simplest from your own mistakes: how far off were you in the past when you looked 4 weeks ahead? Take the 10 and the 90 percent line of these. Then check: do about 80 of 100 real values lie inside? If only 55 do, the fan is too narrow, and people trust it too much. If 98 do, it is too wide, and nobody can plan with it.
% Weather report: 70 percent rain, not "rain at 14:07".
! Never checking whether really 8 of 10 lie inside.
? Where do I get it from? || From past mistakes at the same distance, or from models that learn the 10 and 90 percent lines.
@ The fan says 80 percent. 55 of 100 lie inside. What is it? | Too narrow | Too wide | Perfect | Impossible to say || It is too sure of itself.
@ One step ahead the fan is 10 wide. How wide is it about 9 steps ahead? | 30 | 90 | 10 | 19 || The root of 9 is 3.
=== wx-quantile | The best guess is not the middle | 3 | pinball loss, newsvendor, asymmetric costs
> If too little costs three times as much as too much, order more than the middle: the 75 percent line.
& bars: too much costs 1 | too little costs 3
~~~
import numpy as np

d = np.random.default_rng(0).normal(100, 20, 100_000)
cost = lambda q: float(np.where(d > q, 3 * (d - q), q - d).mean())
print(
    "cheapest:",
    min(range(80, 140), key=cost),
    " 75 percent line:",
    round(float(np.quantile(d, 0.75))),
)
~~~
Bread. If one loaf is left over, you lose 1 dollar. If one is missing, you lose 3, because the customer goes elsewhere. Demand is about 100, spread 20. If you bake 100, some are missing on half of the days. The cheapest is 114. How does one find it without trying? 3 divided by 3 + 1 is 0.75. So take the number that is enough on 75 percent of the days, and this is 114 as well. If too little costs nine times as much, take the 90 percent line, about 126. If both cost the same, the middle. So ask for the costs before you build a model, and forecast the right line at once. Many programs can do it, look for "quantile" as the loss.
% Taking an umbrella at 30 percent rain: getting wet is worse than carrying.
! Handing over the mean and wondering why the shelf is empty half of the days.
? How do I get the share? || Cost of too little by the sum of both: 3 / (3 + 1).
@ Too much costs 1, too little 9. Which line? | 90 percent | 50 | 10 | 100 || 9 / 10.
@ Too much costs 2, too little costs 8. Which line do you take? | 80 percent | 50 percent | 20 percent | 98 percent || 8 divided by 10.
=== wx-inter | Many zeros and now and then a sale | 3 | intermittent demand, Croston
> Spare parts: 0, 0, 3, 0, 0, 0, 1. Forecast two things separately: how often, and how much then.
& bars: Mon 0 | Tue 0 | Wed 3 | Thu 0 | Fri 0 | Sat 0 | Sun 1
~~~
y = [0, 0, 3, 0, 0, 0, 1, 0, 0, 2]
s = [v for v in y if v]
print(
    "how often:",
    len(s) / len(y),
    " how much then:",
    sum(s) / len(s),
    " together per day:",
    sum(y) / len(y),
)
~~~
A spare part: ten days, 0, 0, 3, 0, 0, 0, 1, 0, 0, 2. The mean is 0.6 a day, but nobody ever buys 0.6 parts. So split the question. How often is something sold? On 30 percent of the days. How much then? 2 on average. This is Croston's idea. If you order, you no longer ask "how many tomorrow?" but "how many during the three weeks of delivery, in a bad case?". Beware of the usual numbers. A model that always says 0 is right on 7 of 10 days and useless. Percent errors cannot be calculated at all. So judge by the shelf: how often was it empty, how much money lay there? For such products a small reserve is often wiser than any model.
% Guests who come seldom but then in threes.
! Percent errors. And a model that always says 0 "is right on 7 of 10 days".
? How do I judge it? || By stock: how often was it empty, and how much lay around?
@ 30 percent of days, 2 pieces then. Per day? | 0.6 | 2 | 0.3 | 6 || 0.3 x 2.
@ Sold on 20 percent of the days, 5 pieces then. How many per day on average? | 1 | 5 | 0.2 | 25 || 0.2 times 5.
=== wx-breaks | The day after which everything is different | 3 | structural breaks, changepoints
> New price, new law, a pandemic. Before and after are two worlds. Look for the cut, learn mainly from afterwards.
& plot: day; value | value: 1,50 2,52 3,49 4,51 5,80 6,82 7,79 8,81
~~~
import numpy as np

r = np.random.default_rng(0)
y = np.r_[r.normal(50, 3, 60), r.normal(62, 3, 40)]
cost = (
    lambda k: ((y[:k] - y[:k].mean()) ** 2).sum() + ((y[k:] - y[k:].mean()) ** 2).sum()
)
print("cut at day", min(range(5, 95), key=cost))
~~~
For 60 days about 50, then about 62, for good. Somebody changed the price. If you take the mean of everything, you get 55, which was never right. How does one find the cut? Try each day as a border, calculate the mean before and after, and add up the squared distances. At day 60 the sum is smallest. Then ask people what happened, because the line does not know why. Was it a single odd day, or does it stay? Wait some days, or ask whoever changed it. After a real cut learn mainly from the time after. The rhythm of the week may still be good, so do not throw everything away. A column "since then" with 0 and 1 is often enough.
% Moving house: the old way to school no longer helps.
! Throwing away everything before. The rhythm of the week may still hold.
? One day or for good? || Wait some days, or ask somebody who knows. The line alone cannot tell.
@ After a price rise sales are lower for good. What does the model need? | A mark "since then" | Nothing | More layers | To forget the date || Otherwise it hopes for the old times.
@ One day is at 90, then all is as before. Is that a cut? | No, one odd day | Yes | Yes, a new level | It is a rhythm || A cut stays.
=== wx-anom | Which day is odd? Compare with the expected | 3 | anomaly detection in time series
> Not "far from the mean" but "far from what one expects on such a day".
& plot: day; value | seen: 1,20 2,21 3,50 4,22 5,40 6,20 | expected: 1,20 2,21 3,49 4,21 5,22 6,20
~~~
import numpy as np

r = np.random.default_rng(0)
t = np.arange(70)
y = np.array([0, 0, 0, 0, 5, 20, 18])[t % 7] + 30 + r.normal(0, 1, 70)
y[45] += 9
e = y - np.array([np.median(y[t % 7 == d]) for d in range(7)])[t % 7]
s = 1.48 * np.median(abs(e))
print("odd days:", np.where(abs(e) > 5 * s)[0], " highest value on day", y.argmax())
~~~
The largest number of the 70 days is on day 47, a Saturday. Is it odd? No, on Saturdays there is always more. Day 45 is a Thursday with 39 instead of 30, and that is odd, although it is not a large number at all. So first ask what was to be expected on such a day: here the middle value of all Thursdays. Then take the distance to it. Then divide by the usual distance. Above 5 it counts. For the usual distance take the median and not the standard deviation, because one wild day makes the latter so large that it hides itself. How strict should you be? If two people can look at five alarms a day, set the limit so that about five come.
% Loud music at midnight, or at a party.
! An alarm each Saturday because it is always more then.
? How many alarms a day? || As many as somebody can really look at. Set the limit by that.
@ Sunday 20 visitors, usual 20. Weekday 20, usual 60. Which one is odd? | The weekday | The Sunday | Both | Neither || 60 were expected.
@ Expected 200, usual distance 10, seen 170. How many usual distances is it away? | 3 | 30 | 17 | 0.3 || Three, so not yet above a limit of 5.
=== wx-missing | Holes in the line | 3 | missing timestamps, imputation
> First make the days complete, then see what is missing. Zero, unknown and closed are three different things.
& cells: 20 22 *?* 21 *0* 24 | unknown is not zero
~~~
import pandas as pd

s = pd.Series(
    [20, 22, 21, 24],
    index=pd.to_datetime(["2026-05-01", "2026-05-02", "2026-05-04", "2026-05-05"]),
).asfreq("D")
print(s.isna().sum(), "hole;  filled:", s.interpolate().tolist())
~~~
1 May 20, 2 May 22, 4 May 21. Did you notice that the 3rd is missing? In a table nobody does. So first make the calendar complete: «asfreq("D")» inserts the missing day as empty. Now ask why. Closed? Then it is a true 0, with a mark. Sensor broken? Then it is unknown, and 0 would be a lie. For a short hole a straight line between the neighbours, 21.5, is fine, or better the value of last week if there is a rhythm. But the straight line uses the day after. In a test this is a look into the future, so there only take values from before. Long holes are not filled. Mark them and leave a gap in the chart.
% A missing page in a diary: nothing happened, or torn out?
! Filling with the value from after. In the test this is a look into the future.
? Long holes? || Do not fill. Mark them, or begin afterwards.
@ The shop was closed on Sunday. What do you write? | 0 and a mark "closed" | The mean | Nothing at all | The value from Saturday || It was truly zero, with a reason.
@ The thermometer was broken on Tuesday. What do you store? | Empty, with a note | 0 degrees | The record high | Tuesday is deleted without a word || Zero degrees would be a real temperature.
=== wx-resample | From minutes to days | 3 | resampling, aggregation, frequency
> Decide: sum, mean, last value? Visitors are added, temperature is averaged, a stock takes the last.
& grid: data ; to the day by | visitors ; sum | temperature ; mean, highest | stock ; last value
~~~
import pandas as pd

i = pd.date_range("2026-05-01", periods=48, freq="h")
d = pd.DataFrame({"visits": 2, "temp": range(48), "stock": range(100, 52, -1)}, index=i)
print(d.resample("D").agg({"visits": "sum", "temp": "mean", "stock": "last"}))
~~~
From hours to days: what becomes one number? Visitors are added: 24 times 2 is 48. Temperature is averaged: 11.5, and perhaps the highest as well. A stock takes the last value of the day, 77, because you cannot add up the same goods 24 times. So ask of each column: is it a flow (add) or a state (last value or mean)? A sum of temperatures or a mean of the stock at the wrong place looks quite normal in a table, and nobody notices. Look at the ends too: today is only half over, so its sum is half as large and looks like a crash. Leave it out or mark it. The other way, from months to days, you can only guess.
% A year as a film in ten seconds.
! The last day is only half full and looks like a crash.
? The other way, from months to days? || You can divide, but you cannot invent what happened.
@ Daily value of a bank balance. Which one? | The last of the day | The sum | The number of rows | The largest always || A state, not a flow.
@ Bank balance from days to months. Which one do you take? | The last value of the month | The sum | The number of days | The first of the year || It is a state and not a flow.
=== wx-tz | The hour that exists twice: time zones | 3 | time zones, UTC, daylight saving
> Store in UTC, show in local time. In autumn one night has 25 hours, in spring one has 23.
& cells: 1:00 *2:00* *2:00* 3:00 | the night the clock goes back
~~~
import pandas as pd

i = pd.date_range(
    "2026-10-25", "2026-10-26", freq="h", tz="Europe/Berlin", inclusive="left"
)
print(len(i), "hours;", i[2], i[3])
~~~
In the night of 25 October 2026 in Berlin the clock goes back. So 2:00 comes twice, and the day has 25 hours. In spring one has 23. If you store only "2:00", nobody knows which one is meant. So store in UTC, which knows no summer time, and also note the zone, "Europe/Berlin". Show local time only on the screen. For sums per day take the day of the shop: Friday, 23:30 in New York is already Saturday in UTC, and your Friday would lose its best hour. And "tomorrow at the same time" is not always 24 hours later. Let a library do it and never add hours by hand. Two tables from two systems: first ask which clock each one uses.
% Calling your aunt in Sydney.
! Adding 24 hours to get "tomorrow at the same time".
? Which one for daily sums? || The local one of the shop. Otherwise Friday evening belongs to Saturday.
@ A meeting table for the whole world. What do you store? | UTC and the zone | Local time without a zone | Only the hour | Text || Then everybody can calculate his own.
@ Two logs from different systems are always exactly five hours apart. What is the reason, most likely? | One is in UTC, the other in local time | One computer is slow | Chance | A broken cable || Whole hours point to time zones.
=== wx-horizon | One step or thirty? Ways to look ahead | 3 | recursive, direct, multi-output forecasting
> Step by step: feed your own guess back in, mistakes grow. Or one model per distance. Or all at once.
& vs: Step by step ; one model, errors pile up | Direct ; 30 models, each for its distance
~~~
f = lambda x: 1.02 * x
truth = lambda x: 1.01 * x
a = b = 100
for _ in range(30):
    a, b = f(a), truth(b)
print("small mistake per step, after 30:", round(a), "instead of", round(b))
~~~
Truth grows by 1 percent a day, your model believes 2. After one day: 102 instead of 101, hardly to be seen. After 30 days: 181 instead of 135. Going step by step means that each guess is built on the last one, and small mistakes pile up. The other way is direct: one model for tomorrow, one for the day after, up to day 30. Each learns exactly its own distance, but there are 30 of them, and their answers may not fit together nicely. The third way gives all 30 numbers at once, as most networks do. Whichever you take: test at the distance you need. A model that shines one day ahead can be useless at thirty.
% Whispering along a chain, or thirty direct calls.
! Judging the model one step ahead and using it for thirty.
? Which one do neural networks take? || Mostly all at once: one arrow with 30 numbers.
@ Step by step: what happens to small mistakes? | They grow | They vanish | They stay | They change colour || Each builds on the last.
@ You need the sales in 14 days. At which distance do you measure the error? | 14 days | 1 day | The mean of all | None || That is what the decision hangs on.
=== wx-lognorm | Growth in percent: take the log | 3 | log transform, variance stabilising, back-transform
> If the swings grow with the level, take the log. Then times becomes plus, and the swings are equal.
& plot: year; sales | raw: 1,10 2,22 3,40 4,90 5,160 | log: 1,10 2,31 3,37 4,45 5,51
~~~
import numpy as np

r = np.random.default_rng(0)
e = r.normal(0, 0.5, 100_000)
print(
    "median back:",
    round(float(np.exp(0))),
    " true mean:",
    round(float(np.exp(e).mean()), 2),
    " corrected:",
    round(float(np.exp(0.5**2 / 2)), 2),
)
~~~
Sales go 10, 22, 40, 90, 160. The steps get larger and larger. Take the logarithm, and it becomes nearly a straight line, because "times 2" turns into "plus the same". Now the swings are equal too, and simple methods work again. At the end you calculate back with exp. But careful: what comes back is the middle value and not the mean. In the example the middle is 1 and the true mean 1.13. If you add up a hundred such forecasts, you are 12 percent too low. The cure is a factor, exp of half the variance, here 1.13. For a single forecast the middle is often fine. If there are zeros in the data, take log(1 + x), «np.log1p», and back with «np.expm1».
% A map in which each centimetre means "ten times further".
! Coming back with exp gives the middle, not the mean. For sums you guess too low.
? And with zeros? || log(1 + x), or a square root.
@ When does the log help? | Swings grow with the level | Values are negative | It is always calm | Never || Then percent are the right language.
@ You add up forecasts that came back with a plain exp. What is the sum? | Too low | Too high | Exactly right | Negative || The middle lies below the mean when there are a few very large values.
=== wx-fourier | Rhythms as waves: Fourier terms | 3 | Fourier features, multiple seasonality
> A few sines and cosines draw any rhythm. For a year with 365 days three pairs are often enough.
& plot: day; strength | one wave: 0,0 90,10 180,0 270,-10 360,0 | two waves: 0,0 45,8 90,10 180,0 270,-10 315,-8 360,0
~~~
import numpy as np

t = np.arange(730)
y = (
    10 * np.sin(2 * np.pi * t / 365)
    + 4 * np.cos(4 * np.pi * t / 365)
    + np.random.default_rng(0).normal(0, 2, 730)
)
for K in (1, 2, 6):
    X = np.column_stack(
        [np.ones(730)]
        + [
            f(2 * np.pi * k * t / 365)
            for k in range(1, K + 1)
            for f in (np.sin, np.cos)
        ]
    )
    print(
        K,
        "pairs, error:",
        round(float((y - X @ np.linalg.lstsq(X, y, rcond=None)[0]).std()), 2),
    )
~~~
A year has 365 days. You could learn one number for each day, but with two years of data each of them would rest on two values. Instead you mix a few waves. One pair, sine and cosine, is a smooth hill per year. A second pair with double speed can make two hills. In the example one pair leaves an error of 3.47, two pairs 1.99, six pairs 1.98. So two are enough, and more only learn the accidents of last year. How do you find the number? By the error on later data. The columns go into any model, together with price and holidays. Prophet does it like this inside. It is also a neat way for rhythms that are no whole number, such as 365.25 days or 52.18 weeks.
% Building a tune out of pure tones.
! Too many pairs: then it learns last year's accidents.
? Why not 365 columns, one per day? || Far too many for two years of data.
@ How do you choose the number of pairs? | By the error on later data | As many as possible | Always 1 | By lot || More is not better.
@ You take 4 pairs for the year and 3 for the week. How many columns? | 14 | 7 | 12 | 372 || Each pair is a sine and a cosine.
=== wx-prophet | Prophet: a forecast in five lines | 3 | Prophet, additive model
> Direction with bends + year + week + holidays. Easy to read, quick to try. Not always the best.
& hub: Forecast > direction with bends, year, week, holidays
~~~norun
from prophet import Prophet
m = Prophet(); m.add_country_holidays("US")
m.fit(d)
f = m.predict(m.make_future_dataframe(90))
m.plot_components(f)
~~~
Prophet draws a line made of four parts: a direction that may bend, a wave for the year, a wave for the week, and extra bumps on holidays. You give it a table with two columns, "ds" for the day and "y" for the value. Five lines later there is a forecast with a fan and one picture for each part. That is its real strength: people see at once why Friday is high. It does not use yesterday's value. If sales have been higher for three days, it hardly reacts. With short or jumpy lines, simple smoothing was often better in comparisons. So always run "as last week" beside it. Give it your own holidays and closing days, otherwise it is surprised every time.
% A building set with four kinds of bricks.
! Trusting it blindly: with short or jumpy lines simple smoothing is often better.
? What is it really good for? || Showing people from where a forecast comes.
@ What does Prophet not use by itself? | Yesterday's value | The week | The year | Holidays || It draws a curve through time.
@ Sales have been 20 percent higher for three days. What does Prophet do? | Hardly anything | It adapts at once | It stops | It doubles || It draws a curve through time and does not look at the last value.
=== wx-nnts | Networks for lines: which ones are there? | 3 | N-BEATS, TFT, PatchTST, deep forecasting
> Some cut the line into pieces like words, some weigh the inputs, some are plain layers. They need many lines or long ones.
& grid: kind ; idea | N-BEATS ; blocks that explain a part each | TFT ; shows which inputs count | PatchTST ; pieces as words
Many networks with odd names. N-BEATS stacks blocks, each explains a part of the line and hands on what is left. TFT weighs the inputs and shows which ones counted. PatchTST cuts the line into pieces, as text into words. Do you need them? With 60 monthly values: no. Smoothing is ready in a second and mostly better. With 10,000 products and three years of hourly values: yes, because there is enough to learn from, and one network serves all. In between, trees with well-built columns are often the best choice. Research held a surprise: a single straight layer beat several large networks. So the order is: as last week, smoothing, trees, straight layer, and only then a network, each on the same later data.
% Racing cars: fast on a track, useless in the village.
! 300 monthly values and a transformer. The simple method wins and you wait for three hours.
? What was the surprise in research? || Very simple linear models beat many early transformers. So always test that as well.
@ You have 5 years of monthly values. What do you take? | Exponential smoothing | A transformer | TFT | Ten networks || 60 numbers.
@ You have one line with 5 years of monthly values. What do you try first? | "As last year" and smoothing | A transformer | Three networks | Nothing || 60 numbers are too few for a large network.
=== wx-linear | One layer that embarrassed the large ones | 3 | DLinear, linear forecasting baseline
> Take the last 96 values, one weight for each, out come the next 24. One matrix.
& flow: last 96 values > one matrix > next 24
~~~
import numpy as np

r = np.random.default_rng(0)
t = np.arange(3000)
y = (
    np.sin(2 * np.pi * t / 24)
    + 0.5 * np.sin(2 * np.pi * t / 168)
    + r.normal(0, 0.2, 3000)
)
w = np.lib.stride_tricks.sliding_window_view(y, 72 + 24)
X, Y = w[:, :72], w[:, 72:]
W = np.linalg.solve(X[:2000].T @ X[:2000] + 5 * np.eye(72), X[:2000].T @ Y[:2000])
print(
    "error",
    round(float(abs(X[2400:] @ W - Y[2400:]).mean()), 2),
    " as a day ago",
    round(float(abs(X[2400:, -24:] - Y[2400:]).mean()), 2),
)
~~~
Take the last 72 hours, multiply each with its own weight, and add them up: that is the forecast for one hour. For 24 hours you need 24 such sums, so one matrix with 72 times 24 = 1,728 weights. It is off by 0.16, "as a day ago" by 0.34, and it is calculated in a blink. In 2022 a research group showed that such a layer beat several large transformers on well-known test data. That was embarrassing for many and healthy for the field. Why does it work? A rhythm and a direction are simply sums of old values: tomorrow at noon is today at noon plus a little. It reaches its limits when something depends on "if ... then", such as a holiday that falls on a Monday.
% A pocket calculator that wins against a data centre.
! Forgetting it in the comparison. Then your large model looks brilliant.
? Why does it work so well? || Rhythm and direction are straight combinations of old values.
@ Why must it be in each comparison? | If it is as good, nobody needs the large one | It is new | It is pretty | It needs a graphics card || It costs a second.
@ Your new network has an error of 0.158, this layer 0.160, and yours needs a graphics card for three hours. What do you take? | The layer | The network, always | Both | None || The gain is not worth the effort.
=== wx-foundation | Forecasting without training: ready models | 3 | time series foundation models, zero-shot, Chronos, TimesFM
> Trained on millions of lines from everywhere. You give it yours, it goes on. Compare with "as last week" on your data.
& flow: your line > ready model > forecast with a fan > test against the simple one
Some models have seen millions of lines: power, traffic, sales, web pages. You give them your last 200 values, and they go on without any training. Well-known ones are Chronos, TimesFM and Moirai. For a first look this is hard to beat: ten minutes instead of three weeks. How do you test honestly? On your own newest data. The famous public test data may have been in their training, and then the result is too good. Compare with "as last week" and with smoothing. Look at the fan as well: do 80 of 100 values lie inside? They often do not know your prices and holidays, and there a small model of your own wins. Many can be trained further with your data. Look at the licence before you use it at work.
% A travelling musician who joins in at once.
! Test data that were in its training. Famous public lines are not a fair test.
? When is it worth trying? || Many short lines, no time, no team. It is a strong first attempt.
@ On which data do you test it? | On your own, newest ones | On famous ones | On none | On its training data || These it surely has not seen.
@ Such a model is brilliant on a famous public data set. What do you suspect? | It may have seen it in training | It is always that good | The data are wrong | It cheats on purpose || Your newest data are the fairer exam.
=== wx-mamba | Reading long lines cheaply: state space models | 3 | state space models, Mamba, linear cost
> A small memory is updated at each step: keep a part, take in a part. Cost grows evenly with the length, not with its square.
& vs: Attention ; everybody looks at everybody, n x n | Memory ; one step per value, n
~~~
import numpy as np

A, B, C = np.diag([0.99, 0.5]), np.array([0.01, 0.5]), np.array([1.0, 1.0])
h = np.zeros(2)
out = []
for x in [1.0] * 5 + [0.0] * 5:
    h = A @ h + B * x
    out.append(round(float(C @ h), 2))
print(out)
for n in (1000, 10_000):
    print(n, "looks:", f"{n * n:.0e}", "against", n)
~~~
Attention lets each value look at each other one. With 1,000 values these are a million looks, with 10,000 a hundred million. A state space model has a small memory instead. At each step it keeps a part of the old and takes in a part of the new. One step per value, so ten times the length costs ten times as much. In the example one memory keeps 0.99 per step and remembers for a long time, the other 0.5 and forgets quickly. When the ones stop, the output falls fast at first and then slowly. What is new about Mamba: how much is kept depends on the input itself. An important value may stay, noise is let go. For short lines you notice no difference, and in comparisons sometimes one wins and sometimes the other.
% A reader who keeps notes instead of reading everything again at each word.
! Thinking it is always better. For short lines nobody notices the difference.
? What is new about Mamba? || How much is kept or forgotten depends on the input itself.
@ Line twice as long. Cost of the memory way? | Twice | Four times | The same | Half || One step per value.
@ A memory keeps 0.9 per step. How much is left after 10 steps? | About 35 percent | 90 percent | 0 | 10 percent || 0.9 to the power of 10.
=== wx-kalman | Guess and measurement: who is right? | 3 | Kalman filter, state estimation
> Both are unsure. Mix them by their certainty. Then guess the next, and again.
& flow: guess next > measure > mix by certainty > better place > guess next
~~~
import numpy as np

r = np.random.default_rng(0)
true = 10
z = true + r.normal(0, 3, 30)
x, P = 0.0, 100.0
for m in z:
    P += 0.01
    K = P / (P + 9)
    x += K * (m - x)
    P *= 1 - K
print("one measurement is off by 3, now:", round(x, 1), " +-", round(P**0.5, 1))
~~~
Your guess says 10 and is rather sure. The sensor says 14 and is rather unsure. The truth lies closer to 10. How much closer is told by the two spreads. If both are equally sure, it is 12. After each measurement you become surer yourself: a single one is off by 3, after 30 you are at 9.6 with a spread of 0.6. Then you guess the next moment, get a bit less sure while doing so, and measure again. That is the whole filter. You only have to say two things: how much the sensor jitters, and how much the thing itself changes. If you tell it that the sensor is perfect, it follows every jump. If you say that the thing never changes, it does not notice when it starts to move.
% Navigating with a map and a look out of the window.
! Telling it that the sensor is perfect. Then it follows each jump.
? Where is it at work? || In your phone's position, in rockets, in the smoothing of the heart rate.
@ The sensor is very unsure. Whom does it believe more? | Its own guess | The sensor | Neither | Both equally || Weight follows certainty.
@ Your guess is 20, very sure. The sensor says 30, very unsure. What comes out? | A little above 20 | 25 exactly | A little below 30 | 30 || The surer one weighs more.
=== wx-dtw | Same shape, other speed: DTW | 3 | dynamic time warping, similarity
> Two people say "hello", one slowly. Stretch and squeeze the time until the shapes lie on each other, then measure.
& plot: time; loud | quick: 0,0 1,5 2,1 | slow: 0,0 2,5 4,1
~~~
import numpy as np

def dtw(a, b):
    D = np.full((len(a) + 1, len(b) + 1), np.inf)
    D[0, 0] = 0
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            D[i, j] = abs(x - y) + min(D[i - 1, j], D[i, j - 1], D[i - 1, j - 1])
    return float(D[-1, -1])

q = [0, 1, 5, 1, 0]
s = [0, 0, 1, 1, 5, 5, 1, 1, 0, 0]
print("same shape:", dtw(q, s), " other shape:", dtw(q, [5, 0, 0, 5, 5]))
~~~
Two people make the same movement, one twice as slowly. Compared second by second they look quite different. DTW allows time to be stretched. It lays both rows on the two sides of a table and looks for the cheapest way from one corner to the other. One value may be paired with several of the other. 0, 1, 5, 1, 0 against the same in half speed gives 0. Against another shape 15. So you can find the most similar known movement and say "that was a wave". If you allow any stretching, everything fits everything, so set a limit, for example 10 percent of the length. Scale both to the same height first. For long rows it gets slow, because the table grows with length times length.
% Dancing the same dance to slower music.
! Letting it stretch without limit. Then everything fits everything.
? What is it used for? || Movements, speech, heartbeats, finding similar patterns.
@ Same dance, half the speed. Distance with DTW? | Nearly 0 | Very large | Exactly half | Not possible || Time is stretched.
@ Why can the normal distance not be used for rows with 5 and 10 values? | It needs equal lengths | It is forbidden | It is too exact | It knows no numbers || It compares place by place.
=== wx-clusterts | Which products behave alike? | 3 | time series clustering, normalisation
> Bring each line to the same scale, form groups by shape: summer things, weekend things, steady things.
& grid: group ; example | summer ; ice, sun cream | weekend ; crisps, beer | steady ; milk
~~~
import numpy as np
from sklearn.cluster import KMeans

r = np.random.default_rng(0)
t = np.arange(12)
S, W = np.sin(np.pi * t / 11), 1 - np.sin(np.pi * t / 11)
X = np.array([a * (f + r.normal(0, 0.1, 12)) for f in (S, W) for a in (1, 50, 900)])
Z = (X - X.mean(1, keepdims=True)) / X.std(1, keepdims=True)
print(
    KMeans(2, n_init=5, random_state=0).fit_predict(Z),
    " without scaling:",
    KMeans(2, n_init=5, random_state=0).fit_predict(X),
)
~~~
Six products. Three rise in summer, three fall, and in both groups there is one that sells 1, one 50 and one 900. If you group the raw numbers, you get "the two largest" and "the rest". That you knew before. So first give each line mean 0 and spread 1. Now only the shape is left, and the groups are right: summer things and winter things. What do you do with it? 10,000 products become 20 groups, and for each group one looks at one plan. A new product is put into the group of its relatives and gets a rhythm from there. Look at some lines of each group before you give it a name. If a group is a mix of everything, take one group more.
% Sorting songs by rhythm, not by volume.
! Without scaling you only get large and small.
? What do I do with the groups? || One plan per group instead of 10,000 plans.
@ What do you take away first? | The size | The shape | The date | The name || Otherwise size decides.
@ Ice cream sells 1,000 and sun cream 10, both only in summer. Same group? | Yes, after scaling | No | Only in winter | Never || The shape is the same, only the size differs.
=== wx-causalimpact | Did the campaign help? The world without it | 3 | causal impact, interrupted time series, synthetic control
> Forecast from the time before, with the help of similar places without a campaign. The gap to the truth is the effect.
& plot: week; sales | truth: 1,50 2,52 3,51 4,64 5,66 6,65 | without: 1,50 2,52 3,51 4,53 5,54 6,53
~~~
import numpy as np

r = np.random.default_rng(0)
other = 100 + r.normal(0, 1, 60).cumsum()
ours = 0.5 * other + 5 + r.normal(0, 0.5, 60)
ours[40:] += 6
b = np.polyfit(other[:40], ours[:40], 1)
print(
    "effect per week:", round(float((ours[40:] - np.polyval(b, other[40:])).mean()), 1)
)
~~~
Since week 40 there has been a campaign in our town, and sales went up. Because of it? Perhaps it was the weather. So look at another town without a campaign. In the 40 weeks before, both moved together. From this you learn: ours is half of theirs plus 5. After the start you calculate what ours would have been without a campaign and compare: 5.9 more per week, and 6 had been built in. The other town takes care of weather and season, because these hit both. The method breaks if the other town felt the campaign too, for example because people drive over. Always do a dry run: pretend that the campaign began half a year earlier. If you find an "effect" there as well, the method does not fit.
% A twin who did not take the medicine.
! A twin who also felt the campaign, for example the neighbouring town.
? How do I test the method? || Pretend a campaign half a year earlier. The effect must be 0.
@ Why other towns? | They show what would have happened anyway | More data | For the map | For the price || Weather and season hit both.
@ Our sales rose by 20, in similar towns by 14. What was the campaign's effect, about? | 6 | 20 | 14 | 34 || 14 would have come anyway.
=== wx-granger | Who runs ahead? Granger | 3 | Granger causality, lead-lag
> If the past of A improves the forecast of B, then A runs ahead. That is not yet a cause.
& flow: search words "flu" > two weeks later > doctors' visits
~~~
import numpy as np

r = np.random.default_rng(0)
a = r.normal(0, 1, 500)
b = np.r_[0, 0, 0.8 * a[:-2]] + r.normal(0, 0.5, 500)
print({k: round(float(np.corrcoef(a[: 500 - k], b[k:])[0, 1]), 2) for k in range(5)})
~~~
Many people search for "flu", and two weeks later the doctors' rooms are full. The table shows it: with no shift 0.01, with one step 0.02, with two steps 0.87. So a runs two steps ahead of b. Granger's test asks precisely: does the forecast of b get better when I also know the past of a? If yes, a runs ahead. It says nothing about a cause. The searching does not make anybody ill. A third thing makes people search first and go to the doctor later. A well-known warning is Google's flu forecast. It was brilliant at first and later sometimes twice too high, because people searched differently than before. So use it as an early sign and keep checking it against real numbers.
% The weather cock turns before the storm comes. It does not make the storm.
! Google's flu forecast: brilliant at first, later twice too high, because searching changed.
? What is it useful for nevertheless? || Early signs. For acting you need a real cause.
@ A runs ahead of B. What follows? | A helps to forecast B | A causes B | B causes A | Nothing || More has not been shown.
@ Umbrellas in shop windows run ahead of rain. If you ban umbrellas, does it rain less? | No, running ahead is no cause | Yes | Only in autumn | Half as much || Both come from the weather forecast.
=== wx-volatility | Calm days, wild days: spread that changes | 3 | volatility clustering, GARCH
> In many lines wild days come in groups. The direction cannot be guessed, the size of the swing can.
& plot: day; swing | swing: 1,1 2,1 3,2 4,8 5,9 6,7 7,6 8,2 9,1
~~~
import numpy as np

r = np.random.default_rng(0)
v, y = 1.0, []
for _ in range(5000):
    y.append(v**0.5 * r.normal())
    v = 0.1 + 0.15 * y[-1] ** 2 + 0.75 * v
y = np.array(y)
c = lambda x: round(float(np.corrcoef(x[1:], x[:-1])[0, 1]), 2)
print("direction:", c(y), " size of the swing:", c(abs(y)))
~~~
Look at prices on a stock market. Whether it goes up or down tomorrow cannot be read from yesterday: -0.02. But how strongly it swings can, a little: 0.14. Wild days come in groups, calm ones as well. The code builds this in: the spread of tomorrow is a small basic part, plus some of today's swing, plus much of the old spread. So after a shock it is wild for some days and then calms down. What is it for? For the width of the fan. After a wild day it must be wider, otherwise you feel safe at the wrong time. It does not tell you where it goes, and whoever sells you that is selling hope. The same pattern is found in the wind, in power prices and in the load on servers.
% Earthquakes: after a large one come more.
! One spread for the whole year. In calm times too wide, in wild ones too narrow.
? What is it for? || Knowing how much one should be prepared for tomorrow. Not for knowing where it goes.
@ What can be forecast a little here? | How strongly it swings | Whether it rises | The exact price | Nothing || Wild follows wild.
@ What does such a model help you with? | Being prepared for how much it may swing | Knowing whether it rises | Getting rich safely | Finding the cause || Only the size can be guessed a little.
=== wx-monitorfc | When does a forecast get old? | 3 | forecast monitoring, retraining
> Write down each forecast and compare it later. If the error rises for three weeks, or leans to one side, do something.
& plot: week; error | error: 1,8 2,9 3,8 4,9 5,14 6,17 7,21 | alarm: 1,13 7,13
~~~
err = [8, 9, 8, 9, 14, 17, 21]
limit = 1.5 * sum(err[:4]) / 4
run = 0
for w, e in enumerate(err, 1):
    run = run + 1 if e > limit else 0
    if run == 3:
        print("look at it in week", w)
~~~
The error was 8, 9, 8, 9, then 14, 17, 21. The usual one is 8.5, the limit 1.5 times as much, about 13. One bad week happens. Three in a row do not happen by chance, so the alarm comes in week 7. For this you must have saved each forecast: made when, for which day, how much. Many only keep the newest one, and then nobody can ever check. Watch the direction as well. If you were 5 too high for four weeks, subtract 5 today and look for the reason tomorrow. Teaching it anew helps when the world has changed. It does not help when a data source is broken, and then it even makes it worse. So first look at the data.
% Milk with a date.
! Overwriting the old forecasts. Then nobody can check any more.
? Teach it anew every night? || Often weekly is enough. More important is that somebody looks.
@ What must you save? | What was forecast, and when | Only the truth | Only the model | Nothing || Otherwise there is no comparison.
@ What is the first thing to check when the error suddenly doubles? | Whether the input data are right | A larger model | The colour of the chart | The learning rate || A broken source is the most common reason.
=== wx-judgment | The boss changes the forecast | 3 | judgmental adjustment, forecast value added
> Large changes with a real reason often help. Small ones "from the gut" mostly harm. Measure both.
& bars: simple 12 | model 8 | after changes by hand 10
~~~
print("model helps by", 12 - 8, " changes harm by", 10 - 8)
~~~
The simple forecast is off by 12, the model by 8, and after the changes by hand it is 10. So the model helped by 4, and the people took back 2 of it. This does not mean that people are bad at it. Large changes with a real reason help: "A competitor closes on Monday." The model cannot know that. Small ones, "I feel it is a bit more", mostly make it worse, and nearly always upwards. So allow changes only with one written sentence as a reason. After three months see together which ones were right. Nobody is blamed, but the feeling gets better. And keep apart what we expect and what we wish. "We need 20 percent more" is a goal.
% Seasoning the soup of a good cook.
! Goals that are sold as forecasts: "We need 20 percent more."
? What does one do? || Changes only with a written reason. After three months look who was right.
@ Which change is probably good? | "A competitor closes on Monday" | "It feels low" | "Round numbers are nicer" | "The boss wants more" || The model cannot know that.
@ Which change do you leave out? | "I feel like 3 percent more" | "The road is closed on Friday" | "We print 10,000 leaflets" | "The factory is closed" || It has no reason that one could check.
=== wx-ensemble | Three simple ones together | 3 | forecast combination, ensembles
> The mean of three different forecasts is nearly always better than the average single one, and never the worst.
& bars: A alone 10 | B alone 11 | C alone 12 | mean of all 8
~~~
import numpy as np

r = np.random.default_rng(0)
e = r.normal(0, 10, (3, 20_000))
print(
    "alone:",
    abs(e).mean(1).round(1),
    " together:",
    round(float(abs(e.mean(0)).mean()), 1),
)
~~~
Three forecasts, each off by 8 on average. Take their mean, and it is off by 4.6. Why? If one is too high and another too low, the mistakes partly cancel. With three independent ones the error shrinks by the root of 3, that is 1.7. In real life they are not independent, because all of them read the same past, so you win less, perhaps a tenth or a fifth. The more different they are, the better: one that repeats last week, one smooth curve, one made of trees. The mean can never be worse than the worst of them, and you need not know beforehand which one is the best. Clever weights often lose against equal ones, because the weights themselves are guessed from few data.
% Asking three people the way.
! Three that all make the same mistake. Take different kinds.
? With weights? || Equal weights are astonishingly hard to beat.
@ What makes it strong? | The mistakes are different | All are the same | There are many | They are dear || Then they partly cancel out.
@ You add a second copy of model A to the mix. What does it bring? | Nothing, the mistakes are the same | Half the error | A new view | Certainty || Only different mistakes cancel.
=== wx-energycase | Tomorrow's electricity: a whole example | 3 | load forecasting, worked case
> Hour, weekday, holiday, temperature, last week. Then the fan, then the plan.
& flow: last week + temperature forecast + calendar > model > fan > switch on power plants
~~~
import numpy as np
from sklearn.linear_model import Ridge

r = np.random.default_rng(0)
h = np.arange(24 * 200)
temp = 10 + 10 * np.sin(2 * np.pi * h / 8760) + r.normal(0, 2, h.size)
y = (
    50
    + 12 * np.sin(2 * np.pi * (h % 24 - 8) / 24)
    + 0.9 * abs(temp - 18)
    + r.normal(0, 1.5, h.size)
)
X = np.c_[np.eye(24)[h % 24], abs(temp - 18), np.roll(y, 168)]
k = 24 * 180
m = Ridge().fit(X[168:k], y[168:k])
print(
    "error:",
    round(float(abs(m.predict(X[k:]) - y[k:]).mean()), 2),
    " as last week:",
    round(float(abs(y[k:] - y[k - 168 : -168]).mean()), 2),
)
~~~
How much power will the town need tomorrow? The hour matters most: at night little, in the evening much. Then the temperature, and here is the trick. Cold needs heating, heat needs cooling, so the curve is a V with its lowest point at about 18 degrees. If you give the model the plain temperature, it can only draw a straight line. Give it the distance from 18: at 30 degrees 12, at 6 degrees 12 as well. Together with last week's value for the same hour, a plain straight model is off by 1.17, last week alone by 2.72. For the real plan one adds holidays and the forecast of the weather and a fan, because power plants must be ready for a bad case.
% A cook who knows how many guests come, how cold it is, and that today is a holiday.
! Temperature straight: both heat and cold need electricity. The curve is a V.
? Why is it so well known? || Mistakes cost millions, and the rhythm is wonderfully regular.
@ Why distance from 18 degrees and not the temperature? | Hot and cold both need more | 18 is a lucky number | To save space | It sounds good || V shape.
@ You use the plain temperature in a straight model. What goes wrong? | It cannot learn that both cold and heat need power | Nothing | It gets too slow | The hours are missing || One line cannot go down and up again.
=== wx-checklist | Ten looks before you hand it over | 3 | forecasting checklist
> Drawn? Cut by time? Better than last week? Fan checked? Holidays in it? No future inside? Who uses it, for what?
& grid: look ; ok? | drawn ; yes | cut by time ; yes | better than the simple one ; yes | fan holds ; no | somebody uses it ; yes
The first question comes before any calculation: "What will you do if it says more?" If the answer is "order more on Tuesday", you know that it must look a week ahead and be right per product. If the answer is "nothing", save yourself the work. Then the looks: drawn it? Cut by time? Holidays in it? No column that only becomes known later? Better than last week's value? Does the fan hold as often as it says? What happens with a new product? Who looks at it when it goes wrong? Write ten lines with yes or no. In the example "fan holds: no" is the finding, and it is found before the customer finds it. Hang the list beside your screen.
% Packing list before a journey.
! A forecast nobody decides anything with.
? Which question first? || "What will you do if it says more?" From this follows how far ahead and how exact.
@ What does one ask before calculating? | What decision hangs on it? | Which network? | Which colour? | How many layers? || That decides about everything.
@ "What will you do if it says more?" Answer: "Nothing." What do you do? | Ask what they really need, or leave it | Build it anyway | Take a larger model | Add colours || A forecast without a decision helps nobody.
=== wx-inventory | From forecast to shelf: how much to order? | 3 | safety stock, reorder point, lead time
> Order when the stock only just lasts until delivery, plus a cushion for bad days. The cushion grows with the root of the delivery time.
& plot: day; stock | stock: 0,100 5,50 7,30 7.1,130 12,80 | order now: 0,50 12,50
~~~
from math import sqrt

day, spread, wait, z = 10, 4, 7, 1.64
cushion = z * spread * sqrt(wait)
print("cushion", round(cushion), " order when", round(day * wait + cushion), "are left")
~~~
You sell 10 a day, and delivery takes 7 days. So you need 70 until it comes. But some weeks are wild. The spread per day is 4, over 7 days 4 times the root of 7, about 10.6. For being safe in 95 of 100 cases take 1.64 times as much: 17. So order when 87 are left. Notice the root: if delivery takes four times as long, the cushion only doubles. If you want 99 instead of 95 percent, you need 2.33 instead of 1.64, about 40 percent more cushion for the last 4 points. So decide per product how safe you want to be: milk differently from candles. And take the error of your forecast as the spread, because that is what surprises you.
% Filling up the tank before the lamp lights, more so in the desert.
! Using the mean only. Then the shelf is empty half of the times.
? What does the 1.64 mean? || In 95 of 100 cases it is enough. 99 of 100 costs 2.33, clearly more cushion.
@ Delivery takes four times as long. The cushion becomes ... | twice as large | four times | the same | half || The root of 4.
@ 20 a day, 4 days, spread 5 a day, factor 1.64. When do you order? | At about 96 | At 80 | At 20 | At 160 || 80 plus 1.64 times 5 times 2.
`);
