/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== q-cheap | sql | 1 | sql-start | Cheap products
Show name and price of the products that cost less than 20, cheapest first.
--- hints
One table is enough.
WHERE price < 20
ORDER BY price
--- sol
SELECT name, price
FROM products
WHERE price < 20
ORDER BY price;

=== q-noemail | sql | 1 | sql-null | Who has no email?
Show the names of customers without an email address, in alphabetical order.
--- hints
A missing value is NULL.
= NULL never matches. There is a special test for it.
WHERE email IS NULL
--- sol
SELECT name
FROM customers
WHERE email IS NULL
ORDER BY name;

=== q-between | sql | 1 | sql-filter | Orders in spring
Show order_id, order_date and amount for paid orders from 2026-03-01 up to and including 2026-04-15, by date.
--- hints
Two conditions joined with AND.
Dates written as year-month-day can be compared as text.
order_date BETWEEN '2026-03-01' AND '2026-04-15' includes both ends.
--- sol
SELECT order_id, order_date, amount
FROM orders
WHERE status = 'paid' AND order_date BETWEEN '2026-03-01' AND '2026-04-15'
ORDER BY order_date;

=== q-catavg | sql | 1 | sql-basics | Average price by category
Show category, the number of products as n, and the average price as avg_price rounded to 2 places. Highest average first.
--- hints
One row per category means GROUP BY category.
COUNT(*) and AVG(price).
ROUND(AVG(price), 2)
--- sol
SELECT category, COUNT(*) AS n, ROUND(AVG(price), 2) AS avg_price
FROM products
GROUP BY category
ORDER BY avg_price DESC;

=== q-bands | sql | 1 | sql-case | Age bands
Show band and the number of customers as n. The bands are 'under 30', '30 to 49' and '50 and over'. Largest group first, then by band.
--- hints
CASE turns an age into a word.
WHEN age < 30 THEN 'under 30' WHEN age < 50 THEN '30 to 49' ELSE '50 and over' END
You can group by the new name: GROUP BY band.
--- sol
SELECT CASE WHEN age < 30 THEN 'under 30' WHEN age < 50 THEN '30 to 49' ELSE '50 and over' END AS band,
       COUNT(*) AS n
FROM customers
GROUP BY band
ORDER BY n DESC, band;

=== q-domain | sql | 2 | sql-strings | Email providers
Show the part of the email after the @ as domain and how many customers use it as n. Skip customers without an email. Most used first.
--- hints
instr(email, '@') finds the position of the sign.
substr(email, position + 1) gives the rest.
GROUP BY domain
--- sol
SELECT substr(email, instr(email, '@') + 1) AS domain, COUNT(*) AS n
FROM customers
WHERE email IS NOT NULL
GROUP BY domain
ORDER BY n DESC;

=== q-topproducts | sql | 1 | sql-joins | Best sellers
Show product name and total quantity sold as sold, for the three products sold most. Break ties by name.
--- hints
Quantities are in order_items, names in products.
Join on product_id, then group by product.
ORDER BY sold DESC, name LIMIT 3
--- sol
SELECT p.name, SUM(i.quantity) AS sold
FROM order_items i
JOIN products p ON p.product_id = i.product_id
GROUP BY p.product_id, p.name
ORDER BY sold DESC, p.name
LIMIT 3;

=== q-spent | sql | 2 | sql-joins | Everyone and what they spent
Show each customer's name and the total of their paid orders as spent. Customers without paid orders must show 0. Highest first, then by name.
--- hints
Which join keeps customers without orders?
If you put status = 'paid' in WHERE, those customers vanish. Put it in ON.
COALESCE(SUM(o.amount), 0)
--- sol
SELECT c.name, COALESCE(SUM(o.amount), 0) AS spent
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status = 'paid'
GROUP BY c.customer_id, c.name
ORDER BY spent DESC, c.name;

