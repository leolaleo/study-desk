/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== ma-vector
i A treasure map says: ten steps to the tree, then four to the left. That is all the maths of this lesson.
s See the arrow. | Read the numbers as steps. | Add part by part. | Subtract to get the way between two points.
w vector = a list of numbers seen as a step | origin = the point where all numbers are 0 | component = one number of the list
c Adding works in any order. | 2 * a makes the step twice as long. | Two people as vectors have a middle.
u Positions, colours, word meanings, rows of a table.
m Treasure map | (2, 5) + (1, -2): draw it, then calculate. (3, 3). | Steps add up, part by part.

=== ma-length
i The table is 3 metres long and 4 wide. How long must the garland be from corner to corner? Five. Now do the same with 768 dimensions.
s Subtract. | Square each part. | Add up. | Take the root.
w norm = the length of a vector | unit vector = a vector of length 1 | distance = the length of the way between two points
c norm does all four steps. | The loop measures how far each person is from the new one. | The last line keeps only the direction.
u Nearest neighbours, search by meaning, checking how wrong a guess is.
m Rope between trees | From (1, 1) to (4, 5): 3 and 4, so 5. | Difference, square, add, root.

=== ma-dot
i Two people rate the same films. Multiply their marks, add up, and you know if they should go to the cinema together.
s Put both lists under each other. | Multiply pairs. | Add up. | Divide by both lengths if only the direction matters.
w dot product = multiply pairs, then add | cosine similarity = the dot product without the lengths | orthogonal = at a right angle
c The film has action and humour, no romance. | Each taste gives a score. | The cosine compares two people without looking at how strictly they rate.
u Recommendations, attention, search, every neuron.
m Shopping bill | 2 apples at 3, 1 bread at 4: 10. | Pairs, products, sum.

=== ma-matrix
i Order: 3 cakes, 2 breads. Somebody turns that into 1,200 grams of flour, 8 eggs and so on. That somebody is a matrix.
s Ask what goes in. | Ask what comes out. | Read the columns. | Mix them with the numbers of your vector.
w matrix = a grid of numbers that turns vectors into vectors | column = where one basic step lands | identity = the matrix that changes nothing
c Each matrix moves the same point. | The columns are printed next to it. | recipe turns an order into ingredients.
u Turning pictures, layers of a network, mixing ingredients.
m Kitchen machine | [[2, 0], [0, 3]] on (1, 1): (2, 3). | Read the columns.

=== ma-matmul
i First socks, then shoes. Try it the other way round and you have learned the most important rule about matrices.
s Read from right to left. | Check the inner sizes. | Row times column gives one cell. | The outer sizes are the result.
w matrix product = one machine after another | inner size = the two numbers that must be equal | cell by cell = each number with the one in the same place
c The two orders give different points. | The shapes show the rule. | The loops do what @ does, one dot product per cell.
u Deep networks are long chains of this.
m Socks and shoes | (4, 2)(2, 1) gives (4, 1). | From the right, inner equal.

=== ma-slope
i Two hours for 200 kilometres: 100 on average. The policeman does not care about your average.
s Take a point. | Move a tiny bit. | See how much the result changes. | Divide by the step.
w derivative = slope at one point | rate = change per unit | tangent = the straight line that just touches the curve
c Smaller steps come closer to 6. | Looking to both sides is much more exact. | The falling stone gets faster by 10 metres per second each second.
u Training, physics, finding the best price.
m Speedometer | f = 3x: slope everywhere? 3. | Tiny step, how much change?

=== ma-exp
i Fold a sheet of paper 42 times and it reaches the moon. Your feeling says no. Logs know better.
s Ask: does it add or multiply each step? | If it multiplies, count the doublings. | Use logs to compare very different sizes.
w exponential = grows by the same factor each step | logarithm = how many factors | log scale = an axis where each step multiplies
c The paper doubles with every fold. | The product breaks down to 0, the sum of logs does not. | log(2) / log(1.07) gives the years to double.
u Interest, viruses, loudness, losses in training.
m Counting zeros | log10 of 1,000 is 3. Of 0.01? -2. | Times becomes plus.

=== ma-sum
i Σ looks like something for professors. It is a for loop in an evening dress.
s Find the loop: from where to where? | See what is inside. | Write it out for three items. | Turn it into code.
w index = the counter, often i | Σ = add all | Π = multiply all
c The loop and the short form give the same mean squared error. | A double sum is two loops. | prod multiplies, argmax gives a place.
u Reading papers, writing losses, understanding documentation.
m Loop in evening dress | Σ from 1 to 4 of 2i: 2 + 4 + 6 + 8 = 20. | Inside out, small numbers.

=== ma-basis
i "Walk 200 metres along the river." Try the same with north and east and you need a calculator.
s Choose new axes. | Measure along each with a dot product. | Keep the ones where much happens.
w basis = the set of axes | coordinates = the numbers along the axes | orthonormal = right angles, length 1
c B holds two axes at 45 degrees. | The transpose gives the new numbers, B brings them back. | For leaning data the second axis has almost no spread.
u PCA, compressing pictures and sound, physics.
m Along the river | (2, 2) on the axis (1, 1)/1.41: 2.83, and 0 across. | Same place, better numbers.

=== ma-rank
i Your table has 40 columns. Ask each one: can the others already say what you say? Perhaps 12 remain.
s Look for mixtures. | Count what is left. | Drop or join the rest.
w rank = number of independent directions | independent = not a mixture of the others | span = everything you can reach by mixing
c Two of the four columns are mixtures. | The strengths of two directions are zero. | With nearly equal columns the weights explode.
u Cleaning features, compressing models, understanding why a fit is shaky.
m Repeating witnesses | Columns a, b, a + b: rank? 2. | Count what is new.

