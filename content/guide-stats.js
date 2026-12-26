/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== descriptive
i Six friends compare their pay: 40, 42, 45, 47, 50 and 400. Someone says "On average we earn 104." It is true, and it describes nobody. Five of them earn less than half of that. A single number can be correct and still mislead you. This lesson shows which number to trust.
d The boxes are the values, sorted from small to large. The marked one is in the middle. It does not care how far away the last value is.
s Sort the values: 20, 22, 23, 25, 90. | The median is the one in the middle: 23. | The mean is the sum divided by five: 180 / 5 = 36. | Now change 90 to 900. The mean jumps to 198. | The median is still 23. That is why it is the safer choice when values are extreme.
w mean = the sum divided by how many there are | median = the middle value | standard deviation = the usual distance from the mean | skewed = with a long tail on one side
c «pay.mean()» gives 104 and «np.median(pay)» gives 46. The gap tells you that something extreme is in there. | «pay.std(ddof=1)» is the spread, calculated for a sample. | The last lines draw a fence around the middle half of the data and print what lies outside: 400.
u House prices, salaries, waiting times, and every first look at a new column.
m Mean = seesaw, median = the one in the middle seat. | By hand: 1, 2, 3, 4, 90 → mean 20, median 3. | Far apart? Say both, and draw it.

=== counting
i Your phone lock has four digits. How many codes are there? You could write them all down, but you do not need to. Ten choices for the first digit, ten for the second, and so on: 10 × 10 × 10 × 10. Counting without counting is the first step to understanding chance.
d Ask one question: does the order matter? For medals it does, because gold is not silver. For a team it does not, because the same three people are the same team.
s Eight runners. Who gets gold? Eight choices. | Who gets silver? Seven are left. | Who gets bronze? Six are left. So 8 × 7 × 6 = 336 ways. | Now you only want a team of three, without places. | The same three people were counted six times, so divide: 336 / 6 = 56 teams.
w factorial = n × (n - 1) × ... × 1, written n! | permutation = a choice where order matters | combination = a choice where order does not matter | outcome = one thing that can happen
c «perm(8, 3)» gives 336 and «comb(8, 3)» gives 56. | «combinations("ABC", 2)» lists 3 pairs, and «permutations» lists 6, because AB and BA are different. | The loop multiplies the chance that nobody shares a birthday so far. | With 23 people the chance of a shared birthday is above one half.
u Passwords, lottery chances, and finding out how many settings of a model you would have to try.
m Does the order matter? Yes: arrange. No: choose. | By hand: 3 of 5 people: in order 5 × 4 × 3 = 60, as a team 60 / 6 = 10. | Small case first: write them all down.

=== prob-rules
i "It will rain or it will be windy." "I pass the test and I get the job." "It does not break." In daily life you use or, and, not without thinking. With chances, each of these small words has its own calculation, and mixing them up is a very common mistake.
d The left circle is rain, the right one is wind. In the middle both happen. If you add both circles, you count the middle twice. That is why you take it away once.
s The chance of a six with one die is 1/6. | Two dice: a six on the first AND on the second is 1/6 × 1/6 = 1/36. | A six on the first OR the second: 1/6 + 1/6 - 1/36 = 11/36. | NO six at all: 1 - 11/36 = 25/36. | These three rules solve most questions.
w probability = a number from 0 (never) to 1 (always) | independent = one tells you nothing about the other | mutually exclusive = they cannot happen together | conditional = the chance if you already know something
c The code throws two dice 200,000 times and compares the result with the rule. | «high[A].mean()» looks only at the throws where the first die shows a six. The chance of a high total is then much larger. | With 100 parts that each work 99% of the time, the chance that at least one fails is 63%.
u Games, insurance, medical tests, and how reliable a machine with many parts is.
m "And" multiplies, "or" adds. | By hand: two dice, no six: 5/6 × 5/6 = 25/36. So at least one: 11/36. | "At least one"? Go through "none".

