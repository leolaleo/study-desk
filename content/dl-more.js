/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== perceptron | From one neuron to a network | 8 | perceptron, xor, hidden layer, universal approximation
> One neuron draws one straight line. Join a few and you can draw any shape.
& vs: One neuron: a single line; AND yes; OR yes; XOR no | Two layers: lines combined; XOR yes; any smooth shape, given enough units
The **perceptron** of 1958 adds up weighted inputs and says yes or no. When it is wrong, it nudges its weights towards the right answer. It cannot learn XOR, "one or the other but not both", because no single line separates those points.

A **hidden layer** fixes this. Each hidden unit draws its own line, and the next layer combines them. With enough hidden units a network can copy any smooth function. That says a solution exists, not that training will find it.
~~~
import numpy as np
X = np.array([[0,0],[0,1],[1,0],[1,1]]); A = np.c_[X, np.ones(4)]
def perceptron(y, epochs=50):
    w = np.zeros(3)
    for _ in range(epochs):
        for a, t in zip(A, y): w += (t - (a @ w > 0)) * a
    return (A @ w > 0).astype(int)
print("AND", perceptron([0,0,0,1]), " OR", perceptron([0,1,1,1]), " XOR", perceptron([0,1,1,0]), "(wanted 0 1 1 0)")

step = lambda z: (z > 0).astype(int)
h1 = step(X.sum(1) - .5)            # at least one
h2 = step(X.sum(1) - 1.5)           # both
print("XOR by hand from two hidden units:", step(h1 - h2 - .5))

rng = np.random.default_rng(1); x = np.linspace(-3, 3, 200)[:, None]; f = np.sin(2*x[:, 0]) + .3*x[:, 0]
for k in (2, 8, 50):
    H = np.maximum(0, x * rng.normal(size=k) + rng.uniform(-3, 3, k))     # random hidden units, fit only the last layer
    H = np.c_[H, np.ones(200)]; e = H @ np.linalg.lstsq(H, f, rcond=None)[0] - f
    print(f"{k:3d} hidden units, error {np.sqrt(np.mean(e**2)):.3f}")
~~~
! More layers are not always better. For small tables, boosted trees usually beat a network.
* one neuron = one straight cut
* XOR needs a ==hidden layer==
* hidden units draw lines, next layer combines
* "can represent" ≠ "will learn"
* deep = simple parts reused in steps
? Why did XOR matter in the history of neural networks? || It is a tiny problem that a single layer cannot solve, which showed the limits of early perceptrons and cooled interest for years. Networks with hidden layers can solve it, and backpropagation later gave a practical way to train them.
@ A single neuron can learn | OR | XOR | A circle | A spiral || OR can be split by one straight line.
@ The universal approximation idea says that | A wide enough network can copy any smooth function | Training always succeeds | Deeper is always better | Data is not needed || It is about what exists, not about finding it.
@ In a hidden layer, each ReLU unit adds | One bend | One class | One data point | One epoch || Many bends make a curve.

=== tensors | Tensors, devices and autograd | 8 | tensor, gpu, autograd, requires_grad, dtype, broadcasting
> A tensor is an array that can live on a graphics card and remember how it was made.
& nest: Batch: 32 pictures | Channels: 3 colours | Height: 224 rows | Width: 224 numbers
Shapes tell the story. Pictures are (batch, channels, height, width). Text is (batch, length, features).

Three things to know about each tensor: its **shape**, its **dtype** (float32 is normal, int64 for labels), and its **device** (cpu or cuda). Most beginner errors come from a mismatch in one of these.

With «requires_grad=True», PyTorch writes down every step. Calling «backward()» walks back through them and fills in «.grad».
~~~norun
import torch
x = torch.randn(32, 3, 224, 224)            # a batch of pictures
print(x.shape, x.dtype, x.device)

flat = x.flatten(1)                         # (32, 150528), keep the batch
print(flat.shape, x.mean(dim=(2, 3)).shape) # average over height and width

w = torch.tensor([2.0, -1.0], requires_grad=True)
loss = (w ** 2).sum() * 3
loss.backward()
print(w.grad)                               # tensor([12., -6.])

device = "cuda" if torch.cuda.is_available() else "cpu"
model = torch.nn.Linear(10, 2).to(device)
batch = torch.randn(4, 10, device=device)
with torch.no_grad():                       # no notes, less memory
    print(model(batch).shape)

number = loss.item()                        # plain Python number
array = w.detach().cpu().numpy()            # to NumPy
~~~
## Shape words
«view» and «reshape» change the layout. «permute» swaps axes. «unsqueeze(1)» adds an axis of size one and «squeeze» removes it. «cat» joins along an axis, «stack» makes a new one.
! After «permute», the data is no longer in one neat row in memory, so «view» can fail. Use «reshape».
* check ==shape, dtype, device==
* pictures: batch, channels, height, width
* requires_grad → recorded → backward()
* .item() for a number, .detach().cpu().numpy() for NumPy
* no_grad() when only predicting
? You get "expected all tensors to be on the same device". What do you do? || Some tensor is on the CPU and another on the GPU. I print the device of the model's weights, the inputs and the labels, and move the batch with .to(device) inside the loop. New tensors made inside the model should be created on the input's device.
@ Class labels for CrossEntropyLoss should be | int64 | float32 | bool | text || They are class numbers.
@ x has shape (8, 3, 32, 32). x.flatten(1).shape is | (8, 3072) | (24576,) | (3072, 8) | (8, 3) || The batch axis stays, and 3 × 32 × 32 = 3072.
@ Calling .item() on the loss | Gives a plain number and frees the graph | Updates the weights | Moves it to the GPU | Clears gradients || Use it when you add up losses for a report.

=== losses-dl | Choosing the loss and the last layer | 8 | cross entropy, bce, focal loss, label smoothing, triplet loss
> The last layer and the loss are a pair. Choose them together.
& grid: task, last layer, loss | one number, 1 unit and nothing after, MSE or Huber | yes or no, 1 unit, BCE with logits | one of K classes, K units, cross-entropy | many labels, K units, BCE per label | make similar things close, a vector, contrastive or triplet
**Logits** are raw scores before softmax or sigmoid. Give the loss the logits. It applies the squash inside, in a safe way that avoids log(0).

**Label smoothing** asks for 90% certainty in place of 100%, which calms an overconfident model. **Focal loss** turns down easy cases, so a rare class is not drowned out.
~~~
import numpy as np
def ce(logits, y):                                    # safe cross-entropy from raw scores
    z = logits - logits.max(-1, keepdims=True)
    return -(z[np.arange(len(y)), y] - np.log(np.exp(z).sum(-1)))
L = np.array([[2., 1., 0.], [800., 0., 0.], [0., 0., 0.]])
print("losses", ce(L, np.array([0, 0, 1])).round(3), " untrained with 3 classes: ln 3 =", np.log(3).round(3))

