/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== i-dummy
i Somebody asks for the price of a flat. You know nothing about it and say the mean of all flats.
e This number is what you get without thinking. Your model has to be better.
l Tool for numbers. | Training and test go in. | Distance of each test value from the training mean, averaged.
o Taking the mean of the test values. In real life you do not know them.

=== i-mape
i 10 dollars wrong: much for a coffee, little for a car.
e Divide the mistake by the true value. Then coffee and car can be compared.
l Tool for numbers. | Truth and forecast go in. | As arrays. | Only where the truth is not 0. | Mean share of the mistake in percent.
o Dividing by the forecast. Then it pays to guess too high.

=== i-stratify
i 100 patients, 10 of them ill. With bad luck there is no ill one in the test part.
e Cut every group by itself. Then the shares are the same in both parts.
l Answers and share go in. | No test places yet. | Class by class: | where does it stand? | Take a part of these places. | In order.
o Cutting the whole list. If the ones stand at the end, the test holds only one class.

=== i-timecv
i You want to know how well you would have forecast May, June and July. For May you may only use what was known until April.
e Put the tests at the end, one after the other. The training always stops right before.
l Rows, tests, size go in. | None yet. | From the oldest to the newest: | where does it begin? | Training up to there, test after it. | All tests.
o Shuffling. The model then learns from June in order to forecast May.

=== i-fbeta
i For a cancer test it is worse to miss an ill person than to send a healthy one to a second test.
e One number out of two. With b you say how much more the finding counts.
l Hits, false alarms, missed ones and b go in. | Nothing found? | Then 0. | How reliable, how complete. | Both mixed, with b as the weight.
o Mixing up P and R. With b = 1 nobody notices, with b = 2 it is wrong.

=== i-thresh
i The doctor says: you must find at least 90 percent of the ill people. How strict may you be then?
e Begin very strict and loosen slowly. Stop as soon as enough are found.
l Truth, probabilities and goal go in. | How many real yes cases? | From strict to loose: | is the share found large enough? | This is the bar.
o Always taking 0.5. The machine does not know what a missed patient costs.

=== i-lift
i The team can make 100 calls a day, but there are 10,000 customers. Is it better to call by the list of the model than by chance?
e Compare the share of hits in the top part with the share in all. 5 means: five times as many hits per call.
l Rounding up. | Truth, marks and share go in. | The best first. | Only the top part. | Share of hits on top divided by the share in all.
o Rounding down. With few people nobody is left on top.

=== i-brier
i One weather app says 70 percent, the other 100. Which is better in the long run?
e Whoever is very sure and wrong pays dearly. Whoever always says 50 percent gets 0.25.
l Probabilities and what happened go in. | Mean squared distance.
o Turning p into yes and no first. Then the honest 70 is lost.

=== i-calbins
i The model said “80 percent” a hundred times. How often did it happen?
e Put similar forecasts into one box and look at what came true.
l Forecasts, truth and number of boxes go in. | Empty boxes. | Each forecast with its truth | into its box. | For each box: what was said, what happened.
o Forgetting the 1.0. It would need a box that does not exist.

=== i-target-smooth
i From one village there is one customer, and he left. Do 100 percent leave there?
e Pretend that m average customers live there as well. For large cities this hardly changes anything, for tiny ones a lot.
l Categories, answers and strength go in. | The mean of all. | An empty result. | Each category: | its answers, | their mean, pulled a little to the middle. | All codes.
o Working it out with the test rows as well. Then the answer is hidden in the column.

=== i-knnreg
i How much rent is fair? Ask the three most similar flats.
e The nearest ones know best. For “who is nearest” you do not even need the root.
l Tool for numbers. | Rows, answers, the question and k go in. | Squared distance to each row. | The mean of the k nearest.
o Not scaling the columns. Square metres then drown the number of rooms.

=== i-kmeans1
i Two ice cream vans. Each child runs to the nearest one. Then each van moves into the middle of its children.
e First “who belongs to whom”, then “where is the middle”. This is repeated until nothing moves.
l Tool for numbers. | Points and centres go in. | As tables of numbers. | For each point the nearest centre. | The new middles, or the old one if nobody came.
o Dividing by 0 when a centre has no points. Then it becomes “not a number”.