=== ma-eigen
i Shake a carpet. After a while it swings in one single way, whatever you did at the beginning.
s Take any vector. | Multiply and shorten, again and again. | It turns into the strongest direction. | The stretch is the eigenvalue.
w eigenvector = a direction that is only stretched | eigenvalue = how much it is stretched | power iteration = apply again and again
c After six rounds the vector points along (1, 1). | v @ M @ v gives the stretch, 3. | The page ranking does the same with links.
u PCA, page ranking, vibrations of bridges.
m Rubber sheet | diag(5, 2): which two directions stay? (1, 0) and (0, 1). | Repeat, and the strongest wins.

=== ma-gradient
i Fog. You want to get down to the valley. You see nothing, but your foot feels the slope. That is enough.
s Measure the slope in each direction. | Put them into one arrow. | Step against it. | Repeat until it is flat.
w partial derivative = slope along one input | gradient = all partial derivatives together | learning rate = the size of the step
c The function is a valley with its lowest point at (3, -1). | A good step size gets there, a large one flies off. | Tiny steps confirm the formula.
u Training of nearly every model.
m Foot in the fog | f = x² + y² at (1, 2): gradient (2, 4). Step to the lower left. | Arrow up, walk down.

=== ma-chain
i How fast does the rear wheel turn if your foot turns once? You do not look at the wheel. You multiply the gears.
s Cut the function into simple steps. | Run forwards and keep the values. | Find the rate of each step. | Multiply from the back.
w chain rule = multiply the rates | forward pass = calculate the result | backward pass = multiply the slopes from the end
c Three simple steps make y. | Their rates multiplied give 18. | The loop shows how the slope travels backwards.
u Every training step of every network.
m Bicycle | y = (2x)³ at x = 1: 3 · 4 · 2 = 24. | Cut, rate, multiply.

=== ma-min
i Order too often and you pay for shipping. Order too much and you pay for storage. Somewhere between, the bill is lowest.
s Find where the slope is zero. | See which way it bends. | Compare all valleys.
w minimum = the lowest point nearby | second derivative = how the slope changes, the bend | saddle = flat, but neither top nor bottom
c Trying 60 values finds 20, just like the formula. | roots gives the three flat places. | The bend tells valley from hilltop.
u Prices, stock, training, the shape of a can.
m Marble | x² - 4x: flat at 2, bends up: valley. | Flat, then look at the bend.

=== ma-integral
i How far have you gone if you never drove at the same speed for two seconds? Cut the trip into seconds and add up.
s Cut into thin slices. | Height times width for each. | Add up. | Make the slices thinner until nothing changes.
w integral = the sum of endless thin slices | density = chance per unit of x | expectation = the average, weighted by chance
c More slices come closer to 150 metres. | The area of the bell within one spread is 68 percent. | Random draws give nearly the same average.
u Chances, averages, areas under ROC curves.
m Loaf of bread | Speed 5 for 3 s, then 2 for 4 s: 23 metres. | Slices, then sum.

=== ma-solve
i Two coffees and a cake: 11. One coffee and three cakes: 18. You do not need to ask for the menu.
s Write one row per equation. | Subtract rows until one unknown is left. | Solve it and go back up. | Too many rows: least squares.
w linear system = several equations with the same unknowns | elimination = subtract rows to remove an unknown | least squares = miss by as little as possible
c solve finds both prices. | One subtraction leaves an equation with a single unknown. | lstsq finds the best line for four points.
u Prices, mixtures, electric circuits, regression.
m Two bills | x + y = 5, x - y = 1: 3 and 2. | Subtract until one is left.

=== ma-random
i One die: anything can happen. A thousand dice: you can bet your house on the sum.
s Ask what the machine gives on average. | Ask how far it strays. | Combine with the rules. | Check with a simulation.
w expectation = the long-run average | variance = the average squared distance from it | independent = one says nothing about the other
c Two dice have twice the variance of one, a doubled die has four times. | The averages of many throws follow the root rule.
u Insurance, A/B tests, risk, training with small batches.
m Eggs and baskets | Spread 10 with 1 value, with 100 values the mean strays by 1. | Averages add, variances only if independent.

=== ma-vecspace
i In a line you have two neighbours. In a plane eight. In a thousand dimensions more neighbours than atoms in the universe, and nobody lives there.
s Doubt distances in raw high dimensions. | Look how many directions are really used. | Reduce. | Then search for neighbours.
w dimension = one independent direction | curse of dimensionality = space grows faster than data | manifold = a thin curved sheet inside a large space
c Each round draws 500 points in d dimensions. | The ratio of nearest to farthest goes towards 1. | The angles gather around 90 degrees.
u Search, clustering, choosing features.
m The lonely village | Cube of side 2 in d dimensions has 2^d corners. For d = 20: about a million. | High dimension: reduce before you measure.

=== ma-svd
i Whatever a matrix does to a circle: it comes out as an ellipse. Turn, stretch, turn. There is nothing else it can do.
s Subtract the mean. | Cut into U, s, Vt. | Look at s: where does it get small? | Keep the first k.
w singular value = how strongly one direction is stretched | low rank = few directions are enough | explained share = how much of the spread is kept
c 1,797 digits with 64 pixels each are cut into directions. | The table shows what k directions keep. | The rows of Vt are at right angles.
u Compression, recommendations, noise, LoRA.
m Mixing desk | s = 10, 5, 1: what share has the first? 100 / 126 = 79 percent. | Turn, stretch, turn. Drop the small.

