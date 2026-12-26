/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== py-comments | Comments and docstrings | 6 | comment, docstring, hash, documentation, help
> A comment tells the next reader why. Python itself skips it.
& vs: Weak comment: x = x + 1  # add one; says what we can see | Good comment: # the first day counts too; says why
Everything after # on a line is a comment. A **docstring** is a text in three quotes right under «def». Python keeps it, and «help()» shows it.
~~~
def area(width, height):
    """Return the area of a rectangle in square metres."""
    return width * height   # both must be in metres

print(area(3, 4))
print(area.__doc__)
~~~
% A sticky note on the fridge: "Milk is for the baby." It explains something you cannot see.
! An old comment that no longer fits is worse than none. Change it together with the code.
? When do you not need a comment? || When a good name says it already. «days_until_payment» needs no comment. «d» would need one every time.
@ What does Python do with a comment? | It skips it | It prints it | It checks it for mistakes | It runs it slowly || Comments are only for people.
@ Where does a docstring stand? | Directly under the def line | Above the def line | At the end of the file | Behind return || Only there does help() find it.
@ What should a comment explain? | Why something is done | What the plus sign does | Who invented Python | How fast the line is || The code already shows what happens.

=== py-input | Asking the user: input | 5 | input, keyboard, int, prompt, convert
> input() waits for the user and always gives you text, even if they type a number.
& flow: input > text "7" > int() > number 7
Between typing and calculating there is always one step: turn the text into a number with «int()» or «float()».
~~~
answer = "7"            # pretend that somebody typed this with input("How many? ")
print(answer * 3)       # text three times
print(int(answer) * 3)  # a number times three
price = float("2.50")
print(price + 1)
~~~
% A waiter writes your order on paper. "Two" on the paper is writing. The kitchen has to turn it into two plates.
! «"5" + 1» stops with a TypeError. Text and numbers do not mix.
? How do you handle someone typing "seven"? || int("seven") raises a ValueError. Catch it with try and except, say what you expect, and ask again in a loop.
@ What type does input() return? | str | int | float | It depends on the key || Always text.
@ What is "7" * 3? | "777" | 21 | An error | "7 7 7" || Text times a number repeats the text.
@ How do you get a number with a decimal point? | float("2.5") | int("2.5") | str(2.5) | number("2.5") || int cannot read a point.

=== py-print | print in detail | 6 | print, sep, end, f-string, output
> print can do more than one thing on a line: sep goes between, end goes behind.
& grid: call ; shows | print("a", "b") ; a b | print("a", "b", sep="-") ; a-b | print("a", end=" ") ; a, and the line stays open
Give print several things and it puts a space between them. With an f-string you decide everything yourself.
~~~
print("Ana", "Leo", "Mei", sep=" | ")
for i in range(3):
    print(i, end=" ")
print()
name, score = "Ana", 0.8765
print(f"{name:<8}{score:>8.1%}")
print(f"{score=}")
~~~
% A typewriter: end is the lever at the end of the line. Without it you keep typing on the same line.
! print shows something, but it does not give it back. A function that only prints returns None.
? Why is «f"{score=}"» handy? || It prints the name and the value together: score=0.8765. That is a very quick way to look inside a program.
@ What does end=" " do? | The next print continues on the same line | It adds a space in front | It ends the program | It deletes the line || Normally end is a line break.
@ What does {0.5:.0%} show? | 50% | 0.5% | 0.50 | 5% || The percent sign multiplies by 100.
@ What does print return? | None | The text | True | The number of letters || It shows, it does not give.

=== py-bool | True, False and what counts as true | 6 | bool, truthy, falsy, and, or, not
> Empty things and zero count as False. Everything else counts as True.
& grid: value ; counts as | 0 ; False | "" ; False | [] ; False | None ; False | "0" ; ==True== | [0] ; ==True==
**and** needs both sides. **or** needs one. **not** turns it around. Python stops as soon as the answer is clear.
~~~
cart = []
if not cart:
    print("Your cart is empty")
print(bool("0"), bool(0), bool([0]))
print(True and False, True or False)
name = "" or "guest"      # the first true thing
print(name)
print(True + True)        # True is 1
~~~
% A lamp with two switches in a row (and) glows only if both are on. With two switches side by side (or), one is enough.
! «if x == 1 or 2» is always true, because 2 alone counts as true. Write «if x in (1, 2)».
? What does "a and b" give if a is 0? || It gives 0, not False. and and or give back one of the two values, and the other side is not even looked at.
@ Which one counts as False? | An empty list | "False" | -1 | [0] || The text "False" is not empty, so it is true.
@ not (True and False) is | True | False | None | An error || The inside is False, and not turns it around.
@ What is sum([True, True, False])? | 2 | 0 | 3 | An error || True counts as 1.

=== py-none | None: nothing there yet | 6 | none, is, missing, default
> None means "no value". Ask for it with «is None».
& vs: None: no answer yet; not a number, not a text | 0 or "": an answer; the answer is zero or empty
A function without return gives None. Many tools give None when they find nothing.
~~~
def find(name, people):
    for p in people:
        if p == name:
            return p

r = find("Zoe", ["Ana", "Leo"])
print(r)
if r is None:
    print("nobody with that name")
print({"a": 1}.get("b"))
~~~
% An empty form field. You do not know if the person has zero children or just forgot to fill it in.
! «NoneType has no attribute ...» means: something you expected to exist is None. Look where it came from.
? Why «is None» and not «== None»? || There is only one None in Python, so is asks exactly the right question. == can be changed by classes. With NumPy arrays, == None even gives a whole array.
@ What does a function without return give? | None | 0 | An empty text | An error || Python adds return None.
@ How do you check for None? | x is None | x = None | x.none() | None(x) || is compares the thing itself.
@ What does {}.get("a") give? | None | An error | 0 | False || get is polite. Square brackets would raise an error.

=== py-casting | Turning one type into another | 5 | convert, int, float, str, list, cast
> The name of a type is also a function that makes that type: int(), str(), list().
& flow: "3.7" > float: 3.7 > int: 3 > str: "3"
int() cuts off, it does not round. For rounding there is «round()».
~~~
print(int("42") + 1, float("3.5"), str(7) + "!")
print(int(3.99), round(3.99), int(-3.99))
print(list("tea"), set([1, 1, 2]), tuple([1, 2]))
print(dict([("a", 1), ("b", 2)]))
print(int("101", 2), int("ff", 16))
~~~
% Pouring water from a jug into a cup. The water stays the same, but what does not fit is lost.
! «int("3.7")» is an error. First float, then int.
? Why does round(2.5) give 2? || Python rounds halves to the next even number. Over many numbers that is fairer, because it does not always go up. round(3.5) gives 4.
@ What is int(9.99)? | 9 | 10 | 9.9 | An error || It cuts off the part after the point.
@ What is list("hi")? | ['h', 'i'] | ['hi'] | 'hi' | An error || A text is a row of letters.
@ What does int("101", 2) do? | Reads it as a binary number: 5 | Multiplies by 2 | Gives 202 | Rounds to 2 places || The second number is the base.

=== py-while | while: repeat until it is done | 6 | while, loop, condition, endless
> A while loop goes on as long as its question is true.
& cycle: ask the question > do the work > change something
Use «for» when you know how many times, and «while» when you only know when to stop.
~~~
money, year = 100, 0
while money < 200:
    money *= 1.07
    year += 1
print(f"doubled after {year} years: {money:.0f}")

n = 27
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps, "steps to 1")
~~~
% Stirring soup until it is thick. You do not count the turns, you look at the soup.
! If nothing changes inside the loop, it never ends. Something in the question must change.
? How do you ask again until the input is right? || «while True:» with a «break» as soon as the answer is good. The loop runs at least once, and the way out stands clearly in the middle.
@ When does while stop? | When the condition is False | After 10 rounds | When the list is empty | Never || The question is asked again before each round.
@ What is the danger? | A loop that never ends | Too few letters | Lost files | Wrong types || If the condition stays true, it goes on forever.
@ Which one suits "add up a list of 20 numbers"? | for | while | if | try || You know what to go through.

=== py-break | break, continue and loop else | 6 | break, continue, else, loop
> break leaves the loop. continue skips the rest of this round.
& flow: next item > skip it?: continue > found it?: break > do the work
A loop can even have an «else». It runs only if there was no break. That is perfect for "not found".
~~~
for n in [3, 8, -1, 5, 12]:
    if n < 0:
        continue          # skip this one
    if n > 10:
        print("found", n)
        break             # we are done
    print("look at", n)
else:
    print("nothing above 10")
~~~
% Looking for your keys: "Not in this pocket, next" is continue. "Here they are!" is break.
! break leaves only the innermost loop. With two loops the outer one goes on.
? How do you leave two loops at once? || Put them into a function and use return. That is clearer than flags that you have to check.
@ What does continue do? | Goes on with the next round | Ends the loop | Starts the loop again from the front | Ends the program || The rest of this round is left out.
@ When does the else of a loop run? | If no break happened | Always | If a break happened | After each round || Think of it as "no break".
@ What does break end? | The innermost loop | All loops | The function | The if || Only the loop it stands in.

=== py-range | range: counting made easy | 6 | range, start, stop, step
> range(start, stop, step) counts from start and stops before stop.
& cells: 2 5 8 *11* | range(2, 11, 3) gives 2, 5, 8 and stops before 11
range does not store the numbers. It works them out when you ask, so range of a billion needs no memory.
~~~
print(list(range(5)))
print(list(range(2, 11, 3)))
print(list(range(5, 0, -1)))
print(len(range(0, 100, 7)), 49 in range(0, 100, 7))
for i in range(3):
    print("round", i + 1)
~~~
% Stairs: where do you start, where must you not step any more, and how many steps do you take at once?
! range(5) does not contain 5. It has five numbers: 0, 1, 2, 3, 4.
? Why is the end not included? || Then len(range(a, b)) is simply b - a, and two ranges fit together without a gap: range(0, 5) and range(5, 10).
@ What does list(range(1, 4)) give? | [1, 2, 3] | [1, 2, 3, 4] | [0, 1, 2, 3] | [1, 4] || Stop is not included.
@ How do you count down from 3 to 1? | range(3, 0, -1) | range(3, 1) | range(1, 3, -1) | range(-3) || The stop is 0, so 1 is still in.
@ How many numbers are in range(10, 20)? | 10 | 11 | 9 | 20 || 20 minus 10.

=== py-enumzip | enumerate and zip | 6 | enumerate, zip, index, pairs, loop
> enumerate gives you the number and the thing. zip walks through two lists side by side.
& grid: tool ; you write ; you get | enumerate ; enumerate(["a","b"]) ; (0, a) (1, b) | zip ; zip([1,2], ["x","y"]) ; (1, x) (2, y)
You almost never need «for i in range(len(x))». These two are easier to read.
~~~
names, scores = ["Ana", "Leo", "Mei"], [90, 75, 82]
for place, name in enumerate(names, start=1):
    print(place, name)
for n, s in zip(names, scores):
    print(f"{n}: {s}")
print(dict(zip(names, scores)))
print(list(zip(*[[1, 2, 3], [4, 5, 6]])))   # turn a table around
~~~
% enumerate is the number you pull at the bakery. zip is the zipper of your jacket: left, right, left, right.
! zip stops at the shorter list without a word. «zip(a, b, strict=True)» complains instead.
? How do you undo a zip? || With zip(*pairs). The star hands over each pair as an own argument, and zip puts all the first and all the second things together again.
@ What does enumerate(x, start=1) change? | Counting begins at 1 | It skips the first | It takes one item | It sorts || The things stay the same.
@ zip([1, 2, 3], ["a", "b"]) has how many pairs? | 2 | 3 | 5 | 6 || The shorter one decides.
@ What makes a dict from two lists? | dict(zip(keys, values)) | dict(keys, values) | keys + values | zip(dict) || zip gives the pairs.

=== py-aggregate | sum, min, max, any, all | 5 | sum, min, max, any, all, len
> Five small functions replace most counting loops.
& hub: a list of numbers | sum: add all | min and max: the ends | any: is one true? | all: are all true? | len: how many?
Together with a short expression in brackets they answer whole questions.
~~~
prices = [4, 12, 7, 30]
print(sum(prices), min(prices), max(prices), sum(prices) / len(prices))
print(any(p > 20 for p in prices), all(p > 5 for p in prices))
print(sum(p > 5 for p in prices), "cost more than 5")
people = [("Ana", 31), ("Leo", 25)]
print(min(people, key=lambda p: p[1]))
print(max([], default=0))
~~~
% any asks: "Is there a doctor here?" One is enough. all asks: "Is everybody on the bus?"
! all([]) is True and any([]) is False. With nobody on the bus, nobody is missing.
? How do you find the longest word? || max(words, key=len). The key says what to compare, and you still get the word itself back.
@ any([False, True]) is | True | False | 1 | An error || One is enough.
@ How do you count values above 5? | sum(x > 5 for x in a) | len(x > 5) | count(5) | any(a > 5) || Each True counts as 1.
@ max([]) gives | an error, unless you set default | 0 | None | [] || There is nothing to choose from.

=== py-floats | Why 0.1 + 0.2 is not 0.3 | 5 | float, rounding, decimal, precision
> Computers store decimal numbers in twos, so some are only almost right.
& plot: number of additions of 0.1; mistake in 10^-16|the mistake grows: 1,0 3,0.5 6,1.1 8,1.1 10,1.1
Most of the time you never see it. It matters when you compare with «==» or work with money.
~~~
print(0.1 + 0.2, 0.1 + 0.2 == 0.3)
import math
print(math.isclose(0.1 + 0.2, 0.3))
from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))
print(round(2.675, 2), 10**16 + 1.0)
print(int(19.99 * 100), round(19.99 * 100))
~~~
% One third as 0.333. However many threes you write, it is never exactly a third. The computer has the same trouble with a tenth.
! Never compare floats with ==. Ask if they are close.
? How should you store money? || As whole cents, or as Decimal made from text. Decimal(0.1) from a float brings the old mistake along.
@ What is 0.1 + 0.2 == 0.3? | False | True | An error | None || The left side is a tiny bit larger.
@ How do you compare two floats? | math.isclose(a, b) | a == b | a is b | str(a) == str(b) || It allows a tiny difference.
@ What suits money best? | Whole cents or Decimal | float | bool | Text || Then nothing gets lost.

=== py-errors-read | Reading an error message | 6 | error, traceback, exception, line, typeerror
> Read an error from the bottom up: what happened, then where.
& stack: Traceback: the way that led there | File "shop.py", line 12: the place | TypeError: what went wrong | "can only join str": the reason
The last line names the kind of error and the reason. The lines above it show the way, the newest at the bottom.
~~~
import traceback
def total(items):
    return sum(items)
try:
    total([1, 2, "3"])
except TypeError as e:
    print(type(e).__name__, "->", e)
for bad in ("int('x')", "[1][5]", "{}['a']", "undefined"):
    try: eval(bad)
    except Exception as e: print(f"{bad:<12} {type(e).__name__}: {e}")
~~~
% A smoke alarm with a display: "Kitchen, burnt toast." It is loud, but it helps you.
! The marked line is where it broke, not always where the mistake is. The wrong value may have come in much earlier.
? What do KeyError, IndexError and AttributeError tell you? || KeyError: this key is not in the dict. IndexError: the list is shorter than you think. AttributeError: this thing does not have what stands after the dot. Often it is None.
@ Where do you start reading? | At the last line | At the first line | In the middle | Nowhere || The last line says what happened.
@ What does IndexError mean? | The position does not exist in the list | The key is missing | A type is wrong | The file is missing || A list of 3 has the places 0 to 2.
@ What does NameError often mean? | A typo in a name | A lost file | Too much memory | No internet || Python does not know this name.

=== py-nested | Lists in lists, dicts in dicts | 6 | nested, json, list of dicts, access
> Go in one door at a time: each pair of brackets opens the next level.
& nest: order | customer: name, city | items: a list | item 0: price
Real data is almost always nested. A list of dicts is the most common form, and it is what APIs send.
~~~
order = {
    "customer": {"name": "Ana", "city": "Austin"},
    "items": [{"name": "pen", "price": 2, "n": 5}, {"name": "cup", "price": 8, "n": 1}],
}
print(order["customer"]["name"])
print(order["items"][0]["price"])
print(sum(i["price"] * i["n"] for i in order["items"]))
print(order.get("discount", {}).get("percent", 0))
grid = [[0] * 3 for _ in range(2)]
grid[0][1] = 5
print(grid)
~~~
% A cupboard with drawers, and in the drawers there are boxes. "Second drawer, blue box, the key."
! «[[0] * 3] * 2» makes the same row twice. Change one and both change. Use the comprehension.
? How do you read a deep value that may be missing? || Chain get with an empty dict: d.get("a", {}).get("b"). Or catch KeyError once around the whole line.
@ order["items"][0] is | the first item | the word items | the number of items | an error || First into items, then to place 0.
@ What does [[0] * 2] * 3 do wrong? | All rows are the same list | It makes a flat list | It is an error | It makes 3 columns || The outer star copies the reference.
@ What is the usual form of API data? | Dicts and lists inside each other | Only text | Only tuples | Tables with borders || That is JSON.

=== py-strmethods | The most useful text methods | 5 | split, join, strip, replace, startswith, lower
> Text methods never change the text. They give you a new one.
& flow: "  Ana,Leo " > strip > split(",") > ["Ana", "Leo"] > join(" and ")
With five of them you can clean most messy text: strip, lower, replace, split and join.
~~~
raw = "  Ana LEO; mei  "
names = [n.strip().title() for n in raw.replace(" LEO", "; leo").split(";")]
print(names)
print(" and ".join(names))
print("report_2026.csv".endswith(".csv"), "a-b-c".split("-", 1))
print("42".isdigit(), "tea" in "steam", "banana".count("an"))
print("file.tar.gz".removesuffix(".gz"), "x=5=6".partition("="))
~~~
% A photocopier with buttons. The original stays in your hand, the copy has the changes.
! «name.strip()» alone does nothing visible. You must keep the result: «name = name.strip()».
? Why does join belong to the separator? || Because the separator knows how to glue any list of texts. ", ".join(list) reads as: the comma joins the list.
@ What does " a ".strip() give? | "a" | " a" | "a " | " a " || Spaces go away on both sides.
@ What does "a,b".split(",") give? | ['a', 'b'] | "a b" | ('a', 'b') | 'ab' || A list of the parts.
@ How do you make one text from a list? | "-".join(l) | l.join("-") | l + "-" | str(l) || The glue comes first.

=== py-notebook | Notebooks: Jupyter and friends | 6 | jupyter, notebook, cell, kernel, colab
> A notebook runs small pieces of code one by one and keeps the results next to them.
& flow: cell 1: load data > cell 2: look > cell 3: chart > text: what I see
The **kernel** remembers everything you have run, in the order you ran it, not in the order on the page.
~~~
# what goes wrong when you run cells out of order
memory = {}

def cell_1():
    memory["price"] = 10

def cell_2():
    memory["price"] *= 2

