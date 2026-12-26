/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== cs-bits
i In 2014 the counter of a music video on YouTube came close to its limit: 2,147,483,647, the largest number with 31 bits. The counter got more bits.
s Write the places: 128, 64, 32, 16, 8, 4, 2, 1. | Take the largest that fits. | Subtract, go on. | Add up to check.
w bit = one switch, 0 or 1 | byte = eight bits | overflow = the number is too large for its place
c format shows the switches. | chr turns the number into a letter. | With 8 bits, 260 is too much, and 4 remains.
u Data types, colours, file sizes, model sizes.
m Light switches | 13 in binary? 8 + 4 + 1: 1101. | Each more bit doubles.

=== cs-float
i The till says 0.30000000000000004. The customer pays anyway. The auditor does not laugh.
s Never compare with ==. | Money in cents. | Add small ones first, or use fsum. | Fewer bits only with a check.
w float = a number with limited digits and a size | precision = how many digits are right | tolerance = how far apart is still equal
c isclose allows a tiny distance. | From 16 million on, a 32-bit float cannot count by ones. | One after the other, the 1 is swallowed. (New versions of sum() in Python are careful by themselves.)
u Every sum, every loss, every "why do the numbers differ?".
m A ruler with uneven marks | 1e16 + 1 - 1e16: what comes out? 0. | Near enough, not equal.

=== cs-cpu
i "Add the numbers from 1 to 5." You say 15. The processor makes 18 little steps and is still a million times faster.
s Fetch the order. | Look what it means. | Do it. | Go to the next line, or jump.
w instruction = one small order | register = a place for a number, right inside the processor | core = a full processor inside the chip
c program is a list of tiny orders. | line says which one is next, a jump changes it. | At the end you see how many orders a small sum needs.
u To understand why loops in Python are slow.
m The quick, stupid cook | How many jumps for i = 5? The loop runs five times. | Tiny steps, very many.

=== cs-mem
i You make tea and fetch each single tea bag from the supermarket.
s Keep together what is used together. | Walk in the order of memory. | Work in blocks that fit into the cache. | Measure.
w cache = small quick memory near the processor | latency = the time until the first piece arrives | locality = near in place, near in time
c Both lists do the same additions. | a[i, :] lies in one piece, a[:, i] is spread. | The number at the end depends on your computer.
u NumPy, tables in columns, training on large data.
m Desk and cellar | 1 second for L1 (1 ns). How long for the disk (100,000 ns)? About 28 hours. | Near things first.

=== cs-ram
i On Monday the service needs 300 MB, on Tuesday 900, on Wednesday the night shift restarts it "as usual".
s Watch the memory over time. | Look for things that only grow. | Give caches a limit. | Let go of large things early.
w reference = the string from a name to a thing | garbage collection = clearing away what nobody holds | leak = memory that is never given back
c a and b are two names for one list. | keep lives outside and holds everything. | getsizeof counts only the list, not what lies in it.
u Services that run for a long time, notebooks with large tables.
m Balloons | x = [1]; y = [x, x]; del x. Is the list gone? No, y holds it twice. | No hand, no balloon.

=== cs-gpu
i The card costs as much as a car and is 12 percent busy. It waits for pictures from the disk.
s Is it the same calculation for many? | Is it large enough? | Does it fit into the memory of the card? | Send large packets. | Watch how busy it is.
w thread = one worker | warp = 32 workers that march in step on NVIDIA cards | VRAM = memory on the card
c A rough model, not a measurement: work divided by speed. | For the card, copying and starting are added. | The larger the matrix, the smaller this part.
u Training networks, large simulations, video.
m Professors and pupils | Sort by many rules or brighten 8 million points? The second one goes to the card. | Same, many, together.

=== cs-python
i The script takes 40 minutes. A friend changes one line. 9 seconds. The line was a loop.
s Measure. | Think: do I need this work at all? | Whole arrays instead of loops. | Then tools such as Numba.
w interpreter = a program that reads and carries out your lines | bytecode = the small orders below Python | vectorised = one order for all numbers
c dis shows the small orders behind one line. | Both ways calculate the same sum. | perf_counter measures the time.
u Each time you wait.
m The boss and the boxes | for v in prices: total += v * 1.2. Write it without a loop: (prices * 1.2).sum() | Idea, array, library, then C.

