/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== u-baseline
i A weather forecaster in the desert says "sun" every day. He is right on 360 days. Is he good? No. But a better forecaster has to beat him first.
e Before you praise a model, ask: what would someone get who always says the same? This number is your zero line.
l Labels for training and test go in. | The most common label, in a draw the smallest. | How often is it right in the test?
o Being proud of 90 percent when 90 percent of the cases have the same label.

=== u-confusion
i A dog guards a house. Thief and barking: hit. Thief and silence: miss. Postman and barking: false alarm. Postman and silence: calm.
e Two questions with two answers each make four boxes. All other numbers, such as precision and recall, are made from these four.
l Truth and answers go in. | Always both together as a pair. | Count each of the four kinds.
o Mixing up "miss" and "false". Always say the truth first: there was a thief, and the dog was silent.

=== u-threshold
i A high jump bar. If you put it lower, more people get over it: the good ones, but also some who should not.
e The model gives chances. You decide from which chance on it counts as yes. A lower bar catches more real cases and brings more false alarms.
l Chances, truth and the bar go in. | The chances of the real cases only. | How many of them reach the bar?
o Believing that 0.5 is a law of nature. It is only a beginning.

=== u-distance
i Everybody gives points to films. Whose points are most like yours? That person's favourite film may be something for you.
e For each film take the difference, multiply it by itself so that minus disappears, and add up. A small sum means: very similar.
l Your points and the others go in. | A helper: how far away is someone? | The squared differences, added up. | The name with the smallest distance.
o Adding the differences without squaring. Then +3 and -3 cancel, and two very different people look the same.

=== u-epoch
i You learn 1,000 words with cards. You take 32 cards at a time and think again after each stack. Once through the box is one round.
e One stack is a batch, one time through everything is an epoch. After each stack there is one step.
l Rows, size of the stack and rounds go in. | Stacks in one round, rounded up. | Times the rounds.
o Forgetting the last, smaller stack.

=== u-relu
i Shall we go swimming? Sun counts 3, warm water 1, and our laziness takes away 2. If more than 0 is left, we go. If not, nothing happens.
e Each input has a weight that says how important it is. b is the mood at the beginning. The «max» means: below zero the neuron says nothing.
l Inputs, weights and b go in. | Important times present, added up, plus b. | Below zero it stays silent.
o Forgetting b. Without it, a neuron with zeros as inputs could never say anything.

=== u-lossstop
i You practise a song. For a while it gets better, then you get tired and it gets worse. If it was no better for two tries, you stop and remember your best try.
e Remember the round with the smallest loss. If it is too long ago, stop. And use the model from the best round, not the last one.
l The losses and the patience go in. | The best round so far is the first. | Round by round. | Better than the best? | Then remember this round. | Has it been too long ago? | Then stop. | The best round.
o Taking the last round. In the meantime the model has become worse.

=== u-bagvote
i Three friends in a quiz. Each one is wrong once, but on different questions. If they vote, they have everything right.
e Turn the table around: not one line for each model, but one for each question. Then count the votes.
l The answers of all models go in. | The common answers. | Question by question, with all votes. | The most common answer, in a draw the smaller one. | One answer for each question.
o Three copies of the same model. They make the same mistakes, and voting does not help.

=== u-scale
i You compare people by age and income. A difference of 1,000 euros looks much larger than one of 20 years, only because the number is larger. So you measure both in "usual distances".
e After scaling, 1 means the same in every column: one usual distance above the average. So no column is louder than the others.
l Get NumPy. | A table goes in. | Make decimal numbers. | The usual distance in each column. | Never divide by 0. | Average away, divided by the usual distance.
o Doing it before you have taken the test rows away. In a real project, measure only on the training rows.

=== u-loghouse
i You guess the price of a bicycle and are 100 euros off. That is a lot. You guess the price of a house and are 100 euros off. That is nothing.
e Do not look at the mistake itself, but at its part of the truth. Then a bicycle and a house can be compared.
l True prices and guesses go in. | Each mistake as a part of the true value. | The average in percent.
o Using it when the truth can be 0. Then you divide by zero.

=== u-onehot2
i If you write red = 1, blue = 2, green = 3, the model believes that green is three times red. That is nonsense. So give each colour its own yes or no column.
e For each different word there is one question: is it this one? The answers are 1 or 0. No colour is larger than another one.
l The words go in. | For each different word a column with 1 where it fits.
o Numbering words that have no order. For sizes such as S, M, L an order makes sense, for colours it does not.

=== u-cosine
i Two people like the same music, but one listens for two hours a day and the other for one. The taste is the same, only the amount is different.
e The cosine looks at the direction and not at the length. 1 means the same direction, 0 nothing in common, -1 the opposite.
l Two lists go in. | Common strength: multiply in pairs and add up. | The length of the first one. | The length of the second one. | Common strength divided by both lengths.
o Taking the product without the lengths. Then whoever has large numbers always wins.

=== u-chunkcost
i You pack a small bag for an exam where notes are allowed. The most important sheet goes in first. If one is too thick, look if the next one still fits.
e A language model can only read a limited amount. So first the best pieces, as long as there is room. At the end put them back into their old order, so that the text reads well.
l The pieces and the room go in. | Nothing chosen yet. | From the highest score to the lowest. | Does it still fit? | Then take it, | and there is less room. | In the old order again.
o Stopping at the first piece that does not fit. A shorter one may still find room.

=== u-temperature
i You choose an ice cream. On a cold day you always take your favourite. On a hot day you feel like trying things, and nearly everything has a chance.
e A small temperature makes differences larger, a high one makes them smaller. The order stays the same, only the courage changes.
l Get NumPy. | Scores and temperature go in. | Divide by the temperature. | e to the power of, with the largest at 0. | Shares that add up to 1.
o Using a temperature of 0. That is a division by zero. For "always the best" simply take the largest.

