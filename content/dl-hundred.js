/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== n-whynet | Why several layers? Bending space | 5 | hidden layer, nonlinear, xor, representation
> One layer can only draw straight lines. A hidden layer bends the picture until a straight line is enough.
& flow: points that cannot be separated > hidden layer bends them > now one line is enough
~~~
import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([0, 1, 1, 0])
relu = lambda z: np.maximum(z, 0)
best = max(
    ((X @ [a, b] + c > 0) == y).mean()
    for a in np.linspace(-2, 2, 21)
    for b in np.linspace(-2, 2, 21)
    for c in np.linspace(-2, 2, 21)
)
print("one line, best of 9,000 tries:", best)
H = relu(X @ np.array([[1, 1], [1, 1]]) + [0, -1])
print("after the hidden layer:", H.tolist())
print("now a line does it:", (H @ [1, -2]).tolist())
print(
    "without a bend two layers are only one:",
    np.allclose(
        (X @ [[1, 2], [3, 4]]) @ [5, 6], X @ (np.array([[1, 2], [3, 4]]) @ [5, 6])
    ),
)
~~~
% A sheet of paper with two red and two blue dots in the corners. Fold it, and one cut separates them.
! More layers without a bend (activation) between them bring nothing at all.
? How many layers do you need? || In theory one wide hidden layer can do anything. In practice several thin ones learn the same with far fewer weights, because each uses what the one before found.
@ What can one layer not do? | XOR | Add | Say yes or no | Multiply by 2 || No straight line separates it.
@ What makes the difference between layers? | The bend between them | The number | The colour | The order of rows || Without it all melt into one.
@ What does the hidden layer do? | Makes new, better features | Stores the data | Sorts | Tests || The last layer then has it easy.

=== n-params | Counting the weights of a network | 5 | parameters, weights, count, shape, dense layer
> Inputs times neurons, plus one bias for each neuron.
& grid: layer, shape, weights | 784 to 128, 784 x 128 + 128, ==100,480== | 128 to 10, 128 x 10 + 10, ==1,290==
~~~
dense = lambda a, b: a * b + b
print("small net:", dense(784, 128) + dense(128, 10))
conv = lambda k, a, b: k * k * a * b + b
print(
    "3x3 filters, 3 to 64 colours:",
    conv(3, 3, 64),
    "  dense for the same picture:",
    f"{dense(224 * 224 * 3, 64):,}",
)
d, layers, words = 768, 12, 50257
one = 4 * d * d + 4 * d + 2 * 4 * d * d + 5 * d + 4 * d
print("a GPT-2 sized model:", f"{words * d + 1024 * d + layers * one + 2 * d:,}")
n = 7e9
print(
    "7 billion weights: ",
    {
        k: f"{n * b / 1e9:.1f} GB"
        for k, b in (("32 bit", 4), ("16 bit", 2), ("4 bit", 0.5))
    },
)
~~~
% Seats in a stadium: rows times seats. You do not count each one.
! The number of weights says how much memory it needs, not how good it is.
? Why does training need much more memory than using? || Slopes, two more numbers for each weight in Adam, and all results in between for the way back. Roughly four times the weights and more.
@ Dense layer from 10 to 5, with bias: how many numbers to learn? | 55 | 50 | 15 | 500 || 10 · 5 + 5.
@ What does the bias add? | One number for each neuron | One for each input | One in total | Nothing || It moves the border.
@ 7 billion weights in 16 bit need | 14 GB | 7 GB | 28 GB | 112 GB || 2 bytes each.

=== n-forward | Once forwards, with a pencil | 5 | forward pass, weighted sum, activation, by hand
> Multiply, add up, bend. Then the same in the next layer.
& flow: 1 and 2 > 0.5·1 + 1·2 - 1 = 1.5 > relu 1.5 > 2·1.5 + 1 = 4
~~~
x = [1, 2]
W1, b1 = [[0.5, 1], [-1, 0.5]], [-1, 0]  # two neurons
z = [sum(w * v for w, v in zip(row, x)) + b for row, b in zip(W1, b1)]
h = [max(0, v) for v in z]
print("sums", z, " after the bend", h)
W2, b2 = [2, -1], 1
print("output", sum(w * v for w, v in zip(W2, h)) + b2)
import numpy as np

print("all at once:", np.maximum(np.array(W1) @ x + b1, 0) @ W2 + b2)
X = np.array([[1, 2], [0, 1], [3, -1]])
print("three rows together:", np.maximum(X @ np.array(W1).T + b1, 0) @ W2 + b2)
~~~
% A factory line: weigh, add, press through a mould, pass on.
! Shapes must fit: 3 rows with 2 numbers times 2 times 4 weights gives 3 times 4. Most errors in deep learning are shape errors.
? Why whole batches at once? || A GPU multiplies large tables almost as quickly as small ones. 64 rows together cost hardly more than one.
@ What comes after the weighted sum? | The bend (activation) | The label | The error | A new input || Then the next layer.
@ (3, 2) times (2, 4) gives | (3, 4) | (2, 2) | (4, 3) | an error || The inner numbers meet.
@ relu(-0.5) is | 0 | -0.5 | 0.5 | 1 || Minus becomes 0.

=== n-gdhand | How a network learns: one weight | 5 | gradient descent, learning rate, one weight, by hand
> See how wrong you are, look which way is downhill, take a small step.
& plot: weight; error|error: -1,16 0,9 1,4 2,1 3,0 4,1 5,4|dots steps: 0,9 1.2,3.24 1.92,1.17 2.35,0.42
~~~
x, y = 2.0, 6.0  # we want: weight * 2 = 6
for lr, name in ((0.05, "fine"), (0.26, "too large"), (0.001, "too small")):
    w, way = 0.0, []
    for _ in range(6):
        err = w * x - y
        w -= lr * 2 * err * x
        way.append(round(w, 2))
    print(f"{name:<10} {way}")
data = [(1, 2.1), (2, 3.9), (3, 6.2)]
w = 0
for step in range(50):
    g = sum(2 * (w * a - b) * a for a, b in data) / 3
    w -= 0.05 * g
print("three points at once:", round(w, 3))
~~~
% In the fog down a hill. You feel with your foot where it goes down, and take a step. And again.
! Too large a step jumps over the valley and up the other side, higher and higher. The error becomes NaN.
? What is the slope here? || The error is (w·x - y) squared. Its slope for w is 2 · (w·x - y) · x. Wrong a lot: a large step. Nearly right: a small one.
@ The error rises with every step. What do you do? | Smaller learning rate | Larger one | More data | Wait || You jump over the valley.
@ Slope is positive. The weight must | get smaller | get larger | stay | become 0 || Go against the slope.
@ Slope 0 means | flat ground, no step | a mistake | maximum speed | too much data || Perhaps the bottom.

=== n-loss1 | Loss: one number for "how wrong" | 5 | loss, mean squared error, cross entropy, training goal
> The network only wants one thing: make this number smaller. So choose it well.
& grid: task ; loss | a number ; squared distance | yes or no ; minus log of the chance given to the truth | one of many ; the same, after softmax
~~~
from math import exp, log

print("number: truth 10, guess 7 ->", (10 - 7) ** 2)

def softmax(z):
    s = [exp(v) for v in z]
    return [round(v / sum(s), 3) for v in s]

for z in ([2, 1, 0], [5, 1, 0], [0, 1, 2]):
    p = softmax(z)
    print("cat, dog, bird:", p, "  truth is cat, loss", round(-log(p[0]), 2))
print("knows nothing about 10 classes:", round(log(10), 2))
~~~
% A hot-and-cold game with a thermometer instead of words.
! The loss is for the machine, the metric is for you. A smaller loss does not always mean more right answers.
? What should the first loss look like? || For 10 classes about 2.30, the log of 10. If it is 15, something is wrong with the start or the labels. A quick check that saves hours.
@ Start with 100 classes: which loss do you expect? | 4.6 | 1 | 100 | 0 || The log of 100.
@ Truth got a chance of 1. The loss is | 0 | 1 | endless | 0.5 || -log(1).
@ Which loss for a price? | Squared or absolute distance | Cross-entropy | Accuracy | Softmax || A number, not a class.

=== n-pixelnet | Your first network: reading digits | 5 | mlp, digits, sklearn, first neural network
> 64 brightness values in, 10 classes out, and it reads your handwriting.
& flow: 8 x 8 pixels > 64 numbers > 32 neurons > 10 classes > "7"
~~~
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier as M
from sklearn.model_selection import train_test_split as sp

X, y = load_digits(return_X_y=True)
a, b, c, d = sp(X / 16, y, random_state=0)
m = M(hidden_layer_sizes=(32,), max_iter=300, random_state=0).fit(a, c)
print(
    "right on new digits:",
    round(m.score(b, d), 3),
    "  weights:",
    sum(w.size for w in m.coefs_ + m.intercepts_),
)
for row in b[0].reshape(8, 8):
    print("".join(" .:*#"[int(v * 4)] * 2 for v in row))
p = m.predict_proba(b[:1])[0]
print("I think:", p.argmax(), f"({p.max():.0%})", "  truth:", d[0])
w = b[m.predict(b) != d]
print("wrong ones:", len(w), "of", len(b))
~~~
% A child who learns numbers. Nobody explains what a seven is. You show it two hundred.
! Divide the pixels by the largest value first. With numbers from 0 to 255 the training stumbles.
? What does it do with a photo of a cat? || It says a digit, and often sounds sure. It only knows ten answers. "Something else" was never taught.
@ How many outputs for ten digits? | 10 | 1 | 64 | 32 || One for each class.
@ What goes in? | The brightness of each pixel | The name | A text | The answer || 64 numbers.
@ A cat picture goes in. What comes out? | One of the ten digits | "Cat" | An error | Nothing || It knows nothing else.

=== n-batch1 | One row, a few, or all? | 5 | sgd, minibatch, batch size, noise, epoch
> After how many rows do you take a step? One: nervous. All: slow. About 32 to 256: just right.
& grid: rows per step, steps per round, way | 1, 10,000, zigzag | ==64==, ==156==, ==good== | all, 1, calm but slow
~~~
import numpy as np

r = np.random.default_rng(0)
X = r.normal(size=(2000, 5))
w0 = np.array([1, -2, 3, 0, 0.5])
y = X @ w0 + r.normal(0, 0.5, 2000)
for bs, lr in ((1, 0.01), (64, 0.1), (2000, 0.1)):
    w, out = np.zeros(5), []
    for ep in range(1, 6):
        o = r.permutation(2000)
        for i in range(0, 2000, bs):
            k = o[i : i + bs]
            w -= lr * 2 * X[k].T @ (X[k] @ w - y[k]) / len(k)
        out.append(round(float(np.linalg.norm(w - w0)), 3))
    print(
        f"{bs:>5} rows per step, {2000 // bs:>4} steps per round: distance to the truth {out}"
    )
~~~
% Asking for the way: after each step a new person, or first everybody in town. Better: three people at each corner.
! If you make the portion larger, you usually have to raise the learning rate as well.
? Is the noise only bad? || No. It shakes the network out of sharp holes, and the flat valleys it finds often work better on new data.
@ 1,000 rows, portions of 100. Steps per round? | 10 | 100 | 1000 | 1 || 1,000 / 100.
@ What is an epoch? | Once through all rows | One step | One portion | One layer || A whole round.
@ Out of memory. What do you do first? | Smaller portions | More layers | Larger rate | Fewer classes || Half as many rows.

=== n-vision1 | How a filter sees an edge | 6 | convolution, filter, kernel, edge detection, by hand
> A small window slides over the picture, multiplies and adds up. Where the pattern fits, the number is large.
& grid: -1, 0, 1 | -1, 0, 1 | -1, 0, 1
~~~
import numpy as np

im = np.zeros((6, 8), int)
im[:, 4:] = 9
im[4:, :] = 9

def slide(im, k):
    return np.array(
        [
            [(im[i : i + 3, j : j + 3] * k).sum() for j in range(im.shape[1] - 2)]
            for i in range(im.shape[0] - 2)
        ]
    )

up = np.array([[-1, 0, 1]] * 3)
print("picture\n", im)
print("edges from left to right\n", slide(im, up))
print("edges from top to bottom\n", slide(im, up.T))
print(
    "size after a 3x3 filter:",
    im.shape,
    "->",
    slide(im, up).shape,
    "  with a border of zeros:",
    slide(np.pad(im, 1), up).shape,
)
~~~
% A stencil that you push over the page. Where the letter fits into the hole, it shines through.
! You do not write the filters yourself. The network learns them. In the first layer they end up looking like edges anyway.
? What do the deeper layers see? || The first finds edges, the second puts edges together to corners and curves, then come eyes, wheels, faces. Each layer builds on the one before.
@ What does the filter -1 0 1 find? | A change from left to right | A bright area | A circle | A colour || Dark left, bright right.
@ 8 x 8 picture, 3 x 3 filter, no border. Size after it? | 6 x 6 | 8 x 8 | 5 x 5 | 3 x 3 || 8 - 3 + 1.
@ How many weights has a 3 x 3 filter for one colour? | 9 plus a bias | 64 | 3 | as many as pixels || The same ones everywhere.

=== n-autograd | Autograd: how the computer finds slopes | 5 | autograd, computation graph, chain rule, micrograd, backward
> Each calculation writes down where it came from. Then you walk back and multiply the slopes.
& flow: a = 2 > a · b = -6 > + c = 4 > squared 16 | back: 8 > 8 > 8 · b = -24
~~~
class V:
    def __init__(s, x, pa=()):
        s.x, s.g, s.pa = x, 0.0, pa

    def __add__(s, o):
        o = o if isinstance(o, V) else V(o)
        return V(s.x + o.x, ((s, 1.0), (o, 1.0)))

    def __mul__(s, o):
        o = o if isinstance(o, V) else V(o)
        return V(s.x * o.x, ((s, o.x), (o, s.x)))

    def relu(s):
        return V(max(s.x, 0.0), ((s, float(s.x > 0)),))

    def backward(s):
        order, seen = [], set()

        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                [visit(p) for p, _ in v.pa]
                order.append(v)

        visit(s)
        s.g = 1.0
        for v in reversed(order):
            for p, d in v.pa:
                p.g += v.g * d

a, b, c = V(2.0), V(-3.0), V(10.0)
y = a * b + c
L = y * y
L.backward()
print("result", L.x, " slopes", a.g, b.g, c.g)
f = lambda a: (a * -3 + 10) ** 2
print("measured", round((f(2 + 1e-6) - f(2 - 1e-6)) / 2e-6, 3))
w = V(0.5)
z = (w * 2).relu() * w
z.backward()
print("w used twice, slopes add up:", w.g)
~~~
% Domino backwards: which stone was pushed by which? You follow the row back to the first.
! Slopes add up. That is why PyTorch needs zero_grad() before each step, or the old ones are still in it.
? Why backwards and not forwards? || Backwards you get the slopes of all million weights in one go, because there is only one result. Forwards you would need one go for each weight.
@ What does each node remember? | Its parents and the local slopes | All data | The label | The time || So one can go back.
@ A value is used twice. Its slopes | add up | cancel | multiply | the last one counts || Both ways matter.
@ Slope of a · b for a? | b | a | 1 | 0 || The other factor.

=== n-momentum | Momentum and Adam with a ball | 5 | momentum, adam, rmsprop, optimizer, velocity
> Momentum: a rolling ball keeps its speed. Adam: in addition each weight gets its own step size.
& plot: x; y|plain: 0,4 0.6,-3 1.1,2.4 1.6,-2 2,1.6 2.4,-1.3|~with momentum: 0,4 1,1.5 2,-0.5 3,0.2 4,0
~~~
import numpy as np

g = lambda p: np.array([0.1 * p[0], 4 * p[1]])  # a long narrow valley, bottom at (0, 0)

def run(kind, lr, n=60):
    p, v, s = np.array([-8.0, 2.0]), np.zeros(2), np.zeros(2)
    for t in range(1, n + 1):
        d = g(p)
        if kind == "plain":
            p = p - lr * d
        if kind == "momentum":
            v = 0.9 * v + d
            p = p - lr * v
        if kind == "adam":
            v = 0.9 * v + 0.1 * d
            s = 0.999 * s + 0.001 * d * d
            p = p - lr * (v / (1 - 0.9**t)) / (np.sqrt(s / (1 - 0.999**t)) + 1e-8)
    return p.round(3), "distance to the bottom", np.linalg.norm(p).round(3)

for k, lr in (("plain", 0.4), ("momentum", 0.1), ("adam", 0.4)):
    print(f"{k:<9}", *run(k, lr))
~~~
% A ball in a gutter. At first it bumps left and right, then it gets faster and faster along it.
! Adam needs a small rate (0.001 or less for large networks). With the rate of plain SGD it blows up.
? Which one for what? || AdamW as a start for almost everything, above all transformers. SGD with momentum still wins often for image networks, if you have the patience to tune it.
@ What does momentum remember? | The direction so far | The data | The best weight | The loss || 0.9 of the old speed.
@ What does Adam give each weight? | An own step size | An own network | An own label | A name || By the size of its past slopes.
@ Safe first choice for a transformer? | AdamW | Plain SGD | No optimiser | Grid search || With a warm-up.

=== n-dropwhy | Dropout, step by step | 5 | dropout, regularisation, eval mode, ensemble
> In training switch off neurons by chance. In use all of them work.
& cells: 0.5 *off* 1.2 0.8 *off* 0.3 | the others are made larger to match
~~~
import numpy as np

r = np.random.default_rng(0)
h = np.ones(100_000)
p = 0.3
mask = r.random(h.size) > p
print(
    "mean without repair",
    (h * mask).mean().round(2),
    "  divided by 1 - p",
    (h * mask / (1 - p)).mean().round(2),
)
X = r.normal(size=(30, 40))
w = np.zeros(40)
w[:10] = 0.5
y = X @ w + r.normal(0, 1, 30)
T = r.normal(size=(2000, 40))
t = T @ w

def fit(p):
    v = np.zeros(40)
    for _ in range(4000):
        M = X * (r.random(X.shape) > p) / (1 - p)
        v -= 0.02 * M.T @ (M @ v - y) / 30
    return round(float(np.sqrt(((T @ v - t) ** 2).mean())), 2)

print(
    "error on new data, 30 rows and 40 columns:",
    {p: fit(p) for p in (0, 0.2, 0.5, 0.8)},
)
~~~
% A football team where at each training some players are missing by chance. In the end nobody relies on one star.
! Forget model.eval(), and it goes on switching off neurons in use. Each answer is then a bit different.
? Where do you put it, and how much? || After large dense layers 0.2 to 0.5, in transformers about 0.1. In convolution layers it helps little. With very much data one often leaves it out.
@ When is dropout on? | Only in training | Only in use | Always | Never || eval() switches it off.
@ Why divide by 1 - p? | So that the sums stay the same size | For speed | For the sign | To save memory || In use all are there.
@ Each call gives another answer. What was forgotten? | model.eval() | The seed | The labels | The loss || It is still in training mode.

=== n-bnhand | Normalising inside the network | 6 | batch norm, layer norm, normalization, by hand
> Bring the numbers between the layers to mean 0 and spread 1. Then the next layer has it easy.
& grid: , neuron 1, neuron 2, neuron 3 | row 1, 1, 200, 5 | row 2, 3, 100, 7 | ==batch norm: down each column==, , , | ==layer norm: along each row==, , ,
~~~
import numpy as np

X = np.array([[1.0, 200, 5], [3, 100, 7], [5, 300, 9]])
z = lambda X, a: ((X - X.mean(a, keepdims=True)) / X.std(a, keepdims=True)).round(2)
print("batch norm (columns)\n", z(X, 0))
print("layer norm (rows)\n", z(X, 1))
r = np.random.default_rng(0)
for norm in (False, True):
    h = r.normal(size=(200, 50))
    out = []
    for i in range(20):
        h = h @ r.normal(0, 0.25, (50, 50))
        h = z(h, 0) if norm else h
        h = np.maximum(h, 0)
        if i in (0, 4, 19):
            out.append(f"{h.std():.2g}")
    print("with norm:" if norm else "without:  ", "spread after layers 1, 5, 20:", out)
~~~
% Musicians in an orchestra tune again before each piece.
! Batch norm needs large portions. With 2 rows the mean is a matter of luck. Then take layer norm or group norm.
? What happens in use, with one single row? || Batch norm takes the mean values it remembered in training. Forget eval(), and one row is compared with itself: everything becomes 0.
@ Along what does layer norm average? | Along each row | Down each column | Over everything | Not at all || Each example for itself.
@ Transformers use mostly | layer norm or RMS norm | batch norm | none | max norm || Independent of the batch.
@ What goes wrong without it in deep networks? | Numbers explode or vanish | Labels change | It gets too fast | Nothing || From layer to layer.

=== n-receptive | How much does a neuron see? Receptive field | 6 | receptive field, stride, pooling, dilation, cnn
> One 3 x 3 layer sees 3 pixels. Two see 5, three see 7. With pooling it grows much faster.
& bars: 1 layer 3 | 2 layers 5 | 3 layers 7 | 3 layers with halving 15 | 3 layers with holes 15
~~~
def field(layers):
    rf, jump = 1, 1
    for k, s, d in layers:
        rf += (k - 1) * d * jump
        jump *= s
    return rf

c, half = (3, 1, 1), (3, 2, 1)
print(
    "3 plain layers",
    field([c] * 3),
    "  3 with halving",
    field([half] * 3),
    "  with holes 1, 2, 4",
    field([(3, 1, 1), (3, 1, 2), (3, 1, 4)]),
)
print(
    "plain layers needed to see 224 pixels:",
    next(n for n in range(1, 200) if field([c] * n) >= 224),
    "  halving ones:",
    next(n for n in range(1, 20) if field([half] * n) >= 224),
)
w = lambda k, n: n * k * k
print("weights: one 7x7:", w(7, 1), "  three 3x3 that see the same:", w(3, 3))
~~~
% Through a keyhole you see a nose. Two steps back: the face. From the hill: the crowd.
! In theory a neuron sees a large area. In practice the middle counts most, the edges hardly at all.
? Why three small filters instead of a large one? || They see the same 7 x 7, need 27 instead of 49 weights, and there are three bends in between. This idea comes from VGG and is still valid.
@ Two 3 x 3 layers see | 5 x 5 | 6 x 6 | 9 x 9 | 3 x 3 || 3 + 2.
@ What makes the field grow quickly? | Halving or holes | More colours | More rows | Dropout || Stride and dilation.
@ The object is 200 pixels large, the field 30. What happens? | It only sees parts of it | It sees it well | An error | It is quicker || Never the whole.

=== n-residual | The shortcut: residual connections | 5 | residual, skip connection, resnet, identity, gradient flow
> Output = input + correction. If a layer has nothing to say, it adds 0.
& flow: x > layers: F(x) > plus x > next block
~~~
import numpy as np

r = np.random.default_rng(0)
d = 30

def slope(depth, skip):
    x = r.normal(size=d)
    g = np.eye(d)
    for _ in range(depth):
        W = r.normal(0, 1 / np.sqrt(d), (d, d)) * 0.8
        a = np.tanh(W @ x)
        J = (1 - a**2)[:, None] * W
        x, g = (x + a * 0.3, (np.eye(d) + 0.3 * J) @ g) if skip else (a, J @ g)
    return np.linalg.norm(g) / np.sqrt(d)

for n in (2, 10, 50):
    print(
        f"{n:>3} layers: slope at the first layer  without {slope(n, False):.1e}   with shortcut {slope(n, True):.1e}"
    )
~~~
% Corrections in the margin instead of writing the whole letter again. No remark? Then the letter stays as it is.
! Input and output must have the same shape. If not, a small 1 x 1 layer makes the shortcut fit.
? Why does it help so much? || The slope has a free way back: through the plus sign it goes on undiminished. That is why ResNet went from 20 to 152 layers in one step, and why every transformer has it.
@ What does a block have to learn? | Only the correction | The whole picture | The identity | The labels || x comes for free.
@ Without shortcuts, 50 layers deep: the slope | vanishes | stays | is 1 | is not needed || The first layers learn nothing.
@ Where do you find them? | ResNets and transformers | k-means | Decision trees | Only in old networks || Everywhere in deep ones.

=== n-finetune | Fine-tuning in three steps | 6 | fine-tuning, freeze, discriminative learning rate, transfer, head
> Take a trained network, train a new last layer, then carefully wake up the rest.
& flow: freeze all > new head, rate 0.001 > unfreeze > small rates, smaller at the front
~~~norun
import torch, timm

m = timm.create_model(
    "convnext_tiny", pretrained=True, num_classes=5
)  # new head for 5 classes
for p in m.parameters():
    p.requires_grad = False
for p in m.get_classifier().parameters():
    p.requires_grad = True
opt = torch.optim.AdamW([p for p in m.parameters() if p.requires_grad], lr=1e-3)
# ... 2 to 3 epochs, then:
for p in m.parameters():
    p.requires_grad = True
head = [p for n, p in m.named_parameters() if n.startswith("head")]
body = [p for n, p in m.named_parameters() if not n.startswith("head")]
opt = torch.optim.AdamW(
    [{"params": body, "lr": 1e-5}, {"params": head, "lr": 1e-4}], weight_decay=0.05
)
# ... 5 to 20 epochs, stop when the validation score no longer rises
~~~
% A pianist learns the organ. She does not start with the notes again. First she gets used to the pedals.
! Prepare your pictures exactly as in the original training: size, mean, spread. Otherwise it sees fog.
? How much do you unfreeze? || Little data and similar pictures: only the head. More data or quite different pictures: everything, with a small rate. Always compare with "head only", it takes ten minutes.
@ Why freeze first? | The new head is still wild and would damage the rest | To save power | It is required | For colour || Its first slopes are large.
@ Which part gets the smallest rate? | The front layers | The head | All the same | The bias || Edges are the same everywhere.
@ 200 pictures, 5 classes. What do you do? | Take a trained network, new head | Train from scratch | Give up | k-means || Often above 90%.

