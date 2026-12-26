/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== z-copy
i Two keys to the same flat. If you paint the wall, it does not matter with which key you came in. It is the same wall.
e «new = week» does not make a second list, only a second name. «list(week)» really makes a copy.
l The old plan goes in. | Make a real copy. | Change only the copy. | Give the copy back.
o Noticing it too late. The function returns the right thing, but somewhere else in the program a plan is suddenly wrong.

=== z-indent
i You should collect the exercise books of the whole class. After the first child you go home. Of course only one book is there.
e «return» means: finished, go home. If it stands inside the loop, that happens in the first round. Move it to the left, so it stands behind the loop.
l The numbers go in. | Nothing collected yet. | Go to each number. | Add it. | Only now go home with the sum.
o In Python the space on the left decides what belongs together. Four spaces too many change everything.

=== z-elif
i Three people ask you one after the other: "Over 90? Over 80? Over 70?" With 95 you say yes three times, and the last one writes down the mark.
e After the first yes no more questions may come. Either with «elif», or with «return», which ends the function at once.
l The points go in. | 90 or more? | Then A, and we are done. | 80 or more? | Then B, and done. | 70 or more? | Then C, and done. | Nothing fitted.
o Turning the order around does not help everybody. Better make sure that only one answer can come.

=== z-round
i You have 1,998.9999999 cents in your hand. «int» says: that is 1,998, the rest falls off. «round» says: that is 1,999, of course.
e The computer cannot write 19.99 exactly, it is a tiny bit off. If you cut, a whole cent is gone. If you round, nobody notices.
l Euros go in. | Times 100, to the nearest whole number.
o Testing with 5.00 and 2.50. They work with the wrong version as well. Test with crooked numbers.

=== z-while
i You want to get off the bus at stop 1. But the bus jumps over it: 1.25, then 0.625. You sit there and wait for "exactly 1" forever.
e A condition with "is not exactly" is dangerous, because you can jump over the goal. Ask "is it still above it?".
l A number goes in. | Not halved yet. | As long as it is above 1: | Halve it. | Count. | So many times.
o It worked with 8 and 16, so nobody noticed. Always test with a number that does not fit neatly.

=== z-key
i You ask at the desk for Leo. With «book["Leo"]» the clerk falls off his chair if there is no Leo. With «book.get("Leo")» he simply says: "I do not have him."
e «get» gives None if there is nothing. You can also say what should come instead: «book.get(name, 0)».
l The book and a name go in. | Ask softly: the age, or None.
o Using get everywhere without thinking. If the name must be there, an error is better than a silent None.

=== z-order
i Two rules: many points first, but names from A to Z. «reverse=True» turns the whole sheet upside down, and with it the names.
e Give each person a label for sorting: minus the points, then the name. -9 is smaller than -5, so 9 comes first. The names stay in the usual order.
l Names and points go in. | Sort by minus points, then by name.
o It only shows in a draw. So always put a draw into your tests.

=== z-divide
i "How many percent of the guests danced?" If no guest came, there is no sensible answer. The computer does not shrug its shoulders. It crashes.
e Everywhere you divide, ask: can the lower number be 0? If yes, decide beforehand what should come out.
l Yes votes and all votes go in. | Did nobody vote? | Then we agree on 0. | If not, the share in percent.
o Fixing it with a try around everything. Then you no longer see other mistakes.

=== z-nan
i Two sealed envelopes with "unknown" written on them. Is the same thing inside? Nobody knows. So you cannot say yes.
e That is why NaN == NaN is False. You must not compare. Ask with a special question: «isnan».
l The maths toolbox. | A number goes in. | Ask: is it "not a number"?
o In pandas it is the same: «df["a"] == np.nan» never finds anything. Use «df["a"].isna()».

=== z-concat
i Two blocks of tickets are put together. Both begin with number 0. If you call number 0, two people stand up.
e The row numbers belong to the old tables. «ignore_index=True» throws them away and gives new ones.
l Get pandas. | Two tables go in. | Put them under each other and number all rows again.
o Nothing crashes at first. Only much later does something appear twice.

=== z-refit
i You measure children in centimetres and adults in inches, and then you compare the numbers. A child of 120 is suddenly taller than an adult of 70.
e The model has learned with one ruler. So new data must be measured with exactly the same one, even if it does not fit nicely around 0.
l Get NumPy. | Training and test go in. | Make decimal numbers. | The ruler: average and spread of the training. | Measure both with it.
o Calling «fit_transform» on the test data. For the test it is only «transform».

