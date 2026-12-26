/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== py-comments
i You open your own program after three months. "Who wrote this?" You did. One small sentence back then would have saved you an hour today.
s Write the code. | Ask yourself: what would surprise a stranger here? | Write that down after a #. | Give each function one docstring line.
w comment = a note for people, starts with # | docstring = a short description inside a function | help() = shows the docstring
u Every program that lives longer than one day.
m Code says how, a comment says why. | By hand: «price * 1.19» → add "# 19% tax in Germany". | If you need a long comment, try a better name first.

=== py-input
i A ticket machine asks: how many? You press 3. For you that is a number. For the machine it is first just a sign on a key.
s Ask with «input("How many? ")». | You get text. | Turn it into a number. | Calculate. | Check that it makes sense.
w input() = waits until the user presses Enter | prompt = the text that asks | convert = turn one type into another
u Small tools, quizzes and calculators that you run yourself.
m In goes a finger, out comes text. | By hand: the user types 4, you want double: int("4") * 2 → 8. | Convert at the door, right after the input.

=== py-print
i You read out results to a friend on the phone. You decide where to pause and what to say between two names. print lets you decide the same.
s List the things, separated by commas. | Choose sep if you want something else than a space. | Choose end if the line should go on. | Use an f-string for columns and rounding.
w sep = what stands between the things | end = what comes at the end, usually a new line | f-string = text with {values} inside
u Small reports, progress lines and quick checks while you program.
m sep is the glue, end is the last drop. | By hand: print(1, 2, sep="+") → 1+2. | Print to look, return to use.

=== py-bool
i The guard at the door asks two questions: ticket and passport? Both must be yes. The bus driver asks: ticket or pass? One is enough.
s Look at each part: true or false? | With and: one False is enough for False. | With or: one True is enough for True. | Then turn it around if there is a not.
w truthy = counts as true | falsy = counts as false | short circuit = Python stops when the answer is clear
u Every if, every while, and counting how many rows meet a condition.
m Empty hands count as no. | By hand: 0 or "" or "tea" → "tea". | For several values use in, not or.

=== py-none
i You ask a friend: "How many brothers do you have?" "None" is an answer. Silence is something else. Python's None is the silence.
s Something gives you a value. | Ask: could it be None? | Check with «is None» first. | Only then work with it.
w None = no value | is = the very same thing | default = the value to take if nothing is there
u Optional arguments, searches without a result, and empty database fields.
m None is the empty chair, 0 is a chair with a zero on it. | By hand: find "x" in "abc" with your own function → None. | Check for None before you touch the dot.

=== py-casting
i You pay with a 10 euro note, but the machine takes only coins. Same money, other form. So you change it first.
s Ask which type you have: «type(x)». | Ask which one you need. | Call the type like a function. | Check what was lost on the way.
w convert = change into another type | base = how many digits a number system has | type() = tells you what something is
u Reading files and forms, where everything arrives as text.
m int has scissors, round has a ruler. | By hand: int(7.8) → 7, round(7.8) → 8. | Text to float to int, never text with a point straight to int.

=== py-while
i "Are we there yet?" "No." You drive on. "Are we there yet?" "No." A while loop is this child on the back seat.
s Set the start values. | Write the question after while. | Do the work. | Change something, so that the answer can become no.
w condition = a question with yes or no | loop = repeating a block | iteration = one round
u Waiting for something, asking again after wrong input, and searching until you are close enough.
m for counts, while waits. | By hand: start 1, double while below 20 → 1, 2, 4, 8, 16, 32. | Before you run it, ask: what will make it stop?

=== py-break
i You read ten reviews of a film. Adverts you skip. When you find one that convinces you, you stop reading. You used continue and break.
s Take the next item. | Not interesting? continue. | Found what you want? break. | Otherwise do the normal work.
w break = leave the loop | continue = next round, please | loop else = runs if nothing was broken off
u Searching, skipping bad rows, and stopping early to save time.
m break is the door, continue is the skip button. | By hand: 1 to 6, skip even ones, stop at 5 → 1, 3. | Stop as soon as you know the answer.

=== py-range
i "Count to ten, but only every third number, and start at two." range takes such orders in three small numbers.
s Where to start? Without a word it is 0. | Where to stop? This number is not included. | How big are the steps? Without a word it is 1.
w start = the first number | stop = the first number that is not in it | step = the distance between two numbers
u Repeating something n times, and walking through positions.
m The stop sign is not part of the street. | By hand: range(4, 13, 4) → 4, 8, 12. | len is stop minus start when the step is 1.

=== py-enumzip
i The teacher reads out names and marks from two sheets of paper, one finger on each. Both fingers go down one line at a time. That is zip.
s One list and its positions? enumerate. | Two lists that belong together? zip. | Take the pair apart directly in the for line.
w enumerate = number the things | zip = pair things up | unpack = take a pair apart into two names
u Numbered lists, comparing predictions with the truth, and making dictionaries.
m enumerate counts, zip couples. | By hand: zip("ab", [1, 2]) → a1, b2. | If you write range(len(...)), stop and think of these two.

=== py-aggregate
i The headmaster asks: how many children, who is the tallest, is anyone ill, are all here? Four questions, four functions.
s Say your question out loud. | "How much together" is sum, "is there one" is any, "are all" is all. | Put a short expression inside.
w any = at least one is true | all = every single one is true | key = what to compare by
u Quick checks on data, and conditions in tests.
m any is an optimist, all is a strict teacher. | By hand: all(n > 0 for n in [3, 0, 5]) → False. | Think of the empty list, too.

=== py-floats
i You cut a cake into three equal parts and write 33% on each. 33 and 33 and 33 is 99. Where is the last percent? Computers know this feeling.
s You write 0.1. | The computer looks for the nearest number it can store. | It is off by a tiny bit. | Many tiny bits can add up, so compare with isclose.
w float = a number with a point, stored in binary | precision = how many digits are right | Decimal = exact decimal numbers
u Money, tests of calculations, and sums over millions of rows.
m Floats are like a ruler with marks: between two marks there is nothing. | By hand: 1/3 with three digits, times 3 → 0.999. | Close is good, equal is luck.

