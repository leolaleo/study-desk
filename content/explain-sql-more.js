/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== l-tech
i You stand in front of the shelf “Tech” and read the price labels, the highest first.
e First the table, then only the rows of this shelf, then the order.
l We want two columns. | From the list of products. | Only this shelf. | The dearest first.
o Writing "tech" with a small t. For the database this is another word.

=== l-over
i The boss wants to see the large orders that were really paid.
e Both must be true, so AND. A second sort rule decides when two are equal.
l Number and amount. | From the orders. | Paid and at least 80. | Large ones first, then by number.
o Writing > 80. The orders with exactly 80 are then missing.

=== l-top5
i You open the shop in the morning: what came in last?
e Dates written as year-month-day sort correctly even as text.
l Number and date. | From the orders. | The newest first. | Only five.
o LIMIT without ORDER BY. Then you get any five.

=== l-between
i For the report of the second quarter you need everything from 1 April to 30 June.
e Begin with the first day and stop before the first day of the next quarter. Then it works with times of day as well.
l Number, date, amount. | From the orders. | From 1 April, before 1 July. | By date.
o BETWEEN ... AND '2026-06-31'. This day does not exist, and with times the last day is cut off.

=== l-org
i You want to write to everybody who uses this provider.
e The percent sign says: anything may stand here, even nothing.
l Name and address. | From the customers. | Anything, and site.org at the end. | By name.
o email = '%site.org'. With = the percent sign is just an ordinary sign.

=== l-unknown
i A printed list with empty places looks unfinished. Better write “unknown”.
e COALESCE goes from left to right and takes the first value that is not empty.
l Name, and address or a spare word. | From the customers. | By name.
o Writing CASE WHEN email = NULL. Nothing is equal to NULL, not even NULL.

=== l-discount
i Sale! Every price label must be written anew.
e If 20 percent go, 80 percent stay. One multiplication is enough.
l Name and new price. | From the products. | The cheapest first.
o price - 20. That takes away 20 dollars and not 20 percent.

=== l-ages
i Who are our customers? Three numbers give a first picture.
e Functions such as MIN press a whole column into one number.
l Three numbers with names. | About all customers.
o Asking for the name as well. The name has nothing to do with the mean, and most databases refuse it.

=== l-perday
i You sort the sign-up forms into heaps, one for each month, and count each heap.
e Cut the day off the date. What is left is the same for the whole month and is the name of the heap.
l The first 7 signs of the date, and the number. | From the customers. | One heap per month. | In order.
o Grouping by the whole date. Then nearly every heap has only one form.

=== l-mean-cat
i For each shelf: how many things lie there, and which is the highest price?
e Make a heap for each category. Then each function gives one number per heap.
l Shelf, number, highest price. | From the products. | One heap per shelf. | By name of the shelf.
o Leaving out GROUP BY. Then there is only one row for all shelves together.

=== l-big-cities
i First you work out the mean for each city, then you cross out the young cities.
e WHERE looks at single rows, HAVING looks at finished groups.
l City and mean age. | From the customers. | One heap per city. | Only heaps with a mean above 35. | By name.
o WHERE AVG(age) > 35. At this moment there are no groups yet.

=== l-nospace
i How many of our customers can we write to?
e COUNT with a column in the brackets leaves out the empty ones. That is exactly the question.
l All, those with an address, and the share. | From the customers.
o COUNT(email) / COUNT(*) with whole numbers. The database gives 0.

=== l-orders-name
i On the order there is only “customer 5”. You look into the list of customers to see that this is Sofia.
e JOIN lays the two lists side by side where the customer number is the same.
l Number, name, amount. | From the orders, called o for short. | Beside each the fitting customer. | Only May. | By number.
o Leaving out ON. Then every order is paired with every customer.

=== l-items
i You open the parcel 107 and write the receipt.
e The basket only holds numbers of products. Names and prices are in the other list.
l Name, how many, price times how many. | From the baskets. | With the fitting product. | Only this order. | By name.
o Taking amount from orders. That is the sum of the whole order, not of one line.

=== l-city-money
i Which city brings in the most money?
e First bring together what belongs together, then throw away refunds, then make a heap per city.
l City and money. | From the customers. | With their orders. | Only paid ones. | One heap per city. | The largest first.
o Forgetting the status. Money that was given back then counts as income.

