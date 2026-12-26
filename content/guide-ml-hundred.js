/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== m-terms
i You show a child ten dogs and ten cats. Each time you say the name. The eleventh animal it names by itself.
s What do you want to know? The label. | What do you know before? The features. | Collect examples with both. | Learn, then guess.
w example = one row | label = the answer | prediction = the guess
u Every project, every book.
m Front of the card, back of the card. | By hand: 1000 rows, 12 columns, one is the label → 11 features. | Say it: "From ... I guess ..."

=== m-whennot
i A company builds a model for six months. It finds out: customers who cancel... cancel. An "if" would have been enough.
s Can you write down the rule? | Do you have examples? | What does a mistake cost? | Is the simple way good enough?
w heuristic = a rule of thumb | maintenance = looking after it
u The first talk about any project.
m Egg or banquet? | By hand: the rule finds 90%, the model 91%. Worth it? | Always build the simple rule first.

=== m-params
i Before the bike ride you set the saddle. Keeping your balance is something your body learns by itself.
s Which settings are there? | Try some values. | Compare on validation data. | Fix the best, then test once.
w tune = try out settings | default = the setting if you say nothing | weight = a learned number
u Every model.
m Saddle and balance. | By hand: 3 depths · 4 rates = 12 tries. | Change only two or three, the rest hardly matters.

=== m-heart
i You know the way to work by heart. Then a street is closed, and you are lost. Somebody who understands the map is not.
s Keep some rows aside. | Learn on the others. | Compare both scores. | Large gap? Make it simpler.
w overfit = learned by heart | generalise = works on new things | gap = the difference between the two scores
u Every model, every day.
m Exam questions must be new. | By hand: 0.99 and 0.75 → gap 0.24. | Watch the gap, not the glory.

=== m-accuracy
i "Our alarm is right 99.9% of the time!" It has never rung. Not even when the house was on fire.
s How common is each class? | What does the lazy answer reach? | How many of the rare ones are found? | What does each mistake cost?
w majority class = the most common answer | imbalance = one class is rare | baseline = the lazy answer
u Fraud, illness, broken machines.
m Desert weather. | By hand: 990 no, 10 yes → lazy 99%. | First the lazy one, then yours.

=== m-confusion
i "The model has 7% errors." Which ones? 70 people frightened for nothing, or 70 sent home with an illness? The table tells you.
s Truth in the rows, guess in the columns. | Count. | Which box hurts most? | Work on that one.
w true positive = right alarm | false positive = false alarm | false negative = missed
u Every yes-or-no model.
m Two ways to be right, two to be wrong. | By hand: 4 boxes add up to all. | Name the boxes in the words of your problem.

=== m-precrec
i You look for your keys and turn the whole flat upside down. You find them, and 40 other things. Full recall, poor precision.
s What are the "fish"? | How many did you catch? | How much junk is in the net? | Move the limit until it fits.
w recall = share found | precision = share of alarms that are right | threshold = the limit
u Search, medicine, spam, fraud.
m Net and spear. | By hand: 30 right of 40 alarms, 60 in total → 75% and 50%. | Never one without the other.

=== m-howmuch
i "Do we have enough data?" Nobody can tell you from outside. But in ten minutes your own data can.
s Fix a test set. | Train on 10%, 30%, 100%. | Draw the scores. | Climbing or flat?
w learning curve = score against number of rows | informative = says something new
u Planning, budgets for labelling.
m Climb or flat? | By hand: 0.70, 0.75, 0.76 → almost flat. | Ten times the data, a few points more.

=== m-labels
i "Is this mail urgent?" One says yes, one says no. Both are right. And now a computer is supposed to learn it from them.
s Write the question and three examples. | Two people, 100 rows. | Look at the differences. | Repair the guide.
w annotator = the person who labels | agreement = the same answer | ground truth = what we take as true
u Texts, pictures, judging answers of language models.
m First agree, then teach. | By hand: 90% agree, 50% luck → kappa 0.8. | An hour of labelling teaches you more than a day of tuning.

=== m-map
i 200 models in the shop window. You need three of them for 90% of your working life.
s Number, class, group or text? | How many rows? | Simple one first. | A stronger one after that, compare.
w regression = guess a number | classification = guess a class | clustering = find groups
u The start of each project.
m Screw: screwdriver. | By hand: "How many visitors tomorrow?" → a number. | Simple, then boosting, then the rest.

=== m-logloss
i The doctor says "surely nothing". It was something. You would rather have heard: "Probably nothing, 80%."
s Take the probability for the right answer. | Punish: minus logarithm. | Average. | Compare with the lazy 50%.
w proper = honesty pays | confident = near 0 or 1 | penalty = the punishment
u Training classifiers, weather, comparing models.
m Loud and wrong costs double. | By hand: right answer got 0.5 → 0.69. | Compare with "always the base rate".

=== m-macromicro
i Three languages in the app. English works, Spanish works, Tamil does not. "97% satisfied!" Guess who was not asked.
s F1 for each class. | Mean over classes: macro. | Mean over rows: micro. | Far apart? A rare class suffers.
w macro = by class | micro = by row | support = rows in a class
u Topics, pictures, languages.
m One voice for each class. | By hand: 0.9, 0.5 → macro 0.7. | Always print the whole table.