p = np.array([.95, .6, .1])                            # chance given to the truth: easy, medium, hard
print("log loss", -np.log(p).round(3) if False else (-np.log(p)).round(3))
print("focal   ", (-(1 - p)**2 * np.log(p)).round(3), "easy ones almost vanish")

def triplet(a, pos, neg, margin=.5): return max(0, np.linalg.norm(a-pos) - np.linalg.norm(a-neg) + margin)
a, same, other = np.array([0, 0]), np.array([.1, 0]), np.array([1, 1])
print("triplet: good", triplet(a, same, other), " bad", round(triplet(a, other, same), 2))
~~~
## A free sanity check
Before training, the loss of a K-class network should be near **ln K**: about 2.3 for 10 classes. If it is far off, something is wrong with the last layer or the labels.
! Softmax followed by «CrossEntropyLoss» squashes twice. Training still runs, only badly, so nobody notices.
* logits go into the loss
* one right class → softmax + cross-entropy
* several right → sigmoid per label
* start loss ≈ ==ln K==
* rare class → focal loss or weights
? Your 10-class network starts with a loss of 9. What does that tell you? || A network that knows nothing should start near ln 10, about 2.3. A loss of 9 means it is confidently wrong at the start, so the last layer's weights are probably too large, or the labels do not match the classes. I check initialisation and the label numbers.
@ A photo can have several tags at once. Use | BCE with logits per tag | Softmax cross-entropy | MSE | Triplet loss || Each tag is its own yes or no.
@ Expected starting loss for 100 classes? | About 4.6 | About 2.3 | 100 | 0 || ln 100 is 4.6.
@ Focal loss mainly helps when | Easy cases greatly outnumber hard ones | Classes are balanced | The task is regression | There is no data || It turns down what the model already gets right.

=== init | Weight initialisation | 8 | weight initialization, xavier, he initialization, symmetry breaking
> Start with weights that are too big and signals explode. Too small and they fade. Aim for "just right" in every layer.
& plot: layer; size of the signal | too large: 1,3 2,5.5 3,8 4,10 | just right: 1,3 3,3.1 6,2.9 10,3 | too small: 1,2.4 3,1.2 6,0.35 10,0.05
If all weights start equal, all units in a layer learn the same thing. Random values **break the symmetry**.

How large should they be? Each unit adds up n inputs, so the spread grows with √n. Divide by it. **Xavier**: variance 1/n, for tanh. **He**: variance 2/n, for ReLU, because ReLU removes half of the signal.
~~~
import numpy as np
rng = np.random.default_rng(0); x = rng.normal(size=(500, 256))
relu = lambda z: np.maximum(0, z)
for name, std in (("0.01", .01), ("1.0", 1.0), ("Xavier", 256**-.5), ("He", (2/256)**.5)):
    h = x; s = []
    for _ in range(20): h = relu(h @ rng.normal(0, std, (256, 256))); s.append(h.std())
    print(f"{name:7s} layer 1: {s[0]:9.3g}   layer 10: {s[9]:9.3g}   layer 20: {s[19]:9.3g}")

W1 = np.full((3, 4), .5); X, y = rng.normal(size=(50, 3)), rng.normal(size=50)
h = np.tanh(X @ W1); g = X.T @ ((h.sum(1) - y)[:, None] * (1 - h**2)) / 50
print("all weights equal → all units get the same gradient:", np.allclose(g, g[:, :1]))
~~~
PyTorch sets sensible values for you. You need this when you write your own layers or when a deep network refuses to train.
! Setting weights to zero stops hidden units from ever becoming different. Biases can start at zero.
* random → breaks symmetry
* variance 1/n (tanh), ==2/n (ReLU)==
* goal: same signal size in each layer
* norm layers and skip connections make it less delicate
* biases start at 0
? Why does ReLU need twice the variance of tanh at the start? || On average ReLU sets half of its inputs to zero, which halves the strength of the signal at each layer. Doubling the variance of the weights makes up for that, so the size stays steady through many layers.
@ All weights start at 0.5. What happens? | Units in a layer stay identical | Faster training | Perfect symmetry helps | Weights explode at once || They receive the same gradient forever.
@ He initialisation for 200 inputs uses a variance of | 0.01 | 0.005 | 1 | 200 || 2 divided by 200.
@ Signals shrink layer by layer. The weights are probably | Too small | Too large | Unsorted | Quantised || Each layer multiplies by less than one.

=== lr-schedule | Learning rate schedules and batch size | 8 | learning rate schedule, warmup, cosine, batch size, one cycle, gradient accumulation
> Start gently, go fast in the middle, and slow down to land.
& plot: training step; learning rate | warm-up then cosine: 0,0 5,5 10,10 20,9.7 40,8 60,5.2 80,2.2 100,0.2
**Warm-up**: early gradients are wild, so begin with tiny steps. **Cosine decay**: slide smoothly to near zero, so the model can settle into the bottom.

**Batch size**: larger batches give a cleaner direction, and let you raise the learning rate, roughly in step. Smaller batches add noise, which can help generalisation. If memory is short, **accumulate** gradients over several small batches before each step.

A **learning rate finder** raises the rate during a short run and watches the loss. Pick a value a little before it blows up.
~~~
import numpy as np
def rate(step, total=1000, warm=100, top=3e-3, low=1e-5):
    if step < warm: return top * (step + 1) / warm
    t = (step - warm) / (total - warm); return low + .5*(top - low)*(1 + np.cos(np.pi * t))
print([f"{rate(s):.1e}" for s in (0, 50, 100, 400, 700, 999)])

rng = np.random.default_rng(0)
H = np.diag([1., 25.])                                   # a narrow valley, noisy slopes
def train(lr, seed=0):
    r, p = np.random.default_rng(seed), np.array([5., 5.])
    for s in range(400): p = p - lr(s) * (H @ p + r.normal(0, 3, 2))
    return .5 * p @ H @ p
for name, f in (("constant 0.03", lambda s: .03), ("constant 0.002", lambda s: .002), ("0.03 with cosine", lambda s: .015*(1 + np.cos(np.pi*s/400)))):
    print(f"{name:17s} final loss {np.mean([train(f, k) for k in range(40)]):.3f}")

g = rng.normal(1, 4, (64, 10)); print("accumulate 4 × 16 = one batch of 64:", np.allclose(g.reshape(4, 16, 10).mean(1).mean(0), g.mean(0)))
~~~
A constant high rate keeps bouncing. A constant low rate has not arrived. The schedule gets both speed and a soft landing.
! When you change the batch size, look at the learning rate again. They are linked.
* warm up → peak → cosine down
* big batch: clean but costly steps
* batch × 2 → rate up to × 2
* ==accumulate== when memory is short
* find the peak with a short rising run
? Training loss falls, then bounces around a level and does not improve. What do you try? || The steps are probably too big to settle. I lower the learning rate or use a cosine decay and check whether the loss drops again. If it does not, I look at the capacity of the model and the noise in the labels.
@ Why use warm-up? | Early gradients are unreliable, so small steps are safer | To heat the GPU | To shuffle data | To save memory || Big early steps can do lasting damage.
@ Accumulating over 8 batches of 4 acts like a batch of | 32 | 12 | 8 | 4 || The gradients are averaged before the step.
@ Towards the end, a cosine schedule | Brings the rate close to zero | Doubles the rate | Keeps it constant | Starts again always || It lets the weights settle.