=== ma-newton
i The root of 2 to 15 digits, in five lines, starting from 1. Newton is 300 years old and still the fastest at the table.
s Take slope and bend. | Divide. | Jump. | Check that it got better.
w Hessian = the table of all second derivatives | convergence = how quickly it gets close | quadratic = the number of right digits doubles
c Five steps give the root of 2 to 15 digits. | In a long narrow valley Newton needs one step. | Plain gradient descent needs a thousand.
u Logistic regression, engineering, pocket calculators.
m Bowl and jump | x² - 9, start at 5: 5 - 16/10 = 3.4. Already close to 3. | Slope divided by bend.

=== ma-info
i A friend calls: "I am alive." Nothing new. "I am on Mars." You sit down. Information is measured in raised eyebrows.
s Take the chance. | Take the log, change the sign. | Average it with the chances. | Compare a model's guess with the truth.
w bit = the surprise of a fair coin | entropy = the average surprise | cross-entropy = the surprise when you believe in the wrong chances
c The fair coin has exactly one bit. | Wrong beliefs cost extra bits. | Being sure and wrong costs the most.
u Training of classifiers and language models, compression, decision trees.
m Raised eyebrows | Chance 1/4: how many bits? 2. | Rare is loud.

=== ma-fourier
i Three people sing at once. Your ear pulls them apart without effort. It does a Fourier transform, all day long.
s Transform. | Look for the peaks. | Remove or keep. | Transform back.
w frequency = swings per second, in hertz | spectrum = the recipe of waves | FFT = the quick way to calculate it
c The signal has 5 and 12 Hz, the disturbance 50 Hz and noise. | The three strongest waves are found. | Without all above 20 Hz the signal is almost clean.
u Sound, seasons in sales, vibration of machines, JPEG.
m Smoothie | Sales with a peak every 7 days: which frequency? 1/7 per day. | Recipe, change, mix again.

=== ma-lagr
i 100 euros for two adverts. Half and half? Try moving one euro. If it helps, move another.
s Write what you want and the limit. | Compare the last unit in each place. | Move until all are equal. | Read the price of the limit.
w constraint = a limit you must keep | multiplier = the worth of loosening the limit a little | marginal = of the last unit
c The solver spends 100 euros in the best way. | At the best point the last euro brings the same in both. | One more euro is worth just as much.
u Budgets, portfolios, SVM, regularisation.
m Goat on a rope | 3 per euro here, 2 there: move money which way? To the 3. | Equal at the border.

=== ma-proof
i It works for 0, 1, 2, all the way to 39. Forty times in a row. Would you bet? At 40 you lose.
s Test small cases. | Look for a counterexample. | Find a reason that works for all. | Write down the conditions.
w counterexample = one case that breaks a claim | induction = first case plus a step to the next | assumption = what must hold for the claim
c The famous formula gives primes 40 times and then breaks. | The sums of odd numbers are squares. | The last line is the step that carries it for ever.
u Reading papers, designing tests, finding holes in arguments.
m Dominoes | "All primes are odd": counterexample? 2. | Examples hope, proofs know.

=== ma-number
i You share a cake among three. Each gets 0.333… and somebody asks: where is the last crumb?
s Count with whole numbers. | Share with fractions. | Measure with real numbers. | Compare with a small distance.
w integer = a whole number, also below zero | real number = any point on the line | float = how a computer stores real numbers
c The first line shows the cut tenth. | Fraction keeps top and bottom apart and is exact. | // goes down, int cuts off.
u Money, counters, measurements. Money is best counted in cents.
m The ruler | Between 0.5 and 0.6 lies? 0.55, and so on for ever. | Count, share, measure.

=== ma-percent
i "Twice as many errors!" says the headline. From one to two, says the table.
s Ask: percent of what? | Write a change as a factor. | Multiply factors, do not add percents. | Divide to go back.
w base = what 100 percent is | factor = 1 plus the rate | percentage point = the difference of two percents
c 80 times 1.25 is 100. | From 100 back to 80 is only 20 percent. | Three times ten percent gives 33.1, not 30.
u Every report, every price, every A/B test.
m The pizza | 50 plus 10%, then minus 10%: 49.5. | Percent of what?

=== ma-power
i Fold a sheet of paper 42 times, and it would reach the moon. Nobody believes it, until they multiply.
s Same base: add the exponents. | Power of a power: multiply them. | Minus in the exponent: one divided by. | A half as exponent: root.
w base = the number that is multiplied | exponent = how often | scientific notation = 3.2e6 means 3.2 times a million
c 8 ** (1/3) is the cube root. | e6 means times ten to the sixth. | The loop doubles until the moon is reached: 42 folds.
u Growth, memory sizes, learning rates such as 3e-4.
m Folding paper | How much is 2⁸? 256, one byte. | Multiply: add. Again: multiply.

=== ma-function
i A model is a function: a photo goes in, a word comes out. The rest of machine learning is looking for the right one.
s Name the input. | Write the rule. | Follow a few values. | Ask if there is a way back.
w input = what you put in | graph = all pairs of x and y as a picture | inverse = the way back
c f and g are small rules without a name. | The order changes the result: 25 against 5. | back undoes each step in the opposite order.
u Every program, every model, every formula.
m Drinks machine | f(x) = 3x - 1. f(4)? 11. Back from 11? 4. | One in, one out.

