/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== b-groupmean
i "How much is the rent there?" "For three rooms, around 1,200." Your aunt has just used a model.
s Choose one or two columns. | Mean of each group. | Look up new cases. | Measure the mistake.
w segment = a group | baseline = the first thing to beat | lookup = read from a table
u First estimates, yardsticks.
m People like you. | By hand: 10, 14 in a group → 12. | Can the big model beat this table?

=== b-knnhand
i Is this fruit an apple? You compare it with those you know. The three most similar ones say yes.
s Distance to all. | The k closest. | Vote, or mean for numbers. | Try other k.
w k = how many you ask | distance = how unlike | vote = most common wins
u First tries, search for similar things.
m Ask next door. | By hand: distances 1, 2, 5 with k = 2 → the first two. | Same scale first.

=== b-linehand
i Five pupils, five dots on paper. You put a ruler over them and turn it until it "looks right". Now do the same with numbers.
s Mean of x, mean of y. | Slope: swing together by swing of x. | Start from the means. | Check the distances.
w residual = distance from the line | least squares = smallest sum of squares
u Everything that rises or falls.
m Rubber bands. | By hand: (0, 1), (2, 5): slope 2, start 1. | Draw it before you trust it.

=== b-stump
i You may ask one single question about a person, and then you must decide. Which one do you take?
s For each column. | For each border. | Count the right ones. | Keep the best.
w split = divide the rows | threshold = the border | pure = only one class left
u Trees, forests, boosting.
m One good question. | By hand: yes, yes, no, no → the border in the middle is perfect. | Never forget how far one question goes.

=== b-sigmoid
i Will she pass? Learned: plus. Slept: plus. Sick: minus. In your head you add points, and then say: "Probably, yes."
s Points for each thing. | Add up. | Bend with the sigmoid. | Limit: from when do you say yes?
w sigmoid = the S-shaped curve | odds = for against against | logit = the sum of points
u Logistic regression, the last layer of networks.
m Points first, bend second. | By hand: +2 points → 88%. | Middle: sensitive. Ends: stubborn.

=== b-kmhand
i Seven houses along a road, three letter boxes. Where should they stand so that nobody has to walk far?
s Set k centres. | Points to the nearest. | Centres to the middle. | Until nothing changes.
w centroid = the centre of a group | inertia = sum of the squared distances | assign = give to a group
u Customer groups, colours in pictures.
m Vans on the beach. | By hand: 1, 2, 9 with 2 groups → {1, 2}, {9}. | Same scale for all columns first.

=== b-nbhand
i "You have won!" You know at once: spam. You did not read the mail. One word was enough, and the second one made you sure.
s Count words in both piles. | Plus one everywhere. | Multiply for each pile. | Compare.
w prior = the share before reading | likelihood = how well the words fit | smoothing = the plus one
u Spam, topics, first text models.
m Clue by clue. | By hand: 0.4 against 0.1 → 80% spam. | With long texts add logarithms.

=== b-naivefc
i How many rolls does the baker need on Saturday? He looks at last Saturday. No computer. And he is nearly always right.
s Is there a rhythm? | Yes: same day last week. | No: like the last value. | Measure the error, this is your yardstick.
w naive = the simplest rule | season length = 7 days, 12 months | horizon = how far ahead
u Each forecast, before anything else.
m Like last Saturday. | By hand: last Mondays 10, 12 → 11. | First naive, then clever.

=== b-popular
i You come into a bookshop. On the table by the door lie the bestsellers. Nobody knows you, and still the table is right quite often.
s Count or average. | Pull few votes to the middle. | Let old ones fade. | Leave places for new ones.
w cold start = nothing known yet | trending = rising right now | Bayesian average = with some votes added
u Shops, news, first version of a recommender.
m Go into the full restaurant. | By hand: (5 · 1 + 3 · 9) / 10 = 3.2. | Beat this before you build more.

=== b-residual
i The tailor puts the jacket on you and looks for folds. The fold tells her where it does not fit.
s Truth minus guess. | Draw it against the guess, each column, and time. | A pattern? | Repair that, look again.
w residual = what is left | pattern = something not by chance | diagnosis = finding out what is wrong
u Each regression, each forecast.
m Crumbs in the corner. | By hand: truth 10, guess 12 → -2. | The best new feature hides in the residuals.

=== b-robustreg
i Six people say "around seven euros". One says "three hundred". You do not take the mean. You ask him what he means.
s Draw. | Plain and robust line. | Far apart? Look at the points. | Mistake or discovery?
w inlier = fits the others | breakdown point = how much nonsense it stands | consensus = what most agree on
u Sensors, prices, camera positions.
m Do not follow the loudest. | By hand: slopes 2, 2, 2, -5 → median 2. | Difference between both = alarm.

=== b-svmmargin
i Two groups of children on the playground, and you should draw a chalk line between them. Right in the middle, please, so nobody complains.
s Scale the columns. | Look for the widest street. | C: how many may stand on it? | Test with other C.
w margin = the width of the street | support vector = a post at the edge | soft margin = some mistakes allowed
u Small tables, texts, few rows with many columns.
m Road between two villages. | By hand: groups end at 2 and 6 → border at 4, street 4 wide. | Scale first, or it goes wrong.

