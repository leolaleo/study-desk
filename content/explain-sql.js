/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== w-oldest
i All guests line up by age, the oldest in front. You only talk to the first one.
e «DESC» turns the order around: large before small. «LIMIT 1» keeps only the first row.
l Show name and age. | From the table «customers». | Sort by «age», the largest first. | Keep only the first 1.
o Writing «SELECT name, MAX(age)». It works in some databases by luck, in others it is an error.

=== w-half
i You go through a shop with red stickers. On each one you write half of the old price.
e SELECT can do more than show columns. It can calculate with them, for each row. «AS» gives the result a name, and you can sort by this name.
l Name, old price, and half of it. | From the table «products». | Sort by «sale», then by «name».
o Leaving out «AS sale». Then the column is called "price * 0.5", and you cannot sort by it easily.

=== w-short
i Name tags with room for four letters. You count each name and keep those that fit.
e «LENGTH» counts the letters of each name. You need it twice: once for the question and once to show it.
l The name and how many letters it has. | From the table «customers». | Only names with four letters or fewer. | The longest first, then by name.
o Using the new name «letters» in WHERE. WHERE is worked out before SELECT, so in many databases the name does not exist yet.

=== w-feb
i You leaf through the sign-up cards and count those with February at the top.
e The date is written with the largest part first: year, month, day. So everything in February begins with the same eight signs.
l Count the rows. | From the table «customers». | Only cards from February.
o Writing «LIKE '%02%'». That also finds the second day of other months.

=== w-status
i Two trays on the desk: "paid" and "refund". You count the sheets in each tray and add up the amounts.
e One GROUP BY is enough for several questions. COUNT counts the sheets in the pile, SUM adds up what is written on them.
l The status, how many, and how much money. | From the table «orders». | One pile for each «status». | Sort by «status».
o Making a query of its own for each status. If a third status comes along, it is missing.

=== w-busyday
i In the visitors' book you put one bookmark on each day. Then you only keep the days with more than one line.
e First make the piles, then count, then ask. A question about the size of a pile belongs in HAVING.
l The date and how many lines it has. | From the table «logins». | One pile for each «login_date». | Only piles with more than one line. | Sort by «login_date».
o Asking with WHERE. The single row does not know how many others there are.

=== w-visitors
i At the swimming pool the gate counts 200 visits this month. But they were only 40 different people, because many come again and again.
e «COUNT(*)» counts every row. «COUNT(DISTINCT customer_id)» counts every person once, no matter how often she came.
l All visits, and the different people. | From the table «logins».
o Reporting visits as people. That is one of the most common mistakes in reports.

=== w-topspender
i You want to send flowers to your three best customers. So you put the receipts with the names, throw out those not paid, add up for each person, and take the top three.
e The query follows exactly this order: join, filter, pile up, add, sort, cut.
l The name and all money of this person. | The customers. | With their orders. | Only paid ones. | One pile for each customer. | The most money first. | Keep only the first 3.
o Grouping only by name. If two people are called Ana, their money lands on one pile.

=== w-nobody
i You go along the shelf with the list of June sales. You write down everything that is not on this list.
e The query in the brackets makes the list of sold products. «NOT IN» keeps whatever is not on it.
l Show the name. | The products. | Keep those whose number is not on this list: | the products, | of all sold items, | with their orders, because the date is there, | only from June. | Sort by «name».
o NOT IN with a list that contains a NULL. Then nothing comes out at all. With NOT EXISTS this cannot happen.

=== w-change
i Each month you write on the wall how much came in. Next to it you write how much more or less it was than the month before.
e Two steps. First one number for each month. Then «LAG» looks one row up, so you can compare.
l A helper table called m: | the month and its money, | from the orders, | only paid ones, | one pile for each month. | Month, money, and money minus the row before. | From the helper table. | Sort by «month».
o Putting everything into one query. It is possible, but nobody can read it. A helper table with a name is clearer.

=== w-second
i Someone who buys once was curious. Someone who buys a second time likes your shop. So you look for the second receipt in each pile.
e Give each order a number within its customer. Then number 2 is exactly what you want. Customers with only one order have no number 2 and drop out by themselves.
l A helper table: | each order with its number in the pile of the customer, | from all orders. | Name and date. | From the helper table. | With the customer, for the name. | Only the second one. | Sort by «day», then by «name».
o Taking the second smallest date with MIN and a condition. It works, but numbering is easier and also gives you the third and the fourth.

=== w-refunds
i You have two tally marks for each product: one column for "sold", one for "came back". Each receipt gives you marks in the first one, and refunds in the second one too.
e CASE decides for each row how much counts: the number of pieces for a refund, 0 for everything else. So both sums come from the same pile.
l The name, all pieces, and only those that came back. | All sold items. | With their order, because the status is there. | With their product, because the name is there. | One pile for each product. | Only products of which something came back. | The most first, then by name.
o Writing «WHERE status = 'refund'». Then both columns show the same number, because everything else is gone.

=== w-agegroup
i Who spends more, the young or the older ones? If you mixed all receipts, someone with ten small receipts would count ten times. So first make one card for each person.
e Step one: one row for each customer with all his money. Step two: put these cards on two piles and take the average.
l A helper table: | each customer with age and total, | from the customers, | with their orders, | only paid ones, | one pile for each customer. | The group, how many people, and their average. | From the helper table. | One pile for each «grp». | Sort by «grp».
o Taking «AVG(o.amount)» at once. That is the average receipt, not the average customer.

