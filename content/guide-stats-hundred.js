/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== st-meanmed
i "People here earn 80,000 on average." You look around. Nobody does. Welcome to the difference between mean and median.
s Sort. | Middle: the median. | Sum by number: the mean. | Far apart? Look for giants.
w mean = sum divided by number | median = the middle one | mode = the most frequent
u Pay, prices, waiting times.
m Share, middle, most. | By hand: 1, 2, 9 → mean 4, median 2. | Show both when they differ.

=== st-spread
i Two buses come every 10 minutes on average. One always after 10. The other after 1 or after 19. Which one do you take?
s Find the mean. | Distances from it. | Square and average. | Take the root.
w variance = mean of the squares | standard deviation = its root | range = largest minus smallest
u Quality, risk, waiting times.
m Never cross a river by its average depth. | By hand: 1, 3 → mean 2, distances 1, 1 → std 1. | Mean without spread is half a sentence.

=== st-percentile
i 63 points in the test. Good or bad? You do not know, until someone says: "Better than 90 of 100."
s Sort the values. | Count how many are below. | Divide by the number.
w percentile = place in a queue of 100 | quartile = 25, 50, 75 | tail = the slowest or largest ones
u Exams, growth charts, speed of websites.
m Imagine a queue of 100 people. | By hand: 3 of 4 are smaller → 75th. | Place, not points.

=== st-sample
i Is the soup salty enough? You do not eat the whole pot. You stir, take one spoon, and know.
s Who are "all"? | Choose by chance. | Measure. | Say how sure you are.
w population = all | sample = the ones you asked | estimate = the guess for all
u Surveys, tests, quality checks.
m Stir, then taste. | By hand: 40 of 100 → about 40%, give or take 10. | Ask who could not be chosen.

=== st-vartypes
i "The average telephone number is 555-4713." Funny. But with customer numbers and postcodes this happens every day.
s Is it a name? | Is there an order? | Are the steps equal? | Is there a true zero?
w nominal = names | ordinal = with an order | ratio = with a true zero
u Choosing charts, tests and models.
m Name, order, step, zero. | By hand: S, S, L → median S, no mean. | Digits do not make a number.

=== st-probword
i 30% chance of rain. Umbrella or not? You cannot be right today. But over a year you can.
s Imagine 100 such cases. | In how many does it happen? | Think of what each mistake costs.
w probability = share in the long run | odds = for against against | calibrated = 30% really means 30%
u Weather, medicine, every classifier.
m Think in 100 people. | By hand: 1 of 6 = 16.7%, odds 1 to 5. | No memory, no "due".

=== st-tree
i Will the bus be late? If it rains, often. If not, seldom. And will it rain? Two questions, one little tree.
s Draw the first question. | Write chances on the branches. | Draw the second question. | Multiply along, add up.
w branch = one possibility | path = from the root to an end | conditional = the chance if something else is known
u Medicine, games, planning.
m Along: times. Across: plus. | By hand: 0.3 · 0.5 = 0.15. | All ends together make 1.

=== st-independent
i Two engines on a plane. Each fails once in a million flights. Both together: once in a million million? Only if they do not drink the same bad fuel.
s Ask: does one tell me about the other? | No: multiply. | Yes: use the chance after the first. | Look for a common cause.
w independent = has nothing to do with | joint = both together | common cause = one reason behind both
u Safety, risk, models such as naive Bayes.
m Same alarm clock? | By hand: 0.5 · 0.5 = 0.25. | Before multiplying, look for the shared plug.

=== st-points
i "Interest goes up by 1 percent!" From 4% to 5%? Or from 4% to 4.04%? One word is missing, and it is worth a lot of money.
s What was it before? | Difference: points. | Difference by before: percent. | Say both.
w percentage point = difference of two percentages | relative = compared to before | basis point = a hundredth of a point
u News, interest, conversion rates.
m Points are plain, percent shouts. | By hand: 2% → 3% = 1 point = +50%. | Hear "percent more"? Ask "of what?"

=== st-line
i You get into a taxi. The meter already shows 4. Then it ticks. You have just seen a line from the inside.
s Two points. | Difference up by difference right: the slope. | Go back to x = 0: the start.
w slope = steepness | intercept = the value at x = 0 | linear = like a straight line
u Prices, regression, forecasts.
m Get in, then drive. | By hand: (1, 5), (3, 9): slope 2, start 3. | Flat line: slope 0.

=== st-growth
i Fold a sheet of paper 42 times and it reaches the moon. You do not believe it. Nobody does. That is the problem with doubling.
s By what percent? | 72 by the percent. | How many doublings fit in? | Where does it have to stop?
w compound = growth on top of growth | doubling time = until twice as much | exponential = times the same factor each step
u Interest, viruses, users, computing power.
m Day 29: half full. | By hand: 6% → 12 years. | Percent on percent, not plus.

=== st-notation
i A page full of Greek letters. Your stomach turns. But each of these signs is only a word that someone was too lazy to write out.
s Which letters are given? | Read from the inside. | Put in three numbers. | Write it as a loop.
w index = the small number below | summation = adding up | hat = a guess
u Papers, documentation, interviews.
m Σ is a for loop. | By hand: Σ (xᵢ - 2) for 2, 3, 4 = 3. | If you can code it, you have understood it.

