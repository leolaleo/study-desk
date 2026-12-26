/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== lda-qda
i You find a feather. Is it from a sparrow or from a pigeon? You know how large sparrow feathers usually are and how much they vary. The same for pigeons. You hold it next to both and say: more likely a pigeon. That is all.
d Two clouds of points, each with its own centre. The dashed line is where both are equally likely.
s For each class: where is the centre? | How wide is it, and in which direction does it lie? | A new point comes. How high would it be on each hill? | The higher one wins. | Same shape for all? Then the border is a straight line.
w centre = the average of a class | covariance = the shape of the cloud | shrinkage = trust the measured shape a bit less | discriminant = what tells the classes apart
c «height» is the formula of the hill, and it gives nearly the same result as QDA. | LDA is worse here, because the two clouds have different shapes. | On the wine data LDA is excellent with only 178 rows.
u Small data, medicine, a quick first model, and drawing classes in two directions.
m L = one Look for all, Q = each its own Quirk. | By hand: centres 2 and 8, same width → the border is at 5. | Few rows, clean numbers? Try LDA before the forest.

=== gam
i How many people rent a bicycle? It depends on the hour: much in the evening. And on the temperature: not in the cold, not in the heat. Each fact has its own curve. You draw both and add them. You have just built a model that your grandmother can read.
d Each column has its own small curve. At the end they are simply added. No secrets.
s Take one column. Which curve describes it? | Do the same for the next one, while the first one stands still. | Go on until all fit well together. | Add all curves for a new day. | Hang the drawings on the wall and ask an expert: does this make sense?
w additive = parts are summed | spline = a smooth curve out of pieces | smoothness = how much the curve may bend | EBM = a modern kind of GAM made with boosting
c The line misses nearly everything. | The GAM is as good as the forest or better, because the truth is really a sum. | «curve» changes only one column and shows its shape: most bikes at 17 o'clock and at about 22 degrees.
u Medicine, energy, insurance, and everywhere you must explain a model.
m One slider for each column. | By hand: hour gives +30, cold gives −12, base 50 → 68. | The forest is only a little better? Take the one you can read.

=== quantile-reg
i When do you leave for the airport? Not at the time that is enough on average. Then you would miss every second flight! You take the time that is enough nine times out of ten. You have been using quantiles all your life.
d The middle line is the usual case. The upper one is the bad day. See how the gap opens: later everything is more uncertain.
s Decide how careful you want to be: 90 percent. | Punish a guess that is too low nine times as much. | The model pushes its guess up until it is balanced. | Do the same for 10 percent. | Between the two lines there are now about 80 of 100 cases.
w quantile = so many percent lie below | pinball loss = the unequal punishment | interval = from low to high | coverage = how many really lie inside
c The first loop finds the best single guess: with 0.5 the median, with 0.9 the 90 percent point. | Three models give low, middle and high. | At x = 9 the range is much wider than at x = 1. | The last line checks the promise.
u Delivery times, staff, energy, stock, and every plan that needs a reserve.
m Airport rule: leave for the bad day. | By hand: 1, 2, 3, … 10 → 90% of the values are at or below 9. | Somebody wants one number? Ask: for the usual day or for the bad one?

=== boost-tune
i You stand in front of an old radio with twenty knobs. If you turn all of them wildly, you never find the station. If you know which one is for the station and which one is for the volume, it takes a minute.
d Go from left to right and turn only one knob at a time. The last step makes everything a little finer.
s Start with the usual settings and note the score. | Let early stopping decide how many trees. | Try small, middle and large trees. | Try the brakes one after another. | At the end make the steps smaller and allow more trees.
w learning rate = how much of each tree counts | leaf = the end of a tree | early stopping = stop when it no longer helps | L2 = keeps the values in the leaves small
c «fit» trains and gives the error on the validation part. | The loop tries one setting after another and keeps the best. | A smaller learning rate needs more trees. Often it helps a little. Here it does not, and that is worth knowing too. | The noise is 2.25. Nobody can get below that.
u Every project with tables where the last few percent matter.
m Speed, trees, size, brakes, slow down. | By hand: rate 0.1 and 200 trees ≈ rate 0.05 and 400 trees. | After an hour of tuning only a tiny gain? Work on the features.

