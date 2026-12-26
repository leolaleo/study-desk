/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== sampling-bias
i You taste soup with a spoon. One spoon is enough, if you stirred before. If you did not, even a whole bowl from the top tells you nothing about the salt at the bottom. A sample is a spoon, and stirring is chance.
d At each step people get lost. If it is by chance, no problem. If not, your data tells another story than the world.
s Who do you want to know about? | Who could get into the data at all? | Who took part, and who did not? | Are the missing ones different? | If you know how, weigh the groups back to their real size.
w sample = the part you look at | bias = wrong in one direction | representative = like the whole in small | survivorship = you only see those who are left
c «answers» lets angry people write twelve times as often. The result is far too low. | 200 people picked by chance come much closer to the truth. | The last line has too many young people, so the groups are weighted.
u Surveys, reviews, medical studies, and training data for models.
m Stir before you taste. | By hand: 80 young (70% yes) and 20 old (20% yes) = 60%. With half and half: 45%. | Surprising result? First ask: who is not in here?

=== covariance
i On hot days, people buy more ice cream. On cold days fewer. You feel that these two belong together. How strongly? Between "a little" and "always" there should be a number. There is.
d Each dot is one student. The cloud goes up to the right. The thinner the cloud, the closer the correlation is to 1.
s Work out the average of x and of y. | For each row: how far above or below is x, and how far is y? | Multiply the two. Same side gives plus, different sides give minus. | Take the average. That is the covariance. | Divide by both spreads. Now it lies between −1 and 1.
w covariance = moving together, with units | correlation = the same without units | Pearson = for straight lines | Spearman = for the order only
c The first line shows the products one by one. | A perfect curve has a correlation near 0, because it is not a straight line. | «exp» grows wildly: Pearson is lower, Spearman is 1. | One far point makes a strong correlation out of nothing.
u First looks at data, choosing columns, risk in finance, and PCA.
m Plus together, minus against each other, zero not straight. | By hand: x = −1, 0, 1 and y = −2, 0, 2 → products 2, 0, 2 → positive. | High correlation? Say "together", never "because".

=== lln
i You throw a die once: a six. Is this die loaded? You cannot know. Throw it a thousand times. If the average is near 3.5, everything is fine. Luck shouts at the beginning, and gets quieter and quieter.
d The line jumps wildly at first. The more throws, the calmer it gets, and it comes closer to the dashed line.
s Throw once and write down the average. It is only luck. | Throw again and again, and update the average. | High and low throws cancel out. | The jumps become smaller, but slowly: with the square root. | Nothing pulls it back. The old luck simply counts less and less.
w average = the sum divided by the number | standard error = the typical error of an average | converge = come closer and closer | independent = one throw knows nothing of the others
c The first lines show how the average calms down. | Then 20,000 people each throw 25, 100 or 400 times. Four times as many throws give half the error. | The share of heads is near one half, although the difference in number can grow. | The last line is a strange kind of chance that never calms down.
u Surveys, experiments, insurance, and measuring how good a model is.
m Four times the work, half the error. | By hand: spread 10, n = 100 → error 10 / 10 = 1. n = 400 → 0.5. | Tiny groups are at the top and at the bottom of every list. That is luck.

=== discrete
i A shop owner asks three questions. How many of today's 100 visitors will buy? How many people come between two and three o'clock? How many visitors must I greet until somebody buys? All three are about chance, but each has its own answer sheet.
d Find your question on the left. In the middle is its name. With the name, Python knows all the rest.
s Is there a fixed number of tries? Then it is binomial. | Do you count events in a time or a place? Then it is Poisson. | Do you wait for the first success? Then it is geometric. | Give the numbers to scipy. | For "at least one", work out "none" and take it away from 1.
w p = the chance of one success | λ = the average number of events | pmf = the chance of exactly this number | tail = this much or more
c «binom.pmf(3, 10, .2)» is the chance of exactly three. | «poisson.sf(10, 6)» is more than ten. | The simulation gives the same numbers, so you can trust the formulas. | In the last line the real calls vary far more than the Poisson allows.
u Planning staff, A/B tests, errors in production, waiting for a hit.
m Bi-nomial: two results, n tries. Poisson: fish per hour. | By hand: two coins, both heads: 0.5 × 0.5 = 0.25. At least one: 1 − 0.25 = 0.75. | "At least one"? Always go through "none".

