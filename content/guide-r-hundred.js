/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== r-first
i Other languages learned to handle data later. R was born with a table in its hand.
s Choose a name. | Draw the arrow. | Put values together with c(). | Ask questions: mean, length, max.
w vector = values of one kind in a row | <- = gives the thing on the right a name | c() = puts values together
c c() builds a vector of four marks. | mean and length look at all of them. | A comparison gives TRUE or FALSE for each.
u Statistics, biology, medicine, public offices, newspapers.
m Pour once | c(3, 5) * 2 is 6 10. | One line, all values.

=== r-types
i You wrote "12" and want to add 1. R shrugs: that is a word.
s Ask class(x). | Turn it with as.numeric or as.character. | Use factors for fixed groups.
w class = the kind of a thing | factor = text with fixed groups | level = one of these groups
c class tells the kind. | Mixing makes three texts. | table counts also the level that never appears.
u Reading files: numbers that arrive as text are the first problem every time.
m Egg box | c(5, TRUE) is 5 1. | One vector, one kind.

=== r-index
i Coming from Python? Two surprises wait here: counting starts at 1, and minus means "without".
s Open the brackets. | Say which: place, name or condition. | Use minus to leave out.
w index = the place in a vector | logical index = TRUE or FALSE for each value | which() = the places where it is TRUE
c The vector has names. | Brackets take a place, a name or a condition. | names(...) asks who the youngest is.
u Filtering in every script.
m Guest list | x <- c(4, 8, 15). x[x > 5] is 8 15. | From 1, and minus is without.

=== r-frame
i Python needs a library for tables. In R a table is as normal as a number.
s Build it or read it. | Look with str and summary. | Take a column with $. | Filter with a condition before the comma.
w data frame = a table of equal long columns | str = shows how a thing is built | summary = smallest, middle, average, largest
c data.frame puts two columns together. | The condition before the comma picks rows. | A new column is made by writing to it.
u Every analysis starts like this.
m Paper with columns | df[2, ] is row 2, df[, 2] is column 2. | Rows, comma, columns.

=== r-read
i One guest leaves the field empty, and the average of the whole table turns into NA. R is not rude. It is honest.
s Read. | Look at the kinds. | Count gaps per column. | Decide what to do with them, and say so.
w NA = not available, a gap | na.rm = leave out the gaps | complete case = a row without gaps
c The text plays the role of a file. | mean gives NA until you leave the gap out. | as.Date makes real dates, so you can subtract them.
u Surveys, clinic data, exports from any program.
m The empty field | sum(c(1, NA)) is NA. | First ask who is missing.

=== r-fun
i The third time you copy the same five lines, stop. Give them a name.
s Write it for one case. | Put it into function(). | Give defaults. | Try it with a gap.
w argument = an input of a function | default = the value if you give none | sapply = run it for each item
c to_f works on three values at once. | describe removes gaps first and returns three numbers. | sapply runs it for two columns of a built-in table.
u Reports that come every month, checks, plots in house style.
m Coffee machine | f <- function(a, b = 2) a^b. f(3) is 9. | Last line out.

=== r-group
i Which cars drink least: those with 4, 6 or 8 cylinders? The table has 32 cars. The answer has three lines.
s Say what you measure. | Say by what you group. | Choose mean, median or count. | Add the size of the groups.
w ~ = is explained by, or: for each | aggregate = one row per group | prop.table = shares instead of counts
c aggregate gives a mean for each number of cylinders. | table counts two properties against each other. | order with a minus sorts from large to small.
u Sales per shop, results per class, side effects per dose.
m Washing by owner | Heights by gender: height ~ gender. | Measure left, groups right.

=== r-plot
i One line of code and you see at once what 32 rows of numbers hide.
s What is the question? | Choose the command. | Name the axes with units. | Write the message on top.
w scatter plot = one point per row | histogram = counts per range | box plot = middle, box for half of the values, whiskers
c plot draws the points and the texts. | abline adds the fitted line. | cor gives the strength as a number, close to -0.87.
u First looks, checking a model, reports.
m Pencil first | Ages of 200 people: which picture? hist. | Question first, picture second.

=== r-tidy
i fry(cut(wash(carrots))). You read it from the inside out. With the pipe you read it like a recipe.
s Start with the table. | One verb per line. | Read it aloud with "and then". | Run it line by line.
w pipe = hands the result to the next step | verb = a function for one action on a table | tidyverse = a family of packages that fit together
c Each line takes the table from the line above. | n() counts the rows of a group. | desc sorts from large to small.
u Most modern R code looks like this.
m Wash, cut, fry | Say it as a sentence: take x, keep a over 1, sort by b. | And then, and then.