=== u-knnreg
i You want to sell your flat. You ask: what did the two flats cost that are most like mine? You take the average.
e No formula, no training. The model is simply the list. It looks up similar cases and takes their average.
l The known flats, your size and k go in. | Sorted by similarity, the first k. | The average of their prices.
o k = 1 trusts a single strange neighbour. A very large k takes everybody, and then every flat costs the same.

=== u-splittime
i You want to test if someone can guess tomorrow's prices. You must not give him tomorrow's newspaper to study, not even one page of it.
e With things that happen in time, do not shuffle. Learn with the past, test with the future, just as in real life.
l Rows and a day go in. | Sort by day. | The past to learn, the future to test.
o Splitting by chance. Then the model learns from Friday to guess Thursday.

=== u-loo
i Three friends say their age. For each one you cover the number and guess it from the two others. So you see how well guessing works.
e Everybody is the test once, and learning happens with the rest. With few data this is a fair way to test.
l The numbers go in. | The sum of all, and how many. | For each one: the distance to the average of the others. Then take the average.
o Keeping the covered number in the average. Then you have peeked, and the result looks too good.

=== u-treewalk
i The game "Twenty questions". At each fork you answer a question and go left or right. At the end there is an answer.
e The tree is made of small trees. At each step «tree» becomes the part you go into. When it is a text, you have arrived.
l A tree and a row go in. | As long as we stand at a question: | Open it: which column, which border, and both ways. | Go left or right. | The answer at the end.
o Writing «<=» for «<». A value exactly at the border then goes to the wrong side.

=== u-momentum
i A ball rolls down a hill. It does not begin anew at each metre, it keeps its speed. If it goes down for a long time, it gets faster and faster.
e The new speed is mostly the old one, plus a push by the slope. If the slope jumps left and right, the pushes cancel. If it stays the same, they add up.
l The slopes, the step size and the memory go in. | It lies still at 0. | Slope by slope. | Keep most of the old speed, plus a push downhill. | Move by the speed. | Where the ball is now.
o Setting «keep» to 1. Then nothing slows the ball down, and it shoots past every goal.

=== u-attnmix
i At a table everybody listens to several people at once: half an ear here, half an ear there. What you hear is a mixture of what they say.
e Attention is nothing more than a mixture. The weights say how much you listen to each one. They add up to 1, like one full pair of ears.
l Weights and values go in. | For each listener: weight times value, added up.
o Weights that do not add up to 1. Then some hear more than was said.

=== u-tokens2
i You send a telegram and pay for pieces of four letters. A short word costs one piece as well, even if it has only one letter.
e Language models count in tokens, not in words. With this rule you can guess in your head if a text will be expensive.
l A text goes in. | For each word: its length in pieces of four, rounded up. Add up.
o Counting the letters of the whole text and dividing by 4. Then short words are too cheap.

=== u-rougescore
i A friend tells you about a film. You have a list of five important things and tick off which ones he has mentioned.
e You do not need a clever judge for everything. A list of things that must appear is a simple and honest test.
l The summary and the facts go in. | All in small letters. | Which facts are in it? | Found ones divided by all.
o Thinking that this finds wrong statements. It only sees what is missing, not what was invented.

=== u-drift
i Your model learned from customers of whom half were young. Now 80 percent are young. Does it still know what it is talking about? This number is an alarm bell.
e Each box compares before and now. If a share has changed, both factors have the same sign, so each box adds something. Nothing can cancel.
l The logarithm. | Shares before and now go in. | No change yet. | Box by box. | Never use exactly 0. | Difference times the logarithm of the ratio. | The whole change.
o Believing that the model must be wrong now. The alarm only says: have a look.

=== u-recommend
i You ask your friends for a film. You trust those who like at least one of your favourites. What they like and you do not know yet, you count.
e «films & mine» asks if there is something in common. «films - mine» leaves out what you know. Then the most common one wins.
l The tool for counting. | All likes and your name go in. | Your films. | The unknown films of everybody who shares something with you, counted. | The most common one, in a draw by the alphabet.
o Not leaving out your own films. Then the best tip is always something you know already.

=== u-slope
i You stand on a hill in the dark. You feel with one foot a little to the right, with the other a little to the left. How much higher is the right one?
e You need no rules for derivatives. Two tiny steps and a division tell you the slope of any function. With this you can also check if a formula is right.
l A function, a place and a tiny step go in. | Height on the right minus height on the left, divided by the distance between both.
o Making h extremely tiny, such as 1e-15. The computer rounds, and then only rubbish is left.

=== v-grey
i Three lamps shine: red, green, blue. To your eye the green one looks brightest. So green counts most when we make one grey value of them.
e For each pixel, take the three numbers apart, weigh them and add them up. The weights add up to 1, so white stays 255.
l The pixels go in. | Weigh the three colours, add them, round, for every pixel.
o Taking the plain average. Blue then looks as bright as green, and the sky gets too light.

=== v-otsu
i Two piles of books, thin and thick, lie mixed in a box. Where do you draw the line so that both piles are as alike as possible inside?
e Try every line. For each one measure how mixed the two piles are, and keep the calmest. Length times variance is just the sum of squared distances, so we can leave out the division.
l The values go in. | A small helper for one pile: | its average, | the squared distances added up. | Try every cut, add the spread of both piles, take the smallest.
o Forgetting to leave out the smallest value. Then the left pile is empty and you divide by zero.

=== v-iou
i Two sheets of paper lie on a table. How much of all the covered table lies under both?
e Find the sides of the overlap first. It starts where the later one starts and stops where the earlier one stops. Then divide it by everything that is covered.
l Two boxes go in. | Width of the overlap, never below 0. | Height of the overlap, never below 0. | A small helper: width times height. | Overlap by all covered area. The overlap was counted twice, so take it off once.
o Leaving out max(0, ...). Two boxes far apart have two negative sides, and minus times minus gives a fine but wrong overlap.

