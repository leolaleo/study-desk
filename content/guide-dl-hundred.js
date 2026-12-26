/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== n-whynet
i "Either or, but not both." Every child understands it. One single neuron does not. Two together do.
s Can one line separate it? | No: add a hidden layer. | A bend after it. | Then the last layer.
w hidden = between input and output | activation = the bend | representation = how the network sees it
u Understanding every network.
m Fold the paper. | By hand: relu(-3) = 0, relu(2) = 2. | No bend, no gain.

=== n-params
i "This model has 7B." Seven billion what? And does it fit into my computer? Two multiplications, and you know.
s Inputs times outputs. | Plus outputs. | Add up all layers. | Times bytes: the memory.
w parameter = a learned number | bias = the extra one per neuron | precision = bytes per number
u Choosing models, planning memory.
m Rows times seats. | By hand: 3 to 4 to 2: 16 + 10 = 26. | 4 bit: half a byte.

=== n-forward
i Everyone talks about networks as if they were brains. Take a pencil. It is multiplying, adding, and throwing away minus.
s Input times weights. | Plus bias. | Bend. | The result is the input of the next layer.
w forward pass = from input to output | shape = rows and columns | batch = several rows together
u Everything after this.
m Weigh, add, press. | By hand: 2·3 + (-1)·4 + 1 = 3 → relu 3. | Write the shapes next to each line.

=== n-gdhand
i You turn the shower. Too cold. A bit warmer. Too hot! A bit back. Your hand does gradient descent.
s Guess. | How wrong? | Which way is down? | Small step, repeat.
w learning rate = size of the step | gradient = slope | converge = come to rest
u All of deep learning.
m The shower. | By hand: w = 1, slope 4, rate 0.1 → 0.6. | Diverges? Divide the rate by 10.

=== n-loss1
i You want a dog to sit. You give a treat when it sits. If you give it for barking, you will get a very loud dog.
s Number or class? | Choose the loss. | Compare the first value with the log of the number of classes. | Watch it fall.
w loss = how wrong | softmax = points become shares | cross-entropy = minus log of the chance for the truth
u Each network.
m You get what you reward. | By hand: chance 0.25 → 1.39. | First value strange? Stop and look.

=== n-pixelnet
i The postman reads thousands of handwritten numbers. Some look like snakes. This little network reads them for you.
s Load, divide by 16. | Split. | Train. | Look at the wrong ones.
w MLP = layers of neurons, all connected | output = one number per class | confidence = how sure
u First steps, documents, meters.
m Show, do not explain. | By hand: 64 · 32 + 32 = 2,080 weights in the first layer. | Look at each wrong one. Would you have read it?

=== n-batch1
i You cook for 100 people. Do you taste after every grain of salt, or only at the end? After each spoon.
s Start with 32 or 64. | Shuffle each round. | Memory full? Halve it. | Changed it? Look at the rate again.
w batch = the portion | step = one correction | epoch = once through everything
u Each training.
m Three people at each corner. | By hand: 6,000 rows, 50 each → 120 steps. | Powers of two are only a habit.

=== n-vision1
i Look out of the window. Before you see a house, your eye has found its edges. The network begins in the same way.
s Lay the window on. | Multiply and add up. | One step further. | Write down the numbers: a new picture.
w kernel = the small window | stride = the size of the step | padding = zeros round the edge
u Pictures, sound, signals.
m The stencil. | By hand: (0 0 9) with (-1 0 1) → 9. | n - 3 + 1 for the size.

=== n-autograd
i PyTorch does magic with loss.backward(). In 15 lines you have built the same magic yourself.
s Calculate forwards and write down parents. | Set the end to 1. | Go back in reverse order. | Pass on slope times local slope.
w graph = who came from whom | local slope = of one small step | backward = the way back
u Understanding PyTorch, own operations.
m Domino backwards. | By hand: y = (3x)², x = 1: 2 · 3 · 3 = 18. | Type it once. After that nothing scares you.

=== n-momentum
i Pushing a car. The first metre is hard. Then it rolls, and small bumps no longer matter.
s Slope. | Mix with the old direction. | Adam: divide by the usual size. | Step.
w velocity = the remembered direction | adaptive = own step for each weight | weight decay = pull towards 0
u Each training.
m The ball in the gutter. | By hand: speed 2, slope 1 → 0.9 · 2 + 1 = 2.8. | First tune the rate, then the rest.

=== n-dropwhy
i The star is ill. If the team has never played without him, you lose. If it has practised that, nobody notices.
s Choose p. | Mask by chance. | Divide by 1 - p. | In use: eval().
w mask = who plays today | co-adaptation = leaning on each other | eval mode = everything on
u Dense layers, small data.
m Train without the star. | By hand: 1, 2, 3 with mask 1, 0, 1 and p = 0.5 → 2, 0, 6. | Compare with and without.

=== n-bnhand
i One speaks in metres, one in millimetres, and the third in light years. Before they work together, they agree on one measure.
s Mean and spread. | Subtract, divide. | A learned factor and shift. | In use: the remembered values.
w normalise = to mean 0, spread 1 | running mean = the remembered one | group norm = in between
u Nearly every deep network.
m Tune before you play. | By hand: 2, 4, 6 → -1.22, 0, 1.22. | Small batch: layer norm.

=== n-receptive
i Is it a wheel or a plate? If you only see the rim, you cannot know. Take a step back.
s How large are the objects? | Work out the field. | Too small? Halve or use holes. | Check again.
w stride = step size | dilation = holes in the filter | pooling = make it smaller
u Designing image networks.
m Keyhole or hill. | By hand: 3 + 2 + 2 = 7. | The field should be larger than the object.