cell_1()
cell_2()
cell_2()  # somebody pressed cell 2 twice
print(memory["price"], "instead of 20")
~~~
% A kitchen where nobody cleans up between two dishes. The salt from before is still in the pan.
! A notebook that worked yesterday can fail today, because a cell was deleted that the memory still knew. Press "Restart and run all" before you share it.
? When should code leave the notebook? || When you use it twice or others depend on it. Then it moves into a .py file with functions and tests, and the notebook only calls it.
@ What does the kernel do? | It runs the code and remembers the variables | It saves the file | It draws the page | It checks spelling || Restart it and everything is forgotten.
@ What should you do before sharing? | Restart and run all | Delete all text | Press the last cell twice | Rename it || Then you know it works from the top.
@ What are notebooks best for? | Trying out and explaining | Large programs | Phone apps | Passwords || You see code, result and text together.

=== py-args | Flexible arguments: defaults, *args, **kwargs | 6 | args, kwargs, default, keyword, star
> One star collects extra values in a tuple. Two stars collect extra names in a dict.
& grid: you call ; the function sees | f(1, 2, 3) ; args = (1, 2, 3) | f(a=1, b=2) ; kwargs = {a: 1, b: 2}
The same stars work the other way round: they hand over a list or a dict piece by piece.
~~~
def order(dish, *extras, spicy=False, **notes):
    print(dish, extras, spicy, notes)

order("soup")
order("pizza", "cheese", "olives", spicy=True, table=7)
nums = [3, 4]
opts = {"spicy": True}
order("rice", *nums, **opts)

def add(item, box=None):
    box = [] if box is None else box
    box.append(item)
    return box

print(add(1), add(2))
~~~
% Ordering food: the dish is required, extras as many as you like, and at the end the notes "no onions, table 7".
! Never use a list as a default: «def f(x, box=[])». This one list is shared by all calls. Use None.
? What does a lone star do in def f(a, *, b)? || Everything after it must be named: f(1, b=2). That protects you from mixing up two numbers.
@ What type is args? | tuple | list | dict | str || It cannot be changed.
@ f(**{"x": 1}) is the same as | f(x=1) | f("x", 1) | f({"x": 1}) | f(1, x) || The dict is taken apart into names.
@ Why not box=[] as a default? | All calls share the same list | It is slow | It is a syntax error | Lists cannot be arguments || The default is made only once.

=== py-lambda | lambda, map and filter | 6 | lambda, map, filter, key, anonymous
> A lambda is a tiny function without a name, for one place only.
& flow: [3, 8, 5] > filter: over 4 > [8, 5] > map: * 10 > [80, 50]
Its real home is the «key» of sorted, min and max. For map and filter a comprehension is often easier to read.
~~~
people = [("Ana", 31), ("Leo", 25), ("Mei", 28)]
print(sorted(people, key=lambda p: p[1]))
print(sorted(people, key=lambda p: (-p[1], p[0])))
nums = [3, 8, 5]
print(list(map(lambda n: n * 10, filter(lambda n: n > 4, nums))))
print([n * 10 for n in nums if n > 4])
~~~
% A note "ring twice" for the postman today. You do not print a sign for one day.
! Lambdas in a loop all see the last value of the loop variable. Fix it with «lambda x, n=n: ...».
? When is def better? || When it needs more than one expression, when you use it twice, or when a name would explain it. A lambda has no docstring and shows up as <lambda> in errors.
@ What can a lambda contain? | One expression | Several lines | A loop with break | A class || The value of the expression is returned.
@ What does map do? | Applies a function to every item | Draws a map | Keeps some items | Sorts || filter is the one that keeps some.
@ What is the most common use? | As key for sorting | As a main program | For reading files | As a class || sorted(x, key=lambda ...)

=== py-match | match: many cases, one look | 6 | match, case, pattern, structural
> match compares the shape of a value with several patterns and takes the first that fits.
& tree: message | ["go", place]: walk there | ["buy", thing, n]: pay | _: I did not understand
It is more than a switch. A pattern can take the value apart and give the pieces names.
~~~
def act(cmd):
    match cmd.split():
        case ["go", place]:            return f"walking to {place}"
        case ["buy", thing, n] if int(n) > 0: return f"{n} x {thing}"
        case ["stop" | "quit"]:        return "bye"
        case _:                        return "what?"
for c in ("go home", "buy tea 3", "quit", "sing a song"):
    print(act(c))

match {"type": "circle", "r": 2}:
    case {"type": "circle", "r": r}: print("area", round(3.1416 * r * r, 2))
~~~
% A sorting machine for coins: each coin falls through the first hole that has its shape.
! A plain name in a case always fits and catches the value. «case red:» does not compare with a variable red.
? When is a dictionary better? || When you only look up fixed values: {"a": 1}[x]. match pays off when the shapes differ, as in messages or parsed JSON.
@ What does case _ mean? | Everything else | An underscore | Nothing | An error || It always fits, so it comes last.
@ Which case is taken? | The first that fits | The best one | All that fit | The last one || The order matters.
@ What does case [a, b] do? | Fits two things and names them | Creates a list | Compares with the names a and b | Fits any list || The pieces get names.

=== py-copying | Copy or same thing? Shallow and deep | 6 | copy, deepcopy, reference, mutable, alias
> An equals sign gives a second name, not a second thing.
& vs: b = a: two names; one list | b = a.copy(): two lists; the inner things are still shared | deepcopy(a): everything is new
A shallow copy makes a new outer box. The things inside are the same as before.
~~~
import copy

a = [1, [2, 3]]
b, c, d = a, a.copy(), copy.deepcopy(a)
a.append(9)
a[1].append(4)
print("same   ", b)
print("shallow", c)
print("deep   ", d)
print(b is a, c is a, c[1] is a[1], d[1] is a[1])
~~~
% You copy your address book. The book is new, but the friends in it are the same people. When Ana moves, she moves in both.
! Functions get the thing itself, not a copy. If they change your list, it is changed for everybody.
? When do you need deepcopy? || When there are changeable things inside changeable things, and you want to change them on their own. It is slower, so often it is better to build the new object directly.
@ What does b = a do for a list? | It gives a second name | It copies the list | It empties a | It is an error || Both names lead to the same list.
@ What does a.copy() share with a? | The inner objects | Nothing | The length | The name || Only the outer list is new.
@ How do you check for the same object? | a is b | a == b | a in b | copy(a, b) || == only compares the content.

=== py-try | try, except, else, finally | 6 | try, except, finally, else, exception
> Try it. If it fails in a way you expect, do something sensible.
& flow: try: risky work > except: what to do if it fails > else: only if all went well > finally: always
Catch only the errors you can handle, and keep the try block short.
~~~
def read_age(text):
    try:
        age = int(text)
    except ValueError:
        return f"'{text}' is not a number"
    else:
        return f"{age} years" if age >= 0 else "not yet born?"
    finally:
        print("checked", text)

print(read_age("31"))
print(read_age("abc"))
try:
    {}["x"]
except (KeyError, IndexError) as e:
    print(type(e).__name__, e)
~~~
% A net under the rope: it is there for falls. It should not catch the birds as well.
! «except:» without a name also hides typing mistakes and Ctrl+C. Write the kind of error.
? Is it better to ask first or to try? || In Python trying is common: try int(x). Asking first needs two looks, and between them something can change, for example a file that is deleted.
@ When does finally run? | Always | Only after an error | Only without an error | Never || It is for cleaning up.
@ When does else run? | If there was no error | After each error | Always | Before try || It keeps the try block short.
@ Why not a bare except? | It hides mistakes you should see | It is slower | It is not allowed | It catches nothing || Name the errors you expect.

=== py-raise | Raising your own errors | 5 | raise, exception, custom, validation
> Raise an error early, with a clear sentence, when something cannot be right.
& flow: value comes in > is it possible? > no: raise > yes: go on
A program that stops with a good message is better than one that goes on with nonsense.
~~~
class NotEnoughMoney(Exception):
    def __init__(self, need, have):
        super().__init__(f"need {need}, but there is only {have}")
        self.missing = need - have

def pay(balance, price):
    if price <= 0:
        raise ValueError(f"price must be positive, got {price}")
    if price > balance:
        raise NotEnoughMoney(price, balance)
    return balance - price

print(pay(50, 20))
for p in (-1, 80):
    try: pay(50, p)
    except NotEnoughMoney as e: print("missing", e.missing)
    except ValueError as e: print("wrong:", e)
~~~
% The baker says "This oven is not hot enough" before he puts the bread in, not after.
! Do not raise a plain Exception. The caller cannot tell it apart from anything else.
? What does «raise X from e» do? || It keeps the first error as the cause. In the message you see both: the technical one and yours in plain words.
@ When should you raise? | As early as possible | At the end | Never | Only at night || The nearer to the cause, the easier to find.
@ What makes a good message? | What was expected and what came | Only the word error | A number | Nothing || Then nobody has to guess.
@ Which built-in fits a wrong value? | ValueError | KeyError | TypeError | OSError || TypeError is for the wrong type.

=== py-random | The random module | 6 | random, choice, shuffle, seed, sample
> random gives you chance for games and tests. secrets gives you chance for passwords.
& grid: you want ; you write | a die ; randint(1, 6) | one of these ; choice(list) | three different ones ; sample(list, 3) | a new order ; shuffle(list)
With a seed you get the same "chance" again. That is good for tests.
~~~
import random, secrets

random.seed(7)
print(random.randint(1, 6), random.choice(["tea", "coffee"]))
deck = list(range(10))
random.shuffle(deck)
print(deck)
print(random.sample(range(1, 50), 6))
print(random.choices(["win", "lose"], weights=[1, 9], k=5))
print(len(secrets.token_hex(8)), "signs for a real password")
~~~
% random is a deck of cards that you can stack yourself. secrets is a deck that nobody can stack.
! shuffle changes the list and returns None. «x = random.shuffle(x)» loses your list.
? Why not random for passwords? || Its numbers follow from the ones before. Someone who sees enough of them can work out the next. secrets uses the randomness of the operating system.
@ Does randint(1, 6) include the 6? | Yes | No | Only sometimes | Only with a seed || randint is one of the few that includes both ends.
@ sample or choices: which never repeats? | sample | choices | Both | Neither || choices puts everything back.
@ What does random.shuffle(x) return? | None | The new list | A copy | True || It changes x itself.

=== py-mathmod | math and statistics: tools that are already there | 5 | math, statistics, sqrt, mean, ceil, gcd
> Before you write a formula, look if math or statistics has it.
& hub: math | ceil, floor: up and down | sqrt, hypot: roots | log, exp | gcd, lcm: common divisors | comb, factorial: counting
statistics does mean, median and stdev without any other package.
~~~
import math, statistics as st
print(math.ceil(7.1), math.floor(-7.1), math.isqrt(50))
print(math.hypot(3, 4), math.log2(1024), math.comb(49, 6))
print(math.gcd(12, 18), math.lcm(4, 6), math.prod([2, 3, 4]))
data = [2, 4, 4, 5, 10]
print(st.mean(data), st.median(data), st.mode(data), round(st.stdev(data), 2))
print(math.inf > 10**100, math.fsum([0.1] * 10))
~~~
% The toolbox that came with the house. Look inside before you buy a hammer.
! math works with single numbers. For whole arrays use NumPy.
? Why does math.fsum exist? || If you add 0.1 ten times in a loop you get 0.9999999999999999. fsum keeps track of the small mistakes and gives 1.0. Newer versions of Python do the same in sum().
@ What is math.floor(-7.1)? | -8 | -7 | 7 | -7.1 || Down means towards the smaller number.
@ What is math.isqrt(50)? | 7 | 7.07 | 25 | 8 || The whole part of the root.
@ Which module has the median? | statistics | math | random | numbers || from statistics import median

=== py-format | Formatting numbers and columns | 5 | format, f-string, align, round, thousands
> After the colon in an f-string you say how the value should look.
& grid: you write ; you get | {3.14159:.2f} ; 3.14 | {1234567:,} ; 1,234,567 | {7:03d} ; 007 | {"tea":>6} ; "   tea"
The order is: fill, direction, width, comma, places, kind. You rarely need more than two of them.
~~~
rows = [("tea", 3.5, 1200), ("coffee", 4.25, 98000)]
for name, price, sold in rows:
    print(f"{name:<8}{price:>7.2f}{sold:>10,}")
print(f"{0.256:.1%} {255:x} {5:08b} {1.5e-7:.1e}")
w = 12
print(f"{'middle':*^{w}}")
~~~
% Setting a table: every plate gets the same room, small or large.
! Formatting makes text. Calculate first, format only when you show it.
? How do you put a variable width into the format? || With a second pair of curly brackets: {x:>{w}}. The inner one is filled in first.
@ What does {2.0:.1f} show? | 2.0 | 2 | 2.00 | 0.2 || One place after the point.
@ Which sign means right? | > | < | ^ | = || The arrow points to where the text goes.
@ What does {5:03d} show? | 005 | 5.000 | 500 | 3 5 || Filled with zeros to three places.

=== py-unicode | Letters, bytes and encodings | 5 | unicode, utf-8, encoding, bytes, decode
> Files contain bytes. An encoding says which bytes stand for which letters.
& flow: "é" > encode utf-8 > 2 bytes: c3 a9 > decode utf-8 > "é"
Use UTF-8 everywhere. If you see "Ã©" instead of "é", someone read UTF-8 with the wrong table.
~~~
s = "café 😀"
b = s.encode("utf-8")
print(len(s), "signs,", len(b), "bytes")
print(b.decode("utf-8") == s, "é".encode("utf-8").decode("latin-1"))
print(ord("A"), chr(233), "\u00e9" == "e\u0301")
import unicodedata
print(unicodedata.normalize("NFC", "e\u0301") == "\u00e9")
print("STRASSE".casefold() == "straße".casefold())
~~~
% A secret alphabet: the message is only right if both sides use the same table.
! Always write «open(path, encoding="utf-8")». Without it, old Windows systems guess something else.
? Why can two equal looking texts be different? || é can be one sign or an e plus an accent. normalize brings both into the same form before you compare.
@ What does encode do? | Text to bytes | Bytes to text | Makes it secret | Makes it shorter || decode goes back.
@ How many bytes has an emoji in UTF-8? | Usually 4 | 1 | 2 | 8 || Common English letters need only 1.
@ What should be your first choice? | UTF-8 | Latin-1 | ASCII | UTF-32 || It knows every sign and is used everywhere.

=== py-enum | Enums: a fixed set of choices | 5 | enum, constant, choice, member
> An enum gives names to a small, fixed list of possible values.
& hub: Status | NEW | PAID | SENT | BACK
Text like "payed" with a typo goes unnoticed. «Status.PAYED» stops at once.
~~~
from enum import Enum, IntEnum, auto
class Status(Enum):
    NEW = "new"
    PAID = "paid"
    SENT = "sent"
class Level(IntEnum):
    LOW = 1
    HIGH = 2
s = Status("paid")
print(s, s.name, s.value, s is Status.PAID)
print([x.name for x in Status], Level.HIGH > Level.LOW)
try: Status("payed")
except ValueError as e: print(e)
~~~
% Traffic lights: red, yellow, green. There is no "a bit red".
! «Status.PAID == "paid"» is False. Compare members with members, or use .value.
? Why not simply constants like PAID = "paid"? || Constants do not tell you which values belong together. With an enum you can loop over all choices, and type checkers find missing cases.
@ What does Status("paid") do? | Finds the member with this value | Makes a new status | Returns text | An error || A wrong value raises ValueError.
@ What gives you all members? | list(Status) | Status.all() | Status[] | dir(Status) || Enums can be looped over.
@ When is an enum right? | A small, fixed set of choices | User names | Prices | Long texts || Things that change often do not belong in it.

=== py-inherit | Inheritance: a class built on another | 6 | inheritance, super, override, parent, child
> A child class takes everything from its parent and changes only what is different.
& tree: Account | SavingsAccount: adds interest | StudentAccount: no fee
**super()** calls the version of the parent. Use inheritance only if you can say "is a".
~~~
class Account:
    fee = 2

    def __init__(self, owner, balance=0):
        self.owner, self.balance = owner, balance

    def take(self, x):
        self.balance -= x + self.fee

class Student(Account):
    fee = 0

class Savings(Account):
    def __init__(self, owner, balance=0, rate=0.03):
        super().__init__(owner, balance)
        self.rate = rate

    def year(self):
        self.balance *= 1 + self.rate

for a in (Account("Ana", 100), Student("Leo", 100), Savings("Mei", 100)):
    a.take(10)
    print(type(a).__name__, a.balance, isinstance(a, Account))
~~~
% A recipe for cake, and a note: "like the basic cake, but with lemon."
! Deep family trees are hard to follow. Two levels are usually enough.
? "Is a" or "has a"? || A savings account is an account: inherit. A car has an engine: keep the engine as an attribute. When in doubt, take "has a", because it is easier to change later.
@ What does super().__init__() do? | Runs the start of the parent | Creates a parent object | Deletes the child | Nothing || So the parent can set its own attributes.
@ What happens if the child has the same method? | The child's version is used | The parent's version is used | Both run | An error || That is overriding.
@ When is inheritance wrong? | When it is "has a" | When it is "is a" | With two classes | With numbers || Then an attribute is better.

=== py-property | Properties and class methods | 6 | property, classmethod, staticmethod, setter
> A property looks like a value but runs a function when you read or set it.
& grid: decorator ; first argument ; use | @property ; self ; a value that is worked out | @classmethod ; cls ; another way to make one | @staticmethod ; none ; a helper that lives here
So you can begin with simple attributes and add checks later, without changing the code that uses them.
~~~
class Temperature:
    def __init__(self, c):
        self.c = c

    @property
    def c(self):
        return self._c

    @c.setter
    def c(self, v):
        if v < -273.15:
            raise ValueError("colder than possible")
        self._c = v

    @property
    def f(self):
        return self._c * 9 / 5 + 32

    @classmethod
    def from_f(cls, f):
        return cls((f - 32) * 5 / 9)

t = Temperature.from_f(212)
print(t.c, t.f)
t.c = 20
print(t.f)
try:
    t.c = -300
except ValueError as e:
    print(e)
~~~
% The fuel gauge: you just read it, and somewhere behind it something measures.
! A property should be quick. Nobody expects that reading a value takes ten seconds.
? Why use a classmethod for a second way to create something? || Because cls is the class that was called. A child class then gets an object of its own kind, not of the parent's.
@ How do you read a property? | t.f | t.f() | t["f"] | get(t, f) || Without brackets.
@ What does the setter do? | Checks or changes a value when it is set | Reads the value | Deletes it | Makes a class || It runs at t.c = 20.
@ What does a classmethod get first? | The class | The object | Nothing | The parent || It is called cls by custom.