=== b-treeprune
i "People who are 34, live in Austin, have a cat and bought on a Tuesday never pay." That was one person.
s Let it grow. | Work out the worth of each branch. | Choose alpha by cross-validation. | Read the small tree aloud.
w leaf = an end of the tree | prune = cut back | complexity = number of leaves
u Trees that people should read.
m Fewer branches, better apples. | By hand: 10 leaves at 0.01 each → they must save 0.1 error. | A rule from two people is gossip.

=== b-treereg
i "How much is a flat with 140 m²?" The tree has only seen flats up to 100. It shrugs and says the price of the largest one it knows.
s Split where the spread falls most. | Mean in each leaf. | Is the future larger than the past? | Then take out the trend.
w step function = a staircase | extrapolate = go beyond what is known | variance reduction = how a split is judged
u Forests and boosting for numbers.
m Behind the last step it is flat. | By hand: leaf with 10, 14 → 12. | Look at the largest value the model can ever say.

=== b-oob
i You bake with 63 of 100 apples, and the other 37 lie in the basket. Use them to taste.
s oob_score = True. | Train once. | Read off the score. | Compare with cross-validation once.
w bag = the rows drawn for one tree | bootstrap = draw with putting back | oob = not in the bag
u Forests, quick checks.
m Ask those who were not there. | By hand: 5 rows, drawn 1 1 3 4 4 → 2 and 5 are out. | Free, but not blind trust.

=== b-extratrees
i To find a good place for the table you can measure all day. Or try ten places quickly and take the nicest.
s Try a forest. | Replace it with extra trees. | Quicker? Better? | Take it as a partner in a mix.
w random split = a border by chance | diversity = being different | variance = the wobble
u Quick models, mixing.
m Walk, do not measure. | By hand: one tree costs n log n for borders, here only a few looks. | Change one word in the code, compare.

=== b-adaboost
i The teacher looks at the test: question 4 wrong for everyone. The next lesson is about question 4.
s All rows equal. | Best small rule. | Voice by its error. | Wrong ones heavier, repeat.
w weak learner = a bit better than a coin | voice = how much a rule counts | reweight = change the weights
u Understanding boosting, face finders of old cameras.
m Wrong cards to the front. | By hand: error 0.2 → voice 0.5 · ln 4 = 0.69. | Never with dirty labels.

=== b-gbhand
i "Colder. Warmer. Still warmer." Each hint repairs the last step a little. In the end you stand in front of it.
s Mean. | What is left? | Small tree on it. | Add a part, repeat, stop in time.
w shrinkage = add only a part | round = one more tree | ensemble = all of them together
u XGBoost, LightGBM, CatBoost.
m Golf strokes. | By hand: truth 10, mean 6, tree says 4, rate 0.5 → 8. | Ten lines, and you know the inside of XGBoost.

=== b-hier
i Languages, animals, songs: they all have a family tree. Yours is in the data, you only have to grow it.
s Distances between all. | Join the closest two. | Repeat. | Cut where the gap is large.
w dendrogram = the drawing of the tree | linkage = distance between groups | Ward = joins with the least extra spread
u Genes, products, texts, sorting heat maps.
m Forks to forks. | By hand: 1, 2, 9 → first 1 and 2. | Look at the tree before you decide on k.

=== b-kmpp
i Three friends look for a lost dog. If all start at the same corner, it takes a long time. Spread out.
s Scale the columns. | k-means++ (it is the default). | Several starts. | Very many rows: portions.
w init = the start | inertia = sum of the squared distances | batch = a portion of rows
u Large customer tables, vector search.
m Posters all over town. | By hand: points 0, 1, 10, first centre 0 → 10 has 100 times the chance of 1. | A bad start is the most common mistake.

=== b-pcahand
i Height and arm span say nearly the same. Why keep two numbers if one, "size", is enough?
s Take away the mean, scale. | Direction of the largest spread. | Shadow of each point on it. | How much was kept?
w component = a direction | score = place along it | explained variance = the share kept
u Pictures, many columns, noise.
m Fish from the side. | By hand: (1, 1), (2, 2), (3, 3) → one direction keeps all. | Scale first.

=== b-itemknn
i You put a tent into the basket. The page shows a sleeping bag. No magic. Three hundred people before you did the same.
s Table: person by thing. | Similarity of the columns. | Add up for all you have. | Leave out what you already have.
w co-occurrence = appear together | cosine = similar direction | collaborative = learned from others
u Shops, music, films.
m Same hands, same basket. | By hand: 2 of 3 tea buyers took a cup. | Beat "most popular" first.

=== b-content
i The librarian does not know what others read. But she knows that your last book had dragons in it, and goes to the shelf with dragons.
s Properties of each thing. | Mean of your favourites. | Most similar ones. | Mix in something different.
w profile = your taste as numbers | content = the properties | hybrid = both ways together
u News, jobs, new products.
m More of the same. | By hand: liked (1, 0), (1, 1) → you are (1, 0.5). | Add 10% surprise.

=== b-ets
i How long does your way to work take? You do not take the mean of ten years. The last weeks count more, without forgetting the rest.
s Start with the first value. | Level: a bit of new, a lot of old. | Trend the same way. | Season the same way.
w level = where we are | smoothing = calming | alpha = how much today counts
u Stock, sales, thousands of series.
m Mostly old, a bit of new. | By hand: level 10, today 20, alpha 0.3 → 13. | Compare with "like last week".