=== ma-line
i The bill for two lamps is 50, for six it is 130. What does one lamp cost, and what is the delivery?
s Take two points. | Slope: change of y by change of x. | Start: go back to x = 0. | Test with a third point.
w slope = change of y for one step of x | intercept = the value at x = 0 | linear = grows by the same amount each step
c 80 more for 4 lamps: 20 each. | Without lamps 10 are left: the delivery. | Turned around it answers: when do I reach 200?
u Prices, trends, linear regression.
m The taxi | Points (0, 3) and (2, 7): slope? 2. Start? 3. | Start plus step times x.

=== ma-equation
i "I think of a number, take it three times, add five and get twenty." You find it by walking back.
s Remove what is added. | Remove what is multiplied. | x stands alone. | Put it in and check.
w equation = two sides that are equal | isolate = leave x alone on one side | solution = a value that makes it true
c The first line walks back: minus 5, then divided by 3. | roots finds where the square is zero: two answers, 3 and 2. | price is the tax formula, turned around.
u Turning formulas around: what must the price be for this profit?
m The present | 5x + 1 = 26: x? 5. | Same on both sides, back to front.

=== ma-sets
i A filter gives nothing back, and you stare at it. Somewhere an "and" should have been an "or".
s Draw two circles. | And: where they meet. | Or: everything covered. | Not: outside.
w intersection = in both | union = in at least one | De Morgan = not turns "or" into "and"
c & | and - work on sets directly. | The loops go through all four cases. | assert would stop if one were wrong.
u Filters in SQL and pandas, rules, chance.
m Two hoops | Turn around: "tall and old". Not tall, or not old. | Not flips and and or.

=== ma-count
i Ten people, three medals. Or ten people and three who carry the chairs. The same numbers, but not the same question.
s Break it into steps. | Multiply the choices. | Order does not matter? Divide. | Try it with small numbers.
w factorial = 5! is 5·4·3·2·1 | permutation = choice with order | combination = choice without order
c perm is with order, comb without. | 62 are capital letters, small letters and digits. | One ticket has one chance in almost 14 million.
u Chances, tests with many variants, search spaces.
m Getting dressed | How many orders have 4 books? 24. | And multiplies, order divides.

=== ma-chance
i A gambler of the 17th century lost money with a wrong sum. He asked a friend who was good at maths, and a science was born.
s List all cases. | Count the good ones. | "And": multiply. "Or": add, minus both. | "At least one": take the opposite.
w independent = one does not change the other | complement = the opposite case | probability = a number from 0 to 1
c Two sixes are rare: under 3 percent. | The opposite of at least one is none. | The experiment agrees with the formula.
u Risks, tests, everything in statistics.
m No memory | At least one head in 3 throws? 1 minus 1/8, 7/8. | And: times. At least one: opposite.

=== ma-bayes
i The test is 90 percent good and says yes. Are you ill with 90 percent? No. Most people, doctors too, get this wrong.
s Imagine 1,000 people. | Split them by the truth. | Split again by the sign. | Look only at those with the sign.
w prior = belief before | posterior = belief after | base rate = how common it is at all
c yes is everybody with a positive test. | The result becomes the new prior. | 1 percent grows to 15, then 77, then 98.
u Medical tests, spam filters, fraud alarms.
m Hooves in the city | 100 mails, 20 spam. 15 spam and 8 good ones say "free". Spam share of "free"? 15 of 23. | Count people.

=== ma-expect
i One ticket costs 5 and wins up to 100. Good or bad? You need one line of arithmetic.
s List the results. | Write the chance beside each. | Multiply and add. | Ask: can I bear the worst case?
w expected value = the average in the long run | long run = very many tries | risk = how far single results may lie away
c Most tickets lose 5, few win much. | The sum is slightly above zero: 0.10. | Only with many tries the average comes near.
u Prices, tests, choosing thresholds for models.
m Insurance | 1 in 100 costs 500. A fair price? 5. | Result times chance, add.

=== ma-variance
i "The average depth of the river is one metre," said the statistician, and drowned.
s Compute the mean. | Distances to it. | Square and average. | Take the root.
w variance = average squared distance | standard deviation = its root, in the unit of the data | ddof = 1 = divide by n minus 1
c Both rows have mean 50. | The first scatters by less than one, the second by more than 30. | ddof=1 is the version for samples.
u Quality, risk, error bars, scaling before a model.
m Two buses | 1, 3, 5: mean 3, distances -2, 0, 2. Variance? 8/3. | Distance, square, average, root.

=== ma-dist
i Four calls an hour on average. How often does the phone stay silent for a whole hour? Chance has a shape for that.
s Ask how the numbers come to be. | Choose the shape. | Compare mean and spread. | Draw both together.
w distribution = how often each value comes | tail = the thin end | rate = how many per time
c Poisson with 4: mean and variance are both 4. | Silence: about 2 percent of the hours. | The median wait is 10 of 15 minutes.
u Planning staff, finding unusual days, simulation.
m Footprints | Bus every 10 minutes by pure chance. Which shape has the wait? Exponential. | Count, rare, wait, sum.

=== ma-clt
i Throw one dice: every side is equally likely. Throw ten and add: suddenly there is a hill in the middle.
s Take a sample. | Compute its average. | Imagine it many times. | The bell has the width sd / root n.
w sample = the values you have | standard error = spread of the average | skew = leaning to one side
c Exponential values lean strongly to one side. | With 120 the leaning is nearly gone. | The spread follows one divided by root n.
u Error bars, tests, polls, A/B tests.
m The stadium | sd 20, n = 100. Spread of the average? 2. | Averages make bells.

