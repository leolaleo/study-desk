/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== batch-words | Epoch, batch, step: the words of training | 6 | epoch, batch, step, iteration, batch size, shuffle
> A step uses one small pile of examples, an epoch is one walk through all of them.
& nest: Epoch: all 10,000 examples once | 100 batches | one batch: 100 examples, one step
With 10,000 examples and a batch size of 100, one epoch has 100 steps. After each step the weights change a little. Mix the examples before each epoch, so that no pile is one-sided.
~~~
import numpy as np
rng = np.random.default_rng(0); n = 1000
X = np.c_[rng.normal(size=(n, 2)), np.ones(n)]; y = X @ [2., -1, .5] + rng.normal(0, .1, n)
for size in (1000, 100, 10):
    w, steps = np.zeros(3), 0
    for epoch in range(3):
        order = rng.permutation(n)
        for i in range(0, n, size):
            b = order[i:i + size]; w -= .1 * 2 * X[b].T @ (X[b] @ w - y[b]) / len(b); steps += 1
    print(f"batch size {size:4d}: {steps:3d} steps in 3 epochs, weights {w.round(2)}, error {np.mean((X @ w - y)**2):.3f}")
g = lambda s: np.std([(2 * X[b].T @ (X[b] @ np.zeros(3) - y[b]) / s)[0] for b in (rng.integers(0, n, s) for _ in range(500))]).round(2)
print("how much the direction shakes:", {s: float(g(s)) for s in (1, 10, 100)})
~~~
% Learning words with cards: a small pile, then a short break to think. When all cards are done, that is one round.
! If the last batch has only one example, some layers fail. Drop it or change the size.
? What happens if you make the batch four times as large? || Each step looks at more examples, so the direction is calmer, about twice as exact. But there are only a quarter of the steps per epoch. Often one raises the learning rate as well. If it no longer fits into memory, collect the gradients of several small batches.
@ 5,000 examples, batch size 50. Steps in one epoch? | 100 | 50 | 5,000 | 250,000 || 5,000 divided by 50.
@ Why shuffle? | So that each batch is a fair mixture | It is faster | To save memory | To remove doubles || Otherwise a batch may contain only cats.
@ A small batch gives | many restless steps | few exact steps | no learning | the same as a large one || Each direction is a rough guess.

=== activations | Activation functions compared | 6 | relu, gelu, sigmoid, tanh, softmax, leaky, swish
> The bend after each layer decides whether the signal and the blame can get through.
& plot: input; output | ReLU: -4,0 0,0 4,4 | ~sigmoid: -4,0.02 -2,0.12 0,0.5 2,0.88 4,0.98 | GELU: -4,0 -2,-0.05 -1,-0.16 0,0 1,0.84 2,1.95 4,4
Old bends are flat at both ends. Where it is flat, the slope is almost zero, and nothing is learned. ReLU has a slope of 1 for everything positive. GELU and SiLU are soft versions of it.
~~~
import numpy as np
f = {"sigmoid": lambda x: 1 / (1 + np.exp(-x)), "tanh": np.tanh, "ReLU": lambda x: np.maximum(0, x), "leaky": lambda x: np.where(x > 0, x, .1 * x), "SiLU": lambda x: x / (1 + np.exp(-x))}
slope = lambda g, x: (g(x + 1e-4) - g(x - 1e-4)) / 2e-4
x = np.array([-6., -1, 1, 6]); print("slope at     ", x)
for k, g in f.items(): print(f"{k:8s}", slope(g, x).round(2))
rng = np.random.default_rng(0)
for k, g in f.items():
    h, blame = rng.normal(size=(300, 64)), np.ones((300, 64)); W = [rng.normal(0, (1 / 64)**.5 * (2**.5 if k in ("ReLU", "leaky", "SiLU") else 1), (64, 64)) for _ in range(20)]; Z = []
    for w in W: Z.append(h @ w); h = g(Z[-1])
    for w, z in zip(W[::-1], Z[::-1]): blame = (blame * slope(g, z)) @ w.T
    print(f"after 20 layers {k:8s} blame that is left: {np.abs(blame).mean():.1e}")