=== conv-arch | From LeNet to ResNet and ConvNeXt | 9 | resnet, residual connection, vgg, inception, efficientnet, convnext, bottleneck
> Each famous network solved one problem that stopped the one before it.
& flow: LeNet 1998: it works > AlexNet 2012: bigger and on GPUs > VGG 2014: small filters, deep > ResNet 2015: skip connections > EfficientNet, ConvNeXt: better balance
**Two 3 by 3 filters** see the same area as one 5 by 5, with fewer weights and an extra bend. **1 by 1 filters** mix channels cheaply. **Residual blocks** learn a small change and add it to the input: output = x + F(x). If a layer has nothing to add, it can leave x alone. That made 100 layers trainable.

**Depthwise separable** convolution splits the work: first each channel alone, then a 1 by 1 mix. It needs roughly eight or nine times fewer multiplications with 3 by 3 filters.
~~~
import numpy as np
c = 64
print("one 5x5:", 5*5*c*c, " two 3x3:", 2*3*3*c*c, " depthwise + 1x1:", 3*3*c + c*c, " plain 3x3:", 3*3*c*c)

rng = np.random.default_rng(0)
def depth_test(layers, skip, d=64):
    Ws = [rng.normal(0, .6*np.sqrt(2/d), (d, d)) for _ in range(layers)]     # slightly too small, as often happens
    x = rng.normal(size=d); h, masks = x, []
    for W in Ws:
        z = W @ h; m = z > 0; masks.append(m); h = z*m + (h if skip else 0)
    g = np.ones(d)                                                          # walk the gradient back
    for W, m in zip(Ws[::-1], masks[::-1]): g = W.T @ (g*m) + (g if skip else 0)
    return np.linalg.norm(g) / np.sqrt(d)
for n in (5, 20, 50): print(f"{n:3d} layers: gradient at the input, plain {depth_test(n, False):.1e}   with skips {depth_test(n, True):.1e}")

def field(layers):                       # how much of the picture does one output see?
    r, jump = 1, 1
    for k, s in layers: r += (k - 1)*jump; jump *= s
    return r
print("receptive field of 5 layers of 3x3:", field([(3, 1)]*5), " with strides of 2:", field([(3, 2)]*5))
~~~
In real networks normalisation keeps the skip version from growing.
! A bigger network is not the first answer. For most projects a ResNet-50 or a small ConvNeXt, pretrained, is a strong start.
* 2 × (3×3) beats 1 × (5×5)
* 1×1 = mix channels
* output = ==x + F(x)==
* depthwise + 1×1 = light networks
* receptive field = how much one output sees
? How do residual connections let networks go so deep? || Each block adds a change to its input, so there is a direct path from the end to the beginning. The gradient travels along it without being multiplied down to nothing, and a block that is not needed can simply learn to add zero.
@ Two stacked 3×3 layers see an area of | 5×5 | 6×6 | 3×3 | 9×9 || The second layer adds one pixel on each side.
@ A 1×1 convolution | Mixes channels at each position | Blurs the picture | Does nothing | Enlarges the picture || It has no width, only depth.
@ If F(x) = 0 in a residual block, its output is | x | 0 | 1 | An error || The block passes its input through.

=== transfer | Transfer learning in practice | 8 | transfer learning, fine-tuning, frozen layers, pretrained, feature extraction
> Someone already spent a fortune teaching a network to see. Start there.
& tree: how much data, how similar? | little and similar: freeze all, train the last layer | more: unfreeze the top layers, small rate | a lot or very different: fine-tune everything gently
Early layers learn edges and textures that are useful for almost any picture. Only the last layers are special to the old task. So keep the early ones and replace the end.

**Discriminative rates**: tiny for early layers, larger for the new head. Train the head alone first, then unfreeze. If you unfreeze at once, the random head sends large, wrong gradients through good weights.
~~~norun
import torch, timm
model = timm.create_model("resnet50", pretrained=True, num_classes=5)

for p in model.parameters(): p.requires_grad = False        # stage 1: only the new head
for p in model.get_classifier().parameters(): p.requires_grad = True
opt = torch.optim.AdamW(model.get_classifier().parameters(), lr=1e-3)
# ... train for a few epochs ...

for p in model.parameters(): p.requires_grad = True         # stage 2: everything, gently
head = {id(p) for p in model.get_classifier().parameters()}
opt = torch.optim.AdamW([
    {"params": [p for p in model.parameters() if id(p) not in head], "lr": 1e-5},
    {"params": model.get_classifier().parameters(),                 "lr": 1e-4},
], weight_decay=0.01)

cfg = timm.data.resolve_model_data_config(model)            # use the SAME picture preparation
transform = timm.data.create_transform(**cfg, is_training=True)
~~~
! Prepare pictures exactly as the pretrained model expects: same size, same mean and spread per colour. Getting this wrong costs a lot of accuracy and gives no error.
* early layers = general, late = special
* head first, then ==unfreeze gently==
* small rate for old layers, larger for new
* same preprocessing as the original
* compare with frozen features + logistic regression
? You have 300 labelled photos of plant diseases. How do you start? || I take a pretrained network, freeze it, and use its features with a simple classifier as a baseline. Then I train a new head with strong augmentation and cross-validation, and unfreeze the last block with a very small rate only if validation improves. I check errors by hand.
@ With very little, similar data, you should | Freeze most layers | Train from scratch | Use a rate of 0.1 | Remove the head only || There is not enough data to move all weights safely.
@ Why train the new head before unfreezing? | Its random start would disturb good weights | It is the law | To save disk space | Heads cannot be trained later || Large early gradients flow back into the network.
@ Wrong input normalisation will | Quietly lower accuracy | Raise an error | Speed up training | Have no effect || The network sees pictures unlike those it knows.

=== augment | Data augmentation | 8 | data augmentation, mixup, cutmix, randaugment, test time augmentation
> Show the model the same thing in many disguises, and it learns what really matters.
& flow: one photo > flip > crop > change light > blur > five new lessons
The rule: change the picture in ways that **do not change the answer**. A flipped cat is still a cat. A flipped "b" is a "d".

**Mixup** blends two pictures and their labels. **CutMix** pastes a patch of one into another. Both stop the model from being too sure. For **text**: swap words, translate there and back. For **sound**: shift, stretch, add noise. For **tables** it rarely helps much.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.svm import SVC
X, y = load_digits(return_X_y=True); X = X.reshape(-1, 8, 8) / 16
rng = np.random.default_rng(0)
shift = lambda im, dy, dx: np.roll(np.roll(im, dy, 1), dx, 2)
i = rng.permutation(len(y)); tr, te = i[:300], i[900:]
test_moved = np.stack([shift(X[[j]], *rng.integers(-1, 2, 2))[0] for j in te])       # real life: not centred
flat = lambda a: a.reshape(len(a), -1)

