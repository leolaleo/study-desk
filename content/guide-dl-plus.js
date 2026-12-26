/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== batch-words
i You learn 500 new words. Do you read all of them and only then think? Or do you take ten, repeat them, and take the next ten? You take ten. Networks learn in the same way, and there are three words for it that everybody uses and few explain.
d Open the boxes from outside to inside. The epoch is the whole box of cards. The batch is what you hold in your hand.
s Mix all examples. | Take the first 100. That is a batch. | Guess, look at the error, change the weights. That is a step. | Take the next 100, until all are used. That was an epoch. | Mix again and start over.
w batch = a small pile of examples | step = one change of the weights | epoch = once through everything | batch size = how many are in a pile
c With all 1,000 at once there are only 3 steps, and the weights are still far away. | With piles of 100 there are 30 steps, with piles of 10 there are 300. | The last line shows the price: small piles point in a more restless direction.
u Every training. You will read these words in each log.
m Pile, push, round. | By hand: 600 examples, batches of 50, 4 epochs → 12 × 4 = 48 steps. | Training too slow? Look at how many steps you make, not at how many epochs.

=== activations
i Your boss tells his deputy how angry he is. The deputy softens it and tells the next one. After twenty people, the last one hears: "Everything is fine." In a network the anger has to travel backwards through all layers. Some bends swallow it, others let it through.
d Look at the ends of the lines. The dashed one becomes flat on both sides. The ReLU line keeps rising. Flat means: no learning.
s Look at the slope for a small input. All are fine. | Look at the slope for a large one. Sigmoid is almost 0, ReLU is 1. | Multiply twenty slopes, one for each layer. | With 0.25 nothing is left. With 1 it stays. | So take ReLU or one of its soft relatives.
w slope = how much the output reacts | saturated = flat, no reaction | dead neuron = always zero | GELU = a soft ReLU
c The first table shows the slope at four places. | Then the blame goes back through 20 layers. With sigmoid almost nothing arrives. | With ReLU it stays at a normal size.
u The choice in every network. In doubt, take what the finished model already uses.
m Flat = deaf. | By hand: 0.25 × 0.25 × 0.25 ≈ 0.016. After three layers only 2% of the blame is left. | The first layers do not learn? Look at the bend.

=== debug-nn
i The cake did not rise. Was it the oven, the flour, the recipe? You could buy a new oven. Or you first look if you turned it on. Good people for finding faults are not geniuses. They have a list, and they start with the plug.
d Look at what you see on the left, and read the possible reasons on the right. Begin with the first one.
s Look at the very first loss. Does it fit to pure guessing? | Take ten examples. Can it learn them by heart? | If not, the mistake is in the code: shapes, signs, labels. | Try five learning rates, each ten times larger. | Only now take all data, and compare known with new.
w sanity check = a quick test that must work | NaN = not a number, something broke | gradient clipping = cut off steps that are too large | learning rate finder = try many rates for a short time
c The first loss fits to four classes. | Ten examples are learned nearly perfectly. With a wrong sign or mixed labels, it fails. | The last line shows the rates: too small does nothing, too large explodes.
u Every single time you build a network. It saves days.
m Plug, bulb, fuse. | By hand: 2 classes → first loss ln(2) = 0.69. Does yours say 5? Something is wrong. | It learns, but badly? Now you may think about the data.

=== norm-layers
i A choir with fifty voices. Some whisper, some shout. The conductor raises and lowers his hands until all can be heard. In a network, after each layer some numbers are whispering and some are shouting. A conductor for numbers helps here too.
d The middle column is the important one: who is compared with whom?
s Take the numbers after a layer. | Subtract their average. | Divide by their spread. Now they are around 0 with a spread of 1. | Let the network stretch and move them again, if it wants to. | Batch norm does it over the examples, layer norm within one example.
w normalise = average 0, spread 1 | running average = a memory of earlier batches | eval mode = the setting for use | pre-norm = normalise before each block
c The same example gets another value with batch norm when its neighbours change. With layer norm it does not. | «BN» remembers averages during training and uses them later for one single example. | After 30 layers the numbers are nearly a hundred times as large without it. With it they stay normal.
u Nearly every deep network has one of these.
m Batch: compare with your classmates. Layer: compare with yourself. | By hand: 2, 4, 6 → average 4, spread 1.63 → −1.22, 0, 1.22. | Good in training, strange in use? Look for eval().

=== embed-layer
i You start in a new job with 200 colleagues. At first they are only names. After a year you know: she is quick, he likes to talk, those two are alike. You carry a small description of each in your head. Nobody gave it to you. It grew.
d The name becomes a number, the number leads to a row. The network works with the row.
s Give each category a number. | Make a table with random rows. | Look up the row and let the network guess. | If it was wrong, change this row a bit. | After many examples, things that behave alike have similar rows.
w lookup = take a row by its number | embedding = the row for one category | dimension = how many numbers in a row | cold start = something new without a row
c The first line proves: looking up is only a quick way to multiply. | Drinks and metal parts are never named as groups. The table finds them by itself. | «np.add.at» changes only the rows that were used. | The last line shows how many weights are saved.
u Shops, cities, users, words. Every language model begins with such a table.
m One row, one character. | By hand: 1,000 cities × 8 numbers = 8,000 weights. | Hundreds of categories and a network? Embedding, not one-hot.