=== n-residual
i 56 layers were worse than 20. Not only on new data, even in training! The answer was a plus sign.
s Remember x. | Layers. | Add x. | Next block.
w skip = a shortcut | identity = nothing changes | block = some layers with a shortcut
u All deep networks.
m Remarks in the margin. | By hand: x = 5, F = 0.2 → 5.2. | Deep? Then with a shortcut.

=== n-finetune
i You have 200 photos of your screws. Someone else has shown a network a million photos. Politely ask for the network.
s Load with the right number of classes. | Freeze, train the head. | Unfreeze, small rate. | Stop in time.
w head = the last layer | freeze = do not change | pretrained = already taught
u Pictures, texts, sound: nearly every real project.
m The pianist at the organ. | By hand: head 1e-4, body 1e-5: ten times smaller. | Compare with head only.

=== n-dataloader
i You bought the fastest graphics card. The training is as slow as before. The card is bored.
s Measure loading and training alone. | Loading is slower? More helpers. | Prepare once, store. | Measure again.
w worker = a helper process | prefetch = prepare in advance | collate = put together
u Each larger training.
m Peel the potatoes earlier. | By hand: read 8 ms, 4 helpers → 2 ms. | Watch the GPU, not the clock.

=== n-whendl
i "Shall we use deep learning?" Ask back: "What does one row look like?" The answer decides nearly everything.
s Table or raw data? | How much? | Is there a ready-made network? | Always compare with something simple.
w raw data = pixels, sound, letters | tabular = in rows and columns | from scratch = without help
u The first talk about a project.
m Lorry or bicycle? | By hand: 0.97 and 0.972: take the simple one. | Simple first, deep second.

=== n-wd
i Rent for each weight. Who earns nothing moves out by himself.
s AdamW. | Decay 0.01 to 0.1. | Not for bias and norm. | Compare on new data.
w decay = a slow pull to 0 | decoupled = apart from the slope | shrink = get smaller
u Nearly each training.
m Rent for weights. | By hand: weight 1, rate 0.1, decay 0.1 → minus 0.01. | Little data: more, much data: less.

=== n-mixup
i "100% cat!" It is a dog in a cat costume. A bit of modesty can be practised.
s Draw a pair and a share. | Mix pictures. | Mix labels. | Test on normal pictures.
w beta = the way to draw the share | smooth = not quite 1 | overconfident = too sure
u Pictures, sound.
m Almost right. | By hand: 0.7 · 1 + 0.3 · 0 = 0.7. | Compare certainty with truth.

=== n-pool
i Is there a cat in the picture? You do not have to say at which pixel. "Yes, somewhere top left" is enough.
s Where do you need the place? | Not here: pool. | Too many channels: 1 x 1. | At the end: mean over all.
w pool = sum up an area | channel = one of the layers of numbers | bottleneck = narrow in the middle
u Image networks on phones.
m One sentence per chapter. | By hand: 2, 4, 6, 8 → largest 8, mean 5. | Count the weights before and after.

=== n-gclip
i For three days everything goes well. Then one crazy row, and the loss is NaN. A lead would have saved you.
s backward for each portion. | After N of them: clip. | Step. | Set slopes to zero.
w norm = the length | accumulate = collect | effective batch = rows per step
u Transformers, recurrent networks, small cards.
m The dog on the lead. | By hand: length 4, limit 1 → times 0.25. | Draw the length of the slope over time.

=== n-ckpt
i Hour 47 of 48. Power cut. Whoever has saved makes a cup of tea now. The others make a face.
s Everything in one dict. | Save regularly. | Mark the best. | Try loading once, before you need it.
w checkpoint = a saved state | resume = go on | state dict = all numbers by name
u Each training longer than a coffee.
m The saved game. | By hand: crash after 5 h, saved each hour → at most 1 h lost. | A backup you never tested is only a hope.

=== n-lstmhand
i "The keys, which I put on the table yesterday, next to the bread, ... are gone." Until "are" you must remember: keys, more than one.
s Forget? | Write in? | Say? | Next word.
w cell state = the notebook | gate = a door between 0 and 1 | hidden state = what is said now
u Speech, sensors, time series.
m Cross out, write in, read aloud. | By hand: 0.5 · 4 + 1 · 3 = 5. | Compare with a transformer only if you have much data.

=== n-focal
i 99 photos show an empty street, one shows a child running. The network must not learn "always empty".
s Look at the share of the classes. | Weights or drawing. | Not enough: focal. | Judge by finding the rare ones.
w hard example = not yet understood | gamma = how strongly easy ones fade | alpha = weight of the class
u Objects, defects, fraud.
m Ask the quiet ones. | By hand: 0.5 with gamma 2 → factor 0.25. | Look at the most difficult ones: are the labels right?

=== n-temp
i The same answer: "Paris!!!" or "Paris, I think." One number decides which of the two you hear.
s Take the points, not the shares. | Try T on validation data. | Smallest log loss. | Claims and truth now equal?
w logits = points before the softmax | temperature = how loud | calibrate = make honest
u Classifiers, language models, distillation.
m Shout or whisper. | By hand: 4 and 2 at T = 2 → 2 and 1. | One number, a minute of work.

