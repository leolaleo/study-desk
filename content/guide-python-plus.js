/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== py-tuples
i You come home from shopping with a receipt: bread, 2.40. Nobody would write the price on one paper and the name on another. They belong together. In Python you put them side by side in round brackets, and when you need them, you take them apart again.
d The pair on the left is opened. The first value gets the first name, the second value gets the second name.
s Put values next to each other with a comma. That is packing. | Write the same number of names on the left side. That is unpacking. | The first name gets the first value, and so on. | If you do not know how many come, put a star in front of one name. It takes the rest.
w tuple = a fixed group of values | pack = put values together | unpack = give each value its own name | star = collects all the leftovers
c «a, b = b, a» swaps two values in one line. | «first, *rest» takes the first number and puts the others in a list. | «low_high» returns two results at once, and the call takes them apart. | The last lines use a pair as the key of a dictionary.
u Functions that return several results, loops over pairs, coordinates, and dictionary keys.
m Tuple sounds like "couple": things that stay together. | By hand: a, b, c = 7, 8, 9 and then a, c = c, a. Now a = 9, b = 8, c = 7. | Will I add more later? Yes: list. Never: tuple.

=== py-sets
i Two friends compare their sticker albums. Which ones do we both have? Which ones do I have that you need? They do not count, and they do not care about the order. They only ask: in or not in. That is how a set thinks.
d The left circle is May, the right one is June. The middle is the people who came in both months.
s Put the names of May in one bag and those of June in another. | Hold the bags together: who is in both? | Take June away from May: who has not come back? | Take May away from June: who is new? | Throw both together: who was there at all?
w union = everything from both | intersection = only what is in both | difference = in the first but not in the second | hash = a number made from a value that says where it is stored
c «&», «-» and «|» compare the two months. | «set("banana")» leaves only b, a and n. | The last part looks for the same number in a list and in a set. The list has to walk to the end.
u Removing doubles, comparing two lists of customers, and fast lookups in filters.
m Set = guest list. You are on it or you are not. | By hand: {a, b, c} − {b, d} = {a, c}. The d does not matter. | Asking "is it in there?" again and again? Make a set first.

=== py-comprehend
i "Bring me all the red apples, washed." In one short sentence you said where to look, which ones, and what to do with them. In Python you can say it just as shortly.
d Each value comes in on the left. The if lets it through or not. Then it is changed and lands in the new list.
s Start in the middle: «for p in prices». | At the back you find the filter: «if p > 10». | At the front you find what comes out: «p * 2». | Square brackets make a list, curly ones a set or a dictionary. | Round ones make the values only when they are needed.
w comprehension = a loop in one line that builds something | filter = lets only some through | generator = makes values one at a time | nested = one inside the other
c The first line doubles every price above 10. | The one with «grid» makes a flat list out of a table. | «"high" if p > 50 else "low"» stands at the front because it chooses the value. | The size check shows that the generator is more than 1,000 times smaller.
u Cleaning lists, preparing data for a chart, and short calculations inside sum, max or any.
m Say it aloud: "give me THIS, for each x in THERE, if THAT". | By hand: [n*n for n in 1..5 if n is odd] → 1, 9, 25. | Cannot say it in one breath? Use a loop.

=== py-sort
i You tidy your bookshelf. By author? By colour? By size? The books are the same each time. Only your question is different. A computer can sort anything as long as you tell it what to look at.
d Each item is turned into a value by the key. Only these values are compared. The items follow them.
s Decide what to compare: the age, for example. | Write a small function that takes the age out of a person. | Give it to «sorted» as key. | A draw? Return a pair, then the second value decides. | Want it the other way round? Use a minus or «reverse=True».
w key = the function that says what to compare | lambda = a small function without a name | stable = equal ones keep their order | in place = the list itself is changed
c The second line sorts by age downwards and by name upwards. | «str.lower» makes big and small letters equal. | «key=int» compares numbers and not text. | «order.get» gives each word a rank, so low comes before high.
u Top ten lists, reports, and as the first step of many algorithms.
m sorted gives, .sort() keeps quiet (it returns None). | By hand: sort (B,2) (A,2) (C,1) by number → C, B, A. B stays before A, because the sort is stable. | Strange order of numbers? They are probably text.

=== py-collections
i Your grandmother has a drawer for buttons, one for string and one for batteries. When something new comes, she does not think: she opens the right drawer. Python has some ready-made drawers as well, and most beginners build their own because nobody told them.
d Look for your job on the left. On the right is the tool.
s Count: give a list to Counter, done. | Group: with a normal dictionary you must first ask if the key is there. | defaultdict makes the empty list by itself. | A queue: new people at the back, the next one is served at the front. | With a maximum length, it always remembers only the last few.
w Counter = counts how often each thing appears | defaultdict = a dictionary with a start value | deque = a list that is quick at both ends | queue = first come, first served
c «most_common(2)» gives the two most frequent words. | Subtracting two Counters shows what is left over. | «groups[len(w)].append(w)» needs no check if the drawer exists. | «maxlen=3» keeps only 3, 4 and 5.
u Word counts, grouping rows, moving windows, and searching through graphs.
m Count, group, queue: C, D, D. | By hand: Counter("noon") → n 2, o 2. | Writing "if key not in d"? There is a drawer for that.

