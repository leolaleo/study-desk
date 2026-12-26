/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== w-oldest | sql | 1 | sql-start | The oldest customer
Show the name and age of the oldest customer.
--- hints
Sort by age.
The largest first needs DESC.
Keep one row.
--- sol
SELECT name, age
FROM customers
ORDER BY age DESC
LIMIT 1;

=== w-half | sql | 1 | sql-start | Half price
Show each product name, the old price, and the price with 50 percent off as sale. Sort by the new price, then by name.
--- hints
You can calculate inside SELECT.
Half of it is price / 2 or price * 0.5.
Give the new column a name with AS.
--- sol
SELECT name, price, price * 0.5 AS sale
FROM products
ORDER BY sale, name;

=== w-short | sql | 1 | sql-strings | Short names
Show all customer names with at most 4 letters and their length as letters. The longest first, then by name.
--- hints
LENGTH counts the letters of a text.
You can use it in WHERE as well.
Two sort rules, with a comma between them.
--- sol
SELECT name, LENGTH(name) AS letters
FROM customers
WHERE LENGTH(name) <= 4
ORDER BY letters DESC, name;

=== w-feb | sql | 1 | sql-dates | Sign-ups in February
How many customers signed up in February 2026? Show one number as n.
--- hints
Dates are texts such as '2026-02-14'.
LIKE '2026-02-%' fits all days of the month.
COUNT(*) counts rows.
--- sol
SELECT COUNT(*) AS n
FROM customers
WHERE signup_date LIKE '2026-02-%';

=== w-status | sql | 1 | sql-group | Paid or sent back?
Show each status of the orders, the number of orders as n and the sum of the amounts as money. Sort by status.
--- hints
One pile for each status.
COUNT and SUM can stand next to each other.
Every column without a function belongs in GROUP BY.
--- sol
SELECT status, COUNT(*) AS n, SUM(amount) AS money
FROM orders
GROUP BY status
ORDER BY status;

=== w-busyday | sql | 2 | sql-group | Days with more than one visitor
From the table logins show each login_date with more than one login, and the number of logins as n. Sort by date.
--- hints
One pile for each date.
Ask the finished piles, not the rows.
That is HAVING.
--- sol
SELECT login_date, COUNT(*) AS n
FROM logins
GROUP BY login_date
HAVING COUNT(*) > 1
ORDER BY login_date;

=== w-visitors | sql | 1 | sql-basics | People, not visits
In the logins table show the number of logins as visits and the number of different customers as people.
--- hints
COUNT(*) counts all rows.
COUNT(DISTINCT ...) counts each value once.
Both can stand in the same SELECT.
--- sol
SELECT COUNT(*) AS visits, COUNT(DISTINCT customer_id) AS people
FROM logins;

=== w-topspender | sql | 2 | sql-joins | The best customers
Show the names of the three customers with the largest total of paid orders, with the total as money. The largest first.
--- hints
The name is in customers, the money is in orders.
Only paid orders count.
Group by customer, sort, keep three.
--- sol
SELECT c.name, SUM(o.amount) AS money
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
WHERE o.status = 'paid'
GROUP BY c.customer_id, c.name
ORDER BY money DESC
LIMIT 3;

=== w-nobody | sql | 2 | sql-exists | Products nobody wanted in June
Show the names of all products that were not in any order in June 2026, sorted by name.
--- hints
First find the products that were ordered in June.
Then take all products except these.
NOT IN or NOT EXISTS.
--- sol
SELECT name
FROM products
WHERE product_id NOT IN (
  SELECT i.product_id
  FROM order_items i
  JOIN orders o ON o.order_id = i.order_id
  WHERE o.order_date LIKE '2026-06-%'
)
ORDER BY name;

=== w-change | sql | 2 | sql-lag | Better than the month before?
For paid orders show month (such as '2026-01'), money, and the difference to the month before as diff. The first month has NULL. Sort by month.
--- hints
First add up for each month in a helper table.
LAG brings the value of the month before.
Take one from the other.
--- sol
WITH m AS (
  SELECT substr(order_date, 1, 7) AS month, SUM(amount) AS money
  FROM orders
  WHERE status = 'paid'
  GROUP BY month
)
SELECT month, money, money - LAG(money) OVER (ORDER BY month) AS diff
FROM m
ORDER BY month;