=== q-team | sql | 2 | sql-selfjoin | How big is each team?
Show each manager's name and how many people report to them directly as team. Largest first, then by name.
--- hints
Managers are employees too, so the table joins itself.
e.manager_id = m.emp_id
Group by the manager.
--- sol
SELECT m.name, COUNT(*) AS team
FROM employees e
JOIN employees m ON m.emp_id = e.manager_id
GROUP BY m.emp_id, m.name
ORDER BY team DESC, m.name;

=== q-pairs | sql | 2 | sql-selfjoin | Same pay
Show pairs of employees in the same department with the same salary, as one and two. Each pair should appear once, with the first name in the alphabet in one.
--- hints
Join employees to itself on department and salary.
Without another condition everyone pairs with themselves, and each pair shows twice.
AND a.name < b.name fixes both.
--- sol
SELECT a.name AS one, b.name AS two
FROM employees a
JOIN employees b ON a.department = b.department AND a.salary = b.salary AND a.name < b.name
ORDER BY one, two;

=== q-aboveavg | sql | 2 | sql-subquery | Above the average
Show order_id and amount of paid orders above the average paid order. Highest first, then by order_id.
--- hints
You need one number first: the average.
A subquery in brackets can stand where a number would.
Both the outer and the inner query need status = 'paid'.
--- sol
SELECT order_id, amount
FROM orders
WHERE status = 'paid' AND amount > (SELECT AVG(amount) FROM orders WHERE status = 'paid')
ORDER BY amount DESC, order_id;

=== q-deptavg | sql | 2 | sql-subquery | Paid more than their team
Show name, department and salary of employees who earn more than the average of their own department. Order by name.
--- hints
The average depends on the row you are looking at.
A subquery can use a column of the outer row: WHERE x.department = e.department.
A window function works as well: AVG(salary) OVER (PARTITION BY department).
--- sol
SELECT name, department, salary
FROM employees e
WHERE salary > (SELECT AVG(x.salary) FROM employees x WHERE x.department = e.department)
ORDER BY name;

=== q-both | sql | 2 | sql-sets | Bought both
Show the names of customers who have bought both 'Headphones' and 'Keyboard', in any orders, whatever the status. Order by name.
--- hints
One order row cannot be both products at once, so WHERE name = 'Headphones' AND name = 'Keyboard' finds nobody.
Get the customers for each product and keep those in both lists: INTERSECT.
Or group by customer and count distinct products: HAVING COUNT(DISTINCT p.name) = 2.
--- sol
SELECT c.name
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items i ON i.order_id = o.order_id
JOIN products p ON p.product_id = i.product_id
WHERE p.name IN ('Headphones', 'Keyboard')
GROUP BY c.customer_id, c.name
HAVING COUNT(DISTINCT p.name) = 2
ORDER BY c.name;

=== q-weekday | sql | 2 | sql-dates | Weekend orders
Show kind ('weekend' or 'weekday'), the number of orders as n, and their total amount as total. Order by kind. In this database strftime('%w', order_date) gives '0' for Sunday and '6' for Saturday.
--- hints
Turn the date into a day number first.
CASE WHEN strftime('%w', order_date) IN ('0', '6') THEN 'weekend' ELSE 'weekday' END
Group by that new column.
--- sol
SELECT CASE WHEN strftime('%w', order_date) IN ('0', '6') THEN 'weekend' ELSE 'weekday' END AS kind,
       COUNT(*) AS n, SUM(amount) AS total
FROM orders
GROUP BY kind
ORDER BY kind;

=== q-wait | sql | 2 | sql-dates | Days to the first order
Show name and the number of days from signing up to the first order as days, for customers who ordered. Shortest first, then by name. julianday(date) turns a date into a number of days.
--- hints
First find each customer's earliest order with MIN(order_date).
Subtract the two julianday values.
CAST(... AS INTEGER) gives a whole number.
--- sol
SELECT c.name, CAST(julianday(MIN(o.order_date)) - julianday(c.signup_date) AS INTEGER) AS days
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name, c.signup_date
ORDER BY days, c.name;

