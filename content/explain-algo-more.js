/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== j-second
i On the podium: when somebody runs faster than the first, the first one steps down to second place.
e You need no sorting. Two places to remember are enough.
l The numbers go in. | Both places are empty. | One runner after the other. | Better than the first? | Takes the place, the old first becomes second. | Worse than the first but better than the second? | Then second place. | Who stands there in the end?
o Forgetting to push the old best down. Then the silver medal gets lost.

=== j-rotate
i A carousel with four horses. After one step the last one stands in front.
e After a whole round everything is as before. So only the rest of the division counts.
l Row and steps go in. | Nobody there? | Nothing to turn. | Whole rounds do not count. | The last k in front, then the others. For 0 a copy.
o row[-0:] is the whole list. That is why 0 needs its own case.

=== j-pivot
i A plank with weights. Under which weight must you put the stone so that it lies level?
e Do not add up both sides anew for each place. If you know the whole and the left part, the right part follows.
l The weights go in. | The whole sum, and nothing on the left yet. | One place after the other. | Are both sides equal? | Here. | Otherwise this one now belongs to the left. | Nowhere.
o Adding up both sides again and again. With 100,000 weights this takes minutes.

=== j-common3
i Ana, Tom and Mei want to meet. Each has a sorted list of free days.
e The smallest day under a finger can only fit if all three point at it. Otherwise it is over and the finger moves on.
l Three lists go in. | Every finger at the beginning. | No day found. | As long as no list is finished: | the smallest day under the fingers. | Do all three point at it? | A common day. | Whoever points at the smallest moves on: Ana, | Tom, | Mei. | All common days.
o Moving only one finger. With equal days you then look at the same one again.

=== j-permcheck
i Somebody shuffled a word and hid it in a long text.
e The order does not matter, so counting is enough. The window moves on, and only two letters change each time.
l The counter. | Word and text go in. | The length and what is needed. | The letters in the first window. | Move one place at a time. | The same letters? | Found. | A new letter comes in, | an old one goes out. | And the last window?
o Counting the whole window anew in each step. It is right, but slow for long texts.

=== j-gasbill
i Electricity and tax often work in steps. Only what lies in the higher step costs more.
e Cut the amount into slices and price each slice by itself.
l The units go in. | At most 100 in the first step. | What lies above 100, at most 100. | What lies above 200. | Each slice with its price.
o Pricing everything with the highest step. Then 201 units suddenly cost more than twice as much as 200.

=== j-zigzag
i An old secret writing: like a fence, up and down.
e Do not look for a formula. Walk along the fence and drop each letter in its row.
l Text and rows go in. | Empty rows, start on top, walk down. | One letter after the other | into the present row. | With only one row there is nowhere to go. | On top turn down, at the bottom turn up. | One step. | All rows behind each other.
o Not thinking of n = 1. Then one walks out of the only row.

=== j-hour-angle
i At half past nine the hour hand does not stand on the 9 any more, but between 9 and 10.
e Work out where each hand stands, take the distance, and choose the shorter way round.
l Hour and minute go in. | Place of the hour hand minus place of the minute hand. | The smaller one of both ways.
o Forgetting that the hour hand creeps on during the hour.

=== j-merge-names
i Ana has three accounts with different mail addresses. How many real people are behind 1,000 accounts?
e Everybody is their own boss at first. When two accounts share an address, one boss gets the other as a boss. In the end count the bosses.
l The accounts go in. | Everyone is their own boss. | Who is at the very top? | As long as there is somebody above, | go up. | That is the top one. | Who had this address first? | Each account | and each address: | tie this account to the first one that had it. | Count those who are still their own boss.
o Comparing only neighbours. The third account can join two that have nothing in common.

=== j-stairs-min
i Every step costs money. You may skip one. How do you get up most cheaply?
e The best price for a step is its cost plus the cheaper one of the two steps before. You go up and always remember the last two.
l The costs go in. | Beginning costs nothing. | Step by step: | the cheaper one from below plus this step. | From the last or the one before you jump off.
o Always taking the cheaper of the next two steps. That can lead to an expensive one later.

