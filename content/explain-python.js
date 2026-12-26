/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== k-parking
i You come back to your car 61 minutes later. The first hour was a present, but the second one has begun, so you pay for all of it.
e Three small steps: take off the free hour, round up to full hours, and stop at 12. Python only rounds down with «//». The trick with two minus signs turns that into rounding up.
l The minutes go in. | What is left after the free hour? Never less than 0. | How many hours have begun? This rounds up. | Two euros for each, but at most 12.
o Using «//» alone. It rounds down, and 61 minutes would be free.

=== k-seats
i People fill a cinema from the front. After ten people a row is full, and the next one sits in the row behind it.
e Divide by 10: how many full rows are in front of you, and how far into your row do you sit? Because people count from 1 and dividing works from 0, take 1 off first and add it again at the end.
l The number of the seat goes in. | Full rows before it, and the place inside the row, both counted from 0. | Letter for the row, then the place counted from 1.
o Forgetting the «- 1». Then seat 10 would already lie in row B.

=== k-plants
i You walk past your plants with a note. For each one you compare two numbers: how long has it waited, and how long can it wait?
e Both dictionaries have the same names as keys. So one name opens both. Keep the name if the waiting time has reached its limit.
l Two dictionaries go in. | Take each plant, compare both numbers, keep the thirsty ones and sort the names.
o Writing «>» for «>=». "At least that long" means that the exact day counts too.

=== k-stairs
i You sit in a lift and count each floor that goes by, up or down.
e At each stop you need only two numbers: where am I, and where am I going? The distance is the difference without its sign. Then the new floor is where you are.
l The stops go in. | We are at 0 and have moved 0 floors. | Go from stop to stop. | Add the distance, no matter if up or down. | Now we are here. | All floors together.
o Forgetting «abs». Then going down takes away what going up has added.

=== k-emoji
i On a shopping page a cake has 3.6 points. Nobody draws 3.6 stars. You draw four full ones and one empty one.
e First make a whole number. Then repeat the full star that often, and fill up to five with empty ones.
l The rating goes in. | Add a half and cut off the rest. That is rounding. | So many full stars, and empty ones for the rest.
o Using «round(2.5)». Python rounds halves to the even number, and that is 2.

=== k-tip
i Three friends in a restaurant. The bill is 100 euros, the tip is 10 percent. If each one rounds down, a cent is missing on the table.
e 10 percent more means 110 of 100. So multiply by 110 and divide by 100. Then divide by the number of people and round up.
l The tool for rounding up. | The bill, the people and the tip go in. | Bill with the tip, shared out, rounded up to full cents.
o Rounding down. Three times 3,666 is 10,998, and that is two cents too little.

=== k-mask
i On a receipt your card number is printed with stars. Only the last four digits can be seen.
e Know beforehand how many digits there are. Then count down with each digit. As soon as only four are left, you may show them.
l The number goes in as text. | How many digits are there? | The new text. | Go sign by sign. | Is it a digit? | Among the last four? Then show it, if not, a star. | One digit less to come. | Is it a space? | Leave it as it is. | The hidden number.
o Cutting off the last four signs with «card[-4:]». With spaces in the wrong places this goes wrong.

=== k-playlist
i You sit on the bus and press Play. The songs come one after the other. When you have to get off, the song that is playing does not count.
e Think of your time as money. Each song costs its length. If you cannot pay for the next one, stop.
l Songs and time go in. | No song heard yet. | One song after the other. | Is there not enough time? | Then we have to get off. | Pay with time. | One more heard. | All songs heard to the end.
o Using «continue» and not «break». Then you jump over the long one and hear a later short one, but the order is fixed.

=== k-roman2
i You pay an amount with special coins, the largest first. There are also coins for 900, 400, 90, 40, 9 and 4. So you never need four equal ones.
e The special cases are no longer special if you put them into the list as coins of their own. Then it is just giving change.
l A number goes in. | All "coins" from large to small, with the special ones. | The answer. | Try each coin. | How often does it fit, and what is left? | Write its letters that often. | The Roman number.
o Leaving out the special coins. Then 4 becomes IIII.

=== k-poll
i You open the ballot box and make a mark for each name. At the end you do not only look at the highest number, but also if two people have it.
e Count, find the largest number, then collect everybody who has it. One name means a winner. Several mean a draw.
l The tool for counting. | The votes go in. | Votes for each name. | The highest number. | Everybody with this number. | Exactly one? Then this one. If not, a draw.
o Using «most_common(1)». It always gives a name, even in a draw.

=== k-password
i A form tells you: "too short". You make it longer. Then it says: "no digit". That is annoying. It is better to say everything at once.
e Ask each question on its own, with an if of its own. Whatever is missing goes on the list.
l The password goes in. | The list of problems, still empty. | Fewer than 8 signs? | Write it down. | Is there no digit at all? | Write it down. | Is there no capital letter? | Write it down. | Everything that is missing.
o Using «elif». Then only the first problem is reported.

=== k-sandwich
i You have 7 slices of bread and 9 slices of cheese. After three sandwiches the bread is gone. The cheese does not help you any more.
e For each ingredient work out how many sandwiches it is enough for. The smallest of these numbers is the answer. The scarcest thing sets the limit.
l Recipe and kitchen go in. | For each thing: what is there, divided by what one needs. Take the smallest.
o Writing «kitchen[x]». If something is missing completely, you get a KeyError and not a 0.

