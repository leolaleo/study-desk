/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== o-top
i You plan a trip into the sun: which three cities are warmest?
e nlargest sorts and cuts off in one step. The whole rows stay together, so you can still read the city.
l The table goes in. | The three largest rows, from them the names, as a list.
o Sorting only the column temp. Then you have the numbers but no longer know which city they belong to.

=== o-newcol
i A list of net prices. Beside it you want the price that the customer pays.
e In pandas you calculate with whole columns, without a loop. «assign» gives back a new table.
l Table and rate go in. | A copy with one more column.
o d["total"] = ... inside the function. This changes the table of the caller as well.

=== o-filter2
i For a youth ticket in Austin you look for the fitting people.
e Each condition gives a column of yes and no. & keeps only rows with two yeses.
l The table goes in. | Both conditions, then the names.
o Leaving out the brackets. & is stronger than ==, and pandas complains.

=== o-count-share
i 200 people answered a question. How many percent said yes?
e value_counts counts every answer. With normalize=True it gives shares of 1 instead.
l The answers go in. | Share times 100, rounded, whole numbers, as a dictionary.
o Dividing by the number of different answers instead of by all answers.

=== o-group-two
i For each shop: how much money, and how many sales?
e With agg one heap can answer several questions. On the left stands the new name, on the right what is to be done.
l The table goes in. | One heap per shop, sum and number. | The largest first.
o Two groupby one after the other and then joining. It works, but it is twice the work.

=== o-fill-group
i A cat without a weight. The mean of all animals would be 18 kilograms. That would be a very fat cat.
e transform works something out per group and writes it into every row. So each gap finds the fitting number in its own row.
l The table goes in. | The mean of its kind for each row. | Only gaps are filled.
o Taking agg instead of transform. The result has only one row per kind and does not fit the table.

=== o-dates-diff
i When did the parcel leave, when did it arrive? The customer wants to know how many days that is.
e As texts one cannot subtract them. As dates pandas knows about months and leap years.
l The tool for tables. | The table goes in. | Both columns as dates, the difference, in days.
o Subtracting the day numbers. From 28 January to 3 February that would be minus 25.

=== o-merge-left
i An order for customer 9. But there is no customer 9. Such rows quietly disappear in a normal join.
e The marker shows for each row: found on both sides or only on the left. So you see what would have been lost.
l Orders and people go in. | Keep all orders and mark where they fit. | The ids found only on the left.
o A normal merge. It throws the lost ones away without a word.

=== o-wide
i A long list of marks becomes the table that hangs on the wall.
e What stands in “subject” becomes the headings. For each name there is one line.
l The table goes in. | Names on the left, subjects on top, marks inside, 0 for gaps.
o Using pivot instead of pivot_table if somebody has two marks in one subject. It then stops with an error.

=== o-rolling
i Sales jump up and down every day. The mean of the last days shows where it is going.
e A small window slides over the values. At the very beginning it is not yet full.
l Values and window go in. | Mean in each window, rounded, as a list.
o Without min_periods the first values are empty.

=== o-lag
i Is it more or less than yesterday? For that yesterday must stand beside today.
e Order first, because diff simply takes the row above. An empty number is the only one that is not equal to itself.
l The table goes in. | In order of the days, each minus the one before. | The empty one becomes None.
o Forgetting to sort. Then you compare today with some other day.

=== o-explode
i People write several tags into one field. Which one comes most often?
e Cut, spread out so that each tag has its own row, clean, count.
l The column goes in. | Cut, one row each, tidy, count, as a dictionary.
o Counting the whole texts. “red, big” and “red” are then two different things.

=== o-outcap
i One customer bought for a million. He should not turn the whole chart upside down, but he should stay in the data.
e Do not throw anybody out, only pull the farthest ones in to a border.
l Tool for numbers. | The values go in. | The two borders. | Pull in what lies outside.
o Deleting these rows. Then the number of customers is no longer right.

=== o-corrpair
i In a table with 30 columns you look for two that say nearly the same.
e Go through all pairs once and take the one with the largest number without its sign. A strong minus is as strong as a strong plus.
l All pairs, each once. | The table goes in. | Strength of the connection, without the sign. | The strongest pair.
o Including the diagonal. Every column fits perfectly with itself.