=== ma-log2
i A phone has 4 GB, a letter one byte. Draw both into one chart. On a normal scale the letter is gone.
s Ask: multiply how often? | Times becomes plus. | Power becomes times. | Use log scales for factors.
w logarithm = the exponent you search | log scale = equal steps mean equal factors | order of magnitude = one floor, a factor of ten
c The three logs have the bases 10, 2 and e. | 42 is 6 times 7, and the logs add up. | The product falls to 0.0, the sum is fine.
u Prices, incomes, loss functions, growth.
m Floors | log2(64)? 6. | Times becomes plus.

=== ma-trig
i Sit in a big wheel and write down your height each second. You have drawn a sine, without any triangle.
s Think of a wheel with radius 1. | Go around by the angle. | Read height and side. | Use radians.
w radian = angle as a length on the wheel | period = one full turn | amplitude = the largest height
c deg2rad changes degrees into radians. | Each hour is a point on a clock wheel. | One hour apart is near, twelve hours are opposite: 2.
u Hours and months in models, sound, turning pictures, positions in transformers.
m Big wheel | sin of 180 degrees? 0, back at the height of the start. | Height and side.

=== ma-det
i You pull a photo wide and high. How much more paper do you need? One number of the matrix tells you.
s Take the unit square. | Send its corners through the matrix. | Measure the new area. | 0 means flat.
w determinant = factor for areas | inverse = the matrix that goes back | singular = without a way back
c Stretching by 3 and 2 gives 6. | The mirror has a minus. | In the last matrix the second row is twice the first: flat.
u Knowing if equations can be solved, changing variables, normal distributions in many dimensions.
m Rubber sheet | [[1,1],[1,1]]: determinant? 0. | Area, sign, flat.

=== ma-proj
i You want to reach a lamp on the ceiling, but may only move on the floor. Where do you stand to be nearest? Right under it.
s The columns span a plane. | Drop the goal onto it. | Read the coordinates. | Check: rest times column is 0.
w projection = the shadow on a line or a plane | residual = what is left over | orthogonal = at a right angle
c The first column of ones gives the start. | solve finds the two numbers. | The rest multiplied with each column gives 0.
u Linear regression, removing noise, PCA.
m Shadow at noon | Project (3, 4) onto the x axis: (3, 0). Rest: (0, 4). | Nearest means right angle.

=== ma-taylor
i Ask someone how fast they drive, how hard they press the pedal and where they are. You can say where they will be in five seconds. Not tomorrow.
s Take the value. | Add slope times step. | Add half the bend times step squared. | Stay near.
w Taylor series = value, slope, bend and so on added up | local = near one point | order = how many pieces
c The loop builds e^x from its pieces. | At 0.1 three pieces are exact to three digits. | At 3 even seven pieces miss.
u Optimisers, error estimates, quick formulas.
m Flat map | Root of 1.02, nearly? 1 plus 0.01: 1.01. | Value, slope, bend.

=== ma-convex
i Let a marble go in a bowl. You need not even look, you know where it will be.
s Look at the shape. | Bowl: any start. | Hills: many starts. | Compare where you land.
w global minimum = the deepest point of all | local minimum = the deepest nearby | convex = shaped like a bowl
c Both walk down with the same steps. | The bowl always ends at 1. | The hills end left or right, depending on the start.
u Knowing when to trust an optimiser.
m Bowl and egg box | Is abs(x) convex? Yes, a V is a bowl too. | One bottom or many.

=== ma-markov
i After a sunny day it is sunny with 80 percent. How many days of the year are sunny? One small table knows it.
s Name the states. | Write the chances from each to each. | Multiply day by day. | Read the shares at the end.
w state = where you are | transition = the step from state to state | steady state = the shares that do not change any more
c Each row says where today can lead. | s @ P is one day. | After ten days both starts show two thirds sun.
u Customers who stay or go, queues, text generators, PageRank.
m The frog | 80 percent stay, 20 go, nobody comes back. After two steps? 64 percent. | Only today counts.

=== ma-condition
i You change a measurement in the fourth digit, and the answer jumps from 1 to -4. The sum is right. The question is shaky.
s Compute cond(A). | Large? Look for twins among the columns. | Scale, drop or use ridge. | Shake the input and look.
w condition number = the largest growth of a relative error | stable = small causes, small effects | ridge = a small penalty for large weights
c Both have the exact answer (1, 1). | The same small error is added. | The good one hardly moves, the bad one goes to (-4, 6).
u Regression with similar features, long calculations.
m Almost side by side | Lines y = x and y = 1.001x + 0.001: where? At x = -1. A tiny shift moves it far. | Shake it and look.

=== ma-kl
i You expect rain and it is always dry. Each day you are a little surprised. Add it up, and you have measured how wrong you were.
s Write down truth and belief. | Take the log of their ratio. | Weigh with the truth. | Add.
w KL divergence = extra surprise from a wrong belief | cross-entropy = surprise under your belief | bit = one yes-or-no question
c The mask leaves out what never happens. | A near belief costs little. | Turned around, the numbers are others.
u Losses of classifiers, distillation, watching if data has changed.
m Wrong weather report | p = (1, 0), q = (0.5, 0.5): how many bits? One. | Same: 0. Impossible: endless.

