/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== r-first | First steps in R | 6 | r, assign, vector, print, start
> R was made by people who work with data. A name gets its value with an arrow, and everything is a vector.
& flow: value > arrow <- > name | c( ) puts several values together
~~~r
marks <- c(12, 15, 9, 18)
marks
mean(marks)
marks + 1
marks > 10
length(marks)
~~~
One line, no loop: the plus works on every value. The [1] in the output only says that this line begins with value number 1.
% A row of glasses. You pour once, and it goes into every glass.
! Writing Mean(marks). R tells large and small letters apart.
? Arrow or equals sign? || Both store a value. In R everybody uses the arrow, and keeps = for settings inside a call, such as round(x, digits = 2).
@ What does c(1, 2) + 10 give? | 11 12 | 1 2 10, one value more | 13 | An error || The 10 is added to each value.
@ How do you store 5 as x? | x <- 5 | x => 5 | let x be 5 | store(5, x) || The arrow points at the name.
@ What does [1] mean in the output? | This line starts with value 1 | There is one error | The result is true | There is exactly one value in the list || Only a line number for values.

=== r-types | Kinds of values | 6 | character, numeric, logical, factor, type
> Numbers, texts and TRUE or FALSE. A vector holds one kind only, so mixing turns everything into text.
& grid: kind ; example ; ask with | numeric ; 3.5 ; is.numeric(x) | character ; "Oslo" ; is.character(x) | logical ; TRUE ; is.logical(x) | factor ; small, medium, large ; levels(x)
~~~r
class(3.5); class("Oslo"); class(TRUE)
c(1, "two", TRUE)
sum(c(TRUE, FALSE, TRUE))
as.numeric("12") + 1
size <- factor(c("small", "large", "small"), levels = c("small", "medium", "large"))
table(size)
~~~
% Egg box: only eggs fit. Put a stone in and you no longer have an egg box.
! as.numeric on a factor. You get the numbers of the levels, not the values. Turn it into text first: as.numeric(as.character(f)).
? What are factors for? || They know all possible answers and their order. Then a table also shows "medium: 0", and plots stand in the right order.
@ What is c(1, "two")? | Both become text | A list of two kinds | An error | Both become numbers || A vector has one kind only.
@ What is sum(c(TRUE, TRUE, FALSE))? | 2 | TRUE | 3 | An error || TRUE counts as 1.
@ What does a factor know that text does not? | The possible values and their order | The length of each word | The language | The length of each word in the column || The levels.

=== r-index | Picking values: brackets | 5 | index, subset, negative, logical, which
> Square brackets pick. By place, by name, by condition, and with a minus to leave out. Counting starts at 1.
& grid: write ; you get | x[2] ; the second | x[-1] ; all but the first | x[x > 10] ; those above 10 | x["Ana"] ; the one called Ana
~~~r
age <- c(Ana = 31, Ben = 24, Cem = 45, Dia = 19)
age[2]
age["Cem"]
age[-1]
age[age > 30]
names(age)[age == min(age)]
which(age > 30)
~~~
% A guest list: number two, the one called Cem, everybody but the first, all over thirty.
! x[-1] means "without the first", not "the last" as in Python. The last one is tail(x, 1) or x[length(x)].
? What if the condition meets a missing value? || You get NA in the result. Use which(), which leaves them out, or add & !is.na(x).
@ What is x[1] in R? | The first value | The second value | An error | All values || R counts from 1.
@ What does x[-2] give? | All but the second | The second from the end | The last two | Minus the second value || Minus leaves out.
@ How do you get all values below 5? | x[x < 5] | x(<5) | x.below(5) | x[5] || The condition picks.

=== r-frame | Tables: the data frame | 5 | data frame, table, column, dollar, str, summary
> A data frame is a table: each column is a vector. The dollar sign takes one column out.
& hub: data frame | df$col one column | df[rows, cols] a part | str(df) how it is built | summary(df) a first look
~~~r
shop <- data.frame(city = c("Oslo", "Rome", "Oslo", "Lima"), eur = c(12, 30, 8, 25))
str(shop)
shop$eur
shop[shop$city == "Oslo", ]
shop$tax <- shop$eur * 0.2
head(shop, 2)
summary(shop$eur)
~~~
% A sheet of paper with columns. Each column has one kind of ink.
! Forgetting the comma: shop[shop$city == "Oslo"] fails. Rows come before the comma, columns after it. Empty means all.
? What does str show that head does not? || The kind of each column. If eur says "chr", your numbers are text, and you see it before it hurts.
@ How do you get the column eur of shop? | shop$eur | shop.eur | eur(shop) | shop[eur, ] || Dollar and name.
@ What comes before the comma in df[ , ]? | The rows | The columns | The name of the table | The file || Rows, then columns.
@ Which command shows the kinds of all columns? | str(df) | print(df) | mean(df) | length(df) || str is short for structure.

=== r-read | Reading files and gaps | 5 | read.csv, missing, na, import, na.rm
> read.csv turns a file into a table. A gap becomes NA, and one NA makes every sum NA.
& flow: file > read.csv > str: are the kinds right? > count the gaps > work
~~~r
text <- "name,visits,date
Ana,12,2026-03-01
Ben,,2026-03-04
Cem,7,2026-02-11"
d <- read.csv(text = text)
d
mean(d$visits)
mean(d$visits, na.rm = TRUE)
colSums(is.na(d))
d$date <- as.Date(d$date)
diff(range(d$date))
d[complete.cases(d), "name"]
~~~
% Somebody did not answer. You cannot say how old the group is on average, only how old those are who answered.
! x == NA. The answer is always NA, for "is it equal to I-do-not-know?" nobody knows. Ask is.na(x).
? When is na.rm = TRUE dangerous? || When the gaps are not chance. If only the unhappy did not answer, the average of the rest is a lie.
@ What is mean(c(2, NA, 4))? | NA | 3 | 2 | 0 || One unknown makes the result unknown.
@ How do you find gaps? | is.na(x) | x == NA | x = "missing" | na(x) = 0 || Only is.na works.
@ What do you look at first after reading a file? | The kinds, with str | The last row | The file size | The colours || Numbers may have come as text.

=== r-fun | Your own functions | 5 | function, argument, default, return, vectorised
> A function is a named recipe. The last line is what comes out.
& flow: input > function(x) { ... } > last line comes out
~~~r
to_f <- function(c) c * 9 / 5 + 32
to_f(c(0, 20, 37))

describe <- function(x, digits = 1) {
  x <- x[!is.na(x)]
  c(n = length(x), mean = round(mean(x), digits), sd = round(sd(x), digits))
}
describe(c(4, 8, NA, 15))
sapply(mtcars[, c("mpg", "hp")], describe)
~~~
% A coffee machine: you press one button and do not grind the beans yourself.
! Changing x inside and expecting it to change outside. R works on a copy. Give the result back and store it.
? When do you write return()? || Only to leave early, for example if there is nothing to do. Otherwise the last line does it.
@ What does a function give back in R? | Its last line | Its first line | Always a table | Nothing without return() || The value of the last line.
@ What does digits = 1 in the first line do? | Sets a default | Rounds the input | Limits the length | Counts the calls || You may leave it out.
@ What does sapply do here? | Runs it for each column | Sorts the columns | Saves the table | Draws a plot || Apply to each and simplify.

=== r-group | Questions per group | 5 | aggregate, tapply, table, group, split
> Split by a group, calculate, put together again. One line does it.
& flow: table > split by group > calculate in each > one row per group
~~~r
aggregate(mpg ~ cyl, data = mtcars, FUN = mean)
with(mtcars, tapply(hp, gear, max))
table(mtcars$cyl, mtcars$gear)
round(prop.table(table(mtcars$am)), 2)
by_two <- aggregate(cbind(mpg, hp) ~ cyl + am, data = mtcars, FUN = median)
by_two[order(-by_two$mpg), ][1:3, ]
~~~
% Sorting the washing by owner, counting each pile, and writing the numbers on one note.
! Averages of tiny groups. Always look at the count beside the mean.
? How do you read mpg ~ cyl? || "mpg by cyl", or "mpg explained by cyl". The same wave appears in models and plots. Learn it once, use it everywhere.
@ What does mpg ~ cyl say? | mpg for each kind of cyl | mpg minus cyl | cyl for each mpg | mpg is nearly cyl || Left: what you measure. Right: the groups.
@ Which command counts combinations? | table(a, b) | sum(a, b) | count = a + b | mean(a, b) || A table with rows and columns.
@ A group has a surprising average. What next? | Look how many are in it | Publish it | Delete it | Round it and write it into the report || Small groups jump about.

=== r-plot | Pictures with one line | 6 | plot, hist, boxplot, base graphics, abline
> Base R draws without any library. Ask yourself what the picture should answer, then choose the command.
& grid: question ; command | how do two numbers go together? ; plot(x, y) | how is one spread? ; hist(x) | how do groups differ? ; boxplot(y ~ g) | how many of each? ; barplot(table(g))
~~~r
plot(mtcars$wt, mtcars$mpg, pch = 19, col = "steelblue", xlab = "weight (1000 lbs)", ylab = "miles per gallon", main = "Heavy cars drink more")
abline(lm(mpg ~ wt, data = mtcars), col = "tomato", lwd = 3)
cor(mtcars$wt, mtcars$mpg)
~~~
% A quick pencil sketch before you take out the brushes.
! A title that only names the axes. Write what one should see: "Heavy cars drink more".
? When do you change to ggplot2? || When you want colours by group, small pictures side by side, or the same style in the whole report. For a quick look, base R is faster.
@ How do groups differ? Which picture? | boxplot(y ~ g) | hist(y) | plot(y) | pie(y) || One box per group.
@ What does abline(lm(...)) draw? | The best line through the points | A frame | The average only | A frame around the whole picture || lm fits the line, abline draws it.
@ What makes a good title? | The message | The file name | The date | The word plot || The reader should know what to look for.

=== r-tidy | The tidyverse: sentences with a pipe | 5 | dplyr, tidyverse, pipe, filter, mutate, summarise
> Read |> as "and then". Five verbs do most of the work: filter, select, mutate, summarise, arrange.
& flow: table > filter: rows > mutate: new column > group_by > summarise: one row each > arrange: sort
~~~norun
library(dplyr)
mtcars |>
  filter(hp > 100) |>
  mutate(kg = wt * 453.6) |>
  group_by(cyl) |>
  summarise(n = n(), mean_mpg = mean(mpg), heaviest = max(kg)) |>
  arrange(desc(mean_mpg))
#   cyl  n  mean_mpg  heaviest
#     4  2      25.9     1261.
#     6  7      19.7     1569.
#     8 14      15.1     2460.
~~~
% A recipe: wash, then cut, then fry. Nobody writes fry(cut(wash(x))).
! Forgetting to store the result. The pipe shows it on the screen and forgets it. Write best <- in front.
? dplyr or base R? || Learn to read both. Base R is always there, dplyr reads like a sentence. In a team, take what the team takes.
@ How do you read the pipe aloud? | and then | or | is larger than | minus || The result goes to the next step.
@ Which verb adds a column? | mutate | filter | arrange | select || It changes the table by one column.
@ Which verb makes one row per group? | summarise | mutate | select | filter || After group_by.

=== r-gg | ggplot2: pictures built in layers | 6 | ggplot, aes, geom, facet, theme
> You say which column goes where, then add layers: points, a line, small pictures per group.
& stack: Data the table | aes which column is x, y, colour | geom points, lines, bars | facet one picture per group | labels what one should see
~~~norun
library(ggplot2)
ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  geom_smooth(method = "lm", se = FALSE) +
  facet_wrap(~ am, labeller = as_labeller(c("0" = "automatic", "1" = "manual"))) +
  labs(title = "Heavy cars drink more", x = "weight", y = "miles per gallon", colour = "cylinders") +
  theme_minimal()
# Two pictures side by side, three colours, one line per colour
~~~
% Drawing on glass plates: map, roads, names. Lay them on top of each other.
! Writing colour = "blue" inside aes(). There it is taken for data and you get a red legend called blue. Fixed colours go outside: geom_point(colour = "blue").
? Why does everybody love it? || You think in columns, not in pens. Change geom_point to geom_boxplot and you have another picture of the same question.
@ What belongs into aes()? | Columns | Fixed colours | The title | The file name || Inside aes: from the data.
@ What does facet_wrap do? | One small picture per group | A frame | Rounds the axes | A thicker line around the whole picture || Same axes, side by side.
@ How are layers joined? | With + | With a comma | With the pipe | With & || The plus stands at the end of the line.

=== r-ttest | Tests in one line | 6 | t.test, p-value, confidence, wilcox, chisq
> R was built for this. Read the interval first, then the p-value.
& tree: What do you compare? | two averages: t.test(y ~ g) | shares: prop.test | counts in a table: chisq.test | very odd values: wilcox.test
~~~r
r <- t.test(mpg ~ am, data = mtcars)
r
round(r$conf.int, 1)
prop.test(c(120, 150), c(2000, 2000))$p.value
~~~
% A judge who first asks "how large is the damage?" and only then "how sure are we?"
! Ten tests, one below 0.05, and only that one in the report. Say how many you tried, or correct: p.adjust(p, "holm").
? What does t.test do that many others do not? || By default it does not believe that both groups have the same spread. That is Welch's version, and it is the safe choice.
@ What do you read first? | The interval of the difference | The name of the test | The number of digits | The name and the date of the test || It says how large the effect may be.
@ You compare two click rates. Which one? | prop.test | t.test for ages | cor.test | hist || Shares from counts.
@ Ten p-values. What do you do? | Correct with p.adjust | Take the smallest | Take the mean | Hide nine || Else chance wins.

=== r-lm | Regression: lm and its summary | 6 | lm, regression, coefficients, r squared, predict
> lm(y ~ x) fits a line. summary tells you the weights, how sure they are, and how much is explained.
& flow: y ~ x1 + x2 > lm > summary > look at the errors > predict
~~~r
fit <- lm(mpg ~ wt + hp, data = mtcars)
summary(fit)
predict(fit, data.frame(wt = 3, hp = 110), interval = "prediction")
round(confint(fit), 2)
~~~
Read a row like this: with the same power, 1000 lbs more cost about 3.9 miles per gallon.
% The bill of a craftsman: basic fee, plus hours, plus material.
! Believing the stars without looking at the errors. plot(fit) shows four pictures. A bend in the first one says: a line is the wrong shape.
? How do you add a group or an interaction? || + factor(cyl) gives each group its own start. wt * hp lets the effect of one depend on the other.
@ What does the row wt tell? | The effect with hp held fixed | The weight of the average car | The share explained | The number of cars || Other columns stay the same.
@ What is R squared? | The share of the spread explained | The chance of being right | The slope | The chance that the model is right || Between 0 and 1.
@ Which interval is wider? | For one new car | For the average of such cars | Both are equal | Neither || A single car strays more.

=== r-glm | Yes or no: glm | 5 | glm, logistic, odds ratio, binomial, poisson
> glm is lm for other kinds of answers. For yes or no, the weights are log odds, so take exp() to read them.
& grid: y is ; family | yes or no ; binomial | a count ; poisson | a normal number ; gaussian, the same as lm
~~~r
fit <- glm(am ~ wt, data = mtcars, family = binomial)
round(coef(summary(fit)), 3)
exp(coef(fit)["wt"])
new <- data.frame(wt = c(2, 3, 4))
round(predict(fit, new, type = "response"), 2)
table(real = mtcars$am, said = as.integer(fitted(fit) > 0.5))
~~~
% A dimmer that never goes below off nor above full.
! predict without type = "response". You get log odds, such as -4.1, and wonder about negative chances.
? What does an odds ratio of 2 mean? || The odds double: from 1 to 4 to 2 to 4. It does not say that the chance doubles, though people often write that.
@ y is yes or no. Which family? | binomial | poisson | gaussian | uniform || Two outcomes.
@ How do you turn a weight into an odds ratio? | exp(weight) | weight / 2 | log(weight) | 1 - weight || The weights are logs.
@ predict gives -4.1. What did you forget? | type = "response" | The data | The library | na.rm || Without it you see log odds.