=== py-errors-read
i The car shows a red lamp. You could be frightened. Or you could read the book: "Low oil." Error messages are the same. They want to help you.
s Go to the last line. | Read the kind of error and the reason. | Go up one step to the line number. | Print the values just before that line.
w traceback = the way to the error | exception = an error that Python reports | line number = where to look
u Every single day you program.
m Bottom line first, like a bill. | By hand: "KeyError: 'age'" → look for a dict without the key age. | Copy the last line into a search only after you have read it.

=== py-nested
i "Where is my passport?" "In the bedroom, in the desk, second drawer, in the red folder." Four steps, and each one leads deeper.
s Print the whole thing once, or its keys. | Take the first step and print again. | Go one level deeper. | Put the steps together in one line.
w nested = one thing inside another | level = how deep you are | JSON = nested data as text
u Data from the web, settings, and results of language models.
m One bracket, one door. | By hand: d = {"a": [10, 20]} → d["a"][1] is 20. | Lost? Print type and keys at each door.

=== py-strmethods
i Someone typed their name with two spaces in front and all in capitals. A friendly clerk tidies it up before it goes into the book.
s strip the ends. | Make everything small or titled. | split at the separator. | Work on each part. | join again.
w method = a function that belongs to a thing | separator = the sign between the parts | substring = a piece of a text
u Cleaning names, reading simple files, building messages.
m split is the knife, join is the glue. | By hand: "1-2-3".split("-") → three texts, not numbers. | Always catch the result in a name.

=== py-notebook
i A lab book of a chemist: a sentence, a test, a result, a small drawing. Anyone can follow what she did. That is the idea of a notebook.
s Write a small cell. | Run it with Shift and Enter. | Look at the result. | Write one sentence about it. | Go on.
w cell = a small box with code or text | kernel = the running Python behind the page | Markdown = simple signs for headings and lists
u Looking at new data, teaching, and reports with charts.
m The page has an order, the memory has another. | By hand: run cells 1, 3, 2 → cell 3 used the old value. | Restart and run all, then trust it.

=== py-args
i "One coffee." "One coffee, with milk, extra hot, for Ana." The barista understands both. A good function does too.
s First the required things. | Then *args for as many as you like. | Then named options with defaults. | Last **kwargs for anything else.
w positional = the place decides | keyword = the name decides | default = used if you say nothing
u Helper functions, plotting functions, and wrappers that pass everything on.
m One star for a row, two stars for names. | By hand: f(1, 2, k=3) → args (1, 2), kwargs {k: 3}. | Name your booleans when you call.

=== py-lambda
i "Sort them by age." You do not give this rule a name and write it into a book. You just say it once. That is a lambda.
s Write lambda. | Then the inputs, then a colon. | Then one expression. | Hand it over where a function is expected.
w anonymous = without a name | key = the rule for sorting | map = do it to each one | filter = keep only some
u Sorting by anything, and short rules in pandas.
m lambda in: out. | By hand: (lambda a, b: a + b)(2, 3) → 5. | If you have to read it twice, use def.

=== py-match
i The post office: letters here, parcels there, anything else to the counter on the right. One look at the shape is enough.
s Look at the value. | Compare with the first pattern. | Fits? Take the pieces and do the work. | If not, try the next one.
w pattern = a shape to compare with | guard = an extra if behind the pattern | wildcard = the _ that fits everything
u Commands, messages of a chat, and data with several shapes.
m Shape first, then content. | By hand: "buy cup 2".split() fits ["buy", thing, n] → thing is cup. | Always end with case _.

=== py-copying
i Two people have the key to one flat. If one paints the walls green, the other one also lives in a green flat.
s Ask: do I want a second name or a second thing? | Second name: = | Second box: .copy() or [:] | Everything new: deepcopy.
w reference = a way to a thing | alias = a second name | shallow = only the outside is copied | deep = everything is copied
u Changing test data, settings with defaults, and undo functions.
m = is a key, copy is a new flat, deepcopy is a new flat with new furniture. | By hand: a = [0]; b = a; b[0] = 7 → a is [7]. | Strange changes in a list? Look for a second name.

=== py-try
i You ring at a door. If nobody opens, you leave a note. If the house is on fire, a note is not the right answer. Different problems need different plans.
s Put only the risky line into try. | Name the error you expect. | Do something useful in except. | Clean up in finally.
w exception = an error at run time | catch = react to an error | raise = report an error yourself
u Files, networks, user input: everything that can go wrong without your fault.
m Try small, catch exact, always clean up. | By hand: int("x") → ValueError, so except ValueError. | Never pass in silence.

=== py-raise
i A friend asks you to drive to "Street 5". Which town? You ask now, not after two hours on the motorway.
s Look at the inputs at the start of the function. | Something impossible? raise. | Say what you expected and what you got. | Use your own class if the caller should react to it.
w raise = report an error | custom exception = your own kind of error | validate = check if something is allowed
u Checking inputs of functions, APIs and data pipelines.
m Fail fast, fail loud, say why. | By hand: age -3 → raise ValueError("age must be 0 or more, got -3"). | One sentence in the message saves an hour.

=== py-random
i Who washes up today? You put all names into a hat. Python has the hat built in.
s Set a seed if you want to repeat it. | Choose the right function. | With or without putting back? | Use the result.
w seed = the start of the chance | sample = pick without putting back | weights = how likely each one is
u Games, test data, simulations and quick experiments.
m sample from a bag, choices from a shop. | By hand: 6 out of 49 without repeats → sample(range(1, 50), 6). | For secrets use secrets.