plain = SVC().fit(flat(X[tr]), y[tr])
moves = [(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)]
aug = SVC().fit(flat(np.concatenate([shift(X[tr], *m) for m in moves])), np.tile(y[tr], 9))
print(f"moved test digits: plain {plain.score(flat(test_moved), y[te]):.2f}, trained with shifts {aug.score(flat(test_moved), y[te]):.2f}")

a, b = X[0], X[1]; lam = rng.beta(.4, .4)                 # mixup
print(f"mixup: {lam:.2f} of digit {y[0]} and {1 - lam:.2f} of digit {y[1]}, picture shape {(lam*a + (1 - lam)*b).shape}")
~~~
**Test-time augmentation**: predict on several versions of the test picture and average. It is slower, but often a little better.
! Look at the augmented pictures before you train. If you cannot recognise the answer, neither can the model.
* change the look, ==not the label==
* flip, crop, colour = safe start for photos
* mixup, cutmix → calmer predictions
* only the training set, not validation
* always look at samples
? Which augmentations would you avoid for chest X-rays? || Left-right flips, since the heart belongs on one side and some conditions depend on it, strong colour changes, because brightness carries meaning, and crops that might cut out the finding. Small shifts, slight rotations and mild contrast changes are safer. I would ask a radiologist.
@ Augmentation is applied to | The training set | The validation set | The test labels | All sets equally || The others must show honest performance.
@ For handwritten digits, avoid | Upside-down flips | Small shifts | Slight rotation | Thicker strokes || A 6 becomes a 9.
@ Mixup trains on | Blends of two inputs and their labels | Two models | Two epochs | Only hard cases || Targets become soft.

=== detection | Finding objects in pictures | 9 | object detection, yolo, iou, anchor boxes, non-maximum suppression, map, faster r-cnn
> Not only "is there a dog?", but "where is it?", and "is that a second one?"
& flow: picture > network > many boxes with scores > drop low scores > remove overlaps > final boxes
A detector gives each box a class, a score and four numbers for its place.

**IoU** (intersection over union) says how well two boxes match: the shared area divided by the total area. **Non-maximum suppression** keeps the box with the best score and drops others that overlap it too much.

**One-stage** detectors such as **YOLO** do it in a single pass and are fast. **Two-stage** ones such as Faster R-CNN first propose places, then look closer. **DETR** uses a transformer and needs no suppression step.
~~~
import numpy as np
def iou(a, B):                                         # boxes: x1, y1, x2, y2
    w = np.maximum(0, np.minimum(a[2], B[:, 2]) - np.maximum(a[0], B[:, 0]))
    h = np.maximum(0, np.minimum(a[3], B[:, 3]) - np.maximum(a[1], B[:, 1]))
    area = lambda b: (b[..., 2] - b[..., 0]) * (b[..., 3] - b[..., 1])
    return w*h / (area(a) + area(B) - w*h)
def nms(B, s, limit=.5):
    order, keep = np.argsort(-s), []
    while len(order):
        i, order = order[0], order[1:]; keep.append(int(i))
        order = order[iou(B[i], B[order]) <= limit]
    return keep
B = np.array([[10, 10, 50, 50], [12, 12, 52, 52], [100, 100, 140, 160], [11, 8, 49, 51.]])
s = np.array([.9, .8, .7, .6])
print("overlap with box 0:", iou(B[0], B).round(2)); print("kept:", nms(B, s))

truth = np.array([[10, 10, 50, 50], [200, 200, 220, 220.]]); used, tp = set(), []
for i in nms(B, s):                                    # is each kept box a real object?
    o = iou(B[i], truth); j = int(o.argmax()); hit = o[j] >= .5 and j not in used
    tp.append(hit); used |= {j} if hit else set()
print("precision", np.mean(tp), " recall", len(used) / len(truth))
~~~
**mAP** averages precision over all recall levels and all classes. "mAP@50" counts a box as right when IoU is at least 0.5. "mAP@50:95" averages over stricter limits.
! Suppression can delete real objects that stand close together, such as people in a crowd. Raise its limit, or use a detector that does not need it.
* box = class + score + place
* IoU = ==shared ÷ total area==
* NMS: keep the best, drop overlaps
* YOLO = one pass, fast
* mAP = the usual score
? A shelf camera misses products that stand side by side. What could cause it? || The suppression step may treat neighbours as duplicates, so I look at its IoU limit first. Small objects may also vanish when the picture is shrunk, so I try a higher resolution or tiles. Then I check whether the training labels include such crowded scenes.
@ Two boxes of area 100 share an area of 50. IoU? | 0.33 | 0.5 | 0.25 | 1 || 50 / (100 + 100 − 50).
@ Non-maximum suppression removes | Duplicate boxes on the same object | Small objects | Background pixels | Wrong labels || It keeps the one with the best score.
@ For live video on a small device, choose | A small YOLO model | A two-stage detector | An LSTM | k-means || One pass is quick.

=== segmentation | Labelling every pixel | 8 | semantic segmentation, u-net, dice, instance segmentation, sam, mask
> Colour in the picture: every pixel gets a label.
& flow: picture > shrink: what is it? > middle > grow: where is it? > mask, same size as the picture
**Semantic** segmentation says "road, car, sky" for each pixel. **Instance** segmentation also separates car 1 from car 2.

A **U-Net** shrinks the picture to understand it, then grows it back to draw the mask. **Skip connections** carry fine detail straight across, so edges stay sharp. **Segment Anything** is a large pretrained model that cuts out whatever you click on.
~~~
import numpy as np
def dice(p, t): return 2*(p & t).sum() / (p.sum() + t.sum())
def iou(p, t):  return (p & t).sum() / (p | t).sum()
yy, xx = np.mgrid[:100, :100]
truth = (yy - 50)**2 + (xx - 50)**2 < 10**2               # a small round lesion
empty = np.zeros_like(truth)
moved = (yy - 50)**2 + (xx - 54)**2 < 10**2
for name, p in (("nothing found", empty), ("4 pixels off", moved)):
    print(f"{name:14s} pixel accuracy {(p == truth).mean():.3f}   Dice {dice(p, truth):.2f}   IoU {iou(p, truth):.2f}")

img = truth.astype(float)                                 # why skips matter: shrink, then grow
small = img.reshape(10, 10, 10, 10).mean((1, 3))
back = np.kron(small, np.ones((10, 10))) > .5
print("rebuilt from a 10 by 10 version, Dice:", dice(back, truth).round(2))
~~~
Finding nothing at all scores 97% pixel accuracy. That is why **Dice** or **IoU** is used, and a **Dice loss** in training.
! Labels are drawn by people, and people disagree at the edges. Measure how well two experts agree. That is the realistic limit for your model.
* semantic: what. instance: ==which one==
* U-Net = down, up, with skips across
* Dice = 2 × overlap ÷ (both sizes)
* small target → never use pixel accuracy
* few labels → start from SAM or a pretrained encoder
? Why does a U-Net need skip connections? || Shrinking the picture tells the network what is there but loses exactly where. The skips pass the early, detailed maps to the layers that draw the mask, so the result has both the meaning and sharp borders.
@ A lesion covers 1% of the picture. A model that marks nothing has pixel accuracy of | 99% | 1% | 0% | 50% || Dice would be zero and reveal the failure.
@ Separating two touching cells needs | Instance segmentation | Classification | Semantic segmentation | Regression || Each object gets its own mask.
@ Dice of two identical masks is | 1 | 0 | 0.5 | 2 || All pixels overlap.

