/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== types-ml
i How did you learn? In maths, somebody told you the right answer. When you sorted your shells from the beach, nobody did. And when you learned to ride a bicycle, only your knees told you. A computer can learn in these three ways, too.
d Start with the question at the top. Follow the branch that fits your data. At the end stands the name to search for.
s What do I want to know? | Do I have examples with the answer? | Is the answer a number or a class? | Are there no answers? Then look for groups or strange cases. | Does the answer come only later, after several steps? Then it is about rewards.
w supervised = with answers | unsupervised = without answers | regression = the answer is a number | classification = the answer is a class
c The same flats are used for a price, for a yes or no, and for groups. | The last part tries three options and gets a reward now and then. After a while it nearly always takes the best one.
u The first five minutes of every project.
m Number, name, nothing, reward. | By hand: "spam or not?" → name. "How many days late?" → number. "Which news belong together?" → nothing. | You cannot say what the answer looks like? Then it is too early for a model.

=== target-design
i "Tell me when the guest is late," you say to your friend. The bell rings at 8:01. "He is late!" You meant half an hour. The friend did exactly what you said. A model does that too, only without asking.
d Go from left to right. First comes the decision and only then the target. The last box makes sure that you do not use tomorrow's knowledge.
s Who will use the answer, and what will they do? | When do they need it? That is the cut. | What counts as yes? Write one clear sentence with a time window. | From before the cut you take the facts, from after it the answer. | Look at 20 cases by hand. Do you agree with the labels?
w target = the column that you predict | cut = the moment of the prediction | proxy = a stand-in for the real goal | horizon = how far ahead you look
c «past» and «future» are separated by the first of March. | From the past come the facts, from the 60 days after it the answer «left». | The last lines show a bad proxy: those who click the most are worth the least here.
u At the start of every project. A mistake here cannot be repaired by any model.
m Be careful what you wish for. | By hand: cut 1 March, window 30 days, purchase on 5 April → counts as "left". | Two people label differently? The rule is not clear yet.

=== similarity
i Which city is nearer to yours? As the crow flies, or by train? And who is similar to you: somebody of the same height, or somebody with the same taste in music? "Near" is not one thing. You have to say what you mean.
d Read the middle column. It is the question that each measure asks. Then you know which one you need.
s Write each thing as a list of numbers. | How far apart are they? That is Euclid. | Do they point in the same direction? That is cosine. | How many things do they have in common? That is Jaccard. | Bring the columns to one scale first.
w Euclidean = a straight line | Manhattan = along the blocks | cosine = the angle between two arrows | Jaccard = shared divided by all
c The text b is ten times as long as a but has the same mixture. Euclid does not see it, cosine does. | With raw numbers the income decides who is near. | After scaling, the person with nearly the same age is the nearest.
u Search, recommendations, clustering, finding doubles.
m Crow, taxi, compass, stickers. | By hand: (0,0) to (3,4): crow 5, taxi 7. | Neighbours that make no sense? Scale first.

=== threshold
i The weather app says 30 percent rain. Do you take the umbrella? It depends. On the way to the supermarket: no. On the way to your own wedding: yes. The chance is the same. What you lose is different.
d On the left you raise the alarm too often, on the right you miss too much. In between there is a valley. There it is cheapest.
s What does a false alarm cost? | What does a missed case cost? | Alarm divided by alarm plus miss: this is your point. | Try it on data the model has not seen. | Is there only time for 100 checks? Then simply take the top 100.
w threshold = from here on you say yes | false alarm = acted for nothing | miss = did nothing, but should have | capacity = how many you can handle
c Trying 90 thresholds finds nearly the same point as the rule. | At 0.5 the model finds almost nothing, and it is expensive. | The last line takes the 500 highest ones, because there is no time for more.
u Fraud, medicine, spam, checking machines: everywhere the two mistakes hurt differently.
m Umbrella rule: small cost, big damage → act early. | By hand: alarm 2, miss 6 → 2 / 8 = 25%. | Somebody says 0.5? Ask why.

=== leakage
i A fortune teller knows your name, your job and even the name of your dog. Amazing! Then you notice that her assistant has read your letters in the waiting room. She was not good. She was informed. Models can be fortune tellers like that.
d Four ways for the answer to slip in. The first one is the loudest, the last one the quietest.
s The score is surprisingly good. Do not be happy yet. | Test each column alone. Is one of them nearly perfect? | When does this value come into being? Before or after the answer? | Is the same row or the same person on both sides? | Take it out and measure again. The honest score is lower, and it will hold.
w leakage = the model knows something it could not know | twin = the same row a second time | point in time = what was known then | pipeline = steps that learn only from training data
c Column a helps a bit, but «calls_to_support_after» is suspiciously good. It is filled in only after the problem. | Without it the score falls to the honest value. | With every row twice, the forest recognises the twin and looks excellent.
u Before every good news you tell your boss.
m Too good? Look inside the sleeve. | By hand: predict "ill" from "was given medicine" → 100%, and useless. | For each column: was it already there at the moment of the question?

