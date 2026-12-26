/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== np-random
i You play a game with your brother and he wins by a mile. "Let's play it again with the same cards," you say. With real cards that is impossible. In a computer it is one number.
d The seed goes in on the left. The recipe makes a row of numbers that looks like chance. Start again with 42, and the row is the same.
s Make a generator with a seed. | Ask it for what you need: dice, names, heights. | Each request goes a bit further in the row. | Tomorrow you start with the same seed and get the same row. | Then a friend can check your result.
w seed = the start number | generator = the recipe that makes the numbers | sample = a random part | permutation = everything in a new order
c The first line proves it: two generators with seed 42 give the same three numbers. | «normal(170, 8, 10_000)» makes body heights with an average of 170. | «p=[.3, .7]» makes a coin that shows 1 more often.
u Splitting data, trying out methods with made-up data, games and simulations.
m Seed 42 is an old joke from a novel. Any number works as well. | By hand: from 1 to 6 with integers? Write (1, 7). | Got a surprise? Try five other seeds before you believe it.

=== np-broadcast
i The teacher says: "Everybody gets five extra points." She does not say it thirty times, once for each child. One sentence is enough for all. NumPy understands such sentences.
d Look at the two shapes and start at the right end. Equal is fine. A 1 is fine too, it can be stretched. Everything else does not fit.
s Write both shapes under each other, from the right. | Equal numbers: fine. | One of them is 1 or missing: it is stretched. | Otherwise there is an error. | If you want to subtract something from each row, keep the 1 with «keepdims».
w shape = how many rows and columns | broadcast = stretch the small one | axis = the direction you add along | keepdims = keep a direction with length 1
c The first subtraction takes the average of each exam away, the second the average of each student. | Without «keepdims» there is an error, because 3 and 4 do not match. | «a[:, None] * b» makes a small times table. | The last line gives all distances between three points without a loop.
u Scaling columns, comparing everything with everything, pictures and neural networks.
m Read shapes from the right, like the price on a receipt. | By hand: (2, 3) with (2, 1) → (2, 3). (2, 3) with (2,) → error. | Strange large result? Print the shapes first.

=== csv-messy
i Someone sends you a file. You open it, and in the first line there is a greeting. The last line is a sum. The amounts have commas where you expect dots, and one of them says "n/a". Welcome to real life.
d First look at the file as text. Then describe it to pandas. Then read. Then check at once.
s Open the file in a simple editor and look at the first ten lines. | What separates the columns? A comma, a semicolon, a tab? | Where does the table really start, and where does it end? | Which columns are text although they look like numbers? | Read it and compare the number of rows and one sum with the original.
w separator = the sign between two columns | encoding = how letters are stored as numbers | dtype = the type of a column | footer = lines below the table
c The first try reads almost everything as text. | «skiprows» and «skipfooter» cut off the greeting and the total. | «decimal» and «thousands» explain the numbers. | The last lines compare the sum with the one in the file: it fits.
u Every file that comes from Excel, a bank, an old system or another country.
m Look, describe, read, check: L-D-R-C. | By hand: "1.234,50" in German = 1234.50 in English. | Starts with a zero? It is a name, not a number.

=== pandas-apply
i You have a thousand letters and must put a stamp on each. You can walk to the post office a thousand times. Or you buy a roll of stamps once. The first way also works. You will just be old when you finish.
d The bars show the time for the same result. The long one is your function, called for each row. The short one works on the whole column at once.
s Can I calculate with the whole column? Then do that. | Only two results? «np.where». | Several ranges? «pd.cut» or «np.select». | Translate values? «map» with a dictionary. | Text or dates? «.str» and «.dt». | Nothing fits? Then «apply».
w vectorised = the whole column in one step | map = translate each value | apply = call my function for each one | bin = a range of numbers
c The first part proves that both ways give the same, but one of them is much faster. | «map» turns codes into names. | «pd.cut» makes three groups out of ages. | «np.select» checks the conditions from left to right, and the last value is for all the rest.
u Making new columns, cleaning, and whenever a notebook is slow.
m Column first, apply last. | By hand: where([3, 8] > 5, "big", "small") → small, big. | axis=1 in your code? Look for a faster way.

=== pandas-groups
i "How tall is the class on average?" gives one number for each class. "How much taller than the class is each child?" gives one number for each child. Both questions are about classes, but the answers have a different size. That is the difference that confuses almost everybody.
d Choose by the middle column. How many rows do you want to have at the end?
s Say your question with the word "per": sales per shop. | One line per shop is enough? «agg». | You need it next to every sale? «transform». | You want to throw out small shops? «filter». | Two columns to group by give an index with two levels.
w agg = summary of a group | transform = the group's value for each row | filter = keep or drop whole groups | MultiIndex = an index with several levels
c The first table has three rows, one for each shop. | «share» divides each sale by the total of its own shop. | «rank» starts again at 1 in each shop. | «unstack» puts the months next to each other.
u Reports, shares, comparing a customer with others, and features for models.
m agg shrinks, transform keeps, filter throws out. | By hand: group A = 10, 30 → agg sum: 40. transform sum: 40, 40. | Does the result have the wrong length? You took the wrong one of the three.