=== m-fbeta
i A car with a great engine and no brakes. "On average quite good." You would not drive it.
s Precision, recall. | Which matters more? Choose beta. | Calculate. | MCC as a second opinion.
w harmonic = pulled by the smaller one | beta = the weight of recall | MCC = correlation of guess and truth
u Comparing models with rare classes.
m Weakest link. | By hand: 0.6 and 0.3 → 0.36/0.9 = 0.4. | A single number is for sorting, not for deciding.

=== m-lift
i 10,000 names and money for 2,000 calls. Alphabetical order? Or first those who will probably say yes?
s Score each one. | Sort. | Count the buyers from the top. | Stop where the profit is highest.
w gain = share of buyers reached | lift = times better than chance | decile = a tenth
u Marketing, inspections, donations.
m Reddest apples first. | By hand: 30% buyers at the top, 10% overall → lift 3. | Tell the boss profit, not AUC.

=== m-groupcv
i The model recognises the illness perfectly! Then you see: it recognises the patient, by the shape of the ribs.
s Who or what repeats? | Will new ones come later? | Keep groups together. | Compare with the mixed score.
w group = rows that belong together | fold = one part of the split | identity leak = recognises who it is
u Medicine, users, sensors, texts by authors.
m Families sit together. | By hand: 60 people, 5 parts → 12 people each. | Big difference between both? You had a leak.

=== m-timecv
i "My model predicts prices to the cent!" It was allowed to peek at the day after. So would you.
s Sort by time. | Cut: before and after. | Leave a gap. | Repeat with later cuts.
w backtest = testing on the past as if it were the future | gap = days left out | horizon = how far ahead
u Sales, prices, everything with a date.
m The arrow points to the right. | By hand: train to May, gap June, test July. | Ask: what did I know that morning?

=== m-comparefair
i 94.1 against 93.8. The team argues for a week. With another random seed it would be the other way round.
s Same splits for both. | Several repeats. | Look at the differences. | Larger than the wobble?
w paired = on the same rows | seed = the start of chance | wobble = how much it changes by luck
u Choosing models, reading leaderboards.
m Side by side. | By hand: differences +1, -1, +1, -1 → 0. | A tie? Simple wins.

=== m-nested
i You throw 200 darts, take a photo of the best one, and send it to your friends. "I am so good at darts!"
s Cut off an outer part. | Search inside the rest. | Judge on the outer part. | Repeat, average.
w inner = for choosing | outer = for judging | optimism = how much too good
u Small data, medicine, papers.
m Choose inside, judge outside. | By hand: 5 outer · 5 inner · 20 settings = 500 fits. | Large data? One clean test set.

=== m-targetlog
i The model is wrong by 20,000. For a palace: great. For a garage: a disaster. It should think in percent.
s Long tail? | Log. | Train and go back. | Is the total right?
w transform = change the ruler | back-transform = go back | RMSLE = error on the log scale
u Prices, sales, durations.
m Percent, not euros. | By hand: log10 of 100 and 1000: 2 and 3. | Check the sum, not only the single guess.

=== m-interact
i Ice cream: sun alone, 120. Holiday alone, 110. Both together: 500, and a queue around the corner.
s What would an expert divide? | Build three to ten candidates. | Compare with and without. | Keep only what helps.
w interaction = together more than alone | cross = two categories as one | ratio = one by the other
u Tables, prices, medicine.
m Salt and chocolate. | By hand: 300,000 / 100 m² = 3,000. | Ask an expert before you multiply.

=== m-datefeat
i "24.12." For the computer a dot between two numbers. For the toy shop the most important day of the year.
s Weekday, month, hour. | Weekend, holiday. | Time since something. | Put circles on a circle.
w cyclical = goes in a circle | recency = how long ago | holiday flag = yes or no
u Sales, traffic, energy, churn.
m Clocks are round. | By hand: month 12 and 1 are neighbours. | What does a person think of when hearing the date?

=== m-hash
i Postcodes, product numbers, names of songs. Thousands of values, and half of them appear only once.
s Count them. | Rare ones to "other". | Still many? Hash, count or target mean. | Test with an unknown value.
w cardinality = number of different values | hash = always the same box | rare = seldom seen
u Shops, adverts, logs.
m Few hooks, many coats. | By hand: 7 values, 3 rare → 5 groups. | What happens to a new one tomorrow?

=== m-colinear
i Two witnesses tell exactly the same story. You do not know more than before. But you trust it twice as much. Careful.
s Correlate the columns. | VIF for each. | Drop or join. | Are the weights calm now?
w collinear = nearly the same direction | VIF = how much the error is blown up | redundant = nothing new
u Regression reports, importance lists.
m Who carries the table? | By hand: r² = 0.9 → VIF 10. | Explain: repair. Guess: leave.

=== m-permimp
i Which spice makes the soup? Leave out one after the other and taste.
s Score on new data. | Shuffle one column. | Score again. | The fall is its importance.
w permutation = shuffling | importance = how much is lost | twin = a column that says the same
u Explaining, tidying up, finding leaks.
m Take one off the field. | By hand: 0.90 → 0.82 = 0.08. | One column towers over all? Suspect a leak.

=== m-pdp
i "What if I were ten years older?" Your model can answer. Copy yourself, change the age, ask again.
s Choose a column. | Set it for all rows. | Average the guesses. | Next value, draw the line.
w PDP = the average line | ICE = a line for one person | marginal = with the others averaged out
u Explaining, checking for nonsense.
m Turn one knob. | By hand: guesses 4 and 8 → 6. | Does the curve make sense to an expert?