=== r-gg
i Newspapers all over the world draw their charts with it. The idea behind it: a picture is a sentence with a grammar.
s Table and aes. | Add one geom. | Look. | Add groups, then text.
w aes = which column goes to which property | geom = the shape that is drawn | facet = a small picture for each group
c aes links columns with x, y and colour. | Each + adds a layer. | labs says what one should see.
u Papers, dashboards, news.
m Glass plates | Points for height and weight, coloured by gender: x, y, colour. | Columns inside aes, fixed things outside.

=== r-ttest
i Manual or automatic: which car goes further? One line, and R writes you half a page. Read it from the end.
s Say what you compare. | Choose the test. | Read the difference and its interval. | Then p.
w p-value = how often chance alone gives this much | confidence interval = where the true difference probably lies | Welch = a t-test without the assumption of equal spread
c The formula says: mpg for each kind of gearbox. | conf.int takes the interval out of the result. | prop.test compares 120 and 150 clicks out of 2,000.
u Experiments, medicine, quality control.
m The judge | Interval from -11 to -3: is there a difference? Yes, at least 3. | Size first, then sureness.

=== r-lm
i One line of code from 1993, and behind it nearly all of empirical science.
s Write the formula. | Fit. | Read the weights with their units. | Look at the errors. | Predict with an interval.
w coefficient = the change of y per unit of x | residual = what the line misses | prediction interval = where one new value will probably lie
c The formula takes two columns. | summary prints weights, errors and p-values. | predict gives an interval for a new car.
u Prices, doses, demand, any "how much per".
m Craftsman's bill | y = 20 + 3x: what does 3 mean? Per unit of x three more. | Weight, sureness, errors.

=== r-glm
i Will the patient get well, yes or no? A straight line would promise 140 percent.
s What kind of thing is y? | Choose the family. | Fit. | exp() for the reading, response for chances.
w odds = chance for divided by chance against | odds ratio = by what the odds are multiplied | link = the bend between line and chance
c The model says how likely a manual gearbox is at each weight. | exp turns the weight into an odds ratio. | The table compares truth and guess.
u Medicine, credit, clicks, counting accidents.
m Dimmer | Chance 0.8: odds? 4 to 1. | exp to read, response to predict.

=== r-shape
i Half of all work with data is turning tables. The other half is noticing that you have to.
s What is one measurement? | Give each its own row. | Join by a key. | Count rows before and after.
w key = the column that belongs to both tables | long = one row per measurement | left join = keep all from the left
c reshape makes four rows from two. | tapply can now add up by week. | merge finds a town only for Ana.
u Surveys, sensors, exports from spreadsheets.
m Timetable | 3 people, 4 weeks: how many rows in the long form? 12. | One row, one measurement.

=== r-apply
i 1,000 times 30 dice, average each. In R that is one line, and you can read it aloud.
s Write the function for one. | Choose what to go over. | Collect.
w replicate = do it n times | vapply = like sapply, with a promise about the shape | matrix = numbers in rows and columns of one kind
c nchar counts letters for each word. | 1 goes along rows, 2 along columns. | The spread of the means is close to 1.71 / sqrt(30).
u Simulations, many files, many models.
m Stamp and letters | sapply(1:3, function(i) i^2): 1 4 9. | Same thing, many times.

=== r-string
i Phone numbers in seven spellings. Throw out what is not a digit, and suddenly all look alike.
s Look at five real examples. | Ask with grepl. | Replace with gsub. | Check what is left over.
w pattern = a description of texts | regular expression = the language for patterns | vectorised = works on all values at once
c The pattern [0-9] is any digit, with ^ any other character. | sprintf fills texts and numbers into a form. | strsplit cuts at each comma, also between two of them.
u Cleaning names, codes, addresses.
m Scissors and glue | gsub("a", "o", "banana"): bonono. | Ask, replace, check.

=== r-date
i "05/03/26": fifth of March or third of May? Two people read it, and one of them misses the flight.
s Say in which form it comes. | Turn it into a real date. | Check the smallest and largest. | Calculate.
w format = the pattern of a date as text | POSIXct = date with time | difftime = difference in a unit you choose
c The format tells R where day, month and year stand. | format makes a label for each month. | difftime counts the hours.
u Time series, ages, deadlines.
m Photo of a clock | Days from 1 to 31 January: 30. | Text in, date out, then calculate.

=== r-sim
i 23 people in a room. Do two share a birthday? You could think hard. Or invite 5,000 rooms.
s Write one round. | Repeat it with replicate. | Look at mean and quantiles.
w replacement = put it back before the next draw | bootstrap = draw again from your own data | quantile = the value below which a share lies
c Each round asks if any of 23 birthdays is double. | The bootstrap gives an interval for a median. | The last line shows p, q and d.
u Power of experiments, risks, checking a formula.
m Simulator | How do you simulate 10 coins? sample(0:1, 10, replace = TRUE). | One round, many times.