=== py-mathmod
i You want to know how many boxes you need for 71 eggs, 10 in each. 7.1 boxes do not exist. math.ceil says 8.
s Name what you need: rounding, root, average. | Look into math or statistics. | Call it with your number. | For many numbers at once, change to NumPy.
w ceil = round up | floor = round down | gcd = the largest common divisor | comb = number of choices
u Boxes, distances, small statistics without pandas.
m ceil is the ceiling, floor is the floor. | By hand: ceil(71 / 10) → 8. | Search first, write second.

=== py-format
i A price list where every number starts somewhere else hurts the eyes. Line the points up, and you see at once what is expensive.
s Write the value in curly brackets. | Add a colon. | Say width and direction. | Say how many places.
w width = how much room | align = left, right or middle | places = digits after the point
u Reports, logs and tables in the terminal.
m The arrow shows where it sits. | By hand: f"{4.5:6.2f}" → two spaces, then 4.50. | Numbers right, words left.

=== py-unicode
i You get a letter in which every ä has turned into two strange signs. The letter is fine. Your computer opened the wrong code book.
s Text in Python is a row of signs. | To save it, it becomes bytes. | To read it, the same table is needed. | Say utf-8 on both sides.
w byte = a number from 0 to 255 | encoding = the table from signs to bytes | decode = bytes back to text
u Reading CSV files from other people, and names from all over the world.
m encode packs, decode unpacks. | By hand: "ab" in UTF-8 → 2 bytes, "é" → 2 bytes. | Say the encoding out loud, always.

=== py-enum
i A form with four boxes to tick. Nobody can write "maybe" next to them. That is why forms with boxes are easy to count.
s List all possible values. | Give each a name. | Use the names in your code. | Turn text from outside into a member at the door.
w member = one of the choices | value = what stands behind it | constant = a value that never changes
u States of orders, roles of users, modes of a program.
m An enum is a menu, not an open kitchen. | By hand: Color.RED.name → "RED". | If you type the same text three times, make an enum.

=== py-inherit
i Your grandmother's soup, and your mother's soup "like grandma's, but without celery." Nobody writes the whole recipe again.
s Write the general class. | Put the special one in brackets behind it. | Change only what is different. | Call super() where the parent has work to do.
w parent = the class you build on | override = replace a method | isinstance = is it one of these, or a child of it?
u Models in scikit-learn and PyTorch, and your own error classes.
m Say "is a" out loud. Sounds wrong? Then do not inherit. | By hand: Student has fee 0, takes 10 from 100 → 90. | Change little, inherit much.

=== py-property
i A shop assistant takes your "size 80 kg", raises an eyebrow and asks: "Sure?" A setter is such an assistant.
s Begin with a plain attribute. | You need a check or a formula? Make it a property. | Keep the real value in a name with an underscore.
w getter = runs when you read | setter = runs when you write | cls = the class itself
u Values with rules, and helpful ways to make objects such as from_csv.
m Looks like a drawer, works like a machine. | By hand: 10 degrees C → 10 * 9 / 5 + 32 = 50 F. | Need brackets? Then it does something. No brackets? Then it tells something.

=== py-main
i A tool box you lend to a neighbour. He wants the hammer. He does not want you to come along and renovate his kitchen.
s Write functions. | Write main(), which uses them. | At the end: the guard and main().
w script = a file you start | module = a file you import | guard = the if that protects
u Every file that is both a tool and a program.
m Am I the boss here? Then I start. | By hand: import tools → __name__ is "tools". | Last lines of a script: if __name__ == "__main__": main()

=== py-subprocess
i You write a letter and give it to the post office. You do not drive to the other town yourself. You only want to know if it arrived.
s Write the command as a list. | Call run. | Check the return code. | Use the output.
w return code = a number that says if it worked | stdout = normal output | stderr = messages about errors | timeout = stop after this time
u Scripts that call git, ffmpeg or another program.
m Zero problems is good. | By hand: ["ls", "my file.txt"] is one file, "ls my file.txt" would be two. | check=True, or you will find out too late.

=== py-hashlib
i You download a large file. Did it arrive complete? The website shows 64 signs, you work out yours, and compare. Done.
s Take the bytes. | Run them through sha256. | Compare the results.
w checksum = a hash used to find mistakes | salt = a random extra for passwords | collision = two inputs with one hash
u Finding double files, checking downloads, and splitting users fairly in A/B tests.
m Same hash, same data. One dot more, all is different. | By hand: user hash 537 modulo 100 → group 37. | Hash to compare, not to hide.

=== py-heap
i You add tasks to your list all day, and each time you ask: what is the most important now? Sorting everything each time would be silly.
s Push each thing in with its priority. | Pop gives you the most urgent. | New things can come in at any time.
w priority = the smaller, the sooner | heap = a tree in which parents are never larger | bisect = cut in half and search
u Task lists, shortest ways, the best k of a stream.
m A heap is a pyramid with the smallest on top. | By hand: push 5, 2, 8, pop → 2. | Need the top 10 of a million? nlargest, not sorted.

=== py-timeit
i Which way to work is quicker? You do not decide after one Monday morning with an accident on the road.
s Write both versions. | Check that both give the same result. | Measure each several times. | Compare the best times.
w benchmark = a fair comparison of speed | repeat = how many times you measure | noise = differences by chance
u Choosing between two ways, and proving that a change has helped.
m Guessing is cheap and wrong. | By hand: times 12, 9, 15, 9 ms → take 9. | Measure, change one thing, measure again.

=== py-decorators
i At every door of the office hangs the same sign and the same lock. You do not rebuild each room, you put the same thing in front.
s Write a function that takes a function. | Inside, write a wrapper that calls it. | Do your extra before or after. | Return the wrapper.
w wrapper = the new function around the old one | wraps = copies name and help | @ = short for f = deco(f)
u Timing, caching, trying again, and routes in web servers.
m Paper outside, present inside. | By hand: repeat(2) on f that returns 5 → [5, 5]. | Return the wrapper, not wrapper().