=== k-train
i The night train leaves at 22:40 and arrives at 01:10. On the clock the end looks earlier. But the hand has only gone past midnight.
e Work in minutes. A day has 1,440 of them. If the difference is below 0, the remainder of dividing by 1,440 puts it right by itself.
l Two times go in. | A helper: from text to minutes. | Cut at the colon. | Hours times 60, plus the minutes. | The difference, and past midnight it begins again.
o Forgetting midnight. Then the train takes -1,290 minutes.

=== k-menu
i You go down a menu with your finger. For each kind you keep one finger on the cheapest so far. Something cheaper comes? Then the finger moves.
e A dictionary holds the best one so far for each kind. Compare each new dish only with that one.
l The dishes go in. | The cheapest so far, for each kind. | Take one dish after the other. | Is it the first of its kind, or cheaper than the best? | Then it is the new best. | Only the names, without the prices.
o Writing «<=». Then the last one wins in a draw, not the first.

=== k-timer
i Someone counts down before a race. Between the numbers he waits. He does not shout all of them at the same time.
e «yield» is like calling out one number and then pausing. When the next one is wanted, it goes on exactly where it stopped.
l The start number goes in. | As long as we are above 0: | Call out the number, then wait. | One less. | After the last number comes the start.
o Using «print». Then the numbers appear on the screen, but nobody can go on working with them.
t list(countdown(3))

=== k-wallet
i You go to the market with 50 euros. You buy for 30. Something for 25 does not work any more. Something for 20 does.
e The object remembers its own numbers in «self». Before each purchase it asks: would I be above the limit? Only if not does it change anything.
l A new kind of thing: a purse. | When a new one is made: | remember the limit, | and that nothing is spent yet. | You want to spend something: | Would it be too much? | Then say no, and change nothing. | If not, write it down, | and say yes. | How much is left? | Limit minus spent.
o Adding first and checking afterwards. Then the amount is in there, although it was refused.
t [p := Purse(50), p.spend(30), p.spend(25), p.left()][3]

=== k-secret
i In an old film someone writes a harmless letter. Whoever reads only the first letter of each sentence finds the word HELP.
e Cut the text into sentences, clean each one, and take its first letter. After the last dot there is an empty piece. It has no first letter, so leave it out.
l A letter goes in. | Cut at the dots and remove spaces around the pieces. | First letters in capitals, without empty pieces.
o Forgetting the empty piece at the end. «""[0]» gives an IndexError.

=== k-thermo
i You tell a friend in Texas about your hot days. You leave out the cool ones, and you translate the numbers for him.
e One line has three parts: what to write (the changed number), where from (each temperature), and which ones (only above the limit).
l Temperatures and the limit go in. | For each temperature above the limit: change it and round it.
o Comparing the changed value with the limit. Then you compare Fahrenheit with Celsius.

=== k-inventory2
i Two people move in together and put their kitchens into one. Both had pens, only one had a cup.
e Go through all names of both shelves. For each one ask both sides. If one side does not know it, that counts as 0.
l Two dictionaries go in. | The new shelf. | All names from both. | Add up both numbers. Unknown means 0. | Without the things of which nothing is left.
o Writing «a.update(b)». That does not add. The number of b simply overwrites the one of a.

=== k-elevator
i "I am thinking of a number between 1 and 100." You say 50. "Higher." You say 75. "Lower." After seven tries at most you have it.
e Each answer throws away half of the numbers. You only need two borders, and one of them moves after each guess.
l The answer and both borders go in. | All guesses so far. | Go on until we return something. | The middle. | Write it down. | Is it right? | Then give all guesses. | Too low? | Then everything up to here falls away. | If not, it was too high: | Everything from here on falls away.
o Writing «low = g». With two numbers left the middle stays the same forever.

=== k-lines
i You write on a narrow note. If the next word does not fit any more, you begin a new line.
e Hold one line in your hand. For each word ask: does it fit? If yes, write it on. If not, lay the line aside and begin a new one with this word.
l Text and width go in. | Finished lines, and the line in our hand. | Word by word. | Would it be too long with this word? | Then the line is finished, | and the word begins the next one. | It still fits: | Write it on, with a space in between. | Do not forget the last line.
o Forgetting the space when you count. Then some lines are one sign too long.

=== k-family
i Grandma wants to know how big the family is. She asks each of her children: "How many are you, with your children?" She adds up the answers and herself.
e The function asks the same question for each child. It ends by itself with people who have no children, because there the sum is 0.
l The tree and a name go in. | One for this person, plus the answers of all children.
o Writing «tree[name]». Someone without children is not in the dictionary, and you get a KeyError.

=== k-typing
i A typing test. You wrote 300 signs in one minute. If five signs are a word, that is 60 words per minute.
e "Per minute" always means: divide by the minutes. So make minutes of the seconds first.
l Text and time go in. | Has no time passed? | Then there is no speed. | Words divided by minutes, rounded.
o Dividing by the seconds. Then you get words per second, sixty times too small.

=== k-undo
i You write on sticky notes and put them in a row. A mistake? Take off the last note. Reading means reading all notes from left to right.
e If you only kept the finished text, you would not know what to take back. So keep the single pieces in a list.
l A new kind of thing: a pad. | When a new one is made: | no notes yet. | Write something: | put it at the end. | Take it back: | Is there anything at all? | Then take off the last one. | Show everything: | all pieces as one text.
o Calling «pop()» without asking. On an empty list that gives an IndexError.
t [p := Pad(), p.write("hi "), p.write("yuo"), p.undo(), p.write("you"), p.show()][5]