=== v-label
i You have a map and a pot of paint. Put your brush on land and paint everything you can reach with dry feet. How often do you have to start again?
e Collect all land in a set. Take one piece out, then take out all neighbours, and theirs. When nothing is left to reach, that was one island.
l The rows go in. | All places with land. | No island yet. | As long as land is left: | that is a new island. | Start with any piece of it. | While there are places to visit: | take one. | Look up, down, left and right. | Is it land? | Then it is visited now, | and its neighbours come later. | The number of islands.
o Not removing a place at once. Two neighbours then put each other on the list for ever.

=== v-conv
i Cut a little window into paper and slide it over a row of numbers. At each stop you look through the window and do one small sum.
e This is what a layer for pictures does, only in one direction. The pattern -1, 1 answers where the numbers jump.
l The row and the pattern go in. | At each place where it fits: multiply pairs and add.
o One place too many at the end. There the pattern hangs over the edge.

=== v-nms
i Ten people point at the same bird. You need one arrow, the one of the person who is most sure.
e Begin with the surest. Everybody who points at nearly the same place is dropped. Whoever points elsewhere stays.
l The proposals, the measure and the limit go in. | Nothing kept yet. | From the surest to the least sure: | is it far enough from all that were kept? | Then keep it. | All that remain.
o Comparing with all boxes instead of the kept ones. Then a dropped box can still throw out others.

=== v-track
i The light goes out for a second. When it is on again, everybody has moved a little. Who was who? Probably the nearest.
e Give each person the nearest free place and take that place away. It is simple and quick, and in the second test you also see its weakness: person 2 has to take a place far away.
l Old and new places go in. | A list of free places, and no pairs yet. | One person after the other: | is a place left? | The nearest one, | written down, | and no longer free. | All pairs.
o Not taking the place away. Then two people stand on the same spot.

=== a-cosine
i Two people point somewhere. You do not care how long their arms are, only if they point the same way.
e The dot product grows with the lengths, so divide by them. What is left is between -1 and 1.
l Two vectors go in. | A small helper: multiply pairs and add. | Both lengths multiplied. | Divide, but only if there is something to divide by.
o Forgetting the empty vector. A text without known words gives only zeros, and your search crashes.

=== a-descent
i Fog on a hill. Your foot feels the slope. You step to where it goes down, a small step where it is flat, a larger one where it is steep.
e The slope tells you the way up, so you walk against it. The rate decides how bold you are. Too bold, and you jump over the valley, each time further.
l The slope, a start, the size of the steps and how many go in. | Again and again: | step against the slope. | Are you far out in space? | Then the steps were too large. | Where you ended.
o A plus instead of a minus. You climb the hill, and the loss grows and grows.

=== g-flip
i You hold a photo in front of a mirror. Up stays up. Only left and right change places.
e «[:, ::-1]» says: all rows, and the columns from the last to the first. The copy makes a new picture that has nothing to do with the old one any more.
l A picture goes in. | All rows, columns backwards, and that as a new picture.
o Writing «pic[::-1]». That turns the picture upside down, because the first place stands for the rows.

=== g-gamma
i In the corner of the room it is dark. You do not want to make the window brighter, only the corner. A power below 1 does exactly this.
e From 0 to 1 the ends stay where they are: 0 to any power is 0, and 1 is 1. Only the middle moves up.
l Pixels and the power go in. | To the range 0 to 1, then the power. | Back to 255, round, whole numbers.
o Using the power on the values 0 to 255 directly. Then 255 becomes 16, and the whole picture is black.

=== g-median9
i Nine people in a row tell you the time. Eight say three o'clock, one says midnight. You write down the middle answer.
e For each place inside you look at the little window of nine values and take the middle one. One wild value never lands in the middle of nine.
l You need NumPy for the median. | A picture goes in. | Paint into a copy. | Height and width. | All inner rows. | All inner columns. | The middle one of the nine neighbours. | The clean picture.
o Reading from the picture you are painting on. Then changed pixels influence the next ones.

=== g-blobs
i Coins, nails and dice lie on the table. You close your eyes and feel along the edge. Much edge for little area: that is a nail.
e A circle holds the most area with the least edge, so it gets 1. Everything else gets less.
l You need pi. | Area and edge go in. | One number for the roundness. | Nearly 1? | A coin. | Very small? | A nail or a stick. | All the rest has corners.
o Forgetting the square at the edge. Then large coins and small coins get different numbers.

=== g-boxflip
i The dog stands on the left, 10 steps from the edge. In the mirror it stands on the right, 10 steps from the edge.
e The distance to the left edge becomes the distance to the right edge. Because both sides turn, the right side of the box is now the left one.
l Box and width go in. | Unpack the four numbers. | The old right side is the new left side, heights stay.
o Writing (w - x1, y1, w - x2, y2). Then the left side is larger than the right one, and the box has a negative width.

=== g-patches
i You cut a sheet of squared paper into small squares and lay them in a row, like words in a sentence.
e This is the first step of a vision transformer. The loops jump by the size of a tile, and ravel turns each tile into a row of numbers.
l NumPy at the end makes a table. | Picture and size of a tile go in. | Height and width. | No tiles yet. | Jump down tile by tile. | Jump to the right tile by tile. | Cut out the tile and make it a row. | All rows as one table.
o Jumping by 1 and not by k. Then the tiles overlap and there are far too many.

=== g-clipbest
i Everybody points into a direction. You look who points most in the same direction as the photo. How long the arms are does not matter.
e The dot product grows with the length of the vectors. Dividing by both lengths leaves only the angle.
l NumPy for lengths. | Photo and words go in. | A small helper for one text. | Its vector. | Dot product by both lengths. | The text with the largest value.
o Forgetting the lengths. Then the longest vector wins, even if it points somewhere else.

=== g-newton
i You look for a square with area 2. One side is guessed as x, then the other must be 2 / x. If they differ, the truth lies between them. So take the middle.
e If x is too large, a / x is too small. The average of both is nearer than either. After five or six rounds nothing moves any more.
l The area goes in. | First guess, quite bad. | Again and again: | The middle between x and a / x. | Does it hardly move? | Then it is good enough. | Otherwise go on with the new one.
o Overwriting x before comparing. Then you compare the number with itself and stop at once.

