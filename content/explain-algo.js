/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== h-water
i A bucket with a hole. You pour in 3 litres each minute, and 2 run out. So it seems to get 1 litre per minute. But the last pouring fills it before anything runs out.
e Do not calculate it with one formula. Play it: pour, look, lose. First ask the two easy cases, or you might wait forever.
l Size, inflow and leak go in. | Is one pouring enough? | Then it is full in minute 1. | Does everything run out again? | Then it never gets full. | An empty bucket, minute 0. | Minute after minute: | a new minute begins, | pour in. | Is it full? | Then this was the minute. | If not, some of it runs out.
o Working with 10 / (3 - 2) = 10 minutes. The water level after pouring reaches 10 already in minute 8.

=== h-mirrorclock
i At the hairdresser's you see a clock in the mirror. It shows 3 o'clock, but it is 9. Left and right are swapped, while 12 and 6 stay.
e Turned around means: what has gone by becomes what is left. So take the time you see away from 12 hours.
l The time in the mirror goes in. | 12 hours in minutes, minus what you see. | Back into hours and minutes. Hour 0 is called 12.
o Turning hours and minutes separately. At 1:20 the hour hand is already a bit further.

=== h-candles
i You burn 9 candles. From 9 stumps you make 3 new ones. They burn too, and 3 stumps make 1 more. Together that is 13.
e Count the stumps. New candles become stumps again, and stumps that were left over still count for the next round.
l Candles and stumps for one go in. | At first all burn, and each leaves a stump. | Are there enough stumps for a new one? | How many new ones, and how many stumps are left? | The new ones burn as well. | Their stumps join those that were left. | All candles together.
o Forgetting the leftover stumps. With 10 and 4, two are left in the first round, and you need them later.

=== h-lamps
i A long corridor with switches. Whoever comes by presses, and light turns to dark or dark to light. At the end you look which lamps are on.
e Play it with a list of True and False. «range(person, n + 1, person)» visits every second, third, fourth switch. The surprise: only square numbers stay on, because they have an odd number of divisors.
l The number of lamps goes in. | All are off. Place 0 is not used. | One person after the other. | He goes to every switch that is a multiple of his number, | and turns it around. | The numbers of the lamps that are on.
o Beginning the list at 0 without the extra place. Then all numbers are off by one.

=== h-bus
i You are the driver and count: 5 get on, 2 get off, 4 get on. On a note you write the highest number you have ever had.
e Two numbers are enough: how many are in now, and how many were there at most?
l The stops go in. | Empty bus, and nothing larger so far. | Stop after stop. | Some get off, some get on. | Is it fuller than ever? | The highest number.
o Only adding those who get on. Then the bus never gets emptier.

=== h-chocolate
i You have a bar with 24 pieces and want single ones. Does it matter how you break it? No! Every break makes one part more. From 1 part to 24 parts you need 23 breaks.
e The function breaks off one row and asks the same question for both parts. The answer is always a times b minus 1. Sometimes a puzzle that looks hard has a very short answer.
l The size of the bar goes in. | Is it a single piece? | Then no break is needed. | Are there several rows? | Break one off: 1 break, plus those for both parts. | Only one row left: break off one piece.
o Looking for the best way to break. All ways need the same number.

=== h-snail
i Ten metres, three up, two down. One metre per day, so ten days? No. After seven days it sits at seven metres. On day eight it climbs three and is out.
e The last day is different, because it does not slip back. So first count the days up to three metres below the edge, and then add one.
l Depth, up and down go in. | Is one day enough? | Then it is out on day 1. | What does it gain in a day and a night? | How far must it get before the last climb? | Days for that, rounded up, plus the last day.
o Dividing the depth by the gain. Then you forget that the last night never comes.

=== h-chairs
i Children stand in a circle and count out a rhyme. At every k-th word one leaves. Then you go on counting from the next one.
e A list becomes a circle through the remainder: behind the last one comes the first one again. After someone leaves, the next child moves up to his place, so go only k - 1 places on.
l Children and the length of the rhyme go in. | The children, numbered. | We begin at the first one. | As long as more than one is there: | Go on counting, around the circle. | This one leaves. | The one who is left.
o Going k places on. The place of the one who left already belongs to the next one.

=== h-coins2
i You have to pay 5 cents and look at all the ways. First you may only use one-cent coins. Then you get two-cent coins as well. Then a five.
e For each amount write down the number of ways. A new kind of coin adds all the ways of the amount that is smaller by one coin.
l Coins and the amount go in. | One way for 0, none known yet for the others. | Take one kind of coin after the other. | Go through all amounts from this coin on. | Add the ways of the amount without this coin. | The ways for the full amount.
o Swapping the two loops. Then 1 + 2 and 2 + 1 are counted as two different ways.

=== h-domino
i You lay tiles on a garden path. At the end there is either one tile standing up, or two lying on top of each other. Nothing else fits.
e One standing tile leaves a path that is 1 shorter. Two lying ones leave a path that is 2 shorter. So add these two numbers. These are the same numbers as for climbing stairs!
l The length goes in. | One way each for the lengths 0 and 1. | Longer step by step. | The new number is the sum of the last two. | The ways for the full length.
o Trying to draw all of them. For n = 40 there are more than 160 million.

=== h-lock
i Your bicycle lock shows 9 and you need 0. You could turn back nine times. Or one click forwards.
e For each wheel there are two ways around. One has d steps, the other one 10 - d. Take the shorter one.
l Two numbers as text go in. | No turns yet. | One wheel after the other. | The distance on the direct way. | The shorter one of both ways. | All turns together.
o Working with the whole number: 909 - 0. The wheels turn on their own.

=== h-sign
i A detective film. Someone glues a letter together from newspaper letters. He needs two o's, but the paper has only one. Then it does not work.
e It is not enough that a letter appears. It has to be there often enough. So count on both sides and compare letter by letter.
l The tool for counting. | Newspaper and note go in. | What do we have? | What do we need, without spaces? | Is there enough of each letter?
o Comparing with sets. Then one single o would be enough for ten.

=== h-hill
i You walk through a landscape and count: three steps up, two steps down. When it goes up again, the old hill is finished and a new one begins.
e Two counters, one for up and one for down. Only when you have gone up and then down is it a hill.
l The heights go in. | Best hill so far, steps up, steps down. | Always two neighbours. | Does it go up? | One more up. If we were going down before, a new hill begins. | No steps down yet. | Does it go down, after we have gone up? | One more down. | Points are all steps plus one. | Flat, or down without a way up: | begin again. | The longest hill.
o Forgetting flat parts. Two equal heights end the hill.

=== h-queue
i Three friends queue for tickets, one per turn. You want two. So the queue comes past the desk twice, and whoever stands behind you only gets one turn less.
e You do not need to play it. For each person count how often he buys before you are finished: never more than he wants, and never more often than you.
l The wishes and your place go in. | No minutes yet. | Go through all people. | Is he in front of me, or is it me? | He buys as often as I do, but not more than he wants. | He stands behind me: | once less, because I am done before him. | All minutes together.
o Letting those behind you buy just as often. In your last round you are finished before their turn.

=== h-robot
i Three steps to the left and three to the right, in any order, and you stand where you began.
e The order of the steps does not matter. Up and down cancel each other, left and right too.
l The letters go in. | As many up as down, and as many left as right?
o Only comparing the total number. "UL" has two steps, but it does not end at home.