=== k-pairs
i Three people meet. Ana shakes hands with Leo and Mei. Leo only with Mei, because Ana has done it already.
e Each person only greets those who stand behind him in the row. So nobody greets himself, and no pair comes twice.
l The names go in. | Each a with every b that stands behind it.
o Two full loops over all names. Then Ana shakes hands with herself, and each pair comes twice.

=== k-weekday
i You have a calendar for the whole year. In each month you put your finger on the 13th and look which day it is.
e The computer can make any date and ask it for its day of the week. Monday is 0, so Friday is 4.
l The tool for dates. | A year goes in. | All months whose 13th is a Friday.
o Comparing with 5. Counting begins at Monday = 0, so Friday is the number 4.

=== k-json
i Boxes inside boxes. The path is a treasure map: open "user", inside it "pets", then take the first one, then read "name".
e Go one step after the other. After each step «data» is the smaller box. If a step fails, there is no treasure.
l The box and the path go in. | One step after the other. | This may fail: | In a list the step is a number, in a dictionary a name. | Does this step not exist? | Then there is nothing. | What we have reached.
o Writing «except:» without names. Then you also swallow mistakes that you should see.

=== k-loan
i You owe 1,000 euros and pay 10 each month. But each month 10 come on top. So you pay forever and never get any further.
e First check if it can end at all. Then play it: 1 percent more, your payment off, count the month.
l Debt and payment go in. | Do you pay no more than what comes on top? | Then it never ends. | No month yet. | As long as you still owe something: | 1 percent comes on top, and your payment goes off. | One month more. | So many months.
o Forgetting the check at the beginning. Then the loop runs without an end.

=== p2-template
i A letter with empty lines: "Dear ____". You have a list of what belongs where, and you fill in one after the other.
e Every good prompt that you use again becomes such a letter. A gap that stays visible is better than an error in the night: you see at once what was missing.
l The text and any number of named values go in. | One pair after the other: | put the value where its gap is. | The finished text.
o Forgetting str(). A number cannot be put into a text just like that.

=== p2-fence
i The AI wrote you a friendly letter, and the one word you need is wrapped in gold paper. Unwrap it, throw the rest away.
e Ask a model to put its answer into tags, and a program can find it for sure. Cut at the opening tag, then cut each piece at the closing one.
l A text and the name of the tag go in. | Cut at the opening tag, the first piece does not count. | From each piece take what stands before the closing tag, neatly trimmed.
o Not leaving out the first piece. Then the greeting before the tag counts as an answer.

=== p2-budget
i One small table and too many papers. The important ones first. If a large one does not fit, perhaps a small one still does.
e This is what a program does before it asks a language model: the window has a size, and somebody has to choose.
l The notes and the free room go in. | Nothing chosen yet. | Important first, at equal importance the shorter: | does it still fit? | Then take it, | and there is less room. | What you took.
o Leaving the loop with break at the first one that is too large. The small ones after it never get their chance.

=== p2-abtest
i A new recipe. Twenty guests taste both. It is not enough to count the happy ones. You want to know who liked the old one better, and why.
e Two prompts with the same score can fail in different places. The list of lost cases is the first thing you read.
l The results of both go in. | Each place with both results. | How many each got right, | the places the new one repaired, | the places it broke.
o Comparing only the sums. 2 and 2 looks like no change, although one customer is now angry.

=== p2-careful
i You call an office. Busy. You call again. A strange answer. You call a third time. Then you put the phone down, or you will sit there until evening.
e Models and servers fail now and then. A check says if the answer is usable, and a limit protects your nerves and your money.
l The question, the check and the number of tries go in. | So many tries: | listen for trouble. | Ask. | If something breaks, | begin the next try. | Is the answer usable? | Then this is it. | No luck this time.
o Leaving out the limit. A broken service and a loop without end, and the bill in the morning is long.

=== g-percent
i A quarter of a large pizza is more than a quarter of a small one. So the second change is always taken from a new size.
e Do not add percents. Turn each one into a factor and multiply.
l Price and changes go in. | One change after the other. | Times one plus the rate. | Round at the end.
o Adding all percents first: 25 and -25 give 0, and the price would be 100.

=== g-fold
i You fold a sheet of paper again and again. Nobody believes how quickly it grows. You simply do it and count.
e «while» repeats as long as the paper is too thin. Each round doubles it and adds one to the counter.
l Thickness and goal go in. | Not folded yet. | Still too thin? | Fold: twice as thick. | Count it. | That many folds.
o Writing «<=». Then you fold once more, although the goal is reached.

=== g-solve2
i You throw a ball and ask: when is it 6 metres high? On the way up and on the way down, so twice. At the very top only once. And above that never.
e The number under the root decides. Below 0 there is no root. At 0 both answers are the same, and a set keeps only one.
l Three numbers go in. | The number under the root. | Below zero? | Then no answer. | Its root. | Both answers, doubles only once, sorted.
o Forgetting the brackets around (2 * a). «/ 2 * a» divides by 2 and multiplies by a.

=== g-outfits
i Four shirts and three trousers. For each shirt there are three possibilities. So you multiply.
e Start with 1, because multiplying by 1 changes nothing. Each drawer multiplies the number by its size.
l The drawers go in. | One way to begin with. | Open one drawer after the other. | Times the number of things in it. | All ways.
o Beginning with 0. Zero times anything stays zero.