~~~
% A water tap. The old one is stuck when it is fully open or fully closed. The new one always turns a bit.
! No bend at all: then a hundred layers are only one straight line. No bend after the last layer for a normal number: ReLU there would forbid negative answers.
? What is a dead ReLU? || A neuron whose input is negative for every example. Its output and its slope are zero, so it never changes again. Too large steps cause it. Leaky ReLU, a smaller learning rate or good start values help.
@ Which one do you take inside a network by default? | ReLU or GELU | Sigmoid | Softmax | None || Transformers mostly use GELU or SiLU.
@ Where does softmax belong? | At the end, for one class out of many | After each layer | In the input | Nowhere || It makes chances that add up to 1.
@ Why does sigmoid slow down deep networks? | Its slope is at most 0.25 | It is negative | It needs labels | It is random || Multiplied twenty times, nothing is left.

=== debug-nn | When a network does not learn | 9 | debugging, overfit one batch, nan, loss, learning rate finder, checks
> First let it learn ten examples by heart. If it cannot do that, the mistake is in the code and not in the data.
& tree: what do you see? | loss does not move: rate too small; gradients zero; wrong labels | loss is NaN: rate too large; log of 0; division by 0 | train good, new bad: learned by heart | all good, but useless: a leak, wrong measure
Networks fail silently. They always give a number. So check in a fixed order: first loss, ten examples, gradients, learning rate, and only then the clever things.
~~~
import numpy as np
rng = np.random.default_rng(0); K = 4; X = rng.normal(size=(400, 6)); y = (X[:, :K] + .3 * rng.normal(size=(400, K))).argmax(1)
def train(X, y, lr=.5, steps=300, bug=None):
    r = np.random.default_rng(1); W1, W2 = r.normal(0, .4, (6, 32)), r.normal(0, .2, (32, K)); L = []; Y = np.eye(K)[r.permutation(y) if bug == "labels mixed up" else y]
    for _ in range(steps):
        h = np.maximum(0, X @ W1); z = h @ W2; z -= z.max(1, keepdims=True); p = np.exp(z); p /= p.sum(1, keepdims=True); L.append(-np.log((p * np.eye(K)[y]).sum(1) + 1e-300).mean())
        d = (p - Y) / len(y); g2, g1 = h.T @ d, X.T @ ((d @ W2.T) * (h > 0))
        if bug == "wrong sign": g1, g2 = -g1, -g2
        W1 -= lr * g1; W2 -= lr * g2
    return np.array(L)
print("1. first loss", train(X, y)[0].round(2), " should be near ln(4) =", np.log(4).round(2))
print("2. ten examples by heart:", train(X[:10], y[:10], steps=800)[-1].round(3))
for b in ("wrong sign", "labels mixed up"): print(f"   with the bug '{b}':", train(X[:10], y[:10], steps=800, bug=b)[-1].round(2))
print("3. learning rates:", {lr: float(train(X, y, lr, 60)[-1].round(2)) for lr in (.001, .03, .3, 3, 100)})
~~~
% The lamp does not work. First the plug, then the bulb, then the fuse. You do not rewire the house.
! Do not change three things at once. If it works then, you do not know why, and if not, you know nothing either.
? Your loss is NaN after 200 steps. What do you do? || I lower the learning rate by ten and clip the gradients. I look for a log or a division that can meet a zero, check the inputs for NaN and huge values, and with 16 bit numbers I look at the loss scaling. Then I find the first step in which it happens.
@ What should the first loss be for 10 classes? | About 2.3 | 0 | 10 | 100 || The natural logarithm of 10. It knows nothing yet.
@ It cannot learn 10 examples by heart. What is likely? | A mistake in the code | Too little data | Overfitting | A slow computer || Every network can do that.
@ The loss jumps up and becomes NaN. First try | a smaller learning rate | more layers | more data | a new seed || The steps are too large.