=== py-datetime
i "See you on 03/04 at 8." Is that March or April? In the morning or in the evening? Your time or mine? Between people it is funny. In a program it costs somebody a flight.
d Text comes in on the left. It is made into a real date. Only with that you calculate. For people it becomes text again.
s Read the text and tell Python its form. | Now it is a real date, and Python knows the calendar with leap years. | Add 30 days, or subtract two dates. | Put a time zone on every moment. | At the end, write it in the way your readers like it.
w timedelta = a length of time | UTC = the common world clock | time zone = how far a place is from UTC | parse = turn text into a date
c «fromisoformat» reads the clear form. «strptime» reads any other form if you describe it. | The same moment is 9:30 in UTC and 15:00 in India, and Python knows that they are equal. | The last line shows that a time with a zone and one without cannot be compared.
u Reports, reminders, logs, and every table with a date column.
m Store UTC, show local. | By hand: 28 February 2026 + 2 days = 2 March (2026 is no leap year). | No time zone on it? Then you do not know when it was.

=== py-paths
i You move to a new flat and all your letters still go to the old address. Programs have the same problem when you give them to a friend. On her computer there is no folder with your name.
d The project is at the top. Below it are its folders, and in them the files. A path is the way from the top down to one file.
s Take the folder of your project as the start. | Go down with a slash: «base / "data" / "may.csv"». | Ask if the file is there before you open it. | Find many files at once with a star. | Let the user say which file, when the program starts.
w path = the way to a file | glob = search with a star | stem = the name without its ending | argument = what you write after the name of the program
c «mkdtemp» makes an empty folder to play with. | «glob("*.csv")» finds two of the three files. | «read_text» opens, reads and closes. | «argparse» turns the words after the program name into variables, with 5 as the usual value for top.
u Every script that reads files, and every small tool that others should use.
m Slash joins, star searches. | By hand: Path("a/b.csv") → parent a, stem b, suffix .csv. | Does the path contain your own name? It will break for others.

=== py-generators
i A storyteller tells a long story over many evenings. She stops at an exciting point, and tomorrow she goes on from exactly there. She does not write the whole book for you on the first evening.
d Go around: you ask, it works a little, it gives you one value, and then it waits for you.
s Write «yield» where you would write return. | Call the function. Nothing happens yet. | Ask with «next» or a loop. It runs until the first yield. | It gives you the value and remembers its place. | When there is nothing left, the loop ends by itself.
w yield = give a value and pause | lazy = do it only when it is needed | pipeline = several steps in a row | batch = a small pile
c «countdown» gives 3, 2, 1 and is then empty. | «lines», «rows» and «only» form a chain. Only one line is on its way at any time. | «batches» collects three at a time. The last pile may be smaller.
u Large files, streams, training data in batches, and answers of a language model that arrive word by word.
m return says goodbye, yield says "see you in a moment". | By hand: batches of 2 from a, b, c → [a, b], [c]. | Walk through it once? Generator. Twice? List.

=== py-clean
i You find a note in your kitchen: "Do the thing with the stuff before he comes." You wrote it yourself, three months ago. You have no idea what it means. Code without good names is a note like that.
d The left side works, too. But the reader has to guess. The right side tells the story by itself.
s Read the old code and find out what it does. | Write down one result that must stay the same. | Give everything a name that says what it is. | Take each small job out and make it a function. | Check the result again. It must be equal.
w refactor = make it nicer without changing what it does | magic number = a number without a name, such as 1.19 | DRY = do not repeat yourself | docstring = the short text under the name of a function
c «f(d, t)» works, but you need five minutes to understand it. | «TAX» gives the number a name and one place. | «is_paid» and «with_tax» can be read like a sentence. | The last line proves that old and new give the same.
u Everywhere, and most of all in code that you will open again in half a year.
m If you need "and" to describe a function, it is two functions. | By hand: rename d → days_late, t → total. Now read it aloud. | A comment that says what? Better name. A comment that says why? Keep it.

=== py-graphs
i You drop your phone in a dark park. Do you search in growing circles around the place where you stood? Or do you walk one path to its end and then the next? Both make sense, and both have a name.
d On the left you look at everything near before you go further. On the right you follow one way to the end and come back.
s Write down the start as "to do". | Take one point from the list. | Look at its neighbours. Those you do not know yet go on the list. | Take from the front: you walk wide. Take from the back: you walk deep. | Stop when the list is empty or you have found it.
w graph = points with lines between them | BFS = wide search | DFS = deep search | stack = the last one in comes out first
c «came» remembers from where each point was reached. So the way back can be read. | There is no way from A to X, so the answer is None. | «group» finds everything that is connected. | «balanced» uses a stack: the last bracket that was opened must be closed first.
u Maps, social networks, dependencies between jobs, and many classic coding questions.
m Queue = bakery, stack = pile of plates. | By hand: A–B, A–C, B–D. Wide from A: A, B, C, D. Deep: A, C, B, D (or A, B, D, C). | "Shortest number of steps"? Always the queue.

=== py-dp
i What is 1+1+1+1+1? Five. And if I add one more +1? You say six at once. You did not count from the start again, you used the old answer. That is the whole trick.
d Each box is made from the two before it: 3 and 5 give 8. Nobody has to start from the beginning.
s Ask a smaller question: how many coins for 1? For 2? For 3? | Write each answer into a table. | For 10: which coin could be the last one? 1, 5 or 6. | Then look up the answers for 9, 5 and 4, and take the best. | Add one coin. Done.
w state = what the small question is about | transition = the rule that joins small answers | memo = a note with an answer | greedy = always take what looks best now
c «best[t]» is the fewest coins for the amount t. | For 10 the table finds 5 + 5. Taking the largest coin first would give five coins. | «longest_common» compares two words with one row of the table. | «ways» counts how to climb stairs with steps of 1 or 2.
u Spell checking, comparing texts, planning, and a whole family of coding questions.
m "Remember, do not repeat." | By hand: stairs with 1 or 2 steps → 1, 2, 3, 5 ways for 1 to 4 steps. | "Fewest", "longest", "how many ways"? Think of a table.
`);