=== b-tsfeat
i A series of numbers is not a table. But the question "What did you know that morning?" makes it one.
s How far ahead? | Look back at least that far. | Calendar and plans as columns. | Test along time.
w lag = a value from before | rolling = over the last few | horizon = how far ahead
u Sales, energy, staff planning.
m What did I know then? | By hand: values 5, 6, 7, 8, lag 2 for the last → 6. | One day too new, and it is cheating.

=== b-fcmetric
i "Our forecast has 200% error!" Panic. One truth was 1, the forecast 3. All others were fine.
s Zeros or tiny values? | WAPE for a total, MASE to compare. | Direction as well. | What does each side cost?
w bias = always to one side | WAPE = all errors by all sales | scaled = compared with a simple rule
u Each forecast report.
m How much, and which way? | By hand: truth 10, 20, forecast 12, 17 → WAPE 5 / 30 = 17%. | No percent near zero.

=== b-knnweight
i Five neighbours, five opinions about the weather on the mountain. Two live up there. Guess whom you believe.
s Scale. | weights="distance". | Try k again. | Many rows? Tree or approximate search.
w brute force = try all | index = a structure for searching | approximate = nearly always right
u Prices by location, search, recommendations.
m Close speaks louder. | By hand: values 10 (distance 1), 20 (distance 4) → (10 + 5) / 1.25 = 12. | Time it before you build something.

=== b-svr
i The tailor says: "Half a centimetre does not matter." So he only sews where it really does not fit.
s Scale. | Choose the tube: which error does not matter? | C and gamma by search. | Compare with boosting.
w epsilon = half the width of the tube | support vector = a point on or outside the edge
u Small data sets, smooth curves, measurements.
m Hand's width is fine. | By hand: tube 0.2, error 0.5 → costs 0.3. | Choose the tube from real life.

=== b-lgbleaf
i 60 million rows. The old way sorts them again and again. The new way throws them into 255 buckets once and never looks back.
s num_leaves 15 to 63. | min_data_in_leaf up for noise. | Small rate, stop early. | Then the fine settings.
w histogram = counts per box | leaf-wise = always the best leaf | gain = how much the error falls
u Large tables, competitions.
m Dig where it glitters. | By hand: depth 6 → at most 64 leaves. | First leaves, then everything else.

=== b-catboost
i 1,500 different shops, many with a single sale. "The mean of this shop" is then the sale itself. The model reads the answer from the question.
s Tell it which columns are categories. | Defaults, stop early. | Then depth and rate. | Compare with LightGBM.
w ordered = in an artificial order | prior = the start value | symmetric = the same question on a level
u Shops, adverts, people data.
m Only earlier guests. | By hand: before 1, 0, 1, start 0.5 → 2.5 / 4 = 0.63. | Strong without tuning.

=== b-customobj
i Too little medicine in stock is terrible. Too much is only annoying. The model does not know that. Unless you put it into numbers.
s Write the cost of a mistake. | First derivative: slope. | Second: bend. | Check, train, compare the costs.
w objective = what is made small | gradient = slope | hessian = bend
u Stock, delivery times, prices.
m Tell it what hurts. | By hand: cost 5·e², guess 1 too low → slope -10, bend 10. | Is there a ready-made one? Quantile is often enough.

=== b-zeroinf
i 100 visitors, 97 buy nothing, two buy a pen, one a sofa. One curve through all of this? Better two questions.
s How many zeros? | Model 1: yes or no. | Model 2: amount, only from the yes rows. | Multiply.
w hurdle = a step to get over | severity = how much, if it happens | frequency = how often
u Insurance, shops, repairs, rain.
m Did you catch one? How heavy? | By hand: 0.1 · 80 = 8. | Try Tweedie first, it is one line.

=== b-cox
i Who cancels the subscription earlier? Many have not cancelled yet. You cannot wait until all are gone.
s Time, and: has it happened? | Fit the Cox model. | Read the factors. | Does the factor stay the same over time?
w hazard = the risk right now | concordance = share of pairs in the right order | censored = still open
u Medicine, churn, machines.
m Look at who leaves the party. | By hand: weight 0.69 → factor 2. | "Still there" is also data.

=== b-hierfc
i Sales says 104, the shops together say 101. The meeting takes two hours. The formula takes a second.
s Write the tree as a table of ones. | Forecast every level. | Weights by past errors. | Find the closest forecasts that add up.
w reconcile = make them agree | coherent = the sums are right | MinT = the way with the best weights
u Retail, energy, travel.
m Sheets must agree. | By hand: total 10, parts 4 and 4, equal trust → 9.3 and 4.7 each. | Bottom up is a fair start.

=== b-probfc
i The baker does not need a number. He needs to know how much to bake so that he seldom has to say "sold out".
s Forecast several quantiles. | Do they hold often enough? | Narrow as well? | Choose the one that fits the costs.
w quantile = value with a certain share below | coverage = how often the range holds | CRPS = the score for the whole curve
u Stock, staff, energy, travel times.
m The honest friend. | By hand: price 4, cost 1 → 75% point. | Ask: what does too much cost, what too little?

=== b-kalman
i Your phone knows where you are, even in the tunnel. No satellite there. It counted your speed and went on guessing.
s How does it move by itself? | Predict, uncertainty grows. | Measure, uncertainty shrinks. | Mix by trust.
w state = what you want to know | gain = how much you follow the sensor | fusion = several sensors together
u Navigation, robots, prices, time series with gaps.
m Count steps, touch the wall. | By hand: guess 10 ± 1, sensor 12 ± 1 → 11. | A mean with a good memory.

