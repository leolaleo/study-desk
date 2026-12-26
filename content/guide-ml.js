/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== what-ml
i How do you explain to someone what an orange looks like? You could write rules: round, orange, bumpy skin. But a small child does not learn it that way. You show it a few oranges and a few apples, and it simply gets it. Machine learning is teaching a computer like a child: with examples.
d On the left a person writes the rules. On the right a person only gives examples with the right answers, and the computer finds the rules by itself.
s Collect examples: six fruits with their weight and skin. | Write the right answer next to each one: apple or orange. | Let the model look at them. That is called training. | It finds a rule: if the skin is bumpy, it is an orange. | Show it a new fruit and ask. That is called prediction.
w model = the thing that has learned the rule | label = the right answer | feature = a fact about each example, such as the weight | prediction = the answer for something new
c «X» holds the facts and «y» holds the right answers. You will see these two letters everywhere. | «.fit(X, y)» is the learning. | «export_text» prints the rule that the model has found. | «.predict([[155, 1]])» asks about a new fruit of 155 grams with bumpy skin.
u Spam filters, photo search, recommendations, translation, and language models.
m Examples in, rule out. | By hand: 150 g bumpy = orange, 130 g smooth = apple. 145 g smooth? Apple. You have just predicted. | Can you write the rule in one line? Then do that.

=== ml-workflow
i A student gets the exam questions the night before. She scores 100 percent. Does she know the subject? Nobody can say. If you let a model see the test questions during training, you have the same problem. Its score looks great and means nothing.
d Work from left to right. The most important box is the first one: put some data away before you do anything else. The last box is opened only once.
s Take 1,000 examples. Lock 200 of them in a drawer. This is the test set. | Learn from the other 800. | Choose between different ideas with a part of these 800. | When you are completely finished, open the drawer. | The score on these 200 is your honest answer. Do not go back and change things.
w training set = the examples to learn from | validation set = the examples to choose with | test set = the examples for the final check | leakage = the model has seen something it should not know
c «train_test_split(..., test_size=.2)» puts 20 percent away. «stratify=y» keeps the mix of classes the same on both sides. | «DummyClassifier» always gives the most common answer. It is the score of a lazy guess. | «make_pipeline» makes sure that the scaling is learned from the training data only.
u Every single machine learning project, small or large.
m The exam stays in the drawer. | By hand: 1,000 rows → 600 learn, 200 choose, 200 in the drawer. | Too good? You have seen the exam.

=== baseline
i Someone tells you proudly: "My weather model is right 90 percent of the time!" You live in a desert. If you always say "no rain", you are right 95 percent of the time. Suddenly the model does not look so clever. Always ask what the simplest guess would get.
d The first bar is a guess without any thinking. The last one is your model. The difference between them is the only thing you really achieved.
s Count your classes. 90 percent are "no", 10 percent are "yes". | Always say "no". You are right in 90 percent of the cases. | Try one simple rule. Maybe 92. | Now train your model. It gets 93. | You gained three points, not 93.
w baseline = the score of a very simple method | dummy = a model that does not look at the data | majority class = the most common answer | gain = how much better you are than the baseline
c Three models are compared: a dummy, a simple one and a strong one. | With accuracy they look nearly the same, because one class is so common. | «average_precision» looks at the rare class. Here you see clear differences. | So the baseline and the measure belong together.
u At the start of every project. It takes five minutes and saves weeks.
m Beat the lazy guess first. | By hand: 95% healthy → "always healthy" scores 95. Your 96 is one point, not 96. | No gain? Take the simple one and go home.