=== l-zero-too
i The list should show everybody, also those who have never bought anything.
e LEFT JOIN says: keep everyone on the left. If there is no order, empty cells stand beside them, and COUNT does not count empty cells.
l Name and number of orders. | All customers. | Beside them paid orders, if there are any. | One heap per customer. | The busiest first.
o WHERE o.status = 'paid'. It throws out all rows with empty cells, and with them the people without orders.

=== l-never-returned
i A small thank-you gift for those who were always happy with what they bought.
e EXISTS only asks: is there at least one? It does not matter how many or what is in it.
l Only the name. | From the customers. | There is an order of this person | and there is no refund. | By name.
o status <> 'refund' in a JOIN. That finds everybody with at least one normal order, even with refunds.

=== l-same-city
i Who could share a car to our meeting? You look for pairs from the same city.
e Lay the list beside itself. The rule “smaller number first” makes sure that nobody is paired with themselves and no pair comes twice.
l Two names and the city. | The list once. | And once more: same city, larger number. | In order.
o x.customer_id <> y.customer_id. Then every pair comes twice, as Ana and Mei and as Mei and Ana.

=== l-sub-max
i Who holds the record?
e First find the number in a small query of its own. Then ask who has this number.
l Name, number, amount. | From the orders. | With the customer. | Only paid ones | with exactly the largest amount. | By number.
o ORDER BY amount DESC LIMIT 1. If two have the record, one of them is lost.

=== l-case-size
i Do we live from many small orders or from a few large ones?
e CASE works like a sorting machine: the first fitting drawer takes the order.
l Which drawer? | How many, and how much money. | From the orders. | Only paid ones. | One heap per drawer. | Most money first.
o Asking for “below 80” first. Then all small ones land in middle.

=== l-cond-sum
i In the report both numbers should stand in one line: what came in, what went back.
e Each order is asked twice. In the column where it does not belong it counts as 0.
l The month. | Money that came in. | Money that went back. | From the orders. | One heap per month. | In order.
o WHERE status = 'paid'. Then there is nothing left for the second column.

=== l-first-order
i Somebody signs up. When does the first order come?
e All orders of one person lie on one heap. The smallest date on it is the first one.
l Name, sign-up, earliest order. | From the customers. | With their orders. | One heap per person. | The earliest first.
o LIMIT 1. That gives only one row for everybody together.

=== l-days
i Some buy after three days, others look around for weeks.
e Texts cannot be subtracted. As a number of days they can.
l Name, and first order minus sign-up in days. | From the customers. | With their orders. | One heap per person. | The slowest first.
o order_date - signup_date. SQLite then takes only the year out of both and gives 0.

=== l-weekday
i On which day should the new feature come out? Look when people are here.
e strftime picks one part out of a date. Here it is the day of the week.
l Weekday and number. | From the logins. | One heap per weekday. | From Sunday on.
o %d instead of %w. That is the day of the month.

=== l-union
i For the summer party you need one single list with everybody.
e Both queries give two columns. UNION ALL glues them together below each other.
l Customers with a label. | And below them | employees with their label. | The whole list by name.
o UNION without ALL throws out doubles. Here nothing gets lost, but with two people of the same name it would.

=== l-both-months
i Who came back the next month?
e Two lists of customer numbers. INTERSECT keeps only the numbers that are on both.
l The name. | From the customers. | Whose number is in this list: | bought in March | and also | bought in April. | By name.
o WHERE order_date LIKE '2026-03%' AND order_date LIKE '2026-04%'. No single order lies in two months.

=== l-cte
i In Austin 45 is old, in Seattle it is not. Everybody is compared with their own city.
e WITH makes a note with a name. Below you use the note like a table.
l A note called mean: | the mean age for each city. | Then name, city, age. | From the customers. | Beside them the mean of their city. | Only the older ones. | By city.
o Comparing with AVG(age) over all. Then Dallas is compared with Seattle.

=== l-rank-price
i For each shelf a small ranking list: which is the dearest, which comes next?
e A window looks at the neighbours of a row without pressing them together. PARTITION BY says who the neighbours are.
l Shelf, name, price. | The place among all of the same shelf, dearest first. | From the products. | List by list.
o GROUP BY category. Then only one product per shelf is left.

=== l-running
i After each sale you look into the till: how much is in it now?
e The window reaches from the first row to this one. So the sum grows from row to row.
l Day and amount. | Everything up to this row added up. | From the orders. | Paid, in June. | In order of time.
o ORDER BY only by date in the window. Two orders on one day then both show the sum of the whole day.