=== r-shape | Long and wide tables | 6 | reshape, pivot, merge, join, long, wide
> Wide is for eyes, long is for machines: one row per measurement. merge brings two tables together.
& vs: Wide: Ana, 12, 15; one column per week | Long: Ana, week 1, 12; Ana, week 2, 15
~~~r
wide <- data.frame(name = c("Ana", "Ben"), w1 = c(12, 9), w2 = c(15, 11))
long <- reshape(wide, direction = "long", varying = c("w1", "w2"), v.names = "km", timevar = "week", idvar = "name")
rownames(long) <- NULL
long
tapply(long$km, long$week, sum)
town <- data.frame(name = c("Ana", "Cem"), town = c("Oslo", "Lima"))
merge(wide, town, all.x = TRUE)
~~~
In the tidyverse the same steps are called pivot_longer and left_join.
% A bus timetable on the wall is wide. The list of all departures, one per line, is long.
! A merge that makes more rows than before. Then a key appears twice on the other side. Count the rows before and after.
? Why do plots and models want the long form? || Because "week" is then a column. You can colour by it, group by it and put it into a formula.
@ What is one row in a long table? | One measurement | One person | One year | One file from the folder || Each value stands alone.
@ After merge you have more rows. Why? | A key appears twice | The file is damaged | R rounds up | There were gaps || Each pair makes a row.
@ Which setting keeps all rows of the left table? | all.x = TRUE | left = 1 | keep = "a" | na.rm = TRUE || A left join.

=== r-apply | Instead of loops: the apply family | 6 | sapply, lapply, apply, map, vectorised
> Run the same function on many things and collect the answers.
& grid: command ; goes over ; gives back | lapply ; a list ; a list | sapply ; a list or columns ; a vector if possible | apply(m, 1, f) ; rows of a matrix ; one value per row | Map ; two lists side by side ; a list
~~~r
words <- c("sun", "moon", "stars")
sapply(words, nchar)
m <- matrix(1:6, nrow = 2)
apply(m, 1, sum); apply(m, 2, sum)
set.seed(1)
means <- replicate(1000, mean(sample(1:6, 30, replace = TRUE)))
round(c(mean = mean(means), sd = sd(means)), 2)
unlist(Map(function(a, b) a * b, 1:3, 4:6))
~~~
% A stamp and a pile of letters.
! sapply that gives a list one day and a vector the next. In programs use vapply(x, f, numeric(1)): it stops if the shape is wrong.
? Are loops bad in R? || No. Slow is only growing a vector inside a loop with c(). Make it long enough first: out <- numeric(n).
@ What does apply(m, 1, sum) give? | One sum per row | One sum per column | The sum of all | The first row || 1 means rows.
@ What does replicate do? | Repeats an experiment | Copies a file | Sorts | Copies a file to another place || Ideal for simulations.
@ Which slow habit hurts most in loops? | Growing a vector with c() | Using brackets | Long names | Adding numbers || It is copied each time.

=== r-string | Texts and patterns | 5 | paste, grepl, gsub, sprintf, regular expression
> paste glues, substr cuts, grepl asks, gsub replaces. All of them work on whole columns.
& grid: job ; command | glue ; paste0("a", 1:2) | does it contain? ; grepl("cat", x) | replace ; gsub("[^0-9]", "", x) | cut ; strsplit(x, ",") | in shape ; sprintf("%.2f", x)
~~~r
x <- c("Tel. 030-123", "none", "Tel. 089-77")
grepl("[0-9]", x)
gsub("[^0-9]", "", x)
toupper(substr("berlin", 1, 1))
paste("Row", 1:3, sep = "_")
sprintf("%s costs %.2f", c("Tea", "Cake"), c(2.5, 3.755))
unlist(strsplit("a,b,,c", ","))
~~~
% Scissors, glue and a stencil for a whole pile of cards at once.
! A dot in a pattern stands for any character. For a real dot write "\\." or set fixed = TRUE.
? paste or paste0? || paste puts a space between the parts, paste0 nothing. For file names take paste0 or file.path.
@ What does gsub("[^0-9]", "", x) leave? | Only digits | Only letters | Nothing | The first digit || Everything that is not a digit goes.
@ What does grepl give back? | TRUE or FALSE for each text | The text found | A number | The first place where it was found || One answer per value.
@ How do you get "file_1", "file_2"? | paste0("file_", 1:2) | "file_" + 1:2 | file[1:2] | print(file, 2) || paste0 glues without a space.

=== r-date | Dates in R | 5 | as.Date, format, difftime, seq, months
> A real date can be subtracted, sorted and grouped. Tell R the form it comes in.
& flow: text "31.12.2025" > as.Date with "%d.%m.%Y" > real date > format, seq, difference
~~~r
d <- as.Date(c("31.12.2025", "15.02.2026"), format = "%d.%m.%Y")
d
d[2] - d[1]
format(d, "%Y-%m"); weekdays(d)
seq(d[1], by = "month", length.out = 3)
days <- as.Date("2026-01-01") + c(3, 40, 41, 75)
table(format(days, "%Y-%m"))
as.numeric(difftime(as.POSIXct("2026-03-01 14:30", tz = "UTC"), as.POSIXct("2026-03-01 09:00", tz = "UTC"), units = "hours"))
~~~
% A date written as text is a photo of a clock. Nice, but it does not run.
! Look at the three months in the example: one month after 31 January does not exist, and R moves on into March. Add months from the first of the month.
? Why always give a time zone? || Without it R takes the zone of the computer. Your colleague gets another result, and once a year an hour is missing.
@ Which form reads "05/03/26" as 5 March 2026? | "%d/%m/%y" | "%Y-%m-%d" | "%m/%d/%Y" | "%d.%m.%Y" || Small y is a year with two digits.
@ What is as.Date("2026-01-10") - as.Date("2026-01-01")? | 9 days | "9 days earlier" | An error | 2026 || Real dates can be subtracted.
@ How do you group by month? | format(d, "%Y-%m") | d / 30 | month + d | round(d) || Year and month as a label.

=== r-sim | Dice, bootstraps and other experiments | 6 | simulation, sample, rnorm, bootstrap, set.seed
> If the formula is hard, play it a thousand times. set.seed makes the luck repeatable.
& cycle: draw > calculate > write down > a thousand times > look at the spread
~~~r
set.seed(42)
birthdays <- replicate(5000, any(duplicated(sample(365, 23, replace = TRUE))))
mean(birthdays)
x <- c(12, 15, 9, 31, 14, 11, 18, 10)
b <- replicate(5000, median(sample(x, replace = TRUE)))
median(x); quantile(b, c(0.025, 0.975))
round(pnorm(1.96), 3); round(qnorm(0.975), 2); dbinom(3, 10, 0.5)
~~~
Four letters before the name of a distribution: r draws, p gives the chance up to a value, q goes back, d gives the height.
% A flight simulator: crash a thousand times, for free.
! Setting the seed until the result looks nice. Take one seed, once, and stay with it.
? What does the bootstrap do? || It draws again from your own data, as if they were the world. The spread of the results shows how sure your number is, also for a median.
@ What does set.seed do? | Makes chance repeatable | Makes results better | Speeds it up | Removes gaps || Same seed, same numbers.
@ Which function draws normal random numbers? | rnorm | pnorm | qnorm | dnorm || r stands for random.
@ Why draw with replacement in the bootstrap? | Else you get the same data again | It is quicker | R demands it | It is much quicker with replacement || Without it nothing changes.

=== r-cluster | Classic methods that are built in | 5 | kmeans, hclust, prcomp, dist, scale
> PCA, k-means and trees of clusters are already in R. Scale the columns first.
& flow: scale > prcomp: directions > kmeans or hclust: groups > compare with what you know
~~~r
x <- scale(iris[, 1:4])
p <- prcomp(x)
round(summary(p)$importance[2, ], 2)
set.seed(1)
k <- kmeans(x, 3, nstart = 20)
table(cluster = k$cluster, iris$Species)
h <- cutree(hclust(dist(x), "ward.D2"), 3)
table(h, k$cluster)
~~~
% Sorting a box of buttons without anybody telling you the groups.
! Leaving out scale(). The column with the largest numbers then decides alone.
? What does nstart = 20 do? || k-means starts at random and can get stuck. Twenty starts, the best one is kept. The default is only one.
@ Why scale first? | Large units would decide alone | To save time | Colours need it | R refuses to work with raw numbers || Each column gets the same weight.
@ What does cutree do? | Cuts the tree into k groups | Deletes rows | Draws a tree | Sorts names || You choose how many groups.
@ What does the first PCA direction show? | Where the data spread most | The first column | The best cluster | The average of all the columns || Largest spread.

=== r-list | Lists: everything can hold everything | 5 | list, str, double bracket, nested, object
> A list can hold different things: numbers, tables, functions, other lists. Every model result is one.
& vs: x["a"]: a smaller list; the box stays | x[["a"]] or x$a: what is inside the box
~~~r
person <- list(name = "Ana", marks = c(12, 15), home = list(town = "Oslo"))
person["marks"]
person[["marks"]][2]
person$home$town
fit <- lm(mpg ~ wt, mtcars)
class(fit); names(fit)[1:4]
fit$df.residual
do.call(rbind, lapply(split(mtcars, mtcars$cyl), function(d) data.frame(cyl = d$cyl[1], n = nrow(d), mpg = mean(d$mpg))))
~~~
% A train: x["a"] gives you the wagon, x[["a"]] gives you what is in it.
! Single brackets and then calculating: mean(x["marks"]) gives NA and a warning, because a box has no mean.
? How do you find your way in a big result? || str(x, max.level = 1) shows the first level. Then go on with $.
@ How do you get the content of "a"? | x[["a"]] | x["a"] | x(a) | x{a} || Double brackets open the box.
@ What is the result of lm()? | A list | A number | A text | A picture || With names such as coefficients.
@ What does split(d, g) make? | A list of tables, one per group | Two columns | A sorted table | One long table that is sorted by group || Then lapply works on each.

=== r-ts | Time series in R | 5 | ts, decompose, arima, holt winters, forecast
> ts knows the season. Take the series apart, fit, and always compare with "same as last year".
& stack: What you see | Trend the slow way | Season comes back every year | Rest what is left
~~~r
x <- AirPassengers
s <- stl(log(x), "periodic")
round(apply(s$time.series, 2, sd), 2)
train <- window(x, end = c(1958, 12)); test <- window(x, start = c(1959, 1))
hw <- predict(HoltWinters(train, seasonal = "multiplicative"), 24)
naive <- rep(window(x, start = c(1958, 1), end = c(1958, 12)), 2)
c(holt_winters = mean(abs(hw - test)), same_as_last_year = mean(abs(naive - test)))
fit <- arima(log(train), order = c(0, 1, 1), seasonal = c(0, 1, 1))
mean(abs(exp(predict(fit, 24)$pred) - test))
~~~
% A song: melody, rhythm, and the crackling of the record.
! Mixing the years for the test. Always hold back the end, never random months.
? Why the logarithm? || The waves grow with the level. In logs they are equally high, and models that add can be used.
@ How do you split a time series? | Hold back the end | At random | Every second month | Not at all || The future must stay unknown.
@ What must a forecast beat first? | Same as last year | A neural network | The average of all | Zero || Else it is not worth it.
@ Why take logs here? | The waves grow with the level | To remove years | To get whole numbers | To remove the years before the test || After it they are equally high.

=== r-ml | A model with a fair test | 5 | train test, tree, rpart, cross validation, knn
> The rules are the same in every language: split, fit on one part, judge on the other.
& flow: split > fit > predict > compare > repeat on other parts
~~~r
set.seed(3)
i <- sample(nrow(iris), 100)
train <- iris[i, ]; test <- iris[-i, ]
near <- function(p, k = 5) {
  d <- colSums((t(train[, 1:4]) - unlist(p))^2)
  names(which.max(table(train$Species[order(d)[1:k]])))
}
said <- apply(test[, 1:4], 1, near)
mean(said == test$Species)
table(said, test$Species)
fold <- sample(rep(1:5, 30))
err <- sapply(1:5, function(f) { m <- lm(Petal.Width ~ Petal.Length, iris[fold != f, ]); mean(abs(predict(m, iris[fold == f, ]) - iris$Petal.Width[fold == f])) })
round(c(err, mean = mean(err)), 3)
~~~
% Exam questions that nobody has seen in the lessons.
! Scaling or filling gaps before the split. The test has then already whispered. Do it inside each round.
? Which packages do people use? || tidymodels and caret wrap hundreds of models, xgboost and ranger are fast. The steps stay the ones you see here.
@ Which rows go into the test? | Those not used for fitting | All | The best ones | The first ten || iris[-i, ] is the rest.
@ What does fold != f select? | All parts except one | Only one part | Nothing | Wrong rows || Train on four, test on one.
@ Why average over five parts? | One split can be lucky | To use more memory | R needs five | R needs at least five parts to work || A calmer number.

=== r-report | Reports that write themselves: Quarto | 6 | quarto, rmarkdown, report, reproducible, knitr
> Text and code live in one file. New data, one button, new report, with no number copied by hand.
& flow: .qmd file: text + code > render > HTML, PDF, Word, slides
~~~norun
---
title: "Sales in March"
format: html
params:
  month: "2026-03"
---
We sold ${'`'}r nrow(sales)${'`'} items this month.

${'`'}${'`'}${'`'}{r}
#| echo: false
#| fig-cap: "Mondays are weak"
boxplot(eur ~ weekday, data = sales)
${'`'}${'`'}${'`'}
# In the terminal:  quarto render report.qmd -P month:2026-04
~~~
% A letter with a window: the address behind it changes, the letter stays.
! Pasting numbers from the console into Word. Three weeks later nobody knows where the 17 percent came from.
? Does it work with Python as well? || Yes. Quarto runs R, Python and Julia, also in one document. In R people used R Markdown before, and it looks nearly the same.
@ What is the main gain? | Numbers always fit the data | Nicer letters | Smaller files | Files are smaller and quicker to send || Text and code come from one file.
@ What are params for? | One report for many months | The colours | The author | The page size || Change one value, render again.
@ Where does ${'`'}r nrow(x)${'`'} stand? | In the middle of the text | Only in a code block | In the file name | In the title only || The result appears in the sentence.

=== r-tidyeval | Fast and large: data.table and Arrow | 6 | data.table, arrow, duckdb, large data, speed
> For millions of rows: data.table is short and very fast, Arrow and DuckDB read only what you need from disk.
& grid: size ; take | up to a million rows ; data frames, dplyr | up to your memory ; data.table | larger than memory ; Arrow or DuckDB on Parquet files
~~~norun
library(data.table)
dt <- fread("sales.csv")
dt[eur > 0, .(n = .N, sum = sum(eur)), by = .(shop, month)][order(-sum)]
dt[, tax := eur * 0.2]

library(arrow); library(dplyr)
open_dataset("sales/", partitioning = "year") |>
  filter(year == 2026) |>
  group_by(shop) |>
  summarise(sum = sum(eur)) |>
  collect()
~~~
% For ten letters you walk to the post box. For ten thousand you call a van.
! := changes the table itself. A second name for the same table changes too. Take copy(dt) if you need the old one.
? How do you read dt[i, j, by]? || Take the rows i, calculate j, for each group in by. One sentence in one pair of brackets.
@ What does dt[i, j, by] say? | Rows, calculation, groups | Input, join, byte | Three tables | First, second, third row || Where, what, for each.
@ What does collect() do? | Brings the result into memory | Deletes files | Counts rows | Starts a server for the large tables || Before that nothing is loaded.
@ What is special about := | It changes the table in place | It compares | It makes a copy | It prints || No copy, so it is quick.

=== r-pkg | From script to package | 6 | package, testthat, roxygen, renv, cran
> A package is a folder with fixed names. It brings help, tests and one command to install.
& tree: mypackage | DESCRIPTION: name, version, what it needs | R/: functions | tests/: checks | man/: help, written by roxygen
~~~norun
usethis::create_package("greetr")

#' Greet somebody
#' @param name A name as text.
#' @return One sentence.
#' @export
greet <- function(name) paste0("Hello, ", name, "!")

testthat::test_that("greet works", {
  testthat::expect_equal(greet("Ana"), "Hello, Ana!")
})
# devtools::document(); devtools::test(); devtools::check()
# renv::snapshot() writes down all versions of a project
~~~
% Tools in a labelled case instead of loose in the drawer.
! Working for months in one script of 2,000 lines. If you source() it in three projects, it wants to be a package.
? What does renv do? || It writes down which versions a project uses, and brings them back on another computer. Like a lock file in Python.
@ What is the first sign that you need a package? | You copy functions between projects | A script has a loop | The data is large | One of your scripts contains a long loop || Then one home for them is better.
@ What does roxygen turn into help pages? | Comments that start with #' | Every comment | File names | Tests || They stand above the function.
@ What does renv protect you from? | Different versions elsewhere | Typing errors | Slow loops | Missing values in somebody else's data || It fixes the versions.