=== h-treasure
i You go down a hill with a bag. On each field you ask: with how many coins could I come here at best, from above or from the left?
e Do not try all ways. Write on each field the best number of coins up to there. The last field holds the answer.
l The grid goes in. | The best bag for each column, still empty. | Row by row. | Field by field with its coins. | The best bag on the field to the left. At the edge there is none. | The better one of "from above" and "from the left", plus these coins. | The bag at the goal.
o Always going to the richer neighbour. A large coin now can lead you past a treasure later.

=== h-balloons
i At the fair balloons hang side by side, some overlap. Aim at the right edge of the first one. There you have the best chance to hit others as well.
e The balloon that ends first must be hit in any case. Its right end is the best place for that. Then only look at balloons that begin behind the arrow.
l The balloons go in. | No arrow yet. | Take the balloons in the order of their right ends. | Did the last arrow miss this one? | Then we need a new arrow, | and shoot at its right end. | All arrows.
o Sorting by the left end and shooting there. That hits fewer than possible.

=== h-typo
i You lay two strips with letters under each other and move your finger to the right. At the first place where they differ, the extra letter is in the longer strip.
e zip goes along both words together. The first difference is it. If there is none, the extra letter is at the very end.
l Two words go in. | Always two letters under each other. | Are they different? | Then the extra one is in b. | No difference up to the end: it is the last one.
o Forgetting the case at the end. zip stops at the shorter word and never sees the last letter.

=== h-triangle
i You have sticks of different lengths. If two short ones together do not reach over the long one, there is a gap, and it is no triangle.
e Fix the longest stick. If the shortest one at the front is enough together with the right finger, then all sticks in between are enough too. So you count many at once.
l The sticks go in. | Sorted, and none counted yet. | The longest stick, from the back. | One finger in front, one just before the longest. | As long as they do not meet: | Are both together longer than the longest? | Then it works with all from l to r - 1. | Try a shorter one on the right. | If not, too short: | Take a longer one on the left. | All triangles.
o Checking all three sums. After sorting only one is needed: the two shorter against the longest.

=== h-bridge
i Four people, one lamp: 1, 2, 5 and 10 minutes. If the fastest walks with everybody, it takes 19 minutes. But if 5 and 10 go together, it takes only 17.
e In each round bring the two slowest across. There are two good ways: the two fastest act as lamp carriers, or the fastest walks with each one. Take the cheaper one.
l The times go in. | Sorted, and no time gone. | As long as more than three are left: | The two fastest and the two slowest. | Way 1: both fast ones go, one brings the lamp back, both slow ones go, the other fast one comes back. Way 2: the fastest walks with each one. | The two slowest are across. | Three people need the sum of their times. Two or one need the slower time.
o Always letting the fastest walk along. That is not the best when two are very slow.

=== h-skyline
i You stand on the beach and look at the town. You see the first house, and behind it only those that are higher.
e Do not ask each house about all the others. Walk from the sea into the town and remember the highest one. Whoever is higher can look over all of them.
l The heights go in. | The answer, and the highest house so far. | Walk from the sea to the left. | Is this house higher than all before? | Then it sees the sea. | It is the highest now. | From left to right again.
o Walking from the left. There you do not know yet what will stand in the way.

=== h-bookshelf
i Three friends copy a row of books. Nobody wants to have much more than the others. You say: "Nobody gets more than 18 pages." Is that possible with two people?
e It is hard to find the best split at once. But it is easy to check a limit. So guess the limit, check it, and halve the range.
l Pages and the number of people go in. | A helper: how many people for this limit? | One person, nothing to carry yet. | Book by book. | Would it be too much for him? | Then the next person begins. | He takes the book. | So many people are needed. | The limit lies between the thickest book and all pages. | As long as more than one limit is possible: | Try the middle. | Are the people enough? | Then perhaps an even smaller one. | If not: | The limit must be larger. | The smallest limit that works.
o Beginning at 0 or 1. A limit below the thickest book never works.

=== h-emoji
i A row of blue cars with one red one, or a row of red cars with one blue one. You do not know beforehand which. So sort them into two groups and look at the smaller one.
e Two lists, one for even, one for odd. The one with a single number holds the answer.
l The numbers go in. | All even ones. | All odd ones. | Which group has only one?
o Only looking at the first two numbers. One of them may be the odd one itself.

=== h-relay
i You tell a secret to a friend. The next day she tells it to her friends. After a few days everybody knows it, and there is nobody left to tell.
e Think in days. Only those who heard it yesterday bring in new people. If a day brings nobody new, it is over.
l Friends and the first person go in. | Who knows it, who heard it last, and how many days. | Day after day: | All friends of those people who do not know it yet. | Nobody new? | Then it is over. | Now they know it as well. | One day more.
o Forgetting «not in know». Then two friends tell each other the same thing forever.

=== h-paint
i A street is painted. For each house you ask: if this one is red, what was the cheapest way for all before it, so that the neighbour was not red?
e Keep three numbers: the lowest price if the last house is red, green or blue. The next house looks at the two other colours.
l The prices go in. | No house, no costs. | House by house with its three prices. | New price of each colour: own price plus the cheaper one of the two others. | The cheapest colour for the last house.
o Always taking the cheapest colour for each house. Two neighbours may then want the same one.

=== h-stones
i Four matches lie there and it is your turn. You take 1, he takes 3. You take 2, he takes 2. You take 3, he takes 1. You always lose!
e If the other one faces a multiple of 4, you can always fill up to 4 and bring him to the next multiple. So you want to leave him one. That works if n itself is not a multiple of 4.
l The matches go in. | You win if something is left over when you divide by 4.
o Playing all games through with recursion. It works, but it is slow. Look at small cases first, often there is a pattern.

=== h-tournament
i Eight teams: four matches, then two, then one. Together seven. Is that luck? No. Seven teams have to go home, and each match sends exactly one home.
e You may play it round by round. But there is a shorter thought: everybody except the winner loses exactly once. So the answer is always n - 1.
l The number of teams goes in. | No matches yet. | As long as there is no winner: | Two teams make one match. | The winners go on, and a team without a partner as well. | All matches.
o Making it more difficult than it is. Sometimes it helps to count the losers and not the winners.

=== h-secretfriend
i Before a party everybody draws a name out of a hat. You check the list: does anybody have his own name? Is somebody left without a present?
e Write down all givers in order, and all who get something in order. If both lists are the same, everybody appears exactly once on each side.
l The list goes in. | Did anybody draw himself? | Then it is not valid. | Are givers and receivers the same people, each one once?
o Comparing sets and not sorted lists. A set does not notice that somebody gets two presents.

=== g-hough
i Each witness says one street name. You make a list with strokes. The street with the most strokes wins.
e The dict is the list with strokes. For a tie you compare pairs: first many votes (with a minus, so that many comes first), then the smaller s.
l The points go in. | An empty list for strokes. | Ask each point. | One stroke for its line. | Most strokes, then the smaller one.
o Using max with (votes, s). Then the larger s wins a tie.

=== g-cuts
i You turn the pages of a flip book. As long as little changes, it is the same scene. A jump is a cut.
e Compare every picture with the one before. The size of the jump counts, not its direction, so abs.
l The film and the limit go in. | Keep all places where the jump is larger than the limit.
o Beginning with 0. light[-1] is the last picture, so the first one is compared with the end of the film.

