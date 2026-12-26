/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== l-tech | sql | 1 | sql-filter | What does the tech shelf cost?
Show name and price of all products of the category Tech, the dearest first.
--- hints
WHERE picks rows.
Texts stand in single quotes.
DESC turns the order round.
--- sol
SELECT name, price
FROM products
WHERE category = 'Tech'
ORDER BY price DESC;

=== l-over | sql | 1 | sql-filter | Orders of 80 or more
Show order_id and amount of all paid orders with an amount of 80 or more, the largest first, equal ones by order_id.
--- hints
Two conditions with AND.
“80 or more” is >=.
Two sort rules with a comma.
--- sol
SELECT order_id, amount
FROM orders
WHERE status = 'paid' AND amount >= 80
ORDER BY amount DESC, order_id;

=== l-top5 | sql | 1 | s-order | The five newest orders
Show order_id and order_date of the five newest orders, the newest first.
--- hints
Sort by date.
The newest first needs DESC.
LIMIT cuts off.
--- sol
SELECT order_id, order_date
FROM orders
ORDER BY order_date DESC
LIMIT 5;

=== l-between | sql | 1 | sx-between | The second quarter
Show order_id, order_date and amount of all orders from April to June 2026, by date, then order_id.
--- hints
From '2026-04-01' on.
Up to but not including '2026-07-01'.
>= and < are safer than BETWEEN.
--- sol
SELECT order_id, order_date, amount
FROM orders
WHERE order_date >= '2026-04-01' AND order_date < '2026-07-01'
ORDER BY order_date, order_id;

=== l-org | sql | 1 | s-like | People with an address at site.org
Show name and email of all customers whose email ends with site.org, by name.
--- hints
LIKE compares with a pattern.
% stands for anything.
'%site.org' means: ends with it.
--- sol
SELECT name, email
FROM customers
WHERE email LIKE '%site.org'
ORDER BY name;

=== l-unknown | sql | 1 | s-coalesce | No address on file
Show name and email of all customers by name. Where no email is known, show the text 'unknown'.
--- hints
NULL means: we do not know.
COALESCE takes the first known one.
Give the new column the name email.
--- sol
SELECT name, COALESCE(email, 'unknown') AS email
FROM customers
ORDER BY name;

=== l-discount | sql | 1 | s-math | Prices with 20 percent off
Show name and the price with 20 percent off as sale, rounded to 2 digits, the cheapest first, then by name.
--- hints
20 percent off means times 0.8.
ROUND(x, 2).
You may sort by the new name.
--- sol
SELECT name, ROUND(price * 0.8, 2) AS sale
FROM products
ORDER BY sale, name;

=== l-ages | sql | 1 | sql-basics | The youngest, the oldest, the mean
Show one row with the smallest age as youngest, the largest as oldest and the mean age rounded to 1 digit as mean_age.
--- hints
Three functions in one SELECT.
MIN, MAX, AVG.
Without GROUP BY everything is one group.
--- sol
SELECT MIN(age) AS youngest, MAX(age) AS oldest, ROUND(AVG(age), 1) AS mean_age
FROM customers;

=== l-perday | sql | 1 | sql-group | How many sign-ups per month?
Show the month (as 2026-01) as month and the number of customers who signed up as people, by month.
--- hints
substr(signup_date, 1, 7) cuts out year and month.
Group by it.
COUNT(*) counts rows.
--- sol
SELECT substr(signup_date, 1, 7) AS month, COUNT(*) AS people
FROM customers
GROUP BY month
ORDER BY month;

=== l-mean-cat | sql | 1 | sql-group | How many products per shelf, and how dear?
Show category, the number of products as n and the dearest price as top, sorted by category.
--- hints
One group for each category.
COUNT(*) and MAX(price).
Two functions may stand side by side.
--- sol
SELECT category, COUNT(*) AS n, MAX(price) AS top
FROM products
GROUP BY category
ORDER BY category;

=== l-big-cities | sql | 2 | s-havingplus | Cities with an older crowd
Show city and mean age (rounded to 1 digit, as mean_age) of all cities in which the mean age is above 35, by city.
--- hints
First group, then choose groups.
WHERE cannot see a mean yet.
HAVING comes after GROUP BY.
--- sol
SELECT city, ROUND(AVG(age), 1) AS mean_age
FROM customers
GROUP BY city
HAVING AVG(age) > 35
ORDER BY city;

