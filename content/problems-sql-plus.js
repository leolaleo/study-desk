/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== r-first | sql | 1 | sql-start | The youngest customers
Show the name and age of the three youngest customers, the youngest first.
--- hints
Sort by age.
ASC is the usual order.
LIMIT cuts the list.
--- sol
SELECT name, age
FROM customers
ORDER BY age
LIMIT 3;

=== r-letter | sql | 1 | sql-strings | Names with an a at the end
Show the names of all customers whose name ends with the letter a, sorted by name.
--- hints
LIKE compares with a pattern.
% stands for any text.
The pattern is '%a'.
--- sol
SELECT name
FROM customers
WHERE name LIKE '%a'
ORDER BY name;

=== r-cities | sql | 1 | sql-basics | Which cities?
Show each city once, sorted by name.
--- hints
DISTINCT removes doubles.
It stands directly after SELECT.
Sort at the end.
--- sol
SELECT DISTINCT city
FROM customers
ORDER BY city;

=== r-count | sql | 1 | sql-group | How many people per city?
Show city and number of customers, the largest number first. In a draw sort by city.
--- hints
One row per city means GROUP BY city.
COUNT(*) counts the rows of each group.
ORDER BY can have two columns.
--- sol
SELECT city, COUNT(*)
FROM customers
GROUP BY city
ORDER BY COUNT(*) DESC, city;

=== r-paidsum | sql | 1 | sql-basics | All paid money
Show the sum of the amounts of all orders with the status 'paid', as one number.
--- hints
First filter, then sum.
Text stands in single quotes.
Without GROUP BY you get one row.
--- sol
SELECT SUM(amount)
FROM orders
WHERE status = 'paid';

=== r-minmax | sql | 1 | sql-basics | Cheapest, dearest, average
For all products show the lowest price, the highest price and the average rounded to 2 places.
--- hints
Three functions in one SELECT.
MIN, MAX and AVG.
ROUND(x, 2).
--- sol
SELECT MIN(price), MAX(price), ROUND(AVG(price), 2)
FROM products;

=== r-in | sql | 1 | sql-filter | Austin or Dallas
Show name and city of all customers from Austin or Dallas who are older than 30, sorted by name.
--- hints
IN is shorter than two conditions with OR.
With AND both must be true.
city IN ('Austin', 'Dallas').
--- sol
SELECT name, city
FROM customers
WHERE city IN ('Austin', 'Dallas') AND age > 30
ORDER BY name;

=== r-join1 | sql | 1 | sql-joins | Who ordered what amount?
Show the customer's name and the amount of all orders above 100, the largest amount first, then by name.
--- hints
The name is in one table, the amount in the other.
Join them with customer_id.
Then filter and sort as usual.
--- sol
SELECT c.name, o.amount
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.amount > 100
ORDER BY o.amount DESC, c.name;

=== r-case1 | sql | 1 | sql-case | Cheap, middle, expensive
Show each product name and a label: 'cheap' below 20, 'middle' below 60, otherwise 'expensive'. Sort by name.
--- hints
CASE WHEN ... THEN ... ELSE ... END.
The first true condition wins, so begin with the smallest limit.
The label is simply a column.
--- sol
SELECT name, CASE WHEN price < 20 THEN 'cheap' WHEN price < 60 THEN 'middle' ELSE 'expensive' END
FROM products
ORDER BY name;

=== r-dept | sql | 1 | sql-group | Large teams
Show department and number of employees for all departments with at least 3 people, sorted by department.
--- hints
Count per department first.
A condition on a count belongs into HAVING.
HAVING stands after GROUP BY.
--- sol
SELECT department, COUNT(*)
FROM employees
GROUP BY department
HAVING COUNT(*) >= 3
ORDER BY department;

=== r-notord | sql | 2 | sql-exists | Never sold to Dallas
Show the names of all products that no customer from Dallas has ever bought, sorted by name.
--- hints
"No customer has" is a question of existence.
Inside: join order_items, orders and customers, with city = 'Dallas'.
NOT EXISTS, connected to the outside with product_id.
--- sol
SELECT name
FROM products p
WHERE NOT EXISTS (
  SELECT 1
  FROM order_items i
  JOIN orders o ON o.order_id = i.order_id
  JOIN customers c ON c.customer_id = o.customer_id
  WHERE i.product_id = p.product_id AND c.city = 'Dallas'
)
ORDER BY name;