=== conv1d
i A doctor looks at the long paper strip of a heart test. She does not read each millimetre. Her eyes slide along and stop where the shape looks odd. She knows the shape and finds it anywhere on the strip.
d The marked three numbers fit the window. If the peak stood somewhere else, the same window would find it there.
s Take a window with the shape you are looking for. | Lay it at the beginning, multiply and add. | Move it by one. Do it again. | A high result means: here it is. | Many windows, each with its own shape, make one layer.
w signal = numbers one after the other | kernel = the small window | dilation = gaps in the window | receptive field = how far it can see
c Four heart beats are hidden in noise, and the window finds them. | «causal» only looks back: with 1 and −1 it gives the change since yesterday. | With doubling gaps, 8 layers see 511 steps and not 17.
u Heart tests, sound, machines, sensors, and quick models for texts.
m One finger, one rope, one knot. | By hand: 2, 5, 4 with window [−1, 1] → 3, −1. | A pattern that can stand anywhere? A sliding window.

=== gates
i In a meeting you do not write down each word. "Good morning" goes by. "The deadline is Friday" is written down. And when somebody says "forget Friday, it is Monday", you cross it out. Three decisions: ignore, write, cross out. An LSTM makes them at each step.
d Follow the memory from left to right. It is touched only in two places, and each time a gate decides how strongly.
s Look at the new word and at what you said last. | Forget gate: how much of the old notes stays? | Input gate: how much of the new is written down? | Add both. That is the new memory. | Output gate: how much of it do you say aloud now?
w gate = a number from 0 to 1 | cell state = the long memory | hidden state = what is shown now | GRU = a simpler relative
c First the gates are set by hand. With forget 1 the first value stays for ever. With 0.5 it is soon gone. | At step 4 the memory is wiped. | Then there is a real step with four small layers. | The last line compares how many weights each kind needs.
u Sensors, small devices, older language systems, and as the idea behind many newer models.
m Wipe, write, read out. | By hand: memory 4, forget 0.5, new 3, write 1 → 2 + 3 = 5. | Must something be remembered for long? The forget gate should start near 1.

=== multi-task
i A child learns to catch a ball, and suddenly it is better at tennis, too. The eye, the legs, the timing: it is all the same. Only the last movement is different. Networks also learn faster when several related things are practised together.
d Below is one trunk for all. Above it are the branches. Each branch answers its own question.
s All examples go through the same body. | Each head gives its own answer. | Each head has its own error. | Add the errors up, each with its weight. | The body learns from all of them, each head only from its own.
w shared = used by all | head = the last small part for one task | auxiliary = a helper task that you do not really need | loss weight = how loud a task may be
c Task B has only 40 examples. Alone it learns almost nothing. | Together with task A, which has 1,500, the shared body is learned well, and B becomes much better. | Both need the same three hidden facts. That is why it works.
u Faces, cars that see, search, medicine with few examples.
m One trunk, many branches. | By hand: losses 50 and 0.5 → weights 1 and 100 make them equal. | A task with little data? Look for a related one with much.

=== saliency
i A model finds sick lungs on X-rays with 95 percent. Wonderful! Then somebody notices that pictures of ill people were made with another machine, and it prints a small letter in the corner. The model was reading the letter. It had never looked at the lungs.
d Two parts are covered, one after the other. One of them matters, the other does not. Now you know where it looks.
s Take a photo and note the answer. | Cover a small square with grey. | Ask again. How much did it fall? | Do this for all squares, and draw a map. | Does the map lie on the right thing? If not, you have found a shortcut.
w saliency = how important each point is | occlusion = covering | attribution = giving each input its share | shortcut = an easy sign that is wrong in real life
c Every 3 gets a small sticker in the corner. | With the sticker the score is high. Without it, a quarter of the threes is no longer recognised. | Covering shows the point 0, 0: the sticker. | The gradient finds the same point.
u Medicine, checking models before use, and convincing people who do not trust them.
m Hide it and see who gets nervous. | By hand: 90% → cover A: 88%, cover B: 30%. It looks at B. | A score that is too good? Cover the corners.

=== uncertainty-dl
i You show a child who knows only cats and dogs a rabbit. "Dog!" it shouts, without any doubt. A network does that too. It has two boxes, and everything goes into one of them. A good adviser would say: "I have never seen that."
d Two kinds of doubt. In the left case nobody could know it. In the right case somebody else might know, or you will know tomorrow.
s Train five networks, each with another start. | Give all of them the same photo. | Do they agree? Then trust them. | Do they disagree? Then it is something new. | Below a limit, pass it on to a person.
w ensemble = several models together | out of distribution = unlike anything in training | abstain = do not answer | aleatoric and epistemic = noise, and not knowing
c The networks only know 0 to 7. Then 8 and 9 come. | One network alone is still quite sure. The five disagree more often. | If you answer only the surest 60 percent, you are right far more often.
u Medicine, cars, factories, and everywhere a wrong answer is worse than none.
m Five fingers, one direction? Go. | By hand: 0.9, 0.2, 0.5 → average 0.53. Ask a person. | What happens with a photo of a shoe? Try it before others do.

=== deep-rl
i You balance a broom on your hand. At first it falls at once. After ten minutes you can do it. Could you explain how? No. Your hand has learned it. No one said "three centimetres to the left". There was only: it fell, or it did not.
d Two ways. The left one judges: this move is worth 7 points. The right one acts: with a chance of 80 percent I go left.
s The network sees the angle and the speed. | It says how likely left and right are. It draws one. | It plays until the pole falls. | Were the last moves better than usual? Make them more likely. | Were they worse? Make them less likely. Play again.
w policy = what it does in which situation | value = how good a situation is | baseline = what is usual | PPO = a calm and popular method
c «play» is the world: a cart with a pole. | «A * (r - mean)» is the whole trick: more of what went better than usual. | After 60 rounds it balances much longer than at the beginning. | The last line shows that it looks mostly at the angle and at how fast it turns.
u Games, robots, traffic lights, and teaching language models.
m Better than usual? Do it more often. | By hand: rewards 10, 12, 20 → average 14. Only the third one gets stronger. | Before you use it: can you try a million times without breaking anything?
`);
