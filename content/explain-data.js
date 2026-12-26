/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== v-coffee
i In the office kitchen everybody makes a mark for each cup. At the end of the week you sort the notes by person and work out how much each one drinks.
e groupby makes the piles, «["cups"]» says which column matters, and «mean» works out the average of each pile.
l A table goes in. | Piles by person, average of the cups, rounded, as a dictionary.
o Forgetting «["cups"]». Then pandas tries to take the average of all columns, also of texts.

=== v-late
i The teacher looks through the list of arrivals. Who has more than 5 minutes? She writes down the names, the latest at the top.
e A condition such as «df["minute"] > 5» gives a yes or no for each row. In brackets it works like a sieve: only the yes rows fall through.
l A table goes in. | The sieve: only rows above 5 minutes. | Sort with the largest first, take the names, and make a list.
o Sorting first and then forgetting to use the result. «sort_values» gives a new table and does not change the old one.

=== v-sleep
i Everybody writes down the hours of sleep in a line. You work out the average for each line and put a tick next to those with 7 or more.
e «axis=1» means along the line, so one number for each person. Then ask which of these numbers are large enough, and where they stand.
l Get NumPy. | The table goes in. | The average of each row. | The places where it is at least 7.
o Taking «axis=0». That is the average of each night over all people.

=== v-names
i Three people write the same city in three ways. For the computer these are three cities. You iron out the differences, and then you count.
e Each «.str» works on the whole column at once. First the spaces away, then the letters into one form. Only then does counting make sense.
l A column of texts goes in. | Spaces off, capital first letter, count, and make a dictionary.
o Counting first and cleaning later. Then you still have three groups with the same name.

=== v-rank
i The children line up by points. The one in the middle has as many on the left as on the right. You want his name, not his points.
e «argsort» does not sort the points. It tells you in which order the people would have to stand. The place in the middle leads to the name.
l Get NumPy. | Names and points go in. | The places of the people from small to large. | Who stands in the middle?
o Using «np.median». That gives the number 20, but not whose it is.

=== v-rain
i You must water the garden when it was dry for three days. Each evening you look back at today and the two days before.
e Turn dry into 1 and wet into 0. A window of three days slides over it. If the sum is 3, all three were dry.
l A series goes in. | 1 for a dry day, 0 for a wet one. | On how many days are the last three all dry?
o Looking at the average rain of three days. A little rain on one day would still look nearly dry.

=== v-merge
i After a class trip you lay the list of children next to the list of payments. Whoever has an empty place next to the name still has to pay.
e A left join keeps everybody. The extra column «_merge» says for each row if it was found on both sides or only on the left.
l Two tables go in. | Everybody, with the payment next to it, and a note where the row was found. | Names that are only on the left, sorted.
o An ordinary merge. It keeps only those who paid, so you lose the very people you look for.

=== v-change
i The vet weighs a puppy every week. You only compare the first card with the last one. What was in between does not matter here.
e The cards lie there in any order. So sort them by week. Then «first» and «last» of each pile are really the earliest and the latest.
l A table goes in. | Sorted by week, in piles for each animal. | Last weight minus first weight.
o Forgetting to sort. Then "first" is only the row that happens to be on top.

=== v-vote
i Four people say how many pets they have: 1, 2, 2, and 100 (a farm). What is typical? The average says 26. Nobody has 26 pets!
e The mean shares everything out equally, so the farm pulls it up. The median is the one in the middle, the mode is the most common one. Both stay calm.
l The statistics toolbox. | The numbers go in. | Shared equally, the middle one, and the most common one.
o Only reporting the mean. With a single giant value it says nothing about ordinary people.

=== v-spread
i Bus A is always about 5 minutes late. Bus B is on time or 10 minutes late, you never know. Both are 5 minutes late on average, but you would rather take A.
e The average does not show how much something jumps. The standard deviation does: it is the usual distance from the average.
l Get NumPy. | Two lists go in. | How much does each one jump about? | The one with the smaller number is steadier.
o Comparing the averages. Here they are the same, and the question is a different one.

=== v-share
i You draw a cake for each month: how large is the piece for rent, how large the piece for food? Each cake is 100 percent.
e First add up what belongs together, months down and kinds across. Then divide each row by its own sum, so that it becomes 100 percent.
l A table goes in. | Months down, kinds across, amounts added up. | Each number divided by the sum of its month, times 100.
o Dividing by the sum of everything. Then you have the share of the whole year, not of the month.