=== loss-functions
i You train a dog. You give it a treat when it comes, and nothing when it does not. The dog learns exactly what you reward. If you reward the wrong thing, it learns the wrong thing. A model is the same. The loss function is the treat, turned around: it is the pain.
d In the middle the guess is perfect and there is no pain. The curve called squared shoots up: one large mistake hurts terribly. The straight lines grow steadily, so large mistakes hurt more, but not wildly.
s The true values are 10, 11, 12, 13 and 60. You may give only one guess for all. | With squared error, the 60 screams loudest. The best guess is 21.2, the mean. | With absolute error, each value has one vote. The best guess is 12, the median. | Huber is in between. | The same data and three different answers, only because the pain is different.
w loss = the number that training tries to make small | squared error = the mistake multiplied by itself | absolute error = the size of the mistake | metric = the number you report to people
c «c» is a long list of possible guesses. | For each kind of pain, the code looks for the guess with the least pain. | The last part punishes "too little" three times as much as "too much". The best guess moves up. | So you can tell the model which mistake is worse.
u In every training. Choosing it well is often more important than choosing the model.
m What you punish is what it learns. | By hand: errors 1, 1, 4: absolute 6, squared 18. The 4 makes 16 of it. | Outliers? Absolute or Huber.

=== sk-api
i All cars have a steering wheel, a gas pedal and a brake. Once you can drive one, you can drive all of them. The people behind scikit-learn did the same for models. Hundreds of models, and the same three commands for each.
d The raw table splits. The numbers go one way and are filled and scaled. The words go another way and become columns. Both come together, and the model gives an answer.
s «fit» means: look at the data and learn. | «transform» means: change the data with what you learned. | «predict» means: give an answer. | A pipeline puts several steps into one box. | You call fit once on the box, and every step does its part in the right order.
w estimator = anything with a fit command | transformer = something that changes the data | pipeline = several steps in one box | grid search = trying several settings and keeping the best
c «make_column_transformer» says which columns get which treatment. | «OneHotEncoder(handle_unknown="ignore")» does not crash when a new word appears later. | «GridSearchCV» tries three values for C with five splits each. | The last lines give it a row with a missing age and an unknown plan. It still works.
u Every project with tables. The names fit and predict have become a standard.
m fit, transform, predict: one song for all. | By hand: scaler learns mean 10 on training. A new 12 becomes 12 − 10, not 12 − its own mean. | fit on the test set? Never.

=== splits
i You learn vocabulary with cards. Then a friend tests you with the same cards, only in a different order. You know them all. Can you speak the language? A shuffled test can be like that. It asks about things the model has already met in another form.
d First ask what will be new when the model is really used. New people? A later time? A new city? The box below tells you how to split.
s You have 300 people with 4 rows each. | You shuffle all rows and split. | Now three rows of a person are in training and the fourth is in the test. | The model does not need to understand anything. It only recognises the person. | Split by person instead. Then the test has only strangers.
w split = divide into training and test | group = rows that belong together, such as one person | stratified = every part has the same mix of classes | time split = learn from the past, test on the future
c The labels are pure chance, so nobody can predict them. An honest score is about 0.5. | «KFold(shuffle=True)» shows an almost perfect score. That is a false success. | «GroupKFold» keeps each person on one side and shows the truth. | «TimeSeriesSplit» always tests on later rows.
u Patients, customers, videos, sensors, and everything with a date.
m Will the person be new? Then the test person must be new. | By hand: 100 people × 5 rows: test = 20 people, not 100 rows. | Has it a date? Past left, future right.

=== bias-variance
i Three students prepare for an exam. The first reads only the title of each chapter. The second learns every sentence by heart, also the printing errors. The third understands the idea. In the exam the questions are new. Who does best? Models have the same three characters.
d Walk to the right and the model becomes more flexible. The error on the training data always falls. The error on new data falls first and then rises again. The best place is at the bottom of that second line.
s Draw a straight line through a wave. It misses almost everything. Too simple. | Draw a curve that bends a little. It follows the wave. Good. | Draw a wild curve that goes through every single point. No mistakes on these points! | Now new points come. The wild curve is far off. | It has learned the noise by heart.
w underfitting = too simple, bad everywhere | overfitting = perfect on training data, bad on new data | noise = random jumps without meaning | generalise = do well on things you have not seen
c «np.polyfit(x, y, d)» fits a curve. A larger d allows more bends. | With degree 1, both errors are high. | With degree 10, the training error is tiny and the test error is large. | You only see the problem because there is a second set of points.
u Every time you train something. Always look at two numbers, never at one.
m Too lazy, just right, too eager. | By hand: train 60, new 58 → lazy. Train 99, new 70 → eager. | Look at two numbers, always.