=== z-target
i A fortune teller guesses who will move house. She looks at the list of new addresses. Of course she is always right. But for tomorrow it does not help her.
e Ask for each column: do I know this on the day on which I have to guess? If not, throw it out, even if the model gets worse.
l A table goes in. | Leave out the answer and everything that is only written down afterwards.
o Being happy about 99 percent. A model that is too good usually has the answer in its questions.

=== z-argmax
i In a race the best time is 9.8 seconds. But the question was: which lane? You cannot call out "lane 9.8".
e Two different things: the highest value, and the place where it stands. To look up a name you need the place.
l Chances and names go in. | Where does the highest chance stand? Take the name at that place.
o In NumPy this is called argmax. The letters "arg" mean: not how much, but where.

=== z-prompt
i A pupil is asked something that is not in the book. A shy one says "I do not know". A cheeky one makes something up. Language models are cheeky.
e If the search has found nothing, do not even ask the model. And with numbers in front of the pieces it can say where it has something from.
l Question and found pieces go in. | Was nothing found? | Then do not ask the model. | Give each piece a number and a line of its own. | Then the question.
o Hoping that "please do not invent anything" is enough. It helps a little. Checking beforehand helps more.

=== z-groupsql
i You ask: "How many people live in each city?" and get the answer "Austin, 12". All twelve lie on a single pile, and any one city stands next to it.
e As soon as you count and want to show something else next to it, SQL has to know how to make the piles.
l The city and the size of its pile. | From the table «customers». | One pile for each «city». | Sort by «city».
o In stricter databases you get an error. That is better, because then you notice it.

=== z-wherehaving
i "Which classes are good on average?" If you send all weak pupils home first, every class is good.
e The question is about the average of the pile. It only exists after piling up. So the filter belongs behind it.
l The city and its average age. | From the table «customers». | One pile for each «city». | Keep only piles with an average above 35. | Sort by «city».
o The wrong query runs without an error and gives nice numbers. That is what makes it dangerous.

=== z-orbracket
i "Bring me tea or coffee with milk." Does the milk belong to both? Without brackets the computer understands: tea as it is, or coffee with milk.
e AND binds more tightly than OR. So "Tech" was allowed at any price. IN says it without any doubt.
l Show name and category. | From the table «products». | One of the two categories, and less than 30 in any case. | Sort by «name».
o Relying on your feeling. As soon as AND and OR stand in the same line, write brackets.

=== z-sumjoin
i A receipt with two things on it is copied, one copy for each thing. If you add up all copies, you have paid twice.
e Each join can make more rows. Before you add up, ask: does each order stand there exactly once?
l Add up the amounts. | The customers. | With their orders. | Only Ana.
o Repairing it with SUM(DISTINCT amount). Two orders with the same amount would then count only once.

=== g-uint
i An old counter with three digits: after 999 comes 000. If you check only afterwards if the number is too large, it is already small again.
e uint8 can hold 0 to 255. The sum runs over the edge before clip sees it. With int there is room, and clip can do its work.
l NumPy. | Pixels and a number go in. | Into a larger type first, then add. | Cut at the limits and go back to the small type.
o Thinking that clip repairs it. It only sees what is left after the overflow.

=== g-axis
i A sheet with one line per pupil. You want the average of each pupil, but you added up the columns.
e The axis you name is the one that is pressed together. The words should disappear, and they are axis 1.
l The table goes in. | Press the words together, one number per sentence is left.
o Learning "0 is rows" by heart. Better: ask which axis should be gone afterwards.

=== g-bracket
i Five fence posts have four gaps. Whoever counts five gaps falls off at the end.
e For the last thing there is no right neighbour. There is always one pair less than things.
l The list goes in. | Each place with its right neighbour, except the last.
o Catching the error with try. Then the mistake stays, you only do not hear it any more.

=== g-swap
i On a map you say "3 to the right, 1 down". In a table you say "row 1, place 3". The same place, the other way round.
e NumPy wants the row first. In drawings x comes first. With square pictures the mistake is not even noticed, it only paints at the wrong place.
l Picture and place go in. | Paint on a copy. | Row first, then column. | The new picture.
o Testing only with square pictures. Take a wide one, then the mistake shows itself.