=== v-lift
i Half of all people buy bread, half buy butter. By chance a quarter would have both. But it is half! So the two belong together.
e If two things have nothing to do with each other, you may multiply their shares. If they come together more often than that, there is a connection. 2 means twice as often.
l Baskets and two things go in. | How many baskets? | Share with a. | Share with b. | Share with both. | Real share divided by the share by chance.
o Only looking at how often both appear. Things that everybody buys appear together all the time, without any connection.

=== v-birthday
i 23 people are in a room. Would you bet that two of them have the same birthday? You should! There are 253 pairs, and each one may fit.
e "At least two" is hard to count. "All different" is easy: each new person must find a free day. Take it away from 1 and you have the answer.
l The number of people goes in. | The chance that all are different so far. | Person by person. | He must find a day that is still free. | The opposite of "all different".
o Thinking of your own birthday. The question is about any two people, not about you.

=== v-sim
i You do not know a formula? Then throw the dice 20,000 times and count. The computer needs a blink of an eye for that.
e Each row is one throw of two dice. Add up along the row, ask if it fits, and take the average of yes and no. That is the share.
l Get NumPy. | The sum we look for, how many throws, and a seed. | 20,000 rows with two dice each. | In which share of the rows is the sum right?
o Writing «integers(1, 6)». The upper end does not count, and no die would ever show a 6.

=== v-weights
i The final exam counts three times. It is as if you had written it on three sheets and taken the average of all sheets.
e «m @ w» multiplies each mark by its weight and adds up along the row. Divide by all weights together, and you have an average again.
l Get NumPy. | Marks and weights go in. | Make decimal numbers. | For each student: marks times weights, divided by all weights.
o Dividing by the number of exams. Then the results are much too large.

=== v-peak
i The baker looks at the times on his receipts. The day does not matter to him. When does he need a second person at the counter?
e Turn text into real times. Then you can take out just the hour. «mode» finds the most common value.
l Get pandas. | Texts with times go in. | Real times, only the hour, the most common one.
o Cutting out the hour as text. "9" and "09" would then be two different hours.

=== v-topn
i On sports day the teacher sorts all cards by points. Then she goes through each class and takes the two cards on top.
e If the whole table is sorted, every group is sorted too. So «head(2)» gives the best two of each class.
l A table goes in. | Points from large to small, names from A to Z in a draw. | The first two of each class, and their names as lists.
o Sorting after «head(2)». Then you have taken any two and sorted only those.

=== v-gapfill
i At noon it was 10 degrees, at two 20. At one the thermometer was broken. You draw a line and read 15. For a whole missing week you would not dare to do that.
e A straight line between two known values is a good guess for short gaps. For long ones it is fantasy. That is why there is a limit.
l Get pandas. | A series with gaps goes in. | A line between known neighbours, at most two values far. | As a list, with None for what is still missing.
o Filling everything without a limit. Then invented numbers look like measured ones.

=== v-regress
i Pupils say how long they studied and how many points they got. How many points does one more hour bring?
e Look at how far each one is from the average, in hours and in points. If both go in the same direction, the slope is above 0. Dividing by the hours gives "points for each hour".
l Get NumPy. | Hours and points go in. | How far is each x from the average? | How far is each y? | Common movement, divided by the movement of x.
o Thinking that the hours are the reason. Whoever likes a subject studies more and is good at it anyway.

=== v-outlier2
i A list of heights: 170, 165, 180, 17. You see at once what is wrong. The computer needs a rule: who is much further away from the middle than the others usually are?
e Do not use the average and the standard deviation, because the mistake itself would pull both. The median does not let itself be pulled.
l Get NumPy. | The values go in. | Make decimal numbers. | How far is each one from the middle? | The usual distance. | Those that are much further away.
o Deleting such values at once. Perhaps it was 170 and only a 0 is missing. Ask, repair, write it down.

=== v-heat
i A sheet with squares: days down the side, hours along the top. For each visit you make a mark in the right square. The dark squares show when the library is full.
e «crosstab» does exactly this: it takes two columns, makes a square for each pair and counts.
l Get pandas. | A table goes in. | Days down, hours across, and count each pair.
o Using groupby with both columns. The numbers are right, but the empty squares are missing.