=== w-second | sql | 2 | sql-rank | The second order
Show the names of all customers who have at least two orders, and the date of the second one as day. Sort by day, then by name.
--- hints
Number the orders of each customer by date.
Keep number 2.
The name comes from customers.
--- sol
WITH r AS (
  SELECT customer_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS n
  FROM orders
)
SELECT c.name, r.order_date AS day
FROM r
JOIN customers c ON c.customer_id = r.customer_id
WHERE r.n = 2
ORDER BY day, c.name;

=== w-refunds | sql | 2 | sql-percent | Which products come back?
Show product name, pieces sold in all orders as sold, and pieces in refunded orders as back. Only products that came back at least once. The most first, then by name.
--- hints
The status is in orders, the pieces in order_items.
Add up with CASE for only the refunded ones.
Filter the finished piles.
--- sol
SELECT p.name, SUM(i.quantity) AS sold, SUM(CASE WHEN o.status = 'refund' THEN i.quantity ELSE 0 END) AS back
FROM order_items i
JOIN orders o ON o.order_id = i.order_id
JOIN products p ON p.product_id = i.product_id
GROUP BY p.product_id, p.name
HAVING back > 0
ORDER BY back DESC, p.name;

=== w-agegroup | sql | 2 | sql-case | Money by age
Show 'young' (under 35) or 'older' as grp, the number of customers with paid orders as people, and their average total as avg_money, rounded to 1 place. Sort by grp.
--- hints
First the total for each customer in a helper table.
Then the group with CASE.
COUNT and AVG over the helper table.
--- sol
WITH t AS (
  SELECT c.customer_id, c.age, SUM(o.amount) AS money
  FROM customers c
  JOIN orders o ON o.customer_id = c.customer_id
  WHERE o.status = 'paid'
  GROUP BY c.customer_id, c.age
)
SELECT CASE WHEN age < 35 THEN 'young' ELSE 'older' END AS grp, COUNT(*) AS people, ROUND(AVG(money), 1) AS avg_money
FROM t
GROUP BY grp
ORDER BY grp;

=== w-emailkind | sql | 1 | sql-null | Three kinds of contact
Show each customer name and a column contact: 'site' if the email ends in site.org, 'mail' if there is another email, 'none' if it is missing. Sort by name.
--- hints
CASE stops at the first yes.
Ask for the missing ones first.
LIKE '%site.org' finds the ending.
--- sol
SELECT name, CASE WHEN email IS NULL THEN 'none' WHEN email LIKE '%site.org' THEN 'site' ELSE 'mail' END AS contact
FROM customers
ORDER BY name;

=== w-pricegap | sql | 2 | sql-window | How far to the next price?
Show name, price, and the difference to the next cheaper product as step. The cheapest has NULL. Sort by price.
--- hints
Line up the products by price.
The next cheaper one stands in the row before.
LAG(price) OVER (ORDER BY price).
--- sol
SELECT name, price, price - LAG(price) OVER (ORDER BY price) AS step
FROM products
ORDER BY price;

=== w-boss | sql | 2 | sql-selfjoin | Earns almost as much as the boss
Show the name, salary and the boss's salary as boss_salary for everyone who earns at least 80 percent of what the direct boss earns. Sort by name.
--- hints
The boss is in the same table.
Join employees with employees.
Compare e.salary with 0.8 * m.salary.
--- sol
SELECT e.name, e.salary, m.salary AS boss_salary
FROM employees e
JOIN employees m ON m.emp_id = e.manager_id
WHERE e.salary >= 0.8 * m.salary
ORDER BY e.name;

=== w-firstlogin | sql | 2 | sql-dates | How long did they stay?
For each customer in logins show customer_id, the first login as first, the last as last, and the days in between as days. Sort by days downwards, then by customer_id.
--- hints
MIN and MAX work with dates too.
julianday makes a number of a date.
Group by customer.
--- sol
SELECT customer_id, MIN(login_date) AS first, MAX(login_date) AS last, CAST(julianday(MAX(login_date)) - julianday(MIN(login_date)) AS INTEGER) AS days
FROM logins
GROUP BY customer_id
ORDER BY days DESC, customer_id;