=== cs-matmul
i The model with twice the text needs nearly four times the time. Nobody has a bug. That is how handshakes work.
s Write the shapes. | 2 times n times m times k. | Add all layers. | Divide by the true speed.
w FLOP = one calculation with decimal numbers | FLOPS = how many of them per second | n squared = double the size, four times the work
c cost is the formula. | A layer has a part that grows with the tokens and one that grows with their square. | The last line shows two orders of brackets.
u Estimating training time, choosing a card.
m Handshakes | 100 x 100 times 100 x 100? 2 million. | Shapes, formula, speed.

=== cs-hash
i You look for your friend in a stadium. Row by row, or do you look at the ticket?
s Calculate the drawer. | Look into it. | Compare the full name. | If too crowded, make a larger table.
w hash = a number calculated from content | collision = two contents, one drawer | key = the name you look for
c drawer mixes the letters into one number and takes the rest after dividing by 8. | Each drawer is a list. | find looks only into one of them.
u Dictionaries, sets, joins, finding duplicates, checking files.
m A cloakroom | 7 drawers, number 23: which one? 23 = 3 x 7 + 2, so 2. | Do not search, calculate.

=== cs-os
i The music does not stutter while your model trains. Somebody hands out time, fairly and a thousand times a second.
s Ask: am I waiting or calculating? | Waiting: threads or async. | Calculating: processes or C. | Do not start more than there are cores.
w process = a running program with its own memory | thread = a worker inside a process | scheduler = the part that hands out time
c deque is a queue. | Each job gets at most 2 units, then it goes to the end. | Short jobs are done early, without the long one starving.
u Loading data for training, services with many users.
m The chess master | Jobs 3 and 3, slices of 1: when is the first done? At 5. | Waiting or calculating?

=== cs-par
i Ten people want to write an essay together. After an hour they are still talking about who writes what.
s Measure the part that runs alone. | Make it smaller. | Then add helpers. | Watch the time for talking.
w speedup = old time divided by new time | Amdahl = the law of the part that runs alone | communication = time for exchanging results
c faster is Amdahl's law. | The second function adds time for talking, which grows with the cards. | The minimum shows: more is not always better.
u Training on several cards, large tables.
m Nine women | Half can be shared, two helpers: 1 / (0.5 + 0.25) = 1.33. | First the lonely part.

=== cs-net
i You press Enter. In the time it takes to blink, your question has been to another continent and back.
s Name to number. | Shake hands. | Agree on a secret. | Send packets, count them. | Repeat what is missing.
w packet = a small numbered piece of a message | latency = the time until something arrives | bandwidth = how much per second
c Three of ten packets get lost each time. | Missing ones are asked for again. | Sorted by number the sentence is right.
u Slow services, calling models, loading data.
m Postcards | 50 ms there and back, name, handshake, secret, question: about four trips, 200 ms. | Fewer trips, larger packets.

=== cs-sort
i 300 exams, sorted by name. Alone, one after the other? Or four people, each a pile, and then lay them together?
s Cut in half. | Until only one is left. | Lay two sorted piles together. | Repeat upwards.
w n log n = a little more than n, much less than n squared | heap = a pile that always has the smallest on top | stable = equal things keep their order
c The function calls itself for both halves. | The while loop always takes the smaller top card. | steps counts the comparisons.
u Databases, joins, top lists.
m Two piles | 1 4 and 2 3: which order? 1, 2, 3, 4 with three comparisons. | Halve, sort, merge.

=== cs-graph
i You know somebody who knows somebody who knows the boss of the company. How many handshakes?
s What are the points? | What are the lines, with a direction or a price? | Which question: way, group, importance? | Mark what was visited.
w node = a point | edge = a line | degree = the number of lines at a point
c q is the ring, came remembers the way. | M holds how the importance flows along the links. | After 60 rounds nothing changes any more.
u Friends, routes, fraud, recommendations, knowledge.
m A stone in the water | A-B, A-C, B-D, C-D, D-E: steps from A to E? 3. | Points, lines, mark visited.