=== n-dataloader | Feeding the network | 5 | dataloader, dataset, workers, pin memory, bottleneck, collate
> If the GPU waits for data, a faster GPU does not help.
& flow: disk > read > prepare > portion > GPU | several helpers prepare the next ones in advance
~~~
import time, threading, queue

read, train = 0.004, 0.003

def plain(n):
    t = time.perf_counter()
    for _ in range(n):
        time.sleep(read)
        time.sleep(train)
    return time.perf_counter() - t

print(
    "read, train, read, train:",
    round(plain(50) / 50 * 1000, 1),
    "ms per portion;  with helpers in advance about",
    max(read / 4, train) * 1000,
    "ms",
)

class Data:
    def __init__(s, n):
        s.n = n

    def __len__(s):
        return s.n

    def __getitem__(s, i):
        return [i] * (i % 4 + 1), i % 2

def loader(d, bs, pad=0):
    for i in range(0, len(d), bs):
        rows = [d[j] for j in range(i, min(i + bs, len(d)))]
        m = max(len(x) for x, _ in rows)
        yield [x + [pad] * (m - len(x)) for x, _ in rows], [y for _, y in rows]

for x, y in loader(Data(6), 3):
    print(x, y)
~~~
% A chef with ten knives, and one helper who peels the potatoes. The chef stands there and waits.
! Shuffle in training, never in testing. And do not make random numbers the same in every helper.
? How do you see who is waiting? || Look at the use of the GPU. Up and down between 0 and 100: the data is too slow. Then more helpers, smaller pictures stored beforehand, or files that are quicker to read.
@ The GPU is at 30%. What do you check first? | Loading the data | The loss | The number of classes | The seed || It is probably waiting.
@ What does collate do? | Makes one portion out of several rows | Sorts | Deletes | Labels || For example filling up to the same length.
@ num_workers = 4 means | 4 helpers prepare data | 4 GPUs | 4 rows | 4 epochs || In parallel.

=== n-whendl | When do I need deep learning at all? | 5 | deep learning vs machine learning, when to use, tabular, unstructured
> For pictures, sound and text: yes, mostly with a ready-made network. For tables: usually not.
& tree: my data | a table: boosting | pictures, sound, text: ready-made network | very little data: numbers from a ready-made network + a simple model | a clear rule: no learning
~~~
import warnings

warnings.simplefilter("ignore")
from sklearn.datasets import load_digits, load_wine
from sklearn.model_selection import cross_val_score as cv
from sklearn.neural_network import MLPClassifier as M
from sklearn.linear_model import LogisticRegression as L
from sklearn.pipeline import make_pipeline as P
from sklearn.preprocessing import StandardScaler as S

for name, d in (
    ("wine, a table with 178 rows", load_wine()),
    ("digits, 900 small pictures", load_digits()),
):
    a, b = (
        cv(P(S(), m), d.data[:900], d.target[:900], cv=3).mean()
        for m in (
            L(max_iter=500),
            M(hidden_layer_sizes=(32,), max_iter=120, random_state=0),
        )
    )
    print(f"{name:<30} simple {a:.3f}   network {b:.3f}")
~~~
% A lorry is great. For two bags of shopping you take the bicycle.
! "Deep" is not a mark of quality. It is a number of layers.
? What does a network cost? || A graphics card, more data, more settings, longer waiting, and it is harder to explain. In return you do not have to invent features by hand: it finds them in the pixels itself.
@ A table with 5,000 customers. First choice? | Gradient boosting | A large network | A language model | A picture network || Quick and strong.
@ What does deep learning save you? | Inventing features by hand | All data | Testing | Thinking about the goal || It learns them.
@ 300 photos, 3 classes. What do you do? | Ready-made network, new last layer | Train from scratch | Boosting on pixels | Nothing works || Borrow the eyes.

=== n-wd | Weight decay: small weights, calm network | 5 | weight decay, l2, adamw, regularisation
> In every step pull each weight a tiny bit towards zero. Only the useful ones hold out against it.
& flow: weight 2.0 > step by the slope > minus a small part of itself > 1.98
~~~
import numpy as np

r = np.random.default_rng(0)
X = np.c_[r.normal(size=(60, 3)), r.normal(size=(60, 47))]
y = X[:, :3] @ [2, -1, 1] + r.normal(0, 1, 60)
T = r.normal(size=(3000, 50))
t = T[:, :3] @ [2, -1, 1]
for wd in (0, 0.05, 0.3, 2):
    w = np.zeros(50)
    for _ in range(3000):
        w -= 0.02 * (X.T @ (X @ w - y) / 60) + 0.02 * wd * w
    print(
        f"decay {wd:<5} useful {np.abs(w[:3]).mean():.2f}   useless {np.abs(w[3:]).mean():.2f}   error on new data {np.sqrt(((T @ w - t) ** 2).mean()):.2f}"
    )
~~~
% A garden: each week you cut everything a little. What gets sun grows again.
! Leave out biases and normalisation weights. They are few and should not shrink.
? Why AdamW and not Adam with an L2 penalty? || In Adam the penalty is divided by the usual slope size, so weights with large slopes are hardly pulled. AdamW takes the pull out of this calculation.
@ What does weight decay do to a useless weight? | It shrinks to nearly 0 | It grows | Nothing | It is deleted at once || Nothing holds it.
@ A usual value for transformers? | 0.01 to 0.1 | 10 | 0 | 100 || Together with AdamW.
@ Too much of it means | all weights too small, too simple | learning by heart | faster training | larger weights || Then it learns too little.

=== n-mixup | Mixing pictures and softer labels | 5 | mixup, cutmix, label smoothing, overconfidence
> Lay two pictures over each other and mix the labels as well: 70% cat, 30% dog.
& flow: 0.7 · cat + 0.3 · dog > label: 0.7 cat, 0.3 dog
~~~
import numpy as np

r = np.random.default_rng(0)
n = 80
mk = lambda n: (
    lambda y: (
        r.normal(np.where(y == 1, 0.5, -0.5)[:, None], 1, (n, 20))
        * np.r_[np.ones(8), np.zeros(12)]
        + r.normal(0, 1, (n, 20)) * np.r_[np.zeros(8), np.ones(12)],
        y,
    )
)(r.integers(0, 2, n) * 1.0)
X, y = mk(n)
T, t = mk(5000)
s = lambda z: 1 / (1 + np.exp(-z))

def fit(mix, smooth):
    w = np.zeros(20)
    for _ in range(3000):
        l = r.beta(0.4, 0.4, n) if mix else np.ones(n)
        p = r.permutation(n)
        A = l[:, None] * X + (1 - l)[:, None] * X[p]
        b = (l * y + (1 - l) * y[p]) * (1 - smooth) + smooth / 2
        w -= 0.1 * A.T @ (s(A @ w) - b) / n
    q = s(T @ w)
    return f"right {((q > .5) == t).mean():.3f}   claims {np.maximum(q, 1 - q).mean():.3f}   log loss {-np.log(np.where(t == 1, q, 1 - q)).mean():.3f}"

for name, a in (("plain", (0, 0)), ("mixup", (1, 0)), ("soft labels", (0, 0.1))):
    print(f"{name:<12}", fit(*a))
~~~
% A teacher who sometimes says "that is almost right". The children become more careful.
! Do not mix where the mix makes no sense: a scan with two hearts, a price from two texts.
? What does label smoothing do? || Instead of 1 the right class gets 0.9, the others share 0.1. The network no longer strives for endless certainty. Bad if you want to use it as a teacher afterwards.
@ 0.6 · cat + 0.4 · dog gets the label | 0.6 cat, 0.4 dog | cat | dog | none || Mixed as well.
@ What gets better above all? | The claimed certainty fits better | The speed | The memory | The number of classes || Less overconfident.
@ CutMix is | a piece of one picture in the other | a new network | cutting off layers | deleting data || Share of the area = label.

=== n-pool | Pooling and 1 x 1 filters | 5 | pooling, max pool, 1x1 convolution, global average pooling, bottleneck
> Pooling makes the picture smaller. A 1 x 1 filter mixes the colours of one pixel.
& grid: 1, 3, 2, 0 | 4, ==9==, 1, ==5== | 0, 2, ==7==, 1 | ==6==, 1, 3, 2
~~~
import numpy as np

X = np.array([[1, 3, 2, 0], [4, 9, 1, 5], [0, 2, 7, 1], [6, 1, 3, 2]])
B = X.reshape(2, 2, 2, 2).swapaxes(1, 2)
print("largest", B.max((2, 3)).tolist(), " mean", B.mean((2, 3)).tolist())
print(
    "shifted by one pixel:",
    np.roll(X, 1, 1).reshape(2, 2, 2, 2).swapaxes(1, 2).max((2, 3)).tolist(),
)
p = lambda k, a, b: k * k * a * b
print(
    "3x3 on 256 channels:",
    p(3, 256, 256),
    "  small in the middle:",
    p(1, 256, 64) + p(3, 64, 64) + p(1, 64, 256),
    "  one filter per channel + 1x1:",
    9 * 256 + p(1, 256, 256),
)
F = np.random.default_rng(0).normal(size=(512, 7, 7))
print(
    "7 x 7 x 512 ->",
    F.mean((1, 2)).shape,
    " weights to 1000 classes:",
    512 * 1000,
    "instead of",
    7 * 7 * 512 * 1000,
)
~~~
% Summing up a chapter in one sentence. The details are gone, the point remains.
! Pooling throws away where something was. For finding and outlining objects you need that, so keep the finer layers as well.
? What is a depthwise separable convolution? || First one filter for each channel alone, then a 1 x 1 to mix them. Nearly the same quality with a ninth of the weights. MobileNet and ConvNeXt live on it.
@ Largest value of 1, 3, 4, 9? | 9 | 4.25 | 3 | 17 || Max pooling.
@ What does a 1 x 1 filter do? | Mixes channels at one place | Finds edges | Makes smaller | Nothing || Like a small dense layer per pixel.
@ Global average pooling turns 7 x 7 x 512 into | 512 numbers | 49 | 7 | 25,088 || One mean per channel.

=== n-gclip | Clipping and collecting slopes | 5 | gradient clipping, gradient accumulation, exploding gradient, effective batch
> Too long a slope is cut to a fixed length. Too little memory? Collect several small portions before the step.
& flow: portion 1 > portion 2 > portion 3 > portion 4 > cut to length 1 > one step
~~~
import numpy as np

clip = lambda g, m=1.0: g * min(1, m / np.linalg.norm(g))
g = np.array([3.0, 4])
print("length 5 ->", clip(g), " short ones stay:", clip(np.array([0.3, 0.4])))
r = np.random.default_rng(0)
X = r.normal(size=(64, 5))
y = X.sum(1)
w = np.zeros(5)
G = lambda i: X[i].T @ (X[i] @ w - y[i]) / len(i)
print(
    "4 x 16 rows = 64 rows:",
    np.allclose(
        sum(G(np.arange(k, k + 16)) for k in range(0, 64, 16)) / 4, G(np.arange(64))
    ),
)

def run(c):
    w = np.zeros(5)
    for t in range(200):
        i = r.integers(0, 64, 8)
        y2 = y[i].copy()
        y2[0] += 2000 * (t == 150)
        g = X[i].T @ (X[i] @ w - y2) / 8
        w -= 0.1 * (clip(g, c) if c else g)
        if t == 150:
            hit = np.linalg.norm(w - 1)
    return round(float(hit), 2), round(float(np.linalg.norm(w - 1)), 2)

print(
    "one crazy row: distance right after it, 50 steps later:  no clipping",
    run(None),
    "  with",
    run(1.0),
)
~~~
% A dog on a lead. It may run, but one jump does not pull you into the road.
! Divide the loss by the number of portions when you collect. Otherwise the step is four times as large.
? How do you choose the limit? || Write down the length of the slope for some hundred steps. Take a value that only the wild ones pass. For transformers 1.0 is common.
@ Slope (6, 8), limit 1. After clipping? | (0.6, 0.8) | (1, 1) | (6, 8) | (0, 1) || Length 10 becomes 1, the direction stays.
@ 8 rows fit, you want 64. How many portions per step? | 8 | 64 | 7 | 2 || 64 / 8.
@ When do you call optimizer.step()? | After the last portion | After each one | Before backward | Never || And then zero_grad.

=== n-ckpt | Saving and going on | 6 | checkpoint, state dict, resume, best model, reproducibility
> Save weights, optimiser, step and seed. Then you can go on after a crash as if nothing had happened.
& grid: part ; why | weights ; the network | optimiser ; its memory of old slopes | step and schedule ; the right rate | seed ; the same order | settings ; what was it?
~~~
import numpy as np, pickle

r = np.random.default_rng(0)
X = r.normal(size=(100, 3))
y = X @ [1, 2, 3]

def train(s, steps):
    for _ in range(steps):
        s["t"] += 1
        g = X.T @ (X @ s["w"] - y) / 100
        s["v"] = 0.9 * s["v"] + g
        s["w"] = s["w"] - 0.05 * s["v"]
    return s

new = lambda: dict(w=np.zeros(3), v=np.zeros(3), t=0)
full = train(new(), 40)
half = pickle.loads(pickle.dumps(train(new(), 20)))
print("saved all, went on:  same result", np.allclose(train(half, 20)["w"], full["w"]))
bad = train(new(), 20)
bad["v"] = np.zeros(3)
print("without the optimiser:", np.allclose(train(bad, 20)["w"], full["w"]))
~~~
% A saved game. Not only where you are, but also what is in your bag.
! Save the best model by the validation score, not only the last one. And never load files from strangers: use safetensors.
? How often? || So often that you do not cry if it crashes: every hour or every round. Keep the last three and the best. Write to a new name first and rename it then, so that a crash while saving destroys nothing.
@ What is missing if you save only the weights? | The memory of the optimiser | The labels | The network | Nothing || The first steps after loading jump.
@ Which one do you use later? | The best on validation data | The last | The first | The largest || Early stopping.
@ Why safetensors? | It cannot run foreign code | It is smaller | It is newer | It is for text || pickle can.

=== n-lstmhand | LSTM: a notebook with three doors | 5 | lstm, gates, cell state, forget gate, by hand
> One door forgets, one lets new things in, one decides what to say now.
& flow: old memory > times forget > plus input · new > new memory > times output > answer
~~~
import numpy as np

s = lambda z: 1 / (1 + np.exp(-z))

def cell(x, h, c, f, i, o):
    c = f * c + i * np.tanh(x)
    return o * np.tanh(c), c

h = c = 0.0
for t, (x, f, i, o, say) in enumerate(
    [
        (2, 1, 1, 0, "remember 2"),
        (9, 1, 0, 0, "ignore 9"),
        (9, 1, 0, 0, "ignore 9"),
        (0, 1, 0, 1, "now say it"),
        (0, 0, 0, 1, "forget"),
    ]
):
    h, c = cell(x, h, c, f, i, o)
    print(f"{say:<12} memory {c:.2f}  answer {h:.2f}")
print(
    "slope after 100 steps: simple network",
    f"{.9 ** 100:.0e}",
    "  open door",
    f"{s(6.) ** 100:.2f}",
)
~~~
% A notebook in your bag. You cross out, write in, and only read aloud when asked.
! Start the bias of the forget door at 1, so that at first it remembers. Otherwise it learns long things only slowly.
? Does anyone still use it? || Yes: small devices, streams that never end, time series. It needs only the last state, not the whole past. New state space models such as Mamba take up this idea again.
@ What does the forget door at 1 do? | It keeps everything | It deletes everything | It speaks | It reads || Times 1.
@ Why does the slope not vanish? | The memory is passed on by plus | It is quicker | It has fewer weights | By chance || As with shortcuts.
@ What does a GRU have fewer of? | Doors | Words | Layers | Rows || Two instead of three.

=== n-focal | When most examples are easy: focal loss | 5 | focal loss, class imbalance, hard examples, detection
> Rows the network already knows count hardly at all. So the difficult ones are heard.
& plot: chance for the truth; punishment|normal: 0.1,2.3 0.3,1.2 0.5,0.69 0.7,0.36 0.9,0.1|focal: 0.1,1.87 0.3,0.59 0.5,0.17 0.7,0.03 0.9,0
~~~
import numpy as np

ce = lambda p: -np.log(p)
fl = lambda p, g=2: (1 - p) ** g * ce(p)
print(
    "10,000 easy (0.95) and 20 hard (0.1):  share of the hard ones  normal",
    f"{20 * ce(.1) / (20 * ce(.1) + 10_000 * ce(.95)):.0%}",
    "  focal",
    f"{20 * fl(.1) / (20 * fl(.1) + 10_000 * fl(.95)):.0%}",
)
r = np.random.default_rng(0)
n = 20_000
y = r.random(n) < 0.01
X = np.c_[r.normal(y * 2.2, 1), r.normal(size=(n, 3)), np.ones(n)]
s = lambda z: 1 / (1 + np.exp(-z))

def fit(a):
    w = np.zeros(5)
    for _ in range(1500):
        p = s(X @ w)
        w -= 0.5 * X.T @ (np.where(y, a, 1) * (p - y)) / np.where(y, a, 1).sum()
    p = s(X @ w) > 0.5
    return f"found {p[y].mean():.0%}, right alarms {y[p].mean() if p.any() else 0:.0%}"

for a in (1, 5, 50):
    print("weight of the rare class", a, ":", fit(a))
~~~
% A class where the best always put up their hands. A good teacher asks the others.
! First try the simple way: weights for the classes, or drawing rare ones more often. Often that is enough.
? Where does it come from? || From finding objects. A picture has 100,000 possible boxes and three objects. All those empty boxes, each a little wrong, drowned the three.
@ Chance for the truth 0.9, gamma 2. The factor? | 0.01 | 0.9 | 0.1 | 0.81 || (1 - 0.9)².
@ gamma = 0 gives | the normal loss | no loss | double loss | an error || Nothing is taken off.
@ What gets louder? | Difficult examples | Easy ones | All | Wrong labels only || But also wrong labels, sadly.

=== n-temp | Softmax with temperature | 5 | temperature, softmax, calibration, logits, scaling
> Divide the points before the softmax. Large: everything becomes alike. Small: the first takes all.
& bars: T 0.5: first class 84 | T 1: first class 63 | T 3: first class 43
~~~
import numpy as np

sm = (
    lambda z, T=1: np.exp(np.array(z) / T - max(np.array(z) / T))
    / np.exp(np.array(z) / T - max(np.array(z) / T)).sum()
)
for T in (0.5, 1, 3, 100):
    print("T", T, sm([2, 1, 0.5], T).round(2))
r = np.random.default_rng(0)
n = 5000
true = r.normal(size=(n, 3)) * 1.5
y = np.array([r.choice(3, p=sm(z)) for z in true])
loud = true * 3  # a network that shouts
nll = lambda T: -np.mean(
    [np.log(sm(z, T)[k] + 1e-12) for z, k in zip(loud[:1500], y[:1500])]
)
Ts = np.arange(1, 6.1, 0.5)
T = Ts[np.argmin([nll(t) for t in Ts])]
for t in (1, T):
    p = np.array([sm(z, t) for z in loud])
    print(f"T {t}: claims {p.max(1).mean():.0%}, right {(p.argmax(1) == y).mean():.0%}")
~~~
% The same speaker, shouting or whispering. The words stay the same, but he sounds more or less sure.
! Temperature changes the certainty, never the order. Accuracy stays exactly the same.
? Where do you meet it? || Three times: repairing certainty after training (learned on validation data), the mood of a language model when choosing words, and distillation, where the teacher speaks softly.
@ T very large gives | all classes nearly equal | one class at 100% | an error | 0 || No opinion.
@ What does it never change? | Which class is first | The certainty | The log loss | The entropy || Only the distances.
@ Claims 95%, is right in 80%. T should be | above 1 | below 1 | 0 | negative || Make it quieter.

=== n-shapes | Shape errors: the daily bread | 6 | shape mismatch, reshape, permute, broadcasting, pytorch errors
> Write the shape behind each line. Nine of ten errors disappear while you are writing.
& grid: line ; shape | pictures ; (32, 3, 224, 224) | after the network ; (32, 512, 7, 7) | mean over the area ; (32, 512) | last layer ; (32, 10)
~~~
import numpy as np

x = np.zeros((32, 3, 8, 8))
print(
    "flat but keep the rows:",
    x.reshape(32, -1).shape,
    " channels to the back:",
    x.transpose(0, 2, 3, 1).shape,
)
a = np.arange(6).reshape(2, 3)
print("turn is not reshape:", a.T.tolist(), a.reshape(3, 2).tolist())
p, y = np.random.default_rng(0).normal(size=(32, 1)), np.zeros(32)
print(
    "silent mistake! (32, 1) - (32,) =", (p - y).shape, "  right:", (p[:, 0] - y).shape
)
try:
    np.zeros((32, 512)) @ np.zeros((256, 10))
except ValueError as e:
    print("error:", str(e)[:70])
print(
    "batch, words, heads:",
    np.zeros((4, 10, 512)).reshape(4, 10, 8, 64).swapaxes(1, 2).shape,
)
~~~
% Moving house: write on the box what is inside and to which room it goes.
! The loud errors are harmless. (32, 1) minus (32) gives (32, 32) without a word, and the network learns nonsense.
? What helps against silent ones? || assert x.shape == (B, 512), einops with names (b c h w), and a first run with portions of different sizes: 2, 3, 5, 7. Then nothing fits by chance.
@ (32, 3, 8, 8) flat, keeping the rows? | (32, 192) | (6144) | (96, 64) | (32, 3) || 3 · 8 · 8.
@ (5, 1) minus (5) gives | (5, 5) | (5) | (5, 1) | an error || Silent broadcasting.
@ transpose or reshape for (B, C, H, W) to (B, H, W, C)? | transpose | reshape | both the same | neither || Reshape would mix the pixels.

=== n-curves | Reading training curves | 5 | loss curve, training log, diagnosis, plateau, wandb
> Two lines tell you nearly everything: the loss in training and the loss on new data.
& plot: round; loss|training: 1,2 3,1 6,0.5 10,0.2 15,0.05|new data: 1,2.1 3,1.2 6,0.85 10,0.95 15,1.3
~~~
def doctor(tr, va):
    if any(v != v for v in tr):
        return "NaN: smaller rate, clip the slopes, look for log(0)"
    if tr[-1] > 0.9 * tr[0]:
        return "nothing learned: rate too small, labels mixed up, or slopes missing"
    if tr[-1] > tr[len(tr) // 2] * 1.3:
        return "going up again: rate too large"
    if min(va) < 0.85 * va[-1]:
        return f"learning by heart: stop at round {va.index(min(va)) + 1}, more brakes"
    if tr[-1] < tr[-2] * 0.97:
        return "still falling: train longer"
    return "calm and flat: a larger model or better data"

nan = float("nan")
for t, v in (
    ([2, 1, 0.5, 0.2, 0.05], [2.1, 1.2, 0.9, 1.0, 1.4]),
    ([2.3, 2.3, 2.29, 2.3], [2.3] * 4),
    ([2, 1.5, 1.1, 0.8], [2, 1.6, 1.2, 0.9]),
    ([2, 1, nan], [2, 1, nan]),
    ([2, 0.9, 0.85, 0.85, 0.85], [2, 0.95, 0.9, 0.9, 0.9]),
):
    print([round(x, 2) for x in t], "->", doctor(t, v))
~~~
% A doctor looks at the temperature chart before asking anything.
! A new-data loss below the training loss is normal at the start: dropout is only on in training, and the training loss is a mean over the round.
? What else should you write down? || Learning rate, length of the slopes, the score you care about, time per round, and a few examples with the answer. Pictures of wrong cases find mistakes that no curve shows.
@ Training falls, new data rises. What is it? | Learning by heart | Too small a rate | A perfect run | Bad labels || Stop earlier.
@ The loss stays at 2.30 with 10 classes. Then | it learns nothing | it is done | it is too good | it is overfitting || The log of 10.
@ Both still fall. What do you do? | Go on | Stop | Smaller model | New labels || Not yet finished.

=== n-iou | Boxes: IoU and removing doubles | 5 | iou, nms, object detection, map, bounding box
> IoU: the shared area divided by the whole area. Above 0.5 counts as the same object.
& venn: box you say | true box | shared area
~~~
def iou(a, b):
    w, h = min(a[2], b[2]) - max(a[0], b[0]), min(a[3], b[3]) - max(a[1], b[1])
    s = max(w, 0) * max(h, 0)
    return s / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - s)

print(round(iou((0, 0, 10, 10), (5, 0, 15, 10)), 2), iou((0, 0, 4, 4), (5, 5, 9, 9)))
boxes = [
    (10, 10, 50, 50, 0.9),
    (12, 12, 52, 50, 0.8),
    (60, 60, 90, 90, 0.7),
    (9, 8, 49, 52, 0.6),
    (61, 58, 92, 91, 0.3),
]
keep = []
for b in sorted(boxes, key=lambda b: -b[4]):
    if all(iou(b, k) < 0.5 for k in keep):
        keep.append(b)
print("left over:", keep)
truth = [(11, 11, 50, 50), (60, 60, 90, 90), (0, 80, 20, 99)]
hit = sum(any(iou(t, k) >= 0.5 for k in keep) for t in truth)
print("found", hit, "of", len(truth), " right boxes", hit, "of", len(keep))
~~~
% Five people point at the same dog. You write down one dog.
! Two people standing close together look like one double. Too low a limit removes the second person.
? What does mAP 50-95 mean? || The area under the precision-recall curve, averaged over classes and over IoU limits from 0.5 to 0.95. It rewards boxes that fit exactly.
@ Two equal boxes. The IoU? | 1 | 0.5 | 0 | 2 || All is shared.
@ What does NMS do? | Removes doubles of the same object | Finds objects | Makes boxes larger | Counts classes || The best one stays.
@ Shared 20, areas 60 and 40. The IoU? | 0.25 | 0.2 | 0.5 | 0.33 || 20 / 80.

=== n-dice | Outlining: U-Net and the Dice score | 5 | unet, dice, segmentation, mask, skip connection
> Down to understand what it is, up again to say where it is, with bridges in between.
& flow: large and fine > small and clever > large again | bridges bring the fine lines back
~~~
import numpy as np