=== seq2seq | Sequence to sequence and teacher forcing | 8 | seq2seq, encoder decoder, teacher forcing, beam search, translation
> Read the whole sentence, then write a new one, a word at a time.
& flow: I like tea > encoder reads > meaning > decoder writes: J'aime > le > thé > end
The **encoder** turns the input into vectors. The **decoder** writes one token, looks at what it has written, and writes the next, until it says "end".

**Teacher forcing**: in training, feed the decoder the correct last word, not its own guess. It learns much faster. But in real use it must live with its own mistakes, which can pile up.

The first models squeezed the whole sentence into one vector, which failed for long ones. **Attention** was invented here: let the decoder look back at every input word.
~~~
import numpy as np
P = {"<s>": {"the": .6, "a": .4}, "the": {"cat": .35, "dog": .35, "end": .3}, "a": {"cat": .9, "dog": .1},
     "cat": {"end": 1.0}, "dog": {"end": 1.0}}
def greedy():
    w, out, p = "<s>", [], 1.0
    while w != "end": w, q = max(P[w].items(), key=lambda t: t[1]); out.append(w); p *= q
    return out, round(p, 3)
def beam(width):
    live = [(["<s>"], 1.0)]; done = []
    while live:
        new = [(s + [w], p*q) for s, p in live for w, q in P[s[-1]].items()]
        done += [x for x in new if x[0][-1] == "end"]
        live = sorted([x for x in new if x[0][-1] != "end"], key=lambda t: -t[1])[:width]
    s, p = max(done, key=lambda t: t[1]); return s[1:], round(p, 3)
print("greedy ", greedy()); print("beam 2 ", beam(2))
acc = .95
print("errors pile up: a 20-word sentence fully right", round(acc**20, 2))
~~~
**Greedy** search takes the best next word and misses a better sentence. **Beam search** keeps several drafts alive.
! Longer sentences have lower total probability, so plain beam search prefers short ones. Divide by the length.
* encoder reads, decoder writes
* teacher forcing = ==feed the true last word==
* greedy = best next step only
* beam = keep k drafts
* attention removed the one-vector bottleneck
? What problem does attention solve in translation? || With one fixed vector, a long sentence has to be squeezed into the same space as a short one, and early words get lost. Attention keeps a vector for every input word and lets the decoder look at the relevant ones at each step.
@ Teacher forcing feeds the decoder | The correct previous word | Its own guess | A random word | The whole answer at once || That keeps training on track.
@ Beam search with width 1 equals | Greedy search | Random sampling | An exhaustive search | Teacher forcing || Only one draft is kept.
@ The gap between training with true words and using own guesses is called | Exposure bias | Dropout | Leakage | Pooling || The model never practised recovering from mistakes.

=== autoencoder | Autoencoders | 8 | autoencoder, latent space, denoising, compression, bottleneck
> Squeeze the input through a narrow door and rebuild it. What gets through is what matters.
& flow: input, 64 numbers > encoder > 8 numbers > decoder > rebuilt, 64 numbers
There are no labels. The target is the input itself. Because the middle is small, the network must find the main patterns.

A **linear** autoencoder learns the same space as PCA. With non-linear layers it can follow curved patterns. A **denoising** autoencoder gets a damaged input and must return the clean one, which teaches it stronger features.

Uses: removing noise, spotting odd cases by their rebuild error, and compact features for search.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.neural_network import MLPRegressor
X = load_digits().data / 16; rng = np.random.default_rng(0)
tr, te = X[:1300], X[1300:]
err = lambda a, b: np.mean((a - b)**2).round(4)
pca = PCA(8).fit(tr); print("PCA with 8 numbers       ", err(pca.inverse_transform(pca.transform(te)), te))
ae = MLPRegressor(hidden_layer_sizes=(8,), activation="identity", learning_rate_init=.01, max_iter=150, random_state=0).fit(tr, tr)
print("linear autoencoder with 8", err(ae.predict(te), te), "almost the same")

noise = lambda a: a + rng.normal(0, .25, a.shape)
clean = MLPRegressor(hidden_layer_sizes=(64,), learning_rate_init=.003, max_iter=30, random_state=0).fit(np.vstack([noise(tr) for _ in range(3)]), np.vstack([tr]*3))
n = noise(te); print("noisy input", err(n, te), " after cleaning", err(clean.predict(n), te))

odd = rng.permuted(te, axis=1)[:200]                      # scrambled pictures
e = lambda a: ((ae.predict(a) - a)**2).mean(1)
print("rebuild error: digits", e(te).mean().round(3), " scrambled", e(odd).mean().round(3))
~~~
! If the middle is as wide as the input, the network can simply copy. Then it learns nothing useful.
* target = the input itself
* narrow middle = ==must find patterns==
* linear version = PCA
* denoising = stronger features
* high rebuild error = unusual case
? How would you use an autoencoder to watch a machine? || I train it only on sensor readings from normal days. Each new reading is compressed and rebuilt, and I follow the rebuild error. When the machine behaves in a new way the error rises, and I alert above a limit chosen from normal data.
@ An autoencoder's labels are | The inputs themselves | Class names | Random | Written by people || It is self-supervised.
@ A denoising autoencoder is given | A damaged input and a clean target | Clean input, noisy target | No input | Two labels || It learns to repair.
@ A linear autoencoder is closest to | PCA | k-means | A decision tree | An RNN || Both find the best flat subspace.

=== vae | Variational autoencoders | 10 | vae, latent variable, elbo, reparameterization trick, kl divergence, generative model
> An autoencoder with a tidy cupboard: every point in the middle space makes a sensible picture.
& flow: input > mean and spread > sample a point nearby > decoder > rebuilt input
A plain autoencoder leaves holes in its middle space. Pick a random point and you get rubbish. A **VAE** encodes each input as a small **cloud**, and pulls all clouds towards one standard bell curve. Now you can sample from that curve and decode new examples.

The loss has two parts. **Rebuild well**, and **stay close to the bell curve**, which is a KL term. Together they are the negative **ELBO**.

**Reparameterisation trick**: you cannot send a gradient through a random draw. So draw noise ε outside, and write z = mean + spread × ε. The randomness is now just an input.
~~~
import numpy as np
rng = np.random.default_rng(0)
kl = lambda mu, logv: .5 * (np.exp(logv) + mu**2 - 1 - logv).sum(-1)
print("KL at the standard bell:", kl(np.zeros(2), np.zeros(2)), "  far away and narrow:", kl(np.array([3., 0]), np.array([-4., 0])).round(2))

