/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The guided part of each lesson. i introduction, d how to read the picture, s steps, w words, c the code explained, u where it is used, n simple notes. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== py-start
i Imagine writing a note for a helper who does exactly what the note says and nothing more. "Take the cup. Fill it. Bring it to me." If a line is missing, the helper does not guess. A computer is that helper, and Python is the language you write the note in. In this lesson you write your first note and watch it run.
d Follow the arrows. You write one line, Python reads it, does it, and only then looks at the next line. It never jumps ahead.
s Type «name = "Asha"». Python makes a small space in memory and calls it name. | Type «print(name)». Python looks up name, finds "Asha", and shows it. | Change the value: «name = "Leo"». The old value is gone. | Run «print(name)» again. Now it shows Leo. | You have used the two basic actions of every program: store something, and show something.
w variable = a name that holds a value | string = text, always inside quotes | print = the command that shows a value on the screen | comment = a note after # that Python skips
c «name = "Asha"» stores text. The quotes tell Python it is text and not another name. | «goal - hours» is worked out first, and then print shows the answer, 3. | «hours = hours + 1» looks strange in maths. Read it from right to left: take the old hours, add 1, and store it back. | «type(name)» asks what kind of thing it is. You get str for text and int for a whole number.
u Everywhere. A chatbot, a bank app and a weather forecast are all built from lines like these, only many more of them.
m Python reads like you do: top left to bottom right. | By hand: a = 2, b = a + 3, a = 10. What is b? Still 5. | Something odd? Print it and look.

=== py-types
i You share a shopping list on your phone with a friend. Your friend adds milk, and suddenly milk is on your list too. That is not a bug. There is only one list, and you both look at it. Python lists behave the same way, and this surprises almost every beginner once.
d There is one list in the middle of the story. The names a and b are only labels tied to it. Pull on either label and you reach the same list.
s Write «a = [1, 2]». One list exists, with one name. | Write «b = a». No new list is made. The same list now has two names. | Write «b.append(3)». The list itself changes. | Print a. You see 3 there as well, because a and b are the same list. | To get your own list, write «b = a.copy()» instead.
w mutable = can be changed after it is made, such as a list | immutable = can never change, such as a number or text | reference = the link from a name to the thing itself | copy = a new, separate thing with the same content
c «b = a» does not copy. It adds a second name. | «c = a.copy()» makes a new list, so adding 4 to c leaves a alone. | «a is b» asks "is it the same object?" and gives True. | «a == c» asks "do they look the same?" and gives False, because c has an extra 4.
u Any time you pass a list or a table to a function. If the function changes it, your original changes too. This is a common reason for numbers that change "by themselves".
m A name is a sticky note, not a box. | By hand: a = [1]; b = a; b.append(2) → a is [1, 2], too. Two notes on one thing. | Want your own copy? Write .copy().

=== py-numbers
i You have 50 eggs and boxes that hold 12. How many full boxes do you get, and how many eggs are left over? You solve this in your head by dividing and looking at the rest. Python has one sign for each half of that question. It also has a small surprise waiting with decimals.
d The table shows the four signs that beginners mix up. All of them use 7 and 2, so you can compare the answers.
s Work out 50 / 12. You get 4.1666, which is not useful for eggs. | Work out «50 // 12». It throws away the decimals and gives 4 full boxes. | Work out «50 % 12». It gives what is left: 2 eggs. | Check it: 4 × 12 + 2 = 50. | Now try 0.1 + 0.2. You get 0.30000000000000004, because decimals are stored with a tiny error.
w int = a whole number | float = a number with a decimal point | remainder = what is left after dividing | round = shorten a decimal to fewer digits
c «eggs // 12» and «eggs % 12» belong together: full boxes and the rest. | «0.1 + 0.2 == 0.3» is False because of the tiny error. | «math.isclose» asks "are they nearly equal?", which is what you really want to know. | «2 ** 100» means 2 to the power 100. Whole numbers in Python never get too big.
u Prices, percentages, averages, splitting work into pages or batches, and checking if a number is even.
m // cuts, % keeps the rest. | By hand: 17 // 5 = 3, 17 % 5 = 2, and 3 × 5 + 2 = 17 again. | Money? Count in cents.