=== w-emailkind
i You sort contact cards into three boxes. First you take out those without an email. What is left you sort by the ending.
e Asking for the empty ones first is a good habit. After that you know that an email is there, and the other questions are simple.
l No email? 'none'. The ending site.org? 'site'. Everything else is 'mail'. | From the table «customers». | Sort by «name».
o Leaving the missing ones to ELSE. Then people without an email land in the box 'mail'.

=== w-pricegap
i Price tags in a row, from cheap to expensive. Between two neighbours you write how much more you have to pay.
e «LAG» looks at the row before. The order for it stands in the brackets behind OVER.
l The name, the price, and the price minus the one before it. | From the table «products». | Sort by «price».
o Thinking that the ORDER BY at the end is enough. LAG needs an order of its own inside OVER.

=== w-boss
i Everybody has the number of the boss on the badge. You look up the boss's card and lay both salaries next to each other.
e The same table is there twice, with two short names: e for the person and m for the boss. Then you can compare as if they were two tables.
l The name and both salaries. | The people. | The card of the boss, found by the number. | At least 80 percent of it? | Sort by «name».
o Forgetting the short names. Then SQL does not know which salary you mean.

=== w-firstlogin
i On a ticket you see the first and the last stamp. The time in between is how long someone has been with you.
e For each pile of stamps you only need the earliest and the latest one. As day numbers you can take one from the other.
l The customer, the first day, the last day, and the days in between. | From the table «logins». | One pile for each «customer_id». | The longest first, then by number.
o Taking the dates from each other as text. '2026-05-08' minus '2026-05-01' gives 0, because SQL only sees the year.

=== w-cartleft
i Full baskets stand in the shop, and nobody is there any more. Who were they? You take the list "has filled a basket" and cross out everybody on the list "has paid".
e «EXCEPT» does exactly that: the first list without everything that is on the second one. It also throws out doubles.
l Show the customer number, | from the events, | for everybody who filled a basket. | Now take away: | the numbers | from the same events | of everybody who bought. | Sort by «customer_id».
o Writing «WHERE event = 'cart' AND event <> 'purchase'». Each row has only one event, so the second part changes nothing.

=== w-mostloyal
i A stamp card with one field for each month. Ten orders in May are still only one stamp.
e Make a month out of each date and count the different ones. DISTINCT makes sure that a month counts only once.
l The name and the number of different months. | The customers. | With their orders. | One pile for each customer. | At least five stamps. | Sort by «name».
o Counting orders and not months. Somebody with six orders in one week would look loyal.

=== w-between2
i Two questions at the door: "Are you between 25 and 40?" and "You are not from Austin, are you?" Only with two good answers do you get in.
e The first AND belongs to BETWEEN, the second one joins the two questions. «<>» means "is not equal to".
l Show name and age. | From the table «customers». | Between 25 and 40, and not from Austin. | Sort by «age».
o Writing «age > 25 AND age < 40». Then people of exactly 25 and 40 are missing.

=== w-avgbasket
i You work out the average receipt and write it on a card. Then you go through all receipts with this card and count the ones that are higher.
e The helper table has exactly one row with one number. It can be put next to every order, like the card in your hand.
l A helper table: | one single number, the average, | from the orders, | only paid ones. | How many, and the average itself. | All orders. | Next to the card, if they are higher. | Only paid ones.
o Forgetting «paid» in the second part. Then refunds are compared with the average of the paid ones.

=== w-weekpart
i Do people shop when their pay comes in? You cut each month into three parts and count the receipts.
e The date is text, so you can cut out the day: from place 9 on, two signs. As a number you can compare it.
l Which third does the day belong to, and how many orders? | From the table «orders». | One pile for each «part». | Sort by «part».
o Comparing the text without CAST. That only works here because the days are written with two digits. With "5" and "10" it goes wrong.

=== w-samecity
i You want to bring people together for tennis. Same city, similar age. Each one meets each other one once.
e The table meets itself. The condition says who fits together. «ABS» makes a distance of the difference, so it does not matter who is older.
l Both names and the city. | Everybody once as x. | And once as y: same city, at most 5 years apart, and each pair only once. | Sort by «a», then by «b».
o Leaving out ABS. Then younger with older fits with any difference, because the result is below 0.

=== w-running
i A thermometer for donations on a wall. After each gift you paint it a bit higher. You stop with the gift that reaches 1,000.
e The running total is the height after the gift. Take the gift away again and you have the height before. If that was still below 1,000, the row belongs to it.
l A helper table: | each order with the money so far, | from the orders, | only paid ones. | Show these three columns. | From the helper table. | Was it below 1,000 before this order? | Sort by «order_date», then by «order_id».
o Writing «total <= 1000». Then the order that reaches the goal is missing.

=== w-expensive
i Each product looks at its own shelf and asks: is there anything here that costs more than me? If not, it raises its hand.
e The small query is worked out again for each product, with its own category. So everyone is compared with the right shelf.
l Show these three columns. | The products, called p. | Is the price the highest one of its own category? | Sort by «category».
o «SELECT category, name, MAX(price) ... GROUP BY category». In most databases the name next to it is an error, or any name at all.

=== w-zero
i On a map there is a flag on each city. You write a number on each flag, even if it is a 0. An empty flag would look as if you had forgotten it.
e LEFT JOIN keeps every customer. Where there is no refund there is NULL, and COUNT of a column leaves NULL out. So the 0 appears by itself.
l The city and the number of refunds. | All customers. | Put only their refunds next to them. | One pile for each «city». | The most first, then by city.
o An ordinary JOIN. Cities without refunds disappear, although they are the good news.