mu, s, n = 1.5, .8, 200_000                         # gradient of E[z^2] with z ~ N(mu, s)
eps = rng.normal(size=n); z = mu + s*eps
print("true slope", 2*mu, " reparameterised", (2*z).mean().round(3), "+/-", (2*z).std().round(1),
      " score method", (z**2 * (z - mu)/s**2).mean().round(3), "+/-", (z**2*(z - mu)/s**2).std().round(1))

A = np.array([[2.], [1.]]); x = rng.normal(size=(3000, 1)) @ A.T + rng.normal(0, .3, (3000, 2))    # a tiny linear VAE
W, V, lv = rng.normal(0, .1, (2, 1)), rng.normal(0, .1, (1, 2)), np.zeros(1); lr, v = .003, .09
for i in range(6000):
    b = x[rng.integers(0, 3000, 64)]; m = b @ W; e = rng.normal(size=m.shape); sd = np.exp(lv/2); z = m + sd*e
    d = (z @ V - b) / v; gz = d @ V.T
    W -= lr*(b.T @ (gz + m))/64; V -= lr*(z.T @ d)/64; lv -= lr*((gz*e*sd/2).mean(0) + .5*(np.exp(lv) - 1))
new = rng.normal(size=(5000, 1)) @ V + rng.normal(0, .3, (5000, 2))
print("spread of real data  ", np.cov(x.T).round(1).tolist()); print("spread of made-up data", np.cov(new.T).round(1).tolist())
~~~
! VAE pictures tend to be blurry, because the loss prefers an average of all likely answers. Diffusion models give sharper ones, and often use a VAE as their compression step.
* encode to a cloud, not a point
* loss = ==rebuild + KL==
* z = mean + spread × noise
* smooth space → sample and blend
* decoder ignores z? "posterior collapse": lower the KL weight at first
? Why can you generate with a VAE but not with a plain autoencoder? || The KL term makes the codes of all inputs fill one known bell curve without gaps, and coding to clouds makes nearby points mean similar things. So a random draw from that curve lands somewhere the decoder understands. A plain autoencoder has no such order.
@ The reparameterisation trick makes it possible to | Send gradients through a random sample | Skip the decoder | Avoid the KL term | Use labels || The random part becomes an outside input.
@ The KL term pushes the codes towards | A standard normal distribution | Zero error | The labels | A uniform grid || That is where you sample later.
@ A very large weight on the KL term gives | Poor rebuilding | Perfect copies | No sampling | More labels || The codes carry almost no information.

=== gan | Generative adversarial networks | 9 | gan, generator, discriminator, mode collapse, wasserstein, stylegan
> A forger and a detective train each other until the fakes are perfect.
& cycle: generator makes fakes > discriminator judges real or fake > both learn from the verdict
The **generator** turns random noise into an example. The **discriminator** says real or fake. The first tries to fool the second. If both improve together, the fakes become very good. No one ever says what a good picture is: the detective learns it.

GANs make sharp pictures in a **single** step, which is fast. But they are touchy to train.
~~~
import numpy as np
rng = np.random.default_rng(3)
sig = lambda z: 1/(1 + np.exp(-np.clip(z, -30, 30)))
g = np.array([0., 1.])                                   # fake = g0 + g1 * noise
d = np.zeros(3)                                          # judge looks at 1, x, x^2
F = lambda x: np.stack([np.ones_like(x), x, x*x/10], 1)
hist = []
for t in range(6000):
    real, n = rng.normal(4, 1.5, 128), rng.normal(size=128); fake = g[0] + g[1]*n
    grad = F(real).T @ (1 - sig(F(real) @ d)) - F(fake).T @ sig(F(fake) @ d)
    d += .02*grad/128 - .001*d                            # judge: tell them apart (with a little decay)
    n = rng.normal(size=128); x = g[0] + g[1]*n
    slope = (1 - sig(F(x) @ d)) * (d[1] + 2*x*d[2]/10)    # forger: look more real
    g += .01*np.array([slope.mean(), (slope*n).mean()])
    if t >= 4000: hist.append(g.copy())
    if t in (0, 500, 2000, 5999): print(f"round {t:5d}: fakes have mean {g[0]:.2f}, spread {abs(g[1]):.2f}")
print("real: mean 4, spread 1.5.  average of the last rounds:", np.abs(np.mean(hist, 0)).round(2))
~~~
## What goes wrong
**Mode collapse**: the generator finds one fake that works and makes only that. **No signal**: if the detective is too good, the forger learns nothing. **Wasserstein** loss with a gradient penalty, and spectral normalisation, make training calmer.
! A falling loss does not mean better pictures in a GAN. Judge with samples and a score such as **FID**, which compares features of real and fake pictures.
* generator vs discriminator
* noise in, example out, ==one step==
* mode collapse = little variety
* loss curves do not tell quality
* FID: lower is better
? What is mode collapse and how do you notice it? || The generator produces only a few kinds of output because those fool the judge. I look at a grid of samples from many random inputs: if they look alike, that is it. Remedies include a Wasserstein loss, showing the judge groups of samples, and slower generator updates.
@ The discriminator is trained to | Tell real from fake | Make pictures | Compress data | Label classes only || It is the detective.
@ A generator that only makes one face shows | Mode collapse | Overfitting of labels | Vanishing data | Good training || It lost variety.
@ Compared with diffusion, GANs generate | Faster, but are harder to train | Slower and easier | Only text | With labels only || One pass in place of many.

=== contrastive | Contrastive and self-supervised learning | 9 | contrastive learning, simclr, clip, self-supervised, infonce, masked autoencoder
> Learn what things are by learning which ones belong together.
& hub: photo of a dog | same dog, cropped: pull close | same dog, grey: pull close | a car: push away | a tree: push away
Take one photo and make two changed versions. Their vectors should be **close**, and those of other photos **far apart**. No labels are needed. The network must ignore light and position and notice what is in the picture.

**CLIP** does this with pictures and their captions. Then you can classify without training: compare a picture with the texts "a photo of a cat" and "a photo of a dog". **Masked** methods hide parts and learn to fill them in.
~~~
import numpy as np
rng = np.random.default_rng(0)
unit = lambda v: v / np.linalg.norm(v, axis=1, keepdims=True)
def info_nce(A, B, temp=.1):                       # row i of A belongs with row i of B
    S = unit(A) @ unit(B).T / temp
    S = S - S.max(1, keepdims=True); P = np.exp(S) / np.exp(S).sum(1, keepdims=True)
    return -np.log(np.diag(P)).mean(), (P.argmax(1) == np.arange(len(A))).mean()
base = rng.normal(size=(64, 32))
for name, noise in (("good pairs", .3), ("weak pairs", 2.0), ("random pairs", 99)):
    l, acc = info_nce(base + noise*rng.normal(size=base.shape), base)
    print(f"{name:13s} loss {l:.2f}  finds its partner {acc:.0%}")