=== st-bayes100
i The letter says "positive". Your heart stops for a moment. Now take a sheet, draw 1,000 dots, and count. Your heart beats again.
s Imagine 1,000. | How many have it? | How many of each group are positive? | Divide the true ones by all positives.
w prior = the chance before | posterior = the chance after | false positive = alarm without fire
u Medicine, spam, fraud alarms.
m Toast is more common than fire. | By hand: 9 of 98 = 9%. | Always ask for the base rate.

=== st-monty
i Three doors, one car, two goats. You choose. The host opens another door: a goat. "Do you want to switch?" Even professors were wrong about this.
s Write down all cases. | How many win if you stay? | How many if you switch? | Not sure? Simulate it.
w conditional = given that you know something | simulate = try it out many times
u Thinking about filtered data, interviews.
m Think of 100 doors. | By hand: 3 equal cases, switching wins 2. | Ask how the information was chosen.

=== st-birthday
i "You will not believe it! I dreamt of him, and then he called!" How many dreams were there without a call?
s How many chances were there? | Chance for none. | 1 minus that. | Is it still strange?
w collision = two get the same | pair = two of them | coincidence = meets by luck
u Ids, tests, strange stories.
m Count pairs, not people. | By hand: 5 people → 10 pairs. | Many tries make rare things common.

=== st-exponential
i The phone rings by chance, about every five minutes. You go to make a coffee. Will you miss a call? Now you can work it out.
s What is the mean time? | Does it happen by pure chance? | e to the power of -t by mean. | Compare with real waits.
w rate = how many per time | memoryless = the past does not help | arrival = one of them comes
u Calls, failures, customers, clicks.
m Many short, few long. | By hand: 10 minutes at mean 5: e to the -2 = 14%. | Rate 12 per hour = mean 5 minutes.

=== st-lognormal
i Prices, incomes, how long songs are played, how long repairs take: always the same picture. Many small, a few enormous.
s Draw it. A long tail? | Take the logarithm. | A bell now? | Report the median and the factor.
w skewed = longer on one side | geometric mean = the mean for factors | log = turns times into plus
u Money, durations, sizes of files.
m Times makes tails, plus makes bells. | By hand: 1, 10, 100 → geometric mean 10. | Log first, then look.

=== st-tails
i One flood in a hundred years costs more than all others together. If you only look at the normal years, you build the wall too low.
s Who is the largest? | What part of the sum is that? | Log-log picture. | Plan for the giant, not for the mean.
w tail = the extreme end | power law = no typical size | kurtosis = how fat the tails are
u Risk, viral posts, insurance.
m Can one outweigh all? | By hand: 9 people with 1, one with 991 → 99%. | Bell or beast? Ask first.

=== st-se
i You weigh yourself five times and take the mean. You trust it more than one single number. The standard error says how much more.
s Standard deviation of the values. | Root of n. | Divide. | Mean plus and minus two of them.
w standard error = the wobble of an estimate | precision = how small the wobble is
u Polls, tests, every error bar.
m People spread, means settle. | By hand: std 6, n 36 → 1. | Write n next to each mean.

=== st-ttest
i Group A slept 52 minutes longer, group B 47. Real, or just a good night? Divide the difference by the noise.
s Means and difference. | Error of the difference. | Divide. | Look up p, and say how large the effect is.
w t = difference in units of noise | paired = the same ones twice | Welch = allows different spreads
u Lab tests, A/B tests with amounts.
m Signal by noise. | By hand: 6 / 2 = 3 → hardly luck. | Pairs? Subtract first.

=== st-errors12
i You set your alarm clock. Too early: annoying. Too late: the train is gone. Which mistake is worse decides how you set it.
s What does a false alarm cost? | What does a missed fire cost? | Choose alpha. | Choose n so that beta is small.
w alpha = share of false alarms | beta = share of missed effects | power = 1 - beta
u Tests, medicine, fraud alarms.
m 1: crying wolf. 2: missing the wolf. | By hand: 100 tests without effect, alpha 5% → 5 alarms. | Decide by the costs, not by habit.

=== st-pwrong
i "Significant!" The champagne is already open. Then somebody asks: "By how much?" 0.02 percent. The champagne goes back into the fridge.
s What was assumed? | How rare is this data then? | How large is the effect? | How many tests were made?
w null hypothesis = "nothing is going on" | significant = hard to call luck | practical = does it matter?
u Papers, tests, meetings.
m Surprise, not truth. | By hand: 20 tests of nothing → 1 "significant". | No p without the size.

=== st-spearman
i Two friends rank ten films. Do they have the same taste? You do not need points. The order is enough.
s Draw it. | Always up or always down? | Turn values into places. | Correlate the places.
w rank = the place | monotonic = always in one direction | concordant = a pair in the same order
u Ratings, rankings, data with giants.
m Places, not values. | By hand: 1 2 3 and 5 9 700 → 1. | Pearson and Spearman far apart? Draw it.

=== st-regread
i A table full of numbers with stars. Your boss asks: "And what does it say?" You read one row aloud, as one sentence.
s Take one row. | One more of this, the rest the same. | Interval: does zero lie inside? | Is it a cause, or only a companion?
w coefficient = the slope for one column | residual = what is left over | R² = the explained share
u Reports, papers, interviews.
m One slider at a time. | By hand: 20 + 3 · 100 = 320. | Read rows, not stars.