=== v-ci
i 6 heads out of 10: could be a normal coin. 600 out of 1,000: something is wrong. Both are 60 percent! The number of throws makes the difference.
e Around the measured share lies a range of "could also be". With more throws it gets narrower. If 0.5 is still in it, you cannot say that the coin is unfair.
l Heads and throws go in. | The measured share. | How wide is the uncertainty? | Is 0.5 still inside?
o Saying "60 percent is not 50 percent" without looking at the number of throws.

=== v-cohort
i Three people try a gym in different months. You do not ask "who was there in May?", but "who was still there one month after beginning?".
e Turn the calendar into an age: month minus the first month of this person. Everybody begins at 0. Then count people for each age.
l A table goes in. | Months since the first purchase of this person. | How many people are there at all? | Different people at each age, divided by all.
o Counting purchases and not people. Somebody who buys five times would be counted five times.

=== g-hourcircle
i On a line 23 and 0 are far apart. On a clock they are neighbours. So you give the model the place on the clock.
e Each hour becomes an angle. Sine and cosine say where the hand points: how high and how far to the side.
l NumPy for the waves. | The table goes in. | Each hour as an angle. | A copy with height and side.
o Giving only the sine. 3 o'clock and 9 o'clock have the same sine, only both together are clear.

=== g-zscore
i In a class all are between 1.40 and 1.60. One is 2 metres tall. You do not measure in centimetres how unusual he is, but in "usual distances".
e The standard deviation is the usual distance. How many of them somebody is away, that is the z-score.
l Table and limit go in. | Distance to the mean in usual distances. | Names beyond the limit, sorted.
o Forgetting abs. Then you only find the very large ones, not the very small ones.

=== g-split-groups
i In the exam there should be a place that the pupil has never seen. So all photos of this place stay out of the lessons.
e «isin» marks the rows of the test cameras. The same marks turned around are the training.
l Table and test cameras go in. | Mark the rows of these cameras. | First all others, then the marked ones.
o Choosing photos at random. Then every camera is in both, and the test is much too kind.

=== g-meltmarks
i A sheet with one line per child and one column per subject. You cut it into small cards: name, subject, mark. Now you can sort and count them.
e Plots and groups want one observation in each row. «melt» makes the headings into values.
l The wide table goes in. | Each subject becomes a row, the names stay. | Sort and count the rows anew.
o Leaving out id_vars. Then the names are treated like marks too.

=== g-chi
i If umbrellas had nothing to do with rain, you would see the same share of umbrellas on dry days. You compare what you see with that.
e The expected table is what you would get without any link. The more the real one differs, the larger the sum.
l NumPy for tables. | The counts go in. | As numbers with decimals. | What you would see without a link. | Differences squared, by the expected, added up.
o Putting in percents. Then 30 of 50 people counts as much as 30,000 of 50,000.

=== g-funnel2
i A path with gates. At each gate you count how many came through and compare with the gate before, not with the entrance.
e «shift» lays the numbers of the gate before next to today's numbers. Then you divide row by row.
l The counts go in. | Each by the step before, in percent. | Without the first, as a dict.
o Dividing everything by the first step. That is another question: how many are left of all?

=== k-margin
i A pen with 50 percent and a car with 10 percent. Your purse does not feel 30 percent. It feels nearly 10, because the car is large.
e Sums first. Then each dollar counts the same, whether it comes from the pen or from the car.
l The table goes in. | Sales and cost added up per shop. | What is left, divided by the sales, in percent.
o Calculating a margin per row and then the mean. Small rows then shout as loudly as large ones.

=== k-ytd
i A money box that is emptied on New Year's Eve. In it lies what came in since January.
e cumsum fills the box. The groups per year empty it at the right moment.
l The series goes in. | Per year, add up from the start.
o A plain cumsum over everything. Then December of last year still lies in the box in January.

=== k-stock
i You ask each shop: "What did you count last?" Then you add these numbers. You do not add up all counts of the year.
e Stock is a level. Over time the last value counts, over shops you may add.
l The table goes in. | Sorted by day, the last value of each shop. | Added up over the shops.
o Taking only rows of the last day. Shop B did not report then, and its 50 lamps vanish.

