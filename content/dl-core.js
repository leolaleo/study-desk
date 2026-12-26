/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== neuron | Neurons, layers and activations | 9 | deep learning, neural networks, activation function, relu, ann
> A neural network is many small logistic-style units stacked, each layer building on the one before.
& flow: inputs × weights > add up, plus bias > bend it (ReLU) > output
A **neuron** computes a weighted sum plus a bias, then applies an **activation**. Without activations, any stack of layers collapses into one linear layer.

Use **ReLU** or **GELU** in hidden layers. For the output: nothing for regression, **sigmoid** for yes/no or multi-label, **softmax** for one class out of many.
~~~
import numpy as np
def relu(z): return np.maximum(0, z)
def softmax(z):
    e = np.exp(z - z.max())        # subtract max for stability
    return e / e.sum()

rng = np.random.default_rng(0)
x = np.array([0.5, -1.2, 3.0])                      # 3 inputs
W1, b1 = rng.normal(size=(4, 3)), np.zeros(4)       # hidden layer, 4 units
W2, b2 = rng.normal(size=(2, 4)), np.zeros(2)       # output, 2 classes
h = relu(W1 @ x + b1)
print("hidden", h.round(2))
print("class probabilities", softmax(W2 @ h + b2).round(3))
print("parameters:", W1.size + b1.size + W2.size + b2.size)
~~~
% Think of an office. The first floor spots simple facts, the next combines them into findings, the top floor decides.
! In PyTorch, «CrossEntropyLoss» expects raw scores. Adding softmax yourself applies it twice and hurts training.
* unit: a = f(w·x + b)
* no activation → ==still linear==
* hidden: ReLU / GELU
* output: none | sigmoid | softmax
* dense layer parameters = in × out + out
? Why do neural networks need non-linear activations? || A chain of linear layers equals a single linear layer, so depth would add nothing. Non-linear activations let the network bend its boundary and represent complex functions.
@ A dense layer from 100 inputs to 10 units has how many parameters? | 1,010 | 1,000 | 110 | 1,100 || 100 × 10 weights plus 10 biases.
@ One image can be both "beach" and "sunset". Output activation? | Sigmoid per label | Softmax | ReLU | None || Labels are independent, so they should not compete for a total of 1.
@ ReLU(-3) is | 0 | -3 | 3 | 0.05 || ReLU returns the larger of 0 and the input.

=== backprop | Backpropagation and vanishing gradients | 10 | backpropagation, vanishing gradient, chain rule
> Work out who caused the error by passing blame backwards, layer by layer.
& flow: input > layer 1 > layer 2 > prediction > error
& flow: error > blame for layer 2 > blame for layer 1 > small changes to all weights
**Forward pass**: compute the prediction and loss. **Backward pass**: use the chain rule to get the slope of the loss for each weight. **Update**: step against the slope.

**Vanishing gradients**: multiplying many slopes below 1 leaves early layers with almost no signal. Sigmoid's slope is at most 0.25. Remedies are ReLU, good initial weights (He or Xavier), normalisation and **residual connections**. **Exploding gradients** are the opposite, and clipping helps.
~~~
import numpy as np
# one hidden unit, by hand: x -> h = relu(w1*x) -> yhat = w2*h -> loss = (yhat - y)^2
x, y, w1, w2 = 2.0, 10.0, 1.0, 1.5
h = max(0, w1 * x); yhat = w2 * h
d_yhat = 2 * (yhat - y)
d_w2 = d_yhat * h                  # chain rule, one link
d_w1 = d_yhat * w2 * (h > 0) * x   # chain rule, further back
print("gradients:", d_w1, d_w2)