=== py-protocols
i The hotel does not ask what brand your plug is. It must fit the socket, that is all. A socket is an interface.
s Which methods do I need? | Write them down as ABC or Protocol. | Write code only against these. | Now every fitting class works.
w interface = the methods that others rely on | abstract = described, not written | duck typing = judge by behaviour
u Changing the database or the model without touching the rest.
m ABC is a contract, Protocol is a shape. | By hand: needs save(), has write() → does not fit. | Small interfaces, many friends.

=== py-composition
i You rent a flat with furniture that is screwed to the floor. Nice, until you want another table.
s What does my class need from outside? | Take it in __init__. | Keep it as an attribute. | In the test, hand over something simple.
w coupling = how strongly two parts hang together | inject = hand over from outside | fake = a simple stand-in
u Programs that are easy to test and easy to change.
m Do not build in, plug in. | By hand: rule "minus5" for 3 euros → 0, not -2. | If you cannot test it, look for something that is screwed on.

=== py-mock
i You want to know if the alarm system works. You do not hire a real burglar for that.
s What does my code touch outside? | Put a mock there. | Say what it should answer. | Run your code and check the result.
w patch = replace something for a short time | side effect = what happens at the call | edge = where your program meets the world
u Testing payments, emails and calls to language models without paying for them.
m Fake the world, not yourself. | By hand: return_value 7, called twice → 7 and 7. | Test also the day when the bank does not answer.

=== py-tools
i Before the guests come, a robot has already vacuumed. You only have to think about the food.
s Install ruff. | Run ruff format and ruff check. | Add types and a checker where it matters. | Let pre-commit do it for you.
w lint = look for suspicious spots | format = one style for everybody | hook = something that runs by itself at a certain moment
u Every project with more than one person or more than one week.
m Robots for commas, people for ideas. | By hand: "import os" and no os below → unused import. | Never argue about style, let the tool win.

=== py-packaging
i You copied the file utils.py into five projects. Now you find a mistake in it. Five times. A package has one place.
s Put the code into src/name. | Write pyproject.toml. | Install it with -e. | Import it in all projects.
w package = code you can install | wheel = the finished parcel | dependency = another package you need
u Sharing helpers in a team and between projects.
m Copy twice, then make a package. | By hand: 0.9.3 with a new function → 0.10.0. | If you cannot install it, it is not finished.

=== py-profile
i Your flat is messy, and you have one hour. You begin with the kitchen, not with the drawer full of pencils.
s Run the program under the profiler. | Sort by time. | Look at the first three lines. | Improve one, measure again.
w hot spot = where most of the time goes | cumulative = with everything it calls | overhead = extra time through measuring
u Slow data jobs, slow web pages, and memory that keeps growing.
m 10% of the code eats 90% of the time. | By hand: 85 of 100 s, twice as fast → 57.5 s. | No measurement, no speed work.

=== py-dataclass
i You keep people as ("Ana", 31, "Austin"). Three weeks later: was [1] the age or the number of children? Fields with names end this.
s Write @dataclass. | List the fields with types. | Add defaults at the end. | Freeze it if it should not change.
w field = a named place | frozen = cannot be changed | factory = a function that makes a new default each time
u Settings, rows, results of functions with more than two values.
m Names instead of numbers in brackets. | By hand: Point(1) with default y=0 → Point(x=1, y=0). | More than three values together? Data class.

=== py-pointers
i "Which five days in a row were the warmest?" You do not add five numbers for each day. You add today and take away the day that falls out.
s Set both markers. | Move the right one and add. | Too much? Move the left one and take away. | Remember the best.
w window = the part between two markers | subarray = neighbours in a list | linear = time grows like n
u Best stretch of days, longest text without repeats, pairs with a sum.
m One in, one out. | By hand: [4, 2, 6], k = 2 → 6, then 6 + 6 - 4 = 8. | "In a row" in the question? Think of a window.

=== py-prefix
i Your electricity meter only counts up. How much did you use in March? End of March minus end of February.
s Start with 0. | Add number after number and write down each sum. | For a question take two of them and subtract.
w prefix = the part from the start | accumulate = running sums | range query = a question about a stretch
u Sums over periods, fair shares, counting patterns in long lists.
m The meter at the end minus the meter at the start. | By hand: [5, 2, 7] → P = 0, 5, 7, 14. The last two: 14 - 5 = 9. | Many questions about one list? Prepare first.

=== py-backtrack
i You pack a suitcase like a puzzle. The shoes do not fit? Out with the last thing, turn it around, try again. You do not start with an empty suitcase each time.
s Is it complete? Save it. | For each possible next step: is it allowed? | Take it and go deeper. | Take it back.
w branch = one way of going on | prune = cut off early | permutation = one possible order
u Puzzles, timetables, all combinations with rules.
m One step forward, look, one step back. | By hand: subsets of [a, b] → nothing, b, a, ab. | First write the check, then the search.

=== py-unionfind
i Customer A and B share an email. B and C share a phone number. So are A and C the same person? Union-Find says yes.
s At first everybody is their own boss. | For each pair find both bosses. | Different? One becomes the boss of the other. | At the end count the bosses.
w boss = the root of a group | union = put together | connected = there is a way between them
u Finding the same customer in several lists, networks, islands on a map.
m Ask for the boss, not for the neighbour. | By hand: 5 people, 3 useful pairs → 2 groups. | "Which ones belong together" is Union-Find.

=== py-toposort
i A recipe with 15 steps on loose cards. The cards fell down. You find the first one: it needs nothing that has not been done.
s For each task count what it waits for. | Take those with 0. | Cross them off for all others. | New zeros are next.
w dependency = must be done before | DAG = arrows without a circle | ready = waits for nothing
u Data pipelines, course plans, building software.
m Zero needs, go first. | By hand: c needs a and b, b needs a → a, b, c. | A circle is a mistake in the plan, not in the code.