=== k-newshare
i Each guest wears a badge with the month of the first visit. At the door you compare badge and calendar.
e The first month is a fact about the customer. transform writes it next to each purchase, so you can compare row by row.
l The table goes in. | The first month of each customer, next to each row. | Sales only if it is this month, otherwise 0. | Added up per month.
o Filtering the rows away instead of writing 0. Then month 3 is missing in the result.

=== k-kanon
i In a crowd with the same coat nobody finds you. With the only red coat, everybody does.
e You count how many wear the same combination. Whoever is alone can be recognised, also without a name.
l The table and the columns go in. | Next to each row: how many look the same? | Count those who are alone.
o Checking each column by itself. Neither the postcode nor the year gives you away. Both together do.

=== k-ratio
i Two queues at a door. You do not compare how many came in. You compare which share of each queue came in.
e A rate makes groups of different sizes comparable. The quotient says how far apart they are. Below 0.8 you look closely.
l The numbers go in. | The share for each group. | Lowest by highest.
o Comparing 20 with 9. Group A was simply larger.

=== e-missing
i A class hands in forms. For each question you count how many children left it empty. Questions that everybody answered are not interesting.
e «isna()» makes a table of True (empty) and False. The average of True and False is exactly the share of True. So the mean of each column is the answer.
l A table goes in. | True where something is missing. The average is the share of gaps. | Only columns with gaps, the largest share first.
o Using «sum()» instead of «mean()». Then you get the number of gaps and not the share.

=== e-range
i The lowest child in the class stands at 0 on the wall, the tallest at 1. Everybody else stands somewhere in between.
e First take away the smallest value, so the lowest becomes 0. Then divide by the distance between the smallest and the largest, so the highest becomes 1.
l Get NumPy. | The values go in. | Make sure they are decimal numbers. | The distance from the smallest to the largest. | Take away the smallest and divide by the distance. If the distance is 0, return zeros.
o Forgetting the case where all values are equal. Then you divide by zero.

=== e-topcity
i Receipts lie on the table. You make one pile for each city, and from each pile you take the largest receipt.
e «groupby» makes the piles, «["eur"]» looks only at the amount, and «max» takes the largest. Three words for three steps.
l A table goes in. | Piles by city, from each pile the largest amount, written as a dictionary.
o Looking for the largest amount of the whole table. Without «groupby» you get only one number.

=== e-first
i For each guest you look up in the visitors' book when he came for the first time. Then you go through all visits and put a star where the day is that first day.
e «transform("min")» writes the earliest day of each person next to every one of his rows. Then you only need to compare: is this day the earliest?
l A table goes in. | A new column: is this day the same as the earliest day of this person?
o Using «min()» instead of «transform("min")». Then you get one row for each person, and it no longer fits next to the table.

=== e-zgroup
i 80 points in a weak team are great. In a strong team they are normal. So compare everybody only with his own team.
e For each value: take away the average of its team, then divide by the usual distance in that team. «transform» writes the number of the team next to each row.
l A table goes in. | The points, sorted into piles by team. | The spread of each team next to every row. Where it is 0 we write 1, so that nobody divides by 0. | Distance from the team's average, measured in spreads.
o Taking the average of all teams together. Then a good player in a weak team looks bad.

=== e-weekly
i You put the coins of each day into one glass per week. On Sunday evening the glass is closed and counted.
e «resample("W")» makes a pile for each week, if the index holds dates. «sum» counts each pile.
l A series with dates goes in. | One pile per week, add up each one, and make a list.
o Dates that are only text. Then «resample» does not know what a week is. Use «pd.to_datetime» first.

=== e-streak
i You mark each day in a calendar: warm or not warm. How long is the longest chain of warm days?
e Whenever yes turns into no or no into yes, a new run begins. Number the runs. Then count the yes days in each run.
l A series and a limit go in. | True where the value is above the limit. | A new number whenever something changes. Add up the True of each run and take the largest.
o Counting all days above the limit. A run means without a break.

=== e-explode
i Each letter has several stickers on it: "red, blue". You peel off all stickers, lay each on its own, and count them by colour.
e «split» cuts at the comma, «explode» gives each piece its own row, «strip» removes spaces, and «value_counts» counts.
l Texts go in. | Cut, one row for each piece, clean, count, and make a dictionary.
o Forgetting «strip». Then "blue" and " blue" with a space in front are two different tags.