=== j-minplat
i You stand at the station with a counter: a train comes in, plus 1. One leaves, minus 1.
e You do not have to know which train stands where. The largest number at the same time is the answer.
l The trains go in. | All arrivals (0) and departures (1) in one list. | Nobody there. | In order of time, arrivals first. | Leaves: minus 1. Comes: plus 1. | The most so far. | So many platforms.
o Letting departures come first at the same time. Then two trains share one platform at ten.

=== j-coins-ways2
i At the till you give back as few coins as possible.
e With these coins “always the largest that fits” is best. With odd coins such as 1, 3 and 4 it would not be.
l The amount goes in. | No coins yet. | From large to small: | how many fit, and what is left? | Count them. | All coins.
o Thinking this always works. For 6 with coins 4, 3, 1 it gives three coins instead of two.

=== j-islandsize
i You look down from a plane at islands. Which one is the largest?
e Step onto a field and walk everywhere you can. Every field you step on is taken away, so you never count it twice.
l The map goes in. | All places with land. | None measured yet. | As long as land is left: | begin somewhere. | As long as there are fields to visit: | go there, | count it. | Look in four directions. | Land? | Take it away | and visit it later. | Larger than all before? | The largest.
o Not taking the field away when you note it. Then the same field stands in the list several times.

=== j-knight
i The knight in chess jumps round the corner. How often must it jump to get from one corner to the other?
e Throw a stone into water: the rings grow. The first ring that touches the goal tells the number.
l From and to go in. | The first ring is only the start. | All eight kinds of jumps. | As long as the goal is not in the ring: | all fields one jump further, on the board and new. | Remember them. | One jump more. | So many were needed.
o Trying all ways by depth. The knight then runs in circles and never comes back.

=== j-lis-dolls
i Russian dolls: each goes into the next larger one.
e In sorted order a doll can only hold ones that came before. Ask each of them how many it already holds.
l The dolls go in. | The small ones first. | How many does each hold? | One doll after the other: | the fullest one that fits, plus itself. | The best of all.
o Looking only at the width. A flat wide doll does not hold a high narrow one.

=== j-brackets-fix
i In a formula somebody typed a bracket too many. Take away only what does not fit.
e Lay open brackets on a pile. Each closing one takes the top one with it. What finds no partner has to go.
l The text goes in. | A copy as a list, and a pile for the open ones. | Sign by sign: | opens? | Lay its place on the pile. | Closes? | Is there a partner? | Both are fine. | Nobody there: | it goes. | What still lies on the pile | goes as well. | Glued together again.
o Only counting. Then you know how many are wrong, but not which.

=== j-interval-insert
i Your day has blocks. A new one comes in, and where it touches others, it becomes one long block.
e Everything clearly before and clearly after stays as it is. What is in between melts together.
l Plan and new one go in. | Its beginning and end. | All that end before it. | All that begin after it. | All that touch it. | Each of these | makes it longer at the front or at the back. | Before, the joined one, after.
o Working out “touches” by the start only. A long block can begin much earlier.

=== j-subsets-sum
i The bus takes 14 exactly, and gives no change. Do your coins fit?
e You need not try every choice. Collect which sums are possible. With each coin, all sums can be made “plus this coin”.
l Coins and goal go in. | Without a coin you can only pay 0. | One coin after the other: | all sums so far, plus this coin, if not too large. | Is the goal among them?
o Using the largest coin first. 14 with 9, 3, 5: works. 8 with 5, 3, 7: the 7 blocks the way.

=== j-textdiff
i Two texts, and you suspect somebody copied. Which piece is exactly the same?
e A table: letters of one on the left, of the other on top. Every run of equal ones is a diagonal line. The longest is wanted.
l Both texts go in. | Best length, its end, and the last row. | Letter by letter of the first. | A new row. | Letter by letter of the second: | one longer than the diagonal before, or 0. | A new best? | Remember length and end. | This row becomes the last. | Cut out the piece.
o Taking the longest row of common letters with gaps. That is another task.

