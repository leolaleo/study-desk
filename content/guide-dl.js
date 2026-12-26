/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== perceptron
i Two light switches in a hallway: if you flip either one, the lamp changes. So the lamp is on when exactly one of them is up. This small everyday thing stopped research on neural networks for years, because one single neuron cannot learn it. Two layers can.
d On the left is one neuron. It can only draw one straight line. On the right are two layers. They put several lines together and can draw almost any shape.
s AND: the lamp is on only if both switches are up. One line can separate this. | OR: on if at least one is up. One line is enough again. | XOR: on if exactly one is up. Draw the four points on paper. No single line works. | Now use two helpers. One asks "at least one?", the other asks "both?". | At least one, but not both. That is XOR.
w neuron = adds up its inputs and decides | hidden layer = neurons between input and output | XOR = exactly one of two | weight = how important an input is
c The small learner gets AND and OR right, but not XOR. | Then XOR is built by hand from the two helpers «h1» and «h2». | The last part shows how more hidden units can follow a wavy line. The error gets smaller from 2 to 8 to 50.
u It explains why networks have layers at all.
m One line cannot separate a chessboard. | By hand: "at least one" minus "both": 0−0, 1−0, 1−0, 1−1 → 0, 1, 1, 0. | Too simple for the job? Another layer.

=== neuron
i Should you go to the party? A friend is going: important. It is raining: a little bad. You are tired: quite bad. You give each point a weight, add them up, and if the sum is high enough, you go. That is a neuron. It really is not more than that.
d The numbers come in on the left. Each is multiplied by its weight. All are added up. Then a small bend: everything below zero becomes zero. The result goes on to the next layer.
s Friend: 1 × 3 = 3. | Rain: 1 × -1 = -1. | Tired: 1 × -1.5 = -1.5. | Together 0.5. Above zero, so it passes on 0.5. | A layer is many such neurons side by side. A network is many layers in a row.
w weight = how important an input is | bias = a number added at the end, which moves the limit | activation = the bend after adding | ReLU = below zero becomes zero, the rest stays
c «W1 @ x + b1» does the multiplying and adding for four neurons at once. | «relu» sets negative results to zero. | «softmax» turns the last two numbers into chances that add up to 1. | At the end, all weights are counted: 26. Large networks have billions.
u The building block of every neural network, also of language models.
m Weigh, add, bend. | By hand: 2 × 3 + 1 × (−4) + 1 = 3 → stays 3. With −1 in front: below zero → 0. | Without the bend, a hundred layers are one.

=== losses-dl
i In a quiz show you do not only give an answer. You also bet points on it. Right with a high bet: great. Wrong with a high bet: a disaster. Neural networks for yes or no and for classes are punished in exactly this way.
d Find your task on the left. The row tells you what the last layer looks like and how to measure the pain. If these two do not fit together, the network does not learn properly.
s The network says: cat 95 percent. It is a cat. Pain 0.05, almost nothing. | It says: cat 60 percent. Right, but not sure. Pain 0.51. | It says: cat 10 percent, but it is a cat. Pain 2.3. | So being sure and wrong hurts the most. | One number to predict? Use the squared mistake. Yes or no? One output. Several classes? One output for each.
w logit = the raw score before it becomes a percent | cross-entropy = pain that is large when you are sure and wrong | focal loss = looks more at difficult examples | triplet = similar things near, different things far
c «ce» works directly with raw scores, so it does not break even with 800. | A network that knows nothing about 3 classes has a loss of 1.099. If yours starts much higher, something is wrong. | «focal» almost ignores easy examples. | «triplet» is 0 when the same person is near and another one is far away.
u At the start of every network you build.
m Sure and wrong hurts most. | By hand: said 0.5 → 0.69. Said 0.1 and it was true → 2.3. | First loss about ln(number of classes)? Good start.

