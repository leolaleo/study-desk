/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== ma-vector | A vector is a step | 7 | vector, arrow, step, add, coordinates
> A vector says how far to go in each direction. Two steps one after the other are added part by part.
& plot: east; north | line first step: 0,0 3,1 | line second step: 3,1 4,4 | ~both together: 0,0 4,4
The same list of numbers can be a step, a place, or a description: height, weight and age are a vector too. That is why AI loves them.
~~~
import numpy as np
a, b = np.array([3, 1]), np.array([1, 3])
print("a then b:", a + b, "  b then a:", b + a)
print("twice a:", 2 * a, "  back again:", -a)
print("from the end of a to the end of b:", b - a)
ana, ben = np.array([170, 62, 25]), np.array([181, 80, 31])
print("the middle of two people:", (ana + ben) / 2)
~~~
% "Three streets east, one north." Nobody needs to know where you start.
! Mixing units without thinking. In (height, income) a step of 1 means a centimetre in one place and a euro in the other. Scale first.
? How can one thing be a step and a place? || A place is the step you take from the origin. Same numbers, two ways to look at it.
@ What is (3, 1) + (1, 3)? | (4, 4) | (3, 3), part by part multiplied | (8, 0) | 16 || Add the first parts, then the second parts.
@ What does b - a tell you? | The way from a to b | The way from b to a | The length of both | The middle || a + (b - a) = b.
@ Why are vectors everywhere in AI? | Things become lists of numbers | They are always short | They need no memory | Because they need nearly no memory || Words, pictures and people: all are lists.

=== ma-length | How long, how far: length and distance | 6 | norm, distance, pythagoras, euclidean, length
> Pythagoras in any number of dimensions: square, add, take the root. The distance is the length of the difference.
& flow: difference > square each part > add up > take the root
~~~
import numpy as np
print("length of (3, 4):", np.linalg.norm([3, 4]))
people = {"Ana": [170, 62], "Ben": [181, 80], "Cem": [172, 60]}
new = np.array([171, 66])
for n, p in people.items():
    d = new - np.array(p)
    print(n, "difference", d, " distance", np.sqrt((d ** 2).sum()).round(1))
v = np.array([3.0, 4.0])
print("same direction, length 1:", v / np.linalg.norm(v))
~~~
% A rope between two trees. You do not walk along the streets, you fly.
! Comparing distances when one column has large numbers. Income in euros drowns the age. Scale the columns first.
? Why square, and not simply add? || Because the shortest way goes diagonally. Three east and four north are five by air, not seven. Seven is the taxi distance, and sometimes that is the right one.
@ How long is (6, 8)? | 10 | 14, by adding | 48 | 7 || 36 + 64 = 100, and the root is 10.
@ How do you get the distance of two points? | The length of their difference | The sum of their lengths | The product of both | The product of both of their lengths || First the way between them, then its length.
@ What does dividing by the length give? | The direction, with length 1 | Always zero | The square | A longer arrow || Only the direction is left.

=== ma-dot | The dot product: how much do they agree? | 6 | dot product, similarity, angle, cosine, weights
> Multiply pairs, add up. Large means: same direction. Zero means: nothing in common.
& grid: angle ; dot product ; meaning | small ; large, positive ; they agree | 90 degrees ; 0 ; nothing to do with each other | more ; negative ; they disagree
~~~
import numpy as np
taste = {"Ana": [5, 1, 4], "Ben": [4, 0, 5], "Cem": [0, 5, 1]}
film = np.array([1, 0, 1])
for n, t in taste.items(): print(n, "likes this film:", np.dot(t, film))
a, b, c = (np.array(v) for v in taste.values())
cos = lambda u, v: u @ v / np.linalg.norm(u) / np.linalg.norm(v)
print("Ana and Ben:", cos(a, b).round(2), "  Ana and Cem:", cos(a, c).round(2))
price, amount = np.array([1.2, 0.5, 3]), np.array([2, 6, 1])
print("the bill:", price @ amount)
~~~
% Prices times amounts: a shopping bill is a dot product.
! Reading a large value as "similar". Long vectors give large values anyway. Divide by both lengths and you have the cosine, between -1 and 1.
? Where is it in a neural network? || In every neuron. It asks: how well does my input fit the pattern in my weights? Billions of times per second.
@ What is (1, 2, 3) · (4, 0, 1)? | 7 | 10 | (4, 0, 3) | 15 || 4 + 0 + 3 = 7.
@ Two vectors have the dot product 0. What does it mean? | They stand at a right angle | They are equal | Both are zero for sure | One of them is exactly twice the other || Neither says anything about the other.
@ Why divide by the lengths? | Long vectors would always win | To get whole numbers | To save time | Because zero would not be allowed there || Then only the direction counts.

=== ma-matrix | A matrix is a machine | 6 | matrix, transform, columns, input, output
> A matrix takes a vector in and gives a vector out. Its columns show where the basic steps go.
& flow: vector in > matrix > vector out
Look at the first column: that is where (1, 0) lands. The second column: where (0, 1) lands. Everything else follows.
~~~
import numpy as np

turn = np.array([[0, -1], [1, 0]])
big = np.array([[2, 0], [0, 2]])
lean = np.array([[1, 1], [0, 1]])
p = np.array([3, 1])
for name, M in (("quarter turn", turn), ("twice as big", big), ("leaning", lean)):
    print(
        f"{name:<13} {p} -> {M @ p}    the step (1, 0) goes to {M[:, 0]}, (0, 1) to {M[:, 1]}"
    )
recipe = np.array([[200, 300], [2, 1], [100, 250]])
print("flour, eggs, milk for 3 cakes and 2 breads:", recipe @ [3, 2])
~~~
% A kitchen machine: cakes and breads go in as an order, flour and eggs come out as a shopping list.
! Thinking of a matrix as a table only. Ask what it does to a vector, and most formulas become clear.
? Why do the columns say everything? || Each vector is so many steps east plus so many north. If you know where the two steps go, you know where every mixture goes.
@ What do the columns of a matrix show? | Where the basic steps land | The size of the input | The errors | The order of the rows || Column one is the picture of (1, 0).
@ Which matrix changes nothing? | Ones on the diagonal, else 0 | All ones | All zeros | The same number in each of the cells || The identity.
@ A 3 by 2 matrix takes which vectors? | With 2 numbers | With 3 numbers | With 6 numbers | With any number || As many as it has columns.

=== ma-matmul | One after the other: multiplying matrices | 5 | matrix multiplication, order, shape, compose
> A times B means: first B, then A. Each cell is a dot product of a row and a column.
& flow: x > B > A > result
~~~
import numpy as np
turn = np.array([[0, -1], [1, 0]])
lean = np.array([[1, 1], [0, 1]])
x = np.array([1, 0])
print("lean, then turn:", turn @ lean @ x, "   turn, then lean:", lean @ turn @ x)
A, B = np.ones((2, 3)), np.ones((3, 4))
print("(2, 3) @ (3, 4) =", (A @ B).shape)
C = np.zeros((2, 2))
for i in range(2):
    for j in range(2): C[i, j] = turn[i] @ lean[:, j]
print("by hand:\n", C, "\nsame:", (C == turn @ lean).all())
~~~
% Socks, then shoes. The other order also gives a result.
! Mixing up * and @. In NumPy * multiplies cell by cell, @ is the real matrix product.
? How do you check the shapes? || Write them side by side: (2, 3)(3, 4). The inner numbers must be equal, the outer ones are the result.
@ What does A @ B @ x do first? | B on x | A on x | A plus B | Nothing, it is an error || Read from the right.
@ (5, 3) @ (3, 2) gives which shape? | (5, 2) | (3, 3) | (5, 3) | It does not fit || The inner 3 disappears.
@ Is A @ B the same as B @ A? | Usually not | Always | Only in Python | Never, even for the identity || Order matters, as with socks and shoes.

=== ma-slope | How steep is it right here? | 6 | derivative, slope, rate, change, tangent
> The derivative is the answer to: if I move a tiny bit, how much does the result change?
& plot: x; f(x) | line x squared: 0,0 0.5,0.25 1,1 1.5,2.25 2,4 2.5,6.25 3,9 | ~slope at 2: 1,0 2,4 3,8
~~~
f = lambda x: x**2
for h in (1, 0.1, 0.001):
    print(f"step {h:<6} slope at 3: {(f(3 + h) - f(3)) / h:.4f}")
both = (f(3.001) - f(2.999)) / 0.002
print("looking to both sides:", round(both, 6))
speed = lambda t: (5 * (t + 1e-5) ** 2 - 5 * (t - 1e-5) ** 2) / 2e-5
print(
    "a stone falls 5 t^2 metres. Speed after 1, 2, 3 s:",
    [round(speed(t), 2) for t in (1, 2, 3)],
)
~~~
% The speedometer. The trip took two hours, but what matters to the camera is right now.
! A step that is too tiny. With 1e-16 the computer sees no difference and gives 0. About 1e-5 to both sides is good.
? Why does AI need this? || Training asks for each weight: if I turn you up a little, does the error grow or shrink? That is a derivative, for millions of weights at once.
@ The slope is 0. What does that mean? | It is flat here | The function is zero | It rises forever | There is an error || A top, a bottom or a flat place.
@ The slope of the error is positive for a weight. What do you do? | Make the weight smaller | Make the weight larger | Leave it | Delete it || Larger would raise the error.
@ What does the derivative of the distance give? | The speed | The time | The weight | The way back || Change of place per time.

=== ma-exp | Exponentials and logs, the friendly way | 6 | exponential, logarithm, growth, doubling, scale
> Exponentials multiply again and again. Logs count how often. They turn times into plus.
& grid: plain ; with logs | 2 x 2 x 2 = 8 ; log2 of 8 = 3 | a x b ; log a + log b | a tiny number ; a normal negative number
~~~
import math

fold = 0.0001
for n in (10, 20, 42):
    print(f"paper folded {n} times: {fold * 2 ** n:,.1f} metres")
print("doublings from 1 to a million:", round(math.log2(1e6), 1))
p = [0.01] * 200
prod = 1.0
for x in p:
    prod *= x
print(
    "product of 200 small chances:",
    prod,
    "  sum of logs:",
    round(sum(map(math.log, p)), 1),
)
print("money at 7%: doubled after", round(math.log(2) / math.log(1.07), 1), "years")
~~~
% Earthquakes: magnitude 7 shakes ten times as strongly as 6. The scale counts zeros.
! Taking the log of 0. It does not exist. Use log1p(x) for counts, or add a tiny number.
? Why do models work with log probabilities? || A long text has thousands of small factors. Their product becomes 0 in the computer. The sum of logs stays a normal number.
@ What does log2(32) ask? | How often do I double to reach 32? | What is half of 32? | What is 32 times 2? | Which root has 32? || 2 x 2 x 2 x 2 x 2 = 32, so 5.
@ log(a) + log(b) is the log of what? | a times b | a plus b | a minus b | a to the power of b || Logs turn times into plus.
@ Why not multiply 1,000 probabilities directly? | The result becomes 0 in the computer | It is forbidden | It takes hours | It gives a negative value in the end || Numbers that small cannot be stored.

=== ma-sum | Reading the big signs: sigma and friends | 6 | sigma, sum, product, index, notation
> A big Σ is a for loop that adds. Below it stands the start, above it the end, beside it what to add.
& grid: sign ; read it as ; in Python | Σ ; add up ; sum(...) | Π ; multiply all ; math.prod(...) | max ; the largest ; max(...) | argmax ; where is the largest? ; np.argmax(...) | ∈ ; is one of ; in
~~~
import math, numpy as np
x, y = np.array([2.0, 4, 6]), np.array([1.0, 5, 8])
n = len(x)
total = 0
for i in range(n): total += (x[i] - y[i]) ** 2
print("loop:", total / n, "  NumPy:", ((x - y) ** 2).mean())
print("sum of i from 1 to 100:", sum(range(1, 101)))
print("double sum over a table:", sum(i * j for i in range(1, 4) for j in range(1, 4)))
print("product 1 to 5:", math.prod(range(1, 6)), "  best place:", np.argmax(y))
~~~
% Sheet music: scary signs that tell you when to press which key.
! Starting at 1 in the formula and at 1 in Python. The formula's first item is x[0].
? How do you read a formula that is too long? || From the inside out, with three small numbers. Put 2, 4, 6 in and calculate on paper. After that you own it.
@ What is a big sigma in code? | A loop that adds | A loop that multiplies | A condition | A function call without end || Sum of all items.
@ What does argmax give? | The place of the largest value | The largest value | The average | The largest value of the whole list || The position, not the value.
@ How do you attack a long formula? | With three small numbers | By learning it by heart | By skipping it | From the last sign || Small numbers make it real.

=== ma-basis | Other axes, same place: basis | 6 | basis, coordinates, axes, change of basis
> A place does not change when you turn your map. Only its numbers do. Good axes make hard things easy.
& vs: Street map: 3 east, 1 north | Turned map: 2.8 along the avenue, 1.4 across | One and the same house
~~~
import numpy as np

B = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
p = np.array([3.0, 1.0])
c = B.T @ p
print(
    "new numbers:",
    c.round(2),
    "  back again:",
    (B @ c).round(2),
    "  length:",
    np.linalg.norm(p).round(3),
    np.linalg.norm(c).round(3),
)
rng = np.random.default_rng(0)
h = rng.normal(0, 1, 400)
X = np.column_stack([h, h + rng.normal(0, 0.15, 400)])
print(
    "spread along old axes:",
    X.std(0).round(2),
    "  along new axes:",
    (X @ B).std(0).round(2),
)
~~~
On the new axes nearly everything happens in one number. That is the idea behind PCA and behind compressing pictures.
% Giving directions "along the river" instead of "north-north-west".
! Using axes that lean towards each other without care. Then lengths no longer fit. Axes at right angles with length 1 are the comfortable ones.
? What are good axes? || Those along which something happens. For a leaning cloud of points: along its long side and across.
@ The map is turned. What changes? | The numbers of the place | The place | The length of the way | The town || The house stays where it is.
@ Why are right-angled unit axes comfortable? | Lengths stay the same | They need fewer numbers | They are always north | They have no zeros || And going back only needs the transpose.
@ 400 points lie along a leaning line. How many numbers do you really need? | Nearly one each | Two each | Three each | 400 each || One along the line says almost all.

=== ma-rank | How much is really in there? Rank | 6 | rank, independent, redundant, dimension, span
> The rank counts the columns that say something new. A column that is a mixture of others adds nothing.
& vs: Rank 2: height, weight | Still rank 2: height in cm, height in inches, weight
~~~
import numpy as np

rng = np.random.default_rng(0)
h, w = rng.normal(170, 9, 50), rng.normal(70, 11, 50)
X = np.column_stack([h, w, h / 2.54, 2 * h - w])
print("columns:", X.shape[1], "  rank:", np.linalg.matrix_rank(X))
print("strengths:", np.linalg.svd(X)[1].round(3))
y = 3 * h + 5
A = np.column_stack([h, h / 2.54 + rng.normal(0, 1e-4, 50), np.ones(50)])
print(
    "weights for nearly equal columns:",
    np.linalg.lstsq(A, y + rng.normal(0, 1, 50), rcond=None)[0].round(0),
)
~~~
% Four witnesses, but three of them only repeat what the first one said.
! Two columns that say nearly the same. The model fits, and the weights become huge and turn their sign with every new row. Drop one, or use ridge.
? What has LoRA to do with it? || It writes the change of a huge matrix as a product of two thin ones. That change has a small rank, and so few numbers are enough.
@ Height in cm and in inches. How many new facts? | One | Two | None | 2.54 || One is the other times a number.
@ What is the largest possible rank of a (100, 5) matrix? | 5 | 100 | 500 | 105 || No more than the smaller side.
@ Weights are huge and jump about. What do you suspect? | Columns that say the same | Too few epochs | A wrong unit in y | Too few rounds of training for the model || Almost dependent columns.

=== ma-eigen | Directions that stay: eigenvectors with your hands | 6 | eigenvector, eigenvalue, power iteration, pagerank
> Most vectors change direction under a matrix. A few are only stretched. Those tell you what the matrix is about.
& cycle: take any vector > apply the matrix > make it length 1 > again
~~~
import numpy as np
M = np.array([[2.0, 1], [1, 2]])
v = np.array([1.0, 0])
for i in range(6):
    v = M @ v
    v /= np.linalg.norm(v)
    print(i + 1, v.round(3))
print("stretched by", (v @ M @ v).round(3), "  exact:", np.linalg.eigh(M)[0])
links = np.array([[0, 0, 1, 0], [.5, 0, 0, 0], [.5, 1, 0, 1], [0, 0, 0, 0.0]])
r = np.ones(4) / 4
for _ in range(60): r = .85 * links @ r + .15 / 4
print("importance of 4 pages:", r.round(2))
~~~
% Pull a rubber sheet with a pattern on it. Most lines turn. The line along the pull only gets longer.
! Expecting them for every matrix. A pure turn leaves no direction alone. For symmetric matrices, such as a covariance, you always get them, at right angles.
? What did Google do with it? || A page is important if important pages link to it. That sentence bites its own tail, and the solution is an eigenvector of all the links.
@ What happens to an eigenvector under its matrix? | It is only stretched | It is turned by 90 degrees | It becomes zero | It gets longer by one || Same line, other length.
@ How do you find the strongest one? | Apply the matrix again and again | Take the first column | Sort the numbers | Take the first column and sort its numbers || The strongest direction wins.
@ Which matrices surely have right-angled ones? | Symmetric ones | All square ones | Turns | Those with zeros || Covariance matrices for example.

=== ma-gradient | The gradient: which way is up? | 6 | gradient, partial derivative, steepest, descent, contour
> With several inputs every direction has its own slope. The gradient collects them and points uphill. Training walks the other way.
& flow: slope along x > slope along y > put together: an arrow uphill > step against it
~~~
import numpy as np
f = lambda p: (p[0] - 3) ** 2 + 4 * (p[1] + 1) ** 2
grad = lambda p: np.array([2 * (p[0] - 3), 8 * (p[1] + 1)])
p = np.array([0.0, 2.0])
print("at", p, "uphill is", grad(p))
for rate in (.02, .2, .26):
    q = p.copy()
    for _ in range(25): q = q - rate * grad(q)
    print(f"step size {rate}: ends at {q.round(3)}   height {f(q):.4f}")