=== r-py | R and Python side by side | 6 | reticulate, python, comparison, translate, choose
> Same ideas, other words. If you know one, you can read the other in an afternoon.
& grid: idea ; Python ; R | first item ; x[0] ; x[1] | without the first ; x[1:] ; x[-1] | table ; df["a"] ; df$a | group ; df.groupby("g").a.mean() ; aggregate(a ~ g, df, mean) | model ; smf.ols("y ~ x", df).fit() ; lm(y ~ x, df) | pipe ; .query().assign() ; filter() then mutate()
~~~r
x <- c(5, 3, 8)
x[1]; x[-1]
sapply(x, function(v) v * 2)
if (any(x > 7)) "yes" else "no"
d <- data.frame(g = c("a", "b", "a"), v = 1:3)
aggregate(v ~ g, d, sum)
seq(0, 1, by = 0.25)
for (w in c("one", "two")) cat(w, "")
~~~
Take R for statistics, new methods from papers and fine plots. Take Python for deep learning, products and everything around it. reticulate lets R call Python.
% Fork and chopsticks. Both bring rice to your mouth.
! Translating word by word. An R programmer thinks in vectors, so most Python loops become one line.
? Should you learn both? || Be good in one, able to read the other. In data teams you will meet both.
@ What is x[1:] of Python in R? | x[-1] | x[1] | x[0] | x[1:] || All but the first.
@ Which one for a deep learning product? | Python | R, always | Both are impossible | Neither || Most tools for it live there.
@ What is a good way to learn the second one? | Translate a small analysis | Learn all functions | Forget the first | Learn all of its functions by heart || Same task, other words.

=== r-ifelse | Decisions: if, ifelse and case_when | 5 | if, ifelse, condition, case_when, cut
> if asks once. ifelse asks for every value of a column. Use the second one for data.
& vs: if ; one question, one answer ; flow of the program | ifelse ; one answer per value ; new column
~~~r
temp <- c(-3, 12, 25, NA)
ifelse(temp < 0, "frost", "no frost")
cut(temp, breaks = c(-Inf, 0, 20, Inf), labels = c("cold", "mild", "warm"))
one <- 25
if (one > 20) {
  print("Open the window")
} else {
  print("Keep it closed")
}
~~~
% if is a doorkeeper who asks one person. ifelse stamps a whole queue.
! Putting a whole column into if. R stops with "the condition has length > 1".
? What happens with a gap? || NA < 0 is NA, so the answer is NA too. R does not guess. Decide yourself what a gap should become.
@ You want a label for each row. What do you take? | ifelse | if | while | print || It answers for every value.
@ What does if do with a column of 4 values? | It stops with an error | It uses the last one | It answers four times | It takes the average of the four || if wants exactly one TRUE or FALSE.
@ Many ranges instead of two? | cut | ten nested ifelse | repeat | sort || cut names the breaks once.

=== r-loop | Again and again: for and while | 6 | for, while, loop, seq_along, break
> A loop does something for each thing. In R you often do not need it, because most functions take whole columns.
& cycle: take the next thing > do the work > anything left? > again
~~~r
total <- 0
for (x in c(4, 8, 15)) {
  total <- total + x
  cat("added", x, "now", total, "\n")
}
money <- 100
years <- 0
while (money < 200) {
  money <- money * 1.05
  years <- years + 1
}
years
sum(c(4, 8, 15))
~~~
% Carrying shopping bags one by one, or taking the trolley. sum() is the trolley.
! for (i in 1:length(x)) with an empty x. 1:0 counts 1, 0, and the loop runs twice. Take seq_along(x).
? When is a loop right? || When each step needs the one before, as with money and interest, or when you do something outside: files, web pages, messages.
@ What is better for the sum of a column? | sum(x) | A for loop | A while loop | cat(x) || One word, and quicker.
@ What does seq_along(x) do for an empty x? | Nothing, the loop does not run | It runs twice | It gives an error | It counts from 1 to 0 || That is why it is safe.
@ How long does while run? | Until the question is FALSE | Ten times | Once for each value | Until R is closed, always || Make sure that it can become FALSE.

=== r-factor | Factors: words with an order | 6 | factor, levels, ordered, categories, table
> A factor is a text with a fixed list of allowed values and an order. Without it R sorts by the alphabet, and "high" comes before "low".
& flow: "low", "high", "middle" > factor with levels > tables and plots in your order
~~~r
size <- c("small", "large", "middle", "small", "large")
table(size)
f <- factor(size, levels = c("small", "middle", "large"))
table(f)
as.integer(f)
table(factor(c("yes", "no", "yes"), levels = c("yes", "no", "maybe")))
~~~
% T-shirt sizes on a rail. S, M, L is the right order, not L, M, S.
! as.numeric on a factor of numbers. It gives the place in the list, not the number. First as.character, then as.numeric.
? Why does "maybe" show with 0? || The list knows it, even if nobody chose it. In a survey this is important: zero is an answer too.
@ Why does a plot show "high, low, middle"? | The alphabet decides | R sorts by size | The data is broken | The plot sorts by the number of rows || Without levels there is only the alphabet.
@ How do you set the order? | factor(x, levels = …) | sort(x) | order by hand in the file | rev(x) || The levels are the order.
@ factor(c("10", "20")) into numbers, how? | as.numeric(as.character(f)) | as.numeric(f) | sum(f) | f + 0 || Else you get 1 and 2.

=== r-seq | Rows of numbers: seq, rep and colon | 6 | seq, rep, colon, sample, vector
> 1:10 counts. seq goes in steps. rep repeats. With these three you build nearly every row of numbers.
& grid: you want ; you write | 1 to 5 ; 1:5 | steps of 0.5 ; seq(0, 2, by = 0.5) | 5 even points ; seq(0, 1, length.out = 5) | a a b b ; rep(c("a", "b"), each = 2) | a b a b ; rep(c("a", "b"), times = 2)
~~~r
1:5
10:7
seq(0, 1, length.out = 5)
rep(c("a", "b"), each = 2)
rep(c("a", "b"), times = 2)
n <- 5
1:n - 1
1:(n - 1)
~~~
% A stamp with a counter, a ruler and a copy machine.
! 1:n - 1. The colon comes first, so it is (1:n) - 1 and begins at 0. Write 1:(n - 1).
? What is the difference between by and length.out? || With by you choose the step and take the number of points as it comes. With length.out it is the other way round, good for smooth curves.
@ seq(0, 10, by = 5) gives? | 0, 5, 10 | 0, 5 | 5, 10 | 10 numbers from 0 to 5 || Start, step, until the end.
@ rep(1:2, each = 2) gives? | 1 1 2 2 | 1 2 1 2 | 2 2 | 1 2 2 1 || each repeats every single one.
@ 1:n - 1 with n = 3 gives? | 0 1 2 | 1 2 | 1 2 3 | 0 1 || First 1:3, then minus one.

=== r-help | Finding help inside R | 6 | help, question mark, str, example, error message
> ?mean opens the page, example(mean) runs its examples, str(x) shows what a thing really is. Most errors are a surprise about what a thing is.
& stack: str(x): what is it? | ?name: how does it work? | example(name): show me | the last line of the error: what was wrong?
~~~r
x <- c("1", "2", "x")
str(x)
y <- suppressWarnings(as.numeric(x))
str(y)
class(mtcars)
head(ls("package:stats", pattern = "^t.test"))
args(sd)
~~~
% Before you phone the workshop: look which car you have.
! Reading only the word "Error". The part after the colon says what R expected and what it got.
? How do you ask others well? || With the smallest example that shows the problem, five lines that they can copy. Often you find the answer while making it small.
@ You do not know what x is. First step? | str(x) | Restart R | Ask in a forum | Delete x and read the file again || It shows kind, length and first values.
@ What does ?median do? | It opens the help page | It computes the median | It deletes it | It searches for medians in your data || A question mark and the name.
@ What makes a question good? | A small example to copy | A photo of the screen | The whole project | The word "urgent" || Others can run it at once.

=== r-matrix | Matrices and names in two directions | 5 | matrix, dim, apply, transpose, solve
> A matrix is a vector folded into rows and columns. Everything in it is of one kind, and R fills it column by column.
& flow: 1 2 3 4 5 6 > two rows > 1 3 5 | 2 4 6
~~~r
m <- matrix(1:6, nrow = 2)
m
matrix(1:6, nrow = 2, byrow = TRUE)
rownames(m) <- c("tea", "cake")
colnames(m) <- c("mon", "tue", "wed")
m["cake", "tue"]
apply(m, 1, sum)
t(m) %*% m
~~~
% Egg boxes: you fill the first column from top to bottom, then the next.
! Using * for matrix multiplication. * multiplies place by place, %*% is the real one.
? What does m[1, ] give back? || A plain vector, not a matrix any more. With m[1, , drop = FALSE] it stays a matrix, which matters in functions.
@ How does matrix(1:6, nrow = 2) fill? | Column by column | Row by row | At random | From the end || Use byrow = TRUE for the other way.
@ apply(m, 1, sum) gives? | The sum of each row | The sum of each column | One number | The first row || 1 is rows, 2 is columns.
@ Which sign is matrix multiplication? | %*% | * | x | ** || The star alone works place by place.

=== r-join | Putting tables together: merge | 6 | merge, join, key, all.x, rbind
> merge finds rows with the same key. all.x = TRUE keeps every row of the left table, and gaps show what is missing.
& vs: merge(a, b) ; only pairs | all.x = TRUE ; all of a | all = TRUE ; all of both
~~~r
who <- data.frame(id = c(1, 2, 3), name = c("Ana", "Leo", "Mei"))
buy <- data.frame(id = c(1, 1, 3, 9), eur = c(5, 7, 2, 4))
merge(who, buy)
m <- merge(who, buy, by = "id", all.x = TRUE)
m
nrow(who)
nrow(m)
rbind(who, data.frame(id = 4, name = "Sam"))
~~~
% Two stacks of index cards. You lay them together where the number is the same.
! Not counting the rows before and after. A key that comes twice on the right makes rows double, and sums get too large.
? What if the keys have different names? || by.x = "id", by.y = "customer". With dplyr it is left_join(a, b, by = c("id" = "customer")).
@ Leo has bought nothing. merge(who, buy) shows him? | No | Yes, with a gap | Yes, with 0 | Twice || Only pairs stay. all.x = TRUE would keep him.
@ Ana has two purchases. How many rows does she get? | 2 | 1 | 3 | 0 || One for each pair.
@ What do you check after every join? | The number of rows | The colours | The size of the file | The order of the columns || More rows than expected means a doubled key.

=== r-missing | Gaps: NA, NULL and NaN | 5 | NA, missing, na.rm, complete.cases, NULL
> NA means: there is a value, we do not know it. So every sum with it is unknown too, until you say what to do.
& grid: sign ; means | NA ; unknown | NULL ; nothing there at all | NaN ; not a number, 0/0 | Inf ; endless, 1/0
~~~r
x <- c(4, NA, 10)
sum(x)
mean(x, na.rm = TRUE)
x == NA
is.na(x)
d <- data.frame(a = c(1, NA, 3), b = c("x", "y", NA))
colSums(is.na(d))
d[complete.cases(d), ]
x[is.na(x)] <- median(x, na.rm = TRUE)
x
~~~
% A sealed envelope on the scales. You cannot name the total weight.
! Asking with x == NA. Unknown equals unknown? Nobody knows. The answer is NA. Use is.na.
? May you simply drop rows with gaps? || Only if the gaps come by chance. If the unhappy customers do not answer, your average gets too friendly.
@ sum(c(1, NA)) is? | NA | 1 | 0 | An error || The unknown makes the sum unknown.
@ How do you find gaps? | is.na(x) | x == NA | x = NA | find(NA) || Comparing with NA always gives NA.
@ People with high income leave the field empty. You drop them. The average? | Too low | Right | Too high | It stays, because gaps have no value || The high ones are missing.

=== r-anova | More than two groups: ANOVA | 6 | anova, aov, tukey, groups, f value
> ANOVA asks one question: do the groups differ more than the people inside them? Only then ask which ones.
& flow: spread between groups > divided by spread inside > F > small p: some differ > Tukey: which ones?
~~~r
set.seed(1)
d <- data.frame(
  soil = rep(c("sand", "clay", "mix"), each = 12),
  cm = c(rnorm(12, 20, 3), rnorm(12, 21, 3), rnorm(12, 26, 3))
)
tapply(d$cm, d$soil, mean)
fit <- aov(cm ~ soil, data = d)
summary(fit)
round(TukeyHSD(fit)$soil, 3)
~~~
% Three choirs. Do they sound different, or is it only that every singer is different?
! Three t-tests in a row. With each one the chance of a false alarm grows. With ten groups it is nearly certain.
? What must be true? || Independent measurements, a similar spread in the groups, no wild outliers. If the spread differs, take oneway.test. If the shape is strange, kruskal.test.
@ What does a small p in ANOVA say? | At least one group differs | All groups differ | The first group is best | The groups are equal in size || It does not say which one.
@ How do you find out which ones? | TukeyHSD | Look at the largest mean only | Another ANOVA | Many t-tests without correction || It corrects for the many comparisons.
@ F is about 1. What does it mean? | No difference to be seen | A huge difference | An error | Exactly one group is different || Between and inside are alike.

=== r-chisq | Counting and comparing: the chi-squared test | 5 | chi squared, table, expected, categories, independence
> Compare the counts you see with the counts you would expect if nothing were linked. Large gaps mean: there is a link.
& flow: table of counts > expected counts > (seen minus expected)² / expected > add up
~~~r
t <- matrix(c(30, 20, 15, 35), nrow = 2, byrow = TRUE,
            dimnames = list(c("new page", "old page"), c("bought", "left")))
t
prop.table(t, 1)
test <- chisq.test(t, correct = FALSE)
test$expected
round(test$statistic, 2)
signif(test$p.value, 2)
~~~
% Umbrellas and rain. If they had nothing to do with each other, you would see as many umbrellas on dry days.
! Giving it percents. The test needs the plain counts, 30 of 50 is not the same as 300 of 500.
? What if some boxes are very small? || If an expected count is below about 5, take fisher.test. It counts all possible tables exactly.
@ What does the test compare? | Seen and expected counts | Two means | Two medians | The first and the last column only || Expected means: without a link.
@ What must you put in? | Counts | Percents | Averages | p-values || The size of the sample matters.
@ Expected counts are 2 and 3. What do you take? | fisher.test | t.test | chisq.test without a care | lm || For small counts it is exact.

=== r-cor | Together up, together down: correlation | 5 | cor, pearson, spearman, scatter, causation
> From -1 to 1: how well do two columns move together on a line? 0 means no line, not "no link".
& bars: ice and sun: 0.9 | shoes and marks: 0.05 | heating and warmth: -0.8
~~~r
round(cor(mtcars$wt, mtcars$mpg), 2)
round(cor(mtcars[, c("mpg", "wt", "hp")]), 2)
x <- -5:5
cor(x, x^2)
cor(1:10, exp(1:10))
cor(1:10, exp(1:10), method = "spearman")
~~~
% Two dancers. You see that they move together, but not who leads, or if both only follow the music.
! Reading a cause out of it. Ice cream and sunburn go together, and the sun is the reason for both.
? Pearson or Spearman? || Pearson looks for a line. Spearman only for "more of one, more of the other". With outliers and curves take Spearman.
@ cor is 0. What is certain? | There is no straight line | There is no link | The data is wrong | Both are constant || x and x² have 0 and are closely linked.
@ Heavy cars drive fewer miles per gallon. The sign? | Minus | Plus | Zero | It has no sign || One goes up, the other down.
@ Exponential growth. Which one gives 1? | Spearman | Pearson | Both | Neither || It uses only the order.

=== r-dplyr | Six verbs for most questions | 5 | dplyr, filter, mutate, summarise, group_by, arrange
> filter takes rows, select columns, mutate makes new ones, arrange sorts, summarise presses together, group_by does it per group.
& flow: data > filter > mutate > group_by > summarise > arrange
~~~norun
library(dplyr)
mtcars |>
  filter(hp > 100) |>
  mutate(kmpl = mpg * 0.425) |>
  group_by(cyl) |>
  summarise(n = n(), kmpl = mean(kmpl)) |>
  arrange(desc(kmpl))