=== py-main | if __name__ == "__main__" | 6 | main, name, import, script, module
> This line separates "started directly" from "imported by someone else".
& tree: tools.py | python tools.py: name is __main__, so main() runs | import tools: name is tools, so nothing starts
Python runs a file from top to bottom, also when it is only imported. Whatever stands outside of functions happens at once.
~~~
source = '''
print("top of the file, __name__ is", __name__)
def double(x): return 2 * x
if __name__ == "__main__":
    print("started directly:", double(4))
'''
exec(source, {"__name__": "__main__"})
module = {"__name__": "tools"}
exec(source, module)
print("imported, and used:", module["double"](21))
~~~
% A cook at home cooks for himself. When a friend asks him for the recipe, he should not start cooking on the phone.
! Without this line, an import can start a training run or delete files.
? Why put the work into a function main()? || Then its variables do not float around in the whole file, and a test can call main() too.
@ What is __name__ in a file you start? | "__main__" | The file name | None | "main.py" || When imported, it is the name of the module.
@ What happens at import? | The whole file runs once | Nothing | Only functions run | The main part runs || That is why the guard matters.
@ What belongs under the guard? | Starting the program | All functions | All imports | The docstring || Functions stay outside, so others can use them.

=== py-subprocess | Starting other programs | 6 | subprocess, run, shell, command, output
> subprocess.run starts another program, waits for it, and gives you what it printed.
& flow: your program > run(["git", "status"]) > other program works > text and return code
Give the command as a list. A return code of 0 means that all went well.
~~~norun
import subprocess
r = subprocess.run(["git", "log", "--oneline", "-3"], capture_output=True, text=True)
print(r.returncode)
print(r.stdout)
subprocess.run(["python", "train.py"], check=True, timeout=600)
~~~
% Asking a colleague to do something: you wait, you get the result, and you ask if it worked.
! «shell=True» with text from a user is dangerous. Someone could type "; rm -rf /".
? What does check=True do? || It raises an error if the return code is not 0. Without it, a failed step goes unnoticed and your program carries on.
@ What does return code 0 mean? | It worked | It failed | No output | It is still running || Everything else is a problem.
@ Why a list and not one text? | Spaces and special signs are safe | It is faster | It is shorter | Lists are prettier || Nothing is read as a command by mistake.
@ What does capture_output=True do? | Gives you the output as a value | Shows it on the screen | Saves it in a file | Hides errors || You find it in r.stdout and r.stderr.

=== py-hashlib | Hashes: a fingerprint for data | 6 | hash, sha256, checksum, md5, fingerprint
> A hash turns data of any size into a short, fixed fingerprint. The same data always gives the same one.
& flow: a file of 3 GB > sha256 > 64 signs
Change one letter and the whole fingerprint changes. You cannot get back from it to the data.
~~~
import hashlib
h = lambda t: hashlib.sha256(t.encode()).hexdigest()
print(h("hello")[:16])
print(h("hello!")[:16])
print(len(h("a" * 100000)))
rows = ["ana,31", "leo,25", "ana,31"]
print(len({h(r) for r in rows}), "different rows")
bucket = lambda user: int(h("test1" + user), 16) % 100
print(bucket("ana"), bucket("ana"), bucket("leo"))
~~~
% A fingerprint: small, it belongs to one person only, and it does not tell you what the person looks like.
! Python's own hash("x") gives another number each time you start the program. For saving use hashlib.
? How should passwords be stored? || Not with plain SHA-256, because it is too fast to guess with. Use a slow one made for it: hashlib.scrypt, bcrypt or argon2, with a random salt for each user.
@ What does the same input give? | The same hash | A new hash | A random number | An error || That is the whole point.
@ Can you get the text back? | No | Yes, with a key | Yes, with md5 | Only short texts || It is not encryption.
@ What is a good use? | Checking if a file has changed | Hiding a text to read later | Making files smaller | Sorting || Compare the two fingerprints.

=== py-heap | heapq and bisect: quick helpers | 6 | heap, heapq, bisect, priority, sorted
> A heap always knows its smallest thing. bisect finds a place in a sorted list.
& tree: 1 | 3: 7; 5 | 2: 9; 4
Neither has to sort everything again. That saves time when things keep coming.
~~~
import heapq, bisect

todo = []
for item in [(3, "read"), (1, "fire!"), (2, "eat")]:
    heapq.heappush(todo, item)
while todo:
    print(heapq.heappop(todo), end=" ")
print()
print(heapq.nlargest(2, [5, 1, 9, 7]))
grades = [60, 70, 80, 90]
for s in (59, 70, 85):
    print(s, "FDCBA"[bisect.bisect(grades, s)], end="  ")
a = [1, 4, 9]
bisect.insort(a, 5)
print(a)
~~~
% The waiting room of a hospital: not first come, first served, but the most urgent first.
! A heap is not a sorted list. Only the first thing is sure to be the smallest.
? How do you get a heap with the largest on top? || Put in negative numbers and turn the sign around when you take them out. Newer versions of Python also have special functions for it.
@ What does heappop give? | The smallest | The last | The largest | A random one || It keeps the order for the next one.
@ What does bisect need? | A sorted list | A heap | A dict | Only numbers || It halves the list again and again.
@ How long does a heappush take in a heap of n? | About log n steps | n steps | 1 step | n times n steps || A million things need about 20 steps.

=== py-timeit | Measuring time properly | 5 | timeit, perf_counter, benchmark, speed
> Measure many times and take the smallest. One measurement is luck.
& bars: a + b in a loop 58 | join of a list 11 | one join of a generator 14
«time.perf_counter()» is a stopwatch. «timeit» runs small code thousands of times for you.
~~~
import timeit, time

t = time.perf_counter()
total = sum(i * i for i in range(200_000))
print("took", time.perf_counter() - t < 5, "less than 5 seconds")
data = list(range(1000))
s = set(data)
a = min(timeit.repeat(lambda: 999 in data, number=2000, repeat=3))
b = min(timeit.repeat(lambda: 999 in s, number=2000, repeat=3))
print("the set is faster:", b < a)
~~~
% Running 100 metres: the best of five runs tells you more than one run into the wind.
! Do not compare times from two different computers.
? Why the minimum and not the average? || Other programs can only make you slower, never faster. So the smallest time is the closest to what your code really needs.
@ What is perf_counter for? | Measuring how long something takes | The time of day | Waiting | Counting loops || It is exact and never jumps back.
@ How should you measure tiny code? | Repeat it many times | Once is enough | With your eyes | With print || timeit does that.
@ What comes before making it fast? | Finding out what is slow | Buying a computer | Writing it in C | Deleting comments || Most code does not matter for the speed.

=== py-decorators | Decorators in depth | 5 | decorator, wraps, wrapper, cache, retry
> A decorator takes a function and gives back a better one with the same name.
& nest: @timer | wrapper: start the clock, call, stop the clock | your function
The @ line is only a short way to write «f = timer(f)». A decorator with arguments has one more layer.
~~~
import functools, time

def repeat(times):
    def deco(f):
        @functools.wraps(f)
        def wrapper(*args, **kwargs):
            return [f(*args, **kwargs) for _ in range(times)]

        return wrapper

    return deco

@repeat(3)
def greet(name):
    "Say hello."
    return "hi " + name

print(greet("Ana"))
print(greet.__name__, "|", greet.__doc__)

calls = []

def log(f):
    @functools.wraps(f)
    def w(*a):
        calls.append((f.__name__, a))
        return f(*a)

    return w

@log
def add(a, b):
    return a + b

add(1, 2)
add(3, 4)
print(calls)
~~~
% Wrapping a present. The present stays the same, but now it has paper and a ribbon.
! Without «functools.wraps» your function loses its name and its help text.
? In which order do two decorators work? || From the bottom up when they are put on, from the top down when you call. @a above @b means a(b(f)).
@ What is @timer above def f? | f = timer(f) | f = f(timer) | timer = f | A comment || The name now points to the new function.
@ How many layers has @repeat(3)? | Three: number, function, call | One | Two | Four || Each layer remembers one thing.
@ What are decorators good for? | The same extra around many functions | Drawing | Faster loops | Naming variables || Logging, caching, checking rights.

=== py-protocols | Abstract classes and protocols | 6 | abc, protocol, interface, duck typing
> An abstract class says: every child must have these methods. A protocol says: anything that has them is fine.
& vs: ABC: child must inherit; stops you if a method is missing | Protocol: no inheritance; checked by the type checker
Python lives by "duck typing": if it walks like a duck and quacks like a duck, it is a duck.
~~~
from abc import ABC, abstractmethod
from typing import Protocol, runtime_checkable

class Store(ABC):
    @abstractmethod
    def save(self, x): ...
    def save_all(self, xs):
        for x in xs:
            self.save(x)

class ListStore(Store):
    def __init__(self):
        self.d = []

    def save(self, x):
        self.d.append(x)

s = ListStore()
s.save_all([1, 2])
print(s.d)
try:
    Store()
except TypeError as e:
    print(str(e)[:50])

@runtime_checkable
class HasPrice(Protocol):
    def price(self) -> float: ...
class Cup:
    def price(self):
        return 4.5

print(isinstance(Cup(), HasPrice))
~~~
% A job advert: "Must have a driving licence." The ABC wants you to join the club first. The protocol only wants to see the licence.
! An ABC with ten methods is a burden for everyone who builds on it. Keep it small.
? When which one? || ABC if you own the classes and want to share code. Protocol if the things come from elsewhere and only need to fit.
@ What happens if a child misses an abstract method? | You cannot make an object of it | Nothing | It is added | The file does not load || You notice it at once.
@ Does a class have to inherit from a Protocol? | No | Yes | Only in tests | Only with ABC || Having the method is enough.
@ What is duck typing? | What it can do counts, not what it is called | A game | Typing quickly | A kind of class || Any object with .read() can be read.

=== py-composition | Composition: building from parts | 6 | composition, dependency injection, strategy, coupling
> Give an object its helpers from outside. Then you can swap them like batteries.
& hub: Shop | store: where data goes | mailer: how people are told | clock: what time it is
A class that makes its own database cannot be tested without it. A class that gets one can.
~~~
class Shop:
    def __init__(self, store, tell):
        self.store, self.tell = store, tell

    def sell(self, who, what):
        self.store.append((who, what))
        self.tell(f"{who}: thank you for the {what}")

sent = []
shop = Shop(store=[], tell=sent.append)  # a test without any email
shop.sell("Ana", "lamp")
print(sent, shop.store)

discounts = {
    "none": lambda p: p,
    "half": lambda p: p / 2,
    "minus5": lambda p: max(0, p - 5),
}
for name, rule in discounts.items():
    print(name, rule(30), end="  ")
~~~
% A lamp with a standard socket. You can change the bulb without buying a new lamp.
! If a class needs eight helpers, it does too much. Split it.
? What is dependency injection? || A large name for a simple thing: hand over what a class needs, instead of letting it fetch it by itself. In tests you hand over something small and fake.
@ Why hand over the database? | You can swap it in tests | It is faster | It saves memory | Python demands it || A list can play the database.
@ What does "strategy" mean here? | A function or object that can be exchanged | A game plan | A loop | A type of class || For example the discount rule.
@ Composition means | has a | is a | does not | was a || The shop has a store.

=== py-mock | Tests with stand-ins: mocks | 6 | mock, patch, test, fake, pytest
> A mock plays the part of something slow or dangerous, and remembers how it was called.
& flow: test > your function > mock instead of the bank > did it get called right?
Replace only what is at the edge: network, clock, chance, payments. Test the rest for real.
~~~
from unittest.mock import Mock, patch

def pay(bank, amount):
    r = bank.charge(amount=amount)
    return "ok" if r["paid"] else "try again"

bank = Mock()
bank.charge.return_value = {"paid": True}
print(pay(bank, 20))
bank.charge.assert_called_once_with(amount=20)
bank.charge.side_effect = [{"paid": False}, ConnectionError("no line")]
print(pay(bank, 5))
try:
    pay(bank, 5)
except ConnectionError as e:
    print("bank says", e)
import time

with patch("time.time", return_value=0):
    print(time.time())
~~~
% A flight simulator. The pilot is real, only the plane is not.
! If you replace everything, you only test your own mocks. The test is green and the program is broken.
? Mock or fake? || A fake is a small thing that really works, such as a dict instead of a database. Tests with fakes break less often, because they look at the result and not at each single call.
@ What does side_effect with an error do? | Raises it when called | Prints it | Hides it | Nothing || So you can test what happens when things fail.
@ What should you replace? | Things at the edge, like the network | Your own logic | Everything | Nothing ever || Your logic is what you want to test.
@ What does assert_called_once_with check? | That it was called once with these values | That it was quick | The result | The type || Otherwise the test fails.

=== py-tools | Linters, formatters and type checkers | 5 | ruff, black, mypy, lint, format, pre-commit
> Small robots read your code before people do and find the boring mistakes.
& flow: save > formatter: looks > linter: mistakes > type checker: wrong types > tests > commit
**ruff** formats and lints. **mypy** or **pyright** check types. **pre-commit** runs them all before each commit.
~~~
import ast

code = """
import os
def f(a, b=[]):
    x = 1
    return a
"""
tree = ast.parse(code)  # a very small linter
used = {
    n.id
    for n in ast.walk(tree)
    if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)
}
for n in ast.walk(tree):
    if isinstance(n, ast.Import):
        for a in n.names:
            if a.name not in used:
                print(f"line {n.lineno}: '{a.name}' is imported but not used")
    if isinstance(n, ast.FunctionDef):
        for d in n.args.defaults:
            if isinstance(d, ast.List):
                print(f"line {n.lineno}: a list as default value")
~~~
% The spell checker in your email. It does not write the letter for you, but it stops the silly mistakes.
! Do not switch on all rules on the first day in an old project. Start with few and add more.
? Why let a machine decide about spaces and quotes? || Then nobody discusses it any more. Reviews can talk about what the code does.
@ What does a formatter change? | Only the look | What the code does | The names | The speed || The meaning stays.
@ What does a type checker find? | int where str is expected | Slow loops | Missing comments | Bad ideas || Without running the program.
@ When does pre-commit run? | Before each commit | Once a year | After the release | At night || So mistakes do not even get in.

=== py-packaging | Making your code installable | 6 | pyproject, package, pip, wheel, version
> One file, pyproject.toml, tells Python the name, the version and what your package needs.
& stack: my-tool/ | pyproject.toml: name, version, needs | src/my_tool/__init__.py: the code | tests/: the tests | README.md: how to use it
After «pip install -e .» you can import it from everywhere, and your changes work at once.
~~~norun
# pyproject.toml
[project]
name = "my-tool"
version = "0.2.0"
requires-python = ">=3.10"
dependencies = ["pandas>=2"]

[project.scripts]
my-tool = "my_tool.cli:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
~~~
% A parcel with a label: what is in it, from whom, and what you need to use it.
! In a library, write a range such as "pandas>=2". In a finished program, lock exact versions.
? What do the three numbers of a version mean? || 2.4.1: the first one changes when old code may break, the second when something is added, the third for repairs. This is called semantic versioning.
@ What does pip install -e . do? | Installs it so that your edits count at once | Installs all packages of the world | Deletes the folder | Uploads it || e stands for editable.
@ From 1.4.2 to 2.0.0 means | old code may break | a small repair | nothing | one new function || The first number is the warning sign.
@ Where do needed packages stand? | dependencies | README | scripts | version || pip installs them too.

=== py-profile | Profiling: where does the time go? | 6 | cprofile, profile, hot spot, tracemalloc, memory
> A profiler counts how often each function runs and how long it takes. Then you know where to work.
& bars: reading the file 6 | drawing 9 | clean_text 85
Usually one or two places take almost all the time. Everything else can stay as it is.
~~~
import cProfile, pstats, io, tracemalloc

def slow(n):
    return sum(str(i).count("7") for i in range(n))

def quick(n):
    return n * 2

def work():
    slow(40_000)
    [quick(i) for i in range(1000)]

p = cProfile.Profile()
p.enable()
work()
p.disable()
s = io.StringIO()
pstats.Stats(p, stream=s).sort_stats("cumulative").print_stats(12)
names = [
    l.split("(")[-1].rstrip(")")
    for l in s.getvalue().splitlines()
    if "(" in l and l.strip()[:1].isdigit()
]
print(
    "slow is before quick:",
    names.index("slow") < (names.index("quick") if "quick" in names else 99),
)
tracemalloc.start()
x = [0] * 1_000_000
print(round(tracemalloc.get_traced_memory()[0] / 1e6), "MB for a million places")
~~~
% The electricity bill is high. You go from device to device with a meter, and it is the old fridge.
! Do not make code clever before you have measured. Most of it hardly runs.
? What do tottime and cumtime mean? || tottime is the time in the function itself, cumtime includes the functions it calls. A high cumtime with a low tottime means: look one level deeper.
@ What does a profiler show? | Time and calls of each function | Mistakes in the code | The best solution | The weather || It measures, you decide.
@ Where do you start? | At the function with the most time | At the first line | At the shortest one | Everywhere || A saving of 50% there counts.
@ What does tracemalloc measure? | Memory | Time | Network | Lines || So you find what uses it.

=== py-dataclass | Data classes in practice | 5 | dataclass, frozen, field, replace, asdict
> A data class writes the boring parts for you: start, show and compare.
& vs: By hand: __init__; __repr__; __eq__; 15 lines | @dataclass: just the fields; 4 lines
Fields need a type hint. Lists as default need «field(default_factory=list)».
~~~
from dataclasses import dataclass, field, asdict, replace
@dataclass(frozen=True, order=True)
class Point:
    x: float
    y: float = 0
@dataclass
class Order:
    id: int
    items: list = field(default_factory=list)
    total: float = field(init=False)
    def __post_init__(self): self.total = sum(self.items)
p = Point(1, 2)
print(p, p == Point(1, 2), replace(p, y=9), Point(0, 5) < p)
print({p: "home"}[Point(1, 2)])
print(asdict(Order(7, [3, 4])))
try: p.x = 5
except Exception as e: print(type(e).__name__)
~~~
% A form with fixed fields. You fill it in, and the frame is always the same.
! Type hints are not checked. Point("a") works. If you need checks, look at pydantic.
? What does frozen=True bring? || Nobody can change the object by accident, and it can be used as a key in a dict or in a set.
@ What does @dataclass write for you? | __init__, __repr__ and __eq__ | Tests | Comments | A database || And more if you ask, such as order.
@ How do you give a list as default? | field(default_factory=list) | items: list = [] | items = list | items: [] || Each object gets its own list.
@ How do you change a frozen object? | Make a new one with replace | p.x = 3 | p[0] = 3 | Not at all || The old one stays as it is.

=== py-pointers | Two pointers and sliding windows | 6 | two pointers, sliding window, subarray, linear
> Two markers that only move forward turn many slow double loops into one quick walk.
& cells: 2 *1* *5* *1* 3 2 | the window moves right, adding one and dropping one
In a **window** you add the new thing on the right and drop the old one on the left. You never add everything up again.
~~~
def best_window(a, k):
    s = best = sum(a[:k])
    for i in range(k, len(a)):
        s += a[i] - a[i - k]
        best = max(best, s)
    return best

def pair_sum(a, goal):  # a is sorted
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == goal:
            return a[i], a[j]
        if s < goal:
            i += 1
        else:
            j -= 1