=== l-nospace | sql | 2 | s-count | How many know their email?
Show one row: all customers as people, those with an email as with_email, and the share in percent rounded to 0 digits as pct.
--- hints
COUNT(*) counts rows, COUNT(email) only known values.
100.0 * a / b avoids whole-number division.
ROUND(x) without a second number.
--- sol
SELECT COUNT(*) AS people, COUNT(email) AS with_email, ROUND(100.0 * COUNT(email) / COUNT(*)) AS pct
FROM customers;

=== l-orders-name | sql | 1 | sql-joins | Who placed the order?
Show order_id, name and amount of all orders in May 2026, by order_id.
--- hints
The name is in customers.
Both tables have customer_id.
May: order_date LIKE '2026-05%'.
--- sol
SELECT o.order_id, c.name, o.amount
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.order_date LIKE '2026-05%'
ORDER BY o.order_id;

=== l-items | sql | 2 | s-multijoin | What was in basket 107?
Show product name, quantity and line total (quantity times price) as total for order 107, by name.
--- hints
order_items knows product_id and quantity.
products knows name and price.
WHERE order_id = 107.
--- sol
SELECT p.name, i.quantity, i.quantity * p.price AS total
FROM order_items i
JOIN products p ON p.product_id = i.product_id
WHERE i.order_id = 107
ORDER BY p.name;

=== l-city-money | sql | 2 | s-joincount | Paid money per city
Show city and the sum of paid orders as total for each city, the largest first.
--- hints
The city is in customers, the money in orders.
Join, filter, group.
Only status 'paid'.
--- sol
SELECT c.city, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
WHERE o.status = 'paid'
GROUP BY c.city
ORDER BY total DESC;

=== l-zero-too | sql | 2 | s-leftfilter | Everybody, even with zero orders
Show the name of every customer and the number of their paid orders as n, also 0. Sort by n downwards, then name.
--- hints
LEFT JOIN keeps all customers.
The condition on the status belongs into ON, not into WHERE.
COUNT(o.order_id) counts 0 for nobody.
--- sol
SELECT c.name, COUNT(o.order_id) AS n
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status = 'paid'
GROUP BY c.customer_id
ORDER BY n DESC, c.name;

=== l-never-returned | sql | 2 | sql-exists | Customers who never sent anything back
Show the names of all customers who have ordered but have no refund, by name.
--- hints
EXISTS: is there an order?
NOT EXISTS: is there no refund?
Both ask about the same customer.
--- sol
SELECT c.name
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)
  AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'refund')
ORDER BY c.name;

=== l-same-city | sql | 2 | sql-selfjoin | Pairs from the same city
Show all pairs of customers from the same city as a and b (the smaller customer_id is a), with the city. Sort by city, a, b.
--- hints
Use the table twice with two short names.
Same city in ON.
a.customer_id < b.customer_id avoids doubles.
--- sol
SELECT x.name AS a, y.name AS b, x.city
FROM customers x
JOIN customers y ON y.city = x.city AND x.customer_id < y.customer_id
ORDER BY x.city, a, b;

=== l-sub-max | sql | 2 | sql-subquery | The largest paid order, with name
Show name, order_id and amount of the largest paid order. If several are equal, all of them, by order_id.
--- hints
First: what is the largest paid amount?
A query in brackets gives one number.
Compare with it.
--- sol
SELECT c.name, o.order_id, o.amount
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
  AND o.amount = (SELECT MAX(amount) FROM orders WHERE status = 'paid')
ORDER BY o.order_id;

=== l-case-size | sql | 2 | s-casebands | Small, middle, large
Show the size of paid orders as size: 'small' below 30, 'middle' below 80, otherwise 'large'. With the number as n and the sum as total. Sort by total downwards.
--- hints
CASE WHEN ... THEN ... ELSE ... END.
The first condition that fits wins.
Group by the new name.
--- sol
SELECT CASE WHEN amount < 30 THEN 'small' WHEN amount < 80 THEN 'middle' ELSE 'large' END AS size,
       COUNT(*) AS n, SUM(amount) AS total
FROM orders
WHERE status = 'paid'
GROUP BY size
ORDER BY total DESC;

=== l-cond-sum | sql | 2 | sx-pivotcase | Paid and returned side by side
Show for each month (as month, like 2026-01) the sum of paid as paid and of refunds as back, by month. 0 if there is none.
--- hints
One row per month.
SUM(CASE WHEN ... THEN amount ELSE 0 END).
Two such sums side by side.
--- sol
SELECT substr(order_date, 1, 7) AS month,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
       SUM(CASE WHEN status = 'refund' THEN amount ELSE 0 END) AS back