=== cs-dp
i Climbing stairs with one or two steps at a time: how many ways up 10 steps? To step 10 you come from 9 or from 8. That is all.
s What is a smaller version of it? | How do I get from small to large? | What is the smallest case? | Fill the table from below.
w subproblem = a smaller version of the same task | memoization = saving results of a function | greedy = always taking what looks best now
c slow asks the same thing again and again. | lru_cache writes down each answer. | change fills a table from 1 cent up to 30.
u Comparing texts, planning, speech recognition.
m Results in the margin | Ways up 4 steps: 1, 2, 3, 5. | Solve once, look up for ever.

=== cs-zip
i A friend tells you a film: "Then they argue again." Three words for ten minutes. She has compressed.
s Count what is frequent. | Short signs for it. | Point back to repetitions. | Choose: quick or small.
w entropy = how much surprise is in the data | lossless = everything can be restored | Huffman = short codes for frequent signs
c The same length, but only the text shrinks. | huffman joins the two rarest again and again. | Frequent letters end up with short codes.
u Parquet, sending data, backups, small models.
m Notes in class | AAAABBC: which gets 1 bit? A. | Repetition is your friend.

=== cs-index
i You look up "tulip" in a paper dictionary. You do not read from page 1. Three grips, and you are there.
s Is the column used for searching? | Does it have many different values? | Then build an index. | Look at the plan: is it used?
w page = the packet that is read at once, for example 8 KB | index = a sorted list with signposts | LSM = collect, sort, merge later
c steps is a logarithm: how often must I multiply 300 to get there? | signposts holds the first number of each page. | bisect finds the page, then the place in it.
u Each database with more than a few thousand rows.
m Floor, shelf, board | 100 per node, one million rows: 3 steps. | Wide and flat.

=== cs-quantum
i "Quantum AI solves everything!" You ask two questions, and the seller changes the topic.
s Two numbers per qubit. | Turn them. | Let wrong ways cancel. | Measure, many times.
w superposition = both numbers are not zero | interference = adding up or cancelling out | measurement = looking, and one result falls out
c H mixes the two numbers. | Squares are the chances. | After the second H the second number is 0 again.
u To judge news and advertising calmly.
m Waves in the bathtub | Numbers 0.6 and 0.8: chance for 1? 0.64. | No magic, only waves.

=== cs-dice
i "Choose a random number between 1 and 10." Most people say 7. You are a worse die than this little formula.
s Fix a seed for experiments. | Repeat with five others. | Use secrets for secrets. | Give each helper its own row.
w pseudorandom = looks like chance, but is calculated | seed = the start number | Monte Carlo = answering a question with many throws
c x is multiplied, added to and cut off again and again. | From the upper digits comes a side of the die. | In 60,000 throws each side appears about 10,000 times.
u Splitting data, starting weights, simulations, tests.
m A thick book | x = (5x + 3) mod 8, start 1: 0, 3, 2, 5, 4 ... | Same seed, same row.

=== zx-bigofeel
i It ran in one second with the test data. With the real ones it is still running.
w O = how it grows | n = how much there is
u Writing programs that also work with large data, and coding interviews.
m The book | A million, halving: 20 steps. | Ask: ten times as much, how much longer?

=== zx-binsearch
i The dictionary has 90,000 words. You never read more than 17 of them.
w binary = in two halves | sorted = in order
u Sorted data, finding limits, git bisect, and interviews.
m Guessing | 64 things: 6 or 7. | Middle, throw away, again.

=== zx-stackqueue
i Two ways to wait. One is fair, one is practical.
w stack = pile | queue = line
u Undo, tasks waiting for a helper, searching in graphs, and interviews.
m Plates | In: a, b, c. Stack gives c, queue gives a. | On top or at the front?

=== zx-heap
i The one with the heart attack does not wait behind the one with the splinter.
w priority = how urgent | heap = the best is on top
u Task lists, the best k of many, shortest ways, and joining sorted files.
m Emergency | Take three times from 5, 1, 4, 2: 1, 2, 4. | Only the top is sorted.

=== zx-linked
i A list in which nobody knows where he stands.
w pointer = address of the next | node = one pearl
u Interviews, and understanding caches and other structures.
m The hunt | Put X between A and B: A to X, X to B. Two changes. | Easy to put in, slow to find.