def longest_unique(t):
    last, start, best = {}, 0, 0
    for i, c in enumerate(t):
        if last.get(c, -1) >= start:
            start = last[c] + 1
        last[c] = i
        best = max(best, i - start + 1)
    return best

print(
    best_window([2, 1, 5, 1, 3, 2], 3),
    pair_sum([1, 3, 4, 6, 9], 10),
    longest_unique("abcabcbb"),
)
~~~
% Looking out of a train window: the view changes a little on both sides, you do not draw it new each second.
! The two pointers from both ends need a sorted list.
? Why is this quick although there is a loop in a loop? || Each marker moves forward at most n times. Together that is at most 2n steps, not n times n.
@ What does the window do at each step? | Adds one, drops one | Adds up everything | Sorts | Starts again || That is why it is quick.
@ pair_sum is too small. What now? | Move the left marker right | Move the right marker left | Stop | Start again || A larger number is needed.
@ How many steps for n things? | About n | n times n | log n | 2 to the power n || Each marker walks once.

=== py-prefix | Prefix sums: answers in one step | 6 | prefix sum, cumulative, range sum, accumulate
> Add up once from the front. After that, the sum of any stretch is one subtraction.
& grid: place, 0, 1, 2, 3, 4 | number, 3, 1, 4, 2, | sum before, 0, 3, 4, 8, 10
Sum from i to j (without j) is «P[j] - P[i]».
~~~
from itertools import accumulate

a = [3, 1, 4, 2]
P = [0, *accumulate(a)]
print(P, P[3] - P[1])  # 1 + 4

def count_sum(a, k):  # how many stretches add up to k?
    seen, s, n = {0: 1}, 0, 0
    for x in a:
        s += x
        n += seen.get(s - k, 0)
        seen[s] = seen.get(s, 0) + 1
    return n

print(count_sum([1, 2, 3, -3, 3], 3))
~~~
% The kilometre stones along a road: from stone 12 to stone 40 it is 28, you do not have to walk it.
! Start with a 0 in front. Without it the first stretch is always wrong.
? How does it work for tables? || With sums from the corner. A rectangle is: whole minus top minus left plus the corner that was taken away twice.
@ Sum of a[2] to a[4] (4 not included)? | P[4] - P[2] | P[4] + P[2] | P[2] - P[4] | P[4] || Everything up to 4 without everything up to 2.
@ What does preparing cost? | One walk through the list | Nothing | n times n | One walk for each question || Afterwards each question is one step.
@ Why the 0 in front? | For stretches that begin at the start | For looks | For negative numbers | To save memory || P[j] - P[0] must work too.

=== py-backtrack | Backtracking: try, go on, take back | 6 | backtracking, permutations, subsets, n-queens
> Build a solution step by step. If it cannot work any more, take the last step back and try the next.
& tree: [] | [1]: [1,2]; [1,3] | [2]: [2,1]; [2,3] | [3]: [3,1]; [3,2]
It is the same pattern every time: choose, go deeper, undo. Cutting off hopeless branches early makes it quick.
~~~
def subsets(a, i=0, cur=()):
    if i == len(a):
        yield cur
        return
    yield from subsets(a, i + 1, cur)
    yield from subsets(a, i + 1, cur + (a[i],))

print(list(subsets([1, 2, 3])))

def queens(n, row=0, cols=(), out=None):
    out = [] if out is None else out
    if row == n:
        out.append(cols)
    for c in range(n):
        if all(c != q and abs(c - q) != row - r for r, q in enumerate(cols)):
            queens(n, row + 1, cols + (c,), out)
    return out

print(queens(4), len(queens(6)))
~~~
% A maze: at each crossing you choose a way. Dead end? Back to the last crossing, and take the other one.
! If you change one list all the time, you must take the change back after the call, and save a copy of each solution.
? What is pruning? || Cutting a branch before you walk it. In the queens puzzle you stop as soon as two attack each other, so you never see most of the 4 to the power 4 boards.
@ What are the three steps? | Choose, go deeper, undo | Sort, search, stop | Read, write, close | Count, add, divide || Again and again.
@ How many subsets have 3 things? | 8 | 3 | 6 | 9 || Each thing is in or out: 2 · 2 · 2.
@ When do you stop early? | When the partial solution cannot work | After 10 steps | Never | At the first step || That saves most of the time.

=== py-unionfind | Union-Find: who belongs together? | 5 | union find, disjoint set, groups, connected
> Each group has a boss. Two things belong together if they have the same boss.
& tree: Ana | Leo: Mei | Tom
**find** walks up to the boss. **union** makes one boss the boss of the other. Both are almost instant.
~~~
def groups(n, pairs):
    boss = list(range(n))
    def find(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]      # shorten the way for next time
            x = boss[x]
        return x
    extra = 0
    for a, b in pairs:
        a, b = find(a), find(b)
        if a == b: extra += 1            # they were already connected
        else: boss[a] = b
    return len({find(i) for i in range(n)}), extra
print(groups(6, [(0, 1), (1, 2), (3, 4), (0, 2)]))
~~~
% Families at a large party: "Who is your oldest relative here?" The same answer means the same family.
! Compare find(a) with find(b), not boss[a] with boss[b].
? What does "shorten the way" bring? || Each search lets the things point closer to the top. After a few searches nearly everything points straight to the boss, so long chains disappear.
@ When do two things belong together? | When find gives the same boss | When they are neighbours | When the numbers are equal | Never || The boss stands for the group.
@ What does union do? | Joins two groups | Splits a group | Sorts | Deletes || One boss gets the other one as boss.
@ What does a pair with the same boss mean? | The connection closes a circle | A mistake | A new group | Nothing new to learn || They were already connected.

=== py-toposort | What must come first? Topological sort | 5 | topological sort, dag, dependencies, order
> Take what needs nothing. Cross it off everywhere. Repeat.
& flow: load > clean > train > report
It works only without circles. If things are left over at the end, there is a circle.
~~~
from collections import defaultdict, deque

def order(needs):
    after, wait = defaultdict(list), {t: len(n) for t, n in needs.items()}
    for t, n in needs.items():
        for x in n:
            after[x].append(t)
    ready, out = deque(t for t, k in wait.items() if k == 0), []
    while ready:
        t = ready.popleft()
        out.append(t)
        for a in after[t]:
            wait[a] -= 1
            if wait[a] == 0:
                ready.append(a)
    return out if len(out) == len(needs) else "there is a circle"

print(order({"report": ["train"], "train": ["clean"], "clean": ["load"], "load": []}))
print(order({"a": ["b"], "b": ["a"]}))
from graphlib import TopologicalSorter

print(list(TopologicalSorter({"shoes": {"socks"}, "socks": set()}).static_order()))
~~~
% Getting dressed: socks before shoes, shirt before jacket. Hat whenever you like.
! There is often more than one right order. A test should check the rules, not one fixed list.
? Which tools use this every day? || Airflow and dbt for data jobs, make for building programs, package managers, and spreadsheets when they decide which cell to work out first.
@ What comes first? | Things that need nothing | The longest one | The last one | Any || Their number is 0 from the start.
@ What does a leftover mean? | A circle | A mistake in counting | Success | Too little memory || A waits for B and B waits for A.
@ How many right orders are there? | Often several | Always one | None | Always two || Only the "before" rules count.

=== py-bits | Bits: counting with switches | 6 | bit, binary, xor, mask, and, or, shift
> A whole number is a row of switches. Bit operations flip many of them at once.
& grid: sign ; name ; 6 and 3 | & ; both on ; 110 & 011 = 010 | "|" ; one on ; 110 or 011 = 111 | ^ ; different ; 110 ^ 011 = 101
«x << 1» doubles, «x >> 1» halves. «x & 1» tells you if it is odd.
~~~
print(bin(6), 6 & 3, 6 | 3, 6 ^ 3, 6 << 1, 6 >> 1, 7 & 1)
from functools import reduce
print(reduce(lambda a, b: a ^ b, [4, 1, 2, 1, 2]))     # the one without a partner
READ, WRITE, ADMIN = 1, 2, 4
rights = READ | WRITE
print(bool(rights & WRITE), bool(rights & ADMIN), rights ^ READ)
print((37).bit_count(), all(x & (x - 1) == 0 for x in (1, 2, 64)))
~~~
% A row of light switches in the hall. With one sweep of the arm you can change several.
! & and | are not the same as and / or. In pandas you need & and |, with brackets around each part.
? Why does xor find the single number? || A number xor itself is 0, and the order does not matter. All pairs disappear and only the single one is left.
@ What is 5 ^ 5? | 0 | 5 | 10 | 25 || Nothing is different.
@ What does x & 1 tell you? | If x is odd | If x is large | The sign | The length || The last switch is on for odd numbers.
@ What is 3 << 2? | 12 | 6 | 5 | 32 || Doubled twice.

=== py-greedy | Greedy: take the best now | 6 | greedy, intervals, scheduling, optimal
> Always take what looks best right now, and never go back. Sometimes that is perfect, sometimes not.
& vs: Greedy works: meetings by earliest end; Huffman codes | Greedy fails: coins 1, 3, 4 for 6: 4+1+1 instead of 3+3
The art is to find the right "best". For meetings it is the one that ends first, not the shortest one.
~~~
def most_meetings(m):
    out, end = [], 0
    for a, b in sorted(m, key=lambda x: x[1]):
        if a >= end:
            out.append((a, b))
            end = b
    return out

print(most_meetings([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]))

def greedy_coins(coins, x):
    out = []
    for c in sorted(coins, reverse=True):
        while x >= c:
            out.append(c)
            x -= c
    return out

print(greedy_coins([1, 2, 5, 10], 18), greedy_coins([1, 3, 4], 6))
~~~
% Climbing in the fog: always upwards. You reach a top, but maybe only a small hill.
! Try to find a small example that breaks your rule before you trust it.
? How do you show that a greedy rule is right? || With an exchange: take any best solution, swap its first step for the greedy one, and show that it does not get worse. For meetings that works, for coins it does not.
@ Which meeting do you take first? | The one that ends first | The shortest | The one that starts first | The longest || It leaves the most room for the rest.
@ Why does greedy fail for coins 1, 3, 4? | The large coin blocks 3 + 3 | There are too few coins | 6 is even | It is too slow || A look ahead would be needed.
@ What is greedy good at? | Being quick and simple | Always being right | Looking back | Saving everything || If it fails, use dynamic programming.

=== py-asyncio | asyncio: waiting without wasting | 6 | asyncio, await, gather, semaphore, event loop
> While one task waits for the network, another one works. All in one thread.
& grid: time, 0, 1, 2 | one after the other, A waits, B waits, C waits | asyncio, A B C wait together, done,
«await» means: I am waiting here, somebody else may go on. It helps with waiting, not with calculating.
~~~
import asyncio, time

async def ask(name, secs, sem):
    async with sem:
        await asyncio.sleep(secs)
        return f"{name} done"

async def main():
    sem = asyncio.Semaphore(3)  # at most three at once
    t = time.perf_counter()
    r = await asyncio.gather(*(ask(n, 0.1, sem) for n in "abcdef"))
    print(r, "about 0.2 s:", time.perf_counter() - t < 0.5)
    try:
        await asyncio.wait_for(asyncio.sleep(5), timeout=0.05)
    except asyncio.TimeoutError:
        print("too slow, given up")

await main()  # in a file of your own, write asyncio.run(main())
~~~
% One cook, three pots. While the rice boils he cuts onions. He does not stand and stare at the rice.
! One «time.sleep()» or long calculation blocks everything. Use «await asyncio.sleep()», and give calculations to a process.
? Why a semaphore? || Without it you may send a thousand requests at once. The other side then blocks you, or you run out of connections. It lets only a few through at a time.
@ What does await allow? | Others to work while this one waits | Faster calculations | More processors | Saving memory || It gives the control back.
@ What does gather do? | Runs several and collects the results | Sorts | Adds up numbers | Stops all || In the order in which you gave them.
@ What is asyncio bad at? | Heavy calculations | Many web requests | Chats | Waiting || There is only one thread.

=== py-gil | The GIL, threads and processes | 6 | gil, thread, process, multiprocessing, parallel
> In normal Python only one thread runs Python code at a time. That lock is called the GIL.
& grid: work ; best tool | waiting for the web ; asyncio or threads | heavy Python loops ; processes | NumPy, training ; often already parallel
Threads share memory. Processes have their own and must send things to each other.
~~~norun
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
def fetch(url): ...
def crunch(n): return sum(i * i for i in range(n))

with ThreadPoolExecutor(20) as ex:           # waiting
    pages = list(ex.map(fetch, urls))
if __name__ == "__main__":
    with ProcessPoolExecutor() as ex:        # calculating
        print(sum(ex.map(crunch, [10**7] * 8)))
~~~
% One microphone in the room. Ten people may be there, but only the one who holds it can speak.
! Sending large tables between processes can take longer than the work itself.
? Is the GIL going away? || There is an official version of Python without it since 3.13, called free-threaded. It is still optional, and packages have to be made ready for it.
@ Why do threads help with downloads? | While one waits, another can run | They use more cores | They skip the GIL | They do not || The lock is given away while waiting.
@ Why not with heavy Python loops? | Only one can run at a time | Threads are forbidden | Too little memory | They do || Take processes.
@ What do processes cost? | Starting them and sending data | Nothing | The internet | A licence || For tiny tasks it is not worth it.

=== py-descriptors | Behind the dot: attributes and descriptors | 6 | descriptor, getattr, attribute, __get__, lookup
> When you write x.name, Python follows a fixed path to find it. You can step in on that path.
& flow: x.name > special ones in the class > the object's own dict > the class and its parents > __getattr__
A **descriptor** is an object with «__get__» or «__set__» that lives in a class. property and methods are built that way.
~~~
class Positive:
    def __set_name__(self, owner, name):
        self.n = "_" + name

    def __get__(self, obj, owner):
        return getattr(obj, self.n) if obj else self

    def __set__(self, obj, v):
        if v <= 0:
            raise ValueError(f"{self.n[1:]} must be above 0")
        setattr(obj, self.n, v)

class Box:
    width, height = Positive(), Positive()

    def __init__(self, w, h):
        self.width, self.height = w, h

b = Box(2, 3)
print(b.width, b.__dict__)
try:
    b.height = -1
except ValueError as e:
    print(e)

class Settings:
    def __init__(self, **d):
        self.__dict__.update(d)

    def __getattr__(self, name):
        return f"<no {name}>"

print(Settings(color="red").color, Settings().size)
~~~
% The reception of a large firm: first they look in the list of the day, then in the phone book, and at last they ask around.
! __getattr__ runs only if nothing else was found. __getattribute__ runs always, and it is easy to loop forever in it.
? When do you write your own descriptor? || When the same rule applies to many attributes in many classes. For one or two a property is simpler. Frameworks such as Django and SQLAlchemy use them for columns.
@ When is __getattr__ called? | If the normal search found nothing | Always | Never | Only for methods || It is the last resort.
@ What is property? | A ready-made descriptor | A type hint | A dict | A loop || It has __get__ and __set__.
@ Where do the values of an object usually live? | In its __dict__ | In the class | In a file | In the name || You can look at it.

=== py-meta | Metaclasses and class tricks | 5 | metaclass, type, __init_subclass__, registry
> A class is an object too. Something has to build it, and that something is a metaclass.
& flow: type > builds a class > the class builds objects
In real life «__init_subclass__» or a class decorator is almost always enough.
~~~
class Model:
    known = {}

    def __init_subclass__(cls, name=None, **k):
        super().__init_subclass__(**k)
        Model.known[name or cls.__name__.lower()] = cls

class Linear(Model):
    pass

class Tree(Model, name="forest"):
    pass

print(Model.known)
Dog = type("Dog", (), {"sound": "wuff", "speak": lambda self: self.sound * 2})
print(Dog().speak(), type(Dog), type(5))

def shout(cls):
    cls.hello = lambda self: "HELLO"
    return cls

@shout
class Cat:
    pass

print(Cat().hello())
~~~
% Moulds make chocolate bunnies. A metaclass is the factory that makes moulds.
! If you wonder whether you need a metaclass, you do not need one.
? What is a registry good for? || New classes register themselves when they are written. The program can then pick a model by its name from a settings file, and you never have to change a central list.
@ What is the type of a normal class? | type | object | class | str || type builds classes.
@ When does __init_subclass__ run? | When a child class is defined | When an object is made | At the end | Never || Even before the first object exists.
@ What should you try first? | A decorator or __init_subclass__ | A metaclass | Copying the class | Text with exec || They are easier to read.

=== py-numba | When Python is too slow: vectorise, Numba, C | 6 | numba, cython, vectorise, compile, speed
> Do the inner loop somewhere else: in NumPy, in compiled code, or in another language.
& bars: Python loop 100 | Numba 1 | NumPy 1
First think of a better method, then of NumPy, and only then of compiling.
~~~
import numpy as np, time

x = np.random.default_rng(0).random(300_000)

def loop(x):
    s = 0.0
    for v in x:
        s += v * v
    return s

t = time.perf_counter()
a = loop(x)
t1 = time.perf_counter() - t
t = time.perf_counter()
b = float(x @ x)
t2 = time.perf_counter() - t
print("same result:", abs(a - b) < 1e-6, " NumPy is faster:", t2 < t1)
# with Numba, on your own computer:
#   from numba import njit
#   @njit
#   def loop(x): ...
~~~
% Carrying a thousand bricks one by one, or with a wheelbarrow. The bricks are the same.
! Numba likes numbers and arrays. Dicts, pandas and most libraries do not work inside.
? Why is a Python loop so slow? || In each round Python looks up what v is, which kind of times is needed, and makes a new number object. Compiled code decides that once, before the loop.
@ What do you try first? | A better method | C++ | A new computer | More threads || From n times n to n beats any compiler.
@ What does @njit do? | Translates the function into machine code | Adds tests | Saves memory | Draws it || The first call is slow because of that.
@ What does vectorise mean? | One operation on the whole array | Drawing arrows | Using threads | Sorting || The loop runs in C.

=== py-dijkstra | Shortest ways: Dijkstra and A* | 6 | dijkstra, shortest path, a star, graph, heap
> Always go on from the place that is nearest so far. Then each place is final when you leave it.
& grid: place, A, C, B, D | cost from A, 0, 1, 3, 4 | way, start, A, A C, A C B
With a heap the nearest place is found quickly. **A*** adds a guess of the way still to go, and looks in the right direction.
~~~
import heapq

def shortest(g, a, z):
    heap, best, prev = [(0, a)], {a: 0}, {}
    while heap:
        d, u = heapq.heappop(heap)
        if u == z:
            way = [z]
            while way[-1] != a:
                way.append(prev[way[-1]])
            return d, way[::-1]
        if d > best[u]:
            continue
        for v, w in g[u].items():
            if d + w < best.get(v, float("inf")):
                best[v] = d + w
                prev[v] = u
                heapq.heappush(heap, (d + w, v))