=== r-active | sql | 2 | sql-exists | Bought and logged in
Show the names of customers who have at least one order and at least one login, sorted by name.
--- hints
Two yes or no questions.
Two EXISTS joined with AND.
A join would double the rows.
--- sol
SELECT name
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) AND EXISTS (SELECT 1 FROM logins l WHERE l.customer_id = c.customer_id)
ORDER BY name;

=== r-pct | sql | 2 | sql-percent | Share of paid orders per month
For each month (such as '2026-01') show the percent of orders with the status 'paid', rounded to 1 place. Sort by month.
--- hints
substr(order_date, 1, 7) gives the month.
Count the paid ones with SUM(CASE ...).
Multiply by 100.0 so that it is not a whole number.
--- sol
SELECT substr(order_date, 1, 7), ROUND(100.0 * SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) / COUNT(*), 1)
FROM orders
GROUP BY 1
ORDER BY 1;

=== r-rank | sql | 2 | sql-rank | Places by salary
Show name, salary and place by salary over the whole company. Equal salaries share a place, and no place is left out afterwards. Sort by place, then by name.
--- hints
Which ranking function leaves no holes?
DENSE_RANK.
OVER (ORDER BY salary DESC).
--- sol
SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS place
FROM employees
ORDER BY place, name;

=== r-latest | sql | 2 | sql-rank | The newest order of each customer
Show customer_id, order_date and amount of the newest order of each customer (at the same date the higher order_id). Sort by customer_id.
--- hints
Number the orders of each customer from new to old.
ROW_NUMBER with PARTITION BY customer_id.
Keep the rows with number 1, outside the inner query.
--- sol
SELECT customer_id, order_date, amount
FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS n
  FROM orders
)
WHERE n = 1
ORDER BY customer_id;

=== r-lag | sql | 2 | sql-lag | More than last time?
For each order show customer_id, order_date, amount and the difference to the amount of that customer's order before. Leave out the first orders. Sort by customer_id, order_date.
--- hints
LAG brings the value of the row before.
PARTITION BY customer_id, ordered by date and order_id.
Filter the NULLs outside.
--- sol
SELECT customer_id, order_date, amount, diff
FROM (
  SELECT customer_id, order_date, order_id, amount, amount - LAG(amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS diff
  FROM orders
)
WHERE diff IS NOT NULL
ORDER BY customer_id, order_date, order_id;

=== r-cum | sql | 2 | sql-frames | Money so far
Show each order date, the sum of that day, and the total of all days so far. Sort by date.
--- hints
First one row per day.
Then a running sum over the days.
SUM(SUM(amount)) OVER (ORDER BY order_date) works in one step.
--- sol
SELECT order_date, SUM(amount), SUM(SUM(amount)) OVER (ORDER BY order_date)
FROM orders
GROUP BY order_date
ORDER BY order_date;

=== r-cat | sql | 2 | sql-joins | Money per category
Show category and revenue (quantity times price), the highest first.
--- hints
The quantity is in order_items, the price in products.
Join them with product_id.
Group by category.
--- sol
SELECT p.category, SUM(i.quantity * p.price)
FROM order_items i
JOIN products p ON p.product_id = i.product_id
GROUP BY p.category
ORDER BY 2 DESC;

=== r-allcat | sql | 3 | sql-exists | Bought from every category
Show the names of customers who have bought at least one product from each category. Sort by name.
--- hints
How many categories are there? How many different ones has a customer?
Join customers, orders, order_items and products.
HAVING COUNT(DISTINCT category) = (SELECT COUNT(DISTINCT category) FROM products).
--- sol
SELECT c.name
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items i ON i.order_id = o.order_id
JOIN products p ON p.product_id = i.product_id
GROUP BY c.customer_id, c.name
HAVING COUNT(DISTINCT p.category) = (SELECT COUNT(DISTINCT category) FROM products)
ORDER BY c.name;

=== r-above | sql | 2 | sql-subquery | Older than their city
Show name, city and age of customers who are older than the average of their city. Sort by name.
--- hints
You need the average of the city next to each person.
AVG(age) OVER (PARTITION BY city) puts it there.
Filter outside.
--- sol
SELECT name, city, age
FROM (
  SELECT name, city, age, AVG(age) OVER (PARTITION BY city) AS a
  FROM customers
)
WHERE age > a
ORDER BY name;

=== r-weekday | sql | 2 | sql-dates | The busiest day of the week
Show the day of the week as a number (0 is Sunday) and the number of orders, the most orders first, in a draw the smaller number first.
--- hints
strftime('%w', order_date) gives the day.
Group by it.
Sort by the count and then by the day.
--- sol
SELECT strftime('%w', order_date), COUNT(*)
FROM orders
GROUP BY 1
ORDER BY COUNT(*) DESC, 1;

=== r-signup | sql | 2 | sql-dates | Ordered in the first 30 days?
Show the names of customers with an order at most 30 days after they signed up. Sort by name.
--- hints
Dates can be compared with date(signup_date, '+30 days').
One such order is enough.
DISTINCT or EXISTS.
--- sol
SELECT DISTINCT c.name
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id AND o.order_date BETWEEN c.signup_date AND date(c.signup_date, '+30 days')
ORDER BY c.name;

=== r-top2 | sql | 2 | sql-topn | The two best paid of each team
Show department, name and salary of the two best paid people in each department. In a draw the name decides. Sort by department, then salary downwards, then name.
--- hints
Number the people inside each department.
ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC, name).
Keep numbers up to 2.
--- sol
SELECT department, name, salary
FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC, name) AS n
  FROM employees
)
WHERE n <= 2
ORDER BY department, salary DESC, name;