=== w-ranktie
i Two runners cross the line at the same time. ROW_NUMBER says: 2 and 3, somebody has to be first. RANK says: 2 and 2, and then comes 4. DENSE_RANK says: 2 and 2, and then comes 3.
e Three functions, one difference: what happens in a draw? Look at the two people with 120,000 and at the person after them.
l Name and salary. | A number for each one, no draws. | Equal ones share a place, and then a place is left out. | Equal ones share a place, and nothing is left out. | From the table «employees». | Sort by «rn».
o Using any of them without thinking of draws. The question "who is third?" has three different answers.

=== w-nologin
i A gym has a list of members and a book at the door. Who is on the list, but not once in the book?
e Lay the book next to the list. Whoever has an empty place next to the name was never there.
l Show the name. | All customers. | Put their logins next to them. If there are none, there is NULL. | Keep only the empty places. | Sort by «name».
o Writing «= NULL». A comparison with NULL is never true. It must be IS NULL.

=== g-share-status
i You sort the order slips into piles. Then you ask for each pile: which part of the whole stack is it?
e COUNT(*) counts one pile. The query in brackets counts all. 100.0 with the dot makes sure that SQL does not cut off the decimals.
l The status, | how many there are, | their part of all orders in percent. | From the table «orders». | One pile for each «status». | Sort by «n», the largest first, then by «status».
o Writing 100 without the dot. Whole numbers divided by whole numbers lose everything behind the comma in SQLite.

=== g-silent
i Somebody orders by phone. In the order book you find the name, in the visitor book you do not.
e For each customer you open two books. EXISTS is content as soon as it finds one line. So nobody appears twice, however many orders there are.
l The names. | From the table «customers». | In the order book there is at least one line, | in the visitor book there is none. | Sort by «name».
o Joining both tables. Then a customer with five orders appears five times.

=== g-weekgap
i You lay the orders of one customer in a row and measure the distance from each to the next. Then you write down the longest.
e LAG looks one row back, only inside the same customer. The first order has nobody before it, so its gap is empty and is left out.
l First a helper table: | the customer | and the days since the order before. | From the table «orders». | Customer and longest gap. | From the table «g». | Leave out first orders. | One pile for each «customer_id». | Sort by «gap», the largest first, then by «customer_id».
o Forgetting PARTITION BY. Then the gap between two different customers is measured too.

=== g-abovecat
i In each shelf you work out the average price. Then you take out those that cost more than their own shelf.
e For each product the small query computes the average of its category. The two names p and q keep apart: this product, and all of its shelf.
l Name, category and price. | From the table «products». | Dearer than the average of the same shelf. | Sort by «category», then by «price», the largest first.
o Comparing with the average of all products. Then in a dear shelf everything is above it.

=== g-firstbig
i You take only the large bills, put them in a row for each customer, the oldest on top, and take the one on top.
e The WHERE inside works before the counting. So number 1 is the first large one, not the first of all.
l First a helper table: | customer, date and amount, | and a number for each customer, oldest first. | From the table «orders». | Only the large ones. | What we want to see. | From the table «big». | The first of each customer. | Sort by «customer_id».
o Filtering the amount only at the end. Then number 1 may be a small order, and the customer disappears.

=== g-tworoles
i You sort the staff cards by department. Piles with only one card you put away. Of the others you write down height and highest salary.
e WHERE looks at single cards, HAVING at whole piles. The size of a pile is only known after sorting.
l Department, number and highest salary. | From the table «employees». | One pile for each «department». | Only piles with more than one card. | Sort by «department».
o Writing WHERE COUNT(*) > 1. At that moment there are no piles yet.

=== r-first
i You line up all guests by age, the youngest in front. Then you talk to the first three.
e Sorting and cutting. «ORDER BY age» puts the smallest age first. «LIMIT 3» keeps only the first three rows.
l Show these two columns. | From the table «customers». | Sort by «age». | Keep only the first 3.
o Using LIMIT without ORDER BY. Then you get any three rows, not the youngest.

=== r-letter
i You go through a guest list with your finger and look only at the last letter of each name.
e In LIKE the sign % means "anything, or nothing at all". «'%a'» says: anything in front, but an a at the very end.
l Show the name. | From the table «customers». | Keep only names that end with an a. | Sort by «name».
o Writing «'a%'». That looks for names that begin with an a.

=== r-cities
i Twelve postcards from friends. From which cities did they come? You write each city on your list only once.
e «DISTINCT» throws out rows that are the same. So each city stays exactly once.
l Show the city, but each one only once. | From the table «customers». | Sort by «city».
o Forgetting DISTINCT. Then you get one row for each customer, and Austin comes many times.

=== r-count
i You sort the address cards into piles by city and count how high each pile is.
e «GROUP BY city» makes the piles. «COUNT(*)» counts the cards in each pile.
l Show the city and the height of its pile. | From the table «customers». | One pile for each «city». | The highest pile first. In a draw by city.
o Forgetting GROUP BY. Then all cards lie on one single pile.

=== r-paidsum
i A shoe box with receipts. You take out only the ones with the stamp "paid" and add them up.
e First WHERE throws out what does not belong. Only then «SUM» adds up what is left.
l Add up the amounts. | From the table «orders». | Only orders that are paid.
o Forgetting the quotes around 'paid'. Without them SQL looks for a column with this name.