=== norm-layers | Normalisation layers in depth | 7 | batch norm, layer norm, rms norm, group norm, statistics
> Bring the numbers inside the network back to a normal size after each layer, and it learns faster and more calmly.
& grid: kind, average over, used in | batch norm, all examples of the batch, pictures | layer norm, all numbers of one example, transformers | RMS norm, like layer norm without subtracting, newer language models
Batch norm compares an example with its neighbours in the batch. So it behaves differently in training and in use. Layer norm looks only at the example itself.
~~~
import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(5, 3, (4, 6)) * np.array([1, 1, 1, 10, 1, 1])
batch = lambda x: (x - x.mean(0)) / x.std(0); layer = lambda x: (x - x.mean(1, keepdims=True)) / x.std(1, keepdims=True); rms = lambda x: x / np.sqrt((x**2).mean(1, keepdims=True))
print("batch norm: each column", batch(x).mean(0).round(1), batch(x).std(0).round(1)); print("layer norm: each row   ", layer(x).mean(1).round(1), layer(x).std(1).round(1))
print("same example, other neighbours: batch norm", batch(x)[0, 0].round(2), "→", batch(np.r_[x[:1], x[1:] + 4])[0, 0].round(2), " layer norm", layer(x)[0, 0].round(2), "→", layer(np.r_[x[:1], x[1:] + 4])[0, 0].round(2))
class BN:
    def __init__(s): s.m, s.v = 0., 1.
    def __call__(s, x, train):
        if train: m, v = x.mean(), x.var(); s.m, s.v = .9 * s.m + .1 * m, .9 * s.v + .1 * v
        else: m, v = s.m, s.v                                      # in use: the remembered values
        return (x - m) / np.sqrt(v + 1e-5)
b = BN(); [b(rng.normal(5, 3, 32), True) for _ in range(100)]; print("remembered: mean", round(b.m, 1), "spread", round(b.v**.5, 1), "| a single example in use:", b(np.array([8.]), False).round(2))
h = np.ones((1, 64)); q = np.ones((1, 64))
for _ in range(30): W = rng.normal(0, .2, (64, 64)); h = np.maximum(0, h @ W); q = np.maximum(0, layer(q @ W))
print("size of the numbers after 30 layers: without", f"{h.std():.1e}", " with", f"{q.std():.1e}")
~~~
% The volume of a television: advertising is loud, the film is quiet. Good sets bring everything to one level.
! Forgetting eval mode with batch norm gives different answers for the same photo, depending on what else is in the batch.
? Why do transformers use layer norm and not batch norm? || Texts have different lengths, batches can be small, and a model that writes works on one word at a time. Layer norm needs no other examples and behaves in the same way in training and in use.
@ Batch norm in use takes | remembered averages | the averages of the new batch | no averages | random ones || Collected during training.
@ Layer norm averages over | the numbers of one example | the batch | the epochs | the weights || It is independent of its neighbours.
@ Which mistake is typical with batch norm? | Forgetting model.eval() | Too many epochs | No bias | A wrong loss || Then results depend on the batch.

=== embed-layer | Embedding layers for categories | 6 | embedding, lookup table, categorical, entity embedding, dimension
> An embedding layer is a table with one learned row of numbers for each category.
& flow: "Pune" is number 2 > look up row 2 > 0.8, −0.1, 0.4 > goes into the network
Ten thousand products as yes or no columns are clumsy, and no two are alike. With an embedding, each gets maybe 16 numbers, and similar ones end up near each other because it helps the prediction.
~~~
import numpy as np
rng = np.random.default_rng(0); names = ["tea", "coffee", "juice", "nail", "screw", "bolt"]
E = rng.normal(size=(6, 3)); ids = np.array([1, 4]); print("looking up is the same as one-hot times table:", np.allclose(E[ids], np.eye(6)[ids] @ E))
hidden = np.array([[1, 0], [1, .1], [.9, 0], [0, 1], [0, .9], [.1, 1.]]); shop = rng.normal(size=(40, 2))         # who buys what, never shown to the model
i, u = rng.integers(0, 6, 8000), rng.integers(0, 40, 8000); y = (hidden[i] * shop[u]).sum(1) + rng.normal(0, .2, 8000)
E, U = rng.normal(0, .1, (6, 2)), rng.normal(0, .1, (40, 2))
for ep in range(30):
    for b in np.array_split(rng.permutation(8000), 80):
        e = ((E[i[b]] * U[u[b]]).sum(1) - y[b])[:, None]; dE, dU = e * U[u[b]], e * E[i[b]]
        np.add.at(E, i[b], -.05 * dE); np.add.at(U, u[b], -.05 * dU)                 # only the rows that were used change
