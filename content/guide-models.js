/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== linreg
i You look at flat prices for a week. After a while you notice a pattern: each extra square metre costs about the same. You could now guess the price of a flat you have never seen. Without knowing it, you have built a linear regression in your head.
d Each dot is one home. The line goes through the middle of them. Some dots are above it and some below. The line is chosen so that these distances are as small as possible together.
s Put the dots on paper: size to the right, price upwards. | Draw any straight line. | Measure how far each dot is from the line. Square these distances and add them up. | Move the line a little. Is the sum smaller? | The line with the smallest sum wins. Read the price of a new flat from it.
w slope = how much the price rises for one more square metre | intercept = where the line starts | residual = the distance of a dot from the line | R² = how much of the differences the line explains
c The prices were made with 2.0 per square metre and 10 per room, plus some luck. | The column of ones lets the line start somewhere other than zero. | «np.linalg.lstsq» finds the best line, and the numbers come close to the true ones. | «resid» holds the mistakes. R² near 1 means that they are small.
u Prices, sales, energy use, and as the first model you try for any number.
m One more metre costs so much more. | By hand: price = 50 + 2 × size → 80 m² = 210. | Draw what is left over. A pattern in it? Then it is not a line.

=== logreg
i You studied three hours for an exam. Will you pass? Yes or no is hard to say. A chance is easier: maybe 12 percent. With seven hours it is maybe 88. A straight line would give you 130 percent for ten hours, which is nonsense. So we bend the line into the shape of an S.
d On the left the score is low and the chance is near 0. On the right it is near 1. In the middle it changes quickly. Where the S crosses the dashed line, the model is undecided.
s Work out a score, as in linear regression: hours × weight + start. | The score can be any number, such as -2 or 5. | Push it through the S curve. Now it is between 0 and 1. | Read it as a chance. | Above 0.5 you say yes, below you say no. You may also choose another limit.
w sigmoid = the S curve | probability = a number between 0 and 1 | odds = the chance of yes compared with the chance of no | log loss = the pain when you were sure and wrong
c The true rule in the data: at 5 hours the chance is one half. | «np.exp(m.coef_)» says how much one more hour multiplies the odds. | The chances for 3 and 7 hours come out near 12 and 88 percent. | The last line shows the pain. Being 90 percent sure and right costs 0.11. Being 99 percent sure and wrong costs 4.6.
u Will the customer leave? Is it spam? Is it an illness? It is often the first model for yes and no.
m A score, bent into a chance. | By hand: score 0 → 50%, 2 → 88%, −2 → 12%. | exp(weight) says by how much the odds are multiplied.

=== knn-nb-svm
i Three friends judge a new neighbour. The first says: "Look at the people he sits with. He will be like them." The second collects small signs and adds them up. The third looks for a clear line between two groups and asks on which side he stands. These are three old and still useful models.
d Read the three boxes. Each is a different way of thinking about the same question.
s kNN: a new point comes. Find the 15 closest known points. | Nine of them are red, six are blue. So it says red. | Naive Bayes: each word in an email is a small sign for or against spam. Add up all the signs. | SVM: find the border with the widest free road on both sides. | A new point is judged by the side of the road it is on.
w neighbour = a similar example | k = how many neighbours you ask | margin = the free space next to the border | naive = it pretends that the signs do not depend on each other
c The data has the shape of two moons, so a straight line cannot separate them. | kNN with k = 1 listens to a single neighbour and is nervous. With 15 it is calmer. | The straight SVM does worse. «SVC()» with its normal setting can bend the border and does well.
u kNN for small data and similar items, naive Bayes for text, SVM for small data with a clear border.
m Ask neighbours, add clues, build the widest road. | By hand: 5 neighbours: 3 red, 2 blue → red. | Scale before kNN and SVM.