=== b-dtw
i You say "hello" quickly in the morning and slowly in the evening. Your phone should understand both.
s Same height: scale. | Table of all pairs of points. | Cheapest way through it. | Limit the stretching.
w warp = stretch time | window = how far one may stretch | alignment = who meets whom
u Speech, movements, heartbeats, machines.
m Same song, other speed. | By hand: 0 1 0 and 0 0 1 0 → distance 0. | Compare with a simple shift.

=== b-spectral
i A river divides the town. Two houses are close in metres and far apart on foot. Ask for the way, not for the distance.
s Connect neighbours. | Eigenvectors of the network. | k-means on them. | Look at the gap for k.
w affinity = how connected | Laplacian = the table of the network | eigengap = the jump that shows k
u Pictures, social networks, odd shapes.
m Who talks to whom? | By hand: links 1-2, 2-3, 4-5 → two groups. | HDBSCAN is often the easier way.

=== b-kproto
i Age, income, town, favourite colour. How far is blue from red? No kilometres. Only: not the same.
s Numbers by their range. | Categories: 0 or 1. | Mean of all columns. | Real members as centres.
w Gower = this mixed distance | medoid = the most central member | mixed = numbers and words
u Customers, patients, surveys.
m A bit of everything. | By hand: 0.2, 1, 0 → 0.4. | Describe each group by its medoid.

=== b-fm
i Nobody gives stars any more. But everyone clicks, skips, listens to the end. That is a thousand times more data, and it whispers.
s Collect what was used. | Draw something not used. | Push one up, the other down. | Test: is the hidden one in the top 10?
w implicit = shown by doing | negative = an example of no | pairwise = comparing two
u Music, shops, video.
m The buffet. | By hand: score 2 and 1, right order → small push. | Beat "popular" first.

=== b-coldstart
i First day at a new school. Nobody knows you, you know nobody. The good teacher asks one question, not a hundred.
s Popular as a start. | One or two good questions. | Properties of things. | More of your own with each click.
w onboarding = the first minutes | blend = mix by trust | explore = show on purpose
u Each app with new users.
m Short or long? | By hand: 3 clicks, weight 3 / 6 = 50% personal. | The first ten minutes decide if they stay.

=== b-linucb
i Which headline for whom? An A/B test asks for two weeks: "Which one is best for all?" The bandit asks each time: "Which one for you?"
s Features of the person. | Guess for each option. | Bonus for not knowing. | Choose, see, learn.
w contextual = depends on who it is | exploit = use what you know | regret = what was lost
u News, offers, medicine doses.
m Offer it to the curious. | By hand: 40 + 2 and 35 + 12 → B. | Write down the chance of each choice.

=== b-kde
i Where do people stand on the platform? Not in boxes of one metre. In clouds.
s A hill on each point. | Add up. | Choose the width by cross-validation. | Tops are groups, valleys are borders.
w kernel = the shape of the hill | bandwidth = its width | mode = a top
u Maps of places, outliers, smooth charts.
m Paths in the snow. | By hand: points 1 and 1.2 → one hill, 1 and 9 → two. | Width first, everything else later.

=== b-lof
i 500 euros for dinner? In the student town: call the police. In the bankers' quarter: Tuesday.
s Scale. | Number of neighbours, 20 is a start. | Sort by the factor. | Look at the top ten.
w local = compared with nearby | density = how crowded | novelty = judge new points
u Payments, sensors, networks.
m Ghost house in the city. | By hand: neighbours' distance 1, mine 4 → about 4. | Look at the list, not at the limit.

=== b-bayeslin
i "About 13 at x = 10?" "Yes, but I have never been there, so give or take four." Such a model you can work with.
s Belief about the weights. | Add the data. | Mean and spread of the weights. | Guess with range.
w prior = belief before | posterior = belief after | predictive = the range for a new value
u Little data, experiments, choosing the next measurement.
m Here, perhaps, mountains. | By hand: belief 0 ± 1, data 2 ± 1 → 1 ± 0.7. | Large doubt? Measure there.

=== b-gpkernel
i "It goes up, and every summer there is a hill." You have just described a kernel.
s Say in words what you see. | One kernel for each word. | Plus or times. | Compare the scores.
w kernel = how alike two places are | composition = putting together | inducing point = a stand-in for many
u Science, small time series, sensors.
m Building blocks. | By hand: k1 = 0.5, k2 = 0.4 → sum 0.9, product 0.2. | Words first, kernel second.

=== b-ngboost
i "The parcel comes in 3 days." For some towns that is certain. For others it means 2 to 9. The number alone does not tell you.
s Choose the shape. | Trees for each number of it. | Judge by the log-likelihood. | Do the ranges hold in each group?
w heteroscedastic = the spread changes | natural gradient = slope measured by effect | NLL = minus log of the chance
u Delivery times, energy, prices.
m 20 minutes, or 40. | By hand: mean 10, spread 2 → 80% between 7.4 and 12.6. | Check the spread group by group.

=== b-dpmm
i "How many groups are there?" "How many do you want?" "I do not know, that is why I am asking you!" This model has an answer.
s Allow more groups than needed. | Small alpha. | Look at the weights. | Count those that are not nearly 0.
w nonparametric = can grow with the data | alpha = the wish for new groups | weight = the share of a group
u Topics, species, users.
m The full table attracts. | By hand: tables 3 and 1, alpha 1 → chances 3/5, 1/5, 1/5. | Compare with BIC.