f = lambda a: (w2 * max(0, a * x) - y)**2     # check by nudging w1
print("numeric check:", round((f(w1 + 1e-5) - f(w1 - 1e-5)) / 2e-5, 3))
print("20 sigmoid layers, best case signal:", 0.25**20)
~~~
% A wrong total on a bill is traced back: the cashier read the kitchen's note, the kitchen misread the order. Each step takes its share of blame.
! Forgetting «optimizer.zero_grad()» makes PyTorch add new gradients to old ones.
* forward → loss → backward → step
* chain rule: multiply local slopes
* sigmoid slope ≤ ==0.25== → vanishing
* fixes: ReLU, He init, norm layers, skip connections
* exploding → clip gradients
? Explain backpropagation simply. || It is the chain rule used efficiently. After a forward pass we start from the loss and move backwards, reusing each layer's result to compute how much each weight contributed. One backward pass gives all gradients, and the optimiser then uses them.
@ Backpropagation computes | Gradients of the loss for each weight | New training data | The learning rate | The test score || The optimiser does the actual update.
@ Residual connections help because | Gradients get a direct path to earlier layers | They remove parameters | They shuffle data | They replace the loss || The identity path keeps the signal alive.
@ Early layers barely change while later ones learn. This is | Vanishing gradients | Overfitting | Leakage | Early stopping || The signal shrinks on its way back.

=== optimisers | Optimisers and schedules | 8 | adam, sgd, adamw, optimizer, learning rate schedule
> Plain gradient descent, plus memory of past steps and a personal step size for each weight.
& vs: SGD: one step size for all; simple | Momentum: keeps rolling; smoother path | Adam: momentum; plus its own step size for each weight
**Momentum** keeps rolling in a steady direction. **RMSProp** scales each weight's step by its recent gradient size. **Adam** does both. **AdamW** applies weight decay separately and is the usual choice for transformers.

**Schedules**: warm up from a small rate, then decay, often along a cosine curve. If you only tune one setting, tune the learning rate.
~~~
import numpy as np
grad = lambda p: np.array([2*p[0], 40*p[1]])      # a long narrow valley
def run(kind, lr, steps=60):
    p, m, v = np.array([4., 1.]), np.zeros(2), np.zeros(2)
    for t in range(1, steps + 1):
        g = grad(p)
        if kind == "sgd": p = p - lr * g
        if kind == "momentum": m = .9*m + g; p = p - lr * m
        if kind == "adam":
            m = .9*m + .1*g; v = .999*v + .001*g*g
            p = p - lr * (m/(1-.9**t)) / (np.sqrt(v/(1-.999**t)) + 1e-8)
    return p[0]**2 + 20*p[1]**2
for k, lr in (("sgd", .01), ("momentum", .01), ("adam", .3)):
    print(f"{k:9s} loss after 60 steps: {run(k, lr):.4f}")
~~~
! Adam's common default rate is 0.001. For fine-tuning a pretrained transformer that is usually far too high. Rates near 0.00002 to 0.00005 are typical for full fine-tuning.
* momentum = rolling ball
* Adam = momentum + per-weight step size
* ==AdamW== for transformers
* warm-up → cosine decay
* tune the learning rate first
? Adam or SGD? || Adam or AdamW as the default since it converges quickly with little tuning and suits transformers. SGD with momentum can generalise slightly better on some vision tasks when carefully tuned. I would start with AdamW and compare on validation data.
@ What does warm-up do? | Starts with a small learning rate and raises it | Heats the GPU | Adds layers slowly | Trains on easy rows only || Early gradients are noisy, so small steps avoid damage.
@ Adam gives each weight | Its own effective step size | The same step | A random step | No step after epoch 1 || It divides by a running gradient magnitude.
@ If you can tune only one setting, choose | Learning rate | Random seed | Batch order | Activation name || It has the largest effect in most training runs.

=== dl-regularise | Dropout, normalisation and early stopping | 8 | dropout, batch normalization, layer norm, early stopping, augmentation
> Keep a large network honest by making training harder and stopping in time.
& plot: epoch; loss | training: 1,9 2,6 3,4.2 4,3 5,2.1 6,1.5 7,1 8,.6 | validation: 1,9.2 2,6.5 3,5 4,4.2 5,4 6,4.3 7,5 8,6 | dots stop here: 5,4
**Dropout** switches off random units in training, so no unit becomes essential. It is off at prediction time. **Batch norm** normalises each feature across the batch. **Layer norm** normalises across the features of one example, so it works with any batch size and is used in transformers.

**Early stopping** keeps the weights from the best validation epoch. **Augmentation** makes new examples from old, such as flipped photos.
~~~
import numpy as np
rng = np.random.default_rng(0)
def dropout(a, p, training):
    if not training:
        return a
    keep = rng.random(a.shape) >= p
    return a * keep / (1 - p)          # scale up so the average is unchanged
a = np.ones(100_000)
print("train mean", dropout(a, .3, True).mean().round(3), " eval mean", dropout(a, .3, False).mean())