=== g-bubbles
i Hoops on the floor of the gym. Two hoops overlap if somebody stands in both.
e «&» gives the people who are in both sets. An empty set counts as no, so it can stand directly behind if.
l A helper for all pairs. | The clubs go in. | Every pair once, if they share somebody.
o Two full loops give every pair twice, once in each direction.

=== g-bisect
i Fog in the valley. You stand somewhere and feel with one foot: does it go down to the right? Then the bottom is on the right, and you never need to look left again.
e Each question throws half of the valley away. For a million places twenty steps are enough.
l Function and both ends go in. | More than one place left? | Stand in the middle. | Does it go down to the right? | Then the bottom is further right. | Otherwise | it is here or further left. | Only one place is left.
o Setting hi to mid - 1. The middle itself may be the bottom, so it must stay in.

=== g-luggage
i An insurance asks: how much do I pay on average? Not today, but over a thousand customers. That is the fair price.
e Every gain counts as much as its chance. But first you check if really all cases are in the list.
l The list of cases goes in. | Do the chances add up to 1? | If not, the list is not complete. | Gain times chance, added up.
o Comparing with «== 1». 0.1 + 0.2 + 0.7 is not exactly 1 in the computer.

=== g-agentloop
i A trainee works through a list. If a key is missing, he stops and tells you. And after three hours he goes home, whatever happens.
e Two brakes: one for "I cannot do that", one for "too many steps". Both write down why it stopped.
l Plan, tools and limit go in. | No results yet. | Go through the plan and count. | Too many steps? | Write it down | and stop. | Is the tool missing? | Write down which one | and stop. | Use the tool and keep the result. | Everything that happened.
o Stopping silently. Then nobody knows if the work was finished or broken off.

=== k-wer
i Two strips of words. You move along both and may skip a word on the left, skip one on the right, or lay two on top of each other. Each skip and each unequal pair costs one point.
e You do not try all ways. For each pair of beginnings you write down the cheapest price. The next cell needs only its three neighbours.
l Two sentences go in. | Cut into words. | The price if nothing of the true sentence is used yet: all words extra. | Take one true word after the other. | The new row begins with i missing words. | Go along the heard words. | The cheapest of: missing, extra, or same and wrong. | The new row becomes the old one. | The last cell is the answer.
o Comparing word 1 with word 1, word 2 with word 2. One missing word at the start, and everything after it counts as wrong.

=== k-workers
i Tills in a supermarket. The next customer goes to the till that is free first.
e A heap always has the smallest time on top. You take it out, add the new minutes and put it back.
l The tool for "smallest on top". | Jobs and number of helpers go in. | At the start all are free at minute 0. | One job after the other. | Who is free first, and when? | He is busy for so much longer. | The last one to finish decides.
o Handing out in turn: 1, 2, 1, 2. If one got a long job, he should be left out.

=== k-brackets
i A chain of pipes that must be welded together. The order of the welds changes the work, not the pipe.
e Ask: which weld is the last one? To the left and to the right of it lies a shorter chain. Try each place and take the cheapest.
l The tool that remembers answers. | The sizes go in. | Write each answer down. | The best price from place i to place j. | Only one matrix or none? | Then there is nothing to do. | Try each last cut: left, right, and joining both. | The whole chain.
o Always starting with the cheapest pair. That looks clever and can make the rest dear.

=== k-lru
i A shelf with two places beside your desk. If a third book comes, the one you have not touched for the longest time goes to the cellar.
e The dictionary is sorted by last use. Used things move to the end, so the oldest always stands at the front.
l A dictionary that knows its order. | Wanted pages and places go in. | An empty shelf, no hits yet. | One page after the other. | Is it on the shelf? | A hit, | and it is fresh again. | If not: | Is the shelf full? | The oldest leaves. | The new page gets a place. | So many hits.
o Forgetting to move a page to the end when it is used. Then the oldest by arrival leaves, not the oldest by use.

=== a-single
i A drawer full of socks. Every sock has its partner, only one is alone. You want to find the lonely one without laying them all out.
e The sign «^» works like a light switch. The first time a number comes, it switches on. The second time, it switches off again. At the end only the lonely number is still on.
l This is our machine. A list called nums goes in. | x is the light panel. At the start everything is off. | Take the numbers out of the list, one after the other. | Press the switch for this number. The same number twice cancels itself. | All pairs are gone, so x is the lonely number.
o Counting each number with «nums.count(n)» is also right, but it reads the whole list again for each number. With a million numbers you wait forever.

=== a-missing
i Ten numbered chairs stand in a row, and one was carried away. You do not check each chair. You add up all numbers and see how much is missing.
e You know what the sum should be: 0 + 1 + 2 + ... + n. There is a short formula for it: n times (n + 1), divided by 2. Take away the real sum. The difference is the missing number.
l A list with one gap goes in. | How many numbers are there? One is missing, so the length is exactly n. | The sum it should be, minus the sum it is.
o People often take «len(nums) - 1» for n. Try it with [3, 0, 1]: three numbers are there, and the biggest is 3. So n is 3, the length itself.

=== a-movezero
i You tidy a shelf with full and empty boxes. First you put all full boxes in a row, in the same order. Then you put the empty ones behind them.
e Do not move things around inside the list. Build two groups: everything that is not zero, and then as many zeros as you left out.
l A list goes in. | Make a new list with only the numbers that are not 0. The order stays. | Behind it come the zeros: as many as are missing to the old length.
o Deleting zeros from the list while you walk through it skips numbers. Building a new list is safer.

=== a-dupes
i You stand at a door with a guest list. When a name comes that you have already ticked, you know: this person was here before.
e Remember everything you have seen in a set. A set answers "do I know you?" at once, no matter how many are in it. As soon as the answer is yes, you may stop.
l A list goes in. | Our guest list. It is still empty. | Look at the things one after the other. | Have I seen this one before? | Yes! Stop at once and say True. | No. Then write it on the guest list. | We reached the end without meeting anybody twice.
o The line «return False» must stand outside the loop. Inside, the function gives up after the very first item.

=== a-anagram
i Two words are laid with letter tiles. Can you build one word from exactly the tiles of the other? Sort the tiles into little heaps and compare the heaps.
e «Counter» counts each letter: for "see" it says s: 1, e: 2. If both words give the same counts, they are made of the same letters.
l Get the counting tool from Python's toolbox. | Two words go in. | Count the letters of both words. Are the two counts the same?
o Comparing «set(a) == set(b)» is wrong. A set forgets how often a letter comes, so "see" and "es" would look the same.

=== a-prefix
i You write the words under each other and go from left to right with a ruler. As long as all letters under the ruler are the same, you go on.
e «zip(*words)» gives you the columns: all first letters, then all second letters, and so on. Put a column into a set. If the set has one letter, all agree.
l A list of words goes in. | The common beginning. Nothing yet. | Take the first letters of all words, then the second letters, and so on. | A set keeps each letter once. More than one means they are different. | Then stop here. | All the same, so this letter belongs to the beginning. | Give back what all have in common.
o «zip» stops at the shortest word by itself. If you count with «range(len(words[0]))» instead, a shorter word gives an error.