print("knowing nothing with 64 choices: ln 64 =", np.log(64).round(2))

words = {"cat": [1, .1, 0], "dog": [.8, .7, 0], "car": [0, .1, 1]}         # toy picture and text vectors
T = unit(np.array(list(words.values()))); photo = unit(np.array([[.9, .2, .05]]))
s = np.exp(photo @ T.T / .07)[0]; print("no training needed:", dict(zip(words, (s / s.sum()).round(2).tolist())))
~~~
! The changes you choose decide what the network ignores. If you change colours, it will ignore colour, which is bad if you need to tell ripe from unripe fruit.
* two views of one thing → close
* other things → far
* loss = ==pick the right partner from the batch==
* CLIP: pictures ↔ captions
* then a small labelled set is enough
? How can CLIP recognise classes it was never trained to classify? || It learned to place pictures and their descriptions near each other. To classify, I write a sentence for each class, turn the sentences and the picture into vectors, and take the closest. New classes only need new sentences.
@ In contrastive learning a positive pair is | Two views of the same item | Two random items | Two labels | Two models || They should end up close.
@ Larger batches often help because | There are more wrong partners to compare with | They use fewer weights | They need no loss | They remove noise || The task becomes harder and more useful.
@ CLIP zero-shot classification compares a picture with | Text descriptions of the classes | Other pictures only | Class numbers | Pixel averages || The closest text wins.

=== vit | Vision transformers | 8 | vision transformer, vit, patches, swin, dino, cls token
> Cut a picture into tiles, treat each tile as a word, and let attention do the rest.
& flow: picture 224 × 224 > 196 tiles of 16 × 16 > one vector per tile + its place > transformer blocks > answer
A CNN is told from the start that nearby pixels matter. A **ViT** is told almost nothing. It has to learn that from data. So with little data CNNs win, and with a lot of pretraining ViTs match or beat them.

In every layer, each tile can look at every other tile, so it sees the whole picture at once. **Swin** limits attention to small windows to save time. **DINO** trains ViTs without labels and gives very good general features.
~~~
import numpy as np
rng = np.random.default_rng(0)
img = rng.random((224, 224, 3)); p = 16
tiles = img.reshape(14, p, 14, p, 3).transpose(0, 2, 1, 3, 4).reshape(196, -1)
print("tiles", tiles.shape, " tile 15 is row 1, column 1:", np.allclose(tiles[15].reshape(p, p, 3), img[16:32, 16:32]))
E = rng.normal(0, .02, (768, 384)); place = rng.normal(0, .02, (197, 384)); cls = np.zeros((1, 384))
tokens = np.vstack([cls, tiles @ E]) + place
print("input to the transformer", tokens.shape, "(one extra token collects the answer)")