=== g-markov
i A thousand frogs on two leaves. At each whistle all jump, as the table says. After a while the numbers on the leaves stay the same, although all are still jumping.
e «s @ P» lets each share flow to the leaves it can reach. Repeating it many times leads to the balance.
l NumPy for the product. | Table, start and number of jumps. | The shares as numbers with decimals. | Whistle n times. | All jump once. | Round and make a list.
o Writing P @ s. Then you read the table by columns, and that is another question.

=== g-klsafe
i The weather report says "rain: never". You leave your coat at home. Then it rains. For such a mistake there is no price high enough.
e For everything that really happens you ask: how much more likely was it than I believed? The log makes bits out of it.
l The log comes from math. | Truth and belief go in. | No surprise yet. | Go through both together. | Never happens in truth? | Then it adds nothing. | You said never, but it happens? | Endless surprise. | Weigh the surprise with how often it comes. | Round it.
o Forgetting p = 0. The log of 0 stops the program, although such a place adds nothing.

=== g-gradcheck
i You want to know how steep the hill is. Take a small step forward and one back, and look how much higher the one is than the other.
e This is how people test their own backpropagation. It is slow, but it hardly ever lies.
l Function, place and a tiny step. | Difference of the heights by the width of both steps. | Function, claimed slope and place. | Is the claim close to the measured slope?
o Leaving out the brackets: «/ 2 * h» divides by 2 and then multiplies by h.

=== g-pca1
i Four fish in a row: seen from above a line, and one number says where each fish is. A swarm that is round needs two numbers.
e The eigenvalues of the covariance are the spread along the best axes. Divided by their sum they are shares.
l NumPy does the hard part. | A table goes in. | As numbers with decimals. | Move everything to the middle. | The spread along the best axes, largest first. | As shares of the whole.
o Not taking the mean away. Then the first axis only shows where the cloud stands, not how it is spread.

=== g-iou2
i Somebody lays towels over the marks on the beach. A mark counts as covered if the towel fits it at least by half.
e IoU is shared area by all covered area. For each true box you ask if any found box is good enough. That is the recall of a detector.
l Two boxes go in. | Shared width, never below 0. | Shared height, never below 0. | A helper for the size of a box. | Shared by covered at least once. | Found boxes and true boxes. | For each true one: does any found one fit? | The share of yes.
o Leaving out max(0, …). Two boxes far apart have two negative sides, and minus times minus gives a large plus.

=== g-margin
i You may ask the teacher about two exercises. You do not take those you are sure of. You take those where you waver between two answers.
e A small gap between the two best answers means: the model wavers. A label for this photo teaches it most.
l Chances and number go in. | How much does it waver at one photo? | Sort the chances. | Best minus second best. | Smallest gap first, take n.
o Taking the photos with the lowest best chance. With many classes that is often something else than wavering between two.

=== k-perplex
i The game "guess my next word". If your friend always hesitates between four words, the answer is 4.
e Chances are multiplied, and the product soon becomes tiny. Logarithms turn it into a sum. At the end exp brings you back.
l Logarithm and exp. | The chances go in. | The mean of the logarithms. | With the opposite sign, turned back.
o Taking the plain average of the chances. One very bad guess then hardly counts, and it should hurt.

=== k-f1words
i Two shopping lists. How much of yours is on mine, how much of mine on yours? F1 joins both answers.
e The sign & between two Counters keeps the smaller count of each word. So "the the" does not get two points for one "the".
l The tool for counting. | Two answers go in. | Small letters, single words. | How many words do both have? | None? | Then zero points. | Share of the given answer, share of the true one. | Both joined.
o Asking only "same or not?". Then "10 euros per year" is as wrong as "a horse".

=== k-kappa
i Two people who always say "ok" agree very often. That is no art. Kappa asks: how much better than luck?
e You calculate how often they would meet if each one just spread the same labels blindly. Only what goes beyond that counts.
l The tool for counting. | Two lists go in. | How many cases? | The share of equal labels. | How often does each one use each label? | How often would they meet by luck? | What goes beyond luck, by what was possible.
o Being glad about 80 percent. In the last test 80 percent agree, and kappa is below zero.

=== k-size
i A wardrobe and a suitcase. First you try with thick pullovers, then with thin ones, then with T-shirts.
e A number with 8 bits is one byte. So billions of bytes are gigabytes, and the rest is dividing by 8.
l Size and card go in. | From fine to coarse. | Does it fit with the extra? | Then take it. | Nothing fits.
o Forgetting the extra. The model loads, and at the first long question the memory is full.

=== k-batch
i A lift needs ten seconds for the ride and one second for each guest to get in. The more guests, the smaller the share of the ride for each.
e The limit tells you how many may get in. Then you count guests per trip and trips per second.
l The times and the limit go in. | How many fit, rounded down? | Not even one? | Then it does not work like this. | Guests, and guests per second.
o Rounding up. Then one too many is in the lift, and all wait longer than allowed.

=== k-amdahl
i One person must read the recipe, that takes a while. Twenty can chop vegetables, but not faster than the reader.
e The lonely part is a floor. If the target lies below it, no number of helpers is enough.
l Hours, lonely share and target go in. | One more helper each time. | Fast enough? | Then this many are enough. | Not even a thousand help.
o Dividing hours by target: 10 / 4 = 2.5, so three helpers. That forgets the part that nobody can take over.

=== n-mae
i You guess the ages of three friends and are wrong by 1, 2 and 6 years. MAE is your usual mistake. RMSE punishes the big slip much more. R² asks: are you better than someone who always says the average?
e First the mistakes: truth minus guess. Then three ways to sum them up: plain average, root of the average square, and a comparison with the lazy guess.
l Get NumPy. | The truth and the guesses go in. | Make them decimal numbers. | How far off is each guess? | The usual mistake, the punished mistake, and how much better than always saying the average.
o Forgetting «abs». Then +5 and -5 cancel, and you look perfect.