=== py-strings
i A customer types her name as "  ana ". Another types "ANA". A third types "Ana". For you it is the same person. For a computer these are three different people. Text from real people is always messy, so cleaning text is one of the first skills you need.
d Each letter sits in a numbered seat. The first row of numbers counts from the front and starts at 0. The second row counts from the back and starts at -1.
s Start with the text «"  Data Science,2026  "». | «.strip()» removes the spaces at both ends. | «.lower()» makes every letter small. | «.split(",")» cuts it at the comma, and you get a list with two parts. | To put parts together again, use «" / ".join(parts)».
w string = a piece of text | index = the seat number of a letter, starting at 0 | slice = a cut-out piece, such as letters 1 to 3 | f-string = text with blanks that Python fills in
c «s.strip().lower()» does two jobs in a row. Read it from left to right. | «word[1:4]» takes seats 1, 2 and 3. It stops before seat 4. | «word[::-1]» walks backwards and turns the word around. | «f"{score / total:.1%}"» works out the value and shows it as a percent with one decimal.
u Cleaning names, reading addresses, making file names, writing messages with numbers in them, and preparing text for AI models.
m A string is a train: carriages have numbers, starting at 0. | By hand: "python"[1:4] → y, t, h. | Gluing with plus? Take an f-string.

=== py-flow
i Every morning you make small decisions. If it rains, you take an umbrella. If it is cold, you take a coat. Otherwise you just go. A program that cannot decide does the same thing every day, whatever the weather. The word «if» gives it that choice.
d Start at the top box and answer the question. Follow the line for your answer. Python tries the answers from left to right and takes the first one that fits.
s A student has 55 points. | Python asks: is 55 at least 70? No, so it skips "pass". | It asks the next question: is 55 at least 50? Yes. | It runs that block and gives "resit". | It does not look at the rest. One answer is enough.
w condition = a question with the answer True or False | if / elif / else = first question, next question, everything else | indentation = the spaces at the start of a line that show what belongs together | boolean = the values True and False
c The function «grade» asks from high to low. If you asked "at least 50" first, 82 would also get "resit". | «18 <= age < 65» checks both ends in one go, as you would write it in maths. | «"adult" if age >= 18 else "minor"» is a short form of if and else in one line. | «bool(items)» is False for an empty list. That is why «if items:» works.
u Checking input, choosing a discount, stopping when something is wrong, and handling special cases.
m The first door that opens is the only one you walk through. | By hand: x = 15 with "> 5" first and "> 10" second → always the first one. | Put the strictest question first.

=== py-loops
i A teacher has 30 exams on the desk. She does not write 30 different plans. She has one plan: take an exam, mark it, put it away, take the next. That is a loop. You describe the work once, and Python repeats it for every item, whether there are 3 or 3 million.
d Follow the arrows around. Take an item, do the work, ask if there are more. If yes, go back to the start. If no, leave the loop.
s There are three marks: 81, 64, 90. Set «total = 0». | Round 1: take 81. The total becomes 81. | Round 2: take 64. The total becomes 145. | Round 3: take 90. The total becomes 235. | No items are left. Divide by 3 and the average is 78.3.
w loop = a block of code that repeats | iterate = go through items one at a time | range(5) = the numbers 0, 1, 2, 3, 4 | break = leave the loop at once
c «enumerate(names, start=1)» gives you a counter and a name together, so you do not count by hand. | «zip(names, marks)» walks two lists side by side, like closing a zip. | «total += m» is short for total = total + m. | The «while» loop runs until n becomes 1. We cannot know in advance how many rounds that takes.
u Going through files, rows, customers or pictures. Training a neural network is also one long loop.
m for: I know the list. while: I know when to stop. | By hand: total of 3, 5, 2 → 3, 8, 10. Write down the steps. | A while loop that never ends? Nothing in it changes.