=== n-shapes
i "mat1 and mat2 shapes cannot be multiplied (32x512 and 256x10)". That is not a riddle. It says exactly what is wrong.
s Read the two shapes in the error. | Go back: where does each come from? | Write shapes behind the lines. | assert at the borders.
w axis = a direction | broadcast = stretch silently | einops = moving axes by name
u Each day with networks.
m Label the boxes. | By hand: (2, 3) @ (3, 4) → (2, 4). | Try with odd sizes.

=== n-curves
i Eight hours of training. You could wait until it is over. Or you look after ten minutes, and see that it will be nothing.
s Draw both. | Where is the lowest point? | Gap or no gap? | Change one thing.
w plateau = nothing moves | gap = the distance of both lines | diagnosis = what is wrong
u Each training.
m The temperature chart. | By hand: 0.9, 0.8, 0.85, 0.95 → stop at 2. | Look early, not only at the end.

=== n-iou
i "Is my box right?" It is three pixels to the left. Right enough? You need a number for "right enough".
s Shared area. | Both together minus shared. | Divide. | Sort by certainty, remove doubles.
w IoU = shared by whole | NMS = only the best of each heap | mAP = the usual score for finding objects
u Cars, shops, medicine.
m One dog, five fingers. | By hand: 25 shared of 75 → 0.33. | Look at pictures, not only at the mAP.

=== n-dice
i "There is a crack in the wall." Good. "Where exactly, and how long?" For that you need a pen, not a box.
s Draw masks. | Network with bridges. | Dice + cross-entropy. | Look at the worst pictures.
w mask = a yes or no for each pixel | encoder = down | decoder = up
u Medicine, satellites, factory.
m Far, then close. | By hand: shared 30, areas 40 and 60 → 0.6. | Small objects need the fine layers.

=== n-triplet
i Your phone does not know who you are. It only knows: this face lies very close to the one from the first day.
s Draw three. | Work out two distances. | Not enough margin? Pull and push. | Look for hard ones.
w anchor = the starting picture | positive = the same one | negative = another one
u Faces, products, signatures, search.
m Same eyes. | By hand: 0.5² - 1² + 1 = 0.25 > 0 → learn. | Test with people from outside the training.

=== n-distillh
i The large network needs three graphics cards. The doorbell camera has none. It needs a pupil.
s Teacher ready. | Let him answer many pictures. | Pupil copies the shares. | Compare size, speed, score.
w soft target = the whole opinion | student = the small one | temperature = makes the opinion softer
u Phones, search, cheap answers.
m "Nearly, a bit too much salt." | By hand: 0.7 / 0.3 instead of 1 / 0. | Unlabelled data is gold here.

=== n-fixmatch
i 40 labelled photos, 100,000 without a label. Hiring people costs a month. Or the network goes on learning by itself, carefully.
s Train on the few labels. | Easy version: how sure? | Above the limit: label for the hard version. | Both losses together.
w pseudo label = given by the network itself | threshold = how sure it must be | consistency = the same answer for both
u Medicine, sound, pictures.
m Ten sentences, a thousand films. | By hand: 0.97 > 0.95 → used, 0.9 → not. | First try fine-tuning a ready-made network.

=== n-mae
i A page with coffee stains. You still read it, because you know the language. That is how a network learns to see.
s Cut into squares. | Hide most of them. | Paint in. | Keep the encoder, new head.
w patch = a small square | mask = what is hidden | self-supervised = the data is its own label
u Medicine, satellites, everything with many pictures and few labels.
m The coffee stain. | By hand: 196 squares, 75% hidden → it sees 49. | Take a ready-made DINO first.

=== n-ema
i You weigh yourself every day. It jumps by a kilo. The mean of two weeks tells you the truth.
s Make a copy. | After each step: a bit of new. | Judge the copy. | Save both.
w decay = how slowly it follows | soup = a mean of several networks | snapshot = one moment
u Diffusion, detection, self-teaching.
m The owner's way. | By hand: copy 1, new 2, decay 0.9 → 1.1. | Costs memory, no time.

=== n-tta
i You did not understand the word on the phone. "Pardon? Again, please?" The second time it is clear.
s Choose harmless changes. | Answer for each. | Mean. | Better? And worth the time?
w TTA = changes at the time of use | disagreement = different answers | harmless = the label stays
u Medicine, satellites, competitions.
m Hold it to the light. | By hand: 0.4, 0.6, 0.8 → 0.6. | Disagreement goes to a person.

=== n-fp16
i Your suitcase is too full. You could take fewer things. Or fold them better.
s autocast around the forward pass. | bf16 if the card can. | fp16: with a GradScaler. | Compare the loss with 32 bit.
w overflow = too large | underflow = too small | autocast = chooses the type itself
u Each training on a GPU.
m Shorthand. | By hand: 1 billion weights: 4 GB or 2 GB. | NaN after switching? Think of overflow.

=== n-ctc
i Ten seconds of speech and the text below. Nobody has marked when the "e" begins. And nobody wants to.
s A letter or "nothing" for each moment. | Merge equal ones. | Remove "nothing". | Training: add up all ways.
w blank = says nothing | alignment = what belongs where | greedy = the best at each moment
u Speech, handwriting, number plates.
m Hellooo. | By hand: "-a-b-" → ab. | Double letter? Blank between.

=== n-tcn
i To know what comes next in a song, you need the last note, the last bar and the refrain. Not every single note in between.
s Filter looks back only. | Double the gaps. | Work out how far it sees. | Test with a spike.
w causal = only the past | dilation = the gap | receptive field = how far back
u Sound, sensors, sales.
m Near exactly, far roughly. | By hand: 3 layers → 1 + 1 + 2 + 4 = 8. | Longer than your season? Good.