=== r-minmax
i You look at all price tags in a shop: which is the smallest, which is the largest, and what is the middle?
e «MIN», «MAX» and «AVG» look at the whole table and each give one number. Without GROUP BY everything is one pile, so one row comes out.
l The smallest price, the largest one, and the average with two decimal places. | From the table «products».
o Putting «name» next to it. Then you would have many names for one single row.

=== r-in
i At the door: "Are you from Austin or Dallas? And are you older than 30?" Only who says yes twice comes in.
e «IN (...)» is a short way to say "is one of these". «AND» asks for both things at the same time.
l Show these two columns. | From the table «customers». | City on the list, and older than 30. Both must be true. | Sort by «name».
o «city = 'Austin' OR city = 'Dallas' AND age > 30» without brackets. AND binds more tightly, so people from Austin of any age come in.

=== r-join1
i On the receipts there are only customer numbers. In the address book are the names for them. You lay both next to each other.
e «JOIN ... ON» puts the right customer next to each order: the one with the same number.
l The name from the address book, the amount from the receipt. | The receipts. We call them o. | The address book, called c. It fits where the numbers are the same. | Only amounts above 100. | The largest amount first, then by name.
o Leaving out ON. Then each order is put next to each customer, and you get hundreds of senseless rows.

=== r-case1
i You stick coloured dots on price tags: green for cheap, yellow for middle, red for expensive.
e «CASE» goes through its questions from the top and stops at the first yes. So for the second question you no longer need to say "at least 20".
l Below 20 is cheap. If not, below 60 is middle. Everything else is expensive. | From the table «products». | Sort by «name».
o Putting the questions in the wrong order. If "below 60" comes first, nothing is ever cheap.

=== r-dept
i You count people in each team and only read out the teams with three people or more.
e WHERE asks single rows before the piles are made. HAVING asks the finished piles. The size of a pile is only known afterwards, so take HAVING.
l The team and its size. | From the table «employees». | One pile for each «department». | Keep only piles with at least 3. | Sort by «department».
o Writing «WHERE COUNT(*) >= 3». At that time there are no piles yet, and you get an error.

=== r-notord
i For each product you go through all receipts from Dallas. If you do not find it anywhere, it belongs on your list.
e «NOT EXISTS» asks a yes or no question for each product: is there really nothing? The query in the brackets looks for a sale to Dallas. If it finds none, the product stays.
l Show the name. | The products, called p. | Keep the product if this search finds nothing: | what we show does not matter, a 1 is enough, | all sold items, | with their order, | and the customer of it, | for exactly this product, and from Dallas. | Sort by «name».
o Joining everything and writing «city <> 'Dallas'». That finds products that somebody else bought, even if Dallas bought them as well.

=== r-active
i You look for guests who are in the order book and also in the visitors' book. How often they are in there does not matter.
e «EXISTS» only asks if there is at least one. So nobody appears twice, no matter how many orders he has.
l Show the name. | The customers, called c. | At least one order of this customer, and at least one login. | Sort by «name».
o Joining both tables. A customer with 5 orders and 4 logins then stands there 20 times.

=== r-pct
i For each month you make a pile of receipts and count: how many of 100 have the stamp "paid"?
e CASE writes a 1 for paid and a 0 for the others. The sum of it is the number of paid ones. Divide by all, times 100.
l The month is the first 7 signs of the date. Then paid ones divided by all, as percent. | From the table «orders». | One pile for each month. The 1 means: the first column. | Sort by the month.
o Writing 100 and not 100.0. Then SQL calculates with whole numbers and cuts off everything behind the point.

=== r-rank
i Medals at a race. Two are equally fast, both get silver. The next one gets bronze and not "fourth place".
e «DENSE_RANK» gives places without gaps. «OVER (ORDER BY salary DESC)» says what the places are about: the highest salary first.
l Name, salary, and the place by salary without gaps. | From the table «employees». | Sort by «place», then by «name».
o Using «RANK». After two second places it goes on with 4.

=== r-latest
i One pile of receipts for each customer, the newest on top. You take the top one from each pile.
e «ROW_NUMBER» numbers the receipts in each pile, beginning with the newest. Then keep only number 1.
l Show these three columns. | From a helper table that is made in the brackets: | everything, and a number: 1 is the newest of this customer, | from all orders. | Only the newest one. | Sort by «customer_id».
o «MAX(order_date)» with «GROUP BY». That gives the date, but the amount next to it may come from another order.

=== r-lag
i A child is measured on the door frame every year. You compare each line with the one before.
e «LAG» brings the value of the row before to this row. «PARTITION BY» makes sure that only the same customer counts.
l Show customer, date, amount and the difference. | From a helper table: | each order, and its amount minus that of the order before, | from all orders. | The first one has none before it, so leave it out. | Sort by «customer_id», then by «order_date», then by «order_id».
o Forgetting PARTITION BY. Then the first order of Ravi is compared with the last one of Ana.

=== r-cum
i You put money into a jar each day and write on it how much is in there now.
e First make the sum for each day. Then OVER adds up all days so far. That is why it says SUM twice: one inside for the day, one outside for the running total.
l The date, the sum of the day, and the sum of all days up to here. | From the table «orders». | One pile for each day. | Sort by «order_date».
o Leaving out ORDER BY inside OVER. Then the total of all days stands in each row.

=== r-cat
i A till receipt: number of pieces times price for each line. Then you add up by shelf.
e In the table order_items there is only the number of pieces. The price is in products. Lay them together, multiply, and add up for each category.
l The category, and pieces times price added up. | All sold items. | With their product, because the price and the category are there. | One pile for each «category». | By the second column, the largest first.
o Adding up «o.amount» of the orders. An order with two items would then count twice.