=== trees
i "Is it an animal? Does it live in water? Is it larger than a car?" With twenty good questions you can guess almost anything. A decision tree plays this game. The clever part is that nobody writes the questions. The tree finds the best ones by itself.
d Start at the top. Answer the question and follow your answer. At the end you find the prediction. Anyone can follow the path and see why.
s You have 5 late and 5 punctual deliveries, all mixed. | Try a question: is it further than 40 km? | On one side you get 4 late and 1 punctual, on the other 1 and 4. Better sorted than before. | Try another question. Does it sort better or worse? | Take the best one. Then do the same again on each side.
w split = a question that divides the data | leaf = the end of a path, where the answer is | pure = only one class is left | Gini = how mixed a group is, 0 means pure
c «gini([[5, 5]])» is 0.5, completely mixed. | Split A gives 0.32 and split B gives 0.286. B is a little purer, so the tree would take B. | The last part builds a tree for three kinds of flowers with only two levels. «export_text» prints its questions.
u When you must explain a decision, and as the building block of forests and boosting.
m Twenty questions. | By hand: 10 mixed. Question splits 5/0 and 1/4 → the left side is pure. | Too deep? It knows every pupil by name, but no new one.

=== forests
i You ask one person how many beans are in a jar. She says 300. You ask a hundred people and take the average. It is astonishingly close to the truth, although nearly everybody was wrong. The mistakes go in all directions and cancel out. A forest is a crowd of trees.
d Each tree sees only a part of the rows and only some of the columns. So the trees are different. Then all of them vote.
s Draw rows by chance from your data. Some come twice, some not at all. | Grow a tree on them. At each question it may look at only a few columns. | Do this 150 times. | Each tree has its own weaknesses. | A new case comes. All trees vote, and the majority wins.
w bagging = many models on different random samples | vote = each tree says one class | out-of-bag = the rows a tree has not seen | importance = how much the forest needs a column
c One tree reaches about 92 percent. The forest is clearly better. | «oob_score=True» tests each tree on the rows it did not see. So you get an honest score for free. | «permutation_importance» mixes up one column at a time and looks at how much worse it gets.
u Tables with numbers and words. It works well without much tuning.
m A crowd guesses better than its members. | By hand: true 100, guesses 80, 95, 110, 115 → average 100. | Hardly any tuning? Start with this one.

=== boosting
i You paint a wall. The first coat covers most of it, but you see spots. With the second coat you do not paint everything again. You paint the spots. The third repairs what is still visible. Boosting builds a model like this, coat by coat.
d Follow the flow. After each tree, you look at what is still wrong. The next tree works only on that. In the bars you see how the error shrinks.
s Start with a simple guess for everybody: the average. | Look at the mistakes. | Grow a small tree that predicts these mistakes. | Add a small part of it to your guess. | Look at the new, smaller mistakes and repeat, hundreds of times.
w residual = what is still wrong | learning rate = how much of each tree you add | round = one more tree | early stopping = stop when new data no longer gets better
c «np.full(200, y.mean())» is the first guess. | «y - pred» are the mistakes, and the tree learns exactly these. | «pred += lr * tree.predict(x)» adds 30 percent of the tree. | The error falls from round 1 to round 30. These are training errors, so in real life you also watch new data.
u It wins most competitions with tables. XGBoost, LightGBM and CatBoost are three versions of it.
m Paint only the spots. | By hand: true 10, guess 6, left 4. Tree says 4, rate 0.5 → 8, left 2. | Small steps, and stop in time.

=== kernels
i Red, blue and red marbles lie on a line. You cannot separate them with one cut. Now hit the table from below. The marbles jump, and for a moment the blue one is lower than the red ones. In the air you can push a sheet of paper between them. A kernel does this trick with numbers.
d On the left, one cut is not enough. On the right, a new direction has been added, x times x. Now one flat cut is enough.
s The points are at -2, 0 and 2. The outer ones are red, the middle one is blue. | No single cut works. | Add a height: x². Now they are at 4, 0 and 4. | Cut at height 2. Red is above, blue is below. | A kernel gets the same result without really calculating the height.
w kernel = a shortcut that compares points in a higher space | lift = give each point more directions | gamma = how far one point can reach | support vector = a point that holds the border in place
c Both numbers in the first line are the same. One goes the long way, the other the short way. | A straight border fails on circles inside circles. | With a small gamma the border is smooth. With 1,000 it wraps around every single point: perfect on training data, bad on new data.
u SVMs on small data, and in Gaussian processes.
m Hit the table so that the marbles jump. | By hand: −2, 1, 2 → squared 4, 1, 4. Now one cut at 2 is enough. | Gamma huge? It learns each point by heart.