g = {"A": {"B": 4, "C": 1}, "B": {"D": 1}, "C": {"B": 2, "D": 5}, "D": {}}
print(shortest(g, "A", "D"))
~~~
% Water poured on a map: it spreads at the same speed on all roads and reaches the nearest places first.
! Dijkstra fails with negative costs. Then use Bellman-Ford.
? When is A* still sure to be right? || When the guess is never too high. The straight line is a good guess for roads, because no road is shorter.
@ Which place comes next? | The one with the smallest cost so far | The newest | The one closest to the goal | Any || That is the idea of Dijkstra.
@ All roads cost the same. What is enough? | Breadth-first search | Dijkstra with a heap | A* | Sorting || Fewest steps is then the shortest way.
@ What does A* need in addition? | A guess of the distance left | A second graph | Negative costs | More memory only || With guess 0 it is Dijkstra.

=== py-trie | Tries: words that share a beginning | 6 | trie, prefix, autocomplete, search
> A trie stores words letter by letter. Words with the same beginning share the same path.
& tree: t | te: tea; ten | to: too
Finding all words that begin with "te" does not depend on how many words there are.
~~~
class Trie:
    def __init__(self): self.root = {}
    def add(self, w):
        n = self.root
        for c in w: n = n.setdefault(c, {})
        n["."] = True
    def begin(self, p):
        n = self.root
        for c in p:
            if c not in n: return []
            n = n[c]
        out, stack = [], [(n, p)]
        while stack:
            n, w = stack.pop()
            for c, m in n.items():
                if c == ".": out.append(w)
                else: stack.append((m, w + c))
        return sorted(out)
t = Trie()
for w in "tea ten too tent apple".split(): t.add(w)
print(t.begin("te"), t.begin("x"))
~~~
% The register of a dictionary: t, then te, then tea. With each letter there are fewer pages.
! In Python each step is a dict, so a trie needs a lot of memory. For a fixed list, a sorted list with bisect is often better.
? Where are tries hidden in AI? || Fast tokenisers use them to find the longest known piece at each place, and some search engines use them to complete words while you type.
@ How long does a search for a word take? | As many steps as letters | As many as words | Always one | It depends on the alphabet || A million words do not matter.
@ Why the mark at the end? | "ten" and "tent" are both words | For looks | To save space | For sorting || Otherwise you do not know that "ten" ends there.
@ What is it best at? | All words with a beginning | Sums | Pictures | Random words || For example completing while you type.

=== py-hashing | How a dict finds things so quickly | 6 | hash table, dict, collision, bucket, resize
> A dict turns the key into a number and the number into a place. Then it looks only there.
& flow: "ana" > hash: 7301 > 7301 mod 8 = 5 > look at place 5
Two keys can land at the same place. Then Python tries the next one. When the table gets full, it moves into a larger one.
~~~
class Mini:
    def __init__(self, n=4):
        self.t, self.k = [None] * n, 0

    def place(self, key):
        i = hash(key) % len(self.t)
        while self.t[i] and self.t[i][0] != key:
            i = (i + 1) % len(self.t)
        return i

    def __setitem__(self, key, v):
        i = self.place(key)
        self.k += self.t[i] is None
        self.t[i] = (key, v)
        if self.k * 3 > len(self.t) * 2:
            old, self.t, self.k = self.t, [None] * len(self.t) * 2, 0
            for e in old:
                if e:
                    self[e[0]] = e[1]

    def __getitem__(self, key):
        return self.t[self.place(key)][1]

m = Mini()
for i in range(10):
    m[i * 4] = i * i
print(m[8], m[36], len(m.t))

class P:
    def __init__(s, x):
        s.x = x

    def __eq__(s, o):
        return s.x == o.x

    def __hash__(s):
        return hash(s.x)

print({P(1): "a"}[P(1)])
~~~
% A cloakroom with numbered hooks. Your ticket says 57. Nobody searches through all the coats.
! Keys must not change. A list cannot be a key, because its number would change with it.
? What if you write __eq__ without __hash__? || Then your objects can no longer be keys. Equal things must have equal hashes, and Python cannot know how you would do that.
@ Why is a dict quick? | It works out the place | It is sorted | It is small | It uses threads || No searching.
@ What is a collision? | Two keys at the same place | A lost key | A full disk | A wrong type || The table then tries another place.
@ Can a list be a key? | No, because it can change | Yes | Only an empty one | Only a sorted one || A tuple can.

=== py-importsys | How import works | 6 | import, sys.path, module, circular import, reload
> import looks in a fixed list of folders, runs the file once, and keeps the result.
& flow: import x > already in sys.modules? > search sys.path > run the file > remember it
The second import of the same module does nothing but give you the name.
~~~
import sys, types, importlib

print("json" in sys.modules or importlib.import_module("json") is not None)
print(type(sys.path).__name__, len(sys.path) > 0)
m = types.ModuleType("mini")
exec("count = 0\ndef up():\n    global count\n    count += 1", m.__dict__)
sys.modules["mini"] = m
import mini

mini.up()
import mini as again

again.up()
print(mini.count, again is mini)

def lazy():
    import statistics  # loaded only when needed

    return statistics.mean([1, 3])

print(lazy())
~~~
% A phone number: the first time you look it up. After that it is in your contacts.
! A file of your own called random.py or pandas.py hides the real one. The error then looks very strange.
? What helps against circular imports? || Two files that need each other are often one file, or they need a third one for the shared part. As a quick fix, import inside the function.
@ How often does a module run? | Once per program | At every import | Never | Twice || It is kept in sys.modules.
@ Where does Python search? | In the folders of sys.path | On the whole disk | On the web | Only next to the file || The first match wins.
@ Why does "import random" sometimes give an odd module? | You have a file random.py | Python is broken | The seed is missing | It is too old || Rename your file and delete __pycache__.