g = np.add.outer(np.arange(40.0), 0 * np.arange(40.0)), np.add.outer(
    0 * np.arange(40.0), np.arange(40.0)
)
disc = lambda y, x, r: ((g[0] - y) ** 2 + (g[1] - x) ** 2) < r * r
dice = lambda a, b: 2 * (a & b).sum() / (a.sum() + b.sum())
T = disc(20, 20, 4)
for n, P in (
    ("nothing at all", disc(0, 0, 0)),
    ("a bit to the side", disc(20, 22, 4)),
    ("too large", disc(20, 20, 6)),
    ("exact", T),
):
    print(f"{n:<18} pixels right {(P == T).mean():.1%}   Dice {dice(P, T):.2f}")
small = T[::4, ::4]
back = np.kron(small, np.ones((4, 4), bool))
print("down to a quarter and up again without bridges: Dice", dice(back, T).round(2))
p = np.where(T, 0.6, 0.1)
print("soft Dice loss:", (1 - 2 * (p * T).sum() / (p.sum() + T.sum())).round(2))
~~~
% First you look at the whole picture from far away: "There is a lake." Then you go close and draw its shore.
! A small tumour is 1% of the pixels. "Nothing there" is right in 99% of the pixels. So never judge by pixels.
? Which loss? || Dice plus cross-entropy is a good start: one looks at the shape as a whole, the other at each pixel. For thin things such as vessels there are losses for the edge.
@ What do the bridges bring back? | Fine details | Labels | Colour | Time || They were lost on the way down.
@ Dice of two equal areas without overlap? | 0 | 0.5 | 1 | 2 || Nothing shared.
@ Dice and IoU: which is larger? | Dice | IoU | Always equal | It depends on the size || Except at 0 and 1.

=== n-triplet | Learning what is alike: triplets | 5 | triplet loss, siamese, metric learning, face recognition, embedding
> Three pictures: you, you again, somebody else. The two of you should be closer together.
& flow: you yesterday > close > you today > at least a margin further > a stranger
~~~
import numpy as np

r = np.random.default_rng(0)
d, k = 20, 30
C = np.zeros((k + 20, d))
C[:, :4] = r.normal(0, 1.2, (k + 20, 4))
pic = lambda c: C[c] + r.normal(
    0, np.r_[np.ones(4) * 0.5, np.ones(16) * 1.5], (len(c), d)
)
W = np.eye(d)[:, :6] + r.normal(0, 0.05, (d, 6))

def test():
    a = np.repeat(np.arange(k, k + 20), 20)
    b = a.copy()
    no = k + (a - k + r.integers(1, 20, len(a))) % 20
    A = pic(a) @ W
    return (
        (
            np.linalg.norm(A - pic(b) @ W, axis=1)
            < np.linalg.norm(A - pic(no) @ W, axis=1)
        )
        .mean()
        .round(3)
    )

print("before:", test())
for _ in range(1500):
    a = r.integers(0, k, 64)
    n = (a + r.integers(1, k, 64)) % k
    x, p, q = pic(a), pic(a), pic(n)
    u, v = (x - p) @ W, (x - q) @ W
    on = ((u**2).sum(1) - (v**2).sum(1) + 1 > 0)[:, None]
    W -= 0.01 * 2 * ((x - p).T @ (u * on) - (x - q).T @ (v * on)) / 64
print("after, with people never seen in training:", test())
~~~
% At a reunion after 20 years: the same eyes. Hair and clothes do not count.
! Most triplets are too easy and teach nothing. Look for hard ones: strangers who look like you.
? Why not simply one class for each person? || Then each new employee would need new training. With distances you store one picture and compare. Today one often trains with many negatives at once (InfoNCE), it is steadier.
@ What are the three? | Anchor, same, other | Three classes | Three networks | Three layers || a, p, n.
@ What does the margin demand? | A minimum distance | More data | A smaller network | Equal lengths || Not only a hair closer.
@ A new person comes. What do you do? | Store the picture's numbers | Train again | Add a class | Nothing works || Compare distances.

=== n-distillh | A small pupil learns from a large teacher | 5 | knowledge distillation, teacher student, soft targets, temperature
> The teacher does not only say "cat". He says "cat, a bit like a lynx, not at all like a car".
& flow: picture > teacher: 0.8 cat, 0.19 lynx, 0.01 car > pupil copies all of it
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.ensemble import ExtraTreesClassifier as E

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
o = r.permutation(len(y))
X, y = X[o], y[o]
T, t = X[1200:], y[1200:]
few = 60
free = X[:1200]
sm = lambda z: (lambda e: e / e.sum(1, keepdims=True))(
    np.exp(z - z.max(1, keepdims=True))
)

def pupil(A, P):
    W = np.zeros((64, 10))
    b = np.zeros(10)
    for _ in range(600):
        g = sm(A @ W + b) - P
        W -= 0.5 * (A.T @ g / len(A) + 1e-3 * W)
        b -= 0.5 * g.mean(0)
    return round(float(((T @ W + b).argmax(1) == t).mean()), 3)

teacher = E(200, random_state=0).fit(
    np.r_[X[60:1200], X[60:1200] + r.normal(0, 0.05, (1140, 64))],
    np.tile(y[60:1200], 2),
)
q = teacher.predict_proba(free)
print("large teacher (200 trees, all labels):", round(teacher.score(T, t), 3))
print("pupil, 60 pictures, only the name     ", pupil(X[:few], np.eye(10)[y[:few]]))
print("pupil, 60 pictures, teacher's opinion ", pupil(X[:few], q[:few]))
print("pupil, 1,200 pictures, teacher's opinion", pupil(free, q))
~~~
% A master cook does not only say "good". She says "nearly, a bit too much salt, but the idea with the lemon was right".
! The pupil also learns the teacher's mistakes and prejudices.
? What do people mean by distillation with language models? || Often simply: a large model writes answers, and a small one is trained on them. Look at the terms of use, many providers forbid it.
@ What is in the soft labels? | How alike the classes are | Only the winner | The weights | The pictures || "A bit like a lynx".
@ What do you gain? | A small, quick model | A larger model | Labels for free only | Nothing || For phones and servers.
@ Does the pupil need labels? | Not necessarily, the teacher gives them | Always | Only names | Twice as many || Unlabelled pictures are enough.

=== n-fixmatch | Few labels, many pictures: teaching itself | 6 | semi-supervised, pseudo label, fixmatch, consistency, unlabeled
> If it is very sure about the easy version, it must say the same about the difficult version.
& flow: unlabelled picture > slightly changed: "dog, 97%" > strongly changed: must also be "dog"
~~~
import numpy as np
from sklearn.datasets import load_digits

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(3)
o = r.permutation(len(y))
X, y = X[o], y[o]
U, T, t = X[:1200], X[1200:], y[1200:]
L = np.concatenate([np.where(y[:1200] == c)[0][:4] for c in range(10)])
sm = lambda z: (lambda e: e / e.sum(1, keepdims=True))(
    np.exp(z - z.max(1, keepdims=True))
)
hard = lambda x: x * (r.random(x.shape) > 0.3) + r.normal(0, 0.1, x.shape)

def run(use, tau=0.9):
    q = np.random.default_rng(0)
    W, V = q.normal(0, 0.1, (64, 64)), q.normal(0, 0.1, (64, 10))
    used = ok = 0

    def step(x, P, m, lr=0.3):
        nonlocal W, V
        H = np.maximum(x @ W, 0)
        g = (sm(H @ V) - P) * m[:, None] / len(x)
        gW = x.T @ ((g @ V.T) * (H > 0))
        V -= lr * H.T @ g
        W -= lr * gW

    for s in range(2500):
        i = r.choice(L, 32)
        step(hard(X[i]), np.eye(10)[y[i]], np.ones(32))
        if use and s > 300:
            j = r.integers(0, 1200, 96)
            p = sm(np.maximum(U[j] @ W, 0) @ V)
            m = p.max(1) > tau
            used += m.sum()
            ok += (p.argmax(1) == y[j])[m].sum()
            step(hard(U[j]), np.eye(10)[p.argmax(1)], m * 1.0)
    return ((np.maximum(T @ W, 0) @ V).argmax(1) == t).mean().round(3), (
        f"own labels right: {ok / used:.0%}" if used else ""
    )

print("40 labels only:           ", *run(False))
print("plus 1,200 without labels:", *run(True))
~~~
% You learn a language from ten sentences with a teacher, then from a thousand films. What you are sure of helps you with the rest.
! If it is sure and wrong, it convinces itself more and more. So: high limit, and a watchful eye on each class.
? What does "consistency" mean? || A picture stays a dog if you turn it, darken it or cut it. This knowledge costs no labels, and it is what the method really teaches.
@ Which pictures get an own label? | Only those it is very sure about | All | None | The first ten || For example above 95%.
@ From which version does the label come? | The slightly changed one | The strongly changed one | The original paper | The test || The easy one is the teacher.
@ What is the danger? | Confirming its own mistakes | Too many labels | Too slow | No danger || Confirmation bias.

=== n-mae | Learning by filling gaps in pictures | 5 | masked autoencoder, mae, dino, self-supervised, patches
> Hide three quarters of the picture and let the network paint it in. For that it must understand what it sees.
& grid: seen, ?, ?, ? | ?, ?, seen, ? | ?, seen, ?, ? | ?, ?, ?, seen
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import Ridge, LogisticRegression as L

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
T = slice(1300, None)
pat = np.arange(64).reshape(8, 8)
P = [pat[i : i + 2, j : j + 2].ravel() for i in range(0, 8, 2) for j in range(0, 8, 2)]
hide = np.concatenate([P[k] for k in r.permutation(16)[:8]])
see = np.setdiff1d(np.arange(64), hide)
m = Ridge(1.0).fit(X[:1300][:, see], X[:1300][:, hide])
G = X.copy()
G[:, hide] = m.predict(X[:, see])
print(
    "error in the hidden half: mean picture",
    np.abs(X[T][:, hide] - X[:1300][:, hide].mean(0)).mean().round(3),
    "  painted in",
    np.abs(X[T][:, hide] - G[T][:, hide]).mean().round(3),
)
show = lambda v: [
    "".join(" .:*#"[int(min(max(c, 0), 0.99) * 5)] * 2 for c in row)
    for row in v.reshape(8, 8)
]
h = X[1301].copy()
h[hide] = 0
for a, b, c in zip(show(h), show(G[1301]), show(X[1301])):
    print(a, "|", b, "|", c)
~~~
% A torn photo of your grandmother. You know how it goes on, because you know her.
! If you hide too little, the network simply copies the neighbouring pixels and understands nothing. 75% is a good value for pictures.
? MAE or DINO? || MAE paints pixels and is excellent if you fine-tune afterwards. DINO compares two cut-outs of the same picture and gives numbers that are useful at once, without fine-tuning, for searching and grouping.
@ Why hide so much? | So that copying is not enough | To save paper | For privacy | By mistake || It must understand.
@ How many labels does it need? | None | One per picture | Ten | All || The picture is its own answer.
@ What do you keep afterwards? | The part that sees | The part that paints | Both always | The mask || The encoder.

=== n-ema | A calm copy of the network | 5 | ema, exponential moving average, swa, weight averaging, snapshot
> Keep a second network that follows the first one slowly. It wobbles less and is usually better.
& plot: step; distance to the best|training: 0,4 10,1 20,1.4 30,0.7 40,1.3 50,0.8 60,1.2|calm copy: 0,4 10,2 20,1.2 30,0.7 40,0.4 50,0.3 60,0.3
~~~
import numpy as np

r = np.random.default_rng(0)
X = r.normal(size=(400, 10))
w0 = r.normal(size=10)
y = X @ w0 + r.normal(0, 1, 400)
best = np.linalg.lstsq(X, y, rcond=None)[0]
w, e, t = np.zeros(10), np.zeros(10), 0
D = {"training": [], "calm copy": []}
for s in range(3000):
    i = r.integers(0, 400, 4)
    w -= 0.05 * X[i].T @ (X[i] @ w - y[i]) / 2
    t += 1
    d = min(0.995, (1 + t) / (10 + t))
    e = d * e + (1 - d) * w
    if s > 1000:
        D["training"].append(np.linalg.norm(w - best))
        D["calm copy"].append(np.linalg.norm(e - best))
for k, v in D.items():
    print(f"{k:<10} distance to the best: {np.mean(v):.3f}")
print(
    "0.999 remembers about",
    round(1 / (1 - 0.999)),
    "steps,  0.9999 about",
    round(1 / (1 - 0.9999)),
)
~~~
% A dog runs left and right of the path. Its owner walks straight on. Take the owner's way.
! At the start the copy is far behind. Let it follow quickly first, then slowly. And judge the copy, not the original.
? What is SWA? || The mean over the networks of the last rounds. The same idea, more simply. And if you average several fine-tuned models, it is called "model soup" and also works surprisingly often.
@ Which network do you use at the end? | The calm copy | The original | Both | The first || It is saved separately.
@ 0.999: how much of the new one comes in per step? | 0.1% | 99.9% | 1% | 10% || 1 - 0.999.
@ Where is it almost obligatory? | Diffusion models | Linear regression | k-means | SQL || The pictures get much better.

=== n-tta | Asking several times: test-time augmentation | 5 | test time augmentation, tta, ensemble, averaging
> Show the network the same picture a few times, slightly changed, and take the mean of the answers.
& flow: picture > as it is, moved left, moved right, brighter > four answers > mean
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression as L

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
T, t = X[1200:], y[1200:]
m = L(max_iter=600, C=1.0).fit(X[:1200], y[:1200])
dirty = T + r.normal(0, 0.35, T.shape)
look = (
    lambda: dirty.reshape(-1, 8, 8)
    * (r.random((len(T), 8, 8)) > 0.15)
    * r.uniform(0.8, 1.2, (len(T), 1, 1))
)  # small harmless changes
P = [m.predict_proba(look().reshape(len(T), -1)) for _ in range(9)]
A = np.mean(P, 0)
print(
    "one look:",
    np.mean([(p.argmax(1) == t).mean() for p in P]).round(3),
    "  mean of nine looks:",
    (A.argmax(1) == t).mean().round(3),
)
same = (np.array(P).argmax(2) == A.argmax(1)).mean(0)
bad = A.argmax(1) != t
print(
    "all looks agree: wrong in",
    f"{bad[same == 1].mean():.0%}",
    "  they disagree: wrong in",
    f"{bad[same < 1].mean():.0%}",
)
~~~
% You hold a banknote against the light, turn it, feel it. Three looks instead of one.
! Only change what does not change the answer. A 6 turned upside down is a 9.
? Is it worth it? || Five looks cost five times the time for perhaps half a point. In competitions and medicine yes, in an app for millions rather no.
@ What is averaged? | The answers | The pictures | The weights | The labels || Each look gives one answer.
@ Which change is wrong for digits? | Turning by 180 degrees | A small shift | A bit brighter | A bit larger || 6 and 9.
@ The answers disagree strongly. What does that tell you? | It is unsure here | It is right | The picture is large | Nothing || A cheap warning sign.

=== n-fp16 | Short numbers: 16 bits and fewer | 5 | mixed precision, fp16, bfloat16, loss scaling, overflow
> Half as many bits: half the memory, about twice the speed, and a few traps.
& grid: type, largest, exact digits | 32 bit, 3e38, 7 | fp16, 65,504, 3 | ==bf16==, 3e38, 2 to 3 | int8, 127, whole numbers
~~~
import numpy as np, warnings

warnings.simplefilter("ignore")
f = np.float16
print(
    "too large:",
    f(300) * f(300),
    "  too small:",
    f(1e-5) * f(1e-3),
    "  swallowed: 2048 + 1 =",
    f(2048) + f(1),
)

def bf(x):
    return (np.asarray(x, np.float32).view(np.uint32) & 0xFFFF0000).view(np.float32)

print(
    "bf16: 300 * 300 =",
    bf(np.array([90000.0]))[0],
    " tiny values stay:",
    bf(np.array([1e-8]))[0],
    " but 1.004 becomes",
    bf(np.array([1.004]))[0],
)
g = 1e-5 * np.random.default_rng(0).random(1000) * 1e-3
print(
    "slopes that become 0 in fp16:",
    f"{(g.astype(f) == 0).mean():.0%}",
    "  scaled by 65,536 first:",
    f"{((g * 65536).astype(f) == 0).mean():.0%}",
)
~~~
% Notes in shorthand. Quicker and shorter. But for the bank account you write out every digit.
! Sums, softmax and the loss stay in 32 bits. autocast in PyTorch looks after that.
? fp16 or bf16? || bf16 has the same range as 32 bits, so nothing overflows and no scaling is needed. New cards can do it: take it. Large models today are often trained in even fewer bits (FP8).
@ 300 · 300 in fp16? | Endless | 90,000 | 0 | 65,504 || The largest is 65,504.
@ What is loss scaling for? | Saving tiny slopes | A better loss | Smaller models | Colour || Make them larger first.
@ bf16 against fp16: | more range, fewer digits | more digits, less range | both the same | only for text || As wide as 32 bit.

=== n-ctc | Reading without knowing where the letters are: CTC | 5 | ctc, alignment, speech recognition, handwriting, blank
> The network may say a letter many times or say "nothing". Merge equal ones, remove the nothing.
& flow: h h - e l l - l o > merge > h - e l - l o > without "-" > h e l l o
~~~
import numpy as np
from itertools import groupby, product

clean = lambda s: "".join(k for k, _ in groupby(s) if k != "-")
print(clean("hhh-ee-lll-ll-oo"), clean("hheelllloo"))
A = "-ab"
P = np.array([[0.6, 0.3, 0.1], [0.4, 0.5, 0.1], [0.6, 0.1, 0.3], [0.3, 0.1, 0.6]])

def ctc(word):  # chance of the word over all ways to write it
    L = [0]
    [L.extend([A.index(c), 0]) for c in word]
    a = np.zeros(len(L))
    a[:2] = P[0, L[:2]]
    for t in range(1, 4):
        b = np.zeros_like(a)
        [
            b.__setitem__(
                j,
                P[t, L[j]]
                * (
                    a[j]
                    + (a[j - 1] if j else 0)
                    + (a[j - 2] if j > 1 and L[j] != 0 and L[j] != L[j - 2] else 0)
                ),
            )
            for j in range(len(L))
        ]
        a = b
    return a[-1] + (a[-2] if len(L) > 1 else 0)

print(
    "chance of ab:",
    ctc("ab").round(4),
    " all ways tried:",
    round(
        sum(
            np.prod([P[t, A.index(c)] for t, c in enumerate(w)])
            for w in product(A, repeat=4)
            if clean(w) == "ab"
        ),
        4,
    ),
)
print(
    "greedy:",
    clean("".join(A[i] for i in P.argmax(1))),
    "  words by chance:",
    sorted(
        ((ctc(w).round(3).item(), w) for w in ("", "a", "b", "ab", "ba", "aab")),
        reverse=True,
    )[:3],
)
~~~
% Someone speaks slooowly. You hear "helloooo" and still write one o.
! For a real double letter there must be a "nothing" between: l - l. Otherwise the two are merged.
? What is the alternative? || Whisper and others write the text step by step with attention, like a language model. They can also invent text in silence. CTC cannot, and it works live, while someone is still speaking.
@ "aa-ab" becomes | aab | ab | aaab | a || a, a, b.
@ What does it not need? | Where in the sound each letter is | The text | The sound | A network || That is the point.
@ What is the blank for? | Pauses and double letters | Spaces only | Mistakes | The end || "Nothing new here."

=== n-tcn | Looking back with holes: temporal convolutions | 6 | tcn, wavenet, dilated causal convolution, sequence, time series
> Filters that only look back, with larger and larger gaps: 1, 2, 4, 8. So few layers see far.
& cells: x . . . x . . . x . x x *now* | layer 1: gap 1, layer 2: gap 2, layer 3: gap 4
~~~
import numpy as np

r = np.random.default_rng(0)

def conv(x, k, d):
    return np.array(
        [
            sum(k[j] * (x[t - j * d] if t >= j * d else 0) for j in range(len(k)))
            for t in range(len(x))
        ]
    )

x = np.zeros(40)
x[5] = 1
h = x
for d in (1, 2, 4, 8):
    h = conv(h, [1, 1], d)
print(
    "one spike at 5 is felt until",
    np.nonzero(h)[0].max(),
    " and never before",
    np.nonzero(h)[0].min(),
)
print(
    "layers to see 1,000 steps back: with gaps",
    int(np.ceil(np.log2(1000))),
    "  without",
    999,
)
s = (
    np.sin(np.arange(900) / 25)
    + 0.5 * np.sin(np.arange(900) / 4)
    + r.normal(0, 0.1, 900)
)

def feat(lags):
    return np.stack([s[64 - l : -1 - l] for l in lags], 1), s[65:]

for n, lags in (
    ("the last 7 values", range(7)),
    ("7 values with gaps", (0, 1, 2, 4, 8, 16, 32)),
):
    A, y = feat(lags)
    w = np.linalg.lstsq(A[:600], y[:600], rcond=None)[0]
    print(f"{n:<19} error {np.abs(A[600:] @ w - y[600:]).mean():.3f}")
~~~
% Looking for a photo: the last minute exactly, the last hour roughly, last year only by season.
! One step to the right by mistake, and the network sees the value it is supposed to guess. Test it with a spike.
? TCN, LSTM or transformer? || TCN: quick, all steps at once, fixed view back. LSTM: any length, one after the other. Transformer: looks anywhere, needs more data. For many series a simple table with boosting is still a good rival.
@ What does causal mean? | Only looks back | Has a cause | Looks forward | Is random || No peeking.
@ Gaps 1, 2, 4, 8 with 2 values each see | 16 steps | 8 | 4 | 30 || 1 + 1 + 2 + 4 + 8.
@ The advantage over an LSTM? | All steps at the same time | No training needed | Endless memory | No layers || Quick on a GPU.

=== n-mdn | Several answers are right: mixture density networks | 5 | mixture density network, multimodal, uncertainty, probabilistic output
> If the truth is "left or right", the mean "straight on" is wrong. So let it predict several hills.
& plot: x; y|dots data: 1,1 1,5 2,1.3 2,4.8 3,1.2 3,5.1 4,1 4,5|~plain network: 1,3 4,3.1
~~~
import numpy as np

r = np.random.default_rng(0)
n = 1500
x = r.uniform(-1, 1, n)
side = r.random(n) < 0.5 + 0.4 * x
y = np.where(side, 2, -2) + 0.5 * x + r.normal(0, 0.3, n)
A = np.c_[np.ones(n), x]
w = np.linalg.lstsq(A, y, rcond=None)[0]
print(
    "plain model at x = 0:",
    w[0].round(2),
    "  values that are really there near it:",
    (abs(y[abs(x) < 0.1] - w[0]) < 0.8).sum(),
    "of",
    (abs(x) < 0.1).sum(),
)
K = 2
M, S, G = np.array([[1.0, 0], [-1, 0]]).T, np.zeros((2, K)), np.zeros((2, K))
for _ in range(3000):
    m, s, l = A @ M, np.exp(A @ S), A @ G
    p = np.exp(l - l.max(1, keepdims=True))
    p /= p.sum(1, keepdims=True)
    d = p * np.exp(-0.5 * ((y[:, None] - m) / s) ** 2) / s
    q = d / d.sum(1, keepdims=True)
    z = (y[:, None] - m) / s
    M += 0.05 * A.T @ (q * z / s) / n
    S += 0.05 * A.T @ (q * (z**2 - 1)) / n
    G += 0.3 * A.T @ (q - p) / n
for v in (-0.8, 0, 0.8):
    a = np.array([1, v])
    l = np.exp(a @ G)
    print(
        f"x = {v:>4}: ",
        "  or  ".join(
            f"{(a @ M)[k]:.1f} ± {np.exp(a @ S)[k]:.1f} ({l[k] / l.sum():.0%})"
            for k in range(K)
        ),
    )
~~~
% A tree in front of the skis. Left is good, right is good. The mean of both is the tree.
! With too many hills some die out or become needle-thin on a single point. Give the spread a lower limit.
? What do people do today for complicated answers? || Diffusion or flow matching: they can draw any shape, for example the movement of a robot arm. For one or two numbers mixtures are quicker and easier to read.
@ Data at +2 and -2. What does the squared error predict? | 0 | 2 | -2 | both || The mean, where nothing is.
@ What does an MDN give out? | Shares, middles, spreads | One number | A class | A picture || For each hill.
@ When do you need it? | When several answers are right | Always | With classes | With little data || One question, two answers.

=== n-deepsets | When the order does not matter: sets | 5 | deep sets, permutation invariance, point cloud, pooling, set transformer
> Look at each thing alone, add everything up, then decide. So the order cannot matter.
& flow: each thing > the same small network > add up > second network > answer
~~~
import numpy as np
from sklearn.neural_network import MLPRegressor as M

r = np.random.default_rng(0)
n = 1500
X = r.uniform(0, 1, (n, 6))
y = X.max(1) - X.min(1)
mix = lambda X: r.permuted(X, axis=1)  # the spread of a basket of six numbers
m = M(
    hidden_layer_sizes=(64, 64), max_iter=300, early_stopping=True, random_state=0
).fit(X[:300], y[:300])
a, b = m.predict(X[300:]), m.predict(mix(X[300:]))
print(
    "plain network: error",
    np.abs(a - y[300:]).mean().round(3),
    "  same basket in another order: answer changes by",
    np.abs(a - b).mean().round(3),
)

def phi(X):
    c = np.linspace(0, 1, 20)
    return np.concatenate(
        [
            np.exp(-(((X[:, :, None] - c) / 0.08) ** 2)).sum(1),
            np.exp(-(((X[:, :, None] - c) / 0.08) ** 2)).max(1),
        ],
        1,
    )

from sklearn.linear_model import Ridge