=== py-bits
i A card with eight little boxes to punch: milk, sugar, large, to go. One look at the holes and the machine knows everything.
s Write the numbers in binary under each other. | Look at each column. | and: both, or: one, xor: different.
w bit = one switch, 0 or 1 | mask = a pattern to pick out switches | shift = move all of them by one place
u Rights and flags, small puzzles, hashes and images.
m xor = "are you different?" | By hand: 1010 & 0110 → 0010. | Powers of two have exactly one switch on.

=== py-greedy
i At the buffet you take the best looking dish on the first plate. At the end of the table there is your favourite, and the plate is full.
s Choose a rule for "best". | Sort by it. | Take what still fits. | Try to break your rule with small cases.
w local = best for now | global = best overall | counterexample = a case that breaks the rule
u Planning, compression, quick answers that are good enough.
m Greedy never looks back. | By hand: (1,3) (2,4) (3,5) by end → (1,3), (3,5). | One counterexample is enough to throw a rule away.

=== py-asyncio
i You put the washing on, the kettle on and call your mother while both run. Nobody works faster, but you are finished sooner.
s Mark functions that wait with async. | Write await where they wait. | Start many at once with gather. | Limit how many run together.
w event loop = decides who goes on | coroutine = a function that can pause | semaphore = lets only some through
u Many calls to an API or a language model, chats, web servers.
m await = "go ahead, I am waiting anyway". | By hand: 6 tasks of 1 s, 3 at once → 2 s. | Waiting: asyncio. Calculating: processes.

=== py-gil
i You hire a second cook, but there is only one knife. While cutting, one always waits. While things are in the oven, both can chat.
s Is it waiting or calculating? | Waiting: threads or asyncio. | Calculating: processes, or NumPy. | Measure if it really helped.
w thread = a second line of work in the same program | process = an own program with own memory | core = one worker in the processor
u Speeding up downloads, preparing data, loading training data.
m Threads wait well, processes work well. | By hand: 8 s of calculating on 4 cores → a bit more than 2 s. | First ask what the program is waiting for.

=== py-descriptors
i "Is Ana here?" The colleague looks at her chair, then into the kitchen, then asks the boss. There is an order in which you search.
s Python looks for a data descriptor in the class. | Then into the object. | Then at the class and its parents. | Last it calls __getattr__.
w attribute = a name behind the dot | lookup = searching for it | descriptor = an object that answers for an attribute
u Understanding frameworks, and rules for many fields.
m Own pocket, family cupboard, then shout. | By hand: class a = 1, object a = 2 → x.a is 2. | Read them often, write them rarely.

=== py-meta
i In a kitchen there are cooks who make food. And there is one who hires the cooks. You rarely meet him, but the kitchen would not exist without him.
s Write the base class. | Say what should happen for each child. | Write the children as usual. | They register themselves.
w metaclass = builds classes | registry = a list of what exists | hook = a place where you can step in
u Plugins, model collections, understanding what frameworks do.
m Objects come from classes, classes come from type. | By hand: type(3) is int, type(int) is type. | Simple tools first.

=== py-numba
i You could count a million coins by hand. Or you weigh them. The clever way beats quick fingers.
s Measure. | Look for a better method. | Write it with NumPy. | Still too slow? Numba, then Cython or Rust.
w compile = translate into machine code before running | JIT = compile at the first call | vectorise = work on whole arrays
u Simulations, distances, special loops that NumPy does not have.
m Get the loop out of Python. | By hand: 100 s with a factor of 50 → 2 s. | Method before muscle.

=== py-dijkstra
i Your map app checks thousands of crossings in a blink and finds the quickest way home. It begins at your feet and spreads outwards.
s The start costs 0. | Take the cheapest open place. | Is the way through it cheaper for the neighbours? Write it down. | Repeat until you take the goal.
w graph = places and connections | weight = the cost of a connection | heuristic = a good guess
u Maps, networks, planning in games and robots.
m Nearest first, final when taken. | By hand: A to B 4, A to C 1, C to B 2 → B costs 3. | Negative costs? Another method.

=== py-trie
i You type "how to b" and the search offers ten endings. It did not read all sentences of the world, it only walked down one path.
s Begin at the root. | Take one step for each letter. | No step possible? Then there is no such word. | From here collect everything below.
w root = the start | prefix = the beginning of a word | node = one place in the tree
u Completing while typing, spell checkers, tokenisers.
m Shared beginning, shared road. | By hand: car, cat → c, a, then r or t: 4 letters stored instead of 6. | "Begins with" is the word that calls for a trie.

=== py-hashing
i Your grandmother's kitchen: she reaches into the third drawer without looking and has the tin opener in her hand. She has a rule, not a search.
s Work out the hash of the key. | Turn it into a place. | Is the key there? Done. | If not, go one place further.
w hash = a number made from the key | bucket = one place in the table | load = how full the table is
u Understanding why "in" with a set is quick, and what can be a key.
m Do not search, calculate. | By hand: hash 23 with 8 places → place 7. | Equal things, equal hashes.

=== py-importsys
i "Module not found." But you installed it an hour ago! Python has an address list, and your package lives in another town.
s Look into sys.modules. | Go through the folders in sys.path. | Run the file from top to bottom. | Keep it for next time.
w sys.path = the list of folders | circular = A needs B and B needs A | lazy import = only when it is needed
u Fixing "No module named", and quicker program starts.
m Look, run once, remember. | By hand: print(sys.executable) → which Python is this? | First check which Python you are using.

=== py-operators
i 135 minutes of film. How long is that? Two hours, and 15 minutes are left. You have just used // and %.
s Look for brackets. | Then powers. | Then times, divide, // and %. | Then plus and minus.
w operator = a sign that does something | modulo = the rest after dividing | precedence = who goes first
u Every calculation, and time, money and grouping.
m // is how often, % is what is left. | By hand: 135 // 60 = 2, 135 % 60 = 15. | Not sure? Put brackets.