=== j-gridpaths-block
i A garden with a pond in the middle. How many ways lead from the gate to the bench?
e You can only come from above or from the left. So the ways of both add up. Nobody comes through a hole.
l The field goes in. | At the start there is one way. | Row by row, | field by field: | a hole? | No way leads here. | Not at the left edge? | From above (already there) plus from the left. | The number at the bottom right.
o Forgetting to set a hole to 0. Then ways lead over water.

=== j-robot-loop
i A lawn robot always does the same few steps. Does it stay in the garden or does it drive to the neighbour?
e One round is enough. If it looks somewhere else afterwards, the next rounds turn as well, and the ways cancel out.
l The orders go in. | Start at 0, 0, | looking north. | Order by order: | go? | One step ahead. | Left? | Turn left. | Right: | turn right. | Back at the start, or not looking north any more.
o Playing 1,000 rounds. It mostly works, but one round proves it.

=== j-digits-sum2
i 87 + 78 = 165. 165 + 561 = 726. After a few steps most numbers read the same from both sides.
e Look, add, look again. Because of numbers such as 196 you need an emergency exit.
l The number goes in. | At most 50 additions. | The number backwards. | The same? | So many were needed. | Otherwise add them. | We give up.
o while True without an exit. With 196 the program never ends.

=== j-sorted-sq
i -4 is smaller than 3, but its square is larger. So the order gets mixed up.
e Far out on the left and far out on the right are the large ones. Always take the larger of the two ends.
l The sorted list goes in. | A finger at each end, an empty result. | Until the fingers meet: | is the left one farther from zero? | Its square, | finger to the right. | Otherwise | the right one's square, | finger to the left. | Turned round, because the largest came first.
o Squaring and sorting. It is right, but it wastes that the list was sorted already.

=== j-parking-lot
i A sign at the entrance: “Please drive to floor 2”.
e Only the free places count, not which car stands where.
l A plan for the car park. | Sizes go in. | At first everything is free. | A car comes: | the first floor with a free place. | Is there one? | Take a place. | Tell the driver. | A car leaves: | one more is free.
o self.free = sizes without a copy. Then the car park changes your list outside.

=== j-huffman-len
i In Morse code the frequent E is one short sign and the rare Q is long. ZIP works in the same way.
e Whenever two heaps are joined, all their letters become one bit longer. So one adds up the size of each joined heap.
l The heap tool. | The counter. | The text goes in. | How often does each letter come? | Only one kind? | One bit each. | Make a heap of it. | No bits yet. | As long as there are several: | the two rarest together | become one bit longer. | Put the joined one back. | All bits.
o Giving every letter 8 bits. For “aabc” that would be 32 instead of 6.

=== j-topo-weeks
i Before “machine learning” comes “statistics”, before that “maths”. How quickly can you be done?
e Each semester take everything that is allowed. More at once never hurts.
l The needs go in. | Nothing done. | All courses are left. | As long as some are left: | which ones are allowed now? | None? | They wait for each other. | Take them all. | They are no longer left. | One semester more. | So long it takes.
o Counting the courses. Several can run in the same semester.

=== j-wave
i For a photo tall and small people should stand in turn.
e In sorted order each pair only has to swap. Then every high one has lower neighbours on both sides.
l The numbers go in. | In order. | Pair by pair: | swap both. | The wave.
o Going in steps of 1. Then the first number wanders to the very end.

=== j-nim-xor
i With two equal heaps the second player always copies the first one. So the first one loses.
e XOR finds out whether the heaps are “in balance”. Whoever finds balance can only destroy it. The other one makes it anew.
l The heaps go in. | Begin with 0. | Heap by heap: | mix it in with XOR. | Not in balance means: the first one can win.
o Adding instead of XOR. 1 + 1 is 2, but the position is lost.

=== j-gray
i Three light switches. You want to see every pattern, but press only one switch each time.
e A small formula does it. It is used in measuring devices, because there a half turned wheel must not show nonsense.
l The number of switches goes in. | For each number: mix it with its half.
o Taking 0, 1, 2, 3. From 1 (01) to 2 (10) two switches change.

=== j-power2
i Memory sizes, batch sizes, picture sizes: computers love 2, 4, 8, 16.
e 8 is 1000, 7 is 0111. They have no 1 in common. That only happens with powers of two.
l The number goes in. | Above 0, and nothing in common with the number before it?
o Forgetting n > 0. 0 has no 1 at all and would slip through.