=== py-structures
i Think of your kitchen. Spices stand in a row on a shelf. The phone book lists a number for each name. A guest list holds each guest once. You would not keep phone numbers in a spice rack. Python also has different containers, and picking the right one makes your code shorter and much faster.
d Read one row at a time. The middle column tells you what the container keeps. The last column tells you when to choose it.
s You have the orders a, b, a, c, a and want to count them. | Make an empty dictionary for the counts. | Take "a". It is not there yet, so store 1. | Take "b", store 1. Take "a" again, and make it 2. | At the end you have a: 3, b: 1, c: 1. One walk through the list was enough.
w list = things in order, repeats allowed | dictionary = pairs of key and value, like name and number | set = each thing only once | tuple = a small fixed group that cannot change
c «counts.get(o, 0) + 1» means: the count so far, or 0 if this is new, plus one. | «Counter(orders).most_common(1)» does the same counting for you and gives the winner. | «seen» is a set. Asking "is it in the set?" is quick even when the set is huge. | The last line keeps the first time each item appears and drops the repeats.
u Counting words, removing duplicates, looking up prices, and grouping customers by city.
m List = queue, dict = phone book, set = guest list, tuple = ticket. | By hand: who came twice in [A, B, A]? Count with a dict: A 2, B 1. | Say what you will ask, then choose the box.

=== py-slicing
i You have a long playlist. You want the first ten songs, or the last three, or every second song, or the whole list from the end to the start. You do not want to pick them one by one. A slice is a pair of scissors for lists.
d On the left are the tools that change your list. On the right are the tools that leave it alone and hand you a new one. Mixing them up is the most common list mistake.
s Take «x = [5, 2, 9, 1]». | «x[:2]» cuts from the start and stops before position 2. You get 5 and 2. | «x[-2:]» starts two from the end. You get 9 and 1. | «sorted(x)» gives a new list, 1 2 5 9, and x stays as it was. | «x.sort()» changes x itself and gives nothing back.
w slice = a part of a list, written start:stop:step | append = add one item at the end | pop = take the last item off | in place = the original is changed
c «sorted(x), x» prints both, so you can see that x did not change. | «x.append(7)» adds one thing. «x.extend([8, 8])» adds several. | «key=lambda p: (-p[1], p[0])» sorts by age from high to low, and by name when ages are equal. | «[[0] * 3 for _ in range(2)]» builds two separate rows. This is the safe way to make a table.
u Taking the newest records, splitting data into parts, sorting results, and showing a top ten.
m Count the gaps, not the letters: [1:3] is from gap 1 to gap 3. | By hand: [5, 6, 7, 8][-2:] → 7, 8. | Is the result one too short? The end is never included.

=== py-dicts
i In a cloakroom you hand over your coat and get ticket 57. Later you show the ticket, and the attendant walks straight to hook 57. Nobody searches through all the coats. A dictionary works like this cloakroom. You give it a key, and it goes straight to the right place.
d The key "ana" is turned into a number, and that number says which slot to open. Python goes there directly. The size of the dictionary does not matter.
s Make a dictionary: «stock = {"pen": 4, "book": 2}». | Ask «stock["pen"]». You get 4 at once. | Add something new: «stock["mug"] = 7». | Ask «stock["lamp"]» and you get an error, because it is not there. | Ask «stock.get("lamp", 0)» instead. You get 0, and the program goes on.
w key = what you search with | value = what you find | hash = the number that tells Python where to look | get = a safe way to ask, with a backup answer
c «for item, n in stock.items()» walks through pairs of key and value. | «groups.setdefault(len(w), []).append(w)» means: find the list for this length, or start an empty one, then add the word. | «max(prices, key=prices.get)» gives the name with the highest price, not the price. | «stock | {"pen": 0}» makes a new dictionary where the right side wins.
u Settings, translations, counting, grouping, JSON from websites, and connecting ids with names.
m Look up by name, never by place. | By hand: {"a": 1}.get("b", 0) → 0, and nothing breaks. | Is a key perhaps missing? Use get.