=== r-gapsal | sql | 2 | sql-window | How far from the top?
Show name, department, salary and the difference to the highest salary of the department. Sort by department, then by difference, then by name.
--- hints
MAX can also be a window function.
MAX(salary) OVER (PARTITION BY department).
Subtract the own salary.
--- sol
SELECT name, department, salary, MAX(salary) OVER (PARTITION BY department) - salary AS gap
FROM employees
ORDER BY department, gap, name;

=== r-quart | sql | 2 | sql-median | Four parts of the orders
Divide all orders by amount into 4 parts of the same size. Show the part (1 is the lowest), the smallest and the largest amount in it. Orders with the same amount are ordered by order_id.
--- hints
NTILE(4) gives each row its part.
Do that inside, group outside.
MIN and MAX per part.
--- sol
SELECT q, MIN(amount), MAX(amount)
FROM (
  SELECT amount, NTILE(4) OVER (ORDER BY amount, order_id) AS q
  FROM orders
)
GROUP BY q
ORDER BY q;

=== r-hist | sql | 2 | sql-median | A histogram
Put the orders into piles of 25 by amount: 0 to under 25, 25 to under 50, and so on. Show the start of the pile and the number of orders. Sort by start.
--- hints
Which pile does 87 belong to? 75.
Divide by 25, cut off, multiply by 25.
CAST(amount / 25 AS INTEGER) * 25.
--- sol
SELECT CAST(amount / 25 AS INTEGER) * 25, COUNT(*)
FROM orders
GROUP BY 1
ORDER BY 1;

=== r-pivot | sql | 2 | sql-pivot | Orders per city and status
Show city, the number of paid orders and the number of refunded orders ('refund') next to each other. Sort by city.
--- hints
Join the city to the orders.
One SUM(CASE ...) for each column.
Group by city.
--- sol
SELECT c.city, SUM(CASE WHEN o.status = 'paid' THEN 1 ELSE 0 END), SUM(CASE WHEN o.status = 'refund' THEN 1 ELSE 0 END)
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY c.city;

=== r-calendar | sql | 3 | sql-recursive | A calendar without holes
Show every day from 2026-06-01 to 2026-06-10 and the number of orders on it, also the days with 0.
--- hints
A recursive query can count days upwards.
WITH RECURSIVE d(day) AS (SELECT '2026-06-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-06-10').
LEFT JOIN the orders and count order_id, not *.
--- sol
WITH RECURSIVE d(day) AS (
  SELECT '2026-06-01'
  UNION ALL
  SELECT date(day, '+1 day')
  FROM d
  WHERE day < '2026-06-10'
)
SELECT d.day, COUNT(o.order_id)
FROM d
LEFT JOIN orders o ON o.order_date = d.day
GROUP BY d.day
ORDER BY d.day;