=== q-share | sql | 2 | sql-window | Share of revenue
For paid orders, show city, revenue, and pct as the city's share of all revenue in percent, rounded to 1 place. Largest first.
--- hints
Build one row per city first.
A window over everything gives the grand total: SUM(revenue) OVER ().
ROUND(100.0 * revenue / SUM(revenue) OVER (), 1)
--- sol
WITH c AS (
  SELECT c.city, SUM(o.amount) AS revenue
  FROM orders o JOIN customers c ON c.customer_id = o.customer_id
  WHERE o.status = 'paid'
  GROUP BY c.city
)
SELECT city, revenue, ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS pct
FROM c
ORDER BY revenue DESC;

=== q-first | sql | 2 | sql-topn | The first order of each customer
Show customer_id, order_id and amount of each customer's first order by date. Order by customer_id.
--- hints
Number each customer's orders by date.
ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date)
Do that in a CTE and keep number 1 outside.
--- sol
WITH r AS (
  SELECT customer_id, order_id, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS n
  FROM orders
)
SELECT customer_id, order_id, amount
FROM r
WHERE n = 1
ORDER BY customer_id;

=== q-gapdays | sql | 2 | sql-window | Days between orders
For each order show customer_id, order_date, and days since the same customer's previous order as gap (NULL for the first). Order by customer_id, order_date.
--- hints
LAG reads a value from the row before.
LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)
Subtract with julianday and cast to INTEGER.
--- sol
SELECT customer_id, order_date,
       CAST(julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS INTEGER) AS gap
FROM orders
ORDER BY customer_id, order_date;

=== q-moving | sql | 2 | sql-frames | Three month average
For paid orders show month, revenue, and the average of this and the two months before as avg3, rounded to 1 place. Order by month.
--- hints
One row per month first, with strftime('%Y-%m', order_date).
A frame says which rows count: ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.
ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1)
--- sol
WITH m AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders WHERE status = 'paid'
  GROUP BY month
)
SELECT month, revenue,
       ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS avg3
FROM m
ORDER BY month;

=== q-topcat | sql | 3 | sql-topn | Best product in each category
Show category, name and sold (total quantity) for the best selling product in each category. If there is a tie, show all of them. Order by category, name.
--- hints
Two steps: quantity per product, then a ranking inside each category.
Which ranking gives ties the same number?
RANK() OVER (PARTITION BY category ORDER BY sold DESC) = 1
--- sol
WITH s AS (
  SELECT p.category, p.name, SUM(i.quantity) AS sold
  FROM products p JOIN order_items i ON i.product_id = p.product_id
  GROUP BY p.product_id, p.category, p.name
), r AS (
  SELECT *, RANK() OVER (PARTITION BY category ORDER BY sold DESC) AS k FROM s
)
SELECT category, name, sold
FROM r
WHERE k = 1
ORDER BY category, name;

=== q-pivot | sql | 2 | sql-pivot | One column per quarter
Show city, and paid revenue in the first quarter as q1 (January to March) and the second as q2 (April to June). Cities with no revenue show 0. Order by city.
--- hints
Each new column is a sum with a condition inside.
SUM(CASE WHEN order_date < '2026-04-01' THEN amount ELSE 0 END)
Every city with orders should appear, so filter on paid inside or outside, but group by city.
--- sol
SELECT c.city,
       SUM(CASE WHEN o.order_date < '2026-04-01' THEN o.amount ELSE 0 END) AS q1,
       SUM(CASE WHEN o.order_date >= '2026-04-01' THEN o.amount ELSE 0 END) AS q2
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city
ORDER BY c.city;

=== q-funnel | sql | 2 | sql-cohort | A funnel
From the events table, show in one row how many different customers visited, put something in the cart, and purchased, as visited, carted and bought.
--- hints
Some customers visit more than once, so count each customer once.
COUNT(DISTINCT CASE WHEN event = 'visit' THEN customer_id END)
CASE without ELSE gives NULL, and COUNT skips NULL.
--- sol
SELECT COUNT(DISTINCT CASE WHEN event = 'visit' THEN customer_id END) AS visited,
       COUNT(DISTINCT CASE WHEN event = 'cart' THEN customer_id END) AS carted,
       COUNT(DISTINCT CASE WHEN event = 'purchase' THEN customer_id END) AS bought