=== py-functions
i A coffee machine has one button. You press it, it does ten small things inside, and a coffee comes out. You do not need to know how it works each time. A function is a button you build yourself. You write the steps once, give them a name, and press the button whenever you need it.
d Something goes in on the left, the function does its one job, and something comes out on the right. Nothing else in the room should change.
s Give it a name and inputs: «def pct_change(old, new):» | Handle the strange case first: if old is 0, a percent makes no sense, so return None. | Do the work: (120 - 100) / 100 × 100 = 20. | Send the answer back with «return». | Now call it with any numbers you like: «pct_change(120, 90)» gives -25.
w function = a named block of steps | argument = what you put in | return = send the result back | lambda = a tiny function without a name
c The text in three quotes explains the function to other people and to your future self. | «{m: pct_change(a, b) for m, a, b in pairs}» runs the function for each month and builds a dictionary in one line. | «key=lambda p: p[1]» tells sorted to look at the second thing in each pair, the age. | «*values» collects any number of inputs, and «**labels» collects the named ones.
u Whenever you copy and paste code a second time. That is the sign to make a function.
m In goes flour, out comes bread. The kitchen stays closed. | By hand: f(x) = 2x + 1 → f(f(2)) = f(5) = 11. | Do you print inside? Better return.

=== py-scope
i In your family, "Sam" means your brother. At work, "Sam" is your boss. The name is the same, and the place decides who is meant. Python has the same rule for names. It first looks close by, then further away.
d Start in the innermost box and move outwards. Python searches the function first, then the function around it, then your file, and last its own built-in words. It stops at the first match.
s Outside a function you write «rate = 0.2». | Inside «tax(x)» you use rate. Python does not find it in the function. | It looks outside and finds 0.2. | If you wrote «rate = 0.5» inside the function, a new rate would exist only there. | After the function ends, the inner one is gone, and the outer one is still 0.2.
w scope = the area where a name is known | local = known only inside a function | global = known in the whole file | closure = a function that remembers values from where it was made
c «make_scaler(10, 20)» builds a new function and hands it to you. | «to_unit(15)» still knows lo and hi, although make_scaler has finished. That memory is the closure. | «nonlocal n» says: change the n outside, do not make a new one. | Each call of «c()» remembers the count, so you see 1, 2, 3.
u Settings that are fixed once and used many times, counters, and decorators later on.
m What happens in the function stays in the function. | By hand: x = 1; in f: x = 5. After f(), x is still 1. | Do you need global? Then pass it in and give it back.

=== py-files
i When a program ends, everything in its memory disappears. It is like writing on a steamed mirror. If you want to keep something, you must write it down on paper. For a program, that paper is a file.
d Follow the four steps. The third one is easy to forget, and that is why Python has the word «with», which does it for you.
s Open a file for writing: «with open("notes.txt", "w") as f:» | Write a line into it with «f.write("first line\n")». The \n ends the line. | When the indented block ends, Python closes the file. | Open it again for reading and go through it line by line. | Use «.strip()» to remove the invisible line ending.
w path = the address of a file | mode = "r" to read, "w" to write new, "a" to add at the end | CSV = a table as plain text with commas | JSON = nested data that looks like a Python dictionary
c «with p.open("w")» starts an empty file. If one existed, its old content is lost. | «json.dumps» turns a dictionary into text, and «json.loads» turns text back into a dictionary. | «csv.DictReader» gives one dictionary per row, with the column names as keys. | The last print shows that the age is text, "31", even though it looks like a number.
u Loading data, saving results, keeping settings, and sharing tables with people who use Excel.
m Open, read, close: "with" never forgets the last one. | By hand: "3,4".split(",") → "3" and "4". Text, not numbers. | Strange letters? Say encoding="utf-8".

=== py-modules
i When you cook, you do not grow the wheat, mill the flour and bake the bread. You buy bread. In Python you also use what others have made. There are ready packages for maths, tables, pictures and AI. You only need to know how to bring them in, and how to keep them tidy.
d Your computer holds many projects. Each project has its own box with its own tools. What you change in one box does not touch the others.
s Write «import math». Now you can use everything inside it with «math.» in front. | «math.sqrt(16)» gives 4. | Write «from math import sqrt» if you only want one tool. Then «sqrt(16)» is enough. | For a package that is not included with Python, install it once in the terminal: «pip install pandas». | Then import it in every file that needs it.
w module = one file of Python code | package = a collection of modules | import = make it available here | virtual environment = a private box of packages for one project
c «Counter("banana").most_common(1)» uses a ready tool from Python itself. | The text in «source» is written to a new file called mytools.py. That file is now your own module. | «import mytools» runs that file once and lets you use «clean». | The line with «__name__» stays silent, because the file was imported and not started directly.
u In every real project. NumPy, pandas, scikit-learn and PyTorch are all packages you import.
m One project, one toolbox. | By hand: from math import sqrt → sqrt(16), not math.sqrt(16). | "No module named"? Wrong environment, nine times out of ten.