=== metrics-class
i A smoke alarm can fail in two ways. It can be silent in a fire. Or it can scream when you make toast. Both are mistakes, but one is much worse. A single number such as "95 percent right" does not tell you which of the two it makes.
d Look at the four boxes. The two marked ones are right. The other two are the two kinds of mistake: a missed case and a false alarm.
s Ten people, four of them are ill. | The test says "ill" for three people. | Two of them are really ill, one is not. | Precision: of the three alarms, two were right. That is 67 percent. | Recall: of the four ill people, two were found. That is 50 percent.
w precision = how many of the alarms were right | recall = how many of the real cases were found | false alarm = said yes, was no | threshold = the point from which the model says yes
c «prob» are the numbers the model gives. They only become yes or no when you choose a threshold. | With 0.5 it is careful: few alarms, but it misses two. | With 0.25 it finds all four, but it also gives more false alarms. | You cannot have both for free. You must choose.
u Medicine, fraud, spam, search. Wherever the two mistakes have different costs.
m Precision: may I trust the alarm? Recall: did we miss anyone? | By hand: 10 alarms, 8 right, 16 real cases → precision 80%, recall 50%. | Which mistake wakes you at night? Watch that one.

=== roc-pr
i You buy a radio with a volume knob. You do not judge it at one position only. You turn the knob from quiet to loud and listen to the whole range. A model also has a knob, the threshold. These two curves show you what happens at every position.
d Each point on the line is one position of the knob. To the right you accept more false alarms. Upwards you find more real cases. A good model rises quickly at the start. The dashed line is pure guessing.
s Sort all cases by the score of the model. | Start at the top and say yes to the first one only. | Go down one by one. Each real case moves you up, each false one moves you to the right. | Draw the line. | The area under it is one number for the whole range. 0.5 is guessing, 1 is perfect.
w ROC = real cases found against false alarms | AUC = the area under this line | average precision = the same idea for rare cases | ranking = putting cases in the right order
c The same model is tested twice, once with 50 percent real cases and once with 1 percent. | The ROC AUC is the same. The average precision falls a lot. | «(p[:, None] > q).mean()» compares every real case with every other one and counts who wins. This gives exactly the AUC. | The last line shows that only the order matters, not the size of the scores.
u Comparing models before you have decided on a threshold.
m Turn the knob from 0 to 1 and draw what you hear. | By hand: a good one 0.9, a bad one 0.4: right order. Count such pairs: that is AUC. | Rare cases? Precision-recall.

=== metrics-reg
i Two people guess house prices. The first is always wrong by 10,000. The second is exactly right three times and then wrong by 40,000. On average they are equally wrong. Would you trust them equally? It depends on how much one large mistake hurts you.
d Both bars describe the same kind of guesses. The lower one is longer, because it counts large mistakes more heavily.
s The true values are 100, 150, 200 and 250. | Model A is off by 10 each time. The average mistake is 10. | Model B is off by 0, 0, 0 and 40. The average mistake is also 10. | Now square the mistakes first. A gets 100 on average, B gets 400. | Take the root: 10 for A and 20 for B. Now you see the difference.
w MAE = the average size of the mistakes | RMSE = the same, but large mistakes count more | R² = how much better than always guessing the average | residual = one single mistake: true minus guess
c «np.abs(e).mean()» is the MAE and «np.sqrt((e**2).mean())» is the RMSE. | Both models have an MAE of 10. | The RMSE is 10 and 20. When it is much larger than the MAE, look for a few very bad guesses. | R² near 1 is good. 0 means no better than the average.
u Prices, temperatures, delivery times, and sales forecasts.
m MAE is honest, RMSE is afraid of giants. | By hand: errors 1, 1, 1, 9 → MAE 3, RMSE 4.6. | RMSE much larger? Look for the giant.