=== e-bins
i The cash desk at the cinema: up to 17 a child's ticket, from 18 a normal one, from 65 a cheaper one. Each age falls into one of three boxes.
e «pd.cut» sorts numbers into boxes. You give the borders. «right=False» means: the left border belongs to the box, the right one does not. So 18 is an adult.
l Get pandas. | The ages go in. | Sort into boxes with the borders 0, 18, 65, and give the boxes names.
o Leaving out «right=False». Then an 18-year-old falls into the box of the children.

=== e-corr
i Two friends on swings. Do they go up at the same time? Then the correlation is close to 1. When one is up and the other is down, it is close to -1.
e Look at how far each value is from its average. Multiply the two distances and add up. If both point to the same side, it becomes plus. Divide by the sizes, so that it always lies between -1 and 1.
l Get NumPy. | Two lists go in. | Make them decimal numbers. | Take the average away from each. | Add up the products, and divide by the sizes of both.
o Forgetting to take away the average. Then large numbers alone already give a high value.

=== e-bino
i You throw four dice. What is the chance of at least one six? That means: exactly one, or two, or three, or four. Add up these chances.
e For exactly i successes there are «comb(n, i)» orders. Each order has the chance p, i times, and 1 - p for the rest. Add this up from k to n.
l The number of ways to choose. | At least k of n, each with the chance p. | For each i from k to n: ways, times chance of the successes, times chance of the failures. Add up.
o Working out only "exactly k". The words "at least" mean that more is fine as well.

=== e-perm
i Two groups of cards with marks on them. Does the group matter? Mix all cards and deal them out again, 2,000 times. If mixing often gives such a large difference, the group means nothing.
e If the labels mean nothing, you may swap them as you like. Look how often pure chance gives a difference as large as the real one. That share is the p-value.
l Get NumPy. | Two groups, the number of rounds and a seed go in. | The random numbers, all values in one pot, and the size of the first group. | The real difference of the averages. | Mix many times and work out the difference each time. | In what share was chance at least as large?
o Leaving out «abs». Then you only count differences to one side.

=== e-markov
i If it is sunny today, it is sunny tomorrow with 80 percent. After a very long time it no longer matters how it began. There is a fixed share of sunny days.
e Multiplying the table by itself means going one day further. After 512 days all rows are the same. Each row shows the shares in the long run.
l Get NumPy. | The table of chances goes in. | Multiply it 512 times by itself and take one of the equal rows.
o Swapping rows and columns. Each row must add up to 1: from here I have to go somewhere.

=== e-haversine
i You stretch a string over a globe from Oslo to Berlin. It lies in a curve. On a flat map the straight line would be wrong.
e Turn degrees into radians, because sin and cos want that. The formula gives half of the angle between the two places as seen from the middle of the earth. Times twice the radius gives the way.
l The tools for angles. | Two places go in, each with latitude and longitude. | Turn all four into radians. | The formula: a measure for how far the two places are apart. | Turn it back into an angle and multiply by twice the radius.
o Forgetting the radians. Then completely senseless distances come out.

=== e-broadcast
i One exam was very hard, one was easy. To be fair you look at how far above the average of the exam each student was.
e The average of each column is one number per exam. NumPy takes it away from the whole column by itself. Then add the overall average, so that the marks look like marks again.
l Get NumPy. | A table goes in. | Make it decimal numbers. | Mark minus the average of the exam, plus the average of everything.
o Taking «axis=1». That is the average of the student, and then every student ends up the same.

=== e-simpson
i Clinic A treats mostly difficult cases, clinic B mostly easy ones. Of course B looks better. To be fair you ask: what if both had the same patients?
e First work out how large each group is over both sides. Then take the rates of A and of B with exactly this mix. So nobody gets a bonus for easy cases.
l A table goes in. | The share of each group in everything. | Success rate times the share of the group, added up for each side.
o Comparing only the total rates. The mix of the groups can turn the result upside down.

=== d-last
i A guest list. You cross out everyone under 18, keep only two columns, and sort by age. Then you number the lines again.
e «df.loc[rows, columns]» does two things at once: which rows and which columns. Then sort, and give new row numbers.
l Get pandas. | A table goes in. | Rows from 18 on, two columns, sort by age, new numbers from 0.
o Forgetting «drop=True». Then the old numbers appear as an extra column.