=== g-atleast
i "Did it rain at least once this week?" You would have to list many cases. But "never" is one single case.
e «(1 - p)» is the chance that it does not happen. n times in a row: multiply. What is left is "at least once".
l Chance and number of tries. | Not even once. | Everything else.
o Calculating p · n. With 1/6 and 7 throws you would get more than 1.

=== g-shape
i Boxes in boxes. You open the first one and count what is in it. Then you open the first of these, and so on, until something lies there that is no box.
e The function calls itself for the first thing inside. Each layer puts its number in front.
l Anything goes in. | Is it no list? | Then there is nothing to count. | An empty list? | Its length is 0. | Own length, then the shape of the first thing inside.
o Writing «(len(x))» without the comma. That is only a number in brackets, not a tuple.

=== g-einsum
i Shopping lists and shops. Each row is a shopping list, each column a shop with its prices. Row times column is the bill for this list in this shop.
e «zip(*B)» turns the table, so that you can take the columns as easily as rows. Then every row meets every column.
l Two tables go in. | Do list and price list have the same length? | If not, there is no bill. | The columns of B. | Each row with each column: multiply in pairs and add.
o Multiplying place by place. That is another operation and gives other numbers.

=== g-triangle2
i You throw darts blindly at a square with a quarter circle in it. The larger the circle, the more hits. So the hits measure the area.
e The quarter circle has the area pi / 4. The share of hits comes near to it. Times 4 gives pi.
l The darts go in. | No darts? | Then there is nothing to say. | Count those inside the circle. | Share of hits times four.
o Dividing by the number of hits and not by all darts.

=== k-bits
i Share sweets between two children. Is one left over? That is the last switch. Then go on with the pile of one child.
e The rests come from right to left, so each new one is put in front.
l The number goes in. | Nothing written yet. | As long as something is left: | the rest stands in front of the others. | Go on with half. | If nothing was written, it was zero.
o Adding the new sign at the end. Then 13 becomes 1011, the number read backwards.

=== k-runs
i Dictating a pattern for knitting: "six red, two white, six red". Shorter than naming each stitch.
e groupby walks along and makes a new group each time the sign changes. You only count how many are in it.
l The tool that joins neighbours. | The text goes in. | Per run: the sign, and how many there are.
o Counting with a dictionary. Then "ABA" gives A twice, and nobody knows any more where they stood.

=== k-slots
i A form at the doctor's. The nurse looks from top to bottom and points at the first empty line.
e get does not crash if a name is missing. And "is None" keeps the 0, which is a real answer.
l The list and the box go in. | From top to bottom: | is nothing known here? | Then ask for exactly that. | All lines are filled.
o Writing «if not box.get(name)». Then 0 counts as empty, and the program asks for ever.

=== k-policy
i A doorman with a list. No entry on the list: you stay outside. A red entry: you stay outside, even with a green one beside it.
e You collect all rules that fit. The set of effects is enough to decide.
l The tool for the star. | Rules, action and place go in. | The effects of all rules that fit. | At least one yes and no no.
o Stopping at the first rule that fits. Then the result depends on the order of the rules.

=== k-bio
i Trains on a track. A locomotive starts a train, wagons are coupled to it, an empty place ends it.
e You remember whether a train is open. Only then may a wagon be coupled.
l Words and tags go in. | No names yet, none open. | Word and tag, side by side. | A locomotive? | A new name with its kind. | Now one is open. | A wagon, and a train is there? | Couple it to the last name. | Otherwise: | the track is empty. | Pairs that cannot be changed.
o Coupling a wagon although an O was in between. Then "Ana" and a name ten words later become one.

=== k-cover
i A black pen over a letter before you hang it on the wall. Names of rooms may stay, addresses may not.
e First the addresses, because they can hold numbers. Then long rows of digits. The pattern after the @ always takes a point together with signs behind it, so a full stop at the end stays.
l The tool for patterns. | The text goes in. | Each address becomes a note. | Each long number becomes a note, too.
o Trusting the pen alone. A pattern finds what looks as expected. "ana at shop dot com" walks past it.

=== p2-evens
i You go along a row of numbered lockers. You only open the even ones and write their number times itself on a list.
e A number is even if nothing is left when you divide by 2. That is what «n % 2 == 0» asks. Then «n * n» makes the square. All in one line: what to write, where from, and which ones.
l The numbers go in. | Write n times n, for each n in the list, but only if n is even.
o Writing «n % 2» alone. That is 1 for odd numbers, and 1 counts as True. You would get exactly the wrong ones.

=== p2-swap
i A list says who sits at which table. Now you want it the other way around: for each table, who sits there? Several people may sit at one table.
e Go through all pairs. Use the old value as the new key. Because there can be several keys for one value, put them into a list.
l A dictionary goes in. | The new one, still empty. | Take each pair of key and value. | Is there no list for v yet? Then begin one. Put k into it. | The turned dictionary.
o Writing «out[v] = k». The second person at a table would push the first one out.

=== p2-common
i You and a friend each write down what you like. Now you look for the things that are on both sheets.
e Turn both lists into sets. The sign «&» keeps only what is in both. Then sort, because a set has no order.
l Two lists go in. | Both as sets, keep what they share, and sort it.
o Forgetting «sorted». A set comes out in any order, sometimes like this, sometimes like that.