=== features
i You want to guess if someone will be late. You know the time: 18:40 on 24 December. A computer sees only a number. But you know more: it is evening, it is a holiday, there is traffic. Turning raw facts into facts that mean something is what makes models good.
d One date and time at the top becomes four useful facts below. Each of them tells the model something that it could not easily see before.
s You have the spending and the number of visits. | Alone, they say little. Someone with many visits spends more, of course. | Divide them: spending per visit. Now you know who buys much each time. | From a date, take the weekday. | From very large numbers, take the log, so that they are not so far apart.
w feature = a fact that the model can use | feature engineering = making better facts from raw ones | ratio = one number divided by another | one-hot = one yes or no column for each category
c «dt.dayofweek >= 5» makes a column "weekend" from the date. | «np.log1p» brings 10 and 1,000 closer together. | «df["spend"] / df["visits"]» is spending per visit. | «get_dummies» turns "free" and "pro" into two yes or no columns.
u In all work with tables. A good fact often helps more than a better model.
m Tell it what you would look at. | By hand: born 1990, bought 2026 → "36 years old" says more than both dates. | Would you know it at that moment? If not, leave it out.

=== encoding
i A model can only read numbers. So you write Oslo = 1, Pune = 2, Rome = 3. Looks fine. But now the model thinks that Rome is three times Oslo and that Pune lies exactly in the middle. You did not say that, but that is what it hears.
d Count your categories and go to the right box. Few without an order: one column for each. With an order: numbers are fine. Hundreds: you need a cleverer way.
s Sizes S, M, L have an order. Write 0, 1, 2. | Cities have no order. Make one column for each city, with 1 for yes and 0 for no. | 5,000 shops would give 5,000 columns. Too many. | So replace each shop by its average result. | But be careful: work out this average without the row itself, or the answer leaks in.
w one-hot = one column for each category | ordinal = numbers that follow a real order | target encoding = replace a category by its average result | smoothing = trust small groups less
c «get_dummies» gives three columns for three cities. | The shops here are pure chance. Still, the careless version finds a "pattern", because each row has seen its own answer. | The safe version finds nothing, and that is the truth. | «smooth» moves a shop with only one sale close to the general average.
u Cities, products, professions, and any other column with words.
m Oslo is not smaller than Rome. | By hand: S, M, L → 0, 1, 2 is fine. Cat, dog, fish → three columns. | Hundreds of kinds? Average result, safely.

=== scaling
i Two people argue. One speaks normally, the other shouts through a megaphone. You hear only the loud one, even if the quiet one is right. A column with values in thousands is the megaphone. Next to it, a column with values below one is not heard.
d Each row is one way to bring the columns to the same loudness. The last column tells you when to take which.
s Age goes from 18 to 90. Income goes from 10,000 to 200,000. | Now compare two people. The difference in income is thousands, in age only ten. | For the model, the age does not exist. | Subtract the average from each column and divide by the spread. | Now both go from about -2 to 2, and both are heard.
w scaling = bringing columns to a similar size | standardise = average 0, spread 1 | min-max = squeeze everything between 0 and 1 | robust = uses the median, so outliers do not disturb
c kNN measures distances. With the raw columns it gets a much worse score than with the scaled ones. | The forest does not care. It only asks "larger or smaller?". | In the last part one value is 1,000. Min-max pushes the other four together near 0. «RobustScaler» keeps them apart.
u kNN, SVM, k-means, linear models and neural networks. Not needed for trees.
m Turn down the loud one. | By hand: 30 with mean 20 and spread 5 → +2. | Trees do not care. Everybody else does.

