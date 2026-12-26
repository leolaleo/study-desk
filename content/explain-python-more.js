/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== t-greet
i A parcel needs a label. The name should be easy to read, so it is written in capitals.
e An f-string is a text with holes. In the curly brackets you may calculate, for instance «name.upper()».
l Name and city go in. | The text with two filled holes comes back.
o Writing name.upper without the brackets. Then you put in the tool itself and not what it makes.

=== t-tip
i In a restaurant you want to pay a whole number. 36.30 becomes 37.
e First the total with the tip, then up. Computers sometimes make 46.00000001 out of 46, so one rounds a little before.
l The tool for rounding up. | Bill and tip go in. | The bill plus its share. | Up to the next whole dollar.
o Leaving out round. Then 46.000000000000007 becomes 47.

=== t-odd
i You look for number 7. Is it on the left or on the right?
e Every whole number leaves the rest 0 or 1 when you divide by 2. A 1 counts as “yes, it is true”.
l The house number goes in. | Rest 1 means left, rest 0 means right.
o Writing n / 2 instead of n % 2. 7 / 2 is 3.5, and that is always “true”.

=== t-minutes
i “1:30” is a text. To compare lengths you need one number.
e Cut, turn into numbers, calculate. An hour is 60 minutes.
l The text goes in. | Before and after the colon. | Hours times 60, plus the minutes.
o Forgetting int. "1" * 60 gives a text with sixty ones.

=== t-between
i The kitchen opens at 12 and closes at 14 o'clock.
e A comparison is a question. Its answer, True or False, can be handed back at once.
l The hour goes in. | Is it at least 12 and below 14?
o Writing if ... return True else return False. It works, but it says the same thing twice.

=== t-initials
i In the office every cup has initials on it.
e One word after the other: first letter, make it large, a point behind it. Then glue everything together.
l The name goes in. | For each word: first letter, capital, point. All glued together.
o Using split(" "). With two spaces it gives an empty word, and an empty word has no first letter.

=== t-swap
i Two people in a queue change places, the first and the last.
e Python works out the right side completely before it stores anything. That is why no helping hand is needed.
l The list goes in. | Work on a copy. | Only if there are two ends: | both at once change places. | The new list comes back.
o Two lines instead of one: r[0] = r[-1], then r[-1] = r[0]. The old first value is already gone.

=== t-clamp
i A knob goes from 0 to 100. Whoever turns further stays at the end.
e min cuts off at the top, max lifts up at the bottom.
l The value and the two ends go in. | First not above high, then not below low.
o Mixing up min and max. min(low, ...) would always give the lowest value.

=== t-every
i You water on day 1, then every third day. Which days are that this month?
e range(start, stop, step) does exactly this. The stop is left out, so one adds 1.
l The number of days and the step go in. | From 1 to n, in steps.
o Writing range(1, n, step). Then day n is missing.

=== t-rows
i A chess board: no two neighbours have the same colour.
e Row plus column changes from even to odd with every step. That decides the colour.
l The size goes in. | For each row: one text, where row plus column picks the sign.
o Looking only at the column. Then you get stripes instead of a board.

=== t-while-half
i A letter has to fit into a small envelope. You fold and look, fold and look.
e You do not know beforehand how often. That is what «while» is for: as long as it is too large, go on.
l Length and limit go in. | Nothing folded yet. | As long as it is too long: | fold in half, | count it. | How often it was.
o Writing > instead of >=. With exactly 1 centimetre the task says “shorter than”, so you must fold once more.

=== t-none
i Three friends say how many cups they drank: 4, “do not know”, 0. The mean of the known ones is 2.
e “Unknown” and “zero” are different. Leave out the unknown ones, but keep the zero.
l The values go in. | Only the known ones. | Their mean, or None if there are none.
o Writing if v. Then the 0 is thrown out as well.

=== t-first-dup
i At the door somebody gives a name that is already on your list.
e Go through the names and keep a list of those you know. As soon as one is on it, stop.
l The names go in. | Nobody seen yet. | One after the other. | Seen before? | That is the answer. | Otherwise remember it. | Nobody came twice.
o Remembering before asking. Then every name has “already been there”.

=== t-menu
i You ask for cake. It is not on the list. The till should not break down because of it.
e «get» looks up a name and takes your spare value if there is nothing.
l Price list and dish go in. | Look it up, otherwise 0.
o Using menu[dish]. A missing name then stops the program with a KeyError.