for size in (224, 384, 1024):
    n = (size // 16)**2; print(f"{size:5d} pixels: {n:5d} tiles, {n*n:12,d} attention scores")
~~~
Doubling the side of the picture gives 4 times the tiles and 16 times the attention work.
! Do not train a ViT from scratch on a few thousand pictures. Start from a pretrained one, or use a CNN.
* tile = word, 16 × 16 pixels
* add ==position==, or tiles are a jumbled bag
* few built-in assumptions → needs much data
* sees the whole picture in layer one
* picture side × 2 → attention × 16
? When would you choose a CNN over a vision transformer? || With little data and no suitable pretrained model, on small devices, or when speed matters, since CNNs have useful assumptions built in and run efficiently. With good pretrained weights and enough compute, ViTs are often as good or better, and they fit well with text models.
@ A 224 picture with 16-pixel tiles gives | 196 tiles | 14 tiles | 224 tiles | 256 tiles || 14 by 14.
@ Without position information a ViT | Cannot tell where tiles were | Runs faster and better | Becomes a CNN | Sees colours only || Attention alone ignores order.
@ ViTs need more pretraining data because | They have fewer built-in assumptions about pictures | They have no weights | They cannot use GPUs | They only read text || They must learn what CNNs are given.

=== diffusion | Diffusion models | 11 | diffusion, denoising, stable diffusion, flow matching, classifier-free guidance, latent diffusion
> Learn to remove a little noise. Then start from pure noise and remove it, step by step, until a picture appears.
& flow: clean picture > a little noise > more noise > pure noise | flow: pure noise > remove some > remove more > new picture
**Forward**: add noise in many small steps until nothing is left. This needs no learning, and you can jump to any step directly. **Backward**: a network looks at a noisy picture and the step number, and guesses the noise.

Training is simple: take a picture, choose a random step, add noise, and ask the network which noise you added. The loss is the squared error.
~~~
import numpy as np
rng = np.random.default_rng(0)
T = 200; beta = np.linspace(1e-4, .05, T); abar = np.cumprod(1 - beta)
data = lambda n: np.where(rng.random(n) < .5, rng.normal(-2, .3, n), rng.normal(2, .3, n))      # two groups
x0 = data(5000); print("signal left after steps 1, 100, 200:", np.sqrt(abar[[0, 99, 199]]).round(2))

def best_noise_guess(x, t):                    # for this toy we can write the perfect network by hand
    m, v = np.sqrt(abar[t])*np.array([-2., 2.]), abar[t]*.09 + 1 - abar[t]
    w = np.exp(-(x[:, None] - m)**2 / (2*v) + ((x[:, None] - m)**2).min(1, keepdims=True)/(2*v)); w /= w.sum(1, keepdims=True)
    score = -(w*(x[:, None] - m)).sum(1) / v
    return -score * np.sqrt(1 - abar[t])

x = rng.normal(size=5000)                      # start from pure noise
for t in range(T - 1, -1, -1):
    e = best_noise_guess(x, t)
    x = (x - beta[t]/np.sqrt(1 - abar[t])*e) / np.sqrt(1 - beta[t]) + (np.sqrt(beta[t])*rng.normal(size=5000) if t else 0)
print("made-up points: near -2:", np.mean(abs(x + 2) < 1).round(2), " near 2:", np.mean(abs(x - 2) < 1).round(2), " spread in a group:", x[x > 0].std().round(2))
~~~
From shapeless noise, two clean groups appear.
## From toy to Stable Diffusion
**Latent** diffusion works on a small compressed version made by a VAE, which saves a lot of computing. **Text** steers it through cross-attention. **Guidance** makes two guesses, with and without the text, and exaggerates the difference. **Flow matching** learns straighter paths from noise to data, so fewer steps are needed.
! High guidance follows the text more closely but gives less variety and burnt-looking colours. 5 to 8 is a common range for many models.
* forward: add noise, no learning
* network: ==guess the noise==
* sampling: many small clean-ups
* latent = work on a small version
* guidance = with text minus without, exaggerated
? Why are diffusion models easier to train than GANs? || The task is an ordinary prediction with a stable squared error loss: guess the noise. There is no opponent, so no balance to keep and no mode collapse of the same kind. The price is slow generation, because many steps are needed.
@ In training, the network is asked to predict | The noise that was added | The class | The next picture | The number of pixels || Knowing the noise lets you remove it.
@ Latent diffusion is faster because it | Works on a small compressed version | Uses no network | Skips noise | Uses labels || The VAE shrinks the picture first.
@ Raising the guidance scale | Follows the prompt more, with less variety | Adds noise | Speeds up sampling | Removes the text || It pushes away from the no-text guess.

=== big-train | Training large models: precision and many GPUs | 10 | mixed precision, distributed training, ddp, fsdp, gradient checkpointing, data parallel
> When one graphics card is not enough: use smaller numbers, trade time for memory, then share the work.
& grid: trick, saves, costs | mixed precision, about half the memory, a little care | gradient checkpointing, a lot of memory, about a third more time | accumulation, memory, more steps | data parallel, time, a card per copy | sharded (FSDP), memory per card, talking between cards
**Mixed precision** stores most numbers in 16 bits. **bf16** has the same range as float32 with fewer digits, so it is the easy choice. **fp16** has a small range, so tiny gradients vanish and need loss scaling.

**Data parallel**: each card has a full copy and its own part of the batch. The gradients are averaged. **Sharded** training splits the weights, gradients and optimiser state across cards.
~~~
import numpy as np
print("fp16: largest", np.finfo(np.float16).max, " 1e-8 becomes", np.float16(1e-8), "→ scale the loss first:", np.float16(1e-8 * 65536))

def memory(params_b, train=True, bytes_w=2):              # gigabytes for full training with Adam
    w = params_b * bytes_w
    return w if not train else params_b * (2 + 2 + 4 + 4 + 4)  # bf16 weights, gradients, float32 copy, two Adam states
for p in (1, 7, 70): print(f"{p:3d} billion weights: use {memory(p, False):5.0f} GB, train {memory(p):6.0f} GB, before activations")

rng = np.random.default_rng(0); X, y, w = rng.normal(size=(64, 5)), rng.normal(size=64), rng.normal(size=5)
grad = lambda X, y: 2*X.T @ (X @ w - y)/len(y)
print("average over 4 cards = one big batch:", np.allclose(np.mean([grad(a, b) for a, b in zip(np.split(X, 4), np.split(y, 4))], 0), grad(X, y)))

step, talk = 1.0, .04
for n in (1, 8, 64): print(f"{n:3d} cards: speed-up {1/(step/n + (talk if n > 1 else 0)):5.1f}")
~~~
Talking between cards sets the limit. In PyTorch, start with «torch.autocast» and «torchrun» with DDP, then FSDP. The Accelerate and DeepSpeed libraries wrap all of this.
! First check that your card is really busy. Often the wait is for data loading. More loader workers can beat a second card.
* bf16 first, ==almost free==
* checkpointing: recompute, do not store
* DDP: copy the model, split the data
* FSDP: split the model too
* training needs ~8 × the memory of using it
? A 7-billion-weight model does not fit on your 24 GB card for training. What are your options? || Full training needs over 100 GB, so I would use LoRA or QLoRA to train a small add-on with a 4-bit base. If I need full training, I use several cards with sharding, bf16 and checkpointing. I also ask whether a smaller model would do.
@ bf16 is often preferred to fp16 because it | Has the range of float32 | Has more digits | Uses 8 bits | Needs loss scaling || Overflow is not a worry.
@ In data parallel training each card | Holds a full copy and sees different data | Holds one layer | Sees the same data | Works alone || Gradients are then averaged.
@ Gradient checkpointing saves memory by | Recomputing values in the backward pass | Saving to disk | Dropping gradients | Using fewer layers || It trades time for space.

=== compress | Making models small: distil, prune, quantise | 9 | knowledge distillation, pruning, quantization, onnx, edge, model compression
> A small model that is good enough beats a large one that is too slow to use.
& grid: way, idea, typical gain | quantise, fewer bits per number, 2 to 4 times smaller | distil, a small student copies a large teacher, 2 to 10 times smaller | prune, remove weights that do little, depends on hardware
**Distillation**: the student learns from the teacher's **soft** answers. "80% cat, 15% fox, 5% dog" teaches more than "cat". A **temperature** softens them further.

**Quantisation** maps numbers to 8 or 4 bits with a scale. Doing it after training is easy. If accuracy drops, train with the rounding included. **Pruning** single weights gives little speed on normal chips. Removing whole channels does.
~~~
import numpy as np
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier
from sklearn.model_selection import train_test_split
X, y = load_digits(return_X_y=True); X = X/16
Xa, Xt, ya, yt = train_test_split(X, y, test_size=.4, random_state=0)
T = MLPClassifier((64, 64), learning_rate_init=.003, max_iter=80, random_state=0).fit(Xa, ya)
size = lambda m: sum(w.size for w in m.coefs_)
print(f"teacher: {size(T):6d} weights, accuracy {T.score(Xt, yt):.3f}")
few = np.arange(120)                                              # only 120 labels, plus unlabelled pictures
alone = MLPClassifier((12,), learning_rate_init=.01, max_iter=300, random_state=0).fit(Xa[few], ya[few])
S = MLPClassifier((12,), learning_rate_init=.01, max_iter=300, random_state=0).fit(Xa, T.predict(Xa))      # the teacher labels every picture
print(f"student: {size(S):6d} weights, from 120 labels {alone.score(Xt, yt):.3f}, copying the teacher {S.score(Xt, yt):.3f}")

keep = [w.copy() for w in T.coefs_]
for bits in (8, 4, 2):
    for i, w in enumerate(keep): s = abs(w).max()/(2**(bits-1) - 1); T.coefs_[i] = np.round(w/s)*s
    print(f"{bits} bits: accuracy {T.score(Xt, yt):.3f}, {size(T)*bits/8/1024:.0f} KB (was {size(T)*4/1024:.0f})")
for share in (.5, .9):
    T.coefs_ = [np.where(abs(w) < np.quantile(abs(w), share), 0, w) for w in keep]
    print(f"smallest {share:.0%} of weights removed: accuracy {T.score(Xt, yt):.3f}")
~~~
! Measure speed on the real device. A model with fewer operations can still be slower if the chip does not like them.
* quantise first, it is ==the easiest win==
* distil: learn the soft answers
* prune channels, not single weights
* export: ONNX, TensorRT, Core ML, LiteRT
* test accuracy per group after shrinking
? A photo app must run a model on phones. How do you make it fit? || I start with a network built for phones, such as MobileNet or a small EfficientNet, fine-tune it, and distil from a larger teacher if accuracy is short. Then I quantise to 8 bits, export for the phone's chip, and measure speed, memory and battery on real, older phones.
@ Soft labels help the student because they show | How similar the classes are | Only the right class | The image size | The teacher's weights || The small numbers carry knowledge.
@ Going from float32 to int8 makes the weights | 4 times smaller | 2 times smaller | 8 times smaller | The same size || 32 bits become 8.
@ Why may removing 90% of single weights not speed things up? | Normal chips still process the zeros | Zeros are slow | Accuracy rises | Memory grows || The hardware must support sparse maths.
`);