print("error", np.mean(((E[i] * U[u]).sum(1) - y)**2).round(3), "(noise 0.04)")
N = E / np.linalg.norm(E, axis=1, keepdims=True); S = N @ N.T
for k in (0, 3): print(names[k], "is most like", [names[j] for j in S[k].argsort()[::-1][1:3]])
print("10,000 products: one-hot into 64 units", 10_000 * 64, "weights, embedding of 16", 10_000 * 16 + 16 * 64)
~~~
% Each guest gets a name badge with a few numbers: how sporty, how loud, how early. Similar guests have similar badges.
! A new category has no row. Keep one row for "unknown", and teach it by sometimes using it in training.
? How large should an embedding be? || It is a setting like any other. A usual start is about the fourth root of the number of categories times a few, so 8 to 32 for thousands. Too small cannot tell things apart, too large learns rare ones by heart.
@ What is an embedding layer? | A table that is learned | A sorting method | A loss | A kind of dropout || Row number in, numbers out.
@ Which rows change in a step? | Only those of the batch | All | The first one | None || The others were not looked up.
@ Why do similar products get similar rows? | It makes the prediction better | They are sorted by name | They are copied | By chance || Nobody tells it, it follows from the data.

=== conv1d | Convolutions for signals and text | 6 | conv1d, signal, time series, dilation, causal, filter
> A small window slides along a line of numbers and looks for its pattern everywhere.
& cells: 0 0 *1 4 1* 0 0 | a window of three finds the peak wherever it stands
The same idea as in pictures, only in one direction. It is quick, because all places are worked out at the same time. Holes in the window (dilation) let it see far back.
~~~
import numpy as np
beat = np.array([0, 1, 5, -3, 0.]); rng = np.random.default_rng(0); s = rng.normal(0, .6, 200); at = [30, 77, 120, 181]
for a in at: s[a - 2:a + 3] += beat
score = np.convolve(s, (beat - beat.mean())[::-1], "same"); found = [i for i in range(1, 199) if score[i] > 18 and score[i] == score[max(0, i - 5):i + 6].max()]
print("heart beats at", at, " found at", found)
def causal(x, k, dil=1):                                   # may only look back
    p = (len(k) - 1) * dil; z = np.r_[np.zeros(p), x]; return np.array([sum(k[j] * z[p + t - j * dil] for j in range(len(k))) for t in range(len(x))])
print("change against yesterday", causal(np.array([5., 7, 6, 9]), [1, -1])); print("change against 2 days ago", causal(np.array([5., 7, 6, 9]), [1, -1], 2))
see, dil = 1, 1
for l in range(8): see += 2 * dil; dil *= 2
print("8 layers with windows of 3: normal ones see", 1 + 8 * 2, "steps, with doubling holes", see)
~~~
% You run your finger along a rope in the dark and feel for the knot.
! For forecasts the window may only look back. A window in the middle uses tomorrow.
? When do you choose 1D convolutions and not attention? || For long signals such as sound or sensors, when patterns are short and local, when it must run quickly on a small device, or when I have little data. If things far apart must be connected, attention is better.
@ What does causal mean here? | It looks only at the past | It finds causes | It is random | It looks both ways || Important for forecasts.
@ What does dilation do? | It leaves gaps, so the window sees further | It makes the filter larger in memory | It adds noise | It removes layers || The same number of weights, a wider view.
@ Why is it quicker than an RNN? | All places at the same time | It has no weights | It skips data | It is not || Nothing has to wait for the step before.

=== gates | Inside LSTM and GRU: gates | 7 | lstm, gru, gate, forget, cell state, memory
> A gate is a number between 0 and 1 that decides how much is kept, written and shown.
& flow: old memory > forget gate: keep how much? > input gate: write what? > new memory > output gate: show how much?
A simple RNN writes over its memory at each step. An LSTM has a line for the memory that runs straight through. If the forget gate says 1, nothing is lost, even after hundreds of steps.
~~~
import numpy as np
sig = lambda z: 1 / (1 + np.exp(-z))
def lstm(xs, forget, write):                             # one memory cell, gates set by hand
    c, out = 0., []
    for x, f, w in zip(xs, forget, write): c = f * c + w * np.tanh(x); out.append(c)
    return np.array(out)