=== poly
i A road through the mountains is not straight. You can describe it with one very wild formula. Or you put together short, gentle bends, piece by piece, as road builders do. Splines are the second way, and usually the better one.
d The dashed line is too stiff. The other one follows the ups and downs. It consists of short pieces that fit together smoothly.
s Take x, and add x² and x³ as new columns. | A linear model with these columns can draw curves. | With very high powers the curve goes crazy at the ends. | Instead, cut the range into pieces. | Use a gentle curve in each piece and make them meet smoothly. That is a spline.
w polynomial = powers of x added together | spline = gentle pieces joined smoothly | knot = the place where two pieces meet | extrapolate = guess outside the data you have seen
c Three models get the same wavy data. | The line misses the waves. | The one with power 12 is good inside, but at x = 11, outside the data, it says 72 where the truth is 2.5. | The spline continues calmly in a straight line. | The last line lists the new columns that are made from a and b.
u When the connection bends, but you still want a model that you can explain.
m Bend gently, piece by piece. | By hand: x = 3 → columns 3, 9, 27. | Never trust a curve outside the data.

=== multiclass
i Is it a cat, a dog or a bird? Only one is right. Is the film funny, sad, long? All three can be true. These two questions look alike, but the model needs a different ending for each.
d On the left the answers compete. If one goes up, the others go down. On the right each answer stands alone.
s The model gives three scores: 2.0, 1.0 and 0.1. | Softmax turns them into 66, 24 and 10 percent. Together 100. | Take the largest one. | For films, ask each question alone: funny? sad? long? | Each gets its own percent, and they do not have to add up to 100.
w softmax = turns scores into percents that add up to 100 | multiclass = exactly one answer is right | multilabel = several can be right | macro average = every class counts the same
c The first lines show softmax by hand. | Then a model reads handwritten digits. The table of mistakes shows which two digits it confuses most. | The last line is a warning. The weighted score looks fine, but the macro score shows that the small class is mostly missed.
u Reading digits, sorting emails into folders, tagging photos.
m One winner, or several yeses? | By hand: scores 2, 1, 0 → about 67, 24, 9%. | Small classes? Average over classes, not over rows.

=== clustering
i You empty a box of buttons on the table. Nobody has told you how to sort them. Still, after a few minutes there are piles: large ones, small ones, red ones. You found groups that nobody had named. A computer can do this too, but it cannot tell you what the groups mean.
d Go around the circle. Put down some centres. Each point goes to the closest one. Then each centre moves to the middle of its points. Repeat until nothing moves.
s Choose how many groups you want, say 3. | Put 3 centres anywhere. | Each point joins the closest centre. | Move each centre to the middle of its group. | Some points now have a closer centre. Do it again, until nobody changes.
w cluster = a group of similar things | centre = the middle of a group | silhouette = how well separated the groups are, from -1 to 1 | noise = points that belong to no group
c The data has 4 real groups. The loop tries 2 to 6. | «inertia» always falls when you add groups, so it cannot tell you the best number alone. | The silhouette is highest where the groups are clear. | On two moons k-means fails, because it only knows round groups. DBSCAN follows the shape and finds them.
u Groups of customers, similar pictures, colours in a photo, and first ideas about new data.
m Go to the nearest camp fire. | By hand: 1, 2, 9, 10 with fires at 0 and 8 → groups {1, 2}, {9, 10} → new fires at 1.5 and 9.5. | It always finds groups. Ask if they make sense.

=== density
i From a plane at night you see cities. You do not measure anything. You see bright areas with dark space between them. Where many lights are close together, there is a city. A single light in the dark is just a farm. Some clustering methods look at data in this way.
d The tree joins the closest things first, then groups with groups, until everything is one. Cut it at any height, and you get your groups.
s Take a point. Are at least 5 others very near? Then it is inside a city. | Go to its neighbours and ask the same. | Keep going as long as it is crowded. That is one group. | A point with no crowd around it is noise. | Then take the next point that has no group yet.
w density = how crowded it is | eps = how near is "near" | noise = a point outside of all groups | linkage = how you measure the distance between two groups
c The first line looks at typical distances, so you can choose eps with some reason. | With eps too small, nearly everything is noise. With eps too large, everything is one group. | HDBSCAN copes with groups that are crowded to different degrees. | The last lines show that the way of joining matters. "single" follows the moons, "ward" does not.
u Places on a map, strange shapes, and data with outliers.
m Lights from the plane at night. | By hand: 1, 2, 3, 9 with reach 1.5 → {1, 2, 3} and a lonely 9. | Strange shapes or loners? This one.