=== n-cost
i A smoke detector. If it stays quiet in a fire, that costs a house. If it rings while you cook, that costs a minute. So better set it a little too sensitive.
e Try each threshold. Count the missed cases and the false alarms, and multiply each by its price. The threshold with the smallest bill wins.
l Get NumPy. | The chances, the truth, two prices and the thresholds go in. | Make arrays of them. | For each cut: price of the missed ones plus price of the false alarms. Take the cheapest.
o Always taking 0.5. That is only good if both kinds of mistakes cost the same.

=== n-calib
i The weather forecast says "70 percent rain" on ten days. If it rained on about seven of them, you can trust the number.
e Sort the forecasts into boxes, for example 0 to 50 and 50 to 100 percent. In each box compare: what was said on average, and how often did it really happen?
l Get NumPy. | The chances, the truth and the number of boxes go in. | Make decimal numbers of them. | Which box? The value 1.0 belongs in the last one. | For each box with cases: average forecast and share of yes.
o Forgetting «np.minimum». Then exactly 1.0 falls into a box that does not exist.

=== n-minmaxleak
i You learn for a test with old exercises. If you already know the average of the real test, that is cheating, even if it is only a tiny bit.
e Measure average and spread in the training table. Use these two numbers for both tables.
l Get NumPy. | Two tables go in. | Average and spread of each column, only from the training. | Scale both with the same numbers.
o Calling «fit» for all the data and splitting afterwards. That is the most common leak of all.

=== n-entropy
i Reach into a bag of sweets. If all are red, there is no surprise: 0. If half are red and half are green, you never know: 1 bit.
e Turn counts into shares. For each share work out share times its logarithm, add up, and turn the sign around. The more evenly mixed, the larger.
l Get NumPy. | The counts go in. | Make them decimal numbers. | Leave out empty classes and make shares. | Add up share times logarithm, with a minus in front.
o Keeping the empty classes. The logarithm of 0 is minus infinity.

=== n-nb
i Two piles of old letters: spam and not spam. A new letter comes. For each word you ask: in which pile does it appear more often? All words vote together.
e For each pile count the words. A new text gets points: how common is this pile, and how common are its words there? The logs turn many tiny products into a sum. The + 1 stops an unknown word from making everything 0.
l Get the counting tool. | And the logarithm. | Texts and labels go in. | One count of words for spam and one for the rest. | How many different words are there? | How common is each pile? | A helper: points of a text for one pile. | How many words does this pile have? | Points for the pile, plus points for each word. | The filter: spam if spam has more points.
o Leaving out the + 1. A single new word would then settle everything.
t spam_filter(["win money now", "meet me now"], [1, 0])("win money")

=== n-tree
i The game "Who is it?". You look for the question that splits the people into two groups as clean as possible. Then you ask on in each group.
e Try every column and every border. Measure how mixed both sides are. The best question stays. Then grow a small tree on each side, until the group is pure or the depth is used up.
l Rows, answers and the depth go in. | What does the majority here say? In a draw 1. | A measure for how mixed a group is. 0 is pure. | No question yet. | Is a question still worth it? | Try each column. | And each border in it. | The answers on the left side. | The answers on the right side. | How mixed are both, weighted by their size? | Is it the best question so far? | Then remember it. | Was there no question? | Then always answer with the majority. | Column and border of the best question. | A helper: take the rows of one side and grow a smaller tree there. | The left and the right tree. | For a new row: ask the question and go to that side.
o Not weighting by size. Then a tiny pure group looks better than it is.
t grow([[1], [2], [8], [9]], [0, 0, 1, 1], 1)([9])

=== n-jaccard
i Two shopping bags. How many things are in both, compared with all different things on the table?
e «&» gives what is in both. «|» gives everything, each thing once. One divided by the other is between 0 and 1.
l Two lists go in. | Make sets, so that doubles disappear. | Shared things divided by all things. Both empty? Then 1.
o Dividing by «len(a) + len(b)». Then the shared things are counted twice.

=== n-ndcg
i A search page. A good result in first place is worth a lot. The same result in tenth place helps little, because nobody scrolls down that far.
e Each result gets points for its quality, made smaller by its place. Then compare with the best possible order. 1 means: it could not be better.
l Get NumPy. | The marks in the order shown, and k. | A helper: points for each place, divided by a brake that grows with the place. | The points for the perfect order. | Real points divided by the best possible ones.
o Counting places from 0 in the formula. log2(1) is 0, and you would divide by zero. That is why it says «i + 2».

=== n-ngram
i Your phone suggests the next word. It has counted: after "good" you wrote "morning" 50 times and "grief" once.
e Go through all pairs of neighbours. Keep those whose first word is yours, and count the second one.
l Get the counting tool. | The text and a word go in. | Cut the text into words. | Count what stands behind the word. | The most common one, and in a draw the first in the alphabet. Nothing? Then None.
o Forgetting the last word of the text. Nothing stands behind it, so the answer may be None.

=== n-bleu
i You compare a translation with a model solution. You cut both into small pieces and count how many of your pieces are there too. But each piece may be used only once.
e «Counter» counts the pieces. «x & y» takes the smaller count for each piece. So nobody can cheat by saying "the the the".
l Get the counting tool. | Two texts and the size of the pieces go in. | A helper: all pieces of n words, counted. | Pieces of both texts. | Shared pieces divided by the pieces of a.
o Using sets. Then a repeated word would count only once.

=== n-tokens
i You tell a friend with no memory a long story. With each new question you have to tell everything from the beginning. So the talks get longer and longer.
e At each turn everything so far is sent again. So the history grows by one question and one answer each time, and you pay for all of it again.
l All lengths, the number of turns and two prices go in. | No costs and no history yet. | For each turn: | Pay for system text, history and question, and for the answer. | The history grows. | Prices are per million, so divide.
o Multiplying the costs of the first turn by the number of turns. Then the growing history is missing.