=== g-logzero
i "How often must I halve one cake until nothing is left?" Never. So you say: a crumb this small counts as the end.
e One single 0 would make the whole average endless, and the training would be broken. The tiny limit costs nothing for all other values.
l NumPy. | The chances go in. | Nothing below a tiny crumb. | Average of the minus logs.
o Adding the tiny number after the log. Then it is already endless.

=== g-samekey
i On the door stand two name plates for the same person. The postman makes a copy of each letter, one for each plate.
e merge joins each order with every row that has the same id. Two rows, two copies. So first make sure that every id is there only once.
l Orders and people go in. | Each person only once. | Now each order finds at most one city.
o Removing doubled rows at the end. Two real orders with the same amount would be lost then.

=== y-mutate
i You lend a friend your shopping list. He writes something on it, and it is also on yours, because there is only one sheet of paper.
e «append» writes on the same list. «nums + [...]» makes a new list and leaves the old one alone. So use the plus.
l A list goes in. | Make a new list: the old numbers and the sum behind them. The old list stays as it was.
o «new = nums» does not make a copy. It is only a second name for the same list. A real copy is «nums[:]».

=== y-off
i Four fence posts have three gaps between them. You want one pair for each gap, so one fewer than there are posts.
e With 4 items the pairs begin at 0, 1 and 2. «range(len(items) - 1)» gives exactly these. The broken version stopped one earlier.
l The items go in. | For each place, up to the one before the last: this item and the next one.
o Taking away 2 because the range already seems too long. «range(3)» ends at 2 by itself. Taking away one more is one too many.

=== y-sortnone
i You ask someone to tidy your room and wait for him to hand you a new room. He says nothing. Your old room is tidy, but he gives you nothing back.
e «nums.sort()» sorts the list itself and returns None. And None cannot be cut. «sorted(nums)» gives you a new sorted list that you can go on working with.
l The numbers go in. | Sort them with the largest first in a new list, and keep the first three.
o Writing «x = nums.sort()». After that x is None. This happens to everybody once.

=== y-textnum
i In a phone book "10" stands before "9", because the book only looks at the first sign: 1 comes before 9.
e Text is compared sign by sign. Numbers are compared by size. So first turn each text into a number.
l The values go in as text. | Turn each one into a whole number and take the largest.
o Turning only the result into a number: «int(max(values))». Then the wrong one was already chosen.

=== y-fillzero
i In a class of three, one child does not say how old it is. You write down 0. Suddenly the average is much too low, as if there were a baby in the room.
e A gap means "I do not know". Zero means "zero years". pandas leaves gaps out of the average by itself, so simply do not fill them.
l A table goes in. | The average of the known ages. Gaps are left out.
o Filling gaps with 0 because the empty places look untidy. This changes every average.

=== y-chain
i You change the price on a photo of the price list. The list itself does not change.
e «df[...]["price"]» first takes out a copy and then changes that copy. With «df.loc[rows, column]» you say everything in one step, and pandas changes the real table.
l A table goes in. | A copy, so that the table of the caller stays. | In the rows with tea, in the column price: add 1. | The new table.
o Two pairs of brackets one after the other on the left of «=». That is almost always this mistake.

=== y-avgavg
i One shop had 2 visitors and 1 bought something: 50 percent. Another one had 98 visitors and 1 bought: 1 percent. The average is not 25 percent. It is 2 of 100.
e Do not average the shares. Add up all sales and all visits first. Divide once, at the very end.
l The days go in as (visits, sales). | All visits together. | All sales divided by all visits. Without any visits it is 0.
o An average of percentages is only right if all groups have the same size.

=== y-rollleak
i You want to guess today's weather. If today's temperature is hidden in your numbers, you look like a genius. Tomorrow you know nothing.
e «rolling(3)» takes today and the two days before. «shift(1)» first moves everything down by one day. So the window ends yesterday.
l A series of daily numbers goes in. | Move everything by one day, then take the average of three days.
o Moving after the average by the wrong side, for example «shift(-1)». Then you even look at tomorrow.

=== y-broadcast
i Each row should get its own average back. If you lay the averages down flat instead of upright, the first column gets the average of the first row, and so on.
e «m.mean(axis=1)» gives a flat list. NumPy lays it along the columns. With «keepdims=True» it stays upright, so each average stands next to its own row.
l Get NumPy. | A table goes in. | Take the average of each row, standing upright, away from that row.
o In a table that is not square you get an error and notice it. In a square one the result is simply wrong. That makes this mistake so mean.