=== py-lists
i On the way to the shop your mother calls: "Also bread. And no milk." You change your list as you walk.
s Start with square brackets. | Add with append. | Take out with pop or remove. | Change with list[place] = new.
w index = the place, from 0 | append = add one at the end | pop = take out and use
u Collecting results, tasks and rows, everywhere.
m append hangs a wagon on the train. | By hand: ["a"], append "b", insert(0, "c") → c, a, b. | Changing methods return None.

=== py-indent
i Notes from a meeting: main points on the left, details a bit to the right. Without that, nobody knows what belongs together.
s Write the line with a colon. | Press Enter, the editor moves in. | Write everything that belongs to it. | Move back when it is over.
w block = lines that belong together | indent = move to the right | nesting = blocks inside blocks
u Every if, loop, function and class.
m The left edge tells you who is the boss. | By hand: print moved in = every round, print at the left = once. | More than three levels? Make a function.

=== py-ternary
i "Tea or coffee?" "Coffee if it is before noon, otherwise tea." You said it in one sentence, and it is still clear.
s Write the value for yes. | Write if and the condition. | Write else and the other value.
w expression = something that has a value | ternary = with three parts | walrus = the sign := that looks like one
u Labels, default values and short texts.
m Yes-value, question, no-value. | By hand: 7 if 3 > 5 else 9 → 9. | Read it aloud. Out of breath? Too long.

=== py-regexplus
i You have 500 dates in the American order and need the European one. By hand: two hours. With groups: one line.
s Write the pattern for one piece. | Put brackets around what you need. | Give the brackets names. | Build the new text with sub.
w group = a part in brackets | greedy = takes as much as it can | lookahead = looks, but does not take
u Cleaning logs, dates, phone numbers and prices.
m Brackets catch, sub throws. | By hand: "a1b22" with \d+ → 1 and 22. | Test it on five examples that must not fit.

=== px-walrus
i You count your coins to see if they are enough, and then you need the number again. Count once, keep it.
w expression = a piece of code that has a value | : = = save and use at once
u Reading a file piece by piece in a while loop, and testing the result of a search before using it.
m A ball in the hand | (a := 4) + a gives 8. | Only when it saves a repeat.

=== px-joinplus
i You write a list of guests with commas. After the last one there is no comma. join knows that by itself.
w separator = what stands between the pieces | join = make one text from many
u Building file lines, web addresses, SQL column lists and long reports from many small pieces.
m One lorry | "+".join("123") gives 1+2+3. | Collect, then join.

=== px-chain
i "Between 18 and 65" is one thought. In Python it is one line, too.
w chain = several comparisons in a row | between = larger than one, smaller than the other
u Checking ages, percentages, temperatures and list positions against a lower and an upper limit.
m Two posts | 1 < 2 < 2? False. | Read it like maths.

=== px-step
i Is "level" the same forwards and backwards? One line tells you.
w step = how far to jump | reverse = the other way round
u Taking every tenth row for a quick plot, turning text around, splitting even and odd places.
m Two stairs | [1,2,3,4,5][::-2] gives 5, 3, 1. | From, to, step.

=== px-dictmerge
i An app has settings. You change one. The others stay as they are.
w merge = put together | default = the value when nobody says anything
u Standard settings with a few personal changes, options of a model, and data from two sources.
m Tracing paper | Left x=1, y=2. Right y=5. Result: x=1, y=5. | Right wins.

=== px-setdefault
i You sort letters into boxes. For the first letter with a new name there is no box yet.
w key = the name | start value = what stands there at first
u Grouping words, orders or people by a first letter, a customer or a city.
m A hook that appears | d={}; d.setdefault("a",0) gives 0, and d is {"a": 0}. | Get it, or make it and get it.

=== px-frozen
i The road from A to B is as long as from B to A. One entry is enough.
w hashable = can be used as a key | frozen = cannot be changed
u Pairs without a direction, such as distances and friendships, and groups of features used as a key.
m A sealed box | frozenset("aab") has 2 members. | No order, no change.

=== px-pairwise
i "How much did it change from day to day?" For that each day needs its neighbour.
w pairwise = each with the next one | batch = a pack of fixed size
u Changes from day to day, sending data in portions to a service, and training a model in batches.
m Eggs in boxes | 7 things in packs of 3: 3, 3, 1. | Neighbours: n - 1.

=== px-partial
i You always order the same coffee. "As usual" is a function with fixed inputs.
w partial = some inputs already filled in | callback = a function that you hand over
u Functions for map and sort, buttons in an app, and the same model call with fixed settings.
m A form | partial(pow, 2)(5) is 32. | Fix by name.

=== px-dispatch
i "Print it nicely" means something else for a price, a list and a date.
w dispatch = send to the right place | register = add a version for one type
u Turning many kinds of values into text or JSON, and libraries that others extend.
m A receptionist | show(True)? A bool is not float or list, so str: True. | Many kinds, one name.

=== px-suppress
i Delete a file. If it does not exist: even better.
w suppress = keep quiet about it | with = something is set up and cleaned up for a block
u Deleting files that may be gone already, closing things twice, and optional clean-up work.
m Nobody at home | suppress(KeyError) around d["x"]: goes on. | Name exactly one error.

=== px-pathlib
i "C:\new\table" suddenly has a line break in it. With Path that does not happen.
w suffix = the end, such as .csv | glob = search with stars
u Reading all CSV files of a folder, saving results next to the input, scripts that must run on Windows and Mac.
m Address with key | Path("x") / "y.txt" is x/y.txt. | Never glue by hand.