=== tensors
i One number is a dot. A row of numbers is a list. Several rows are a table. Several tables on top of each other are a pile. A pile of piles is hard to imagine, but a computer does not mind. All of these are called tensors. It is only a big word for a box of numbers.
d Open the boxes from outside to inside. 32 pictures. Each has 3 colours. Each colour has 224 rows, and each row has 224 numbers.
s A black and white photo is a table of numbers: how bright is each point? | A colour photo needs three tables: red, green and blue. | You do not process one photo, but 32 at once. | So the shape is (32, 3, 224, 224). | Most errors in deep learning are about these shapes. Print them often.
w tensor = a box of numbers with any number of directions | shape = how long each direction is | device = where it lives, on the CPU or the graphics card | gradient = in which direction to change a number
c «torch.randn(32, 3, 224, 224)» makes a pile of pictures out of random numbers. | «flatten(1)» makes each picture one long row, but keeps the 32. | «requires_grad=True» tells PyTorch to take notes. After «backward()» you find the direction in «w.grad». | «.to(device)» moves things to the graphics card. Model and data must be in the same place.
u Every line of PyTorch.
m How many, how deep, how high, how wide. | By hand: (32, 3, 224, 224) flat → (32, 150528). | An error with shapes? Print, do not guess.

=== pytorch
i You learn to throw a ball into a basket. Throw. Look where it lands. Too short. Next time a bit more force. Throw again. You do not need a theory. You need this small circle, again and again. Training a network is the same circle, in five lines.
d Follow the circle. Forget the old notes, make a guess, measure the mistake, find out who is to blame, change a little. Then the next batch.
s Take 32 examples. | «zero_grad»: wipe the board clean. | «loss_fn(model(xb), yb)»: guess and measure how wrong it is. | «backward»: for each weight, find out how it added to the mistake. | «step»: move each weight a tiny bit in the better direction. Do this thousands of times.
w batch = a few examples at once | epoch = once through all the data | optimiser = the one who changes the weights | eval mode = the setting for testing
c «nn.Sequential» puts the layers in a row. | The five lines inside the inner loop are the circle. You will write them hundreds of times. | «model.eval()» and «torch.no_grad()» are for testing: no dropout, no notes. | At the end you save only the weights.
u Every training in PyTorch, from a tiny example to a language model.
m Wipe, guess, measure, blame, step. | By hand: 1,000 examples, batch 50 → these five lines run 20 times per epoch. | Test time? eval() and no_grad().

=== backprop
i A cake tastes too salty. The chef asks the last cook: "How much salt did you add?" He asks the one before him. In this way the blame travels backwards through the kitchen until everybody knows what to do better next time. Networks learn in exactly this way.
d On top, the numbers go forward and end in a mistake. Below, the blame goes back, layer by layer. Then every weight changes a little.
s A tiny network: 2 goes in, times 1, times 1.5, gives 3. It should be 10. | The mistake is large, the guess was too small. | How much would the second weight help? Work it out. | How much would the first one help? It works through the second, so multiply. | Raise both a little. The next guess is closer to 10.
w gradient = how the loss changes if you change this weight | chain rule = multiply the effects along the way | forward pass = from input to guess | vanishing gradient = the blame becomes so small that nothing is learned
c «d_yhat» is the first piece of blame. «d_w2» and «d_w1» follow by multiplying. | The check changes w1 by a tiny amount and measures what happens. The number is the same, so the maths is right. | The last line: after 20 layers with the old S curve, almost nothing of the signal is left. That is why ReLU became so popular.
u Inside every training. PyTorch does it for you with one word: backward.
m Who oversalted the soup? | By hand: 2 × 1 × 1.5 = 3, wanted 10. One more on the last weight adds 2. | Many factors below 1? The message dies on the way.

=== init
i Whisper a sentence to the first person in a long line. Each one whispers a bit more quietly than the last. After ten people nobody hears anything. If each one is a bit louder, the last one screams. The right volume at the start decides if a message gets through many layers.
d The middle line stays level: that is what you want. The upper one explodes and the lower one dies.
s Give all weights a random start value. | Too small: after 20 layers the signal is zero. | Too large: after 20 layers the numbers explode. | Just right: the size depends on how many inputs a neuron has. | Never start all weights the same, or all neurons learn the same thing.
w initialisation = the values at the start | Xavier = the right size for S-shaped bends | He = the right size for ReLU | symmetry = all neurons do the same, which is useless
c Signals go through 20 layers with four different start sizes. | With 0.01 the numbers become almost zero. With 1.0 they become gigantic. | With «He» they stay about the same through all layers. | The last line shows that equal weights get equal changes. They would stay twins forever.
u PyTorch does it for you, but you should know it when a deep network does not start to learn.
m Not a whisper, not a scream. | By hand: 0.5 twenty times → 0.000001. 2 twenty times → a million. | ReLU → He. All equal → never.