=== d-cols
i For each subject you go down the column of marks and look at which line the best one stands. Then you read the name on that line.
e «argmax» does not give the best mark, but its place. «axis=0» means: go down each column. With the place you look up the name.
l Get NumPy. | Marks and names go in. | For each column the place of the best mark, and then the name at that place.
o Using «max» and not «argmax». Then you have the mark, but you do not know whose it is.

=== d-dist
i Each of the red points measures its distance to each of the blue points. That makes a table: red points in rows, blue points in columns.
e «A[:, None]» puts an empty direction in between. So NumPy lays each row of A next to each row of B by itself. Then the usual: difference, square, add up, root.
l Get NumPy. | Two tables of points go in. | All differences, squared, added up for each pair, and then the root.
o Leaving out «None». Then NumPy tries to lay the rows one by one next to each other, and that does not fit.

=== d-onehot
i Three drawers for three colours. For each label you put a 1 in the right drawer, and a 0 in the others.
e «np.eye(k)» is a table with ones on the diagonal. Row 0 is [1, 0, 0], row 2 is [0, 0, 1]. So you only have to pick the right rows.
l Get NumPy. | The labels and the number of classes go in. | Pick for each label its row out of the table with the diagonal.
o Labels that begin at 1. Then the last label is outside of the table.

=== d-moving
i On a car's counter you read 100 km at noon and 160 km at three. So you have driven 60 km in between. You do not have to add up each metre.
e Add everything up as you go: that is the counter. The sum of a window is the counter at its end minus the counter at its beginning. So it is quick, no matter how large the window.
l Get NumPy. | The values and the size of the window go in. | The counter, beginning with 0. | End minus beginning for each window, divided by n.
o Forgetting the 0 at the front. Then the first window is missing.

=== d-fill
i On a form somebody left the age empty. You write in a middle value, but with a pencil mark next to it: "this one was guessed".
e First write down where something was missing. Then fill. The other way around you would not find the gaps any more.
l Get pandas. | A table and the name of a column go in. | Work on a copy. | The mark: was it empty? | Fill the gaps with the middle value. | The new table.
o Filling first and marking later. Then the new column is False everywhere.

=== d-dedupe
i Three address cards of the same person. You sort them by date and throw away all but the last one.
e Sort by date, so the newest one is at the end. Then keep only the last row for each id.
l Get pandas. | A table goes in. | Sort by date, keep the last one for each id, | sort by id and number the rows again.
o Dates written as 1.3.2026. As text they are sorted wrongly. The form 2026-03-01 sorts well.

=== d-share
i Friends share a taxi in each city. How much of the fare in his city did each one pay?
e «transform("sum")» writes the total of the city next to every row. Then each row divides its own number by it.
l Get pandas. | A table goes in. | A new column: own sales divided by the total of the city, rounded.
o Using «sum()» without «transform». Then there is one row per city, and it does not fit.

=== d-wide
i Notes such as "Monday, Rome, 22 degrees" become a table: days down the side, cities along the top, and the number where they cross.
e «pivot_table» asks for three things: what goes down the side (index), what goes along the top (columns), what goes inside (values).
l Get pandas. | A long table goes in. | Days down, cities along, temperatures inside, 0 where nothing is.
o 0 for a missing temperature is only right because the task asks for it. In real life 0 degrees is something different from unknown.

=== d-tidy
i A table with a column for each year is nice for people. For a computer you rather write each number on its own line: who, which year, how much.
e «melt» lets the columns melt into rows. The old column names go into «year», the numbers into «value».
l Get pandas. | A wide table goes in. | Melt all year columns into rows and throw out the empty ones. | Years become whole numbers, then sort and number again.
o The years were column names, so they are text. Without «astype» "2026" stays a text.

=== d-month
i Twelve jars on a shelf, one for each month. The jar for February stands there too, even if nobody puts anything in.
e «resample» walks through the calendar and makes a pile for each month, also for the empty ones. «groupby» would only make piles for months that appear.
l Get pandas. | A table goes in. | Turn the text into real dates, make monthly piles and add them up. | Write the months as short text. | The series.
o Using «groupby» with the text of the month. Then February is simply missing, and nobody notices.