=== px-temp
i Your test writes files. After a hundred tests your folder looks like a teenager's room.
w temporary = only for a short time | clean up = delete what is no longer needed
u Tests, unpacking a zip file for a moment, and files that another program needs only once.
m Paper plate | Two with blocks one after the other: same folder? No, two. | Use, then forget.

=== px-decimal
i The invoice is one cent wrong. The bookkeeper calls. For one cent.
w quantize = round to a fixed step | Fraction = an exact broken number
u Invoices, taxes, bank data, and every place where a cent must be right.
m Pharmacy scales | 1/3 + 1/6 = 1/2. | Text in, exact out.

=== px-round
i School said: from 5 on, up. Python learned it from the bank.
w floor = down to the next whole number | ceil = up to the next whole number
u Reports with percentages, prices, and comparing your result with a spreadsheet that rounds halves up.
m A fair judge | round(5.5) is 6, round(6.5) is 6. | Halves go to even.

=== px-fdebug
i Your screen shows 7, 7, 12, None. Which one was which?
w repr = the exact form, with quotes | debugging = looking for the mistake
u Quick checks in a notebook, looking for a wrong value, and writing neat numbers in a report.
m A label on the box | x=2: f"{x**3=}" prints x**3=8. | Label your prints.

=== px-namedtuple
i row[7] was the price. Or was it row[8]?
w record = values that belong together | immutable = cannot be changed
u Functions that return several values, rows from a small table, and fixed settings.
m Labels | Point(1).y is 0. | Names instead of numbers.

=== px-typeddict
i user["nmae"]. The checker draws a red line, before the customer does.
w type checker = a program that reads your code for wrong kinds | required = must be there
u Answers from web services, settings, and chat messages for a language model.
m Packing list | A User without age: allowed? Yes. | Checked before, not during.

=== px-literal
i "Fast", "fast", "FAST". One day all three are in the data.
w Literal = exactly these values | valid = allowed
u Options of a function, categories, and forcing a language model to choose from a fixed list.
m Four buttons | Literal[1, 2] and the value 3: complaint. | Name the choices once.

=== px-generic
i The checker says: "object has no attribute upper". It has forgotten what was in the list.
w type variable = a placeholder for a type | Any = everything goes, nothing is checked
u Your own containers and helper functions, and reading the type hints of large libraries.
m Copy machine | first(["a"], "b") has type str. | In as T, out as T.

=== px-eqhash
i You put the same card into the set twice and it says: 2. For Python they are strangers.
w identity = being the very same object | hash = a number made from the content
u Removing doubles from a list of objects, and using your own objects as dictionary keys.
m Two copies of a book | [1] == [1] is True, [1] is [1] is False. | Equal means equal hash.

=== px-operators
i 2 dollars 50 plus 1 dollar 99. You want to write a plus, not add_money(a, b).
w dunder = a method with two underlines at each side | operator = a sign such as + or *
u Money, distances with units, vectors, and reading the code of NumPy and PyTorch, which work this way.
m A socket | Money(1) + Money(1) shows $0.02. | A plus must behave like a plus.

=== px-slots
i Ten million points, each with its own dictionary. The memory is full before the work begins.
w attribute = a value that belongs to an object | slot = a fixed place
u Simulations with many particles, graphs with many nodes, and large lists of small records.
m Compartments | slots ("x",): b.y = 1? Error. | Many and small: slots.

=== px-cached
i The report asks for the average forty times. Each time ten million rows are added up.
w lazy = only when needed | cache = a place for finished answers
u Expensive statistics of a data set, a model that is loaded only if needed, and settings read from a file.
m On the fridge | Change xs, look again: old value. | Only for data that stays.

=== px-yieldfrom
i Boxes in boxes in boxes. You want only the things that are inside.
w nested = one inside the other | flatten = make it one level
u Folders inside folders, JSON inside JSON, comments with answers, and other nested data.
m A guest speaks | flat([[1], 2]) gives 1, 2. | from means: all of them.

=== px-eafp
i You ask whether the shop is open, go there, and in the meantime it has closed.
w LBYL = look before you leap | EAFP = easier to ask forgiveness than permission
u Opening files, turning text into numbers, reading data that is not always complete.
m Knock or open | int("7a"): check each sign, or try? Try. | Small try, exact error.

=== px-futures
i 200 pages, one second each. Three minutes or twenty-five seconds?
w pool = a group of helpers | future = a result that comes later
u Loading many web pages, calling an AI service for many texts, and preparing many files.
m Eight tills | 16 tasks of 1 s, 8 helpers: 2 s. | Waiting: threads. Calculating: processes.

=== px-queue
i The kitchen cooks, the waiters carry. Nobody shouts, because there is a counter.
w producer = puts work in | consumer = takes work out
u One thread loads images while another one trains, and web servers that hand slow work to helpers.
m Kitchen counter | put 1, 2, 3, then get: 1. | First in, first out.

=== px-weakref
i Your cache was meant to save time. Now it holds everything that ever existed.
w reference = a string to an object | weak = does not keep it alive
u Caches of large images or tables, and objects that must know their owner without keeping it alive.
m Phone number | a = b = Big(); del b: is w() None? No, a holds it. | Look, do not hold.

=== px-assert
i The mistake was in line 12, the crash in line 890. One assert would have brought them together.
w invariant = something that must always hold | assert = check it or stop
u Data pipelines, notebooks and tests, wherever a silent mistake would spoil everything that follows.
m A fuse | assert sum([.5, .5]) == 1: goes on. | Fail early, fail near.

=== px-doctest
i The manual says add(2, 3) gives 5. The function was changed in spring. The manual was not.
w docstring = the description under a function | expected = what should come out
u Small helper functions, teaching material, and packages whose manual contains examples.
m Recipe with photo | >>> 1 + 1 and below 3: doctest complains. | Short example, always true.

=== px-warn
i For half a year pandas told you. Then came the new version, and nothing worked.
w deprecated = will disappear soon | filter = decides which warnings are shown
u Reading messages from pandas and scikit-learn, and warning users of your own functions.
m Orange light | Ignore it for ten thousand km? No. | Read it once, then act.

