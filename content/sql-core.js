/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== sql-basics | SELECT, filter and aggregate | 9 | sql, select, where, group by, having, mysql, postgresql, bigquery
> SQL describes the table you want. The database decides how to build it.
& flow: FROM > WHERE: rows > GROUP BY > HAVING: groups > SELECT > ORDER BY > LIMIT
You write SELECT first, but the database thinks in this order: **FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT**. That order explains most beginner errors.
~~~sql
SELECT city,
       COUNT(*)        AS n_customers,
       AVG(age)        AS avg_age
FROM customers
WHERE age >= 18            -- filters rows, before grouping
GROUP BY city
HAVING COUNT(*) >= 2       -- filters groups, after grouping
ORDER BY n_customers DESC;
~~~
## NULL is "unknown"
«NULL = NULL» is not true, it is unknown. Use «IS NULL». «COUNT(*)» counts rows, while «COUNT(col)» skips NULLs. «AVG» also skips NULLs.
% WHERE is the guard checking each person at the door. HAVING is the manager checking whole tables once people are seated.
! «WHERE COUNT(*) > 5» fails because WHERE runs before grouping. Use HAVING.
* order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY
* WHERE = rows, ==HAVING = groups==
* COUNT(*) all rows, COUNT(col) skips NULL
* IS NULL, never = NULL
* COALESCE(x, 0) swaps NULL for 0
? What is the difference between WHERE and HAVING? || WHERE filters rows before grouping and cannot use aggregates. HAVING filters groups after aggregation. If a condition does not need an aggregate I put it in WHERE, since it cuts the data earlier.
@ To keep cities with over 100 orders, use | HAVING COUNT(*) > 100 | WHERE COUNT(*) > 100 | LIMIT 100 | ORDER BY 100 || The condition is about a group, so it runs after GROUP BY.
@ A column has 10 rows, 3 of them NULL. COUNT(col) returns | 7 | 10 | 3 | NULL || COUNT of a column ignores NULLs.
@ Which runs first? | WHERE | SELECT | ORDER BY | HAVING || Rows are filtered before grouping, selecting and sorting.

=== sql-joins | Joins without surprises | 10 | joins, inner join, left join, union, relational database
> A join lines up two tables on a key. Most wrong numbers come from keys that repeat.
& venn: customers | orders | INNER: in both
& grid: customers.id, orders.customer_id, LEFT JOIN gives | 1, 1, 1 with its order | 2, 1, 1 with its second order | 3, , 3 with NULL
**INNER** keeps matches only. **LEFT** keeps every left row. **FULL** keeps everything. **CROSS** makes every pair. A **self join** compares a table with itself, such as employee and manager.
~~~sql
-- customers who never ordered (an "anti join")
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;

-- total spent, one row per customer
SELECT c.name, COALESCE(SUM(o.amount), 0) AS spent
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name
ORDER BY spent DESC;
~~~
## Fan-out
If one order has three items and two payments, joining all three tables gives six rows and your revenue is counted several times. Aggregate each table to the same grain first, then join.
! A condition on the right table in WHERE turns a LEFT JOIN into an INNER JOIN. Put it in the ON clause instead.
* know the ==grain== : what is one row?
* LEFT JOIN + IS NULL = "who has none"
* repeated keys on both sides → row explosion
* right-table filter goes in ON, not WHERE
* UNION removes duplicates, UNION ALL keeps them (faster)
? A LEFT JOIN is dropping rows. What would you check? || Whether a WHERE condition refers to the right table. Unmatched rows have NULL there, so the condition fails and they vanish. Moving the condition into ON keeps them.
@ Which query style finds customers with no orders? | LEFT JOIN then WHERE order_id IS NULL | INNER JOIN | CROSS JOIN | UNION ALL || Unmatched customers have NULL in the order columns.
@ 3 matching rows on the left and 4 on the right for the same key give | 12 rows | 7 rows | 4 rows | 3 rows || Every left match pairs with every right match.
@ UNION compared with UNION ALL | UNION removes duplicates and does more work | They are identical | UNION ALL removes duplicates | UNION needs a key || Removing duplicates needs sorting or hashing.