=== probability
i A test for a rare illness is 99% correct. You test positive. Are you ill with a chance of 99%? Almost everybody says yes, even many doctors. The true answer can be below 10%. This is not a trick. It comes from the many healthy people who are also tested.
d Start with 1,000 people. Only 10 are ill, 990 are healthy. Now look at the positive tests on both sides: 9 on the left and 50 on the right. Most of the positive ones are healthy.
s Take 1,000 people. 10 are ill. | The test finds 9 of them. | Of the 990 healthy ones, 50 get a false alarm. | Together there are 59 positive tests. | Only 9 of the 59 are really ill. That is about 15%.
w prior = what you believed before | evidence = the new fact, here the positive test | posterior = what you believe afterwards | base rate = how common something is in general
c «prior» is how common fraud is: 1 in 1,000. | «p_flag» is the chance of any flag, right or wrong. | The last line divides the true flags by all flags and gives about 9%. | Change «prior» to 0.1 and run it again. The answer jumps, although the test is the same.
u Medical tests, spam filters, fraud alarms, and any time you read "99% accurate".
m Imagine 1,000 people and count. | By hand: 1% ill, test 90% right, 9% false alarm → 9 true, 89 false. So 9 of 98 = 9%. | A rare thing stays rare, even after a positive test.

=== expected
i Someone offers you a game. It costs 1 euro. Mostly you lose, sometimes you win 5, very rarely 50. Should you play? You cannot know what happens tonight. But you can know what happens on average if you play a thousand times. That number is called the expected value.
d The bars show how often each result comes. The long one is losing. The tiny one is the large win. It is rare, yet it matters, because it is worth so much.
s Write down each result with its chance: -1 (90%), 5 (9%), 50 (1%). | Multiply each pair: -0.90, 0.45 and 0.50. | Add them up: 0.05. | So in the long run you gain 5 cents per game. | But in one evening you will probably lose. The average and the ride are two different things.
w expected value = the average over very many tries | variance = how much the results jump around | standard deviation = the root of the variance, in normal units | long run = after very many tries
c «(x * p).sum()» is exactly the calculation above. | «rng.choice(x, p=p, ...)» plays the game 1,000 times for 2,000 people. | Even after 1,000 games many people have lost money, although the average is positive. | The spread of a sum of 3 and 4 is 5, not 7, because ups and downs partly cancel.
u Insurance, games, prices, and deciding if a risk is worth it.
m The average of a very long evening in the casino. | By hand: win 10 with 1/5, lose 2 with 4/5 → 2 − 1.6 = +0.4. | Good on average can still ruin you once.

=== func-logs
i Fold a sheet of paper once and it is twice as thick. Fold it again, four times. After 42 folds it would reach the moon. Our heads are bad at such growth. A logarithm turns it around and asks a friendly question: how many folds did it take?
d The straight line grows by the same amount each time. The exponential starts slowly and then shoots up. The logarithm does the opposite: quick at first, then flatter and flatter.
s 10 × 10 × 10 = 1,000. | How many tens did you multiply? Three. | So the log of 1,000 to the base 10 is 3. | For 1,000,000 it is 6. The number is a thousand times larger, but the log only doubles. | That is why logs make huge ranges easy to look at.
w exponential = growing by the same percent each step | logarithm = how many times you multiplied | base = the number you multiply with | e = about 2.718, the natural base
c «np.log(a * b)» equals «np.log(a) + np.log(b)». Multiplying becomes adding. | 100 euros with 7% a year double after about ten years. | The incomes differ by a factor of 50. After the log the gap is only about 4. | The product of 2,000 small chances becomes 0 in the computer. The sum of their logs is a normal number.
u Loss functions, incomes, sound, earthquakes, and charts of things that grow quickly.
m The log counts the zeros. | By hand: log10 of 1,000 is 3. Times becomes plus: 100 × 1,000 → 2 + 3 = 5. | Growth in percent? Draw it on a log scale and look for a straight line.