FROM orders
GROUP BY month
ORDER BY month;

=== l-first-order | sql | 2 | s-firstlast | How quickly do they buy?
Show name, signup_date and the date of the first order as first_order, only customers with orders, by first_order, then name.
--- hints
The earliest date is MIN(order_date).
One group for each customer.
JOIN leaves out those without orders.
--- sol
SELECT c.name, c.signup_date, MIN(o.order_date) AS first_order
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id
ORDER BY first_order, c.name;

=== l-days | sql | 2 | sql-dates | Days until the first order
Show name and the days from sign-up to the first order as days, the slowest first, then name.
--- hints
julianday turns a date into a number of days.
Take one from the other.
CAST(... AS INTEGER) makes it whole.
--- sol
SELECT c.name, CAST(julianday(MIN(o.order_date)) - julianday(c.signup_date) AS INTEGER) AS days
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id
ORDER BY days DESC, c.name;

=== l-weekday | sql | 2 | sx-dateparts | On which weekday do people log in?
Show the weekday number as day (0 is Sunday) and the number of logins as n, by day.
--- hints
strftime('%w', date) gives 0 to 6.
Group by it.
COUNT(*).
--- sol
SELECT strftime('%w', login_date) AS day, COUNT(*) AS n
FROM logins
GROUP BY day
ORDER BY day;

=== l-union | sql | 2 | sql-sets | One address book
Show one list with the names of all customers and all employees as name, with 'customer' or 'employee' as who. Sort by name, who.
--- hints
Two queries with the same number of columns.
UNION ALL puts them under each other.
ORDER BY only once, at the end.
--- sol
SELECT name, 'customer' AS who FROM customers
UNION ALL
SELECT name, 'employee' FROM employees
ORDER BY name, who;

=== l-both-months | sql | 2 | sql-sets | Bought in March and in April
Show the names of customers with a paid order in March and one in April 2026, by name.
--- hints
INTERSECT keeps what is in both.
One query for March, one for April.
Use customer_id first, names in the end.
--- sol
SELECT name
FROM customers
WHERE customer_id IN (
  SELECT customer_id FROM orders WHERE status = 'paid' AND order_date LIKE '2026-03%'
  INTERSECT
  SELECT customer_id FROM orders WHERE status = 'paid' AND order_date LIKE '2026-04%')
ORDER BY name;

=== l-cte | sql | 2 | s-cte | Above the mean of their city
With a WITH part: show name, city, age of customers who are older than the mean of all customers of their city. By city, name.
--- hints
First a small table: mean age per city.
Give it a name with WITH.
Join it and compare.
--- sol
WITH mean AS (
  SELECT city, AVG(age) AS a FROM customers GROUP BY city)
SELECT c.name, c.city, c.age
FROM customers c
JOIN mean m ON m.city = c.city
WHERE c.age > m.a
ORDER BY c.city, c.name;

=== l-rank-price | sql | 3 | sql-rank | A ranking list inside each shelf
Show category, name, price and the place inside the category as place (dearest is 1, equal prices share a place, no gap after it). Sort by category, place, name.
--- hints
DENSE_RANK() has no gaps.
OVER (PARTITION BY ... ORDER BY ...).
No GROUP BY: all rows stay.
--- sol
SELECT category, name, price,
       DENSE_RANK() OVER (PARTITION BY category ORDER BY price DESC) AS place
FROM products
ORDER BY category, place, name;

=== l-running | sql | 3 | sql-frames | Money in the till, day by day
For all paid orders of June 2026: order_date, amount and the running sum as till. By order_date, order_id.
--- hints
SUM(amount) OVER (ORDER BY ...).
Order by date and order_id, so that days with two orders are clear.
Filter with WHERE.
--- sol
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date, order_id) AS till
FROM orders
WHERE status = 'paid' AND order_date LIKE '2026-06%'
ORDER BY order_date, order_id;

=== l-lag | sql | 3 | sql-lag | Bigger or smaller than the last time?
For Ana (customer 1), all orders: order_date, amount and the difference to her order before as change (NULL for the first). By order_date.
--- hints
LAG(amount) fetches the value of the row before.
ORDER BY in the window says what “before” means.
Subtract.
--- sol
SELECT order_date, amount,
       amount - LAG(amount) OVER (ORDER BY order_date) AS change
FROM orders
WHERE customer_id = 1
ORDER BY order_date;