=== m-multilabel
i A photo: dog, beach, sunset, your aunt. Which one label is right? All of them.
s One column for each label. | One question for each. | An own limit for each. | Judge by box and by row.
w tag = a label of many | subset accuracy = all boxes right | chain = answers help each other
u Tags, topics, symptoms.
m Tick all that apply. | By hand: 1 of 6 boxes wrong → 0.17. | Rare labels need lower limits.

=== m-missingml
i Question 12: "How much do you earn?" Some people leave it empty. Guess who.
s Which columns have gaps? | By chance or for a reason? | Fill inside the pipeline. | Add a flag and compare.
w native = the model can do it itself | indicator = yes/no for the gap | impute = fill
u Medicine, forms, sensors.
m Silence speaks. | By hand: 2, gap, 4 → fill 3, flag 0 1 0. | Test with a row that is all gaps.

=== m-ordinal
i Shirt sizes. If M is sent instead of L, you may be lucky. If XS is sent, you may not.
s Is there an order? | How bad is off by one, by two? | Regression with cuts, or "more than k?" | Judge by distance.
w ordinal = with an order | cut point = the border between two levels | weighted kappa = agreement that knows distance
u Ratings, sizes, stages of an illness.
m One column of liquid, a few marks. | By hand: truth 4, guesses 5 and 1 → off by 1 and 3. | Compare with plain regression.

=== m-reprod
i "In March we had 0.91!" "How?" Silence. The notebook has been changed 40 times since then.
s Fix the seeds. | Write down data and versions. | Save settings with the score. | Let a colleague repeat it.
w seed = the start of chance | version = the exact state | deterministic = always the same
u Teams, science, audits.
m Write the recipe down. | By hand: 0.80, 0.84, 0.82 → 0.82 ± 0.02. | A result nobody can repeat is a rumour.

=== m-first
i You can read about swimming for a year. Or you can go into the shallow water today. This is the shallow water.
s Load a small, clean table. | Split. | Fit. | Score, and look at the mistakes.
w fit = learn from examples | score = share of right answers | test size = how much is kept aside
u Each project, first hour.
m Load, split, fit, score. | By hand: 45 flowers, 44 right → 0.978. | Type it yourself once, do not copy.

=== m-shap
i "Your loan was refused." "Why?" "Income -12, debts -20, long contract +8." Now you can talk about it.
s Average guess. | Let the features come in one by one. | All orders, average. | Check the sum.
w Shapley value = a fair share | additive = adds up | local = for one row
u Loans, medicine, finding mistakes in models.
m A fair taxi bill. | By hand: alone +10, after the other one +20 → 15. | Local first, then collect many for the overall view.

=== m-counterf
i The door is closed. You do not want a lecture about doors. You want to know where the key is.
s What may be changed? | What does each change cost? | Search for the cheapest way. | Offer several.
w counterfactual = what if it were different | recourse = a way to a yes | feasible = possible in real life
u Loans, job applications, medicine.
m Two minutes earlier. | By hand: needs 60 points, has 52 → 8 more. | Only advice that one can follow.

=== m-advval
i The model was great at home and poor in the competition. Did you practise on grass and play on ice?
s Mark training and test. | Train a classifier. | AUC far above 0.5? | Which column gives it away?
w adversarial = tries to tell them apart | covariate shift = the inputs have changed | weight = how much a row counts
u Competitions, new countries, old data.
m Can you tell the boxes apart? | By hand: AUC 0.52 → fine, 0.95 → look. | Do it before you tune anything.

=== m-noise
i The label says "wolf". You see a dog with a bow tie. Even people who label are tired at five in the afternoon.
s Cross-validated guesses. | Sort by chance of the given label. | Look at the top hundred. | Repair, repeat.
w label noise = wrong answers in the data | confident = very sure | audit = check by hand
u Bought labels, crowd work, old archives.
m The answer key can be wrong. | By hand: 1000 rows, 5% → 50 wrong ones. | An hour of looking beats a night of tuning.

=== m-weak
i 50,000 mails to be sorted by Friday. You cannot read them all. But you know ten words that give most of them away.
s Write rough rules. | Let them vote. | Weight the good ones. | Train a model, test on hand labels.
w weak label = cheap and sometimes wrong | coverage = how often a rule speaks | abstain = say nothing
u Texts, logs, medicine with many notes.
m Ten half-experts. | By hand: +1, +1, -1 → +1. | Two hours of rules beat two weeks of clicking.

=== m-costsens
i Two buttons: "replace" for 50, "leave it" for 0 or 1,000. You need no philosophy. Only a multiplication.
s Write the four costs. | Work out the limit. | Check that probabilities are honest. | Measure the total cost.
w cost matrix = the price of each mistake | expected cost = chance times price | calibrated = honest
u Maintenance, fraud, medicine.
m Umbrella at 30%. | By hand: 0.1 · 1000 = 100 > 50 → replace. | Report money, not accuracy.

=== m-monotone
i The customer pays back a loan, and the score gets worse. The model has seen a strange corner in the data. Try to explain that on the phone.
s Which rules are surely true? | Set the direction for each column. | Train. | Compare with the free model.
w monotone = only in one direction | constraint = a rule it must keep | prior knowledge = what you knew before
u Loans, prices, medicine.
m Not through the river. | By hand: 1, 3, 2 is not allowed, 1, 2, 2 is. | Ask the expert: which ones surely go up?