s = Ridge(0.1).fit(phi(X[:300]), y[:300])
a, b = s.predict(phi(X[300:])), s.predict(phi(mix(X[300:])))
print(
    "sum over the things: error",
    np.abs(a - y[300:]).mean().round(3),
    "  other order: changes by",
    np.abs(a - b).mean().round(6),
)
print("eight things instead of six also fit:", phi(r.random((2, 8))).shape)
~~~
% A shopping basket. Whether you put the milk or the bread in first does not change the bill.
! Simply putting the things side by side into a normal network makes it learn all orders one by one. A waste.
? And if the things have to do with each other? || Then attention without position numbers: each thing looks at all others, and the order still does not matter. This is a set transformer. Networks for point clouds do similar things.
@ What makes it independent of the order? | The sum (or the largest) | Sorting the labels | More layers | Dropout || a + b = b + a.
@ Another advantage? | Any number of things | Fewer data types | No training | Exact results || 6 or 8, it fits.
@ Where is the order important? | Sentences | Baskets | Point clouds | Teams || "Dog bites man".

=== n-video | Pictures that move | 6 | video, 3d convolution, two stream, slowfast, temporal
> A video is a stack of pictures. The question is how the network sees the movement between them.
& grid: way ; idea ; cost | mean of single pictures ; no movement ; small | difference of neighbours ; movement ; small | 3D filters ; space and time ; large | attention over space and time ; everything ; very large
~~~
import numpy as np

r = np.random.default_rng(0)

def clip(d):
    v = np.zeros((8, 16))
    p = r.integers(16)
    [v.__setitem__((t, (p + d * t) % 16), 1) for t in range(8)]
    return v + r.normal(0, 0.15, v.shape)

D = r.choice([-1, 1], 400)
V = np.array([clip(d) for d in D])
one = V.mean(1)
score = (
    lambda F: (
        (
            np.c_[F, np.ones(400)][200:]
            @ np.linalg.lstsq(np.c_[F, np.ones(400)][:200], D[:200], rcond=None)[0]
            > 0
        )
        == (D[200:] > 0)
    )
    .mean()
    .round(2)
)
print("left or right?  mean of the pictures:", score(one))
right = (V[:, 1:] * np.roll(V[:, :-1], 1, 2)).sum((1, 2))
left = (V[:, 1:] * np.roll(V[:, :-1], -1, 2)).sum((1, 2))
print("compare neighbours in time:", score(np.c_[right, left]))
print(
    "one minute, 30 pictures/s, 224 x 224:",
    f"{60 * 30 * 224 * 224 * 3 / 1e6:.0f} million numbers",
    "  8 pictures only:",
    f"{8 * 224 * 224 * 3 / 1e6:.1f}",
)
~~~
% A flip book. Each page alone is a drawing. Only when you flick through does the horse run.
! Often a single picture already gives it away: a swimming pool means swimming. Then the network has learned nothing about movement.
? How do you save work? || Few pictures: 8 to 32 spread over the clip. First space, then time, not both at once. And take a network that has been taught with many videos.
@ What does the mean of all pictures lose? | The movement | The colours | The objects | The size || The order in time.
@ How do you test if it understands movement? | Play it backwards or shuffled | Make it larger | Black and white | Turn the sound off || The answer should change.
@ What do you save on first? | The number of pictures | The labels | The classes | The seeds || Neighbours are nearly equal.

=== n-audionet | Recognising sounds with an image network | 6 | audio classification, mel spectrogram, specaugment, wav2vec
> Turn the sound into a picture of tones over time, and use an image network.
& flow: wave > spectrogram > squeeze the tones as the ear does > network > "dog barks"
~~~
import numpy as np

r = np.random.default_rng(0)
sr = 4000
t = np.arange(sr) / sr

def sound(k):
    f = r.uniform(300, 900)
    if k == 0:
        x = np.sin(2 * np.pi * f * t)  # steady tone
    elif k == 1:
        x = np.sin(2 * np.pi * (f * t + 300 * t**2))  # rising siren
    else:
        x = np.sin(2 * np.pi * f * t) * (np.sin(2 * np.pi * 6 * t) > 0)  # beeping
    return np.roll(x, r.integers(sr)) + r.normal(0, 0.5, sr)

def spec(x):
    F = np.abs(
        np.fft.rfft(
            np.lib.stride_tricks.sliding_window_view(x, 256)[::128] * np.hanning(256),
            axis=1,
        )
    )
    return np.log1p(F[:, 10:120])

def look(x):
    S = spec(x)
    top = np.array([np.convolve(row, np.ones(3), "same").argmax() for row in S])
    loud = S.max(1)
    return [
        np.abs(np.diff(top)).clip(0, 8).mean(),
        np.median(np.diff(top[::4])),
        loud.std(),
        np.percentile(loud, 90) - np.percentile(loud, 10),
    ]

K = r.integers(0, 3, 300)
from sklearn.ensemble import RandomForestClassifier as RF

W = [sound(k) for k in K]
S = np.array([look(x) for x in W])
print(
    "raw wave:",
    RF(60, random_state=0)
    .fit([x[::8] for x in W[:200]], K[:200])
    .score([x[::8] for x in W[200:]], K[200:]),
)
print(
    "from the picture of tones:",
    RF(60, random_state=0).fit(S[:200], K[:200]).score(S[200:], K[200:]),
)
mel = lambda f: 2595 * np.log10(1 + f / 700)
print(
    "for the ear 100 to 200 Hz is",
    round(mel(200) - mel(100)),
    "steps, 5000 to 5100 Hz only",
    round(mel(5100) - mel(5000)),
)
~~~
% You do not read a song from the needle on the record, but from the sheet music.
! Up and down in this picture is not like in a photo. A shifted cat is a cat, a shifted tone is another tone.
? What helps with little data? || Cover strips of time and tones (SpecAugment), mix in noise, take a network trained on many sounds. For speech start from ready-made ones such as Whisper or wav2vec.
@ What does the mel scale copy? | The human ear | The microphone | The voice | The loudspeaker || Fine below, rough above.
@ What is a spectrogram? | A picture of tones over time | A photo of a wave | A text | A list of words || Then image networks can do it.
@ What does SpecAugment do? | Covers strips | Makes it louder | Translates | Cuts the sound in half || Masks in time and tone.

=== n-domain | From drawings to photos: changing the domain | 6 | domain adaptation, domain shift, coral, adversarial, target domain
> Bring both kinds of pictures into the same shape, so that what was learned on one fits the other.
& flow: photos with labels > same way of seeing | drawings without labels > same way of seeing
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression as L

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
A, a, B, b = X[:900], y[:900], X[900:], y[900:]
B = (
    (1 - B) * 0.5 + 0.3 + r.normal(0, 0.05, B.shape)
)  # the new camera: negative, pale, noisy
m = L(max_iter=500, C=1.0).fit(A, a)
print(
    "same camera:",
    m.score(X[900:], b).__round__(2),
    "  new camera:",
    round(m.score(B, b), 2),
)
z = lambda V: (V - V.mean(0)) / (V.std(0) + 0.1)
m = L(max_iter=500, C=0.1).fit(z(A), a)
print(
    "each pixel to mean 0, spread 1:",
    round(m.score(z(B), b), 2),
    "  ... and dark/bright swapped back:",
    round(m.score(z(-B), b), 2),
)
inv = np.concatenate([A, 1 - A, (1 - A) * 0.6 + 0.2])
m = L(max_iter=500, C=1.0).fit(inv, np.tile(a, 3))
print("practised with negatives:", round(m.score(B, b), 2))
~~~
% You can read. Then you come to Greece. The idea of reading is the same, the letters are not.
! Equal averages are not equal meaning. If the new place has quite different shares of classes, bringing them together does harm.
? What are the ways? || 1. Practise with many kinds of changes (colour, blur, style). 2. Adjust mean and spread for each camera. 3. A second network that tries to tell the two apart, and the first one learns to prevent that. 4. Some hundred labels from the new place. The last is often the cheapest.
@ New camera, no labels. A quick first try? | Mean and spread per camera | New network | Ten times the epochs | Delete it || Adjust the statistics.
@ What does the adversarial way want? | That nobody can tell the two apart | That one wins | More noise | Better labels || A shared way of seeing.
@ What helps most in practice? | A few labels from the new place | More layers | A larger rate | Another seed || Even 100 help.

=== n-dqn | A network learns to play: DQN | 5 | dqn, deep q-learning, replay buffer, target network
> Guess the worth of each move with a network, and learn from old scenes mixed together.
& cycle: play > store the scene > draw 32 old ones > correct the guess > play
~~~
import numpy as np

r = np.random.default_rng(0)
N = 7  # catch the falling ball: positions 0 to 6

def feat(b, h, p):
    x = np.zeros(2 * N + N)
    x[np.clip(b - p, -N + 1, N - 1) + N - 1] = 1
    x[2 * N + h] = 1
    return x

W, V = r.normal(0, 0.1, (3 * N, 32)), np.zeros((32, 3))
Wt, Vt = W.copy(), V.copy()
mem, res = [], []
for ep in range(1500):
    b, p = r.integers(N, size=2)
    for h in range(N - 1, -1, -1):
        x = feat(b, h, p)
        a = (
            r.integers(3)
            if r.random() < max(0.05, 1 - ep / 700)
            else (np.maximum(x @ W, 0) @ V).argmax()
        )
        p = int(np.clip(p + a - 1, 0, N - 1))
        R = (1.0 if p == b else -1.0) if h == 0 else 0.0
        mem.append((x, a, R, feat(b, max(h - 1, 0), p), h == 0))
        if len(mem) > 500:
            k = r.integers(max(0, len(mem) - 5000), len(mem), 32)
            X, A, RR, Y, D = map(np.array, zip(*[mem[j] for j in k]))
            H = np.maximum(X @ W, 0)
            q = H @ V
            t = RR + 0.95 * (np.maximum(Y @ Wt, 0) @ Vt).max(1) * ~D
            e = np.zeros((32, 3))
            e[np.arange(32), A] = (q[np.arange(32), A] - t) / 32
            gW = X.T @ ((e @ V.T) * (H > 0))
            V -= 0.3 * H.T @ e
            W -= 0.3 * gW
    if ep % 20 == 0:
        Wt, Vt = W.copy(), V.copy()
    res.append(R > 0)
print(
    "caught: first 200",
    np.mean(res[:200]).round(2),
    "  last 200",
    np.mean(res[-200:]).round(2),
)
~~~
% A goalkeeper who watches old scenes in the evening, not only today's match.
! Without the store it only learns from the last seconds and forgets the rest. Without the second, frozen network it runs after its own tail.
? What does the frozen network do? || The goal contains the guess of the network itself. If both change at once, it swings itself up. So the goal is taken from a copy that is renewed only now and then.
@ What is in the store? | State, move, reward, next state | Only wins | Pictures of the player | The weights || Scenes.
@ Why mix old scenes? | Neighbouring ones are too alike | To save space | To forget | For fun || Like shuffling data.
@ Which moves can DQN handle? | A few fixed ones | Any angle | Texts | None || For smooth moves other methods.

=== n-ppo | Learning the moves directly: policy gradient and PPO | 5 | policy gradient, reinforce, ppo, advantage, actor critic
> Make moves that went better than expected more likely, but never too much at once.
& flow: play a while > better or worse than expected? > shift the chances a little > play again
~~~
import numpy as np

r = np.random.default_rng(0)
true = np.array([0.2, 0.5, 0.8, 0.3])
sm = lambda z: np.exp(z - z.max()) / np.exp(z - z.max()).sum()

def train(kind, lr, seed):
    r = np.random.default_rng(seed)
    z = np.zeros(4)
    base = 0.0
    worst = 1.0
    for it in range(60):
        p0 = sm(z)
        a = r.choice(4, 32, p=p0)
        R = (r.random(32) < true[a]) * 1.0 + 5
        A = R - (R.mean() if kind != "plain" else 0)
        for _ in range(8 if kind == "ppo" else 1):
            p = sm(z)
            ratio = p[a] / p0[a]
            w = (
                A * ratio * ~(((ratio > 1.2) & (A > 0)) | ((ratio < 0.8) & (A < 0)))
                if kind == "ppo"
                else A
            )
            z = z + lr * ((np.eye(4)[a] - p) * w[:, None]).mean(0)
    return sm(z) @ true

for k, lr in (("plain", 0.5), ("with expectation", 2.0), ("ppo", 2.0)):
    v = [train(k, lr, s) for s in range(40)]
    print(
        f"{k:<17} mean {np.mean(v):.2f}   worst run {min(v):.2f}   (best possible 0.80)"
    )
~~~
% A coach: "That was better than usual, do more of it. But do not change your whole technique overnight."
! The result alone says little: 5 points can be good or bad. Compare with what was expected there (advantage).
? Where does everybody use it today? || In teaching language models with human judgement: the text is the move, a reward model gives the points. GRPO is a simpler relative without the second network for expectations.
@ What does PPO prevent? | Too large changes at once | Too much data | Rewards | Randomness || Ratio between 0.8 and 1.2.
@ Better than expected by 0.3. The move becomes | more likely | less likely | forbidden | equal || Advantage plus.
@ Difference to DQN? | It learns the chances of the moves directly | It needs no reward | It knows the rules | It is only for chess || Also for smooth moves.

=== n-flows | Stretching a bell into any shape: normalising flows | 5 | normalizing flow, realnvp, coupling, likelihood, invertible
> A chain of steps that can all be undone. So you can draw samples and also work out exact chances.
& flow: bell > step 1 > step 2 > ... > data | and back again, exactly
~~~
import numpy as np

r = np.random.default_rng(0)
n = 3000
a = r.normal(size=n)
X = np.c_[a * 1.5, a**2 - 1 + r.normal(0, 0.3, n)]  # a banana
f = lambda x: np.c_[np.ones(len(x)), x, x**2]
W, S = np.zeros(3), np.zeros(3)
m, s = X[:, 0].mean(), X[:, 0].std()
for _ in range(3000):
    F = f(X[:, 0])
    t, l = F @ W, F @ S
    z = (X[:, 1] - t) * np.exp(-l)
    W += 0.02 * F.T @ (z * np.exp(-l)) / n
    S += 0.02 * F.T @ (z**2 - 1) / n
fwd = lambda Z: (lambda x: np.c_[x, Z[:, 1] * np.exp(f(x) @ S) + f(x) @ W])(
    Z[:, 0] * s + m
)
inv = lambda X: np.c_[
    (X[:, 0] - m) / s, (X[:, 1] - f(X[:, 0]) @ W) * np.exp(-f(X[:, 0]) @ S)
]
lp = (
    lambda X: -0.5 * (inv(X) ** 2).sum(1)
    - np.log(2 * np.pi)
    - np.log(s)
    - f(X[:, 0]) @ S
)
C = np.cov(X.T)
d = X - X.mean(0)
print("back and forth is exact:", np.allclose(fwd(inv(X)), X))
print(
    "log chance of the data:  plain bell",
    (
        -0.5 * np.einsum("ij,jk,ik->i", d, np.linalg.inv(C), d)
        - 0.5 * np.log(np.linalg.det(2 * np.pi * C))
    )
    .mean()
    .round(2),
    "  flow",
    lp(X).mean().round(2),
)
Z = fwd(r.normal(size=(3000, 2)))
print(
    "bend of the made points (y at x = 0 and x = 3):",
    Z[abs(Z[:, 0]) < 0.3, 1].mean().round(1),
    Z[abs(Z[:, 0] - 3) < 0.3, 1].mean().round(1),
)
~~~
% Modelling clay: you press a ball into a banana. And because you remember each move, you can turn the banana back into a ball.
! Each step must be reversible, and its stretching easy to work out. That limits what the network may do.
? How does the trick with the halves work? || One half stays as it is and decides how the other half is stretched and shifted. To go back you know the first half, so you know the stretching. Then the halves swap roles.
@ What can a flow do that a GAN cannot? | Give exact chances | Draw samples | Learn | Use noise || log p(x).
@ What must each step be? | Reversible | Random | Linear | Small || Without loss.
@ Space is stretched by 2. The density is | halved | doubled | the same | 0 || More room.

=== n-ode | Layers without end: neural ODEs | 5 | neural ode, continuous depth, solver, dynamics
> A residual network takes steps: x + small change. Make the steps tiny, and you get a flowing movement.
& flow: x > dx/dt = network(x) > a solver runs along it > result
~~~
import numpy as np

r = np.random.default_rng(0)
A = np.array([[-0.1, 2.0], [-2.0, -0.1]])
f = lambda x: x**3 @ A.T

def rk4(g, x, dt, n):
    out = [x]
    for _ in range(n):
        a = g(x)
        b = g(x + dt / 2 * a)
        c = g(x + dt / 2 * b)
        d = g(x + dt * c)
        x = x + dt / 6 * (a + 2 * b + 2 * c + d)
        out.append(x)
    return np.array(out)

P = rk4(f, np.array([2.0, 0.0]), 0.025, 400)
D = np.gradient(P, 0.025, axis=0)
W, b = r.normal(0, 1, (2, 200)), r.uniform(-2, 2, 200)
phi = lambda x: np.tanh(x**3 @ W * 0.3 + b)
V = np.linalg.solve(phi(P).T @ phi(P) + 1e-4 * np.eye(200), phi(P).T @ D)
net = lambda x: phi(x) @ V
Q = rk4(net, np.array([2.0, 0.0]), 0.025, 400)
print(
    "learned movement stays with the truth: mean distance",
    np.linalg.norm(P - Q, axis=1).mean().round(3),
    "  size of the path",
    np.linalg.norm(P, axis=1).mean().round(2),
)
x0 = np.array([2.0, 0.0])
ref = rk4(net, x0, 0.001, 1000)[-1]
e = x0.copy()
for _ in range(10):
    e = e + 0.1 * net(e)
print(
    "10 plain steps (like 10 residual layers): off by",
    np.linalg.norm(e - ref).round(3),
    "   10 clever steps:",
    np.linalg.norm(rk4(net, x0, 0.1, 10)[-1] - ref).round(4),
)
~~~
% A film instead of ten photos. The leaf in the river has a place at every moment.
! It can get slow: if the movement is wild, the solver takes thousands of tiny steps.
? What is it good for? || Measurements at uneven times (a patient has blood taken on days 1, 2, 9 and 30), physics with unknown parts, and as the basis of flow matching, with which pictures are made today.
@ What does the network predict? | The direction and speed of the change | The end | The label | The time || dx/dt.
@ A residual layer is like | one step of a simple solver | a tree | a loss | a filter || x + F(x).
@ Good for which data? | Uneven times | Only pictures | Only text | Categories || At any moment.

=== n-pinn | Networks that know physics | 6 | pinn, physics informed, differential equation, simulation, loss
> Do not only punish wrong points, also punish breaking the law of nature.
& flow: few measurements + the law: y'' = -9.81 > one loss > a curve that obeys both
~~~
import numpy as np

r = np.random.default_rng(0)
true = lambda t: 1 + 8 * t - 4.905 * t**2
tm = np.array([0, 0.15, 0.3, 0.45])
ym = true(tm) + r.normal(0, 0.05, 4)  # four noisy points of a ball
W, b = r.uniform(-4, 4, 60), r.uniform(-4, 4, 60)
p0 = lambda t: np.tanh(np.multiply.outer(t, W) + b)
p2 = lambda t: (lambda h: -2 * h * (1 - h**2) * W**2)(p0(t))
g = np.linspace(0, 1.6, 40)

def fit(lam):
    A = np.r_[p0(tm), np.sqrt(lam) * p2(g) / 40**0.5]
    y = np.r_[ym, np.sqrt(lam) * np.full(40, -9.81) / 40**0.5]
    return np.linalg.solve(A.T @ A + 1e-6 * np.eye(60), A.T @ y)

for name, l in (("points only", 0), ("points and physics", 1)):
    c = fit(l)
    print(
        f"{name:<20} error at the points {np.abs(p0(tm) @ c - ym).mean():.3f}   error up to 1.6 s {np.abs(p0(g) @ c - true(g)).mean():.3f}"
    )
best = min(
    (
        np.abs(
            np.r_[p0(tm), p2(g) / 40**0.5]
            @ np.linalg.lstsq(
                np.r_[p0(tm), p2(g) / 40**0.5],
                np.r_[ym, np.full(40, -k) / 40**0.5],
                rcond=1e-6,
            )[0]
            - np.r_[ym, np.full(40, -k) / 40**0.5]
        ).sum(),
        k,
    )
    for k in np.arange(5, 15, 0.5)
)[1]
print("the gravity that fits best:", best)
~~~
% You did not see where the ball landed. But you know that it does not simply stop in the air.
! Balance is difficult: if the law weighs too much, it ignores the measurements, and the other way round. And for ordinary equations a classic solver is quicker and more exact.
? When is it worth it? || When you have few measurements and know the law only partly: a constant is missing, the edge is unknown. Then the network finds both at once, the curve and the constant.
@ What is added to the loss? | How badly the law is broken | More labels | The time | The size || At many places without measurements.
@ How do you get y'' from a network? | With autograd, twice | By measuring only | Not at all | From a book || Slopes by the input.
@ For a known equation without data, take | a classic solver | a PINN | a tree | a language model || Quicker and more exact.

=== n-nerf | A scene inside a network: NeRF and Gaussian splats | 6 | nerf, implicit representation, gaussian splatting, 3d, positional encoding
> A small network answers: which colour is at this place? From many photos it learns the whole room.
& flow: photos from all sides > place and direction > colour and thickness > new view
~~~
import numpy as np

r = np.random.default_rng(0)
x = np.linspace(0, 1, 400)
img = np.sign(np.sin(40 * x)) * 0.5 + np.sin(
    5 * x
)  # one line of a picture with sharp edges

def fit(F):
    w = np.linalg.solve(
        F[::2].T @ F[::2] + 1e-4 * np.eye(F.shape[1]), F[::2].T @ img[::2]
    )
    return np.abs(F[1::2] @ w - img[1::2]).mean().round(3)

print(
    "place as a plain number:",
    fit(
        np.c_[
            np.ones(400),
            x,
            np.tanh(np.multiply.outer(x, r.normal(0, 3, 98)) + r.normal(0, 2, 98)),
        ]
    ),
)
print(
    "place as waves:         ",
    fit(
        np.c_[
            np.ones(400),
            *[g(2 * np.pi * k * x) for k in range(1, 51) for g in (np.sin, np.cos)],
        ]
    ),
)
dens, col = np.array([0, 0.1, 3.0, 5, 0]), np.array([0, 0.2, 0.9, 0.1, 0])
T = np.exp(-np.r_[0, np.cumsum(dens)[:-1] * 0.5])
a = 1 - np.exp(-dens * 0.5)
print(
    "along one ray: light left",
    T.round(2),
    " weights",
    (T * a).round(2),
    " colour seen",
    (T * a * col).sum().round(2),
)
~~~
% Fog of coloured drops. You look through it, and what is thick in front hides what is behind.
! Without waves for the place, everything stays blurred. Networks love smooth things.
? Why does everyone talk about Gaussian splatting now? || It does not ask a network. It puts millions of small coloured clouds into the room and moves them until the photos fit. Trained in minutes, shown live. The idea of the ray stays the same.
@ What does the network take in? | Place and direction | A photo | A text | A label || And gives colour and density.
@ Why sine and cosine of the place? | For sharp edges | To save space | For the angle | For sound || High frequencies.
@ What decides what you see along a ray? | What is thick in front | The last colour | The mean of all | Chance || The rest is hidden.

=== n-equiv | Building symmetry in | 5 | equivariance, invariance, symmetry, group, geometric deep learning
> If you turn the molecule, its energy stays the same. A network should know that, not learn it.
& vs: Invariant: turned picture, same answer: "cat" | Equivariant: turned picture, answer turns with it: the arrow
~~~
import numpy as np
from sklearn.neural_network import MLPRegressor as M

r = np.random.default_rng(0)
n = 1200
P = r.normal(size=(n, 4, 2))
dist = lambda P: np.sort(
    np.stack(
        [np.linalg.norm(P[:, i] - P[:, j], axis=1) for i in range(4) for j in range(i)],
        1,
    ),
    1,
)
y = (1 / (dist(P) + 0.5)).sum(1)  # energy of four atoms

def turn(P):
    a = r.uniform(0, 2 * np.pi, len(P))
    R = np.stack(
        [np.stack([np.cos(a), -np.sin(a)], 1), np.stack([np.sin(a), np.cos(a)], 1)], 1
    )
    return np.einsum("nij,nkj->nki", R, P)

up = P[:, 0, 1] > 0
tr, te = np.where(up)[0][:400], np.where(up)[0][400:]
for name, f in (
    ("places as they are", lambda P: P.reshape(len(P), -1)),
    ("only distances", dist),
):
    m = M(hidden_layer_sizes=(64, 64), max_iter=600, random_state=0).fit(
        f(P[tr]), y[tr]
    )
    print(
        f"{name:<20} error {np.abs(m.predict(f(P[te])) - y[te]).mean():.3f}   turned: {np.abs(m.predict(f(turn(P[te]))) - y[te]).mean():.3f}"
    )
x = r.normal(size=20)
k = np.array([1, 2, 1.0])
c = lambda x: np.array([x[np.arange(i, i + 3) % 20] @ k for i in range(20)])
print(
    "a filter moves with the picture:", np.allclose(c(np.roll(x, 3)), np.roll(c(x), 3))
)
~~~
% A cup is a cup, whether its handle points left or right. Nobody needs a hundred photos for that.
! Do not build in too much. A 6 and a 9 are the same digit turned. Here the direction matters.
? Is it worth the effort? || With little data and exact symmetries (molecules, physics) very much. With huge amounts of data simple networks learn the symmetry by themselves from turned examples. The newest AlphaFold went that way.
@ Moving the picture, the filter's answer moves too. It is | equivariant | invariant | random | wrong || It goes along.
@ Energy of a turned molecule should be | the same | turned | larger | 0 || Invariant.
@ What do you save? | Data | Layers only | Labels only | Time for reading || No learning of all angles.

=== n-lottery | Small networks inside large ones: lottery tickets | 6 | lottery ticket, pruning, sparsity, rewinding, magnitude
> Remove the smallest weights, go back to the start values, train again. The small net is often as good.
& bars: all weights 97 | a fifth of them 96 | a fifth, chosen by chance 90
~~~
import numpy as np
from sklearn.datasets import load_digits