=== l-share | sql | 3 | s-sharewin | What part of the shelf?
Show category, name and the share of the price in the sum of all prices of this category, in percent with 1 digit, as pct. Sort by category, pct downwards.
--- hints
SUM(price) OVER (PARTITION BY category).
100.0 * price / that sum.
ROUND(..., 1).
--- sol
SELECT category, name,
       ROUND(100.0 * price / SUM(price) OVER (PARTITION BY category), 1) AS pct
FROM products
ORDER BY category, pct DESC;

=== l-latest-status | sql | 3 | sx-latest | The last thing we know
Show for each customer with events: customer_id, the last event as event and its date as day. If two are on the same day, purchase beats cart beats visit. By customer_id.
--- hints
ROW_NUMBER gives numbers 1, 2, 3 inside each customer.
Sort by date downwards, then by a CASE for the rank.
Keep number 1.
--- sol
WITH e AS (
  SELECT customer_id, event, event_date,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY event_date DESC,
           CASE event WHEN 'purchase' THEN 1 WHEN 'cart' THEN 2 ELSE 3 END) AS k
  FROM events)
SELECT customer_id, event, event_date AS day
FROM e
WHERE k = 1
ORDER BY customer_id;

=== l-funnel2 | sql | 2 | sx-countif | From looking to buying
Show one row: how many different customers visited as visits, put something in the cart as carts and bought as buys.
--- hints
COUNT(DISTINCT ...) counts people, not events.
A CASE without ELSE gives NULL.
NULL is not counted.
--- sol
SELECT COUNT(DISTINCT CASE WHEN event = 'visit' THEN customer_id END) AS visits,
       COUNT(DISTINCT CASE WHEN event = 'cart' THEN customer_id END) AS carts,
       COUNT(DISTINCT CASE WHEN event = 'purchase' THEN customer_id END) AS buys
FROM events;

=== l-median-price | sql | 3 | sql-median | The price in the middle
Show the median of all product prices as median.
--- hints
Number the rows by price.
With an even number take the two in the middle.
AVG of these.
--- sol
WITH p AS (
  SELECT price, ROW_NUMBER() OVER (ORDER BY price) AS k, COUNT(*) OVER () AS n
  FROM products)
SELECT AVG(price) AS median
FROM p
WHERE k IN ((n + 1) / 2, (n + 2) / 2);

=== l-gaps | sql | 3 | sql-gaps | Which order numbers are missing?
Order numbers of paid orders are not complete, because refunds are missing. Show every paid order_id after which the next number is not paid, as last_before. Leave out the very last one. Sort by it.
--- hints
LEAD(order_id) looks at the next row.
A gap: the next one is not just 1 larger.
The last row has no next one.
--- sol
WITH p AS (
  SELECT order_id, LEAD(order_id) OVER (ORDER BY order_id) AS nxt
  FROM orders
  WHERE status = 'paid')
SELECT order_id AS last_before
FROM p
WHERE nxt > order_id + 1
ORDER BY last_before;

=== l-streak | sql | 3 | sql-gaps | The longest run of logins
Show for each customer the longest number of days in a row with a login, as days. Several logins on one day count once. Sort by days downwards, then customer_id.
--- hints
Take every day once.
Day minus row number is the same inside a run.
Count per run, then the largest per customer.
--- sol
WITH d AS (SELECT DISTINCT customer_id, login_date FROM logins),
g AS (
  SELECT customer_id, julianday(login_date) - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY login_date) AS run
  FROM d),
r AS (SELECT customer_id, COUNT(*) AS n FROM g GROUP BY customer_id, run)
SELECT customer_id, MAX(n) AS days
FROM r
GROUP BY customer_id
ORDER BY days DESC, customer_id;

=== l-recursive | sql | 3 | sql-recursive | All days of a week
Make a table with the days from 2026-06-01 to 2026-06-07 as day and the number of orders on this day as n (also 0). By day.
--- hints
WITH RECURSIVE begins with one row and adds the next.
date(day, '+1 day').
LEFT JOIN with the orders.
--- sol
WITH RECURSIVE d(day) AS (
  SELECT '2026-06-01'
  UNION ALL
  SELECT date(day, '+1 day') FROM d WHERE day < '2026-06-07')
SELECT d.day, COUNT(o.order_id) AS n
FROM d
LEFT JOIN orders o ON o.order_date = d.day
GROUP BY d.day
ORDER BY d.day;