=== cluster-check
i At a party you could divide the guests into three groups: near the buffet, near the music, on the balcony. An hour later everybody stands somewhere else. Were these groups real? Only if they come back tomorrow.
d You repeat the same thing with other parts of the data. If the same people end up together again and again, you may believe it.
s Cluster half of your data. | Cluster another half. | Do both agree for the same people? | Do the same with pure noise. Is your result really better? | At last ask somebody who knows the customers: does this make sense?
w silhouette = how well a point fits its own group | stability = the result comes back | ARI = how much two groupings agree, 1 is perfect | segment = a group that you treat differently
c With real groups both numbers are highest at 4. | With noise the silhouette is lower and does not show a clear winner. | «stable» compares two clusterings of different halves.
u Groups of customers, kinds of cells, topics of texts.
m Clouds have faces, too. Look again tomorrow. | By hand: point a: 1 to its own group, 4 to the next → silhouette (4 − 1) / 4 = 0.75. | Before you give names to groups, run it on noise once.

=== rules
i In the supermarket the chips stand next to the beer. Somebody has noticed something. But how do you find such pairs among ten thousand things? And how do you tell a real pair from pure chance? Everybody buys bags, with everything.
d Three questions in a row. The first says if it is frequent enough, the last one says if it means anything.
s Count how often each thing is bought. | Count how often two things are in the same basket. | Of those with bread, how many have butter? | Is that more than among all people? | If yes, you have found a rule.
w support = the share of all baskets | confidence = B among those with A | lift = compared with what is usual | itemset = a group of things
c The baskets are made so that bread brings butter and beer brings chips. | The best rules by lift are exactly these. | Tea and bag have a confidence of 80 percent but a lift of about 1. It means nothing.
u Shops, films, clicks, medicine: what comes together?
m Lift above 1: friends. Below 1: they avoid each other. | By hand: butter in 20% of all baskets, in 60% of those with bread → lift 3. | A rule with a high confidence? Look at the lift before you tell anybody.

=== topic-models
i You get 10,000 customer letters. What are they about? You cannot read them all. But if you find out that "late", "parcel" and "driver" often appear together, and "login", "password" and "error" as well, you know the two large themes without having read one letter.
d One text can speak about several things. The shares together are 100 percent.
s Count the words in each text. | Which words like to appear together? | Put them into a topic. | For each text: how much of each topic is in it? | Read the top words and give the topic a name.
w topic = words that come together | mixture = shares of several topics | LDA = the classic method for it | NMF = a similar and quick method
c The texts are made of three secret lists of words. | LDA finds the three lists again without knowing them. | The shares of the first text are near the true ones, only in another order. | NMF finds the same words.
u Letters, reviews, news, scientific papers, and first looks at large piles of text.
m Words that eat together belong together. | By hand: "goal bank goal team" → about 3/4 sport, 1/4 money. | You cannot name a topic? Then try fewer.

=== nmf-ica
i You taste a soup and say: carrot, onion, a little garlic. You take a mixture apart in your head. You know that things were only added. Nobody can put "minus one onion" into a soup. NMF tastes data in this way.
d Compare the middle column. Each method looks for another kind of ingredient.
s Three voices reach three microphones, each time in another mixture. | PCA finds the loudest directions, but these are still mixtures. | ICA turns the directions until the signals have as little to do with each other as possible. | Now each one is a single voice. | For things that can only be added, take NMF.
w source = what was there before the mixing | independent = one says nothing about the other | non-negative = zero or more | component = one ingredient
c Raw and PCA find the voices only partly. ICA finds all three almost perfectly. | In the second part NMF finds the three building blocks again. | PCA has minus signs, which are hard to read.
u Brain waves, sound, topics in texts, colours in pictures.
m PCA: big. NMF: bricks. ICA: independent. | By hand: [3, 3, 5] = 3 × [1, 1, 0] + 5 × [0, 0, 1]. | A component with plus and minus that nobody understands? Try NMF.