val = [.70, .55, .48, .46, .47, .49, .52]
best, wait = 9, 0
for epoch, v in enumerate(val, 1):
    if v < best: best, wait, keep = v, 0, epoch
    else: wait += 1
    if wait == 2: print("stop at epoch", epoch, "and keep epoch", keep); break
~~~
! Call «model.eval()» before predicting and «model.train()» before training. Forgetting this is a classic cause of odd validation scores.
* dropout: random units off, ==train only==
* batch norm: across the batch. layer norm: across features
* model.train() / model.eval()
* early stopping: keep the best epoch
* augmentation = free extra data
? Batch norm or layer norm? || Batch norm depends on batch statistics, so it suits CNNs with decent batch sizes and behaves differently at inference. Layer norm works per example, so it suits transformers, variable lengths and small batches.
@ At prediction time dropout is | Turned off | Doubled | Unchanged | Applied to inputs only || All units are used for a stable output.
@ Transformers mostly use | Layer norm or a close relative | Batch norm | No normalisation | L1 norm loss || It does not depend on other examples in the batch.
@ Validation loss rises while training loss falls. Do what? | Stop and restore the best epoch | Train longer | Raise the learning rate | Remove validation || That is the point where memorising begins.

=== cnn | Convolutional networks for images | 9 | cnn, computer vision, convolution, resnet, opencv, image classification
> Slide a small pattern detector over the picture and reuse it everywhere.
& flow: photo > edges > corners and textures > eyes and wheels > cat
A **filter** is a small grid of weights. Sliding it gives a **feature map** showing where that pattern appears. Early layers find edges, later ones find parts and objects. **Pooling** or strides shrink the map.

Output size = (input + 2 × padding - kernel) / stride + 1, rounded down.
~~~
import numpy as np
img = np.zeros((6, 6)); img[:, 3:] = 1          # dark left, bright right
edge = np.array([[-1, 0, 1]] * 3)               # vertical edge detector
out = np.array([[(img[i:i+3, j:j+3] * edge).sum() for j in range(4)] for i in range(4)])
print(out)

size = lambda n, k, s=1, p=0: (n + 2*p - k) // s + 1
print("224 image, 7x7 filter, stride 2, padding 3 gives", size(224, 7, 2, 3))
print("weights: conv 3x3, 3 to 64 channels:", (3*3*3 + 1) * 64)
print("weights: dense from 224x224x3 to 64:", (224*224*3 + 1) * 64)
~~~
## In practice
Do not train from scratch. Take a pretrained **ResNet**, **EfficientNet** or **vision transformer**, replace the last layer and fine-tune. For boxes use a detector such as the YOLO family. For pixel-level outlines, use segmentation such as U-Net.
! Augment only in ways that keep the label true. Flipping a cat is fine. Flipping a digit or a chest X-ray may not be.
* filter slides → feature map
* ==shared weights== → far fewer parameters
* size = (n + 2p − k)/s + 1
* edges → parts → objects
* start from a pretrained model
? Why use a CNN rather than a dense network for images? || A CNN looks at local areas and shares the same filter across the image, so it needs far fewer weights and finds a pattern wherever it appears. A dense layer would need separate weights for each position.
@ Input 32, kernel 3, padding 1, stride 1 gives size | 32 | 30 | 34 | 16 || (32 + 2 - 3)/1 + 1 = 32.
@ Weight sharing means | The same filter is used at every position | Layers copy each other | Two models share data | Batches share labels || That is why a pattern is found anywhere.
@ 800 labelled photos and a new task. Best start? | Fine-tune a pretrained network | Train a deep network from scratch | Use linear regression on pixels | Collect no more data || Pretrained features carry over well with little data.

=== rnn | Sequences: RNN, LSTM and why attention won | 8 | rnn, lstm, gru, sequence models
> Read one step at a time and carry a memory. It works, but the memory fades.
& flow: the > cat > sat > memory: fading
An **RNN** updates a hidden state at each step. Over long sequences gradients vanish, so early words are forgotten. An **LSTM** adds a cell state and three **gates**: forget, input and output. A **GRU** is a lighter version with two gates.