=== r-cluster
i 150 flowers, four measurements. R finds three kinds without knowing that there are three kinds. Nearly.
s Scale. | Look with PCA. | Group with two methods. | Do they agree?
w scale = mean 0, spread 1 | hierarchical clustering = join the nearest, step by step | nstart = number of random starts
c The first direction holds 73 percent of the spread. | The table compares clusters with the real species. | Two methods agree on most flowers.
u Customer groups, genes, exploring new data.
m Box of buttons | Height in m and weight in g: which one rules without scale? Weight. | Scale, look, group.

=== r-list
i Open a model with $ and you find everything it ever knew. It is only a box with labels.
s Look at the names. | Double brackets for the inside. | str when you are lost.
w list = a container for different things | nested = a list inside a list | do.call = call a function with a list of inputs
c The person holds a name, marks and another list. | A fitted model is a list too. | split, lapply and rbind: the pattern for work per group.
u Model results, data from the web, settings.
m Train | x <- list(a = 1:3). x[["a"]][2] is 2. | One bracket: wagon. Two: cargo.

=== r-ts
i Flights in the 1950s: more each year, most in July. Can you guess 1959 and 1960 from the years before?
s Look at it. | Take it apart. | Hold back the end. | Beat the simple guess.
w season = a pattern that comes back | stl = splits into trend, season, rest | ARIMA = learns from past values and past errors
c The series is split after taking logs. | Two years are held back. | Three guesses are compared by their mean error.
u Demand, energy, visitors.
m Melody and rhythm | Sales 100, 120, 100, 120: what comes next? 100. | Hold back the end, beat last year.

=== r-ml
i Nearest neighbours in four lines of base R, without a library. If you can write it, you understand it.
s Split. | Fit on the first part. | Judge on the second. | Repeat with other parts.
w fold = one part of the data | cross-validation = each part is the test once | confusion table = said against true
c The function finds the five nearest flowers and lets them vote. | The table shows where it errs. | Five rounds give five errors and their mean.
u Everywhere you want to trust a number.
m Unseen questions | 150 rows, 5 folds: how many in each test? 30. | Fit here, judge there.

=== r-report
i On the first of each month you copy twelve numbers into a document. This year you will do it twelve times. Or never again.
s Write the text. | Put code where a number or picture belongs. | Render. | Next month: only new data.
w reproducible = anybody gets the same result again | render = make the finished document | chunk = a block of code in a text
c The head holds title and settings. | Inline code puts a number into the sentence. | The last line makes the report for another month.
u Monthly reports, papers, course material, websites.
m Window letter | Which numbers in your last report were typed by hand? | One file, one button.

=== r-tidyeval
i 40 million rows and a laptop that groans. Two lines later it is quiet again.
s How many rows? | Does it fit into memory? | Choose the tool. | Read only the columns you need.
w in place = without making a copy | Parquet = a file format in columns | lazy = is calculated only when needed
c fread reads quickly, one bracket filters, sums and groups. | open_dataset looks at a folder of files. | collect brings only the small result.
u Logs, transactions, sensors.
m Letters and van | 5 columns of 200: what do you read? Only the 5. | Rows, what, for each.

=== r-pkg
i You already wrote good functions. They only live in the wrong place.
s Make the folder with usethis. | Move functions into R/. | Write help above them. | Add tests. | Check.
w DESCRIPTION = the card of the package | export = make a function visible to users | CRAN = the public library of R packages
c create_package makes the folder. | The lines with #' become the help page. | The test checks one greeting.
u Teams, research, your own tools.
m Labelled case | Which three functions do you use in every project? | One home for tools.

=== r-py
i Five kilos of books say which one is better. Meanwhile people who know both have gone home.
s Take a small analysis you know. | Write it in the other language. | Compare the results. | Keep a list of pairs.
w reticulate = the bridge from R to Python | idiom = the natural way to say it in a language
c Each line has a twin in the table above. | The minus and the counting from 1 are the traps.
u Teams, reading papers, choosing a tool.
m Fork and chopsticks | len(x) in R? length(x). | Same rice.

=== r-ifelse
i 10,000 temperatures should become "cold", "mild" and "warm". You do not want to ask 10,000 times yourself.
s One decision: if. | A column: ifelse. | Ranges: cut. | Think about gaps.
w condition = something that is TRUE or FALSE | vectorised = works for all values at once | NA = not available, a gap
c ifelse gives four answers, the gap stays a gap. | cut needs breaks and labels. | if decides which line runs.
u New columns, groups by age or price.
m Doorkeeper and stamp | ifelse(c(1, 5) > 3, "a", "b"): b, a. | One: if. Many: ifelse.