=== p2-caesar
i Two rings with the alphabet, one inside the other. You turn the inner ring by three places. Then an "a" stands next to a "d". After z it goes on with a.
e Each letter has a number. Make "a" to 0 and "z" to 25. Add k. The remainder of dividing by 26 lets it begin again after z. Then turn it back into a letter.
l A text and the number of places go in. | The secret text, still empty. | Take each sign. | Is it a letter from a to z? | Where does its alphabet begin, small or capital? | Letter to number, move, start again after z, back to a letter. | Put the sign behind the others. | The secret text.
o Forgetting «% 26». Then "x" moved by 3 becomes "{".

=== p2-clock
i 3,725 coins of one second. You change 60 of them into one minute coin, and 60 minute coins into one hour coin. What cannot be changed stays.
e «divmod(a, b)» gives two answers at once: how often does it fit, and what is left over? Do it twice: seconds to minutes, minutes to hours.
l The seconds go in. | How many full minutes, and how many seconds are left? | How many full hours, and how many minutes are left? | Put it together. «02d» means: always two digits.
o Forgetting «:02d». Then you get "1:2:5" and not "1:02:05".

=== p2-digits
i You break a number into its digits and add them up. If the result still has two digits, you do it again, like folding a paper smaller and smaller.
e As long as the number is above 9 it has more than one digit. Then add its digits. «str(n)» lets you go through the digits one by one.
l A number goes in. | Does it still have more than one digit? | Turn it into text, take each digit as a number, and add them up. | Only one digit is left.
o Using «if» and not «while». 9875 becomes 29, and 29 is not finished yet.

=== p2-rows
i A pyramid of cups. On each cup stands the sum of the two cups above it. On the edges there is always a 1.
e To build the next row you only need the last one. Lay it next to itself, moved by one, and add the neighbours. Put a 1 on both sides.
l How many rows? | The first row is [1]. For 0 rows there is nothing. | As long as rows are missing: | Look at the last row. | A 1, then the sums of all neighbours, then a 1. | All rows.
o Forgetting the case n = 0. Then there would still be one row.

=== p2-group
i You sort laundry into baskets. The rule may be colour or size or owner. Whatever the rule says decides about the basket.
e «key» is a function, so it is the rule. Ask it for each item, and put the item into the basket with that name. «defaultdict(list)» puts a new basket there when it is missing.
l A dictionary that makes new lists by itself. | The items and the rule go in. | The baskets. | Take one item after the other. | Ask the rule and put the item into that basket. | An ordinary dictionary of it.
o Writing «key» without brackets. «key(x)» asks the rule, «key» is only the rule itself.

=== p2-countdown
i Someone reads out numbers. After each one you say the average so far. You do not wait until the end.
e Remember only the sum and how many there were. «yield» hands out one value and then waits until the next one is wanted.
l The numbers go in. | The sum so far. | n counts from 1, x is the number. | Add it to the sum. | Hand out the average so far, then wait.
o Using «return» and not «yield». Then the function ends after the first number.

=== p2-retry
i You call a friend. Engaged. You try again, three times at most. If the last time fails too, you say: "I could not reach him."
e A decorator wraps a function like paper around a present. The new function tries the old one in a loop. Did it work? Then it returns at once. Was it the last try? Then the error comes through.
l A tool for good wrappers. | How many tries? | This gets the function that is to be wrapped. | Keep the name of the old function. | The new function takes everything the old one takes. | Try up to «times» times. | Careful, this may fail: | Call the real function. Did it work? Then we are done. | It failed. | Was it the last try? | Then let the error through. | Hand out the new function. | And the wrapper.
o Swallowing the last error. Then you get None and never learn that something went wrong.
t [n := [0], again(3)(lambda: (n.__setitem__(0, n[0] + 1), 1 / (n[0] - 1))[1])()][1]

=== p2-inventory
i A small store room with a list on the door. If something comes in, you add it. If something goes out, you first check if there is enough.
e The object remembers a dictionary: name to number. «stock» asks for it and says 0 for unknown things. The other two use «stock», so the 0 is only written in one place.
l A new kind of thing: a store. | When a new one is made: | the shelves are empty. | Something comes in: | the old number plus the new one. | Something goes out: | Do they want more than there is? | Then say no, loudly. | If not, take it off. | How many are there? | The number, or 0 if we do not know the thing.
o Taking off first and checking afterwards. Then the stock is wrong when the error comes.
t [s := Store(), s.add("pen", 5), s.take("pen", 2), s.stock("pen")][3]

=== p2-daterange
i You go through a calendar with a pencil and make a mark on each day from Monday to Friday.
e «weekday()» gives 0 for Monday up to 6 for Sunday. So smaller than 5 means a working day. True counts as 1, so you can simply add up.
l The tools for days. | Two texts with dates go in. | Turn the texts into real dates. | For each day from a to b: is it before Saturday? Count the yes answers.
o Forgetting the «+ 1». Then the last day is not counted.

=== p2-dictdiff
i Two photos of the same room, yesterday and today. What is new? What is gone? What stands in the same place but looks different?
e Keys can be used like sets. New minus old is what was added. Old minus new is what was removed. In both, but with another value: changed.
l The old and the new dictionary go in. | Three lists: only in the new one, only in the old one, and in both with a different value.
o Comparing only the values. A key that is missing on one side would then give an error.