=== n-mdn
i "Where will the pedestrian go?" Left round the car or right round it. Surely not through it.
s Look at the errors: two heaps? | Shares, middles, spreads as outputs. | Log-likelihood as loss. | Draw from it instead of the mean.
w mode = a hill | mixture = several hills with shares | multimodal = with more than one hill
u Movements, robots, prices.
m Not into the tree. | By hand: 0.5 · 2 + 0.5 · (-2) = 0. | The mean is an answer that nobody gave.

=== n-deepsets
i Eleven players on the pitch. The list may begin with the goalkeeper or end with him. It is the same team.
s Is it a set or a row? | Same small network for each. | Add up or take the largest. | Test: shuffle, same answer?
w invariant = stays the same | pooling = putting together | set = without order
u Baskets, molecules, 3D points, teams.
m Milk or bread first. | By hand: f(1) + f(2) = f(2) + f(1). | Shuffle as a test.

=== n-video
i Is he opening the door or closing it? One photo does not tell you. Two do.
s Is one picture enough? | Choose 8 to 32. | Ready-made video network. | Shuffle test.
w clip = a short piece | frame = one picture | temporal = in time
u Sport, safety, films, robots.
m The flip book. | By hand: position 3, 5, 7 → 2 per picture to the right. | Always compare with "one picture only".

=== n-audionet
i A window breaks. A baby cries. A machine squeaks as it did not yesterday. You hear it at once. A network has to see it.
s Same sampling rate. | Spectrogram, logarithm. | Ready-made network, new head. | Cover strips.
w mel = steps as the ear hears them | hop = the shift between windows | log = quiet things get visible
u Machines, birds, safety, speech.
m Sheet music. | By hand: 1 s, window every 10 ms → 100 columns. | Listen to the wrong ones.

=== n-domain
i Trained in the sunny car park, used in the snow. Everything is white, and the network sees polar bears.
s How much worse is it? | Practise with changes. | Adjust the statistics. | Label a few hundred.
w source = where the labels are | target = where it is used | shift = the difference
u Hospitals, cars, factories.
m Reading in Greece. | By hand: old mean 5, new mean 8 → subtract 3. | Collect labels from day one.

=== n-dqn
i Nobody told the network that the bat should go under the ball. It got a point or it did not. After a thousand balls it is always there.
s Play, sometimes at random. | Store scenes. | Draw 32, correct. | Now and then renew the frozen copy.
w replay = play old scenes again | target network = the frozen copy | epsilon = share of random moves
u Games, simple control.
m Old scenes in the evening. | By hand: 0 + 0.95 · 0.8 = 0.76. | First a tiny world, then a large one.

=== n-ppo
i You tell the same joke at two parties. Once loud laughter, once silence. Next time you tell it a bit more often, or a bit less.
s Play and write down. | Result minus expectation. | Shift the chances, with a limit. | Throw away the old scenes, again.
w policy = chances of the moves | advantage = better than expected | clip = a limit for the change
u Robots, games, language models.
m Do not change overnight. | By hand: chance 0.2 → 0.3: ratio 1.5, cut to 1.2. | The reward decides everything. Test it by hand.

=== n-flows
i "How unusual is this heartbeat?" A model that can only draw heartbeats does not know. This one does.
s Bell. | Half stays, half is moved. | Swap. | Chance = bell chance minus the stretching.
w invertible = can be undone | coupling = half steers half | likelihood = chance of the data
u Physics, outliers, sound.
m Clay with a memory. | By hand: x = 2z + 1, x = 5 → z = 2. | Need chances? Flow. Need pictures? Diffusion.

=== n-ode
i Blood test on Monday, Tuesday, and then three weeks later. For a normal network these are steps 1, 2, 3. For life they are not.
s Network gives the change. | Solver runs along it. | Compare with the data at their times. | Slope back through it.
w ODE = an equation for change | solver = runs along step by step | stiff = needs very small steps
u Medicine, physics, making pictures.
m The leaf in the river. | By hand: x = 1, change 2, step 0.1 → 1.2. | Try the simple residual network first.

=== n-pinn
i Four photos of a flying ball. You draw the rest with your eyes shut. You did not learn that from photos. You know the world.
s Network for the curve. | Error at the points. | Error in the law, at many places. | Add both, watch the balance.
w collocation = places where the law is checked | inverse problem = find the unknown constant | residual = what is missing in the law
u Flow, heat, medicine, machines.
m Balls do not stop in the air. | By hand: y'' = -9 instead of -9.81 → 0.81² = 0.66. | Which law do you know for sure?

=== n-nerf
i Forty photos of your kitchen. Then you fly through it on the screen, to places where nobody ever stood.
s Photos with camera places. | Points along each ray. | Colour and thickness, add up. | Compare with the photo.
w radiance field = colour at every place | ray = a line of sight | splat = a small soft cloud
u Maps, films, flats, museums.
m Fog of coloured drops. | By hand: 0.6 stopped in front, then 0.5 of the rest → 0.2. | Good photos matter more than the method.

=== n-equiv
i You tip your head to the side. The world does not change. Your brain turns it back without asking you.
s Which changes do not matter? | Use things that stay the same: distances. | Or layers that turn along. | Test: turn, compare.
w symmetry = a change that does not matter | invariant = stays | equivariant = goes along
u Molecules, physics, 3D, robots.
m The cup with its handle. | By hand: (3, 4) turned: length still 5. | The turning test takes a minute.