=== r-loop
i How many years until 100 become 200 with 5 percent? Nobody knows how often to repeat. while does not have to know.
s Known number: for. | Until something happens: while. | Whole column: no loop. | Use seq_along.
w loop = repeated lines | cat = print without the [1] | seq_along = 1, 2, 3 … as long as x is
c total grows with every round. | The money doubles after 15 years. | sum does the first loop in one word.
u Many files, simulations, slow web pages.
m Bags or trolley | for (i in 1:3) i^2 gives? 1, 4, 9. | First look for a function that takes it all.

=== r-factor
i Your chart shows the answers "often, never, rarely, always". Everything is right, and nobody can read it.
s Look at the values with table. | Write the levels in your order. | Make the factor. | Table and plot follow.
w factor = a text with a fixed list of values | level = one allowed value | table = count each value
c The first table is in the order of the alphabet. | The second follows the levels. | Inside, a factor is only 1, 2, 3 with names.
u Surveys, sizes, school marks, groups in models.
m The rail | levels = c("b", "a"): as.integer of "a"? 2. | Levels are the order.

=== r-seq
i You need the x values for a curve, a hundred of them, between 0 and 1. Nobody types them.
s Count: colon. | Steps: seq by. | Points: seq length.out. | Copies: rep.
w vector = a row of values of one kind | by = the step | length.out = how many
c 10:7 counts backwards. | each and times repeat in different ways. | The last two lines show the trap with the colon.
u Axes, designs of experiments, test data.
m Stamp, ruler, copier | seq(1, 9, by = 2): 1 3 5 7 9. | Brackets around n - 1.

=== r-help
i "Error in x + 1 : non-numeric argument to binary operator." It sounds angry. It only says: x is a text.
s Read the error after the colon. | str on everything in that line. | Look at the help page. | Make a small example.
w str = structure, what a thing is made of | argument = what you give to a function | package = a box of functions
c c() with one text makes all of them texts. | The x becomes a gap, NA. | args shows what a function wants.
u Every day, for beginners and for old hands.
m Which car? | str(5L): int 5. | First str, then think.

=== r-matrix
i Sales of two things on three days. A small table where all is numbers. That is a matrix.
s Fill it. | Check the direction. | Give names. | apply over rows or columns.
w dim = the number of rows and columns | transpose = rows become columns | byrow = fill row by row
c The two outputs show both ways to fill. | With names you ask in words. | t(m) %*% m compares each day with each day.
u Linear algebra, pictures, distances, heat maps.
m Egg box | matrix(1:4, 2)[1, 2]: 3. | 1 rows, 2 columns.

=== r-join
i Names are in one file, purchases in another. The only bridge is a number.
s Find the key. | Is it unique on one side? | Join and keep the left. | Count the rows.
w key = the column that links | left join = keep all of the left | rbind = put rows below
c Customer 9 has no name and disappears. | With all.x Leo stays, with a gap. | From 3 rows come 4, because Ana is there twice.
u Nearly every analysis with more than one table.
m Index cards | a has keys 1, 2, b has 2, 2, 3. merge gives? 2 rows. | Count before, count after.

=== r-missing
i Ten thermometers, one is broken. How warm is it on average? Either you say "unknown", or you say how you handled it.
s Count the gaps in each column. | Ask why they are there. | Drop, fill or keep, and write it down. | na.rm = TRUE for single sums.
w NA = not available | na.rm = remove gaps before calculating | complete.cases = rows without a gap
c sum gives NA, mean with na.rm gives 7. | colSums counts the gaps in each column. | At the end the gap is filled with the median.
u Every real data set.
m Sealed envelope | mean(c(2, NA, 4), na.rm = TRUE): 3. | Unknown stays unknown until you decide.

=== r-anova
i Three kinds of soil, 36 plants. One bed looks taller. But plants differ anyway.
s Look at means and a boxplot. | aov with formula. | Read F and p. | Tukey for pairs.
w between = difference of the group means | inside = differences within a group | F = between divided by inside
c The formula reads: cm explained by soil. | summary shows F and the p-value. | Tukey shows that mix is taller than both others.
u Experiments with three or more versions.
m Three choirs | Means 10, 10, 10: F? Close to 0. | First if, then which.

=== r-chisq
i 30 of 50 bought on the new page, 15 of 50 on the old one. Luck or better page?
s Make a table of counts. | Look at the shares. | Run the test. | Look where the gaps are.
w expected = what you would see without a link | independent = no link | p-value = how often chance alone does this
c prop.table with 1 gives shares per row. | Expected are 22.5 and 27.5. | The p-value is far below 0.05.
u A/B tests, surveys, medicine.
m Umbrellas | Rows 10/10 and 20/20: is there a link? No, the same shares. | Counts, not percents.