=== curse-dim
i You hide in a corridor: somebody finds you soon. In a large hall it takes longer. In a skyscraper with a hundred floors, nobody finds you. Every new direction gives you more places to hide. In data the points hide as well.
d On the left the nearest point is really near. On the right it is nearly as far away as the farthest one. Then "near" loses its meaning.
s Put 500 points on a line. They are close together. | Put them into a square. Already more space. | Into a cube, and then into 100 directions. Nearly everything is empty. | Now ask for the nearest one. It is almost as far as all the others. | So keep only the columns that say something.
w dimension = one column, one direction | sparse = nearly empty | intrinsic = how many directions really matter | noise column = a column without meaning
c The first loop shows how nearest and farthest become equal. | To catch 1 percent of the points in 100 columns, you need a box that covers 95 percent of each side. | kNN gets worse with every useless column. | In the last line there are 1,000 columns but only 3 real ones. Then there is no problem.
u When you have more columns than you can explain, in genes, texts and sensors.
m More rooms, better hiding places. | By hand: 10 boxes per column → 2 columns 100 boxes, 6 columns a million. How many rows do you have? | kNN is bad? First throw columns out.

=== full-project
i You have learned to chop, to boil and to season. All exercises. Tonight guests are coming, and you cook a whole meal for the first time. Suddenly the hard part is something else: that everything fits together.
d This is the road from the question to the finished thing. The box "test once" stands near the end for a reason.
s The question: which orders will be late? | Split the data and put the test part away. | How good is a stupid guess? | Build a pipeline: fill, scale, encode, model. | Compare with cross-validation, take the best, and open the test set once.
w end to end = from the first question to the use | stratify = the same share of late ones on both sides | average precision = a score for rare cases | artefact = the finished file that you hand over
c «make» builds the same steps around any model. | «val» compares three models fairly. | Only the winner sees the test set. | The last line gives it an order with a missing distance and an unknown day. It still answers.
u This is the shape of nearly every project with a table. Use it as your template.
m Question, split, guess, pipe, pick, test, tell. | By hand: 100 orders, 20 late, your top 10 contain 8 → precision 80%, recall 40%. | Stuck? Finish it badly first, then make it better.

=== online-learning
i You learn a new way to work. On Monday there is a building site, and you are late. On Tuesday you go around it. You did not study all your trips of the last year. One bad morning was enough. That is online learning.
d Go around: guess, look, correct, next. There is no end and no large pile of data.
s Guess for the new example. | See what was true. | Move the weights a tiny bit. | Throw the example away. | If the world changes, the model comes along by itself, after a while.
w online = one after the other | partial_fit = learn a bit more | learning rate = how strongly the newest counts | catastrophic forgetting = the old knowledge is lost
c In the middle the world turns around. | «old» was trained once and becomes worse than a coin. | «live» stumbles for a short time and then recovers. | The last lines work out mean and spread without storing the data.
u Ads, prices, fraud, sensors, recommendations.
m Guess, look, nudge. | By hand: mean of 4 values is 10. A new 15 comes → 10 + (15 − 10) / 5 = 11. | Does the world change within hours? If not, train every night.

=== uplift
i You give your friend a coupon for coffee. He buys a coffee. Success! Really? He buys one every day. You have only given him money. The coupon would have been worth something for the one who usually walks past.
d Four kinds of people. Only for one of them is your letter worth the stamp. One kind is even harmed by it.
s Draw lots: half of the people get the letter. | Train one model with those who got it. | Train another one with those who did not. | For a new person, ask both and subtract. | Write to those with the largest difference.
w uplift = the difference that you make | persuadable = buys only because of you | counterfactual = the world that did not happen | T-learner = two models, one for each world
c The hidden truth: young and not so loyal people react, very loyal ones are annoyed. | «will» finds the good customers. They would have bought anyway, so little is gained. | «up» finds those who can be moved. That brings far more extra sales for the same number of letters.
u Advertising, help for people who might leave, medicine, politics.
m Not "who will?" but "who will because of me?". | By hand: with letter 30%, without 28% → uplift 2 points. 100 letters → 2 sales. | A success story? Ask what would have happened without it.

=== fairness-metrics
i Two children, one bar of chocolate. Half and half? One has eaten nothing today. The other one has bought it. What is fair? You can discuss for hours, because there is more than one good answer. With models it is the same, only that nobody discusses if nobody looks.
d Three questions that all sound fair. Read them twice. They are not the same.
s For each group count: how many are chosen? | How many of the good ones are found? | How many of the chosen are really good? | Compare the groups. | Talk about what is right here. Then change it and measure again.
w equal selection = the same share in each group | equal opportunity = the same chance for the suitable | proxy = a column that gives the group away | audit = a careful check
c The test is half a point too hard for B. | With one limit for all, far fewer good people of B are found. | With two limits, both have the same chance of 70 percent. | The last line shows that a postcode knows the group in 85 percent of the cases.
u Loans, jobs, schools, insurance, medicine.
m Same share, same chance, same meaning: pick one and say so. | By hand: A 8 of 10 good ones found, B 4 of 10 → half the chance. | "The model does not know the group." Test it: can another model guess it?
`);