=== distributions
i Measure the height of everyone in your street. Most are near the middle, a few are very tall or very short. Now count how many emails arrive each hour. That looks different: often few, sometimes many. Every kind of data has its own typical shape, and the shapes have names.
d The flat line is a single die: each number is equally likely. The hill is the average of many dice. Extreme averages are rare, because all dice would have to be extreme at once.
s Throw one die. All six numbers are equally likely. | Throw two and take the average. 3.5 is now more common than 1 or 6. | Throw fifty and take the average. Almost always you get something near 3.5. | Draw all these averages, and you see a hill. | This happens with nearly any starting shape. It is called the central limit theorem.
w distribution = how often each value appears | normal = the hill shape, also called bell curve | Poisson = counts in a fixed time | standard error = how much an average wobbles
c «rng.exponential» makes very uneven data. Its mean and median are far apart. | Then 5,000 averages of 50 values each are made. | For these averages, mean and median are nearly equal. The hill has appeared. | The measured spread fits the formula std / √n.
u It is the reason why averages, tests and confidence intervals work at all.
m Many small lucky things together make a bell. | By hand: one die: flat. Two dice: 7 is the most common, 2 and 12 are rare. | Single values may be wild, averages are tame.

=== normal
i Ana got 75 in maths. Leo got 82 in art. Who did better? You cannot tell from the numbers. In art nearly everyone gets high marks. You need to know how special each result is compared with the others. One small calculation makes them comparable.
d Most people are in the middle under the hill. The two dots mark one standard deviation to each side. About two thirds of all people are between them.
s In maths the average is 60 and the spread is 10. | Ana has 75. That is 15 above the average. | 15 / 10 = 1.5. She is one and a half spreads above. | In art the average is 75 and the spread is 5. Leo is 7 above, so 7 / 5 = 1.4. | Ana did slightly better compared with her group.
w z-score = how many spreads away from the average | bell curve = the hill shape | percentile = the share of people below you | standardise = turn values into z-scores
c «Z.cdf(k) - Z.cdf(-k)» gives the share between -k and k: 68%, 95% and 99.7%. | «maths.cdf(75)» tells you that 75 is better than about 93% of the class. | «inv_cdf(.9)» goes the other way: which mark do you need for the top 10%? | The last lines show that z-scores do not change the shape. Skewed data stays skewed.
u Comparing marks, finding unusual values, and preparing data for many models.
m 68, 95, 99.7. | By hand: mean 170, spread 10 → 95% lie between 150 and 190. | z above 3? Rare, or not a bell at all.

=== ci
i You ask 300 people, and 15% like your idea. Would it be exactly 15% if you asked the whole country? Surely not. It could be 12 or 18. An honest answer does not give one number. It gives a range and says how sure you are.
d Each dot is one study. They all measure the same thing, and each gives a slightly different answer. The dashed line is the truth. Most dots are near it, and one is quite far away.
s You measured 25 people. The average is 170 cm. | The spread is 8 cm. | Divide by the root of 25, which is 5: the average wobbles by 1.6 cm. | Go about two of these to each side. | You say: "between about 167 and 173 cm". That is your interval.
w interval = a range from low to high | margin = how far it goes to each side | standard error = how much an average wobbles | 95% confidence = the method is right 95 times out of 100
c «stats.t.ppf(.975, df=24)» gives 2.06 and not 1.96, because 25 people are few. | The loop repeats the study 3,000 times and counts how often the interval contains the true value. It is about 95%. | For the 15% of 300 people the margin is about 4 points.
u Surveys, medical studies, experiments, and comparing two models.
m A net and not an arrow. | By hand: mean 50, spread 10, n = 100 → 50 ± 2. | Does the net contain zero? Then you do not know the direction.

=== hypothesis
i Your friend says he can tell cola from pepsi. You give him ten cups. He gets nine right. Is he good, or was he lucky? You think: if he only guessed, how often would he get nine or more? Very rarely. So you start to believe him. That is all a statistical test does.
d You start at the top with a boring idea: nothing special is going on. Then you ask how strange your data would be. Very strange means you drop the boring idea. Not strange means you simply do not know.
s Group A has an average of 100, group B of 105. | Suppose the groups are really the same. | Mix all values and split them by chance into two groups. Note the difference. | Do this 4,000 times. | Count how often chance alone gives a difference as large as yours. That share is the p-value.
w null hypothesis = the boring idea that nothing is going on | p-value = how often chance alone gives a result this strong | significant = p is below a limit, often 0.05 | false alarm = you see something that is not there
c «rng.shuffle(both)» mixes the labels, so any difference is pure luck. | «np.abs(null) >= abs(diff)» marks the shuffles that were at least as extreme as the real data. | Their share is the p-value. | The last line gives the interval for the difference. It tells you more than the p-value alone.
u Medicine, experiments on websites, science, and quality control.
m Suppose nothing is going on. How strange is this then? | By hand: 5 heads in 5 throws: 1/32 = 3%. | Small p = surprising. Not = important.