=== py-regex
i You have 5,000 emails and need every date in them. You do not know the dates, but you know their shape: four digits, a dash, two digits, a dash, two digits. A regular expression lets you describe a shape and find everything that fits it.
d Each symbol stands for a kind of character. Read the table once, then use it as a cheat sheet. Nobody remembers all of it at first.
s You want dates like 2026-03-15. | A digit is «\d». Four of them are «\d{4}». | Then comes a dash, written as it is: «-» | Then two digits, a dash, two digits. | Together: «\d{4}-\d{2}-\d{2}». Give it to «re.findall» and you get every date in the text.
w pattern = the description of a shape | match = a piece of text that fits | group = a part in brackets that you want to keep | greedy = takes as much text as possible
c «re.findall(r"\d{4}-\d{2}-\d{2}", text)» returns a list with both dates. | In «([A-Z])-(\d+)» the brackets keep the letter and the number as two separate parts. | «(?P<user>\w+)» gives a part a name, so you can write «m["user"]». | «<.+?>» has a question mark so that it stops at the first >, not at the last one.
u Finding phone numbers, checking forms, cleaning text, and reading log files.
m \d digit, \w letter, + many, ? maybe. | By hand: \d{2}:\d{2} fits 09:30 but not 9:30. | Longer than one line? Write normal code.

=== py-debug
i Your lamp does not work. You do not take the whole house apart. You try another bulb, then another socket. Each test cuts the problem in half. Finding a mistake in a program is the same quiet detective work, and it is a skill you can learn.
d Go around the circle. First make the mistake happen again on purpose. Then halve the area where it can hide, look at the real values, fix one thing and run it again.
s The program crashes. Read the last line of the message first. | It says ZeroDivisionError. Something was divided by zero. | The line above tells you where: in «average», at «sum(xs) / len(xs)». | Print the input: «print(xs)». It is an empty list. | Now you know the cause. Decide what should happen for an empty list, and fix that.
w bug = a mistake in a program | traceback = the message that shows where it happened | assert = "this must be true, or stop here" | log = notes the program writes about what it does
c «assert len(xs) > 0» stops at once with a clear message, before the strange error appears. | «except AssertionError as e» catches it, so the example can go on. | «print(f"{len(rows)} rows in, {len(kept)} kept")» shows how many rows survive. Such counts find many data bugs. | «f"{x=}"» prints the name and the value together: x='5'. The quotes show that it is text.
u Every day. Even experts spend much of their time finding out why something does not work.
m Read the error from the bottom up. | By hand: 100 lines, broken somewhere. Look at line 50, then 25 or 75. Seven looks are enough. | Explain it to a rubber duck. Really.

=== py-robust
i A bridge is not built for the average day. It is built for the storm. Your program will also meet storms: a missing file, a word where a number should be, a list with ten million rows. This lesson gives you three tools that keep a program standing.
d The file is far too big for the memory. So one line comes in, is cleaned, is added to the total, and is forgotten. Then the next one comes. At any moment only one line is in memory.
s The lines are "10.5", "oops" and "4". | «try» to turn "10.5" into a number. It works, so hand it over with «yield». | Try "oops". It fails with a ValueError. | «except ValueError» catches it. You print a note and go on. | "4" works again. The sum is 14.5, and one bad line did not stop everything.
w exception = an error that you can catch | try / except = try this, and if it fails do that | generator = a function that gives one item at a time | decorator = a wrapper that adds something to a function
c «yield float(line)» gives one number and pauses there until the next one is asked for. | «sum(read_amounts(...))» pulls the numbers out one by one. | «timed» takes a function and returns a new one that also measures the time. | «@timed» above «slow_sum» is short for slow_sum = timed(slow_sum).
u Reading large files, calling websites that sometimes fail, measuring speed, and saving results you will need again.
m Catch only what you can mend. | By hand: int("x") → ValueError. int(None) → TypeError. Two different nets. | "except: pass" is a pillow over the smoke alarm.