=== l-boss | sql | 2 | s-self-hier | Who earns more than their boss's half?
Show name, salary and the name of the boss as boss for all employees whose salary is more than 80 percent of the boss's salary. Sort by name.
--- hints
The table employees twice: worker and boss.
b.emp_id = w.manager_id.
w.salary > 0.8 * b.salary.
--- sol
SELECT w.name, w.salary, b.name AS boss
FROM employees w
JOIN employees b ON b.emp_id = w.manager_id
WHERE w.salary > 0.8 * b.salary
ORDER BY w.name;

=== l-dept | sql | 2 | sql-group | Gap between top and bottom
Show department, the number of people as n and the difference between the highest and the lowest salary as gap, only for departments with at least 2 people. Largest gap first.
--- hints
MAX minus MIN.
HAVING COUNT(*) >= 2.
You may calculate with functions.
--- sol
SELECT department, COUNT(*) AS n, MAX(salary) - MIN(salary) AS gap
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2
ORDER BY gap DESC;

=== l-basket-size | sql | 2 | s-avgtrap | How many things are in a basket?
Show the mean number of things (sum of quantity) per order with 2 digits as things.
--- hints
First one row per order.
Then the mean over these rows.
A query inside FROM needs a name.
--- sol
SELECT ROUND(AVG(n), 2) AS things
FROM (SELECT order_id, SUM(quantity) AS n FROM order_items GROUP BY order_id) b;

=== l-pairs-order | sql | 2 | s-multijoin | Orders with two different shelves
Show the order_id of all orders with products from at least two categories, by order_id.
--- hints
Join order_items and products.
Per order: COUNT(DISTINCT category).
HAVING >= 2.
--- sol
SELECT i.order_id
FROM order_items i
JOIN products p ON p.product_id = i.product_id
GROUP BY i.order_id
HAVING COUNT(DISTINCT p.category) >= 2
ORDER BY i.order_id;

=== l-never-sold | sql | 2 | s-anti | On the shelf, but not in 2026-06
Show the names of all products that were not in any order of June 2026, by name.
--- hints
Find the sold ones first.
NOT IN (list).
The list: products in orders of June.
--- sol
SELECT name
FROM products
WHERE product_id NOT IN (
  SELECT i.product_id
  FROM order_items i
  JOIN orders o ON o.order_id = i.order_id
  WHERE o.order_date LIKE '2026-06%')
ORDER BY name;

=== l-top-per | sql | 3 | sql-topn | The favourite of each city
Show city, product name and quantity sold as n: the best-selling product for each city, counting paid orders. With a tie the name that comes first in the alphabet. By city.
--- hints
Sum per city and product first.
Then ROW_NUMBER per city.
Keep number 1.
--- sol
WITH s AS (
  SELECT c.city, p.name, SUM(i.quantity) AS n
  FROM orders o
  JOIN customers c ON c.customer_id = o.customer_id
  JOIN order_items i ON i.order_id = o.order_id
  JOIN products p ON p.product_id = i.product_id
  WHERE o.status = 'paid'
  GROUP BY c.city, p.name),
r AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY city ORDER BY n DESC, name) AS k FROM s)
SELECT city, name, n
FROM r
WHERE k = 1
ORDER BY city;

=== l-new-old | sql | 3 | sql-cohort | New or known?
Show for each month (as month) of paid orders how many customers bought for the first time as new and how many had bought before as known. By month.
--- hints
For each customer: the month of the first paid order.
Compare it with the month of the order.
Count people, not orders.
--- sol
WITH p AS (SELECT DISTINCT customer_id, substr(order_date, 1, 7) AS month FROM orders WHERE status = 'paid'),
f AS (SELECT customer_id, MIN(month) AS first FROM p GROUP BY customer_id)
SELECT p.month, SUM(p.month = f.first) AS new, SUM(p.month > f.first) AS known
FROM p
JOIN f ON f.customer_id = p.customer_id
GROUP BY p.month
ORDER BY p.month;

=== l-moving | sql | 3 | sql-frames | The mean of the last three orders
For Ravi (customer 2), all orders: order_date, amount and the mean of this and the two orders before, with 1 digit, as mean3. By order_date.
--- hints
AVG(amount) OVER (... ROWS ...).
ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.
At the beginning there are fewer than three.
--- sol
SELECT order_date, amount,
       ROUND(AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS mean3
FROM orders
WHERE customer_id = 2
ORDER BY order_date;

=== l-pct-city | sql | 2 | sx-percenttotal | Where do our customers live?
Show city, the number of customers as n and the share of all in percent (0 digits) as pct. Sort by n downwards, then city.
--- hints
COUNT(*) per city.
All: (SELECT COUNT(*) FROM customers).
100.0 to avoid whole-number division.
--- sol
SELECT city, COUNT(*) AS n, ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM customers)) AS pct
FROM customers
GROUP BY city
ORDER BY n DESC, city;