=== j-missing2
i House numbers in a street: 4, 7, 9, 10. Which is the third number that does not exist?
e The numbers missing up to a place can be worked out at once. So you can halve instead of counting one by one.
l Row and k go in. | Everything is possible. | Until one place is left: | the middle, rounded up. | Are fewer than k missing up to here? | Then here or further right. | Otherwise | further left. | From here count on.
o Counting through all numbers. With gaps of millions that takes too long.

=== j-median2
i All day long numbers come in. At any moment somebody may ask: what is the middle?
e Two heaps lean against each other. On top of each lies the number next to the middle. So the middle is always at hand.
l The heap tool. | A plan for it. | At the beginning | both halves are empty. | A number comes: | through the large half into the small one. | Is the small half now larger? | Give its largest back. | Asked for the middle: | one more in the large half? | Then it is on top there. | Otherwise halfway between both tops.
o Sorting at every question. With a million numbers each answer takes a second.

=== j-calc2
i How does a pocket calculator know what to do first?
e When a bracket opens, you lay your work aside and begin a small new calculation. When it closes, you take the old one back and put the result in.
l The text goes in. | Result, sign, number, and a pile for what was laid aside. | Sign by sign, with a plus at the end so that the last number counts. | A digit? | It belongs to the number. | Plus or minus? | Add the number, note the new sign. | Bracket opens? | Lay the work aside | and begin anew. | Bracket closes? | Finish the small one, | take the old one back | and put the small result in. | The answer.
o Forgetting to add the last number. The extra plus at the end takes care of it.

=== j-anagram-min
i With the letters “cup” you want to lay “cut”. How many tiles do you have to swap?
e What a has too many is exactly what b is missing, because both are equally long.
l The counter. | Both words go in. | What a has more than b, added up.
o Comparing place by place. “tea” and “eat” differ in three places but need no change.

=== j-boats
i Everybody wants to cross the river. Two may share a boat if they are not too heavy together.
e If even the lightest does not fit beside the heaviest, nobody does. So that one goes alone.
l Weights and limit go in. | From light to heavy. | A finger at each end, no boat. | As long as someone waits: | do lightest and heaviest fit together? | The lightest gets in. | The heaviest goes in any case. | One boat more. | So many.
o Putting the two heaviest together. Then light ones are left over and need boats of their own.

=== j-flood-time
i One bad orange in the box. Tomorrow its neighbours are bad, the day after theirs.
e Like fire, it grows in rings from all bad ones at once. The number of rings is the time.
l The box goes in. | Every place with what lies there. | The good ones. | The bad ones, and time 0. | As long as good ones and newly bad ones are there: | the good neighbours of the newest. | They are no longer good. | A minute more. | Good ones left? Never. Otherwise the time.
o Starting with one bad orange and then the next. The times then add up wrongly.

=== j-happy-seq
i An easy game with numbers that nobody has understood to this day: does everyone reach 1?
e Just play it. You cannot know how long it takes, so you need while.
l The number goes in. | No step yet. | Until it is 1: | odd: times 3 plus 1, even: half. | Count. | So many steps.
o n / 2 instead of n // 2. Numbers with a point lose digits when they become very large.

=== j-subarray-prod
i Growth factors in a row: which stretch of days was the strongest?
e Minus times minus is plus. That is why the worst value of today may be the best of tomorrow. Keep both in mind.
l The numbers go in. | With the first one all are equal. | Number by number: | begin anew, or multiply the best or the worst on. | The new best and worst. | Best of all so far? | The strongest.
o Remembering only the largest. [-2, 3, -4] then gives 3 instead of 24.

=== j-spiral-num
i Walk along the wall of a room, always inwards, and number the tiles.
e You do not need four loops. Go straight on, and if a wall or a used tile is in front of you, turn right.
l The size goes in. | An empty table. | Start on top, walking right. | Number by number: | write it. | What would be the next field? | A wall, or already used? | Turn right. | One step. | The snail.
o [[0] * n] * n. Then all rows are the same list, and each number appears n times.