=== p2-hanoi
i Three plates and a tower of discs. To move the largest disc, all the smaller ones must be out of the way first. So put them on the middle plate, move the large one, then put them on top again.
e The function solves the large task with two smaller ones of the same kind: n - 1 discs out of the way, one move, n - 1 discs back on top. For 0 discs there is nothing to do.
l How many discs, from where, over where, to where? | The small ones aside, the large one across, the small ones on top. No discs, no moves.
o Mixing up the plates. In the first step the goal is B, so B and C change places.
t towers(2)

=== p2-words
i A sign on a door has room for ten letters. If the name is longer, you cut it and write three dots.
e The three dots need room too. So cut at n - 3 and put the dots behind it. Is it short enough? Then leave it alone.
l A text and the room for it go in. | Does it fit? Then leave it. If not, cut it three signs earlier and add the dots.
o Cutting at n and adding the dots then. The result has three signs too many.

=== p2-spell
i You typed a word wrongly. For each word in the dictionary you ask: how many letters would I have to change? The one with the fewest changes was probably meant.
e The helper «far» counts the changes between two words. Then «min» picks the word with the smallest number.
l The word and the dictionary go in. | The helper: how far are two words apart? | The first row: 0, 1, 2, ... letters to add. | Go through the letters of the first word. | The new row begins with i: remove i letters. | Go through the letters of the second word. | The cheapest way: remove one, add one, or replace one. | The new row becomes the old one. | The last number is the distance. | The word with the smallest distance.
o Only counting letters that are different in the same place. If one letter is missing, everything behind it moves, and all looks wrong.

=== p-fizz
i Children stand in a circle and count. At each number that you can divide by 3, one says "Fizz". At 5, one says "Buzz". At 15 both shout.
e A text times True stays, a text times False is empty. So "Fizz" and "Buzz" are put together by themselves. If nothing comes out, «or i» takes the number.
l How far do we count? | "Fizz" if 3 fits, "Buzz" if 5 fits, both together if both fit, and the number if nothing fits.
o With if and elif: checking 3 first. Then 15 only says "Fizz". The case for both must come first.

=== p-palin
i You write a word on a strip of paper, turn it around and lay it under the first one. Is it the same?
e First throw out everything that disturbs: spaces, dots, capital letters. Then compare with the list turned around. «[::-1]» means from back to front.
l A text goes in. | Keep only letters and digits, all in small letters. | Is it the same as backwards?
o Forgetting to clean. "Level" with a capital L would not be equal to "leveL".

=== p-change
i At the cash desk you give change. First as many large coins as possible, then smaller ones, until nothing is left.
e «divmod(cents, coin)» says how often the coin fits and what is left. Go on with the rest and the next smaller coin.
l The amount goes in. | No coins yet. | From the largest coin to the smallest. | How often does it fit, and what is left? | Did it fit at all? | Then write it down. | The coins.
o Forgetting to go on with the rest. Then each coin pays the full amount again.

=== p-title
i You tidy a name tag: spaces in the wrong places, letters large and small by chance.
e «split()» without anything in the brackets cuts at all spaces, no matter how many. Then make each piece neat and put it together with exactly one space.
l A messy name goes in. | Cut, make each piece neat, and join with one space.
o Using «split(" ")» with a space in the brackets. Then each double space makes an empty piece.

=== p-flat
i A box with things and smaller boxes inside. You unpack. If you find a box, you unpack that one in the same way, until only things lie there.
e For each item ask: is it a list? Then the function calls itself for it. If not, put the item down.
l A list goes in. | The things we found. | Take each item. | Is it a list itself? | Then unpack it in the same way and add everything from it. | If not: | Put the item down. | One flat list.
o Using «append» for the unpacked list. Then the list lies in the list again. «extend» adds the single items.

=== p-anagram
i Each word gets a name tag with its letters in order. "tea", "eat" and "ate" all get the tag "aet". Words with the same tag go into the same basket.
e Sorting the letters gives the same text for all anagrams. That is the key in a dictionary. The value is the list of words.
l The words go in. | The baskets. | Take each word. | Sorted letters are the tag. Put the word into the basket with this tag. | All baskets in the order in which they came.
o Forgetting «"".join». «sorted» gives a list, and a list may not be the key of a dictionary.

=== p-brackets
i Boxes inside boxes. The one you opened last must be closed first. If you find a lid that does not fit, something is wrong.
e Put each opening bracket on a pile. For a closing one take the top one off and look if it is the right partner. At the end the pile must be empty.
l A text goes in. | Which one belongs to which, and an empty pile. | Take each sign. | Is it an opening one? | Put it on the pile. | Is it a closing one? | Is the pile empty, or does the top one not fit? | Then it is wrong. | It is right if nothing is left open.
o Returning True at the end. For "((" nothing was wrong, but nothing was closed either.

=== p-bsearch
i You look for a name in a phone book. Open it in the middle. Too early? Throw the front half away. After 20 times opening you have searched a million names.
e Because the list is sorted, one look at the middle rules out half of it. Move the left or the right border and look at the new middle.
l The sorted list and the wanted number go in. | The left and the right border. | As long as something is left between them: | The middle. | Is it there? | Then give its place. | Is the middle too small? | Then go on to the right of it. | If not: | Go on to the left of it. | It is not in the list.
o Writing «lo < hi». Then the last single item is never looked at.