=== m-reject
i Out of 1,000 letters 700 are clear. The other 300 are written by doctors. Leave those to people.
s Measure how sure it is. | Draw errors against coverage. | Choose the limit. | Learn from the difficult ones.
w abstain = give no answer | coverage = what is decided alone | escalate = pass on to a person
u Medicine, insurance, checking documents.
m "I will ask a colleague." | By hand: 100 cases, 20 passed on, 2 of 80 wrong → 2.5%. | Not knowing is a feature.

=== m-slices
i The new app works for 97% of people! Your grandfather with his old phone is in the other 3%. He calls you every evening.
s List the parts. | Score and number for each. | Two together as well. | Repair the worst, important one.
w slice = a part of the data | worst group = the one it fails most | hidden = the average does not show it
u Every model before it goes live.
m How deep is the deepest place? | By hand: 0.95 · 97 + 0.05 · 60 = 95.2. | Report the worst part next to the mean.

=== m-offon
i The recipe won the cooking competition. In the canteen nobody eats it. The jury had time, the canteen has twenty minutes.
s Offline score. | Same features in real life? | Shadow, then a small trial. | Collect pairs: offline, online.
w offline = on old data | online = with real people | proxy = a stand-in for the real goal
u Search, recommendations, prices.
m Simulator, then road. | By hand: 5 of 6 ideas had the same direction → trust it a little. | Write down each pair of results.

=== m-feedback
i You watch one video about knitting, out of politeness. For three weeks you only see wool. You click, because there is nothing else.
s What does the model decide? | Does it come back as data? | Mix in some chance. | Weigh by the chance of being shown.
w exposure = what gets shown | explore = try something new | propensity = how likely it was shown
u Feeds, adverts, police, loans.
m The path in the grass. | By hand: shown 10 times, clicked 5 → 50%, but is it better than what was never shown? | Always leave a bit of chance in.

=== m-reject-inf
i "All our employees are happy!" The unhappy ones have left. Nobody asked them.
s Who is not in the data? | Why not? | Can I let in a few by chance? | Weight them back.
w selection = who gets into the data | censored = the end is unknown | inverse weight = 1 by the chance of being in
u Loans, jobs, medicine.
m Look at the planes that did not come back. | By hand: 3% let in → each counts as 33. | First question: who is missing?

=== m-early
i You practise a piece on the piano. At some point it gets worse, not better. Close the lid and go for a walk.
s Keep unseen data. | Measure after each round. | No progress for a while: stop. | Go back to the best round.
w patience = how long you wait | best iteration = the best round | validation = the unseen data for choosing
u Boosting, networks.
m Golden, not black. | By hand: errors 5, 4, 3, 4, 4 with patience 2 → stop at 5, keep 3. | Many rounds, small rate, and stop early.

=== m-scorecard
i The doctor on duty has no time for a neural network. She has five questions, ten fingers and thirty seconds.
s Yes-or-no features. | Few with L1. | Round to points. | Table: sum and risk.
w scorecard = questions with points | sparse = few features | risk table = what each sum means
u Emergency rooms, loans, sorting requests.
m Ten fingers are enough. | By hand: 2 + 3 - 2 = 3. | How much worse is it really?

=== m-weights
i The world changed in spring. Half of your data is from before. Throw it away? Or just let it speak more quietly?
s Why should rows count differently? | Choose the weights. | Train with sample_weight. | How many rows is it worth now?
w effective size = what the rows are worth | decay = older counts less | up-weight = count more
u Drift, surveys, rare classes.
m Louder and quieter voices. | By hand: weights 1, 1, 2 → 16 / 6 = 2.7 rows. | Try half-lives like any other setting.

=== m-diverse
i A jury of five people from the same family, or five strangers? You already know whose judgement you trust more.
s Collect guesses on unseen rows. | How alike are the errors? | Mix different ones. | Is the gain worth the cost?
w ensemble = several models together | diverse = making different mistakes | blend = a weighted mean
u Competitions, important forecasts.
m Do not ask the same baker. | By hand: errors +4 and -2 → mean +1. | Correlation of errors first, then mix.

=== m-topk
i Ten results. The right one is at place nine. Technically found. Practically not.
s How many places are seen? | Which ones are good, how good? | Choose the measure. | Average over all questions.
w at k = among the first k | ideal = the best possible order | MRR = 1 by the place of the first hit
u Search, shops, RAG.
m Top counts. | By hand: hits at 1 and 3 → AP = (1 + 2/3) / 2 = 0.83. | Write the @k every time.

=== m-automl
i You press a button, drink a coffee, and have a model. And then somebody asks: "What does it predict, exactly?"
s Goal and measure first. | A clean split. | Let it run for a limited time. | Check for leaks, compare with the simple one.
w search space = what may be tried | budget = the time allowed | yardstick = something to compare with
u Quick starts, small teams.
m Dishwasher, not cook. | By hand: 60 minutes at 20 seconds each → 180 tries. | The best model is worth nothing for the wrong question.

=== m-bvcalc
i You ask ten friends the way. All ten point left, and it is wrong: bias. Or each points somewhere else: variance.
s Many samples. | Train each time. | Mean against the truth. | Spread around the mean.
w bias = wrong on average | variance = jumps with the sample | irreducible = cannot be removed
u Deciding what to do next.
m Two archers. | By hand: guesses 8, 10, 12, truth 13 → bias -3, spread about 2. | First the diagnosis, then the medicine.