=== r-cor
i More storks, more babies. The numbers are real. The link has another name: the countryside.
s Draw it first. | Compute cor. | Curve or outliers? Spearman. | Look for a third thing behind it.
w correlation = moving together | Spearman = correlation of the ranks | confounder = the hidden third thing
c Heavy cars go fewer miles: -0.87. | x and x squared: 0, although one follows from the other. | Spearman sees that both always rise.
u First look at a new data set, choosing features.
m Two dancers | x = 1, 2, 3 and y = 6, 4, 2: -1. | Draw it before you believe it.

=== r-dplyr
i "Take the strong cars, compute kilometres per litre, per number of cylinders, best first." Read the code: it is the same sentence.
s Say the question in one sentence. | One verb for each part. | Join them with the pipe. | Read it aloud.
w verb = a function for one job | pipe = "and then" | tibble = a data frame with a nicer print
c The first block is dplyr, the second plain R. | aggregate does group_by and summarise in one. | order with minus sorts from large to small.
u The daily bread of analysts who use R.
m Kitchen line | "Average price per town, only 2026": filter, group_by, summarise. | One verb, one job.

=== r-ggmore
i Two charts with the same data. One says "mpg by wt". The other says "Heavy cars need more fuel". Which one do you remember?
s Choose data and axes. | Add a geom. | Split into facets. | Write the message as title.
w geom = the kind of mark | facet = a small chart for one group | aes = which column goes where
c The first block needs ggplot2 on your computer. | The second draws the same with plain R here. | xlim and ylim keep the axes the same.
u Reports, papers, slides.
m Caption | Title for falling sales? "Sales fell by a third since May." | Few colours, many small charts.

=== r-functional
i You compute mean, spread and range, for ten columns. Thirty lines, or one list of functions and one line.
s Write a small function. | Hand it over without brackets. | Let Map, Filter or Reduce repeat it. | Keep it readable.
w closure = a function with memory of its birthplace | anonymous = without a name | accumulate = show the steps in between
c add makes functions. | accumulate shows 1, 3, 6, 10, 15. | sapply calls each function of the list.
u Own tools, many models in a row, tidy code.
m Ovens | twice <- function(f) function(x) f(f(x)). twice(sqrt)(16): 2. | Hand it over without brackets.

=== r-error
i 200 files at night. File 17 is broken. In the morning you want 199 results and one clear note, not one error at 2 o'clock.
s Check the input first. | stop with a clear sentence. | tryCatch around one file, not around all. | Write down what failed.
w tryCatch = try, and if it fails do this | condition = message, warning or error | stopifnot = go on only if all is TRUE
c stopifnot checks the kinds first. | conditionMessage takes the sentence out of the error. | Instead of stopping you get NA.
u Night runs, web pages, packages.
m The fuse | stopifnot(2 > 3): error. stopifnot(TRUE): nothing. | Loud and early.

=== r-regex
i Dates, order numbers and jokes in one field. A person sees at once what is what. A pattern can too.
s Look at ten examples. | Describe the shape. | Put brackets around what you want. | Count what did not fit.
w regex = short for regular expression | group = a part in brackets | greedy = takes as much as it can
c The first line pulls out the dates. | sub keeps only the order number. | gsub with three groups turns the date around.
u Log files, addresses, cleaning of columns.
m Sieve | Which fits ^a.*z$ : "abcz" or "zaa"? abcz. | Shape, brackets, back.

=== r-mixed
i Reaction time gets worse with each night without sleep. Six people, ten days. Some are always quick, some always slow.
s Ask: what belongs together? | Draw one line per person. | Own start for each person. | Own slope too, if the lines cross.
w random effect = differences between groups that come from a bell | fixed effect = the effect for all | repeated measures = the same unit several times
c Each person gets an own start value. | Both ways find about 10 ms per day. | With the person in the model the error is much smaller.
u Medicine, schools, users with many visits.
m Race | 5 plants, 8 leaves each. How many independent? 5. | Who belongs together?

=== r-bayes
i 9 of 12 people like the new tea. Is it better than half? You would like to say how sure you are, in plain words.
s List the possible values. | Write the prior. | Multiply with the fit. | Divide by the sum, and read.
w grid = the list of tried values | credible interval = holds the value with this chance | dbinom = chance of k hits in n tries
c dbeta(2, 2) means: rather in the middle. | The best value is 0.71, a little below 9 of 12. | The last line is the chance to be above one half.
u Small samples, A/B tests, decisions with costs.
m Lost key | Prior equal, data 3 of 3. Best value? 1. With a prior in the middle: less. | Before times fit.

=== r-functions2
i You write summary for a table, a model, a number. Always the same word, always the right answer. Who does the sorting?
s Make a list. | Give it a class. | Write print.yourclass. | Write summary.yourclass.
w S3 = the simplest object system of R | method = the function for one class | generic = the one that chooses
c structure puts the label on the list. | Typing t1 calls print.trip. | A linear model has the class "lm".
u Your own packages, reading other people's code.
m Sticker | plot(x) with class "map" calls? plot.map. | Label, dot, method.