=== a-firstuniq
i In a class photo you look for the first child who has a coat in a colour that nobody else wears. First you count the colours. Then you go along the row.
e You need two walks. The first walk counts all letters. The second walk goes from the left and takes the first letter with the count 1.
l Get the counting tool. | A text goes in. | First walk: count every letter. | Second walk: take the first letter that was counted once. If there is none, give None.
o You cannot decide in one walk. When you meet a letter for the first time, you do not know yet if it comes again later.

=== a-roman
i Think of Roman numbers as money on a table. Normally you add all coins. But if a small coin lies in front of a bigger one, you pay it back.
e XIV is 10, then 1, then 5. The 1 stands before a bigger number, so it counts as minus 1. 10 - 1 + 5 is 14. So always look at the next number to the right.
l A Roman number goes in as text. | A table that says what each letter is worth. | Change each letter into its number. XIV becomes [10, 1, 5]. | Put each number next to its neighbour on the right. Smaller than the neighbour? Take it away. If not, add it.
o The last letter has no neighbour. That is why a 0 is put at the end. Without it the last letter would be forgotten.

=== a-plusone
i The counter in a car. When a 9 gets one more, it jumps to 0 and the wheel on its left moves on by one.
e Start on the right, like on paper. If the digit is smaller than 9, add one and you are done. If it is a 9, write 0 and go on with the digit on the left.
l The digits go in as a list. | Make a copy, so that the list of the caller stays as it is. | Walk from the last digit to the first. | Is there room for one more? | Yes. Add one. | Nothing else changes, so we are done. | It was a 9. It becomes 0, and we carry the one to the left. | All digits were 9. Now a 1 comes to the front, as in 999 + 1 = 1000.
o Forgetting the last line. For [9, 9] the loop ends with [0, 0], and the 1 in front would be missing.

=== a-stock
i You look through old price tags of a concert ticket. On each day you ask: if I sell today, what was the cheapest price before?
e You only need to remember one thing: the lowest price so far. For each day compare today's price with it. The largest difference is the answer.
l The prices of all days go in. | low is the cheapest price so far. At the start it is endlessly high. best is the best profit so far. | Go through the days. | Is today cheaper than everything before? Then remember it. | What do I earn if I sell today? Keep it if it is better. | The best profit we found.
o «max(prices) - min(prices)» is wrong. The lowest price may come after the highest one, and you cannot sell before you buy.

=== a-maxsub
i You carry a bag along a road. Some people put money in, others take some out. If your bag is below zero, throw it away and start with a new one.
e At each number you ask one question: do I go on with my run, or do I start again here? If the run so far is below zero, it only pulls you down, so start again.
l A list with plus and minus numbers goes in. | Begin with the first number, for the run now and for the best one. | Go on with the second number. | Start again with n, or add n to the run? Take what is larger. | Is this the best run so far? | The best run of all.
o Starting «best» with 0. For a list with only minus numbers the answer would be 0, although no run has that sum.

=== a-product
i Ten friends stand in a row. Each wants to know what all the others have together. So a note goes once from left to right, and once from right to left.
e For each place you need "everything on my left" times "everything on my right". Walk twice. The first walk writes down the left product. The second walk multiplies the right product in.
l A list goes in. | How long is it? | A list of ones for the answers. left and right also begin with 1, because times 1 changes nothing. | First walk, from left to right. | Write down the product of everything on the left. | Now this number belongs to the left side for the next place. | Second walk, from right to left. | Multiply with everything on the right. | Now this number belongs to the right side. | Each place holds the product of all others.
o Multiplying all numbers and dividing by each one breaks when there is a 0 in the list. You cannot divide by zero.

=== a-rotate
i A bench with five people. Everyone moves two places to the right. The two at the end fall off, walk around and sit down at the front.
e Do not move one by one. Cut the list at the right place and swap the two pieces: the last k numbers first, then the rest.
l A list and the number of places go in. | Is the list empty? | Then there is nothing to turn. | If you turn a list of 5 by 7, that is the same as by 2. The remainder tells us that. | The last k numbers come first, then the others.
o Without «k %= len(nums)» a k that is larger than the list cuts at a wrong place.

=== a-majority
i A vote in a room. Each person with opinion A takes one with another opinion outside. If A has more than half, somebody with opinion A stays in the room.
e Keep one candidate and a counter. The same value makes the counter go up, a different one makes it go down. When it is at 0, the next value is the new candidate. The real majority cannot be beaten.
l A list goes in. | No candidate yet, and the counter is 0. | Look at the values one after the other. | Is the counter at zero? | Then this value is the new candidate. | The same value: one more. Another one: one less. | The value that is left.
o This only works if there really is a majority. If you are not sure, count the candidate once more at the end.

=== a-threesum
i Three friends want to pay exactly nothing together: some owe money (minus), some get money (plus). Fix one person and look for a pair that balances him.
e Sort first. Then fix one number and put one finger on the left end and one on the right end of the rest. Sum too small? Move the left finger. Too large? Move the right one.
l A list goes in. | Sort it. out collects the triples, and a set throws out doubles by itself. | Fix the first number. Two more must come behind it. | One finger behind it, one at the end. | As long as the fingers do not meet: | Add the three numbers. | Exactly zero? | Then write this triple down. | Move both fingers inwards to look for more. | The right finger as well. | Is the sum too small? | The left finger goes on, to a larger number. | If not, it is too large. | The right finger goes back, to a smaller number. | Give back all triples, sorted.
o Without sorting, moving a finger means nothing. You would not know if the sum gets larger or smaller.

=== a-water
i You want to hold as much water as possible between two boards. The width counts, and the lower board, because water runs over it.
e Begin with the two outer boards. That is the widest tank. Now move inwards, but only from the lower board. Moving the higher one can never help, because the lower one still limits the water.
l The heights go in. | One finger on the left end, one on the right end. The best so far is 0. | As long as the fingers have not met: | Width times the lower wall. Is it the best so far? | Is the left wall lower? | Then try the next wall from the left. | If not: | Try the next wall from the right. | The largest tank.
o Trying all pairs is right but slow. For 100,000 walls that is about five billion pairs.

=== a-rain
i After rain, water stands between hills. Above each place it stands as high as the lower one of two hills: the highest on the left and the highest on the right.
e For each place find the highest wall on its left and on its right. The water reaches up to the lower one of both. Take away the ground, and you have the water at this place.
l The heights go in. | No walls at all? | Then there is no water. | Two copies. left will hold the highest wall on the left so far, right the same from the right. | Walk from left to right. | The highest so far: the old one or this wall. | Walk from right to left. | The same from the other side. | At each place: the lower of both, minus the ground. Add it all up.
o Taking the higher of both walls. Water does not care about the high wall. It runs out over the low one.

=== a-minwindow
i You pull a rubber band over a row of coins. Pull the right end until there is enough money inside. Then let the left end follow as far as you can.
e Two fingers make a window. The right finger adds numbers. As soon as the sum is enough, the left finger makes the window smaller, and you write down the shortest length.
l The numbers and the goal go in. | l is the left end of the window, s is the sum inside. | Longer than possible. So we can see later if we found anything. | The right end moves on, number by number. | Put the number into the window. | As long as there is enough inside: | Is this window the shortest so far? | Take the number on the left out. | And move the left end on. | If we found a window, give its length. If not, give 0.
o Using «if» instead of «while». After one large number the window may shrink by several places, not only by one.