=== n-lottery
i You buy the large toolbox and use six tools. Next time you buy six tools. But which ones? You had to buy the large box to know.
s Train. | Remove the smallest 20%. | Back to the start values. | Repeat.
w sparse = with many zeros | magnitude = the size | rewind = go back
u Understanding, small devices.
m The winning ticket. | By hand: five times minus 20%: 0.8⁵ = 33% left. | Compare with random removal.

=== n-grok
i For weeks the child says "goed" and "wented". Then, overnight, the rule is there.
s Small exact task. | Half of it for training. | Weight decay. | Draw the steps on a log axis.
w grok = understand completely | phase = a stretch with its own behaviour | circuit = a small machine inside the network
u Research on understanding.
m From rattling off to understanding. | By hand: 9 + 7 on a clock of 13 = 3. | Do not confuse patience with hope.

=== n-muon
i Ten years of Adam. Every year ten new ones that were "twice as fast". Nearly all are forgotten. This one has stayed for now.
s Slope with momentum. | Straighten the table. | Step. | Rest with AdamW, compare fairly.
w singular value = strength of a direction | orthogonal = all directions equal | preconditioner = repairs the slope first
u Training large networks.
m Turn down the loud voice group. | By hand: strengths 10 and 1 → 1 and 1. | Two tuned runs, then believe it.

=== n-mup
i One training costs a million. You may do it once. So you tune on the small brother, and must know what carries over.
s Scale start and rates by width. | Check: same change for each width? | Search on the small one. | Carry over.
w width = neurons per layer | transfer = carry over | parametrization = which numbers scale how
u Large language models.
m Salt does not go times a hundred. | By hand: width times 4: usual start 1/2, muP 1/4. | First the small test, then the bill.

=== n-sam
i Two chairs. One stands on a needle's point, perfectly balanced. The other just stands there. Where do you sit down?
s Slope here. | A small step uphill. | Slope there. | Step from the old place with the new slope.
w sharp = a small step makes a big difference | flat = it hardly matters | landscape = the loss over the weights
u Image networks, transformers with little data.
m Do not camp in the ditch. | By hand: loss 0 and beside it 1.3, or 0.1 and beside it 0.13. Take the second. | Weight averaging gives you part of it for free.

=== n-score
i How does a computer paint a cat out of nothing? It takes a snowstorm and asks a hundred times: "If this were a cat, what would be less wrong?"
s Noise at all strengths. | Network removes it. | Start with pure noise. | Many small steps to the clean one.
w score = the arrow to more data | denoise = take noise away | schedule = the order of the noise strengths
u Pictures, sound, molecules.
m Out of the fog. | By hand: noisy 3, clean guess 1, noise 2 → arrow (1 - 3) / 4 = -0.5. | Understand it in 2D, pictures are the same.

=== n-flowmatch
i From A to B. You can walk back through the whole fog, or ask for the straight road. New picture models ask for the road.
s Draw noise and picture. | Point in between. | Learn the direction. | To make: start in the noise and run along.
w velocity = direction and speed | rectify = make straight | coupling = which noise goes with which picture
u Pictures, video, robots, molecules.
m The satnav in the desert. | By hand: z = 2, x = 6, t = 0.5 → point 4, direction 4. | Twenty lines, and it works in 2D.

=== n-cfg
i You order "a small, blue house by the sea". You get a sea. Lovely. But where is the house? Turn up the knob.
s Guess without text. | Guess with text. | Add the difference several times. | Look for the best strength.
w guidance = pulling towards the text | unconditional = without text | scale = how strongly
u Making pictures, sound, video.
m "A DOG!" | By hand: a = 2, b = 3, strength 4 → 6. | Less is often more beautiful.

=== n-vq
i Describe a photo on the phone, but only with words from a small dictionary. "Sky, sky, roof, window." The other one paints it.
s Squeeze the picture. | Nearest entry. | Store the numbers. | Decoder makes a picture again.
w codebook = the dictionary | token = the number of an entry | latent = in the small space
u Picture and sound models, compression.
m Grandmother in Lego. | By hand: 1024 entries = 10 bits per part. | First look how well the squeezing works, then build on it.

=== n-fewstep
i A picture in five seconds is nice. A picture while you are still typing is something else altogether.
s Good teacher. | Pairs or ways from him. | Pupil jumps. | Compare variety as well.
w distil = teach the small one | NFE = number of network calls | consistent = always the same end
u Live pictures, video, robots.
m Tying shoes. | By hand: 50 steps · 40 ms = 2 s, 2 steps = 80 ms. | What is lost? Look at 500 pictures.

=== n-energy
i You hear three notes and the whole song is there. Your memory did not search. It fell into the right hollow.
s Energy for each state. | Data down, own inventions up. | Roll downhill with a bit of shaking. | Compare energies.
w energy = how badly it fits | attractor = a hollow that catches | partition function = the sum over everything
u Ideas behind diffusion, memory, physics.
m The marble finds its hollow. | By hand: energies 1 and 3 → e² = 7 times more likely. | Score and energy: the arrow is the slope of the energy.

=== n-hyper
i Two hundred people, eight rows each. One model for all fits nobody. One for each has too little data. The answer lies in between.
s Shared base. | Small numbers for each case. | From them the corrections. | Learn everything together.
w adapter = a small correction | condition = for whom, in which style | rank = number of kinds of differences
u Personal models, styles, robots.
m Sleeves longer. | By hand: base (1, 1) + 2 · (0, 0.5) → (1, 2). | How many ways do your cases differ in?