=== r-shiny
i "What if we take 20 instead of 10?" asks the boss, five times. Give him the slider.
s Think: what should one be able to move? | Write the ui. | Write what is shown. | Share it.
w reactive = follows its inputs by itself | ui = user interface, the page | server = the calculating part
c sliderInput has the name n. | renderPlot uses input$n, so it runs again when n moves. | shinyApp puts both together.
u Tools for colleagues, teaching, dashboards.
m Table calculation | A text field "name" and a greeting: which part writes "Hello"? The server. | Page and brain.

=== r-speed
i Your script takes an hour. In 59 minutes of it, it copies.
s Measure with profvis. | Prepare the place. | Work on whole columns. | data.table or C++ for the rest.
w vectorise = work on whole columns | profile = measure each line | Rcpp = C++ inside R
c grow copies in every round. | ready has its place from the start. | identical says: the same result.
u Simulations, large tables, reports that run every hour.
m Moving house | 10,000 values, growing: about how many copies? 50 million. | Measure, prepare, whole columns.

=== rr-vecthink
i You wrote a loop with six lines. In R it is one word.
w vector = a row of values of one kind | recycle = repeat the shorter one
u Everything in R: cleaning columns, counting, and calculating.
m The stamp | c(1, 2) * 10: 10 20. | Whole row at once.

=== rr-names
i The third value is ... which one was that again?
w named = with a label on it | lookup = find by name
u Replacing codes, small look-up tables, and colours for groups in charts.
m Hooks | names(price) gives the three words. | Ask by name, not by number.

=== rr-seqalong
i No customers today. The loop greets two of them.
w along = in the length of it | empty = no elements
u Loops over files, groups or rows that may be missing on some days.
m The postman | seq_len(0): nothing. | Along, not 1 to length.

=== rr-tablefun
i How many of each? In R that is one word with five letters.
w cross table = counts for two columns | share = part of the whole
u The first look at a column, surveys, and comparing groups.
m Beer mat | table(c(1, 1, 2)): 1 twice, 2 once. | One column: tally, two: cross.

=== rr-cutbins
i Is 18 a child or an adult? The computer wants to know exactly.
w break = border | label = name of the drawer
u Age groups, price classes, and marks from points.
m Eggs | Four borders make three drawers. | Borders, names, which side.

=== rr-orderrows
i You sorted the marks. Now Ben has Ana's mark.
w order = the row numbers in the right sequence | decreasing = from large to small
u Rankings, reports, and choosing the first ten.
m Chairs | order(c("b", "a")): 2 1. | Order, then pick rows.

=== rr-dupes
i 1,000 customers, 940 people.
w duplicated = already seen | unique = each once
u Customer lists, forms that were sent twice, and before each join.
m The doorman | How many different: length(unique(x)). | First stays, repeats go.

=== rr-applytap
i The mean per shop. One line, no package.
w group = rows with the same sign | FUN = the function to apply
u Mean per shop, largest value per person, and number of rows per group.
m Jars | Group sizes: tapply(x, g, length). | Values, groups, what to do.

=== rr-strsplit
i A column "Ana;17;Rome". You need three.
w split = cut at a sign | collapse = all into one
u Cleaning names and codes, building sentences for reports, and file names.
m Scissors | paste(c("x", "y"), collapse = "+"): "x+y". | Cut gives a list, glue gives a text.

=== rr-ifelsevec
i "the condition has length > 1". You used the wrong if.
w condition = a yes-or-no question | vectorised = for each value
u New columns such as "high" and "low", replacing values, and cleaning.
m The machine | abs without abs: ifelse(x < 0, -x, x). | if for one, ifelse for many.

=== rr-listcols
i The web answers with 200 lines of brackets.
w nested = boxes in boxes | str = show the structure
u JSON from services, results of models, and settings.
m Boxes | a$user$tags[2]: "sql". | First str, then step by step.

=== rr-dodo
i 80 columns. In which ones is something missing?
w across = over the columns | numeric = made of numbers
u The first check of a table, and the same cleaning for many columns.
m The inspector | Largest per column: sapply(d[num], max). | Table = list of columns.

=== rr-pipe
i round(mean(sqrt(abs(x))), 2). Read from the inside out, please.
w pipe = pass on | native = built in
u Cleaning tables step by step, with base R and with dplyr.
m Recipe | sum(1:3) as a pipe: first 1:3, then sum(). | First this, then that.

=== rr-lambda
i You need plus 3 per cent. Once. Does that need a name?
w anonymous = without a name | lambda = the same thing, older word
u sapply, Map, Reduce, and small steps in a pipe.
m Scrap | Text length each: sapply(w, \(s) nchar(s)). | Backslash, input, what comes out.