=== cv-tuning
i You cook a new dish for one friend. He loves it. Is it a good recipe? Maybe he was just very hungry. So you cook it for five friends on five evenings. Now you know how good it is, and also how much the opinions differ.
d Each row is one round. The marked part is the check, the others are for learning. After four rounds, every part has been the check exactly once.
s Cut the data into five parts. | Round 1: learn from parts 2 to 5, check on part 1. | Round 2: learn from 1, 3, 4 and 5, check on part 2. | Go on until every part was checked once. | You have five scores. Take the average, and look at how far apart they are.
w cross-validation = checking several times with different parts | fold = one part | hyperparameter = a setting that you choose, not the model | tuning = looking for good settings
c «cross_val_score(rf, X, y, cv=5)» does all five rounds and gives five scores. | The «plus or minus» shows how lucky or unlucky a single split could be. | «RandomizedSearchCV» tries four random mixes of settings, each checked three times. | «best_params_» shows the winner.
u When you have little data, and whenever you compare models or settings.
m Every part is the judge once. | By hand: 0.80, 0.84, 0.76 → 0.80 ± 0.04. A model with 0.82 is not better. | The more you try, the luckier the winner.

=== regularisation
i You pack a suitcase and pay for every kilo. Suddenly you do not need three pairs of shoes. If a model must pay for each large weight, it also thinks twice. It keeps what is really useful and leaves the rest at home.
d Both make the model pay. On the left, useless things are thrown out completely. On the right, everything becomes a little smaller, but nothing is thrown out.
s Six facts are given, but only two of them matter. | Without a price, the model gives small weights to all six, also to nonsense. | Add a price for the size of the weights. | With L2 all weights shrink. | With L1 the four useless ones become exactly 0. Now you see which ones matter.
w regularisation = a price for a complicated model | L1 = can remove features completely | L2 = makes all weights smaller | alpha = how high the price is
c The data is built so that only the first two columns count, with 4 and -2. | «Ridge» is L2. All six numbers are there, the useless ones near zero. | «Lasso» is L1. The useless ones are exactly 0. | A larger «alpha» means a higher price and a simpler model.
u Linear models with many columns, and in the form of weight decay in every neural network.
m Every kilo in the suitcase costs money. | By hand: weights 3, 0.1 → L1 throws out the 0.1, L2 makes both a bit smaller. | Scale first, or the price is unfair.

=== imbalance
i In a haystack of 10,000 straws lie 100 needles. Someone builds a needle finder. It says "straw" every time and is right in 99 percent of the cases. It is useless. When something is rare, being mostly right is easy and worth nothing.
d Go through these steps in order. The first is free and the most important. Often you do not even need the last ones.
s Count: 3 percent are "yes". | Do not look at accuracy. Look at how many you find, and how many alarms are right. | The normal model finds few, because it needs to be 50 percent sure. | Lower the threshold to maybe 10 percent. It finds many more. | Choose the point where missing one and checking a false alarm are in balance.
w rare class = the one with few examples | class weight = a mistake here counts more | oversampling = using rare examples several times | cost = what a mistake is worth to you
c «class_weight="balanced"» makes mistakes on the rare class more expensive. | «miss, alarm = 20, 1» says that a miss is as bad as 20 false alarms. | The code tries 90 thresholds and takes the one with the lowest cost. | The ranking number hardly changes. The model was already good at sorting. Only the cut was wrong.
u Fraud, rare illnesses, broken machines, and customers who leave.
m 99% right and still useless. | By hand: 1,000 cases, 10 ill, "all healthy" → accuracy 99%, found 0. | First move the threshold, then think about more.

=== learning-curves
i You practise the piano. In the first weeks you get better every day. After a year nothing changes any more. Do you need more practice, or a better teacher? A small chart answers this question for your model.
d The upper line is the score on known data, the lower one on new data. They come closer as you go to the right. If they are still moving towards each other, more data will help.
s Train with 100 rows. Note both scores. | Train with 300, 600 and 1,000 rows. Note them again. | Draw two lines. | A wide gap that is closing: get more data. | Both lines together, but low: more data will not help. You need a better model or better facts.
w learning curve = score against the amount of data | validation curve = score against one setting | gap = the distance between both lines | plateau = the part where nothing changes any more
c Naive Bayes stops getting better early. Its two scores are close together. It is too simple. | The SVM keeps rising. It can use more data. | «validation_curve» changes the depth of a tree. The training score goes up to 1, but the validation score stops earlier.
u Before you spend money on more data or a larger computer.
m Is the gap closing? | By hand: 90 and 70, then 88 and 78, then 87 and 82 → more data will help. | Both flat and low? A better model.