=== r-allcat
i A stamp card: one stamp for each kind of shelf. Who has all stamps gets a prize.
e Count how many different categories each customer has. Then compare with the number of categories there are at all.
l Show the name. | The customers, | their orders, | the items in them, | and the products, because the category is there. | One pile for each customer. | As many different categories as there are in the shop? | Sort by «name».
o Forgetting DISTINCT. Three orders from the same category would then count as three.

=== r-above
i You want to know who is older than most in his city. So you write the average of the city next to each name and compare.
e «AVG(age) OVER (PARTITION BY city)» writes the average of the city in each row, and no row disappears. In a second step you can compare.
l Show these three columns. | From a helper table: | each customer with the average age of his city, | from all customers. | Older than this average? | Sort by «name».
o Writing the window straight into WHERE. That is not allowed, because windows are only worked out later. That is why you need the helper table.

=== r-weekday
i You make seven piles for the days of the week and sort the receipts into them.
e «strftime('%w', ...)» makes a day number of a date: 0 is Sunday, 6 is Saturday. Then make piles and count, as always.
l The number of the day, and how many orders. | From the table «orders». | One pile for each day number. | The most orders first, in a draw the smaller day number.
o Believing that 0 is Monday. Here the week begins with Sunday.

=== r-signup
i You look who came back within a month after signing up. For each one you work out his own last day.
e The condition with the dates stands in ON: only orders that lie in the first 30 days are put next to the customer. DISTINCT keeps each name once.
l Each name only once. | The customers. | Only orders between signing up and 30 days later. | Sort by «name».
o Forgetting DISTINCT. Someone with three orders in this time would be there three times.

=== r-top2
i In each team people line up by salary, and you write down the first two.
e Number the people in each team, the highest salary first. Then keep the numbers 1 and 2.
l Show team, name and salary. | From a helper table: | everybody with his number in the team, | from all employees. | Only the numbers 1 and 2. | Sort by «department», then by «salary», the largest first, then by «name».
o Using LIMIT 2. That gives two people for the whole company, not for each team.

=== r-gapsal
i Everybody looks up to the best paid person of the team and asks: how much more?
e «MAX(salary) OVER (PARTITION BY department)» writes the highest salary of the team in each row. Minus your own is the gap.
l Name, team, salary, and the highest one of the team minus the own one. | From the table «employees». | Sort by «department», then by «gap», then by «name».
o Using GROUP BY. Then only one row is left for each team, and the people are gone.

=== r-quart
i Forty children line up by size and are divided into four groups of the same size.
e «NTILE(4)» deals the sorted rows into four parts. Then look in each part for the smallest and the largest.
l The number of the part, the smallest and the largest amount in it. | From a helper table: | each amount with the number of its part, | from all orders. | One pile for each part. | Sort by «q».
o Cutting the range of money into four. Then the parts have the same width, but not the same number of orders.

=== r-hist
i Boxes labelled 0, 25, 50, 75. Each receipt goes into the box where its amount begins.
e Divide by 25, throw away everything behind the point, and multiply by 25 again. So 80 becomes 3 and then 75.
l The start of the box, and how many are in it. | From the table «orders». | One pile for each «1». | Sort by «1».
o Rounding instead of cutting. 40 divided by 25 is 1.6, and rounded that would be 2. But it belongs into box 25.

=== r-pivot
i A tally sheet: cities down the side, two columns along the top. For each receipt you make a mark in the right column.
e Each column counts only its own kind: 1 if it fits, 0 if not. Add up the ones and you have the number.
l The city, the paid ones, and the refunded ones next to each other. | The orders. | With their customer, because the city is there. | One pile for each «city». | Sort by «city».
o Making two queries and copying them together by hand. If a city is missing in one of them, the rows slip.

=== r-calendar
i You draw a calendar with all days first. Only then do you write in the orders. So days without orders also have a field.
e The table of orders does not know the empty days. So make your own list of days: begin with the first, always add one, until the last. LEFT JOIN keeps all of them.
l A helper table with days. It asks itself again. | Begin with the first day. | And add to it: | the day after, | from the days we have, | as long as the last day is not reached. | Each day and its number of orders. | All days. | Put the orders next to them. Days without any stay. | One pile for each «day». | Sort by «day».
o «COUNT(*)» instead of «COUNT(o.order_id)». An empty day would then get a 1, because its row is there.

=== r-return
i You look at the visits of a friend in your diary. Was there ever a break of more than 45 days between two visits?
e LAG brings the date of the order before. «julianday» makes numbers of dates, so you can take one from the other.
l Each name only once. | From a helper table: | for each order the days since the one before, | from all orders. | With the customer, for the name. | Only breaks of more than 45 days. | Sort by «name».
o Taking texts from each other: '2026-03-01' - '2026-01-01'. SQL then only takes the years and gives 0.

=== r-pareto
i You stack customers on top of each other, the largest first, until the stack is half as high as all together.
e Work out a running total from the largest to the smallest customer. Keep someone if the total before him was still below the half. So the one who crosses the line is in as well.
l Show customer and total. | From a helper table: | the total of each customer, the total up to him, and the total of all, | from all orders, | one pile for each customer. | Was the stack before him still below the half? | Sort by «total», the largest first, then by «customer_id».
o Writing «run <= al / 2». Then the customer with whom the half is reached would be missing.