=== optimisers
i It is foggy and you want to get down into the valley. You feel with your foot where it goes down, and take a step. If the steps are too large, you jump from one side to the other. If they are too small, you are still walking at midnight.
d Three hikers. The first just takes steps. The second is like a heavy ball: it keeps its speed. The third also chooses the length of the step separately for each direction.
s Feel the slope under your feet. | Take a step downhill. | In a narrow valley you bounce between the walls. | Momentum remembers the last steps: the bouncing cancels out, the way forward adds up. | Adam also takes smaller steps where it is steep and larger ones where it is flat.
w learning rate = the length of the step | momentum = keep some of the last speed | Adam = momentum plus its own step length for each weight | weight decay = pull all weights slightly towards zero
c «grad» describes a valley that is steep in one direction and flat in the other. | Three ways are tested with 60 steps each. | Plain SGD needs a small step because of the steep direction, so it is slow in the flat one. | Momentum and Adam get further down.
u In every training. AdamW with a rate of 0.001 is a good start.
m A heavy ball rolls over small holes. | By hand: slope 4, rate 0.1 → step 0.4. With 0.9 of the last step 0.5 → 0.85. | AdamW, 0.001, go. Change it later.

=== lr-schedule
i You drive into a parking space. Out on the road you drive fast. Close to the space you slow down, and at the end you move centimetre by centimetre. Nobody parks at 80 km/h. Training needs large steps first and tiny ones at the end.
d The line rises for a short time, then it falls slowly in a gentle curve down to almost zero.
s Start with tiny steps for a short time. The network is still random and easily gets confused. This is the warm-up. | Then take full steps. | Slow down more and more. | At the end, tiny steps let it settle at the lowest point. | Is the batch larger? Then the steps can be larger too.
w schedule = a plan for the step length | warm-up = start slowly | cosine = a gentle way to slow down | gradient accumulation = add up several small batches before you take one step
c «rate» is the whole plan: up during 100 steps, then down. | Then three ways are compared in a noisy valley. | A constantly large step never comes to rest. A constantly small one takes too long. Large first and then small is best. | The last line: 4 small batches of 16 give exactly the same as one of 64.
u Every serious training. For language models it is standard.
m Fast on the road, slow in the parking space. | By hand: 0.001 at the top, half way 0.0005, at the end nearly 0. | Loss zigzags at the end? Slow down earlier.

=== dl-regularise
i A football team always wins because of one star. One day she is ill, and the team falls apart. A clever coach lets random players sit out in training. Then everybody has to learn everything. This trick is called dropout, and networks need it too.
d Both lines fall together at first. Then the lower one, on known data, keeps falling, but the other one rises again. At the dot you should stop. After that, the network is learning by heart.
s In each training step, switch off 30 percent of the neurons by chance. | No neuron can rely on another one. | In testing, all of them are there again. | Also watch the score on new data. | Has it not improved for two rounds? Stop, and take the best version.
w dropout = switch off random neurons in training | early stopping = stop when new data no longer gets better | patience = how many rounds you wait | batch norm = keeps the numbers inside at a good size
c «keep» decides by chance who may play. | «/ (1 - p)» makes the others a little louder, so that the average stays the same. | In testing nothing is switched off. | The second part stops at epoch 6 and keeps epoch 4, because 0.46 was the lowest value.
u Whenever a network is good on known data and worse on new data.
m Send random players to the bench. | By hand: 10 neurons, 30% out → 7 play, each a bit louder (÷ 0.7). | The new-data line turns up? Stop there.

=== cnn
i Hold a small window made of cardboard over a photo and move it from left to right, row by row. In each place ask the same question: "Is there an edge here?" At the end you have a map of all edges. A convolutional network does this with many windows at the same time.
d First it finds edges. From edges it makes corners. From corners eyes and wheels. In the end: a cat. Each layer builds on the one before.
s Take a small window of 3 × 3 numbers. | Put it on the top left of the picture. | Multiply, add up, write down one number. | Move one step to the right. Again. | The result is a new picture that is bright where the window found what it looks for.
w filter = the small window with its numbers | feature map = the new picture that it makes | stride = how far the window jumps | pooling = make the picture smaller
c The picture is dark on the left and bright on the right. | «edge» is a window that finds upright edges. | The result is high exactly where dark meets bright. | The last lines compare: the window needs 1,792 weights, a normal layer almost 10 million. So it learns with far less data.
u Photos, X-rays, quality control, and even sound.
m One small stamp, pressed everywhere. | By hand: 6 wide, stamp of 3 → 4 places. | 9 weights in place of 9 million. That is the point.