=== tests-which
i In a toolbox lie a dozen screwdrivers. You do not try them all. You look at the screw. With statistical tests it is the same. Look at your data first: is it numbers or groups? Two groups or more? Then only one tool is left.
d Ask what your outcome is. Go to that box. The list below it tells you the right test for your situation.
s You measure 30 people before and after a course. | The outcome is a number. | There are two measurements, but of the same people. | So you take the paired t-test. It looks at the change of each person. | If you used the ordinary t-test, the differences between people would hide the effect.
w t-test = compares two averages | paired = the same people measured twice | ANOVA = compares three or more averages | chi-square = compares counts in groups
c The same data is tested twice. Unpaired, the effect is hard to see. Paired, it is very clear. | «f_oneway(a, b, c)» compares three groups at once. | «chi2_contingency(table)» compares yes and no in two groups. | «mannwhitneyu» uses only the order of the values, so it works for skewed data.
u Whenever you want to compare groups and need more than a feeling.
m Two averages: t. Counts: chi. Many groups: F. Unsure: shuffle. | By hand: the same people before and after? Subtract first, then one t-test. | First say what one row is.

=== causation
i In summer more ice cream is sold, and more people get sunburn. Does ice cream burn the skin? Of course not. The sun does both. In your data, though, ice cream and sunburn go up and down together perfectly. The data does not tell you why.
d The weather is at the top. It causes both things below. If you only see the two lower boxes, you may think that one causes the other.
s You see that A and B move together. | Ask: could A cause B? | Ask: could it be the other way round? | Ask: is there a third thing behind both, such as the weather? | Ask: did you look only at a special group? Only after these questions may you think about a cause.
w correlation = moving together | cause = one makes the other happen | confounder = a third thing behind both | experiment = you change one thing and see what happens
c A U shape has a correlation of almost zero, although x and y are tightly connected. Always draw your data. | «ice» and «sun» are both made from «heat», so they move together. | When heat is taken away, almost nothing of the connection is left.
u News headlines, health advice, and every time someone says "people who do X live longer".
m Storks and babies. | By hand: ice cream and sunburn go together. Who is the third one? The sun. | An extreme result? Next time it will be more normal, all by itself.

=== power
i You look for your keys in a dark room with a weak torch. After one minute you say "they are not here". Are they not there, or was your light too weak? A study with too few people is a weak torch. It finds nothing, and you learn nothing.
d The line that rises quickly is a large effect. You find it with few people. The slow line is a small effect. You need many more people before you have a good chance to see it.
s You think a new method helps a little. | Ask how small an effect would still be worth it. | Put it into the formula. A medium effect needs about 64 people per group, a small one about 400. | If you can only get 20, you will find a medium effect only about one time in three. | Then it may be better not to start, or to measure something clearer.
w power = the chance to find an effect that is really there | effect size = how large the difference is | sample size = how many people or things you measure | miss = the effect is there, but you do not see it
c «n_per_group» is the formula. Look how fast the number grows when the effect gets smaller. | «simulate» pretends to run the study 2,000 times and counts how often it finds the effect. | The last line shows a trap. When small studies do find something, they usually report it too large.
u Planning any experiment, before you collect the first data point.
m To see a mouse you need better glasses than for an elephant. | By hand: half the effect → four times as many people. | No result? Ask if you could have seen it at all.