=== rr-replicate
i The formula is not at hand. The dice are.
w replicate = repeat | seed = starting point of chance
u Checking formulas, games, risks, and power of a test.
m Playing | Three coins, all heads: true is 12.5 percent. | Once by hand, then many times.

=== rr-merge-check
i 3 orders went in, 4 came out. Sales are up!
w key = by which one joins | all.x = keep everything on the left
u Every join of two tables.
m Two lists | Which rows are lonely? is.na(m$town). | Unique before, count after.

=== rr-dateseq
i "2026-9-1" comes after "2026-10-1". As text, yes.
w format = how it is written | by = step
u Deadlines, ages, days since the last purchase, and monthly reports.
m Calendar | Days from 1 May to 1 June: 31. | Text, date, then count.

=== rr-readfix
i 1,5 plus 2,75 is an error. In Europe, too.
w sep = between the columns | dec = the decimal sign
u Files from offices, banks and old machines.
m Handwriting | Which option for "n/a"? na.strings. | Tell it how the file is written.

=== rr-colorsgg
i You wanted blue. The points are red and the legend says "blue".
w scale = translation from value to colour | hero = the line that matters
u Charts in reports, theses and slides.
m Spotlight | Twelve countries, one question: how many colours? Two. | Amount, kinds, or one hero.

=== rr-facetgg
i Which of the twelve lines is Lisbon? Exactly.
w facet = one picture of many | free = each with its own axis
u Regions, products, patients, and any chart with more than five lines.
m Stamps | facet_grid(year ~ shop): rows years, columns shops. | One group, one picture.

=== rr-ggsave
i On your screen perfect. On the poster 40 fat dots.
w dpi = dots per inch | device = kind of file
u Theses, papers, slides and posters.
m The frame | 10 cm at 300 dpi: about 1,181 dots. | Size first, then sharpness.

=== rr-lmdiag
i plot(m). Four pictures, and nobody has ever told you what they show.
w residual = gap | Cook = how much one point pulls
u After every regression, before you write about its numbers.
m The doctor | Which two cars pull most? Look at rows 49 and 23. | No shape is good.

=== rr-factorlev
i The chart begins with April, then August, December ...
w level = an allowed value, in order | reference = the one compared with
u Months, weekdays, sizes S, M and L, answers from "bad" to "good", and sorted bars.
m Seats | Bars by size: reorder(name, value). | You give the order.

=== rr-naomit
i 9,999 values, one gap, and the mean is "I don't know".
w NA = not available | rm = remove
u Every data set from real life.
m Ink blot | sum(is.na(d)) counts in the whole table. | Ask, count, decide, note.

=== rr-integerdiv
i The film lasts 143 minutes. When are you home?
w modulo = the remainder | integer = without a fraction
u Times, every n-th row, packs of a fixed size, and drawing groups.
m Eggs | 20 eggs, boxes of 6: 3 boxes, 2 loose. | Fits, left over.

=== rr-regmatch
i The number is hidden in a sentence. In 40,000 sentences.
w \\d = a digit | \\D = everything else
u Numbers from notes, codes in file names, and cleaning phone numbers.
m Magnet | Remove double spaces: gsub(" +", " ", t). | Find, keep, check the ones without.

=== rr-matrixr
i The numbers come out. Only they are the wrong ones.
w %*% = matrix product | solve = find the unknown
u Systems of equations, regressions by hand, and understanding what lm does.
m Buttons | t(A) turns rows and columns. | Star for places, percent star for matrices.

=== rr-optimr
i Sell for 10, 15 or 20? Let it search.
w objective = what shall be small or large | start = where the search begins
u Prices, doses, settings of a model, and fitting your own curves.
m Warm place | Peak between zeros 5 and 30: 17.5. | Function, range, search.

=== rr-powertest
i 20 people per group. "Not significant." It never had a chance.
w power = chance to find it if it is there | delta = the difference
u Planning experiments, theses, and tests of a web page.
m Fishing | Difference 10 instead of 5: about 17 instead of 64. | Three known, one calculated, before the start.

=== rr-boot1
i Median 14. Plus or minus what? No formula in the book.
w bootstrap = pull yourself up by your own data | interval = from to
u Ranges for medians and quotients, small studies, and comparing models.
m The soup | Works for medians, quotients, almost everything. | Draw, calculate, repeat.

=== rr-glmread
i The table says 0.307. Up or down, much or little?
w odds = for against against | response = on the scale of chances
u Studies with yes or no results, and reports for people without statistics.
m Of 100 | Coefficient 0: factor 1, nothing happens. | exp for the factor, predict for people.

=== rr-surv
i "Customers stay 5 months on average." Only those who have already gone.
w censored = the end is not yet known | survival = share still there
u Customers, patients, machines, and time until somebody finds a job.
m The race | 5 people, one leaves: 0.8. | At each leaving: times the share that stays.