=== p-merge2
i Two queues of children, both sorted by size. You always call the smaller one of the two at the front. So one sorted queue comes out.
e One finger on the front of each list. Take the smaller one and move only that finger. When one list is empty, the rest of the other one follows.
l Two sorted lists go in. | The answer, and a finger on each front. | As long as both have something: | Which one is smaller? | Take it from a, and move the finger in a. | If not: | Take it from b, and move the finger in b. | Add what is left.
o Forgetting the rest at the end. As soon as one list is empty, the numbers of the other one would be missing.

=== p-window
i You pull a window over a text. If a letter comes twice, push the left edge just behind its first place.
e Remember for each letter where you saw it last. If it comes again, the window begins behind that place. The width of the window is the length you look for.
l A text goes in. | The last place of each letter, the left edge, and the best length. | Go through the letters with their place. | Do we know this letter? | Then the left edge jumps behind its last place, but never backwards. | Remember the new place. | Is the window wider than the best one? | The longest one.
o Leaving out «max» for the left edge. For "abba" the edge would jump backwards at the last a.

=== p-primes
i Write down all numbers. Cross out every second one after 2, every third one after 3, and so on. What is never crossed out is a prime.
e You do not check each number. You cross out multiples. It is enough to go up to the root of n, because every larger product has a smaller partner.
l How far? | Is it smaller than 2? | Then there is no prime. | A row of ones: at first all count as primes. | 0 and 1 are not. | Begin at 2. | As long as i times i still fits: | Is i still a prime? | Then cross out all its multiples at once. | On to the next number. | All that were never crossed out.
o Beginning to cross out at i itself. Then the prime crosses out itself. Begin at i times i.

=== p-log
i A form with fields: here the date, there the level, then the part. The pattern lies over the line like a stencil. If it fits, you can read the fields.
e A regular expression describes the shape of the line. «(?P<date>...)» gives a piece a name. «fullmatch» wants the whole line to fit.
l The tool for patterns. | A line goes in. | Lay the pattern over it, with names for four pieces. | Does it fit? Then the pieces as a dictionary. If not, None.
o Using «search» instead of «fullmatch». Then a line with rubbish in front would fit too.

=== p-csv
i A list of cash receipts. You add up for each person. If there is something illegible where the number should be, you leave the line out.
e Let the «csv» tool do the cutting, because it understands quotes. Then turn the amount into a number, and add it for the right person.
l Tools for CSV and for text that acts like a file. | The text goes in. | The totals. | Take each row as a dictionary. | Careful, this may fail: | Make a number out of the amount. | Was it not a number? | Then leave this row out. | Add it to the person's total. Not there yet? Begin with 0. | All totals.
o Cutting with «split(",")». A name such as "Lee, Ana" in quotes would then fall into two pieces.

=== p-batches
i Eggs roll along a belt. Whenever six lie in the box, you close it and hand it over. What is left at the end goes into a last, smaller box.
e Collect in a list. Is it full? Hand it out with «yield» and begin a new one. Do not forget the rest. Because you never wait for the end, it also works with an endless belt.
l The things and the size of the box go in. | An empty box. | Take one thing after the other. | Put it into the box. | Is the box full? | Hand it over. | Take a new box. | Is something left over at the end? | Hand over the last one too.
o Emptying the box with «b.clear()». The box you handed out is the same list and gets empty too. So make a new one.

=== p-memo
i You ask a clever friend for 17 times 23. He works it out. Ask again, and he answers at once, because he wrote it on a note.
e The wrapper has a dictionary: question to answer. If the question is new, ask the real function and write the answer down. If not, read it from the note.
l The function to be wrapped goes in. | The notes, still empty. | The new function takes everything in the brackets. | Is this question new? | Then ask the real function and write the answer down. | Give the answer from the note. | Hand out the new function.
o Putting «seen = {}» into the inner function. Then the notes are thrown away after each call.
t [f := remember(lambda a, b: a + b), f(1, 2), f(1, 2)][2]

=== p-account
i A money box with a notebook. Before you take something out, you check. Only when all is fine do you take the money and write it down.
e Check first, change afterwards. If something is wrong, «raise» stops at once, and nothing has changed. That is the most important rule here.
l A new kind of thing: an account. | When a new one is made: | remember the money at the start, | and begin an empty notebook. | Money comes in: | Is it zero or less? | Then stop with an error. | Add it. | Write it down. | Money goes out: | Is it zero or less? | Then stop with an error. | Is it more than there is? | Then stop with an error. | Take it off. | Write it down with a minus.
o Changing the balance first and checking afterwards. Then the account is wrong, although there was an error.
t [a := Account(10), a.deposit(5), a.withdraw(12), a.balance][3]

=== p-vector
i You walk 1 step east and 2 north, then 2 east and 2 north. Together that is 3 east and 4 north. You want to be able to write that simply as a + b.
e Python asks for special names: for «a + b» it calls «__add__», for «a * 3» it calls «__mul__». If you write these functions, your own things work like numbers.
l A new kind of thing: an arrow. | When a new one is made: | remember both parts. | For a + b: | a new arrow with both sums. | For a * 3: | a new arrow, each part times the number. | For abs(a): | the length, with Pythagoras. | For a == b: | the other one must be an arrow too, with the same parts. | For showing it: | a text like the way you make it.
o Changing «self.x» in «__add__». Then a + b would change a itself. Always give back a new arrow.
t abs(Vec(1, 2) + Vec(2, 2))