=== i-gini-gain
i “Does it have feathers?” sorts birds from cats well. “Is it brown?” does not.
e A good question makes two tidy heaps. How much tidier it became is the gain.
l Answers and side go in. | How mixed is a heap? | The left heap, | the right heap. | Before minus the mean after, larger heaps count more.
o Not weighting. A tiny tidy heap then looks better than it is.

=== i-gb
i You guess the weight of parcels. First always the mean. Then you look at your mistakes and correct a bit, again and again.
e Each round learns only the mistake that is left. The rate says how much of it you believe.
l Tool for numbers. | Data and settings go in. | As arrays. | The first guess: the mean. | Round after round: | what is still wrong? | On the left and on the right: | correct by a part of the mean mistake. | The final guesses.
o Learning y again each time instead of the mistake. Then nothing improves.

=== i-sgd
i You throw a ball at a basket. After each throw you correct a little.
e The mistake says in which direction and how strongly to correct. Small steps, many times.
l Points, step size, rounds go in. | Begin with a flat line. | Again and again: | one point after the other: | how far off? | Correct the slope, | correct the height. | The line that was learned.
o Too large a rate. The line then swings more and more wildly.

=== i-softce
i The model says: cat 95 percent. It was a dog. That should hurt.
e Turn marks into probabilities, look at the one of the truth. The smaller it was, the larger the punishment.
l Two tools for calculating. | Marks and the right place go in. | The largest mark. | The sum, without endless numbers. | The logarithm of the sum minus the right mark.
o exp(1000). The computer says “too large” and stops.

=== i-dropmask
i In a choir half of the singers are at home each time. The others sing twice as loud. So nobody can hide behind others.
e Without making it louder, the net would hear less in training than later in real use.
l Tool for numbers. | Values, mask and share go in. | Those who stay, a bit louder.
o Also dropping in real use. Then the same question gets a different answer each time.

=== i-lnorm
i One microphone is loud, one is quiet. Bring both to the same loudness before you mix them.
e Each row is brought to mean 0 and spread 1 by itself. That keeps deep nets steady.
l Tool for numbers. | The rows go in. | As numbers. | Mean and spread of each row. | Moved and scaled.
o Taking the mean over the columns. That is batch norm and depends on the other rows.

=== i-conv1
i You lay a small stencil over a long row of numbers and move it one place at a time.
e The stencil [-1, 1] shows where something changes. A net finds its own stencils.
l Row and pattern go in. | How long is the pattern? | At each place: multiply side by side and add up.
o One place too many at the end. The pattern then sticks out.

=== i-outsize
i You lay a stencil of 3 on a picture of 28. It cannot stand on the very edge.
e With a border around it (padding) the picture stays the same size. With large steps (stride) it becomes smaller.
l Width, stencil, step and border go in. | How often does the stencil fit?
o Forgetting the 1. The first place counts too.

=== i-attnmask
i While reading aloud you may not peek at the next line. Neither may a model that learns to write on.
e Set all forbidden places to minus endless. After softmax exactly 0 is left of them.
l Tool for numbers. | The scores go in. | As numbers. | Hide everything above the diagonal. | Made harmless and turned into sizes. | Each row together is 1.
o Setting forbidden scores to 0. A 0 is an ordinary score and gets a weight.

=== i-posenc
i “Dog bites man” and “man bites dog” have the same words. The model must know who stands where.
e Many clock hands with different speed. Together they show a different picture at each place.
l Two waves. | Place and size go in. | Empty. | Pair by pair: | how far has this hand turned? | Its height and its width. | The plate.
o Just using 1, 2, 3. For long texts the numbers become huge.

=== i-bpecount
i To write less you invent a sign of your own for “th”, because it comes so often.
e Go through all words and count neighbours. A word that appears five times counts five times.
l The counter. | The words go in. | Empty counter. | Each word with its frequency: | each pair of neighbours | gets that many points. | The most frequent one.
o Counting each word only once. Then rare words decide.

=== i-topp
i “I drink a cup of ...” Tea, milk, but please not sand, not even rarely.
e Cut off the long tail of unlikely words. What is left is shared out anew.
l Words and limit go in. | Nobody yet, sum 0. | The most likely first: | take it, | add it up. | Enough? | Stop. | Divided by the sum, so that it is 1 again.
o Forgetting to divide. Then the probabilities no longer add up to 1.

