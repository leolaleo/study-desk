/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== h-water | algo | 1 | py-loops | The leaking bucket
Each minute you pour in «inflow» litres and lose «leak» litres at its end. The bucket holds «size» litres and never overflows. Write «minutes(size, inflow, leak)»: in which minute is it full for the first time? Return -1 if never.
--- hints
Play it minute by minute.
Full means: right after pouring in, before the leak.
If the leak takes everything away again, it never gets full, unless the first minute is enough.
--- sol
def minutes(size, inflow, leak):
    if inflow >= size:
        return 1
    if inflow <= leak:
        return -1
    level = n = 0
    while True:
        n += 1
        level += inflow
        if level >= size:
            return n
        level -= leak
--- tests
minutes(10, 3, 2) == 8 ## slowly up
minutes(5, 5, 9) == 1 ## full at once
minutes(10, 2, 2) == -1 ## never

=== h-mirrorclock | algo | 2 | py-numbers | The clock in the mirror
You see a clock with hands in a mirror. Write «real_time(h, m)» for the time you see (h from 1 to 12). Return the real time as (h, m).
--- hints
The time you see and the real one add up to 12 hours.
Work in minutes: 720 in total.
0 hours is written as 12.
--- sol
def real_time(h, m):
    t = (720 - (h % 12 * 60 + m)) % 720
    return (t // 60 or 12, t % 60)
--- tests
real_time(3, 0) == (9, 0) ## left and right are swapped
real_time(12, 0) == (12, 0) ## the same in the mirror
real_time(1, 20) == (10, 40) ## with minutes

=== h-candles | algo | 1 | py-loops | New candles from old
You have n candles. From «k» burnt ones you can make one new candle. Write «total(n, k)»: how many candles can you burn altogether? k is at least 2.
--- hints
After burning, every candle is a stump.
Every k stumps make one new candle, which is a stump again later.
divmod tells you the new ones and the stumps that are left.
--- sol
def total(n, k):
    burnt = stumps = n
    while stumps >= k:
        new, rest = divmod(stumps, k)
        burnt += new
        stumps = new + rest
    return burnt
--- tests
total(9, 3) == 13 ## 9, then 3, then 1
total(2, 5) == 2 ## not enough stumps
total(10, 4) == 13 ## 10, then 2, then 1

=== h-lamps | algo | 2 | py-numbers | A hundred lamps
All n lamps are off. Person 1 presses every switch, person 2 every second one, person 3 every third one, and so on up to person n. Write «on(n)»: the numbers of the lamps that are on at the end.
--- hints
You can simply play it.
A lamp is pressed once for each number that divides it.
Look at the answer for 20. Do you see something?
--- sol
def on(n):
    lamps = [False] * (n + 1)
    for person in range(1, n + 1):
        for k in range(person, n + 1, person):
            lamps[k] = not lamps[k]
    return [k for k in range(1, n + 1) if lamps[k]]
--- tests
on(20) == [1, 4, 9, 16] ## the square numbers
on(1) == [1] ## one lamp
len(on(100)) == 10 ## ten squares up to 100

=== h-bus | algo | 1 | py-loops | How full was the bus?
«stops» is a list of (off, on). At each stop first people get off, then others get on. Write «fullest(stops)»: the largest number of people in the bus.
--- hints
Keep a running number of people.
First take off, then add.
After each stop compare with the largest so far.
--- sol
def fullest(stops):
    now = most = 0
    for off, on in stops:
        now += on - off
        most = max(most, now)
    return most
--- tests
fullest([(0, 5), (2, 4), (6, 1)]) == 7 ## after the second stop
fullest([]) == 0 ## it never drove
fullest([(0, 3), (3, 0)]) == 3 ## all get off again

=== h-chocolate | algo | 2 | py-recursion | Breaking chocolate
A bar has a times b pieces. With one break you split one part along a line. Write «breaks(a, b)»: how many breaks do you need until all pieces are single? Try it with recursion first, then look at the number.
--- hints
Break the bar into two bars and ask the same question for both.
A single piece needs 0 breaks.
Each break makes exactly one part more.
--- sol
def breaks(a, b):
    if a * b == 1:
        return 0
    if a > 1:
        return 1 + breaks(1, b) + breaks(a - 1, b)
    return 1 + breaks(a, 1) + breaks(a, b - 1)
--- tests
breaks(2, 3) == 5 ## six pieces
breaks(1, 1) == 0 ## nothing to do
breaks(4, 6) == 23 ## one less than the pieces

=== h-snail | algo | 1 | py-loops | The snail in the well
By day a snail climbs «up» metres, at night it slips back «down» metres. The well is «deep» metres deep. Write «days(deep, up, down)»: on which day does it get out? up is larger than down.
--- hints
On the last day it no longer slips back.
Before the last day it must have come to deep - up.
Round up, and do not go below one day.
--- sol
def days(deep, up, down):
    if up >= deep:
        return 1
    gain = up - down
    left = deep - up
    return 1 + -(-left // gain)
--- tests
days(10, 3, 2) == 8 ## not ten!
days(5, 5, 1) == 1 ## one good day
days(20, 5, 1) == 5 ## out on the fifth day

=== h-chairs | algo | 2 | py-sets | Musical chairs
n children stand in a circle, numbered from 1. You count around, and every k-th child leaves. Write «last_child(n, k)»: who is left?
--- hints
Keep the children in a list and remember where you are.
The next one to leave is k - 1 places further.
% len(list) goes around the circle.
--- sol
def last_child(n, k):
    kids = list(range(1, n + 1))
    i = 0
    while len(kids) > 1:
        i = (i + k - 1) % len(kids)
        kids.pop(i)
    return kids[0]
--- tests
last_child(5, 2) == 3 ## 2, 4, 1, 5 leave
last_child(1, 7) == 1 ## alone
last_child(7, 3) == 4 ## a known one

=== h-coins2 | algo | 2 | py-dp | How many ways to pay?
Write «ways(coins, total)»: in how many different ways can you pay the total? The order does not matter, and each coin can be used as often as you like.
--- hints
Begin with one kind of coin and add the others one by one.
ways[t] grows by ways[t - coin].
There is one way to pay 0: with nothing.
--- sol
def ways(coins, total):
    w = [1] + [0] * total
    for c in coins:
        for t in range(c, total + 1):
            w[t] += w[t - c]
    return w[total]
--- tests
ways([1, 2, 5], 5) == 4 ## 5, 2+2+1, 2+1+1+1, 1+1+1+1+1
ways([2], 3) == 0 ## not possible
ways([1, 2], 0) == 1 ## with nothing

=== h-domino | algo | 2 | py-dp | Tiles on a path
A path is 2 fields wide and n fields long. Tiles cover 1 by 2 fields and can lie or stand. Write «tilings(n)»: in how many ways can you cover it?
--- hints
Look at the end of the path. What can lie there?
Either one standing tile, or two lying ones.
So the number is the sum of the last two.
--- sol
def tilings(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b
--- tests
tilings(1) == 1 ## one standing tile
tilings(3) == 3 ## three ways
tilings(10) == 89 ## it grows quickly

=== h-lock | algo | 1 | py-numbers | The bicycle lock
Each wheel shows a digit from 0 to 9 and can be turned both ways, also from 9 to 0. Write «turns(now, code)» for two texts of the same length: the fewest single turns.
--- hints
Look at each wheel on its own.
There are two ways: forwards or backwards.
Both together are 10 steps.
--- sol
def turns(now, code):
    total = 0
    for a, b in zip(now, code):
        d = abs(int(a) - int(b))
        total += min(d, 10 - d)
    return total
--- tests
turns("909", "000") == 2 ## 9 to 0 is only one step
turns("123", "123") == 0 ## already open
turns("05", "50") == 10 ## five steps on each wheel

=== h-sign | algo | 2 | py-dicts | Letters for a sign
You cut letters out of a newspaper. Write «can_write(news, note)»: are there enough letters in the newspaper for the note? Spaces do not count, and capital letters are the same as small ones.
--- hints
Count the letters of both texts.
Each letter of the note must be there often enough.
Counter gives 0 for a letter that is missing.
--- sol
from collections import Counter
def can_write(news, note):
    have = Counter(news.lower())
    need = Counter(note.lower().replace(" ", ""))
    return all(have[c] >= n for c, n in need.items())
--- tests
can_write("Big news today", "good") == False ## there is only one o, and no second one for "good"
can_write("a b c d e", "bad") ## all are there
can_write("", "") ## nothing needed

=== h-hill | algo | 2 | py-loops | The longest hill
A hill goes up for at least one step and then down for at least one step, without flat parts. Write «longest_hill(h)»: how many points does the longest hill have? 0 if there is none.
--- hints
Walk along and count steps up and steps down.
When it goes up again after going down, a new hill begins.
Points are steps plus one.
--- sol
def longest_hill(h):
    best = up = down = 0
    for a, b in zip(h, h[1:]):
        if b > a:
            up = up + 1 if down == 0 else 1
            down = 0
        elif b < a and up:
            down += 1
            best = max(best, up + down + 1)
        else:
            up = down = 0
    return best
--- tests
longest_hill([2, 1, 4, 7, 3, 2, 5]) == 5 ## 1, 4, 7, 3, 2
longest_hill([1, 2, 3]) == 0 ## only up
longest_hill([1, 3, 1, 3, 1]) == 3 ## two small ones

=== h-queue | algo | 1 | py-graphs | Tickets for a concert
People stand in a queue. tickets[i] says how many person i wants. Each time you may buy only one, then you go to the back. Buying takes 1 minute. Write «done(tickets, k)»: after how many minutes does person k have all of his?
--- hints
You can play it with a queue.
Or think: how often does each one buy before k is done?
Those in front of k and k himself: at most tickets[k]. Those behind: at most one less.
--- sol
def done(tickets, k):
    time = 0
    for i, t in enumerate(tickets):
        if i <= k:
            time += min(t, tickets[k])
        else:
            time += min(t, tickets[k] - 1)
    return time
--- tests
done([2, 3, 2], 2) == 6 ## two rounds for all
done([5, 1, 1, 1], 0) == 8 ## the others leave early
done([1], 0) == 1 ## nobody else

=== h-robot | algo | 1 | py-dicts | The robot comes home
A robot gets letters: U, D, L, R for one step. Write «home(moves)»: is it back at the start at the end?
--- hints
As many steps up as down.
As many to the left as to the right.
count counts letters.
--- sol
def home(moves):
    return moves.count("U") == moves.count("D") and moves.count("L") == moves.count("R")
--- tests
home("UDLR") ## there and back
not home("UUD") ## one step too high
home("") ## it never left

=== h-treasure | algo | 2 | py-dp | Coins on the way down
In a grid each field holds coins. You go from the top left to the bottom right, only right or down. Write «collect(grid)»: the most coins you can collect.
--- hints
To each field you come from above or from the left.
Take the better one and add the coins of this field.
One row of numbers is enough.
--- sol
def collect(grid):
    best = [0] * len(grid[0])
    for row in grid:
        for c, coins in enumerate(row):
            left = best[c - 1] if c else 0
            best[c] = max(best[c], left) + coins
    return best[-1]
--- tests
collect([[1, 3, 1], [1, 5, 1], [4, 2, 1]]) == 12 ## 1, 3, 5, 2, 1
collect([[7]]) == 7 ## one field
collect([[1, 1], [9, 1]]) == 11 ## down first

=== h-balloons | algo | 2 | py-sort | One arrow, many balloons
Balloons are given as [from, to] on a line. An arrow shot at x hits all balloons with from <= x <= to. Write «arrows(b)»: the fewest arrows for all.
--- hints
Sort by the right end.
Shoot at the right end of the first balloon.
Leave out all that this arrow hits.
--- sol
def arrows(b):
    n, last = 0, None
    for a, e in sorted(b, key=lambda x: x[1]):
        if last is None or a > last:
            n += 1
            last = e
    return n
--- tests
arrows([[10, 16], [2, 8], [1, 6], [7, 12]]) == 2 ## two at once each
arrows([]) == 0 ## no balloons
arrows([[1, 2], [3, 4], [5, 6]]) == 3 ## far apart

=== h-typo | algo | 1 | py-strings | One letter too many
Two words are the same, but «b» has one extra letter somewhere. Write «extra(a, b)» and return this letter.
--- hints
Go through both at the same time until they differ.
If they never differ, it is the last letter of b.
Or count the letters.
--- sol
def extra(a, b):
    for x, y in zip(a, b):
        if x != y:
            return y
    return b[-1]
--- tests
extra("cat", "cart") == "r" ## in the middle
extra("cat", "cats") == "s" ## at the end
extra("", "x") == "x" ## the only letter

=== h-triangle | algo | 2 | py-sort | How many triangles?
Write «triangles(sides)»: in how many ways can you choose three sticks that make a triangle? The two shorter ones together must be longer than the longest.
--- hints
Sort the sticks.
Fix the longest one. Put one finger at the front and one just before it.
If the pair is long enough, all in between are too.
--- sol
def triangles(sides):
    s, n = sorted(sides), 0
    for k in range(len(s) - 1, 1, -1):
        l, r = 0, k - 1
        while l < r:
            if s[l] + s[r] > s[k]:
                n += r - l
                r -= 1
            else:
                l += 1
    return n
--- tests
triangles([2, 2, 3, 4]) == 3 ## 2 3 4 twice, and 2 2 3
triangles([1, 1, 5]) == 0 ## too short
triangles([3, 3, 3]) == 1 ## all the same

=== h-bridge | algo | 3 | py-sort | Across the bridge at night
People cross a bridge with one lamp, at most two at a time. A pair is as fast as the slower one, and someone has to bring the lamp back. Write «cross(times)»: the shortest total time.
--- hints
The two slowest should go together, or one with the fastest.
Compare two ways to get the two slowest across.
Go on until three or fewer are left.
--- sol
def cross(times):
    t, total = sorted(times), 0
    while len(t) > 3:
        a, b, y, z = t[0], t[1], t[-2], t[-1]
        total += min(a + 2 * b + z, 2 * a + y + z)
        t = t[:-2]
    return total + (sum(t) if len(t) == 3 else max(t, default=0))
--- tests
cross([1, 2, 5, 10]) == 17 ## the famous one
cross([3]) == 3 ## alone
cross([1, 5, 8]) == 14 ## three people

=== h-skyline | algo | 1 | py-loops | Who sees the sea?
Houses stand in a row, the sea is on the right. A house sees it if all houses to its right are lower. Write «sees_sea(h)»: the places of these houses from left to right.
--- hints
Begin on the right.
Remember the highest house so far.
Turn the answer around at the end.
--- sol
def sees_sea(h):
    out, high = [], 0
    for i in range(len(h) - 1, -1, -1):
        if h[i] > high:
            out.append(i)
            high = h[i]
    return out[::-1]
--- tests
sees_sea([4, 2, 3, 1]) == [0, 2, 3] ## the second is hidden
sees_sea([1, 2, 3]) == [2] ## only the last one
sees_sea([5, 5]) == [1] ## equal height is not lower

=== h-bookshelf | algo | 2 | py-algos | Copying books
Books have page numbers, in a fixed order. k people copy them, each one a block of neighbours. Write «longest_job(pages, k)»: the smallest possible largest block.
--- hints
Guess a limit: how many people do you need then?
If the limit is larger, you need fewer people.
So halve the range between the thickest book and all pages.
--- sol
def longest_job(pages, k):
    def people(limit):
        n, load = 1, 0
        for p in pages:
            if load + p > limit:
                n, load = n + 1, 0
            load += p
        return n
    lo, hi = max(pages), sum(pages)
    while lo < hi:
        mid = (lo + hi) // 2
        if people(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
--- tests
longest_job([7, 2, 5, 10, 8], 2) == 18 ## 7 2 5 and 10 8
longest_job([5, 5, 5], 3) == 5 ## one each
longest_job([1, 2, 3], 1) == 6 ## all alone

=== h-emoji | algo | 1 | py-collections | The odd one out
In a list all numbers are even except one, or all are odd except one. Write «odd_one(nums)» and return it. There are at least three numbers.
--- hints
Make two groups: even and odd.
One of them has exactly one number.
Return the first item of the smaller group.
--- sol
def odd_one(nums):
    even = [n for n in nums if n % 2 == 0]
    odd = [n for n in nums if n % 2]
    return even[0] if len(even) == 1 else odd[0]
--- tests
odd_one([2, 4, 7, 10]) == 7 ## one odd number
odd_one([1, 3, 8]) == 8 ## one even number
odd_one([-2, 4, -5]) == -5 ## below zero

=== h-relay | algo | 2 | py-graphs | The rumour
«friends» maps each person to a list of friends. A rumour begins with one person. Each day everybody who knows it tells all friends. Write «rumour(friends, start)»: after how many days does it no longer spread? 0 if nobody hears it.
--- hints
Work in rounds: who knows it today?
Tomorrow it is their friends who do not know it yet.
Count the rounds with new people.
--- sol
def rumour(friends, start):
    know, today, days = {start}, [start], 0
    while True:
        today = {f for p in today for f in friends.get(p, []) if f not in know}
        if not today:
            return days
        know |= today
        days += 1
--- tests
rumour({"A": ["B"], "B": ["C", "D"], "D": ["E"]}, "A") == 3 ## A, B, C and D, E
rumour({}, "A") == 0 ## no friends
rumour({"A": ["B"], "B": ["A"]}, "A") == 1 ## only one new person

=== h-paint | algo | 2 | py-dp | Colourful houses
cost[i] has three prices for house i: red, green, blue. Neighbours must not have the same colour. Write «paint(cost)»: the lowest total price.
--- hints
For each house and colour: what is the cheapest way up to here?
Red today means: green or blue yesterday.
Three numbers are enough.
--- sol
def paint(cost):
    r = g = b = 0
    for x, y, z in cost:
        r, g, b = x + min(g, b), y + min(r, b), z + min(r, g)
    return min(r, g, b)
--- tests
paint([[17, 2, 17], [16, 16, 5], [14, 3, 19]]) == 10 ## green, blue, green
paint([[7, 6, 2]]) == 2 ## one house
paint([]) == 0 ## no house

=== h-stones | algo | 1 | py-numbers | The game with matches
On the table lie n matches. Two players take 1, 2 or 3 in turn. Whoever takes the last one wins. Write «can_win(n)»: can you win if you begin and both play well?
--- hints
Try n = 1, 2, 3, 4 by hand.
With 4 you always lose. What about 8?
Whatever the other one takes, you can fill up to 4.
--- sol
def can_win(n):
    return n % 4 != 0
--- tests
can_win(5) ## take one, four are left
not can_win(4) ## you lose
not can_win(12) ## and here too

=== h-tournament | algo | 1 | py-numbers | How many matches?
In a knockout tournament each match throws one team out. If the number is odd, one team gets a free round. Write «matches(n)»: how many matches until there is a winner? Then think about why.
--- hints
You can play it round by round.
Half of the teams play, the others wait.
Look at the answers for 7, 8 and 9.
--- sol
def matches(n):
    total = 0
    while n > 1:
        total += n // 2
        n = n // 2 + n % 2
    return total
--- tests
matches(8) == 7 ## 4, 2, 1
matches(7) == 6 ## with free rounds
matches(1) == 0 ## already the winner

=== h-secretfriend | algo | 2 | py-sets | Secret friends
Each person drew a name: «drew» maps the giver to the one who gets the present. Write «fair(drew)»: is it valid? Everybody gives, everybody gets exactly one, and nobody draws himself.
--- hints
Compare the givers with those who get something.
Both groups must be the same.
Nobody may stand on both sides of the same line.
--- sol
def fair(drew):
    if any(a == b for a, b in drew.items()):
        return False
    return sorted(drew) == sorted(drew.values())
--- tests
fair({"Ana": "Leo", "Leo": "Mei", "Mei": "Ana"}) ## a full circle
not fair({"Ana": "Leo", "Leo": "Leo"}) ## Leo drew himself
not fair({"Ana": "Leo", "Leo": "Ana", "Mei": "Ana"}) ## two presents for Ana, none for Mei

=== g-hough | algo | 2 | vi-hough | Who gets the most votes?
«points» are places (x, y). Write «best_sum(points)»: on which line x + y = s lie the most points? Return s. If two lines have equally many, take the smaller s.
--- hints
Each point votes for exactly one s.
Count the votes with a dict.
min with a key of (-votes, s) decides ties.
--- sol
def best_sum(points):
    votes = {}
    for x, y in points:
        votes[x + y] = votes.get(x + y, 0) + 1
    return min(votes, key=lambda s: (-votes[s], s))
--- tests
best_sum([(0, 5), (1, 4), (5, 0), (3, 3)]) == 5 ## three on one line
best_sum([(0, 1), (0, 9)]) == 1 ## a tie: the smaller one

=== g-cuts | algo | 1 | vi-video | Where does the scene change?
«light» is a list with the brightness of each picture of a film. Write «cuts(light, limit)»: the places i where the brightness differs from the picture before by more than «limit».
--- hints
Begin with place 1, place 0 has nobody before it.
abs for both directions.
Collect the places, not the values.
--- sol
def cuts(light, limit):
    return [i for i in range(1, len(light)) if abs(light[i] - light[i - 1]) > limit]
--- tests
cuts([10, 11, 10, 80, 82, 20], 30) == [3, 5] ## two cuts
cuts([5], 1) == [] ## one picture, no cut

=== g-bubbles | algo | 2 | ma-sets | Who knows whom?
«clubs» is a dict from club name to a set of members. Write «linked(clubs)»: a sorted list of pairs of clubs (a, b) with a < b that share at least one member.
--- hints
Sort the names, then every pair once.
combinations from itertools gives the pairs.
a & b is empty if they share nobody.
--- sol
from itertools import combinations

def linked(clubs):
    return [(a, b) for a, b in combinations(sorted(clubs), 2) if clubs[a] & clubs[b]]
--- tests
linked({"chess": {"Ana", "Leo"}, "art": {"Leo"}, "swim": {"Mei"}}) == [("art", "chess")] ## Leo links two
linked({}) == [] ## no clubs

=== g-bisect | algo | 2 | ma-min | Lowest point in the valley
«f» is a function on whole numbers that first falls and then rises. Write «bottom(f, lo, hi)»: the place of its lowest value between lo and hi. Use as few calls as you can.
--- hints
Look at the middle and its right neighbour.
Is it still going down there? Then the bottom lies to the right.
Half of the range is gone each time.
--- sol
def bottom(f, lo, hi):
    while lo < hi:
        mid = (lo + hi) // 2
        if f(mid) > f(mid + 1):
            lo = mid + 1
        else:
            hi = mid
    return lo
--- tests
bottom(lambda x: (x - 7) ** 2, 0, 100) == 7 ## in the middle
bottom(lambda x: x, 0, 50) == 0 ## it only rises
bottom(lambda x: -x, 0, 50) == 50 ## it only falls

=== g-luggage | algo | 2 | ma-expect | The fair price of a game
«game» is a list of (gain, chance). Write «fair(game)»: the expected gain, rounded to 2 digits. Return None if the chances do not add up to 1 (within 1e-9).
--- hints
First add up the chances.
Compare with abs, not with ==.
Then gain times chance, added up.
--- sol
def fair(game):
    if abs(sum(p for _, p in game) - 1) > 1e-9:
        return None
    return round(sum(g * p for g, p in game), 2)
--- tests
fair([(10, 0.5), (-4, 0.5)]) == 3 ## a good game
fair([(100, 0.1), (0, 0.8)]) == None ## something is missing
fair([(1, 0.1), (2, 0.2), (3, 0.7)]) == 2.6 ## sums of decimals are not exact

=== g-agentloop | algo | 2 | pr-loop | An agent with a brake
«tools» is a dict from name to function without arguments. Write «run(plan, tools, limit)»: go through the names in «plan». Collect the results. Stop with "no tool: NAME" as last entry if a tool is missing, and with "limit" if more than «limit» steps would be needed.
--- hints
enumerate counts the steps.
Check the limit first, then the tool.
break ends the loop.
--- sol
def run(plan, tools, limit):
    out = []
    for i, name in enumerate(plan):
        if i >= limit:
            out.append("limit")
            break
        if name not in tools:
            out.append(f"no tool: {name}")
            break
        out.append(tools[name]())
    return out
--- setup
T = {"add": lambda: 5, "look": lambda: "ok"}
--- tests
run(["look", "add"], T, 5) == ["ok", 5] ## all works
run(["look", "mail", "add"], T, 5) == ["ok", "no tool: mail"] ## a tool is missing
run(["add"] * 9, T, 3) == [5, 5, 5, "limit"] ## the brake

=== k-wer | algo | 2 | nl-asr | How well did it listen?
Write «errors(true, got)»: the smallest number of missing, extra and wrong words between two sentences. This is the top part of the word error rate.
--- hints
Split both sentences into words first.
Fill a table: how many errors for the first i and the first j words?
Three ways lead to a cell: from above, from the left, and diagonally.
--- sol
def errors(true, got):
    a, b = true.split(), got.split()
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        new = [i]
        for j, y in enumerate(b, 1):
            new.append(min(row[j] + 1, new[-1] + 1, row[j - 1] + (x != y)))
        row = new
    return row[-1]
--- tests
errors("turn the light on", "turn light on") == 1 ## one word missing
errors("fifteen boxes", "fifty boxes") == 1 ## one word wrong
errors("yes", "oh yes please") == 2 ## two words too many
errors("", "hello") == 1 ## nothing was said

=== k-workers | algo | 2 | cl-ray | Who is free first?
«jobs» is a list of minutes. The jobs are handed out in this order, always to the helper who is free first. Write «finish(jobs, helpers)»: when is the last one done?
--- hints
Remember for each helper when he will be free.
The smallest of these times gets the next job.
At the end the largest time counts.
--- sol
import heapq
def finish(jobs, helpers):
    free = [0] * helpers
    for minutes in jobs:
        start = heapq.heappop(free)
        heapq.heappush(free, start + minutes)
    return max(free)
--- tests
finish([5, 3, 2], 2) == 5 ## the second one takes two jobs
finish([4, 4, 4], 1) == 12 ## alone
finish([], 3) == 0 ## no work
finish([1, 1, 1, 9], 2) == 10 ## the large one came last

=== k-brackets | algo | 3 | cs-matmul | Where do the brackets go?
«sizes» describes a chain of matrices: [10, 2, 30, 5] means 10x2, 2x30, 30x5. Multiplying n x m by m x k costs n * m * k. Write «cheapest(sizes)»: the lowest total cost.
--- hints
The last multiplication splits the chain into a left and a right part.
Both parts are smaller tasks of the same kind.
Save the answers with lru_cache.
--- sol
from functools import lru_cache
def cheapest(sizes):
    @lru_cache(None)
    def best(i, j):
        if j - i < 2:
            return 0
        return min(best(i, k) + best(k, j) + sizes[i] * sizes[k] * sizes[j] for k in range(i + 1, j))
    return best(0, len(sizes) - 1)
--- tests
cheapest([10, 2, 30, 5]) == 400 ## first the two on the right
cheapest([3, 4, 5]) == 60 ## only one way
cheapest([7, 8]) == 0 ## a single matrix
cheapest([1000, 2, 1000, 1]) == 4000 ## a large difference

=== k-lru | algo | 3 | cs-mem | A small shelf near the desk
A cache has «size» places. For each wanted page: if it is there, that is a hit. If not, it is fetched, and if the cache is full, the page that was not used for the longest time leaves. Write «hits(pages, size)».
--- hints
An OrderedDict remembers the order.
move_to_end puts a used page at the end.
popitem(last=False) throws out the oldest.
--- sol
from collections import OrderedDict
def hits(pages, size):
    shelf, n = OrderedDict(), 0
    for p in pages:
        if p in shelf:
            n += 1
            shelf.move_to_end(p)
        else:
            if len(shelf) == size:
                shelf.popitem(last=False)
            shelf[p] = True
    return n
--- tests
hits([1, 2, 1, 3, 1, 2], 2) == 2 ## 2 had to go for 3
hits([1, 1, 1], 1) == 2 ## the first one must be fetched
hits([1, 2, 3, 1, 2, 3], 2) == 0 ## always just thrown out
`);