X, y = load_digits(return_X_y=True)
X = X / 16
r = np.random.default_rng(0)
o = r.permutation(len(y))
X, y = X[o], y[o]
Y = np.eye(10)[y]
A, B = slice(0, 1200), slice(1200, None)

def train(W0, V0, m, k, steps=600):
    W, V = W0 * m, V0 * k
    for s in range(steps):
        i = np.random.default_rng(s).integers(0, 1200, 64)
        H = np.maximum(X[i] @ W, 0)
        z = H @ V
        p = np.exp(z - z.max(1, keepdims=True))
        p /= p.sum(1, keepdims=True)
        g = (p - Y[i]) / 64
        gW = X[i].T @ ((g @ V.T) * (H > 0))
        V = V - 0.5 * H.T @ g * k
        W = W - 0.5 * gW * m
    return W, V, ((np.maximum(X[B] @ W, 0) @ V).argmax(1) == y[B]).mean()

W0, V0 = r.normal(0, 0.15, (64, 100)), r.normal(0, 0.1, (100, 10))
m, k = np.ones(W0.shape), np.ones(V0.shape)
W, V, s = train(W0, V0, m, k)
print(f"all {W0.size + V0.size} weights: {s:.3f}")
for rnd in range(1, 9):
    m = m * (abs(W) > np.quantile(abs(W[m > 0]), 0.4))
    k = k * (abs(V) > np.quantile(abs(V[k > 0]), 0.25))
    W, V, s = train(W0, V0, m, k)
    if rnd in (3, 5, 8):
        q = lambda M: r.permuted(M.ravel()).reshape(M.shape)
        u, v = q(m), q(k)
        print(
            f"{(m.sum() + k.sum()) / 7400:5.1%} left: ticket {s:.3f}   same number by chance {train(W0, V0, u, v)[2]:.3f}"
        )
~~~
% A thousand lottery tickets in the drawer. You need only the winning one. But to know which, you had to draw first.
! You save memory only if the machine can use the gaps. Loose zeros make a graphics card no quicker. Removing whole rows does.
? Why does this work? || One idea: a large network begins with so many small ones inside it that one of them is well placed from the start. Training finds it. For very large networks you go back not to the start but to an early step.
@ Which weights are removed? | The smallest | The largest | Random ones | The newest || By size.
@ What happens to the rest? | Back to the start values, train again | They stay as they are | They double | They become 1 || Rewinding.
@ Why is it not always quicker on a GPU? | Loose gaps are not used | GPUs are too fast | Zeros cost more | It has no memory || Remove rows or channels.

=== n-grok | Suddenly it understands: grokking | 6 | grokking, generalisation, modular arithmetic, weight decay, phase
> First it learns by heart. For a long time nothing happens. Then the score on new data suddenly jumps.
& plot: steps (log); score|known: 1,0.1 2,0.9 2.5,1 5,1|new: 1,0.05 2,0.08 3,0.1 4,0.2 4.4,0.8 5,1
~~~
import numpy as np

r = np.random.default_rng(1)
p = 13
a, b = np.divmod(np.arange(p * p), p)
y = (a + b) % p
X = np.c_[np.eye(p)[a], np.eye(p)[b]]
Y = np.eye(p)[y]
o = r.permutation(p * p)
A, B = o[:120], o[120:]

def run(wd, steps=3000):
    q = np.random.default_rng(0)
    W, V = q.normal(0, 0.5, (2 * p, 100)), q.normal(0, 0.5, (100, p))
    M = [np.zeros_like(W), np.zeros_like(V)]
    S = [np.zeros_like(W), np.zeros_like(V)]
    out = []
    for s in range(1, steps + 1):
        H = X[A] @ W
        H2 = H**2
        e = 2 * (H2 @ V - Y[A]) / len(A)
        G = [X[A].T @ ((e @ V.T) * 2 * H), H2.T @ e]
        for i, (P, g) in enumerate(zip((W, V), G)):
            M[i] = 0.9 * M[i] + 0.1 * g
            S[i] = 0.99 * S[i] + 0.01 * g * g
            P -= (
                0.003 * (M[i] / (1 - 0.9**s)) / (np.sqrt(S[i] / (1 - 0.99**s)) + 1e-8)
                + 0.003 * wd * P
            )
        if s in (100, 500, 1000, 1500, 3000):
            f = lambda I: ((X[I] @ W) ** 2 @ V).argmax(1)
            out.append(f"{s}: {(f(A) == y[A]).mean():.2f}/{(f(B) == y[B]).mean():.2f}")
    return "   ".join(out)

print("steps: known/new")
print("no decay  ", run(0))
print("with decay", run(1.0))
~~~
% Times tables: first you rattle them off. One day you notice that you can work out 13 times 7, although nobody taught you that one.
! It is seen mostly in small, exact tasks with weight decay. It is no reason to let every bad training run for another month.
? What happens inside? || Researchers have looked: while nothing seems to happen, the network slowly builds a real rule (for adding on a clock: waves). Weight decay prefers it, since it needs smaller weights than learning by heart. At some point the rule wins.
@ What does the long flat part look like? | Known 100%, new near chance | Both at 0 | Both rise | New above known || Learned by heart.
@ What helps the jump? | Weight decay | A larger test set | No training | More classes || Large weights cost.
@ What can you learn from it? | Rules may form in silence | Always train for ever | Tests are useless | Small nets are bad || Look inside, not only at the score.

=== n-muon | New optimisers: Muon and friends | 5 | muon, shampoo, second order, optimizer, orthogonal
> Adam looks at each weight alone. Muon looks at the whole table and gives every direction the same step.
& vs: Slope as it is: one direction 100, others 1 | After straightening: every direction 1
~~~
import numpy as np

r = np.random.default_rng(0)

def straight(G, n=8):
    X = G / np.linalg.norm(G, 2)
    for _ in range(n):
        X = 1.5 * X - 0.5 * X @ X.T @ X
    return X

U, _, V = np.linalg.svd(r.normal(size=(6, 6)))
G = U @ np.diag([10, 5, 2, 1, 0.5, 0.3]) @ V
print(
    "strength of the directions before",
    np.linalg.svd(G)[1].round(1),
    " after",
    np.linalg.svd(straight(G))[1].round(2),
)
X = (
    r.normal(size=(500, 20))
    @ np.diag(np.geomspace(3, 0.1, 20))
    @ np.linalg.qr(r.normal(size=(20, 20)))[0]
)
W0 = r.normal(size=(20, 8))
Y = X @ W0

def run(k, lr, T=300):
    W, m, s = np.zeros((20, 8)), 0, 0
    for t in range(1, T + 1):
        g = X.T @ (X @ W - Y) / 500
        m = 0.9 * m + 0.1 * g
        s = 0.99 * s + 0.01 * g * g
        l = lr * (1 - t / T)
        W = W - l * (
            g
            if k == "sgd"
            else (
                m / (np.sqrt(s) + 1e-8)
                if k == "adam"
                else np.linalg.svd(m, full_matrices=False)[0]
                @ np.linalg.svd(m, full_matrices=False)[2]
            )
        )
    return ((X @ W - Y) ** 2).mean()

for k, L in (
    ("sgd", (0.03, 0.1, 0.2)),
    ("adam", (0.01, 0.03, 0.1, 0.3)),
    ("muon", (0.03, 0.1, 0.3)),
):
    print(f"{k:<5} best loss {min(run(k, l) for l in L):.2e}")
~~~
% A choir in which one voice is a hundred times louder. Adam turns down single singers, Muon turns down whole voice groups.
! Only for tables of weights between hidden layers. Embeddings, biases and norms stay with AdamW.
? Is it proven? || It has set records in small speed runs, and several large language models were trained with it, with clearly less computing. The field moves quickly: look for newer comparisons, and always tune the old optimiser fairly as well.
@ What does Muon treat as one thing? | The whole table of weights | Each weight | Each row of data | The loss || Its directions.
@ After straightening all directions are | equally strong | zero | random | larger || Singular values near 1.
@ What still goes to AdamW? | Embeddings and biases | Everything | The labels | Nothing || They are not such tables.

=== n-mup | Tuning small, training large: muP | 6 | mup, hyperparameter transfer, width, scaling, learning rate
> Choose the start values and rates by the width in the right way, and the best rate of the small network also fits the giant.
& plot: rate (log); loss|small: 1,3 2,2.2 3,1.8 4,2.6|~large, usual way: 1,2.4 2,1.6 3,3 4,3.5|~large, muP: 1,2.8 2,2 3,1.5 4,2.4
~~~
import numpy as np

r = np.random.default_rng(0)
X = r.normal(size=(200, 10)) / 10**0.5
y = np.sin(3 * X[:, 0]) + X[:, 1]

def step(n, mup, lr, T=60):
    q = np.random.default_rng(1)
    W = q.normal(0, 1, (10, n))
    v = q.normal(0, 1, n) / (n if mup else n**0.5)
    sW, sv = (n, 1 / n) if mup else (1, 1)
    f0 = None
    for t in range(T):
        h = np.tanh(X @ W)
        f = h @ v
        e = (f - y) / 200
        f0 = f if t == 0 else f0
        gW, gv = X.T @ (np.outer(e, v) * (1 - h**2)), h.T @ e
        W = W - lr * sW * gW
        v = v - lr * sv * gv
        f1 = np.abs(np.tanh(X @ W) @ v - f0).mean() if t == 0 else f1
    l = ((np.tanh(X @ W) @ v - y) ** 2).mean()
    return f1, l if np.isfinite(l) and l < 9 else 9

print("change after the first step, width 64, 512, 4096:")
[
    print(
        "  muP  " if m else "  usual",
        [round(float(step(n, m, 0.5, 1)[0]), 2) for n in (64, 512, 4096)],
    )
    for m in (False, True)
]
L = [0.01, 0.03, 0.1, 0.3, 1, 3]
[
    print(
        "best rate",
        "muP  " if m else "usual",
        {n: L[int(np.argmin([step(n, m, l)[1] for l in L]))] for n in (64, 512)},
    )
    for m in (False, True)
]
~~~
% A recipe for four people. For four hundred you do not simply multiply everything by a hundred, least of all the salt and the baking time.
! It carries over the rate and similar things across width. How long and with how much data you train still has to be thought about.
? What changes exactly? || The last layer starts smaller (by the width instead of its root), and the rates of the layers are scaled by width. Then each layer moves by the same amount, whether it has 100 or 10,000 neurons.
@ What does it save? | Expensive tuning of the large network | Data | Layers | Labels || Search on the small one.
@ What goes wrong in the usual way? | The best rate changes with the width | Nothing | The labels | The seed || It gets smaller.
@ How do you check it? | The change per step is the same for each width | By eye | By the name | With one run || The coordinate check.

=== n-sam | Flat valleys and sharp holes: SAM | 6 | sharpness aware minimization, loss landscape, flat minima, generalisation
> First step to the worst place nearby, take the slope there, and use it for the real step.
& plot: weight; loss|known data: -3,2 -2,0.3 -1.8,0 -1.6,0.3 0,1.5 1,0.5 2,0.1 3,0.1 4,0.6|~new data, slightly shifted: -3,2.6 -2,1.4 -1.6,0 0,1.6 1,0.7 2,0.15 3,0.1 4,0.4
~~~
import numpy as np

f = (
    lambda w: 1.6
    - 1.6 * np.exp(-(((w + 1.8) / 0.15) ** 2))
    - 1.5 * np.exp(-(((w - 2.5) / 1.3) ** 2))
)
d = lambda w: (f(w + 1e-4) - f(w - 1e-4)) / 2e-4
for w in (-1.8, 2.5):
    print(
        f"valley at {w:>4}: loss {f(w):.2f}   a bit beside it {np.mean([f(w + s) for s in (-.2, .2)]):.2f}"
    )
W = np.linspace(-3, 4, 1401)
worst = np.max([f(W + s) for s in np.linspace(-0.2, 0.2, 21)], 0)
print("lowest loss:                   ", W[f(W).argmin()].round(2))
print("lowest loss of the worst nearby:", W[worst.argmin()].round(2))
sam = lambda w, rho: d(w + rho * np.sign(d(w)))
for w0 in (0.5, 4.0):
    w = w0
    for _ in range(800):
        w -= 0.02 * sam(w, 0.05)
    print(
        f"start {w0}: SAM comes to rest at {w:.2f}, loss {f(w):.2f}, beside it {max(f(w - .2), f(w + .2)):.2f}"
    )
~~~
% Camping: not in the narrow ditch, even if it is a bit deeper. One gust of wind, and you lie in the water.
! It needs two slopes for each step, so twice the time. Some do it only now and then.
? Is flat really better? || Often, but not by law. One can stretch the weights so that the same network looks sharp without changing its answers. As a rule of thumb it helps, above all for transformers with little data.
@ What is the first of the two steps for? | To find the worst place nearby | To go faster | To save memory | To draw || A little uphill.
@ Why are flat valleys good? | A small shift does little harm | They are deeper | They are closer | They need fewer weights || New data is always a bit different.
@ What does it cost? | About twice the time | Nothing | Half the memory | More labels || Two slopes.

=== n-score | How diffusion works: following the arrow | 6 | score matching, denoising, diffusion, langevin, gradient of log density
> Learn at each place: in which direction is more data? Then start in the noise and follow the arrows.
& flow: data > add noise > learn: where was it before? > arrows > start in the noise, follow them
~~~
import numpy as np

r = np.random.default_rng(0)
C = np.array([[-2.0, 0], [2, 0], [0, 3]])
X = C[r.integers(0, 3, 600)] + r.normal(0, 0.15, (600, 2))

def clean(z, s):
    w = -((z[:, None] - X) ** 2).sum(2) / (2 * s * s)
    w = np.exp(w - w.max(1, keepdims=True))
    return (
        w @ X / w.sum(1, keepdims=True)
    )  # the best guess of the picture without noise

z = r.normal(0, 5, (300, 2))
S = np.geomspace(5, 0.05, 25)
print(
    "start: distance to the nearest group",
    np.linalg.norm(z[:, None] - C, axis=2).min(1).mean().round(2),
)
for s, t in zip(S, S[1:]):
    z = z + (t - s) / s * (z - clean(z, s))
d = np.linalg.norm(z[:, None] - C, axis=2)
print(
    "end:   distance to the nearest group",
    d.min(1).mean().round(2),
    "  shares of the groups",
    (np.bincount(d.argmin(1), minlength=3) / 300).round(2),
)
q = np.array([[1.0, 0.5]])
[
    print(f"noise {s}: from {q[0]} the arrow points to {clean(q, s)[0].round(2)}")
    for s in (5, 1, 0.3)
]
~~~
% Fog over the mountains. First you only see roughly where the village must be. The nearer you come, the clearer each house.
! Here the "network" is an exact formula over all data, so it can only give back what it has seen. Real networks guess between, and that is where new pictures come from.
? What does the network really learn? || To remove noise. From "noisy" and "how noisy" it guesses the clean picture (or the noise, that is the same). The direction to the clean picture, divided by the noise, is exactly the arrow, the score.
@ What does the score point to? | Where there is more data | To zero | To the noise | To the label || Uphill in the density.
@ With strong noise the arrow points | to the middle of everything | to the nearest point | nowhere | to the edge || Only roughly.
@ Why many steps? | The noise is taken away bit by bit | For beauty | For the label | To save time || Each arrow is only right nearby.

=== n-flowmatch | Straight ways from noise to picture: flow matching | 6 | flow matching, rectified flow, velocity, ode, generative
> Draw a line from noise to picture, and teach the network the direction on it.
& flow: noise z > point on the way: (1 - t)·z + t·picture > network says: picture - z > run along
~~~
import numpy as np
from sklearn.neural_network import MLPRegressor as M

r = np.random.default_rng(0)
n = 5000
a = r.uniform(0, np.pi, n)
top = r.random(n) < 0.5
X = np.where(
    top[:, None], np.c_[np.cos(a), np.sin(a)], np.c_[1 - np.cos(a), 0.5 - np.sin(a)]
) * 1.5 + r.normal(
    0, 0.05, (n, 2)
)  # two moons
z, t = r.normal(size=(n, 2)), r.random((n, 1))
m = M(
    hidden_layer_sizes=(96, 96),
    max_iter=40,
    learning_rate_init=0.004,
    batch_size=200,
    random_state=0,
).fit(np.c_[(1 - t) * z + t * X, t], X - z)

def make(steps):
    x = np.random.default_rng(1).normal(size=(500, 2))
    for k in range(steps):
        x = x + m.predict(np.c_[x, np.full(500, k / steps)]) / steps
    return x

off = lambda x: round(
    float(np.sqrt(((x[:, None] - X[:1500]) ** 2).sum(2)).min(1).mean()), 3
)
print("pure noise is off by", off(r.normal(size=(500, 2))))
print({f"{k} steps": off(make(k)) for k in (1, 4, 20, 60)})
~~~
% A satnav for grains of sand: from every place in the desert it knows the direction to the castle.
! The learned ways are bent, although each single line was straight: many lines cross, and the network says the mean direction. That is why one step is not enough.
? How do you get fewer steps? || Straighten: let the finished network carry noise to pictures, take these pairs, and train again with them. Now the lines hardly cross. Or train a pupil that makes large jumps.
@ What is the goal of the network? | Picture minus noise | The label | The noise only | The time || The direction of the line.
@ t = 0 and t = 1 are | noise and picture | picture and noise | both noise | start of training || From z to x.
@ The advantage over older diffusion? | Simple goal, straighter ways, fewer steps | No network needed | Exact pictures | No noise || Many new picture models use it.

=== n-cfg | Listening to the text: classifier-free guidance | 6 | classifier free guidance, cfg, conditional diffusion, prompt strength
> Ask twice: with the text and without it. Then go further in the direction of the difference.
& flow: without text: a > with text: b > a + 5 · (b - a)
~~~
import numpy as np

r = np.random.default_rng(0)
X = np.r_[r.normal([-1, 0], [1, 1], (400, 2)), r.normal([1.2, 0], [1, 1], (400, 2))]
y = np.repeat([0, 1], 400)  # cats and dogs overlap

def clean(z, s, D):
    w = -((z[:, None] - D) ** 2).sum(2) / (2 * s * s)
    w = np.exp(w - w.max(1, keepdims=True))
    return w @ D / w.sum(1, keepdims=True)

S = np.geomspace(6, 0.3, 25)
print("strength  sure it is a dog   variety")
for g in (0, 1, 3, 8):
    z = np.random.default_rng(1).normal(0, 6, (400, 2))
    for s, t in zip(S, S[1:]):
        a, b = clean(z, s, X), clean(z, s, X[y == 1])
        z = z + (t - s) / s * (z - (a + g * (b - a)))
    near = ((z[:, None] - X) ** 2).sum(2).argsort(1)[:, :40]
    print(f"{g:>5}   {y[near].mean():14.0%}  {z.std(0).mean():12.2f}")
~~~
% "Please draw a dog." And then, louder: "A DOG!" At some point you only get comic dogs with giant ears.
! Too strong, and the pictures get garish, all alike, and full of mistakes. Look for the value again for each model.
? How does one network learn both? || In training you leave out the text in about 10% of the cases. So the same network knows the answer without text. The price in use: two calls per step, unless a pupil has learned both at once.
@ Strength 1 means | just the answer with text | no text | double | an error || a + b - a = b.
@ What do you lose with a high strength? | Variety | Sharpness of the text | Speed | Size || All dogs look alike.
@ Why leave out the text at times in training? | So that it also knows "without text" | To save time | By mistake | For privacy || One network, two answers.

=== n-vq | A dictionary for pictures: VQ and latent diffusion | 5 | vq-vae, codebook, tokens, latent diffusion, quantization
> Replace each small part of the picture by the number of the most similar entry in a dictionary.
& flow: picture > small table of numbers > nearest entries: 17, 4, 4, 92 > picture again
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.cluster import KMeans

X = load_digits().data / 16
P = X.reshape(-1, 4, 2, 4, 2).swapaxes(2, 3).reshape(-1, 16, 4)
tr, te = P[:1200].reshape(-1, 4), P[1200:]
for K in (4, 32, 128):
    c = KMeans(K, n_init=1, random_state=0).fit(tr)
    q = c.predict(te.reshape(-1, 4))
    print(
        f"{K:>4} entries: {16 * np.log2(K):.0f} bits instead of {64 * 4}   error {np.abs(c.cluster_centers_[q] - te.reshape(-1, 4)).mean():.3f}"
    )
print("first picture as words:", c.predict(te[0]).tolist())
show = lambda v: [
    " ".join(" .:*#"[int(min(max(x, 0), 0.99) * 5)] for x in row)
    for row in v.reshape(4, 4, 2, 2).swapaxes(1, 2).reshape(8, 8)
]
for a, b in zip(show(te[0]), show(c.cluster_centers_[c.predict(te[0])])):
    print(a, " | ", b)
print(
    "512 x 512 picture:",
    512 * 512 * 3,
    "numbers, in the small space 64 x 64 x 4:",
    64 * 64 * 4,
)
~~~
% Building a photo out of Lego. A hundred kinds of bricks, and from far away you recognise your grandmother.
! Often only a few entries are used, and the rest are dead. Start them from real data and wake up unused ones.
? What is it good for? || Two things. Pictures become a row of numbers, like words, and a language model can write them. And diffusion can work in the small space, which is about 48 times smaller. Without that nobody could make large pictures at home.
@ What is stored for each part? | The number of an entry | All pixels | A text | Its colour only || Like a word.
@ The small space is good for | saving work | more colours | labels | sharper text || Far fewer numbers.
@ "Dead entries" are | never used | wrong | deleted | secret || Wasted dictionary.

=== n-fewstep | One step instead of fifty | 6 | consistency models, distillation, few-step generation, latency
> Train a pupil to jump at once to the place the teacher reaches in many small steps.
& vs: Teacher: 50 small steps, 5 seconds | Pupil: 1 to 4 large jumps, 0.2 seconds
~~~
import numpy as np
from sklearn.neural_network import MLPRegressor as M

r = np.random.default_rng(0)
a = r.uniform(0, 2 * np.pi, 400)
X = np.c_[np.cos(a), np.sin(a)] * 2 + r.normal(0, 0.05, (400, 2))  # a ring

def clean(z, s):
    w = -((z[:, None] - X) ** 2).sum(2) / (2 * s * s)
    w = np.exp(w - w.max(1, keepdims=True))
    return w @ X / w.sum(1, keepdims=True)

def teacher(z, n):
    S = np.geomspace(5, 0.05, n + 1)
    for s, t in zip(S, S[1:]):
        z = z + (t - s) / s * (z - clean(z, s))
    return z

off = lambda x: round(float(np.abs(np.linalg.norm(x, axis=1) - 2).mean()), 3)
Z = r.normal(0, 5, (2500, 2))
G = teacher(Z, 30)
m = M(hidden_layer_sizes=(64, 64), max_iter=80, random_state=0).fit(Z / 5, G)
T = r.normal(0, 5, (500, 2))
print(
    "teacher, distance to the ring:",
    {f"{n} steps": off(teacher(T, n)) for n in (1, 2, 5, 30)},
)
print("pupil in 1 step:", off(m.predict(T / 5)))
~~~
% A child learns to tie shoes in ten steps. Later the hand does it in one move, and nobody can say how.
! The pupil is usually a bit less varied and less exact than the teacher. Compare with many pictures, not with three nice ones.
? What ways are there? || Learn pairs (as here), halve the steps again and again, consistency (each point on the way must lead to the same end), and a judge as in GANs, who makes sure that single jumps look sharp.
@ What does the pupil learn? | From the start directly to the end | Each small step | The labels | The text || A jump.
@ What does "consistency" demand? | All points on a way lead to the same end | All pictures are equal | The same colour | The same time || Then you may jump from anywhere.
@ Why so important? | Live pictures and cheap answers | Better labels | Fewer pixels | For the exam || 50 calls become 1.

=== n-energy | One number for "does it fit?": energy models | 5 | energy based model, contrastive divergence, hopfield, ebm, langevin
> Low energy: fits together. High energy: strange. Making something means rolling downhill.
& plot: state; energy|energy: -3,4 -2,0.5 -1.5,0 -1,0.6 0,2 1,0.6 1.5,0 2,0.5 3,4
~~~
import numpy as np

r = np.random.default_rng(0)
T = [
    "#...#.#.#...#...#.#.#...#",
    "..#....#..#####..#....#..",
    "######...##...##...######",
]
P = np.array([[1 if c == "#" else -1 for c in t] for t in T])
W = P.T @ P / 25.0
np.fill_diagonal(W, 0)
E = lambda s: -0.5 * s @ W @ s
s = P[0].copy()
s[r.choice(25, 7, False)] *= -1
show = lambda v: ["".join("# "[int(c < 0)] for c in row) for row in v.reshape(5, 5)]
a, e = show(s), [E(s).round(1)]
for _ in range(3):
    for i in r.permutation(25):
        s[i] = 1 if W[i] @ s >= 0 else -1
    e.append(E(s).round(1))
print("energy", [float(v) for v in e], "  remembered exactly:", (s == P[0]).all())
[print(x, " -> ", y) for x, y in zip(a, show(s))]
y = np.r_[r.normal(-1.5, 0.3, 500), r.normal(1.5, 0.3, 500)]
f = lambda x: np.stack([x, x**2, x**3, x**4], -1)
w = np.array([0.0, 0.5, 0, 0.05])
x = r.normal(0, 2, 1000)
for _ in range(3000):
    x = np.clip(
        x
        - 0.02
        * (
            f(x) @ [0, 0, 0, 0]
            + np.stack([1 + 0 * x, 2 * x, 3 * x**2, 4 * x**3], -1) @ w
        )
        + 0.2 * r.normal(size=1000),
        -4,
        4,
    )
    w = w - 0.003 * (f(y).mean(0) - f(x).mean(0)) - 0