=== b-vi
i You could walk round the lake for three days and draw every corner. Or lay an oval on the map, and turn it until it fits. For the picnic the oval is enough.
s Choose a simple shape. | Draw from it. | Slope of the ELBO. | Turn the knobs until nothing changes.
w ELBO = the goal, a lower limit | mean field = all parts independent | reparameterise = draw noise first, then stretch
u Topic models, VAEs, large Bayesian models.
m Off the rack. | By hand: correlation 0.9 → spread 0.44 instead of 1. | Check a small case against sampling.

=== b-crf
i "New" could be anything. "New York" could not. The neighbour decides.
s Points for each word and label. | Points for each pair of labels. | Viterbi for the best row. | Learn both tables from examples.
w transition = from one label to the next | partition = the sum over all rows | structured = the answer has parts that fit
u Names in texts, genes, movements.
m Look at the neighbour. | By hand: 1 + 2 + 0.5 = 3.5 for a row of two. | First the network alone, then add this.

=== b-randfeat
i The kernel machine is clever, but with a million rows it needs a table with a trillion fields. So give it a summary.
s Choose the kernel and gamma. | Make 100 to 2,000 columns. | Linear model. | Double, compare.
w Nyström = typical examples | random features = random waves | approximation = nearly the same
u Large data, streaming, quick baselines.
m Three hundred typical guests. | By hand: 10,000 rows: 100 million pairs or 3 million numbers. | Compare with boosting, too.

=== b-qlearn
i Nobody tells you the way. You only hear "warm" and "cold" at the end. After a thousand tries you walk it asleep.
s Table with zeros. | Take the best step, sometimes any. | Correct the value a little. | Repeat many times.
w state = where you are | reward = what you get | episode = one try from start to end
u Games, robots, prices, training of language models.
m Now plus the best later. | By hand: Q 0, reward -1, next best 5, rate 0.2 → 0.2 · (3.75) = 0.75. | Think about the reward for longest.

=== b-mcts
i You cannot think through all games of chess. But you can try the interesting ones in your head, and the good ones twice.
s Walk down by the formula. | Add a new position. | Play by chance to the end. | Pass the result up.
w rollout = a random game to the end | expand = add a node | backup = pass up the result
u Games, planning, searching for proofs and code.
m Look where it pays off. | By hand: 6 wins of 10 → 0.6, plus bonus. | More thinking time, better moves.

=== b-pagerank
i Click any link. And another. For hours. Where will you be most often? That page is on top.
s Who points at whom? | Share out the points equally. | 15% jump. | Repeat until it is calm.
w damping = the share that goes on | centrality = importance in a network | personalised = seen from one point
u Search, fraud, recommendations.
m Whom does the mayor ask? | By hand: 0.4 points, 2 links → each gets 0.2. | Compare with simply counting.

=== b-node2vec
i Two people do not know each other. But they go to the same café, the same gym, the same market. Soon they will.
s Walks from each node. | Who appears near whom? | Vectors from that. | Nearest ones: the next links.
w embedding = place as numbers | walk = from friend to friend | link prediction = who will meet?
u Friends, fraud, medicines, products.
m Whom do you walk with? | By hand: walk A B C D, window 1 → A-B, B-C, C-D. | Try simple features first: number of shared friends.

=== b-gcnhand
i You know little about this person. But you know her friends. That is often enough.
s Add yourself to your neighbours. | Mean by number of links. | Weights and a bend. | Two or three rounds.
w message passing = asking the neighbours | semi-supervised = few labels, all links | over-smoothing = all the same
u Fraud, molecules, maps, recommendations.
m The rumour in the village. | By hand: me 1, neighbours 3 and 5 → 3. | Beat "mean of the neighbours" first.

=== b-symbolic
i The forest says the swing needs 2.7 seconds. The formula says why. And it also works on the moon.
s Which blocks could it be? | Fit all. | Throw out the small ones, fit again. | Test far outside.
w library = the building blocks | sparse = few parts | SINDy = this way for changes over time
u Physics, biology, engineering.
m One line instead of a thousand trees. | By hand: 1, 4, 9, 16 → x². | A law must hold where you have not looked.

=== b-garch
i After a small earthquake people sleep in the garden. Not because they know what comes. Because they know that it often shakes again.
s Changes in percent. | Are large ones followed by large ones? | Fit the three numbers. | Test the limit on calm and wild days.
w volatility = how wild | shock = a large surprise | value at risk = a limit broken in only 5%
u Risk, energy prices, load on servers.
m Waves come in groups. | By hand: 0.05 + 0.1 · 4 + 0.85 · 1 = 1.3. | Spread yes, direction no.

=== b-hawkes
i One post, ten shares, each share brings two more, then it is over. Could one have seen it after the first hour?
s List of times. | Heaps? | Fit base, children, fading. | How many are caused by others?
w self-exciting = calls itself | branching ratio = children per event | intensity = the chance right now
u Earthquakes, social media, trading, crime.
m The clapping hall. | By hand: 0.75 children → 4 events from one. | Below 1 it ends, above 1 it burns.

=== b-lp
i The model says: 40 visitors at 12, 90 at 13. And now? Who works when? That is the question the café owner really has.
s What can I decide? | What should be large? | Which limits? | Solve, read the prices of the limits.
w constraint = a limit | feasible = allowed | integer = whole numbers only
u Shifts, routes, stock, budgets.
m Forecast, then decide. | By hand: 2 hours for 5 or 3 hours for 6, 6 hours → three times the first: 15. | Ask early: what will be done with the number?