=== pca
i You photograph a teapot. From the front you see almost everything: handle, spout, lid. From above you see only a circle. The same teapot, but one picture tells you much more. PCA walks around your data and finds the best place for the camera.
d The dots are people. Most of the difference between them runs along the long line. The dashed line shows the small rest. If you may keep only one direction, keep the long one.
s Taller people are mostly heavier. So height and weight tell you nearly the same. | Turn the axes so that one runs along the crowd. | Call it "size". One number now says almost everything. | The second direction says who is unusually light or heavy for their height. | If it is small, you can leave it out.
w component = a new direction, mixed from the old columns | variance = how much the data spreads | explained variance = how much a direction keeps | projection = the shadow of the data on a direction
c The digits have 64 columns, one for each pixel. | «StandardScaler» brings them to the same size first. | «cumsum()» adds up how much the first directions keep together. | About half of the columns are enough to keep 90 percent.
u Making data smaller, drawing many columns on paper, removing noise.
m Find the best side for the photo. | By hand: spreads 8 and 2 → the first direction keeps 80%. | Different units? Scale first.

=== xgb-deep
i Many people use XGBoost like a coffee machine: press the button, coffee comes out. This time you open the machine. Inside there is one formula, used again and again. When you have seen it, the many settings are no longer a mystery.
d Read from left to right. Where are we now? In which direction is the loss falling, and how much does it bend? Which question brings the most? How large is the step? Then add a small part of it.
s For each row, work out how wrong the guess is (g), and how sure we are (h). | Try a question and split the rows into left and right. | Work out the gain: how much better are two groups than one? | Is the gain smaller than the price for a new branch? Then do not split. | The value of a leaf is -G / (H + λ). A larger λ makes it more careful.
w gradient g = direction and size of the mistake | hessian h = how strongly the loss bends | gain = what a split brings | lambda = makes the steps more careful
c «grow» is the heart. It tries 19 cut points in each column and keeps the best. | «gain» has a minus gamma at the end. That is the price for a new branch. | «if best[1] is None» means no split was worth it, so a leaf is made. | The error on new data falls more slowly than on the training data. At some point it stops falling.
u To understand what max_depth, lambda, gamma and the learning rate really do.
m How wrong (g), how sure (h), how brave (λ). | By hand: G = −10, H = 4, λ = 1 → leaf = 10 / 5 = 2. | A branch must earn more than it costs.

=== glm
i How many calls arrive per hour? It can be 0, 3 or 12. It can never be -2 or 4.7. A normal line does not know that and happily predicts minus two calls. For counts, waiting times and amounts of money there are better relatives of the line.
d Find the kind of number you want to predict on the left. The middle tells you which relative to use.
s You count insurance claims. Many people have 0, some have 1, a few have 3. | Take a Poisson model. It is made for counts. | It works with the log inside, so it can never go below zero. | Read the weights as multipliers. A weight of 0.8 means times 2.2. | Did you watch some people longer than others? Tell the model.
w Poisson = made for counts | rate = how many per hour, month or year | link = the function between the line and the answer | exposure = how long you were watching
c The claims are made with known weights: -0.5 for age and 0.8 for the city. | «sample_weight=months» says that people watched for longer count more. | The model finds weights near the true ones. | «np.exp» of 0.8 is about 2.2, so city life doubles the rate and a bit more. | The normal line gives smaller, less sensible predictions at the low end.
u Calls, accidents, clicks, insurance, and visits to a doctor.
m Counts never go below zero. | By hand: weight 0.7 → times exp(0.7) = 2. | Watched twice as long? Divide by the time.

=== gmm
i At a party you see many people from above. You measure only their height. There are two groups mixed together. Somebody is 168 cm tall. To which group does he belong? You cannot be sure. "57 percent to this group" is a more honest answer than yes or no.
d Go around. Guess the groups. Ask how much each person belongs to each. Move the groups to where their people are. Ask again.
s Guess two hills, one at 150 and one at 190. | For each person, work out how well each hill fits. | Someone with 165 belongs mostly to the first and a little to the second. | Move each hill to the average of its people, counted by how much they belong. | After some rounds the hills stand still, near 160 and 178.
w mixture = several hills on top of each other | soft assignment = a percent for each group | EM = guess, update, guess, update | BIC = a score that helps to choose the number of groups
c «r» holds the shares for each person. Each row adds up to 1. | Then «mu», «sd» and «w» are updated from these shares. | «norm.pdf(168, ...)» shows how a height of 168 is divided between both groups. | The lowest BIC points to the right number of hills. | The last line makes up new heights that fit the data.
u Groups that overlap, unusual values, and making up new data.
m A bit of this, a bit of that. | By hand: hills say 0.03 and 0.01 → 75% and 25%. | It can also invent new points.