xs = [2., .3, -.5, .8, -.2, .1]
print("write only the first, forget nothing:", lstm(xs, [1] * 6, [1, 0, 0, 0, 0, 0]).round(2)); print("forget half each time:              ", lstm(xs, [.5] * 6, [1, 0, 0, 0, 0, 0]).round(2)); print("wipe it at step 4:                  ", lstm(xs, [1, 1, 1, 0, 1, 1], [1, 0, 0, 0, 0, 0]).round(2))
rng = np.random.default_rng(0); d, k = 8, 3
W = {g: rng.normal(0, .3, (d, d + k)) for g in "fico"}; b = {"f": 1.5, "i": 0, "c": 0, "o": 0}
def step(x, h, c):
    v = np.r_[h, x]; f, i, o = (sig(W[g] @ v + b[g]) for g in "fio"); c = f * c + i * np.tanh(W["c"] @ v + b["c"]); return o * np.tanh(c), c
def run(X): h = c = np.zeros(d); [(h := r[0], c := r[1]) for x in X for r in [step(x, h, c)]]; return h
X = rng.normal(size=(20, k)); Y = X.copy(); Y[0] += 3; print("after 20 steps the first input still changes the result by", np.abs(run(Y) - run(X)).sum().round(4))
print("weights: LSTM", 4 * d * (d + k + 1), " GRU", 3 * d * (d + k + 1), " simple RNN", d * (d + k + 1))
~~~
% A whiteboard in an office. Somebody decides what to wipe off, what to write down, and what to read out today.
! Even an LSTM gets tired over thousands of steps. For long texts attention has taken its place.
? Why does an LSTM suffer less from vanishing gradients? || The memory is passed on by multiplying with the forget gate and adding something new. If the gate is near 1, the blame travels back almost unchanged. A simple RNN multiplies with the same matrix and a bend each time, and shrinks it.
@ Forget gate = 1 means | keep everything | forget everything | write nothing | stop || The old memory is multiplied by 1.
@ How does a GRU differ? | Fewer gates and no separate memory | More gates | It has no memory | It needs no training || It is smaller and often just as good.
@ Who sets the gates? | The network, from the input and its last output | The programmer | Chance | The optimiser at the end || They are small layers of their own.

=== multi-task | Several tasks, one network | 7 | multi-task, shared, heads, loss weighting, auxiliary
> One shared body learns what all tasks have in common, and each task gets its own small head.
& tree: shared body | head 1: how old? | head 2: man or woman? | head 3: smiling?
Tasks that belong together help each other, above all if one of them has little data. Add up the losses, but weigh them, or the loudest one wins.
~~~
import numpy as np
rng = np.random.default_rng(0); d, n = 30, 2000; B = rng.normal(size=(d, 3)) / d**.5                            # both tasks need the same 3 hidden facts
X = rng.normal(size=(n, d)); H = np.tanh(2 * X @ B); a = H @ [1., 1, -1] + rng.normal(0, .1, n); b = H @ [1., -1, .5] + rng.normal(0, .1, n)
few = np.zeros(n, bool); few[:40] = True; test = np.zeros(n, bool); test[1500:] = True; train_a = ~test
def fit(use_a, wa=1., steps=2500, h=8, lr=.03):
    r = np.random.default_rng(1); W, u, v = r.normal(0, .2, (d, h)), r.normal(0, .2, h), r.normal(0, .2, h)
    for _ in range(steps):
        gW, gu, gv = 0, 0, 0
        for on, m, y, head in ((use_a, train_a, a, "u"), (True, few, b, "v")):
            if not on: continue
            z = np.tanh(X[m] @ W); w = u if head == "u" else v; e = (z @ w - y[m]) / m.sum() * (wa if head == "u" else 1); gW = gW + X[m].T @ (np.outer(e, w) * (1 - z**2)); g = z.T @ e
            if head == "u": gu = g
            else: gv = g
        W -= lr * 10 * gW; u -= lr * 10 * gu; v -= lr * 10 * gv
    return np.mean((np.tanh(X[test] @ W) @ v - b[test])**2).round(3)