=== ma-tensor
i "Expected (32, 128), got (128, 32)." You will read this sentence often. It is not maths, it is putting things into the right drawer.
s Write down the shape with names. | Say over which axis you add. | keepdims for broadcasting. | Print the shape.
w axis = one direction of the table | broadcasting = small shapes are repeated to fit | einsum = sums written with letters
c Eight sentences, five words, sixteen numbers each. | keepdims leaves a 1, so that it fits again. | einsum makes one 5 by 5 table for each sentence.
u Every line of deep learning.
m Filing cabinet | (4, 1) plus (1, 3): shape? (4, 3). | Name the axes.

=== ma-montecarlo
i During an illness the mathematician Ulam played solitaire and asked how often it works out. Too hard to calculate. So: play a hundred games and count.
s Describe one random try. | Repeat it often. | Count or average. | Give the error too.
w Monte Carlo = answers by random tries | estimate = a number near the truth | standard error = its give or take
c The quarter circle has the area π / 4. | The error becomes ten times smaller with a hundred times more darts. | With 23 people it is already about even.
u Prices with risk, physics, games such as Go, Bayesian statistics.
m Rice on the map | 40 of 100 grains lie in the lake, the map shows 50 km²: how large? About 20. | Try, count, give the error.

=== ma-pca
i Three columns: arm length, leg length and shoe size. You suspect that they all say the same: tall or small. PCA can prove it.
s Take the mean away. | Compute how the columns move together. | Take the eigenvectors, largest value first. | Project onto the first ones.
w covariance = how two columns move together | component = a new axis | explained variance = the share of the spread it holds
c The first two columns come from one hidden size. | eigh gives the smallest first, so we turn the order. | One number holds nearly all, and going back costs little.
u Making tables smaller, pictures of data with many columns, removing noise.
m Flat fish | Points on the line y = x: first direction? (1, 1), and the second has spread 0. | Centre, turn, keep.

=== ma-backprop
i A thousand knobs, and one number says how bad it is. Which knob do you turn, and how far? The answer runs backwards through the machine.
s Forward: write down every result. | At the end: slope of the loss is 1. | Back: multiply with each small slope. | Several ways: add.
w forward pass = calculate the result | backward pass = calculate the slopes | computation graph = the way of the numbers as a drawing
c z, p and loss are the way forward. | Each line back multiplies one small slope. | The tiny step confirms the number.
u Every neural network learns like this. PyTorch does it for you.
m The complaint | L = (3w)², w = 1. Slope? 2·3·3 = 18. | Forward note, backward multiply.

=== mz-orders
i The result says 4.2 trillion customers. There are eight billion people.
w magnitude = the power of ten | estimate = roughly
u Checking results, planning storage and time, and interview questions.
m From afar | 300 x 40,000: 12 million. | Size first, digits second.

=== mz-units
i In 1999 a probe was lost at Mars. One team wrote pounds, the other newtons.
w unit = what the number counts | per = divided by
u Checking formulas, reading regressions, and turning units into each other.
m Jars | 90 km in 1.5 h: 60 km/h. | Calculate with the units, too.

=== mz-logscale
i On the normal chart one sees only the giant. The others lie flat on the ground.
w log = which power? | factor = how many times
u Growth, prices, sizes of files or cities, and training curves.
m Stairs | Middle between 1 and 100 on it: 10. | Steps mean times.

=== mz-doubling
i 7 percent more a year sounds harmless. In ten years it is twice as much.
w exponential = always times the same | double = times 2
u Interest, inflation, growth of users, and computing power.
m Lilies | 12 percent: 6 years. | 72 by percent.

=== mz-meanskinds
i 100 there, 50 back. Average 75? No, 66.7.
w geometric = root of the product | harmonic = for "per" numbers
u Speeds, returns, growth rates, and the F1 score.
m There and back | 60 there, 30 back: 40. | Sum, product, or per?

=== mz-abs
i The weather man is 10 degrees too high, then 10 too low. On average perfect!
w absolute = without a sign | distance = how far
u Judging forecasts, comparing models, and measuring distances.
m Steps | -3, 4, -5: 4. | Bars first, then the mean.

=== mz-round
i "Satisfaction: 83.3333 percent." There were six people.
w significant = digits that mean something | even = 2, 4, 6
u Reports, bills, percentages from small groups, and tables that must add up.
m The board | 3 of 7: 43 percent. | Calculate fully, show briefly.

=== mz-weighted
i Two classes, 80 and 60 points. On average 70? Only if both are the same size.
w weight = how much it counts | average of averages = mostly wrong
u Marks, ratings, prices per kilo, portfolio returns, and attention in networks.
m Seesaw | 1 kg at 2, 3 kg at 4: 3.5. | Times weight, by the sum of weights.

=== mz-inverse
i The model says 12.6. A house for 12.6 dollars? You forgot to undo the log.
w inverse = takes it back | order = the last step goes first
u Turning predictions back into dollars, scaling, and solving equations.
m Socks | y = x / 4 + 1: x = 4 (y - 1). | Backwards, each step turned round.

=== mz-compose
i "It is a deep network." It is a row of small machines.
w compose = put one after the other | layer = one machine in the row
u Networks, data pipelines, and the chain rule.
m Washing | Plus 1, then double, from 5: 12. | Out of one, into the next.

=== mz-sigmoid
i The model calculates 3.7. What sort of chance is that? 98 percent.
w sigmoid = the S curve | logit = the way back
u Logistic regression, the last layer for yes or no, and gates in networks.
m Dimmer | x = 1: about 0.73. x = -1: 0.27. Together 1. | Zero is a half, ends are flat.

=== mz-softmaxtemp
i Three words with 2, 1 and 0 points. Which does it say, and how often?
w softmax = shares out of points | temperature = divider before
u Language models, choosing among classes, and attention.
m Pots | Points 1, 1, 1: a third each. | e, sum, divide.