=== l-stringagg | sql | 2 | s-string-agg | One line per city
Show city and all names in it, separated by a comma and a space, in alphabetical order, as people. By city.
--- hints
group_concat glues texts of a group.
Its second input is what stands in between.
Sort in a small query first.
--- sol
SELECT city, group_concat(name, ', ') AS people
FROM (SELECT city, name FROM customers ORDER BY city, name) c
GROUP BY city
ORDER BY city;

=== l-clean | sql | 2 | s-textclean | Capital letters and the part before the @
Show the name in capital letters as big and the part of the email before the @ as short, only for customers with an email. By name.
--- hints
UPPER(name).
instr(email, '@') gives the place.
substr(email, 1, place - 1).
--- sol
SELECT UPPER(name) AS big, substr(email, 1, instr(email, '@') - 1) AS short
FROM customers
WHERE email IS NOT NULL
ORDER BY name;

=== l-dup-login | sql | 2 | s-dedupe | Who logged in twice on one day?
Show customer_id, login_date and the number as n for every day on which somebody logged in more than once. By customer_id, login_date.
--- hints
Group by customer and day.
A heap with more than one row.
HAVING COUNT(*) > 1.
--- sol
SELECT customer_id, login_date, COUNT(*) AS n
FROM logins
GROUP BY customer_id, login_date
HAVING COUNT(*) > 1
ORDER BY customer_id, login_date;

=== l-active-week | sql | 2 | s-datebucket | Active people per day
Show login_date as day and the number of different customers as people, only days with at least 3 people. By day.
--- hints
COUNT(DISTINCT customer_id).
One heap per day.
HAVING >= 3.
--- sol
SELECT login_date AS day, COUNT(DISTINCT customer_id) AS people
FROM logins
GROUP BY login_date
HAVING COUNT(DISTINCT customer_id) >= 3
ORDER BY day;

=== l-avg-gap | sql | 3 | sql-lag | How long between two orders?
Show for each customer with at least 2 orders the mean number of days between orders with 1 digit as days. The most frequent buyers first, then customer_id.
--- hints
LAG gets the date before.
julianday makes days of it.
AVG leaves out the NULL of the first.
--- sol
WITH g AS (
  SELECT customer_id,
         julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS d
  FROM orders)
SELECT customer_id, ROUND(AVG(d), 1) AS days
FROM g
WHERE d IS NOT NULL
GROUP BY customer_id
ORDER BY days, customer_id;

=== l-both-ways | sql | 2 | sql-case | Not too many, not too few
Show name, price and a label as tag: 'cheap' for the three cheapest, 'dear' for the three dearest, otherwise 'normal'. By price, name.
--- hints
Number them once upwards and once downwards.
ROW_NUMBER() OVER (ORDER BY price, name).
CASE compares both numbers with 3.
--- sol
SELECT name, price,
       CASE WHEN ROW_NUMBER() OVER (ORDER BY price, name) <= 3 THEN 'cheap'
            WHEN ROW_NUMBER() OVER (ORDER BY price DESC, name) <= 3 THEN 'dear' ELSE 'normal' END AS tag
FROM products
ORDER BY price, name;

=== l-running-users | sql | 3 | sql-window | The number of customers grows
Show signup_date, name and how many customers there were at that moment as total. By signup_date.
--- hints
Everybody who signed up is one more.
COUNT(*) OVER (ORDER BY signup_date).
No GROUP BY.
--- sol
SELECT signup_date, name, COUNT(*) OVER (ORDER BY signup_date) AS total
FROM customers
ORDER BY signup_date;

=== l-ddl-check | sql | 2 | s-setsales | Do the receipts add up?
Work out quantity times price for every order. Show one row: the number of orders as checked, and how many of them do not fit the stored amount as wrong.
--- hints
First one row per order: stored amount and own sum.
Then count over this small table.
A comparison gives 1 or 0, so SUM can count.
--- sol
SELECT COUNT(*) AS checked, SUM(receipt <> amount) AS wrong
FROM (
  SELECT o.order_id, o.amount, SUM(i.quantity * p.price) AS receipt
  FROM orders o
  JOIN order_items i ON i.order_id = o.order_id
  JOIN products p ON p.product_id = i.product_id
  GROUP BY o.order_id) r;
`);