=== r-month3
i In a calendar you mark the months in which someone bought. Three marks in a row? The trick finds runs without looking at each neighbour.
e Number the months of a customer: 1, 2, 3. Take this number away from the month number. In a run without gaps the difference stays the same, because both grow by one.
l First helper table: | for each customer his months, each one once, as a running number, | from all orders. | Second helper table: | month number minus place. The same in one run, | from the first helper table. | Each name once. | The runs. | With the customer, for the name. | One pile for each customer and each run. | At least three months long? | Sort by «name».
o Forgetting DISTINCT for the months. Two orders in the same month would break the trick.

=== r-under
i A family tree of a company. You begin at the boss, then come all below her, then all below them, step by step.
e A recursive query begins with one row and then asks itself again and again: who works below the people I have found? Each round adds one step.
l A helper table that asks itself. | Name and step 0, | from the employees, | for the one without a manager. | And add to it: | everybody one step further down, | from the employees, | whose manager has already been found. | Show name and steps. | From the table «t». | Without the boss herself. | Sort by «s», then by «name».
o Joining the table with itself once for each step. Then you must know beforehand how many steps there are.

=== r-basket
i You count the things in each shopping basket. Then you take the average of these numbers.
e Two steps: first the sum for each order, then the average of the sums. The helper table makes the first step.
l A helper table: | each order with its number of pieces, | from the sold items, | one pile for each order. | The average of these numbers with two decimal places. | From the helper table.
o Writing «AVG(quantity)» at once. That is the average of a line, not of a whole basket.

=== r-coalesce
i On a form the email is empty. Instead of a blank you write "unknown" into the list.
e «COALESCE» takes the first thing that is not NULL. Is there an email? Then that one. If not, the word 'unknown'.
l The name, and the email or a word in its place. | From the table «customers». | Sort by «name».
o Comparing with «= NULL». Nothing is equal to NULL, not even NULL itself.

=== r-union
i Two diaries: one for orders, one for logins. You copy both under each other into one book and write next to it where it came from.
e Both parts must have the same number of columns in the same order. «UNION ALL» puts them under each other. ORDER BY comes only once, at the very end.
l Customer, the word 'order' and the date. | From the table «orders». | Only June. | Put the next list below: | customer, the word 'login' and the date. | From the table «logins». | Only June here as well. | Sort everything together.
o Using UNION. It throws out rows that are the same, and searches for them, which takes time.

=== q-cheap
i You stand at a shelf with a budget. Everything from 20 on stays there. You lay the rest in a row by price.
e Three wishes, three words: WHERE for "less than 20", ORDER BY for "cheapest first", SELECT for the columns.
l Show name and price. | From the table «products». | Only what costs less than 20. | Sort by «price».
o Writing «<= 20». "Less than 20" does not include 20.

=== q-noemail
i You go through forms and lay aside those where the email field is empty.
e Empty is called NULL. For this there is a question of its own: «IS NULL».
l Show the name. | From the table «customers». | Only where the email is missing. | Sort by «name».
o «email = NULL» finds nobody. Always ask with IS.

=== q-between
i You leaf through a folder of receipts from 1 March to 15 April and take out the paid ones.
e BETWEEN includes both ends. And dates written as year-month-day can be compared like text.
l Show these three columns. | From the table «orders». | Paid, and between the two days, both included. | Sort by «order_date».
o Dates written as 1.3.2026. They cannot be compared in this way.

=== q-catavg
i One pile of price tags for each shelf. For each pile you count the tags and work out the average.
e GROUP BY makes the piles. COUNT and AVG then work inside each pile. With AS you give the results names.
l The category, how many, and the average price with two decimal places. | From the table «products». | One pile for each «category». | The highest average first.
o Putting «name» into SELECT. A pile has many names, so SQL would show any one of them.

=== q-bands
i Three doors: under 30, 30 to 49, 50 and over. Each guest goes through exactly one. You count at each door.
e CASE makes the name of a door out of an age. Then group by this name.
l Which door does each age belong to? | And how many went through it. | From the table «customers». | One pile for each door. | The largest group first, then by name.
o Writing the second question as «age < 50 AND age >= 30». It is not wrong, but not needed: whoever is under 30 has gone through the first door.

=== q-domain
i In "ana@site.org" you put your finger on the @ and read only what is on the right of it.
e «instr» says at which place the @ is. «substr» takes the text from there on, plus one, so that the @ itself is gone.
l The part behind the @, and how many use it. | From the table «customers». | Without the empty ones. | One pile for each «domain». | The most used first.
o Forgetting the + 1. Then you get "@site.org".

=== q-topproducts
i On a tally sheet you add up how many pieces of each product were sold, and read out the three best.
e The pieces are in order_items, the names in products. Join them, add up for each product, sort, and keep three.
l The name and the pieces added up. | All sold items. | With their product, for the name. | One pile for each product. | The most pieces first, in a draw by name. | Keep only the first 3.
o Counting rows with COUNT(*). One row can hold five pieces.

=== q-spent
i A class list with savings. Everybody is on it. Whoever has saved nothing gets a 0 and is not left out.
e LEFT JOIN keeps everybody. The condition "paid" must stand in ON, or people without orders fall out. The sum of nothing is NULL, and COALESCE makes a 0 of it.
l The name and the sum, or 0 if there is none. | All customers. | Put only paid orders next to them. Nobody gets lost. | One pile for each customer. | The highest first, then by name.
o Writing «WHERE o.status = 'paid'». That throws out everybody without a paid order.

=== q-team
i Everybody has the number of his boss on his badge. You count how many badges show the same number.
e The table is used twice: once as people (e), once as bosses (m). They fit where the number on the badge is the number of the boss.
l The name of the boss and the size of the team. | The people. | Next to each one his boss, from the same table. | One pile for each boss. | The largest first, then by name.
o Turning the condition around. Then you count for each person how many bosses he has: always one.