=== y-seed
i A die that is put back to the same position before each throw always shows the same number.
e The seed sets the start of the random numbers. Set it once, before the loop. And the upper end of «integers» does not belong to it: for 1 to 6 you must write 7.
l Get NumPy. | How many throws? | Set up the random numbers once. | Throw n times. 7 itself is never taken.
o Creating a new generator with the same seed in each round. Then all throws are the same.

=== y-select
i 1,000 people guess coin throws. You pick the ten best and say: "They can see the future!" Then you test them on the same throws. Of course they look good.
e If you choose the columns with all data, they have already seen the test rows. Put the choice into the pipeline. Then it happens again in each fold, only with the training rows.
l A tool that picks the best columns. | A simple model. | A tool that tests in several rounds. | A tool that ties steps together. | The data and the labels go in. | Tie choosing and model together, test five times, take the average.
o Everything that learns from the data belongs into the pipeline: choosing, scaling, filling gaps.

=== y-tz
i 10 o'clock in Helsinki and 8 o'clock in London are the same moment. If you only compare the numbers on the clocks, someone seems to be two hours late.
e The ending «+02:00» belongs to the time. «fromisoformat» reads it. If you take two times with zones apart, Python does the sum for you.
l The tool for date and time. | The planned and the real time go in. | Read both with their zones, take one from the other, and turn the seconds into minutes.
o Cutting the zone away with «[:19]» because it "gets in the way". It is the most important part.

=== x-loop
i People stand in a row, and you send some away. Each time, the others move up. If you walk on by one step, you miss the one who has just moved up.
e Never remove things from a list while you walk through it. Build a new list with everything that may stay.
l The numbers go in. | A new list with all numbers that are 0 or larger.
o With one single negative number the broken version looks right. It only fails when two stand next to each other. So always test with neighbours.

=== x-float
i A third written with decimals is 0.333... and somewhere you have to stop. In the computer 0.1 is such a number. It is rounded a tiny bit.
e 0.1 + 0.2 + 0.3 gives 0.6000000000000001. So do not ask "is it exactly the same?", but "is it close enough?".
l The maths toolbox. | The parts and the total go in. | Is the difference smaller than a billionth?
o «==» with decimal numbers. For money it is best to count in whole cents.

=== x-scale
i A teacher prepares a test, and the pupils have seen the answers. The marks are great, but they mean nothing.
e The average and the spread may only come from the training part. Then use exactly these two numbers for the test part as well.
l Get NumPy. | The table and the number of training rows go in. | Cut first. | Measure average and spread only in the training part. | Scale both parts with the same numbers.
o Scaling the test part with its own average. Then the two parts no longer have the same scale.

=== x-softmax
i Several people each share out their own cake. The pieces of each person must add up to one cake. You must not add up the pieces of different people.
e In a table «axis=0» goes down the columns and «axis=1» goes along the rows. Each row is one person, so take axis 1. «keepdims» keeps the sum next to its row.
l Get NumPy. | A table goes in, one row for each case. | Take away the largest of each row, so that the numbers do not explode, then apply e to the power of. | Divide each row by its own sum.
o With only one row both ways look alike. The mistake shows when several rows come.

=== x-merge
i A customer stands twice in the address book. If you lay the address next to each order, each of his orders appears twice, and so does his money.
e Before joining, each customer may be there only once. «validate» is a guard: it shouts if the rule is broken.
l Get pandas. | The two tables go in. | Throw out doubles, then put the customer next to each order. Orders stay even if the customer is missing. | Add up the amounts.
o Looking only at the total. Always compare the number of rows before and after joining.

=== x-metric
i A smoke detector that never makes a sound is right on 364 days of the year. On the one day with a fire it is useless.
e Ask two questions. Precision: when it rang, was it right? Recall: of all fires, how many did it notice? Both are 0 here, and that is honest.
l The truth and the guesses go in. | How many real cases were found? | How often did it say yes, and how many real cases are there? | Found divided by said, and found divided by real. If you cannot divide, it is 0.
o Being happy about 99 percent when 99 percent of the cases are harmless anyway.

=== x-gd
i You stand on a hill in fog and want to go down. The slope tells you where it goes up. So you must go the other way.
e The slope points uphill. That is why there is a minus: x minus a small step. With a plus you walk up, and faster and faster.
l The start, the size of a step and the number of steps. | Make many steps. | How steep is it here, and to which side? | One small step against the slope. | Where we are now is the bottom.
o Too large a step. Even with the minus you then jump over the valley, back and forth.