=== py-oop
i Think of a dog. It has facts, such as a name and an age. It also has things it can do, such as bark and run. In code we often want to keep the facts and the actions together in one place. That is what a class is for.
d At the top is the plan. Below are two real objects made from the plan. Both can do the same things, but each remembers its own number.
s Write the plan: «class MeanModel:» | «__init__» runs when you make an object. It sets the memory to "nothing learned yet". | «fit([2, 4, 9])» works out the average, 5, and keeps it in «self.mean_». | «predict(3)» uses the memory and gives [5, 5, 5]. | If you call predict before fit, it tells you clearly what is missing.
w class = the plan | object = one real thing made from the plan | method = a function that belongs to an object | self = "this object here"
c «self.mean_ = None» means the model exists but knows nothing. | «return self» at the end of fit lets you write «.fit(...).predict(...)» in one line. | «raise RuntimeError("call fit first")» gives a helpful message in place of a strange crash. | «MeanModel()» with brackets makes a new object each time.
u scikit-learn models, PyTorch networks and pandas tables are all objects. You use classes daily, even if you never write one.
m Class = cookie cutter, object = cookie. | By hand: two accounts with 10 each. a pays in 5 → a 15, b 10. | Only one function in it? You do not need a class.

=== py-dunder
i You can write 2 + 3 and also "ab" + "cd". The plus sign knows what to do in both cases. How? Each kind of object brings its own instructions for plus. You can write such instructions for your own objects too.
d On the left is what you type. On the right is the hidden method that Python calls for you. You never call the right side yourself.
s You write «Point(1, 2) + Point(2, 2)». | Python looks for «__add__» in the first point and calls it with the second. | Your code adds 1 + 2 and 2 + 2. | It returns a new «Point(3, 4)». | When you print it, Python uses «__repr__», which the dataclass has written for you.
w dunder = short for double underscore, as in __len__ | dataclass = a class where Python writes the boring parts | operator = a sign such as + or == | frozen = cannot be changed after it is made
c «@dataclass(frozen=True)» writes __init__, __repr__ and __eq__ for you. | «Point(1) == Point(1)» is True, because a dataclass compares the values. | «Dataset» has only «__len__» and «__getitem__», yet «list(d)» and «"c" in d» work as well. | «field(default_factory=list)» gives every Run its own fresh list.
u PyTorch datasets use exactly these two methods. Dataclasses are good for settings and small records.
m Two underscores: Python calls it, not you. | By hand: len(x) secretly asks x.__len__(). | Many fields and hardly any code? @dataclass.

=== py-typing
i Look at the plugs behind your computer. Each has its own shape, so you cannot push the wrong cable in. Python has no such shapes. It lets you put text where a number should be and only complains later. Type hints are small labels that let your tools warn you early.
d You write the labels. A checker or your editor reads them and warns you before the program runs. It also uses them to suggest what you can type next.
s Write a function: «def mean(xs):» What is xs? Nobody knows. | Add a label: «xs: list[float]». Now it is clear. | Add the label for the result: «-> float | None». It gives a number, or None for an empty list. | Your editor now warns you if you call «mean("abc")». | Python itself ignores the labels and runs as before.
w type = the kind of a value, such as int or str | hint = a label that says which type you expect | None = Python's word for "nothing" | checker = a tool such as mypy that reads the hints
c «Callable[[float], float]» describes a function that takes one number and gives one number. | «Literal["train", "test"]» allows only these two words. | «mean.__annotations__» shows that the labels are stored but do nothing. | The last line reminds you that hints are not checked while the code runs.
u Larger projects, code you share with others, and web services, where the hints also check the incoming data.
m A label on the jar. It does not stop you from filling in salt. | By hand: def f(n: int) and then f("3") → Python runs it, only the checker complains. | Label what goes in and what comes out. The rest is extra.