=== conv-arch
i A long corridor with fifty doors. A letter must go through all of them, and at each door a little of the text gets lost. Then somebody builds a second way: a tube next to the doors. The letter can now also go directly. This simple idea made very deep networks possible.
d From left to right you see a short history. Each step solved one problem. The most important one is ResNet with its shortcuts.
s Deeper networks should be better. | But with 50 layers they became worse, because the blame did not get back to the start. | Add a shortcut: the input goes around the layer and is added again. | Now each layer only has to learn a small improvement. | Suddenly more than 100 layers work.
w skip connection = a shortcut around a layer | residual = the small improvement a layer learns | depthwise = each colour or channel has its own window | receptive field = how much of the photo one number has seen
c Two small windows of 3 × 3 need fewer weights than one of 5 × 5 and see the same area. | «depth_test» measures what is left of the signal at the start. | Without shortcuts it nearly disappears with 50 layers. With shortcuts it survives. | The last line shows how much of the photo is seen after five layers.
u You rarely build these yourself. You choose one, and it helps to know why it looks like this.
m Leave a tube next to the stairs. | By hand: output = x + small change. If the change is 0, nothing is lost. | Which network? A trained ResNet, and get on with it.

=== transfer
i Someone who plays the piano learns the organ in a few months. Someone who has never touched an instrument needs years. Most of what you need is already there: notes, rhythm, fingers. With networks it is the same. Take one that can already see, and teach it only the new part.
d Two questions: how much data do you have, and how similar is it to normal photos? Follow the branches to see how much of the network you should change.
s Take a network that has seen a million photos. | Remove the last layer. It knows 1,000 things, but not your 5. | Put a new small layer there. | Train only this one for a few rounds. The rest stays frozen. | Then unfreeze everything and train a bit more, with very small steps.
w pretrained = already trained on other data | freeze = do not change these weights | head = the last layer, which gives the answer | fine-tuning = careful further training
c «create_model(..., pretrained=True, num_classes=5)» gets the trained network with a new end. | «requires_grad = False» freezes the rest. | In the second stage the old layers get a rate of 0.00001 and the new one 0.0001. | The last lines are easy to forget: prepare your photos exactly as the network knows them.
u Almost every photo or text project in real life. Hardly anyone starts from zero.
m Pianist learns organ. | By hand: 25 million weights frozen, 10,000 new → you train 0.04%. | Few pictures? Only the last layer.

=== augment
i You show a child a cat that looks to the left. The child will also know a cat that looks to the right. A network does not, unless you show it. So you turn the photo around, and you have a second photo for free. It costs nothing and often helps more than a cleverer model.
d One photo becomes five. For the network these are five new lessons. For you it is one line of code.
s Take a photo of a dog. | Mirror it. Still a dog. | Cut out a part, make it darker, blur it a bit. Still a dog. | Do this by chance in each round, so the network never sees exactly the same photo twice. | Be careful: a 6 turned upside down is a 9.
w augmentation = making new examples out of old ones | flip = mirror | crop = cut out a part | mixup = lay two photos on top of each other
c The test digits are moved by one pixel, as in real life. | A model that has only seen centred digits does worse. | A second one is trained with all nine small shifts, and it copes much better. | The last lines mix two digits. The right answer is also mixed.
u Photos, sound and text, especially when you have few examples.
m One photo, five lessons. | By hand: flip yes for a cat, no for the letter b. | Never change the test photos.

=== detection
i "There is a dog in the photo" is nice. For a car that drives itself it is not enough. It must know where the dog is, how large, and if there are two. So the network draws a box around everything it finds and writes a name on it.
d The network draws far too many boxes at first. The weak ones are deleted. If several boxes show the same dog, only the best one stays.
s The network gives four boxes, each with a score. | Take the best one, 0.9. Keep it. | Look at the others. Does one cover almost the same area? Then it is the same dog. Delete it. | Take the next best that is left. | At the end each thing has one box.
w bounding box = the rectangle around a thing | IoU = how much two boxes cover each other, from 0 to 1 | NMS = keep the best box, delete its doubles | confidence = how sure the network is
c «iou» divides the shared area by the whole area. | Boxes 1 and 3 cover box 0 almost completely. | «nms» keeps only 0 and 2. | Then it is checked against the truth: one of two boxes is right, and one of two things was found.
u Cars, shops, cameras, medical pictures, counting things.
m Best box stays, its shadows go. | By hand: two 10 × 10 boxes, shifted by 5: shared 50, all 150 → 0.33. | Under 0.5 overlap? Perhaps two things.