=== zx-treesb
i Five values, three levels, or five levels. It depends on the order.
w balanced = both sides about equal | depth = number of levels
u Database indexes, sorted collections, and interviews.
m Family tree | 15 values flat: 4 levels. | Left small, right large, stay flat.

=== zx-recursion
i How large is the folder? As large as its files plus its folders. And these?
w base case = the end | call = start a function
u Folders, comments with answers, JSON, trees, and interviews.
m Dolls | sum([3, 1, 2]) = 3 + sum([1, 2]). End: empty is 0. | Smaller piece, clear end.

=== zx-greedy
i The road looks shortest here. At the end there is a wall.
w greedy = takes the best now | optimal = the best of all
u Planning, giving change, decision trees, and interviews.
m Buffet | Coins 1, 5, 8 for 10: grabs 8, 1, 1. Better 5, 5. | Quick, no way back, prove or check.

=== zx-twopointers
i 100,000 prices, two of them together exactly 50. Five billion pairs, or 100,000 steps.
w pointer = here: a finger on a place | window = the stretch between them
u Interview tasks about pairs and stretches, and merging sorted lists.
m The street | [2, 5, 7, 11], sum 12: 5 and 7. | Sorted, from both ends.

=== zx-prefixsum
i Sales from 3 May to 19 August? And 12 April to 2 June? And ...
w prefix = from the start to here | range = from to
u Sums over days, areas in pictures, and interview tasks about stretches.
m Stones | Stone 12 to stone 40: 28 km. | Once forwards, then only subtract.

=== zx-bfs
i How many handshakes are you away from the pope?
w breadth = side by side first | level = the ring
u Friends of friends, mazes, fewest changes of train, and interviews.
m The stone | A to E above: 3. | Rings, remember, queue.

=== zx-dfs
i Job 1 waits for job 2, job 2 for job 3, and job 3 for job 1.
w depth = downwards first | cycle = a circle
u Folders, tasks that depend on each other, puzzles such as Sudoku, and interviews.
m The thread | What do you use for "shortest way"? The rings, not this. | Deep, back, next.

=== zx-topo
i 40 steps, each waits for some others. Who begins?
w DAG = arrows without a circle | depend = wait for
u Nightly jobs, installing packages, make files, and planning projects.
m Dressing | Shirt, tie, jacket: which may start? The shirt. | Take the free one, cross out, again.

=== zx-npidea
i The parcel van has 120 stops. The best way? Nobody knows it.
w heuristic = a rule that is mostly good | check = see if it is right
u Routes, timetables, packing, and knowing when to stop looking for the perfect answer.
m Jigsaw | Name another: timetables, packing boxes. | Good and today beats perfect and never.

=== zx-bloom
i A billion web addresses. Was this one there before? In 1.2 GB.
w probabilistic = right most of the time | false positive = perhaps, but no
u Databases, web crawlers ("was I here already?"), and lists of bad addresses.
m The doorman | Which mistake can it never make? Saying no to a known one. | No is certain, yes is perhaps.

=== zx-hll
i How many different visitors this year? An exact list has 40 GB.
w approximate = nearly right | distinct = different ones
u Different visitors, different search words, and quick answers in big databases.
m Coins | Longest row 5: about 32. | A little wrong, very small.

=== zx-regexengine
i One customer typed 40 letters. The website stood still for an hour.
w backtrack = go back and try otherwise | ReDoS = standstill through a pattern
u Checking forms, cleaning texts, and secure web services.
m The lock | Replace (\w+\s?)+ by [\w\s]+. | No repeat inside a repeat.

=== zx-threads
i The program is at 3 percent and still takes an hour. It is waiting.
w thread = a worker in the same program | process = a program of its own
u Downloading, calling models, web servers, and preparing pictures.
m The waiter | Training a forest: processes (n_jobs=-1). | Waiting or calculating?

=== zx-race
i 1 seat, 2 tickets, both paid.
w atomic = all or nothing, undivided | lock = only one may enter
u Tickets, stock, accounts, counters, and files that several programs use.
m Bathroom | Where could it happen to you? Two programs write one file. | Check and take together.