=== d-asof
i You find an old receipt from Tuesday. Which price was valid then? The last price tag that was put up before or on Tuesday.
e «merge_asof» looks for each sale backwards in time to the last known price of the same item. Both tables must be sorted by time.
l Get pandas. | Sales and prices go in. | Number the sales, so that we find the old order again. | For each sale the last known price, then back into the old order. | As a list, with None where no price was known.
o An ordinary merge needs exactly the same time in both tables. Then most sales find no price.

=== d-outlier
i Most children are between 1.20 and 1.40 metres tall. You build a fence around the normal ones. Who stands outside gets a second look.
e The middle half of the values lies between Q1 and Q3. Take one and a half times this width on both sides. What is outside of it is unusual.
l Get NumPy. | A list goes in. | The borders of the middle half. | The fence on both sides. | Keep only what stands outside.
o Throwing outliers away at once. Look at them first. Sometimes the most interesting one is there.

=== d-boot
i You have one bag with 50 marbles. Draw 50 times and put each one back at once. Do this 2,000 times. You see how much the average jumps around.
e Your sample plays the role of the whole world. Drawn again and again it shows how uncertain a number is. The middle 95 percent of the results are your range.
l Get NumPy. | The data, the number you want, the rounds and a seed go in. | The random numbers. | Many times: draw again and work out the number. | Cut off 2.5 percent on each side. | Both ends of the range.
o Drawing without putting back. Then you always get the same marbles, only in a different order.

=== d-ab
i Two kinds of lemonade, 1,000 guests each. 100 against 130 say "yes, please". Is that a real difference, or just luck?
e First the difference. Then ask how much such a difference jumps by chance. The difference divided by this jump is z. Above about 2 it is hard to call it luck.
l Two groups go in, each with people and yes answers. | The share of B minus the share of A. | The share of both together, as if there were no difference. | How much the difference usually jumps by chance. | The difference, and how many jumps it is large.
o Only looking at the difference of 3 percent. With 10 guests that means nothing, with a million a lot.

=== d-bayes
i Of 1,000 people 10 are ill. The test finds 9 of them. But it also rings for about 50 healthy ones. So of 59 alarms only 9 are real.
e Compare two groups of alarms: the right ones and the false ones. Your answer is the right ones divided by all alarms.
l How rare it is, how well the test catches, and how often it rings for nothing. | The share of right alarms. | Right alarms divided by right and false ones.
o Believing that a test with 90 percent means you are ill with 90 percent. With a rare illness most alarms are false.

=== d-weighted
i A course with 6 points counts twice as much as one with 3. As if you had written the mark on two sheets of paper.
e Multiply each mark by its weight and add up. Then divide by the sum of the weights, not by the number of courses.
l Pairs of mark and weight go in. | All weights together. | Marks times weights, divided by all weights. Nothing there? Then 0.
o Dividing by the number of rows. That is the plain average.

=== c-clean
i A pile of receipts. On some there is a dollar sign, on some a comma, on one only "N/A". You wipe them clean and read the number. If there is none, you leave the place empty.
e Remove everything that disturbs: dollar sign, comma, spaces. Then try to make a number out of it. If Python says "I cannot", return None.
l A list of texts goes in. | A small helper for one value. | Remove dollar sign, comma and spaces. | Try something that may go wrong: | make a number out of it. | Did it go wrong? | Then it was not a number. | Use the helper for each value.
o An «except» without a name. It also swallows real mistakes in your code. Write «except ValueError».

=== c-groupby
i You sort receipts: first throw out the unpaid ones. Then one pile per city, count each pile, and lay the largest one in front.
e It is a chain. Each line takes the result of the line before and does exactly one thing with it.
l Get pandas. | A table goes in. | Only the paid rows. | One pile per city. | Add up the amounts and call it revenue. | The largest first. | New row numbers from 0.
o Filtering at the end. After adding up you no longer know which money was paid.

=== c-standardise
i You measure the training runners: average and usual distance. New runners are measured with the same tape, not with a new one.
e Average and spread come only from the training data. If a column always has the same value, its spread is 0. Then divide by 1 instead.
l Get NumPy. | Two tables go in. | The average of each column, only from the training part. | The spread as well. | Where the spread is 0, take 1. | Scale both parts with the same numbers.
o Measuring the test data for itself. Then something of the test flows into the preparation.
`);