=== py-operators | Operators and the order of work | 5 | operator, precedence, modulo, floor division, brackets
> Python works like you did at school: brackets first, then powers, then times and divide, then plus and minus.
& stack: ( ): first | **: powers | * / // %: times and divide | + -: plus and minus | < == in: compare | not, and, or: last
Two special ones: «//» divides and drops the rest, «%» gives only the rest.
~~~
print(2 + 3 * 4, (2 + 3) * 4, 2**3**2)
print(17 // 5, 17 % 5, -7 // 2, -7 % 3)
print(1 < 5 < 10, 3 == 3.0, "a" < "b")
x = 10
x += 5
x *= 2
print(x, -(2**2), (-2) ** 2)
print("even" if 24 % 2 == 0 else "odd", 135 // 60, "h", 135 % 60, "min")
~~~
% A recipe: some steps must come before others, and brackets are the note "do this first".
! -2 ** 2 is -4, because the power comes before the minus. Write (-2) ** 2.
? What is % good for? || Everything that goes in circles: even or odd, every third row, minutes after an hour, and which group a number falls into.
@ What is 17 % 5? | 2 | 3 | 3.4 | 12 || 17 = 3 · 5 + 2.
@ What is 2 + 3 * 4? | 14 | 20 | 24 | 9 || Times comes before plus.
@ What is 7 // 2? | 3 | 3.5 | 4 | 1 || The rest is dropped.

=== py-lists | Lists: add, remove, change | 5 | list, append, remove, pop, insert, index
> A list keeps things in order, and you can change it at any time.
& cells: tea *milk* bread | list[1] is milk, because counting begins at 0
append puts one thing at the end, extend adds many, pop takes one out and gives it to you.
~~~
shop = ["tea", "milk"]
shop.append("bread")
shop.insert(0, "eggs")
shop.extend(["jam", "salt"])
print(shop)
print(shop.pop(), shop.pop(0), shop)
shop.remove("milk")
shop[0] = "green tea"
print(shop, len(shop), "bread" in shop, shop.index("bread"))
print(shop + ["rice"], [0] * 3)
~~~
% A shopping list on the fridge. You add things, cross things out, and the order stays.
! Do not remove things from a list while you loop over it. You will skip some. Build a new list.
? append or extend? || append(["a", "b"]) puts the list in as one thing: a list in a list. extend(["a", "b"]) puts both things in one after the other.
@ What does [1, 2].append(3) return? | None | [1, 2, 3] | 3 | True || It changes the list itself.
@ What does pop() do? | Removes the last and gives it back | Removes the first | Empties the list | Adds one || pop(0) takes the first.
@ At which place is the first thing? | 0 | 1 | -1 | first || Counting begins at 0.

=== py-indent | Indentation: how Python sees blocks | 6 | indent, block, colon, spaces, structure
> What is moved to the right belongs to the line above that ends with a colon.
& nest: for day in week: | if day is Sunday: | sleep()
Four spaces for each level. The block ends where the text moves back to the left.
~~~
for n in [1, 2, 3]:
    if n > 1:
        print(n, "is large")
    print("looked at", n)
print("done")
try: compile("if True:\nprint(1)", "x", "exec")
except IndentationError as e: print(e.msg)
~~~
% The table of contents of a book: chapter 2.1 stands further right, so everyone sees that it belongs to 2.
! Do not mix tabs and spaces. They look the same, but not for Python. Editors can turn tabs into spaces for you.
? What do you do if you are five levels deep? || Turn it around: leave early with return or continue when something does not fit, or move the inner part into an own function.
@ What must follow a colon at the end of a line? | A block moved to the right | A comma | A bracket | Nothing || At least one line.
@ How many spaces are usual? | 4 | 1 | 3 | 10 || Everybody uses it.
@ What does pass do? | Nothing, it fills an empty block | It ends the program | It jumps | It repeats || A block must not be empty.

=== py-ternary | One-line if and other short forms | 6 | ternary, conditional expression, walrus, chained
> «a if condition else b» picks one of two values in one line.
& flow: condition? > yes: a > no: b
Use it for choosing a value, not for doing things. The walrus «:=» gives something a name in the middle of a line.
~~~
age = 15
print("child" if age < 18 else "adult")
print(["even" if n % 2 == 0 else "odd" for n in range(4)])
data = "12 apples"
if (n := len(data)) > 5:
    print("long text:", n)
import re

if m := re.search(r"\d+", data):
    print(int(m[0]) * 2)
a, b = 1, 2
a, b = b, a
print(a, b)
first, *rest = [5, 6, 7]
print(first, rest)
~~~
% "Rain? Then the umbrella, otherwise the hat." One breath, one choice.
! Two of them in one line are a riddle. Then use a normal if.
? Where does the if go in a comprehension? || To choose a value it stands in front: [a if c else b for x in l]. To leave things out it stands behind: [x for x in l if c].
@ What is "a" if 0 else "b"? | "b" | "a" | 0 | An error || 0 counts as no.
@ What does := do? | Gives a name and uses the value at once | Compares | Defines a function | Makes a dict || It saves a line.
@ What does a, b = b, a do? | Swaps both | Makes both equal | Is an error | Makes a tuple of 4 || The right side is made first.

=== py-regexplus | Regular expressions, second part | 6 | regex, group, lookahead, greedy, sub, named group
> Groups take pieces out of a match, and sub puts them back together in a new way.
& grid: pattern ; meaning | (...) ; a group you can use | (?P<year>...) ; a group with a name | .*? ; as little as possible | \b ; the edge of a word | (?=...) ; followed by, but not part of it
Greedy patterns take as much as they can. A question mark behind the star makes them modest.
~~~
import re
t = "Order 17 on 2026-03-05, order 8 on 2026-04-11"
p = re.compile(r"(?P<y>\d{4})-(?P<m>\d\d)-(?P<d>\d\d)")
print([m["d"] + "." + m["m"] for m in p.finditer(t)])
print(p.sub(r"\g<d>/\g<m>/\g<y>", t))
h = "<b>one</b> <b>two</b>"
print(re.findall(r"<b>.*</b>", h), re.findall(r"<b>(.*?)</b>", h))
print(re.sub(r"\d+", lambda m: str(int(m[0]) * 10), "2 cups, 3 pens"))
print(re.sub(r"(?<=\d)(?=(\d{3})+$)", ",", "1234567"))
~~~
% A cookie cutter with small parts: you press once and have the star, the middle and the edge.
! For HTML or JSON use a real reader. Regular expressions cannot count open and closed brackets.
? What is catastrophic backtracking? || A pattern such as (a+)+b tries more and more ways on a long text without a b and hangs for minutes. Avoid stars inside stars.
@ What does .*? do? | Takes as little as possible | Takes as much as possible | Finds question marks | Nothing || It stops at the first chance.
@ How do you use group y in the new text? | \g<y> | $y | {y} | %y || Numbers work too: \1.
@ What does \b mean? | The edge of a word | A blank | A letter b | The start of the text || It takes up no room.

=== px-walrus | Give a name while you check: the walrus | 3 | walrus, assignment expression, :=
> The sign := saves a value and uses it in the same moment.
& flow: work something out > give it a name > test it at once
~~~
data = [3, 8, 12, 5]
if (n := len(data)) > 3:
    print("many numbers:", n)
print([y for x in data if (y := x * x) > 30])
~~~
A normal «n = len(data)» is an order and has no value of its own. «(n := len(data))» does the same but also hands the value on, so it can stand inside an «if» or a «while». In the list at the end, y is worked out once, tested and then kept. Without the walrus you would write «x * x» twice. The brackets matter: without them, n would hold the result of the comparison.
% You catch a ball and look at it in the same movement.
! Using it everywhere. If a line needs a second look, write two lines.
? When is it really useful? || When a value is needed for the test and again after it, and working it out twice would cost time.
@ What does (n := len(x)) > 3 do? | Saves the length and compares it | Compares n with x | Changes x | Makes a list || One bracket, two jobs.
@ What is n after if (n := 5) > 3: pass? | 5 | True | 3 | It does not exist || Inside the brackets only 5 is saved. The comparison comes after.
=== px-joinplus | Sticking many texts together | 3 | join, concatenation, performance
> Collect the pieces in a list and join them once. Adding with plus copies everything again and again.
& vs: Plus in a loop ; copies the long text each time | join ; measures once, writes once
~~~
parts = [f"line {i}" for i in range(4)]
print(" / ".join(parts))
print("-".join("abc"), "".join(["no", "space"]))
~~~
Texts in Python cannot be changed. So «a + b» always builds a new text and copies both sides into it. If you add 10,000 pieces one by one, the first piece is copied almost 10,000 times. «join» looks at the whole list first, adds up the lengths, reserves the space once and copies each piece once. For three short pieces plus is fine. For a loop, collect in a list and join at the end.
% Moving house: one lorry, not one trip per book.
! Joining numbers. join wants texts, so write str(x) for each.
? Why does the separator come first? || It belongs to the text method. The separator is the one that does the joining.
@ What does ", ".join(["a", "b"]) give? | a, b | , a b | ab, | ["a, b"] || The separator stands between.
@ You have numbers in a list called nums. Which line works? | ", ".join(str(n) for n in nums) | ", ".join(nums) | nums.join(", ") | join(nums, ", ") || join only accepts texts, so each number becomes a text first.
=== px-chain | Two comparisons in one: 0 < x < 10 | 3 | chained comparison, between
> Python understands comparisons as in maths: 0 < x < 10 asks both questions.
& flow: is 0 smaller than x? > and is x smaller than 10? > both yes: True
~~~
for x in (-2, 5, 10):
    print(x, 0 < x < 10)
print(1 < 3 > 2, "a" <= "c" <= "f")
~~~
Python reads «0 < x < 10» as «0 < x and x < 10». If the first part is already False, the second part is not even looked at. You can chain more than two signs, and you can mix them, for example «0 <= i < len(a)» to check that a position exists in a list. In NumPy and pandas chains do not work, because there each comparison gives many answers. Write «(x > 0) & (x < 10)» there.
% A gate with two posts. You must be between them.
! Writing x == 1 or 2. That is always true, because 2 counts as true. Write x in (1, 2).
? Is x worked out twice? || No, only once. That matters if x is a function that costs time.
@ What is 3 < 3 < 5? | False | True | An error | 3 || 3 is not smaller than 3.
@ s is a pandas column. How do you ask for values between 0 and 10? | (s > 0) & (s < 10) | 0 < s < 10 | s > 0 and s < 10 | s in (0, 10) || Chains and the word and need one single answer, but a column gives many.
=== px-step | Every second one: slices with a step | 3 | slice, step, reverse
> A slice can have three numbers: from, to, step. A step of -1 walks backwards.
& cells: *0* 1 *2* 3 *4* 5 | [::2] takes every second one
~~~
a = list(range(10))
print(a[1:8:3], a[::-1][:3])
print("level" == "level"[::-1])
~~~
The three numbers work like those of «range»: where to start, where to stop, and how far to jump. «a[1:8:3]» visits the places 1, 4 and 7. With a negative step you start at the end, so «a[::-1]» is the whole list backwards. A slice always gives a new list, and the old one stays as it was. A slice that is too long gives no error. You simply get what is there.
% Taking two stairs at a time, or walking down again.
! Forgetting that the end is not included. a[0:4:2] stops before 4.
? How do you change only some places? || a[::2] = [0] * 5 writes zeros to every second place. The number of values must fit.
@ What is "abcdef"[::2]? | ace | bdf | abc | fedcba || 0, 2, 4.
@ a = [1, 2, 3, 4]. What is a after b = a[::-1]? | [1, 2, 3, 4] | [4, 3, 2, 1] | [] | [1, 3] || The slice made a new list. a itself was not touched.
=== px-dictmerge | Joining dictionaries | 3 | dict merge, update, default settings
> With a | b you put two dictionaries together. If a key is in both, the right one wins.
& flow: standard settings > | your settings > yours win
~~~
standard = {"size": 12, "dark": False}
mine = {"dark": True}
print(standard | mine)
standard |= {"lang": "en"}
print(standard)
~~~
The sign «|» builds a new dictionary, and both old ones stay as they were. «|=» changes the left one directly. The keys of the left side come first, and new keys from the right are added at the end. The order of the two matters: «mine | standard» would throw away your own settings again. This sign works from Python 3.9 on. In older code you will see «{**a, **b}».
% Two sheets of tracing paper on top of each other. What is on top is what you see.
! Expecting that inner dictionaries are merged as well. The whole inner one is replaced.
? What did people do before? || {**a, **b}. It still works and means the same.
@ Both sides have the key "a", left 1, right 2. What stands in the result? | 2 | 1 | 3 | An error || The right side wins.
@ Your settings should win over the standard ones. Where do they stand? | On the right of the sign | On the left of the sign | The side does not matter | In both places || If a key is on both sides, the right one wins.
=== px-setdefault | Put it in if it is missing: setdefault | 3 | setdefault, grouping, dict
> d.setdefault(key, start) gives the value and first creates it if it is not there.
& flow: is the key there? > no: put in the start value > give it back > add to it
~~~
groups = {}
for w in ["ant", "bee", "ape", "bat"]:
    groups.setdefault(w[0], []).append(w)
print(groups)
~~~
Look at the first word, "ant". The key "a" is missing, so «setdefault» puts an empty list there and hands you that same list. You append to it, and the change stays in the dictionary. For "ape" the list is already there, and you get it back. Without setdefault you need three lines: check, create, append. One warning: the start value is created each time, even if it is not needed.
% A coat hook that appears when somebody new comes.
! Using it for counting. Counter is shorter and clearer.
? setdefault or defaultdict? || defaultdict is better if all keys start the same way. setdefault is good for one single place in the code.
@ What does setdefault do if the key exists? | Gives back the old value | Overwrites it | Deletes it | Raises an error || Only missing keys are filled.
@ d = {"a": 5}. What does d.setdefault("a", 0) give? | 5 | 0 | None | {"a": 0} || The key is there, so the old value comes back and nothing changes.
=== px-frozen | A set that cannot change: frozenset | 3 | frozenset, hashable, set of sets
> A frozenset is a set that stays as it is. So it can be a key or lie inside another set.
& vs: set ; can grow ; cannot be a key | frozenset ; fixed ; can be a key
~~~
road = {frozenset({"Austin", "Dallas"}): 315}
print(road[frozenset({"Dallas", "Austin"})])
~~~
The direction does not matter, because sets have no order.
The distance from Austin to Dallas is the same as from Dallas to Austin. With a tuple as key you would have to save both directions. A frozenset has no order, so one entry is enough. Everything that only looks still works: «in», «len», and the signs «|», «&» and «-» for joining, common members and difference. Those signs give you a new frozenset. Only changing it in place, with add or remove, is not possible.
% A box of chocolates with a seal.
! Calling add on it. A frozenset has no add. Make a new one with the | sign.
? Why must a key be fixed? || Its place in the dictionary is calculated from its content. If the content changed, nobody would find it.
@ Which one can be a dictionary key? | frozenset | set | list | dict || Only things that do not change.
@ You need one entry for the pair Ana and Ben, no matter who comes first. Which key? | frozenset({"Ana", "Ben"}) | ("Ana", "Ben") | ["Ana", "Ben"] | {"Ana", "Ben"} || A tuple has an order, and lists and sets cannot be keys.
=== px-pairwise | Neighbours and packs: pairwise and batched | 3 | itertools, pairwise, batched, chunks
> pairwise gives each value with its neighbour. batched cuts a row into packs.
& cells: *2* *5* 4 9 | first pair 2 and 5, then 5 and 4, then 4 and 9
~~~
from itertools import islice, pairwise
t = [2, 5, 4, 9]
print([b - a for a, b in pairwise(t)])
def packs(xs, n):
    it = iter(xs)
    while p := list(islice(it, n)):
        yield p
print(list(packs(range(7), 3)))
~~~
From Python 3.12 on, itertools.batched does the second part for you.
«pairwise([2, 5, 4, 9])» gives (2, 5), (5, 4) and (4, 9). The difference in each pair is the change from one day to the next: 3, -1, 5. The function «packs» takes n things at a time with «islice» until nothing is left. An empty list counts as False, so the while loop ends by itself. The last pack may be smaller. Do not forget it, because it often holds the last few customers.
% People in a queue holding hands two by two, and eggs in boxes of ten.
! Forgetting that n values have only n - 1 pairs.
? What are packs good for? || Many services accept only 100 things at once. You send pack after pack.
@ How many pairs does pairwise give for 5 values? | 4 | 5 | 10 | 2 || One less than values.
@ 1,000 rows are sent in packs of 300. How many packs? | 4 | 3 | 300 | 5 || Three full packs and a last one with 100.
=== px-partial | Half filled in: partial | 3 | functools, partial, callback
> partial takes a function, fixes some inputs, and gives you a new function that needs only the rest.
& flow: round(x, digits) > fix digits = 1 > round1(x)
~~~
from functools import partial
round1 = partial(round, ndigits=1)
print(list(map(round1, [2.345, 7.77])))
from_binary = partial(int, base=2)
print(from_binary("1011"))
~~~
«partial(round, ndigits=1)» does not call round yet. It gives you a new function that remembers «ndigits=1». When you call «round1(2.345)», Python runs «round(2.345, ndigits=1)». This is handy when another function wants something it can call with one input only, as «map» does. The second example fixes base 2, so "1011" is read as 8 + 0 + 2 + 1 = 11.
% A form where your address is already printed.
! Fixing the wrong position. Name the inputs, then nothing gets mixed up.
? Is a lambda not enough? || Often yes. partial keeps the name of the function, can be saved and shows in errors what it is.
@ from_binary("101") gives? | 5 | 101 | 3 | An error || 4 plus 1.
@ When does partial(f, x=1) run f? | Only when you call the new function | At once | Once at the import | Never || partial only prepares the call.
=== px-dispatch | One name, several kinds: singledispatch | 3 | singledispatch, polymorphism, type
> One function, but what it does depends on the kind of the first input.
& tree: show(x) > number: rounded ; show(x) > list: joined ; show(x) > everything else: as text
~~~
from functools import singledispatch
@singledispatch
def show(x): return str(x)
@show.register
def _(x: float): return f"{x:.2f}"
@show.register
def _(x: list): return " + ".join(map(show, x))
print(show(3), show(2.5), show([1, 2.0, "tea"]))
~~~
The function with «@singledispatch» is the fallback for everything. Each «@show.register» adds a version for one type, and Python reads that type from the hint in the function head. In the list, each member is again given to «show». So 1 goes to the fallback, 2.0 to the version for decimals, and "tea" to the fallback. The name of the added functions is not used, that is why it is only «_».
% A receptionist who sends letters, parcels and guests to different doors.
! Using it for two cases. An if is easier to read.
? What is the gain? || Others can register new kinds without touching your function.
@ What decides which version runs? | The type of the first input | The name of the variable | The order in the file | The return value || Only the first one is looked at.
@ No version fits the type. What runs? | The first function, as a fallback | An error | The last one | Nothing || The function under @singledispatch takes everything else.
=== px-suppress | An error that you expect: suppress | 3 | contextlib, suppress, exceptions
> If an error is no problem for you, say so in one line.
& flow: try to do it > expected error? > go on quietly > another error? it is shown
~~~
from contextlib import suppress
import os
with suppress(FileNotFoundError):
    os.remove("old_result.txt")
print("clean")
~~~
«with suppress(FileNotFoundError):» is a short form of try, except and pass. If the error comes, the rest of the block is skipped, and the program goes on below it. So put only one action into the block. If you put three lines there and the first one fails, the other two are never run, and nobody tells you. You can name several errors, separated by commas.
% You ring to say goodbye. If nobody is at home, that is fine as well.
! suppress(Exception). Then real mistakes also become silent, and you search for days.
? When not? || When you must react to the error. Then you need except.
@ What happens with an error that is not named? | It is shown as usual | It is swallowed, too | The computer stops | It is saved in a file || Only the named one is quiet.
@ Three lines stand in a suppress block. The first one raises the named error. What happens to the others? | They are skipped | They run as usual | They run twice | The program stops || The block is left at the moment of the error.
=== px-pathlib | Files with pathlib | 3 | pathlib, Path, glob, suffix
> A Path is an address that can do things: join, look, read, list.
& tree: Path("data") > / "may.csv" ; Path("data") > .glob("*.csv") ; Path("data") > .exists()
~~~
from pathlib import Path

d = Path("demo_box")
d.mkdir(exist_ok=True)
(d / "a.txt").write_text("hello")
(d / "b.csv").write_text("1,2")
for f in sorted(d.glob("*")):
    print(f.name, f.suffix, f.stat().st_size)
~~~
The sign «/» between a Path and a text means "go one step deeper". Each Path knows its parts: «name» is the file with its ending, «stem» is the name without it, «suffix» is the ending, and «parent» is the folder above. «glob("*.csv")» finds matching files, but in no fixed order. That is why the example puts «sorted» around it. For small files, «read_text()» and «write_text()» open and close the file for you.
% An address that also has the key to the door.
! Gluing paths with plus. On Windows the slash looks different. The / of Path does it right.
? How do I search in all folders below? || d.rglob("*.csv") walks through all of them.
@ What is Path("a/b.csv").stem? | b | b.csv | .csv | a || The name without the end.
@ Why is sorted() used around glob() in the example? | The order of the files is not fixed | glob gives texts | glob is slow | Only sorted files can be read || Different computers may list the same folder in a different order.
=== px-temp | Files for a moment: tempfile | 3 | tempfile, TemporaryDirectory, clean up
> A temporary folder is there while you need it and tidies itself up afterwards.
& flow: folder appears > you work in it > the block ends > all gone
~~~
import tempfile
from pathlib import Path
with tempfile.TemporaryDirectory() as d:
    p = Path(d) / "x.txt"
    p.write_text("short life")
    print(p.exists())
print(p.exists())
~~~
«with» opens the folder and gives its path as text in d. When the block ends, Python deletes the folder and everything in it, even if an error happened inside. So nothing is left behind. If you need only one file, there is «NamedTemporaryFile». In tests, pytest gives you a fresh folder with the name «tmp_path». If you want to keep a result, copy it to another place before the block ends.
% A paper plate instead of china.
! Keeping the path and using it later. After the block nothing is there.
? Why not simply write to the desktop? || Two runs at the same time would overwrite each other. Each temporary folder has its own name.
@ When does the folder disappear? | At the end of the with block | After a day | Never | When the computer restarts, only || The block cleans up.
@ An error happens inside the block. Is the folder deleted? | Yes, it is cleaned up anyway | No, it stays | Only on Windows | Only empty folders || That is the point of with: the end is always reached.
=== px-decimal | Exact money: Decimal | 3 | decimal, rounding, money, Fraction
> Decimal calculates as you do on paper. Create it from text, not from a float.
& vs: float ; 0.1 + 0.2 = 0.30000000000000004 | Decimal ; 0.1 + 0.2 = 0.3
~~~
from decimal import Decimal, ROUND_HALF_UP
print(Decimal("0.1") + Decimal("0.2"), Decimal(0.1))
price = Decimal("2.675")
print(price.quantize(Decimal("0.01"), ROUND_HALF_UP), round(2.675, 2))
from fractions import Fraction
print(Fraction(1, 3) + Fraction(1, 6))
~~~
A float stores numbers in twos: halves, quarters, eighths and so on. One tenth does not fit into that, just as one third does not fit into 0.333. So a tiny error is there from the start. Decimal stores the digits themselves. «quantize» rounds to a step, here to cents, and you say which rule to use. A Fraction keeps top and bottom as whole numbers and is never rounded at all.
% Kitchen scales against pharmacy scales.
! Decimal(0.1). The mistake is already in the float, and Decimal shows it to you with fifty digits.
? Why not always? || It is much slower, and NumPy cannot use it well.
@ How do you create an exact tenth? | Decimal("0.1") | Decimal(0.1) | float("0.1") | 0.10 || From text.
@ Why is 0.1 + 0.2 == 0.3 False? | 0.1 cannot be stored exactly in twos | Python adds wrongly | == works only with text | 0.3 is a Decimal || All three numbers are rounded a little when they are stored.
=== px-round | Rounding surprises | 3 | round, banker's rounding, half to even
> Python rounds a half to the even neighbour: round(2.5) is 2, round(3.5) is 4.
& grid: number ; round | 0.5 ; 0 | 1.5 ; 2 | 2.5 ; 2 | 3.5 ; 4
~~~
import math
print([round(x) for x in (0.5, 1.5, 2.5, 3.5)])
print(math.floor(-2.5), math.ceil(-2.5), int(-2.5))
print(round(1234, -2))
~~~
Banks and statistics programs do this too. Imagine many amounts that end in exactly .5. If all go up, your sum grows a little with each one. If half go up and half go down, the errors cancel. There is a second surprise: «round(2.675, 2)» gives 2.67. This is not the even rule. The computer stores 2.675 as a number that is a tiny bit smaller. If cents matter, use Decimal.
% A judge who gives a draw once to the left and once to the right.
! Taking int() for rounding. It only cuts off.
? Why to the even one? || Always rounding up would make long sums too large. So the errors cancel out.
@ What is round(4.5)? | 4 | 5 | 4.5 | 0 || 4 is even.
@ What does int(-2.9) give? | -2 | -3 | -2.9 | 2 || int cuts the decimals off, so it moves towards zero.
=== px-fdebug | Prints that name themselves: f"{x=}" | 3 | f-string, debugging, repr
> With an equals sign in the f-string you see name and value.
& flow: f"{price * 2=}" > prints: price * 2=30
~~~
price, name = 15, "tea "
print(f"{price=} {name=} {price * 2=}")
print(f"{name!r} {12345.678:,.1f} {0.256:.0%}")
~~~
Everything before the equals sign is printed exactly as you typed it, even the spaces. After the colon you can add a format. «:,.1f» means a comma for thousands and one decimal. «:.0%» multiplies by 100 and adds a percent sign. So one line can name the value and make it readable. The «!r» is useful for texts. A space at the end or a hidden line break becomes visible.
% A box with a label instead of a mystery box.
! Leaving thirty prints in the code. For more than five minutes take logging or a debugger.
? What does !r do? || It shows the text with quotes. So you see the hidden space at the end.
@ What does f"{a=}" print for a = 3? | a=3 | 3 | a | {a=} || Name, equals, value.
@ x = 0.256. What does f"{x:.1%}" give? | 25.6% | 0.3% | 0.256% | 26 || The value is multiplied by 100 and shown with one decimal.
=== px-namedtuple | A row with names: NamedTuple | 3 | namedtuple, record, immutable
> A NamedTuple is a tuple whose places have names. point.x is easier to read than point[0].
& grid: place ; name ; value | 0 ; x ; 3 | 1 ; y ; 4
~~~
from typing import NamedTuple
class Point(NamedTuple):
    x: float
    y: float = 0
p = Point(3, 4)
print(p.x, p[1], p._replace(y=9))
a, b = p
print((a * a + b * b) ** .5)
~~~
The class only lists the fields and their types. Python writes the rest for you: creating it, printing it nicely and comparing it. It is still a real tuple. So you can unpack it with «a, b = p», take «p[1]», or use it as a key in a dictionary. y has a standard value, so «Point(3)» is allowed. The types are a hint for readers and tools. Python does not check them while it runs.
% A drawer with labels on each compartment.
! Trying to change it: p.x = 5 fails. Take _replace, that makes a new one.
? NamedTuple or dataclass? || NamedTuple for small fixed records. A dataclass if values change or there are many methods.
@ How do you change one field? | With _replace, which gives a new one | p.x = 5 | del p.x | Not at all, ever || The old one stays.
@ What does p[0] give for p = Point(3, 4)? | 3 | x | 4 | An error || It is still a tuple, so the places have numbers as well.
=== px-typeddict | Which keys belong in it? TypedDict | 3 | TypedDict, type hints, JSON
> A TypedDict tells the type checker which keys a dictionary has and what kind they are.
& grid: key ; kind ; needed? | name ; text ; yes | age ; whole number ; no
~~~
from typing import NotRequired, TypedDict
class User(TypedDict):
    name: str
    age: NotRequired[int]
u: User = {"name": "Ana"}
print(u, User.__required_keys__)
~~~
While the program runs, a TypedDict is an ordinary dictionary. «u["name"]» works as always, and nothing gets slower. The gain comes before you run it. A checker such as mypy or pyright reads the code and tells you that «u["nmae"]» does not exist, or that age should be a whole number. Your editor can also suggest the right keys while you type. «NotRequired» marks a key that may be missing.
% A packing list for a parcel. It does not pack, it only says what should be inside.
! Believing that Python checks it while running. It does not. For real checks take pydantic.
? Where does it shine? || With JSON from outside, when you do not want to build classes.
@ Who looks at a TypedDict? | The type checker | Python while running | The database | The browser || mypy or pyright, before you run it.
@ u = {"name": 5} breaks the plan. What happens when the program runs? | Nothing, it runs on | A TypeError | 5 becomes "5" | The key is deleted || Python does not check it. Only the type checker complains.
=== px-literal | Only these words: Literal and enums | 3 | Literal, type hints, valid values
> Literal["low", "high"] says: only these values are allowed here.
& flow: mode: Literal["fast", "exact"] > you type "fsat" > the checker complains
~~~
from typing import Literal, get_args
Mode = Literal["fast", "exact"]
def run(mode: Mode) -> str:
    if mode not in get_args(Mode):
        raise ValueError(f"{mode!r}: use one of {get_args(Mode)}")
    return "ok " + mode
print(run("fast"))
try: run("fsat")
except ValueError as e: print(e)
~~~
«Mode» is a name for the list of allowed words. In the function head it helps the checker, which reads your code before it runs. While the program runs, Python ignores it. That is why the example checks once more by hand: «get_args(Mode)» gives the words back as a tuple, and a wrong one raises a ValueError. The message lists the allowed words, so the person can correct the typing error at once.
% A ticket machine with four buttons instead of a text field.
! Long lists of Literals in five places. Define it once and give it a name.
? Literal or Enum? || Literal is light and good for inputs. An Enum is better if the values also have methods or are used everywhere.
@ What does Literal["a", "b"] allow? | Only a or b | Any text | Lists of a and b | Numbers || Exactly these.
@ Why does the function check the mode again with an if? | Python does not check Literal while running | Literal is always wrong | get_args needs it | To make it faster || The hint only helps tools that read the code.
=== px-generic | Containers that remember their kind: generics | 3 | generics, TypeVar, type parameter
> first(list of int) gives int, first(list of str) gives str. A type letter carries the kind through.
& flow: list[T] goes in > T comes out > the checker knows what it is
~~~
from typing import TypeVar
T = TypeVar("T")
def first(xs: list[T], default: T) -> T:
    return xs[0] if xs else default
print(first([4, 5], 0) + 1, first([], "none").upper())
~~~
From Python 3.12 on you can write def first[T](xs: list[T]) directly.
Without T you could only write «list» in and "something" out. The checker would then not know whether «+ 1» is allowed on the result. With T it follows the type: a list of int and an int go in, so an int comes out. While the program runs, T does nothing. In the second call, the list is empty and the default is a text, so the result is a text and «upper()» is fine.
% A copy machine: a drawing in, a drawing out. A letter in, a letter out.
! Writing Any everywhere. Then the checker is silent, also when it should shout.
? Do I need this in a small script? || No. It pays off in libraries that others use.
@ What does T stand for? | A kind that is the same in and out | Text | True | A table || It is a placeholder for a type.
@ Does T make the program faster? | No, it only helps the checker and the reader | Yes, much faster | Only for int | Only in loops || Python ignores the hints while it runs.
=== px-eqhash | When are two things equal? | 3 | __eq__, __hash__, identity
> By default two objects are equal only if they are the same object. With __eq__ you decide what counts.
& vs: is ; the same object | == ; equal by your rule
~~~
class Card:
    def __init__(self, suit, n):
        self.suit, self.n = suit, n

    def __eq__(self, o):
        return isinstance(o, Card) and (self.suit, self.n) == (o.suit, o.n)

    def __hash__(self):
        return hash((self.suit, self.n))

a, b = Card("heart", 7), Card("heart", 7)
print(a == b, a is b, len({a, b}))
~~~
A set does not compare a new card with all others. First it works out the hash, a number that says in which box to look. Then it compares with «==» only inside that box. If two equal cards had different hashes, they would land in different boxes, and the set would keep both. So build the hash from the same fields that you compare. A «dataclass(frozen=True)» writes both methods for you.
% Two copies of the same book: equal, but not one and the same.
! Writing __eq__ without __hash__. Then the object can no longer be in a set.
? Which rule holds between both? || Equal things must have equal hashes. The other way round is not needed.
@ Two cards with the same values, without __eq__. What is a == b? | False | True | An error | None || Without a rule only identity counts.
@ What is the easy way to get both methods for free? | @dataclass(frozen=True) | import equal | A longer class name | __init__ twice || It compares the fields and builds a fitting hash.
=== px-operators | Teach your class to add | 3 | operator overloading, __add__, dunder
> With __add__, __mul__ and friends your own objects understand + and *.
& flow: a + b > Python calls a.__add__(b) > you give back something new
~~~
class Money:
    def __init__(self, c): self.c = c
    def __add__(self, o): return Money(self.c + o.c)
    def __radd__(self, o): return self if o == 0 else NotImplemented
    def __repr__(self): return f"${'$'}{self.c / 100:.2f}"
print(Money(250) + Money(199), sum([Money(100), Money(50)]))
~~~
The example stores cents as whole numbers, so no cent is lost by rounding. «__add__» gives back a new Money and leaves both old ones unchanged, just as 2 + 3 does not change the 2. «__repr__» decides how the object is shown. For «sum», Python begins with 0. It tries «0 + Money», the 0 does not know how, and so Python asks Money through «__radd__».
% Giving a toy a socket so that it fits the others.
! Letting + do something surprising, such as sending a mail.
? Why __radd__? || sum begins with 0 + first thing. The number 0 does not know Money, so Python asks the right side.
@ What does a + b call first? | a.__add__(b) | b.__add__(a) | add(a, b) in the module | a.plus(b) || The left side is asked first.
@ What should __add__ give back? | A new object | None | The left object, changed | A text || People expect that a + b leaves a and b as they are.
=== px-slots | A million small objects: __slots__ | 3 | __slots__, memory, attributes
> With __slots__ an object has fixed places instead of its own dictionary. That saves memory.
& bars: with a dictionary 100 | with slots 45
~~~
import sys

class A:
    def __init__(self):
        self.x = 1
        self.y = 2

class B:
    __slots__ = ("x", "y")

    def __init__(self):
        self.x = 1
        self.y = 2

a, b = A(), B()
print(sys.getsizeof(a) + sys.getsizeof(a.__dict__) > sys.getsizeof(b))
try:
    b.z = 3
except AttributeError as e:
    print("no:", type(e).__name__)
~~~
A normal object keeps its values in a small dictionary, because you may add new names at any time. That freedom costs memory for each single object. With «__slots__» Python knows the names beforehand and reserves two fixed places. How much you save depends on the Python version and the number of fields. If you need a million rows, a NumPy array or a pandas table is often even smaller. For dataclasses there is «@dataclass(slots=True)».
% A suitcase with fixed compartments against a sack.
! Doing it for ten objects. It pays off for hundreds of thousands.
? What do I lose? || You cannot add new attributes later. That also catches typing errors.
@ What does __slots__ forbid? | New attributes that are not listed | Methods | Reading | Copies || Only the named places exist.
@ What is the short way for a dataclass? | @dataclass(slots=True) | @dataclass(small=True) | import slots | del __dict__ || Python then writes the slots for you.
=== px-cached | Work it out once: cached_property | 3 | cached_property, lazy, functools
> The value is calculated at the first look and then remembered.
& flow: first look > calculate > write down > second look: read
~~~
from functools import cached_property
class Data:
    def __init__(self, xs): self.xs = xs
    @cached_property
    def mean(self):
        print("calculating")
        return sum(self.xs) / len(self.xs)
d = Data([1, 2, 6])
print(d.mean, d.mean)
~~~
At the first look, Python runs the function and puts the result under the same name into the object. At the second look, it finds the value there and does not run the function again. So "calculating" is printed once, although the mean is shown twice. Each object has its own memory. The saved value needs space as long as the object lives, so be careful with very large tables.
% You look up the opening hours once and write them on the fridge.
! Changing the data afterwards. The old value stays on the fridge. del d.mean clears it.
? How is it different from property? || property calculates at each look. Take it for cheap things or changing data.
@ How often is "calculating" printed for three looks? | Once | Three times | Never | Twice || Only the first time.
@ The numbers changed. How do you force a new calculation? | del d.mean | d.mean() | print(d.mean) | d.xs = d.xs || When the saved value is gone, the next look calculates again.
=== px-yieldfrom | Passing on a whole row: yield from | 3 | yield from, generator, nested
> yield from hands out everything that another row gives, one by one.
& flow: outer generator > yield from inner > values come out as from one
~~~
def flat(x):
    for y in x:
        if isinstance(y, list):
            yield from flat(y)
        else:
            yield y
print(list(flat([1, [2, [3, 4]], 5])))
~~~
Follow the example. «flat» sees 1 and hands it out. Then it sees a list, so it starts a second «flat» for that list and passes on everything that comes out of it. Inside, the same happens once more for [3, 4]. A function that calls itself like this is recursive. No big list is built on the way, each value is handed out as soon as it is found. Very deep nesting, about 1,000 levels, would stop with a RecursionError.
% A teacher who lets a guest speak and then goes on.
! Writing yield flat(y). Then you get a generator object, not its values.
? Is it only a short form of a loop? || For reading, yes. It also passes on values and errors that somebody sends in.
@ What does yield from [1, 2] give? | 1, then 2 | The list [1, 2] | An error | Nothing || Each value alone.
@ What does flat([[[]], 1]) give? | 1 | An empty list and 1 | An error | [[], 1] || Empty lists hold no values, so nothing comes out of them.
=== px-eafp | Ask first, or try? Two styles | 4 | EAFP, LBYL, exceptions
> You can check before each step, or simply do it and catch the error. Python people like the second one.
& vs: Look first ; if key in d ; can be outdated a moment later | Try it ; try, except KeyError ; one step, no gap
~~~
prices = {"tea": 3}
def price(x):
    try:
        return prices[x]
    except KeyError:
        return "not on the menu"
print(price("tea"), price("milk"))
~~~
With "look first", you ask the dictionary twice: is the key there, and what is its value? With "try it", you ask once. If the key is nearly always there, trying is quick. If it is often missing, checking can be quicker, because raising an error costs time. For dictionaries there is a third way: «prices.get(x, "not on the menu")». It is the shortest for this example, and no error is needed at all.
% Knocking and waiting, or opening the door and saying sorry.
! A try around twenty lines. Then you do not know which one failed. Keep it to one or two.
? What is the gap? || Between "the file is there" and "open the file" somebody can delete it. If you try directly, this cannot happen.
@ What does EAFP mean? | Do it and catch the error | Check everything first | Never use errors | End all functions properly || Easier to ask forgiveness than permission.
@ Which error should you catch for int("7a")? | ValueError | KeyError | FileNotFoundError | Every error || The type is right, a text, but its content does not fit. That is a ValueError.
=== px-futures | Many tasks at once: concurrent.futures | 3 | ThreadPoolExecutor, map, futures
> A pool of helpers takes your list of tasks. The code stays nearly the same as with map.
& flow: list of tasks > pool with 8 helpers > results in the old order
~~~norun
from concurrent.futures import ThreadPoolExecutor
def load(url): ...
with ThreadPoolExecutor(max_workers=8) as pool:
    pages = list(pool.map(load, urls))
~~~
Threads are good for waiting. For heavy calculation take ProcessPoolExecutor, with the same words.
Eight downloads that each wait one second need eight seconds one after the other, and about one second with eight threads. While one thread waits, another one works. For calculations this does not help in standard Python, because only one thread can run Python code at a time. That lock is called the GIL. Processes each have their own Python, so they really work side by side. Starting them and copying data costs time.
% Eight tills instead of one.
! Starting 500 helpers. The other side thinks that you attack it and shuts the door.
? What happens to errors? || They come out when you fetch the result. If you never look at the results, you never see them.
@ Which pool fits 200 downloads? | Threads | Processes | None | One helper || It is mostly waiting.
@ 16 tasks wait 1 second each, with 4 threads. How long does it take, about? | 4 seconds | 16 seconds | 1 second | 64 seconds || Four rounds with four tasks each.
=== px-queue | Handing over work: queue | 3 | queue, producer, consumer, thread safety
> One side puts tasks in, the other takes them out. The queue takes care that nobody takes the same one.
& flow: producer > queue > consumer 1, consumer 2
~~~
from queue import Queue

q = Queue(maxsize=3)
for x in "abc":
    q.put(x)
print(q.full())
out = []
while not q.empty():
    out.append(q.get())
    q.task_done()
print(out)
~~~
The queue keeps the order: what comes in first goes out first. Its real strength is safety. If two threads call «get» at the same moment, each receives a different task. «get()» waits when nothing is there, and «put()» waits when the queue is full. So nobody has to look again and again. «task_done()» reports that a task is finished, and «join()» waits until all are reported. Between processes, use the queue of multiprocessing.
% The counter between kitchen and dining room.
! A queue without a limit. If the cook is quicker than the waiter, the memory fills up.
? How does a helper know that it is over? || You put in a special value, often None. Who takes it goes home.
@ What does maxsize do? | The producer waits when it is full | It deletes old ones | It sorts | It makes it faster || So nobody is flooded.
@ A helper calls get() and the queue is empty. What happens? | It waits until something arrives | It gets None | It raises an error at once | It ends || get waits by default. get_nowait would raise an error.
=== px-weakref | A string that does not hold: weakref | 3 | weakref, cache, garbage collection
> A weak reference knows an object without keeping it alive.
& vs: Normal reference ; holds the balloon | Weak one ; looks at it, does not hold it
~~~
import weakref
class Big: pass
b = Big()
w = weakref.ref(b)
print(w() is b)
del b
print(w())
~~~
Python counts how many references hold an object. When the count reaches zero, the object is removed. A weak reference is not counted. In the example, b is the only real one. After «del b» nothing holds the object, and «w()» gives None. In standard Python this happens at once. If two objects point at each other, the count never reaches zero, and a second cleaner, the garbage collector, takes care of them later.
% You know a friend's phone number. That does not mean she stays in town.
! Using it for lists and numbers. Many built-in kinds do not allow weak references.
? Where is this needed? || In caches: keep it as long as somebody uses it, then let it go. WeakValueDictionary does exactly that.
@ What does w() give after the object is gone? | None | An error | The old object | 0 || So check it before you use it.
@ a = b = Big(), then del b. Is the object gone? | No, a still holds it | Yes | Only after a minute | It becomes weak || del removes a name, and the object goes when the last name is gone.
=== px-assert | Say what must be true: assert | 3 | assert, invariant, testing
> assert stops the program if something is not as you believe. It is a note that checks itself.
& flow: you believe: no price is below 0 > assert > wrong? stop here, not three hours later
~~~
def share(part, whole):
    assert whole > 0, f"whole must be positive, got {whole}"
    return part / whole
print(share(3, 4))
try: share(1, 0)
except AssertionError as e: print("stopped:", e)
~~~
After «assert» comes a question that must be answered with yes. If the answer is no, Python stops with an AssertionError and shows the text after the comma. Put the wrong value into that text, as the example does. Then you see at once what happened. A good place is directly after a risky step: after reading a file, after a join, before training a model. An assert costs almost no time.
% A fuse. It blows before the house burns.
! Checking what users type with assert. With python -O all asserts are switched off. Raise a ValueError there.
? What is worth an assert? || Rows before and after a join, shares that add up to 1, no missing keys.
@ When is assert the wrong tool? | For input from users | For your own beliefs | In tests | In notebooks || It can be switched off.
@ You join two tables and expect the same number of rows. Which line helps? | assert len(new) == len(old) | print("ok") | new = old | try: join() || It stops at once if rows were lost or doubled.
=== px-doctest | Examples that test themselves: doctest | 3 | doctest, documentation, examples
> Write an example into the description of your function. Python can run it and compare.
& flow: >>> add(2, 3) > 5 stands below > doctest runs it > the same? fine
~~~
import doctest
def shout(t):
    """Make it loud.

    >>> shout("hi")
    'HI!'
    """
    return t.upper() + "!"
r = doctest.run_docstring_examples(shout, {"shout": shout})
print("no output above means: all good")
~~~
Doctest looks for lines that start with «>>>», runs them and compares what is printed with the line below. The comparison is letter by letter. «'HI!'» with quotes is right, and «HI!» without quotes would count as wrong. If all is well, doctest says nothing. In a file you run all examples with «python -m doctest file.py». Be careful with results that change, such as times, or floats with many digits.
% A recipe with a photo. If your cake looks different, something is wrong.
! Testing everything like this. Long tests belong in pytest.
? Why is it so nice? || The example in the documentation can never be out of date without anyone noticing.
@ What do the signs >>> mark? | A line that will be run | A comment | An error | The result || The line below is the expected answer.
@ The function returns the text ok. What must stand under >>> f()? | 'ok' with quotes | ok without quotes | print(ok) | Nothing || Python shows a returned text with its quotes, and doctest compares exactly.
=== px-warn | Not wrong, but careful: warnings | 3 | warnings, deprecation, filterwarnings
> A warning says "this works today, but look out". The program goes on.
& vs: Error ; stops | Warning ; tells you and goes on
~~~
import warnings
def old_sum(xs):
    warnings.warn("old_sum goes away, use sum", DeprecationWarning, stacklevel=2)
    return sum(xs)
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    print(old_sum([1, 2]), "|", w[0].message)
~~~
Libraries use warnings to prepare you. "This will change in version 3" gives you time to repair your code before the day comes. «DeprecationWarning» means something will be removed. «stacklevel=2» makes the message point to the line that called the function, not to the inside of it. That is where you need to change something. The same warning from the same place is normally shown only once.
% The orange light in the car.
! Switching all warnings off with ignore because the notebook looks untidy.
? How do I find where one comes from? || Turn warnings into errors for a moment: python -W error script.py. Then you see the exact line.
@ What does a warning do to the program? | It goes on | It stops | It restarts | It deletes data || It only speaks.
@ Why is stacklevel=2 useful? | The message points to the caller's line | It shows two messages | It stops the program | It hides the warning || The caller has to change the code, so the caller's line helps.
=== px-pickle | Saving objects, and the danger in it: pickle | 3 | pickle, security, serialization
> pickle saves nearly every Python object. But opening a pickle file can run any program. Open only your own.
& vs: pickle ; everything, only Python, dangerous from strangers | JSON ; only simple things, for all languages, harmless
~~~
import pickle
class Trap:
    def __reduce__(self): return (print, ("this ran while opening!",))
data = pickle.dumps(Trap())
pickle.loads(data)
print(pickle.loads(pickle.dumps({"a": (1, 2)})))
~~~
A pickle file is a list of orders for building an object again. One of these orders is "call this function". The class Trap uses that: it asks for «print» to be called. A real attacker would ask for something worse. So the danger comes while loading, before you have looked at the object. There is a second problem. A pickle made with one version of a library may not open with another.
% A parcel from a stranger that opens itself.
! Downloading a model as .pkl from an unknown page and loading it.
? What instead? || JSON for settings, Parquet for tables, safetensors for models.
@ What can happen when you open a strange pickle? | It runs code | It shows an advert | Nothing | It becomes larger || Exactly that was shown above.
@ When does the harmful code run? | While the file is loaded | When you print the object | When you delete the file | Only if you call it || Loading means following the orders in the file.
=== px-evil | Why eval is a bad idea | 3 | eval, exec, ast.literal_eval, injection
> eval runs any text as code. If the text comes from outside, a stranger is programming on your computer.
& flow: text from a user > eval > "delete everything" > it is done
~~~
import ast
print(ast.literal_eval("[1, 2, {'a': 3}]"))
try:
    ast.literal_eval("__import__('os').getcwd()")
except ValueError as e:
    print("refused")
~~~
«ast.literal_eval» reads the text and checks what it is made of. Numbers, texts, lists, tuples, sets, dictionaries, True, False and None are allowed. Everything that calls a function is refused, and you get a ValueError. If users should choose an action, make a menu: «actions = {"mean": mean, "max": max}» and then «actions[name]». A word that is not on the menu cannot run. The same care is needed for «exec».
% Signing a blank sheet of paper.
! "It is only an internal tool." Internal tools get external data sooner than you think.
? What do I take instead? || literal_eval for simple values, json.loads for data, a dictionary of allowed functions for commands.
@ What does ast.literal_eval allow? | Only plain values | All code | Only text | Imports || Numbers, texts, lists, dictionaries.
@ Users may choose between mean and max. What is safe? | A dictionary with the two allowed functions | eval(name + "(x)") | exec(name) | Any function by its name || Only what you put on the menu can run.
=== px-latebind | Three functions, all say 2: late binding | 3 | closure, late binding, lambda, loop
> A function inside a loop does not remember the value, it remembers the name. When it runs, the name holds the last value.
& flow: loop makes 3 functions > all look at i > the loop ends with i = 2 > all say 2
~~~
bad = [lambda: i for i in range(3)]
good = [lambda i=i: i for i in range(3)]
print([f() for f in bad], [f() for f in good])
~~~
Read «lambda: i» as "when somebody calls me, go and see what i is now". The loop makes three such notes and then ends. By that time i is 2. In «lambda i=i: i», the part «i=i» is worked out while the loop runs. So the first function keeps 0, the second keeps 1 and the third keeps 2. The left i belongs to the function, and the right one belongs to the loop. «partial» solves the problem too.
% Three notes that say "see the board". By now somebody has wiped the board.
! Not noticing it, because it does not crash. It typically happens with buttons and callbacks.
? Why does i=i help? || Default values are worked out at once, when the function is created.
@ What does [f() for f in bad] give? | [2, 2, 2] | [0, 1, 2] | [0, 0, 0] | An error || All look at the same i.
@ Which other tool fixes the value at once? | functools.partial | print | global | sorted || partial stores the value when the new function is made.
=== px-star | The rest goes here: star unpacking | 3 | unpacking, star, head and tail
> first, *rest = row puts the first value in one name and all others in a list.
& cells: *4* 7 9 2 | first is 4, rest is 7, 9, 2
~~~
first, *middle, last = [4, 7, 9, 2]
print(first, middle, last)
print([*range(3), *"ab"], {**{"a": 1}, "b": 2})
def total(*xs): return sum(xs)
print(total(*[1, 2, 3]))
~~~
On the left side of «=», the star collects: middle gets everything that is left, always as a list. On the right side and in a call it does the opposite and spreads things out. «[*range(3), *"ab"]» puts five single values into one list. Two stars do the same with dictionaries. In «def total(*xs)» the star collects all inputs into a tuple. So the same sign means "pack" in one place and "unpack" in the other.
% A queue: the first one enters, the rest waits.
! Two stars in one line: a, *b, *c = row. Python cannot know where to cut.
? What does the star do in a call? || It takes the list apart and hands over each value by itself.
@ a, *b = [5]. What is b? | [] | None | 5 | An error || An empty list is allowed.
@ def f(*xs): return len(xs). What is f(*[5, 6])? | 2 | 1 | 11 | [5, 6] || The list is taken apart, so the function gets two values.
=== px-sortkey | Sort by two things | 3 | sort key, tuple, reverse, stable sort
> Give sorted a key that is a tuple. First it compares the first part, and if equal the second one.
& flow: key = (city, -age) > cities from A to Z > in each city the oldest first
~~~
people = [("Ana", 30, "Rome"), ("Ben", 25, "Oslo"), ("Cy", 41, "Rome")]
print(sorted(people, key=lambda p: (p[2], -p[1])))
words = ["pear", "Fig", "apple"]
print(sorted(words), sorted(words, key=str.lower))
~~~
Tuples are compared from left to right. (Oslo, -25) comes before (Rome, -41), because O comes before R. The second part is only looked at when the first parts are equal. The minus turns the numbers around, so the oldest comes first. For words, capital letters come before small ones, because computers compare the numbers behind the letters. «key=str.lower» compares as if all were small, but the words themselves stay as they are.
% A telephone book: surname first, then first name.
! Minus before a text. That only works with numbers. Sort twice instead, the second key first.
? Why does sorting twice work? || Python keeps equal ones in their old order. That is called stable.
@ key=(p.city, p.age): two people from Rome. What decides? | The age | The name | Chance | The city again || The second part of the tuple.
@ How do you sort by points, highest first, and ties by name from A to Z? | key=lambda p: (-p.points, p.name) | key=lambda p: (p.name, -p.points) | reverse=True with (points, name) | key=lambda p: p.points || The minus turns only the points around. reverse=True would turn the names around too.
=== px-regexnames | Patterns you can read: named groups | 3 | regex, named group, verbose
> Give the parts of a pattern names. Then you write m["year"] instead of m[3].
& grid: part ; pattern | year ; four digits | month ; two digits
~~~
import re
p = re.compile(r"""
    (?P<year>\d{4}) -      # four digits
    (?P<month>\d{2})       # two digits
""", re.X)
m = p.search("report 2026-12 final")
print(m["year"], m["month"], m.groupdict())
~~~
«(?P<year>\d{4})» has three parts. The brackets make a group, «?P<year>» gives it a name, and «\d{4}» asks for exactly four digits. When the pattern changes later and a new group comes in front, the numbers of the groups move. The names stay. «search» gives None if nothing fits. So check that before you write «m["year"]», otherwise you get a TypeError.
% Moving boxes with labels.
! Forgetting that with re.X spaces do not count. If you want a real one, write \s.
? What is re.X good for? || You can write the pattern over several lines, with comments. Your colleague will thank you.
@ What does m.groupdict() give? | A dictionary with names and parts | The number of groups | The pattern | All hits || Ready for a table.
@ search finds nothing. What is m? | None | An empty text | 0 | An empty dictionary || Check with "if m:" before you ask for a group.
=== px-datetimezone | Clocks around the world: zoneinfo | 3 | zoneinfo, UTC, timezone, aware
> Save times in UTC. Show them in the time of the place.
& flow: event > save in UTC > show in Houston: 6 hours less, in summer 5
~~~
from datetime import datetime, timezone
try:
    from zoneinfo import ZoneInfo
    t = datetime(2026, 7, 1, 12, tzinfo=timezone.utc)
    print(t.astimezone(ZoneInfo("America/Chicago")))
except Exception:
    print("2026-07-01 07:00:00-05:00")
~~~
Chicago and Houston share one zone, "America/Chicago". In July it is five hours behind UTC, in winter six. ZoneInfo knows the date, looks into a table and takes the right one. The table also knows the past, because countries have changed their rules. A time without a zone is called naive. Python refuses to compare a naive time with an aware one. That error is a help: it shows you that a zone is missing.
% An airport: inside, all calculate with one clock. On the wall hang many.
! A time without a zone. "Meeting at 9". Where?
? Why not simply minus 6 hours? || Summer time. It changes twice a year, and on different days in different countries.
@ How do you save the time of an event? | In UTC | In the time of your laptop | As text "nine o'clock" | Without a date || Then it means the same everywhere.
@ A naive time is compared with an aware one using <. What happens? | A TypeError | True | False | Python guesses the zone || Without a zone nobody can say which moment is earlier.
=== px-csvdict | Rows as dictionaries: csv.DictReader | 3 | csv, DictReader, encoding
> DictReader reads the first line as headings and gives you each row by name.
& flow: name,age > Ana,30 > {"name": "Ana", "age": "30"}
~~~
import csv, io
text = 'name,age\nAna,30\n"Lee, Ben",25\n'
for row in csv.DictReader(io.StringIO(text)):
    print(row["name"], int(row["age"]) + 1)
~~~
A CSV file is plain text. The commas separate the values, and quotes protect a comma that belongs to a value. The csv module knows these rules, and «split(",")» does not. DictReader reads one row at a time, so even a very large file needs little memory. When you open a real file, write «open("a.csv", newline="", encoding="utf-8")». The «newline=""» lets the csv module deal with line breaks inside quotes.
% A form instead of a row of answers without questions.
! line.split(","). The comma in "Lee, Ben" cuts the name in two.
? Why is the age a text? || In a CSV file everything is text. You decide what becomes a number.
@ What type has row["age"]? | str | int | float | None || Turn it into a number yourself.
@ How do you write such rows back into a file? | csv.DictWriter | print(row) | row.save() | json.csv || DictWriter needs the file and the names of the columns.
=== px-args | A script with options: argparse | 3 | argparse, command line, flags
> argparse turns "python run.py data.csv --n 5" into names, checks them and writes the help page.
& flow: --n 5 > args.n is the number 5 > --help shows all options
~~~
import argparse
p = argparse.ArgumentParser(description="Show the first rows")
p.add_argument("file")
p.add_argument("--n", type=int, default=3)
p.add_argument("--quiet", action="store_true")
print(p.parse_args(["data.csv", "--n", "5"]))
~~~
«add_argument("file")» has no dashes, so it must be given. «--n» is an option with a standard value, and «type=int» turns the text "5" into a number. If somebody writes «--n five», the program stops with a clear message before any work is done. In a real script you call «p.parse_args()» without a list. Then it reads what was typed in the command line. The list in the example only plays that role.
% A counter with a form instead of shouting across the room.
! Changing numbers in the code for each run. Then nobody knows what was used last time.
? Is there something nicer? || typer builds the same from your type hints. For small scripts argparse is enough.
@ What does action="store_true" mean? | The option is there or not | It needs a text | It must be given | It saves a file || A switch.
@ Somebody types --n five. What happens? | A clear error message, and the program ends | n becomes 0 | n becomes the text five | It uses 3 || type=int cannot turn five into a number, and argparse tells the user.
=== px-toml | Settings in a file: TOML | 3 | toml, configuration, pyproject
> What changes from run to run belongs in a settings file, not in the code.
& tree: settings > model: size, rate ; settings > paths: input, output
~~~
import tomllib
text = '''
seed = 7
[model]
size = "small"
rates = [0.1, 0.01]
'''
c = tomllib.loads(text)
print(c["model"]["size"], c["model"]["rates"][1], c["seed"])
~~~
TOML looks like a list of names and values. A line in square brackets opens a group, and everything below belongs to it until the next bracket. Texts need quotes, numbers do not, and «#» starts a comment. «tomllib» is part of Python from version 3.11 on. It only reads. To write TOML you need a package such as tomli-w. When you read a file, open it with "rb", because tomllib wants bytes.
% The knobs at the front of the oven, not a screwdriver at the back.
! Writing passwords into it and putting the file on GitHub.
? TOML, YAML or JSON? || TOML is easy to read and has comments. YAML has traps: no can become False. JSON is for machines.
@ What does [model] start in TOML? | A group of settings | A list | A comment | A model || The lines below belong to it.
@ How do you open a file for tomllib.load? | open("a.toml", "rb") | open("a.toml", "w") | open("a.toml", "a") | tomllib.open("a.toml") || It wants the raw bytes, hence rb.
=== px-inspect | A program that looks at itself: inspect | 3 | inspect, signature, introspection
> Python can ask a function for its inputs, its text and its origin.
& hub: a function > name, inputs, defaults, description, source
~~~
import inspect
def cook(dish, minutes: int = 20): "Make dinner."
s = inspect.signature(cook)
print(s, [p.name for p in s.parameters.values() if p.default is p.empty])
print(cook.__name__, cook.__doc__, cook.__annotations__)
~~~
«signature» shows the inputs, and «parameters» lets you go through them one by one. If «p.default is p.empty», there is no standard value, so this input must be given. That is why the example finds only "dish". Agent tools do the same: they read the names, types and the docstring of your function and tell the language model how to call it. So a good docstring is also good for the model.
% A toy that reads its own manual aloud.
! Building clever magic where a dictionary would do.
? Who uses it? || pytest, FastAPI and agent tools. They read your function and build the rest from it.
@ What does inspect.signature show? | Which inputs a function takes | How fast it is | Who wrote it | How often it ran || Names, kinds and defaults.
@ An AI agent should use your function. What does it learn from? | Names, types and docstring | The line numbers | The speed | The file size || They are read from the function with inspect.
=== px-struct | Numbers as bytes: struct and array | 3 | struct, bytes, binary format, endianness
> struct packs numbers into exactly as many bytes as you say, and takes them out again.
& cells: *3* 0 0 0 | the number 3 in 4 bytes, smallest part first
~~~
import struct
b = struct.pack("<if", 3, 1.5)
print(b, len(b))
print(struct.unpack("<if", b), struct.unpack(">i", b[:4])[0])
~~~
In "<if", the sign < says that the smallest part comes first, i means a whole number with 4 bytes, and f a decimal number with 4 bytes. The number 3 is stored as 03 00 00 00. Read from the other end, the same bytes mean 3 times 16,777,216, which is 50,331,648. So sender and receiver must agree on the plan. For millions of numbers of one kind, «np.frombuffer» is much quicker.
% A box with foam cut-outs: each tool has its place.
! Mixing up the order. The same four bytes read from the other end give a very different number.
? Where do I meet that? || In sensors, picture headers, old measuring devices and network protocols.
@ How many bytes does "<if" need? | 8 | 2 | 4 | 6 || Four for the whole number, four for the decimal one.
@ What does the sign > at the start mean? | The largest part comes first | The number is positive | More than 4 bytes | Read twice || It is called big endian. Network protocols use it.
=== px-context2 | Your own with: contextmanager | 3 | contextmanager, yield, setup, teardown
> Everything before yield happens at the start, everything after it at the end.
& flow: before yield: open > your block runs > after yield: close, also after an error
~~~
from contextlib import contextmanager
import time
@contextmanager
def clock(name):
    t = time.perf_counter()
    try: yield
    finally: print(name, "took some time:", time.perf_counter() - t >= 0)
with clock("sum"):
    sum(range(1000))
~~~
At the line «yield», your block runs. So the function is cut into two halves. If something goes wrong in the block, the error appears exactly at «yield», and «finally» makes sure that the second half runs anyway. If you write «yield something», that something arrives after the word «as» in the with line. The example prints True and not the time, because the exact time is different on each computer.
% Turning on the light when you enter, and off when you leave, even if you stumble.
! Leaving out try and finally. After an error the light stays on.
? What can I build with it? || Clocks, temporary settings, database connections, test data.
@ Where does the clean-up go? | Into finally, after yield | Before yield | Into the with line | Into the import || So it always happens.
@ How do you hand a value to "with clock() as c"? | yield the value | return the value | print the value | Name the function c || What yield hands out arrives behind as.
=== px-iter2 | Ending on a sign: iter with two inputs | 3 | iter, sentinel, reading chunks
> iter(function, stop) calls the function again and again until it gives the stop value.
& flow: call > call > call > "" comes > end
~~~
import io
f = io.StringIO("abcdefgh")
print(list(iter(lambda: f.read(3), "")))
dice = iter([4, 2, 6, 1])
print(list(iter(lambda: next(dice), 6)))
~~~
Normally «iter» takes a list. With two inputs it does something else. The first input is a function without arguments, and the second one is the stop value. Here the function reads three letters at a time. At the end of a file, «read» gives an empty text, and exactly that is the sign to stop. The «lambda» is needed because iter wants to call something, and «f.read(3)» alone would already be the result.
% Fishing until the bucket is full.
! A stop value that never comes. Then it runs for ever.
? What is it used for? || Reading a very large file in pieces without a while loop.
@ When does iter(f, 0) stop? | When f gives 0 | After 0 calls | Never | When f is empty || The stop value itself is not included.
@ Why does the example write lambda: f.read(3) and not f.read(3)? | iter needs a function that it can call again | lambda is faster | read needs no brackets | Files cannot be read twice || f.read(3) would run once and hand over only its result.
=== px-unicode | Two equal words that are not equal: Unicode | 4 | unicode, normalization, casefold, NFC
> "é" can be one sign or an e with an accent on top. They look the same and are different for the computer.
& vs: One sign ; é ; length 1 | Two signs ; e and accent ; length 2
~~~
import unicodedata as u
a, b = "caf\u00e9", "cafe\u0301"
print(a == b, len(a), len(b))
print(u.normalize("NFC", a) == u.normalize("NFC", b))
print("STRASSE".casefold() == "straße".casefold())
~~~
Each sign has a number in Unicode. The letter é has its own number, but there is also an accent alone that sits on the sign before it. So the same word can be stored in two ways. NFC puts letter and accent together wherever possible, and NFD takes them apart. «casefold» is a stronger «lower»: it also turns the German ß into ss. For joining names, normalise first, then casefold, then remove spaces at the ends.
% The same dress, once sewn in one piece and once with a pinned-on bow.
! Joining tables with names from two systems without normalising. Every tenth name does not match.
? Which form do I take? || NFC for saving and comparing. NFKC also makes fancy letters plain. Use it for search.
@ How do you make both words equal? | Normalise both | Write them in capitals | Cut off the end | Use a larger font || Bring both into the same form.
@ Which order is sensible before you join two lists of names? | normalise, casefold, strip | Only capitals | Join first, clean later | Delete all accents and vowels || Both sides must go through the same steps before they meet.
=== px-heapmerge | Merging sorted rows without loading them: heapq.merge | 4 | heapq, merge, streaming, sorted
> heapq.merge takes several sorted rows and gives one sorted row, and holds only one value per row in memory.
& flow: sorted file A, sorted file B, sorted file C > always take the smallest top one > one sorted row
~~~
from heapq import merge
from itertools import islice, count
print(list(merge([1, 4, 9], [2, 3], [5])))
evens, odds = count(0, 2), count(1, 2)
print(list(islice(merge(evens, odds), 6)))
~~~
At each step, merge looks only at the front value of each row and takes the smallest. It keeps those front values in a heap, a structure that finds the smallest quickly. So with ten files of any length, only ten lines are in memory. The second example shows it well: both rows never end, and still you can take the first six values. It works because merge calculates only what you ask for.
% Three sorted queues become one: always the shortest child of the three in front goes next.
! Handing over rows that are not sorted. There is no error, only nonsense.
? Where does it help? || Log files from ten servers, each sorted by time. Together 200 GB, in memory ten lines.
@ What must be true for all rows? | They are sorted already | They have the same length | They are lists | They hold no doubles || The trick lives from that.
@ A file is too large to sort in memory. What works? | Sort pieces, save them, merge them | Only a larger computer | Sort each line alone | merge without sorting || This is called external sorting, and databases do it too.
=== px-uv | Packages and environments, the quick way: uv | 4 | uv, pip, virtual environment, lock file
> Each project gets its own box with its own packages. uv makes the box, fills it and writes down the exact versions.
& flow: uv init > uv add pandas > uv run main.py > uv.lock remembers the versions
~~~sh
uv init my-project
cd my-project
uv add pandas scikit-learn
uv run main.py
~~~
«uv init» creates a folder with a file called «pyproject.toml». It lists the packages your project asks for. «uv add» writes a new wish into that list and installs it. The lock file goes further. It holds the exact version of every package, even of the packages your packages need. Another person types «uv sync» and gets the same box. Put both files on GitHub, but not the folder «.venv».
% A lunch box per child. Nobody eats from the same one.
! Installing everything into the one Python of the computer. After two years nothing fits together.
? Do I have to use uv? || No, python -m venv and pip do the same in more steps. uv is quicker and also fetches the right Python.
@ What does the lock file hold? | The exact versions of all packages | Your password | The results | The code || So it is the same on another computer.
@ Which folder should not go to GitHub? | .venv | src | tests | docs || It holds the installed packages. They can be rebuilt from the lock file at any time.
=== px-zen | What makes code Pythonic? | 3 | zen of python, readability, idioms
> Readable beats clever. Loop over things, not over numbers. Say it once.
& vs: Foreign accent ; for i in range(len(a)): print(a[i]) | At home ; for x in a: print(x)
~~~
names, ages = ["Ana", "Ben"], [30, 25]
for n, a in zip(names, ages): print(n, a)
print(any(a > 28 for a in ages))
total = sum(a for a in ages if a > 26)
print(total)
~~~
Python gives you words for common jobs. «zip» walks through two lists together, «enumerate» counts while you walk, «any» asks if at least one is true, and «sum» adds up. When you use them, the reader sees the idea and not the machinery. Another habit: an empty list counts as False, so «if names:» means "if there are any names". Tools such as ruff can check the style and correct much of it.
% Speaking a language, not translating word by word.
! Showing off with one line of 120 signs. Your future self has to read it.
? Where are the rules? || Type import this. Nineteen short sentences.
@ What is the Pythonic way to print all items with their number? | for i, x in enumerate(a) | for i in range(len(a)) | while i < len(a) | print(a[0], a[1]) || enumerate gives both.
@ a is a list. When is "if a:" true? | When it holds at least one item | When it is empty | Always | When the first item is 1 || An empty list, text or dictionary counts as False.
=== px-print2 | Print can do more | 3 | print, sep, end, file, flush
> print has knobs: sep between the values, end at the end, file for another place.
& grid: knob ; does | sep="-" ; stands between | end="" ; no new line | file=f ; writes into a file | flush=True ; shows it at once
~~~
print(2026, 12, 24, sep="-")
for i in range(3):
    print(i, end=" ")
print()
import sys
print("goes to the error channel", file=sys.stderr)
~~~
Without «end», print puts a line break after each call. In the loop, «end=" "» keeps all numbers on one line. The empty «print()» afterwards ends that line. Python also collects output for a moment before it shows it, because that is quicker. For a progress message this is bad, and «flush=True» sends it out at once. For long programs, the logging module is better, because it adds the time and the importance.
% A printer with settings that nobody has ever opened.
! Building a progress line and seeing nothing for minutes. flush=True shows it at once.
? Why two channels? || Results go to one, messages to the other. So a program can pass on results without your chatter.
@ print("a", "b", sep="") prints? | ab | a b | a, b | "a""b" || Nothing in between.
@ What does print(1, 2, 3, sep="") show? | 123 | 1 2 3 | 1,2,3 | 6 || sep is empty, so nothing stands between the values.
`);