=== j-jumps-min
i Stones in a river. Each stone says how far you can jump from it.
e Do not decide at once. Walk through the area you can reach, and remember the best place for the next jump.
l The numbers go in. | No jump, the area ends at 0. | Place by place, without the last: | how far could I get from here? | At the end of the area? | I have to jump, | the new area ends at the farthest place. | So many jumps.
o Always jumping as far as possible. From [2, 3, 1, 1, 4] this leads onto the 1.

=== j-ladder
i From “cat” to “dog” in three steps: cot, cog, dog. Every step is a real word.
e First all words with one change, then with two, and so on. The first ring with the goal is the shortest way.
l Start, goal and words go in. | Unused words, the first ring, no step. | Do two words differ in exactly one letter? | As long as the ring is not empty: | is the goal in it? | So many steps. | The next ring: all unused neighbours. | They are used now. | One step more. | It does not work.
o Searching one way to its end first. You then find some way, but not the shortest.

=== j-count-inv
i Two people sort films by taste. How far are their lists apart? Count the pairs they see differently.
e While sorting by joining you notice at once how many smaller ones from the right have already gone past.
l The numbers go in. | A helper sorts and counts. | One or none? | In order, nothing wrong. | Both halves are sorted and counted. | Joined list, sum of both, finger on the right half. | Each number on the left: | first all smaller ones from the right. | Take it, | finger on. | Then the left one itself. | All that went past it were in the wrong order. | The rest behind it, and the number. | Only the number.
o Two loops over all pairs. With 100,000 numbers these are 5 billion comparisons.

=== j-rect-hist
i A row of houses of different height. A large poster should hang in front of them and not stick out at the top.
e A height ends as soon as a lower house comes. Then you know its width and can work out the area.
l The heights go in. | An empty pile, nothing found. | House by house, with a 0 at the end that closes everything. | It begins here, | but higher ones before it end now: | take one away, remember where it began, | its area. | The new one begins where the last higher one began. | The largest area.
o Forgetting the 0 at the end. Heights that reach to the edge are then never measured.

=== j-schedule-profit
i Four pieces of homework, each with a date. You cannot do all. How many at most?
e Always do the most urgent next. If it does not work out, throw away the one that costs most time. This never makes the number smaller than it has to be.
l The heap tool. | The jobs go in. | Time 0, nothing done. | By deadline: | do it, | and note how long it took (with a minus, so that the longest is on top). | Too late? | Give up the longest and win back its time. | So many are left.
o Taking the shortest jobs first. A short one with a late date can then push out an urgent one.

=== j-sieve-seg
i You are looking for the primes near a billion. Nobody wants to go through all numbers from 1.
e Lay a small list over the area only, and cross out the multiples in it.
l From and to go in. | All are possible, except 0 and 1. | Divisor by divisor up to the root: | its multiples inside the area | are crossed out. | What is left.
o A list with a billion places. It does not fit into memory.

=== j-matrix-search
i A cupboard with drawers, and everything in it is in order. You need not open every drawer.
e Imagine the rows laid behind each other. Then one ordinary search by halving is enough.
l Table and number go in. | How wide is it? | The whole row is possible. | Until nothing is left: | the middle, | which cell is that? | Found? | Yes. | Go on right or left. | Not there.
o Going through all cells. For a million cells 20 looks are enough.

=== j-tree-path
i A family tree. Which two people are farthest apart?
e The longest way has a highest point. From there it goes down on the left and on the right. So ask every point for both depths.
l The tree goes in. | Nothing found yet. | How deep does it go from here? | We want to change the best one outside. | Nothing there? | Depth 0. | The depth on both sides. | A way through this point is as long as both together. | From above, only the deeper side counts. | Start at the top. | The longest way.
o Thinking that the way must go through the top. It can lie completely in one branch.

=== j-minwindow-days
i In the canteen: how many days in a row was there something different every day?
e You move a frame over the days. If a dish repeats, the frame begins right after its last day.
l The dishes go in. | Last days, start of the frame, best length. | Day by day: | does the frame have to begin later? | Remember this day. | How long is the frame now? | The longest.
o Leaving out max with the old start. The frame then jumps back and holds doubles again.
`);