=== t-longest
i Which word needs the most room on the sign?
e «max» normally compares by the alphabet. With key=len it compares lengths.
l The text goes in. | The word with the greatest length, or an empty text.
o Leaving out key=len. Then “zoo” wins against “elephant”, because z comes later.

=== t-merge-stock
i Two small shops move together. How many cups are there now?
e Take the first list as it is, then add everything from the second. What is new begins at 0.
l Both stocks go in. | A copy of the first. | Each thing of the second: | what is there, plus the new ones. | The common stock.
o r = a without a copy. Then the first shop's list is changed too.

=== t-invert
i The list says for each person the team. You want for each team the people.
e Turn it round. Several people can have the same team, so a list lies under each team.
l The people go in. | An empty box. | Each person with their team: | open the drawer of this team and put the name in. | All drawers.
o r[team] = name. Each new person then pushes the one before out.

=== t-csv
i A small file from the till. How much money is in the column “eur”?
e Let the csv tool do the cutting. It knows that a comma inside quotation marks does not separate anything.
l The tool for CSV. | Text and name of the column go in. | Each row as a dictionary. | Turn the text into numbers and add up.
o Cutting by hand with split(","). “cup, red” then becomes two columns.

=== t-wrap
i Long numbers are easier to read in small groups.
e Cut pieces of n signs. A slice may reach beyond the end, it simply gets shorter.
l Text and size go in. | Pieces from 0, n, 2n ..., with a space between.
o Going in steps of 1. Then the pieces overlap.

=== t-rle-back
i To save room somebody wrote “a3” instead of “aaa”. Now you want the long form again.
e Look for “one sign that is not a digit, then digits”. Each pair becomes a repeated sign.
l The tool for patterns. | The packed text goes in. | For each pair: the sign, as often as the number says.
o Taking only one digit. x12 then becomes one x and a lost 2.

=== t-chunks
i You deal cards: one for you, one for me, one for you.
e Each player gets every n-th card. The third number in a slice is the step.
l Cards and players go in. | Player i begins at place i and takes every n-th.
o cards[i:i+n] would give the first player the first n cards. That is not “in turn”.

=== t-flatdict
i Settings often lie in drawers inside drawers. For a table you need one flat list with long names.
e The function opens a drawer. If it finds another one, it calls itself and takes the way so far along.
l The dictionary and the way so far go in. | The flat one is empty. | Each pair: | another drawer? | Open it and take its things over. | An ordinary thing? | Store it under its full name. | The flat dictionary.
o Forgetting the way in front. Two drawers with a “name” inside would then overwrite each other.

=== t-parse-kv
i A program reads its settings when it starts. People write notes and empty lines into them.
e Look at one line at a time. Throw away what is not a setting, cut at the first “=”, and try whether it is a number.
l The text goes in. | No settings yet. | Line by line, | without spaces at the ends. | Nothing or a note? | Next line. | Name, sign, value. | Try | to make a number of it. | If that fails, | it stays text. | All settings.
o Cutting with split("="). A value that contains “=” then breaks into three pieces.

=== t-retrylog
i 10,000 rows from a file. Three cannot be read. You want to know which, instead of a crash.
e Put the try inside the loop, around one single row. So one bad row does not stop the others.
l The texts go in. | Two empty lists. | Place and text: | try | to make a number. | If it does not work, | note the place. | Both lists.
o Putting try around the whole loop. After the first bad row everything else is skipped.

=== t-topn
i A ranking list: most points first. With equal points the alphabet decides.
e Pairs are compared from left to right. So the first number decides, and only in a tie the name.
l Values and number go in. | Sort by value downwards, then by name, and cut off.
o Using reverse=True. Then the names are turned round as well.

=== t-window
i You look through a window onto a passing train and always see three wagons.
e Keep only the last n things. With a stream there is no way back, so one remembers a little.
l A row that forgets its oldest. | Things and size go in. | An empty window. | One thing after another | moves in. | Is the window full? | Hand out what is seen.
o Using items[i:i+n]. This does not work with a file or a stream.

=== t-timer
i You want to know how long a part takes, without writing start and stop every time.
e «with» runs something before and something after. What stands in «finally» happens even if it goes wrong in between.
l The exact clock. | The tool for with. | Makes a with out of the function. | A list for the times goes in. | Start. | Now | comes the part of the user. | Whatever happened: | note the time.
o Leaving out try and finally. After an error no time is noted.