~~~
The same in plain R runs here on the page:
~~~r
d <- subset(mtcars, hp > 100)
d$kmpl <- d$mpg * 0.425
r <- aggregate(kmpl ~ cyl, data = d, FUN = mean)
r[order(-r$kmpl), ]
~~~
% A kitchen line: wash, cut, sort, cook, serve. Each place does one thing.
! Forgetting ungroup. The next mutate still works per group, and the numbers are strange.
? Pipe |> or %>%? || |> is built into R since version 4.1 and is enough. %>% comes from a package and can do a little more. You will see both.
@ Which verb makes a new column? | mutate | filter | select | arrange || It keeps the others.
@ Which one makes few rows out of many? | summarise | mutate | arrange | select || One row per group.
@ What does the pipe do? | It hands the result to the next step | It saves the file | It draws a line | It sorts the rows || Read it as "and then".

=== r-ggmore | Better charts: scales, facets and labels | 6 | ggplot2, facet, scale, labs, theme
> One layer for the points, one for the line, facets for the groups, labs for the words. A good title says what one should see.
& stack: data and aes | geom: points, lines, bars | facet_wrap: one small chart per group | scale: axis and colours | labs: title that says the message
~~~norun
library(ggplot2)
ggplot(mtcars, aes(wt, mpg)) +
  geom_point() +
  geom_smooth(method = "lm", se = FALSE) +
  facet_wrap(~cyl) +
  labs(title = "Heavy cars need more fuel, whatever the engine",
       x = "Weight (1000 pounds)", y = "Miles per gallon")
~~~
~~~r
par(mfrow = c(1, 3))
for (k in c(4, 6, 8)) {
  d <- mtcars[mtcars$cyl == k, ]
  plot(d$wt, d$mpg, xlim = c(1, 6), ylim = c(10, 35), pch = 19,
       main = paste(k, "cylinders"), xlab = "Weight", ylab = "Miles per gallon")
  abline(lm(mpg ~ wt, data = d), lwd = 2)
}
~~~
% A newspaper picture. The caption tells you what to see, and you look for exactly that.
! Nine colours in one chart. Nobody can follow nine lines. Draw nine small charts with the same axes.
? Why the same axes in all small charts? || The eye compares places. With other axes a flat line can look steep. facet_wrap keeps them the same if you do not ask for anything else.
@ What does facet_wrap(~cyl) do? | One small chart for each value of cyl | It colours by cyl | It removes cyl | It wraps long titles || Same axes, one group each.
@ What belongs in the title? | What one should see | The name of the file | The word "Chart" | All column names || The message, not the topic.
@ Colour for all points should be blue. Where? | geom_point(colour = "blue") | aes(colour = "blue") | In labs | In the data || Inside aes it would be read as a group.

=== r-functional | Functions that take functions | 5 | function, Map, Reduce, Filter, closure
> A function is a value like any other. You can put it into a list, hand it over and get one back.
& grid: name ; does | Map ; do it with each | Filter ; keep where TRUE | Reduce ; press all into one | Recall ; call yourself
~~~r
add <- function(n) function(x) x + n
plus5 <- add(5)
plus5(10)
Filter(function(w) nchar(w) > 3, c("cat", "horse", "ox", "bird"))
Reduce(${'`'}+${'`'}, 1:5, accumulate = TRUE)
unlist(Map(function(a, b) a * b, 1:3, 4:6))
tests <- list(mean = mean, sd = sd, range = function(x) diff(range(x)))
sapply(tests, function(f) f(c(2, 4, 9)))
~~~
% A baker who sells not bread but ovens. Each oven is set to one kind of bread.
! Clever code that nobody can read. If a plain loop is clearer, write the loop.
? Why does plus5 remember the 5? || A function takes the place where it was made along with it. That is called a closure. n lives on in there.
@ What does add(5) give back? | A function | The number 5 | 10 | A list with one number || One that adds 5.
@ Reduce(${'`'}*${'`'}, 1:4) is? | 24 | 10 | 4 | 1 2 6 24 || 1·2·3·4.
@ Why keep functions in a list? | To run them all in one go | To save memory | To hide them | Because R sorts them then || sapply goes through the list.

=== r-error | When something goes wrong: tryCatch | 6 | tryCatch, error, warning, stop, stopifnot
> Stop early with a clear sentence. Catch errors only where you know what to do instead.
& flow: try > error? > your answer > finally: clean up
~~~r
share <- function(a, b) {
  stopifnot(is.numeric(a), is.numeric(b))
  if (b == 0) stop("b must not be 0")
  a / b
}
safe <- function(...) tryCatch(share(...), error = function(e) {
  cat("Problem:", conditionMessage(e), "\n")
  NA
})
safe(10, 2)
safe(10, 0)
safe("ten", 2)
~~~
% A fuse in the house. It is annoying when it blows. Without it the house burns.
! Catching everything and saying nothing. The night run ends "without errors", and the table is empty.
? What is the difference between warning and error? || After a warning R goes on. That is why warnings are dangerous: the result is there, and it may be wrong. options(warn = 2) turns them into errors.
@ What does stop() do? | It ends with your message | It waits | It closes R | It skips one line || The caller sees the sentence.
@ Where do you catch an error? | Where you know what to do instead | Everywhere | Nowhere, ever | Only in the last line of the script || Else you only hide it.
@ What is wrong with an empty handler? | Nobody learns that something failed | It is slow | It needs a package | It turns the error into a warning || Silence is the worst message.

=== r-regex | Patterns for messy text | 6 | regex, regmatches, gsub, groups, pattern
> A pattern describes what a text looks like: three digits, a dash, letters. Brackets keep parts so that you can put them together again.
& grid: sign ; means | [0-9] ; a digit | + ; one or more | ? ; perhaps | ^ and $ ; start and end | ( ) ; keep this part | \\1 ; the first part again
~~~r
x <- c("order 4711 from 2026-03-05", "no number", "order 82 from 2025-12-24")
regmatches(x, regexpr("[0-9]{4}-[0-9]{2}-[0-9]{2}", x))
sub(".*order ([0-9]+).*", "\\1", x)
gsub("([0-9]{4})-([0-9]{2})-([0-9]{2})", "\\3.\\2.\\1", x)
grepl("^order", x)
gsub("\\s+", " ", "too   many    spaces")
~~~
% A sieve whose holes have the shape you are looking for.
! sub gives the whole text back if nothing fits. "no number" stays "no number". Ask with grepl first.
? Why the double backslash? || One is used up by R when it reads the text, the second reaches the pattern. Since R 4.0 you can write r"(\s+)" instead.
@ What does [0-9]+ find? | One or more digits | Exactly one digit | Letters | The numbers 0 and 9 only || The plus means: one or more.
@ What is \\1? | The first part in brackets | The number 1 | The first letter | The first line || So you can turn parts around.
@ sub finds nothing. What comes back? | The text as it was | An empty text | NA | An error || So check with grepl.

=== r-mixed | Measured again and again: mixed models | 7 | mixed model, lme4, random effect, repeated, groups
> Ten measurements of one person are not ten people. A mixed model gives everybody their own start and still finds the common slope.
& vs: lm on all rows ; thinks they are 60 strangers | One model per person ; six weak answers | Mixed model ; own start, common slope
~~~r
set.seed(2)
d <- expand.grid(day = 0:9, id = factor(1:6))
own <- rnorm(6, 0, 30)
d$ms <- 250 + own[d$id] + 10 * d$day + rnorm(60, 0, 8)
plain <- summary(lm(ms ~ day, d))$coefficients["day", 1:2]
each <- summary(lm(ms ~ day + id, d))$coefficients["day", 1:2]
round(rbind(plain, each), 2)
~~~
With the package lme4 you write: lmer(ms ~ day + (1 | id), data = d). It treats the people as a sample of all people.
% A race where everybody starts at another line. You want to know the speed, not who stood in front.
! Treating repeated rows as independent. The error bars become wrong, sometimes far too small.
? Why not just add the person as a column, as above? || That works for few people who are always the same. If you want to say something about new people, or have 500, let them come from a bell: «(1 | id)».
@ 20 pupils, 10 tests each. How many independent units? | 20 | 200 | 10 | 30 || The pupils, not the tests.
@ What does the part with 1 and id in brackets mean? | Everybody gets their own start | Only one person | A slope for each day | The first row of each person || 1 stands for the start.
@ What happens with doubled rows of the same person in lm? | It believes to have more proof than it has | Nothing | It is slower only | It removes them || The rows repeat themselves.

=== r-bayes | Bayes in ten lines | 6 | bayes, grid, prior, posterior, credible interval
> Try all possible values, weigh each by how well it fits the data and by what you believed before. The weights are the answer.
& flow: list of possible values > prior > times how well the data fits > divide by the sum > posterior
~~~r
p <- seq(0, 1, by = 0.01)
prior <- dbeta(p, 2, 2)
fit <- dbinom(9, size = 12, prob = p)
post <- prior * fit / sum(prior * fit)
p[which.max(post)]
round(sum(p * post), 3)
range(p[cumsum(post) > 0.025 & cumsum(post) < 0.975])
round(sum(post[p > 0.5]), 3)
~~~
% Searching a lost key: more time where it often is, and more where it just jingled.
! Hiding the prior. Say which one you used, and show what happens with another one.
? Why is it nice for decisions? || You may say: "with 95 percent the share is between 0.45 and 0.87", and: "with 94 percent it is better than half". A p-value allows neither.
@ What is the posterior? | Belief after the data | Belief before | The data | The best single value only || Prior times fit, made to add up to 1.
@ With very much data the prior? | Hardly matters | Decides everything | Becomes 0 | Gets larger || The data speaks louder.
@ "With 95 percent the value lies in here." Which interval may say that? | The credible interval | The confidence interval | Both | Neither || It is a sentence about the value.

=== r-functions2 | S3: how print knows what to print | 6 | class, method, generic, S3, summary
> An object carries a label, its class. print looks at the label and calls the fitting function: print.data.frame, print.lm, or yours.
& flow: print(x) > class(x) is "trip" > print.trip(x)
~~~r
trip <- function(from, to, km) structure(list(from = from, to = to, km = km), class = "trip")
print.trip <- function(x, ...) cat(x$from, "->", x$to, "|", x$km, "km\n")
summary.trip <- function(object, ...) cat("At 80 km/h that takes", round(object$km / 80, 1), "hours\n")
t1 <- trip("Rome", "Pisa", 354)
t1
summary(t1)
class(t1)
class(lm(mpg ~ wt, mtcars))
~~~
% A parcel with a sticker "glass". The same word "carry", but people do it differently.
! Giving a function a dot in its name by accident. t.test is not the method t for "test", history only made it look so.
? Are there other systems? || Yes: S4 and R5 for strict rules, R6 for objects that change, S7 as a newer one. S3 is in nearly everything you use.
@ Who decides which print runs? | The class of the object | The length | The file name | The order in which you loaded packages || print.trip belongs to class "trip".
@ What is a generic? | A function that looks at the class and passes on | A function without a name | A package | A function that takes only numbers || print, summary and plot are such ones.
@ How do you make a class? | class = "name" in structure() | library(class) | new.class() | It comes with a licence || In S3 it is only a label.

=== r-shiny | A small app from your analysis: Shiny | 5 | shiny, reactive, ui, server, app
> One part describes the page, the other the calculation. Move a slider, and all that depends on it is calculated again.
& cycle: slider moves > what depends on it? > calculate again > show it
~~~norun
library(shiny)
ui <- fluidPage(
  sliderInput("n", "How many dice?", 1, 50, 5),
  plotOutput("hist")
)
server <- function(input, output) {
  output$hist <- renderPlot({
    hist(replicate(2000, sum(sample(6, input$n, TRUE))), main = "Sum of the dice")
  })
}
shinyApp(ui, server)
~~~
% A table calculation: change one cell, and only the cells that use it change.
! Loading the large file inside renderPlot. Then it is read with every move of the slider. Load it once, at the top.
? How do others see it? || On shinyapps.io, on an own server, or with shinylive completely in the browser, without any server.
@ What does a change of input$n do? | It calculates what depends on it | It restarts the app | Nothing until you press a key | It reads all files again || That is called reactive.
@ Where do you load data? | Once, outside the server | In each plot | In the slider | In the title || Else you wait each time.
@ What are the two parts? | ui and server | front and head | input and file | lm and aov || How it looks and what it does.

=== r-speed | Making R fast | 6 | speed, vectorise, profile, memory, Rcpp
> First measure where the time goes. Then: whole columns instead of loops, no growing of vectors, and at the very end C++.
& vs: Growing vector ; copies all each time ; slowest | Prepared place ; no copies ; often 100 times quicker | Whole column ; the loop runs in C ; quickest
~~~r
n <- 8000
grow <- function() { x <- c(); for (i in 1:n) x <- c(x, i^2); x }
ready <- function() { x <- numeric(n); for (i in 1:n) x[i] <- i^2; x }
whole <- function() (1:n)^2
time <- function(f) { t <- system.time(for (k in 1:3) f())[["elapsed"]]; round(t, 2) }
c(grow = time(grow), ready = time(ready))
identical(ready(), whole())
~~~
% Moving house: carrying each book alone, or in boxes, or the whole shelf with a crane.
! Making fast what takes no time. Rprof or profvis shows that one line eats 90 percent. It is almost never the one you thought.
? Why is x <- c(x, i) so slow? || R makes a new vector each time and copies everything over. With 8,000 values that is 32 million copied numbers.
@ First step for a slow script? | Measure | Write C++ | Buy a computer | Remove all comments || Else you repair the wrong place.
@ What is wrong with x <- c(x, new) in a loop? | Everything is copied each time | It gives an error | It sorts | It changes the kind of the numbers || Prepare the place with numeric(n).
@ What is usually the quickest in R? | Working on the whole column | A while loop | A for loop with c() | Printing every step || The loop then runs in C.