=== segmentation
i You colour in a picture. You do not draw a box around the tree. You follow every branch exactly up to the edge. Segmentation does this with a photo: each single point gets a colour for what it belongs to.
d The picture gets smaller, so the network understands what is there. Then it grows again, so it knows exactly where. At the end there is a map as large as the photo.
s Ask at each point: road, tree or sky? | To know what it is, you must see a large area. So make the picture small. | But then the exact edges are lost. | So make it large again, and use the fine details from the start. | The result is a coloured map.
w mask = the coloured map | Dice = how well two areas agree, from 0 to 1 | IoU = a similar, stricter number | U-Net = a network that shrinks, grows and passes on details
c The spot is small, only 3 percent of the picture. | "Nothing found" has 97 percent of the points right, but a Dice of 0. So do not use simple accuracy here. | The last lines make the picture small and large again. Some of the edge is lost. That is why the network passes on the fine details directly.
u Medical pictures, maps from the air, cars, and removing the background of a photo.
m Colouring in, not framing. | By hand: found 80, real 100, shared 60 → 2 × 60 / 180 = 0.67. | Tiny thing? Accuracy lies.

=== rnn
i You read this sentence word by word. When you reach the end, you still know how it began. A normal network cannot do this. It sees one thing and forgets it. An RNN has a small notebook. After each word it rewrites its notes and goes on.
d The words come one after another. The memory is passed on. But it fades: of the first word little is left at the end.
s Start with an empty notebook. | Read the first word. Write a note. | Read the second word. Mix the old note with the new word. | Go on until the end. | The problem: the notebook has only one page. After 30 words, the first one has almost been written over.
w RNN = a network with a memory that is passed on | hidden state = the notes | LSTM = an RNN that can decide what to keep and what to forget | sequence = things in an order
c «h» is the notebook. In each step it is mixed anew from «x» and the old «h». | The code changes the first of 30 steps and looks at the end. Almost nothing happens. | Then it changes the last step. The result is very different. | So this kind of network has a short memory.
u Sensors, small devices, and older systems for language. Today mostly attention is used.
m One page of notes, always rewritten. | By hand: half stays each time → after 10 words 0.1%. | Something far back matters? Attention.

=== seq2seq
i A translator at a conference listens to a whole sentence. She keeps the meaning in her head. Then she says it in the other language, word by word. Often it has more or fewer words. The first machines for translation worked in exactly this way.
d On the left, one part reads. In the middle there is the meaning. On the right, another part writes, one word after the other, until it says "end".
s Read the whole sentence and make it into numbers. | Write the first word. | Look at your first word and write the second. | Go on until "end" comes. | Do not always take the best word at once. Sometimes the second best leads to a better sentence.
w encoder = the part that reads | decoder = the part that writes | teacher forcing = in training, show the right last word | beam search = follow several beginnings at the same time
c «P» says which word can follow which, and how likely it is. | «greedy» always takes the best next word. It takes "the" and ends with a chance of 0.21. | «beam(2)» follows two ways. It finds "a cat" with 0.36, which is better. | The last line: 95 percent right for each word, but only 36 percent for a sentence of 20 words.
u Translation, summaries, speech to text. The idea lives on in language models.
m Listen to the end, then speak. | By hand: 0.6 × 0.35 = 0.21, but 0.4 × 0.9 = 0.36. The second road wins. | The best first step is not always the best way.