=== st-derivrules
i You ride a bike over hills. At each moment you feel in your legs how steep it is. Your legs know derivatives.
s Sum? Each part alone. | Power? Bring it down, one less. | Something inside? Times its own slope. | Check with tiny steps.
w derivative = slope at one point | chain rule = outside times inside | numeric = measured, not derived
u Gradient descent, backpropagation.
m Bring it down, take one away. | By hand: 4x³ → 12x². | Not sure? Measure it.

=== st-integral
i How much water ran through the pipe? The meter only shows the flow. Write it down each minute and add up.
s Cut into strips. | Height times width. | Add up. | Thinner strips, until nothing changes.
w integral = an area | density = chance per unit | strip = a thin piece
u Probabilities, expected values, AUC.
m Slope takes apart, area puts together. | By hand: height 3, width 2 → 6. | Height is not probability.

=== st-projection
i Hold a pencil under a lamp. On the table lies its shadow. You have just made a linear regression.
s Dot product with the line. | Divide by its length squared. | That much of the line is the shadow. | What is left stands at a right angle.
w orthogonal = at a right angle | projection = the shadow | residual = the rest
u Regression, PCA, embeddings.
m Straight down is shortest. | By hand: (3, 4) on the x-axis → (3, 0). | Least squares = the nearest shadow.

=== st-norms
i "How far is it to the station?" "One kilometre." On foot it was 1.6. The other one meant as the crow flies.
s Absolute values and sum: L1. | Squares, sum, root: L2. | Largest part: max. | Divide by L2: direction only.
w norm = a length | unit vector = length 1 | metric = a way to measure distance
u Regularisation, nearest neighbours, errors.
m Bird, taxi, king. | By hand: (6, 8) → 14, 10, 8. | Say which distance you mean.

=== st-systems
i The bill from Monday, the bill from Tuesday. No prices on it. And yet you can find out what the cake costs.
s Write each fact as a row. | A, x, b. | Is the determinant far from 0? | solve, then put it back in to check.
w inverse = the way back | rank = how much is really new | determinant = 0 if something repeats
u Regression, physics, balancing.
m As many new facts as unknowns. | By hand: x + y = 6, x = 2y → 4 and 2. | Put the answer back in.

=== st-beta
i 5 stars from 1 guest, or 4.7 stars from 900 guests? Your stomach chooses the second. The Beta curve knows why.
s What did you believe before? a and b. | Add the hits to a. | Add the misses to b. | Read the mean and the interval.
w prior = belief before | posterior = belief after | conjugate = updating is only adding
u Click rates, ratings, bandits.
m Count hits, count misses. | By hand: Beta(1, 1) + 1 of 1 → 2/3, not 100%. | Little data stays modest.

=== st-shrink
i A new player scores on 4 of 5 shots. The best of all time? You smile and wait for the next hundred shots.
s Common mean. | Weight = number of own tries. | Mix the two. | Rank only then.
w shrink = pull towards the middle | pooling = learning together | regression to the mean = extremes calm down
u Rankings, ratings, prices per region.
m Little data, large pull. | By hand: 1 of 1 and 9 average tries at 50% → 55%. | Look at n of the winners.

=== st-mvn
i 1.88 m tall: fine. 55 kg: also fine. Both in one person: you would worry. Two normal values, one strange pair.
s Mean of each. | How do they swing together? | Distance with the matrix. | Large? Look at it.
w covariance matrix = the shape of the cloud | Mahalanobis = distance that knows the shape | Cholesky = the root of the matrix
u Outliers, Gaussian processes, finance.
m Tilted cloud, tilted ruler. | By hand: variances 4 and 9, no link: (2, 3) away → root of 2. | Look at pairs, not only at columns.

=== st-qq
i Someone says: "Let us assume it is normal." You have ten seconds to check that. Sort, compare, look at the ends.
s Sort. | Bell value for each place. | Draw both. | Look at the ends.
w QQ = quantile against quantile | KS = the largest gap | residual = what the model left over
u Checking models, comparing old and new data.
m Ends tell the truth. | By hand: middle of 5 values stands against 0. | A picture beats the test.

=== st-seqtest
i The test has been running for three days. You only want to have a quick look. And tomorrow. And the day after. What could go wrong?
s Decide on n and the looks before. | Choose the stricter limit. | Look only then. | Stop early for harm.
w peeking = looking before the end | alpha spending = sharing out the allowed error | always valid = correct at any time
u Every A/B test with a dashboard.
m Each look is a lottery ticket. | By hand: 20 looks → about 5 times as many false alarms. | Write the end date down on day one.

=== st-delta
i Clicks by views. So simple. And yet half of the world's A/B tests work out the error of it wrongly.
s Two sums per person. | Ratio of the sums. | What is left per person: clicks - R · views. | Its spread, by root n and mean views.
w ratio metric = sum by sum | unit = what was assigned | delta method = slope times spread
u Click rates, sales per visit, error rates.
m Count people, not views. | By hand: slope 2, error 0.1 → 0.2. | Not sure? Bootstrap people.

=== st-did
i The advert ran only in Austin. Sales went up. But it was summer, and they went up in Dallas, too. How much was the advert?
s Change in the group with it. | Change in the group without it. | Subtract. | Did they move alike before?
w natural experiment = life has made two groups | parallel trends = moving alike | counterfactual = what would have been
u Laws, adverts by city, new prices.
m Change minus change. | By hand: (12 - 10) - (9 - 8) = 1. | Always draw the time before.