=== t-memo
i How often is the expensive function really called? Put a counter in front of the door.
e The new function counts first and then calls the old one. From outside both look the same.
l Tools for functions. | The old function goes in. | Name and help text stay. | The new one accepts everything. | One more. | Do the real work. | At first nobody has called. | Hand out the new one.
o Forgetting return in the wrapper. Then the function suddenly always gives None.

=== t-stack2
i At the bakery you draw a number. The board above shows who is next.
e You do not have to store any people. Two numbers are enough: the last one given out and the last one called.
l A plan for the machine. | At the beginning: | nothing given out, nobody called. | Someone draws a number: | one more, | here it is. | The seller calls: | all served? | Then nobody. | Otherwise the next one | is called.
o Not checking whether somebody waits. The board then calls number 3, although only two people came.

=== t-temp-class
i One thermometer with two scales. If you move one, the other moves too.
e Store only one of the two. The other is worked out when somebody asks. So they can never contradict each other.
l A plan for a temperature. | Made with Celsius: | store it. | Read like a value: | Fahrenheit | is worked out from Celsius. | And when somebody sets it: | the new value goes in | and Celsius is changed.
o Storing both. After a change one of them is old.

=== t-eq
i Two letters go to “Main Street 1”. For the postman it is one house.
e Without help Python asks “is it the very same object?”. With __eq__ you say what “the same” means. Equal things need an equal fingerprint.
l A plan for a house. | Street and number go in: | together they are the key. | Are two the same? | If the other is a house with the same key. | The fingerprint | is that of the key.
o Writing only __eq__. Python then takes away the fingerprint, and a set complains.

=== t-dataclass
i A card for each book: title, pages, price. Nobody wants to write the boring part by hand.
e You only say which fields there are. Python writes making, comparing and printing.
l The tool. | It does the boring work. | A plan for a book. | The title is a text. | Pages are whole numbers. | The price is 10 if nobody says otherwise.
o A field without a starting value after one with. Python then says that the order is wrong.

=== t-enum
i A traffic light has exactly three states. A typing mistake such as “gren” should be impossible.
e An Enum is a fixed list of choices. With % one gets from the last back to the first.
l The tool for fixed choices. | The plan: | red is 1, | green is 2, | yellow is 3. | The present one goes in. | The next number, after 3 comes 1.
o value + 1 without %. After yellow there is no number 4.

=== t-date-next
i Your friend was born on 11 January. How often must you sleep until then?
e Look at the birthday of this year. If it is already over, take the one of next year. Then subtract.
l The tool for days. | Today and the birthday go in. | The birthday of this year. | Already over? | Then the one of next year. | The days in between.
o Writing <= instead of <. On the birthday itself you would then get 365.

=== t-weekend
i The parcel goes out on the next working day.
e Go one day on in any case. If you land on a weekend, go on.
l The tool for lengths of time. | The date goes in. | One day on. | Saturday or Sunday? | One more. | This one is a working day.
o Using if instead of while. From Friday you would land on Sunday.

=== t-money
i 10 dollars for three people. 3.33 each is 9.99. Who pays the missing cent?
e Everybody pays the whole part. What is left is handed out one cent at a time.
l Cents and people go in. | The share and what is left. | The first few pay one more. True counts as 1.
o Rounding 1000 / 3 for everybody. In the end a cent is missing.

=== t-path
i File names with spaces and brackets make trouble in many programs.
e Small letters first. Then every heap of odd signs becomes one single minus.
l Patterns. | Tools for file names. | The name goes in. | Small letters, ready to be taken apart. | Clean the name and hang the ending on again.
o Leaving out the +. Then two spaces become two minus signs.

=== t-json
i The answer of a web service is a box in a box in a box. You want one little thing from it.
e Go one step after the other. If a door is not there, say None instead of crashing.
l Data and path go in. | One name after the other. | Try: | a place in a list or a name in a dictionary. | Does it not exist? | Then None. | What we arrived at.
o Writing data["user"]["address"] without a net. One missing box and everything stops.

=== t-dedupe-order
i A shopping list on which “milk” stands three times. Once is enough, but do not mix up the order.
e A dictionary may hold each key only once and remembers in which order they came.
l The things go in. | As keys of a dictionary, then a list again.
o Taking set(). The things are then in some other order.