=== x-null
i You ask: "Does your email end in site.org?" One person says: "I have no email." That is neither yes nor no.
e NULL means unknown. «NOT LIKE» with NULL gives unknown, and WHERE only keeps a clear yes. So ask for the empty ones separately.
l Show the name | from the table of customers. | Keep those with another ending, or with no email at all. | Sort by name.
o Writing «email = NULL». Nothing is equal to unknown. It must be «IS NULL».

=== x-leftjoin
i A class list with excuses. LEFT JOIN writes every child down, also those without an excuse. If you then say "only those with an excuse", the others are gone again.
e A condition for the right table belongs behind ON, not into WHERE. And count a column of the right table: «COUNT(o.order_id)» does not count the empty ones.
l Show the name and count the orders that were found. | Begin with all customers. | Put only their refunds next to them. Everybody else stays, with NULL. | One pile for each customer. | Sort by name.
o «COUNT(*)» also counts the empty row. People without a refund would get a 1 and not a 0.

=== x-int
i Three children share two apples. If you only count whole apples, each gets 0.
e A whole number divided by a whole number stays whole in SQL: 5 / 40 is 0. With «100.0» there is a decimal number in it, and everything is worked out exactly.
l The number of refunds times 100.0, divided by all orders, rounded to one place. | From the table orders.
o Multiplying after dividing: «SUM(...) / COUNT(*) * 100.0». By then the 0 is already there.

=== x-late
i Three notes say: "Take the number on the board." When you read them later, the board shows 3. So all three take the 3.
e A function looks up k only when it is called, and by then the loop is over. With «k=k» each function gets its own copy of the number right away.
l No input. | Three small functions. Each one keeps its own k.
o Testing the functions inside the loop. There it looks right, because k still has the right value.

=== x-causal
i In a test you may read what you have written so far, but not the next line. If you can see the solution, you learn nothing.
e The words that come later lie above the diagonal of the table. «np.triu(..., k=1)» marks exactly these. They get minus infinity, and after the softmax that is 0.
l Get NumPy. | A square table of scores goes in. | How many words? | Everything right of the diagonal becomes minus infinity. | Take away the largest of each row and apply e to the power of. | Divide each row by its sum.
o Forgetting «k=1». Then the diagonal is covered too, and a word may not even look at itself.

=== b-default
i A guest book lies at the door. The first guest writes something in. The next guest gets the same book, with the old entry in it.
e The list in the brackets of «def» is made only once, when Python reads the function. All calls share it. So take None and make a new list inside.
l A tag goes in, and a list if you like. | No list given? Then a brand new one. | Write the tag into it. | Give the list back.
o Only testing with one call. The mistake shows at the second one.
t [add_tag("a"), add_tag("b")][1]

=== b-leak
i You want to guess today's sales. If today's sales are in the average already, you have written the answer on your hand.
e First move the column down by one day, then take the average of three. So the window ends yesterday.
l Get pandas. | A table goes in. | Sort by day and make a copy. | Move by one day, then take the average of three days. | The table with the new column.
o A model that is far too good. That is not luck, but almost always a sign that something from the future is inside.

=== b-ratio
i A big shop earns 100 of 1,000. A kiosk earns 9 of 10. The average of 10 and 90 percent is 50 percent. But together it is only 109 of 1,010.
e First add up all profits and all sales. Then divide once. So the big shop counts more, as it should.
l The shops go in as (sales, profit). | All profits divided by all sales, rounded to three places.
o Averages of shares treat a kiosk and a big shop alike.

=== b-split
i Siblings look alike. If one of them is in the training and the other in the test, the model only has to remember the family.
e Do not shuffle the rows, but the people. Choose a third of the people for the test. All rows of a person go to the same side.
l The tool for chance. | The rows go in, and a seed. | A list of all patients, each one once. | Shuffle the patients. | The first third goes into the test. | Rows of the others for training, rows of these for the test.
o Splitting row by row with several rows for each person. The score looks good and falls apart in real life.

=== s-fanout
i A receipt with two articles lies there twice, once for each article. If you add up the receipts, you count its money twice.
e Do not join the articles to the orders. Only ask a question: is this order on the list of orders with Tech? A question makes no new rows.
l Add up the amounts. | From the orders. | Only paid ones. | And only those whose number is on this list: | the order numbers | of all articles, | with their product next to them, | if it is a Tech product.
o Writing «SUM(DISTINCT amount)». Two different orders with the same amount would then count only once.
`);