=== tsne
i You want to draw a globe on a flat sheet. It cannot be done without lies. Greenland gets too large, or the seas are torn apart. Data with 64 columns on a sheet of paper is even harder. t-SNE draws a map that keeps neighbours together and gives up on the rest.
d The left box says what you may believe when you look at such a map. The right box says what you must not believe. Read the right one twice.
s Take one point and look for its closest neighbours in the real data. | Place all points on paper by chance. | Pull real neighbours towards each other. | Push all others apart. | Repeat hundreds of times until it is calm. Now similar things lie together.
w embedding = a new place for each point | perplexity = about how many neighbours it looks at | UMAP = a similar and faster method | trustworthiness = how many neighbours are kept
c The digits have 64 columns, and we want only 2. | The first line asks: do neighbours still have the same digit? In the t-SNE map mostly yes, in PCA much less. | Trustworthiness measures the same without looking at the labels. | Never put these two new columns into a model as if they were normal features.
u To look at text, pictures or customers and see if there are groups at all.
m Neighbours true, distances not. | By hand: two islands far apart on the map: that means nothing. | Try three settings before you tell a story.

=== timeseries
i You run an ice cream stand and want to know how much to order for Saturday. You think: summer is coming, so a bit more each week. Saturdays are always strong. And there is some luck. Without knowing it, you have split time into three parts.
d What you see is on top. Below are the parts it is made of: the slow rise, the rhythm of the week, and what is left.
s Look at the last weeks. Is there a direction? | Is there a rhythm that repeats every 7 days or 12 months? | Guess in the simplest way: next Saturday will be like last Saturday. | Work out how wrong this is. | Every clever model must first beat this simple guess.
w trend = the slow direction | season = a rhythm that repeats | lag = a value from earlier, such as 7 days ago | horizon = how far you look ahead
c The sales are made with a slow rise, more on weekends, and some luck. | «last» repeats the last value. «seasonal» repeats the last week. | The seasonal guess is much better, because it knows the weekends. | «shift(7)» makes a column with the value of a week ago, ready for any model.
u Sales, energy, visitors, weather and staff planning.
m Slow river, small waves, spray. | By hand: Saturday was 120, last Saturday 100 → next: 120, or a bit more. | First beat "same as last week".

=== arima
i You walk behind someone in the snow. From the last few steps you can guess where the next one will be. If the person stumbled a moment ago, you expect a small correction. ARIMA guesses a series from its last steps and from its last surprises.
d Three letters, three simple ideas. AR looks at the last values. I looks at the changes and not at the values. MA learns from the last mistakes.
s The sales rise all the time. So look at the change from day to day. | Is today's change similar to yesterday's? Then use yesterday's. That is AR. | Was your last guess too low? Then lift the next one a little. That is MA. | Is there a rhythm of 7 days? Then also look 7 days back. | Exponential smoothing is a relative: new days count more than old ones.
w differencing = working with changes | autocorrelation = how similar a series is to its own past | smoothing = recent values count more | stationary = it does not drift away
c «acf» compares the series with itself, 1 and 7 days later. | After «np.diff» the slow rise is gone, and the weekly rhythm is clearly visible. | «holt_winters» keeps three things up to date: the level, the direction and the rhythm. | On the last 14 days it is compared with "same day last week".
u When you have one or a few series and want a quick, solid forecast.
m Yesterday's step, yesterday's surprise. | By hand: 100, 103, 106 → differences 3, 3 → next 109. | Rhythm of 7? Look 7 back.