=== b-evolve
i The postman has 25 houses. There are more ways than atoms in your body. And yet he finds a good one before lunch.
s Start anywhere. | Small change. | Better? Keep it. Worse? Sometimes. | Cool down slowly.
w annealing = cooling slowly | mutation = a small random change | local minimum = a hole that is not the deepest
u Routes, timetables, design.
m Hot jumps, cold stays. | By hand: 0.1 worse at temperature 0.1 → accepted in 37%. | Simple swaps get you very far.

=== b-growth
i Everyone in the class has the new game after three weeks. In week four nobody buys it any more. Not because it is bad. There is nobody left.
s Draw users and new ones per week. | Fit the S-curve. | Look at the range of the ceiling. | Fit again each week.
w ceiling = the most there can be | turning point = where growth is fastest | saturation = nearly full
u New products, plants, learning.
m The sunflower stops. | By hand: ceiling 80 → fastest at 40. | Never go on with a straight line, never with a doubling.

=== ox-coef
i Why does the house cost 320,000? A line can answer that line by line.
w coefficient = the number in front of a column | intercept = the start value
u Explaining prices, wages or sales to somebody who asks "what does it depend on?".
m Bill | 100 metres, 10 years: 50 + 200 - 10 = 240 thousand. | One more, all else equal.

=== ox-multicol
i "More rooms make the house cheaper." The model says so, and it is not even wrong.
w collinear = nearly the same direction | ridge = a brake that keeps numbers small
u Prices with size and number of rooms, body measurements, and adverts that run at the same time.
m The table | a + b = 10: how much is a? Unknown. | Forecast fine, story not.

=== ox-weightedls
i Three points from the lab, one from memory.
w weight = how strongly a point counts | precision = the opposite of error
u Measuring devices, averages of groups of different size, and studies put together.
m The thumb | Averages of 100 and 25 people: weights 4 to 1. | Exact counts more.

=== ox-stepwise
i The program has chosen. It looks very scientific.
w stepwise = one column in or out at a time | lasso = a brake that sets some to zero
u Judging old studies, and choosing columns in your own regression.
m Dice | 50 noise columns at 5 percent: how many shine? 2 to 3. | Searching costs trust.

=== ox-treeread
i Doctors, judges and grandmothers can read a small tree. That is its greatest strength.
w leaf = the end of a way | depth = number of questions
u Explaining a decision to customers, doctors or managers, and a first look at new data.
m Twenty questions | Depth 3: at most how many leaves? 8. | One way, one rule.

=== ox-treejump
i Prices have risen for five years. The model says: they stop today, exactly today.
w step function = goes in stairs | extrapolate = go beyond the data
u Forecasts of sales, prices and temperatures with trees or boosting.
m The lift | Values 1 to 10, question 50: at most 10. | Inside good, outside blind.

=== ox-boostrate
i One big correction overshoots. Three hundred small ones arrive.
w learning rate = size of one step | early stopping = end when nothing gets better
u LightGBM, XGBoost and CatBoost for tables.
m Pinch by pinch | 0.1 with 200 becomes 0.05 with? About 400. | Slow and many.

=== ox-leafsize
i The rule: "People called Olaf born on 3 May pay late." There was one.
w min_samples_leaf = smallest number of rows in a leaf | calm = does not jump at noise
u Single trees, forests and boosting, whenever the test is much worse than the training.
m Rumour | 10,000 rows, 1 percent: 100. | More rows, calmer leaf.

=== ox-histgb
i Ten million rows in two minutes on a laptop. This is the trick.
w bin = a box for similar values | border = a possible cut
u Tables from about 10,000 rows on. For small ones both are quick.
m Shoe sizes | 4 boxes: 3 cuts. | Rough is good enough.

=== ox-catnative
i 800 towns, 800 columns of zeros. The computer groans.
w native = built in | grouping = who comes to which side
u Postcodes, product groups, browsers, and other text columns.
m Two teams | 5 kinds: 4 cuts, not 15. | Sort, then cut.

=== ox-knnscale
i The nearest neighbour is 45 years older. But his income fits perfectly.
w scale = bring to the same size | distance = how far apart
u Finding similar customers, k-means, SVM, and before every network.
m Millimetres | Age spread 10, difference 20: 2 spreads. | Scale before you measure.

=== ox-knncurse
i 1,000 answers per person. Who is similar to you? Everybody, and nobody.
w dimension = a column | surface = where the data really lies
u Search for similar things, k-means and anomaly detection in wide tables.
m Hotel | Nearest 9.1, farthest 9.8: use? Hardly. | Fewer columns first.

=== ox-nbwhy
i Invented in the time of the horse carriage, and it still sorts mail.
w independent = one says nothing about the other | factor = how strongly a word speaks for it
u Spam filters, sorting short texts, and a first number to beat.
m The aunt | 3 x 2 x 0.5 = 3: 75 percent. | Order yes, percent no.

=== ox-svmkernel
i Red in the middle, blue around it. Draw a straight line. Go on, try.
w kernel = likeness of two points | gamma = how quickly likeness fades
u Small and medium tables with curved borders. For more than about 50,000 rows it becomes slow.
m The cloth | x = -2, 0, 2 with x squared: 4, 0, 4. Cut at 2. | Bend, then cut.