=== rr-vecthink | No loops needed: thinking in whole columns | 3 | vectorised, recycling
> In R nearly everything works on whole rows of numbers. x * 2 doubles all.
& flow: 3 5 8 > x 2 > 6 10 16
~~~r
x <- c(3, 5, 8)
x * 2
x > 4
sum(x > 4)
x + c(10, 20, 30)
~~~
In many languages you write a loop: take the first, double it, take the second. In R you say it once for all: «x * 2» gives 6, 10, 16. «x > 4» gives FALSE, TRUE, TRUE, and since TRUE counts as 1, the sum is the number of hits: 2. Two rows of the same length are added place by place. If one is shorter, R begins it again from the start. It warns only when the lengths do not fit evenly. So c(1, 2, 3, 4) + c(10, 20) gives 11, 22, 13, 24 without a word. That is handy for one number and a trap for the rest.
% One stamp for the whole sheet.
! Different lengths: R repeats the shorter one without asking. Look at the lengths.
? How do I count with it? || TRUE counts as 1. sum(x > 4) is the number, mean(x > 4) the share.
@ mean(c(TRUE, FALSE, TRUE, TRUE)) gives ... | 0.75 | 3 | TRUE | Error || 3 of 4.
@ What is c(1, 2, 3, 4) + c(10, 20)? | 11 22 13 24 | 11 22 | An error | 30 30 30 30 || The short one is used twice.
=== rr-names | Calling values by name | 3 | named vectors, lookup
> Give a row names, and it becomes a small dictionary.
& grid: apple ; pear ; plum | 1.2 ; 0.9 ; 2.5
~~~r
price <- c(apple = 1.2, pear = 0.9, plum = 2.5)
price["pear"]
basket <- c("plum", "apple", "plum")
sum(price[basket])
~~~
Think of a price list. «price["pear"]» asks by name and not by place, so it does not matter in which order the list was written. The basket has "plum" twice. If you ask with the whole basket, R looks up each word: 2.5, 1.2, 2.5, together 6.2. This is a very quick way to replace codes by words: a named row with "m" = "male", and then «names_table[column]». If a word is missing in the list, you get NA. So check with «anyNA()» afterwards. With numbers as names, turn them into text first, or R takes them as places.
% Coat hooks with names.
! A name that does not exist gives NA, not an error.
? How do I get rid of the names? || unname(price), when they disturb.
@ price[c("apple", "apple")] gives ... | 1.2 twice | 1.2 once | 2.4 | Error || One for each word asked.
@ price["kiwi"] gives NA. What does that mean? | There is no such name | The price is 0 | An error stopped R | Kiwis are free || R tells you with NA and goes on.
=== rr-seqalong | The loop that runs although there is nothing | 3 | seq_along, 1:length
> 1:length(x) gives 1, 0 when x is empty. seq_along(x) gives nothing, as it should.
& vs: 1:length(x) ; empty: runs twice | seq_along(x) ; empty: does not run
~~~r
x <- c()
1:length(x)
seq_along(x)
for (i in seq_along(c("a", "b"))) print(i)
~~~
The loop «for (i in 1:length(x))» works for years. One day x is empty. length is 0, and 1:0 is not nothing but 1, 0, because R counts backwards. So the loop runs twice with places that do not exist, and somewhere later an odd error appears. «seq_along(x)» gives the places 1, 2, 3, and for an empty x it gives nothing at all. If you know only a number n, use «seq_len(n)». The same trap waits with «1:nrow(d)» when a filter left no rows. Get used to the safe form, then you never have to think about it.
% A postman who rings although there is no house.
! Finding it only on the day a list is empty for the first time.
? Do I need the number at all? || Often not: for (v in x) gives the value directly.
@ What gives 1:0? | 1 and 0 | Nothing | Only 1 | Error || It counts backwards.
@ A filter leaves no rows. What does 1:nrow(d) give? | 1 and 0 | Nothing | 0 | An error || nrow is 0, and 1:0 counts down.
=== rr-tablefun | Counting in one word: table | 3 | table, prop.table, cross table
> table counts each kind. With two columns you get a cross table. proportions makes shares.
& grid: ; no ; yes | cat ; 1 ; 2 | dog ; 2 ; 1
~~~r
pet <- c("cat", "dog", "cat", "dog", "dog", "cat")
ill <- c("yes", "no", "yes", "yes", "no", "no")
table(pet, ill)
round(proportions(table(pet, ill), 1), 2)
~~~
Six animals, three cats and three dogs. The cross table shows: of the cats two are ill, of the dogs one is ill. «proportions(..., 1)» divides each row by its sum: 67 percent of the cats and 33 of the dogs. With 2 you would get another question: which part of the ill animals are cats? Always say the sentence "of all ..." before you choose. «addmargins()» adds the sums. If a value was typed in two ways, "cat" and "Cat", table shows it at once. That makes it the best first look at any column of words.
% Tally marks on a beer mat.
! Gaps are left out silently. table(x, useNA = "ifany") shows them.
? What does the 1 mean? || Shares per row. A 2 would be per column.
@ You want the share of ill ones per animal kind (rows). Which one? | proportions(t, 1) | proportions(t, 2) | proportions(t) | sum(t) || 1 stands for rows.
@ You want "of all ill animals, how many are cats?". Rows are animals, columns ill. Which number? | proportions(t, 2) | proportions(t, 1) | table(t) | proportions(t, 3) || The ill ones stand in a column.
=== rr-cutbins | From numbers to drawers: cut | 3 | cut, breaks, labels
> Name the borders, name the drawers. right = FALSE means: the left border belongs in.
& cells: 0-17 18-64 65+ | child adult senior
~~~r
age <- c(17, 18, 40, 65)
cut(age, c(0, 18, 65, Inf), labels = c("child", "adult", "senior"), right = FALSE)
~~~
The borders are 0, 18, 65 and endless. That makes three drawers. The question is always where the border itself belongs. With «right = FALSE» the left border is inside: 18 is an adult and 65 is a senior. The standard is the other way: then 18 would be a child. Give one label less than borders, or R complains. A value outside all borders becomes NA, for example a negative age, and this happens silently. So count afterwards with «table(..., useNA = "ifany")». The result is a factor, and its order is that of your labels.
% Sorting eggs into S, M, L.
! Without right = FALSE the 18-year-old is a child.
? Drawers of equal size? || Use quantile(x) as borders.
@ With right = FALSE and borders 0, 18, 65: where is 65? | In the last drawer | In the middle one | Nowhere | In the first || The left border belongs in.
@ Borders 0, 18, 65 without Inf. What becomes of the age 70? | NA | senior | adult | An error || It lies outside all drawers.
=== rr-orderrows | Sorting a table | 3 | order, arrange, decreasing
> order says in which row the smallest, the second smallest ... stands. With that you pick the rows.
& flow: 30 10 20 > order: 2 3 1 > rows 2, 3, 1
~~~r
d <- data.frame(n = c("Ana", "Ben", "Cem"), pts = c(30, 10, 20))
order(d$pts)
d[order(-d$pts), ]
~~~
The points are 30, 10 and 20. «order» answers 2, 3, 1: the smallest stands in place 2, the next in 3, the largest in 1. If you use these numbers to pick rows, the whole table is sorted, and the names stay with their points. The minus turns it round, so Ana with 30 comes first. For text a minus does not work. Take «decreasing = TRUE» there, or «xtfrm». And do not forget the comma: «d[order(d$pts), ]» means "these rows, all columns". Rows with NA go to the end.
% A list of places: first comes chair 2.
! sort(d$pts) sorts only the column. The names stay where they were.
? By two columns? || d[order(d$city, -d$pts), ]
@ order(c(5, 9, 1)) gives ... | 3 1 2 | 1 5 9 | 1 2 3 | 9 5 1 || The smallest stands in place 3.
@ You use sort(d$pts) and put it back into the table. What happens? | Points stand beside the wrong names | The table is sorted | Nothing | An error || Only one column was moved.
=== rr-dupes | Who is in here twice? | 3 | duplicated, unique, distinct
> duplicated marks the second and each further one. With ! in front you keep the first of each.
& cells: Ana Ben *Ana* Cem *Ben* | the marked ones are repeats
~~~r
mail <- c("a@x", "b@x", "a@x", "A@x")
duplicated(mail)
duplicated(tolower(mail))
unique(tolower(mail))
~~~
«duplicated» walks from top to bottom and marks each value it has seen before. In a@x, b@x, a@x, A@x the third is a repeat. The fourth is not, because of the capital A. After «tolower» it is one as well. Often spaces are the reason too, so use «trimws». To keep one row per customer: sort by date with the newest first, then «d[!duplicated(d$id), ]». For whole rows, «duplicated(d)» compares all columns. Look at the repeats before you throw them away. Perhaps the same person really bought the same thing twice.
% A doorman who remembers faces.
! Capital letters and spaces: "A@x" counts as new.
? How do I keep the newest? || Sort by date, newest first, then !duplicated.
@ duplicated(c(1, 1, 1)) gives ... | FALSE TRUE TRUE | TRUE TRUE TRUE | FALSE FALSE TRUE | TRUE || The first one is no repeat.
@ You want to see all rows of repeated ids, also the first ones. What helps? | Marking from the front and also from the back, with fromLast = TRUE | unique(x) | sort(x) | rev(x) || From the front it marks the later ones, from the back the earlier ones.
=== rr-applytap | One number per group: tapply | 3 | tapply, aggregate, group mean
> Values, groups, function. In base R that is a single short line.
& bars: north 15 | south 40
~~~r
sales <- c(10, 20, 40); region <- c("north", "north", "south")
tapply(sales, region, mean)
aggregate(sales ~ region, FUN = sum)
~~~
You have three sales and beside them the region. «tapply(sales, region, mean)» puts the values into drawers by region and works out the mean in each: 15 for north and 40 for south. The result is a row with names, so «r["north"]» works. «aggregate» does the same but gives a table back, which is easier to join. The sign ~ reads "sales by region". Extra words for the function go at the end: «tapply(x, g, mean, na.rm = TRUE)». With two groups you write «tapply(x, list(a, b), mean)» and get a small cross table. For more steps, dplyr is easier to read.
% Coins into jars, then count each jar.
! Gaps: give na.rm = TRUE along at the end.
? When dplyr? || With several numbers and further steps group_by reads better.
@ tapply(c(2, 4, 9), c("a", "a", "b"), max) gives for a ... | 4 | 2 | 9 | 6 || The largest of 2 and 4.
@ Which call gives the number of values per region? | tapply(sales, region, length) | tapply(region, length) | length(sales) | sum(region) || length counts what lies in each drawer.
=== rr-strsplit | Taking texts apart and gluing them | 3 | strsplit, paste, sprintf
> strsplit cuts and gives a list. paste glues. sprintf puts numbers neatly into a sentence.
& flow: "a,b,c" > strsplit > "a" "b" "c" > paste > "a-b-c"
~~~r
p <- strsplit("Ana;17;Rome", ";")[[1]]
p[2]
paste(p, collapse = " | ")
sprintf("%s is %d and scores %.1f", p[1], as.integer(p[2]), 8.456)
~~~
"Ana;17;Rome" is cut at each semicolon into three texts. The result is a list, because you could have given ten lines at once, and «[[1]]» takes the parts of the first. «paste(p, collapse = "-")» glues them to one text again. In «sprintf» the places are marked: %s for a text, %d for a whole number, %.1f for one decimal. So 8.456 becomes 8.5. Careful: strsplit reads the sign as a pattern, and a point means "any sign". To cut at a real point write «fixed = TRUE». For whole tables read.csv is better than cutting by hand.
% Scissors and glue.
! Forgetting [[1]]. The result is a list because there could be several texts.
? What is the difference between sep and collapse? || sep goes between the parts, collapse joins all to one text.
@ paste("a", 1:3, sep = "") gives ... | "a1" "a2" "a3" | "a123" | "a 1 2 3" | Error || One text per number.
@ strsplit("1.2.3", ".") gives only empty texts. Why? | The point means any sign in a pattern | There are too many points | Numbers cannot be cut | R is broken || With fixed = TRUE it is an ordinary point.
=== rr-ifelsevec | One question for a thousand values | 3 | ifelse, vectorised condition
> if asks once. ifelse asks for each value.
& grid: value ; answer | 12 ; low | 60 ; ok | NA ; NA
~~~r
x <- c(12, 60, NA)
ifelse(x < 50, "low", "ok")
ifelse(is.na(x), "missing", ifelse(x < 50, "low", "ok"))
~~~
«if» makes one decision for one value. «ifelse» goes through all of them and gives an answer for each: low, ok, NA. The third stays NA, because nobody knows whether an unknown number is below 50. If you want your own word for it, ask first with «is.na». You can put one ifelse inside another, but after two it gets hard to read. Then take «cut» for numbers or «case_when» from dplyr. One trap: ifelse forgets special kinds. A date comes back as a plain number, such as 20454. dplyr's «if_else» keeps it.
% A sorting machine instead of a single question to a person.
! if (x > 50) with three values: today R stops with an error.
? More than three cases? || cut for numbers, case_when for everything else.
@ ifelse(c(1, 5) > 3, "yes", "no") gives ... | "no" "yes" | "yes" | "no" | Error || One answer per value.
@ ifelse on a column of dates gives numbers. What helps? | if_else from dplyr | Two times ifelse | round | A longer text || It keeps the kind of the values.
=== rr-listcols | Reading a nested answer: str and [[ ]] | 3 | lists, str, JSON
> str shows how something is built. Then go in step by step with $ or [[ ]].
& nest: answer > user > name | tags
~~~r
a <- list(user = list(name = "Ana", tags = c("r", "sql")), ok = TRUE)
str(a)
a$user$tags[1]
a[["user"]][["name"]]
~~~
Answers from the internet are boxes in boxes. «str(a)» shows the plan: a list with user and ok, in user a name and tags. Then go in step by step: «a$user$tags[1]» is "r". [ ] gives you a smaller box, [[ ]] opens it. So «x["a"]» is still a list, and calculating with it fails with "non-numeric argument". For names in a variable use [[ ]]: «a[[key]]». With 100 users of the same form, «sapply(users, \(u) u$name)» takes out all names. If a field is missing for some, sapply gives a list instead of a plain row, and that tells you to look closer.
% Boxes in boxes, each with a label.
! [ ] gives a smaller list, [[ ]] gives what is inside.
? And in many equal ones? || sapply(users, function(u) u$name)
@ x <- list(a = 5). What is x["a"]? | A list with one thing | 5 | "a" | Error || Only [[ ]] opens the box.
@ x <- list(a = 5). Why does x["a"] + 1 fail? | It is still a list | a is a text | 5 is too small | The quotes || Open the box first with x[["a"]].
=== rr-dodo | The same for each column | 3 | sapply, across, column-wise
> A table is a list of columns. sapply goes from column to column.
& flow: table > column 1: f > column 2: f > one result each
~~~r
d <- data.frame(a = c(1, NA, 3), b = c("x", "y", NA), c = c(4, 5, 6))
sapply(d, function(k) sum(is.na(k)))
sapply(d, class)
num <- sapply(d, is.numeric)
colMeans(d[num], na.rm = TRUE)
~~~
A table in R is a list, and each column is one member. So sapply walks from column to column. The first line counts gaps: one in a, one in b, none in c. «sapply(d, class)» shows the kinds, a good first look at any new file. «is.numeric» gives TRUE or FALSE for each column, and with that you choose only the number columns for the mean. Do not use «apply(d, 2, ...)» on a mixed table. It first turns everything into text, and numbers become "4". If you want a safe form that complains when something is odd, take «vapply» and say what you expect.
% An inspector goes from room to room with the same list.
! apply on a mixed table: everything becomes text first.
? In the tidyverse? || summarise(across(where(is.numeric), mean))
@ What does sapply(d, class) show? | The kind of each column | The names of the rows | The sum | The size in MB || Once per column.
@ apply on a table with names and numbers: why is the largest value "9" and not 10? | Everything became text | 10 is missing | apply rounds | 9 is larger || As text, "9" comes after "10".
=== rr-pipe | Reading from left to right: the pipe | 3 | native pipe, readable code
> x, then this, then that. The result on the left becomes the first input on the right.
& flow: numbers > only the positive > root > mean
~~~r
c(4, -1, 9, 16) |> Filter(f = \(v) v > 0) |> sqrt() |> mean()
round(mean(sqrt(c(4, 9, 16))), 1)
~~~
Without the pipe you read from the inside out: round(mean(sqrt(c(4, 9, 16))), 1). With it you read like a recipe: take the numbers, keep the positive ones, take the root, take the mean. For 4, 9 and 16 the roots are 2, 3 and 4, so the mean is 3. What stands on the left goes into the first place on the right. If it must go to another place, name it with _: «d |> lm(y ~ x, data = _)». Put each step on its own line, with the sign at the end of the line. If something looks wrong, delete the last steps and look in between.
% A recipe reads "peel, cut, fry", not "fry(cut(peel))".
! Forgetting the brackets: |> sqrt is an error, |> sqrt() is right.
? |> or %>%? || |> is built in since R 4.1. The other one comes with a package and can do a little more.
@ x is piped into f(2). What is that? | f(x, 2) | f(2, x) | x(f, 2) | f(2)(x) || x comes first.
@ Why does the sign stand at the end of the line and not at the start? | Otherwise R thinks the sentence is finished | It looks better | It is quicker | It does not matter || A complete line is run at once.
=== rr-lambda | A function without a name: \(x) | 3 | anonymous functions, lambda
> \(x) x + 1 is a short way to write function(x) x + 1. For small jobs you need only once.
& vs: function(x) x^2 ; long | \(x) x^2 ; short, the same
~~~r
sapply(1:4, \(x) x^2)
Reduce(\(a, b) a * b, 1:5)
Map(\(n, a) paste(n, a), c("Ana", "Ben"), c(17, 30)) |> unlist()
~~~
Some functions are needed only once, so they need no name. «\(x) x^2» reads "given x, give x squared". sapply uses it for 1 to 4 and gives 1, 4, 9, 16. «Reduce» takes the first two, makes one out of them, takes the next, and so on: 1 x 2 = 2, x 3 = 6, x 4 = 24, x 5 = 120. «Map» walks through two rows together, name and age. The short form exists since R 4.1. In older scripts you read function(x). As soon as it has more than two lines or appears twice, give it a name, because then you can test it.
% A note on a scrap of paper instead of a printed form.
! Eight lines in a lambda. Then give it a name.
? What does Reduce do? || Takes two, makes one, takes the next: 1 x 2 x 3 x 4 x 5.
@ sapply(1:3, \(i) i * 10) gives ... | 10 20 30 | 60 | 1 2 3 | Error || Once for each.
@ What does Reduce(\(a, b) a + b, 1:4) give? | 10 | 24 | 4 | 1 2 3 4 || 1 plus 2 plus 3 plus 4.
=== rr-replicate | Do it 10,000 times: replicate | 3 | simulation, replicate, set.seed
> Write the experiment once, repeat it, look at the results. set.seed makes it repeatable.
& flow: throw 2 dice > sum > 10,000 times > share of sevens
~~~r
set.seed(1)
s <- replicate(10000, sum(sample(1:6, 2, replace = TRUE)))
mean(s == 7)
quantile(s, c(.05, .95))
~~~
What is the chance for a sum of 7 with two dice? You could count: 6 of 36, 16.7 percent. Or you let R throw 10,000 times and count, which gives about the same. The second way also works when nobody knows a formula. «replicate» repeats the line and collects the results. «replace = TRUE» is needed, because two dice may show the same number. «set.seed(1)» fixes the chance, so that you and I get the same numbers. The error of a share is about the root of p times (1 - p) divided by n: here 0.4 percent. For ten times less error you need a hundred times more throws.
% Not calculating the chance, but playing it.
! sample without replace = TRUE: two dice could never show the same.
? How many times? || 10,000 give about half a percent of error in shares.
@ Why set.seed? | The same result next time | Better luck | More speed | More dice || So others can check it.
@ You forget replace = TRUE with two dice. Which sum becomes too rare? | 2 and 12 | 7 | 3 | None || Two ones or two sixes could never come.
=== rr-merge-check | Joining without surprises | 3 | merge, all.x, row count check
> Before: is the key unique? After: as many rows as before? Two lines that save a day.
& flow: key unique? > merge > same number of rows? > who found no partner?
~~~r
o <- data.frame(id = 1:3, c = c("a", "b", "z")); k <- data.frame(c = c("a", "b", "b"), town = c("Rome", "Oslo", "Lima"))
any(duplicated(k$c))
m <- merge(o, k, all.x = TRUE); m
c(nrow(o), nrow(m))
~~~
Three orders, and the customer list has b twice, with Oslo and Lima. After merging there are four rows: a once, b twice, z once with an empty town. If you add up the orders now, b counts double. So check before: «any(duplicated(k$c))» says TRUE, and you clean the list first. Check after: 3 rows before, 4 after. «all.x = TRUE» keeps order 3, whose customer is unknown. Without it, it would vanish silently. dplyr can check for you: «left_join(o, k, by = "c", relationship = "many-to-one")» stops with an error if the key is there twice.
% Marrying two lists: some get two partners, some none.
! Without all.x = TRUE, order 3 disappears silently.
? What does merge do with the order of rows? || It sorts by the key. Do not rely on the old order.
@ The table has more rows afterwards than before. Why? | The key is there twice on the right | Always so | NA | A bug in R || Each partner gives a row.
@ Before 1,000 rows, after 1,000 rows. Is everything fine? | Not surely, some may have found no partner | Yes, always | No, never | Only for numbers || Count also the empty cells in the new columns.
=== rr-dateseq | Counting with days | 3 | as.Date, seq by month, difftime
> Text becomes a date once, then you can count, compare and build rows.
& flow: "2026-03-01" > as.Date > + 30 > format
~~~r
d <- as.Date("2026-01-31")
d + 30
seq(as.Date("2026-01-01"), by = "month", length.out = 4)
as.numeric(as.Date("2026-12-24") - as.Date("2026-11-30"))
format(d, "%d.%m.%Y")
~~~
Inside, a date is a number: days since 1 January 1970. That is why «d + 30» works, and why a subtraction gives days: from 30 November to 24 December are 24. «seq(..., by = "month")» makes the first day of four months. With the 31st it goes wrong, because February has no 31st and R counts on into March. So calculate with the first of the month. «format(d, "%d.%m.%Y")» writes it for people. Other ways of writing must be described when reading: %y is a year with two digits, %Y with four. If you get NA, the pattern does not fit.
% A calendar instead of a text about a calendar.
! Other ways of writing need a pattern: as.Date("31/01/26", "%d/%m/%y").
? January 31 plus one month? || seq by month gives March 3. Start with the first day of the month.
@ as.Date("2026-03-01") - 1 is ... | 2026-02-28 | 2026-03-00 | 2026-02-29 | Error || 2026 is no leap year.
@ as.Date("24.12.2026") gives an error or nonsense. What is missing? | The pattern "%d.%m.%Y" | A comma | The time | Quotes || R expects year, month, day with hyphens.
=== rr-readfix | Reading a file that is a little different | 3 | read.csv, dec, sep, encoding
> Semicolon and comma for decimals? read.csv2, or say it: sep = ";", dec = ",".
& grid: file ; say | a;1,5 ; sep and dec | "-" for missing ; na.strings | 00123 ; colClasses
~~~r
t <- "id;price;note\n007;1,50;-\n012;2,75;ok"
d <- read.csv(text = t, sep = ";", dec = ",", na.strings = "-", colClasses = c(id = "character"))
d
sum(d$price)
~~~
In much of Europe the comma stands for the decimals, so files use a semicolon between the values. With the normal read.csv the whole line ends up in one column. Say «sep = ";"» and «dec = ","», or take «read.csv2», which means exactly that. «na.strings = "-"» makes a real gap out of the minus. «colClasses» keeps the id as text, or 007 becomes 7. Then check with «str(d)»: price must be num and id chr. Strange letters such as Ã¼ point to the encoding. Try «fileEncoding = "latin1"» or "UTF-8". The sum here is 1.50 + 2.75 = 4.25.
% A letter in another handwriting: tell the reader how the 7 looks.
! Zeros at the front vanish if the number is not read as text.
? How do I see that something is wrong? || str(d): a price that is chr was not understood.
@ The price column is text after reading. Likely reason? | A comma for the decimals | Too many rows | A long name | The colour || R expects a point.
@ After reading there is only one column. What is the likely reason? | The wrong separator | Too few rows | The decimals | Missing values || Tell R that a semicolon stands between the values.
=== rr-colorsgg | Colours with sense in ggplot | 3 | scale_colour, viridis, manual
> Amount: one colour, light to dark. Kinds: few clear colours. One thing important: colour for it, grey for the rest.
& grid: data ; scale | amount ; scale_fill_viridis_c() | kinds ; scale_colour_brewer() | one hero ; scale_colour_manual()
~~~norun
library(ggplot2)
ggplot(d, aes(year, value, group = land, colour = land == "India")) +
  geom_line() +
  scale_colour_manual(values = c("grey80", "firebrick"), guide = "none")