=== n-ground
i A pupil writes a report. You check each number in it with a pencil: is it in the book? If not, mark the sentence.
e Pick all numbers out of each sentence and out of the source. If a sentence has a number that the source does not know, it is suspicious.
l The tool for patterns in text. | The answer and the source go in. | A helper: all numbers in a text as a set. | Keep the sentences whose numbers are not all in the source.
o Thinking that a sentence without a number is true. This check only sees numbers.

=== n-toolcheck
i You fill in a form for a bank transfer. Before it is sent, someone checks: is this the right form? Is every field filled in? Is there a number where a number belongs?
e Check in a fixed order and stop at the first mistake: is there such a tool, is everything there, is the kind right? Only then "ok".
l The call and the list of tools go in. | Look up the tool. | Is there no such tool? | Then say so. | Go through all fields that the tool needs. | Is one missing? | Say which one. | What was filled in? | Is it the wrong kind? | Say which one. | Nothing found, all fine.
o In Python True also counts as a whole number. That is why there is an extra check for bool.
t check_call({"tool": "pay", "args": {"to": "Ana", "eur": "five"}}, {"pay": {"to": str, "eur": int}})

=== n-layernorm
i Three singers: one whispers, one shouts, one sings normally. You turn each one's volume so that all are equally loud. The melody stays.
e For each row: take away its average and divide by its spread. Then all rows have the same scale.
l Get NumPy. | A table goes in. | Make it decimal numbers. | Each row minus its average, divided by its spread. The tiny number stops a division by 0.
o Taking «axis 0». That would be batch norm: it measures down the columns and not along the row.

=== n-embed
i Each text is an arrow. Texts with a similar meaning point in the same direction. You look for the arrows that point most like the question.
e The product of two arrows, divided by their lengths, is the cosine: 1 means the same direction. Sort by it and take the first k.
l Get NumPy. | The table of texts, the question and k go in. | Make decimal numbers. | Cosine of each row with the question. | Sort with the largest first and take k places.
o Not dividing by the lengths. Then long arrows win, even if they point somewhere else.

=== n-uplift
i You send a letter with a voucher. Regular customers buy anyway. Only the people who buy because of the letter are worth the stamp.
e In each group compare the buyers with a letter and without. The difference is what the letter really changed.
l A table goes in. | Share of buyers for each group, with the letter in one column and without in the other. | With minus without, rounded.
o Only looking at who buys most. Those might have bought without a letter as well.

=== n-fair
i Two schools apply for places. Of the good pupils in school A all are taken, in school B only half. That is unfair, even if both are good on average.
e Look only at the truly good ones. For each group ask: what share of them was found? The gap between the groups shows the unfairness.
l Get NumPy. | The truth, the guesses and the groups go in. | Make arrays of them. | For each group: the share of the good ones who were found. | The largest share minus the smallest.
o Only comparing how often a yes was said. The groups may really have different numbers of good ones.

=== m-split
i You shuffle a pack of cards and lay a quarter aside for later. Important: the picture and the answer of a card stay together.
e Do not shuffle the rows, but their numbers. Then pick from X and y with the same numbers. So each row keeps its answer.
l Get NumPy. | Rows, answers, the share and a seed go in. | The row numbers in a mixed order. | How many go into the test? | Pick with the same numbers from X and y.
o Shuffling X and y separately. Then each picture has the wrong answer.
t split(np.arange(8).reshape(4, 2), np.arange(4))

=== m-linreg
i Points on a sheet of paper. You lay a ruler so that it is as close as possible to all of them. There is a formula for the best position.
e The column of ones lets the line begin anywhere, not only at zero. «lstsq» then finds the weights with the smallest sum of squared mistakes.
l Get NumPy. | The table and the answers go in. | Put a column of ones in front. | The best weights, all at once.
o Forgetting the column of ones. Then the line has to go through zero.
t fit(np.array([[1.], [2.], [3.]]), np.array([5., 7., 9.]))

=== m-logreg
i You learn to tell ripe from unripe fruit. You guess, see how far you were wrong, and turn your knobs a tiny bit. 3,000 times.
e Work out a score, squeeze it to between 0 and 1, and compare it with the truth. The mistake tells you in which direction each knob must be turned.
l Get NumPy. | Data, answers, step size and the number of steps go in. | All knobs at 0. | Many small steps. | The guess as a chance, minus the truth: that is the mistake. | Turn the weights a bit against the mistake. | And the start value too. | The learned knobs.
o Adding instead of taking away. Then the mistake grows with each step.
t fit(np.array([[1.], [2.], [3.], [4.]]), np.array([0, 0, 1, 1]), .5, 12)

=== m-knn
i New in town, you want to know if a street is loud. You ask the three nearest neighbours, and the majority wins.
e Measure the distance to all known points. Take the k nearest and let them vote.
l Get NumPy. | Known points, their labels, new points and k go in. | Distances from each new point to all known ones. Keep the k nearest. | Count the votes and take the most common label.
o Columns with different scales. Income in euros then drowns age in years. So scale first.

=== m-gini
i You sort apples by weight and look for the line on the scale at which light and heavy, sour and sweet are split best.
e Try each border between two neighbours. Measure how mixed both sides are, weighted by their size. The border with the smallest mix wins.
l Get NumPy. | The numbers and the answers 0 or 1 go in. | A measure for the mix. 0 means pure. | All different values, sorted. | The middle between each two neighbours. | For each border: mix of the left plus mix of the right, by size. | The border with the smallest value.
o Not weighting by size. Then a side with a single apple is always "pure" and wins.