=== recsys
i A friend with the same taste says: "You must see this film!" You listen to her more than to a stranger. A streaming service has millions of such friends for you. It looks for people who liked what you liked, and shows you what they liked too.
d The table has a hole. Ana has not seen film 2. Leo has the same taste as Ana, and he gave it a 4. So we guess about 4 for Ana. Mei has the opposite taste, so she hardly counts.
s Write down who gave which film how many stars. | Ana: 5 and 1. Leo: 5 and 1. Very similar. | Mei: 1 and 5. The opposite. | What did similar people say about film 2? Leo said 4. | So guess 4 for Ana, and recommend it if that is high enough.
w collaborative filtering = learning from similar people | similarity = how alike two people are | cold start = someone new, about whom you know nothing | anomaly = something that does not fit the rest
c «u @ u[0]» compares everybody with person 0. The second person is very similar, the third is not. | The second half of the code is about the opposite question: who is like nobody? | «IsolationForest» finds the points that are quickly alone. The two strange points were added at the end, and it finds them.
u Films, music, shops, news. And, turned around, fraud and broken machines.
m Show me who likes what you like. | By hand: Ana 5, 1. Leo 5, 1, 4. Then Ana's gap is about 4. | A new person? Show what everybody likes.

=== matfac
i Nobody has told the computer what "action" or "romance" is. It sees only stars. But when it tries to explain the stars with a few hidden numbers per person and per film, such ideas appear by themselves. It discovers taste without knowing the word.
d A person is described by a few numbers, and so is a film. Multiply the matching ones and add them up. 0.9 × 0.8 + 0.1 × 0.2 = 0.74. That is how well they fit.
s Give each person and each film three random numbers. | Take one known rating, for example 4 stars. | Multiply and add. You get 2.1. Too low. | Change the numbers of this person and this film a tiny bit, so that it fits better. | Do this for all known ratings, many times. Then fill in the holes.
w factor = a hidden number, such as "likes action" | latent = hidden, not given in the data | bias = some people always give more stars | sparse = most of the table is empty
c Only 15 percent of the ratings are known. 80 percent of these are used for learning, the rest for the check. | «bu» and «bi» are the habits: friendly people, popular films. | «dU» and «dV» are the small changes after each rating. | 3 hidden tastes work best, because the data was made with 3. With 20 it starts to learn noise.
u Films, music and shops. It became famous in a large film competition.
m Two short lists, multiplied. | By hand: (0.9, 0.1) · (0.8, 0.2) = 0.74. | Too many hidden tastes learn gossip.

=== anomaly
i A bank sees a payment of 50 euros. Normal. It is three in the morning. Also normal. It is in another country. Normal too, people travel. But all three together, for someone who never travels and sleeps at night? Often it is not one value that is strange. It is the combination.
d First ask if you have examples of strange cases. If yes, train a normal classifier. If you only have normal examples, learn what normal looks like. If you have nothing, use methods that look for loners.
s Learn from normal days how the columns belong together. | A new row comes. | Try to rebuild it from what you know about normal days. | If it works well, it is normal. | If the rebuilt version is far from the real one, sound the alarm.
w anomaly = something that does not fit | isolation = how quickly a point stands alone | local outlier = strange compared with its neighbours | rebuild error = the difference between the real and the rebuilt row
c In the 20 strange rows each single value is normal. | "One column at a time" therefore finds almost nothing. | The rebuild method learned how the columns belong together, and it finds them best. | So it depends on what kind of strange you are looking for.
u Fraud, broken machines, attacks on computers, and measuring errors.
m Each single thing normal, all together strange. | By hand: 180 cm fine, 45 kg fine, both together? | Can you check 20 a day? Then take the 20 strangest.

=== gp
i You know the temperature at five times of the day. What was it in between? Near a measurement you are quite sure. Far away you can only shrug. A good answer shows both: a guess, and how much you trust it.
d The middle line is the guess. The two dashed lines show how unsure it is. At the dots they come together. Far from the dots they move apart.
s Assume that near points have similar values. | You know the value at 2 and at 3. | At 2.5 the guess lies between them, and you are sure. | At 4.5 the closest dots are far away, so the range is wider. | At 12 you know nothing. The guess goes back to the average, and the range is as wide as possible.
w Gaussian process = a guess with a measure of doubt at each place | length scale = how far one point reaches | uncertainty = how unsure the guess is | kernel = the rule for how similar two places are
c «k» says how similar two places are. Near is almost 1, far is almost 0. | «mean» and «var» come from two short formulas. | Compare the four lines: the doubt grows with the distance from the data. | «evidence» asks which length scale explains the five points best.
u Few and expensive measurements: chemistry, engineering, and searching for good settings.
m Sure where I have looked, honest where I have not. | By hand: known at 2 and 3. At 2.5: narrow. At 9: "no idea". | A handful of expensive tries? This one.