=== mz-partial
i Too salty and too sweet. You change one thing, taste, then the next.
w partial = only one thing moves | gradient = all of them together
u Training of all models, and questions such as "what if only the price changes?".
m The shower | f = x*y at (2, 5): along x 5, along y 2. | One moves, all others wait.

=== mz-lrtoo
i 5.0, 7.1, 30, 4,000, nan. Good morning.
w diverge = runs away | bend = how curved the valley is
u Choosing the learning rate, and understanding a loss that says nan.
m The swing | f = x*x, step 0.5: in one step at the bottom. | Too small crawls, too large flies.

=== mz-saddle
i The training stands still. Is it the bottom, or only a pass?
w saddle = flat between up and down | bend = second derivative
u Understanding why networks can be trained at all, and why the loss sometimes stands still.
m The pass | f = x*x - y*y at 0: saddle. | Flat is not deep.

=== mz-hessian
i Left, right, left, right. And hardly forwards.
w curvature = bend | condition = ratio of the bends
u Choosing optimisers, scaling data, and understanding zigzag curves.
m Half pipe | Bends 4 and 4: ratio 1, round, easy. | The steepest limits, the flattest lasts.

=== mz-norms
i From A to B: 5 km for the bird, 7 for the taxi.
w norm = a way to measure length | L1 = add up | L2 = squares and root
u Distances, ridge and lasso, clipping of slopes, and checking for errors.
m Bird and taxi | (1, 1, 1): 1.73, 3, 1. | Squares, sums, or the longest.

=== mz-cosdist
i One wrote a page about dogs, one a book about dogs. Similar?
w cosine = 1 same direction, 0 right angle | normalise = make length 1
u Search by meaning, comparing texts, and recommendations.
m Hikers | (1, 1) and (3, 3): 1. | Angle for topic, distance for amount.

=== mz-highdim
i The nearest customer is as unlike you as the farthest.
w dimension = one column | curse = trouble through too many of them
u Neighbour methods, clustering, anomaly detection, and choosing features.
m The street | Cube with 10 parts per side in 6 dimensions: a million boxes. | More dimensions, emptier space.

=== mz-orthog
i You turn "bass" and the volume changes with it. Badly built.
w orthogonal = at a right angle | independent = one tells nothing about the other
u PCA, regressions, planning experiments, and the start of network weights.
m Radio | (2, 1) and (-1, 2): 0, right angle. | Dot product zero, no mixing.

=== mz-lsq
i 1,000 customers, 3 numbers to choose. It cannot fit exactly.
w residual = the gap | least squares = smallest sum of squares
u Linear regression, fitting curves, and calibrating devices.
m Restaurant | Points 1, 3 for a constant: 2. | No hit, but the smallest pain.

=== mz-ridge
i Weight in kilos: +40. Weight in pounds: -17. What nonsense.
w ridge = a price on squares | shrink = pull towards zero
u Regressions with many or similar columns, and weight decay in networks.
m The cart | Price very high: weights? Nearly 0. | A little wrong, much calmer.

=== mz-lagr
i 100 dollars, two channels. Where does the last dollar go?
w constraint = a limit | multiplier = worth of one more
u Budgets for adverts, portfolios, support vector machines, and planning.
m Two gardens | At the best point, gain per dollar is 0.25 in both. | Same gain at the edge.

=== mz-integral2
i The speedometer knows only now. How far have you come?
w integral = all strips added | density = chance per width
u Ways from speeds, energy from power, chances from densities, and AUC.
m Water meter | Triangle: 2 h, up to 40: 40 km. | Height times width, all strips.

=== mz-random-walk
i Is the price rising, or is it only staggering?
w walk = add up steps | typical = in most cases about
u Share prices, errors of means, diffusion, and judging whether a trend is real.
m On the way | 10,000 steps: 100. | Root of the number of steps.

=== mz-poisson
i On average 3 calls an hour. How many people must sit there?
w Poisson = number of rare things in a time | independent = they do not know of each other
u Calls, faults, goals in football, clicks per minute, and staff planning.
m Raindrops | Mean 1: none in 37 percent. | One number, whole picture.

=== mz-expwait
i Every 20 minutes on average. You have been standing for 40.
w memoryless = the past does not count | rate = how many per time
u Waiting times, time to the next failure, and simulations of queues.
m The taxi | Mean 10, longer than 10: 37 percent. | Many short, few long, no memory.

=== mz-lln
i The casino trembles at one lucky guest. Not at a thousand.
w average = sum by number | settle = come closer
u Surveys, tests, insurance, and simulations.
m Guests | 100 throws, 1,000 throws: which mean is surer? The second. | Many calm the mean.

=== mz-jensen
i Plan for average demand, and you lose money on both sides.
w bent = not a straight line | swap = change the order
u Prices predicted as logarithms, risk and insurance, and averages of rates.
m Oven and ice | Root of the mean of 0 and 100: 7.1. Mean of the roots: 5. | Bent means: first apply, then average.

=== mz-odds
i The test is good, positive, and you are still probably healthy.
w odds = for against against | factor = how much a clue is worth
u Medical tests, bets, logistic regression, and weighing clues.
m The bet | 1 to 9, factor 9: 1 to 1, 50 percent. | Old odds times factor.

=== mz-entropyq
i I am thinking of a number from 1 to 1,000. You need ten questions.
w bit = one yes-or-no answer | entropy = doubt in bits
u Decision trees, compressing files, and passwords.
m Twenty questions | A fair coin: 1 bit. A coin with two heads: 0. | Halve, halve, halve.