=== m-boost
i Golf: the first shot is only roughly right. The next one corrects what is still missing. Many small shots bring you to the hole.
e Begin with the average. Look at what is still missing. Let a tiny tree guess this rest and add a part of its answer. Again and again.
l Get NumPy. | Numbers, answers, rounds and step size go in. | The first guess: always the average. | All different values. | Borders between neighbours. | Many rounds: | What is still missing? | For each border a tiny tree: the average of the left and of the right side. | Add a small part of the best one. | The guess after all rounds.
o Taking lr = 1 and many rounds. Then the model also learns the noise by heart.
t boost(np.array([1., 2, 8, 9]), np.array([1., 1, 5, 5]), 3, .5)

=== m-auc
i Each ill person plays against each healthy one: who has the higher score? AUC is the share of games that the ill ones win.
e Lay all positives next to all negatives. Count the wins as 1 and the draws as a half. The average of it is the AUC.
l Get NumPy. | The truth and the scores go in. | Make arrays of them. | Scores of the positives as a column, scores of the negatives as a row. | The share of wins, with draws as a half.
o Thinking that 0.5 is half good. 0.5 is pure guessing.

=== m-kfold
i Ten cards in five envelopes. Each time you open one envelope as a test, and learn with the others. At the end each card has been a test exactly once.
e Work out how large each part is. If it does not divide evenly, the first parts get one more. Test is this part, training is everything else.
l The number of rows and of parts go in. | No parts yet, and we begin at row 0. | Make k parts. | The size of this part. The first ones get one more if something is left over. | The rows of the test. | All other rows are for training. | The next part begins behind this one. | All pairs.
o Forgetting the remainder. With 5 rows and 2 parts one row would never be tested.

=== m-target
i You want to replace a city name by a number: how often do people there buy? If you use the row's own answer for that, you have peeked.
e For each part take only the rows of the other parts. Work out the average for each category there. Give it to the rows of this part.
l Get NumPy. | Categories, answers and part numbers go in. | Room for the answers. | Go through the parts. | All rows that are not in this part. | The average for each category, only from those rows. | For each row of this part: | write in the average of its category. Is it unknown? Then the overall average. | The new numbers.
o Working out the average with all rows. A city with a single customer then gives away his answer.

=== m-pca
i You photograph a teapot. From the side you see the handle and the spout, from the front hardly anything. PCA looks for the angle that shows most.
e First move the middle to zero. The SVD then gives the directions in which the data spread most. Keep only the first k of them.
l Get NumPy. | A table and the number of directions go in. | Take the average of each column away. | The SVD finds the main directions. | The data seen from the best directions, and how much each one shows.
o Forgetting to centre. Then the first direction only points to the middle of the data.
t pca(np.array([[1., 1], [2, 2.1], [3, 2.9], [4, 4]]), 1)

=== m-dropout
i A team trains, and each time a few players sit out by chance. So nobody can rely on one star. At the real match all are there.
e In training, switch off a random part of the values. Make the rest larger, so that the sum stays the same on average. Later nothing is switched off.
l Get NumPy. | The values, the share, the switch for training and the random numbers go in. | Not in training? | Then change nothing. | Draw a number for each value. Too small means 0. The rest is made larger.
o Forgetting to divide by 1 - p. Then the numbers at the match are suddenly larger than in training.
t dropout(np.ones(6), .5, True, np.random.default_rng(0))

=== m-adam
i You roll a heavy ball down a hill. It keeps its speed (m). And where the ground is bumpy (v), it takes smaller steps.
e m is the average direction of the last steps, v is how large they were. At the start both are too small, because they began at 0. The correction with t repairs that.
l The weight, the slope, both memories and the step number go in. | The direction: mostly the old one, a bit of the new one. | The size: the same with the square. | A step in that direction, divided by the root of the size. Both corrected for the slow start.
o Beginning t at 0. Then 1 - b1**0 is zero, and you divide by zero.

=== m-conv
i You slide a small stencil over a picture. At each place you ask: how well does the picture under it fit the pattern?
e Cut out a piece as large as the filter. Multiply field by field, add up, write the number down. Then one step further.
l Get NumPy. | A picture and a filter go in. | The size of the filter. | The size of the picture. | For each place: piece times filter, added up.
o Letting the stencil stick out over the edge. The result is a bit smaller than the picture: H - h + 1.

=== m-backprop
i A cake is too sweet. You ask backwards: how much was it the icing, and how much the dough? Each step gets its share of the blame.
e First forwards: work out h and p. Then backwards: how does the mistake change with p? Pass this number on through each step, and multiply on the way.
l The maths toolbox. | The input, the truth and two weights go in. | First step: the hidden number. | Second step: the guess. | How does the mistake react to the guess? | Pass it back: through w2 and tanh to w1, and through h to w2.
o Forgetting the slope of tanh: 1 - h times h. Each step on the way back has its own factor.
t grads(1., 2., .5, -1.)

=== m-tfidf
i The word "the" is in every book and tells you nothing. The word "volcano" is only in one. So it tells you a lot about this book.
e Two factors: how often is the word in this text, and how rare is it in all texts? If a word is everywhere, the logarithm of 1 is 0, and it drops out.
l The maths toolbox. | And the counting tool. | A list of texts goes in, each one a list of words. | In how many texts does each word appear? | For each text and word: share in the text times rarity.
o Counting all appearances for the rarity. It only matters in how many texts the word is. That is why there is «set(d)».

=== m-sample
i A bag of tickets for the next word. "Top k" throws all but the best k words out. The temperature mixes: cold means the favourite almost always wins, warm means more surprises.
e Divide the scores by the temperature. Put everything outside the top k to minus infinity. The softmax turns the rest into chances.
l Get NumPy. | The scores, the temperature and k go in. | Divide by the temperature. | Everything worse than the k-th best is out. | e to the power of, with the largest at 0. | Shares that add up to 1.
o A temperature of 0. You cannot divide by zero. In practice you then simply take the best word.