=== st-dag
i Hospitals are full of sick people. So hospitals make you sick? Draw the arrow the other way round, and it makes sense.
s Write the things as words. | Arrows: what comes before what? | Common causes: include. | Common results: keep your hands off.
w DAG = a drawing with arrows and no circles | confounder = causes both | collider = is caused by both
u Choosing columns when you want causes.
m Cause in, result out. | By hand: A ← C → B: include C. | Draw first, calculate later.

=== st-iv
i Do courses raise pay? The motivated ones go, and they would earn more anyway. But this year places were given out by lottery. Thank you, lottery.
s What pushes by chance? | Does it move the cause? | Only this way? | Divide.
w instrument = the push from outside | compliers = those who follow the push | exclusion = no other way
u Economics, tests where people do not obey.
m Divide the two pushes. | By hand: 10 by 0.5 = 20. | Tell the story of the push. Do others believe it?

=== st-interfere
i You test a new game with half of the class. But the children talk to each other in the break. Now all of them know it.
s What do both groups share? | Could one take from the other? | Give chance to larger units. | Compare whole with whole.
w spillover = the effect leaks out | cluster = a group that is kept together | SUTVA = everyone for themselves
u Taxis, delivery, markets, social apps.
m Same pie? | By hand: 100 drivers, whoever asks: at most 100 rides. | Ask: what if everyone gets it?

=== st-hte
i The medicine helps on average a little. A little for each one? Or a lot for some and nothing for the rest? The doctor would like to know.
s Name the groups before. | Effect for each with interval. | Compare the effects. | Confirm in new data.
w heterogeneous = different for different people | interaction = it depends | confirm = check again on new data
u Medicine, personal offers, product tests.
m Average of whom? | By hand: 0.5 · 10 + 0.5 · (-10) = 0. | Few questions, asked before.

=== st-autocorr
i It rained yesterday. Will it rain today? More likely than usual. The days hold hands, and that makes them count less.
s Shift by one day. | Correlate. | How far does it reach? | Calculate with fewer "real" days.
w lag = the shift | effective n = what the data is really worth | block = days kept together
u Weather, prices, sales, sensors.
m Same friend, ten times. | By hand: rho 0.5 → a third of n is left. | Levels wander, changes tell.

=== st-extreme
i How high must the wall be? You have 50 years of data. The wall should hold for 200. You have to look past what you have seen.
s Take the largest of each year. | Fit a curve for maxima. | Read off for your number of years. | Add a margin.
w return period = once in so many years on average | Gumbel = a curve for maxima | winner's curse = the best was also lucky
u Floods, load on servers, choosing the best model.
m More tickets, larger prize. | By hand: chance in 10 years of a 10-year event: 65%. | Test the winner once more.

=== st-capture
i Nobody can count the fish. But you can put a red dot on 50 of them, and come back next week.
s Catch and mark. | Let them mix. | Catch again, count the marked ones. | Multiply and divide.
w recapture = catch again | overlap = found by both | coverage = the share you have seen
u Animals, bugs, search quality.
m The overlap tells the size. | By hand: 10 · 10 / 2 = 50. | Two looks must be independent.

=== st-meta
i One study says coffee is healthy, the next says it is not. Which one do you believe? None of them alone. All of them together.
s Collect all, also the boring ones. | Effect and error. | Weight = 1 by error squared. | Do they agree with each other?
w forest plot = all studies below each other | funnel = the picture that shows gaps | heterogeneity = studies really differ
u Medicine, many A/B tests of one idea.
m Exact voices count more. | By hand: 1 (weight 1) and 4 (weight 2) → 3. | Ask for the drawer.

=== st-decision
i Umbrella or not? You decide it every morning in two seconds. The same calculation decides about factories.
s What can you do? | What can happen, how likely? | What is each case worth? | Multiply, add, compare.
w utility = what it is worth to you | loss = what it costs | value of information = the worth of knowing more
u Thresholds of models, tests, investments in knowledge.
m Chance times worth. | By hand: 0.1 · 50 - 0.9 · 5 = 0.5. | Can it ruin you? Then do not average.

=== st-taylor
i You are blindfolded on a hill. You feel the slope under your feet, and how it bends. You can guess where the next step lands. Not where the next kilometre does.
s Value at the point. | Slope times step. | Half the bend times step squared. | How far may you trust it?
w order = how many terms | linearise = replace by a line | curvature = the bend
u Optimisers, errors, physics.
m Flat garden, round earth. | By hand: root of 104 ≈ 10 + 4/20 = 10.2. | Small step, small lie.

=== st-hessian
i You stand on a pass in the fog. In front and behind it goes down, left and right it goes up. You feel flat ground and think: I have arrived.
s Is the slope zero? | Bend in each direction. | All upwards? Bowl. | Compare steepest and flattest.
w Hessian = table of all bends | saddle = up and down at once | conditioning = how uneven the valley is
u Optimisers, understanding training.
m Feel in every direction. | By hand: x² - y²: bends 2 and -2 → saddle. | Flat is not finished.

=== st-jacobian
i You blow up a balloon with dots on it. The dots move apart. Nobody took any away, and yet it looks emptier.
s Slope of each output by each input. | Put into a table. | Determinant: how much is it stretched? | Divide the density by it.
w Jacobian = table of slopes | change of variables = a new ruler | flow = a chain of stretches that can be undone
u Generative models, physics, sampling.
m Stretch the dough, thin the raisins. | By hand: x = 3z → density by 3. | Do the parts still add up to 1?