=== m-doubled
i The old rule: too large is bad. Then came networks with more weights than data, and they were better. The rule was only half of the picture.
s Small models: the usual curve. | At the border: a peak. | Beyond it: down again. | With a penalty: no peak at all.
w interpolate = hit each training row exactly | overparameterised = more weights than rows | implicit = nobody wrote it down
u Understanding large networks.
m The suitcase. | By hand: 40 rows, 40 weights: exactly one solution, and an ugly one. | Peak at n = p.

=== m-vc
i A witness who confirms every story is worth nothing. A model that fits every story is no better.
s Random labels. | How well can it fit them? | A lot? Then training scores mean little. | More data or stronger brakes.
w capacity = how much it can fit | shatter = split in every possible way | Rademacher = the test with random labels
u Theory, a check for leaks.
m The key for every lock. | By hand: a line in 3D: 4 points. | Try the shuffle test once with your own model.

=== m-dml
i Do reminders help patients? The forgetful ones get more reminders. Two effects in one pot. You have to pull them apart.
s Guess y without the treatment. | Guess the treatment. | Subtract both. | Slope of the rests.
w nuisance = needed, but not interesting | orthogonal = small mistakes do little harm | cross-fitting = guess with a model that has not seen the row
u Prices, medicine, adverts with many columns.
m Clean both, then compare. | By hand: rests of d: 1, -1, of y: 2, -2 → effect 2. | What is missing in the columns? Say it.

=== m-fed
i Your keyboard learns new words from millions of people. Nobody should read your messages for that. And nobody has to.
s Send the model. | A few steps on each device. | Send back only the changes. | Weighted mean, repeat.
w client = one device or hospital | round = once there and back | non-IID = different everywhere
u Keyboards, hospitals, banks.
m The teacher travels. | By hand: weights 1.0 (10 rows) and 2.0 (30 rows) → 1.75. | Without added noise it is not yet private.

=== m-dptrain
i The model is very, very sure about Mr. Miller. Surer than about others. So Mr. Miller was in the clinic. Nobody should have learned that.
s Gradient for each person. | Cut it. | Noise. | Count the privacy budget.
w membership inference = was he in the data? | clip = cut to a length | DP-SGD = training with both
u Health, keyboards, statistics offices.
m Nobody louder than one. | By hand: a push of 5 is cut to 1. | First try: can I tell who was in it?

=== m-continual
i On Monday the network can read 0 to 4. On Tuesday it learns 5 to 9. On Wednesday you show it a 3. It says: 8.
s Keep a small box of old examples. | Mix them in. | Protect or separate. | Test the old things.
w replay = practise old things again | EWC = hold important weights | adapter = a small new part
u Assistants, robots, new products.
m A French page every evening. | By hand: 25 old + 500 new per round → 5% old. | Never celebrate only the new score.

=== m-proto
i The factory has a new part. There are five photos of it. You cannot wait for five thousand.
s Take a ready-made network. | Turn pictures into numbers. | Mean for each class. | Nearest wins.
w shot = an example of a class | way = number of classes | metric learning = learning a good distance
u Faces, parts, rare animals.
m One look is enough. | By hand: (1, 3) and (3, 5) → prototype (2, 4). | First try the mean, then fine-tuning.

=== m-multiobj
i The better model needs four seconds. The worse one is there at once. Who is right, the scientist or the customer?
s Measure all goals. | Cross out what loses everywhere. | Set limits. | Choose, and write down why.
w dominated = worse in everything | front = the ones left over | knee = the bend
u Models on phones, prices, fairness.
m First cross out, then talk. | By hand: (1, 5), (2, 3), (3, 4) → the last one loses against (2, 3). | A limit is clearer than a weight.

=== m-ope
i You have a new idea for the shop window. Try it for a month? Or first ask last year's log, which already knows part of the answer?
s Log choice, chance, result. | Where would the new rule agree? | Weigh by 1 by chance. | Look at the largest weights.
w policy = a rule for choosing | propensity = the chance of being shown | support = everything had some chance
u Adverts, recommendations, medicine.
m Rare witnesses count more. | By hand: results 1 and 0 with weights 5 and 5 over 10 rows → 0.5. | Log the chances from day one.

=== m-dro
i The network recognises cows wonderfully. On the beach it sees none. It had learned: green means cow.
s Form the groups. | Error of each. | More weight for the worst. | Report the worst group.
w spurious = goes together, but only by habit | worst group = the one with the largest error | DRO = training for the worst case
u Medicine, safety, fairness.
m The slowest in the relay. | By hand: errors 0.1 and 0.5 → more weight to the second. | Ask: what if the background changes?

=== m-tabdl
i "Everything is deep learning now." Not in the bank, not in the clinic, not in the shop. There are tables, and there the old tree still stands.
s Boosting first. | Small table? Try a ready-made table model. | Network with care. | Mix them if it pays off.
w foundation model = trained beforehand on very much | in-context = learns from the input | embedding = a vector for a category
u Banks, medicine, competitions.
m The tractor arrives. | By hand: 0.88 and 0.87 with different mistakes → together often 0.90. | Always compare with boosting.

=== m-robust
i A sticker on a stop sign, and the car reads "speed limit 45". You see a sticker. The car sees a different world.
s Slope of the error by the input. | A small step along its sign. | How far does the score fall? | Train with such examples.
w adversarial = made to fool | perturbation = a small change | robust = holds against it
u Cars, face doors, spam filters.
m Aim beats noise. | By hand: 64 pixels · 0.1 · weight 1 = 6.4: a lot, together. | Who would want to fool your model?