=== o-bootstrap
i You asked 50 people. With another 50 the mean would be a little different. How much?
e Pretend that your sample is the world and draw from it again and again. The spread of these means shows how far yours could be off.
l Tool for numbers. | Data and starting point go in. | 2,000 new samples, one mean each. | Where the middle 95 percent lie.
o Drawing without putting back. Then every sample is the same as the first.

=== o-simpson
i Treatment A is better for small stones and better for large ones. Together B looks better. This really happened.
e A got more hard cases. If you throw everything together, you compare hard with easy cases.
l The table goes in. | For each group: who has the larger share? | All together: first add up, then divide. | Both answers.
o Taking the mean of the shares. Then a group with 3 people counts as much as one with 300.

=== o-abz
i 10 percent against 13 percent. Is the new button better, or was it luck?
e Divide the difference by the amount by which it usually wobbles. Above about 2 it is hard to explain by luck.
l The square root. | Buyers and visitors of both go in. | The share if there were no difference. | Difference divided by its usual wobble.
o Looking only at 13 against 10. With 20 visitors this would mean nothing at all.

=== o-samplesize
i Before the test begins: how many visitors do we need so that we can see the difference at all?
e Small differences drown in noise. To see them you need many people. The difference is squared, which is why it gets expensive quickly.
l Rounding up. | Spread and smallest interesting difference go in. | The formula, rounded up.
o Looking every day and stopping as soon as it looks good. Then luck wins far too often.

=== o-json
i Data from a web service lie in boxes inside boxes, and some boxes are missing.
e get with an empty box as a spare value lets you look further even if something is missing.
l The counter. | The rows go in. | For each row the city or a question mark, counted.
o r["user"]["city"]. The first row without a user stops everything.

=== o-npmask
i Wins and losses in one row. How much did you win in total?
e The comparison makes a mask. Laid over the numbers, only the marked ones look through.
l The numbers go in. | Only those above 0, added up.
o A for loop over a million numbers. It is a hundred times slower.

=== o-broadcast
i Each student gives marks to films. Some are strict, some are kind. Compare each with their own mean.
e The means must stand as a column beside the table. Then NumPy stretches them over the row.
l The table goes in. | Each row minus its mean.
o Leaving out keepdims. The means then lie flat and are taken away from the columns.

=== o-argsort
i A model gives a mark for each kind of animal. Which two does it find most likely?
e Not the values are wanted but their places. argsort says where the largest stands.
l Tool for numbers. | The table goes in. | Places by falling value, the first two of each row.
o np.sort. It gives the values, and you no longer know to whom they belong.

=== o-onehotcat
i 200 cities in a column, 150 of them with one customer. A model can learn nothing from these.
e First count, then write the number beside every row. Whoever is too rare gets the common name.
l Column and limit go in. | Keep it if it appears often enough, otherwise other.
o Counting on the test data too. The list of frequent words belongs to the training only.

=== o-hourtz
i The server writes world time. When do our customers in Chicago really buy?
e The moment stays the same, only the clock on the wall changes. The computer knows summer time, you do not have to.
l The tool for tables. | Times and place go in. | As world time, changed to the place, only the hour.
o Taking away 6 hours by hand. In summer it is only 5.

=== o-rfm
i To whom do you write “thank you”, to whom “welcome” and to whom “we miss you”?
e Two numbers per person are enough: when last, and how often.
l Purchases and today go in. | Last day and number per customer. | Were they here in the last 30 days? | First ask “away?”, then “more than once?”.
o Asking first whether they bought often. A loyal customer who has been gone for a year then counts as good.

=== o-funnelrates
i 1,000 look, 200 fill a basket, 150 pay. At which step should you improve something?
e Do not look at how many are lost but at which share of those who were still there.
l The steps go in. | Each step with the one before. | The one with the smallest share that goes on.
o Taking the step with the fewest people. That is always the last one.

=== o-geodist
i In Oslo a degree to the east is only half as long as in Kenya.
e Pretend that the small piece of earth is flat, but squeeze the east-west direction to its true length.
l Angles and distance. | My place and the shops go in. | How much a degree east shrinks here. | The shop with the smallest distance.
o Taking degrees as they are. Then “north” would win, although it is farther away.

=== o-validate
i Before you cook you smell the milk. Before you calculate you look at the table.
e A list of questions, each with a name. Whatever says yes goes into the report.
l The table goes in. | Is it empty, are ids doubled? | Is a price negative, is something missing? | Names of the problems.
o Stopping at the first problem. The other person then repairs one after the other and asks you four times.