=== st-lagrange
i 20 metres of fence, and you want the largest garden for your chickens. Long and narrow, or square?
s What should be large? | What is the condition? | Slopes in the same direction. | Solve, and read lambda.
w constraint = the condition | multiplier = its price | KKT = the rules for conditions with "at most"
u SVM, budgets, regularisation.
m The tight leash points to the sausage. | By hand: x + y = 10, largest x · y → 5 and 5. | Lambda is a price.

=== st-fisher
i Two witnesses. One says: "It was 9:14." The other: "Some time in the morning." Both may be right, but one gives you more.
s Write the log-likelihood. | Find the top. | How strongly does it bend there? | 1 by the root is the error.
w information = how much the data tells | bound = the limit | efficient = reaches it
u Error bars of models, planning experiments.
m Needle or plateau. | By hand: bend 25 → error 0.2. | Software gives you the errors from exactly this.

=== st-bounds
i "How many test cases do we need?" You do not know the data yet. But you know that each answer is right or wrong. That is enough for a promise.
s Between which limits? | How far off may it be? | How sure do you want to be? | Work out n.
w bound = a limit that holds | concentration = means stay close together | union bound = share the risk among many
u Test sets, learning theory, bandits.
m A promise, not a forecast. | By hand: n grows with 1 by e². | Half the error, four times the work.

=== st-mutual
i Correlation asks: "Is it a line?" Mutual information asks: "Does it help me guess?" The second question is the more honest one.
s How unclear is y? | How unclear is y if you know x? | The difference. | Compare with shuffled data.
w bit = one yes-or-no question | nat = the same with ln | dependence = any connection
u Choosing columns, understanding networks.
m Saved questions. | By hand: x tells y completely, 4 cases → 2 bits. | Search with it, explain with a picture.

=== st-walk
i Up, down, up, up, down. Someone sees a trend in it, draws a line and buys. It was a coin.
s Is there a drift? | Drift grows with n, luck with root n. | Compare the two. | Simulate a few to train your eye.
w drift = the steady part | volatility = the size of the steps | ruin = reaching zero
u Prices, diffusion models, noise in training.
m Root of n. | By hand: 900 steps → 30. | First show me it is not a coin.

=== st-queue
i The supermarket is fine at ten. At five there are only a few people more, and the queue reaches the milk. It is not magic. It is a formula.
s How many come per hour? | How many can one serve? | Divide: how busy? | Plan for 70 to 80%.
w utilisation = how busy | throughput = jobs per hour | Little's law = inside = rate · time
u Servers, support, hospitals.
m Leave some air. | By hand: 75% → 3 jobs of waiting. | 100% busy means endless waiting.

=== st-varred
i How likely is it that the dam breaks? Simulate a billion years, and wait? Or simulate only bad years, and count honestly how rare they are.
s Where does it matter? | Sample there. | Weight = true by used density. | Is any weight a giant?
w importance = sampling where it counts | weight = the correction | control variate = a helper with a known mean
u Risk, rare failures, reinforcement learning.
m Go there, but confess it. | By hand: sampled 10 times too often → weight 0.1. | One giant weight? Start again.

=== st-copula
i Two houses, each burns down once in a thousand years. Both at once? Never. Unless they stand wall to wall.
s Shape of each one alone. | Turn into places. | How do the places move together, also at the end? | Put them together.
w marginal = the shape of one alone | copula = the glue between them | tail dependence = disasters together
u Risk, insurance, making realistic data.
m Clothes and dance. | By hand: independent: 1% · 1% = 1 in 10,000. | Ask for the worst day, not for the average one.

=== st-bayesab
i The boss does not ask: "How surprising would the data be if nothing were going on?" She asks: "Is B better? And what if not?"
s Prior from old tests. | Add hits and misses. | Draw many pairs. | Count wins, measure the loss.
w posterior = belief after the data | expected loss = what being wrong costs | credible interval = lies in it with 95%
u Product tests, prices, adverts.
m Chance and cost. | By hand: B wins 950 of 1000 draws → 95%. | Decide when the loss is too small to matter.

=== st-ot
i Last year's ages and this year's. Different? By how much? "On average everyone is 1.3 years older" is an answer that people understand.
s Two piles. | Sort both. | First with first, and so on. | Mean distance.
w transport plan = who goes where | earth mover = another name for it | overlap = where both have something
u Drift checks, generative models, matching.
m Amount times way. | By hand: 1, 2 to 2, 4: (1 + 2) / 2 = 1.5. | Understandable unit: the unit of the data.

=== st-fourier
i The sales jump about. A mess? Put on the right glasses: one weekly swing, one monthly swing, and a bit of noise.
s Take away the mean. | FFT. | Where are the peaks? | 1 by frequency is the length.
w frequency = swings per time | spectrum = how strong each wave is | FFT = the quick way to get it
u Seasons, sound, sensors.
m Prism for signals. | By hand: frequency 0.25 per day → every 4 days. | Measure at least twice per swing.