=== q-pairs
i Everybody in a team compares his pay with everybody else. If it is the same, you write down both names, but only once.
e Join the table with itself: same team, same salary. «a.name < b.name» makes sure that nobody is paired with himself, and that each pair comes only once.
l Both names. | Everybody once as a. | And once as b: same team, same pay, and a comes first in the alphabet. | Sort by «one», then by «two».
o Writing «<>» and not «<». Then each pair comes twice, once in each direction.

=== q-aboveavg
i First you work out the average receipt. Then you go through the pile and take out all that are higher.
e The query in the brackets runs first and gives one single number. Then each row is compared with it.
l Show number and amount. | From the table «orders». | Paid, and more than the average of all paid ones. | Sort by «amount», the largest first, then by «order_id».
o Writing «amount > AVG(amount)». In WHERE there is no average yet.

=== q-deptavg
i Each one asks only his own team: do I earn more than you do on average?
e The query in the brackets looks at the outer row: «x.department = e.department». So it works out the average of the right team for each person.
l Show these three columns. | The employees, called e. | More than the average of the own team? | Sort by «name».
o Forgetting the condition inside. Then everybody is compared with the average of the whole company.

=== q-both
i You look for people with two stamps on their card: one for headphones and one for a keyboard.
e Keep only these two products. Then count for each customer how many different ones there are. Exactly 2 means both.
l Show the name. | The customers, | their orders, | the items, | and the products. | Only these two products. | One pile for each customer. | Are both in it? | Sort by «name».
o «p.name = 'Headphones' AND p.name = 'Keyboard'». One row can never have two names, so nothing comes out.

=== q-weekday
i Two baskets: weekend and working day. Each receipt goes into one, then you count and add up.
e strftime gives the number of the day. CASE makes "weekend" out of 0 and 6. Then group.
l Is the day a Sunday or a Saturday? Then 'weekend', if not 'weekday'. | How many, and how much money? | From the table «orders». | One pile for each kind. | Sort by «kind».
o Comparing with 0 and 6 as numbers. strftime gives text, so it must be '0' and '6'.

=== q-wait
i You signed up on 5 January and bought on 10 January. How many days lie in between?
e MIN finds the first order of each customer. julianday makes numbers of dates. Then take one from the other.
l The name, and first order minus sign-up in days. | The customers. | With their orders. | One pile for each customer. | The shortest first, then by name.
o Taking all orders and not the first. Then each customer has many rows.

=== q-share
i A cake for each city. How large is its piece of the whole cake?
e First work out the money for each city. Then «SUM(revenue) OVER ()» writes the sum of all cities next to each row. Divide, and you have the share.
l A helper table: | the city and its money, | orders with their customers, | only paid ones, | one pile for each city. | City, money, and its part of the whole in percent. | From the helper table. | Sort by «revenue», the largest first.
o Taking away the empty brackets. «OVER ()» means: look at all rows.

=== q-first
i One pile of receipts for each customer, the oldest on top. You take the top one.
e ROW_NUMBER numbers the orders of each customer by date. Then keep number 1.
l A helper table: | the columns we need, | and a number: 1 is the first order of this customer, | from all orders. | Show these three columns. | From the helper table. | Only the first one. | Sort by «customer_id».
o Taking «MIN(order_id)». The smallest number does not have to be the earliest order.

=== q-gapdays
i On the calendar you count from one visit of a friend to the next.
e LAG brings the date before, of the same customer only. With julianday you make a number of days of it.
l Customer and date, | and the days since his order before. The first one has none, so NULL. | From the table «orders». | Sort by «customer_id», then by «order_date».
o Forgetting PARTITION BY. Then dates of different customers are mixed.

=== q-moving
i One month jumps up, the next one down. If you take the average of three months, the line gets calmer.
e First the money for each month. Then a window that holds this row and the two before it. That is what «ROWS BETWEEN 2 PRECEDING AND CURRENT ROW» says.
l A helper table: | month and money, | only paid orders, | one pile for each month. | Show month and money, | and the average of this row and the two before. | From the helper table. | Sort by «month».
o Writing 3 PRECEDING. With the current row that would be four months.

=== q-topcat
i A race for each shelf. Who has sold the most? In a draw both stand on the first place.
e First add up the pieces for each product. Then RANK gives places inside each category. Keep all with place 1.
l First helper table: | category, name and pieces sold, | products with their sales, | one pile for each product. | Second helper table: | the same with a place inside the category. | Show these three columns. | From the second helper table. | Only first places. | Sort by «category», then by «name».
o Using ROW_NUMBER. In a draw it takes only one of them, by chance.

=== q-pivot
i A sheet with two columns, spring and winter. Each receipt goes into one of them.
e Each column adds up only its own amounts: the amount if the date fits, 0 if not.
l The city, | the money before April, | the money from April on. | The orders. | With their customers. | Only paid ones. | One pile for each «city». | Sort by «city».
o Leaving out ELSE 0. A city without money would then show NULL and not 0.

=== q-funnel
i A shop with three doors one after the other: looking, basket, paying. At each door you count how many different people come through.
e CASE gives the customer number if the event fits, and nothing if not. COUNT DISTINCT counts each number once and leaves out the empty ones.
l How many different people looked, | how many put something into the basket, | and how many bought. | From the table «events».
o Forgetting DISTINCT. Someone who looks three times would be three people.