print(
    "learned energy at -1.5, 0, 1.5, 3:", (f(np.array([-1.5, 0, 1.5, 3])) @ w).round(1)
)
~~~
% A marble on a hilly table. It rolls to where it fits. Shake a little, and it also finds the other hollow.
! You can compare energies, but you do not know the exact chance: for that you would have to add up all states in the world.
? How is it trained? || Pull the energy down where the data is, push it up where the model itself likes to go. If both cancel out, it is finished. The Nobel Prize in Physics 2024 went to work on such networks (Hopfield, Hinton).
@ Low energy means | fits well | bad | slow | hot || Likely.
@ What does the Hopfield network do with a damaged picture? | It rolls to the nearest stored one | It deletes it | It makes noise | It asks || A memory by content.
@ What is hard? | The sum over all states | Comparing two | Drawing | Storing || The normalising constant.

=== n-hyper | Networks that write networks: hypernetworks and adapters | 5 | hypernetwork, conditional weights, film, adapter, lora
> One network gives out the weights of another. Or only small corrections to it.
& flow: who? (customer, style, task) > small network > corrections > large network does it their way
~~~
import numpy as np

r = np.random.default_rng(0)
K, d = 200, 12
U, V = r.normal(size=(K, 2)), r.normal(size=(2, d))
base = r.normal(size=d)
Wt = base + U @ V  # each person has own weights, but only 2 kinds of differences

def data(k, n):
    X = r.normal(size=(n, d))
    return X, X @ Wt[k] + r.normal(0, 0.5, n)

D = [data(k, 8) for k in range(K)]
b = np.zeros(d)
A, B = r.normal(0, 0.1, (K, 2)), r.normal(0, 0.1, (2, d))
one = np.linalg.lstsq(
    np.vstack([x for x, _ in D]), np.concatenate([y for _, y in D]), rcond=None
)[0]
for _ in range(1500):
    gb, gB, gA = np.zeros(d), np.zeros((2, d)), np.zeros((K, 2))
    for k, (X, y) in enumerate(D):
        g = X.T @ (X @ (b + A[k] @ B) - y) / 8
        gb += g / K
        gB += np.outer(A[k], g) / K
        gA[k] = B @ g
    b -= 0.1 * gb
    B -= 0.1 * gB
    A -= 0.05 * gA
own = [np.linalg.solve(X.T @ X + 0.3 * np.eye(d), X.T @ y) for X, y in D]
err = lambda f: np.mean([np.abs(f(k) - Wt[k]).mean() for k in range(K)]).round(3)
print(
    "error of the weights:  one model for all",
    err(lambda k: one),
    "  own model from 8 rows",
    err(lambda k: own[k]),
    "  shared + 2 small numbers each",
    err(lambda k: b + A[k] @ B),
)
print("numbers per person:", d, "or", 2)
~~~
% A tailor has one pattern for a jacket. For each customer he only notes: sleeves longer, waist narrower.
! If the large network gives out all weights, there are too many. In practice one writes only small corrections: factors, shifts, LoRA.
? Where do you meet the idea? || Style of a picture (shift and stretch each channel), LoRA adapters that a network writes from a description or a document, and robots that adapt to a new body.
@ What does a hypernetwork give out? | Weights for another network | Labels | Pictures only | A learning rate || Or corrections to them.
@ Why only two numbers per person? | People differ in only a few ways here | To save time | By chance | Two is lucky || Low rank.
@ FiLM does what? | Stretches and shifts each channel | Makes films | Deletes channels | Sorts || Depending on a condition.

=== n-jepa | Guessing meaning, not pixels: JEPA and world models | 6 | jepa, world model, joint embedding, planning, representation
> Do not guess each leaf on the tree. Guess what will be there, in a small space of meaning, and plan in it.
& flow: what I see > small state > "if I turn left?" > next small state > choose the best way
~~~
import numpy as np

r = np.random.default_rng(0)
n = 6000
s = r.uniform(-1, 1, (n, 2))
act = r.uniform(-0.2, 0.2, (n, 2))
A = r.normal(size=(2, 30))
see = lambda s: np.c_[
    s @ A + r.normal(0, 0.02, (len(s), 30)), r.normal(0, 3, (len(s), 30))
]  # 30 useful numbers, 30 leaves in the wind
move = lambda s, a: np.clip(s + a, -1, 1)
X, Y = see(s), see(move(s, act))
C = X.T @ Y / n
U, S, _ = np.linalg.svd(C)
print("what of the picture can be foreseen at all:", S[:5].round(2))
E = U[:, :2]
zx, zy = X @ E, Y @ E
F = np.linalg.lstsq(np.c_[zx, act], zy, rcond=None)[0]
full = np.linalg.lstsq(np.c_[X, act], Y, rcond=None)[0]
print(
    "guess all 60 numbers: error",
    np.abs(np.c_[X, act] @ full - Y).mean().round(2),
    "(nearly all of it is wind)   guess the 2 of meaning:",
    (np.abs(np.c_[zx, act] @ F - zy).mean() / zy.std()).round(3),
)
pos, goal = np.array([-0.8, -0.8]), np.array([0.7, 0.5])
g = see(goal[None]) @ E
for k in range(12):
    c = r.uniform(-0.2, 0.2, (200, 2))
    z = np.repeat(see(pos[None]) @ E, 200, 0)
    pos = move(pos, c[np.linalg.norm(np.c_[z, c] @ F - g, axis=1).argmin()])
print(
    "planned in the small space, distance to the goal:",
    np.linalg.norm(pos - goal).round(2),
)
~~~
% Crossing the road you do not calculate each raindrop. "Car from the left, fast": that is enough.
! If you only demand "easy to foresee", it cheats: everything becomes 0, and 0 is easy to foresee. You must prevent that (a slow copy, or spread as a rule).
? What is a world model good for? || A robot can try things out in its head before it moves, and needs fewer falls. Whether large language models already have such a thing is a matter of open debate.
@ Why not guess pixels? | Most of them do not matter or are chance | Pixels are secret | It is too easy | It is forbidden || Leaves in the wind.
@ What is a collapse? | All becomes the same number | The server breaks | The loss rises | Too much meaning || Easy to foresee, and useless.
@ What do you do with it? | Plan before you act | Only draw | Sort labels | Nothing || Try it out in the head.

=== ex-whydeep | Why not one very wide layer? | 3 | depth, width, composition
> Layers build on each other: edges, then corners, then eyes, then faces. A single layer must learn every face from zero.
& flow: edges > corners > eyes > face
Think of words. With 26 letters and 5 places there are 11.9 million possible strings. A layer that knows only whole words needs a neuron for each. If you first learn letters, then syllables, then words, the parts are used again and again. Photos are the same: an edge is part of eyes, cars and houses. Depth has a price: the slope has to travel back through all layers. Shortcuts and normalisation made this possible, and networks grew from about 20 layers to over 100.
% Letters, words, sentences. Nobody learns each book as one long sign.
! Making it deeper "to be safe". For a small table two layers are plenty.
? Is one layer enough in theory? || Yes, with enough neurons any curve can be built. But "enough" may be more than there are atoms.
@ What does depth bring? | Parts can be used again | More colours | Less work always | Certainty || An eye helps in many faces.
@ What made very deep networks trainable? | Shortcuts and normalisation | Longer names | Fewer data | Larger pictures || They keep the slope alive on its long way back.
=== ex-dead | Neurons that never wake up again | 3 | dead ReLU, leaky ReLU, learning rate
> If a ReLU neuron always gets negative values, it always says 0 and learns nothing any more.
& plot: input; output | ReLU: -4,0 0,0 4,4 | leaky: -4,-0.4 0,0 4,4
~~~
import numpy as np

r = np.random.default_rng(0)
X, W = r.normal(size=(1000, 20)), r.normal(size=(20, 200))
for b in (0, -20):
    print("shift", b, " dead:", ((X @ W + b) <= 0).all(0).mean().round(2))
~~~
ReLU gives back the input if it is positive, otherwise 0. If a neuron's shift jumps to -20, its input is negative for nearly all examples. In the test, 96 percent of the neurons are dead then, and with shift 0 none. A dead neuron has slope 0, so no example can wake it up. Leaky ReLU lets a little through: -3 becomes -0.3. GELU, which language models use, is smooth and has the same advantage. A few dead neurons do no harm. If it is half of them, lower the step size.
% A lamp whose switch has fallen off.
! A learning rate that is too large. One big jump, and half of the lamps are off for ever.
? How do I notice? || Count how many outputs of a layer are zero for all inputs.
@ What helps against it? | Leaky ReLU and smaller steps | More zeros | A larger jump | Nothing || A small slope keeps them alive.
@ Why can a dead neuron not repair itself? | Its slope is 0, so nothing changes it | It is deleted | It is too large | It has no name || No slope, no step.
=== ex-onebatch | The first test: one small batch by heart | 3 | overfit one batch, debugging, sanity check
> Before you train for days: let the network learn eight examples by heart. If it cannot, there is a bug.
& flow: 8 examples > 200 steps > error near 0? fine > otherwise look for the bug
Take eight examples, switch off augmentation and dropout, and train 200 steps on the same eight. The error must fall nearly to 0. If it does not, the network cannot even learn by heart, so something is broken. Check in this order: do input and label belong together, is the error at the start near ln(classes), are the slopes set to zero before each step, is softmax applied only once? This test takes a minute and has saved many nights of training. When it works, switch things on again one by one.
% Before the long trip, once around the block.
! Starting with everything at once: large data, augmentation, dropout. Then nobody knows where the mistake is.
? What are the usual bugs? || Labels shifted, softmax twice, forgot zero_grad, wrong shape that is silently stretched.
@ The error stays high with eight examples. What does it mean? | A bug | Too little data | Normal | Too much training || Eight can always be learned by heart.
@ The error falls nearly to 0 on eight examples. What does this prove? | The training code basically works | The model is good on new data | The data is clean | You need no test || It is only a check for bugs.
=== ex-startloss | What should the first error be? | 3 | initial loss, cross-entropy, log
> A network that knows nothing says "each class is equally likely". For 10 classes the error is then 2.3.
& grid: classes ; first error | 2 ; 0.69 | 10 ; 2.30 | 1,000 ; 6.91
~~~
import math
for k in (2, 10, 1000, 50_000): print(k, round(math.log(k), 2))
~~~
With 10 classes a network that knows nothing gives each class 0.1. The error is -ln(0.1), which is 2.30. For 1,000 classes it is 6.91, and for a language model with 50,000 tokens 10.82. If your training begins at 12 with 10 classes, the network is loudly wrong: its first weights are too large. If it begins at 0.3, it knows the answer from somewhere, so look for a leak. If the classes are not equally common, the best blind guess is a bit lower than ln(classes).
% A pupil who guesses gets a mark you can calculate.
! Starting at 12 and not wondering. Then the first weights are too large.
? And if it starts lower? || Then it already knows something: a leak, or the test is in the training.
@ 100 classes. First error? | 4.6 | 100 | 1 | 0.01 || ln 100.
@ 1,000 classes, and the error starts at 6.9. What do you say? | That is as expected | Far too high | Far too low | There is a leak || ln(1,000) is 6.91.
=== ex-lrfind | Finding the step size in a minute | 3 | learning rate finder, LR range test
> Raise the step size a little after each batch and draw the error. Choose a value shortly before it explodes.
& plot: step size, power of ten; error | error: -6,2.3 -5,2.3 -4,2.1 -3,1.4 -2,0.9 -1,1.6 0,6
Start with a tiny step, 0.000001, and multiply it a little after each batch. At first nothing happens, because the steps are too small. From 0.0001 on the error falls, at 0.01 it is lowest, and at 0.1 it rises again. Take a value where the curve falls steeply, about a tenth of the lowest point: 0.001. The whole test needs perhaps 200 batches. Then load the first weights again, since the test has spoiled the network. With another batch size or optimiser, repeat it.
% Turning up the heat until the milk rises, and then a bit back.
! Taking the point with the lowest error. There it is already shaking. Take a tenth of it.
? Usual values? || Adam: 0.001 for small networks, 0.00002 for fine-tuning a language model.
@ Lowest error at 0.01. What do you take? | About 0.001 | 0.01 | 1 | 0.1 || A step before the edge.
@ What must you do after the test and before the real training? | Reset the network to the start | Keep the weights | Delete the data | Double the batch || At the end of the test the steps were far too large.
=== ex-warmup | Do not start at full speed: warm-up | 3 | warmup, cosine schedule, stability
> Begin with tiny steps, become quicker, then slower and slower towards the end.
& plot: progress; step size | step size: 0,0 5,100 30,82 60,38 90,3 100,0
~~~
import math

def lr(s, total=1000, warm=50, top=3e-4):
    return (
        top * s / warm
        if s < warm
        else top * 0.5 * (1 + math.cos(math.pi * (s - warm) / (total - warm)))
    )

print([f"{lr(s):.6f}" for s in (0, 25, 50, 500, 1000)])
~~~
Adam keeps an average of past slopes to choose good steps. In the first steps it has almost seen nothing, and one strange batch could throw the network off its path. So the first 50 steps climb slowly to 0.0003. Then the cosine takes over: half way it is about 0.00016, and at the end 0. For fine-tuning one uses the same shape with smaller numbers. If you change the number of steps, change the plan as well. Otherwise the training stops in the middle of the curve.
% A plane: roll, take off, land gently.
! Warm-up without knowing why. It protects the first steps, when Adam has not yet measured anything.
? How long? || One to five percent of the steps.
@ Why slower at the end? | To settle in the valley | To save electricity | The data ends | Because of the law || Large steps jump over it.
@ The plan is made for 1,000 steps, but you stop at 500. What have you missed? | The calm steps at the end | The warm-up | Nothing | The data || The step size was still about half of its maximum.
=== ex-gradaccum | A large batch on a small card | 3 | gradient accumulation, effective batch size
> Calculate four small batches, add up their slopes, then take one step. That is like one batch four times as large.
& flow: 8 examples > 8 > 8 > 8 > one step with 32
~~~
import numpy as np

r = np.random.default_rng(0)
X, y = r.normal(size=(32, 3)), r.normal(size=32)
w = np.zeros(3)
g = lambda a, b: 2 * a.T @ (a @ w - b) / len(b)
parts = sum(g(X[i : i + 8], y[i : i + 8]) for i in range(0, 32, 8)) / 4
print("same:", np.allclose(parts, g(X, y)))
~~~
The test at the end says True: four slopes from 8 examples each, added and divided by 4, equal the slope of all 32. In PyTorch, calling «backward()» adds to the old slopes by itself. So you call it four times, with the error divided by 4, then «step()» once and «zero_grad()» once. It saves memory but no time, because the same work is done. And your plan for the step size must count real steps, not small batches: 1,000 batches with 4 parts are only 250 steps.
% Carrying the shopping in four trips and then cooking.
! Forgetting to divide by four. The step is then four times too large.
? What does not fit? || Batch norm sees only the small batches. Layer norm does not care.
@ 4 parts of 16. What batch size does the step feel like? | 64 | 16 | 4 | 20 || 4 x 16.
@ 1,000 small batches, 4 parts each. How many real steps are there? | 250 | 1,000 | 4,000 | 4 || Only every fourth batch leads to a step.
=== ex-checkpointing | Swapping time for memory: checkpointing | 3 | activation checkpointing, memory
> Do not keep all results of the way forward. Keep every tenth and calculate the others again on the way back.
& bars: memory, normal 100 | memory, with checkpoints 30 | time, with checkpoints 130
On the way back a network needs the results of each layer from the way forward. For 100 layers you must keep 100 results. With checkpointing you keep only every tenth. When the way back reaches layer 57, you start from the saved result of layer 50 and calculate 51 to 57 again. So at most 10 saved ones and one stretch of 10 lie in memory. The price is one more way forward. In PyTorch the function is called «torch.utils.checkpoint», in Hugging Face «gradient_checkpointing=True».
% Not writing down each step of a sum, only every tenth.
! Confusing it with saving the model to disk. That is also called a checkpoint.
? What does it cost? || About a third more time for a third of the memory.
@ What is saved here? | Memory | Time | Electricity | Data || And paid with time.
@ Does checkpointing change the result of the training? | No, only memory and time | Yes, it gets worse | Yes, it gets better | Only for photos || The same values are calculated again.
=== ex-mixedprec | Half the digits, twice the speed | 3 | mixed precision, bf16, loss scaling
> Multiply with 16 bits, keep the weights in 32. bf16 is easy, fp16 needs a scaling factor for tiny slopes.
& grid: format ; smallest useful ; hint | fp32 ; tiny ; safe | bf16 ; the same range ; simple | fp16 ; 0.00000006 ; needs scaling
~~~
import numpy as np

g = np.float32(1e-8)
print(
    "fp16:", np.float16(g), " scaled up and back:", float(np.float16(g * 65536)) / 65536
)
~~~
fp16 has 5 bits for the size of a number, and below about 0.00000006 everything becomes 0. A slope of 0.00000001 is simply gone, as the first output shows. If you first multiply by 65,536 and divide again later, it survives. bf16 has 8 bits for the size, as many as 32 bits have, but fewer digits: only about 3 are exact. That is enough for multiplying. The weights are kept in 32 bits, because small steps such as 1 + 0.0001 would be lost otherwise.
% Writing notes in short form and the fair copy in full.
! Adding up a long list in 16 bits. Small numbers fall through.
? Which one on modern cards? || bf16 if the card can do it.
@ What does loss scaling prevent? | Tiny slopes becoming zero | Overfitting | Heat | Large files || They are lifted and lowered again.
@ Why are the weights kept in 32 bits? | Tiny steps would vanish in 16 bits | They look better | The card demands it | To save memory || 1 plus 0.0001 is still 1 with only three exact digits.
=== ex-initwhy | Why the first weights must be just right | 3 | Xavier, He initialisation, variance
> Too large, and the values explode layer by layer. Too small, and they fade. Spread 1 / root of the inputs keeps them level.
& plot: layer; size | too large: 0,1 5,30 10,900 | right: 0,1 5,1 10,1 | too small: 0,1 5,0.03 10,0.001
~~~
import numpy as np
r = np.random.default_rng(0)
for s in (.02, .1, .3):
    x = r.normal(size=(200, 100))
    for _ in range(20): x = x @ r.normal(0, s, (100, 100))
    print("spread", s, "-> after 20 layers", f"{x.std():.1e}")
~~~
The code sends numbers through 20 layers with 100 inputs each. With a spread of 0.02 each layer shrinks them to a fifth, and in the end nearly nothing is left. With 0.3 each layer makes them three times as large, and they explode to billions. With 0.1, which is 1 divided by the root of 100, they stay at 1. The slopes on the way back behave in the same way. With ReLU half of the signal is cut off, so one takes root of 2 divided by root of the inputs. This is He initialisation.
% Whispering a message along a row of 20 people, or shouting it.
! All zeros. Then all neurons learn the same and stay twins for ever.
? Why does ReLU need root of 2 more? || It throws away half of the values.
@ 100 inputs. Good spread? | 0.1 | 1 | 100 | 0.01 || 1 / root of 100.
@ ReLU layer with 200 inputs. Which spread, roughly? | 0.1 | 0.01 | 1 | 0.5 || Root of 2 divided by root of 200 is root of 0.01.
=== ex-clip | A brake for wild steps: clipping | 3 | gradient clipping, exploding gradients
> If the slope is longer than 1, shorten it to 1 and keep the direction.
& flow: slope of length 40 > divide by 40 > same direction, length 1
~~~
import numpy as np

g = np.array([30.0, 40])
n = np.linalg.norm(g)
print(n, g * min(1, 1 / n))
~~~
The slope (30, 40) has a length of 50. Dividing both by 50 gives (0.6, 0.8), which points in the same direction and has length 1. If you cut each number at 1 instead, you get (1, 1), and that is a different direction. In PyTorch: «clip_grad_norm_(model.parameters(), 1.0)», after backward and before step. With a gradient scaler, undo the scaling first. The function gives back the old length. Write it down during training: if it jumps from 2 to 400, you know which batch to look at.
% A dog on a lead: it may choose the direction, not the speed.
! Cutting each number by itself. That changes the direction.
? When does one need it? || Almost always with language models and recurrent networks.
@ Slope (6, 8), limit 5. Result? | (3, 4) | (5, 5) | (6, 8) | (1, 1) || Length 10 becomes 5.
@ Where does the line belong? | After backward, before step | Before backward | After step | Into the data loader || The slopes must exist, and not be used yet.
=== ex-batchnormtest | Same network, other answers: train and eval | 3 | model.eval, batch norm, dropout
> In training dropout throws dice and batch norm looks at the batch. For use both must be switched off.
& vs: train() ; dice, batch mean | eval() ; no dice, saved mean
In training, dropout switches off random neurons so that the network does not rely on single ones. Batch norm subtracts the mean of the current batch. Both make sense while learning. In use they are harmful: the same picture would get another answer each time, and a customer's answer would depend on the other customers in the batch. «model.eval()» switches dropout off and takes the saved means. After validation, do not forget «model.train()», otherwise the rest of the training runs without dropout.
% A rehearsal with jokes, a performance without.
! Forgetting model.eval(). The answer for one customer then depends on who else is in the batch.
? Is no_grad the same? || No. It only saves memory. You need both.
@ The same picture gives a different answer each time. Why? | Dropout is still on | The picture changes | The card is hot | Too few layers || eval() was forgotten.
@ You validated and forgot model.train(). What happens in the next epochs? | Training goes on without dropout | It stops | Nothing changes | The weights are deleted || The network stays in the mode for use.
=== ex-labelshift | Off by one | 3 | off-by-one, label alignment, shapes
> For "guess the next word" the target is the input, moved by one place. A shift in the wrong direction lets it copy.
& grid: input ; target | the ; cat | cat ; sat | sat ; down
~~~
t = "the cat sat down".split()
print(list(zip(t[:-1], t[1:])))
~~~
The sentence "the cat sat down" gives three pairs: the and cat, cat and sat, sat and down. The input loses its last word and the target its first. If input and target are the same, the network only has to copy, and the error drops to nearly 0. That looks like a miracle and is a bug. The second place to check is the mask: a word may only look to the left. Many ready models do the moving inside. If you move as well, it is moved twice.
% Two rulers side by side, moved by one centimetre.
! An error of nearly zero after ten minutes. It copies the word it should guess.
? How do I check? || Print one example in words, input and target below each other. Always.
@ Input "a b c", target? | b c d | a b c | c b a | z a b || One place further.
@ The library already moves the labels, and you do it too. What does the model learn? | To guess the word after the next | The next word | Nothing changes | To copy || Two moves make a distance of two.
=== ex-paddingmask | Do not learn the empty places | 3 | padding, attention mask, loss mask
> Short sentences are filled up with blanks so that all are equally long. A mask says: do not look, do not count.
& cells: I am here *pad* *pad* | the mask is 1 1 1 0 0
~~~
import numpy as np
loss, mask = np.array([.5, .7, .6, 9, 9]), np.array([1, 1, 1, 0, 0])
print("without mask", loss.mean(), " with", ((loss * mask).sum() / mask.sum()).round(2))
~~~
A batch must be a rectangle. "I am here" has three words, another sentence five, so two blanks are added. If you count the blanks, the error is 3.96. With the mask it is 0.6: only the three real places are added and divided by 3. The mask is also needed inside attention, so that no word listens to a blank. In PyTorch, blanks in the target often get the number -100, and the error function skips them. And if you take the mean over places, take the real ones only.
% Empty chairs in the cinema do not laugh.
! Dividing by all places. Short sentences then seem easier.
? How do I save the blanks? || Sort by length and pack similar ones together, or put several sentences into one row.
@ What does the mask 1 1 0 say? | Ignore the third place | Take only the third | Sum is 2 | Twice the first || 0 means blank.
@ By what do you divide the sum of the errors? | By the number of real places | By all places | By the batch size | By 100 || Otherwise short sentences look too good.
=== ex-embedlookup | A word is a row in a table | 3 | embedding, lookup, one-hot
> An embedding layer is a table. Word number 17 means: take row 17. These rows are learned.
& flow: "cat" > number 17 > row 17 > 300 numbers
~~~
import numpy as np
E = np.random.default_rng(0).normal(size=(5, 3)).round(1)
one = np.eye(5)[2]
print(E[2], (one @ E).round(1))
~~~
The table E has 5 words with 3 numbers each. Multiplying a row that has a 1 at place 2 by the table gives exactly row 2. Looking it up is the same calculation without all the zeros, and so it is quick. During training only the rows of the words that appear are changed. Words used in similar places get similar rows: "cat" and "dog" move towards each other. The same trick works for anything with a number: products, users, cities or weekdays.
% A coat check: number in, coat out.
! Thinking the numbers have meaning from the start. In the beginning they are chance.
? Why not simply the number 17? || Then 18 would be nearly the same word.
@ 50,000 words, 300 numbers each. How many weights? | 15 million | 50,300 | 300 | 50,000 || A large table.
@ Which rows change in a training step? | Those of the words that appeared | All rows | The first row | None || The others had no influence on the error.
=== ex-convcost | Why small filters won | 3 | 3x3 convolution, receptive field, parameters
> Two 3 x 3 filters see as much as one 5 x 5, with fewer weights and one more bend in between.
& bars: one 7 x 7 49 | three 3 x 3 27
~~~
for k, n in ((7, 1), (3, 3)):
    print(f"{n} filters of {k}x{k}: sees {1 + n * (k - 1)} points, weights {n * k * k}")