=== m-mdl
i Two people explain why the light is off. One: "The bulb." The other needs a plan of the city, three spies and a full moon. Both fit. You believe the first.
s How long is the model? | How long is the list of mistakes? | Add. | The shortest wins.
w Occam = prefer the simple one | BIC = error plus log n per weight | compress = pack
u Choosing the size of a model, clusters, orders.
m Short message, good model. | By hand: one more weight must save more than log n / 2 nats. | Can you say it shorter?

=== m-datavalue
i The soup is too salty. Five people had a hand in it. Take out one after the other in your thoughts, and you will find out who it was.
s A clean validation set. | Worth of each row. | Look at the most harmful ones. | Repair, do not blindly delete.
w leave one out = without this row | influence = how much a row moves the model | valuation = what it is worth
u Cleaning, buying data, explaining answers.
m The team without him. | By hand: 0.90 with, 0.91 without → harm 0.01. | Look before you delete.

=== mx-rulefirst
i Three months of work. Then somebody asks: "What if we simply always say yes on Fridays?"
w heuristic = a rule of thumb | baseline = the number to beat
u The first day of every model project, and the question "why not a simple rule?" in interviews.
m Broom | "No purchase for 90 days" as a rule for leaving: try it. | Broom before robot.

=== mx-target-def
i "Predict who will leave." What does leave mean for somebody who buys once a year?
w window = a piece of time | horizon = how far ahead
u Forecasts of cancellation, failure of machines, late payments, and returning patients.
m The bet | Today 1 May, gap 7 days, window 30: label from 8 May to 6 June. | What, until when, known when?

=== mx-timetravel
i 99 percent in the test. The team orders cake. Do not eat it yet.
w as of = known on that day | leak = information that should not be there
u Every forecast that is built from tables of a company.
m The novel | Row 5 May, value changed 7 May: use? No, the older one. | Known on that day?

=== mx-split-three
i You repeat the exam until you pass, always with the same questions. What do you know then?
w tune = choose settings | judge = the final number
u Every model that you train or tune.
m Exams | 1,000 rows at 70, 15, 15: 700, 150, 150. | Learn, choose, judge.

=== mx-seedvar
i Yesterday 84 percent, today 79. You have changed nothing.
w seed = the start of chance | wobble = how much a score jumps
u Comparing models, reading results of others, and small data sets.
m Tailwind | Scores 80, 84, 82: say 82 plus or minus 2. | Several splits, one mean.

=== mx-learnfeat
i You try six models. A colleague adds one column and wins.
w domain = the field: medicine, shop, sport | ratio = one divided by the other
u Loans, prices of flats, health values such as BMI, and sports data.
m The doctor | Price and square metres: feature? Price per metre. | Ask what an expert looks at.

=== mx-meanenc
i 12,000 postcodes. 12,000 columns of zeros? No.
w cardinality = number of different values | smooth = mix with the average
u Postcodes, product numbers, shops, and other columns with very many values.
m One review | 2 of 2, mean 0.5, weight 2: 0.75. | Few rows, much mean.

=== mx-cyclic
i December and January are neighbours. The table says 12 and 1.
w cycle = begins again | unit circle = a circle with radius 1
u Hours, weekdays, months, and directions in forecasts.
m Round clock | Weekday: divide by 7. | Round things on a circle.

=== mx-missinfo
i 40 percent of a column is empty. Throw it away? First look at who left it empty.
w informative = says something | impute = fill in
u Forms, medical data, surveys, and before choosing how to fill gaps.
m The silent pupil | "Date of last visit" empty: means? Never been here. | Why, before how.

=== mx-imbalthr
i 99 percent right! It has never found a single fraud.
w threshold = the limit for yes | cost = what a mistake costs
u Fraud, illness, faults in a factory, and everything that is rare and expensive.
m Smoke | Miss 99, alarm 1: limit 0.01. | Costs make the limit.

=== mx-multimetric
i Version B: more hits, but 4,000 alarms a day for two people.
w decide = the number that counts | guard = the number that must hold
u Choosing between models, tests of a product, and agreeing with your boss on a goal.
m Brakes | Search engine: decides? Found in the first three. Guard? Time. | One decides, few protect.

=== mx-errorbucket
i You change the learning rate for the ninth time. Have you looked at a single mistake?
w bucket = a kind of mistake | taxonomy = a list of kinds
u Improving any model, chatbot or search. It is also the best way to know your data.
m The wet place | If blur is solved, at most how many mistakes go? 41 percent. | Read, name, count.

=== mx-ceiling
i "Why not 99 percent?" Because the people who wrote the labels do not agree themselves.
w ceiling = the best that is possible | irreducible = cannot be removed
u Planning how much longer to work on a model, and explaining its score to others.
m The letter | Rule 70, model 84, ceiling 88: how much is left? 4. | First the ceiling, then the ladder.

=== mx-datavsmodel
i The team wants to buy data for 50,000 dollars. An hour with a learning curve says whether it is worth it.
w learning curve = score against amount of data | flat = more does not help
u Deciding whether to pay for more labels.
m Hungry or thirsty | 73 at 4,000 and 73.2 at 8,000: flat. | Measure before you collect.