=== ox-kmeanslimits
i The tool found four customer types. It would have found seven as well.
w centroid = the middle of a group | density = how many points per area
u Groups on maps, customers, stars, and before you trust any grouping.
m Biscuits | Long thin cloud, k = 2: cut across. | Round and equal, else no.

=== ox-choosek
i "Find the segments." How many? "You tell me."
w elbow = the bend in the curve | silhouette = nearer to your own group than to the next?
u Groups of customers, topics in texts, and types of machine behaviour.
m Drawers | Error 100, 40, 35, 33: k? 2. | Bend, and use.

=== ox-segname
i Cluster 3. Nobody has ever sent a letter to cluster 3.
w profile = what is typical of it | segment = a group you treat differently
u Marketing, planning a product, and showing results of a grouping to others.
m Nickname | Average 5, group 15: three times as much. | Different treatment or no group.

=== ox-pcaread
i 40 questions, two axes, and suddenly one sees: loud people and early risers.
w loading = weight of a column in an axis | share = how much of the spread it holds
u Surveys with many questions, sensors, body measurements, and drawing data in two dimensions.
m Spice mix | Weights 0.7, 0.7, 0.0: name? What the first two share. | Weights, then name.

=== ox-isoforest
i 10 million payments. Which ten should a person look at today?
w isolate = cut off alone | score = how strange
u Fraud, broken sensors, logins at strange times, and a first look at new data.
m Who is it? | Cuts 3 and 11: which is odd? 3. | Quickly alone, strange.

=== ox-recsysdiv
i You bought a washing machine. Now you are shown nine washing machines.
w re-rank = sort again with a second rule | diverse = not all alike
u Films, news, shopping, and picking passages for a chatbot.
m Buffet | 0.9, 0.88 (twin), 0.7: second place? 0.7. | Good and different.

=== ox-implicit
i He watched the film for four minutes. Liked? He fell asleep, with the film running all night.
w implicit = from behaviour | explicit = said openly
u Films, music, shops, news, and every system without star ratings.
m The soup | Watched 90 percent or 5 percent: weights? 1 and 0.1. | Silence is not a no.

=== ox-twotower
i Ten million videos, a tenth of a second, and your thumb is already moving.
w tower = one of the two networks | candidate = one that gets to the next round
u Videos, shopping, adverts, and search by meaning.
m Cards | 10 million, keep 500: share? 0.005 percent. | Rough and quick, then fine.

=== ox-survcurve
i "How long does a customer stay on average?" Most are still here. So how should one know?
w at risk = still there and seen | censored = the end is not yet known
u Customers, patients, machines, and how long people stay in a job.
m Relay | 10, 1 leaves; 8 at risk, 2 leave: 0.9 x 0.75 = 0.675. | Multiply what stays.

=== ox-elastic
i Coffee two dollars dearer. Will they stay? Bread, petrol, cinema: each has its own rubber band.
w elastic = reacts strongly | log-log = both sides in logarithms
u Prices in shops, tickets, electricity, and subscriptions.
m Rubber band | -1.5 and -10 percent price: +15 percent sales. | Percent for percent.

=== ox-knapsack
i The model knows what each visit brings. The driver has eight hours.
w constraint = a limit | objective = what should be large
u Choosing projects within a budget, loading trucks, planning shifts, and adverts.
m Suitcase | By value per kilo you would take 60 and 100: 160. Best is 220. | Forecast, then choose.

=== ox-newsvendor
i The baker throws away three breads each evening. He is not stupid, he can calculate.
w quantile = the level that covers a share | lopsided = one mistake costs more
u Stock, staff per shift, beds in a hospital, and computing power.
m Party | Both cost the same: 50 percent, the middle. | Costs choose the level.

=== ox-simulated
i 40 customers, one van. There are more orders than atoms in the sun.
w temperature = how bold it is | local = best only in the neighbourhood
u Routes, timetables, arranging machines, and puzzles without a slope.
m The box | Worse by 1 at T = 1: chance 37 percent. | Bold, then careful.

=== ox-abmsim
i Nobody wants a separated town. Each wants only a few similar neighbours. Look at the map.
w agent = a small acting unit | emerge = come out of many
u Epidemics, traffic jams, crowds at an exit, and markets.
m The flock | Rules for a queue: two sentences. Write them. | Simple rules, large pattern.

=== ox-markovattr
i Seven adverts, one sale, and all seven say: "That was me!"
w attribution = who gets the credit | channel = a way to the customer
u Dividing an advertising budget, and showing why the last click is unfair.
m Players | 100 with all, 70 without: 30 percent. | Take out and count.

=== ox-mmm
i "Half of the money for adverts is wasted. I only do not know which half."
w adstock = the lingering effect | saturation = more brings less and less
u Planning adverts on television, radio and online, without following single people.
m Perfume | x / (x + 8) at 8: one half. | Lingers and flattens.

=== ox-monotree
i "What does age do to the price in this model?" One picture answers.
w dependence = how the answer follows a column | ICE = one line per row
u Showing what a boosted model or forest has learned.
m The knob | Means 5, 5, 5: effect? None on average. | One knob, look at the mean.

=== ox-gpintuit
i Five drillings, one oil field. Where do you drill next?
w kernel = how alike neighbours are | band = the range of possible curves
u Expensive experiments in chemistry, maps from a few measuring points, and tuning models.
m The rope | Double the points: work times 8. | Near sure, far humble.