~~~
The first 3 x 3 filter sees 3 points across. The second one sees 3 results of the first, which together come from 5 points. The third reaches 7. So three small ones see as much as one 7 x 7, but need 27 weights instead of 49. In between there are two more bends (ReLU), so they can describe more. This is calculated for one channel. With 64 channels in and out, both numbers are multiplied by 4,096. Pooling or a stride of 2 makes the view grow even faster.
% Many short steps instead of one leap.
! Large filters in each layer "to see more". Depth and stride do that cheaper.
? Are large ones back? || Yes, in some new networks, but as cheap one-channel filters.
@ Two 3 x 3 in a row see how many points across? | 5 | 3 | 6 | 9 || 3 + 2.
@ Two 3 x 3 filters against one 5 x 5: how many weights per channel pair? | 18 against 25 | 9 against 25 | 25 against 18 | 6 against 10 || Two times nine.
=== ex-depthwise | Cheap filters for phones | 3 | depthwise separable convolution, MobileNet
> First each channel alone, then mix the channels with 1 x 1. About eight times cheaper.
& flow: 64 channels > 64 single 3 x 3 filters > 1 x 1 mixer > 128 channels
~~~
a, b, k = 64, 128, 3
print(
    "normal",
    k * k * a * b,
    " split",
    k * k * a + a * b,
    " times cheaper",
    round(k * k * a * b / (k * k * a + a * b), 1),
)
~~~
A normal filter looks at place and channels at the same time: 3 x 3 x 64 x 128 is 73,728 weights. Split in two, the first step looks only at the place, one filter per channel: 576. The second step mixes the channels at one point: 64 x 128 = 8,192. Together 8,768, 8.4 times fewer. The larger the filter, the more you save, close to k times k. MobileNet is built like this. Measure the true speed on the phone, because counting multiplications is not enough.
% Wash all vegetables first, then mix the salad.
! Expecting eight times more speed. The card may be waiting for memory.
? What is lost? || A little accuracy, often one or two points.
@ Which part mixes the channels? | 1 x 1 | 3 x 3 | Pooling | Dropout || Point by point.
@ Which of the two steps needs most weights? | The 1 x 1 mixer | The single filters | Both the same | None || 8,192 against 576.
=== ex-skipwhy | A motorway past the layer | 3 | residual connection, gradient flow
> Output = input + change. If the layer has nothing to say, it says zero, and nothing is lost.
& flow: x > layer: change > x + change
~~~
import numpy as np

r = np.random.default_rng(0)

def fwd(skip, n=50):
    x = r.normal(size=64)
    for _ in range(n):
        h = np.tanh(r.normal(0, 0.5 / 8, (64, 64)) @ x)
        x = x + 0.1 * h if skip else h
    return x.std()

print("without", f"{fwd(False):.1e}", " with", f"{fwd(True):.2f}")
~~~
The signal goes through 50 layers. Without a shortcut, nearly nothing is left. With one it keeps its size. The reason lies in the plus: each layer may only add a small change to what is already there. On the way back, the slope is split at the plus, and one part runs straight on without being multiplied by anything. That is why networks with over 100 layers became possible in 2015 with ResNet. Every block of a language model has two such shortcuts, one around attention and one around the small network.
% Corrections on a letter in red ink instead of writing it anew each time.
! Different sizes: then plus does not work. A 1 x 1 filter fits them together.
? Why does it help learning? || The slope runs back through the plus undamaged, over a hundred layers.
@ What does a layer learn with a shortcut? | Only the change | Everything | Nothing | The label || The rest passes by.
@ How many shortcuts has a normal transformer block? | Two | None | One | Twelve || Around attention and around the feed-forward part.
=== ex-normwhere | Before or after? Where the norm sits | 3 | pre-norm, post-norm, RMSNorm
> Normalise before the layer, inside the side road, and the motorway stays free. Deep transformers then train calmly.
& vs: After ; norm(x + f(x)) ; needs careful warm-up | Before ; x + f(norm(x)) ; calm
In the old order, the sum x + f(x) is normalised after each layer. So the signal on the motorway is changed again and again, and in a deep network the slopes at the start become unruly. In the new order only the side road is normalised, and the motorway runs from the input to the output untouched. Then a last norm is needed at the very end. Nearly all large language models use it. RMSNorm divides (3, 4) by 3.5 and gives (0.85, 1.13).
% A toll station on the side road, not on the motorway.
! Changing it in a finished model. The weights do not fit any more.
? What is RMSNorm? || Only divide by the size, without subtracting the mean. Cheaper and as good.
@ Pre-norm looks like? | x + f(norm(x)) | norm(x + f(x)) | f(x) + norm(f) | norm(norm(x)) || Norm in the side road.
@ What must not be forgotten with pre-norm? | One more norm at the very end | A second motorway | Batch norm | Nothing || The sum on the motorway has grown and was never normalised.
=== ex-attncount | What is inside an attention head? Counting shapes | 3 | multi-head attention, QKV, shapes
> Three matrices make question, key and value. With size 512 and 8 heads each head works with 64 numbers.
& flow: tokens x 512 > Q, K, V > 8 heads of 64 > tokens x tokens table > back to 512
~~~
import numpy as np