=== q-streak
i You cross off days in a calendar. The longest row without a gap is your record.
e Number the days of each customer. The date minus this number stays the same as long as no day is missing. So each run gets its own mark, and you can count it.
l First each day only once for each customer. | Second helper table: | the day minus its number. The same in one run, | from the first helper table. | Then count how long each run is. | The customer and his longest run. | From the runs. | One pile for each «customer_id». | The longest first.
o Leaving out DISTINCT. A day that is there twice would break the run.

=== q-chain
i You draw a tree of a company. The boss is on floor 0, her people on floor 1, and so on.
e Begin with the one who has no manager. Then look again and again for the people below those you have found, and add 1.
l A helper table that asks itself. | The boss with level 0. | And add to it: | the people one level further down, | whose manager has already been found. | Show name and level. | From the helper table. | Sort by «level», then by «name».
o Forgetting the beginning. Without a first row there is nothing to go on from.

=== q-median
i All children line up by size. The one in the middle is the median. With an even number, take the two in the middle and the average of both.
e Number the rows and write how many there are in total next to them. Then the middle has the numbers (n + 1) / 2 and (n + 2) / 2. With whole numbers both are the same if n is odd.
l A helper table: | each amount with its place, and how many there are, | only paid ones. | The average of the middle ones. | From the helper table. | Only the one or two places in the middle.
o Taking the average of everything. One giant order would pull it up, the median stays calm.

=== q-back
i For each guest you write down the first and the second visit. Were there at most 45 days in between? Then he came back.
e Number the orders of each customer. Put the first and the second date into one row. Then compare, and count by month of signing up.
l First helper table: | each order with its number, | from all orders. | Second helper table: | the first and the second date next to each other, | one row for each customer. | The month of signing up, and how many buyers. | How many had at most 45 days in between? | With the customer, because the sign-up date is there. | One pile for each «month». | Sort by «month».
o Forgetting those with only one order. Their second date is NULL. The comparison is not a yes, so they count as 0. That is right.

=== q-together
i You lay all things of a shopping basket on a table and write down each pair. Which pair comes most often?
e Join the items with themselves by the same order. So each item meets each other one in the basket. The order of the names makes each pair come once.
l Both names, and how often. | Each item once as a, | and once as b, from the same order. | The name for a. | The name for b. | Only one of the two directions. | One pile for each pair. | The most common first.
o Leaving out «p1.name < p2.name». Then each thing is a pair with itself.

=== s-adults
i At the door you only let adults in. Inside you count by city.
e WHERE works before the piles are made. So first throw out the young ones, then group and count.
l The city and how many. | From the table «customers». | Only from 18 on. | One pile for each «city». | The largest first, then by city.
o Writing the age into HAVING. After grouping there is no single age any more.

=== s-big
i You add up the money for each city and then only read out the cities with more than 200.
e Two filters: WHERE for single orders (paid), HAVING for finished piles (more than 200).
l The city and its money. | The orders. | With their customers, for the city. | Only paid ones. | One pile for each «city». | Only piles above 200. | Sort by «revenue», the largest first.
o Swapping the two. «WHERE SUM(...) > 200» gives an error.

=== s-never
i You lay the receipts next to the guest list. Those who have an empty place next to their name have never ordered.
e LEFT JOIN keeps everybody. Where there is no order, it writes NULL. Exactly these you keep.
l Show the name. | All customers. | Put their orders next to them. Without one there is NULL. | Keep only those with nothing next to them. | Sort by «name».
o Using an ordinary JOIN. It throws out the very people you are looking for.

=== s-manager
i Everybody has the number of his boss on his badge. You look the name up in the same list. The top boss has no number.
e The table is used twice, once as employee and once as manager. LEFT JOIN also keeps the one without a manager.
l The name, and the name of the manager. | The employees. | The manager with the number on the badge. If there is none, NULL. | Sort by «name».
o An ordinary JOIN. The top boss would be missing.

=== s-second
i In each team there is a stand with places. You look for everybody on the silver step.
e DENSE_RANK gives places without gaps, and equal salaries share one. Then keep place 2.
l A helper table: | team, name and salary, | and the place in the team, | from all employees. | Show these three columns. | From the helper table. | Only the second place. | Sort by «department», then by «name».
o Using ROW_NUMBER. If two people share the first place, one of them would get a 2.

=== s-running
i Each customer has a money box of his own. After each order you write on it how much is inside now.
e SUM with OVER adds up without making rows disappear. PARTITION BY begins a new box for each customer, ORDER BY adds in the order of time.
l The columns of the order, | and the sum of this customer up to here. | From the table «orders». | Only paid ones. | Sort by «customer_id», then by «order_date».
o Leaving out ORDER BY inside OVER. Then the final sum stands in each row at once.

=== s-growth
i You compare each month with the one before: 20 percent more, or 10 percent less?
e New minus old, divided by old, times 100. LAG brings the old value into the same row.
l A helper table: | month and money, | from the orders, | only paid ones, | one pile for each month. | Show month and money, | and the difference to the month before, as percent of it. | From the helper table. | Sort by «month».
o Dividing by the new month. The question is always: how much compared with before?

=== s-refund
i In each city you count: how many of 100 orders came back?
e A 1 for each refund, a 0 for the others. The sum divided by all, times 100.
l The city, | and the refunds as percent of all orders. | The orders. | With their customers, for the city. | One pile for each «city». | The highest share first, then by city.
o Writing «WHERE status = 'refund'». Then the others are gone, and the share is always 100.
`);