~~~
Twelve lines in twelve colours, and nobody finds India. If India is red and the others are light grey, the chart answers the question at once. That is the third rule: one important thing gets the colour. For amounts take one colour from light to dark, or viridis, which can also be read in grey and by people who mix up red and green. For kinds take at most six clear colours. And remember where the colour stands: inside «aes()» it depends on a column, outside it is one colour for all. «aes(colour = "blue")» gives you red points and a funny legend.
% A spotlight on the stage.
! Rainbow for amounts. The eye sees borders where there are none.
? aes inside or outside? || Inside aes: colour depends on the data. Outside: one colour for all.
@ You want all points blue. Where does colour = "blue" stand? | Outside aes | Inside aes | In library | In print || It does not depend on a column.
@ aes(colour = "blue") shows red points. Why? | "blue" is taken as a kind and gets the first standard colour | Blue is broken | The data is red | R has no blue || Put it outside aes for one fixed colour.
=== rr-facetgg | Many small pictures: facets | 3 | facet_wrap, free scales, small multiples
> One picture per group, same axes. Twelve lines in one picture are spaghetti, twelve small ones are readable.
& vs: One picture ; 12 lines, knot | 12 pictures ; each clear, easy to compare
~~~norun
ggplot(d, aes(month, sales)) +
  geom_line(data = transform(d, shop2 = shop, shop = NULL), aes(group = shop2), colour = "grey85") +
  geom_line(colour = "steelblue") +
  facet_wrap(~shop)