=== sql-window | Window functions | 11 | window functions, row_number, rank, lag, partition by, running total
> A window function looks at related rows without squashing them into one.
& grid: customer, amount, running total | Ana, 85, 85 | Ana, 60, ==145== | Ana, 5, ==150== | Ravi, 30, 30 | Ravi, 72, ==102==
GROUP BY gives one row per group. A window keeps every row and adds a calculated column beside it. The shape is «FUNCTION() OVER (PARTITION BY ... ORDER BY ...)».
~~~sql
SELECT customer_id, order_date, amount,
  ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS nth_order,
  SUM(amount)  OVER (PARTITION BY customer_id ORDER BY order_date) AS running_total,
  LAG(amount)  OVER (PARTITION BY customer_id ORDER BY order_date) AS previous_amount
FROM orders;
~~~
## Ranking with ties
For scores 90, 90, 80: «ROW_NUMBER» gives 1, 2, 3. «RANK» gives 1, 1, 3. «DENSE_RANK» gives 1, 1, 2. "Second highest salary" usually wants DENSE_RANK.

## Top N per group
Rank inside a CTE, then filter outside it. You cannot filter a window result in the same query's WHERE, because WHERE runs first.
% GROUP BY blends fruit into a smoothie. A window function puts a label on each fruit and leaves it whole.
! With ORDER BY, the default frame treats tied rows as one step, so running totals can jump. Add «ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW» when ties matter.
* OVER (PARTITION BY group ORDER BY time)
* ROW_NUMBER 1 2 3 | RANK 1 1 3 | ==DENSE_RANK 1 1 2==
* LAG = previous row, LEAD = next row
* top N per group: rank in a CTE, filter outside
* moving average: ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
? Find the second highest salary in each department. || In a CTE I compute DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC), then select where the rank is 2. DENSE_RANK handles ties, so two people sharing the top salary do not hide the second one.
@ Scores 90, 90, 80. RANK() gives | 1, 1, 3 | 1, 2, 3 | 1, 1, 2 | 1, 3, 3 || RANK leaves a gap after ties.
@ To compare each month's sales with the previous month, use | LAG() | COUNT() | HAVING | CROSS JOIN || LAG reads a value from an earlier row in the window.
@ Why wrap a ranking in a CTE before filtering? | WHERE runs before window functions are computed | CTEs are faster | Windows need a key | It is only for style || The rank does not exist yet when WHERE runs.

=== sql-advanced | CTEs, subqueries and speed | 10 | cte, subquery, indexes, query optimization, data warehouse, snowflake, database
> Readable SQL is a series of named steps. Fast SQL reads less data.
& flow: raw orders > step 1: monthly > step 2: compared > final answer
A **CTE** (WITH) names a step so a query reads top to bottom. A **correlated subquery** runs once per outer row in principle, so it can be slow.
~~~sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders
  GROUP BY month
),
compared AS (
  SELECT month, revenue,
         LAG(revenue) OVER (ORDER BY month) AS prev
  FROM monthly
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - prev) / prev, 1) AS pct_change
FROM compared;
~~~
## Making queries faster
An **index** is like a book's index: quick lookups, a little extra cost on writes. Read the plan with EXPLAIN. Filter early, select only needed columns, and avoid wrapping an indexed column in a function. In warehouses such as BigQuery and Snowflake, column storage and partitions matter more than indexes.
! In many databases 1 / 2 is integer division and gives 0. Multiply by 1.0 or cast first.
* WITH step AS (...) → named, readable steps
* EXPLAIN shows scan or index use
* index: ==fast reads, slower writes==
* warehouse: column storage + partition filter
* 100.0 * a / b avoids integer division
* CASE WHEN ... THEN ... ELSE ... END = if/else
? A query is slow. What do you do? || I read the execution plan to find the costly step. Common fixes are filtering earlier, selecting fewer columns, adding an index on join or filter keys, avoiding functions on indexed columns, replacing correlated subqueries with joins or windows, and using partition filters in a warehouse. Then I measure again.
@ Main benefit of a CTE? | Names a step so the query is easier to read | It always runs faster | It stores data forever | It creates an index || Speed depends on the database. Clarity is the sure gain.
@ An index usually makes | Reads faster and writes slightly slower | Everything faster | Writes faster | Tables smaller || Each insert must also update the index.
@ Conditional counts such as "refunds per month" use | SUM(CASE WHEN status = 'refund' THEN 1 ELSE 0 END) | COUNT(DISTINCT month) | ORDER BY status | LAG(status) || CASE turns a condition into 1 or 0, which can be summed.
`);