print("task B has only 40 examples. Error alone:", fit(False), " together with task A:", fit(True), " always guessing the average:", b.var().round(3))
~~~
% Whoever learns Spanish finds Italian easy. Whoever learns Spanish and chess at once is only tired.
! Tasks that contradict each other make both worse. Compare with single models before you believe in it.
? How do you weigh the losses? || I bring them to a similar size at the start, for example by dividing by their first value. Then I give more weight to the task that matters more. If one still wins, there are methods that adapt the weights during training.
@ What is shared? | The first layers | The heads | The labels | The losses || They learn what all tasks need.
@ When does it help most? | Related tasks, one with little data | Contradicting tasks | One task only | Very small networks || The rich task teaches the poor one.
@ Loss A is 100, loss B is 0.1. What happens? | Only A is learned | Both equally | Only B is learned | An error || Bring them to a similar size.

=== saliency | What does a network look at? | 7 | saliency, grad-cam, occlusion, explain, attribution, shortcut
> Cover a part of the picture. If the answer changes, that part was important.
& flow: photo: "dog, 92%" > cover the ears: 40% > cover the grass: 91% > so it looks at the ears
You can ask with gradients (which points change the answer?) or by covering. This often uncovers shortcuts: the network recognises the snow and not the wolf.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier
X, y = load_digits(return_X_y=True); X = X / 16; rng = np.random.default_rng(0)
Z = X.copy(); Z[y == 3, 0] = 1.                                       # a sticker in the corner of every 3
m = MLPClassifier((32,), max_iter=60, learning_rate_init=.01, random_state=0).fit(Z[:1200], y[:1200])
print("score with stickers", round(m.score(Z[1200:], y[1200:]), 2), " only the threes, without the sticker:", round(m.score(X[1200:][y[1200:] == 3], y[1200:][y[1200:] == 3]), 2))
p = lambda a: m.predict_proba(a.reshape(1, -1))[0, 3]
def cover(a): 
    r = np.zeros((8, 8))
    for i in range(64): b = a.copy(); b[i] = 0; r[i // 8, i % 8] = p(a) - p(b)
    return r
a = Z[1200:][y[1200:] == 3]; mean = np.mean([cover(v) for v in a[:25]], 0); i = np.unravel_index(mean.argmax(), (8, 8))
print("the most important point is row, column", tuple(map(int, i)), "← the sticker!"); print(np.where(mean > .02, "#", ".")[:4].tolist()[0])
g = np.array([(p(a[0] + e) - p(a[0] - e)) / .02 for e in np.eye(64) * .01]); print("the gradient finds", tuple(int(v) for v in np.unravel_index(abs(g).argmax(), (8, 8))))
~~~
% A pupil always gets it right. Then you notice: he does not read the question, he looks at your face.
! A nice heat map is not a proof. Some methods show the edges of the picture, whatever the network has learned.
? How do you test if an explanation is honest? || I cover the parts that it calls important. Then the score must fall quickly, faster than with random parts. And I compare with a network with random weights: if the map looks the same there, it says nothing about what was learned.
@ What is a shortcut? | A sign that is right only in this data | A faster network | A smaller photo | A new loss || Snow and not the wolf.
@ How does covering work? | Hide a part and see how the answer changes | Delete the photo | Blur everything | Train again || A large change means it was important.
@ What does a gradient map show? | Which points would change the answer | Where the object is | The colours | The label || It is only true near this picture.

=== uncertainty-dl | When a network should say "I do not know" | 7 | uncertainty, ensemble, mc dropout, out of distribution, abstain, temperature
> A single network is sure even about nonsense. Ask several, and doubt becomes visible where they disagree.
& vs: Noise in the data: a blurred photo; more data does not help | Not knowing: never seen before; more data helps
Train five networks with other start values. On known things they agree, on strange things each one invents something else. Then a person should decide.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier
X, y = load_digits(return_X_y=True); X = X / 16; known = y < 8
A, a = X[known], y[known]; n = 1000
nets = [MLPClassifier((40,), max_iter=80, learning_rate_init=.01, random_state=s).fit(A[:n], a[:n]) for s in range(5)]
P = lambda Z: np.array([m.predict_proba(Z) for m in nets]); new, strange = A[n:], X[~known]                   # 8 and 9 were never shown
for name, Z in (("digits 0 to 7", new), ("8 and 9, never seen", strange)):
    q = P(Z); print(f"{name:20s} one network is on average {q[0].max(1).mean():.0%} sure, five together {q.mean(0).max(1).mean():.0%}, all five agree in {(q.argmax(2) == q[0].argmax(1)).all(0).mean():.0%}")
Z = np.r_[new, strange]; t = np.r_[y[known][n:], y[~known]]; q = P(Z).mean(0); c, right = q.max(1), q.argmax(1) == t
for share in (1, .8, .6): k = c >= np.quantile(c, 1 - share); print(f"answer only the surest {share:.0%}: right in {right[k].mean():.0%}")
~~~
% Ask five locals for the way. If all point left, go left. If they point in five directions, buy a map.
! Softmax is not a measure of knowledge. It always divides 100 percent, even for a photo of a shoe.
? What do you do with uncertain cases? || I set a limit and pass everything below it on to a person, or ask for a second measurement. I choose the limit so that people can handle the amount, and I report two numbers: how many are answered by the model, and how often it is right there.
@ Which doubt gets smaller with more data? | Not knowing | Noise in the data | Both | Neither || You cannot learn a blurred photo sharp.
@ How do you make an ensemble? | Train several with other start values | Copy one network | Use a larger batch | Add layers || They must be different.
@ What is MC dropout? | Leaving dropout on and asking several times | Stronger dropout | A new optimiser | A loss || A cheap way to several opinions.

=== deep-rl | Deep reinforcement learning | 9 | dqn, policy gradient, reinforce, ppo, actor critic, replay
> Replace the table of values by a network, or teach the network directly which action to take.
& vs: Learn values (DQN): how good is each action here?; keeps old experiences and learns from them again | Learn the policy (PPO): how likely is each action?; what went well becomes more likely
In a small world you can write each place into a table. In a game with a million pictures you cannot. A network guesses the value also for places it has never seen.
~~~
import numpy as np
def play(W, rng, steps=200):                                          # balance a pole on a cart
    s, S, A = rng.uniform(-.05, .05, 4), [], []
    for t in range(steps):
        p = 1 / (1 + np.exp(-(s @ W))); a = int(rng.random() < p); S.append(s); A.append(a - p)
        x, v, th, w = s; F = 10 if a else -10; c, si = np.cos(th), np.sin(th); q = (F + .05 * w * w * si) / 1.1
        al = (9.8 * si - c * q) / (.5 * (4/3 - .1 * c * c / 1.1)); ac = q - .05 * al * c / 1.1; s = np.array([x + .02 * v, v + .02 * ac, th + .02 * w, w + .02 * al])
        if abs(s[0]) > 2.4 or abs(s[2]) > .21: break
    return np.array(S), np.array(A), t + 1
rng = np.random.default_rng(1); W, base = np.zeros(4), 0.
for it in range(1, 61):
    G, L = np.zeros(4), []
    games = [play(W, rng) for _ in range(12)]; R = [np.arange(n, 0, -1.) for *_, n in games]; allr = np.concatenate(R)
    for (S, A, n), r in zip(games, R): G += S.T @ (A * (r - allr.mean()) / (allr.std() + 1e-8)); L.append(n)          # better than usual → more likely
    W += .8 * G / 12
    if it in (1, 10, 25, 60): print(f"round {it:2d}: balances for {np.mean(L):5.0f} of 200 steps")
print("what it has learned (place, speed, angle, turning):", W.round(1))
~~~
% Learning to ride a bicycle: nobody tells you the right angle. You only notice that you did not fall this time.
! It is hungry for tries and restless. The same code with another seed may fail. Always run several.
? What is the difference between DQN and PPO? || DQN learns the value of each action, reuses old experiences, and suits a small number of possible actions. PPO learns the policy itself, works with continuous movements too, and limits how far it may change in one update. That makes it calmer.
@ Why a network and not a table? | There are too many states | It is more exact | It needs no reward | It is older || And it can guess for unseen states.
@ What does a policy gradient do? | It makes actions that went well more likely | It fills a table | It copies an expert | It predicts the next picture || Compared with what was usual.
@ What is the replay memory for? | Learning from old experiences again | Saving the game | Showing videos | Storing weights || It also mixes them, so neighbours are not so alike.
`);