r = np.random.default_rng(0)
T, d, h = 6, 32, 4
x = r.normal(size=(T, d))
q, k, v = (
    np.reshape(x @ r.normal(0, d**-0.5, (d, d)), (T, h, d // h)).transpose(1, 0, 2)
    for _ in range(3)
)
s = q @ k.transpose(0, 2, 1) / (d // h) ** 0.5
a = np.exp(s) / np.exp(s).sum(-1, keepdims=True)
print(a.shape, a.sum(-1)[0].round(2), (a @ v).transpose(1, 0, 2).reshape(T, d).shape)
~~~
Six tokens with 32 numbers each go in. Three matrices make questions, keys and values, and each is cut into 4 heads with 8 numbers. The table a has the shape (4, 6, 6): for each head, who looks at whom. Each row adds up to 1. At the end the heads are put together again to 6 x 32. The table does not depend on the size 32, only on the number of tokens. So long texts are expensive because of the table, and wide models because of the matrices.
% Eight people read the same letter, each looks for something else.
! Forgetting to divide by the root. The softmax then becomes a yes or no, and learning stops.
? How many weights has it? || Four matrices d x d: with 512 about one million, no matter how many heads.
@ d = 768 with 12 heads. Numbers per head? | 64 | 768 | 12 | 9,216 || 768 / 12.
@ 100 tokens, 8 heads. How many cells do all tables have together? | 80,000 | 800 | 10,000 | 6,400 || 8 times 100 times 100.
=== ex-posenc | Which came first? Telling positions | 4 | positional encoding, RoPE
> Attention sees a bag. Give each place a mark. RoPE turns the vectors by an angle that grows with the place.
& vs: Without ; "dog bites man" = "man bites dog" | With ; each place turned a little further
~~~
import numpy as np

rot = (
    lambda v, p, w=0.5: np.array(
        [[np.cos(p * w), -np.sin(p * w)], [np.sin(p * w), np.cos(p * w)]]
    )
    @ v
)
a, b = np.array([1.0, 0]), np.array([0.8, 0.6])
print([round(float(rot(a, p) @ rot(b, p + 2)), 3) for p in (0, 5, 100)])
~~~
The three numbers are equal: only the distance counts, not the place.
Imagine each word as a hand of a clock. Its place decides how far the hand is turned. When two words are compared, only the angle between them counts. The code shows it: at places 0 and 2, 5 and 7, 100 and 102 the result is -0.073 each time. So "two words apart" always looks the same, wherever it stands. The real method uses many hands with different speeds, quick ones for near words and slow ones for far words. RoPE is used in most open language models today.
% Clock hands: you read the time between two, not the date.
! Using a model for texts ten times as long as in training. It has never seen those angles.
? How are they made longer? || By turning more slowly, and a little more training.
@ What does RoPE make the product depend on? | The distance between two tokens | The first place | The length of the text | Nothing || Both are turned.
@ What would happen without any position? | "dog bites man" and "man bites dog" would look the same | Nothing | The model would be slower | Words would be deleted || Attention alone sees only which words are there.
=== ex-flashneed | Fast attention is the same attention | 3 | FlashAttention, memory bandwidth
> It calculates exactly the same, only in blocks that fit into the small fast memory. No approximation.
& bars: large table through slow memory 100 | in blocks 25
For 8,000 tokens, the table "who looks at whom" has 64 million cells per head. The normal way writes it into the large but slower memory of the card and reads it again. Most of the time is spent waiting. Flash attention cuts the table into blocks that fit into the small fast memory, finishes each block there and only keeps the result. So the big table is never stored, and memory grows with the length and no longer with its square. The number of calculations still grows with the square.
% Cooking next to the fridge instead of in another house.
! Thinking you must retrain. It is only another way of calculating.
? How do I switch it on? || In PyTorch use scaled_dot_product_attention. It chooses the best way itself.
@ What does it change in the result? | Nothing | It is rougher | It is shorter | It needs new weights || Only the speed.
@ The text becomes twice as long. How much more calculating is there in attention? | Four times | Twice | The same | Half || Flash attention saves memory and waiting, not the square.
=== ex-datathroughput | The card is waiting for pictures | 3 | dataloader, bottleneck, GPU utilisation
> If the card is busy only 30 percent of the time, do not buy a card. Load faster.
& flow: disk > unpack > crop > stack > card | cycle: load > wait > calculate > wait
~~~
def per_s(load_ms, workers, gpu_ms, batch=32):
    return round(min(workers * 1000 / load_ms, batch * 1000 / gpu_ms))

for w in (1, 4, 8, 16):
    print(w, "helpers:", per_s(12, w, 60), "pictures per second")
~~~
One helper needs 12 ms per picture, so it delivers 83 per second. The card could take 533. With 4 helpers you get 333, and the card is still hungry. With 8 it is satisfied, and 16 bring nothing more. To find out who is slow, train once with the same batch kept in memory. If that is much quicker, loading is the brake. Useful steps: make pictures small once and save them, pack them into large files, use «pin_memory=True» and as many helpers as you have cores.
% A racing driver behind a tractor.
! 16 helpers on a computer with 4 cores.
? What brings most? || More helpers, smaller pictures saved in advance, larger files instead of a million tiny ones.
@ The card is at 30 percent. Where do you look first? | At loading the data | At the network | At the colours | At the loss || It is hungry.
@ Training with one fixed batch is three times as quick. What does that show? | Loading the data is the brake | The card is too weak | The network is too large | The labels are wrong || Without loading, the card can finally work.
=== ex-emaweights | The average of many yesterdays | 3 | EMA, weight averaging
> Keep a second copy: 99.9 percent old, 0.1 percent new. It is calmer and often better.
& plot: step; score | live: 1,70 2,76 3,73 4,79 5,75 6,80 | average: 1,70 2,73 3,75 4,77 5,79 6,81
~~~
import numpy as np

r = np.random.default_rng(0)
w = 5 + r.normal(0, 1, 5000)
e = w[0]
for x in w:
    e = 0.99 * e + 0.01 * x
print("last", w[-1].round(2), " average", e.round(2), " truth 5")
~~~
While learning, the weights tremble around the best place, because every batch pulls in a different direction. In the test the last value is 3.11, far from the truth of 5, while the running average is 5.01. The factor decides how far it looks back: 0.99 about 100 steps, 0.999 about 1,000. For a short training use a smaller factor. Learn with the live weights, but test and save the average. It needs the memory of a second model.
% A photo with a long exposure: the shaking disappears.
! Judging it after 100 steps. It still remembers the beginning.
? Where is it standard? || In image generation and in learning without labels.
@ Factor 0.99. About how many steps does it look back? | 100 | 10 | 99 | 1 || 1 / 0.01.
@ You train for 500 steps with the factor 0.9999. What is wrong? | The average still remembers the start | It is too quick | It forgets everything | Nothing || It looks back 10,000 steps, far more than you have.
=== ex-dropoutscale | Why the others are made larger | 3 | inverted dropout, expectation
> If half of the neurons are silent, the rest is doubled, so that the sum stays the same on average.
& cells: 2 *0* 6 *0* | from 1 2 3 4 with half switched off
~~~
import numpy as np

r = np.random.default_rng(0)
x = np.ones(100_000)
p = 0.3
print("mean after dropout:", (x * (r.random(x.size) > p) / (1 - p)).mean().round(3))
~~~
100,000 neurons all say 1. If 30 percent are switched off, the sum falls to 70,000. Dividing the rest by 0.7 brings it back to about 100,000. So the next layer sees the same size in training as later in use, when all neurons are on. That is why nothing has to be changed for use: with «model.eval()» dropout simply does nothing. Usual values are 0.1 for transformers and 0.5 for large layers at the end of older networks.
% Half of the choir is ill, the rest sings twice as loud.
! Dropout directly before the last output. It only makes the answer wobble.
? Do large models still use it? || Seldom. With enough data it only slows down.
@ 30 percent are off. The rest is multiplied by? | 1.43 | 0.7 | 1.3 | 3.3 || 1 / 0.7.
@ What does dropout do after model.eval()? | Nothing | It drops 50 percent | It doubles all values | It deletes weights || In use all neurons work, and no scaling is needed.
=== ex-confmat-train | Watch both curves | 3 | training curve, validation curve, overfitting
> Training error falls, test error rises: it is learning by heart. Both high: it is too small or badly set.
& plot: epoch; error | training: 1,60 3,35 5,20 8,8 12,2 | test: 1,62 3,40 5,33 8,36 12,45
Follow the two curves. Until epoch 5 both fall: the network learns things that also hold for new data. After that the training error goes on to 2, but the test error climbs from 33 to 45. Now it is learning single examples by heart. So save the model whenever the validation error reaches a new low, and stop when nothing has improved for a few epochs. If both curves are flat at 60 instead, the network is too small, the step size is wrong, or there is a bug.
% A pupil who knows the exercises by heart and fails at new ones.
! Only looking at training. It always looks good.
? What do I do at epoch 5? || Stop there, or give more variety, more data, more brakes.
@ Test error is lowest at epoch 5. Which model do you keep? | The one from epoch 5 | The last | The first | All of them || Afterwards it gets worse.
@ The curves lie close together, and both still fall. What do you do? | Go on training | Stop at once | Delete data | Add dropout || There is still something to learn, and no learning by heart yet.
=== ex-seqpack | Do not ship air: packing | 3 | sequence packing, efficiency, batching
> Texts of very different length waste half the calculation with blanks. Put several into one row, with walls in between.
& cells: A A A *B* *B* C C C | three texts in one row of 8, and nobody looks over the wall
~~~
L, rows = sorted([700, 300, 512, 200, 100, 212, 900, 124], reverse=True), []
for n in L:
    r = next((r for r in rows if sum(r) + n <= 1024), None)
    r.append(n) if r else rows.append([n])
print(
    rows,
    " used:",
    round(sum(L) / (1024 * len(rows)), 2),
    " alone:",
    round(sum(L) / (1024 * len(L)), 2),
)
~~~
Eight texts have between 100 and 900 tokens. If each gets its own row of 1,024, only 37 percent is text and the rest is blanks. The program sorts by length and puts each text into the first row where it fits. Three rows are enough, 99 percent full. Training is then more than twice as quick. Two things must be kept apart: attention may not look over the wall, and the place numbers start at 0 for each text. Check that your library does both.
% Tetris in the lorry.
! Forgetting the walls. Text B then reads text A.
? What else must begin anew? || The place numbers in each text.
@ What does packing save? | Calculation on blanks | Memory of the disk | Labels | Layers || The rows are full.
@ The walls are missing. What does the model learn? | To use words from strange texts | Nothing | To read quicker | To count || Text B sees text A, although they have nothing in common.
=== ex-fpn | Large and small at once: a pyramid of views | 3 | feature pyramid, multi-scale detection
> Deep layers know what it is, early ones know where. Bring the knowledge back down, and small things are found, too.
& stack: Deep: small picture, much meaning | Middle | Early: large picture, exact places
A photo of 640 points is halved five times and is then 20 points wide. The deep layer knows "there is a person", but a person of 20 points has shrunk to less than one point. The early layer still sees him, but only as edges. The pyramid enlarges the deep picture and adds it to the early one. So each level knows what and where. Large things are searched for on the small level, small things on the large one.
% A map of the town and a street map, lying on top of each other.
! Shrinking photos to 224 points and searching for screws. They have vanished.
? Where is it used? || In nearly every detector and in outlining.
@ Which layers know the exact place? | The early ones | The deep ones | The last | None || They are still large.
@ Where does the pyramid look for tiny things? | On the large, early level | On the smallest level | Nowhere | Outside the photo || There a tiny thing still covers several points.
=== ex-anchorless | Finding things without prepared boxes | 3 | anchor-free detection, center point, DETR
> Older detectors tried thousands of ready boxes. Newer ones say for each point: "Am I a centre? How far to the edges?"
& vs: With boxes ; 9 shapes per point ; many settings | Without ; centre and four distances
With ready boxes you must decide beforehand which shapes are possible: wide, tall, small. If your things look different, for example long needles, they are missed. Without boxes, a point in the middle of a car says: I am a centre, 10 to the left, 20 to the right, 5 up, 15 down. From that comes the box. Often several neighbouring points find the same car, so doubles are removed by comparing overlaps (NMS). DETR avoids this: each of its 100 questions finds a different thing.
% Pointing at the middle and stretching out your arms.
! Two things with the same centre. Then points on different scales must share the work.
? What does DETR do? || It asks 100 questions at once, each finds one thing or says "nothing". No removing of doubles is needed.
@ What does a centre point tell in addition? | Distances to the four edges | The colour | The name of the photo | The next centre || That gives the box.
@ Why must doubles be removed? | Neighbouring points find the same thing | The photo is there twice | The boxes are too small | To save memory || Each of them reports its own box.
=== ex-gradcheck | Is my slope right? Check it by pushing | 3 | gradient check, finite differences
> Push a weight a tiny bit up and down, look how the error changes, and compare with your formula.
& flow: w + tiny > error > w - tiny > error > difference / (2 x tiny)
~~~
import numpy as np

f = lambda w: np.sin(w[0]) * w[1] ** 2
w = np.array([0.7, 1.3])
mine = np.array([np.cos(w[0]) * w[1] ** 2, 2 * np.sin(w[0]) * w[1]])
h = 1e-5
num = np.array([(f(w + h * e) - f(w - h * e)) / (2 * h) for e in np.eye(2)])
print(mine.round(6), num.round(6))
~~~
The slope says how much the error changes when a weight moves. You can simply try it. Move the weight up by 0.00001 and down by 0.00001, take the difference and divide by 0.00002. In the example both ways give 1.292583 and 1.674966. If yours differs in the third digit, the formula has a bug. Do this with 64-bit numbers, because in 32 bits the tiny change drowns in rounding. PyTorch has «torch.autograd.gradcheck» for it.
% Wiggling a lever to see which door moves.
! A step that is too small. Then you only see rounding errors.
? When do I need it? || When you write your own layer or loss.
@ Which formula is more exact? | Up and down, divided by two steps | Only up | Only down | None || The errors cancel.
@ Why not train the whole network this way? | Each weight needs two extra runs | It is less exact | It is forbidden | It gives no slope || With a million weights that is two million runs per step.
=== ex-tokenloss | A slightly smaller loss, a much better model | 3 | loss, perplexity, scale
> From 2.0 to 1.9 sounds like nothing. The model now hesitates between 6.7 instead of 7.4 words, at every single step.
& bars: loss 3.0 20 | loss 2.0 7.4 | loss 1.9 6.7
~~~
import math

for l in (3, 2, 1.9):
    print(
        l,
        round(math.exp(l), 1),
        " chance for 20 right words:",
        f"{math.exp(-l * 20):.1e}",
    )
~~~
Turn the loss into a number you can feel: exp(loss) is the perplexity. A loss of 2.0 means the model wavers as if between 7.4 equally good words. At 1.9 it is 6.7. In one step that is only 10 percent better. But a sentence has 20 steps, and all of them must be right: exp(20 times 0.1) is exp(2), about 7. So a tiny gain in loss can be the difference between broken and fluent text.
% A runner who saves a second per lap wins the marathon.
! Comparing losses of models with different token pieces.
? Why 20 words? || Small gains multiply along a sentence: here by 7.
@ Loss goes from 2.0 to 1.9. The chance of a 20-word sentence grows by? | About 7 times | 5 percent | 0.1 | Nothing || exp(2).
@ A model has a loss of 0 on a text. What does that mean? | It knew every word for certain | It is broken | It guesses at random | It has no words || exp(0) is 1: only one possible word each time. Suspicious!
=== ex-synthdata | Practise with made-up pictures | 3 | synthetic data, domain randomization, sim to real
> In a simulator you get a million labelled pictures at once. Make light, colours and backgrounds wild, so that reality is only one more variant.
& flow: simulator > 1,000 kinds of light > training > a few true photos > use
A simulator knows where each thing stands, so labels are free and exact. But its pictures look too clean. If you change light, colour, angle and background at random, the network can only rely on the thing itself. This is called domain randomisation. Always test on real photos and never on simulated ones. A good plan: train on 100,000 made-up pictures, then a little on 300 real ones, and measure on 200 other real ones.
% A flight simulator before the first real start.
! Only made-up data. The model learns the look of the simulator.
? How many real ones? || A few hundred at the end often bring more than a million more made-up ones.
@ Why change the background wildly? | So that only the thing counts | To have more fun | To save memory | To confuse people || Nothing else stays the same.
@ On what do you measure the model? | On real photos | On simulated ones | On both mixed | On the background || Only reality tells you if it works.
=== ex-hyperorder | Which knob first? | 3 | hyperparameter tuning order, priorities
> First the step size, then batch size and brakes, then the size of the network. The rest brings crumbs.
& bars: step size 60 | regularisation 20 | size of the network 15 | everything else 5
With a wrong step size nothing else matters: the network explodes or stands still. So spend the first runs on it: 0.0001, 0.001 and 0.01. Then look at the curves. If training is much better than validation, turn up the brakes (dropout, weight decay, augmentation). If both are bad, take a larger network. Before each run, write down what you expect. If you are surprised, you have learned something. And if 8 percent of the labels are wrong, repair those first.
% Tuning a guitar: first the thick strings.
! Tuning ten knobs for one point when the labels are wrong in 8 percent.
? What do I write down? || Each run: all settings, both curves, a sentence with what you expected.
@ Which knob do you turn first? | Step size | Activation | Seed | Number of heads || It decides whether anything works.
@ Training 98, validation 80. Which knob is next? | The brakes, or more data | A larger network | More steps | Nothing || The gap shows that it learns by heart.
=== ex-ensembledl | Five nets in one: cheap teams | 3 | snapshot ensemble, test-time dropout, deep ensembles
> Five separately trained networks are more exact and know better when they do not know. Cheaper: snapshots from one training.
& grid: way ; cost ; gain | 5 trainings ; 5 times ; best | 5 snapshots ; once ; good | 30 throws with dropout ; once ; some doubt
Five networks that began with different random weights end in different places and make different mistakes. Average their chances, not their weights. In the example 0.9, 0.8 and 0.1 give a mean of 0.6, but the 0.1 is a warning: somebody sees something else. Snapshots are cheaper: let the step size go up and down like a wave and save the network in each valley. In use, five networks need five times the computing. You can distil them into one afterwards.
% Five doctors, or one doctor on five days.
! Averaging the weights of different networks. You must average the answers.
? What does the spread tell? || If all five say something else, hand it to a person.
@ All five disagree strongly. What do you do? | Ask a person | Take the first | Take the mean and be glad | Delete the picture || Disagreement is a warning.
@ Why may you not average the weights of different networks? | The same place means something else in each one | They are too large | It is forbidden | It is too slow || Neuron 7 may see edges in one and colours in another.
=== ex-interpretprobe | Does it know grammar inside? Probes | 3 | probing classifier, representations
> Take the inner numbers of a frozen network and train a tiny model on them. If it finds the verb, the information was in there.
& flow: sentence > frozen network > inner vector > tiny linear model > "verb"
Freeze the network and collect its inner numbers for 5,000 words, together with the label "verb" or "not". Then train a tiny linear model. If it finds 92 percent of them, the information lies there in an easy form. The check: give the words random labels and train the same probe. If it now gets 55 where guessing gives 50, the probe itself can hardly learn by heart, and 92 means something. But "the information is there" does not mean that the network uses it.
% Listening at the wall with a glass.
! A large probe. It then learns the task itself, and you praise the wrong one.
? How do I test the probe? || Train it on random labels as well. If it is good there, too, it is too strong.
@ What must stay frozen? | The large network | The probe | Both | Nothing || You only look.
@ The probe finds the verb. Does the network use this knowledge? | Not proven, it is only there | Yes, for sure | No, never | Only at night || For that you must change the numbers and see if the answer changes.
=== ex-lossweights | Two teachers shout at once: weighing losses | 3 | multi-task loss, weighting, uncertainty
> If one loss is 100 and the other 0.1, only the first one is heard. Bring both to a similar size.
& bars: depth in mm 1000 | class 2 | after weighing: both 1
A network shall guess the distance in millimetres and the kind of thing. The first error is 1,000, the second 2. Added up, the step nearly only serves the distance. Divide each error by its value at the start, and both begin at 1. Or simply use metres instead of millimetres. After that, watch both curves: if one task gets better and the other worse, they pull in opposite directions. Then change the weights slowly, or give each task its own last layers.
% A drummer next to a flute player.
! Weights from a paper with other data.
? How do I find them? || Divide each by its value at the start, then turn them slowly while watching both tasks.
@ Losses 50 and 0.5. Which weights make them equal? | 0.02 and 2 | 1 and 1 | 50 and 0.5 | 0 and 1 || Both give 1.
@ Errors 200 and 4. Which weights make both 1? | 0.005 and 0.25 | 200 and 4 | 0.5 and 0.5 | 1 and 50 || 1 divided by 200 and 1 divided by 4.
=== ex-hardneg | Learning from the nearly right: hard negatives | 3 | hard negative mining, contrastive, triplet
> Cat against lorry teaches nothing any more. Cat against lynx does.
& cells: easy easy easy *lynx* | from the easy ones nothing is learned any more
~~~
import numpy as np
s_pos, neg = .80, np.array([.05, .10, .72, .78])
print("loss per negative:", np.maximum(0, .2 + neg - s_pos).round(2))
~~~
The right partner has a likeness of 0.80. Three strangers have 0.05, 0.10 and 0.72, and a fourth 0.78. The rule says: strangers must stay at least 0.2 below. The first two are far below, so their error is 0 and they teach nothing. Only 0.72 and 0.78 give an error. So look for strangers that are nearly right. But the very nearest are often no strangers at all: a second photo of the same person with a wrong label. Take those from the middle.
% Chess against somebody who is slightly better.
! The very hardest ones. They are often wrongly labelled, and the training collapses.
? Which then? || Those of medium hardness, or a mix from the batch.
@ Which pair teaches most? | Similar, but different | Completely different | The same twice | Random noise || Just at the border.
@ Margin 0.2, right 0.8, stranger 0.65. What is the error? | 0.05 | 0 | 0.2 | 0.15 || 0.2 plus 0.65 minus 0.8.
=== ex-lookahead | What cannot be learned by slopes | 3 | non-differentiable, straight-through, Gumbel
> "Choose one" has no slope. Trick: decide hard on the way forward and act on the way back as if it had been soft.
& flow: soft shares 0.7, 0.3 > forward: 1, 0 > backward: slope of 0.7, 0.3
~~~
import numpy as np

r = np.random.default_rng(0)
logp = np.log([0.7, 0.2, 0.1])
pick = (logp + r.gumbel(size=(100_000, 3))).argmax(1)
print("chosen:", (np.bincount(pick) / 100_000).round(2))
~~~
"Take the largest" jumps: 0.51 against 0.49 gives a clear 1 and 0. If you change the numbers a little, nothing happens, so the slope is 0 and nothing can be learned. The trick is called straight-through: decide hard, but on the way back use the slope of the soft shares. The code shows the Gumbel trick. It adds random noise to the logarithms and takes the largest. After 100,000 draws the shares are 0.7, 0.2 and 0.1, exactly as wanted.
% A light switch that you treat like a dimmer when learning.
! Forgetting that the slope is now a white lie. Keep an eye on whether it still learns.
? What is the Gumbel trick? || Add special noise and take the largest. That draws exactly with the right chances.
@ Why does argmax have no slope? | It jumps | It is slow | It is too long | It is random || Flat, then a jump.
@ What is not quite honest about straight-through? | The slope belongs to the soft version, not to the hard one | The numbers are made up | It draws wrongly | It skips layers || Forward and backward do not fit together exactly.
=== ex-coldnumbers | Forgetting the units of the input | 3 | input normalisation, standardise, preprocessing
> Pictures from 0 to 255, or 0 to 1, or around 0? The network only understands what it was trained with.
& grid: network ; wants | A ; 0 to 1 | B ; minus mean, by spread | C ; -1 to 1
~~~
import numpy as np
p = np.array([0, 128, 255.])
print((p / 255).round(2), ((p / 255 - .45) / .22).round(2), (p / 127.5 - 1).round(2))
~~~
The output shows the same three pixels in three languages. 128 is 0.50 in the first, 0.24 in the second and 0.00 in the third. A network trained in the second language, but fed with the first, sees all pictures as pale and flat. It still answers, only worse. That is why nobody notices. Ready models bring their recipe: in torchvision it is «weights.transforms()», at Hugging Face the processor. Also check the order of colours, RGB or BGR, and the size.
% A thermometer in Fahrenheit and a nurse who thinks in Celsius.
! Loading a finished network and guessing. Its preprocessing is part of it.
? How do I notice? || Results are poor but not random. That is the mean part.
@ A network trained on 0 to 1 gets 0 to 255. What happens? | It sees everything as extremely bright | Nothing | It becomes better | It stops || 255 times too large.
@ OpenCV loads photos as BGR, the network wants RGB. What happens? | Red and blue are swapped, results get a bit worse | An error | Nothing | The photo is upside down || No error appears, only weaker results.
=== ex-inferbatch | One at a time, or forty together? | 3 | batch inference, latency, throughput
> A card likes full trays. For one user it is quick alone, for a thousand users it must collect.
& plot: group; answers per second | rate: 1,90 4,300 16,800 64,1400 256,1600
The card has thousands of small calculators. One picture uses only a few of them. In the picture, one at a time gives 90 answers per second, 16 together give 800 and 256 give 1,600. From 64 to 256 the rate hardly grows any more, but each person waits longer. So collect for a few milliseconds, at most a fixed number, then go. For language models, new questions can join while others are still being answered. That is called continuous batching.
% A pizza oven: one pizza or eight, both take ten minutes.
! Testing with 256 and going live with 1.
? How long do I wait for the tray? || A few milliseconds. Then go, full or not.
@ The oven takes 8 pizzas in 10 minutes. Per hour? | 48 | 8 | 6 | 80 || 6 trays.
@ The group grows from 64 to 256 and the rate only from 1,400 to 1,600. What do you choose? | Probably 64, as people wait less | 256, always | 1 | 1,000 || Four times the waiting for a small gain.
=== ex-onnx | Out of Python and into the world: export | 3 | ONNX, TorchScript, torch.export, runtime
> Export writes the network down as a plan of steps. A small program then runs it on a phone, in a browser or in C++.
& flow: PyTorch > export with an example input > model.onnx > runtime > compare the numbers
~~~norun
import torch

torch.onnx.export(
    model.eval(),
    (example,),
    "model.onnx",
    input_names=["x"],
    dynamic_axes={"x": {0: "batch"}},
)
# then: run both with the same 20 inputs and compare
~~~
PyTorch needs Python and hundreds of megabytes. For a phone you only want the calculation. Export follows one example through the network and writes down each step. Because it follows one path, an «if» that depends on the data can get lost. «dynamic_axes» says which sizes may change, here the number of pictures. Newer PyTorch versions export with «dynamo=True» and call this «dynamic_shapes», so look at the manual of your version. Afterwards run 20 inputs through both and compare.
% Sheet music instead of taking the musician along.
! Fixing the size of the group by mistake. It then only works for exactly 1.
? Must the results be equal? || Nearly: differences of 0.00001 are normal. Whole points are not.
@ What do you do right after the export? | Compare outputs | Delete the original | Train again | Celebrate || Same input, same answer?
@ The network has an "if" that depends on the input. What can happen? | Only the path of the example is exported | Both paths, always | The export is twice as quick | Nothing || The recording only sees what really ran.
=== ex-rnntoday | Old, but not dead: when a small RNN is enough | 3 | GRU, streaming, edge
> For a stream of sensor values on a watch a small GRU is ideal: one step in, one step out, always the same memory.
& vs: Transformer ; keeps everything, grows | GRU ; one note of 64 numbers, stays
A GRU has one note of, say, 64 numbers. With each new value it decides what to wipe out and what to add. After a day with 8.6 million values the note is still 64 numbers. A transformer would have to look back at all of them. The price: what does not fit into the note is gone. And training is slow, because step 5 must wait for step 4. State space models keep the note but use a formula that can be calculated for all steps at once.
% Remembering the thread of a talk without a recorder.
! Using it for long documents. The note is too small for the beginning.
? What came of the idea? || State space models such as Mamba: one running note, but trained in parallel.
@ How much memory does a GRU need after an hour? | As much as at the start | A thousand times more | None | It depends on the wind || One note.
@ Why is training a GRU slow on long texts? | Each step must wait for the one before | It has too many weights | It needs labels | The note is too large || The steps cannot be done side by side.
=== ex-tinytrain | Which layers do I train? | 3 | freezing, head, fine-tuning strategy
> Few pictures: only the last layer. More: the upper half. Many: everything, with tiny steps.
& grid: pictures ; train ; step size | 200 ; last layer ; 0.001 | 5,000 ; upper half ; 0.0003 | 100,000 ; all ; 0.0001
~~~norun
for p in model.parameters(): p.requires_grad = False
model.fc = torch.nn.Linear(2048, 5)                       # new, so it learns
opt = torch.optim.AdamW(model.fc.parameters(), lr=1e-3)
~~~
The network has learned edges, textures and shapes from a million photos. With 200 leaves you replace only the last layer: 2,048 inputs times 5 classes plus 5 gives 10,245 numbers to learn. The others are frozen: «requires_grad = False» means "do not change". With 5,000 photos you release the upper half, with 100,000 everything. The older the layer, the smaller the step. Watch out for batch norm: even when frozen, it changes its saved means unless you put these layers into eval mode.
% A renovated house: new kitchen, old walls.
! Large steps on old weights. What was learned from a million photos is gone in an hour.
? A good order? || First only the head until it is calm, then release more and lower the step.
@ 300 photos of leaves. What do you train? | The last layer | Everything | Nothing | Only the first || The rest already knows edges and shapes.
@ 10 classes and 512 inputs. How many numbers has the new last layer? | 5,130 | 5,120 | 522 | 10 || 512 times 10 plus 10 for the shifts.
=== ex-moe | Many experts, only two at work: MoE | 3 | mixture of experts, router, sparse
> A router sends each token to 2 of 64 experts. The model knows a lot and calculates little.
& flow: token > router > expert 7 and 31 > mixed answer
Think of a hospital with 64 doctors. A desk at the entrance sends each patient to two of them. The hospital knows a lot, but each patient costs only two visits. The desk is a small layer and learns together with the doctors. Without a rule it would send everybody to the same popular doctor, so an extra error punishes this. All 64 must be in memory, because the next token may need any of them. That is why such models are quick for their size, but need large machines.
% A hospital: you see two doctors, not all sixty.
! All tokens to the same expert. A small extra loss makes the router share fairly.
? What stays expensive? || Memory. All experts must be loaded, also those who rest.
@ 64 experts, 2 active. What is saved? | Calculation | Memory | Data | Layers || All weights are still there.
@ Why does such a model still need so much memory? | All experts must be ready | Two experts are huge | The desk is large | It saves all answers || The next token may go to any expert.
=== ex-distill2 | What the teacher says with "almost" | 3 | knowledge distillation, soft labels, temperature
> "Dog 0.9, wolf 0.09, car 0.0001" teaches more than "dog". The small one learns what is similar.
& bars: dog 90 | wolf 9 | car 0.01
The label only says "dog". The teacher says dog 0.90, wolf 0.09 and car 0.0001. So the pupil learns that this dog looks a bit like a wolf. One photo now teaches three things. At temperature 1 the 0.09 is hardly heard. Temperature 4 raises the small values, so that they count more. Usually one mixes: part of the error comes from the teacher, part from the true label. The pupil often gets nearly as good with a tenth of the size.
% A teacher who says why the second answer was not bad either.
! Copying a teacher's answers without checking whether the licence allows it.
? What does temperature do? || It lifts the small numbers so that the pupil can hear them.
@ What do soft labels tell in addition? | Which classes are alike | The file name | The learning rate | Nothing || Wolf is nearer to dog than a car.
@ What does a very high temperature do to the shares? | It makes them nearly equal | It makes one of them 1 | Nothing | It deletes them || Everything is flattened, and the differences get lost.
=== ex-prune2 | Taking out what nobody misses | 3 | pruning, sparsity, structured
> Set the smallest weights to zero and train a little more. Taking out whole rows makes it quicker, single holes hardly do.
& vs: Single holes ; file smaller, speed the same | Whole rows ; really quicker
Say half of the weights are nearly 0. You set them to exactly 0 and train a little more, and the quality often comes back. The file becomes smaller, but the card still multiplies all zeros. It only becomes quicker if whole rows disappear: with 256 instead of 512 channels in and out, a quarter of the work is left. Which rows can go? Look at the size of their weights, or switch each one off and see how much the error grows.
% Cutting a hedge: single leaves or whole branches.
! Counting zeros and promising speed. The card multiplies zeros, too.
? How much goes? || Often half without pain, 90 percent with a lot of care.
@ What makes a network truly quicker? | Removing whole rows or channels | Single zeros | More epochs | Longer names || Then the matrices shrink.
@ 80 percent of the single weights are 0, but nothing got quicker. Why? | The card multiplies the zeros as well | Zeros are heavier | The network is too small | It must be restarted || The matrix still has the same size.
=== ex-quantaware | Rounding while learning: QAT | 3 | quantisation-aware training, PTQ
> If you round only afterwards, you may lose points. If it feels the rounding during training, it adapts.
& flow: weight > rounded forward > error > slope passes through the rounding > weight
~~~
import numpy as np

w = np.array([-0.9, -0.1, 0.05, 0.42, 0.88])
s = np.abs(w).max() / 7
print("4 bits:", np.round(w / s).astype(int), "->", (np.round(w / s) * s).round(2))
~~~
4 bits have only 16 steps. The code divides all weights by a fixed step, here 0.129, rounds and multiplies back. So 0.42 becomes 0.39 and 0.05 becomes 0. If you do this after training, the network has never practised with such weights. In QAT each forward pass uses the rounded values, while the exact ones are kept in the background and changed. So the network finds weights that survive rounding. It costs a further training, so first test whether simple rounding is good enough.
% Practising the speech with the microphone you will have.
! Starting with QAT. First try simple rounding. It is often enough with 8 bits.
? When is it worth it? || At 4 bits and fewer, and on small chips.
@ What does the network feel in QAT? | The rounding error | Heat | The user | The number of layers || And learns to live with it.
@ How many steps does an 8-bit number have? | 256 | 8 | 16 | 1,000 || 2 to the power of 8.
=== ex-ddp | Eight cards, one model: DDP | 3 | distributed data parallel, all-reduce, gradient sync
> Each card has the same model and other data. After each step they average their slopes.
& flow: 8 copies > 8 different batches > average the slopes > 8 equal steps
Eight cards hold the same weights. Card 1 calculates the slopes for pictures 1 to 32, card 2 for 33 to 64, and so on. Then all exchange their slopes and take the mean. So all make the same step and stay equal. The effective batch is 256. In PyTorch, a «DistributedSampler» hands out the data, and you must call «set_epoch» in each round. Otherwise the order never changes. It is rarely 8 times as quick, since the exchange costs time.
% Eight cooks with the same recipe who compare their notes after each pot.
! Forgetting to give each card other data. Then all do the same eight times.
? And the learning rate? || The batch is 8 times larger, so the step is often raised as well, with warm-up.
@ What do the cards exchange? | Slopes | Pictures | Labels | The code || Once per step.
@ Each card gets the same pictures by mistake. What is the effect? | Eight times the work for one batch | Eight times as quick | The cards break | Better results || The mean of eight equal slopes is the same slope.
=== ex-fsdp | When the model does not fit on one card: FSDP | 3 | FSDP, sharding, tensor parallel, pipeline
> Cut weights, slopes and optimiser into pieces and give each card a part. Fetch the pieces of a layer shortly before it works.
& bars: each card holds all 100 | in 8 pieces 13
A model with 7 billion weights needs 28 GB in 32 bits. Adam keeps slopes and two more numbers per weight, so training needs 112 GB. No single usual card has that. With FSDP eight cards hold 14 GB each. When layer 5 is due, each card quickly collects the missing pieces of layer 5, calculates, and throws them away again. The results along the way need memory too, so people often add checkpointing and 16 bits. The cable between the cards must be quick.
% A choir with one songbook: each singer keeps some pages and passes them round.
! Fetching pieces over a slow cable. Then all cards wait.
? What are the other two ways? || Cutting single matrices (tensor parallel), or putting layers on different cards (pipeline).
@ What does FSDP share out? | Weights, slopes and optimiser state | Only pictures | Only labels | The power supply || Each card holds a part.
@ Why does Adam need so much memory? | It keeps two more numbers per weight, besides weight and slope | It saves the data | It stores all steps | It copies the card || The averages of the slopes and of their squares.
=== ex-lossnan | The error says nan: what now? | 3 | nan, debugging, instability
> First look when it began. Usual reasons: step too large, log of 0, division by 0, broken input, 16 bits.
& tree: nan > at step 1: input or log of 0 ; nan > later: step too large ; nan > only in fp16: scaling
~~~
import numpy as np

with np.errstate(all="ignore"):
    print(np.log(0.0) * 0, np.float32(1e38) * 10, np.log(1e-9))
x = np.array([1.0, np.nan, 3])
print("bad rows:", np.flatnonzero(~np.isfinite(x)))
~~~
"nan" means "not a number", and it is contagious: everything it touches becomes nan. The code shows three sources: log(0) times 0, a number too large for 32 bits, and a gap in the input. First ask when it started. At step 1, look at the data with «isfinite» and at every log and every division. After 500 good steps, the step size is probably too large, so take a third of it and clip the slopes. Only with 16 bits? Then use bf16 or the scaler.
% A fuse: find the device, do not only change the fuse.
! Restarting and hoping.
? What do I switch on? || Checking inputs for nan, clipping, and a smaller step. PyTorch can show the place with anomaly detection.
@ nan at the very first step. Look at? | The input data | The last layer only | The weather | The colour of the curve || Something broken came in.
@ It runs well for 500 steps, then nan. What do you try first? | A smaller step and clipping | New labels | A larger network | More classes || A late nan mostly comes from steps that became too large.
=== nx-robot | A robot: sense, think, move, again | 3 | robotics, control loop, actuators, sensors
> Hundreds of times a second: where am I, where do I want to go, a small push in this direction.
& cycle: measure > compare > push
~~~
x, v, goal = 0.0, 0.0, 1.0
for t in range(1, 61):
    push = 6 * (goal - x) - 4 * v
    v += push * 0.05
    x += v * 0.05
    if t % 12 == 0:
        print("after", round(t * 0.05, 1), "s at", round(x, 2))
~~~
The arm wants to go from 0 to 1. The push has two parts: 6 times the distance pulls it on, and 4 times the speed holds it back. After 1.2 seconds it is at 0.89, after 2.4 at the goal, without swinging past. This is called a PD controller. If the arm hangs because of its weight, a small distance always remains. Then you add a third part that collects the remaining error over time, and it becomes a PID controller. Heating, drones and cruise control use it.
% Balancing a broom on your hand.
! Only the distance counts and nobody brakes. Then the arm swings past the goal and back.
? What does the brake do? || The part with the speed. The faster you are, the more it pushes against you.
@ What happens without the braking part? | It swings around the goal | It stands still | It is exact | It flies away at once || Too much speed at the goal.
@ The arm always stops a little below the goal, because it is heavy. What helps? | A part that adds up the remaining error | Less push | More brake | A longer arm || The I in PID grows until the gap is closed.
=== nx-slam | Where am I, and what does it look like here? SLAM | 4 | slam, localisation, mapping, kalman filter, odometry
> Counting steps gets worse with every step. Seeing a known corner corrects it. Doing both together makes a map.
& flow: 10 steps, about here > there is the red door > so I am exactly there > draw the rest anew
~~~
import numpy as np

r = np.random.default_rng(2)
true = guess = fused = 0.0
for t in range(1, 41):
    true += 1
    step = 1 + r.normal(0.05, 0.2)
    guess += step
    fused += step
    if t % 10 == 0:
        fused += 0.9 * (true + r.normal(0, 0.1) - fused)
        print(
            t,
            "steps: only counting",
            round(guess - true, 2),
            " with a landmark",
            round(fused - true, 2),
        )
~~~
A robot counts its steps. Each step has a small mistake, and it is always a little too long, so after 40 steps it is 1.84 off. The second line sees a landmark every ten steps, such as a red door whose place is known. It trusts the door by 90 percent and corrects itself. The error stays around 0.1. In real life, the place of the door is not known at first either. So the robot must guess both together, its own place and the map, and that makes SLAM hard.
% Walking through a dark hotel room, one hand on the wall.
! Taking one corridor for another because they look alike. Then the whole map folds in the wrong place.
? What is a loop closure? || You come back to where you began, and recognise it. All mistakes on the way can now be shared out.
@ Why is counting steps alone not enough? | Small mistakes add up | It is too slow | Steps are forbidden | It needs the internet || After 1,000 steps the room is somewhere else.
@ What does a robot gain when it returns to a place it knows? | It can correct the whole way in between | Nothing | A new battery | A larger map || This is a loop closure. The error is spread over the path.
=== nx-imitate | Learning by watching: imitation and robot models | 4 | imitation learning, behaviour cloning, vla models, robot foundation models
> Show it 200 times, and a network learns: in this picture, this movement. Newer models see, read an order and move: vision, language, action.
& flow: camera + “put the cup into the sink” > one model > the next 16 small movements
A person steers the robot 200 times and puts a cup into the sink. The network learns: this picture, this movement. If it is off by one centimetre once, the next picture looks a bit different from all it has seen. So the next movement is a bit worse, and so on. That is why corrections are so valuable: the robot does it, a person takes over when it goes wrong and shows the way back. Newer models plan 16 small movements at once, which makes them calmer.
% Learning to cook beside your mother, not from a book.
! It has only seen success. As soon as something slips, it is in a place it does not know, and each mistake makes the next one larger.
? How does one help? || Let it try, and a person corrects at the spot where it goes wrong. These corrections are the best data.
@ Why do small mistakes grow with pure copying? | It gets into situations that were never shown | The motor is weak | It forgets the order | The camera is slow || It has never seen how one saves the situation.
@ Which data help most after the first 200 perfect examples? | Corrections of situations that went wrong | 200 more perfect ones | Photos without movements | Longer videos || They show the way back.
=== nx-simreal | From the simulator into the real world | 4 | sim2real, domain randomisation, digital twin
> In the computer a robot can fall a million times for free. So that it also works outside, everything is changed at random: weight, light, friction.
& vs: One perfect world ; fails outside | 10,000 odd worlds ; the real one is just one more
~~~
import numpy as np

r = np.random.default_rng(0)
real = 1.4

def run(kick, weight):
    return kick / weight

one = 5 * 1.0
many = 5 * np.mean(r.uniform(0.6, 2.0, 1000))
print(
    "goal 5. trained in one world:",
    round(run(one, real), 1),
    " in many:",
    round(run(many, real), 1),
)
~~~
The robot must push a box 5 far. In one simulated world the box weighs 1.0, and the learned push is 5. In reality it weighs 1.4, and the box only gets to 3.6. In the second training the weight changes between 0.6 and 2.0. Now the push fits the average, and the box gets to 4.7. A real robot can do even better: it notices from the first movement that the box is heavy, and adapts. The range must include reality, so measure the real thing once.
% A driving school in rain, in snow, with a loaded car and with an empty one.
! Being too proud of the simulator. What it does not know, for instance a loose screw, nobody has practised.
? Is it used beyond robots? || Yes. Drawn pictures with random light for cameras, and simulated patients for heart models.
@ Why change the weight at random during training? | So that the real weight is nothing new | To save time | Because the simulator is broken | For beauty || Outside it is never exactly as assumed.
@ The real weight is 2.6, and training went from 0.6 to 2.0. What do you expect? | It fails more often | It works perfectly | It gets lighter | Nothing changes || Reality lies outside everything it has practised.
=== nx-paper | Reading a paper in three rounds | 3 | reading papers, research, arxiv, critique
> Round one, 5 minutes: title, pictures, last page. Round two, 30 minutes: what is new, what is it compared with. Round three only if you need it: every line.
& flow: 5 min: is it for me? > 30 min: what and how good? > 3 hours: could I build it?
Most papers are not for you, and you should notice that after five minutes. Look at the title, the short summary, the pictures and the main table. In round two ask three things: what is new, what do they compare with, and is the comparison fair? Did the old method get as much tuning as the new one? How many seeds were used? In round three you read the method line by line with a pencil and try a small example with numbers. Few papers deserve this.
% Buying a house: photo, visit, surveyor.
! Reading from the first to the last word and being asleep on page two.
? What do I write down? || Three sentences: which problem, which idea, which proof. And one doubt.
@ What do you look at first? | Abstract, pictures and tables | The formulas | The list of sources | The appendix || There you see whether it is worth more time.
@ What is a warning sign in the main table? | The old methods were not tuned | It has three rows | It is printed small | It names the data || Then the new method wins against a weak opponent.
=== nx-reproduce | Rebuilding a paper: the best exercise there is | 4 | reproduce, replication, ablation, research engineering
> Take a small one. First reach the number of the simple method, then add the new idea, then compare. One thing at a time.
& flow: smallest data set > simple method, same number? > one batch by heart > the new part > compare with 3 seeds
~~~
import numpy as np

old, new = [81.2, 80.6, 81.9], [82.0, 81.1, 82.6]
d = np.subtract(new, old)
print(
    "better by",
    d.mean().round(2),
    "+/-",
    (d.std(ddof=1) / 3**0.5).round(2),
    " seeds:",
    len(d),
)
~~~
You find a paper that says 84.0. First rebuild the simple method it compares with. If the paper says 80.9 for it and you get 81.2, your set-up is fine. Then add the new idea. With three seeds each, the new one is 0.67 better, with a doubt of 0.09. That is small but steady. If you only reach 82.1 instead of 84.0, look for what is not written down: warm-up, augmentation, longer training. Put the list on GitHub, with the numbers that did not work out.
% Cooking a recipe from a famous kitchen in your own.
! Beginning with the large version. After two weeks you do not know which of 14 things is wrong.
? My number is worse. Did I fail? || No. Look for what the paper does not say: preparation of the data, learning rate, how long. Write that down, it is worth something.
@ What do you build first? | The simple method it is compared with | The new idea | A web page | The largest version || If this number already does not fit, the mistake is in your set-up.
@ Why three seeds for each version? | To see if the gap is larger than chance | It is prettier | Three is the maximum | To save time || One lucky run proves nothing.
=== nx-ringattn | Longer than one card: ring attention and friends | 4 | ring attention, long context, sequence parallelism
> The text is cut into pieces, one per GPU. Each works with its piece and passes keys and values on to its neighbour, round in a ring.
& cycle: GPU 1 > GPU 2 > GPU 3 > GPU 4
~~~
n = 1_000_000
layers, d = 32, 4096
one = n * layers * d * 2 * 2 / 1e9
for g in (1, 8, 64):
    print(g, "GPUs: about", round(one / g), "GB of keys and values each")
~~~
For 1 million tokens, 32 layers and 4,096 numbers, keys and values alone need 524 GB in 16 bits. With 64 cards it is 8 GB each. Each card compares its own tokens with its own keys. Then it hands the keys to the right and receives some from the left. After 64 rounds every token has seen all others. The result is the same as on one huge card. While one round is calculated, the next piece is already on its way, so hardly any time is lost.
% Pupils in a circle: everybody hands the notes to the right until all have read all.
! Thinking it saves work. The number of comparisons stays the same, only the memory is shared out.
? What saves work? || Looking only at neighbours, at a few chosen places, or summing up what is old.
@ What does a ring attention share out? | The memory for the long text | The number of layers | The training data | The vocabulary || Each card holds only its piece.
@ How many rounds does a ring with 8 cards need? | 8 | 1 | 64 | 2 || Each piece must visit each card once.
`);