=== mx-pipeline2
i It worked in the notebook. In the program somebody forgot to scale.
w transformer = a step that changes data | fit = learn the numbers for it
u Every model with scikit-learn that goes further than a first try.
m Coffee machine | Steps: fill, scale, model. Save how many objects? One. | One box, one truth.

=== mx-dummyreg
i "Our error is 12 dollars." And somebody who always says 40 has 12.50.
w mean model = always the average | R squared = share of the spread that is explained
u Judging models that predict a number, such as prices, times or amounts.
m Like every year | Errors squared 20, around the mean 50: 0.6. | Beat the mean first.

=== mx-mape
i The product that sells once a month ruins the report of the whole shop.
w MAPE = mean of percent errors | WAPE = sum of errors by sum of values
u Forecasts of sales, stock and demand, where some products sell only rarely.
m Bus or trip | True 10 and 90, errors 5 and 5: WAPE 10 percent, MAPE 28. | Sum first, then divide.

=== mx-rankmetric
i The doctor does not ask "what is the AUC?" She asks "whom do I call first?"
w pair = one of each kind | rank = the order by score
u Comparing models when the limit is not fixed yet.
m Contest | Scores ill 0.7, well 0.6 and 0.8: 0.5. | Order, not truth.

=== mx-calibplot
i You multiply the chance by the price of the damage. If the chance lies, so does the budget.
w calibrated = the chance is honest | bin = cases with similar chance
u Medicine, insurance, weather, and every decision that weighs costs by chances.
m Weather woman | "20 percent", 50 cases, 10 true: honest. | Collect, count, compare.

=== mx-featdrop
i 340 columns. Each must be loaded, checked and explained. Which 300 can go?
w importance = how much is lost without it | redundant = says the same as another
u Simplifying a model, and explaining which data is worth its price.
m The wall | All: 85, without x: 85. x goes. | Out, measure, decide.

=== mx-simpler
i The large model wins by 0.1. It needs 40 times the memory.
w parsimony = using little | wobble = spread of the score
u Choosing the depth of a tree, the number of columns, and the strength of a brake.
m Suitcase | Best 90, wobble 2: limit 88. | Good enough, then small.

=== mx-randomsearch
i 5 settings with 5 values each: 3,125 trainings. Chance finds a good one in 60.
w hyperparameter = a setting you choose | log scale = steps are factors
u Tuning boosted trees and networks with limited time.
m Mushrooms | Best 5 percent hit after 60 tries: chance 95 percent. | Chance first, grid never.

=== mx-monotone
i "You would have got the loan if you earned 200 dollars less." Nobody can explain that.
w monotone = only up or only down | constraint = a rule for the model
u Loans, insurance, prices, and wherever a strange exception could not be explained.
m Staircase | Values 5, 3, 4, 2 falling: 5, 3.5, 3.5, 2. | True rule in, noise out.

=== mx-groupfair
i The assistant understands everybody. Except those with an accent.
w slice = a part of the data | worst group = where it is worst
u Loans, hiring, medicine, speech recognition, and every model used on people.
m The hospital | 90 people at 95, 10 at 50: mean 90.5. | Always ask: for whom not?

=== mx-stalemodel
i In March 2020 people suddenly bought toilet paper. No model knew that.
w decay = getting worse with time | drift = the world moves
u Every model that stays in use for more than a few weeks.
m City map | 1 point per month, 5 allowed: every 5 months. | Measure the shelf life.

=== mx-shadow
i In the test it was perfect. On the first day it says "nan" to 4 percent of customers.
w shadow = runs along, decides nothing | log = the written record
u Replacing a model in a bank, a hospital or a shop, or changing to a new language model.
m Back seat | 1,000 cases, 60 different answers: look at? These 60. | Watch before you let it drive.

=== mx-feedbackloop
i The police patrol where crime was found. They find crime where they patrol.
w loop = the result flows back | explore = try something on purpose
u Recommendations, adverts, loans (you never see whether a refused person would have paid), and police data.
m Same dish | 5 percent chance for others: 1,000 visitors, 50 tries. | Leave a door open.

=== mx-offpolicy
i You cannot turn back time. But you can weigh it.
w propensity = the chance of being shown | off-policy = judging a rule that was not used
u Trying out new rules for adverts, prices and recommendations without risk.
m Loudness | 3 clicks at chance 0.5, 1 at 0.1: 6 and 10. | Write down the chance.

=== mx-costcurve
i "The F1 has risen by 0.02." "And what do I do with that?" asks the shop manager.
w profit curve = money against number of actions | limit = where you stop
u Campaigns, checks for fraud, visits by a sales team, and medical screening.
m Fishing | Cost 2, gain 20: from 10 percent. | Four boxes, four prices.

=== mx-transferable
i 300 photos of your screws. A network from zero needs 100,000.
w pretrained = has learned before | fine-tune = teach the rest
u Photos, text and sound with few examples of your own. Hugging Face has thousands of such models.
m The viola | 200 pictures: train how many layers? The last. | Borrow, then adapt.

=== mx-augment
i 500 photos, all by daylight. The customer photographs at night.
w invariant = stays the same | augment = make more
u Photos, sound and text with few examples.
m The hat | Text: "very good" to "really good": label? Same. | Same answer, other clothes.

=== mx-selflabel
i 60 labels, 1,140 without. It would be a pity to waste them.
w pseudo-label = a label guessed by a model | semi-supervised = few labels, much data
u Many photos or texts without labels, and only a small budget for labelling.
m Homework | Limit 0.95: 1,000 guesses, 400 above: used 400. | Only when sure.