~~~
One picture per shop, all with the same axes. So you see at a glance who is high and who is falling. The example adds a trick: all other shops are drawn as grey lines behind each picture. Now you see whether a shop is unusual, not only how it goes. For this the column shop must be renamed in the grey layer, or each picture would show only its own line. If shops differ a hundredfold, the small ones are flat with equal axes. «scales = "free_y"» helps, but then heights cannot be compared, so say so in the caption. Or show an index with the start at 100.
% A stamp collection.
! scales = "free" makes small shops look as large as big ones. Say so if you use it.
? What do the grey lines do? || They show all others in each picture. So one sees whether a shop is unusual.
@ Why the same axes? | So one can compare heights | It is prettier | It saves ink | ggplot demands it || Otherwise 10 looks like 1,000.
@ Why is shop set to NULL in the grey layer? | So that this layer appears in every picture | To delete the data | To save memory | For the colour || Without the column, ggplot does not split this layer.
=== rr-ggsave | Saving a chart that stays sharp | 3 | ggsave, dpi, device
> Fix the size in centimetres or inches, then the letters fit. PDF or SVG for print, PNG with 300 dpi for slides.
& grid: for ; take | print ; PDF | slide ; PNG, 300 dpi | web ; SVG
~~~norun
ggsave("sales.png", plot = p, width = 16, height = 9, units = "cm", dpi = 300)
~~~
Letters in ggplot have a fixed size, for example 11 points. If the picture is 30 cm wide and you shrink it to 15 on the slide, the letters shrink too and nobody can read them. So choose the width that it will have in the end: 16 cm for a slide half, 8 for a column. dpi says how many dots are used per inch, and 16 cm with 300 dpi are about 1,890 dots. PDF and SVG save lines instead of dots and stay sharp at any size. For scatter plots with 100,000 points they get huge, so take PNG there.
% Ordering a frame before painting.
! Dragging the window and taking a screenshot.
? The letters are too small. What now? || Choose a smaller width. Everything then looks larger.
@ The text is tiny on the slide. What do you change? | Smaller width and height | More dpi | Another colour | PDF instead of PNG || The letters keep their size, the frame shrinks.
@ The letters are too small. Why does a larger dpi not help? | It only adds dots, the proportions stay | It makes them smaller | It is forbidden | It does help || Change width and height instead.
=== rr-lmdiag | Four pictures after each regression | 4 | residual plots, diagnostics
> Gaps against guesses: no pattern allowed. Gaps against the bell: on the line. Does the spread grow? Does one point pull?
& grid: picture ; good is | gaps ; cloud without shape | QQ ; on the line | spread ; the same everywhere | lever ; nobody alone at the right
~~~r
m <- lm(dist ~ speed, cars)
round(summary(m)$r.squared, 2)
head(sort(cooks.distance(m), decreasing = TRUE), 2) |> round(2)
cor(fitted(m), abs(resid(m))) |> round(2)
~~~
The model says: the braking distance grows evenly with speed. R squared is 0.65. But look at the gaps. First picture: gaps against guesses. Here they bend slightly and get wider for quick cars, so something is missing. Second: do the gaps follow a bell? Third: is the spread the same everywhere? Here it grows, like a fan. Fourth: does a single point pull the line? Cook's distance names rows 49 and 23. «plot(m)» draws all four. For braking, physics even tells you what is missing: the way grows with the square of the speed. Try «lm(dist ~ speed + I(speed^2), cars)».
% The doctor also listens when you say that you are well.
! Only looking at R squared. A bent curve can have 0.9.
? What do I do with a fan shape? || Take the log of y, or calculate the errors robustly.
@ The gaps form a U. What is missing? | A bend, for example x squared | More rows | A smaller p | Another colour || The straight line does not fit.
@ The gaps get wider for large guesses. What can you try? | The logarithm of the target | Fewer rows | More colours | Another package || Then growing errors often become equal ones.
=== rr-factorlev | Why is April first? Order of factors | 3 | factor levels, relevel, reorder
> Words are sorted by the alphabet. A factor with levels keeps your order, in tables, charts and models.
& cells: Apr Feb Jan Mar | Jan Feb Mar Apr | alphabet above, sense below
~~~r
m <- c("Mar", "Jan", "Feb", "Jan")
table(m)
table(factor(m, levels = month.abb[1:4]))
~~~
R sorts words by the alphabet: Apr, Feb, Jan, Mar. In a chart that is nonsense. «factor(m, levels = month.abb[1:4])» sets the order Jan, Feb, Mar, Apr, and tables, charts and models keep it. April now appears with 0, because the level exists although no value has it. That can be useful, or you remove it with «droplevels». A typing mistake in the levels turns values into NA without a word, so count the gaps before and after. In a regression the first level is the one all others are compared with. «relevel(f, ref = "placebo")» changes it.
% Seats with numbers instead of by the alphabet.
! A typing mistake in levels gives NA without a word.
? And in models? || The first level is the comparison. relevel(f, ref = "placebo") changes it.
@ factor("Jun", levels = c("Jan", "Feb")) gives ... | NA | "Jun" | Error | "Jan" || It is not among the levels.
@ After factor() there are 12 new NA. What is likely? | A word is missing or misspelled in the levels | 12 months | Nothing | Too many rows || Words that are no level become NA.
=== rr-naomit | One gap and everything is NA | 3 | na.rm, complete.cases
> mean(c(1, NA)) is NA, because nobody knows. na.rm = TRUE leaves the gap out. Say how many there were.
& flow: any gaps? > how many, where? > leave out or fill > write it down
~~~r
x <- c(4, NA, 8)
mean(x)
mean(x, na.rm = TRUE)
sum(is.na(x))
NA == NA
~~~
NA means "there was something, but we do not know it". So the mean of 4, unknown and 8 is unknown. «na.rm = TRUE» says: calculate with the rest, here 6. That is only fair if the gap came by chance. If the slowest runners did not write down their time, the mean gets too good. So count first: «colSums(is.na(d))» shows the gaps per column. «NA == NA» is NA too, since two unknown things may be equal or not. A regression with lm throws out each row with a gap. With ten columns that can be half of your data, so look at the number of rows used.
% A sum with an ink blot on it.
! x == NA is always NA. Ask with is.na(x).
? What does lm do with gaps? || It leaves out the whole row, and says so in one small line.
@ mean(c(2, NA, 4), na.rm = TRUE)? | 3 | NA | 2 | 6 || The gap is left out.
@ 100 rows, each of 5 columns has 10 gaps at different places. How many rows can lm still use? | As few as 50 | 90 | 100 | 95 || Each gap costs its whole row.
=== rr-integerdiv | Remainders: %% and %/% | 3 | modulo, integer division
> %/% how often does it fit, %% what is left. With these you get minutes, every third row, even numbers.
& flow: 125 minutes > %/% 60 = 2 > %% 60 = 5 > 2 h 5 min
~~~r
125 %/% 60
125 %% 60
x <- 1:10
x[x %% 3 == 0]
~~~
125 minutes: how many full hours? «125 %/% 60» is 2. What is left? «125 %% 60» is 5. So 2 h 5 min. The rest is useful for rhythms: «x %% 3 == 0» picks 3, 6 and 9, and «i %% 2» makes even and odd, for example to colour every second row. For groups: (i - 1) %/% 10 gives 0 for the first ten, 1 for the next ten, and so on. With decimals be careful: 1 %% 0.1 does not give 0 but almost 0.1, because 0.1 cannot be stored exactly. Then calculate in whole cents instead of dollars.
% Eggs into boxes of six: full boxes and loose eggs.
! -1 %% 5 is 4 in R, as in Python, but not in all languages.
? What else? || Colour every second row, split into five groups: i %% 5.
@ 17 %% 5 gives ... | 2 | 3 | 3.4 | 12 || 3 x 5 = 15, 2 left.
@ How do you get the last digit of a whole number x? | x %% 10 | x %/% 10 | x / 10 | x - 10 || The rest after dividing by ten.
=== rr-regmatch | Pulling out the number | 3 | regmatches, sub, regex
> Find the pattern, take only what fits. sub with brackets keeps the part you mean.
& flow: "Room 12b, 3rd floor" > digits > 12
~~~r
t <- c("order 771 paid", "order 82 open", "no number")
sub(".*?(\\d+).*", "\\1", t, perl = TRUE)
as.integer(ifelse(grepl("\\d", t), gsub("\\D", "", t), NA))
unlist(regmatches(t, gregexpr("[a-z]+$", t)))
~~~
In "order 771 paid" you want 771. The pattern «\d+» means "one or more digits". In R you write two backslashes, because one is used up by R itself. «gsub("\\D", "", t)» throws out everything that is no digit. That is easy but dangerous: "Room 12b, 3rd floor" becomes 123. So it is safer to pull out the first group of digits. If there is none, «sub» gives the whole text back, so ask first with «grepl». «regmatches» with «gregexpr» gives all hits as a list. The package stringr has clearer names for it: «str_extract(t, "\\d+")» gives 771, 82 and NA.
% A magnet in a box of odds and ends.
! If nothing fits, sub gives the whole text back unchanged.
? Why two backslashes? || One for R, one for the pattern. Or r"(\d+)".
@ gsub("\\D", "", "A1B2") gives ... | "12" | "AB" | "A1B2" | 12 || Everything that is not a digit goes.
@ gsub("\\D", "", "Room 12b, 3rd floor") gives what? | "123" | "12" | "3" | "Room" || All digits are glued together, also those that do not belong together.
=== rr-matrixr | Rows of a table as arrows: %*% | 3 | matrix multiplication in R
> * multiplies place by place, %*% is the real matrix product. solve finds x.
& vs: A * B ; place by place | A %*% B ; row times column
~~~r
A <- matrix(c(2, 1, 1, 3), 2)
b <- c(5, 10)
x <- solve(A, b); x
drop(A %*% x)
~~~
Two equations with two unknowns: 2x + y = 5 and x + 3y = 10. As a matrix, A holds the numbers in front, b the right side, and «solve(A, b)» gives x = 1 and y = 3. Test it with «A %*% x», which gives 5 and 10 again. The sign * would multiply place by place, a different thing. matrix(c(2, 1, 1, 3), 2) fills down the columns: first 2 and 1, then 1 and 3. If you type row by row, add «byrow = TRUE». Never write «solve(A) %*% b». It works, but it is slower and less exact than solve(A, b). If A cannot be solved, R says "singular": one equation repeats another.
% Two different buttons that look alike.
! matrix() fills by columns. byrow = TRUE changes it.
? Regression by hand? || solve(t(X) %*% X, t(X) %*% y) gives the same as lm.
@ matrix(1:4, 2) has in the first row ... | 1 and 3 | 1 and 2 | 2 and 4 | 3 and 4 || Filled down the columns.
@ R says "system is exactly singular". What does it mean? | One equation says nothing new | A is too large | b is missing | R is too old || Then there is no single solution.
=== rr-optimr | Let R find the best value: optimise | 3 | optimise, optim, objective
> Write a function that gives the price of a choice. R tries until it finds the lowest.
& plot: price; profit | profit: 5,0 10,400 15,600 20,600 25,400 30,0
~~~r
profit <- function(p) (p - 5) * (120 - 4 * p)
b <- optimise(profit, c(5, 30), maximum = TRUE)
round(unlist(b), 1)
o <- optim(c(0, 0), \(v) (v[1] - 3)^2 + (v[2] + 1)^2); round(o$par, 2)
~~~
A cup costs you 5 to make. At price p, 120 - 4p people buy. At 5 you earn nothing, at 30 nobody comes. In between is the peak: optimise finds 17.5 with a profit of 625. It narrows the range step by step and needs a function with one number. For two or more numbers take «optim» with a starting point. Here it walks from (0, 0) to (3, -1). optim always looks for the smallest value, so put a minus in front of a profit. With several valleys it stays in the nearest one. Start from ten places and keep the best. Check the field «convergence»: 0 means it finished properly.
% Searching for the warmest place in a room, with closed eyes.
! Several valleys: it finds the next one. Start from different places.
? One or many numbers? || optimise for one, optim for several.
@ profit has its peak between 5 and 30. What is a good first guess here? | The middle | 5 | 30 | 0 || The curve is even on both sides.
@ optim gives another result from each starting point. What does that show? | There are several valleys | R is broken | The result is exact | Take the first || Keep the best of many starts.
=== rr-powertest | How many people do I need? | 3 | power.t.test, sample size
> Difference, spread, how sure: from three numbers R calculates the fourth.
& plot: people per group; chance to find it | power: 20,0.34 40,0.6 64,0.8 100,0.94
~~~r
p <- power.t.test(delta = 5, sd = 10, power = .8); ceiling(p$n)
power.prop.test(p1 = .10, p2 = .12, power = .8)$n |> ceiling()
~~~
Four numbers belong together: difference, spread, number of people, and the chance to find the difference. Give three, and R tells you the fourth. For a difference of 5 with a spread of 10 and a chance of 80 percent you need 64 per group. Twice the difference needs only 17, a quarter. For shares: from 10 to 12 percent you need about 3,840 per group. So small changes on a website need thousands of visitors. Take the smallest difference that would matter to you, not the one you hope for. And do it before the study. Afterwards, with the result you found, it tells you nothing new.
% How long must one fish to be able to say: "There are no fish here"?
! Calculating it afterwards with the result you found. That says nothing new.
? Half the difference? || Four times as many people.
@ From 10 to 12 percent needs thousands. Why so many? | The difference is small | R is slow | 10 is a bad number | Percent are forbidden || Small things need many eyes.
@ You have only 20 people per group and expect a difference of 5 with a spread of 10. What does that mean? | You will find it in only about a third of cases | It is enough | You find it surely | The spread shrinks || The power at 20 per group is about 0.34.
=== rr-boot1 | How sure is this median? The bootstrap | 3 | bootstrap, confidence interval
> Draw from your own data with putting back, calculate, repeat 2,000 times. The spread is the uncertainty.
& flow: 30 values > draw 30 with putting back > median > 2,000 times > middle 95 percent
~~~r
set.seed(1); x <- round(rexp(30, 1 / 20), 1)
b <- replicate(2000, median(sample(x, replace = TRUE)))
median(x); quantile(b, c(.025, .975))
~~~
You have 30 waiting times, and the median is one number. How sure is it? You cannot ask 2,000 new groups of 30 people. So you pretend that your 30 are the world and draw 30 from them, with putting back. Some come twice, others not at all. Each draw has its own median. After 2,000 draws, the middle 95 percent of the medians is your range. It works for almost anything: medians, quotients, correlations. It cannot help if the 30 were chosen badly, and with 5 values it is of little use. For the largest value it fails, because no draw can be larger than what you have.
% Stirring the same soup and tasting again.
! With 5 values it helps little. It cannot see what is not in there.
? Why with putting back? || Otherwise it would be the same 30 each time.
@ What changes from draw to draw? | Which values come twice or not at all | The true value | The number of values | The unit || Always 30, in other mixtures.
@ You want a range for the largest value of all. Does the bootstrap help? | No, a draw is never larger than your data | Yes, very well | Only with 2,000 draws | Only for medians || It can only mix what is there.
=== rr-glmread | Reading a glm: from log odds to people | 3 | logistic regression, exp(coef), predict
> exp of the coefficient is a factor for the odds. Better for people: predicted chances for two examples.
& flow: coefficient 0.31 > exp = 1.36 > "odds times 1.36 per mile" > chance 16 against 68 percent
~~~r
m <- glm(am ~ mpg, binomial, mtcars)
round(exp(coef(m)["mpg"]), 2)
round(predict(m, data.frame(mpg = c(16, 24)), type = "response"), 2)
~~~
The model asks whether a car has a manual gearbox, from its miles per gallon. The coefficient is 0.31, and nobody can imagine log odds. exp of it is 1.36: each mile more multiplies the odds by 1.36. That is still hard for most readers. So predict two examples: a car with 16 miles has a chance of 16 percent, one with 24 has 68. Everybody understands this. Do not forget «type = "response"», or you get log odds such as -1.7. And say that it is no cause: it is a link in 32 old cars.
% Not "the factor is 1.36" but "of 100 such cars about 68".
! predict without type = "response" gives log odds. -1.7 is not a chance.
? What if the factor is below 1? || Then the chance falls: 0.8 means 20 percent less odds.
@ exp(coef) = 2 means ... | Double the odds | Double the chance | 2 percent more | 2 people || Odds, not chance.
@ predict() gives -1.7. What did you forget? | type = "response" | The data | exp of the data | set.seed || Without it R gives log odds.
=== rr-surv | Who is still there? Survival curves | 3 | survival, censoring, Kaplan-Meier
> Some have left, some are still there. The still-there ones count until today. After that nobody knows.
& plot: month; share still there | curve: 0,1 2,0.8 4,0.6 7,0.3 10,0.3
~~~r
t <- c(2, 4, 4, 7, 9); left <- c(1, 1, 0, 1, 0)
S <- 1
for (k in sort(unique(t[left == 1]))) { S <- S * (1 - sum(t == k & left == 1) / sum(t >= k)); cat(k, round(S, 2), "\n") }
~~~
Five customers. One left after 2 months, one after 4, one was last seen at 4 and had not left, one left after 7, one is still there at 9. At month 2 five are at risk and one leaves: 0.8. At month 4 four are at risk and one leaves: 0.6. At month 7 only two are left, one leaves: 0.3. The one last seen at 4 counts until then and disappears afterwards without counting as a loss. The larger the drop at the end, the fewer people stand behind it, so do not trust the right end of the curve. The package survival draws it with a range.
% A race that is stopped while some are still running.
! Leaving out those who are still there. Then the average time becomes much too short.
? With a package? || survival: survfit(Surv(t, left) ~ group), and coxph for influences.
@ A customer has been here for 9 months and stays. What do we know? | At least 9 months | Exactly 9 | Nothing | He leaves in the tenth || More is not known.
@ At the end of the curve only two people are left. What do you think of it? | It is very unsure there | It is exact | It is wrong | It can be left out of the drawing without a word || One single person moves it by a half.
=== rr-clusterr | Groups in five lines: scale, dist, hclust | 3 | hclust, kmeans, scaling
> Same scale, distances, build a tree, cut it. Look at the means of the groups and give them names.
& flow: scale > dist > hclust > cutree > means per group
~~~r
d <- scale(mtcars[, c("mpg", "hp", "wt")])
g <- cutree(hclust(dist(d), "ward.D2"), 3)
table(g)
aggregate(cbind(mpg, hp, wt) ~ g, cbind(mtcars, g), \(v) round(mean(v), 1))
~~~
Three columns: miles per gallon, horse power and weight. Horse power goes up to 335 and weight only to 5.4, so without scale the horse power decides alone. After scaling, dist measures how far each car is from each other one, and hclust joins the two nearest again and again until one tree is left. «cutree(..., 3)» cuts it into three groups. The means tell you who they are: small and thrifty, middle, large and strong. Draw the tree with «plot» and look for long branches. That is where cutting makes sense. For more than about 10,000 rows the table of distances gets too large, so take kmeans.
% Sorting washing: first by eye, then you name the piles.
! Without scale only horse power counts, because its numbers are large.
? How many groups? || Look at the tree: where are the long branches?
@ Why scale first? | So that each column counts equally | For speed | For colours | dist demands it || hp up to 335, wt up to 5.
@ Why does nobody use hclust for a million rows? | The table of all distances would be gigantic | It needs labels | It is forbidden | It finds only two groups || A million times a million pairs.
=== rr-prcomp | Many columns, two axes: prcomp | 3 | PCA in R, biplot, variance explained
> prcomp(x, scale. = TRUE) looks for the longest directions. summary tells how much is in them.
& bars: PC1 73 | PC2 17 | PC3 5 | rest 5
~~~r
p <- prcomp(mtcars[, 1:7], scale. = TRUE)
round(summary(p)$importance[2, 1:3], 2)
round(p$rotation[, 1], 2)
~~~
Seven columns about cars say much the same: large, heavy, strong, thirsty. prcomp looks for the direction in which the cars differ most. It holds 73 percent of all differences, the second 17, together 90. So a flat picture with two axes shows nearly everything. In «rotation» you read what the first axis means: cylinders, size and weight with one sign, miles per gallon with the other. So it is "large and thirsty against small and thrifty". The sign may be turned on another computer. That does not matter. Gaps are not allowed, so handle them first. «biplot(p)» draws points and arrows together.
% Photographing a statue from the side on which one sees most.
! The dot in scale. belongs to it. Without scaling the largest numbers win.
? What do the numbers in rotation say? || Which columns make up the axis, and in which direction.
@ PC1 and PC2 hold 90 percent. What is a picture of the two? | A good summary | Everything | Useless | Two old columns || 10 percent are missing.
@ On your friend's computer all signs of PC1 are turned. Who is right? | Both, only the direction is swapped | You | Your friend | Nobody || Plus and minus are only two ends of the same axis.
=== rr-parallel | Using all cores: parallel | 3 | parallel, future, mclapply
> Independent jobs can be shared out. In R: parLapply, or future.apply with one more word.
& flow: 1,000 jobs > 4 workers, 250 each > collect
~~~norun
library(future.apply)
plan(multisession, workers = 4)
res <- future_lapply(1:1000, one_job, future.seed = TRUE)
~~~
100 jobs of 10 seconds need 1,000 seconds one after the other. With four workers it is about 250, if no job needs the result of another. First a plan is made: «plan(multisession, workers = 4)» starts four R sessions. Data must be copied to each of them, which costs time and memory, so tiny jobs get slower. Then hand over 250 at once instead of one by one. Leave one core free, or the computer freezes. With chance, each worker needs its own seed. «future.seed = TRUE» takes care of it and makes the result repeatable. Try it with one worker first, because errors are easier to read there.
% Four people peel potatoes. One boils.
! Tiny jobs: handing them over takes longer than the work.
? And chance? || Each worker needs its own seed. future.seed = TRUE does it.
@ Each job takes 0.001 s. Worth it? | No, handing over is dearer | Yes | Only on Mondays | Always with 8 || The overhead wins.
@ 1,000 jobs of 1 millisecond. What do you do? | Run them one after the other | Take 100 workers | Buy a computer | Take the network || Handing them over costs more than the work.
=== rr-renv | It worked last year: renv | 3 | renv, lockfile, reproducibility
> renv writes down which package in which version was used. A year later: renv::restore().
& flow: init > work > snapshot > file in Git > elsewhere: restore
~~~norun
renv::init()
renv::snapshot()
renv::restore()
~~~
A year later your script breaks, because a package has changed. With renv each project has its own shelf of packages. «snapshot()» writes name and version of each into the file renv.lock. A colleague types «restore()» and gets exactly the same. Save the lock file in Git, not the packages themselves. When you want newer versions, update, run the script, compare the results, and only then make a new snapshot. The version of R is noted in the file but not installed. For very strict needs, such as a medical study, put R itself into a Docker image.
% A photo of the shelf before you clear it.
! Updating all packages the evening before you hand in.
? What about the R version? || It is in the file as well, but you must install it yourself, or use Docker.
@ What belongs in Git? | renv.lock | The whole library folder | Nothing | The R program || The list is enough.
@ After updating packages the result changed. How do you get back? | renv::restore() with the old lock file from Git | Reinstall Windows | Delete the script | Wait || The old versions are written in it.
=== rr-testthat | Small tests for your functions | 3 | testthat, expect_equal
> Write what must come out. If somebody changes something later, it rings.
& flow: function > three examples with answers > run on each change
~~~r
clean <- function(s) as.numeric(sub(",", ".", gsub("[^0-9,.-]", "", s)))
stopifnot(clean("2,5 kg") == 2.5, clean("-3") == -3, is.na(clean("")))
isTRUE(all.equal(.1 + .2, .3))
~~~
The function turns "2,5 kg" into 2.5. Three examples with their answers are enough for a start: a normal one, a negative one, an empty one. If somebody changes the function next month and "-3" becomes 3, the test rings at once. «stopifnot» needs no package. In a package you use testthat, with sentences such as "gives NA for empty text". Comparing decimals with == is a trap: 0.1 + 0.2 differs from 0.3 in the 17th digit. «isTRUE(all.equal(...))» allows a tiny gap. Whenever you find a mistake, first write the test that shows it, then repair it.
% A smoke detector: quiet for years, then worth gold.
! == with decimals: .1 + .2 == .3 is FALSE. Use all.equal or expect_equal.
? Which cases? || Normal, empty, negative, NA, very large.
@ Why not .1 + .2 == .3? | Tiny rounding differences | R cannot add | The points | It works || They differ in place 17.
@ A user finds a mistake. What do you write first? | A test that shows it | An excuse | A new function | A longer help page || Then you know when it is repaired, and it cannot come back.
=== rr-roxy | Describing functions where they stand | 3 | roxygen2, documentation, package
> Lines with #' above the function become the help page. What goes in, what comes out, an example.
& flow: #' lines > document() > ?clean works
~~~norun
#' Turn a text with a unit into a number
#' @param s Text such as "2,5 kg"
#' @return A number, NA if there is none
#' @examples clean("2,5 kg")
#' @export
clean <- function(s) as.numeric(sub(",", ".", gsub("[^0-9,.-]", "", s)))
~~~
You write «?clean» and want to know in five seconds: what goes in, what comes out, how do I use it? The lines with #' stand right above the function, so you change them when you change the code. «@param» describes each input, «@return» the result, also what happens in odd cases, and «@examples» are lines that really run. R tests them when the package is checked. «devtools::document()» turns them into help pages. A package is only a folder with a fixed form. «usethis::create_package("mytools")» makes one in a second, and even one with three functions saves you from copying.
% A label on the jar, not in a book at home.
! Describing how it works instead of what it is for.
? When is a package worth it? || As soon as you copy the same functions into the third project.
@ What does @export do? | Others may use the function | Writes a file | Sends mail | Deletes it || Without it, it stays inside.
@ Which line helps most readers? | A short example that runs | The history of the function | The author's town | A long title || People copy the example and change it.
=== rr-sf | Maps in R: sf | 3 | sf, spatial data, choropleth
> A map is a table with a column "shape". Join your numbers to it, then draw.
& flow: shapes of the areas > merge with numbers > geom_sf > map
~~~norun
library(sf); library(ggplot2)
map <- merge(st_read("areas.gpkg"), numbers, by = "id")
ggplot(map, aes(fill = per_100k)) + geom_sf(colour = "white") + scale_fill_viridis_c()
~~~
The file holds the shapes of areas, one row each, with an id. Your table holds numbers with the same id. After joining, each shape has its value, and «geom_sf» fills it with colour. Always divide by the people first: 30 cases among 60,000 are 50 per 100,000. If a map has holes, some ids did not match, often because "05" became 5. To measure distances, turn the degrees into a system with metres: «st_transform(map, 32614)» for the middle of Texas, for example. If two layers do not lie on top of each other, they have different systems. «st_crs()» shows it.
% A colouring book in which the numbers choose the pencil.
! Counting heads instead of per 100,000. Then each map shows only where people live.
? Distances wrong? || Degrees are not metres. First st_transform into a system with metres.
@ Which number for the colour? | Cases per 100,000 | Cases | Area in km | Area number || Otherwise big cities always win.
@ Some areas stay white after joining. What do you check? | Whether the ids are written in the same way | The colour | The title | The size of the file || "05" and 5 do not meet.
=== rr-httr | Asking the internet for data | 3 | httr2, jsonlite, API
> Build the question, send it, check it, turn it into a table. Slowly and politely.
& flow: address + question > send > status 200? > JSON > table
~~~r
txt <- '[{"town":"Oslo","t":-3},{"town":"Lima","t":24}]'
if (requireNamespace("jsonlite", quietly = TRUE)) print(jsonlite::fromJSON(txt)) else cat("jsonlite is not here\n")
~~~
~~~norun
library(httr2)
r <- request("https://api.example.com/v1/weather") |>
  req_url_query(town = "Oslo") |> req_retry(max_tries = 3) |> req_perform()