=== l-lag
i Does Ana buy more each time?
e LAG looks one row up. The first one has nobody above, so there is nothing to compare.
l Day and amount. | This amount minus the one before. | From the orders. | Only Ana. | In order of time.
o Sorting only at the end. Without ORDER BY inside the window “before” has no meaning.

=== l-share
i If you bought one of each from a shelf, which would take most of the money?
e The window puts the sum of the shelf beside every product. Then one can divide.
l Shelf and name. | Price divided by the sum of its shelf. | From the products. | Shelf by shelf, the largest first.
o Dividing by SUM(price) without OVER. This makes one single row out of everything.

=== l-latest-status
i Where does each customer stand at the moment: only looked, in the basket, or bought?
e Lay the cards of each customer in order, the newest on top. Then take only the top card.
l A note: | all events | with a number per customer, the newest first, | on the same day purchase before cart before visit. | From the events. | From the note: customer, event, day. | (the note) | Only the top card. | By customer.
o MAX(event_date) together with event. Which event you get is then pure luck.

=== l-funnel2
i Many look, some take a basket, few pay. How many are left at each step?
e For each column only the fitting events show their customer number. DISTINCT counts everybody once.
l People who looked. | People with something in the cart. | People who bought. | From the events.
o COUNT(*) per event. Someone who looks three times then counts three times.

=== l-median-price
i Eight products in a row, from cheap to dear. What stands in the middle?
e With eight there are two in the middle, number 4 and 5. The two formulas give exactly these. With nine both would give 5.
l A note: | each price with its place, and how many there are. | From the products. | The mean | of the note, | but only of the middle ones.
o AVG(price) over all. One dear headphone then pulls the number up.

=== l-gaps
i Receipts are numbered. After which one is something missing?
e Look at the next receipt. If its number is more than 1 larger, there is a hole in between.
l A note: | each number with the one after it. | From the orders, | only paid ones. | The number before the hole. | From the note. | The next one is too far away. | In order.
o nxt <> order_id + 1. It is the same here, but one easily forgets that the last row has NULL.

=== l-streak
i Your streak: how many days in a row were you here?
e Day 5 is number 1, day 6 is number 2, day 7 is number 3: the difference is always 4. After a gap the difference jumps. So the difference is the name of the run.
l Each day only once. | Then: | day minus running number, the name of the run. | From the clean days. | How long is each run? | The longest per customer. | From the runs. | One heap per customer. | The best first.
o Forgetting DISTINCT. Two logins on one day make the numbers go wrong.

=== l-recursive
i On Monday nothing came in. In the orders you do not see this Monday at all.
e First make a calendar yourself, day by day. Then hang the orders on it. Days without orders stay with a 0.
l A calendar: | begins on 1 June, | and then | one day more each time, up to 7 June. | Day and number of orders. | From the calendar. | With orders of this day, if there are any. | One heap per day. | In order.
o Forgetting the WHERE in the calendar. It then goes on to the year 9999.

=== l-boss
i Everybody has a number, and beside it stands the number of the boss. The boss is in the same list.
e Lay the list beside itself: on the left the workers, on the right the bosses.
l Worker, salary, boss. | The list as workers. | The same list as bosses. | More than 80 percent. | By name.
o b.manager_id = w.emp_id. This is the other way round: then you find the people below.

=== l-dept
i In which team are the salaries far apart?
e For each heap you know the largest and the smallest. One minus the other is the gap.
l Team, people, gap. | From the employees. | One heap per team. | Only real teams. | Largest gap first.
o WHERE COUNT(*) >= 2. WHERE does not know any heaps.

=== l-basket-size
i Do people buy one thing or five?
e Two steps: how many things in each basket, then the mean of the baskets. AVG(quantity) would be the mean of the lines.
l The mean, rounded. | From a small table: things per order.
o AVG(quantity). An order with three different things counts three times.

=== l-pairs-order
i Who walks from shelf to shelf? Those baskets are interesting for the shop.
e Each line of a basket gets its shelf. Then count the different shelves per basket.
l The order. | From the baskets. | With the product, because of the shelf. | One heap per basket. | At least two different shelves. | In order.
o COUNT(category) without DISTINCT. Two lamps would then count as two shelves.