=== autoencoder
i Describe a photo to a friend on the phone in eight words. He draws it. If the drawing is similar, you have chosen the eight most important things. An autoencoder practises exactly this game with itself: describe in a few numbers, then draw it again.
d 64 numbers go in. In the middle there is only room for 8. Then it must become 64 again. The narrow place forces the network to keep only what is important.
s Put in a digit with 64 points. | Squeeze it into 8 numbers. | Rebuild the digit from these 8. | Compare with the original. Change the weights so that it fits better. | Nobody had to write labels. The picture itself is the right answer.
w encoder = squeezes | decoder = rebuilds | bottleneck = the narrow place in the middle | denoising = getting a clean picture out of a noisy one
c The network learns with «fit(tr, tr)»: input and answer are the same. | With straight lines only, it is about as good as PCA. | A second one gets noisy pictures and must return the clean ones. The mistake becomes smaller. | Mixed-up pictures cannot be rebuilt well. So a large mistake means: this is strange.
u Cleaning pictures and sound, finding strange things, and making data smaller.
m Describe it in eight words, then draw it. | By hand: 64 → 8 → 64: seven eighths must be guessed back. | Bad drawing? Then it was something unusual.

=== vae
i You have a map with all the faces you know. Similar faces are close together. If you put your finger between two of them, there should be a face that is a mixture of both. With a normal autoencoder there may be just rubbish. A VAE makes sure that there is something sensible everywhere on the map.
d The input does not become one exact point, but a small cloud. A point is drawn out of this cloud and rebuilt. So the points near it must also make sense.
s Squeeze a face. You do not get one place, but a place and a size: "about here". | Pick a point near it by chance. | Rebuild the face from it. | Pull all clouds gently towards the middle, so there are no holes. | Now pick any point on the map, and a new face comes out.
w latent space = the map | sampling = picking a point by chance | KL = the pull towards the middle | reparameterisation = a trick so that learning works in spite of chance
c The first line shows the pull: 0 in the middle, large when it is far away. | The second part shows two ways to learn through chance. The trick is much calmer. | Then a tiny VAE is trained on points in a slanted cloud. | It makes new points, and their spread is close to that of the real ones.
u Making new pictures and medicines, and as one part inside picture generators.
m Not a pin on the map, a cloud. | By hand: centre 2, spread 0.5 → draws such as 1.7 or 2.4. | Pick any place and get something sensible.

=== gan
i A forger paints false banknotes. A police officer checks them. In the beginning both are bad. The officer finds a mistake, and the forger makes it better. The officer has to look more closely. After a long time, the notes are so good that nobody can see the difference. This is how two networks train each other.
d Go around: the forger makes something, the officer judges, both learn. If one of them gets much better than the other, the game breaks.
s The forger gets random numbers and makes a picture. | The officer sees real and false pictures and says which is which. | The officer learns from its mistakes. | The forger learns what gave it away. | Repeat, until the officer can only guess.
w generator = the forger | discriminator = the officer | mode collapse = the forger makes only one thing, because it works | adversarial = against each other
c The real numbers have an average of 4 and a spread of 1.5. | «g» is the forger with only two numbers. «d» is the officer. | They take turns. The forger starts at 0 and gets close to 4. | It does not go in a straight line. This to and fro is typical, so the code takes the average of the last rounds.
u Sharp pictures, making photos larger, and effects. Today diffusion is used more often.
m Forger and detective. | By hand: the detective is right 50% of the time → the forger has won. | Only one kind of picture? It has found a cheap trick.

=== contrastive
i You sort holiday photos. You do not know the names of the places. But you see: these two belong together, this one does not. You can learn a lot in this way without anybody telling you a name. Networks learn from millions of photos in exactly this way.
d In the middle there is a photo of a dog. Two changed copies of it should come close. A car and a tree should go away.
s Take a photo and change it in two ways. | Both versions show the same thing. Pull them together. | Push all other photos away. | Repeat this with millions of photos. No labels at all. | At the end similar things lie close together, and a few labels are enough for the rest.
w positive pair = two that belong together | negative = everything else | self-supervised = the data gives its own answers | CLIP = learned to bring photos and texts together
c «info_nce» asks for each row: which of the 64 is your partner? | Good pairs are nearly always found. Pairs of pure chance are not, and the loss is about ln 64. | The last part is CLIP in small: a photo is compared with three words. "cat" fits best, although nobody trained it for this task.
u Searching for photos with words, similar products, and the first step of many large models.
m Same thing: hold hands. Other thing: go away. | By hand: 1 partner among 64: guessing gives 1.6%. | No labels? Two crops of one photo are enough to start.