=== n-jepa
i You put a glass on the edge of the table and you wince. It has not fallen yet. But in your head it has.
s See, make it small. | Guess the next small state for an action. | Prevent the collapse. | Try many ways, take the best.
w world model = guesses what happens next | latent = in the small space | collapse = everything the same
u Robots, cars, games, video.
m Car from the left, fast. | By hand: state 2, action +1 → 3, goal 5: go on. | What of the picture can be foreseen at all?

=== ex-whydeep
i A child learns "nose" once, not once for each uncle.
w depth = number of layers | compose = build from parts
u Deciding how large a network should be, and understanding photos of what layers have learned.
m Letters | 26 letters, 5 places: 11.9 million words. | Reuse beats repetition.

=== ex-dead
i 512 neurons, 300 of them asleep. You pay for all.
w dead = always zero | leaky = lets a little through
u Networks that stop learning early, and choosing an activation.
m The lamp | Input -3, leaky 0.1: -0.3. | Count the sleepers.

=== ex-onebatch
i Three days of training, and it guesses. In minute two you could have known.
w by heart = overfitting on purpose | sanity check = does the simplest thing work?
u Every new network, before the first long training.
m Around the block | 10 classes: error at the start? About ln 10 = 2.3. | Small first.

=== ex-startloss
i One number in the first second, and you know whether the engine is running.
w ln = the natural logarithm | initial = at the very start
u The first minute of every training.
m The pupil | 50,000 tokens: about 10.8. | ln of the number of classes.

=== ex-lrfind
i Too small: you wait till Christmas. Too large: nan.
w diverge = run away | range = from smallest to largest try
u New data or a new network for which nobody has written down good values.
m Milk | Explodes at 0.1: start with 0.01. | Just before the edge.

=== ex-warmup
i At step 1 the network knows nothing, and you let it take a giant leap?
w schedule = plan for the step size | cosine = the soft shape of the fall
u Language models, large image networks, and fine-tuning.
m The plane | 10,000 steps, 2 percent warm-up: 200. | Slow, fast, slow.

=== ex-gradaccum
i The card holds 8 pictures. The paper used 256.
w accumulate = add up | effective = what it acts like
u Fine-tuning a language model on a single card.
m Four trips | 256 with 8 at a time: 32 parts. | Add, divide, step.

=== ex-checkpointing
i "Out of memory" by 2 GB. One switch, and it runs.
w activation = result of a layer | recompute = calculate again
u Fine-tuning large models on a card with little memory.
m Every tenth | 100 layers, keep 10: 10 percent, plus one stretch. | Forget, and calculate again.

=== ex-mixedprec
i One line, and training takes half the time. If it says nan, read on.
w underflow = too small, becomes 0 | range = from smallest to largest number
u Training on modern cards. In PyTorch it is one line: torch.autocast.
m Short form | 1e-8 in fp16: 0. | Short to calculate, long to keep.

=== ex-initwhy
i Nothing has been learned yet, and it is already lost.
w explode = grow without end | vanish = fade to nothing
u Building your own layers. The usual layers of PyTorch already choose a sensible start.
m The row | 400 inputs: 0.05. | One by root of inputs.

=== ex-clip
i One strange example, one giant step, and a week of training is gone.
w norm = length | clip = cut down to a limit
u Language models, recurrent networks and reinforcement learning.
m The dog | Length 2, limit 5: unchanged. | Keep direction, cut length.

=== ex-batchnormtest
i In the test 94, in the app 71. One missing line.
w eval = mode for use | running mean = the average collected in training
u Every place where a network is tested or used.
m Rehearsal | Batch of 1 with batch norm in train mode: chaos. | Before use: eval.

=== ex-labelshift
i The best model of all times. It simply repeats what you say.
w shift = move by places | align = lay correctly side by side
u Training or fine-tuning a language model, and forecasting time series.
m Rulers | Length 100: usable pairs 99. | Print one, read it.

=== ex-paddingmask
i The model becomes very good at predicting nothing.
w pad = fill up | mask = what counts
u All networks that read text, sound or time series of different length.
m The cinema | Lengths 3, 5, 10 in one batch: blanks? 7 + 5 = 12. | Fill, but do not count.

=== ex-embedlookup
i How do you explain "cat" to somebody who can only calculate?
w lookup = take the row | one-hot = a single 1 among zeros
u The first layer of every language model, and categories in networks for tables.
m Coat check | Words 3 and 7: rows 3 and 7. | Number in, row out.

=== ex-convcost
i Three small windows, one behind the other, show the whole garden.
w stride = step width | receptive field = what a point sees
u Reading and building networks for photos.
m Steps | Four 3 x 3: 9 points. | Small and many.

=== ex-depthwise
i The phone has no fan. Every multiplication warms your hand.
w depthwise = each channel for itself | pointwise = 1 x 1 across channels
u Networks on phones, cameras and other small devices.
m Salad | 32 to 32: 9,216 against 1,312. | Wash, then mix.

=== ex-skipwhy
i 56 layers were worse than 20, also in training. Then came one plus sign.
w residual = the change | identity = passing through unchanged
u ResNet, language models, and any network with more than about ten layers.
m Red ink | x = 5, layer says 0.2: 5.2. | Input plus change.

=== ex-normwhere
i One bracket in another place, and training of 100 layers works.
w RMS = root of the mean square | pre = before
u Reading the code of language models, and building your own transformer.
m Toll | (3, 4): RMS = root of 12.5 = 3.5. | Keep the motorway free.