=== abtest
i You want to know if a green button works better than a red one. Your team argues for an hour. Nobody knows. So you let the visitors decide. Half of them see green, half see red, by pure chance. After two weeks you count.
d Visitors are split by chance into two groups. Everything else is the same. So if one group buys more, the button is the only explanation left.
s Decide what you will measure. Only one thing. | Work out how many visitors you need, and write it down. | Split the visitors by chance. | Wait until the planned number is reached. Do not stop early. | Compare: 10% against 11%. Work out if luck could explain it.
w control = the old version | variant = the new version | randomise = split by chance | peeking = looking at the result too early and stopping
c «sample_size(0.10, 0.01)» says that about 14,700 people per group are needed to see a change from 10% to 11%. | «two_prop» compares the two shares and gives the difference and the p-value. | With 1,500 against 1,650 buyers out of 15,000 each, the p-value is small, so luck is not a good explanation.
u Websites, apps, emails, and medicine, where it is called a randomised trial.
m Decide first when to stop. | By hand: 2.0% against 2.2% → about 80,000 people per side. | Do not peek every day. You will find something that is not there.

=== linalg
i How do you find the right film for a person? Describe the film with numbers: how much action, how much romance. Describe the person with numbers too: how much they like each. Multiply the matching numbers and add them up. A high result means a good match. This tiny calculation runs nearly all of AI.
d The first two rows describe the film and you. In the third row the matching numbers are multiplied. Added together they give 0.87, a good match.
s The film: action 0.9, romance 0.1, comedy 0.3. | You: action 0.8, romance 0.0, comedy 0.5. | Multiply each pair: 0.72, 0.00 and 0.15. | Add them up: 0.87. | Do the same for every film and recommend the one with the highest number.
w vector = a list of numbers that describes something | matrix = a table of numbers, many vectors together | dot product = multiply the pairs and add | cosine similarity = do they point in the same direction?
c «X @ w» does this calculation for every customer at once. | «cosine» divides by the lengths, so only the direction counts. (1, 1) and (5, 5) point the same way, so the result is 1. | (1, 0) and (0, 1) have nothing in common, so the result is 0.
u Recommendations, search, neural networks, and language models, where words are vectors.
m The dot product asks: do we point the same way? | By hand: (1, 2) · (3, 4) = 3 + 8 = 11. | Zero? They have nothing to do with each other.

=== matrix-ops
i Take a photo on your phone. You can turn it, stretch it or flip it. Each of these actions can be written as a small table of four numbers. The table is called a matrix. So a matrix is not a boring list. It is something that acts.
d The first column of the matrix tells you where the point (1, 0) goes. The second column tells you where (0, 1) goes. Once you know these two, you know where everything goes.
s Take the point (1, 1). | Turn it a quarter to the left: it becomes (-1, 1). | Stretch the original to twice the width: (2, 1). | Now turn first and then stretch: (-2, 1). | Stretch first and then turn: (-1, 2). It is not the same. The order matters.
w matrix = a table of numbers that moves points | inverse = the action that undoes it | determinant = how much an area grows | rank = how many really different columns there are
c «stretch @ turn @ p» is read from right to left: first turn, then stretch. | «np.linalg.inv(turn)» turns back. | «flat» squashes everything onto one line. Its determinant is 0, and nothing can undo it. | «np.linalg.solve(A, b)» finds the x that fits, without calculating an inverse.
u Pictures, 3D games, robots, and each layer of a neural network.
m A matrix is a verb. | By hand: [[0, −1], [1, 0]] sends (1, 0) to (0, 1): a quarter turn. | Shapes: inner numbers equal, outer ones stay.

=== bootstrap
i You have one bag with 80 waiting times and want to know how sure your median is. You cannot collect new data every day. So you do something that feels like cheating: you draw from your own bag, again and again, and put each one back. It works surprisingly well.
d Begin with your sample. Draw the same number of values from it, and always put each one back. Work out your number, write it down, and do it thousands of times. The middle 95% is your range.
s You have the values 3, 5, 8. | Draw three times with putting back: maybe 5, 5, 8. The median is 5. | Again: 3, 8, 8. The median is 8. | Do this 5,000 times and collect the medians. | Cut off the lowest and highest 2.5%. What remains is your interval.
w resample = draw from your own data | with replacement = put each one back after drawing | percentile = the value below which a certain share lies | paired = compare on the same rows
c «rng.integers(0, len(x), (runs, len(x)))» chooses 5,000 sets of row numbers. | «stat(x[i], axis=1)» works out the median for each set. | «np.percentile(..., [2.5, 97.5])» cuts off the ends. | The second part draws the same rows for both models, so the comparison is fair.
u For medians, ratios, AUC and any number without a simple formula.
m Draw again from your own hat. | By hand: 3, 5, 9 → perhaps 5, 5, 3 → mean 4.3. A thousand times. | No formula for your number? This one always works.