=== st-game
i Two bakeries. One lowers the price, the other must follow. In the end both earn less than before, and neither can go back alone.
s Who decides? | What does each get in each case? | Best answer to each choice of the other. | Where do the answers meet?
w strategy = a plan for each case | equilibrium = stable point | mixed = with chance
u Prices, auctions, GANs, self-play.
m What would you do if they do that? | By hand: a dominant choice wins in every column. | Change the game if the end is bad.

=== st-outcomes
i "Either it rains or not, so 50 to 50." Two cases, but not equally likely. Your grandmother knows that. Many clever people forget it.
s Write down all cases. | Equally likely? | Mark the wanted ones. | Divide.
w outcome = one case | event = the cases you want | sample space = all cases
u Games, tests, planning.
m All cases on the table. | By hand: coin twice: HH HT TH TT → one head: 2 of 4. | Few cases: list them. Many: simulate.

=== st-cdf
i "When will I be done?" "Half of the people need 26 minutes, nine out of ten less than 52." This answer comes from a single curve.
s Sort. | Give each value its place divided by n. | Draw. | Read up or sideways.
w CDF = the cumulative curve | ECDF = the same from data | inverse = read sideways
u Waiting times, comparing groups, making random numbers.
m How many are in already? | By hand: 3, 5, 9 → at 5 it is 2/3. | Steep is crowded.

=== tx-meanlies
i Two men, one chicken. On average each had half. One is hungry.
w mean = total divided by number | typical = what most are like
u Incomes, prices of houses, waiting times, and reading the news.
m The seesaw | 2, 2, 2, 1: mean 1.75. | Balance point, not portrait.

=== tx-geo
i The fund won 50 and lost 50. "So nothing happened."
w factor = what you multiply with | compound = growth on top of growth
u Returns, inflation, growth of users, and learning rates that shrink step by step.
m Gears | 1.2 and 1.2: together? 1.44. | Growth: multiply, then root.

=== tx-trimmed
i A sensor says 400 degrees for one second. The daily average is ruined.
w trim = cut off the ends | robust = not easily disturbed
u Marks from judges, prices from many shops, and running times of a program.
m Figure skating | 1, 5, 6, 7, 30 without ends: 6. | Rule first, then cut.

=== tx-cv
i The cows differ by 30 kilos, the mice by 3 grams. Who is more regular?
w relative = in relation to the size | precision = how small the spread is
u Comparing how steady machines are, how hard products are to plan, and how exact lab methods are.
m One minute late | Mean 200, spread 20: 0.1. | Spread by mean.

=== tx-zeros
i 700 of 1,000 people bought nothing. The average basket is 4 dollars. Which basket?
w zero-inflated = more zeros than normal | process = the thing that makes the data
u Purchases, claims of an insurance, rain per day, and visits to a doctor.
m The pond | Half never buy, the others 2 each: mean 1. | Whether, then how much.

=== tx-bayesodds
i A positive test for a rare illness. The heart stops. Then you do one multiplication.
w odds = chances for against chances against | likelihood ratio = strength of a clue
u Medical tests, spam filters, warnings of machines, and judging clues.
m The detective | 1 to 1 and strength 3: 75 percent. | Odds times strength.

=== tx-prosecutor
i A woman was sent to prison because two such events were "one in 73 million". She was innocent.
w conditional = if something else is true | fallacy = a mistake in thinking that feels right
u Reading news about courts and DNA, medical tests, and alarms for fraud.
m Four legs | P(wet if rain) 1. P(rain if wet)? Less, there are sprinklers. | Never turn it round.

=== tx-regmean
i On the cover of the magazine this month, out of the top ten the next.
w regression to the mean = extremes come closer to the middle | luck = the part that does not repeat
u Sports, shares, pupils who get extra lessons, and judging a new measure.
m Best meal | Half skill, half luck, 10 above: next time about 5 above. | Extreme, then nearer.

=== tx-gambler
i In Monte Carlo in 1913 black came 26 times in a row. People lost millions on red.
w independent = one does not change the other | streak = the same several times in a row
u Games of chance, sales talks about "it must come now", and judging a lucky start.
m No diary | 3 children, all girls: next a boy? About half. | No memory.

=== tx-birthday2
i "The chance is one in a million." And then it happens on Tuesday.
w collision = two get the same value | pair = two together
u Order codes, file names, hashes, and random ids in databases.
m A class of 30 | 10,000 values: double after about 118. | Root of N.

=== tx-coupon
i You have 49 of 50. Your parents hope it will be over soon. No.
w expected = on average over many tries | rare = the part that takes long
u Collecting examples of every kind, testing all paths of a program, and planning surveys.
m Sticker album | Dice, all six sides: 14.7 throws. | The end is dear.

=== tx-secretary
i Flats, cars, partners. You see one after the other, and gone is gone.
w stop = decide and end the search | threshold = the level to beat
u A nice puzzle for interviews, and thinking about "explore first, then decide".
m Mushroom path | 10 flats: look at 3, then choose. | Learn first, then jump.

=== tx-inspection
i The company says: on average every 10 minutes. You say: never.
w length bias = long things are met more often | paradox = looks wrong and is right
u Waiting times, sizes of classes and groups, and how long customers stay.
m Darts | Gaps 2 and 8: chance to land in the 8? 80 percent. | Long gaps catch you.

=== tx-power2
i The study found nothing. It had 14 people. It could not have found an elephant.
w power = chance to find a true effect | underpowered = too few people
u Planning tests of a page, medical studies, and judging "we found no difference".
m The candle | Half the effect needs how many people? Four times as many. | Plan the light first.