=== mx-activepick
i A doctor has two hours. Which 100 of 50,000 pictures does she look at?
w active = the model chooses the question | budget = how many labels you can pay
u Labels by experts that cost a lot, for example in medicine or law.
m The pupil | Budget 100: 80 unsure, 20 random. | Ask where it hurts.

=== mx-noisylabels
i "Dog" stands under a photo of a muffin. To be fair, it is hard to tell.
w noise = wrong labels | fold = a part that is predicted by the others
u Labels made by many people, old company data, and labels written by an AI.
m Second pair of eyes | 1,000 rows, 5 percent wrong: about 50 to find. | Sure and different: look.

=== mx-splitleak
i In the lab 97, in the clinic 81. Nobody cheated.
w group = rows that belong together | twin = nearly the same example
u Medicine, videos, several orders per customer, and several sentences from one text.
m Coffee stain | 100 videos with 300 pictures: split what? Videos. | What is new in life?

=== mx-ablate
i The paper has five new ideas. One of them works. Which one?
w ablate = take away | control = the version you compare with
u Papers, your own project report, and simplifying a system that has grown.
m The spice | 3 tricks: minimum versions? All, none, and three with one left out: 5. | One change, one lesson.

=== mx-reproduce
i "This is the picture from the paper." "Can you do it again with the new data?" Sweat.
w commit = a saved state of the code | snapshot = data as it was that day
u Projects that last longer than a week, papers, and work in a team.
m Recipe | Note for your last run: all four? Try it. | Code, data, settings, seed.

=== mx-interpret-local
i The bank says: your score is 412. And now?
w local = for one case | counterfactual = what would have changed it
u Refused loans, medical advice, and looking for the reason of a strange answer.
m The talk | Parts -31, -12, +8, +5: sum -30. | One person, one reason, one way out.

=== mx-latency-budget
i The customer has already closed the page. The model now knows what he wanted.
w cascade = small first, large if needed | budget = the time you may use
u Search, payment, driving, and using a cheap language model before an expensive one.
m Reception | 10 percent to the specialist: her work falls by 90 percent. | Time first, then model.

=== mx-documentation
i Somebody uses your model for holidays to choose tenants.
w intended use = what it was made for | limit = where it fails
u Your own projects on GitHub, models in a company, and choosing a model from somebody else.
m Leaflet | Write the "not for" line of your last project. | For, not for, how good, who.

=== mx-onlineoffline
i Error down by 6 percent. Sales: unchanged. The slide was already printed.
w proxy = a stand-in for the true goal | gap = the distance between both
u Search, recommendations, adverts, and ranking of news.
m The sea | 3 of 4 past tests agreed: trust? Some. | Offline chooses, online decides.

=== mx-kfold-by-hand
i 200 rows. Put 40 aside for ever? Too bad. So all take turns.
w fold = one of the parts | k = the number of parts
u Small and medium data sets, comparing models, and choosing settings.
m Friends cook | 100 rows, 5 parts: train on 80, test on 20, five times. | Each once.

=== mx-stackexchange
i The weakest model makes the team better, because it is wrong at other places.
w diverse = different from each other | blend = mix the answers
u Competitions, forecasts, and important decisions where time does not matter.
m Windows | Errors +2 and -2: mean 0. | Different, then together.

=== mx-openset
i The app for mushrooms is shown a shoe. "Edible."
w open set = unknown kinds can come | abstain = say nothing on purpose
u Medicine, factories, self-driving, and chatbots that should say "I do not know".
m Banana | Nearest neighbours at 0.2 or 7: which is strange? 7. | A door for "neither".

=== mx-costofcomplex
i A supplier changes "NL" to "Netherlands". On Monday the model hates the Dutch.
w debt = work that comes back later | owner = who looks after it
u Models in daily use, and cleaning up an old one.
m Pets | Name the owner of your five most important columns. | Fewer, but fed.

=== mx-tabvsimg
i "Which model is the best?" "For what?"
w tabular = rows and columns | pretrained = has already learned
u The first decision in a project, and explaining your choice of model.
m Tools | 1,000 X-rays: first try? A pretrained network. | Data decides.

=== mx-probclass
i "The model has decided." No. The model has guessed, and somebody has set a limit.
w score = what the model gives | decision = what you make of it
u Calling customers, granting loans, medical warnings, and sorting mails.
m Umbrella | Chances 0.2, 0.5, 0.8 with limit 0.4: two calls. | Keep the number.

=== mx-onevsrest
i Your tool can only say yes or no. You have seven kinds of fruit.
w one vs rest = one class against all others | multilabel = several can be true
u Sorting mails, tags for photos, and film genres.
m Ten doctors | 4 classes, each pair: 6 models. | One or several? Ask first.

=== mx-holdoutcustomers
i Every test won, and sales are as before. Where did it all go?
w holdout = kept out on purpose | fade = the effect gets smaller with time
u Adverts, vouchers, recommendations, and judging the work of a whole team.
m Garden bed | 1 million customers, 2 percent: 20,000. | Leave one bed alone.

=== mx-rowsvscols
i "We have found the gene!" Among 20,000, with 50 people.
w p = number of columns | n = number of rows
u Genes, sensors, texts, and any table that is wider than long.
m Clouds | Choosing columns: where? Inside each fold. | Few rows, strong brakes.
`);