FROM events;

=== q-streak | sql | 3 | sql-gaps | Longest login streak
Show customer_id and streak, the most days in a row each customer logged in. Some days appear twice in logins. Longest first, then by customer_id.
--- hints
Remove double days first with DISTINCT.
Date minus row number is the same for all days of one streak.
Group by customer and that value, count the days, then take the maximum per customer.
--- sol
WITH d AS (SELECT DISTINCT customer_id, login_date FROM logins),
g AS (
  SELECT customer_id, julianday(login_date) - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY login_date) AS grp
  FROM d
),
s AS (SELECT customer_id, grp, COUNT(*) AS days FROM g GROUP BY customer_id, grp)
SELECT customer_id, MAX(days) AS streak
FROM s
GROUP BY customer_id
ORDER BY streak DESC, customer_id;

=== q-chain | sql | 3 | sql-recursive | The chain of command
Show each employee's name and level: 0 for the person with no manager, 1 for those who report to them, and so on. Order by level, name.
--- hints
Start with the top person, then find who reports to people you already have.
WITH RECURSIVE t AS (start UNION ALL next)
In the second part, join employees to t on manager_id = t.emp_id and add 1 to the level.
--- sol
WITH RECURSIVE t AS (
  SELECT emp_id, name, 0 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, t.level + 1
  FROM employees e JOIN t ON e.manager_id = t.emp_id
)
SELECT name, level
FROM t
ORDER BY level, name;

=== q-median | sql | 3 | sql-frames | The median order
Show the median amount of all paid orders as median. This database has no MEDIAN function.
--- hints
Sort the amounts and take the middle one, or the average of the two middle ones.
Give each row its position and the total: ROW_NUMBER() OVER (ORDER BY amount) and COUNT(*) OVER ().
Keep positions (n + 1) / 2 and (n + 2) / 2 with whole-number division, then take AVG.
--- sol
WITH r AS (
  SELECT amount, ROW_NUMBER() OVER (ORDER BY amount) AS k, COUNT(*) OVER () AS n
  FROM orders WHERE status = 'paid'
)
SELECT AVG(amount) AS median
FROM r
WHERE k IN ((n + 1) / 2, (n + 2) / 2);

=== q-back | sql | 3 | sql-cohort | Did they come back?
A customer "came back" if they placed a second order within 45 days of their first. Show signup month as month (YYYY-MM), customers who ordered as buyers, and how many came back as came_back. Order by month.
--- hints
Number the orders per customer, and put order 1 and order 2 side by side.
MAX(CASE WHEN n = 1 THEN order_date END) AS first, the same for n = 2.
Then join customers, group by month and sum a CASE on the difference in days.
--- sol
WITH r AS (
  SELECT customer_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS n
  FROM orders
), p AS (
  SELECT customer_id, MAX(CASE WHEN n = 1 THEN order_date END) AS a, MAX(CASE WHEN n = 2 THEN order_date END) AS b
  FROM r GROUP BY customer_id
)
SELECT strftime('%Y-%m', c.signup_date) AS month, COUNT(*) AS buyers,
       SUM(CASE WHEN julianday(b) - julianday(a) <= 45 THEN 1 ELSE 0 END) AS came_back
FROM p JOIN customers c ON c.customer_id = p.customer_id
GROUP BY month
ORDER BY month;

=== q-together | sql | 3 | sql-selfjoin | Bought together
Show pairs of products that were in the same order, as one and two (first in the alphabet in one), with the number of orders as n. Order by n largest first, then one, two.
--- hints
Join order_items to itself on order_id.
Join products twice to get both names.
p1.name < p2.name keeps each pair once.
--- sol
SELECT p1.name AS one, p2.name AS two, COUNT(*) AS n
FROM order_items a
JOIN order_items b ON a.order_id = b.order_id
JOIN products p1 ON p1.product_id = a.product_id
JOIN products p2 ON p2.product_id = b.product_id
WHERE p1.name < p2.name
GROUP BY one, two
ORDER BY n DESC, one, two;