=== rr-clusterr
i 32 cars. How many kinds are there really?
w dendrogram = the tree of similarity | cut = decide on a height
u Groups of customers, cars, genes or countries.
m Washing | Name the group with 100 hp and 2.3 tons: small ones. | Scale, distance, tree, cut, name.

=== rr-prcomp
i Seven columns do not fit on paper. Two do.
w rotation = the recipe of the axes | importance = share of the spread
u Many similar columns, pictures of data, and preparing for clustering.
m The statue | Sign turned round: does it matter? No. | Scale, turn, look at the share.

=== rr-parallel
i One core sweats. Seven are drinking coffee.
w worker = a second R | overhead = the time for sharing out
u Simulations, bootstrap, many files, and cross-validation.
m Potatoes | 100 jobs of 10 s, 4 workers: about 250 s. | Large, independent, own seeds.

=== rr-renv
i "could not find function". It was there in spring.
w lockfile = exact list of versions | restore = build it up again
u Theses, papers, reports that run each month, and teams.
m The shelf | New colleague: which command? restore. | Write down, take along, restore.

=== rr-testthat
i You repair one thing and break another. You notice in March.
w expect = what must come out | assert = stop if not
u Functions you use more than once, packages, and cleaning steps.
m Smoke detector | Write one for your last function: the empty case. | Example, answer, on each change.

=== rr-roxy
i What does clean2_new() do? You wrote it. In June.
w param = input | return = what comes out
u Your own functions in several projects, work in a team, and publishing a package.
m The jar | Write the @return line for mean. | In, out, example.

=== rr-sf
i The map of ice cream shops. And of dogs. And of flu. All look the same.
w geometry = the shape column | choropleth = areas coloured by numbers
u Health maps, elections, shops, and environment data.
m Colouring book | 30 cases of 60,000 people: 50 per 100,000. | Table with shapes, rate, colour.

=== rr-httr
i The data are on a website. Copy by hand? 365 pages?
w status = did it work? | JSON = a way to write nested data
u Weather, money rates, statistics offices, and maps.
m The counter | What do you do at 429? Wait, then again. | Ask, check, table.

=== rr-dbi
i "cannot allocate vector of size 18 Gb".
w collect = fetch now | translate = from dplyr to SQL
u Company data, large files with DuckDB, and learning SQL.
m The cake | Where does filter go? Before collect. | Calculate there, fetch little.

=== rr-shinyreact
i The slider moves, and the app calculates everything three times.
w reactive = renews itself | event = a click
u Small apps for colleagues, dashboards, and showing your thesis.
m Dominoes | What is input$from? The value of the slider. | Input, reactive, output.

=== rr-longmodels
i One slope for all. Is it true for each kind of car?
w split = divide into parts | collect = put results together
u The same question for each region, product, patient or year.
m Classes | 32 cars, 3 groups: 3 rows. | Split, model, collect, look at n.

=== rr-tidyeval
i "Column ${'`'}col${'`'} is not found." But I gave it "town"!
w embrace = put into double braces | tidy evaluation = column names without quotes
u Your own helper functions for reports and apps.
m Envelope | mean of a column: summarise(m = mean({{ x }})). | Braces for names, .data for text.

=== rr-window
i Sales are 900. More than yesterday? That needs yesterday.
w lag = the one before | rolling = over the last few
u Changes from day to day, running totals, and smoothing.
m Shoulder | diff(c(10, 7)): -3. | Before, change, so far.

=== rr-envr
i It works. In your session. With the x from Tuesday.
w scope = where a name is valid | global = the shelf for everybody
u Understanding strange errors, writing clean functions, and apps with a memory.
m Keys | Restart R and run it: does it still work? | Inside, birthplace, outside.

=== rr-restart
i "On my computer it runs." In this session, since three weeks.
w session = R from start to end | workspace = everything that is lying around
u Before handing in, before sharing, and whenever something is strange.
m Strange kitchen | Do it now with your last script. | Restart, all, green.

=== rr-boxout
i 200 salaries. What is normal, who is outside?
w quartile = border of a quarter | IQR = length of the box
u Comparing groups, finding typing mistakes, and a first look at numbers.
m Family photo | Box from 5 to 7.5: border at 7.5 + 3.75 = 11.25. | Five numbers, then ask about the dots.

=== rr-cat-print
i The loop runs. The screen stays empty. Is it broken?
w autoprint = R shows by itself | message = a note at the side
u Loops, functions, reports, and looking for mistakes.
m The pupil | Which one for "file saved"? message. | In loops: say it aloud.

=== rr-paircor
i Everybody lost some weight. The test says: no difference. Wrong test.
w paired = belongs together two by two | difference = after minus before
u Before and after, left and right eye, and two methods on the same samples.
m Each one | 5 people: how many differences? 5. | Same people: test differences.
`);