=== a-kvowels
i You look at a train through a small window that shows three wagons at a time. When the train moves, one wagon comes in and one goes out. You do not count all again.
e Count the vowels in the first window. Then slide: add the letter that comes in, take away the letter that goes out.
l A text and the size of the window go in. | Write True for a vowel and False for the rest. For Python True counts as 1. | Count the vowels in the first window. | Slide to the right, letter by letter. | One comes in on the right, one goes out on the left. | Is this the best so far? | The most vowels in one window.
o Counting each window from the start works, but it is slow when k is large.

=== a-sumk
i A walk with a step counter. If the counter shows 10 now and it showed 7 at the park, then you walked 3 since the park. You look for places in your walk that are exactly k behind.
e Keep the total from the beginning. A run ends here with the sum k, if an earlier total was exactly «total - k». So remember how often each total came.
l The numbers and the wanted sum go in. | Before we begin, the total was 0 once. Then the total now, and the number of runs. | Go through the numbers. | The total up to here. | How often was the total exactly k smaller? So many runs end here. | Remember this total for later. | All runs together.
o Forgetting the «{0: 1}» at the start. Then runs that begin at the very first number are not counted.

=== a-longcons
i House numbers in a bag: 100, 4, 200, 1, 3, 2. You look for a street without gaps. A street begins where the number before it is not in the bag.
e Put all numbers in a set, so you can ask quickly. Only begin to count at a number whose neighbour below is missing. Then go up step by step.
l The numbers go in. | A set for quick questions. best is the longest row so far. | Look at each number. | Is the number before it missing? Then a row begins here. | m walks up from n. | Is the next number there as well? | Then go one further. | m - n is the length of the row. | The longest row.
o Leaving out the question «n - 1 not in s». Then you count the same row again from each of its numbers, and it gets very slow.

=== a-merge
i Your calendar has meetings that overlap. You want to see the blocks of time when you are busy.
e Sort by the start. Then compare each meeting only with the last block. Does it begin before that block ends? Then make the block longer. If not, a new block begins.
l A list of meetings goes in. | The blocks. None yet. | Take the meetings in the order of their start. | Is there a block already, and does this one begin before it ends? | Then make the block longer, if the new end is later. | If not: | There was a gap, so begin a new block. | All blocks, sorted.
o Writing the new end without «max». A short meeting inside a long one, such as [1, 10] and [2, 3], would make the block shorter.

=== a-rooms
i You stand at the front door of an office and count. Someone goes into a meeting: plus one. Someone comes out: minus one. The highest number you ever see is the number of rooms.
e Turn each meeting into two events: start (+1) and end (-1). Sort all events by time and keep a running count.
l The meetings go in as (start, end). | Make a list of starts with +1 and ends with -1, and sort it by time. | cur is how many meetings run now, best is the most so far. | Go through the events. | One more or one less. | Is this the most so far? | So many rooms are needed.
o At the same time the end must come first. Sorting does that for us, because -1 is smaller than +1.

=== a-spiral
i You peel an orange. Take off the top strip, turn the orange a little, take off the next strip, until nothing is left.
e Take the first row away. Then turn the rest to the left, so that the next side lies on top. Always the same two steps.
l A table goes in. | out collects the numbers. The table is copied, so we do not break the original. | As long as there are rows: | Take the top row off and put it into the answer. | Turn the rest a quarter to the left. The right side is now on top. | All numbers in the order of the spiral.
o Going around with four borders also works, but it is easy to be one off at the corners. Turning needs no borders.

=== a-quarter
i A sheet of paper with a table. First you flip it upside down, then you read the columns as rows. Now it is turned.
e «m[::-1]» turns the order of the rows around. «zip(*...)» makes columns into rows. Both together are a quarter turn clockwise.
l A table goes in. | Rows in the other order, then columns become rows. Each one is made into a list.
o Without turning the rows around first, you only get the mirror image along the diagonal, not a turned picture.

=== a-sudoku
i A teacher checks a class list. For each digit she writes three notes: "5 in row 2", "5 in column 7", "5 in box 1". If a note is already there, something is wrong.
e You do not need three separate checks. For each digit make three little notes and put them into one set. A note that comes twice means the sudoku is broken.
l The nine rows go in. | All notes so far. | Go through the rows. | And through the columns. | The sign in this cell. | Is the cell empty? | Then go on to the next one. | Three notes: this digit in this row, in this column, in this box. | Is the note already there? | Then the digit comes twice. Not valid. | If not, write the note. | No note came twice.
o The box is «r // 3, c // 3» with whole number division. With a plain «/» each cell would get its own box.

=== a-bracketfix
i Doors in a house. "(" opens a door, ")" closes one. If you want to close a door and none is open, one opening is missing. Doors still open at the end need a closing.
e Count the open brackets. A closing one uses up an open one. Is there none? Then one bracket must be added. At the end add those that are still open.
l A text of brackets goes in. | No open ones, and nothing to add yet. | Go through the signs. | Is it an opening one? | One more is open. | It closes. Is there one open for it? | Then the two match, and one less is open. | Nothing is open: | One bracket is missing here. | The missing ones plus those that were never closed.
o Only comparing how many "(" and ")" there are. For ")(" the counts are the same, but both are wrong.

=== a-rpn
i A pile of plates with numbers on them. A number goes on top. A sign such as + takes the two top plates, works out the result and puts it back.
e Use a list as a pile. Numbers are put on it. A sign takes the last two numbers and puts one result back. At the end one number is left.
l The parts go in as a list. | The pile. It is empty. | Take one part after the other. | Is it a sign? | Take two numbers off. The first one off is the right one, so it is called b. | Work it out and put the result back. | If it is a number: | Put it on the pile. | One number is left. That is the answer.
o Mixing up a and b. For plus it does not matter, but 5 - 3 and 3 - 5 are different.

=== a-warmer
i People wait in a queue for a warmer day. When one comes, everybody who had a colder day may go home. Those with a warmer day keep waiting.
e Keep a pile of days that still wait. If today is warmer than the day on top, that day is finished: today minus that day is its waiting time. Go on until the top is warmer.
l The temperatures go in. | Zeros for all answers, and an empty pile of waiting days. | Go through the days. i is the number, x the temperature. | Is someone waiting whose day was colder than today? | Take this day off the pile. | It waited from day j to day i. | Now today waits as well. | Those who are still waiting keep their 0.
o Putting the temperatures on the pile and not the days. Then you do not know how long somebody has waited.

=== a-minstack
i A pile of plates. On each plate you write two things: its own number, and the smallest number in the pile up to here. So the top plate always knows the smallest.
e Searching for the smallest each time would be slow. So write it down when you put something on. When you take a plate off, the plate below still has its own note.
l A new kind of thing: a pile. | This runs when you make a new pile. | The pile is empty. | Put something on: | Store the number and the smallest one so far, together. | Take something off: | Remove the top pair and give back its number. | Look at the top: | The number on top. | Ask for the smallest: | It is written on the top plate.
o Keeping only one single "smallest". When you take that one off, you do not know the second smallest any more.
t [s := MinStack(), s.push(5), s.push(2), s.push(7), s.smallest(), s.pop(), s.top()][4]