=== tx-winner
i Every test wins, and at the end of the year nothing is better.
w inflation = larger than it is | replication = doing it again
u Tests of new pages, reading studies, and planning with the result of a small trial.
m The auction | Test says +8, the repeat +3: believe? Nearer to 3. | Found means enlarged.

=== tx-equivalence
i The cheaper medicine should be as good as the dear one. "We found no difference" is not enough.
w margin = the difference that does not matter | equivalence = equal enough
u Cheaper medicines, replacing an old system, and swapping a large model for a small one.
m The mouse | Range -0.3 to 1.4, margin 1: proven? No. | Margin before the data.

=== tx-confounder
i Children with larger feet read better. They are older.
w common cause = drives both | adjust = compare like with like
u Reading studies about food and health, and explaining why sales changed.
m Two clocks | Firemen and damage: who drives both? The size of the fire. | Look for the third.

=== tx-collider
i "In our company the friendly ones are less clever." Both were a reason to hire them.
w collider = a result of two causes | gate = who gets into the data
u Hospital data, hiring data, reviews, and choosing which columns to adjust for.
m The club | Small and in the club: probably? Rich. | Do not select on results.

=== tx-mediator
i "If you take out the blood pressure, the medicine does nothing!" Of course not.
w mediator = lies between cause and effect | total effect = through all ways
u Studies on health, effects of adverts, and explaining why something works.
m The domino | Adverts > visits > sales: adjust for visits? No. | Before: adjust. Between: leave.

=== tx-matching
i Those who take the vitamin live longer. They also have more money and a dog.
w twin = a similar one without treatment | observational = you only watched
u Judging a programme when no experiment was possible, in health, schools and marketing.
m The sister | Treated 30, 50, twins 28, 49: difference 1.5. | Like with like.

=== tx-rdd
i One point more, and life goes another way. For research that is a present.
w cutoff = the limit | jump = the difference right at the limit
u Scholarships, age limits, prices with a threshold, and rules based on a score.
m Neighbours | 59 earns 30, 60 earns 34: effect? About 4. | Close to the line.

=== tx-synthetic
i One city, one law, one chance. Who do you compare it with?
w donor = one of those that are mixed | placebo = the same test where nothing happened
u New laws, a price change in one country, and an advert in one city.
m The double | Before: both 10. After: 15 and 12: effect 3. | Fit before, gap after.

=== tx-switchback
i The new prices win the test and lose in real life. The test groups fought for the same cars.
w interference = one group changes the other | carry-over = the past is still working
u Taxis, food delivery, prices in a market, and shared stock.
m Radio | 24 hours, blocks of 2: units? 12. | One city, one version at a time.

=== tx-sequential
i The boss asks on day two: "And? Who is winning?"
w bar = the limit to cross | spending = dividing the 5 percent over the looks
u Tests of web pages that run for weeks, and medical trials with checks on the way.
m The soup | 5 looks, each at 5 percent: wrong about 14 percent. | Look often, bar higher.

=== tx-cupedsimple
i Large customers and small ones: their difference drowns your small effect.
w covariate = something known before | variance = the squared spread
u Tests on websites with regular users, and studies with a measurement before the start.
m The cat | Correlation 0.9: noise left 1 - 0.81 = 19 percent. | Take out what you knew.

=== tx-logodds
i 50 becomes 67, and the paper writes: twice as dangerous.
w odds = for against against | odds ratio = one odds divided by another
u Reading medical studies, and explaining the numbers of a logistic regression.
m Betting office | Chance 20 percent: odds 1 to 4. | Rare: the same. Common: not.

=== tx-absrel
i "Sausage raises the risk by 18 percent." From 5 in 100 to 6 in 100.
w relative = compared with before | absolute = in people
u News about health, adverts, and reporting the effect of a change at work.
m Half price | From 20 to 10 in 100: needed? 10. | Out of how many?

=== tx-sens
i A positive result. First count to ten, then count people.
w sensitivity = finds the ill | specificity = leaves the healthy alone
u Medical tests, fraud alarms, spam filters, and every model for rare events.
m Bottle caps | Ill 100, found 80; false 20: alarm right? 80 percent. | Rare things, many false alarms.

=== tx-likert
i Half of the guests love it, half hate it. The report says: medium.
w ordinal = has an order, no fixed distances | top box = share of the best answers
u Surveys, course feedback, reviews with stars, and ratings of AI answers.
m The race | 1,1,5,5: mean 3, and nobody said 3. | Show the bars.

=== tx-nps
i From 12 to 18! With 50 answers that is weather.
w promoter = says 9 or 10 | detractor = says 0 to 6
u Customer surveys in companies, and asking a good question when somebody shows an NPS.
m Thick lines | 50, 20, 30: NPS 20. | Ask for the number of answers.

=== tx-stratified
i 50 people asked by chance, none of them over 70. The product is a hearing aid.
w stratum = a group, a layer | proportional = as in the whole
u Surveys, splitting data for a model, and testing with a rare class.
m Layer cake | 600 and 400, sample 50: 30 and 20. | A part from each layer.

=== tx-cluster
i 10,000 rows, 12 hospitals. How many observations do you have? Nearer to 12.
w cluster = a natural group | design effect = how much you lose
u Schools, hospitals, several clicks by one user, and several photos of one patient.
m The family | 50 clicks of 5 people: closer to 5 than to 50. | Count the groups.