=== simpson
i Two hospitals. In the first one, 97 of 100 patients survive, in the second only 90. Where do you go? Wait. The second one takes all the accidents by helicopter. Perhaps it is the better one for you after all.
d Read each column alone: A wins twice. Then look at the last column: B wins. Both are correct. Only one answers your question.
s Compare only mild cases: A is better. | Compare only severe cases: A is better again. | Add everything up: B is better?! | Look at the sizes: A treated mostly severe cases, B mostly mild ones. | Give both the same mix. A is better.
w paradox = looks impossible but is true | confounder = a third thing that mixes up the comparison | mix = how large each group is | adjust = compare with the same mix
c The first table shows both groups separately. | Then everything is thrown together, and the winner changes. | «share» is the mix of all patients. With it, both treatments are measured with the same ruler.
u Medicine, universities, A/B tests with phones and laptops, comparing shops.
m Same direction inside, turned around outside: look at the sizes. | By hand: A 1/1 and 2/9, B 8/9 and 0/1 → in total A 3/10, B 8/10. | Before you compare two totals, ask: did they have the same cases?

=== effect-size
i Your friend shouts: "This battery lasts longer, scientists have proven it!" You ask: how much longer? "Four minutes." Suddenly you do not need a new phone. That question, how much, is what this lesson is about.
d On the left stands: is it real? On the right: is it worth it? You need both, and they can disagree.
s Work out the simple difference. | Put a range around it: from here to there. | Divide by the spread, and you can compare it with other studies. | Ask what it means in life: how many more sales, minutes, or healthy people? | Then decide, with the cost in mind.
w effect size = how large the difference is | Cohen's d = the difference measured in spreads | lift = the relative gain | practical = important for a decision
c The first line: p is tiny, but the difference is only 0.2 of 100. | The second: only 12 people, a large effect, and a very wide range. | The last line says the same gain in three ways. They sound very different.
u A/B tests, medicine, reports, and reading the news.
m p asks "Is it there?", size asks "So what?". | By hand: groups with 10 and 12, spread 4 → d = 2 / 4 = 0.5. | Someone shows you a p-value? Ask for the range.

=== chi-square
i In your office, the early birds seem to drink tea and the night owls coffee. Or do you only think so? You count: 40 and 20, 20 and 40. If the time of day did not matter, both cups would be equally popular in both groups. They are not.
d In each cell you see what was counted, and in brackets what you would expect if it did not matter. The larger the gap, the more suspicious.
s Count the people in each cell. | Work out what you would expect without any connection. | How far are they apart? Square it and divide by the expected number. | Add up all cells. | Ask how often chance alone makes such a large sum.
w contingency table = a table of counts for two questions | expected = what you would see without a connection | independent = one says nothing about the other | Cramér's V = the strength, from 0 to 1
c «expected» is worked out from the totals: 30 in each cell. | Our own sum and scipy give the same p. | Then a die is tested. The second one shows far too many sixes. | The last lines do it without a formula, by shuffling 5,000 times.
u Surveys, clicks per version, illnesses per group, and checking if a die is fair.
m Seen minus expected, squared, over expected. | By hand: seen 12, expected 10 → 4 / 10 = 0.4. | Percent in your table? Go back to the counts, the test needs them.