=== mle
i A detective finds large footprints, a cigar and a torn ticket. Which suspect makes these clues the least surprising? She picks that one. Choosing the settings of a model works in the same way. You ask which settings explain best what you have seen.
d On the bottom line are all possible coins, from "never heads" to "always heads". The height says how well each coin explains 7 heads in 10 throws. The top is at 0.7.
s You threw a coin ten times and got 7 heads. | Is it a fair coin with 0.5? Possible, but not the best explanation. | Is it a coin with 0.9? Then 7 would be too few. | Try all values in between. | The best is 0.7, exactly the share you saw.
w likelihood = how well the settings explain the data | maximum likelihood = take the settings that explain it best | log-likelihood = the same with a log, so you can add | prior = what you believed before
c «ll» is the log-likelihood for 99 different coins, and «argmax» finds the best one. | «nll» is the negative version, because computers prefer to look for the lowest point. | «minimize» finds a mean near 5 and a spread near 2, the same as the known formulas. | The last line shows that log loss is the same idea.
u Behind most loss functions, from linear regression to language models.
m Which story makes what I see least surprising? | By hand: 7 heads of 10: p = 0.7 fits better than 0.5. | Multiply small numbers? Add their logs.

=== bayes-inf
i You move to a new town. A friend says the bakery on the corner is good. You believe it a little. The first bread is great, the second too. Now you believe it more. The tenth is burnt, and you are a little less sure. You update your belief with each piece of evidence. That is Bayesian thinking.
d What you believed before meets what you saw. Together they give what you believe now. Tomorrow that is your new starting point.
s Before the test you think: about 9% of people click. | You see 30 clicks in 300 visits for A. | Mix both. Your new belief is close to 10%. | For B you see 45 of 300. Your new belief is close to 15%. | Now you can ask directly: how likely is it that B is better?
w prior = your belief before | posterior = your belief after | credible interval = the range where the value probably is | distribution = many possible values with their chances
c «prior = (2, 20)» acts like 22 earlier visits with 2 clicks. | «stats.beta(prior[0] + 30, prior[1] + 270)» simply adds clicks and non-clicks. | «(b > a).mean()» draws many possible values and counts how often B wins. | 3 of 3 successes does not give 100%, because the prior keeps you careful.
u Small amounts of data, medical studies, and decisions where you want to say "95% sure".
m Yesterday's belief + today's data = tomorrow's belief. | By hand: start 1:1, then 8 yes, 2 no → 9/12 = 75%. | Much data drowns every start.

=== multi-test
i Throw 20 coins ten times each. One of them will probably show nine heads. Is it a magic coin? No. You just had 20 chances to be surprised. If you test a thousand things, luck will give you dozens of "discoveries".
d Go to the right for more tests. The line is the chance of at least one false alarm. With 20 tests it is already above one half.
s One test has a 5% chance of a false alarm. | With 20 tests, the chance that none is false is 0.95 twenty times multiplied: 36%. | So with 64% at least one false alarm appears. | A strict rule: divide 5% by the number of tests. | A softer rule: accept that a small share of your findings is wrong.
w false discovery = something that looks real but is luck | Bonferroni = divide the limit by the number of tests | false discovery rate = the share of wrong ones among your findings | p-hacking = trying until something works
c 1,000 things are tested, and only 100 are real. | Without correction you find most real ones, and many false ones too. | Bonferroni has almost no false ones, but it misses many real ones. | Benjamini-Hochberg is in the middle and is often the best choice.
u Genes, many versions of a website, many features, and many groups in one study.
m Ask twenty times and somebody says yes. | By hand: 20 tests at 5% → 64% chance of one false alarm. | Tested 20? Then demand 0.05 / 20.