=== a-rotsearch
i A phone book was cut in the middle, and the back half was put in front. You open it in the middle. One of the two halves is always in the right order.
e Halve as always. Then ask: which half is sorted? In that half you can say for sure if x can be inside. If yes, go there. If not, go to the other one.
l The list and the wanted number go in. | The left and the right end of the search. | As long as there is something left to search: | The middle. | Found it? | Then give its place. | Is the left half in order? | Does x lie between its ends? | Then go on searching on the left. | If not: | Go on searching on the right. | The right half is in order. Does x lie in it? | Then search on the right. | If not: | Search on the left. | Nothing left. x is not there.
o Writing «<» instead of «<=» in «nums[l] <= nums[m]». With two numbers left, l and m are the same place, and the search goes the wrong way.

=== a-sqrt
i Guess a number between 0 and 100, and you hear "too high" or "fine". You always guess the middle, so each answer throws away half.
e You look for the largest m with m times m not above n. Try the middle. Does it fit? Then the answer is m or larger. Too large? Then the answer is smaller.
l A number goes in. | The answer lies between 0 and n. | As long as more than one number is possible: | The middle, rounded up. | Is its square small enough? | Then m may be the answer, or something larger. | If not: | The answer is smaller than m. | Only one number is left.
o Without the «+ 1» in the middle, the loop never ends. With l = 2 and r = 3 the middle would be 2 again and again.

=== a-banana
i Four piles of homework and eight hours. If you read quickly, you are done early. You look for the calmest speed that is still in time.
e Slow is too late, fast is in time. Somewhere in between it changes. So guess the middle, count the hours, and halve the range.
l The piles and the hours go in. | The slowest speed is 1. The fastest one that makes sense is the largest pile. | As long as more than one speed is possible: | Try the middle one. | How many hours does each pile need, rounded up? Are all together in time? | Yes. So m is enough, perhaps something slower as well. | If not: | It was too slow. | The smallest speed that is enough.
o Each pile needs whole hours. 7 pages at speed 4 are 2 hours, not 1.75. That is why «+ m - 1» is there: it rounds up.

=== a-peak
i You stand on a hill in fog and want to reach any summit. You feel with your foot: does it go up on the right? Then go right. There must be a summit there.
e Look at the middle and its right neighbour. If it goes up, a summit lies on the right. If it goes down, one lies on the left or right here. So half of the list falls away.
l The heights go in. | Both ends of the search. | As long as more than one place is possible: | The middle. | Does it go up to the right? | Then a summit is further right. | If not: | The summit is here or on the left. | This place is a summit.
o Writing «r = m - 1». The middle itself may be the summit, so it must stay in the search.

=== a-linkrev
i A chain of paper clips. You take one clip after the other off the front and hang it on a new chain. The first one becomes the last.
e Walk along the chain. Put each value in front of everything you have built so far. So the order turns around by itself.
l The first node of the chain goes in. | The new chain. Still empty. | As long as there is a node: | Open it: here is its value, and there is the rest of the chain. | Put the value in front of the new chain. | The chain in the other direction.
o Losing the rest of the chain. You must take value and rest at the same moment, before you write over «node».

=== a-cycle
i Two runners on a track, one twice as fast. On a straight road the fast one is simply gone. On a round track he catches the slow one from behind.
e Send two walkers through. slow makes one step, fast makes two. If fast finds the end, there is no circle. If they meet, there is one.
l The list of steps and the start go in. | Both begin at the same place. | As long as fast does not reach the end: | slow makes one step, fast makes two. | Do they stand at the same place? | Then the path runs in a circle. | fast found an end. No circle.
o You must check two things before the double step: that fast itself is not at the end, and that its next place is not the end.

=== a-depth
i How many floors has a house? Ask the two houses on top of yours how high they are. Take the higher one and add your own floor.
e An empty tree has 0 floors. Every other tree has one floor more than its deeper side. The function asks itself for the left and the right side.
l A tree goes in. | Empty? Then 0. If not: 1 for this floor, plus the deeper one of both sides.
o Forgetting the case of the empty tree. Without it the function calls itself forever, until Python stops it.

=== a-levels
i A family tree on the wall. You read one line after the other: first grandma, then all her children, then all grandchildren.
e Keep a list with all nodes of the floor you are on. Write down their values. Then collect all their children. That is the next floor.
l A tree goes in. | out collects the floors. now is the current floor: only the top, or nothing. | As long as there are nodes on this floor: | Write down the values of this floor. | Collect the children of all of them. Empty ones are left out. | One list for each floor.
o Leaving out «if c». Then the empty children come along, and None has no value.

=== a-bst
i A shelf is sorted: small things to the left, large ones to the right. It is not enough to compare neighbours. A thing on the left side must be smaller than the thing at the very top.
e Give each node a range that is allowed. Going left, the value becomes the upper limit. Going right, it becomes the lower limit. Each node must lie in its range.
l A tree goes in, and the allowed range. At the start everything is allowed. | Is there nothing here? | Then nothing is wrong. | Open the node: value, left side, right side. | The value is in its range, and both sides are right as well, each with a smaller range.
o Only comparing a node with its two children. Then a 6 that sits deep on the left side under a 5 is not found.

=== a-mirror
i Look at a family tree in a mirror. What was on the left is now on the right, on every floor.
e Swap left and right at the top. Then do the same with both sides. The function calls itself for the smaller trees until nothing is left.
l A tree goes in. | Empty stays empty. If not: the same value, then the mirrored right side, then the mirrored left side.
o Swapping only at the top. The branches below must be mirrored as well, so «mirror» has to be called for both sides.

=== a-pathsum
i You have 16 coins and walk down through a tree. At each node you pay its value. Do you arrive at a leaf with exactly nothing left to pay?
e Do not add up. Take away. After each node a smaller target is left, and the question is the same again, only for a smaller tree.
l A tree and the wanted sum go in. | Is there nothing here? | Then there is no way through here. | Open the node. | No children? Then this is a leaf. | At a leaf the rest must be exactly this value. | If not, pay this value and try the left side or the right side.
o Checking for the sum before you are at a leaf. The way has to go all the way down.

=== a-friends
i At a party each group has one speaker. When two people from different groups become friends, the groups join, and one speaker is enough.
e At the start each person is his own boss. For each friendship look up both bosses. Are they different? Then two groups become one, and the number of groups goes down by one.
l The number of people and the friendships go in. | Each person is his own boss. | A small helper that finds the boss of the whole group: | As long as x is not his own boss: | make the way shorter for next time, | and go up to the boss. | Here is the top boss. | Go through the friendships. | Who are the bosses of both? | Two different groups? | Then one boss gets the other one as his boss. | There is one group less. | So many groups are left.
o Joining a and b directly and not their bosses. Then the rest of the group stays behind.

=== a-flood
i The paint bucket in a drawing program. You click on one point, and the colour runs in all directions until it meets another colour.
e Keep a list of points you still have to look at. Take one out. If it has the old colour, paint it and put its four neighbours on the list.
l The picture, the place and the new colour go in. | Copy the picture, so that the old one stays. | Remember the old colour. The list begins with the clicked point. | Is it already the new colour? | Then there is nothing to do. | As long as there are points on the list: | Take one. | Is it inside the picture, and does it have the old colour? | Paint it. | Put its four neighbours on the list. | The new picture.
o Leaving out the question «old == new». Then a painted point still looks like an old one, and the loop never ends.