=== zx-deadlock
i Nothing moves. No error, no load. Only silence.
w deadlock = all wait for each other | order = who is taken first
u Transfers, orders with several items, and programs with threads.
m The lane | Accounts 7 and 3: lock which first? 3, the smaller number. | Same order, a time limit.

=== zx-vmcontainer
i "It runs in Docker." What is that, really?
w isolate = separate | image = the template
u Releasing programs, trying out software, and cloud exams.
m The flat | Size: machine 5 GB, container 200 MB. | Own system or shared.

=== zx-encodings
i The parcel goes to Mrs MÃ¼ller.
w encoding = table from letters to bytes | byte = 8 bits
u Files from other people, names with accents, and data from many countries.
m Code book | "é" has how many bytes in UTF-8? 2. | Write UTF-8, read UTF-8.

=== zx-hashsafe
i "We store passwords encrypted." Hopefully not.
w hash = fingerprint | sign = put a seal on it
u Passwords, downloads, services, and proving that a file is unchanged.
m Mincer | Base64: safe? No, only another way of writing. | No way back, with a key, from whom.

=== zx-pubkey
i How do two people who have never met agree on a secret, while all listen?
w public = may be known | private = never give away
u Web pages with a lock, secure messages, signing software, and SSH keys.
m Letter box | Signing turns it round: only I can close, all can open. | Closing public, opening private.

=== zx-dnscache
i You type a name. How does the computer know where that is?
w DNS = names to numbers | TTL = how long one may remember it
u Moving a website, new addresses, and looking for faults.
m The way | "It is always DNS": first question when nothing is found. | Name, number, remember.

=== zx-httpcodes
i "Something went wrong." The number knows more.
w status = state of the answer | client = the one who asks
u Using services, building your own, and reading logs.
m Counter | Too many questions: which one? 429. | The first digit tells whose mistake.

=== zx-cachelru
i The desk is full. Something must go. What?
w evict = throw out | recent = short time ago
u Slow functions, web pages, databases, and a classic interview task.
m The desk | Room for 3: a, b, c, a, d: b leaves. | Longest unused goes.

=== zx-endian
i The thermometer says 16,640 degrees. It meant 65.
w endian = which end comes first | binary = as bytes, not as text
u Files of measuring devices, network data, sound, and old picture formats.
m The date | 1 as two bytes turned round: 256. | Huge numbers: turn it round.

=== zx-intoverflow
i The sum of all prices is negative.
w overflow = running over | unsigned = without minus
u Pictures, large sums, ids in tables, and devices with little memory.
m Kilometres | int8 goes to 127: 127 + 1 is -128. | Look at the size before you add.

=== zx-floatcompare
i The till is wrong by 0.01. Since this morning. By 4 dollars in the meantime.
w float = decimal number with limited digits | tolerance = allowed difference
u Tests, money, loops with small steps, and comparing results.
m Ruler | while x != 1: x += 0.1 never ends. | Close enough, or whole numbers.

=== zx-seedrepro
i Yesterday 91.2. Today 90.4. Nothing was changed.
w seed = starting point | reproduce = make it again
u Experiments, tests, and comparing models honestly.
m The book | Two runs, same seed, same numbers. | Fix it, but report several.

=== zx-gitobj
i "I have deleted my branch! All gone!" No. Only the sticky note.
w commit = a photo with a note | pointer = shows to another
u Understanding Git, rescuing work, and losing the fear of commands.
m Album | Making a branch costs? Nearly nothing. | Photos and sticky notes.

=== zx-mergeconf
i <<<<<<< HEAD. Do not panic.
w conflict = both changed the same place | resolve = decide
u Every project with more than one person, or with two computers.
m The soup | Afterwards: run the tests, too. | Read both, decide, take marks out.

=== zx-compile
i The same sum: Python 40 ms, numpy 0.5.
w compile = translate beforehand | JIT = translate at the moment of use
u Making code quicker, and understanding why libraries are so quick.
m The interpreter | Why is the second call often quicker? Already translated. | Beforehand, as it goes, or when needed.

=== zx-garbage
i After six hours "out of memory". At the start it needed 2 GB.
w reference = a name that points to it | leak = memory nobody gives back
u Long programs, notebooks, and "out of memory" after an hour.
m Library | a = [1]; b = a; del a: gone? No, b still has it. | Who still holds it?