=== calibration
i The weather report says "70 percent rain". You look back at all days with this forecast. If it rained on about 70 percent of them, the report is honest. If it rained only on 40 percent, it is too sure of itself. Models can be too sure as well.
d The dashed line is honesty: said and true are the same. The other line is a model that is too confident. When it says 90 percent, it is right less often than that.
s Take all cases where the model said about 80 percent. | Count how many were really yes. | If it was 80 percent, fine. If it was 60, it is too confident. | Do this for all levels and draw the line. | Then teach a second small model to correct the numbers.
w calibrated = the percent means what it says | overconfident = too sure | Brier score = how far the percents are from the truth, smaller is better | isotonic = a flexible way to correct them
c Naive Bayes says numbers very near 0 and 1, but it is not right that often. | «CalibratedClassifierCV» corrects it. | Look at the rows "says" and "real". After the correction they are close to each other. | The AUC hardly changes, because the order stays nearly the same.
u When someone makes a decision with the percent itself, for example a doctor or an insurance.
m 70% should come true seven times out of ten. | By hand: it said 90% ten times, 6 came true → too sure of itself. | Do people act on the number? Then check it.

=== feature-selection
i You move to a smaller flat and must decide what to take. Some things you use every day. Some you forgot you had. And some work only together, like a lock and its key. Throw away the key, and the lock is useless. Choosing columns for a model is the same.
d Three ways, from quick to thorough. The last column says what each of them can miss.
s First throw out the obvious: columns with only one value, copies, id numbers. | Look at each column alone. Is it connected with the answer? | Careful: two columns can be useless alone and strong together. | Better: train a model and see which columns it uses. | Always choose inside the training data, never with the whole data.
w filter = judge each column alone | wrapper = try groups of columns | noise = a column without meaning | interaction = two columns that only work together
c There are 5,000 columns of pure noise. Nothing can be found. | The careless way chooses the best 20 with all data and gets a high score. That is a false success. | The right way chooses inside each fold and gets about 0.5. | In the last part a and b are useless alone. Together they decide everything.
u Genes, text, sensors, and any table with more columns than you can look at.
m Lock and key are useless alone. | By hand: 1,000 random columns → about 50 look "significant". | Choose inside the training folds, never before.

=== error-analysis
i A shop loses money. The owner could guess why. Or she could take the last fifty complaints and read them. After an hour she knows: thirty of them are about late delivery. Now she knows what to fix. Your model also has complaints. Read them.
d It is a circle, and it never really ends. Collect, give each mistake a reason, count, fix the largest group, and measure again.
s Take 50 cases that the model got wrong. | Look at each one yourself. | Write one word next to it: "blurry", "sarcasm", "wrong label". | Count the words. | Fix the largest group that you can fix. Then start again.
w slice = a part of the data, such as only phones | tag = a short name for the reason | label error = the "right answer" was wrong | gain = how much the total improves if you fix this
c The model is right in about 92 percent of all cases. | The groups look very different. Tablets are bad, but there are few of them. | «gain_if_fixed» multiplies how bad a group is with how large it is. | New users on phones bring more, although their score is better than that of tablets.
u After every first version of a model. It is the best way to know what to do next.
m Read fifty mistakes with a cup of coffee. | By hand: 50 mistakes: 30 blurred, 15 dark, 5 other → begin with blurred. | Before the next model: look.