=== p-lru
i A desk with room for three books. Whatever you use goes to the front. If a fourth one comes, the one at the very back has to go.
e A dictionary remembers the order in which things came in. If you take a key out and put it in again, it is the newest. The first one is then the one that was not used for the longest time.
l A new kind of thing: a small memory. | When a new one is made: | how much fits in, and an empty dictionary. | Look something up: | Is it not there? | Then None. | Take it out and put it in again. So it is the newest. | Give the value. | Put something in: | Is it there already? Take the old one out. | Put it in as the newest. | Is it too full? | Throw out the first one. It was not used for the longest time.
o Not renewing the place in «get». Then something you use all the time gets thrown out.
t [c := Cache(2), c.put("a", 1), c.put("b", 2), c.get("a"), c.put("c", 3), c.d][5]

=== p-islands
i You fly over a map. When you find land you have not seen, you count one island. Then you walk over the whole island and mark each field, so you do not count it again.
e Go through all fields. New land? Plus one. Then a pile of fields to visit: take one, mark it, put its four neighbours on the pile. Until the pile is empty.
l The map goes in. | Marked fields, and the number of islands. | Go through the rows. | And the columns. | Is it water, or marked already? | Then go on. | New land! One more island. | Begin to walk here. | As long as there are fields to visit: | Take one. | Marked, outside of the map, or water? | Then leave it. | Mark it. | Put its four neighbours on the pile. | The number of islands.
o Counting each land field. Only the first field of an island counts. All others get marked.

=== p-maze
i You pour water into the entrance. It spreads by one step at a time in all directions. When it reaches the exit, you know the shortest way.
e Use a queue. Whoever came first is first. So you look at all places one step away, then two steps, and so on. The first time you reach the exit is the shortest way.
l A queue where you can take from the front quickly. | The maze goes in. | Look for S and E and remember their places. | The queue begins with the start and 0 steps. | As long as someone is in the queue: | Take the first one: its place and its steps. | Is it the exit? | Then this is the shortest way. | Look at the four neighbours. | Inside, not a wall, and new? | Mark it. | Put it at the end of the queue with one step more. | The queue is empty. There is no way out.
o Taking from the end of the queue («pop»). Then you run far into one corridor, and the first way is not the shortest.

=== p-stairs
i You stand on step 5. Your last move came from step 4 or from step 3. So the number of ways to step 5 is the ways to 4 plus the ways to 3.
e You need only the last two numbers. Each new one is their sum. That is quick, even for 90 steps.
l How many steps? | One way for the first two cases. | Go on step by step. | The new number is the sum of the last two. | The last number.
o Writing it with two calls of itself. That works out the same things billions of times and takes forever for n = 90.

=== p-coins
i You want to pay 6 with coins of 1, 3 and 4. If you grab the largest first, you need three coins: 4, 1, 1. But 3 and 3 are only two.
e Work out the best answer for 1, then for 2, then 3, up to the target. For each amount try each coin as the last one: one coin more than the best answer for the rest.
l The coins and the amount go in. | For 0 you need 0 coins. For everything else we know nothing yet. | Go through all amounts. | Try each coin. | Does it fit? | Is it better with this coin as the last one? | The answer, or -1 if it does not work out.
o Always taking the largest coin first. That only works for some kinds of coins.

=== p-edit
i You turn one word into another with a pencil and a rubber. Each letter that you add, rub out or replace costs 1. What is the cheapest way?
e A table. In each field stands the price for the beginnings of both words. The same letter costs nothing. If not, take the cheapest of the three neighbours and add 1.
l Two words go in. | From nothing to b: add 0, 1, 2, ... letters. | Go through the letters of a. | From a to nothing: remove i letters. | Go through the letters of b. | The same letter: no extra cost. If not: 1 plus the cheapest neighbour. | The new row becomes the old one. | The last field holds for both whole words.
o Forgetting the first column «[i]». Then removing letters at the beginning is free.

=== p-topo
i You get dressed. Socks before shoes, shirt before jacket. Take whatever needs nothing else before it. After that, something new is free.
e For each course remember what is still missing. Those with nothing missing are ready. Take one, cross it off everywhere, and see what becomes ready.
l The heap gives the first one in the alphabet. | Who needs what goes in. | All courses that appear anywhere. | What is still missing for each one? | Those that need nothing are ready. | Make a heap of them. | The order. | As long as one is ready: | Take the first in the alphabet. | Write it down. | Go through all courses. | Was it waiting for n? | Then cross n off. | Is nothing missing any more? | Then it is ready too. | Did all get their turn? If not, there is a circle.
o Not looking for a circle. If A needs B and B needs A, nobody ever gets ready.

=== c-wordcount
i You count birds in the garden and make tally marks: one line for each kind. At the end you sort by the number of marks.
e A dictionary holds the marks. «counts.get(w, 0)» asks for the marks so far and says 0 if there are none yet.
l A text and k go in. | No marks yet. | All in small letters, cut at the spaces, word by word. | One mark more for this word. | Most first, in a draw by the alphabet, and only the first k.
o Writing «counts[w] += 1». For a new word there is no entry, and you get a KeyError.

=== c-twosum
i You have 9 euros and look for two things that cost exactly 9 together. You see something for 7 and ask: have I already seen something for 2?
e For each number work out its partner: target minus n. Look in your memory if it has been there. If not, remember this number with its place.
l The numbers and the target go in. | The memory: number to place. | Go through the numbers with their place. | Has the partner been there before? | Then give both places. | If not, remember this number. | No pair found.
o Writing the number into the memory first and asking afterwards. Then 5 would find itself as a partner for the target 10.
`);