=== m-bpe
i You learn shorthand. The pair of letters that you write most often gets a sign of its own. Then you look for the next pair.
e Count all neighbours in all words. Take the most common pair. Go through each word and glue this pair together wherever it stands.
l Get the counting tool. | Words as lists of pieces go in. | Count all pairs of neighbours. | The most common pair, in a draw the first in the alphabet. | The new words. | Go through each word. | The new word, and we begin at the front. | As long as there are pieces: | Is the pair right here? | Glue both together and jump two on. | If not: | Take the piece as it is, one on. | The word is done. | The pair and the new words.
o Moving on only by one after gluing. Then the second half of the pair would appear again.

=== m-rrf
i Two friends each give you a list of their favourite films. A film that is near the top on both lists is a safe tip.
e You do not compare the scores, only the places. Place 1 brings 1/61, place 2 brings 1/62. Whoever is on both lists collects twice.
l The lists go in. | The points, still empty. | Go through the lists. | Each document with its place, counted from 1. | Add its points. | Most points first, in a draw the smaller number.
o Adding the raw scores of two search engines. One counts to 100, the other to 1. That does not fit together.

=== m-lora
i You do not rewrite a thick book. You only stick a few thin notes into it.
e The full table has d_in times d_out numbers. LoRA learns two thin strips instead: rank times d_in and rank times d_out. That is a tiny part.
l Both sides and the thickness of the strips go in. | Numbers in the full table and in both strips. | Both, and the small one in percent of the full one.
o Multiplying the strips: rank * d_in * d_out. They are two separate tables, so you add them.

=== m-bandit
i Three restaurants. First try each one once. After that go to the good ones, but give the ones you hardly know another chance now and then.
e Each option gets its success so far plus a bonus for "I hardly know you". The bonus gets smaller the more often you were there.
l The maths toolbox. | Visits, successes and the total number go in. | Was one never tried? | Then that one first. | Success plus bonus. Take the largest.
o Always taking the best one so far. One bad day at the start, and you never go there again.
t ucb([10, 2], [6, 1], 12)

=== c-metrics
i You look for mushrooms. Precision: how many in your basket can you eat? Recall: how many of the good ones in the forest did you find?
e Count three things: found rightly (tp), taken wrongly (fp) and overlooked (fn). From these you get both shares. F1 brings them together and is only high if both are high.
l The truth and the guesses go in. | Put them next to each other in pairs. | Really yes, and said yes. | Really no, but said yes. | Really yes, but said no. | Of all yes answers, how many were right? | Of all real cases, how many were found? | Both together in one number. | Rounded to three places.
o Dividing without checking. If the model never says yes, the bottom is 0.

=== c-gd
i A ruler on points. You see that it lies too low on the right, so you turn it a little. You see that it lies too low everywhere, so you push it up a little. 2,000 times.
e The mistake at each point tells you what to do. The average of mistake times x turns the ruler (w). The average of the mistake moves it (b).
l Get NumPy. | The points, the step size and the number of steps go in. | A flat line at 0. | Many small steps. | How far is the line above each point? | Turn it a little against the mistake. | Move it a little against the mistake. | Slope and height of the line.
o Working out the mistake again after changing w. Both must be changed with the same mistake.
t fit(np.array([0., 1, 2, 3]), np.array([2., 5, 8, 11]), .1, 12)

=== c-softmax
i Three judges give points, and you turn them into shares of a cake. Only the differences between the points matter, not how high they are.
e e to the power of 1000 is too large for the computer. If you first take the largest away from all, the largest is 0, and the result stays the same.
l Get NumPy. | The scores go in. | Take the largest away from all, then e to the power of. | Each one divided by the sum.
o Forgetting to take the maximum away. Then you get infinity divided by infinity, and that is NaN.

=== c-attention
i You sit in a library with a question (Q). Each book has a label on its back (K) and text inside (V). You read most in the books whose labels fit your question.
e Compare the question with all labels: that gives scores. The softmax makes shares of attention. Then mix the contents with these shares.
l Get NumPy. | Questions, labels, contents, and a switch for "do not look ahead". | How well does each question fit each label? | May nobody look ahead? | Then everything that comes later gets minus infinity. | e to the power of, safe against huge numbers. | Shares that add up to 1 in each row. | The mix of the contents, and the shares.
o Forgetting the root of the size. Then the scores grow too large, and nearly all attention goes to one word.
t attention(np.array([[1., 0], [0, 1]]), np.array([[1., 0], [0, 1]]), np.array([[10.], [20]]), True)

=== c-kmeans
i Three ice cream vans on a beach. Each guest goes to the nearest van. Then each van moves into the middle of its guests. Again and again, until nobody moves any more.
e Two steps in turn: give each point to the nearest centre, then move each centre into the middle of its points.
l Get NumPy. | The points, the first centres and the number of rounds go in. | Copy the centres. | Many rounds: | Which centre is nearest for each point? | Go through the centres. | Does it have any points at all? | Then move it into the middle of them. | The centres, and who belongs where.
o Forgetting the question if a group is empty. The average of nothing is NaN.
t kmeans(np.array([[0., 0], [0, 2], [10, 10], [10, 12]]), np.array([[0., 0], [9, 9]]), 3)

=== c-chunks
i You cut a long letter into pages. The last lines of a page are repeated on the next one, so that no sentence is torn apart.
e Cut a piece of the size, then move on by size minus overlap. As soon as a piece reaches the end, stop.
l Words, size and overlap go in. | No pieces yet, begin at the front. | As long as words are left: | Cut a piece. | Does it reach the end? | Then stop. No extra piece that only repeats. | Move on, but not by the full size. | All pieces.
o An overlap as large as the size. Then you never move on, and the loop never ends.

=== c-recallk
i You look for your three keys and only search in the first five drawers. How many of the three did you find?
e For each question take the first k results. How many of the right ones are among them? Divide by the number of right ones. Then take the average over all questions.
l The results, the right ones and k go in. | For each question: right ones found divided by all right ones. | The average, rounded.
o Dividing by k. That would be precision: how clean the list is.
`);