num = [(f(p + e) - f(p - e)) / 2e-6 for e in np.eye(2) * 1e-6]
print("checked with tiny steps:", np.round(num, 3))
~~~
% In fog on a hill. You feel with your foot where it rises most, and go the opposite way.
! A step that is too large. You jump over the valley, higher and higher. The third line shows it.
? How do you check a gradient you wrote yourself? || Move each input by a tiny step and compare. If both agree to four digits, trust it.
@ Where does the gradient point? | Steepest way up | Steepest way down | To the lowest point | To the origin || So you walk against it.
@ The loss grows with each step. First suspicion? | The step is too large | The step is too small | The data is sorted | The slope is zero || You jump across the valley.
@ How many numbers has the gradient of a function with 1,000 inputs? | 1,000 | 1 | 2 | 1,000,000 || One slope for each input.

=== ma-chain | Wheels that turn wheels: the chain rule | 6 | chain rule, composition, backpropagation, rates
> When one thing drives the next, multiply the rates. That is all backpropagation does.
& flow: x > times 3 > squared > halved | rates: 3 > 2 times the value > 0.5
~~~
x = 2.0
a = 3 * x
b = a ** 2
y = b / 2
dy_db, db_da, da_dx = .5, 2 * a, 3
print("value:", y, "  slope by the chain rule:", dy_db * db_da * da_dx)
f = lambda x: (3 * x) ** 2 / 2
print("slope by a tiny step:   ", round((f(x + 1e-6) - f(x - 1e-6)) / 2e-6, 4))
grad = 1.0
for layer, rate in (("halved", dy_db), ("squared", db_da), ("times 3", da_dx)):
    grad *= rate
    print(f"  back through {layer:<8} {grad}")
~~~
% Gears: one turn of the pedal moves the chain wheel 3 times, that one moves the back wheel twice. Six turns.
! Using the rate at the wrong value. The slope of "squared" depends on what came in, here 6. So the forward run must store its values.
? Why do gradients vanish in deep networks? || Twenty rates of 0.25 multiplied give one part in a trillion. Good layers keep the rates close to 1.
@ One wheel turns 4 times as fast, the next 5 times. Together? | 20 times | 9 times | 1.25 times | 4.5 times || Rates are multiplied.
@ Why store the values of the forward run? | The slopes depend on them | To print them | For the next picture | To print them at the end of the training || Squared has the slope 2 times the input.
@ What happens with many rates below 1? | The gradient nearly vanishes | It explodes | It stays the same | It turns negative || Small times small gets tiny.

=== ma-min | Lowest point: when to stop walking | 7 | minimum, maximum, second derivative, critical point, optimise
> At a lowest point the slope is zero and the curve bends upwards. Zero slope alone is not enough.
& tree: Slope is 0 | bends up: lowest point | bends down: highest point | up one way, down another: saddle
~~~
import numpy as np

cost = lambda x: 40 / x + 0.1 * x
xs = np.linspace(1, 60, 60)
print(
    "best order size by trying:",
    xs[np.argmin(cost(xs))],
    "  by formula:",
    np.sqrt(40 / 0.1),
)
f = lambda x: x**4 - 3 * x**2 + x
d1 = lambda x: 4 * x**3 - 6 * x + 1
d2 = lambda x: 12 * x**2 - 6
for r in np.sort(np.roots([4, 0, -6, 1]).real):
    print(
        f"x = {r:6.3f}  slope {d1(r):6.3f}  bends {'up: valley' if d2(r) > 0 else 'down: hilltop'}  height {f(r):.3f}"
    )
~~~
% A marble comes to rest in a bowl, in a hollow of the table, and for a moment on top of a ball.
! Taking the first valley you find. Another one may be deeper. Start from several places and compare.
? What are saddles, and why do they matter? || Like a mountain pass: flat, but down on two sides. In networks with millions of weights nearly all flat places are saddles, and a little noise is enough to slide on.
@ The slope is 0. What do you know? | It is flat, no more than that | It is a lowest point | It is a highest point | It must be the lowest point of all || It may be a valley, a top or a saddle.
@ What tells a valley from a hilltop? | Which way it bends | How high it is | Its x value | The colour of the curve || Upwards means valley.
@ You found a valley. Is it the deepest? | Not surely, start elsewhere too | Yes, always | Only if x is positive | Yes, if the slope there is exactly zero || Others may lie further away.

=== ma-integral | Adding up slices: areas and averages | 6 | integral, area, sum, probability, expectation
> An integral adds up endless thin slices. With a density it gives a chance, with a speed it gives a way.
& bars: slice 1 2 | slice 2 5 | slice 3 7 | slice 4 4
~~~
import numpy as np

v = lambda t: 3 * t
for n in (4, 40, 4000):
    t = np.arange(n) * 10 / n
    print(f"{n:>5} slices: {np.sum(v(t)) * 10 / n:.3f} metres")
x = np.linspace(-6, 6, 200_001)
dx = x[1] - x[0]
bell = np.exp(-(x**2) / 2) / np.sqrt(2 * np.pi)
print(
    "whole area:",
    (bell.sum() * dx).round(4),
    "  within one spread:",
    (bell[np.abs(x) < 1].sum() * dx).round(4),
)
print("average of x²:", ((x**2 * bell).sum() * dx).round(4))
rng = np.random.default_rng(0)
print("the same by throwing dice:", (rng.normal(size=100_000) ** 2).mean().round(3))
~~~
% Weighing a loaf slice by slice.
! Reading the height of a density as a chance. A height of 3 is allowed. Only the area is a chance, and the whole area is 1.
? Can you skip the formula? || Yes: draw many random values and take the average. That is Monte Carlo, and in many dimensions it is the only way that works.
@ What does the area under a speed curve give? | The way travelled | The highest speed | The time needed | The acceleration || Speed times a little time, added up.
@ The density is 2.5 at one place. Is that wrong? | No, only the area must be 1 | Yes, it is over 1 | Yes, it must be 0.5 | Yes, no value may be larger than 1 || Height is not a chance.
@ How do you get an average without a formula? | Draw many values | Take the maximum | Look at one value | Halve the area || The mean of many random draws.

=== ma-solve | Many equations at once | 6 | linear system, solve, elimination, least squares, unique
> A system asks: which x does the matrix turn into b? There may be one answer, none, or endless many.
& grid: equations ; lines in the plane ; answers | as many as unknowns ; cross once ; one | contradict each other ; parallel ; none, take the closest | repeat each other ; the same line ; endless many
~~~
import numpy as np
A, b = np.array([[2, 1], [1, 3.0]]), np.array([11, 18.0])
print("coffee and cake cost", np.linalg.solve(A, b))
M = np.column_stack([A, b])
M[1] -= M[1, 0] / M[0, 0] * M[0]
print("one step by hand:\n", M, "\ncake:", M[1, 2] / M[1, 1])
t, y = np.array([1, 2, 3, 4.0]), np.array([2.1, 3.9, 6.2, 7.8])
X = np.column_stack([t, np.ones(4)])
w, rest, *_ = np.linalg.lstsq(X, y, rcond=None)
print("no exact line, the closest:", w.round(2), " left over:", rest.round(3))
~~~
% Two bills from the same cafe and you know the price of a coffee.
! Calculating the inverse to solve a system. solve is quicker and more exact. The inverse is for theory.
? What if there are more equations than unknowns? || Usually no exact answer. Then you look for the x that misses by the least, in squares. That is linear regression.
@ Two bills, two unknown prices. How many answers? | One, if they differ in kind | Always none | Always endless many | Always endless many, whatever they are || Two lines cross once.
@ 100 rows, 3 weights. What do you do? | Find the closest fit | Give up | Use only 3 rows | Take the inverse || Least squares.
@ What is better than inv(A) @ b? | solve(A, b) | A @ b | b / A | det(A) || Quicker, more exact.

=== ma-random | Chance as a machine: random variables | 7 | random variable, expectation, variance, sum, independent
> A random variable is a machine that gives numbers. Its average and spread follow simple rules, whatever is inside.
& grid: rule ; always? | average of a sum = sum of averages ; always | spread² of a sum = sum of spread² ; only if independent | twice as large: spread x 2, spread² x 4 ; always
~~~
import numpy as np

rng = np.random.default_rng(0)
a, b = rng.integers(1, 7, (2, 200_000))
print(
    "two dice: average",
    (a + b).mean().round(2),
    " variance",
    (a + b).var().round(2),
    " single:",
    a.var().round(2),
)
print("one die doubled: variance", (2 * a).var().round(2), " (not the same!)")
for n in (1, 25, 400):
    m = rng.integers(1, 7, (20_000, n)).mean(1)
    print(
        f"average of {n:>3} throws: spread {m.std():.3f}   rule: {a.std() / np.sqrt(n):.3f}"
    )
~~~
% An insurance company does not know which house will burn. It knows very well how many.
! Treating "two dice" and "one die doubled" alike. Two independent risks partly cancel out, one doubled risk does not. That is why you do not put all eggs in one basket.
? Why the square root of n? || Variances add up: n of them. The average divides by n. The spread is the root of it: 1 through the root of n. Four times the data, half the uncertainty.
@ When do variances add up? | When the parts are independent | Always | Never | Always, whatever the two parts are || Else they push or pull each other.
@ You want half the uncertainty. How much data? | Four times as much | Twice as much | Half as much | Ten times as much || The root of 4 is 2.
@ Is E[X + Y] = E[X] + E[Y] for dependent X and Y? | Yes, always | No | Only for dice | Only if both are positive || Averages always add up.

=== ma-vecspace | Life in many dimensions | 6 | curse of dimensionality, high dimension, distance, sparse
> In high dimensions everything is far away, everything is almost equally far, and almost everything stands at right angles.
& bars: 2 dimensions 78 | 5 dimensions 16 | 10 dimensions 0.2
The bars show how much of a cube its round ball fills. In 10 dimensions nearly all of the space is in the corners.
~~~
import numpy as np

rng = np.random.default_rng(0)
print("dimensions  nearest / farthest  spread of angles")
for d in (2, 10, 100, 1000):
    X = rng.normal(size=(500, d))
    q = rng.normal(size=d)
    r = np.linalg.norm(X - q, axis=1)
    U = X / np.linalg.norm(X, axis=1, keepdims=True)
    ang = np.degrees(np.arccos(np.clip(U[:250] @ U[250:].T, -1, 1)))
    print(f"{d:>10}  {r.min() / r.max():>18.2f}  90 ± {ang.std():.0f} degrees")
~~~
% A village where everybody lives exactly two hours from everybody else.
! Nearest neighbours with 500 raw columns. The nearest is hardly nearer than the farthest. Reduce first, or learn an embedding.
? Why does search by meaning still work with 1,000 dimensions? || Real texts do not fill the space. They lie on a thin, curved sheet inside it, and on that sheet near is near.
@ What happens to distances with more dimensions? | They become alike | They vanish | They turn negative | They stay the same || Nearest and farthest come together.
@ Two random directions in 1,000 dimensions. Their angle? | Close to 90 degrees | Close to 0 | Close to 180 | Anything, evenly || There is so much room.
@ Why does it work with real data? | It lies on a thin sheet | It is random | It is sorted | It is always small || Only few directions are really used.

=== ma-svd | Any matrix: turn, stretch, turn | 5 | svd, singular value, low rank, compression, pca
> Every matrix can be cut into three: a turn, a stretch along the axes, another turn. Small stretches can be thrown away.
& flow: turn > stretch > turn | keep only the large stretches > nearly the same picture
~~~
import numpy as np
from sklearn.datasets import load_digits

X = load_digits().data
m = X.mean(0)
U, s, Vt = np.linalg.svd(X - m, full_matrices=False)
share = np.cumsum(s**2) / np.sum(s**2)
for k in (2, 10, 30):
    R = (U[:, :k] * s[:k]) @ Vt[:k] + m
    print(
        f"{k:>2} of 64 directions: keeps {share[k - 1]:.0%}, error per pixel {np.abs(R - X).mean():.2f}, numbers {k * (len(X) + 64):,} instead of {X.size:,}"
    )
print("turns keep lengths:", np.allclose(Vt @ Vt.T, np.eye(64)))
~~~
% A mixing desk with 64 sliders. Ten of them make the music, the others rustle.
! Forgetting to subtract the mean before you call it PCA. Then the first direction only points at the middle of the data.
? How many do you keep? || Look at the sum of squares: 90 or 95 percent is a common choice. Better: try what your model needs.
@ Which matrices have an SVD? | All of them | Only square ones | Only symmetric ones | Only whole numbers || Any size, any numbers.
@ What do you throw away to save space? | The small singular values | The first rows | The turns | Every second number || They carry the least.
@ What has to be done first for PCA? | Subtract the mean | Sort the rows | Take logs | Round || Else the mean becomes the first direction.

=== ma-newton | Using the bend: Newton's method | 6 | newton, second order, hessian, convergence, root
> Newton looks at slope and bend, puts a bowl on the curve and jumps straight to its bottom.
& cycle: slope and bend here > fit a bowl > jump to its bottom > again
~~~
import numpy as np
x = 1.0
for i in range(5):
    x = x - (x * x - 2) / (2 * x)
    print(i + 1, f"{x:.15f}")
f = lambda p: (p[0] - 1) ** 2 + 100 * (p[1] - 2) ** 2
g = lambda p: np.array([2 * (p[0] - 1), 200 * (p[1] - 2)])
H = np.diag([2.0, 200.0])
p = np.array([-3.0, 5.0])
print("Newton, 1 step:", p - np.linalg.solve(H, g(p)))
q = p.copy()
for _ in range(1000): q -= .009 * g(q)
print("gradient descent, 1000 steps:", q.round(3))
~~~
% Going down by feel, step by step, or seeing the bowl and jumping to the middle.
! Using it far from the goal. If the bowl does not fit, the jump goes anywhere, even uphill. Shorten the step if it gets worse.
? Why do networks not use it? || With a million weights the bend is a table with a trillion numbers. Adam and similar methods use a cheap guess of it.
@ What does Newton use besides the slope? | The bend | The mean | The random seed | The last loss || The second derivative.
@ How fast does it get exact near the goal? | The right digits double each step | One digit per step | Never quite | One more right digit with every step || See the first print.
@ Why not for large networks? | The table of bends is too large | It is patented | It needs labels | It is only for roots || A million squared.

=== ma-info | Measuring surprise | 6 | entropy, information, bits, cross entropy, perplexity
> A rare event surprises more. Surprise is minus the log of its chance, and entropy is the average surprise.
& bars: certain 0 | chance 1/2 1 | chance 1/8 3 | chance 1/1024 10
~~~
import numpy as np

H = lambda p: -(p[p > 0] * np.log2(p[p > 0])).sum()
for n, p in {
    "fair coin": [0.5, 0.5],
    "bent coin": [0.9, 0.1],
    "die": [1 / 6] * 6,
    "sure": [1.0],
}.items():
    print(f"{n:<10} {H(np.array(p)):.3f} bits")
true = np.array([0.7, 0.2, 0.1])
for n, q in {
    "right idea": [0.7, 0.2, 0.1],
    "flat guess": [1 / 3] * 3,
    "sure and wrong": [0.01, 0.01, 0.98],
}.items():
    ce = -(true * np.log2(q)).sum()
    print(
        f"{n:<15} cross-entropy {ce:.2f}   too much: {ce - H(true):.2f} bits   perplexity {2 ** ce:.1f}"
    )
~~~
% "The sun rose today" is no news. "It snowed in the Sahara" is.
! Saying 0 percent. If it happens after all, the surprise is endless and so is the loss. Models should never be that sure.
? What does perplexity of 12 mean? || The language model is as unsure as if it had to choose among 12 equally likely words at each step.
@ Which message has the most information? | The unlikely one | The longest one | The certain one | The first one || Surprise is information.
@ Which coin has the highest entropy? | The fair one | One that always shows heads | A bent one, 90 to 10 | A gold one || You can predict it least.
@ What does the loss of a classifier measure? | Surprise at the right answer | Number of layers | Time per picture | How long the training took per picture || Cross-entropy.

=== ma-fourier | Everything is waves | 6 | fourier, frequency, spectrum, fft, filter
> Any signal can be mixed from waves. The spectrum is the recipe: how much of each frequency.
& flow: signal > recipe of waves > remove what you do not want > signal again
~~~
import numpy as np

rate = 1000
t = np.arange(1000) / rate
rng = np.random.default_rng(0)
clean = np.sin(2 * np.pi * 5 * t) + 0.5 * np.sin(2 * np.pi * 12 * t)
noisy = clean + 0.8 * np.sin(2 * np.pi * 50 * t) + rng.normal(0, 0.4, 1000)
F = np.fft.rfft(noisy)
hz = np.fft.rfftfreq(1000, 1 / rate)
top = np.argsort(-np.abs(F))[:3]
print("strongest waves:", sorted(hz[top].tolist()), "Hz")
F[hz > 20] = 0
back = np.fft.irfft(F)
print(
    "error before",
    np.abs(noisy - clean).mean().round(3),
    " after",
    np.abs(back - clean).mean().round(3),
)
~~~
% A smoothie comes with its list of fruit. Fourier writes the list for any sound.
! A signal that is cut off in the middle of a wave. The recipe then shows waves that are not there. Fade the ends in and out.
? How high can you hear with 1,000 measurements per second? || Up to 500 Hz, half the rate. Faster waves disguise themselves as slow ones.
@ What does a spectrum show? | How much of each frequency | The loudness over time | The next value | How the loudness changes over time || The recipe of the signal.
@ A hum at 50 Hz disturbs you. What do you do? | Set that part of the recipe to 0 | Turn it louder | Take the average | Take the average of the whole signal || Then transform back.
@ Rate 8,000 per second. What is the highest frequency? | 4,000 Hz | 8,000 Hz | 16,000 Hz | 800 Hz || Half of the rate.

=== ma-lagr | The best you can do within a limit | 6 | constraint, lagrange, budget, optimise, penalty
> With a limit you stop where going along the border no longer helps. The multiplier tells you what one more unit of the limit is worth.
& vs: Without a limit: walk until it is flat | With a limit: walk along the fence until the hill rises straight away from it
~~~
import numpy as np
from scipy.optimize import minimize

gain = lambda x: 30 * np.sqrt(x[0]) + 20 * np.sqrt(x[1])