=== o-weekpart
i The café sells twice as much at the weekend. For this the table must know what a weekend is.
e The computer numbers the days from Monday, 0, to Sunday, 6. Above 4 is weekend.
l Tool for numbers. | Tool for tables. | The days go in. | Number of the weekday above 4? One of two words.
o Beginning with Sunday as 0. Then Friday counts as a weekend.

=== o-percentile
i “You ran faster than 75 percent.” This says more than 27 minutes and 12 seconds.
e Ask of each: is it smaller? The mean of the yes answers is the share.
l Tool for numbers. | My value and all others go in. | Share of smaller ones in percent.
o Using <=. Then you are better than yourself.

=== o-gini
i Four children, ten sweets. Did everybody get some, or one child all of them?
e Sort from little to much. The more the large ones stand at the end, the larger the weighted sum becomes.
l Tool for numbers. | The amounts go in. | In order. | How many? | The formula, rounded.
o Forgetting to sort. Then the number means nothing.

=== o-stack-compare
i Do young people say yes more often than old ones?
e Yes becomes 1 and no becomes 0. The mean of ones and zeros is the share.
l The table goes in. | Yes as 1, mean per group, in percent.
o Comparing the numbers instead of the shares. The larger group always has more yeses.

=== o-dedupe-newest
i Ana has moved. Two rows, two addresses. Where should the letter go?
e Put the newest at the end and keep only the last one of each id.
l The table goes in. | By day, only the last of each. | As a dictionary.
o Not sorting. “last” then only means: it stands further down.

=== o-memory
i Ages in 8 bytes each? One byte is enough. With 100 million rows this saves 700 megabytes.
e Each type has a smallest and a largest number. Take the first one in which everything has room.
l Tool for numbers. | The numbers go in. | The first type with enough room.
o Looking only at the maximum. -200 does not fit into int8.

=== o-cumshare
i Five products, two of them bring in nearly all the money. Take good care of these two.
e From the largest on, add up until 80 percent are reached.
l Tool for numbers. | The values go in. | From large to small, added up step by step. | Steps below the mark, and one more.
o Sorting from small to large. Then you count the unimportant ones.

=== o-interp
i The thermometer was off for two hours. Before 10 degrees, after 16. What was it probably in between?
e Draw a straight line from the last known to the next known value. Beyond the edges one knows nothing.
l The tool for tables. | The values go in. | Fill only between two known ones. | Empty ones as None.
o Filling with 0. The chart then shows a winter's night in July.

=== o-bins
i A cinema has three prices. Which one for a visitor of 13?
e Two borders make three drawers. digitize says how many borders you have already passed.
l Tool for numbers. | The ages go in. | How many borders are passed? That is the drawer.
o Wrong side of the border. A 13 year old is then a child or not, depending on > or >=.

=== o-rowsum-check
i An Excel sheet by mail. Before you use it, check whether the sums are really sums.
e Work the total out yourself and look at the distance. A small distance is allowed because of the way computers store numbers.
l The table goes in. | Rows with a distance above one cent.
o Comparing with !=. 0.1 + 0.2 is not exactly 0.3 for a computer.

=== o-cohort-tab
i Of 100 people who came in January, how many were there in February, how many in March?
e Everybody gets a start month. Then you do not count by calendar but by “months since the start”.
l The visits go in. | The first month of each user in every row. | Different users per start and age, as a table. | Put in the months in which nobody was there. | Each row divided by its beginning, up to the last month with people.
o Dividing by all users. The new ones of March cannot have been there in January.

=== o-stdscale
i 80 points from the strict teacher or 85 from the kind one: which is better?
e First ask “how far above the usual?”, then “how much does it usually spread?”. Then marks from different teachers can be compared.
l Tool for numbers. | The marks go in. | As numbers with a point. | Distance from the mean in spreads.
o Dividing by the mean instead of the spread. That is another number.

=== o-parse
i A column in which twelve people have typed numbers, each in their own way.
e First take away the decoration, then try to make a number. What does not work is “unknown” and not 0.
l The text goes in. | Without spaces, dollar signs and commas. | Try: | percent is divided by 100, all others are taken as they are. | Does it not work? | Unknown.
o Returning 0 for "n/a". The mean then sinks without anybody noticing.
`);