=== survival
i You ask in a gym: how long do members stay? You take those who have left and work out the average: 4 months. But the loyal ones are still there! You have forgotten the best customers, only because their story is not finished yet.
d Both lines start at 1: everyone is there. They fall as people leave. Plan B falls faster, so people leave it sooner.
s Some people have left. For them you know the time. | Others are still there. For them you know only: at least this long. | Do not throw them away. | At each point in time ask: how many were still here, and how many of them left now? | Multiply the shares that stayed. That gives you the falling line.
w survival = still here | event = the thing you wait for, such as leaving | censored = not finished yet, we only know "at least" | hazard = the risk of leaving right now
c The true average is 12 months, but we watch people only for a while. | The average of those who left is far too low. | Total time divided by the number of departures gives about 12. | «kaplan_meier» builds the falling line, and it is close to the truth at 3, 6 and 12 months.
u Customers, patients, machines, and how long people stay in a job.
m "Not yet" is an answer. | By hand: 10 start, 1 leaves → 90%. Then 1 of 9 leaves → 90% × 8/9 = 80%. | Never throw out those who are still there.

=== bandits
i There are four ice cream shops in your new street. You want to find the best one, but every bad ice cream is a wasted afternoon. So you try each a few times, then go more often to the good ones. Now and then you still try another, in case you were wrong.
d Choose, see what happens, change your mind a little, and choose again. The better your knowledge, the fewer bad choices.
s Try each option once. | One of them won. It could be luck. | Go to the best one most of the time. | Sometimes try one that you know little about. | After many rounds you go to the best one nearly always, and you have wasted little.
w explore = try something new | exploit = use what works | regret = what you lost because you did not take the best | arm = one of the options
c The four options win in 4, 5, 7 and 4.5 percent of the cases. The third is the best. | «even split» tries all of them equally often and loses the most. | «epsilon-greedy» takes the best so far, and in 10 percent of the cases any other. | «ts» draws a possible value for each option from what it knows. It loses very little.
u Headlines, ads, medical studies, and any choice that you make again and again.
m Mostly the best ice cream, sometimes a new one. | By hand: 3 of 10 against 0 of 1. Is the second bad? You do not know yet. | A decision you make a thousand times? Learn while you do it.

=== rl
i You teach a dog to fetch the newspaper. You cannot explain it. But each time it does something in the right direction, it gets a treat. After many tries it knows the whole way, from the door to your chair. The treat at the end has slowly travelled back to the first step.
d The dog, or the computer, is somewhere. It does something. It gets a reward and is somewhere new. It remembers if that was good. Then it goes on.
s A small robot stands at S and wants to get to G. | At first it walks around by chance and bumps into walls. | Each step costs 1. The goal gives 10. | The square just before the goal learns: "this is a good place". | Next time, the square before that one learns the same. So the knowledge moves back to the start.
w agent = the one who learns | state = where it is now | reward = how good that was | policy = what it does in each place
c «step» is the world: walls stop you, the goal gives 10. | «Q» holds one number for each place and direction: how good is it to go there? | The line with «Q[s][a] +=» is the learning. It moves the old number a bit towards the new experience. | At the end the map of arrows shows the learned way.
u Games, robots, and teaching language models what people like.
m A treat at the end teaches the first step. | By hand: goal 10, discount 0.9 → one step before 9, two before 8.1. | It does what you reward, not what you mean.

=== graph-ml
i Tell me who your friends are, and I tell you who you are. Who knows whom often says more about a person than age or job. The same is true for web pages, molecules and cities. Some data is not a table. It is a net.
d Ana is in the middle, connected with four people. If you want to know something about Ana, ask these four first.
s Draw a dot for each person and a line for each friendship. | Count the lines: who knows the most people? | Better: who is known by important people? | Two people have many common friends but do not know each other. Suggest that they meet. | A neural network on a graph lets every dot listen to its neighbours, again and again.
w node = a dot | edge = a line between two dots | PageRank = important is who is linked by the important | message passing = each dot collects news from its neighbours
c The net has two groups with one bridge between 3 and 4. | «rank» spreads importance along the lines, 50 times. | The second eigenvector splits the net exactly at the bridge. | «A @ A» counts common friends. | After two rounds, node 0 knows about its friends and the friends of its friends.
u Social networks, search engines, medicines, maps and fraud rings.
m Tell me your friends. | By hand: A–B, B–C → A and C share one friend. | Two rounds of listening reach the friends of friends.
`);