=== r-return | sql | 3 | sql-lag | Long breaks
Show the names of customers with more than 45 days between two orders that follow each other. Each name once, sorted.
--- hints
LAG gives the date of the order before.
julianday turns dates into numbers that you can subtract.
Filter outside and use DISTINCT.
--- sol
SELECT DISTINCT c.name
FROM (
  SELECT customer_id, julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, order_id)) AS gap
  FROM orders
) g
JOIN customers c ON c.customer_id = g.customer_id
WHERE gap > 45
ORDER BY c.name;

=== r-pareto | sql | 3 | sql-frames | Who brings the first half of the money?
Sort the customers by their total amount, the largest first (then by customer_id). Show customer_id and total for all customers up to and including the one with whom half of all money is reached.
--- hints
You need the total per customer, a running sum, and the sum of all.
Keep a customer if the running sum before them is still below half.
Running sum minus own total < half of all.
--- sol
SELECT customer_id, total
FROM (
  SELECT customer_id, SUM(amount) AS total, SUM(SUM(amount)) OVER (ORDER BY SUM(amount) DESC, customer_id) AS run, SUM(SUM(amount)) OVER () AS al
  FROM orders
  GROUP BY customer_id
)
WHERE run - total < al / 2.0
ORDER BY total DESC, customer_id;

=== r-month3 | sql | 3 | sql-gaps | Three months in a row
Show the names of customers with orders in at least three months that follow each other. Sort by name.
--- hints
First one row per customer and month.
Month number minus row number stays the same within a row of months.
Group by customer and this difference and keep groups with at least 3.
--- sol
WITH m AS (
  SELECT DISTINCT customer_id, CAST(strftime('%Y', order_date) AS INTEGER) * 12 + CAST(strftime('%m', order_date) AS INTEGER) AS k
  FROM orders
), g AS (
  SELECT customer_id, k - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY k) AS grp
  FROM m
)
SELECT DISTINCT c.name
FROM g
JOIN customers c ON c.customer_id = g.customer_id
GROUP BY g.customer_id, grp
HAVING COUNT(*) >= 3
ORDER BY c.name;

=== r-under | sql | 3 | sql-recursive | Everyone below the boss
Show the names of all people who work below the person without a manager, directly or indirectly, with the number of steps down. Sort by steps, then by name.
--- hints
Begin with the person whose manager_id is NULL, at step 0.
Then add everybody whose manager is already in the list, with one step more.
Leave out step 0 at the end.
--- sol
WITH RECURSIVE t AS (
  SELECT emp_id, name, 0 AS s
  FROM employees
  WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, t.s + 1
  FROM employees e
  JOIN t ON e.manager_id = t.emp_id
)
SELECT name, s
FROM t
WHERE s > 0
ORDER BY s, name;

=== r-basket | sql | 2 | sql-advanced | The average basket
How many pieces are in an order on average? Show one number, rounded to 2 places.
--- hints
First the pieces per order, then the average of these.
Two steps: a WITH and a SELECT.
SUM(quantity) per order_id.
--- sol
WITH b AS (
  SELECT order_id, SUM(quantity) AS n
  FROM order_items
  GROUP BY order_id
)
SELECT ROUND(AVG(n), 2)
FROM b;

=== r-coalesce | sql | 1 | sql-null | No email, no problem
Show name and email of all customers. If the email is missing, show 'unknown'. Sort by name.
--- hints
NULL means that it is not known.
COALESCE takes the first value that is not NULL.
COALESCE(email, 'unknown').
--- sol
SELECT name, COALESCE(email, 'unknown')
FROM customers
ORDER BY name;

=== r-union | sql | 2 | sql-sets | One list of all activity
Show customer_id, the word 'order' or 'login', and the date for all orders and logins in June 2026. Sort by date, then by the word, then by customer_id.
--- hints
Two queries with the same columns, one below the other.
UNION ALL keeps everything.
The word is a fixed text in the SELECT.
--- sol
SELECT customer_id, 'order' AS what, order_date AS day
FROM orders
WHERE order_date >= '2026-06-01' AND order_date < '2026-07-01'
UNION ALL
SELECT customer_id, 'login', login_date
FROM logins
WHERE login_date >= '2026-06-01' AND login_date < '2026-07-01'
ORDER BY day, what, customer_id;
`);