=== w-cartleft | sql | 2 | sql-exists | Left in the basket
Show the customer_id of everyone who put something in the cart but never purchased (table events). Sort by customer_id.
--- hints
Everybody with 'cart' minus everybody with 'purchase'.
EXCEPT takes the second list away from the first.
Or use NOT EXISTS.
--- sol
SELECT customer_id
FROM events
WHERE event = 'cart'
EXCEPT
SELECT customer_id
FROM events
WHERE event = 'purchase'
ORDER BY customer_id;

=== w-mostloyal | sql | 3 | sql-gaps | The most faithful customers
Show the name and the number of different months with an order (as months) for all customers who ordered in at least five different months. Sort by name.
--- hints
The month is the first 7 signs of the date.
Count different months for each customer.
Filter the piles with HAVING.
--- sol
SELECT c.name, COUNT(DISTINCT substr(o.order_date, 1, 7)) AS months
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name
HAVING months >= 5
ORDER BY c.name;

=== w-between2 | sql | 1 | sql-filter | Not too young, not too old
Show name and age of customers from 25 to 40 (both included) who do not live in Austin. Sort by age.
--- hints
BETWEEN includes both ends.
"Not Austin" is <>.
Both must be true: AND.
--- sol
SELECT name, age
FROM customers
WHERE age BETWEEN 25 AND 40 AND city <> 'Austin'
ORDER BY age;

=== w-avgbasket | sql | 2 | sql-subquery | Baskets above the average
How many paid orders are larger than the average paid order? Show n and the average as avg_amount, rounded to 2 places.
--- hints
Work out the average in a helper table with one row.
Join it to all orders.
Or use a query in brackets twice.
--- sol
WITH a AS (
  SELECT AVG(amount) AS x
  FROM orders
  WHERE status = 'paid'
)
SELECT COUNT(*) AS n, ROUND(a.x, 2) AS avg_amount
FROM orders o
JOIN a ON o.amount > a.x
WHERE o.status = 'paid';

=== w-weekpart | sql | 2 | sql-dates | Shopping by third of the month
Show the part of the month as part ('1 to 10', '11 to 20', '21 to end') and the number of orders as n. Sort by part.
--- hints
The day is the last two signs of the date.
Turn it into a number with CAST.
CASE makes the three parts.
--- sol
SELECT CASE WHEN CAST(substr(order_date, 9, 2) AS INTEGER) <= 10 THEN '1 to 10' WHEN CAST(substr(order_date, 9, 2) AS INTEGER) <= 20 THEN '11 to 20' ELSE '21 to end' END AS part, COUNT(*) AS n
FROM orders
GROUP BY part
ORDER BY part;

=== w-samecity | sql | 2 | sql-selfjoin | Neighbours of the same age
Show pairs of customers from the same city whose ages differ by at most 5 years, as a and b (a comes first in the alphabet), and the city. Sort by a, then b.
--- hints
Join customers with customers.
Same city, and ABS(x.age - y.age) <= 5.
x.name < y.name keeps each pair once.
--- sol
SELECT x.name AS a, y.name AS b, x.city
FROM customers x
JOIN customers y ON x.city = y.city AND ABS(x.age - y.age) <= 5 AND x.name < y.name
ORDER BY a, b;

=== w-running | sql | 2 | sql-frames | On the way to 1,000
For all paid orders sorted by date (then order_id) show order_id, order_date and the money so far as total. Show only the rows until 1,000 is reached for the first time, with that row.
--- hints
A running total with SUM ... OVER.
Work it out in a helper table.
Keep a row if the total before it was still below 1,000.
--- sol
WITH t AS (
  SELECT order_id, order_date, amount, SUM(amount) OVER (ORDER BY order_date, order_id) AS total
  FROM orders
  WHERE status = 'paid'
)
SELECT order_id, order_date, total
FROM t
WHERE total - amount < 1000
ORDER BY order_date, order_id;

=== w-expensive | sql | 2 | sql-subquery | The most expensive of its kind
Show category, name and price of the most expensive product in each category. Sort by category.
--- hints
What is the highest price of my category?
A query in brackets can look at the outer row.
Keep the product if its price is equal to it.
--- sol
SELECT category, name, price
FROM products p
WHERE price = (SELECT MAX(x.price) FROM products x WHERE x.category = p.category)
ORDER BY category;