=== px-pickle
i "Here is my trained model." One line later the program deletes your folder.
w serialise = turn an object into bytes | safetensors = a model file that holds only numbers
u Saving your own half-finished results. Never for files from other people.
m Self-opening parcel | A file from yourself: fine. From a forum: no. | Only your own pickles.

=== px-evil
i A calculator on a web page with eval. After a day somebody has calculated your password.
w injection = foreign orders hidden in data | literal = a value written directly
u Reading lists that were saved as text in a CSV file, and small calculators for users.
m Blank sheet | literal_eval("2+2")? Refused. | Never run strange text.

=== px-latebind
i Three buttons. No matter which one you press, the third thing happens.
w closure = a function that remembers names from outside | late = looked up when it runs
u Buttons made in a loop, callbacks, and lists of small functions. Also a favourite interview question.
m See the board | x=1; f=lambda: x; x=5; f() gives 5. | Bind early with a default.

=== px-star
i The first line holds the headings, the rest is data. One star says exactly that.
w unpack = take apart into names | star = all that is left
u Splitting headings from data, passing a list on to a function, and joining lists.
m A queue | *a, b = "xyz": a is x, y and b is z. | One star per side.

=== px-sortkey
i By class, and within the class by mark. Teachers do it every summer.
w key = what is compared | stable = equal ones keep their order
u Rankings with a rule for ties, lists by date and name, and nicely ordered reports.
m Phone book | sorted([(1,"b"),(1,"a")]) gives (1,a),(1,b). | Tuple: first, then second.

=== px-regexnames
i A pattern like a cat on the keyboard. Yesterday you understood it.
w group = a part in brackets | verbose = with spaces and comments
u Taking dates, prices and order numbers out of texts, file names and log files.
m Labels | (?P<a>\w)(?P<b>\w) on "xy": b is y. | Name your groups.

=== px-datetimezone
i The nightly job ran twice, once a year, always in autumn. Between two and three o'clock.
w UTC = the time of the world, without summer time | aware = a time that knows its zone
u Log files from servers, meetings across countries, and nightly jobs.
m Airport clocks | 12:00 UTC in winter in Chicago? 6:00. | Save UTC, show local.

=== px-csvdict
i Without pandas, only with what Python brings along. For small files that is enough.
w header = the line with the names | quote = signs around a value that has a comma
u Small scripts without extra packages, and files too large to load at once.
m A form | "a,b" in quotes: how many fields? One. | Never split by hand.

=== px-args
i "Which number did you use on Tuesday?" The answer stands in the command.
w argument = something you hand over to a program | flag = a switch such as --quiet
u Training scripts with different settings, nightly jobs, and tools for colleagues.
m A form | Without --n: n is 3. | Options outside, code inside.

=== px-toml
i The same number stands in seven files. You change six.
w configuration = the settings of a program | comment = a note for people
u Settings of a training run, and the pyproject.toml file that every modern Python project has.
m Knobs in front | [a] x = 1 is read as {"a": {"x": 1}}. | Settings out of the code.

=== px-inspect
i You write a function, and the tool for the AI agent describes itself. This is the trick behind it.
w introspection = a program looks at itself | signature = name and inputs of a function
u Test tools, web frameworks, and turning Python functions into tools for an AI agent.
m Toy with manual | def f(a, b=1): which must be given? a. | Read it, do not guess it.

=== px-struct
i The heart monitor delivers no table. It delivers 4,000 bytes and a leaflet.
w endian = which end comes first | format = the plan for the bytes
u Reading measuring devices, audio and image files, and saving many numbers in little space.
m Foam cut-outs | 3 in 2 bytes, small end first: 03 00. | Plan first, then unpack.

=== px-context2
i Change a setting, work, change it back. The last step is always the one that gets forgotten.
w setup = prepare | teardown = clean up
u Measuring time, changing a setting for a moment, and closing files and connections safely.
m Light on, light off | An error in the block: is finally done? Yes. | Before, yield, after.

=== px-iter2
i "Ask me until I say stop." There is a word for that in Python.
w sentinel = a value that means stop | chunk = a piece of fixed size
u Reading big files in blocks, for example to work out a checksum, and asking a service again until it says "done".
m Fishing | values 5, 3, 0, 9 with stop 0: 5, 3. | Until the sign comes.

=== px-unicode
i The customer is in both lists. The join says no. You look at it, and look at it again.
w normalise = bring into one form | casefold = small letters, made for comparing
u Joining customer lists, searching names, and cleaning text before it goes into a model.
m Bow on the dress | len("e\u0301") is 2. | Normalise, then compare.

=== px-heapmerge
i Ten diaries, one story. You read them all at once, always at the earliest date.
w merge = put sorted rows together | stream = value after value, never all at once
u Joining sorted log files, and sorting data that does not fit into memory: sort pieces, then merge.
m Three queues | merge([1,5],[2]) gives 1, 2, 5. | Sorted in, sorted out.

=== px-uv
i "It works on my computer." With a lock file it also works on hers.
w environment = a box with its own packages | lock file = the exact list of versions
u Starting any new project, sharing code with others, and running the same code on a server.
m Lunch boxes | Two projects, two pandas versions: possible? Yes, two boxes. | One project, one box.

=== px-zen
i You can recognise people who come from Java: they count to len(a).
w idiom = the usual way to say something | readable = quickly understood
u Code that other people read, code reviews, and technical interviews.
m Accent | if len(a) > 0 becomes: if a | Clear beats clever.

=== px-print2
i You glue a date together with three plus signs and three str(). There is a knob for that.
w separator = stands between | flush = show at once
u Progress lines, quick tables, and scripts whose output another program reads.
m Printer settings | print(1, 2, end="!") prints 1 2! | Knobs before glue.
`);