=== vit
i Cut a photo into small square tiles and put them in a row, like the words in a sentence. Now you can read a picture like a text. It sounds strange, but it works. And so photos and language can suddenly use the same kind of network.
d The picture becomes 196 tiles. Each tile becomes a row of numbers and also gets its place. Then it goes through the same blocks as a text.
s Cut 224 × 224 points into tiles of 16 × 16. That is 14 × 14 = 196 tiles. | Make each tile into a list of numbers. | Tell it where it was, or the order gets lost. | Now each tile may look at each other tile. | One extra tile collects the answer.
w patch = one tile | position embedding = the number that says where it was | token = one piece that the network reads | attention = each piece looks at all the others
c «reshape» and «transpose» cut the picture. The check shows that tile 15 is really the one in row 1, column 1. | «tiles @ E» makes 384 numbers out of each tile. «place» is added. | The last lines are a warning: with 1,024 points the number of comparisons becomes gigantic.
u Large models for photos, and models that understand photos and text together.
m A photo is a sentence of tiles. | By hand: 224 / 16 = 14 → 14 × 14 = 196 words. | Little data? Take a trained one.

=== diffusion
i Look at clouds long enough, and you see a rabbit. Then someone says: "Yes, a rabbit, look at the ears!" and you see it even more clearly. Picture generators work like this. They start with pure noise and make it a bit clearer in each step, until a picture is there.
d The top row is the training: a picture is destroyed step by step. The bottom row is the making: the network goes back, step by step.
s Take a real photo and add a little noise. | Ask the network: "Which noise did I add?" | Practise with a lot of noise and with little. | Now start with pure noise. Let the network guess the noise and take away a bit of it. | Repeat 50 or 200 times. A new picture appears.
w noise = random points | denoise = take the noise away | step = one small piece of the way back | guidance = pushing it more strongly towards your text
c The real points lie in two groups, near -2 and near 2. | After 200 steps of noise almost nothing of them is left. | The loop goes back from pure noise, 200 small steps. | At the end the new points lie again in two groups. Nobody copied them.
u Making pictures, videos, sounds and even molecules.
m See the rabbit in the cloud, then make it clearer. | By hand: 50 steps, each takes away a little noise. One step alone would be mush. | Slow? Fewer steps, a bit less beautiful.

=== big-train
i One person can carry a chair. For a piano you need four, and they must walk at the same speed and talk to each other. A large network also does not fit on one graphics card. So several share the work, and the talking takes time.
d Each row is one trick. The middle tells you what you save, the right side what you pay for it. Nothing is free.
s Seven billion weights with two bytes each: 14 gigabytes, only to use the model. | For training you also need notes for each weight. About eight times as much. | First save: smaller numbers, fewer notes. | Then share: each card takes a part of the examples. | After each step they compare and take the average.
w mixed precision = use smaller numbers where it is safe | data parallel = each card has the whole model and other examples | checkpointing = calculate again and store less | speed-up = how many times faster
c The first line shows the danger of small numbers: a tiny value becomes 0. So it is made larger before. | «memory» works out the gigabytes. 7 billion need 14 to use and 112 to train. | Four cards with a quarter each give the same result as one with everything. | 64 cards are not 64 times faster, because they have to talk.
u Large models. And it helps you see if a model fits on your computer.
m Four people carry a piano and must keep in step. | By hand: 7 billion × 2 bytes = 14 GB to use, × 8 to train = 112 GB. | It does not fit? Smaller numbers, then smaller batches, then more cards.

=== compress
i You take a photo with your phone, and it has 8 megabytes. You send it, and it has 300 kilobytes. Nobody sees a difference. With a network it is similar. Much of it is more exact than necessary. If you make it smaller, it fits on a phone.
d Three ways. The first writes every number shorter. The second lets a small network learn from a large one. The third throws away what is hardly used.
s Shorter: write 0.7183 as 0.7. Four bytes become one. | Copy: the large model gives answers to many examples, and a small one learns from them. | Throw away: set tiny weights to zero. | Measure after each step how good it still is. | Stop before it gets worse.
w quantise = use fewer bits for each number | distil = a small model learns from a large one | prune = remove weights that hardly matter | bits = how much room one number needs
c The large network has about 8,800 weights. | A small one with only 120 labels is weaker. If it copies the large one on all pictures, it becomes better. | With 8 bits almost nothing changes. With 2 bits it breaks. | Half of the weights can go with little harm. 90 percent is too much.
u Phones, cameras, cars, and saving money with language models.
m A photo for sending. | By hand: 32 bits → 8 bits = a quarter of the size. | Start with 8 bits. Measure. Then go on.
`);