=== tx-errorprop
i Before 100 plus or minus 3, after 104 plus or minus 4. Is 4 a real change?
w propagate = pass on | quadrature = adding squares
u Lab measurements, differences between two polls, and key numbers made of several parts.
m Triangle | 5 and 12: 13. | Square, add, root.

=== tx-simulate
i "What is the chance that the largest of three dice is larger than the other two together?" Ask the computer.
w simulation = playing it on the computer | share = hits divided by games
u Checking a formula, waiting lines, risks of a project, and interview puzzles.
m Board game | How do you simulate rain at 30 percent? random() < 0.3. | Play, count, divide.

=== tx-lognormal
i The middle house costs 280,000. The average house 410,000. Which one do you see from your window?
w multiplicative = by factors | tail = the long thin end
u House prices, incomes, time spent on a page, and file sizes.
m Chance multiplies | Middle of exp(2)? About 7.4. | Log first, then bell.

=== tx-powerlaw
i Followers, cities, words, earthquakes. Always the same picture.
w rank = the place | heavy tail = huge values are not that rare
u Cities, words in texts, visitors of websites, sales of books, and followers.
m Books | Place 5 of 600: 120. | No typical size.

=== tx-mixture
i Delivery times: 2 days and 9 days. The average of 5.5 has never happened.
w latent = hidden | mixture = several groups in one pot
u Waiting times with two kinds of customers, sizes, and measurements from two machines.
m The choir | 1, 2, 9, 10: mean 5.5. | Two hills, two groups.

=== tx-robustreg
i One typing error, and the trend points to the moon.
w slope = how steep | robust = not impressed by single points
u Sensor data with errors, prices with typing mistakes, and small data sets.
m The vote | Slopes 1, 1, 1, 9: middle 1. | Middle instead of square.

=== tx-interaction
i "Does the discount work?" For new customers yes, for old ones it only costs money.
w interaction = one effect depends on another | parallel = the same effect everywhere
u Medicines that work differently for groups, adverts, and prices by season.
m Salt | Tired +20, rested -20: average 0. | Ask: for whom?

=== tx-dummy
i The model wants numbers. "Texas" is not a number.
w reference = the one compared with | dummy = a column of 0 and 1
u Regressions with cities, weekdays, brands or groups.
m Light switches | Weekdays: 6 columns. | One less than kinds.

=== tx-residcheck
i The numbers say "excellent". The picture says "too low, too high, too low".
w residual = true minus predicted | funnel = the spread grows
u After every regression, before you believe its numbers.
m The tent | Errors +2, -2, -2, +2: shape? A U. | Cloud good, pattern bad.

=== tx-extrap
i According to this line you will be 2 metres 68 at the age of thirty.
w extrapolate = go on outside | range = from the smallest to the largest value
u Forecasts, prices of unusual houses, and models used in a new country.
m End of the map | Data from 0 to 40 degrees, question at 70: careful. | Dashed means guessed.

=== tx-weibull
i "Change it every year, to be safe." For light bulbs right, for chips the opposite.
w hazard = the risk right now, if it still works | wear = getting worse by use
u Machines, batteries, hard disks, and deciding when to service something.
m The car | Risk always the same: k? 1. | Why does it break? Then decide.

=== tx-poissoncheck
i "Accidents have doubled!" From 3 to 6.
w count = whole number of events | rare = many chances, few hits
u Accidents, calls per hour, errors on a server, and ill people per week.
m Raindrops | Mean 9: usual 3 to 15. | Root of the mean, times two.

=== tx-controlchart
i Red, green, red. Every Monday somebody has to explain an arrow that means nothing.
w common cause = the normal noise | special cause = something has happened
u Machines, the quality of data loads, waiting times, and key numbers of a team.
m Crying or screaming | Mean 50, spread 4: limits 38 and 62. | Inside: leave it.

=== tx-kappa3
i "Marks and income are linked!" With 0.2. Your marks do not decide your life.
w r = strength of a straight link | explained = moves along with it
u Reading studies, choosing features, and judging tests that claim to predict success.
m Tall parents | r 0.1: 1 percent. | Square it before you talk.

=== tx-pvalue-dist
i Twenty ideas tested, one "significant". The press release is being written.
w uniform = all equally likely | p-hacking = trying until it fits
u Many tests at once: genes, features of a model, or many versions of a page.
m Die with 20 sides | 200 tests, no effect: 10 hits. | Flat means nothing.

=== tx-weightedp
i "Somebody has to win." True. The question is what you pay for it.
w expected = average over very many times | ruin = a loss you do not recover from
u Prices of insurance, choosing between projects, bets, and stock planning.
m Thousand Saturdays | Die: 1 to 6, expected 3.5. | Chance times value, add up.

=== tx-moe
i "They only asked 1,000 people, there are 330 million of us!" That is fine, if chance chose them.
w margin of error = plus or minus | poll = asking a sample
u Election polls, customer surveys, and planning how many people to ask.
m The spoon | 2,500 people: 2 percent. | One by root n.

=== tx-peakweek
i "Best Tuesday ever!" You have 40 shops, 7 weekdays and 12 numbers.
w maximum = the largest | record = the best so far
u Records, comparing shops of different size, and choosing the best of many models.
m School and class | One die: 3.5. Best of two: 4.5. | Many tries, high peak.
`);