=== gradients
i You stand on a hill in thick fog and want to go down to the valley. You cannot see it. But you can feel with your feet where the ground falls. So you take a step in that direction, feel again, and take the next. A model learns in exactly this way.
d The line is the error for each value of the weight. The dots are the steps. They get smaller as the ground becomes flatter, and they stop at the bottom.
s Start with a weight of 0. The error is large. | Work out the slope. It says: the error falls if the weight grows. | Take a small step in that direction. | Work out the slope again at the new place. | Repeat until the slope is nearly zero. You are at the bottom.
w slope = how steep it is, and in which direction | gradient = all slopes together, one per weight | learning rate = how large your steps are | loss = the error you want to make small
c The data was made with w = 3 and b = 2. The code does not know this. | «err» is how wrong the model is now. | «np.mean(err * x)» and «np.mean(err)» are the two slopes. | After 300 steps it has found about 3 and 2 by itself.
u The training of every neural network and of many other models.
m Feel with your foot where it goes down. | By hand: x², at x = 3: slope 6. Step 0.1 → 3 − 0.6 = 2.4. | It jumps back and forth? Smaller steps.

=== chain-rule
i Turn the small wheel of a bicycle and the large one moves. If the first makes the second turn 3 times as fast, and the second makes the third turn 2 times as fast, then the third turns 6 times as fast. You multiply along the chain. Neural networks learn with this one idea.
d Each box is one step in a calculation. Below its name is how strongly it passes a change on. To get the total, multiply all of them.
s The weight goes through three steps until it becomes the error. | Step 1 passes a change on 3 times as strong. | Step 2 passes on 1 time. | Step 3 passes on 10 times. | Together: 3 × 1 × 10 = 30. If the weight grows by 0.001, the error grows by about 0.03.
w derivative = how strongly a change is passed on | partial = change one thing, hold the rest still | chain rule = multiply along the way | autograd = the computer does this for you
c «class V» stores a number and also where it came from. | «__mul__» notes the slopes: for a × b, the slope of a is b, and the other way round. | «backward» walks from the end to the start and multiplies. | The result for w is 30, and the check with a tiny change gives the same.
u This is what happens when you call loss.backward() in PyTorch.
m Gears: multiply the turns. | By hand: 3 times faster, then 2 times faster → 6 times. | Work from the outside to the inside.

=== svd
i A song on the radio is made of drums, bass and voice. You hear only the mix, but the parts are there. A table of numbers is often a mix too. The SVD finds the parts and tells you which are loud and which you can leave out.
d One table goes in and three pieces come out. The first describes the rows, the last describes the columns, and the middle says how strong each pattern is.
s Four people rate four films. | Two of them like action, two like romance. | You do not tell the computer this. | The SVD finds two strong patterns and two weak ones. | Keep only the strong ones, and you can rebuild the table almost perfectly.
w pattern = a mix of columns that appears again and again | singular value = how strong a pattern is | eigenvector = a direction that a matrix does not turn | low rank = built from only a few patterns
c «np.linalg.svd(R)» gives the three pieces. «S» shows the strengths. | «U[:, :k] * S[:k] @ Vt[:k]» puts the table together from the two strongest patterns. | The large picture has 4,800 numbers. With two patterns, 282 are enough. | The last loop finds the main direction simply by multiplying again and again.
u Making pictures smaller, recommending films, PCA, and LoRA for language models.
m Turn, stretch, turn. | By hand: strengths 10, 5, 0.1 → keep two and lose almost nothing. | An eigenvector keeps its direction. That is all.

=== entropy
i "The sun came up today." No news. "It snowed in the desert." Big news. The less you expect something, the more you learn from it. Entropy measures this. It tells you how much surprise is waiting for you on average.
d The fair coin has the longest bar, because you really cannot guess it. The coin with two heads has none. You already know what will happen.
s A fair coin: you have no idea. That is 1 bit of surprise. | A coin that shows heads 9 times out of 10: you guess heads and are mostly right. About half a bit. | A coin with two heads: 0 bits. | Now a model says "90% cat". It is a cat. Small surprise, small loss. | It was a dog. Large surprise, large loss.
w entropy = the average surprise | bit = the surprise of one fair coin | cross-entropy = your surprise when you believed something else | KL = the extra price for believing the wrong thing
c «H» works out the average surprise from a list of chances. | «CE(p, q)» is the surprise when p is true but you believed q. A poor guess costs more. | «KL(p, q)» and «KL(q, p)» are different, so the order matters. | «CE([1, 0, 0], [.7, .2, .1])» is exactly the loss of a classifier.
u The loss of nearly every classifier and language model, and the splits in decision trees.
m How surprised am I on average? | By hand: a fair coin: 1 bit. A coin with two heads: 0. | Wrong beliefs cost extra. That extra is KL.