=== ox-bayesopt
i One cake per day, five ingredients. You will not try all mixtures.
w acquisition = how attractive a try is | explore = go where you know nothing
u Tuning large models, recipes in chemistry, and machine settings.
m Pizza | Mean + 1 spread: A 8.1, B 9.5. | Good or unknown.

=== ox-tabnetwork
i Every year a paper says: trees are beaten. Every year the shop still uses trees.
w ragged = with jumps and useless columns | pretrained = has learned before
u Choosing a model for customer data, medical tables, and competitions.
m Bikes | 3,000 rows, 12 columns, an hour: try both and compare. | Fair tuning for both.

=== ox-oddsscore
i At three in the morning in the emergency room nobody opens a notebook.
w point = a rounded weight | cut-off = from here on we act
u Hospitals, banks, and checklists where people must decide quickly.
m Paper | Smoker and pain: 6. Call? Yes. | Simple and used beats perfect and unused.

=== ox-anomalytime
i The value 64 is fine. It is fine at noon. It is four in the morning.
w expected = what is normal now | residual = the gap
u Visitors of a website, power use, payments, and server load.
m School break | Expected 50, gap usual 3, seen 68: 6 times. Look! | Strange for now.

=== ox-linkpred
i "People you may know." And you do know them. A little creepy.
w link = a connection | common = shared by both
u Suggesting friends, finding proteins that work together, and groups of fraudsters.
m Birthday | Common friend with 10 or with 1,000: 0.43 against 0.14. | Rare friends count more.

=== ox-coldstart2
i The shop opens on Monday. How many rolls do you order?
w prior = what you think before | similar = near in size, place and kind
u New shops, new products, new customers, and new films.
m The brother | Own 90 after 1 week, like 50, k 4: 58. | Borrow, then own.

=== ox-conformalsimple
i "About 40." About how about?
w coverage = how often the range holds | quantile = the level for a share
u Prices, delivery times, medical values, and giving a language model's answer a doubt.
m The tailor | Errors 1 to 10, 90 percent: plus or minus 9. | Past errors, future range.

=== ox-distillrule
i "What does it do in there?" Ask it 10,000 questions and write down what you notice.
w surrogate = a stand-in | agree = give the same answer
u Checking a black box before using it, and explaining it to others.
m Child and professor | Agreement 0.97: read it. 0.7: do not. | Imitate, check, read.

=== ox-weakstrong
i In 1906 800 people guessed at a fair. Their middle was off by less than one percent.
w weak = a little better than chance | crowd = many together
u Random forests, asking several models, and decisions in a group.
m The ox | 3 people at 60 percent, two must be right: 65 percent. | Many and different.

=== ox-hierreg
i The best school of the country has 14 pupils. Next year it is the worst.
w pool = put together | shrink = pull to the middle
u Schools, hospitals, shops, players in sport, and ratings with few votes.
m The teacher | Weight 0.2, own 80, mean 50: 56. | Small: more pull.

=== ox-monitorcheap
i The model is not ill. It is simply being fed with empty plates.
w drift = slow change | null rate = share of gaps
u Every model and every nightly load.
m Petrol | Countries: 12 last month, 57 today. Look! | Inputs first.

=== ox-choice
i A long evening in the forum: "XGBoost or a neural network?" Nobody asked how many rows there are.
w constraint = what must hold | shortlist = the few that remain
u The start of a project, and the interview question "which model would you use?".
m Shoes | Must be explained to customers, 3,000 rows: line or small tree. | Limits, list, try.

=== ox-ratioexposure
i The best driver is the one who never drives.
w exposure = how long or how much one was at risk | rate = count per exposure
u Accidents, faults per machine hour, illnesses per 100,000 people, and clicks per view.
m Plates | 3 faults in 50 hours: 6 per 100. | Always per something.

=== ox-spline
i The effect of age rises, rests and falls. A straight line shrugs.
w spline = a curve of joined pieces | knot = the joint
u Effects of age, temperature or time of day that are neither straight nor steps.
m The ruler | 3 knots inside: 4 pieces. | Bend, softly.

=== ox-svdrec
i 5,000 films, you have seen 80. And still the tip fits.
w latent = hidden, without a name | factor = one of the hidden numbers
u Films, music, shopping, and filling gaps in large tables.
m Dark and slow | You (2, -1), film (1, 1): 1. | Two thin tables, one guess.

=== ox-glmlink
i "Predicted: -3 patients on Sunday." The hospital is confused.
w link = the bridge between line and target | family = the kind of noise
u Calls per hour, accidents, insurance claims, and yes or no questions.
m Adapter | Log link, number 0.69: times 2. | Kind first, then line.

=== ox-qlearnintro
i Nobody shows it the way. It only hears "good!" at the end.
w reward = the signal for good | policy = what to do where
u Games, robots, controlling machines, and understanding how language models are trained with rewards.
m Breadcrumbs | One step before home 1, two steps 0.9, three 0.81. | Try, remember, repeat.

=== ox-hmmsimple
i Nobody tells you whether the machine is healthy. It only hums.
w state = how it really is | emission = the sign you see
u Speech, sleep phases, sorting parts of genes, and machines that slowly wear out.
m The cellar | After a long time, chance of rain: 0.3 / 0.5 = 60 percent. | Sign times habit.
`);