=== stacking
i You ask one friend for the way. He may be wrong. You ask five friends who do not know each other. If four say "left", you go left. Several different opinions are safer than one. But only if they are really different. Five friends who all copied from the same map do not help.
d The data goes to three very different models. Each gives its opinion. A small last model learns whom to trust, and when.
s Train a linear model, a forest and an SVM. | Each makes mistakes, but not the same ones. | Simple way: take the average of the three. | Clever way: train a small model on their answers. | It learns, for example: "trust the forest more".
w ensemble = several models together | voting = the average or the majority | stacking = a model on top of other models | diverse = different from each other
c The first three lines show each model alone. | «VotingClassifier» averages their percents. | «StackingClassifier» learns how to combine them. | The last line is pure maths: five independent friends who are each right 70 percent of the time are right together in about 84 percent.
u Competitions, and cases where a small gain is worth a slower model.
m Five friends, five different maps. | By hand: three with 70% each, independent: 0.343 + 0.441 = 78% together. | All make the same mistake? Then one is enough.

=== interpret
i Your bank says no to a loan. You ask why. "The computer said so." That is not good enough, for you or for the bank. We often need to know what a model looks at. Luckily you can find out by playing with its inputs.
d Start with your question on the left. The right side gives you the name of the tool.
s Which facts matter in general? Mix up one column and see how much worse the model gets. | If nothing changes, the model did not need it. | In which direction? Change one value for everybody and watch the average answer. | Why this answer for this person? Share the difference from the average fairly among the facts. | Always remember: this explains the model, not the world.
w importance = how much the model needs a fact | permutation = mixing up one column | partial dependence = the average answer when one fact changes | SHAP = each fact's fair share of one answer
c The answer depends strongly on column 0, in waves on column 1, and not at all on column 2. | «permutation_importance» finds this. | The loop sets column 1 to four values. The answer goes up and down again, like the wave. | The last part works out the shares for one case. Together they give exactly the difference from the average.
u Banks, medicine, checking a model for unfair reasons, and finding mistakes.
m Shuffle a column and see who cries. | By hand: score 0.90, after shuffling "age" 0.75, "city" 0.90 → age matters, city does not. | It explains the model, not the world.

=== tuning-bayes
i You look for the best place to fish in a large lake. You could try every spot, one metre apart. Or you try ten spots, notice where the fish bite, and look more closely there. Good searching learns from each try.
d Start with many ideas and give each only a little time. Keep the best third, give them more time, and so on, until one is left. Bad ideas do not cost much.
s Take 27 different settings. | Train each with only a small part of the data. | Throw away the worst 18. Keep 9. | Give these 9 more data. Keep the best 3. | Give the last 3 all the data and take the winner.
w search space = all settings you could try | trial = one try | halving = keep only the best part each round | early stopping = give up on a bad try soon
c «score» is a hidden hill. The search does not know where the top is. | After each try, a small model guesses what the hill looks like and how unsure it is. | It then tries the place with the best mix of "looks good" and "we know little here". | After 12 tries it is nearly at the top. Twelve random tries are usually a little worse.
u When training takes long and you cannot try everything.
m Fish where they bit last time. | By hand: 27 tries with 1/9 of the data, 9 with 1/3, 3 with all → costs 9 full trainings, not 27. | Learning rate first, everything else later.

=== semi-active
i A teacher has 10,000 photos of birds, but time to name only 100 of them. Which 100 should she take? If she takes the easy ones, the computer learns little. If the computer itself says "I am not sure about this one", each answer helps a lot.
d Look at what you have on the left. The right side tells you what to try. Labels are expensive, so each line is a way to need fewer of them.
s Name 20 photos. Train a first model. | Let it look at all the others. | It says: "I am 51 percent sure this is a sparrow." It has no idea. | Name exactly that one for it. | Train again and repeat. Each label now goes where it helps most.
w label = the right answer, given by a person | semi-supervised = few labels, many examples without | active learning = the model chooses what you label next | self-training = the model learns from its own sure answers
c The code starts with 30 labelled digits and adds 20 in each round. | «"random"» picks them by chance. «"ask"» picks those where the two best answers are closest together, so the model is most unsure. | Each way is repeated four times, so luck does not decide. | Asking usually reaches the same score with fewer labels.
u Medicine, languages with little data, and any project where experts must label.
m Let it ask the questions. | By hand: 0.51, 0.97, 0.88 → label the 0.51. | Keep a small test set that was chosen by chance.