=== mz-crossent
i "100 percent certain!" And wrong.
w cross-entropy = mean price | honest = say what you believe
u Training classifiers and language models, and judging weather forecasts.
m The bet | 0.5 for each of two: 0.69. | Wrong and sure is dear.

=== mz-matrixshape
i "mat1 and mat2 shapes cannot be multiplied (32x10 and 4x10)".
w shape = rows and columns | inner = the ones that touch
u Networks, regressions, and every strange error from NumPy or PyTorch.
m Domino | (1, 7) times (7, 1): one number. | Inner equal, outer stays.

=== mz-linmap
i Four numbers, and the cat stands on its head.
w linear = lines stay lines, zero stays zero | column = new place of an arrow
u Turning and stretching pictures, understanding layers, and PCA.
m Rubber cloth | (3, 0) and (0, 3): three times larger. | Two arrows tell everything.

=== mz-trace-cov
i 1,000 people, two columns, four numbers. And you know the shape of the cloud.
w covariance = do they go together? | variance = width squared
u PCA, portfolios, odd points in several columns, and Gaussian models.
m The cigar | Var 4 and 9, cov 3: correlation 0.5. | Width, width, tilt.

=== mz-fourier2
i You hear a chord. Your ear knows: C, E, G.
w frequency = waves per second | spectrum = how loud each is
u Sound, vibrations of machines, heartbeats, and yearly or weekly rhythms in data.
m Prism | One value per hour: shortest visible wave? 2 hours. | Mixture in, list of waves out.

=== mz-conv1
i The same small question, asked at each place.
w kernel = the row of weights | slide = go one further
u Smoothing curves, finding edges in photos, sound, and convolutional networks.
m The stamp | Weights 1/2, 1/2 on 2, 4, 8: 3 and 6. | Lay on, multiply, add, on.

=== mz-graphsm
i A does not know C. But both know B.
w adjacency = who is connected | path = a way along the edges
u Friends, links between pages, molecules, and recommendations.
m Friend of a friend | Diagonal of A squared = number of friends. | Times itself: one step more.

=== mz-recur
i Each month 10 percent of the users leave and 20 new ones come. Where does it end?
w recurrence = a rule from the last to the next | rest = nothing changes any more
u Members, medicine in the blood, savings, warming up, and simple forecasts.
m Bathtub | 0.8 and 30: 150. | Rule, repeat, rest.

=== mz-combsmart
i The page demands a capital letter, a digit and a sign. Better: four more letters.
w product rule = multiply the choices | bits = how often halved
u Passwords, codes, tuning of models, and counting possibilities.
m The lock | 10 digits, 4 places: 10,000. | Places beat signs.

=== mz-inclusion
i Newsletter reaches 6,000, app 5,000. Together 11,000? Only without overlap.
w union = at least one | overlap = in both
u Reach of adverts, chances with "or", and counting customers.
m Guest lists | 12 and 9 guests, 4 on both: 17. | Add, take off the double.

=== mz-condprob
i The bus is late 1 time in 5. But today it is raining.
w given = only count these rows | independent = the filter changes nothing
u Medical tests, risks for groups, and every filter in a dashboard.
m Filter | Late given dry: 10 / 150 = 7 percent. | Filter first, then share.

=== mz-birthday
i Bet that two in this room have the same birthday. You will mostly win.
w collision = two get the same | pair = any two
u Random ids, hashes, coincidences in the news, and a nice bet at a party.
m Any two | 10 people: 45 pairs. | Pairs grow with the square.

=== mz-simpson
i Both rows say A. The sum says B.
w paradox = seems to contradict itself | mixture = shares of the groups
u Hospitals, schools, admissions, prices, and tests of a new page.
m Climbers | What could be the hidden group in your last average? | Look into the groups.

=== mz-regmean
i The magazine shows the best player on its cover. Next season he plays normally.
w regression = going back to the middle | luck = the part that does not repeat
u Sports, shops, exams, treatments, and praise or blame at work.
m The jump | Half skill, half luck: from +2 to about +1. | Extreme now, normal next.

=== mz-sig-notation
i Greek letters. You skip the line. And that is where everything was.
w index = which one | hat = estimated
u Papers, textbooks, documentation, and turning a formula into code.
m Sheet music | Say aloud: sum of x by n. That is the mean. | Signs are only short words.

=== mz-lipsch
i One dot in the picture changes, and the cat becomes a toaster.
w limit = the most it can grow | clip = cut to a length
u Deep and recurrent networks, stable training, and protection against tricks.
m Whispering | Factor 2, 10 layers: 1,024 times. | Chains multiply, near 1 is calm.

=== mz-gauss2d
i No single value is strange. Together they are.
w Mahalanobis = distance measured by the spread in that direction | tilted = the columns go together
u Finding odd rows, checking sensors, and quality control.
m Tall and light | Along the cigar far is fine, across it is odd. | Look at the pair, not the parts.

=== mz-fixedpoint
i Three presses, eight right digits of the root of 2.
w fixed point = goes in and comes out the same | converge = come together
u Roots, k-means, PageRank, and solving equations by computer.
m Calculator | x = x / 2 + 3: rest at 6. | In, out, in, out, still.

=== mz-proofidea
i The formula gives primes. For 0, 1, 2 ... up to 39. Then not.
w counterexample = a case that does not fit | conjecture = a guess not yet proven
u Testing code, judging claims, and thinking clearly in discussions.
m The key | Refute: "The mean is always one of the values." | Look for the one that breaks it.
`);