=== py-itertools
i In a sushi bar the plates come by on a belt. You take one, eat it, and wait for the next. The kitchen does not have to prepare a thousand plates before you start. Python can hand out data in the same way, one item at a time.
d Each box is one small step. An item moves from left to right through all of them, and then the next one starts. No step needs to hold everything at once.
s «it = iter([10, 20])» makes the belt. | «next(it)» gives 10. The belt remembers where it is. | «next(it)» gives 20. | Now it is empty. «next(it, "done")» gives your backup word instead of an error. | A for loop does all of this for you behind the scenes.
w iterable = something you can loop over | iterator = the thing that remembers the place | lazy = works out a value only when you ask | cache = a memory for answers you already know
c «accumulate([1, 2, 3, 4])» gives running totals: 1, 3, 6, 10. | «combinations("ABC", 2)» gives every pair once: AB, AC, BC. | «islice(..., 5)» takes the first five from a stream that would never end. | «@lru_cache» remembers answers, so «ways(80)» is instant and not endless.
u Going through huge files, making all combinations of settings to try, and speeding up slow functions.
m The machine gives one piece at a time and forgets it. | By hand: pairs of A, B, C → AB, AC, BC. Three, not nine. | Used it once? It is empty now.

=== py-recursion
i You stand in a long queue and want to know your position. You ask the person in front: "What number are you?" They ask the one before them, and so on. The first person says "one". Then the answer comes back, plus one each time. Each person did only a tiny job. That is recursion.
d The top box asks for fib(4). It needs two smaller answers. Those need smaller ones again. Notice that the same small question appears more than once. That is wasted work.
s Ask for the total of [1, [2, 3]]. | The first item is a number, so it counts as 1. | The second item is a list. Ask the same function for its total. | Inside there are only numbers: 2 + 3 = 5. That answer goes back up. | 1 + 5 = 6. Done.
w recursion = a function that calls itself | base case = the small case you can answer at once | memoisation = write each answer down and reuse it | dynamic programming = solve the small cases first, then build up
c «if not isinstance(x, list): return x» is the base case. Without it the function would never stop. | «slow(20)» makes over 20,000 calls, because it repeats the same questions. | «fast» keeps answers in «memo», so each question is solved only once. | «coins» fills a list from small amounts to large ones, and each new amount uses the earlier results.
u Folders inside folders, comments under comments, decision trees, and many puzzles.
m Russian dolls: open, open, open, until the smallest one. | By hand: 4! = 4 × 3! = 4 × 3 × 2 × 1 = 24. | Without a smallest doll you never come back.

=== py-bigo
i You look for a word in a dictionary. You could start on page one and read every page. Or you could open the middle, see if you are too far, and halve the book again and again. Both ways work. For a small book it does not matter. For a million pages it is the difference between a second and a week.
d The line to the right is more data. The line up is more work. The flat line does not care about size. The steep curve looks harmless at first and then explodes.
s You have 1,000 names and want to know if one appears twice. | Compare every pair: about 500,000 comparisons. | Double the names to 2,000: now it is 2,000,000. Twice the data, four times the work. | Put the names in a set instead: 1,000 steps. | Double the names again: 2,000 steps. Twice the data, twice the work.
w Big O = how the work grows when the data grows | O(n) = grows in step with the data | O(n²) = double the data, four times the work | profiling = measuring which part takes the time
c «99_999 in data» walks through a list of 100,000 items. | «99_999 in as_set» jumps to the place and is thousands of times faster. | «has_dup_slow» has a loop inside a loop, so it compares all pairs. | «has_dup_fast» makes a set. If it is shorter than the list, something was double.
u Choosing between a list and a set, joining tables, and any code that is fine in the test but too slow with real data.
m Ask: twice as much data, how much longer? | By hand: n = 1,000 → n² is a million, n log n about 10,000. | A list inside a loop with "in"? Make it a set.

=== py-context
i You borrow a meeting room. You switch on the lights, use it, and switch them off when you leave. If the fire alarm rings, somebody still has to switch them off. A context manager is a room that always tidies itself, even in an emergency.
d There are three parts. Something is set up, your own code runs, and something is cleaned up. The last part happens always, also after an error.
s Write «with timer("sum"):» | The code before «yield» runs first and notes the start time. | Now your own block runs. | When it ends, or fails, the part after «finally» runs. | It prints how long your block took. You did not have to remember anything.
w with = the word that starts a context | set up = what happens before your code | clean up = what happens after it | finally = "do this in any case"
c «@contextmanager» turns a function with one «yield» into something you can use with «with». | «try ... finally» makes sure the time is printed even if your block crashes. | «Setting» changes a value for a short time and puts the old one back at the end. | «return False» in «__exit__» means errors are not hidden.
u Files, database connections, timing, temporary settings, and turning off gradient tracking in PyTorch.
m Borrow it, use it, and it brings itself back. | By hand: with open(...) ends → closed, also after an error. | Must something always be cleaned up? Write a with.