=== ex-attncount
i Everybody can say "attention". Now write down the shapes.
w head = one separate view | key = what a token offers
u Reading the code of transformers, finding wrong shapes, and interviews.
m Eight readers | 10 tokens: table of 10 x 10 per head. | Shapes first.

=== ex-posenc
i Shuffle all words of this sentence. For pure attention nothing has changed.
w position = the place in the row | rotate = turn
u Understanding language models, and why they get weaker beyond their trained length.
m Clock hands | Places 3 and 8 or 103 and 108: the same distance. | Turn by place.

=== ex-flashneed
i The calculator is quick. The way to the memory is not.
w bandwidth = how much per second | block = a part that fits
u Training and using language models with long texts.
m The fridge | Tokens doubled: table 4 times as large. | Same sum, shorter ways.

=== ex-datathroughput
i 8,000 dollars, and it is bored.
w bottleneck = the slowest place | worker = a helper that loads
u Training with photos, sound or large files.
m The tractor | Card needs 500 per s, helper makes 80: 7 helpers. | Feed first.

=== ex-emaweights
i The last step is always a little drunk. The average is sober.
w EMA = moving average that forgets slowly | live = the weights that are being trained
u Image generators, learning without labels, and the last bit of quality in many trainings.
m Long exposure | 0.9: about 10 steps. | Keep a calm twin.

=== ex-dropoutscale
i In training half, in use all. How does it fit together?
w expectation = the average over many throws | silent = set to 0
u Networks with little data that learn by heart.
m The choir | Off 0.5, value 3: 6 or 0. | Off, and louder.

=== ex-confmat-train
i Two lines tell you more than fifty settings.
w epoch = once through all data | gap = the distance between both lines
u Every training. Tools such as TensorBoard and Weights & Biases draw these curves for you.
m The pupil | Both at 60 and flat: too small or step size wrong. | Two curves, always.

=== ex-seqpack
i Half of your electricity bill is for empty places.
w pack = several in one row | wall = a mask between texts
u Fine-tuning language models with many short examples.
m Tetris | 600, 400, 24 in 1,024: full. | Fill the row.

=== ex-fpn
i A car in front, a person far behind. One view is not enough.
w scale = size of things | merge = put views together
u Finding people, cars, cells and small faults in photos.
m Two maps | A 20-point person after shrinking by 32: less than 1 point. | What from above, where from below.

=== ex-anchorless
i 100,000 boxes for a photo with two dogs. There must be another way.
w anchor = a prepared box | query = a question to the picture
u Finding things in photos and videos, and choosing a detector.
m Arms | Centre (50, 40), distances 10, 20, 5, 15: box from (40, 20) to (55, 55). | Middle and arms.

=== ex-gradcheck
i You wrote the derivative yourself. It looks good. Does it hold?
w numerical = by trying | analytic = by formula
u Your own layers and error functions, and understanding what a slope is.
m The lever | x squared at 3: (9.0601 - 8.9401) / 0.02 = 6. | Push and compare.

=== ex-tokenloss
i The team celebrates 0.03. Outsiders do not understand why.
w exp = the opposite of ln | step = one token
u Reading training curves of language models and comparing versions of the same model.
m Marathon | 0.05 less, 40 words: 7 times. | Small per step, large per text.

=== ex-synthdata
i Nobody wants to photograph 5,000 traffic accidents.
w simulator = a computer world | randomise = change by chance
u Robots, factories, rare faults, traffic at night, and data that must stay private.
m The simulator | 10 lights x 20 backgrounds x 50 angles: 10,000. | Wild practice, real finish.

=== ex-hyperorder
i 40 runs, 9 knobs, no notes. And now?
w knob = a setting | crumb = a tiny gain
u Every training with limited time.
m The guitar | One evening, 12 runs: how many for the step size? 5. | Large knobs first.

=== ex-ensembledl
i One network says "cat, 99 percent". The other says "dog, 99 percent".
w snapshot = a saved state | disagree = give different answers
u Medicine, competitions, and every place where the model should know its doubts.
m Doctors | 0.9, 0.8, 0.1: mean 0.6, but look at the spread. | Average answers, not weights.

=== ex-interpretprobe
i It answers well. But does it know, or does it guess cleverly?
w probe = a small test model | representation = the inner numbers
u Understanding language models, and finding out which layer knows what.
m The glass | Probe on layer 6: 92, on random labels 55 of 50: fine. | Freeze, look, compare.

=== ex-lossweights
i It learns the distance perfectly and has forgotten what a car is.
w multi-task = several jobs at once | weight = how loud a loss is
u Networks with several tasks, and errors made of several parts.
m The flute | 200 and 4: weights 1 and 50. | Equal loudness first.

=== ex-hardneg
i 100,000 examples, 98,000 of them boring.
w negative = an example that does not belong | mining = searching for good ones
u Face recognition, search by meaning, and training embedding models.
m Chess | Margin 0.2, right 0.8, wrong 0.5: loss 0. | Seek the lynx.

=== ex-lookahead
i The network must choose a word. A half word does not exist.
w straight-through = pass the slope as if nothing had happened | soft = shares instead of a choice
u Networks that must choose: words, tools, or rounded weights.
m Dimmer | 0.51 and 0.49: argmax 1, 0. | Hard forward, soft back.

=== ex-coldnumbers
i In the paper 88, at your desk 31. Look at the first line of preprocessing.
w standardise = subtract the mean, divide by the spread | preprocess = what happens before
u Using any pretrained network for pictures or sound.
m Nurse | 128 to the range -1 to 1: about 0. | Same units as in training.