=== s-adults | sql | 1 | sql-basics | Adults per city
For customers aged 18 or over, show city and the number of customers as n. Largest first, then by city name.
--- hints
Which clause removes rows before grouping?
WHERE age >= 18, then GROUP BY city.
ORDER BY n DESC, city
--- sol
SELECT city, COUNT(*) AS n
FROM customers
WHERE age >= 18
GROUP BY city
ORDER BY n DESC, city;

=== s-big | sql | 1 | sql-basics | Cities with strong sales
Show city and total paid revenue as revenue, only for cities with more than 200 in paid revenue. Largest first.
--- hints
You need orders and customers together.
Paid is a row condition. More than 200 is a group condition.
WHERE status = 'paid' ... GROUP BY city HAVING SUM(amount) > 200
--- sol
SELECT c.city, SUM(o.amount) AS revenue
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city
HAVING SUM(o.amount) > 200
ORDER BY revenue DESC;

=== s-never | sql | 1 | sql-joins | Customers who never ordered
Show the names of customers with no orders at all, in alphabetical order.
--- hints
Which join keeps customers without a match?
After a LEFT JOIN, unmatched order columns are NULL.
WHERE o.order_id IS NULL
--- sol
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL
ORDER BY c.name;

=== s-manager | sql | 2 | sql-joins | Who reports to whom
Show each employee and their manager's name as manager. Include people with no manager. Order by employee name.
--- hints
Both names live in the same table.
Join employees to itself with two aliases.
LEFT JOIN employees m ON m.emp_id = e.manager_id
--- sol
SELECT e.name, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.emp_id = e.manager_id
ORDER BY e.name;

=== s-second | sql | 2 | sql-window | Second highest salary per department
Show department, name and salary for everyone on the second highest salary in their department. Ties count together. Order by department, then name.
--- start
WITH ranked AS (
  
)
SELECT
--- hints
Rank inside a CTE, filter outside.
Which ranking gives 1, 2, 2, 3 without gaps?
DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r
--- sol
WITH ranked AS (
  SELECT department, name, salary,
         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r
  FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE r = 2
ORDER BY department, name;

=== s-running | sql | 2 | sql-window | Running total per customer
For paid orders, show customer_id, order_date, amount and a running total as running, by date within each customer. Order by customer_id, order_date.
--- hints
You want to keep every order row, so not GROUP BY.
SUM can also be a window function.
SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date)
--- sol
SELECT customer_id, order_date, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date) AS running
FROM orders
WHERE status = 'paid'
ORDER BY customer_id, order_date;

=== s-growth | sql | 3 | sql-advanced | Month on month growth
For paid orders, show month (as YYYY-MM), revenue, and pct as the percent change from the previous month rounded to 1 place. The first month has NULL. Order by month. This database uses strftime('%Y-%m', order_date).
--- start
WITH m AS (
  
)
SELECT
--- hints
First build one row per month.
LAG(revenue) OVER (ORDER BY month) reads the month before.
ROUND(100.0 * (revenue - prev) / prev, 1)
--- sol
WITH m AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders
  WHERE status = 'paid'
  GROUP BY month
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS pct
FROM m
ORDER BY month;

=== s-refund | sql | 2 | sql-advanced | Refund share by city
Show city and refund_pct, the percent of orders with status refund, rounded to 1 place. Include only cities with orders. Order by refund_pct largest first, then city.
--- hints
Turn the condition into 1 or 0.
SUM(CASE WHEN status = 'refund' THEN 1 ELSE 0 END)
Multiply by 100.0 so it is not integer division.
--- sol
SELECT c.city,
       ROUND(100.0 * SUM(CASE WHEN o.status = 'refund' THEN 1 ELSE 0 END) / COUNT(*), 1) AS refund_pct
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY refund_pct DESC, c.city;
`);