=== shift
i You learned to drive in a small village. Now you sit in a car in the middle of a big city. The car is the same, you are the same, but the world is different. Models also meet a new world after training, and they do not say a word about it.
d Three things can change. The inputs look different. The mix changes. Or the meaning itself changes. The examples on the right help you to tell them apart.
s A model learned on photos from one camera. | A new camera arrives. The colours are different. That is covariate shift. | In winter more people have flu. The signs are the same, but there are more cases. That is label shift. | Criminals invent a new trick. What looked harmless is now fraud. That is concept drift. | Each needs a different answer.
w shift = the world is not like the training data any more | covariate shift = the inputs look different | label shift = the mix of answers changed | concept drift = the same input now means something else
c A model tries to tell old rows from new ones. It can do it quite well, so something has changed. | The most important feature is number 0, and that is exactly the one that moved. | Giving more weight to old rows that look like new ones makes the error on new data smaller. | The last lines correct a 30 percent chance for an illness that has become more common.
u Every model that is used for longer than a few weeks.
m The map is old, the city is new. | By hand: a model tells old from new rows with AUC 0.5 → nothing changed. 0.9 → a lot. | Looks, mix or meaning? Name it first.

=== theory
i Why does learning work at all? The model has seen 1,000 cats. Tomorrow it meets one it has never seen, and it says "cat". There is no law of nature that guarantees this. Theory asks when we can expect it, and it has found a few surprises.
d Go to the right for larger models. The error falls, then it rises to a peak, as the old books say. But then it falls again. Very large models can be good, although they fit the training data perfectly.
s Small model: too simple. | A little larger: just right. | As large as the number of examples: it can only just fit every point, and it bends wildly. That is the peak. | Much larger: there are many ways to fit the points. | The training picks a smooth one, and the error falls again.
w generalisation = doing well on new things | capacity = how much a model can bend | double descent = the error goes down, up and down again | no free lunch = no model is the best for everything
c The code makes models with more and more features. | The training error becomes zero at about 100 features, which is also the number of examples. | Exactly there the test error is terrible. | With many more features it becomes good again.
u It helps you understand why huge neural networks work, and why no single model wins everywhere.
m Down, up, and down again. | By hand: 100 points: 10 weights fine, 100 weights terrible, 10,000 fine again. | No model wins everywhere. So test.

=== conformal
i You ask how long the train takes. "About two hours" is nice. "Between 1:50 and 2:20, and I am right 9 times out of 10" is much more useful. With one simple trick you can get such a promise from any model, even if you do not know how it works inside.
d Take any trained model. Let it guess on fresh data and note how wrong it is. Find the size that covers 90 percent of these mistakes. Add it to both sides of every new guess.
s Train your model. | Keep 200 examples that it has never seen. | Let it guess, and write down the size of each mistake. | Sort them. The 90th percent is, say, 12. | From now on you say: "my guess, plus or minus 12". About 9 of 10 times you will be right.
w coverage = how often the truth is inside your range | calibration set = fresh examples to measure the mistakes | interval = from low to high | prediction set = several possible answers in place of one
c The model is trained on one part of the data. | A second part is used only to measure the mistakes. | «np.quantile» finds the size that covers 90 percent of them. | On a third part you can check that the promise holds.
u When someone must know how far off a guess can be: medicine, energy, delivery times.
m My guess ± what I usually miss. | By hand: misses 1, 2, 2, 3, 3, 4, 5, 6, 8, 9 → nine of ten are at most 8. So ± 8. | Fresh data for measuring, or the promise is empty.
`);