Because each step waits for the previous one, RNNs cannot run a sequence in parallel in training. Transformers see all positions at once, so they took over most language work. LSTMs still suit small streaming and sensor tasks.
~~~
import numpy as np
rng = np.random.default_rng(0)
Wx, Wh = rng.normal(0, .5, (4, 2)), rng.normal(0, .3, (4, 4))
def rnn(seq):
    h = np.zeros(4)
    for x in seq:                       # must go in order
        h = np.tanh(Wx @ x + Wh @ h)
    return h
seq = rng.normal(size=(30, 2))
early, late = seq.copy(), seq.copy()
early[0] += 5; late[-1] += 5
print("change from editing the first step:", np.abs(rnn(early) - rnn(seq)).sum().round(6))
print("change from editing the last step: ", np.abs(rnn(late) - rnn(seq)).sum().round(3))
~~~
% An RNN is a whispered message passed down a line of thirty people. Attention lets the last person ask anyone directly.
! Bidirectional models read future steps. Do not use one for real-time prediction, where the future is unknown.
* hₜ = tanh(Wx·xₜ + Wh·hₜ₋₁)
* LSTM gates: ==forget, input, output==
* GRU = lighter, two gates
* step by step → slow to train
* attention: look at any position directly
? How does an LSTM help with vanishing gradients? || It adds a cell state updated mostly by addition and controlled by gates. When the forget gate stays near 1, the gradient passes through many steps with little shrinkage. It reduces the problem but does not remove it for very long sequences.
@ The main training speed problem with RNNs is | Steps must run in order | Too many layers | No activation | No loss function || Each hidden state needs the previous one.
@ An LSTM's forget gate decides | What to drop from the cell state | Which rows to delete | The learning rate | The output class || It outputs values between 0 and 1.
@ A plain RNN struggles with | Links across long distances | Short sequences | Numeric input | Small vocabularies || The signal from early steps fades.

=== pytorch | The PyTorch training loop | 10 | pytorch, tensorflow, keras, training loop, gpu, cuda
> Five lines, repeated: clear, predict, measure, blame, adjust.
& cycle: clear old gradients > predict > measure the error > trace the blame > step
A **Dataset** says how to get one item. A **DataLoader** batches and shuffles. The model extends «nn.Module». Autograd records operations so it can compute gradients.
~~~norun
import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

device = "cuda" if torch.cuda.is_available() else "cpu"
model = nn.Sequential(nn.Linear(20, 64), nn.ReLU(), nn.Dropout(0.2), nn.Linear(64, 3)).to(device)
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()            # wants raw scores and integer labels

for epoch in range(20):
    model.train()
    for xb, yb in train_loader:
        xb, yb = xb.to(device), yb.to(device)
        opt.zero_grad()                    # clear
        loss = loss_fn(model(xb), yb)      # predict, measure
        loss.backward()                    # blame
        opt.step()                         # adjust

    model.eval()
    with torch.no_grad():
        right = sum((model(x.to(device)).argmax(1).cpu() == y).sum().item() for x, y in val_loader)
    print(epoch, right / len(val_loader.dataset))

torch.save(model.state_dict(), "model.pt")
~~~
## Out of GPU memory?
Use a smaller batch with gradient accumulation, mixed precision, gradient checkpointing, or a smaller model.
## Debug trick
Try to overfit one small batch. If the loss does not go near zero, the bug is in the code, not in the data size.
! Summing «loss» across steps keeps every graph in memory. Use «loss.item()».
* zero_grad → forward → loss → ==backward → step==
* train() and eval(), plus no_grad() for eval
* CrossEntropyLoss = softmax + log loss inside
* sanity test: overfit one batch
* save state_dict, not the whole object
? What happens in one PyTorch training step? || Set train mode, move the batch to the device, zero the gradients, run the forward pass, compute the loss, call backward to fill gradients, optionally clip them, then call step. For validation I switch to eval mode with no_grad.
@ What does loss.backward() do? | Fills in gradients | Updates weights | Clears gradients | Saves the model || step() does the update.
@ The model cannot overfit a single batch. Most likely | There is a bug in the code | You need more data | Dropout is too low | The GPU is slow || A working network should memorise a handful of rows.
@ torch.no_grad() in validation | Saves memory by not tracking gradients | Turns off dropout | Freezes the data | Improves accuracy || eval() handles dropout and batch norm. no_grad() stops tracking.
`);