def best(budget):
    r = minimize(
        lambda x: -gain(x),
        [budget / 2] * 2,
        bounds=[(1e-6, None)] * 2,
        constraints={"type": "eq", "fun": lambda x: x.sum() - budget},
    )
    return r.x, -r.fun

x, g = best(100)
print("spend", x.round(1), " gain", round(g, 1))
print(
    "gain of the last euro in each:",
    (15 / np.sqrt(x[0])).round(3),
    (10 / np.sqrt(x[1])).round(3),
)
print("value of one more euro:", round(best(101)[1] - g, 3))
~~~
% A goat on a rope eats best where the circle touches the richest grass.
! Splitting the budget evenly because it looks fair. Move money as long as one euro brings more here than there.
? Where is this in machine learning? || Ridge and lasso limit the size of the weights, support vector machines look for the widest street under conditions, and PCA asks for a direction of length 1.
@ When is a split of the budget best? | When the last euro brings the same everywhere | When all get the same | When one gets all | When each place gets exactly the same amount || Else you would move money.
@ What does the multiplier tell? | The worth of one more unit | The number of steps | The size of the error | The best start || The price of the limit.
@ What does a penalty for large weights do? | It acts like a limit | It makes training random | It removes data | It doubles the loss || Softly, as a cost.

=== ma-proof | How do you know it is true? | 6 | proof, induction, counterexample, logic, assumption
> A thousand examples make you hope. A proof makes you sure. One counterexample ends it.
& tree: A claim | false: one counterexample is enough | true: an argument for all cases | not sure: test small cases first
~~~
bad = next(
    n
    for n in range(100)
    if any((n * n + n + 41) % d == 0 for d in range(2, n * n + n + 41))
)
print(
    "n² + n + 41 is prime for n = 0 to",
    bad - 1,
    "and then fails at",
    bad,
    ":",
    bad * bad + bad + 41,
    "=",
    41,
    "x",
    (bad * bad + bad + 41) // 41,
)
for n in range(1, 6):
    odd = [2 * k + 1 for k in range(n)]
    print(" + ".join(map(str, odd)), "=", sum(odd), "=", n, "x", n)
print("step: n² + (2n + 1) = (n + 1)², so if it holds for n, it holds for the next one")
~~~
% Dominoes: the first one falls, and each one knocks over the next. You do not have to watch them all.
! Turning a sentence round. "All good models have low error" does not say that low error means a good model.
? What is this good for in data work? || You learn to ask for the conditions. Every test, every bound says "if". Most disasters live in a forgotten if.
@ What ends a claim about all numbers? | One counterexample | A thousand examples | A vote | A nice picture || One case is enough to break it.
@ What does induction need? | A first case and a step | Ten cases | A computer | Ten thousand cases on a computer || Dominoes: the first falls, each hits the next.
@ "If it rains, the street is wet." The street is wet. Did it rain? | Not surely | Yes | No | Only at night || Somebody may have washed the car.