=== w-zero | sql | 2 | sql-joins | Cities without a refund
Show each city and the number of refunded orders as refunds, also cities with 0. The most first, then by city.
--- hints
Begin with customers, because all cities are there.
LEFT JOIN only the refunded orders.
Count a column of the orders.
--- sol
SELECT c.city, COUNT(o.order_id) AS refunds
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status = 'refund'
GROUP BY c.city
ORDER BY refunds DESC, c.city;

=== w-ranktie | sql | 3 | sql-rank | Three kinds of places
Show name, salary and three columns: rn (ROW_NUMBER), rk (RANK), dr (DENSE_RANK), all by salary downwards and for ROW_NUMBER then by name. Sort by rn.
--- hints
All three need OVER with an order.
Only ROW_NUMBER needs the name to decide a draw.
Look at the rows with 120000.
--- sol
SELECT name, salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC, name) AS rn,
  RANK() OVER (ORDER BY salary DESC) AS rk,
  DENSE_RANK() OVER (ORDER BY salary DESC) AS dr
FROM employees
ORDER BY rn;

=== w-nologin | sql | 1 | sql-joins | Signed up, never logged in
Show the names of all customers who have never logged in (table logins), sorted by name.
--- hints
Begin with all customers.
LEFT JOIN logins puts NULL where nothing fits.
Keep exactly these rows.
--- sol
SELECT c.name
FROM customers c
LEFT JOIN logins l ON l.customer_id = c.customer_id
WHERE l.customer_id IS NULL
ORDER BY c.name;

=== g-share-status | sql | 2 | sql-case | Share of each status
Show each status from orders, how many orders have it (n), and the share of all orders in percent, rounded to 1 digit (pct). The most frequent first, then by status.
--- hints
GROUP BY status gives the counts.
The total comes from a small query in brackets.
Multiply by 100.0, not by 100.
--- sol
SELECT status,
       COUNT(*) AS n,
       ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM orders), 1) AS pct
FROM orders
GROUP BY status
ORDER BY n DESC, status;

=== g-silent | sql | 2 | sql-joins | Ordered, but never logged in
Show the names of customers who have at least one order but no row in logins. Sort by name.
--- hints
EXISTS asks: is there at least one?
NOT EXISTS asks: is there none?
Both look at the same customer.
--- sol
SELECT c.name
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)
  AND NOT EXISTS (SELECT 1 FROM logins l WHERE l.customer_id = c.customer_id)
ORDER BY c.name;

=== g-weekgap | sql | 3 | sql-window | The longest pause
For each customer with at least two orders, show customer_id and the longest gap in days between two orders in a row (as gap). Longest gap first, then customer_id.
--- hints
LAG brings the date before into the same row.
julianday turns dates into days.
First the gaps in a WITH, then MAX for each customer.
--- sol
WITH g AS (
  SELECT customer_id,
         julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS days
  FROM orders
)
SELECT customer_id, MAX(days) AS gap
FROM g
WHERE days IS NOT NULL
GROUP BY customer_id
ORDER BY gap DESC, customer_id;

=== g-abovecat | sql | 2 | sql-subquery | Dearer than its family
Show name, category and price of all products that cost more than the average of their own category. Sort by category, then by price from high to low.
--- hints
The average must belong to the same category.
A query in brackets can look at the outer row.
Give the table two names: p and q.
--- sol
SELECT p.name, p.category, p.price
FROM products p
WHERE p.price > (SELECT AVG(q.price) FROM products q WHERE q.category = p.category)
ORDER BY p.category, p.price DESC;

=== g-firstbig | sql | 2 | sql-window | The first large order
For each customer, show the first order with an amount of at least 100: customer_id, order_date, amount. If two are on the same day, take the smaller order_id. Sort by customer_id.
--- hints
First keep only the large ones.
ROW_NUMBER counts them for each customer by date.
Then take number 1.
--- sol
WITH big AS (
  SELECT customer_id, order_date, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS nr
  FROM orders
  WHERE amount >= 100
)
SELECT customer_id, order_date, amount
FROM big
WHERE nr = 1
ORDER BY customer_id;

=== g-tworoles | sql | 1 | sql-group | Departments with a big team
Show each department with more than one employee, the number of people (n) and the highest salary (top). Sort by department.
--- hints
GROUP BY department.
Conditions about groups stand in HAVING.
MAX for the highest.
--- sol
SELECT department, COUNT(*) AS n, MAX(salary) AS top
FROM employees
GROUP BY department
HAVING COUNT(*) > 1
ORDER BY department;
`);