=== permutation
i A friend says that he can hear if a violin is old or new. You test him with ten. He gets nine right. Could that be luck? You could look for a formula. Or you let a thousand people guess who cannot hear it, and count how many get nine.
d Go around the circle. Each round shows you what chance can do. In the end you compare the real gap with all the fake ones.
s Measure the real gap between both groups. | Throw all values into one pot. | Draw two new groups by chance and measure again. | Do it 10,000 times. | How many fake gaps are as large as the real one? This share is your p-value.
w permutation = a new order by chance | null = the world without an effect | rank = the place after sorting | nonparametric = needs no bell curve
c In the means, the 90 hides everything. With medians the difference shows. | «mannwhitneyu» uses only the places and comes to the same result. | The last part compares two models on the same cases by turning the sign around by chance.
u Small samples, strange data, and comparing two models honestly.
m Mix the names, measure again. | By hand: A = 1, 2 and B = 8, 9. Of 6 ways to split, only 2 give such a gap → p = 2/6. | No idea which test? Shuffle.

=== anova
i You try three kinds of soil for your tomatoes. With each, you grow ten plants. No two plants are the same, even in the same soil. So how large must the gap between the soils be before you believe in it?
d Compare the two boxes. If the left one is much larger than the right one, the groups are really different.
s Work out the average of each group. | How far are these averages apart? | How far are the plants inside a group apart? | Divide the first by the second. That is F. | Is F large? Then look which pairs differ, with a careful test.
w between = differences of the group averages | within = differences inside the groups | F = the one divided by the other | post-hoc = the look at pairs afterwards
c «between» and «within» are worked out by hand, and scipy finds the same p. | Tukey shows that only group 3 is different from the others. | The last line repeats an experiment without any effect 700 times. Three t-tests find "something" far too often.
u Several versions of a page, several machines, several schools.
m F = far apart ÷ fuzzy inside. | By hand: averages 5, 5, 5 → between = 0 → F = 0, no matter how fuzzy. | Two groups only? Then ANOVA and the t-test say the same.

=== markov
i Sunny today? Then probably tomorrow as well. Rain today? Then better take an umbrella tomorrow. You only look out of the window. You do not ask how the weather was last month. That is a Markov chain.
d Find today on the left. The row tells you what can happen tomorrow, and how likely it is. Each row adds up to 100.
s Write down the possible states. | For each state: where can it go, and how likely is that? | Start with sun and multiply by the table. That is tomorrow. | Multiply again and again. | After some weeks it hardly changes: two thirds sun, one third rain.
w state = where you are | transition = a step to the next state | steady state = the shares after a long time | absorbing = no way out
c «matrix_power(P, k)» goes k days at once. | The long run comes out of the table alone: 0.667 and 0.333. | The second table shows how many months a customer stays. | The last part counts which word follows "the". A tiny language model!
u Customers who come and go, weather, games, web pages, and text.
m Only "now" matters. | By hand: sun → sun → rain = 0.8 × 0.2 = 0.16. | Rows must add up to 1. Check that first.

=== cuped
i Two groups of runners test two pairs of shoes. The first group is faster. Because of the shoes, or because the fast people were in it? If you know how fast each one was last week, you can subtract that. Then only the shoes are left.
d The bars show how many people you need for the same answer. The better you can predict them beforehand, the fewer it takes.
s For each person take the value from before the test. | Work out how much of today it explains. | Subtract this part. | Compare the groups with what is left. | The effect is the same, but the range around it is much narrower.
w variance = how much people differ | covariate = something you know beforehand | CUPED = take away what the past explains | stratify = make layers first, then divide by chance
c «theta» says how strongly the past counts. | Both ways find an effect near 4, but CUPED has a smaller plus or minus. | The part that is left over is one minus the correlation squared. | The last line repeats the experiment 400 times: CUPED finds the effect far more often.
u A/B tests in large companies, medicine, and everywhere users are few.
m Same effect, less fog. | By hand: correlation 0.8 → 1 − 0.64 = 36% of the noise is left. | Test too slow? First look for a good "before" column.
`);