=== pandas-rolling
i You step on the scales every morning: 70.2, 69.5, 70.6. Are you getting lighter? Nobody can see that from single days. But if you compare the average of this week with the last one, you know.
d The dashed line jumps up and down every day. The other one is the average of the last seven days. It shows where things are going.
s Take the first seven days and work out the average. | Move the window by one day. The oldest day falls out, a new one comes in. | Do this until the end. | To compare with last week, move the column down by seven. | For a weekly report, put seven days together into one row.
w rolling = over the last few rows | resample = into larger pieces of time | shift = move the column | expanding = from the start until now
c «avg7» has a value only from the seventh day on. | «change» compares with the same weekday one week before. | «resample("W")» makes one line per week. | The last line shows the safe way: only days before today are in the average.
u Sales, visitors, sensors, share prices, and features for forecasting.
m Window of 7: each weekday exactly once. | By hand: 2, 4, 9 with a window of 2 → empty, 3, 6.5. | For a forecast: shift, then roll. Never the other way round.

=== fuzzy
i In one list stands "Smith & Sons Ltd.", in the other "SMITH AND SONS". You see at once that it is the same company. For a computer they are as different as apple and zebra. You have to teach it to say "almost the same".
d Clean both lists. Compare only pairs that make sense. Give each a score. The clear ones are joined, the others are shown to a person.
s Make everything small and remove dots and "Ltd". | Sort the words, so "Ocean, Blue" is "blue ocean". | Count how many letters you must change. Few means similar. | Take the best partner for each name. | Is the score very high? Join. Is it in the middle? Look yourself.
w fuzzy = about the same | edit distance = the number of letters to change | record linkage = finding the same thing in two lists | block = a small group in which you compare
c «edits» counts the steps from one word to the other. | «clean» removes what does not matter and sorts the words. | «ratio()» is 1 for equal and 0 for completely different. | Only scores above 0.9 are joined without asking.
u Lists of customers, suppliers and addresses, and finding people who are in the system twice.
m Clean, block, score, check. | By hand: cat → cart = 1 edit. cat → dog = 3 edits. | Would a wrong join hurt more than a missed one? Then set the limit high.

=== geo
i You tell a friend: "Meet me at 59.91 and 10.75." She types it in and stands in front of the opera house in Oslo. Two numbers are enough for every place in the world. But try to measure a distance with them, and you will be surprised.
d The first number goes up and down, the second one goes left and right. Together they are one point on the globe.
s Write each place as latitude and longitude. | For the distance use a formula for a ball. | Put points into small squares by rounding, and count them. | Draw the squares in colours: now you have a map of busy places.
w latitude = north or south | longitude = east or west | haversine = the formula for distances on a ball | grid = small squares over the map
c «km» works for one pair or for a whole column at once. | One degree to the east is 111 km at the equator and only half of that near Oslo. | «round(2)» makes squares of about one kilometre. | The last line counts all points near the centre.
u Deliveries, shops, taxis, weather, and finding something near you.
m LATitude climbs a LADder: up and down. | By hand: from 50° to 52° north = 2 × 111 = 222 km. | Points in the ocean? Swap the two columns.

=== eda-full
i You get the keys to a flat you want to rent. You do not move in at once. You walk around, open the windows, turn on the water, and look behind the door. With a new table you do the same.
d Go from left to right. First the whole, then what is missing, then each column alone, then two together. The notes at the end are the real result.
s How large is it, and what is one row? | How much is missing, and where? | Look at each column: smallest, middle, largest, how many different ones. | Repair what is clearly wrong. | Then look at pairs: does more visits mean more spending?
w EDA = the first look at data | duplicate = the same row twice | median = the middle value | correlation = how much two columns move together
c «look» makes one line for each column: type, missing, different values, an example. | An age of 430, several double rows and a city written in two ways are found within a minute. | After the repair, the cities can be compared. | Visits and spending belong together, age does not matter.
u At the start of every project, before any model.
m Walk through the flat before you move in. | By hand: 1, 2, 2, 3, 100 → average 21.6, middle 2. Which one is honest? | Surprised by something? First think of a mistake in the data.

=== why-moved
i Your electricity bill is higher than last month. You could be shocked. Or you ask: did I use more, or did the price go up? And if I used more: the washing machine or the heating? Taking a number apart is how you stop guessing.
d The top is the number people talk about. Below it are the pieces that make it. Go down until you find the one that moved.
s Is the data complete? A missing file looks like a crash. | Compare with the same day of last week. | Write the number as a product: visitors × share × basket. Which factor changed? | Split that factor by groups: phone, laptop, country. | Did a group change, or only its size? | Look for what happened on that day.
w metric tree = a number and the pieces it is made of | mix = how large each group is | root cause = the real reason at the bottom | basket = money per order
c More visitors came, but the share of buyers fell from 3.8 to 3.2 percent. | The table shows that phones and laptops are exactly as good as before. | So the whole change is «mix»: more phones, and phones always buy less. | The last line shows how three factors explain the total.
u Whenever someone asks: "Why is it down?"
m Complete? Compare. Split. Mix or real? | By hand: 10 people at 50% + 10 at 10% = 30%. Now 10 and 30: (5 + 3) / 40 = 20%. Nobody changed. | Everybody fine but the total worse? Say "mix" and check the sizes.
`);
