/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== k-parking | python | 1 | py-numbers | The parking ticket
The first hour is free. After that each hour that has begun costs 2 euros, but never more than 12. Write «ticket(minutes)» and return the price.
--- hints
Take the free 60 minutes off first. It must not go below 0.
"Each hour that has begun" means: round up.
Use min to stop at 12.
--- sol
def ticket(minutes):
    extra = max(0, minutes - 60)
    hours = -(-extra // 60)
    return min(12, hours * 2)
--- tests
ticket(61) == 2 ## one minute too long
ticket(60) == 0 ## still free
ticket(180) == 4 ## two full hours extra
ticket(2000) == 12 ## never more than 12

=== k-seats | python | 1 | py-strings | Cinema seats
Seat number 1 is A1, number 10 is A10, number 11 is B1. Each row has 10 seats. Write «seat(n)».
--- hints
Counting is easier when it begins at 0. So take 1 off first.
divmod gives the row and the place in the row at once.
chr(ord("A") + row) makes a letter of a number.
--- sol
def seat(n):
    row, place = divmod(n - 1, 10)
    return chr(ord("A") + row) + str(place + 1)
--- tests
seat(11) == "B1" ## first seat in the second row
seat(1) == "A1" ## the very first
seat(10) == "A10" ## the end of the first row
seat(37) == "D7" ## somewhere in the middle

=== k-plants | python | 1 | py-dicts | Who needs water?
«days» says how many days ago each plant got water, «needs» says how many days it can go without. Write «thirsty(days, needs)»: a sorted list of plants that have waited at least that long.
--- hints
Go through all plants in one dictionary.
Look up the same name in the other dictionary.
sorted works on a list of names.
--- sol
def thirsty(days, needs):
    return sorted(p for p in days if days[p] >= needs[p])
--- tests
thirsty({"fern": 3, "cactus": 5}, {"fern": 2, "cactus": 20}) == ["fern"] ## the cactus can wait
thirsty({"mint": 1}, {"mint": 1}) == ["mint"] ## exactly on time
thirsty({}, {}) == [] ## no plants

=== k-stairs | python | 1 | py-loops | The lazy lift
A lift starts at floor 0 and visits the floors in the list. Write «floors_moved(stops)»: how many floors does it move in total?
--- hints
You always need the floor before and the floor after.
Remember where you are, beginning with 0.
abs makes a distance of a difference.
--- sol
def floors_moved(stops):
    here = total = 0
    for s in stops:
        total += abs(s - here)
        here = s
    return total
--- tests
floors_moved([3, 1, 5]) == 9 ## 3 up, 2 down, 4 up
floors_moved([]) == 0 ## it stays
floors_moved([-1, 2]) == 4 ## into the cellar first

=== k-emoji | python | 1 | py-strings | Stars for a rating
Write «stars(x)» for a number from 0 to 5. Round to the nearest whole star and return five signs: "★" for full and "☆" for empty.
--- hints
How many full ones? Round first.
A text times a number repeats it.
The empty ones fill up to 5.
--- sol
def stars(x):
    n = int(x + 0.5)
    return "★" * n + "☆" * (5 - n)
--- tests
stars(3.6) == "★★★★☆" ## rounds up
stars(2.5) == "★★★☆☆" ## a half counts as a full one
stars(0) == "☆☆☆☆☆" ## none

=== k-tip | python | 1 | py-numbers | Splitting the bill
Write «split_bill(total, people, tip)». Add tip percent to the total and divide by the people. Each one pays the same, rounded up to full cents. All amounts in cents.
--- hints
First the tip: total times (100 + tip) divided by 100.
Then divide by the people.
Round up, or the last cents are missing.
--- sol
import math
def split_bill(total, people, tip):
    return math.ceil(total * (100 + tip) / 100 / people)
--- tests
split_bill(10000, 3, 10) == 3667 ## 110 euros for three
split_bill(900, 3, 0) == 300 ## no tip, fits exactly
split_bill(1000, 1, 20) == 1200 ## alone

=== k-mask | python | 1 | py-strings | Hide the number
Write «hide(card)». Replace all digits except the last four by "*". Spaces stay where they are.
--- hints
Count from the back: how many digits come after this one?
Go through the text backwards.
Or: count all digits first, then you know from which one on they may be shown.
--- sol
def hide(card):
    left = sum(c.isdigit() for c in card)
    out = ""
    for c in card:
        if c.isdigit():
            out += c if left <= 4 else "*"
            left -= 1
        else:
            out += c
    return out
--- tests
hide("1111 2222 3333 4444") == "**** **** **** 4444" ## spaces stay
hide("12345") == "*2345" ## only the first one
hide("123") == "123" ## nothing to hide

=== k-playlist | python | 1 | py-loops | How many songs fit?
You have «time» minutes on a bus and a list of songs with their lengths, in a fixed order. Write «how_many(songs, time)»: how many can you hear completely?
--- hints
Take the time off song by song.
Stop as soon as one does not fit.
Do not jump over a long one: the order is fixed.
--- sol
def how_many(songs, time):
    n = 0
    for s in songs:
        if s > time:
            break
        time -= s
        n += 1
    return n
--- tests
how_many([3, 4, 5, 2], 9) == 2 ## 3 and 4 fit, then only 2 minutes are left
how_many([10], 5) == 0 ## too long
how_many([2, 2], 100) == 2 ## time for all

=== k-roman2 | python | 2 | py-loops | Numbers for a clock tower
Write «to_roman(n)» for 1 to 3999. 4 is IV, 9 is IX, 1994 is MCMXCIV.
--- hints
Make a list of values from large to small, also 900, 400, 90, 40, 9 and 4.
As long as a value fits, write its letters and take it off.
divmod does the counting for you.
--- sol
def to_roman(n):
    table = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for value, letters in table:
        times, n = divmod(n, value)
        out += letters * times
    return out
--- tests
to_roman(1994) == "MCMXCIV" ## with three special cases
to_roman(4) == "IV" ## one before five
to_roman(3) == "III" ## three times one

=== k-poll | python | 1 | py-collections | The winner of the vote
Write «winner(votes)» for a list of names. Return the name with the most votes. In a draw return "draw".
--- hints
Counter counts the votes.
What is the largest number?
How many names have this number?
--- sol
from collections import Counter
def winner(votes):
    c = Counter(votes)
    most = max(c.values())
    best = [n for n in c if c[n] == most]
    return best[0] if len(best) == 1 else "draw"
--- tests
winner(["Ana", "Leo", "Ana"]) == "Ana" ## two against one
winner(["Ana", "Leo"]) == "draw" ## one each
winner(["Mei"]) == "Mei" ## a single vote

=== k-password | python | 2 | py-strings | What is wrong with it?
Write «problems(pw)». Return a list of what is missing, in this order: "too short" (below 8), "no digit", "no capital". An empty list means it is fine.
--- hints
Three questions, one after the other. Do not stop at the first problem.
any(c.isdigit() for c in pw) asks if there is a digit.
Add a text to a list each time something is missing.
--- sol
def problems(pw):
    out = []
    if len(pw) < 8:
        out.append("too short")
    if not any(c.isdigit() for c in pw):
        out.append("no digit")
    if not any(c.isupper() for c in pw):
        out.append("no capital")
    return out
--- tests
problems("hello") == ["too short", "no digit", "no capital"] ## everything is missing
problems("Sunshine7") == [] ## all fine
problems("longenough1") == ["no capital"] ## one thing

=== k-sandwich | python | 2 | py-dicts | How many sandwiches?
«recipe» says how much one sandwich needs, «kitchen» says what is there. Write «can_make(recipe, kitchen)»: how many whole sandwiches can you make?
--- hints
For each thing: how often does the need fit into what is there?
The scarcest thing decides.
If something is missing in the kitchen, count it as 0.
--- sol
def can_make(recipe, kitchen):
    return min(kitchen.get(x, 0) // n for x, n in recipe.items())
--- tests
can_make({"bread": 2, "cheese": 1}, {"bread": 7, "cheese": 9}) == 3 ## the bread decides
can_make({"bread": 2, "ham": 1}, {"bread": 10}) == 0 ## no ham
can_make({"egg": 3}, {"egg": 9}) == 3 ## fits exactly

=== k-train | python | 2 | py-datetime | How long does the train take?
Times are texts such as "22:40". Write «ride(start, end)» and return the minutes. If the end is earlier than the start, it is on the next day.
--- hints
Turn both times into minutes since midnight.
Take one from the other.
% 1440 repairs the jump over midnight.
--- sol
def ride(start, end):
    def minutes(t):
        h, m = t.split(":")
        return int(h) * 60 + int(m)
    return (minutes(end) - minutes(start)) % 1440
--- tests
ride("22:40", "01:10") == 150 ## over midnight
ride("08:00", "09:30") == 90 ## an ordinary morning
ride("12:00", "12:00") == 0 ## no time at all

=== k-menu | python | 2 | py-sort | The cheapest full menu
«food» is a list of (name, kind, price). Write «menu(food)»: for each kind the name of the cheapest one, as a dict. In a draw the first one wins.
--- hints
Remember the best one for each kind.
A new one only wins if it is really cheaper.
Store name and price, and give back only the names.
--- sol
def menu(food):
    best = {}
    for name, kind, price in food:
        if kind not in best or price < best[kind][1]:
            best[kind] = (name, price)
    return {k: v[0] for k, v in best.items()}
--- tests
menu([("soup", "starter", 5), ("salad", "starter", 4), ("pasta", "main", 9)]) == {"starter": "salad", "main": "pasta"} ## two kinds
menu([("tea", "drink", 2), ("milk", "drink", 2)]) == {"drink": "tea"} ## a draw
menu([]) == {} ## nothing on the card

=== k-timer | python | 2 | py-generators | The countdown
Write a generator «countdown(n)» that gives n, n - 1, ..., 1 and then the text "Go!".
--- hints
yield hands out one value and waits.
A while loop counts down.
After the loop comes one more yield.
--- sol
def countdown(n):
    while n > 0:
        yield n
        n -= 1
    yield "Go!"
--- tests
list(countdown(3)) == [3, 2, 1, "Go!"] ## the start of a race
list(countdown(0)) == ["Go!"] ## at once
next(countdown(5)) == 5 ## hands out one at a time

=== k-wallet | python | 2 | py-oop | A purse with a limit
Write a class «Purse(limit)» with spend(x). It returns True and remembers the amount if the total stays within the limit. If not, it returns False and changes nothing. «left()» returns what is still free.
--- hints
Remember two numbers: the limit and what has been spent.
Check before you change anything.
left is the limit minus the spent money.
--- sol
class Purse:
    def __init__(self, limit):
        self.limit = limit
        self.spent = 0
    def spend(self, x):
        if self.spent + x > self.limit:
            return False
        self.spent += x
        return True
    def left(self):
        return self.limit - self.spent
--- setup
_p = Purse(50)
_r = [_p.spend(30), _p.spend(25), _p.spend(20)]
--- tests
_r == [True, False, True] ## the second one is too much
_p.left() == 0 ## exactly used up
Purse(10).left() == 10 ## a new one is full

=== k-secret | python | 2 | py-strings | The secret in the letter
A secret message is hidden in the first letter of each sentence. Write «hidden(text)» for a text whose sentences end with a dot. Return the letters as one word in capitals.
--- hints
Cut the text at the dots.
Throw away spaces and empty pieces.
Take the first letter of each piece.
--- sol
def hidden(text):
    parts = [p.strip() for p in text.split(".")]
    return "".join(p[0].upper() for p in parts if p)
--- tests
hidden("Have a nice day. every bird sings. Lemons are sour. pears are not.") == "HELP" ## a cry for help
hidden("One.") == "O" ## a single sentence
hidden("") == "" ## nothing there

=== k-thermo | python | 1 | py-comprehend | From Celsius to Fahrenheit
Write «hot_days(temps, limit)». The temperatures are in Celsius. Return those above the limit in Fahrenheit, rounded to whole numbers. Fahrenheit is Celsius times 9/5 plus 32. The limit is in Celsius.
--- hints
Choose first, then change.
A list comprehension can do both.
The condition comes at the end.
--- sol
def hot_days(temps, limit):
    return [round(t * 9 / 5 + 32) for t in temps if t > limit]
--- tests
hot_days([20, 31, 35], 30) == [88, 95] ## two hot days
hot_days([10], 30) == [] ## none
hot_days([0], -5) == [32] ## water freezes

=== k-inventory2 | python | 2 | py-dicts | Two shelves become one
Write «join(a, b)» for two dicts of item to number. Return one dict with the sums, without items whose sum is 0.
--- hints
Take all names of both.
get with 0 helps when a name is only on one side.
Leave out sums of 0 at the end.
--- sol
def join(a, b):
    out = {}
    for name in list(a) + list(b):
        out[name] = a.get(name, 0) + b.get(name, 0)
    return {k: n for k, n in out.items() if n}
--- tests
join({"pen": 2}, {"pen": 3, "cup": 1}) == {"pen": 5, "cup": 1} ## one thing on both
join({"ink": 2}, {"ink": -2}) == {} ## cancels out
join({}, {"cup": 1}) == {"cup": 1} ## one shelf is empty

=== k-elevator | python | 2 | py-while | Guess my number
Write «guess(answer, low, high)». Always guess the middle, rounded down. Return the list of all guesses until the answer is found.
--- hints
The middle is (low + high) // 2.
Too low? Then the new low is one above the guess.
Write down every guess, also the right one.
--- sol
def guess(answer, low, high):
    tries = []
    while True:
        g = (low + high) // 2
        tries.append(g)
        if g == answer:
            return tries
        if g < answer:
            low = g + 1
        else:
            high = g - 1
--- tests
guess(70, 1, 100) == [50, 75, 62, 68, 71, 69, 70] ## seven tries
guess(50, 1, 100) == [50] ## lucky
guess(1, 1, 3) == [2, 1] ## to the left

=== k-lines | python | 2 | py-strings | Break the line
Write «wrap(text, width)». Put as many words on a line as fit into the width, with one space between them. Return a list of lines. No word is longer than the width.
--- hints
Keep the current line in a variable.
Does the line plus a space plus the next word still fit?
Do not forget the last line.
--- sol
def wrap(text, width):
    lines, line = [], ""
    for word in text.split():
        if line and len(line) + 1 + len(word) > width:
            lines.append(line)
            line = word
        else:
            line = line + " " + word if line else word
    return lines + [line] if line else lines
--- tests
wrap("the cat sat on the mat", 7) == ["the cat", "sat on", "the mat"] ## three lines
wrap("hello", 10) == ["hello"] ## one word
wrap("", 5) == [] ## no text

=== k-family | python | 2 | py-recursion | How many in the family?
A family is a dict: name to list of children. Write «count_family(tree, name)»: how many people are there from this person downwards, with the person?
--- hints
One for the person.
Plus the same question for each child.
Someone without an entry has no children.
--- sol
def count_family(tree, name):
    return 1 + sum(count_family(tree, c) for c in tree.get(name, []))
--- tests
count_family({"Ana": ["Leo", "Mei"], "Leo": ["Tom"]}, "Ana") == 4 ## three floors
count_family({}, "Ana") == 1 ## alone
count_family({"Ana": ["Leo"]}, "Leo") == 1 ## no children

=== k-typing | python | 1 | py-numbers | How fast do you type?
Write «speed(text, seconds)». Five signs count as one word. Return the words per minute, rounded to a whole number. For 0 seconds return 0.
--- hints
How many words are in the text?
How many minutes have passed?
Divide, but not by zero.
--- sol
def speed(text, seconds):
    if seconds == 0:
        return 0
    return round(len(text) / 5 / (seconds / 60))
--- tests
speed("a" * 300, 60) == 60 ## 60 words in one minute
speed("hello world", 6) == 22 ## 11 signs in 6 seconds
speed("x", 0) == 0 ## no time

=== k-undo | python | 2 | py-oop | A notepad with Undo
Write a class «Pad» with write(text), undo() and show(). «undo» takes back the last writing. If there is nothing to undo, nothing happens.
--- hints
Keep each piece of writing as an item in a list.
undo removes the last item.
show puts all pieces together.
--- sol
class Pad:
    def __init__(self):
        self.parts = []
    def write(self, text):
        self.parts.append(text)
    def undo(self):
        if self.parts:
            self.parts.pop()
    def show(self):
        return "".join(self.parts)
--- setup
_p = Pad()
_p.write("good "); _p.write("mornnig"); _p.undo(); _p.write("morning")
--- tests
_p.show() == "good morning" ## the mistake is gone
Pad().show() == "" ## empty
(lambda p: (p.undo(), p.show())[1])(Pad()) == "" ## nothing to undo

=== k-pairs | python | 1 | py-loops | Everybody shakes hands
Write «handshakes(names)». Return a list of all pairs (a, b), where a comes before b in the list.
--- hints
Take each name with all names behind it.
names[i + 1:] is everything behind place i.
Two loops, one inside the other.
--- sol
def handshakes(names):
    return [(a, b) for i, a in enumerate(names) for b in names[i + 1:]]
--- tests
handshakes(["Ana", "Leo", "Mei"]) == [("Ana", "Leo"), ("Ana", "Mei"), ("Leo", "Mei")] ## three people, three handshakes
handshakes(["Ana"]) == [] ## nobody there
len(handshakes(list("abcdef"))) == 15 ## six people

=== k-weekday | python | 2 | py-datetime | Which day was it?
Write «party_days(year)». Return a list of all months (as numbers) in which the 13th is a Friday.
--- hints
date(year, month, 13) makes the day.
weekday() gives 4 for Friday.
Go through the months from 1 to 12.
--- sol
from datetime import date
def party_days(year):
    return [m for m in range(1, 13) if date(year, m, 13).weekday() == 4]
--- tests
party_days(2026) == [2, 3, 11] ## three of them
party_days(2024) == [9, 12] ## two
len(party_days(2025)) == 1 ## only one

=== k-json | python | 2 | apis-json | Dig into the box
«data» is made of dicts and lists inside each other. Write «dig(data, path)» for a path such as "user.pets.0.name". Return None if something is missing on the way.
--- hints
Cut the path at the dots.
In a list the piece is a number.
Catch KeyError, IndexError and the rest that may go wrong.
--- sol
def dig(data, path):
    for key in path.split("."):
        try:
            data = data[int(key)] if isinstance(data, list) else data[key]
        except (KeyError, IndexError, ValueError, TypeError):
            return None
    return data
--- tests
dig({"user": {"pets": [{"name": "Bo"}]}}, "user.pets.0.name") == "Bo" ## four steps down
dig({"a": 1}, "b") is None ## not there
dig({"a": [1, 2]}, "a.5") is None ## the list is too short

=== k-loan | python | 2 | py-loops | The empty piggy bank
You owe a friend «debt» euros and pay back «pay» euros at the end of each month. Before that he adds 1 percent. Write «months(debt, pay)»: after how many months are you free? Return -1 if you never get there.
--- hints
Play it month by month.
If you pay no more than the first percent, the debt never gets smaller.
Stop when the debt is 0 or below.
--- sol
def months(debt, pay):
    if debt > 0 and pay <= debt * 0.01:
        return -1
    n = 0
    while debt > 0:
        debt = debt * 1.01 - pay
        n += 1
    return n
--- tests
months(100, 50) == 3 ## a small rest in the third month
months(1000, 10) == -1 ## you only pay the percent
months(0, 5) == 0 ## no debt

=== p2-template | python | 1 | pr-template | Fill the gaps
Write «fill(text, **values)»: replace each {name} in text by its value. If a value is missing, leave the gap as it is.
--- hints
**values is a dict of names and values.
Go through the pairs with items().
The gap is "{" + name + "}". Turn the value into text with str.
--- sol
def fill(text, **values):
    for name, value in values.items():
        text = text.replace("{" + name + "}", str(value))
    return text
--- tests
fill("Hi {name}, {n} new mails", name="Ana", n=3) == "Hi Ana, 3 new mails" ## both filled
fill("Hi {name}", town="Oslo") == "Hi {name}" ## nothing fits
fill("{a}{a}", a="x") == "xx" ## the same gap twice

=== p2-fence | python | 2 | pr-tags | Cut out what is between the tags
Write «between(text, tag)»: a list with everything that stands between <tag> and </tag>, without spaces at the ends. No tag, empty list.
--- hints
You can cut the text at "<tag>". The first piece has nothing for you.
In each other piece everything before "</tag>" is what you want.
strip() removes spaces and line breaks at the ends.
--- sol
def between(text, tag):
    parts = text.split(f"<{tag}>")[1:]
    return [p.split(f"</{tag}>")[0].strip() for p in parts]
--- tests
between("Sure! <answer> 42 </answer> Bye", "answer") == ["42"] ## the words around it are gone
between("<q>a</q> and <q>b</q>", "q") == ["a", "b"] ## two of them
between("no tag here", "q") == [] ## nothing there

=== p2-budget | python | 2 | pr-budget | What fits on the desk?
Notes are (importance, words). Write «pack(notes, room)»: take the most important ones first. A note that no longer fits is skipped, smaller ones after it may still fit. Return the importances you took. Equal importance: the shorter one first.
--- hints
Sort by -importance, then by words.
Keep track of the room that is left.
Do not stop at the first one that does not fit.
--- sol
def pack(notes, room):
    out = []
    for value, words in sorted(notes, key=lambda n: (-n[0], n[1])):
        if words <= room:
            out.append(value)
            room -= words
    return out
--- tests
pack([(5, 100), (9, 300), (7, 200)], 420) == [9, 5] ## the 200 do not fit any more
pack([(1, 10)], 5) == [] ## no room
pack([(3, 50), (3, 20)], 60) == [3] ## the shorter one is taken first

=== p2-abtest | python | 2 | pr-test | Which prompt wins?
«old» and «new» are lists of True and False, one per test case. Write «compare(old, new)»: a dict with "old" and "new" (number right), "won" (cases only the new one gets right) and "lost" (cases only the old one gets right), both as lists of places.
--- hints
sum counts True as 1.
enumerate(zip(old, new)) gives the place and both results.
Won means: not o and n.
--- sol
def compare(old, new):
    pairs = list(enumerate(zip(old, new)))
    return {"old": sum(old), "new": sum(new),
            "won": [i for i, (o, n) in pairs if n and not o],
            "lost": [i for i, (o, n) in pairs if o and not n]}
--- tests
compare([True, False, True], [True, True, False]) == {"old": 2, "new": 2, "won": [1], "lost": [2]} ## equal sum, but something broke
compare([], []) == {"old": 0, "new": 0, "won": [], "lost": []} ## no cases
compare([False], [True])["won"] == [0] ## repaired

=== p2-careful | python | 3 | pr-chain | Ask again, but not for ever
«ask()» gives a text or raises an error. Write «careful(ask, ok, tries=3)»: call ask. If ok(answer) is True, return the answer. Otherwise, or at an error, try again. After the last try return None.
--- hints
A loop with range(tries).
Put the call into try, and continue at an error.
return leaves the loop by itself.
--- sol
def careful(ask, ok, tries=3):
    for _ in range(tries):
        try:
            answer = ask()
        except Exception:
            continue
        if ok(answer):
            return answer
    return None
--- setup
def script(*items):
    it = iter(items)
    def ask():
        x = next(it)
        if isinstance(x, Exception): raise x
        return x
    return ask
--- tests
careful(script("maybe", "42"), str.isdigit) == "42" ## right at the second try
careful(script(ValueError(), ValueError(), "7"), str.isdigit) == "7" ## two errors, then good
careful(script("a", "b", "c", "8"), str.isdigit) is None ## three tries are enough

=== g-percent | python | 1 | ma-percent | Up and down again
Write «after(price, changes)»: apply a list of percent changes one after the other and round to 2 digits. after(100, [25, -25]) is 93.75.
--- hints
Each change is a factor.
25 percent more is times 1.25.
Go through the list and multiply.
--- sol
def after(price, changes):
    for c in changes:
        price *= 1 + c / 100
    return round(price, 2)
--- tests
after(100, [25, -25]) == 93.75 ## up and down is not zero
after(80, []) == 80 ## no change
after(50, [100, 100]) == 200 ## twice doubled

=== g-fold | python | 1 | ma-power | Paper to the moon
Write «folds(thick, goal)»: how often must you double «thick» until it is at least «goal»?
--- hints
You do not know how often, so use while.
Count each doubling.
If it is thick enough from the start, the answer is 0.
--- sol
def folds(thick, goal):
    n = 0
    while thick < goal:
        thick *= 2
        n += 1
    return n
--- tests
folds(1, 8) == 3 ## 1, 2, 4, 8
folds(5, 5) == 0 ## already enough
folds(0.0001, 384400000) == 42 ## a sheet of paper and the moon

=== g-solve2 | python | 2 | ma-equation | Two answers, one or none
Write «roots(a, b, c)» for a·x² + b·x + c = 0 with a not 0. Return a sorted list of the real solutions: two, one or none.
--- hints
First compute d = b² - 4ac.
d below 0: none. d equal 0: one.
x = (-b ± √d) / (2a).
--- sol
def roots(a, b, c):
    d = b * b - 4 * a * c
    if d < 0:
        return []
    r = d ** 0.5
    return sorted({(-b - r) / (2 * a), (-b + r) / (2 * a)})
--- tests
roots(1, -5, 6) == [2, 3] ## two answers
roots(1, 2, 1) == [-1] ## only one
roots(1, 0, 4) == [] ## none

=== g-outfits | python | 1 | ma-count | What do I wear?
«drawers» is a list of lists, such as [["red", "blue"], ["jeans"], ["cap", "hat"]]. Write «outfits(drawers)»: how many different outfits are there, one thing out of each drawer?
--- hints
"And then" means multiply.
Begin with 1.
Multiply by the length of each drawer.
--- sol
def outfits(drawers):
    n = 1
    for d in drawers:
        n *= len(d)
    return n
--- tests
outfits([["red", "blue"], ["jeans"], ["cap", "hat"]]) == 4 ## 2 times 1 times 2
outfits([["a"], []]) == 0 ## an empty drawer: no outfit
outfits([]) == 1 ## nothing to choose

=== g-atleast | python | 1 | ma-chance | At least once
Write «at_least_once(p, n)»: something happens with chance p each time. How likely is it at least once in n tries? Round to 4 digits.
--- hints
Think of the opposite: never.
Never means n times "not".
1 minus that.
--- sol
def at_least_once(p, n):
    never = (1 - p) ** n
    return round(1 - never, 4)
--- tests
at_least_once(1 / 6, 4) == 0.5177 ## a six in four throws
at_least_once(0.01, 0) == 0 ## no try
at_least_once(1, 3) == 1 ## certain

=== g-shape | python | 2 | ma-tensor | What shape has it?
Write «shape(x)» for nested lists, without NumPy. shape([[1, 2, 3], [4, 5, 6]]) is (2, 3). A plain number has the shape ().
--- hints
Is it a list? If not: ().
The first number is len(x).
The rest is the shape of the first thing in it.
--- sol
def shape(x):
    if not isinstance(x, list):
        return ()
    if not x:
        return (0,)
    return (len(x),) + shape(x[0])
--- tests
shape([[1, 2, 3], [4, 5, 6]]) == (2, 3) ## two rows, three columns
shape(7) == () ## a plain number
shape([[[1], [2]]]) == (1, 2, 1) ## three layers

=== g-einsum | python | 2 | ma-matmul | Multiply tables by hand
Write «times(A, B)» for two matrices as lists of lists, without NumPy. Return None if the shapes do not fit.
--- hints
The columns of A must match the rows of B.
zip(*B) gives the columns of B.
Each field: row times column, added up.
--- sol
def times(A, B):
    if len(A[0]) != len(B):
        return None
    cols = list(zip(*B))
    return [[sum(a * b for a, b in zip(row, c)) for c in cols] for row in A]
--- tests
times([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]] ## two by two
times([[1, 2, 3]], [[1], [2], [3]]) == [[14]] ## a row and a column
times([[1, 2]], [[1, 2]]) == None ## does not fit

=== g-triangle2 | python | 2 | ma-montecarlo | Darts for pi
Write «pi_by_darts(points)» for a list of (x, y) between 0 and 1: four times the share of points with x² + y² < 1. With no points return 0.
--- hints
Count the hits with sum over a condition.
Share: hits by all.
The empty list comes first.
--- sol
def pi_by_darts(points):
    if not points:
        return 0
    hits = sum(x * x + y * y < 1 for x, y in points)
    return 4 * hits / len(points)
--- setup
import random
random.seed(3)
D = [(random.random(), random.random()) for _ in range(200000)]
--- tests
abs(pi_by_darts(D) - 3.1416) < 0.02 ## many darts
pi_by_darts([(0.1, 0.1), (0.99, 0.99)]) == 2 ## one of two
pi_by_darts([]) == 0 ## no darts

=== k-bits | python | 1 | cs-bits | Light switches
Write «switches(n)»: the number n (0 or larger) as text of 0 and 1, without bin and format. For 13 it is "1101".
--- hints
The rest after dividing by 2 is the last switch.
Then go on with half of the number.
Zero is a case of its own.
--- sol
def switches(n):
    out = ""
    while n > 0:
        out = str(n % 2) + out
        n = n // 2
    return out or "0"
--- tests
switches(13) == "1101" ## 8 and 4 and 1
switches(0) == "0" ## all off
switches(256) == "100000000" ## one switch more than a byte

=== k-runs | python | 1 | cs-zip | Six times A
Write «pack(text)»: a list of (sign, how often in a row). "AAB" becomes [("A", 2), ("B", 1)].
--- hints
Compare each sign with the last one in the list.
Same sign: count up.
Other sign: a new pair.
--- sol
from itertools import groupby
def pack(text):
    return [(sign, len(list(same))) for sign, same in groupby(text)]
--- tests
pack("AAB") == [("A", 2), ("B", 1)] ## two runs
pack("ABA") == [("A", 1), ("B", 1), ("A", 1)] ## the A comes twice
pack("") == [] ## nothing

=== k-slots | python | 1 | nl-dialog | What is still missing?
A desk needs the facts in the list «need». «box» is a dict of what is known, where None means unknown. Write «ask(need, box)»: the first missing fact, or "ready".
--- hints
Go through need in its order.
box.get(name) gives None also if the name is not there at all.
If the loop ends, all is known.
--- sol
def ask(need, box):
    for name in need:
        if box.get(name) is None:
            return name
    return "ready"
--- tests
ask(["day", "time"], {"day": "Friday"}) == "time" ## one box empty
ask(["day", "time"], {"day": None, "time": 7}) == "day" ## None is empty
ask(["people"], {"people": 0}) == "ready" ## 0 is an answer

=== k-policy | python | 2 | cl-rights | May I come in?
Each rule is (effect, action, place), effect is "Allow" or "Deny", and * stands for anything. Write «may(rules, action, place)»: True only if a rule allows it and none forbids it.
--- hints
fnmatch.fnmatch(text, pattern) understands the star.
Collect the effects of all rules that fit.
Deny wins. Without Allow the answer is no.
--- sol
from fnmatch import fnmatch
def may(rules, action, place):
    fits = {e for e, a, p in rules if fnmatch(action, a) and fnmatch(place, p)}
    return "Allow" in fits and "Deny" not in fits
--- setup
R = [("Allow", "read", "data/*"), ("Deny", "*", "data/pay/*"), ("Allow", "write", "data/out/*")]
--- tests
may(R, "read", "data/may.csv") == True ## allowed
may(R, "read", "data/pay/all.csv") == False ## Deny wins
may(R, "write", "data/may.csv") == False ## nobody allowed it

=== k-bio | python | 2 | nl-ner2 | Locomotive and wagons
«words» and «tags» are lists of equal length. Tags are "B-PER", "I-PER", "O" and so on. Write «names(words, tags)»: a list of (whole name, kind).
--- hints
B begins a new name.
I adds a word to the last name, if one is open.
O closes the name.
--- sol
def names(words, tags):
    out, open_now = [], False
    for w, t in zip(words, tags):
        if t.startswith("B"):
            out.append([w, t[2:]])
            open_now = True
        elif t.startswith("I") and open_now:
            out[-1][0] += " " + w
        else:
            open_now = False
    return [tuple(x) for x in out]
--- tests
names(["Ana", "Lopez", "in", "Rio"], ["B-PER", "I-PER", "O", "B-LOC"]) == [("Ana Lopez", "PER"), ("Rio", "LOC")] ## two names
names(["Paris", "London"], ["B-LOC", "B-LOC"]) == [("Paris", "LOC"), ("London", "LOC")] ## side by side
names(["the", "York"], ["O", "I-LOC"]) == [] ## a wagon without a locomotive

=== k-cover | python | 2 | gv-house | Before it leaves the house
Write «cover(text)»: replace each e-mail address by [mail] and each number with 6 or more digits in a row by [number].
--- hints
re.sub(pattern, new, text) replaces all hits.
An address: signs without spaces, an @, signs, a point, signs.
{6,} means: six or more.
--- sol
import re
def cover(text):
    text = re.sub(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", "[mail]", text)
    return re.sub(r"\d{6,}", "[number]", text)
--- tests
cover("Write to ana.b@shop.co.uk now") == "Write to [mail] now" ## with several points
cover("Card 12345678, room 204") == "Card [number], room 204" ## short numbers stay
cover("a@b.com, c@d.org.") == "[mail], [mail]." ## the last point stays
`);