=== ts-global
i A new ice cream shop opens. How much will it sell on Saturday? It has no past. But the owner has forty other shops, and all of them sell more on Saturdays. The new one will too. The others teach it.
d All shops go into one large table, each day is one row. One model learns from all of them.
s Put all shops under each other. | Give each row what was known a week before. | Divide by the size of the shop, so that all look alike. | Train one model. | Test it from several starting days, always only with the past.
w global model = one for all series | lag = an older value | backtest = a forecast in the past | WAPE = the sum of errors divided by the sum of sales
c 40 shops with very different sizes share the same weekly rhythm. | «avg» is the level of each shop, taken from at least a week ago. | On both starting days the one model is clearly better than "same as last week".
u Shops, energy, hotels, spare parts, everywhere there are hundreds of series.
m Forty shops, one memory. | By hand: average 20, factor for Friday 1.5 → 30. | A new series without history? Let its relatives speak.

=== hmm
i In the casino the man opposite rolls: 3, 6, 6, 2, 6, 6. Has he secretly changed the die? You cannot see it. One six means nothing. But many sixes close together tell a story. How do you find the most likely story?
d The top row is what really happens, but nobody can see it. The bottom row is what you notice. You go from the bottom back to the top.
s Write down how rarely the state changes. | Write down which signs each state shows. | Go through the signs from left to right. | Keep, for each state, only the best way to get there. | At the end walk back, and you have the whole story.
w hidden state = what you cannot see | emission = the sign that a state shows | transition = the change between states | Viterbi = finds the best path
c The die is changed in secret from time to time. | «viterbi» finds most of these times again. | Judging each roll alone is worse. | «forward» gives the chance right now, using everything up to today.
u Genes, sleep, machines, GPS tracks, older speech recognition.
m You see the umbrella and guess the rain. | By hand: loaded shows a six 65%, honest 17% → one six makes "loaded" four times as likely. | Does the answer jump all the time? Make changes rarer in the table.

=== ranking
i You search for "pizza near me". The app finds 300 places. It does not matter if number 214 should be number 215. It matters a lot which three are at the top. Ranking is about the top of the list.
d Three ways to teach a computer the right order. The second one is like a tournament: always two against each other.
s People give marks: this result is good, this one is useless. | Take two results of the same search. Which one is better? | Teach the model to give the better one more points. | Sort by points. | Measure with NDCG: how near is it to the perfect order?
w relevance = how useful a result is | NDCG = quality of the order, the top counts most | pairwise = learn from pairs | position bias = the top is clicked because it is on top
c The first line shows how the score falls when the best result slips down. | «P» holds the differences of two results from the same search. | The model learns that only the first two columns matter. | It beats the order by one column.
u Search, shops, news, jobs, recommendations, and the reranker in RAG.
m The top is gold, page two is a graveyard. | By hand: place 1 counts 1, place 2 counts 0.63, place 4 counts 0.43. | A new order looks better? Test it with real people, not with old clicks.

=== mixed-effects
i Two basketball players. One has thrown twice and hit twice: 100 percent. The other has thrown 500 times and hit 60 percent. Whom do you let throw? You feel it at once: the first one is not really at 100. You pull him down in your head. That is this lesson.
d Both extremes are wrong. The good answer lies between them, and it depends on how much data each group has.
s Work out the average of each group. | How much do groups really differ, and how much is only luck? | A small group: trust it little, pull it to the middle. | A large group: let it stand. | Now you can compare them fairly.
w pooling = putting data together | shrinkage = pulling towards the middle | random effect = the part of each group | multilevel = pupils in classes in schools
c «trust» says how much each group may speak for itself. | The mixed estimate has the smallest error of all three. | The last line shows the "best" school. It looked much better than it really is.
u Schools, hospitals, shops, sellers, players, and prices per region.
m Few throws, little faith. | By hand: own 100, overall 50, trust 20% → 60. | A list of the best and the worst? Look at their sizes first.
`);