d <- resp_body_json(r, simplifyVector = TRUE)
~~~
You need weather data from a service. Build the address with the question, send it, look at the status. 200 means fine, 404 means the address is wrong, 429 means you ask too often. The answer is JSON, a text such as [{"town":"Oslo","t":-3}], and «fromJSON» makes a table of it at once. The key that shows who you are never goes into the script. Put it into the file .Renviron and read it with «Sys.getenv». «req_retry» tries again after a pause if the network was slow. Save the answer to a file. Then you can work on without asking the service each time.
% Ordering at a counter with a form.
! Writing the key into the script. Sys.getenv("MY_KEY") reads it from outside.
? Too many questions? || req_throttle() makes pauses.
@ Where does the key belong? | Outside the script | In line 1 | In the title | In the chart || Scripts get shared.
@ The status is 404. What do you check? | The address | The key | The pause | The weather || The service does not know this address.
=== rr-dbi | SQL out of R: DBI and dbplyr | 3 | DBI, dbplyr, databases
> Connect, ask, fetch. Or write dplyr and let it be translated into SQL. Only the result travels.
& flow: dplyr sentence > SQL > database calculates > collect() > small table
~~~norun
con <- DBI::dbConnect(RSQLite::SQLite(), "shop.db")
tbl(con, "orders") |> group_by(town) |> summarise(s = sum(amount)) |> collect()
DBI::dbGetQuery(con, "SELECT * FROM orders WHERE id = ?", params = list(7))
~~~
The table has 200 million rows and does not fit into your computer. So let the database calculate. You write dplyr as usual, and dbplyr turns it into SQL: "SELECT town, SUM(amount) ... GROUP BY town". Nothing is fetched until «collect()», and then only the result travels, perhaps 50 rows. If collect stands at the front, all 200 million come to you. «show_query()» shows the SQL, a nice way to learn it. For your own SQL, put values in with «params», never by gluing texts. And close the connection at the end with «dbDisconnect(con)».
% Ordering a slice instead of carrying the whole cake home.
! collect() at the front: then 200 million rows come to you.
? How do I see the SQL? || show_query() at the end of the line.
@ Where should the sum be calculated? | In the database | In your R | In Excel | By hand || Then little travels.
@ What happens before collect() is called? | Nothing is fetched, only the question is prepared | All rows are loaded | The table is deleted | An error || dbplyr waits until you really want the result.
=== rr-shinyreact | Shiny: who calculates when? | 3 | reactivity, reactive, observeEvent
> reactive() is a result that renews itself when its input changes, and only then. Like a cell in a spreadsheet.
& flow: slider > reactive data > chart ; reactive data > table
~~~norun
server <- function(input, output) {
  part <- reactive(subset(d, year >= input$from))
  output$n <- renderText(nrow(part()))
  output$p <- renderPlot(hist(part()$price))
}
~~~
The slider changes "from". «part» notices this, throws its old result away and calculates again as soon as somebody asks. The text and the chart both ask, but it is calculated only once. In a spreadsheet it is the same: change a cell, and everything that depends on it follows. The brackets matter: «part» is the recipe, «part()» the finished dish. If a calculation takes long, do not let it run at each move of the slider. Use a button and «bindEvent». What does not depend on any input belongs outside the server function, for example reading the file. Then it is done once for all visitors.
% Dominoes that only fall where something has moved.
! Forgetting the brackets: part is the recipe, part() the dish.
? Only on a click? || bindEvent(input$go): it waits for the button.
@ Two outputs use part(). How often is it calculated per change? | Once | Twice | Never | Four times || The result is remembered.
@ Reading a large file stands inside the server function. What is the effect? | It is read again for each visitor | It is read once | It is never read | It gets smaller || Put it outside, at the top of the app.
=== rr-longmodels | One model per group | 3 | nested models, split, lapply
> Split, model, collect: one line per group. So you see whether the slope is the same everywhere.
& flow: table > split by group > lm each > one row each
~~~r
s <- split(mtcars, mtcars$cyl)
t(sapply(s, \(d) round(c(n = nrow(d), coef(lm(mpg ~ wt, d))), 2)))
~~~
32 cars, three groups by cylinders. «split» makes three tables, «sapply» puts a line through each and collects number, start and slope. The slopes are -5.65 for 4 cylinders, -2.78 for 6 and -2.19 for 8. So does weight matter most for small cars? Look at n: there are 11, 7 and 14 cars. With 7 cars a slope can easily be off by 1. To test it, make one model with «wt * factor(cyl)». Its extra rows say how much the slopes differ and how sure that is. With 50 small groups, a mixed model is better. It pulls wild slopes towards the common one.
% Weighing the pupils class by class.
! Groups with 5 rows: slopes from chance. Look at n.
? Better way? || One model with mpg ~ wt * factor(cyl) tests whether the slopes differ. Mixed models share strength.
@ Group C has 4 rows and an extreme slope. What do you think? | Probably chance | A discovery | A mistake in R | C is special || Few rows, wild slope.
@ One of 50 groups has 3 rows and the steepest slope. What do you believe? | It is probably chance | It is the most important one | The others are wrong | Three is enough || Small groups stand at both ends of every such list.
=== rr-tidyeval | Column names as inputs: {{ }} | 3 | tidy evaluation, embrace
> In your own dplyr function put the column into double braces. Then others may simply write its name.
& vs: group_by(col) ; looks for a column "col" | group_by({{ col }}) ; takes what you gave
~~~norun
count_by <- function(d, col) {
  d |> group_by({{ col }}) |> summarise(n = n(), .groups = "drop")
}
count_by(orders, town)
~~~
In «d |> group_by(town)» you write town without quotes, and dplyr looks for a column with this name. Inside your own function you write «group_by(col)», and it now looks for a column called "col", which does not exist. The double braces say: "put in what the user gave". So «count_by(orders, town)» works. If the name comes as text, for example from a menu in Shiny, use «.data[["town"]]». For new column names you write «"{{ col }}_mean" := mean({{ col }})». If the braces feel strange, base R is always there: «table(d[[name]])» needs no tricks.
% An envelope: open it, do not read the word "envelope".
! If the name comes as text: .data[[name]].
? And in ggplot? || The same: aes({{ x }}, {{ y }}).
@ The name comes as text from a menu. What do you take? | .data[[name]] | {{ name }} | name | "name" || Text is not a name.
@ The error says "object 'town' not found" inside your function. What is likely missing? | The double braces | A library for maps | Quotes around the function | More rows || Without them R looks for a normal variable.
=== rr-window | The value from yesterday: lag, cumsum, diff | 3 | lag, cumsum, rolling
> diff gives the change, cumsum the sum so far, lag the one before. No loop.
& grid: x ; 5 ; 8 ; 6 | diff ; . ; 3 ; -2 | cumsum ; 5 ; 13 ; 19
~~~r
x <- c(5, 8, 6, 9)
diff(x)
cumsum(x)
c(NA, head(x, -1))
stats::filter(x, rep(1 / 3, 3), sides = 1) |> as.numeric() |> round(2)
~~~
The values are 5, 8, 6, 9. diff gives what changed: 3, -2, 3. There is one less, because the first has nobody before it. cumsum adds up on the way: 5, 13, 19, 28. For "yesterday's value beside today's" move everything down by one: NA, 5, 8, 6. The last line smooths over three days. Be careful with the name lag: base R's version only changes the time stamp of a series, while dplyr's moves the values. If there are several customers in the table, sort and group first. Otherwise Ana's first value is compared with Tom's last.
% Looking over your shoulder while walking.
! Base R's lag only moves the time stamp. dplyr::lag moves the values. Many fall over this.
? Per customer? || group_by(customer), sort by day, then lag.
@ cumsum(c(1, 2, 3))? | 1 3 6 | 6 | 1 2 3 | 3 2 1 || Added up so far.
@ You forgot to group by customer before lag. What goes wrong? | The first row of each customer gets a value of another one | Nothing | All become NA | The table is deleted || The row before belongs to somebody else.
=== rr-envr | Where does R look for a name? | 3 | scope, environments, <<-
> First inside the function, then where it was made, then the global shelf. What you change inside stays inside.
& stack: packages | global shelf | where the function was made | inside the function
~~~r
x <- 1
f <- function() { x <- 99; x }
f(); x
counter <- function() { n <- 0; \() { n <<- n + 1; n } }
k <- counter(); k(); k()
~~~
Inside f a new x with 99 is made. It lives only as long as the function runs. Outside, x is still 1. If a function does not find a name inside, it looks where it was made, then on the global shelf. That is convenient and dangerous: your function works today because x lies around, and breaks tomorrow in a fresh session. So hand over everything it needs as an input. The counter shows the good side. Its inner function remembers n from the place where it was born, and «<<-» changes this n. So k() gives 1, then 2, and nobody outside can touch n.
% Looking for the keys: pocket, hall, house.
! A function that uses something from the global shelf without saying so. In a new session it breaks.
? What is <<- good for? || Little memories as in the counter. Otherwise avoid it.
@ After f(), what is x outside? | 1 | 99 | NULL | Error || Inside is another x.
@ A function works for you and not for your colleague. What do you suspect? | It uses something from your global shelf | Her computer is slow | The name is too long | R is random || Restart R and run it, and you will see the same error.
=== rr-restart | Restart R and run everything | 3 | reproducible session, clean start
> Ctrl + Shift + F10, then from top to bottom. If it breaks, something old was holding it up.
& flow: restart > run all > breaks? > repair > again
Your script works. But perhaps only because an object from yesterday is still in memory, or a package that you loaded by hand. Restart, run it from top to bottom, and you know. If it breaks at line 12 with "object not found", you have found the missing line. Do this before you send it to anybody, and once a day while you work. In RStudio switch off "Restore .RData" and "Save workspace", so that each start is clean. «rm(list = ls())» deletes only the objects. Packages and settings stay, so it is no replacement.
% Cooking the recipe in a strange kitchen.
! Saving the workspace when closing. Then old things live on for ever. Switch it off in the options.
? rm(list = ls()) is not enough? || No, loaded packages and settings remain.
@ What does the test show? | Whether the script works alone | The speed | The memory | The version || Without old helpers.
@ After a restart: "could not find function filter_rows". What is missing? | The line that loads or defines it | A new computer | More memory | A chart || It was left over from an earlier session.
=== rr-boxout | Five numbers and the odd ones | 3 | summary, boxplot.stats, IQR
> Smallest, quarter, middle, three quarters, largest. What lies more than 1.5 box lengths outside is drawn as a dot.
& cells: min *25%* *50%* *75%* max | the box holds the middle half
~~~r
x <- c(4, 5, 5, 6, 7, 8, 30)
fivenum(x)
boxplot.stats(x)$out
~~~
Sort the values: 4, 5, 5, 6, 7, 8, 30. The middle is 6. A quarter lies below 5 and a quarter above 7.5, so the box is 2.5 long. One and a half boxes are 3.75. Everything above 11.25 is drawn as a dot, and that is the 30. The mean is 9.3, larger than six of the seven values, because the 30 pulls it. A dot is an invitation to look: a typing mistake (3.0?), another unit, or a truly special case. With 10,000 normal values you would see about 70 dots, and nothing is wrong with them.
% A family photo: the middle half in the frame, the uncle outside.
! Deleting the dots. They are odd, not wrong. Ask first.
? Why the median and not the mean? || The 30 pulls the mean to 9.3. The median stays at 6.
@ What is inside the box? | The middle half of the values | All values | The mean only | The errors || From a quarter to three quarters.
@ 10,000 normal values, and the box plot shows 70 dots. What do you do? | Nothing, that is usual for so many values | Delete them | Look for an error in R | Change the axis || About 0.7 percent of a normal curve lies outside.
=== rr-cat-print | Why does nothing appear? print and cat | 3 | print, cat, message, autoprint
> At the top level R shows results by itself. In loops and functions you must say it: print or cat.
& grid: ; for | print ; whole objects | cat ; plain text, own line ends | message ; hints that are no result
~~~r
for (i in 1:2) i * 10
for (i in 1:2) print(i * 10)
cat("total:", 30, "\n")
~~~
At the prompt you type «3 * 10» and see 30, because R prints results at the top level by itself. In a loop it calculates and stays silent. So say «print(i * 10)». print shows objects as R sees them, with [1] in front. «cat» writes plain text and needs "\n" for a new line: «cat("total:", 30, "\n")». In a function the last value is returned, not printed. For hints such as "file saved" take «message», because it goes to another channel and does not mix with the results. Whoever uses your function can switch it off with «suppressMessages».
% A pupil who knows the answer but does not raise his hand.
! cat without "\n": everything sticks together on one line.
? And in ggplot? || The same: in a loop you need print(p).
@ A loop with only x + 1 inside. What does one see? | Nothing | Each value | The last value | An error || It calculates, but does not speak.
@ A ggplot in a loop does not appear. What is missing? | print(p) | cat(p) | A second loop | "\n" || In a loop nothing is shown by itself.
=== rr-paircor | Comparing the same people twice: paired | 3 | paired t-test, before after
> Before and after of the same person belong together. Test the differences, not two crowds.
& vs: Two crowds ; people differ a lot, effect drowns | Pairs ; each against himself, effect visible
~~~r
before <- c(82, 95, 71, 104, 88); after <- c(80, 92, 70, 100, 85)
round(t.test(before, after)$p.value, 3)
round(t.test(before, after, paired = TRUE)$p.value, 3)
mean(before - after)
~~~
Five patients, before and after. Between people the values run from 71 to 104, and the change is only 2.6 on average. If you treat them as two crowds, the change drowns in the differences between people, and p is 0.74. If you compare each person with herself, all five fell, by 1 to 4, and p is 0.007. Nothing about the data has changed, only the question fits now. So always ask: do the two numbers belong to the same person? The bell shape is asked of the differences. If they are very lopsided, take «wilcox.test(..., paired = TRUE)».
% Not "is this group lighter?" but "did each one lose weight?"
! Pairing people who do not belong together.
? How do I check the condition? || The differences should look roughly like a bell, not the raw values.
@ Same patients, before and after. Which test? | Paired | Two samples | Chi-squared | None || Each one is his own comparison.
@ Two different groups of people. May you use the paired test? | No, nobody belongs to anybody | Yes, always | Yes, if they are equally many | Only with five || Pairs must really belong together.
`);