=== ma-number | What kinds of numbers are there? | 6 | integer, fraction, real, negative, number line
> Whole numbers count, fractions share, real numbers measure. Below zero is only the other direction.
& nest: real: every point on the line | fractions: 3/4, -0.5 | whole: -2, 0, 7 | counting: 1, 2, 3
~~~
from fractions import Fraction
print(0.1 + 0.2, 0.1 + 0.2 == 0.3)
print(Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10))
print(7 // 2, -7 // 2, int(-3.5))
~~~
A computer stores most real numbers with about 16 digits. A tenth has no end in its number system, so it is cut off.
% A ruler. The counting numbers are the long marks, and between two marks there is always room for more.
! Comparing results with ==. Ask if they are close: math.isclose(a, b).
? Is there a number that is no fraction? || Yes, the square root of 2, for example. No fraction squared gives exactly 2. The proof is one of the oldest there is.
@ Why is 0.1 + 0.2 not exactly 0.3 in Python? | A tenth is cut off in the computer | Python adds badly | 0.3 is no number | Fractions cannot be added in any language || The rest behind the 17th digit is missing.
@ What is -7 // 2? | -4 | -3 | -3.5 | 4 || It rounds down, and down from -3.5 is -4.
@ How do you compare two results with decimals? | With isclose | With == | By printing them | With "is" || Allow a tiny distance.

=== ma-percent | Percent, and percent of what? | 6 | percent, ratio, change, percentage points, base
> Percent means out of a hundred. The hard part is the question: a hundred of what?
& vs: From 4% to 6% ; plus 2 percentage points | From 4% to 6% ; plus 50 percent
~~~
price = 80
up = price * 1.25
print("25% up:", up, " then 25% down:", up * 0.75)
print("to get back you need:", round((1 - price / up) * 100, 1), "% down")
grow = [0.10, 0.10, 0.10]
f = 1
for g in grow:
    f *= 1 + g
print("three years of 10%:", round((f - 1) * 100, 1), "%")
~~~
% A slice of pizza. A quarter of a small one is less than a quarter of a large one.
! Adding percents that have different bases. Up 25 and down 25 is not zero.
? How do you go back from the price with tax? || Do not subtract the tax rate. Divide by 1 plus the rate: 119 / 1.19 = 100.
@ A price rises by 25% and then falls by 25%. The end? | Lower than before | The same | Higher than before | Cannot be said without the price || 1.25 times 0.75 is 0.9375.
@ Clicks go from 4% to 6%. Which is right? | Plus 2 percentage points, plus 50 percent | Plus 2 percent | Plus 50 percentage points | Plus 24 percent || Say always which one you mean.
@ 119 with 19% tax. The price without? | 100 | 96.39 | 99.50 | 138 || Divide by 1.19.

=== ma-power | Powers and roots | 5 | power, exponent, root, square, scientific notation
> A power is repeated multiplying. A root goes back. Powers of ten are the short way to write very large and very small numbers.
& grid: rule ; example | a^m · a^n = a^(m+n) ; 2³ · 2² = 2⁵ | (a^m)^n = a^(m·n) ; (2³)² = 2⁶ | a^0 = 1 ; 5⁰ = 1 | a^(-n) = 1 / a^n ; 10⁻³ = 0.001 | a^(1/2) = √a ; 9^(1/2) = 3
~~~
print(2**10, 2**-1, 9**0.5, 8 ** (1 / 3))
print(3.2e6, 4.5e-3)
paper, folds = 0.1e-3, 0
while paper < 384_400_000:       # metres to the moon
    paper *= 2
    folds += 1
print("folds until the paper reaches the moon:", folds)
~~~
% Folding paper. Each fold doubles, and doubling is stronger than you feel.
! Reading -3² as (-3)². The power comes first: -3² is -9. In Python too.
? Why is a^0 equal to 1? || a³ / a³ is 1, and by the rule it is a^(3-3) = a^0. The rules leave no other choice.
@ 2³ times 2² is? | 2⁵ | 2⁶ | 4⁵ | 4⁶ || Three twos and two more twos.
@ What is 10⁻³? | 0.001 | -1000 | 0.0001 | -30 || One divided by a thousand.
@ What is -3**2 in Python? | -9 | 9 | -6 | An error || First the power, then the minus.

=== ma-function | A function is a promise | 6 | function, input, output, graph, inverse
> One input, exactly one output, always the same. That is all. The graph shows all promises at once.
& flow: x > the rule f > exactly one y
~~~
f = lambda x: 2 * x + 3
g = lambda x: x**2
print("f(5) =", f(5), "  g(5) =", g(5))
print("first f then g:", g(f(1)), "   first g then f:", f(g(1)))
back = lambda y: (y - 3) / 2
print("back again:", back(f(5)))
~~~
% A drinks machine: button 4 always gives water. If it gave something else each time, nobody would call it a machine.
! Mixing up the order. First double and then square is not the same as first square and then double.
? Does every function have a way back? || Only if no two inputs give the same output. The square does not: 9 comes from 3 and from -3.
@ What must never happen in a function? | One input with two outputs | Two inputs with one output | A negative output | An output that is zero || Each input promises one thing.
@ f doubles, g adds 1. What is g(f(3))? | 7 | 8 | 6 | 4 || First double: 6. Then plus 1.
@ Why has x² no simple way back? | 3 and -3 give the same | It is too large | It has no graph | It is not a function at all || From 9 you cannot know where you came from.

=== ma-line | The straight line: start and slope | 5 | line, slope, intercept, linear, y = mx + b
> b is where you begin, m is what each step adds. With two points you know the whole line.
& plot: km; price | line taxi: 0,4 5,14 10,24 | dots trips: 2,8 5,14 8,20
~~~
x1, y1, x2, y2 = 2, 50, 6, 130
m = (y2 - y1) / (x2 - x1)
b = y1 - m * x1
print("slope", m, " start", b)
print("at x = 10:", m * 10 + b)
print("y = 200 at x =", (200 - b) / m)
~~~
% A taxi: a fixed price for getting in, and then a price for each kilometre.
! Drawing the line far beyond the points. A child that grows 6 cm a year does not become three metres tall.
? Why are lines so loved? || They are easy to read, and near a point almost every smooth curve looks like one. That is the idea of the derivative.
@ In y = 10 + 2x, what is the 2? | What each step adds | The start | The end | The number of points || It is the slope.
@ A taxi: 4 to get in, 2 per km. What do 5 km cost? | 14 | 10 | 22 | 11 || 4 plus 2 times 5.
@ How many points fix a line? | Two | One | Three | As many as you have data || Through two points runs exactly one.

=== ma-equation | Solving for x without magic | 6 | equation, solve, balance, isolate, check
> An equation is a scale in balance. Do the same on both sides until x stands alone.
& flow: 3x + 5 = 20 > minus 5 on both sides: 3x = 15 > divide by 3: x = 5 > put it in: 15 + 5 = 20
~~~
import numpy as np
x = (20 - 5) / 3
print("3x + 5 = 20  ->  x =", x, " check:", 3 * x + 5)
print("x**2 - 5x + 6 = 0  ->", np.roots([1, -5, 6]))
price = lambda total, tax: total / (1 + tax)
print("119 with 19% tax  ->", round(price(119, 0.19), 2))
~~~
% Unpacking a present: the last ribbon comes off first.
! Dividing by something that may be zero. From x² = 3x follows x = 3, but also x = 0, and that one is lost.
? How do you know that you are right? || Put the answer in. This takes ten seconds and is better than any trust.
@ 2x - 4 = 10. x is? | 7 | 3 | 12 | 5 || Plus 4, then divide by 2.
@ You divide x² = 3x by x. What can happen? | You lose the answer 0 | You win an answer | Nothing | x becomes negative || Dividing by zero is not allowed, so look at x = 0 apart.
@ What is the best check? | Put x in | Calculate again in the same way | Look at the end of the book | Ask if the number is round || Both sides must agree.

=== ma-sets | Sets and logic: and, or, not | 6 | set, union, intersection, logic, de morgan
> And makes the group smaller, or makes it larger, not turns it around. "Not (A or B)" is "not A and not B".
& venn: Python | Both | SQL
~~~
python = {"Ana", "Leo", "Mei"}
sql = {"Leo", "Mei", "Sam"}
print(
    "both:",
    sorted(python & sql),
    " at least one:",
    len(python | sql),
    " only Python:",
    python - sql,
)
for a in (True, False):
    for b in (True, False):
        assert (not (a or b)) == ((not a) and (not b))
print("De Morgan is right in all four cases")
~~~
% Two hoops on the floor of a gym. Stand in the first, in the second, in both, or outside.
! "Or" in daily life often means one of them. In logic it means at least one, both are allowed.
? How do you turn "all" around? || "Not all came" means at least one stayed away. Not: nobody came. This mistake is in many WHERE clauses.
@ 30 know Python, 20 know SQL, 10 both. How many know at least one? | 40 | 50 | 60 | 30 || 30 plus 20, and the 10 were counted twice.
@ Not (rain or snow) means? | No rain and no snow | No rain or no snow | Rain and snow | Rain, but no snow || Both must be missing.
@ The opposite of "all lights are on"? | At least one is off | All are off | Most are off | Exactly one is off || One is enough to break "all".

=== ma-count | How many ways? Counting without counting | 5 | combinations, permutations, factorial, order, choose
> Multiply the choices step by step. If the order does not matter, divide by the ways to order them.
& vs: Order matters ; podium of 10 runners ; 10·9·8 = 720 | Order does not matter ; three helpers of 10 ; 720 / 6 = 120
~~~
from math import comb, factorial, perm
print("podium:", perm(10, 3), " helpers:", comb(10, 3))
print("orders of 5 songs:", factorial(5))
print("PIN with 4 digits:", 10**4, " 8 letters and digits:", f"{62**8:,}")
print("lottery 6 of 49:", f"{comb(49, 6):,}")
~~~
% Getting dressed: 4 shirts and 3 trousers make 12 people.
! Adding instead of multiplying. "And then" multiplies, "or else" adds.
? Why divide by 6 for three helpers? || Ana, Leo, Mei can be named in 3·2·1 = 6 orders, and all are the same team. So each team was counted six times.
@ 4 shirts and 3 trousers. How many outfits? | 12 | 7 | 24 | 64 || For each shirt three trousers.
@ A team of 2 out of 5 people. How many? | 10 | 20 | 25 | 7 || 5 times 4 is 20, each pair twice.
@ What makes a password stronger most? | Two more characters | One capital letter | A year at the end | A dot instead of a space || Each new character multiplies by 62.

=== ma-chance | Chance, step by step | 6 | probability, independent, and, or, complement
> Good cases by all cases. "And" multiplies if one does not change the other. For "at least one" take the opposite.
& tree: two throws | first a six: 1/6 | then a six: 1/36 | no six: 5/36 | first no six: 5/6 | then a six: 5/36 | no six: 25/36
~~~
import random
random.seed(1)
print("two sixes:", round(1 / 6 * 1 / 6, 4))
print("at least one six in 4 throws:", round(1 - (5 / 6) ** 4, 4))
n = 100_000
hit = sum(any(random.randint(1, 6) == 6 for _ in range(4)) for _ in range(n))
print("tried 100,000 times:", hit / n)
~~~
% A dice has no memory. It does not know that the six is late.
! Four throws, each 1/6, so 4/6. Then with seven throws the chance would be more than 1.
? When may you not multiply? || When one changes the other. Two umbrellas on the street are no accident, both saw the same rain. Then you need the chance of the second given the first.
@ The chance of heads twice in a row? | 1/4 | 1/2 | 1/8 | 1 || Half times half.
@ At least one six in four throws. The quick way? | 1 minus the chance of no six | 4 times 1/6 | 1/6 to the fourth | Add up all cases by hand || No six is one single case.
@ Red came five times. What comes next? | The chance is as always | Black surely | Red surely | Black, a little more likely || The wheel has no memory.

=== ma-bayes | Turning a question around: Bayes with small people | 7 | bayes, prior, posterior, base rate, conditional
> How likely is the reason, now that I see the sign? Count people instead of fighting with formulas.
& tree: 1000 people | ill: 10 | test yes: 9 | test no: 1 | healthy: 990 | test yes: 50 | test no: 940
~~~
def after(prior, hit, false_alarm):
    yes = prior * hit + (1 - prior) * false_alarm
    return prior * hit / yes
p = 0.01
for n in (1, 2, 3):
    p = after(p, 0.90, 0.05)
    print(f"after {n} positive test{'s' * (n > 1)}: {p:.2f}")
~~~
% You hear hooves. In the city it is a horse, in the savanna perhaps a zebra. The place counts as much as the sound.
! Mixing up two questions: the chance of a yes if you are ill, and the chance of being ill if you get a yes. 90 percent and 15 percent.
? Is the second test really independent? || Only if its mistakes have other reasons. If the same thing fools both, the second yes says much less than the sum suggests.
@ 10 of 1000 are ill. 9 of them and 50 healthy ones test yes. Yes means ill in how many cases? | 9 of 59 | 9 of 10 | 50 of 59 | 59 of 1000 || Look only at those with a yes.
@ Why is the share so small? | There are many more healthy people | The test is broken | Ill people hide | The test finds only half of them || A small error of a large group is a lot.
@ What is the prior? | What you believed before the sign | The result | The error of the test | The price of a test || Here it was 1 percent.

=== ma-expect | What you get on average: expected value | 6 | expected value, average, bet, decision, long run
> Multiply every result with its chance and add. That is what you get per try in the long run, not what you get today.
& flow: results > times their chances > add > the average of many tries
~~~
import numpy as np
win = np.array([-5, 0, 20, 100])
p = np.array([0.70, 0.20, 0.08, 0.02])
print("expected:", (win * p).sum().round(2))
rng = np.random.default_rng(0)
for n in (10, 1000, 100_000):
    print(n, "tries, average:", rng.choice(win, n, p=p).mean().round(2))
~~~
% A shop with insurance: for each customer it is a gamble, for the shop it is a salary.
! Deciding by the average alone when one bad result would ruin you. You may only play the long run if you survive it.
? May the expected value be something that never happens? || Yes. The average of a dice is 3.5, and no side shows it.
@ Half win 10, half lose 4. Expected? | 3 | 6 | 7 | 5 || 5 minus 2.
@ After 10 tries the average is quite different. Why? | Few tries jump around | The formula is wrong | The chances changed | Ten is always enough, so something is broken || It comes near with many tries.
@ A bet is good on average, but may cost your house. Take it? | Not by the average alone | Always | Only on Sundays | Yes, if you may play only once || You must be able to go on after a loss.

=== ma-variance | How far does it scatter? Variance | 6 | variance, standard deviation, spread, square, bessel
> Take the distances to the mean, square them, average, take the root. It says how far a typical value lies away.
& flow: value minus mean > square > average: variance > root: standard deviation
~~~
import numpy as np

a, b = np.array([49, 50, 51, 50]), np.array([10, 90, 30, 70])
for x in (a, b):
    d = x - x.mean()
    print(
        "mean",
        x.mean(),
        " distances",
        d,
        " sd",
        np.sqrt((d**2).mean()).round(2),
        " with n-1",
        x.std(ddof=1).round(2),
    )
~~~
% Two buses are on time on average. One always, the other ten minutes too early or too late.
! Reading the variance as if it had the same unit. Minutes become square minutes. Take the root first.
? Why divide by n minus 1? || The mean was made from the same values, so they lie a little too near to it. Dividing by less repairs that. With large n nobody notices.
@ Why are the distances squared? | So that plus and minus do not cancel | To make them smaller | To save time | Because the mean is a square || The plain distances always add up to 0.
@ All values become ten times larger. The standard deviation? | Ten times larger | The same | A hundred times larger | The root of ten larger || The variance is a hundred times larger.
@ All values get 5 more. The standard deviation? | The same | 5 more | 5 times larger | 25 more || Everything moves together, the distances stay.

=== ma-dist | The shapes that chance likes | 6 | distribution, normal, binomial, poisson, exponential
> Yes-or-no counted: binomial. Rare things in an hour: Poisson. The waiting between them: exponential. Sums of many small things: normal.
& grid: question ; shape | heads in 10 throws ; binomial | calls in an hour ; Poisson | minutes to the next call ; exponential | height, errors, averages ; normal | all sides alike ; uniform
~~~
import numpy as np

rng = np.random.default_rng(0)
n = 100_000
calls = rng.poisson(4, n)
print(
    "calls: mean",
    calls.mean().round(2),
    " variance",
    calls.var().round(2),
    " no call at all",
    (calls == 0).mean().round(3),
)
wait = rng.exponential(15, n)
print("waiting: mean", wait.mean().round(1), " median", np.median(wait).round(1))
print("8 or more heads of 10:", (rng.binomial(10, 0.5, n) >= 8).mean().round(3))
~~~
% Footprints in the snow. From the shape you can tell which animal was here.
! Using the normal curve for everything. Waiting times, incomes and clicks have a long tail to one side.
? How do you see which one fits? || Ask how the data came to be, not only how it looks. Then draw both, the data and the shape, into one picture.
@ Mails per hour. Which shape first? | Poisson | Normal | Uniform | Binomial with two tries || Counts of things that come by themselves.
@ For Poisson, mean and variance are? | About equal | Always zero | Opposite | The variance is the root of the mean || If the variance is much larger, it does not fit.
@ Why is the median waiting time below the mean? | A few very long waits pull the mean up | The clock is slow | Short waits do not count | Because half of all waits are zero || The tail goes to the right.

=== ma-clt | Why the bell appears everywhere | 6 | central limit theorem, normal, average, sample, standard error
> Averages of many values form a bell, also if the single values do not. And the bell gets narrower with the root of n.
& flow: any shape > take 30 values and average > do it again and again > a bell
~~~
import numpy as np

rng = np.random.default_rng(0)
for n in (1, 5, 30, 120):
    m = rng.exponential(1, (50_000, n)).mean(axis=1)
    skew = (((m - m.mean()) / m.std()) ** 3).mean()
    print(
        f"average of {n:3}: spread {m.std():.3f}  root rule {1 / n**0.5:.3f}  leaning {skew:.2f}"
    )
~~~
% One voice is loud or soft. The sound of a full stadium is nearly always the same.
! Thinking that the data becomes normal with more data. No, only the averages do. The data keeps its shape.
? When does it fail? || When a few giant values decide everything, as with wealth or earthquakes. Then the average jumps, also with many values.
@ What gets normal? | The averages of samples | The single values | The largest values | The data, if you collect enough of it || The data keeps its shape.
@ You want half the spread of the average. How many values? | Four times as many | Twice as many | Half as many | Ten times as many || The root of four is two.
@ 30 values with a strong tail. Is that always enough? | No, look at the shape | Yes, 30 is a law | Only on weekdays | Yes, if they are whole numbers || The number 30 is a rule of thumb.

=== ma-log2 | Logs: from times to plus | 6 | logarithm, log scale, multiply, order of magnitude
> A log asks: how often do I multiply? It turns times into plus, and that is why huge and tiny numbers fit into one picture.
& vs: Normal scale ; equal steps add ; 0, 10, 20, 30 | Log scale ; equal steps multiply ; 1, 10, 100, 1000
~~~
import math

print(math.log10(1000), math.log2(8), round(math.log(math.e**2), 1))
print(
    "log(6 * 7) =",
    round(math.log(42), 4),
    "  log 6 + log 7 =",
    round(math.log(6) + math.log(7), 4),
)
p = 0.01
print(
    "200 chances multiplied:",
    p**200,
    "  as a sum of logs:",
    round(200 * math.log(p), 1),
)
~~~
% Floors in a house instead of metres. Floor 3 is a thousand, floor 6 a million.
! log(0). There is no floor for zero. With counts take log(1 + x).
? Why do models work with logs of chances? || Many small chances multiplied become 0 in the computer. The sum of their logs is a normal number, and the largest one stays the largest.
@ log10 of 100,000? | 5 | 10,000 | 50 | 100 || Ten times itself five times.
@ log(a · b) is? | log a + log b | log a · log b | log(a + b) | log a - log b || Times becomes plus.
@ A straight line on a log scale means? | Growth by the same factor | Growth by the same amount | No growth | A mistake in the data || Each step multiplies.

=== ma-trig | Sine and cosine: a point on a wheel | 6 | sine, cosine, angle, radian, wave
> A point runs around a wheel of radius 1. Its height is the sine, its sideways place the cosine. Drawn over time they make waves.
& cycle: right: cos 1, sin 0 > top: cos 0, sin 1 > left: cos -1, sin 0 > bottom: cos 0, sin -1
~~~
import numpy as np

for deg in (0, 30, 90, 180, 270):
    a = np.deg2rad(deg)
    print(f"{deg:3} degrees  cos {np.cos(a):5.2f}  sin {np.sin(a):5.2f}")
hour = np.array([23, 0, 1, 12])
place = np.c_[np.cos(hour / 24 * 2 * np.pi), np.sin(hour / 24 * 2 * np.pi)]
print(
    "23 h to 0 h:",
    np.linalg.norm(place[0] - place[1]).round(2),
    "  0 h to 12 h:",
    np.linalg.norm(place[1] - place[3]).round(2),
)
~~~
% A big wheel at the fair. Your height over time is a sine.
! Giving degrees to np.sin. It wants radians. A full turn is 2π, not 360.
? Why is it good for clock times? || For a model 23 and 0 are far apart. On a wheel they are neighbours. So you give it sine and cosine of the hour.
@ What does the sine give? | The height on the wheel | The speed | The radius | The number of turns || The cosine gives the sideways place.
@ 90 degrees in radians? | π/2 | 90 | 2π | π || A quarter of 2π.
@ Why turn the hour into two numbers? | So that 23 and 0 become neighbours | To save memory | To make it larger | Because models cannot read whole numbers || A circle has no jump at midnight.

=== ma-det | How much does it stretch? The determinant | 6 | determinant, area, inverse, singular, volume
> A matrix turns the unit square into a slanted one. The determinant is its area. 0 means: pressed flat, no way back.
& vs: det = 3 ; area three times as large | det = -1 ; same area, mirrored | det = 0 ; flat, no inverse
~~~
import numpy as np

for name, A in (
    ("stretch", [[3, 0], [0, 2]]),
    ("turn", [[0, -1], [1, 0]]),
    ("mirror", [[-1, 0], [0, 1]]),
    ("flat", [[1, 2], [2, 4]]),
):
    A = np.array(A, float)
    d = np.linalg.det(A)
    print(f"{name:8} det {d:5.1f}  way back: {abs(d) > 1e-9}")
~~~
% A rubber sheet with one square drawn on it. Pull, and measure the square again.
! Testing det == 0 on a computer. Small errors make it 1e-17. And a tiny determinant alone does not mean trouble. Look at the condition number.
? Why does 0 mean that there is no way back? || Many points land on the same one. From the flat line nobody can tell where they came from.
@ The determinant is 0. What happened? | The plane was pressed flat | Nothing moved | It was mirrored | It was turned by 90 degrees || A dimension is gone.
@ The determinant of a turn? | 1 | 0 | The angle | -1 || Turning changes no area.
@ Matrix [[3,0],[0,2]]: how large does an area become? | 6 times | 5 times | 3 times | 9 times || 3 times 2.

=== ma-proj | The nearest point: projection | 6 | projection, least squares, orthogonal, residual, shadow
> The best answer you can reach is the shadow of the goal. What is left over stands at a right angle to everything you have.
& flow: goal y > drop it onto the plane of X > the shadow is the prediction > the rest is at a right angle
~~~
import numpy as np
X = np.c_[np.ones(4), [1, 2, 3, 4]]
y = np.array([3.1, 4.9, 7.2, 8.8])
b = np.linalg.solve(X.T @ X, X.T @ y)
rest = y - X @ b
print("start and slope:", b.round(2))
print("rest:", rest.round(2))
print("rest against each column:", (X.T @ rest).round(10) + 0.0)
~~~
% The shadow of a stick at noon. No other point on the ground is nearer to its tip.
! Computing the inverse with your hands. solve or lstsq is quicker and more exact.
? Why a right angle? || If the rest still leaned to one side, you could take a step in that direction and be nearer. At the nearest point nothing leans any more.
@ What is true for the rest of a least squares fit? | It is at a right angle to all columns | It is always zero | It points along the first column | It is as long as the goal || Else a better answer would exist.
@ What is linear regression, seen as a picture? | A shadow on a plane | A turn | A circle | A path down a hill, and nothing else || The goal is projected onto the columns.
@ The goal lies already in the plane. The rest is? | Zero | One | At its largest | Not defined || The shadow is the point itself.

=== ma-taylor | Any curve, up close: Taylor | 6 | taylor, approximation, series, derivative, local
> Near a point every smooth curve is almost a line, a little further a parabola. Each derivative adds one more correct piece.
& flow: value > plus slope · step > plus bend · step² / 2 > plus … > the curve
~~~
import math
for x in (0.1, 1.0, 3.0):
    s, t = 0.0, 1.0
    row = []
    for k in range(1, 8):
        s += t
        t *= x / k
        if k in (1, 2, 3, 7):
            row.append(round(s, 3))
    print("x =", x, " with 1, 2, 3, 7 pieces:", row, " true:", round(math.exp(x), 3))
~~~
% A map of the town is flat, and for a walk that is fine. For a flight around the world it is not.
! Going far away from the point. Near it three pieces are enough, at a distance even ten are wrong.
? Where does this hide in machine learning? || Gradient descent uses the line, Newton's method the parabola, and boosting with XGBoost uses both slope and bend.
@ The first two pieces of Taylor are? | A line | A circle | A parabola | A constant || Value plus slope times step.
@ Why does it get worse far away? | It knows the curve only at one point | The computer gets tired | Derivatives become zero | Because every curve bends to the left || All information comes from there.
@ e^0.1 with two pieces? | 1.1 | 1.0 | 0.1 | 1.105 || 1 plus 0.1. The true value is 1.105.

=== ma-convex | One valley or many? Convexity | 6 | convex, minimum, global, local, optimisation
> In a bowl every way down leads to the same bottom. Convex means: a straight line between two points of the curve never runs below it.
& vs: Convex ; one bottom, any start works | Not convex ; many valleys, the start decides
~~~
import numpy as np

def walk(slope, x):
    for _ in range(500):
        x -= 0.01 * slope(x)
    return round(x, 2)

bowl = lambda x: 2 * (x - 1)
hills = lambda x: 4 * x**3 - 8 * x + 1
for start in (-2, 0.5, 2):
    print(
        "start",
        start,
        "  bowl ends at",
        walk(bowl, start),
        "  hills end at",
        walk(hills, start),
    )
~~~
% A marble in a salad bowl, and a marble in an egg box.
! Believing that a second start is not needed because the first one stopped. It stopped in a valley, perhaps not in the deepest.
? Neural networks are not convex. Why do they still work? || In very many dimensions there is nearly always one more way down, and many valleys are equally good. We do not need the deepest one, only a good one.
@ What is special about convex problems? | Every valley is the deepest | They have no bottom | They are always small | They need no calculation, only a drawing || There is only one bottom, or one flat floor.
@ Which of these is convex? | Linear regression with squared error | A deep network | Finding the best route | Choosing 5 of 100 features || That is a bowl.
@ How do you test a line between two points? | It must lie on or above the curve | It must lie below | It must be flat | It must touch the bottom || Then the curve is a bowl.

=== ma-markov | Tomorrow depends only on today: Markov chains | 6 | markov, transition, state, steady state, pagerank
> Write the chances to go from here to there into a table. Multiply again and again, and the start is forgotten.
& cycle: sun > rain > sun > the shares settle
~~~
import numpy as np
#            to: sun  rain
P = np.array([[0.8, 0.2],     # from sun
              [0.4, 0.6]])    # from rain
for start in ([1, 0], [0, 1]):
    s = np.array(start, float)
    for day in range(1, 11):
        s = s @ P
        if day in (1, 3, 10):
            print("start", start, " day", day, s.round(3))
~~~
% A frog on water lilies. Where it jumps next depends on where it sits, not on how it came there.
! Forgetting to check the rows. Each row must add up to 1, because the frog has to go somewhere.
? How did Google use this? || A bored surfer clicks on a random link again and again. The pages where he is most often are important. That is PageRank.
@ What does tomorrow depend on? | Only on today | On the whole past | On nothing | On the average of the last week || That is the whole idea.
@ After very many steps the start is? | Forgotten | Still most important | Doubled | Turned around || Both starts end at the same shares.
@ What must be true for each row? | It adds up to 1 | It is sorted | It begins with 0 | It is the same as the column || All ways out together are certain.

=== ma-condition | When small errors explode | 6 | condition number, stability, rounding, ill-conditioned
> Some problems turn a tiny change of the input into a large change of the answer. The condition number says how much worse it can get.
& vs: Condition 2 ; error 0.01 becomes at most 0.02 | Condition 10,000 ; the same error can become 100
~~~
import numpy as np

good = np.array([[2, 1], [1, 3.0]])
bad = np.array([[1, 1], [1, 1.0001]])
for name, A in (("good", good), ("bad", bad)):
    y = A @ np.array([1, 1])
    print(
        name,
        " condition",
        np.linalg.cond(A).round(1),
        " exact:",
        np.linalg.solve(A, y).round(3),
        " with a tiny error:",
        np.linalg.solve(A, y + [0, 0.0005]).round(3),
    )
~~~
% Finding the place where two streets cross. If they cross at a right angle, it is clear. If they run almost side by side, one step to the left moves the crossing by a mile.
! Blaming the model when the columns say almost the same. Two features, height in cm and in inches, make regression jump.
? What helps? || Remove a doubled column, bring all to the same scale, or add a little ridge. Ridge pushes the streets apart.
@ A large condition number means? | Small errors can grow a lot | The matrix is large | The answer is always wrong | The computer needs more memory for it || The answer hangs on the last digits.
@ Two features are nearly the same. The weights? | Jump around | Become zero | Are exact | Are both exactly half as large || The computer cannot decide who gets the credit.
@ What does ridge do here? | It makes the problem calmer | It removes all features | It makes the data larger | It changes the target || It adds a little to the diagonal.

=== ma-kl | How far apart are two beliefs? KL divergence | 6 | kl divergence, cross-entropy, distribution, relative entropy
> It counts the extra surprise when you believe q and the truth is p. 0 means: the same. It is not the same in both directions.
& flow: truth p > you believe q > extra surprise on average > KL
~~~
import numpy as np

def kl(p, q):
    p, q = np.array(p), np.array(q)
    m = p > 0
    return (p[m] * np.log2(p[m] / q[m])).sum()

truth = [0.7, 0.2, 0.1]
for name, q in (
    ("the same", truth),
    ("near", [0.6, 0.25, 0.15]),
    ("all alike", [1 / 3] * 3),
    ("wrong way", [0.1, 0.2, 0.7]),
):
    print(f"{name:10} {kl(truth, q):.3f} bits   other direction {kl(q, truth):.3f}")
~~~
% Packing for a journey by a wrong weather report. The extra weight you carry is the KL.
! Saying that something is impossible, q = 0, and then it happens. The surprise is endless. Never give a chance of exactly zero.
? What has it to do with training? || Cross-entropy is the surprise of the truth plus KL. The first part is fixed, so a smaller loss means a smaller KL: the model gets nearer to the truth.
@ KL is 0. What does it mean? | Both beliefs are the same | Both are wrong | There is no data | One of them is certain || No extra surprise.
@ Is KL(p, q) the same as KL(q, p)? | No, in general not | Yes, always | Only for large numbers | Yes, because the log is the same || It is no real distance.
@ Your model gives a chance of 0 and it happens. KL? | Endless | 0 | 1 | Negative || So always leave a little room.

=== ma-tensor | Shapes of tables: tensors and axes | 6 | tensor, axis, shape, broadcasting, einsum
> A tensor is a table with more than two directions. Give every axis a name, and most errors disappear.
& stack: number: () | vector: (features) | table: (rows, features) | pictures: (batch, height, width, colour)
~~~
import numpy as np

batch = np.random.default_rng(0).random(
    (8, 5, 16)
)  # sentences, words, numbers per word
print("average word of each sentence:", batch.mean(axis=1).shape)
print(
    "minus the average, by broadcasting:",
    (batch - batch.mean(axis=1, keepdims=True)).shape,
)
sim = np.einsum("bid,bjd->bij", batch, batch)
print("each word against each word:", sim.shape)
~~~
% A filing cabinet: drawer, folder, page, line.
! A wrong shape that does not complain. (3,) and (3, 1) together make a 3 by 3 table. Look at the shape after every step.
? How do you read einsum? || Letters that are missing on the right are summed. "bid,bjd->bij" multiplies along d and adds d up, for each sentence b and each pair of words.
@ mean(axis=1) of the shape (8, 5, 16) gives? | (8, 16) | (8, 5) | (5, 16) | (8, 1, 16) || The axis with 5 is gone.
@ In einsum "ij,jk->ik", what happens to j? | It is multiplied and added up | It stays | It is sorted | It is doubled || It is missing on the right. This is matrix multiplication.
@ Why name the axes? | You see at once what a sum means | It is quicker | NumPy wants it | It saves half of the memory || "Average over words" is clearer than axis=1.

=== ma-montecarlo | Throw darts instead of solving: Monte Carlo | 6 | monte carlo, simulation, integral, random, error
> If you cannot calculate it, try it many times and count. The error falls with the root of the number of tries.
& flow: throw a random point > inside or outside? > repeat > share of hits = answer
~~~
import numpy as np

rng = np.random.default_rng(0)
for n in (100, 10_000, 1_000_000):
    x, y = rng.random((2, n))
    hit = x**2 + y**2 < 1
    print(
        f"{n:9,} darts: pi is about {4 * hit.mean():.4f}, give or take {4 * hit.std() / n**0.5:.4f}"
    )
days = rng.integers(0, 365, (100_000, 23))
twins = [len(set(d)) < 23 for d in days[:20000]]
print("23 people, two with the same birthday:", np.mean(twins).round(2))
~~~
% You want to know how large a lake is on a map. Throw a handful of rice and count the grains in the water.
! Trusting one run without its error. Give the "give or take", and it is a result.
? How do you get one more digit? || With a hundred times more tries. That is slow, but it does not care how many dimensions the problem has, and there it beats all other ways.
@ You want ten times less error. How many tries? | 100 times more | 10 times more | 1000 times more | Twice as many || Root of 100 is 10.
@ What do you need to be able to do? | Try one case and look at the result | Solve the integral | Draw the curve | Know the answer roughly before || The rest is repeating.
@ When is it better than exact ways? | With many dimensions | With one dimension | Never | When the answer is a whole number || A grid would need too many points.

=== ma-pca | PCA from the ground up | 7 | pca, covariance, eigenvector, variance explained, projection
> Turn the axes until the first shows the largest spread, the second the largest that is left. Then keep only the first ones.
& flow: move to the centre > covariance > eigenvectors > turn > keep the first ones
~~~
import numpy as np

rng = np.random.default_rng(0)
size = rng.normal(0, 3, 300)
X = np.c_[
    size + rng.normal(0, 0.5, 300),
    0.8 * size + rng.normal(0, 0.5, 300),
    rng.normal(0, 0.4, 300),
]
Z = X - X.mean(axis=0)
val, vec = np.linalg.eigh(Z.T @ Z / (len(Z) - 1))
val, vec = val[::-1], vec[:, ::-1]
print("share of the spread:", (val / val.sum()).round(3))
one = Z @ vec[:, :1]
print(
    "3 numbers became",
    one.shape[1],
    " average error after going back:",
    np.abs(one @ vec[:, :1].T - Z).mean().round(2),
)
~~~
% A photo of a flat fish. From above you see everything, from the front only a line. PCA looks for the view from above.
! Forgetting to scale. Metres and grams in one table: the unit with the large numbers wins, not the important one.
? Why eigenvectors? || You look for the direction with the most spread, while its length stays 1. Setting the derivative to zero gives exactly the equation of eigenvectors, and the value is the spread.
@ What does the first component show? | The direction with the most spread | The first column | The mean | The column with the fewest gaps || All columns are mixed for it.
@ Why take the mean away first? | Spread is measured around the centre | To make it quicker | To remove outliers | Because eigenvectors must be positive || Else the first arrow points at the centre.
@ Two components hold 95 percent. What does it mean? | Little is lost if you keep only two | 95 percent of the rows are right | Two columns were removed | The model is 95 percent accurate || Five percent of the spread is gone.

=== ma-backprop | Backpropagation on one sheet of paper | 6 | backpropagation, chain rule, gradient, computation graph
> Go forward and write down each result. Go back and multiply the slopes. Each knot needs to know only its own little rule.
& flow: x, w > w·x > + b > sigmoid > error > and back again with slopes
~~~
import math
x, y = 2.0, 1.0
w, b = 0.5, -0.5
z = w * x + b
p = 1 / (1 + math.exp(-z))
loss = (p - y) ** 2
d_p = 2 * (p - y)              # back: how does the loss feel p?
d_z = d_p * p * (1 - p)        # through the sigmoid
d_w, d_b = d_z * x, d_z        # through w * x + b
print("loss", round(loss, 4), " slopes", round(d_w, 4), round(d_b, 4))
f = lambda w: (1 / (1 + math.exp(-(w * x + b))) - y) ** 2
print("checked by a tiny step:", round((f(w + 1e-6) - f(w - 1e-6)) / 2e-6, 4))
~~~
% A complaint in a firm. It goes back from desk to desk, and each one says: my share of it is so much.
! Not checking your own gradient. A tiny step to the left and to the right costs two lines and finds nearly every mistake.
? Why back and not forward? || There is one loss and millions of weights. Going back once gives all slopes. Going forward would need one run for each weight.
@ What does each knot need for going back? | Its own slope and what comes from behind | The whole network | All training data | The slopes of all other knots || That is why it scales.
@ Two ways lead from w to the loss. The slopes are? | Added | Multiplied | Averaged | Only the larger one counts || Every way adds its share.
@ p is nearly 1 or nearly 0. What happens to p·(1-p)? | It is almost 0, nothing is learned | It becomes 1 | It jumps | It becomes negative || The slope vanishes.

=== mz-orders | About how large? Orders of magnitude | 3 | estimation, powers of ten
> Before you calculate: is it tens, thousands or millions? This finds most mistakes.
& bars: seconds in a day 86400 | in a week 604800 | in a year 31536000
~~~
print(f"{365 * 24 * 3600:.1e} seconds a year")
~~~
How many piano tuners does a city need? Two million people, perhaps one piano for 100 people: 20,000 pianos. Each is tuned once a year. A tuner does 4 a day, so about 1,000 a year. That gives 20 tuners. Nobody knows the exact number, but 20 is right and 2,000 is wrong. Do the same with your results: if the program says that a user is online for 31 hours a day, no digit behind the point matters any more. Round each number to one digit, multiply, and compare the size.
% Seeing from afar whether it is a house or a mountain.
! Believing 14 digits on the screen although the size is nonsense.
? A handy number? || A year has about pi times ten million seconds.
@ 1,000 requests a second. How many a day? | About 86 million | About 1 million | About 3 billion | 86,000 || 1,000 x 86,400.
@ 5 million users, 20 clicks a day, 100 bytes each. How much per day? | About 10 GB | 10 MB | 10 TB | 1 GB || 100 million clicks times 100 bytes are 10 billion bytes.
=== mz-units | Units keep you honest | 3 | dimensional analysis, units
> Write the units along with the numbers. Kilometres divided by hours is speed. If dollars squared come out, something is wrong.
& flow: 120 km / 2 h > 60 km/h > x 3 h > 180 km
Treat units like letters. 120 km divided by 2 h is 60 km/h. Times 3 h the hours cancel out, and 180 km are left. If something strange comes out, such as "dollars times dollars", the formula is wrong. In data this helps with slopes: price = 50 + 3 x area. The price is in dollars and the area in square metres, so the 3 is dollars per square metre. If you change metres to feet, the 3 changes as well, although nothing in the world has changed. The variance has squared units, which is why one takes the root.
% Labels on jars: salt and sugar look alike.
! Adding things with different units.
? Where does it help in data work? || Slopes have units: dollars per square metre. Then one sees whether 3 is much.
@ Price = 50 + 3 x area. Which unit has the 3? | Dollars per square metre | Dollars | Square metres | None || So that dollars come out.
@ The spread of heights in cm: which unit has the variance? | cm squared | cm | none | metres || It is the mean of squared distances. The root brings back cm.
=== mz-logscale | Paper on which each step is times ten | 3 | log scale, reading charts
> On such an axis equal steps mean equal factors. Growth by a fixed percent becomes a straight line.
& plot: year; power of ten | users: 0,2 1,3 2,4 3,5 4,6
On normal paper the steps are 0, 10, 20, 30. On log paper they are 1, 10, 100, 1,000. Something that grows tenfold each year is a straight line there. The middle between 1 and 100 is 10, because it is ten times from 1 to 10 and ten times from 10 to 100. The middle between 10 and 100 is about 32, the root of 1,000. Two lines with the same slope grow by the same percentage, even if one stands far above the other. Look at the axis first: many charts in the news use it without saying so loudly.
% A staircase on which each step is ten times as high as the last.
! Reading half the way between 10 and 100 as 55. It is about 32.
? When do I use it? || When values reach from 5 to 5 million, or for growth.
@ On a log axis the line is straight. What does that mean? | It grows by the same factor | By the same amount | Not at all | By chance || Equal steps, equal factors.
@ What lies in the middle between 1 and 10,000 on a log axis? | 100 | 5,000 | 1,000 | 10 || The root of 10,000 is 100: twice a factor of 100.
=== mz-doubling | How long until it doubles? The rule of 72 | 3 | exponential growth, rule of 72
> 72 divided by the percent gives the time for doubling. 6 percent: 12 years.
& plot: year; amount | six percent: 0,100 12,200 24,400 36,800
~~~
import math

for p in (2, 6, 9):
    print(p, "%: rule", 72 / p, " exact", round(math.log(2) / math.log(1 + p / 100), 1))
~~~
Money grows by 6 percent a year. After 12 years it has doubled, after 24 it is four times as much, after 36 eight times. The exact time is ln(2) divided by ln(1.06), which is 11.9. The rule 72 / 6 = 12 is good enough for the head. It works because ln(2) is 0.693, and 72 can be divided well by many numbers. For small percentages 70 is a bit better. The same rule tells you when prices double: at 4 percent inflation after 18 years. Two doublings are times four, and ten are about times 1,000.
% A pond on which the lilies double each day: on the last but one day it is only half full.
! Continuing growth for ever. The pond ends somewhere.
? Does it work backwards? || Yes: 3 percent loss per month: half is gone after about 23 to 24 months.
@ 8 percent a year. Doubling time? | 9 years | 8 years | 12.5 years | 72 years || 72 / 8.
@ Something doubles every 2 years. How much is it after 20 years? | About 1,000 times | 20 times | 10 times | 40 times || Ten doublings are 1,024.
=== mz-meanskinds | Three kinds of average | 3 | arithmetic, geometric, harmonic mean
> Add up: normal mean. Factors: geometric. Speeds: harmonic. Taking the wrong one is a popular mistake.
& grid: for ; take | lengths ; normal | growth ; geometric | speeds, F1 ; harmonic
~~~
from statistics import mean, geometric_mean, harmonic_mean

print(
    mean((50, 100)),
    round(geometric_mean((1.5, 0.6)), 3),
    round(harmonic_mean((50, 100)), 1),
)
~~~
You drive 60 km there at 60 and back at 30. The way there takes 1 hour, the way back 2. 120 km in 3 hours are 40 per hour, not 45. This is the harmonic mean, because you spend more time at the slow speed. With growth you multiply: +50 percent and -40 percent is 1.5 times 0.6 = 0.9, so you have lost 10 percent, or about 5 percent per year. This is the geometric mean, 0.949. The F1 score is the harmonic mean of precision and recall: with 1.0 and 0.1 it is 0.18 and not 0.55. One bad value cannot hide.
% There at 100, back at 50: the way back takes longer, so it counts more.
! +50 percent and -40 percent: mean 5 percent plus? In truth you have lost.
? Why is F1 harmonic? || Because one bad value should pull it down.
@ +50 percent, then -40 percent. From 100 it becomes ... | 90 | 110 | 105 | 100 || 100, 150, 90.
@ Precision 1.0 and recall 0.5. What is F1? | 0.67 | 0.75 | 0.5 | 1.5 || 2 times 0.5 divided by 1.5.
=== mz-abs | Distance has no sign | 3 | absolute value, error
> 5 too much and 5 too little are both 5 off. Without the bars they would cancel out.
& bars: too much 5 | too little 5 | sum with sign 0
~~~
e = [5, -5, 3, -3]
print("mean", sum(e) / 4, " mean distance", sum(map(abs, e)) / 4)
~~~
The errors are 5, -5, 3 and -3. The normal mean is 0 and says "perfect". Without the signs it is 4, which is honest: usually you are 4 off. Both numbers are useful. The mean with signs shows whether you are always too high or too low (bias), and the mean distance shows how large the errors are. If you square them instead, you get 17, and the root is 4.1. Squares punish one large error much more: errors of 0, 0, 0 and 10 have a mean distance of 2.5 but a root of 5.
% Ten steps left or right: your feet have done ten.
! "On average our error is 0." An average of large mistakes.
? Bars or squares? || Squares punish large ones more. Bars are fair to all.
@ Errors +8 and -8. Mean distance? | 8 | 0 | 16 | 64 || (8 + 8) / 2.
@ The mean error with signs is +4, the mean distance is also 4. What does it tell you? | Every forecast is too high | They cancel out | All are perfect | Half are too low || If one were too low, the two numbers would differ.
=== mz-round | Rounding, and when not to | 3 | rounding, significant digits, accumulation
> Calculate with everything, round only at the end. And show no more digits than you know.
& vs: Rounded on the way ; 0.33 x 3 = 0.99 | At the end ; 1.00
~~~
print(
    round(2.5),
    round(3.5),
    " sum of rounded:",
    sum(round(x, 1) for x in (0.25, 0.35, 0.45)),
    " rounded sum:",
    round(0.25 + 0.35 + 0.45, 1),
)
~~~
The three values 0.25, 0.35 and 0.45 add up to 1.05. If you round first, you get 1.0, and if you round at the end, 1.1. So always calculate with all digits and round only for showing. Python rounds halves to the even neighbour: 2.5 becomes 2 and 3.5 becomes 4, so that the errors cancel in long columns. And how many digits do you show? 37 of 211 people are 17.5355 percent, but one person more would already make it 18.0. So "18 percent" is honest, and four digits pretend to know something.
% Cut the board after measuring everything, not after each step.
! Python rounds 2.5 to 2: to the even neighbour, so that it evens out.
? How many digits? || With 200 answers, no decimals in percent.
@ 37 of 211 people. What do you write? | 18 percent | 17.5355 percent | 17.535545 percent | 20.0000 percent || More is not known.
@ 4 of 7 people. What do you write? | 4 of 7, or 57 percent | 57.142857 percent | 57.14 percent | 0.5714285 || With so few people even 57 percent sounds too exact, so give the count.
=== mz-weighted | Not everybody counts the same: weights | 3 | weighted mean
> Multiply each value by its weight, add up, divide by the sum of the weights.
& bars: class A, 30 people, mark 80 | class B, 10 people, mark 60
~~~
v, w = (80, 60), (30, 10)
print("plain", sum(v) / 2, " weighted", sum(a * b for a, b in zip(v, w)) / sum(w))
~~~
Class A has 30 people with a mark of 80, class B 10 people with 60. The middle between 80 and 60 is 70, but that is not the mean of the pupils. Multiply: 30 times 80 is 2,400, 10 times 60 is 600, together 3,000. Divided by 40 people it is 75. The large class pulls the mean towards itself. A plain mean of means treats a class of 10 like one of 30. So whenever you average numbers that are averages themselves, ask how many stand behind each one. In NumPy: «np.average(v, weights=w)».
% A seesaw: the heavier child pulls the middle to itself.
! The average of averages. A shop with 3 customers counts as much as one with 3,000.
? Where is it hidden in networks? || Everywhere: attention is a weighted mean.
@ 10 people 5 stars, 90 people 3 stars. Mean? | 3.2 | 4 | 5 | 3 || (50 + 270) / 100.
@ 3 kg at 2 dollars and 1 kg at 6. What is the mean price per kilo? | 3 | 4 | 8 | 2 || 6 plus 6 dollars divided by 4 kg.
=== mz-inverse | Undoing: inverse functions | 3 | inverse, log and exp, encode decode
> Each step can be taken back: plus by minus, square by root, exp by log. In the opposite order.
& flow: x > x 2 > + 3 > y ; y > - 3 > / 2 > x
~~~
import math

f = lambda x: math.exp(2 * x + 3)
g = lambda y: (math.log(y) - 3) / 2
print(g(f(1.7)))
~~~
You put on socks, then shoes. Taking off goes the other way round: shoes, then socks. For y = 5x - 2 it is the same. First x is multiplied by 5, then 2 is taken away. Back: first add 2, then divide by 5. A model that learned the logarithm of prices needs exp at the end, and one that learned scaled values needs "times spread, plus mean". Not everything can be undone. After squaring, 9 can come from 3 or -3. After rounding or taking the maximum, the old value is gone for good.
% Socks, then shoes. Taking off: shoes, then socks.
! Undoing squares: -3 and 3 both give 9. The sign is gone.
? Where do I need it? || A model that learned log prices needs exp at the end.
@ y = 5x - 2. How do you get x? | (y + 2) / 5 | y / 5 + 2 | 5y - 2 | (y - 2) / 5 || First back the -2, then the times 5.
@ Data were scaled: minus 50, then divided by 10. How do you get back? | Times 10, then plus 50 | Plus 50, then times 10 | Divided by 10, then minus 50 | Times 50 || The last step is undone first.
=== mz-compose | Machines in a row: functions of functions | 3 | composition, pipelines, layers
> The output of one is the input of the next. A network is nothing else: f4(f3(f2(f1(x)))).
& flow: x > double > plus 1 > square > result
~~~
from functools import reduce
steps = [lambda x: 2 * x, lambda x: x + 1, lambda x: x ** 2]
print(reduce(lambda v, f: f(v), steps, 3), reduce(lambda v, f: f(v), steps[::-1], 3))
~~~
Three steps: double, plus 1, square. From 3 you get 6, 7, 49. In the opposite order: 9, 10, 20. So the order matters. A network is a long chain of such machines: multiply by a matrix, bend, multiply, bend. If you leave out the bends, two matrices one after the other are just one other matrix, and a hundred layers can do no more than one. When you learn, you go through the chain backwards, and the slopes of the single steps are multiplied. That is the chain rule. In scikit-learn, «Pipeline» is such a chain as well.
% First wash, then dry. The other way round is less good.
! Thinking that the order does not matter.
? Why do networks have bends in between? || Without them all straight steps would melt into one straight step.
@ Double, then plus 1, from 5. Result? | 11 | 12 | 10 | 6 || 10 + 1.
@ f doubles, g adds 3. What is g(f(4))? | 11 | 14 | 7 | 24 || First double to 8, then plus 3.
=== mz-sigmoid | Any number to a chance: the S curve | 3 | sigmoid, logit, squashing
> 1 / (1 + e to the minus x). Very negative becomes 0, very positive 1, zero becomes a half.
& plot: x; chance | s: -6,0 -4,0.02 -2,0.12 0,0.5 2,0.88 4,0.98 6,1
~~~
import math

s = lambda x: 1 / (1 + math.exp(-x))
print(
    [round(s(x), 3) for x in (-5, -1, 0, 1, 5)],
    " turned round:",
    round(math.log(0.88 / 0.12), 2),
)
~~~
A score can be any number, a chance must lie between 0 and 1. The S curve does that: 0 becomes 0.5, 1 becomes 0.73, 5 becomes 0.993 and -5 becomes 0.007. x and -x always add up to 1. In the middle it is steep: a small change of the score changes the chance a lot. Far outside it is flat, and the slope is nearly 0, so a network learns very slowly there. The way back is called logit: ln(0.88 / 0.12) is 1.99. Every logistic regression ends with this curve. For more than two classes one uses softmax.
% A dimmer that never goes quite off and never quite to full.
! Far outside it is flat. There a network learns nearly nothing.
? What is the way back called? || Logit: the log of p to 1 - p.
@ What does it give for 0? | 0.5 | 0 | 1 | Error || e to the 0 is 1.
@ s(2) is 0.88. What is s(-2)? | 0.12 | -0.88 | 0.88 | 0.5 || Both together are always 1.
=== mz-softmaxtemp | From points to shares: softmax | 3 | softmax, temperature
> e to each point, then divide by the sum. Dividing the points by a temperature first makes it bolder or shyer.
& bars: A 67 | B 24 | C 9
~~~
import numpy as np

z = np.array([2.0, 1, 0])
for T in (0.5, 1, 3):
    e = np.exp(z / T)
    print(T, (e / e.sum()).round(2))
~~~
The points are 2, 1 and 0. e to these numbers is 7.4, 2.7 and 1, together 11.1. Divided by the sum: 0.67, 0.24 and 0.09. If you divide the points by 0.5 first, the gaps double, and the first gets 0.87. With 3 the gaps shrink, and all come near a third. So temperature does not change the order, only how bold the choice is. Only the gaps count: 102, 101, 100 give the same shares. This helps with large numbers. Subtract the largest first, and e to the 1,000 never appears.
% Three pots under a tap: the largest gets most, but not all.
! Large points: e to the 1000 breaks. First take away the largest.
? Is only the distance important? || Yes. 2, 1, 0 gives the same as 102, 101, 100.
@ Temperature very high. What happens? | All become nearly equal | One gets everything | All zero | Nothing || The differences shrink.
@ Which one gets the largest share at temperature 100? | Still the same one, but only by a hair | The last one | A random one | None || The order stays, the shares are nearly equal.
=== mz-partial | One wheel at a time: partial derivatives | 3 | partial derivative
> Hold everything still except one. How does the result change? Do this for each.
& grid: f = x*x + 3*y at (2, 1) ; | along x ; 2x = 4 | along y ; 3
~~~
f = lambda x, y: x * x + 3 * y
h = 1e-6
print(round((f(2 + h, 1) - f(2, 1)) / h, 3), round((f(2, 1 + h) - f(2, 1)) / h, 3))
~~~
The function is x squared plus 3y, and you stand at (2, 1), where it is 7. Move x a tiny bit and hold y still: the value grows 4 times as fast as x, because the slope of x squared is 2x. Move only y: it grows 3 times as fast. So the two partial slopes are 4 and 3. Together they form the gradient (4, 3), an arrow that points where it climbs most. To get down, walk the other way. A network has such a number for each weight, and backpropagation finds all of them in one pass.
% A shower with two taps: turn only the warm one and feel.
! Turning both and then asking which one it was.
? How many are there in a large network? || One per weight: billions, all in one pass.
@ f = 5x + y*y at y = 3. Along y? | 6 | 3 | 5 | 9 || 2 times 3.
@ f = 2x + y squared at (1, 5). What is the gradient? | (2, 10) | (2, 5) | (1, 5) | (2, 25) || Along x always 2, along y 2 times 5.
=== mz-lrtoo | Steps too large: jumping over the valley | 3 | learning rate, divergence
> For a bowl with bend b, steps up to 2 / b are safe. Larger ones throw you up the other side.
& plot: step; place | small: 0,10 1,8 2,6.4 3,5.1 | right: 0,10 1,2 2,0.4 3,0.1 | too large: 0,10 1,-11 2,12.1 3,-13.3
~~~
for a in (.1, .4, 1.05):
    x = 10
    for _ in range(5): x -= a * 2 * x
    print(a, round(x, 2))
~~~
The bowl is x squared, and its slope at x is 2x. With step 0.1 you go from 10 to 8, then 6.4, and after five steps you are at 3.28: slow but safe. With 0.4 you are at the bottom after five steps. With 1.05 you jump from 10 to -11, then to 12.1, further out each time. The limit is 2 divided by the bend, and the bend is 2 here, so 1. With step 0.5 you land in the bottom at once. Real losses have thousands of directions, and the steepest one sets the limit. That is why a loss explodes suddenly.
% A swing: pushed too hard, it goes higher each time.
! Loss becomes "nan": mostly the step was too large.
? Why start with small steps at all? || At the beginning the ground is rough. Warm up, then larger, then small again.
@ The loss jumps higher and higher. What do you do? | Smaller steps | Larger steps | More data | Wait || You jump over the valley.
@ A bowl has the bend 10. Which step is still safe? | 0.1 | 1 | 0.5 | 2 || The limit is 2 / 10 = 0.2.
=== mz-saddle | Flat, but not at the bottom: saddles | 3 | saddle point, Hessian, high dimensions
> Down in one direction, up in the other. In many dimensions saddles are much more common than true valleys.
& plot: x; height | along x: -2,4 -1,1 0,0 1,1 2,4 | along y: -2,-4 -1,-1 0,0 1,-1 2,-4
~~~
import random
for n in (2, 5, 20): print(n, "directions, all upwards by chance:", f"{.5 ** n:.1e}")
~~~
Think of a mountain pass: along the path you stand at the highest point, across it at the lowest. The slope is 0, but it is no valley. For a true valley all directions must bend upwards. With two directions that happens by chance in 1 of 4 cases, with 20 in one of a million. A network has millions of directions, so places with slope 0 are nearly always saddles. That is good news, because there is always a way down. Training gets slow near a saddle, and the noise of small batches or momentum pushes you off it.
% A mountain pass: the lowest point between two peaks, the highest between two valleys.
! Slope zero means "done". Only the bend tells.
? How does one get away? || A little noise is enough. The random order of the data helps.
@ Slope zero, one direction bends up, one down. What is it? | A saddle | A valley | A peak | An error || A pass.
@ The loss stands still for a while and then falls again. What was it probably? | A flat place or a saddle | The end | A bug for sure | A peak || It took some time until a direction downwards was found.
=== mz-hessian | How strongly does it bend? The second derivative | 3 | Hessian, curvature
> Slope says where to go, bend says how far you may trust it. Long narrow valleys have very different bends.
& grid: f = x*x + 25*y*y ; | bend along x ; 2 | bend along y ; 50 | ratio ; 25
~~~
import numpy as np

H = np.array([[2, 0], [0, 50]])
e = np.linalg.eigvalsh(H)
print(e, " ratio", e.max() / e.min(), " largest safe step", 2 / e.max())
~~~
The valley is 25 times as steep across as along. Its bends are 2 and 50. The steep direction allows a step of at most 2 / 50 = 0.04. For the flat direction this is tiny, so you creep. With a larger step you bounce from wall to wall. This ratio, 25, is called the condition number, and it tells you how hard the training is. Scaling the columns often makes the valley rounder at once. That is one reason why it is recommended everywhere. Adam goes another way: it gives each direction its own step size.
% A half pipe: sideways steep, lengthways nearly flat.
! One step size for both directions. It zigzags.
? What does Adam do about it? || It gives each direction its own step size, guessed from past slopes.
@ Bends 2 and 200. Which one limits the step? | 200 | 2 | Both equally | None || The steepest direction flies out first.
@ Bends 1 and 100. What helps before you change the optimiser? | Scale the columns | A larger step | More layers | Fewer rows || Then the bends become more alike, and the valley gets rounder.
=== mz-norms | Different ways to measure length | 3 | L1, L2, max norm
> Straight as the crow flies, along the streets, or only the longest part. Each punishes something else.
& grid: (3, 4) ; length | crow ; 5 | streets ; 7 | longest ; 4
~~~
import numpy as np

v = np.array([3, 4])
print([float(np.linalg.norm(v, k)) for k in (2, 1, np.inf)])
~~~
You stand at (0, 0) and want to go to (3, 4). A bird flies 5. A taxi drives 3 + 4 = 7. If only the longest side counts, it is 4. All three are right, for different questions. In models the kind changes what is punished. The sum of squares (L2) dislikes large weights and shares the load. The sum of absolute values (L1) makes small ones exactly zero, so columns drop out. That is because its shape has corners on the axes. The largest value (max norm) asks: is any single one too large?
% Bird, taxi, and crane.
! Comparing numbers from different kinds.
? Why does the street kind make weights zero? || Its shape has corners on the axes, and the solution likes corners.
@ (6, 8) as the crow flies? | 10 | 14 | 8 | 48 || Root of 36 + 64.
@ Which norm makes a model throw out columns? | L1, the streets | L2, the crow | The longest | None || Its corners lie on the axes, where a weight is 0.
=== mz-cosdist | Same direction, other length: cosine | 3 | cosine similarity, normalisation
> Ask only for the angle. A long and a short text about cats point in the same direction.
& vs: Distance ; 3 pages and 1 page are far apart | Angle ; same topic, 0 degrees
~~~
import numpy as np

a, b, c = np.array([1, 2]), np.array([10, 20]), np.array([2, 1])
cos = lambda u, v: round(float(u @ v / np.linalg.norm(u) / np.linalg.norm(v)), 3)
print(cos(a, b), cos(a, c), " distance a b:", round(float(np.linalg.norm(a - b)), 1))
~~~
One text has "cat" once and "milk" twice, another ten times as much of both. Their distance is 20.1, although the topic is the same. The angle is 0, and the cosine is 1.0. A third text has "cat" twice and "milk" once, and the cosine is 0.8. So the angle ignores length. If you divide every vector by its length first, a simple dot product gives the cosine, and that is quick. If the length means something, for example how much somebody buys, you must not throw it away.
% Two hikers walk north: one a mile, the other ten.
! Using it when length matters, such as "how much do they buy?".
? What if all have length 1? || Then angle, distance and dot product give the same order.
@ (1, 0) and (0, 5). Cosine? | 0 | 1 | 5 | -1 || A right angle.
@ Two vectors point in opposite directions. What is the cosine? | -1 | 0 | 1 | -100 || 1 is the same direction, 0 a right angle, -1 opposite.
=== mz-highdim | In a thousand dimensions everything is far | 3 | curse of dimensionality, concentration
> With many dimensions, nearest and farthest are nearly the same distance. "Near" loses its meaning.
& bars: 2 dimensions 42 | 10 dimensions 6 | 1000 dimensions 1.1
~~~
import numpy as np

rng = np.random.default_rng(0)
for d in (2, 10, 1000):
    x = np.linalg.norm(rng.random((500, d)) - rng.random(d), axis=1)
    print(d, "far / near:", round(x.max() / x.min(), 1))
~~~
500 random points in a square: the farthest is 42 times as far as the nearest. In 10 dimensions it is only 6 times, in 1,000 dimensions 1.1 times. Everybody is almost equally far away. Each distance adds up a thousand small differences, and such sums hardly vary. Space also gets empty: if you cut each side into 10 parts, 2 dimensions have 100 boxes and 6 have a million. Your 10,000 rows fill hardly any of them. Real data are kinder, because their columns depend on each other. So reduce first, and measure distances then.
% In a street you have two neighbours, in a city block of a thousand directions nobody is next door.
! Nearest neighbours with 500 raw columns.
? Why do embeddings work nevertheless? || Their points do not fill the space. They lie on a thin sheet in it.
@ What helps against it? | Fewer, better dimensions | More columns | Other units | Rounding || Then near means near again.
@ How many boxes are there with 10 parts per side in 4 dimensions? | 10,000 | 40 | 400 | 1,000 || 10 times 10 times 10 times 10.
=== mz-orthog | Two directions that do not disturb | 3 | orthogonality, independence
> At a right angle, one can be changed without touching the other. That makes calculating easy.
& venn: north | east
~~~
import numpy as np

q, r = np.linalg.qr(np.array([[2.0, 1], [1, 3]]))
print(q.round(2))
print((q.T @ q).round(6) + 0)
~~~
North and east do not disturb each other: you can go 5 km east without changing how far north you are. Two vectors are at a right angle if their dot product is 0: (2, 1) and (-1, 2) give -2 + 2 = 0. QR turns two crooked directions into two straight ones of length 1. The test shows it: Q turned over times Q is the identity. Calculating becomes easy, since turning over replaces the inverse. In statistics, "no correlation" is such a right angle after subtracting the means. But a curve can still connect both.
% Volume and channel of a radio: two knobs, no mixing.
! Uncorrelated is not the same as independent. A circle has no correlation.
? Where does one want it? || In PCA, in good test plans, and at the start of network weights.
@ Dot product 0. What does it mean? | Right angle | Same direction | Same length | Parallel || They share nothing.
@ Q has columns at right angles with length 1. What is the inverse of Q? | Q turned over | 1 divided by Q | -Q | Q times 2 || That is why such matrices are so pleasant to work with.
=== mz-lsq | Too many equations: the best compromise | 3 | least squares, normal equations
> Ten points, one line. No line hits all. Take the one with the smallest sum of squared gaps.
& plot: x; y | points: 1,2.1 2,2.9 3,4.2 4,4.8 5,6.1 | line: 1,2.04 5,6
~~~
import numpy as np

x = np.arange(1, 6)
y = np.array([2.1, 2.9, 4.2, 4.8, 6.1])
A = np.c_[np.ones(5), x]
print(
    np.linalg.lstsq(A, y, rcond=None)[0].round(2),
    np.linalg.solve(A.T @ A, A.T @ y).round(2),
)
~~~
Five points lie nearly on a line, but no line hits all of them. Each has a gap. If you add the gaps, plus and minus cancel, so you square them. The best line is 1.05 + 0.99 x. Both ways in the code give the same result: the ready function and the formula with A turned over times A. Picture it like this: the points are a place above a table, and all possible lines are the table. The nearest place on the table is straight below, at a right angle. For one constant the answer is simply the mean: for 1 and 3 it is 2.
% Five friends want five restaurants. Take the one nobody is very angry about.
! One point far away pulls the whole line. Look at the picture.
? Why squares? || They have one clear bottom, and the way there is a simple formula.
@ What is left over at the best line? | Gaps at a right angle to the columns | Nothing | Only plus gaps | Only one gap || The nearest point is straight below.
@ Which single number has the smallest sum of squared gaps to 2, 4 and 9? | 5, the mean | 4, the middle | 2 | 9 || For absolute gaps it would be the middle value.
=== mz-ridge | A leash for the numbers: ridge | 3 | regularisation, ridge, shrinkage
> Add a price for large weights. They become smaller and calmer, and with twins in the columns nothing explodes.
& plot: price; weight | weight 1: 0,-3 1,1.5 5,1.4 10,1.3 | weight 2: 0,6 1,1.5 5,1.4 10,1.3
~~~
import numpy as np

rng = np.random.default_rng(1)
a = rng.normal(0, 1, 40)
X = np.c_[a, a + rng.normal(0, 0.003, 40)]
y = 3 * a + rng.normal(0, 1, 40)
for l in (0, 1, 10):
    print(l, np.linalg.solve(X.T @ X + l * np.eye(2), X.T @ y).round(2))
~~~
Two columns say nearly the same. The true answer is 3 times that thing. Without a price the weights are -5.11 and 8.10. Together they are 3, but each alone is nonsense, and with other rows they would be quite different. With a price of 1 for squared weights, the computer looks for a calmer way and finds 1.47 and 1.48. With 10 they shrink to 1.31, now a little too small. So the price is a trade: a bit of error on purpose, much less wobbling. Choose it by cross-validation, and scale the columns first, or the price hits them unequally.
% Two people pull a cart in opposite directions with all their might. The leash calms them.
! Forgetting to bring columns to the same scale first.
? What does the price cost? || A little accuracy on known rows, for more on new ones.
@ Two nearly equal columns, weights +40 and -37. What helps? | A price for large weights | A third such column | More digits | Nothing || They share the work.
@ The price is set to a million. What does the model predict? | Nearly the mean for everybody | Perfect values | Random numbers | Only zeros and ones || All weights are close to 0, and only the constant is left.
=== mz-lagr | The best within a budget: Lagrange | 3 | constrained optimisation, multipliers
> At the best point, one more dollar brings the same everywhere. That common gain is the multiplier.
& flow: more A? more B? > if one brings more, move money there > until both bring the same
~~~
import math

best = max(range(1, 100), key=lambda a: 3 * math.sqrt(a) + 4 * math.sqrt(100 - a))
print(
    "A:",
    best,
    " gain per dollar:",
    round(3 / 2 / math.sqrt(best), 3),
    round(4 / 2 / math.sqrt(100 - best), 3),
)
~~~
You have 100 dollars for two adverts. A brings 3 times the root of the money, B 4 times. The first dollars bring a lot, later ones less. The best split is 36 to 64. Check: at that point one more dollar brings 0.25 in A and 0.25 in B. If A brought more, you would move money there, and this goes on until both are equal. This common number is the multiplier. It also has a meaning: with 101 dollars you would get about 0.25 more. So it says what a larger budget is worth. Economists call it the shadow price.
% Two gardens, one watering can: water until the last drop helps both the same.
! Giving everything to the winner. Its gain shrinks as well.
? What does the multiplier say? || How much a budget of one dollar more would be worth.
@ A brings 5 per extra dollar, B brings 2. What do you do? | Shift money to A | To B | Nothing | Halve both || Until both are equal.
@ The multiplier is 0.8 per dollar. Is it worth borrowing a dollar for 1.05? | No, it brings only 0.80 | Yes | Always | Only for A || One more dollar brings less than it costs.
=== mz-integral2 | How much in total? The area | 3 | integral, cumulative, density
> Speed over time gives the way, density over a range gives the chance. Cut into strips, add up.
& plot: hour; km per hour | speed: 0,0 1,60 2,60 3,0
~~~
import numpy as np

t = np.linspace(0, 3, 301)
v = np.interp(t, (0, 1, 2, 3), (0, 60, 60, 0))
print("way:", round(float(np.sum((v[1:] + v[:-1]) / 2 * np.diff(t))), 1), "km")
~~~
The car speeds up for one hour to 60, drives one hour at 60, and brakes for one hour. How far did it go? The area under the curve: a triangle of 30, a rectangle of 60, a triangle of 30, together 120 km. The computer cuts the area into 300 narrow strips and adds them up. With a density it is the same: the height at one point is no chance, only the area between two points is. That is why a density may even be larger than 1. AUC, the area under the ROC curve, is calculated in such strips too.
% A water meter adds up what flows.
! Reading the height of a density as a chance. Only areas are chances.
? Is AUC the same thing? || Yes, area under a curve. In strips, like here.
@ 30 km/h for 2 hours. Area? | 60 km | 15 | 32 | 900 || Height times width.
@ Speed rises evenly from 0 to 40 in 2 hours. How far? | 40 km | 80 km | 20 km | 10 km || A triangle: half of 2 times 40.
=== mz-random-walk | Drunk, but with a rule: random walk | 3 | random walk, square root of time
> Each step left or right by chance. After n steps you are about root of n away, not n.
& plot: steps; distance | typical: 0,0 25,5 100,10 400,20
~~~
import numpy as np
s = np.random.default_rng(0).choice([-1, 1], (5000, 400)).cumsum(1)
for n in (25, 100, 400): print(n, round(float(s[:, n - 1].std()), 1))
~~~
A drunk person takes 100 steps, each left or right by chance. How far is he from the lamp? Not 100, and not 0 either, but about 10, the root of 100. After 400 steps it is 20. Left and right cancel, but not completely. Pictures of such walks have hills, valleys and "trends", although nothing is behind them. So be careful with share prices. The same root sits in the error of a mean: four times as many people, half the error. And it tells you how far a value may drift in a night without any reason.
% Four times as long on the way, only twice as far.
! Seeing trends in it. Pure chance looks amazingly like a share price.
? Where does the root appear again? || In the error of an average: four times the data, half the error.
@ After 900 steps, typical distance? | 30 | 900 | 9 | 450 || Root of 900.
@ How many steps for a typical distance of 50? | 2,500 | 50 | 100 | 250 || 50 squared.
=== mz-poisson | How many calls in an hour? Poisson | 3 | Poisson, counts, rare events
> Rare things that do not know of each other: calls, faults, goals. One number, the mean, is enough.
& bars: 0 5 | 1 15 | 2 22 | 3 22 | 4 17 | 5 10 | 6 5
~~~
from math import exp, factorial

p = lambda k, m=3: m**k * exp(-m) / factorial(k)
print(
    [round(p(k), 2) for k in range(7)],
    " more than 6:",
    round(1 - sum(map(p, range(7))), 3),
)
~~~
A help desk gets 3 calls an hour on average. How often does an hour have no call? In e to the minus 3, about 5 percent. Two or three calls are most common, 22 percent each. More than six come in only 3.4 percent of the hours, so about once in 30. With that you plan: can two people handle six calls? The formula needs only the mean. Check it: count the calls of 100 hours. If the variance is much larger than the mean, for example 9 instead of 3, the calls come in groups, and Poisson is too optimistic.
% Raindrops on a tile.
! Using it when things come in groups, such as buses.
? How do I check? || Mean and variance must be about the same.
@ Mean 3 per hour. Chance for none? | 5 percent | 0 | 33 percent | 3 percent || e to the minus 3.
@ The mean is 4, but the variance of your counts is 20. What does it mean? | The events come in groups | All is well | The mean is wrong | There are too few hours || Then use a negative binomial.
=== mz-expwait | How long until the next? Waiting times | 3 | exponential distribution, memoryless
> If calls come by chance, the waiting time has many short and few long ones. And it forgets: having waited does not help.
& plot: minutes; chance still waiting | rest: 0,1 10,0.61 20,0.37 40,0.14 60,0.05
~~~
import numpy as np

w = np.random.default_rng(0).exponential(20, 200_000)
print(
    "over 20:",
    round((w > 20).mean(), 3),
    " already 30 waited, 20 more:",
    round((w[w > 30] > 50).mean(), 3),
)
~~~
On average a call comes every 20 minutes. Many gaps are short, a few are very long. You wait longer than 20 minutes in 37 percent of cases, which is 1 divided by e. The strange thing: if you have already waited 30 minutes, the chance for another 20 is still 37 percent. The call does not know that you are waiting. This fits things that happen by chance, such as calls or radioactive decay. It does not fit tyres, lamps or people, because they get old. There a Weibull curve is better.
% A taxi in the rain that never says when it comes.
! "It is overdue now." It knows nothing of you.
? When is it wrong? || For things that wear out. An old tyre does remember.
@ You have waited 30 minutes in vain. The chance for the next 20? | The same as at the start | Larger | Smaller | Certain || No memory.
@ The mean is 10 minutes. How large is the chance to wait longer than 20? | About 14 percent | 37 percent | 50 percent | 0 || e to the minus 2.
=== mz-lln | Why the casino always wins: large numbers | 3 | law of large numbers
> The average comes closer to the true value with each throw. The single throw remains wild.
& plot: throws as power of ten; mean | mean: 1,2.9 2,3.46 3,3.45 4,3.49
~~~
import numpy as np

x = np.random.default_rng(3).integers(1, 7, 10_000)
print([round(float(x[:n].mean()), 2) for n in (10, 100, 1000, 10_000)])
~~~
The true mean of a die is 3.5. After 10 throws the code has 2.9, after 100 it has 3.46, after 10,000 it has 3.49. The mean becomes calm, the single throw does not. The casino lives from that: in one evening you can win, but over a million games its small advantage is certain. Note what does not shrink: the difference in counts. With 10,000 coin throws, being 50 heads too many is quite normal. As a share it is only half a percent. The wheel never pays anything back. Early luck is just drowned by all that follows.
% One guest may win. A thousand guests lose.
! "After five reds black must come." The wheel has no memory.
? Does the difference in numbers also shrink? || No, only the share. 5,050 heads of 10,000 is 50 too many, but only half a percent.
@ What becomes calm with many throws? | The average | The next throw | The largest value | Nothing || Only the share settles.
@ A coin showed 60 heads in 100 throws. What share do you expect after 10,000 more fair throws? | About 50.1 percent | 60 percent | Exactly 50 | 40 percent || 60 plus 5,000 of 10,100.
=== mz-jensen | The average of the squares is not the square of the average | 3 | Jensen, nonlinearity
> With a bent function you may not swap "average" and "apply". A cup half in the freezer and half on the stove is not lukewarm.
& vs: Mean first ; (2 + 10) / 2 = 6, squared 36 | Square first ; (4 + 100) / 2 = 52
~~~
import numpy as np

lg = np.array([2.0, 3, 6])
print(
    "exp of mean:",
    round(float(np.exp(lg.mean())), 1),
    " mean of exp:",
    round(float(np.exp(lg).mean()), 1),
)
~~~
The numbers 2 and 10 have the mean 6, and 6 squared is 36. If you square first, you get 4 and 100, with a mean of 52. For a curve that bends upwards, "apply first, then average" is always larger. For the root, which bends the other way, it is smaller: 5 against 7.1. This matters when a model predicts the logarithm of a price. exp of the mean gives 39.1 here, the true mean is 143.6. So exp gives you a typical price (near the median). If you need the mean, for a total sum, you must correct it.
% Head in the oven, feet in the ice: on average pleasant.
! Averaging log prices, going back with exp and calling it the mean price. It is lower.
? When may I swap? || Only with straight functions: times and plus.
@ Squares of 1 and 3, averaged? | 5 | 4 | 2 | 9 || (1 + 9) / 2.
@ Your model predicts log prices. You add up exp of all predictions for the total. What is wrong? | The total is too low | The total is too high | Nothing | It is exact || exp of a mean lies below the mean of exp.
=== mz-odds | Chance, odds and factors | 3 | odds, odds ratio, Bayes factor
> 75 percent is 3 to 1. In odds Bayes is one multiplication: old odds times factor.
& flow: 1 to 99 > positive test, factor 20 > 20 to 99 > 17 percent
~~~
odds = 1 / 99 * 20
print(
    round(odds / (1 + odds), 3), " second test:", round(odds * 20 / (1 + odds * 20), 3)
)
~~~
1 of 100 people is ill, so the odds are 1 to 99. The test is 20 times as often positive for ill people. Multiply: 20 to 99. As a chance that is 20 of 119, 17 percent. A second independent positive test makes it 400 to 99, 80 percent. No long formula is needed. In logistic regression each weight is such a factor: a weight of 0.7 multiplies the odds by e to the 0.7, about 2. But "twice the odds" is only "twice the chance" for rare things: from 50 percent it goes to 67 and not to 100.
% A bet: 3 to 1.
! "Odds twice as high" is not "chance twice as high".
? Where do I meet them? || In logistic regression: e to the weight is a factor for the odds.
@ Chance 80 percent. Odds? | 4 to 1 | 8 to 1 | 80 to 1 | 1 to 4 || 80 to 20.
@ Odds 1 to 4, a clue with factor 4. What chance is that now? | 50 percent | 80 percent | 20 percent | 100 percent || 4 to 4 is 1 to 1.
=== mz-entropyq | How many yes-or-no questions? Entropy | 3 | entropy, bits, twenty questions
> 8 equal things: 3 questions. If one is much more likely, you need fewer on average, because you ask for it first.
& tree: 8 things > 4 ; 8 things > 4 others
~~~
from math import log2
H = lambda p: -sum(x * log2(x) for x in p if x)
print(H([1 / 8] * 8), round(H([.9, .05, .05]), 2), H([.5, .5]))
~~~
Somebody thinks of one of 8 animals. "Is it in the first half?" leaves 4, then 2, then 1: three questions. That is an entropy of 3 bits. If it is a cat in 90 percent of cases, you ask first "Is it the cat?" and are mostly done, so 0.57 bits on average. The more certain something is, the less you have to ask. A decision tree uses this: it looks for the question after which the groups are as pure as possible. A zip file uses it too: frequent letters get short codes. A coin with two heads has 0 bits, since there is nothing to ask.
% "Is it an animal?" A good question halves the world.
! Asking for the rare first.
? What does it have to do with learning? || A tree looks for the question that takes away most doubt.
@ 16 equally likely cards. How many questions? | 4 | 16 | 8 | 2 || Halve four times.
@ One of 32 equally likely cards. How many questions? | 5 | 32 | 16 | 6 || 32, 16, 8, 4, 2, 1.
=== mz-crossent | The price for being wrong and sure | 3 | cross-entropy, log loss
> The price is minus log of the chance you gave to the truth. 0.9 costs little, 0.01 very much.
& plot: chance given to the truth; price | price: 0.05,3 0.2,1.6 0.5,0.7 0.8,0.22 1,0
~~~
from math import log
for p in (.99, .5, .01): print(p, round(-log(p), 2))
~~~
You say "90 percent rain", and it rains: the price is -ln(0.9), 0.11. You say 1 percent, and it rains: 4.61. So being wrong is not so bad, but being wrong and sure is. That is exactly how a classifier is trained: the price is only about the chance that you gave to the true class. The best strategy is honesty. If you believe 70 percent, you pay least on average by saying 70, not by saying 100. Programs never say exactly 0 or 1, because the logarithm of 0 is minus infinity, and one such case would ruin the whole mean.
% A bet in which you lose more the louder you were.
! Saying exactly 0. If it happens, the price is endless.
? What is the best strategy? || To say what you really believe. That is why it is a fair price.
@ Which costs most? | 0.02 for the truth | 0.5 | 0.9 | 0.99 || Minus log of 0.02 is 3.9.
@ You gave the true class 0.25. What is the price? | About 1.39 | 0.25 | 0.75 | 4 || -ln(0.25).
=== mz-matrixshape | Do the shapes fit? (a, b) times (b, c) | 3 | matrix shapes, broadcasting
> The inner numbers must be the same and disappear. The outer ones remain.
& flow: (32, 10) x (10, 4) > inner: 10 and 10, fits > (32, 4)
~~~
import numpy as np

X, W, b = np.ones((32, 10)), np.ones((10, 4)), np.ones(4)
print((X @ W + b).shape, (X[:, None, :] * np.ones((5, 1))).shape)
~~~
Write the shapes under each other: (32, 10) times (10, 4). The inner numbers, 10 and 10, are the same, so it works, and they disappear. (32, 4) is left: 32 examples with 4 results each. Adding b with shape (4,) works because NumPy copies it for each row. This helpfulness has a trap: (n,) minus (n, 1) makes a table of n x n without an error, and your mean error is nonsense. So print the shapes, or write «assert y.shape == p.shape» before you calculate a loss.
% Domino: only equal ends may touch.
! (n,) and (n, 1) together: suddenly you have an n x n table.
? What do I do with errors? || Write the shapes under the formula. Nine of ten mistakes show at once.
@ (3, 5) times (5, 2) gives ... | (3, 2) | (5, 5) | (2, 3) | Error || 5 and 5 go away.
@ y has shape (100,), p has (100, 1). What shape has y - p? | (100, 100) | (100,) | (1,) | An error || NumPy stretches both to a table.
=== mz-linmap | What does a matrix do to a cat picture? | 3 | linear transformation, columns
> Its columns say where the two arrows "one right" and "one up" go. All other points follow.
& grid: matrix ; does | 2 0 / 0 1 ; twice as wide | 0 -1 / 1 0 ; turn by 90 | 1 1 / 0 1 ; lean over
~~~
import numpy as np

P = np.array([[1, 0], [0, 1], [2, 1]]).T
for n, M in {"turn": [[0, -1], [1, 0]], "lean": [[1, 1], [0, 1]]}.items():
    print(n, (np.array(M) @ P).T.tolist())
~~~
Look at the columns. The first says where the arrow (1, 0) goes, the second where (0, 1) goes. For the matrix 0 -1 / 1 0, the first column is (0, 1): right becomes up. The second is (-1, 0): up becomes left. So it is a turn by 90 degrees. The point (2, 1) goes 2 times along the first and 1 time along the second new arrow, so to (-1, 2). All straight lines stay straight, and the zero point stays where it is. To move a picture, you add a vector or use the trick with a third row. A layer of a network does the same in 500 dimensions.
% Pull at two corners of a rubber cloth, and the pattern goes along.
! Moving is not among them. The zero point always stays.
? How do I move nevertheless? || Add a vector, or use a third row of ones.
@ Where does the first column point? | To the new place of "one right" | To the middle | Nowhere | Upwards always || That is its meaning.
@ A matrix has the columns (3, 0) and (0, 1). What does it do? | Stretches three times in width | Turns by 90 degrees | Moves by 3 | Nothing || Right becomes three times as long, up stays.
=== mz-trace-cov | A cloud of points in four numbers: covariance | 3 | covariance matrix
> On the diagonal: how wide in each direction. Beside it: do they go together?
& grid: ; height ; weight | height ; 77 ; 74 | weight ; 74 ; 156
~~~
import numpy as np

rng = np.random.default_rng(0)
h = rng.normal(170, 9, 1000)
w = 0.9 * h - 90 + rng.normal(0, 9, 1000)
C = np.cov(h, w)
print(C.round())
print("correlation", round(C[0, 1] / (C[0, 0] * C[1, 1]) ** 0.5, 2))
~~~
Two columns, height and weight. The table has 77 and 156 on the diagonal: how far heights and weights are spread, in squared units. Beside it stands 74: they go together. This number depends on the units, so one divides by both spreads: 74 divided by the root of 77 times 156 is 0.68, the correlation. If weight were in grams, the 74 would become 74,000, and the correlation would stay. The picture is a tilted cigar. PCA finds its long axis from exactly this table. A 0 beside the diagonal only means "no straight link".
% A cigar: length, width and tilt.
! It only sees straight things. A circle gives 0 beside the diagonal.
? What does PCA do with it? || It looks for the longest axis of the cigar.
@ Beside the diagonal stands 0. What does it mean? | No straight connection | No connection at all | Equal width | Mistake || A bent one may still be there.
@ Variances 4 and 25, covariance 5. What is the correlation? | 0.5 | 5 | 0.05 | 1 || 5 divided by 2 times 5.
=== mz-fourier2 | Which tones are in the chord? | 3 | Fourier transform, frequency
> Any curve is a mixture of waves. The transform says how loud each wave is.
& bars: 3 a second 100 | 7 a second 50 | all others 0
~~~
import numpy as np

t = np.arange(100) / 100
y = np.sin(2 * np.pi * 3 * t) + 0.5 * np.sin(2 * np.pi * 7 * t)
a = abs(np.fft.rfft(y)) / 50
print({int(k): round(float(a[k]), 2) for k in np.where(a > 0.1)[0]})
~~~
The curve is made of two waves: 3 per second with strength 1, and 7 per second with strength 0.5. You only see the wiggly sum. The transform finds both again and their strengths. It works by comparing the curve with a pure wave of 1, 2, 3 ... per second: where they swing together, the product adds up, elsewhere it cancels. Measuring too rarely is dangerous. If you measure 10 times a second, a wave of 9 looks like one of 1. In a film, wheels seem to turn backwards for the same reason.
% A prism takes white light apart into colours.
! Too few measurements a second. Then a quick wave looks slow, like wheels in a film.
? How often must I measure? || More than twice per wave of the quickest one.
@ The quickest wave has 50 a second. Measure at least ... | more than 100 times | 50 times | 25 times | 10 times || Twice per wave.
@ You have one value per day for two years. Can you see a rhythm within a day? | No, the shortest visible one is two days | Yes | Only in summer | Only at night || You need more than two values per wave.
=== mz-conv1 | A sliding window with weights | 3 | convolution, moving average, kernel
> Lay a small row of weights on the numbers, multiply, add up, go one further.
& cells: 1 *2* *4* *6* 3 | . x1 x2 x1 . | 2 + 8 + 6 = 16
~~~
import numpy as np

print(
    np.convolve([1, 2, 4, 6, 3], [1, 2, 1], "valid") / 4,
    np.convolve([0, 0, 1, 1, 1, 0], [1, -1], "valid"),
)
~~~
Take the numbers 1, 2, 4, 6, 3 and the weights 1, 2, 1. Lay the weights on the first three: 1 + 4 + 4 = 9, divided by 4 is 2.25. Go one further: 2 + 8 + 6 = 16, that is 4. This stamp smooths. Another stamp, 1 and -1, compares neighbours: it gives 1 where a step goes up and -1 where it goes down, so it finds edges. A network does not get told the stamps, it learns them. For pictures the stamp is a small square. 5 numbers with a stamp of 3 give 3 results, because the ends have no neighbours.
% A rubber stamp that rolls along a strip.
! At the ends there is a neighbour missing. Decide: shorter result or filled edge.
? What does a network do with it? || It learns the weights of the stamp by itself.
@ 5 numbers, window of 3, no filled edge. How many results? | 3 | 5 | 7 | 2 || 5 - 3 + 1.
@ 10 numbers, stamp of 4, no filled edge. How many results? | 7 | 6 | 10 | 40 || 10 - 4 + 1.
=== mz-graphsm | Friends in a table: matrices for networks | 3 | adjacency matrix, paths, PageRank
> 1 if two are connected. The matrix times itself counts ways of two steps.
& grid: ; A ; B ; C | A ; 0 ; 1 ; 0 | B ; 1 ; 0 ; 1 | C ; 0 ; 1 ; 0
~~~
import numpy as np

A = np.array([[0, 1, 0], [1, 0, 1], [0, 1, 0]])
print(A @ A)
print("friends each:", A.sum(1))
~~~
A knows B, and B knows C. In the table a 1 stands for "knows". The table times itself counts ways of two steps. At (A, C) stands a 1: there is one way, through B. On the diagonal stands how many friends each one has, because going there and back is also two steps. The third power counts ways of three steps. For large networks nearly everything is 0, so one saves only the ones (sparse). PageRank lets a walker go along such lines for ever and counts where he is most often. Graph networks also multiply by this table to mix the neighbours.
% "The friend of my friend": two steps.
! Forgetting that the way there and back also counts as two steps.
? What about PageRank? || Go along by chance for a long time and count where you mostly are.
@ A squared has a 2 at place (A, C). What does it say? | Two ways of two steps | Two friends | Distance 2 km | Nothing || It counts ways.
@ What does 0 at (A, C) in A squared mean? | A and C have no common friend | They are friends | They are the same | A mistake || There is no way of two steps between them.
=== mz-recur | Knowing the next from the last: sequences | 3 | recurrence, compound interest, decay
> Next = last times something plus something. From this small rule whole curves are born.
& flow: 100 > x 0.9 + 20 > 110 > 119 > ... > 200
~~~
x = 100
for i in range(60): x = .9 * x + 20
print(round(x, 1), " end point:", 20 / (1 - .9))
~~~
Each month 10 percent of your members leave and 20 new ones come. So next = 0.9 times last + 20. Starting with 100 you get 110, 119, 127 and so on, and after 60 months 199.8. Where does it stop? Where as many come as go: 10 percent of x is 20, so x is 200. In general: the plus divided by 1 minus the factor. If the factor is 1 or larger, it never comes to rest. From 0.8 and 30 you get 150. The start does not matter in the end, only how long it takes.
% A bathtub: a tenth runs out, a bucket comes in.
! Calculating rounded steps. After 60 steps it shows.
? Where does it come to rest? || Where next equals last: 20 / (1 - 0.9) = 200.
@ Next = 0.5 x last + 10. Where does it rest? | 20 | 10 | 5 | Nowhere || 20 x 0.5 + 10 = 20.
@ 5 percent leave each month, 50 come. Where does it level off? | 1,000 | 250 | 50 | 100 || 50 divided by 0.05.
=== mz-combsmart | How many passwords are there? | 3 | counting, product rule, brute force
> Places multiply. 8 small letters: 26 to the 8. One more place helps more than one odd sign.
& bars: 8 small letters 38 | 8 of all signs 52 | 14 small letters 66
~~~
from math import log2

for n, k in ((26, 8), (94, 8), (26, 14)):
    print(n, k, f"{n ** k:.1e}", round(log2(n**k)), "bits")
~~~
Eight small letters: 26 possibilities at each place, so 26 times itself eight times, about 209 billion. That sounds a lot, but a quick computer tries it in minutes. With all 94 signs it is 6 times 10 to the 15. With 14 small letters it is 10,000 times more again. So length beats odd signs: four random words are better than "P@ss1!". In bits: 38, 52 and 66, and each bit doubles the work. For tuning a model the same law is bad news: 5 settings with 6 values each are 7,776 trainings.
% A lock with more wheels beats a lock with prettier wheels.
! Counting as if people chose by chance. "123456" is tried first.
? What does it say about tuning? || 5 settings with 6 values: 7,776 trainings. Therefore one tries at random.
@ 3 settings with 4 values each. How many runs? | 64 | 12 | 7 | 81 || 4 x 4 x 4.
@ How many licence plates are there with 3 letters and 3 digits? | About 17.6 million | 78,000 | 36 | 1,000 || 26 cubed times 10 cubed.
=== mz-inclusion | Counted twice: and, or, both | 3 | inclusion-exclusion, union
> 30 like tea, 25 coffee, 10 both. Together 45, not 55: the ten were counted twice.
& venn: tea 20 | coffee 15 | both 10
~~~
tea, coffee = set(range(30)), set(range(20, 45))
print(len(tea | coffee), len(tea) + len(coffee) - len(tea & coffee))
~~~
Draw two circles that overlap. 20 like only tea, 15 only coffee, 10 both. Together 45 people. If you add 30 and 25, the ten in the middle are counted twice, so you take them away once: 55 - 10 = 45. With three groups: add the single ones, subtract each pair, and add those who are in all three, because they were added three times and taken away three times. In data the same happens when you add up visitors of several channels or days. "We reach 140 percent of the town" is the typical sign.
% Two guest lists with the same names on both.
! Adding reach from two channels: "We reach 140 percent."
? And with three groups? || Add the single, take off the pairs, add those in all three again.
@ 60 percent A, 50 percent B, 30 percent both. At least one? | 80 percent | 110 | 140 | 30 || 60 + 50 - 30.
@ 70 percent have a phone, 40 a tablet, 30 both. How many have neither? | 20 percent | 80 percent | 0 | 110 percent || 70 + 40 - 30 = 80 have at least one.
=== mz-condprob | Given that ...: the changed world | 3 | conditional probability
> "Given" means: throw away all other rows, then count anew.
& grid: ; late ; on time | rain ; 30 ; 20 | dry ; 10 ; 140
~~~
late_rain, rain, late, n = 30, 50, 40, 200
print(
    "late:",
    late / n,
    " late given rain:",
    late_rain / rain,
    " rain given late:",
    late_rain / late,
)
~~~
200 days, 40 of them late: 20 percent. Now somebody says "it rains". You throw away all dry days. 50 are left, 30 of them late: 60 percent. The word "given" does nothing else than choose the rows you still count. Turned round it is another question: of 40 late days, 30 had rain, 75 percent. Both use the same 30, but another bottom. On dry days it is 10 of 150, 7 percent. Since the three numbers differ, rain and being late are not independent. In pandas: filter first, then take the mean.
% Filter a table, then calculate the share.
! Turning it round. Most professional players are tall. Most tall people are not players.
? How do I see independence? || If the filter does not change the share.
@ Of 50 rainy days, 30 were late. Late given rain? | 60 percent | 15 percent | 75 percent | 30 percent || 30 / 50.
@ Of 40 late days, 30 had rain. Which question does 75 percent answer? | How often did it rain, given that it was late? | How often late, given rain? | How often late? | How often rain? || The late days are the ones that you count.
=== mz-birthday | 23 people, one birthday | 3 | birthday problem, collisions
> With 23 people the chance for a common birthday is already 51 percent. There are 253 pairs.
& plot: people; chance | chance: 0,0 10,0.12 23,0.51 40,0.89 60,0.99
~~~
from math import prod
for n in (10, 23, 40): print(n, round(1 - prod((365 - i) / 365 for i in range(n)), 2))
~~~
Work out the chance that all are different. The second person must avoid 1 day, the third 2 days, and so on: 364/365 times 363/365 ... With 23 people 0.49 is left, so the chance for a pair is 0.51. It feels wrong, because you think of your own birthday. But 23 people form 253 pairs, and each has a small chance. With 40 it is already 89 percent. For data this means: random keys collide early. With a million possible keys it happens after about 1,200, near the root. That is why ids are so long.
% Not "somebody like me", but "any two".
! Thinking of yourself. You are only in 22 of the 253 pairs.
? What has it to do with data? || Random numbers as keys collide much earlier than one thinks: after about the root of all possibilities.
@ A million possible keys. First collision roughly after ... | 1,000 | 500,000 | 999,999 | 10 || Root of a million.
@ How many pairs are there in a class of 30? | 435 | 30 | 900 | 60 || 30 times 29 divided by 2.
=== mz-simpson | Better in each group, worse in total | 3 | Simpson's paradox, weights
> Hospital A is better for light and for severe cases, but worse in total, because it takes the severe ones.
& grid: ; light ; severe ; total | A ; 95 of 100 ; 600 of 900 ; 70 percent | B ; 810 of 900 ; 50 of 100 ; 86 percent
~~~
A, B = ((95, 100), (600, 900)), ((810, 900), (50, 100))
for n, h in (("A", A), ("B", B)):
    print(
        n,
        [round(x / y, 2) for x, y in h],
        "total",
        round(sum(x for x, _ in h) / sum(y for _, y in h), 2),
    )
~~~
For light cases A heals 95 percent and B 90. For severe cases A heals 67 and B only 50. A is better in both groups. In total A has 70 and B 86. How? A has 900 severe cases of 1,000, B only 100. A gets the hard work. So the total compares the patients and not the hospitals. If you are ill, look at the row that fits you. But dividing into groups is not always right either. If the group is itself a result of the treatment, the total can be the honest number. Ask what comes first.
% The best climbers take the hardest mountains and reach fewer peaks.
! Believing the total without asking who came.
? Which number counts? || The one that fits your question. For you with your illness: the group.
@ Why does A look worse in total? | It treats more severe cases | It is worse | Mistake in adding | Fewer beds || The mixture is another one.
@ What would you do to compare both hospitals fairly? | Give both the same mixture of cases | Take the total | Take the larger one | Look at the names || For example: how would each do with half light and half severe cases?
=== mz-regmean | After the best day comes a normal one | 3 | regression to the mean
> Extreme values are partly luck. Next time the luck is missing, and it looks as if something had changed.
& flow: very good day = skill + luck > next day: skill + normal luck
~~~
import numpy as np

rng = np.random.default_rng(0)
s = rng.normal(0, 1, 100_000)
a, b = s + rng.normal(0, 1, s.size), s + rng.normal(0, 1, s.size)
top = a > np.quantile(a, 0.95)
print("first:", round(a[top].mean(), 2), " second:", round(b[top].mean(), 2))
~~~
Each result here is half skill and half luck. The best 5 percent of the first round had 2.92. In the second round the same people had 1.45, about half. Nobody got worse. They were chosen because they were good and lucky, and the luck did not come back. The same is true for the worst: they improve by themselves. So "after I shouted at them it got better" teaches the wrong thing. To see a true effect, take the 20 worst, draw 10 of them for the training by chance, and compare with the other 10.
% A child praised after its best jump jumps shorter afterwards. Not because of the praise.
! Measuring the success of a course only on the worst.
? How does one do it right? || A second group that was as bad and got no course.
@ The ten worst shops get training and improve. Proof? | No, they would probably have improved anyway | Yes | Yes, by 10 shops | Only with a chart || Bad luck does not last.
@ Skill counts 80 percent of the spread, luck 20. The best were 10 above the mean. What do you expect next time? | About 8 above | 10 above | 2 above | 0 || Only the part that is skill stays.
=== mz-sig-notation | Reading formulas aloud | 3 | notation, sum sign, indices
> A formula is a sentence. "For each i, take the gap, square it, add up, divide by n."
& flow: gap > square > add all > by n > that is the mean squared error
~~~
y, p = [3, 5, 8], [2, 5, 10]
print(sum((a - b) ** 2 for a, b in zip(y, p)) / len(y))
~~~
The large sign that looks like a crooked E means "add up". Below it stands where to begin, above it where to end, and to the right what is added. The hat on y means "guessed". So the formula of the mean squared error reads: for each row take the true value minus the guess, square it, add all, divide by n. With numbers: 3 and 2, 5 and 5, 8 and 10 give 1, 0 and 4, together 5, divided by 3 is 1.67. Whenever a formula frightens you, put in three small numbers. After that it is a loop with a plus in it.
% Sheet music: strange signs until you hear the tune.
! Reading only the text around it and skipping the formula.
? A method? || Put in three small numbers and calculate it by hand once.
@ What does a hat on y mean? | Guessed value | Largest value | Square | Mean || y is the truth, with a hat the guess.
@ What is the sum of i squared for i from 1 to 3? | 14 | 6 | 9 | 36 || 1 plus 4 plus 9.
=== mz-lipsch | How quickly can it change at most? | 3 | Lipschitz, stability, gradient clipping
> If a tiny change in goes in, how large can the change that comes out be? Chains multiply their limits.
& flow: change 0.01 > layer x 3 > 0.03 > layer x 3 > 0.09 > layer x 3 > 0.27
~~~
print([round(.01 * k ** 20, 6) for k in (.9, 1, 1.5)])
~~~
A layer that makes changes 1.5 times larger seems harmless. After 20 such layers a change of 0.01 has become 33. With 0.9 it is 0.0012, so nearly nothing is left. The same happens to the slopes on the way back: they explode or vanish. That is why one starts with weights whose factor is close to 1, normalises between layers, and builds side roads that add instead of multiply. The number "at most so many times" is called the Lipschitz constant. A small one also means that nobody can fool the network by changing one pixel a little.
% Whispering down a line of twenty people: a bit louder each time ends in shouting.
! Deep chains with a factor of 1.5: after 20 layers 3,000 times as large.
? What does one do? || Keep the factor near 1, cut gradients that are too long, and build in side roads.
@ 20 layers, factor 0.5 each. What remains? | About a millionth | Half | 10 percent | Everything || 0.5 to the 20.
@ 10 layers, each with a factor of 2. How much larger is a change at the end? | About 1,000 times | 20 times | 10 times | 100 times || 2 to the power of 10 is 1,024.
=== mz-gauss2d | Hills of chance: the normal curve in 2D | 3 | multivariate normal, Mahalanobis
> With two columns the bell is a hill, often a tilted one. How odd a point is depends on the direction.
& plot: height; weight | usual: 160,55 170,65 180,76 190,86 | odd: 188,55
~~~
import numpy as np

C = np.array([[80, 70], [70, 90]])
m = np.array([170, 65])
for p in ((188, 81), (188, 55)):
    d = np.array(p) - m
    print(p, round(float(np.sqrt(d @ np.linalg.inv(C) @ d)), 1))
~~~
Tall people are heavier. In the picture the points form a tilted cigar. (188, 81) is tall and heavy, 2.0 steps away from the middle, so quite normal. (188, 55) has a height and a weight that are both common, but not together: 5.2 steps. If you check each column by itself, you miss it. The Mahalanobis distance measures along the shape of the cigar: a step across it counts more than one along it. From about 3 upwards one looks more closely in two dimensions. With more columns the limit is higher, so use the chi-square table for it.
% Tall and heavy is normal, tall and very light is not, though each alone is fine.
! Checking each column by itself for odd values.
? From when is it odd? || From about 3 upwards in two dimensions.
@ Why is (188, 55) odd? | The mixture is unusual | 188 is impossible | 55 is impossible | It is a mistake in any case || Each alone is common.
@ Why does checking single columns not find (188, 55)? | Each value alone is common | It is too small | It is a typing error | There are too many rows || Only the combination is strange.
=== mz-fixedpoint | Until nothing moves any more | 3 | fixed point, iteration, convergence
> Put the result back in, again and again. If the rule pulls together, it stops at one place: the solution.
& flow: guess > rule > better guess > rule > ... > same as before: done
~~~
x = 1.0
for _ in range(5):
    x = (x + 2 / x) / 2
    print(round(x, 8))
~~~
You look for the root of 2. Guess 1. If the guess is too small, 2 divided by it is too large, so take the middle: 1.5. Again: 1.41666667, then 1.41421569, and after four rounds 1.41421356, eight right digits. The rule pulls all guesses to the same place. That works if the rule brings two different guesses closer together. x / 2 + 3 halves each distance and rests at 6. The rule 2x + 3 doubles it and runs away. So check three rounds: do the steps get smaller? k-means does the same with centres until nobody changes the group.
% Pressing cos on a calculator until the number stands still.
! A rule that pushes apart. Then it runs away or jumps to and fro.
? Where do I meet it? || k-means, PageRank, solving equations, and playing against itself.
@ When do you stop? | When it hardly changes | After one step | Never | When it is zero || Then you have arrived.
@ Next = 0.25 x last + 9. Where does it rest? | 12 | 9 | 36 | 2.25 || 0.25 times 12 plus 9 is 12.
=== mz-proofidea | One counterexample is enough | 3 | proof, counterexample, conjecture
> A thousand cases that fit prove nothing for ever. One that does not fit ends it.
& vs: 1,000 white swans ; a good guess | 1 black swan ; the end of the claim
~~~
f = lambda n: n * n + n + 41
prime = lambda n: all(n % d for d in range(2, int(n**0.5) + 1))
print(
    "fits up to",
    next(n for n in range(99) if not prime(f(n))) - 1,
    " then",
    f(40),
    "=",
    41,
    "x",
    41,
)
~~~
The formula n squared + n + 41 gives a prime number for 0, 1, 2 and so on up to 39. Forty hits! At n = 40 it gives 1,681, which is 41 times 41. So one case ends what forty seemed to prove. For your program this means: tests that pass show that it works for these inputs, nothing more. So look for the case that breaks it. Zero, one, negative, empty, two equal values, very large. To refute "the mean is always one of the values", take 1 and 2: the mean is 1.5.
% A key that opened forty doors, and fails at the forty-first.
! "I have tested it" as a synonym for "it is true".
? How does one find counterexamples? || Try zero, one, negative, empty, equal, very large.
@ "All functions with slope 0 are at the bottom." How do you refute it? | Name one peak | Collect 100 bottoms | Say it louder | Ask somebody || One example ends it.
@ "Accuracy above 90 percent means a good model." What refutes it? | 95 percent are healthy, and the model always says healthy | A model with 91 percent | A model with 50 percent | A larger data set || One example with high accuracy and no use is enough.
`);