=== t-any-all
i The boat may only leave when all have put on their life jackets. And an empty boat stays here.
e «all» asks everybody. If there is nobody to ask, it says yes. So one has to check that extra.
l The team goes in. | Is there anybody, and are all ready?
o Forgetting the empty case. all([]) is True, and the empty boat drives off.

=== t-zipdict
i One row of a table, and above it the headings. Sometimes the last cells are empty.
e Walk through both lists side by side. The long version of zip fills up with None.
l The zip that goes on to the end. | Names and values go in. | Pairs, without values that have no name.
o Using zip alone. A missing value then makes the whole column disappear.

=== t-progress
i A long download. A bar tells more than a number.
e The full part grows with the share, the rest are points. Together it is always the same width.
l Done, total and width go in. | How many full signs? | Full ones, empty ones, and the percent.
o Rounding both parts by themselves. The bar then becomes one sign too long or too short.

=== t-table
i A small report on the screen. If the columns dance, nobody reads it.
e Measure first, write afterwards. < fills up on the right side, > on the left side.
l The rows go in. | The longest name decides the width. | Each row in the same pattern, one below the other.
o A fixed width of 5. The first long name breaks the table.

=== t-scope
i A small click counter as one has at the door of a museum.
e The inner function remembers the room in which it was made. Everything in this room stays alive.
l Makes a new counter. | It begins at 0. | What one click does: | it means the n outside, | one more, | shows it. | Hand out the button, not the number.
o Forgetting nonlocal. Python then thinks n is new inside and complains that it has no value.

=== t-args
i Sometimes two marks, sometimes ten. You do not want to make a list every time.
e The star collects all inputs. Inside it is an ordinary row of things.
l Any number of numbers go in. | Sum divided by number, or 0.
o Calling mean([2, 4]). Then there is only one input, and it is a list.

=== t-lists-diff
i Two guest lists, from yesterday and today. Who is new, who has cancelled?
e “In this one but not in that one” is a minus between two sets.
l Both lists go in. | Turned into sets. | New without old, and old without new.
o Comparing with two loops. It works, but it takes very long with 100,000 names.

=== t-stats
i A box plot needs exactly five numbers.
e The three quarters cut the sorted row into four parts with equally many things.
l The tool for quarters. | The numbers go in. | Smallest, three cuts, largest.
o Taking the wrong method. “exclusive” gives other values for small lists.

=== t-password
i A sign-up page shows a bar: weak, middle, strong.
e Ask five yes-or-no questions. True counts as 1, so the sum is the number of yes answers.
l The password goes in. | Length, small letter, capital letter, | digit, special sign: count the yes answers.
o One long chain of if and elif. The first true one would end it.

=== t-lines
i A log file with 20 gigabytes. You only want the last two errors.
e Let everything flow past and keep only the newest n in your hand. So it fits into any memory.
l A row that forgets the oldest. | Lines and number go in. | Only errors, only the last n.
o readlines() first. With 20 gigabytes the computer stops.

=== t-ratio
i “1 days ago” looks careless. People say “yesterday”.
e Handle the odd ones first. Then the rest is one simple sentence.
l The number of days goes in. | 0 or 1? | Then a word. | Otherwise the number.
o Forgetting the 1. Every user sees it on the second day.

=== t-luhn
i You mistype one digit of a card number. The page notices it at once, without asking the bank.
e The last digit was chosen so that the sum ends in 0. If one digit is wrong, it does not end in 0 any more.
l The number goes in as text. | The sum is 0. | From the right, with the place. | Every second one is doubled. | Two digits? Minus 9. | Does the sum end in 0?
o Beginning on the left. With an odd number of digits the wrong ones are doubled.

=== t-gcd
i A room of 300 by 200 centimetres. Tiles of 100 fit without a cut.
e A trick that is 2,300 years old: the rest has the same common divisors. So the numbers quickly become small.
l Length and width go in. | As long as there is a rest: | go on with the smaller one and the rest. | This is what fits into both.
o Trying all numbers downwards. It works, but with large numbers it takes ages.

=== t-weighted-pick
i A wheel with one small and one large field. Where does the pointer stop?
e Lay all pieces behind each other. The random number is a place on this line. Walk until you have reached it.
l Weights and a random number go in. | A place on the whole line. | Piece by piece: | walk over it. | Went too far? | Then it is this one.
o Throwing for every name anew. Then the shares are no longer right.
`);