=== a-dijkstra
i Water runs from the start into all roads at the same time. It reaches the near places first. When it reaches your goal, that was the shortest way.
e Always go on from the place that is cheapest to reach so far. A heap gives you the smallest number quickly. When the goal comes out of the heap, no cheaper way is possible.
l Get the heap tool. It always hands out the smallest first. | The roads, the start and the goal go in. | Begin at the start with the cost 0. done holds the places we have finished. | As long as there are ways to try: | Take the cheapest one. | Is it the goal? | Then this is the lowest cost. | Were we here before, on a cheaper way? | Then leave it out. | Now this place is finished. | Look at all roads from here. | Put the neighbour on the heap with the cost up to there. | The heap is empty. There is no way.
o Stopping when you first see the goal as a neighbour. A cheaper detour may still come. Wait until it comes out of the heap.

=== a-kth
i Only three medals are given. Whoever comes in is compared with the weakest on the stage. At the end the weakest on the stage is exactly the third best.
e Keep only the k largest numbers. A heap always knows its smallest one. When there are more than k inside, the smallest leaves. What is on top at the end is the answer.
l Get the heap tool. | The numbers and k go in. | An empty stage. | One number after the other. | Up on the stage. | Are there too many? | The smallest one has to leave. | The smallest of the k largest is the k-th largest.
o Taking «nums[k]» from a sorted list. Counting begins at 0, and sorted means small to large, so you would get something completely different.

=== a-topk
i Votes for the best ice cream. First count the votes. Then sort the kinds by the number of votes and read out the first k.
e «Counter» does the counting. For sorting, each number gets a little label: (minus its count, the number itself). Minus turns "many" into "small", so it comes first.
l Get the counting tool. | The numbers and k go in. | How often does each number come? | Sort by "most often first", and in a draw by the smaller number. Keep the first k.
o Using «most_common(k)». In a draw it takes the one that came first in the list, not the smaller one.

=== a-kmerge
i Several queues of children, each sorted by size. The smallest child of all stands at the front of one of the queues. Call it, and the next one of that queue moves up.
e You never need to look at more than the first item of each list. Put these first items on a heap. Take the smallest, and put the next one from the same list in its place.
l Get the heap tool. | The lists go in. | The first number of each list, with the number of its list and its place. Empty lists are left out. | Make a heap of them. | The answer. Empty. | As long as somebody is waiting: | Take the smallest one. v is the value, i its list, j its place. | Write it down. | Does this list have one more? | Then the next one moves up onto the heap. | All in one sorted list.
o Forgetting empty lists. «l[0]» on an empty list gives an error.

=== a-perms
i Three friends for a photo. Choose who stands on the left. Then ask for all orders of the other two. Do this for each friend.
e Take each item once as the first one. For the rest ask the same question again. Put the first one in front of every answer.
l The items go in. | Nobody left? | Then there is exactly one order: the empty one. | Take each item x as the first, and put it in front of all orders of the rest.
o Returning «[]» for the empty list. That means "no order at all", and then everything stays empty. It must be «[[]]»: one empty order.

=== a-subsets
i You order a pizza. For each topping there are only two answers: with it or without it. So each topping doubles the number of possible pizzas.
e Begin with the empty selection. For each item take all selections so far and add copies that also hold the item.
l The items go in. | One selection to begin with: nothing. | Take the items one by one. | All old ones stay, and each one comes once more with x. | All selections.
o Writing «[]» for the start. Then there is nothing to copy, and the answer stays empty.

=== a-combosum
i You pay 7 euros with coins of 2, 3, 6 and 7. You put down a coin, see how much is left, and go on. If it does not work out, take the last coin back and try another.
e The helper «go» tries one coin after the other and calls itself with the smaller rest. You may take the same coin again, but never go back to a smaller one. So no answer comes twice.
l The numbers and the target go in. | Sort them and throw out doubles. No answers yet. | The helper: from which coin on, how much is left, what do we have? | Is nothing left? | Then this selection fits exactly. | Try each number from this place on. | Is it too large? | Then all that follow are too large as well. Stop. | Take it, and go on with the smaller rest. | Begin with the full target and empty hands. | All ways.
o Beginning at 0 again in each step. Then [2, 2, 3], [2, 3, 2] and [3, 2, 2] all appear, although they are the same.

=== a-queens
i You seat people who cannot stand each other. One in each row. Before someone sits down you check the column and the two diagonals.
e Go row by row. For each free column, seat a queen and ask how many ways the rest has. All fields on one diagonal have the same r + c, and on the other one the same r - c. So three little sets are enough.
l The size, the current row, and which columns and diagonals are taken. | Are all rows filled? | Then this is one good way. | Try every column that is not attacked, remember its column and diagonals, go one row further, and add up all ways.
o Only checking rows and columns. Queens also attack along the diagonals.
t queens(4)

=== a-wordgrid
i You trace a word with your finger on a field of letters. Where you have been, you lay a coin, so that you do not use it again. If you get stuck, take the coin away and try another way.
e Begin at every field. Does the letter fit? Then cover it and try all four directions with the next letter. After that, uncover it again, so that other ways may use it.
l The grid and the word go in. | A copy of the grid, and its size. | The helper: we stand at (r, c) and need letter number i. | Were all letters found? | Then the word is there. | Outside of the grid, or the wrong letter? | Then not this way. | Cover the field, so it is used only once. | Try the four neighbours for the next letter. | Uncover the field again. | Did one of the ways work? | Try every field as the beginning.
o Forgetting to uncover the field. Then a wrong way blocks the fields for the right one.

=== a-robber
i You pick apples from a row of trees. After each tree you must leave out one. At each tree you ask: do I take this one with the best from two trees ago, or do I leave it?
e You only need two numbers: a is the best up to the tree before the last one, b is the best up to the last one. Taking x means a + x. Leaving it means b.
l The values go in. | Before the first tree both are 0. | Go from value to value. | The old b becomes a. The new b is the better one of "leave it" and "take it". | The best up to the end.
o Always taking every second one. For [2, 1, 1, 2] the best is the first and the last, with two in between.

=== a-knapsack
i A small rucksack and many things. For each size of rucksack from 0 up to yours, you write down the best value. Then you show it one thing after the other.
e «best[k]» is the best value for a rucksack of size k. For a new thing ask at each size: is it better with it? With it means its value plus the best for the space that is left.
l Things and the limit go in. | For each size the best value is still 0. | Take one thing after the other. w is its weight, v its value. | Go through the sizes from large to small. | Leave it, or take it and fill the rest of the space? | The best value for the full size.
o Going from small to large. Then the same thing is used several times, because the smaller size already holds it.

=== a-lis
i You build towers of cards. A new card goes on the first tower whose top card is not smaller. If there is none, it begins a new tower. The number of towers is the answer.
e «ends[i]» is the smallest last number of a climb with length i + 1. A small end is good, because more numbers fit behind it. «bisect_left» finds the right place quickly.
l A tool that finds a place in a sorted list. | The numbers go in. | The smallest ends. None yet. | Go through the numbers. | Where does n fit in? | Is it larger than all ends? | Then we have a longer climb. | If not: | A better, smaller end for a climb of this length. | The number of ends is the longest climb.
o Believing that «ends» is the climb itself. Its length is right, but the numbers in it may come from different climbs.