=== ex-inferbatch
i One request 11 ms. A thousand requests: 11 seconds, or a quarter of one?
w throughput = answers per second | tray = a group
u Services with many users. Tools such as vLLM do the collecting for you.
m The oven | Group 32 in 40 ms: 800 per second. | Collect a little, then go.

=== ex-onnx
i The app is written in Swift. Your model in Python. Now what?
w runtime = the program that plays the plan | dynamic = may change its size
u Phones, browsers, cars, and services written in C++ or Java.
m Sheet music | Difference 0.3 at a chance: fine? No. | Export, compare, go.

=== ex-rnntoday
i The watch has 256 KB of memory and must notice each heartbeat.
w stream = values without an end | state = the running note
u Watches, hearing aids, machines with little memory, and live signals.
m The thread | 100 per second for a day: values 8.6 million, note still 64. | Small note, endless stream.

=== ex-tinytrain
i Five kinds of leaves, sixty photos each, one evening.
w freeze = do not change | head = the last layer
u Your own photo or text tasks with a pretrained model.
m New kitchen | 5 classes, 2,048 inputs: 10,245 weights. | Head first.

=== ex-moe
i A trillion weights, and yet it answers quickly. How?
w router = decides who works | sparse = only a part is active
u Many large language models. When you read "600 billion weights, 38 active", this is meant.
m Hospital | 600 billion weights, 1 of 16 active: about 38 billion per token. | Large knowledge, small work.

=== ex-distill2
i The large model is right, and too slow for the watch.
w teacher = the large model | pupil = the small one
u Small models for phones, and cheap copies of a large model for one single task.
m The teacher | Temperature 1 to 4: 0.9 and 0.09 come closer together. | Learn the almost.

=== ex-prune2
i Half of the weights are nearly zero. Why carry them along?
w sparse = with many zeros | structured = in whole blocks
u Making networks smaller for phones and saving costs in use.
m The hedge | 512 channels, keep 256 in and out: a quarter of the work. | Branches, not leaves.

=== ex-quantaware
i 32 bits in the lab, 4 bits in the hearing aid.
w PTQ = rounding after training | QAT = rounding during training
u Models on small chips, and very small versions of large models.
m Microphone | 0.37 with step 0.125: 3 steps, 0.375. | Round first, practise if needed.

=== ex-ddp
i A week with one card. A day with eight, if they do not talk too much.
w all-reduce = all get the average | sync = bring into line
u Training on several cards, if the model fits onto one of them.
m Cooks | 8 cards with 32: effective batch 256. | Same model, other data.

=== ex-fsdp
i 70 billion weights need 280 GB in 32 bits. Your card has 80.
w shard = a piece | fetch = get for a moment
u Training models that are too large for one card.
m Songbook | Adam needs weights, slopes and two more: 4 times. 7 billion x 4 bytes x 4 = 112 GB. | Hold a part, borrow the rest.

=== ex-lossnan
i 2.31, 2.28, 2.25, nan, nan, nan.
w nan = not a number | finite = a normal number
u Every training that suddenly breaks.
m The fuse | log(p + 0.000001) instead of log(p). | When, where, why.

=== nx-robot
i Everybody can pick up an egg. For a robot it is one of the hardest things there are.
w actuator = a motor or muscle | control = keep correcting
u Robot arms, drones, heating, and cars that keep their speed.
m The broom | Distance 1, push 6. Speed 1, brake 4. Together 2. | Measure, compare, push.

=== nx-slam
i A vacuum cleaner drives through your home for the first time. After ten minutes it has a map.
w odometry = working out the place from the movement | landmark = something one recognises
u Vacuum robots, self-driving cars, drones, and glasses for augmented reality.
m The hand on the wall | After 40 steps 2 metres off, with a landmark a few centimetres. | Count, see, correct.

=== nx-imitate
i Nobody programs any more how to fold a towel. One shows it.
w demonstration = showing how | VLA = sees, reads, acts
u Robots in kitchens, factories and warehouses, and driving.
m The kitchen | 200 times shown, 1,000 times corrected: the second counts more. | Show, let it try, correct.

=== nx-simreal
i One hour outside is 10,000 hours inside. But inside there is no dust.
w sim-to-real gap = what is different outside | randomise = vary by chance
u Robots, drones, self-driving cars, and training with drawn pictures.
m The driving school | Weights from 0.6 to 2.0: 1.4 lies in the middle. | Many odd worlds beat one perfect one.

=== nx-paper
i Every day several hundred new papers appear about machine learning. You may skip almost all of them.
w baseline = what it is compared with | ablation = leave one part out and see what happens
u Research, choosing methods for a project, and talking about new models in an interview.
m The house | 20 papers a week: 15 in round one, 4 in round two, 1 in round three. | Look, understand, rebuild.

=== nx-reproduce
i One paper rebuilt teaches more than fifty read. And you can show it.
w seed = the starting point of chance | reproduce = get the same result
u The best project for a portfolio, and a way to truly understand a method.
m The kitchen | Paper 84.0, mine 82.1: missing was the warm-up. | Simple first, then new, then compare.

=== nx-ringattn
i A million words, and every word wants to look at every other.
w sequence = the row of words | parallel = at the same time
u Models that read whole books, long videos or large collections of code.
m The circle | 4 pupils, 4 pages: after 4 rounds everybody has read everything. | Share the memory, pass the notes.
`);