=== i-ngram-pp
i “Good morning” surprises nobody. “Good refrigerator” does.
e Rare neighbours have a small probability and a large logarithm. The plus 1 makes sure that nothing is impossible.
l The logarithm. | Counts and sentence go in. | No surprise yet. | Each pair: | what followed this word so far? | Add how surprising this one is. | The mean per step.
o p = 0 for unknown pairs. The logarithm of 0 does not exist.

=== i-bleu1
i A translation says “the the the the”. All four words are in the original. Is it good?
e Each word may only score as often as it really stands there.
l The counter. | Both texts go in. | Count the words of both. | What they have in common, divided by the length.
o Only asking “is the word in there?”. Then the silly sentence gets full marks.

=== i-mrr
i You search and click. Did you have to scroll?
e First place gives 1, second a half, third a third. Whoever finds nothing gets 0.
l The results of all searches go in. | One divided by the place of the first good one, averaged.
o Counting places from 0. Then you divide by zero for the best result.

=== i-chunkover
i You cut a long text into cards for a search. No sentence should be torn apart, and the cards should overlap a little.
e Fill a card until the next sentence does not fit any more. The last sentence goes onto the next card as well.
l Sentences and limit go in. | How many words are in a list? | Finished cards and the present one. | Sentence by sentence: | does it no longer fit? | The card is finished. | The next begins with the last sentence, if there is room. | Put the sentence on it. | The last card as well.
o Cutting after a fixed number of signs. Then “not” may stand on another card than “allowed”.

=== i-cosrank
i You ask a question. Which three notes fit best?
e Similar meaning means: the arrows point in nearly the same direction. How long they are does not matter.
l Tool for numbers. | Question, notes and number go in. | As numbers. | How similar is the direction? | Places of the best.
o Without dividing by the length. Long texts then always win.

=== i-rouge
i Two summaries of the same film. How much of the thread do they share?
e Read both texts at the same time. If the words are equal, the thread becomes longer. If not, skip one on one side.
l Both texts go in. | Words of b, and an empty first row. | Word by word of a: | a new row. | Against each word of b: | one longer, or the better of both neighbours. | Go on with this row. | Bottom right is the answer.
o Counting common words. “x y z” and “z y x” then look the same.

=== i-ucb
i Three restaurants. One is good, one you tried once, one never. Where do you go today?
e The second part is a bonus for “I hardly know this one”. It becomes smaller the more often you go there.
l Root and logarithm. | Wins, plays and round go in. | One never played? | Try it. | The best of mean plus bonus.
o Always taking the best so far. A place that had one bad day never gets a second chance.

=== i-qstep
i A mouse in a maze. This step brought it closer to the cheese. It remembers a bit of that.
e What a step is worth is the reward now plus the best that is possible afterwards. Do not believe it at once but only a part.
l Memory, place, move, reward, next place and settings go in. | The best that is possible there. | What was thought so far. | Moved a bit towards the new experience. | The new value.
o Replacing the old value completely. One lucky day then decides everything.

=== i-psi2
i In spring half of the customers were young, now 80 percent. Does the model still fit?
e Compare box by box. Below 0.1 is calm, above 0.25 one should look closely (a rule of thumb).
l The logarithm. | Old and new shares go in. | No share is really 0. | Difference times logarithm, added up.
o ln(0) for an empty box. That is why there is a smallest share.

=== i-permimp
i Which spice makes the soup? Leave one out after the other and taste.
e Shuffling destroys only the connection of this one column. If the model suffers, it needed it.
l Tool for numbers. | Model, data, answers, column go in. | Work on a copy. | Shuffle this one column. | How much accuracy is lost?
o Shuffling the original. After that all further columns are tested with broken data.

=== i-early
i You learn for a test. If two evenings bring nothing new, go to sleep.
e Watch the mistakes on data the model does not learn from. If they no longer fall, more training only brings overfitting.
l The mistakes per round and the patience go in. | No best yet, no waiting. | Round by round: | better? Then begin waiting anew, otherwise wait one longer. | Patience over? | Stop here. | It ran to the end.
o Stopping at the first bad round. Mistakes always wobble a little.