=== causal-methods
i You want to know if a new bus line helped the shops. You cannot build it in half of the city by throwing coins. But maybe a similar town did not get one. Compare how both changed. When you cannot make an experiment, look for one that life has made for you.
d Each row is a way to get close to an experiment. The last column is the most important. It says what you must believe for the answer to be true.
s Town A got the bus line, town B did not. | Before: A sold 100, B sold 80. After: A sold 130, B sold 95. | A grew by 30. But B also grew by 15, without a bus. | So 15 would have come anyway. | The effect of the bus is 30 - 15 = 15.
w treatment = the thing whose effect you want to know | control = a similar group without it | assumption = something you must believe | natural experiment = life made the groups, not you
c In the made-up data the drug truly helps by 1. But sick people take it more often, so the plain comparison makes it look harmful. | When illness is taken into account, the result is close to the true +1. | City A grew by 6 and city B by 3. So 3 of the 6 would have come anyway, and 3 is the effect. | Among the chosen people, skill and luck seem to be opposites. That comes only from the way they were chosen.
u Laws, prices, schools and medicine, wherever a real experiment is not possible.
m Find a twin who did not get it. | By hand: shop A +10, similar shop B +4 → the effect is about 6. | What else changed on that day?

=== monte-carlo
i How large is an odd-shaped lake? Throw 1,000 stones from a plane over a square field around it. If 300 splash, the lake covers about 30% of the field. You solved a hard problem by throwing stones. Computers love this method, because they can throw millions.
d Describe how the world works, let chance decide the details, run it once, and then repeat many times. At the end you look at all results together.
s You have a question that is too hard for a formula. | Write a small program that plays it once, with random numbers. | Run it 10,000 times. | Count how often the thing you care about happened. | That share is your answer. More runs make it more exact.
w simulation = playing something on the computer | random number = a number chosen by chance | seed = a start value that makes the random numbers repeatable | sample = one of the many tries
c 400,000 random points fall into a square. The share inside the quarter circle, times 4, gives about 3.14. | A project has three parts, each with a best, a likely and a worst case. The likely days add up to 14, but the simulation says it will take longer. | «np.percentile(total, 90)» is the number of days you can promise with 90% confidence. | The last part walks around with small random steps and stays longer where the values are more likely.
u Weather, finance, project plans, games, and any question of the form "how likely is it that...?"
m Throw a thousand darts and count. | By hand: 785 of 1,000 darts in the quarter circle → π ≈ 3.14. | Ten times more exact costs a hundred times more darts.

=== convex
i Drop a ball into a bowl. Wherever you let it go, it ends at the same place at the bottom. Now drop it on a mountain range. It will stop in some valley, maybe not the deepest one. Some problems in machine learning are bowls. Others are mountains.
d On the left are the friendly problems. Any starting point leads to the same best answer. On the right there are many valleys, and it matters where you begin.
s Take the function x². It is a bowl. | Start at -5 or at 8. You always roll to 0. | Take a wavy function. | Start on the left, and you end in one valley. Start on the right, and you end in another. | So with such problems people start several times and keep the best.
w convex = shaped like a bowl | global minimum = the lowest point of all | local minimum = the lowest point nearby | constraint = a border you may not cross
c The same downhill walk starts at -1 and at 4. One gets stuck near 0, the other reaches the lowest point at 2.25. | Newton also looks at how the slope changes, so six steps are enough. | The last part splits 10 units between two projects. The rule "the sum must be 10" is the border. | At the best split, one more unit would help both projects equally.
u It tells you if you can trust the answer of a solver, or if you should start again from another place.
m A bowl has one lowest point, a mountain range has many. | By hand: (x − 2)² + 1: lowest at x = 2, value 1. | Is it a bowl? Then every way down is the right way.
`);