=== zx-iobound
i "It is slow." Who is slow?
w bottleneck = the narrowest place | IO = reading and writing
u Slow scripts, slow web pages, and planning machines.
m The jam | Resize 10,000 pictures, processor 100: share it out. | Look first, then buy.

=== zx-latencynums
i 20 ms per question. That is nothing! Times 10,000.
w nano = a billionth | round trip = there and back
u Databases, services, and explaining why something is slow.
m The moon | 100 questions of 5 ms one by one: 0.5 s. | Few trips with full hands.

=== zx-abstractionleak
i ORM, SQL, plan, index, pages, disk. The mistake is in one of them.
w abstraction = hides details | leak = details come through
u Finding the reason for slow or odd behaviour, and choosing what to learn next.
m The motor | What lies under your most used tool? | Work on one, understand one below.

=== zx-cleannames
i What does x3 mean? You wrote it on Thursday.
w readable = one understands it at once | scope = area in which the name counts
u Every line of code, columns in tables, and file names.
m Spice rack | Better name for "flag": ? has_error. | Read aloud: does it sound like a sentence?

=== zx-interfaces
i You change the colour of a button. The invoices break.
w interface = the agreed door | coupling = how much parts hang on each other
u Programs that grow, work in teams, and tests.
m Socket | Which two functions would a "mailer" need? One: send. | One task, small door.

=== zx-searchtrick
i 2 million hits. The third one is from 2013.
w minimal example = as small as possible, still broken | official = from the makers
u Every day of programming, with a search engine or with an AI.
m The way | Shorten: KeyError: 'price_2026' in my_shop.py. "pandas KeyError column". | General, dated, official first.

=== zx-trie
i Two letters, and it already knows what you want.
w prefix = beginning of a word | share = use the same way
u Suggestions while typing, dictionaries, addresses on the internet, and interviews.
m Streets | Words "to", "tea", "ten": how many first letters? One. | Common beginnings, one way.

=== zx-dijkstra
i Straight on: 5 minutes. Round the corner: 3.
w weight = length of the way | final = will not become better
u Navigation, networks, games, and interviews.
m Water | A to D: 3 + 3 = 6. | Nearest first, once only.

=== zx-editdist
i "Meyer", "Maier", "Meier". The same person?
w edit = one change | distance = how many of them
u Typing mistakes, matching names, comparing genes, and the diff of two files.
m The pen | "ship" to "shop": 1. | Table, three neighbours, corner.

=== zx-sampling
i The log runs and runs. You want ten random lines of it.
w reservoir = the small store | stream = comes one by one
u Logs, streams, files too large for memory, and interviews.
m Chairs | One place, third arrival: chance? 1/3. | Keep k, swap with k / n.

=== zx-consistent
i One more server, and the whole cache is suddenly empty.
w shard = a part of the data | ring = numbers in a circle
u Caches, databases on many computers, and storage systems.
m Round table | From 9 to 10: about 10 percent. | Ring, next one, small moves.

=== zx-statemachine
i The parcel is cancelled, sent and new. All at once.
w state = in what condition | transition = allowed step
u Orders, tickets, games, agents, and every process with steps.
m Board game | States of a library book? there, lent, lost. | List states, draw arrows, forbid the rest.

=== zx-unixpipe
i 8 million lines. Which page has the most errors? One line, ten seconds.
w pipe = passes on | filter = lets only some through
u Logs, large text files, and work on servers.
m Kitchen | How many lines at all: wc -l. | One job each, passed on.

=== zx-loadtest
i It was quick in the demo. With you and Tom.
w saturate = nothing more fits | p95 = 95 of 100 are quicker
u Before a launch, before a sale, and planning machines.
m Bridge | Expected at noon 90 a second, limit 230: fine. | Raise, find the bend, stay below.

=== zx-designq
i "Design a short link service." 45 minutes, a white wall.
w peak = the busiest moment | envelope = quickly calculated
u Interviews for engineers, and planning your own service.
m Kitchen | 1 million a day: about 12 a second. | Needs, numbers, boxes, weak point.
`);