=== a-lcs
i Two friends each tell their day in a list. You want to know how many things both did in the same order, even if other things lie in between.
e Compare letter with letter in a table. Do they match? Then it is one more than before both letters. If not, take the better one of "leave this one out" and "leave that one out".
l Two texts go in. | The row for "nothing of a yet": only zeros. | Take the letters of a, one by one. | A new row begins with 0. | Go through the letters of b. | The same letter: one more than diagonally before. If not: the better one from above or from the left. | The new row becomes the old one. | The last number holds for both full texts.
o Mixing this up with a common piece. Here the letters may have gaps between them: "ace" is in "abcde".

=== a-paths
i On each field you write in how many ways you can get there. You can only come from above or from the left. So add those two numbers.
e One row of numbers is enough. «row[c]» still holds the number from above. Add the one on the left. On a wall the number is 0.
l The grid goes in. | Before the first row: one way to the first field. | Go through the rows. | And through the columns. | A wall means 0 ways. If not: from above plus from the left. | The last field.
o Giving the first column a neighbour on the left. There is none, so there must be a 0. That is what «if c else 0» does.

=== a-cut
i You cut a strip of letters with scissors. At each place you ask: is there an earlier cut from which exactly one word leads to here?
e «ok[i]» says if the first i letters can be cut well. ok[0] is True, because nothing at all is always fine. Each later place looks for an earlier good cut and a word in between.
l The text and the words go in. | A set for quick questions. Only the place 0 is good at the start. | Check place after place. | Is there a good place j before it, so that the piece in between is a word? | Is the end a good place?
o Always taking the longest word first. For "aab" with "aa", "a" and "ab" this gets stuck, although "a" and "ab" fit.

=== a-bits
i Write 5 in ones and zeros: 101. Cross out the last sign: 10. That is 2. So 5 has as many ones as 2, plus the one you crossed out.
e Half of the number is already in the list. «i // 2» crosses out the last sign, and «i % 2» tells you if that sign was a 1.
l The largest number goes in. | Zero has no ones. | Go from 1 to n. | As many as half of it, plus 1 if the number is odd. | The list.
o Using «range(1, n)». The last number n would be missing.

=== a-power
i Fold a sheet of paper: after 10 folds it has 1,024 layers. Doubling goes incredibly fast. So do not multiply a million times, but square again and again.
e x to the power of 10 is the square of x to the power of 5. In each round square x and halve n. If n is odd, take one x out into the result.
l The number and the power go in. | Is the power negative? | Then work it out with plus and divide 1 by it. | The result begins with 1. | As long as something is left: | Is n odd? | Then one x goes into the result. | Square x. | Halve n and throw away the rest. | The result.
o Multiplying x a million times in a loop. It is right, but it takes very long. Squaring needs only about 20 rounds.

=== a-count-say
i You read a number aloud: 1211 is "one 1, one 2, two 1s". Then you write down exactly what you said: 111221.
e Split the text into groups of the same sign. Write for each group how many there are and which sign it is.
l A tool that makes groups of equal neighbours. | Which text do you want? | The first one is "1". | Do it n - 1 times. | For each group: how many, then which sign. | The last text.
o Counting all 1s in the whole text with «count». Only neighbours belong together.
t say(5)

=== a-zigzag
i You pack a suitcase: "aaa" is written as "a3". But sometimes the packed text is longer than the old one. Then you leave it as it was.
e Make groups of equal neighbours. Write the letter and the number. At the end compare the lengths.
l A tool that makes groups of equal neighbours. | A text goes in. | For each group: the letter and how many. | Is it really shorter? If not, give the old text back.
o Forgetting the comparison. "abc" would become "a1b1c1", twice as long.

=== a-ip
i The person at the door checks an invitation: are there exactly four parts? Is each one a real number? Not above 255? And no tricks such as "01"?
e Cut the text at the dots. Then ask all questions for each part. «all» only says yes if every single answer is yes.
l A text goes in. | Cut it at the dots. | Four parts, and each one: only digits, below 256, and written without zeros in front.
o Only checking «int(x) < 256». Then "01" would be allowed. The trick: change it to a number and back to text. It must look the same.

=== a-happy
i You follow signs from town to town. Either you arrive at town 1, or you come to a town where you have been. Then you know: you run in circles.
e Remember all numbers in a set. Stop at 1 or at a number you already know.
l A number goes in. | Where have we been? | Go on as long as it is not 1 and the number is new. | Remember it. | Take each digit times itself and add them up. | Did we stop because of the 1?
o Leaving out the memory. For numbers that are not happy the loop then never ends.

=== a-trie
i A tree of letters. From the trunk a branch goes to "c", from there to "a", from there to "r" and "t". Words that begin in the same way share a branch.
e Each step is a dictionary: letter to the next dictionary. A word leaves the mark "end" on its last branch. For starts(text) walk down the branch of the text and collect all marks behind it.
l A new kind of thing: our word tree. | When a new one is made: | it has only a trunk. | Put a word in: | Begin at the trunk. | Letter by letter: | go to this branch, and let it grow if it is missing. | Leave a mark: a word ends here. | Find all words with this beginning: | Begin at the trunk. | Go down the letters of the text. | Is there no such branch? | Then no word begins like this. | Go on to the next branch. | The words found, and the branches still to look at. | As long as there is a branch left: | Take it and look at everything that grows on it. | Is it a mark? | Then a word is here. | If not: | It is another branch. Look at it later. | All words, sorted.
o Forgetting the mark. "car" is hidden inside "card". Without a mark you do not know that it is a word of its own.
t [w := Words(), w.add("car"), w.add("cat"), w.starts("ca")][3]

=== a-gas
i You drive around a lake. If you run dry at some place, it is no use to begin at any station you have passed on the way. Begin behind that place.
e First: is there enough petrol for the whole trip? If yes, there is a good start. Drive on in your head. When the tank falls below zero, the start must be the next station.
l The petrol and the needs go in. | Is there less petrol than needed in total? | Then it never works. | An empty tank, and the start at station 0. | Drive from station to station. | Fill up, then drive to the next one. | Did we run dry? | Empty tank, and try the next station as the start. | From here it works.
o Trying each station with a full round. It is right, but very slow with many stations.

=== a-jump
i You jump from stone to stone across a river. You only remember one thing: how far could I get at best? If a stone lies further away than that, you are wet.
e «far» is the furthest place you can reach. From each stone that you reach, this may grow. If the stone you look at is beyond far, there is no way.
l The jumps go in. | We stand on place 0. | Look at each place. | Is it too far away? | Then the end cannot be reached. | How far can I get from here? | Every place can be reached, also the last one.
o Always making the largest jump. You might land on a stone with 0, although smaller jumps would have worked.

=== a-tasks
i You bake, and between two cakes the oven needs a break. The kind of job that comes most often decides the plan. All others fill the breaks.
e Lay out the most common kind first, with breaks in between. That gives (most - 1) blocks of length rest + 1. At the end come all kinds that are just as common. If there are very many jobs, no breaks are needed at all.
l Get the counting tool. | The jobs and the length of the break go in. | How often does each kind come? | The most common kind. | The plan with breaks, or simply all jobs without any break. Take what is larger.
o Forgetting the «max» with the number of jobs. With many different kinds the breaks fill up, and the plan would be too short.
`);