=== i-lrsched
i An engine in winter: first slowly, then full speed, and gently to a stop at the end.
e In the beginning the net knows nothing, and large steps would throw it off. At the end small steps find the exact place.
l Cosine and pi. | Step and settings go in. | Still warming up? | A part of the full speed. | Down along half a wave.
o Beginning at full speed. Large nets then often “explode” in the first steps.

=== i-params
i Every neuron in one layer is tied to every neuron of the next. How many threads are there?
e Each thread is a number to be learned. Each neuron also has a number of its own.
l The sizes go in. | For each pair of neighbours: threads plus own numbers.
o Forgetting the biases. It is a small mistake, but tools then show another number than you.

=== i-gradcheck
i You wrote down a formula for the slope. Before you train for a night, test it with a ruler.
e Go a tiny step to the right and to the left and look how much it rises. That must fit your formula.
l Function, slope and place go in. | A tiny step. | Is the measured slope nearly the same as yours?
o h = 1e-15. The step is then so small that the computer sees no difference.

=== i-iou-box
i The detector draws four frames around one dog. You want one.
e Begin with the surest frame. Whoever lies nearly on top of it means the same dog and goes.
l Frames and limit go in. | How much do two overlap? | The common area. | The area of one frame. | Common divided by both together. | None kept yet. | The surest first: | does it overlap no kept one too much? | It stays. | The marks of those that stay.
o Too low a limit. Two dogs that stand close together then become one.

=== i-otsu
i A photo of a page. Which points are ink, which are paper?
e A good border makes two groups that are far apart and both not too small.
l Brightness values go in. | How good is a limit? | The dark ones, | the light ones. | Sizes times squared distance of the means. | The best limit.
o Always taking 128. In a dark photo everything is then ink.

=== i-tfidf-q
i You search for “the red lamp”. Every page has “the”. Only few have “lamp”.
e Rare words say much, frequent ones little. The logarithm turns this into points.
l The logarithm. | Question and pages go in. | The words of each page. | How much does a word say? | The page with most points.
o Every word one point. Then the page with the most “the” and “is” wins.

=== i-moe
i In a clinic there are 64 doctors. For your question two of them come.
e Most experts rest. That is why such a model may be very large and still quick.
l The exponential function. | Marks and number go in. | The best ones. | Their sum. | Their shares.
o Softmax over all, then cutting off. The shares are then no longer 1 together.

=== i-quant
i You write weights in steps of whole grams instead of thousandths. The list becomes four times shorter.
e Stretch the largest number to 127, round everything. The mistake is at most half a step.
l The numbers go in. | How large is one step? | Each as a number of steps. | The steps, and the largest mistake.
o One huge number among small ones. Then all small ones become 0.

=== i-voting
i Three doctors look at a picture. Two say ill, one says healthy.
e If their mistakes are of different kinds, the majority is right more often than each one alone.
l The answers of all models go in. | For each case: are the ones more than half?
o Three copies of the same model. They always make the same mistake.

=== i-reward
i Two models answer the same question, people choose the better one. Out of many choices a ranking list grows, as in chess.
e Whoever beats a strong one gets many points. Whoever beats a weak one hardly any.
l Both marks, result and step go in. | How likely was a win? | Points for the surprise. | One gets them, the other loses them.
o Always the same number of points. Then one can climb by only beating beginners.

=== i-uplift2
i A voucher for people who would have bought anyway only costs money.
e Do not ask “who buys?” but “who buys because of it?”. For that you need people without a voucher to compare with.
l The rows go in. | Purchases of a group, with or without a voucher. | For each group: with minus without.
o Sending it to the best customers. They buy in any case.

=== i-conformal2
i Not “the parcel comes at 3” but “between 2 and 4, and in 9 of 10 cases that is true”.
e Look at how far you were off lately. Take a distance that covers enough of these cases. No assumption about the bell curve is needed.
l Rounding up. | Mistakes and allowed misses go in. | From small to large. | Which place is needed? | The distance there, or endless.
o Using mistakes from the training. They are too small, because the model knows these rows.

=== i-smote
i You have only 20 pictures of a rare illness. You mix two similar cases into a new one.
e A point between two true ones is mostly plausible. But only do this in the training part, never in the test.
l Two points and a share go in. | For each coordinate a part of the way.
o Making new points before splitting. Then half-copies of test cases lie in the training.
`);