=== l-never-sold
i What gathered dust in June?
e “Not sold” cannot be seen directly. So make the list of the sold ones and take everything that is not on it.
l The name. | From the products. | Not in this list: | products | in baskets | with their order, | in June. | By name.
o A JOIN with order_date NOT LIKE '2026-06%'. That finds things sold in another month, even if they were sold in June too.

=== l-top-per
i Which thing should stand in the window of each shop?
e Step one: how often was each product sold in each city? Step two: a ranking list per city. Step three: only first places.
l A note: | city, product, number. | From the orders | with the customer because of the city, | with the baskets, | with the product because of the name. | Only paid ones. | One heap per city and product. | A place inside each city. | From this: | city, product, number, | only first places. | By city.
o GROUP BY city with MAX(n) and name. Which name you get is luck in many databases.

=== l-new-old
i Does the shop live from new faces or from people who come back?
e Everybody has exactly one first month. In this month they are new, in all later ones they are known.
l Who bought in which month, each once. | The first month of each person. | A comparison gives 1 or 0, so SUM counts. | From the buyers per month. | With their first month. | One heap per month. | In order.
o Counting orders instead of people. Someone with three orders in the first month then counts as new three times.

=== l-moving
i Single orders jump up and down. A moving mean shows the direction.
e A small window slides over the rows. It always holds this order and the two before it.
l Day and amount. | The mean of up to three rows. | From the orders. | Only Ravi. | In order of time.
o Leaving out ROWS. Then the mean goes over all orders up to now.

=== l-pct-city
i “Four people” says little. “A third of all” everybody understands.
e The number of the heap divided by the number of all. All come from a small query of their own.
l City, number, share. | From the customers. | One heap per city. | The largest first.
o 100 * COUNT(*) / 12. Next month there are 13 customers, and the number is wrong without anybody noticing.

=== l-stringagg
i For the notice board: “Austin: Ana, Leo, Lucia, Mei”.
e COUNT makes a number out of a heap, group_concat makes a line out of it.
l City and the glued names. | From the customers, sorted beforehand. | One heap per city. | By city.
o name || ', '. This hangs a comma on every single name, but nothing is joined.

=== l-clean
i Name tags in capitals, and below them the short name.
e First find out where the @ stands, then cut one sign before it.
l Large name, and address up to the @. | From the customers. | Only with an address. | By name.
o email <> NULL. This is never true. It must read IS NOT NULL.

=== l-dup-login
i Doubled rows are often a mistake in the recording. Find them before you count.
e The same customer and the same day belong on one heap. Heaps with more than one card are the doubles.
l Who, when, how often. | From the logins. | One heap per person and day. | Only doubled ones. | In order.
o Grouping only by customer. Then you count all days together.

=== l-active-week
i “Daily active users”: how many different people were here on a day?
e People, not visits. DISTINCT makes sure that someone who comes twice counts once.
l Day and different people. | From the logins. | One heap per day. | At least three. | In order.
o COUNT(*). On 2 May Ana came twice and would count as two people.

=== l-avg-gap
i When should the friendly reminder come? A little after the time in which this person usually buys again.
e For each order: days since the last one. Then the mean per person.
l A note: | the customer | and the days since the order before. | From the orders. | Person and mean. | From the note. | Without the first ones. | One heap per person. | Those who buy most often first.
o Forgetting PARTITION BY. Then the first order of Ravi is compared with the last one of Ana.

=== l-both-ways
i Three green labels for the cheapest things, three red ones for the dearest.
e Count once from below and once from above. Whoever is among the first three gets the label.
l Name and price. | Among the first three from below? | Among the first three from above? Otherwise normal. | From the products. | The cheapest first.
o Fixed limits such as “below 10”. When the prices change, suddenly five things are cheap.

=== l-running-users
i Customer number 1, number 2, number 3 ... You draw the growth of the shop.
e The window holds everybody up to this day. Counting them gives the number at this moment.
l Day, name, and all up to here. | From the customers. | In order of time.
o COUNT(*) without OVER. This makes one row with 12.

=== l-ddl-check
i Good analysts check first: does the sum of the lines fit the amount of the order?
e Work out each receipt yourself and lay it beside the stored amount. If “wrong” is 0, you can trust the table.
l How many orders, and how many do not fit. | From a small table: | order, stored amount, own sum. | From the orders | with the lines | and the prices. | One heap per order.
o Not checking at all. Then somebody else finds the mistake, in the meeting.
`);