=== py-concurrency
i You put bread in the toaster and wait. While you wait, you can boil an egg and make tea. You are alone, but three things move forward. That works because toast needs waiting, not hands. If you had to cut 30 onions, you would need more people. Programs have the same two situations.
d Look at your task first. If it mostly waits, for example for a website, use the left side. If it mostly calculates, use the right side.
s You must load ten web pages, and each takes half a second. | One after the other takes five seconds. Most of that time you only wait. | Start ten threads. All ten wait at the same time. | After about half a second everything is there. | For heavy calculations this trick does not help. There you need several processes on several cores.
w thread = a helper inside the same program | process = a second program with its own memory | async = one worker that switches while waiting | GIL = the rule that only one thread runs Python code at a time
c «time.sleep(0.5)» plays the part of a slow website. | «ThreadPoolExecutor(10)» makes ten helpers, and «pool.map» gives them the work. | «ProcessPoolExecutor» uses several cores for the real calculations in «crunch». | «await asyncio.sleep(0.5)» says: I am waiting, do something else meanwhile.
u Calling many web services, asking an AI model many questions, loading pictures while a model trains, and large calculations.
m Toast needs waiting, onions need hands. | By hand: 10 pages, half a second each: one by one 5 s, ten at once 0.5 s. | Is the processor bored? Threads. Is it sweating? Processes.

=== py-memory
i Two people hold a balloon by two strings. If one lets go, it stays. If both let go, it flies away. Python keeps things in memory in the same way. As long as one name still holds on, the thing stays. When nobody holds it, it is removed.
d Both sides start from a list that contains lists. A shallow copy is a new box with the same things inside. A deep copy also makes new things inside.
s You have «table = [[1, 2], [3, 4]]». | Make a shallow copy and a deep copy. | Change the first number in table to 99. | The shallow copy shows 99 too, because the inner lists are shared. | The deep copy still shows 1. It is completely separate.
w reference = one string that holds the balloon | shallow copy = new outer box, same contents | deep copy = everything is new | garbage collector = the cleaner that removes what nobody uses
c «sys.getrefcount(a) - 1» counts how many names hold the list. Two names, so 2. | «copy.deepcopy(table)» copies every level. | The list of 100,000 numbers needs megabytes, NumPy only a few hundred kilobytes. | «__slots__» tells Python exactly which facts an object has, which saves memory when you have millions of them.
u When a program uses too much memory, when data changes by surprise, and when you work with very large tables.
m No name points to it any more? The cleaner comes. | By hand: a = [0] * 3; b = a[:] → changing b leaves a alone. | Memory is growing? Look for a list that only ever gets longer.

=== py-algos
i A good mechanic does not invent a new method for every car. She hears the noise and thinks: "I know this one." With programming puzzles it is the same. There are a few well-known tricks. Once you recognise which one fits, the hard part is over.
d Use the table like a doctor. Find what you see in the left column. The right column tells you which trick to try.
s The numbers are sorted: 1, 4, 7, 9, 12. You look for 9. | Look at the middle: 7. Too small, so forget everything up to 7. | Two numbers are left: 9 and 12. | Look at the middle again. It is 9, and you found it. | You needed two looks. With a billion numbers you would need about thirty.
w binary search = halve the search area each time | sliding window = move a frame along the data | stack = a pile where you take the top one first | queue = a line where the first one is served first
c In «search», «lo» and «hi» are the borders of the part that is left. | «longest_unique» moves the start forward when a letter repeats, and never goes back. | «balanced» puts opening brackets on a pile. A closing one must fit the one on top. | «steps» explores all places one step away, then two steps, and so on, so the first way it finds is the shortest.
u Search functions, maps and routes, top-ten lists, checking code for missing brackets, and coding puzzles.
m Sorted? Open the middle, like a dictionary. | By hand: find 7 in 1 3 5 7 9 11 → look at 5, then at 9, then at 7. | Two loops over sorted data? Try two fingers.
`);
