/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== s-order | ORDER BY and LIMIT | 6 | order by, limit, offset, sort, top
> ORDER BY sorts the result, LIMIT keeps only the first rows.
& flow: rows > ORDER BY amount DESC > LIMIT 3 > the three largest
DESC means from large to small. Without ORDER BY the order is not promised, even if it looks fine today.
~~~sql
SELECT order_id, amount FROM orders ORDER BY amount DESC LIMIT 3;
SELECT name, city FROM customers ORDER BY city, name LIMIT 5;
SELECT name FROM products ORDER BY price LIMIT 2 OFFSET 2;
~~~
% A queue in front of the bakery. Only if somebody says "by number" do you know who is next.
! LIMIT without ORDER BY gives you any rows, not the top ones.
? What happens with equal values? || Their order is a matter of luck. Add a second column, usually the id, so that the result is the same each time.
@ How do you get the three most expensive? | ORDER BY price DESC LIMIT 3 | LIMIT 3 | ORDER BY price LIMIT 3 | MAX(price) 3 || DESC puts the largest first.
@ What does OFFSET 10 do? | Skips 10 rows | Adds 10 | Shows 10 rows | Sorts 10 times || Used for pages.
@ ORDER BY city, name sorts | by city, and by name inside each city | by name only | by both mixed | by length || The second only counts for ties.

=== s-distinct | DISTINCT: each value once | 5 | distinct, unique, count distinct
> DISTINCT removes rows that are exactly equal in the result.
& vs: SELECT city: Austin, Dallas, Austin, Austin | SELECT DISTINCT city: Austin, Dallas
«COUNT(DISTINCT x)» counts how many different values there are.
~~~sql
SELECT DISTINCT category FROM products ORDER BY category;
SELECT COUNT(*) AS orders, COUNT(DISTINCT customer_id) AS people FROM orders;
SELECT DISTINCT city, status FROM customers JOIN orders USING (customer_id) ORDER BY city LIMIT 4;
~~~
% Which countries have you been to? You say "Italy" once, even after five holidays there.
! If you add DISTINCT to make doubles go away, first ask why they are there. Often a join is wrong.
? DISTINCT or GROUP BY? || For a plain list both give the same. As soon as you want to count or add up for each value, you need GROUP BY.
@ What does DISTINCT city, status look at? | The pair of both | Only city | Only status | The whole table || Each combination once.
@ How do you count different customers? | COUNT(DISTINCT customer_id) | COUNT(customer_id) | DISTINCT COUNT(*) | SUM(customer_id) || COUNT alone counts all rows.
@ Doubles appear after a join. What do you do first? | Look for the reason | Write DISTINCT | Delete rows | Sort || The key may be doubled.

=== s-alias | Names for columns and tables: AS | 5 | alias, as, rename, readable
> AS gives a column or a table a short, clear name inside the query.
& grid: written, shown as | SUM(amount) AS sales, sales | customers AS c, c
Short names for tables save typing and tell the reader where a column is from.
~~~sql
SELECT c.name, ROUND(SUM(o.amount), 2) AS sales
FROM orders AS o JOIN customers AS c ON c.customer_id = o.customer_id
GROUP BY c.name ORDER BY sales DESC LIMIT 3;
SELECT price * 1.1 AS "with tax" FROM products LIMIT 2;
~~~
% Nicknames: in the family everybody says "Jo". On the passport it still says Johanna.
! In most databases you cannot use the new name in WHERE, because WHERE is worked out before SELECT.
? Which letters are good for tables? || The first ones of the name: o for orders, c for customers. Not a, b, c in order of appearance, because after three joins nobody knows who b is.
@ What does AS change? | Only the name in the result | The table | The values | The type || The table itself stays.
@ Where can you use the alias for sure? | ORDER BY | WHERE | ON | FROM || ORDER BY comes last.
@ Good short name for order_items? | oi | a | x1 | table3 || You can guess it.

=== s-exec | In which order SQL really works | 5 | execution order, from, where, group by, having, select
> You write SELECT first, but the database begins with FROM.
& flow: FROM and JOIN > WHERE > GROUP BY > HAVING > SELECT > ORDER BY > LIMIT
Knowing this explains most error messages: WHERE does not know your sums yet, ORDER BY knows everything.
~~~sql
SELECT city, COUNT(*) AS n          -- 5. choose
FROM customers                      -- 1. take the table
WHERE age >= 30                     -- 2. throw out rows
GROUP BY city                       -- 3. make groups
HAVING COUNT(*) >= 2                -- 4. throw out groups
ORDER BY n DESC;                    -- 6. sort
~~~
% A recipe says "Serve the soup with parsley" at the top. You still go shopping first.
! «WHERE COUNT(*) > 1» is an error: the groups do not exist yet. Use HAVING.
? Why does it matter for speed? || What is thrown out early does not have to be carried along. A filter in WHERE makes the groups smaller. The same filter in HAVING does all the work first.
@ What comes first? | FROM | SELECT | WHERE | LIMIT || Without a table there is nothing.
@ Where do you filter groups? | HAVING | WHERE | ORDER BY | SELECT || After GROUP BY.
@ Why does WHERE not know the alias? | SELECT comes later | It is forbidden | A mistake | It is too long || The name does not exist yet.

=== s-count | COUNT, SUM, AVG, MIN, MAX | 4 | count, sum, avg, aggregate, min, max
> These five turn many rows into one number.
& flow: 40 rows of orders > COUNT, SUM, AVG, MIN, MAX > one row
«COUNT(*)» counts rows. «COUNT(email)» counts only the rows that have an email.
~~~sql
SELECT COUNT(*) AS n, SUM(amount) AS total, ROUND(AVG(amount), 2) AS mean,
       MIN(amount) AS small, MAX(amount) AS large FROM orders;
SELECT COUNT(*) AS people, COUNT(email) AS with_mail FROM customers;
SELECT MIN(order_date), MAX(order_date) FROM orders WHERE status = 'paid';
~~~
% The bottom line of a receipt: number of things, total. You do not read every line.
! AVG ignores missing values. Ten rows, two missing: it divides by eight.
? What does SUM of nothing give? || NULL, not 0. Write COALESCE(SUM(amount), 0) if a zero should appear.
@ What does COUNT(*) count? | All rows | Rows with values | Columns | Different values || Also rows with gaps.
@ AVG of 10, 20, NULL? | 15 | 10 | 30 | NULL || 30 divided by 2.
@ How do you get the last order date? | MAX(order_date) | LAST(order_date) | SUM(order_date) | COUNT(order_date) || The largest date is the latest.

=== s-like | Searching text with LIKE | 5 | like, wildcard, percent, underscore, search
> % stands for any number of signs, _ for exactly one.
& grid: pattern ; finds | 'A%' ; begins with A | '%a' ; ends with a | '%an%' ; has "an" somewhere | '_e%' ; the second letter is e
Small and capital letters: SQLite and MySQL do not care, PostgreSQL does (there you write ILIKE).
~~~sql
SELECT name FROM customers WHERE name LIKE 'A%';
SELECT name FROM products WHERE name LIKE '%o%' AND name NOT LIKE '% %' LIMIT 4;
SELECT email FROM customers WHERE email LIKE '%@%.com' LIMIT 3;
SELECT 'a_b' LIKE 'a!_b' ESCAPE '!' AS real_underscore;
~~~
% A crossword: B _ K E. You know some letters, and look for what fits.
! A pattern that begins with % must read the whole table. For large tables use a full-text index.
? How do you search for a real percent sign? || Choose an escape sign: LIKE '50!%' ESCAPE '!'. Then !% is a normal percent sign.
@ What does '%er' find? | Texts that end with er | That begin with er | With exactly 3 letters | Only "er" || % stands for what comes before.
@ What does _ stand for? | One sign | Any number | A blank | Nothing || Exactly one.
@ Which one can use a normal index? | 'An%' | '%an' | '%an%' | '_n%' || The start is known.

=== s-inlist | IN and BETWEEN | 6 | in, between, list, range
> IN asks "is it one of these?", BETWEEN asks "does it lie in this range?"
& vs: Long: city = 'Austin' OR city = 'Dallas' | Short: city IN ('Austin', 'Dallas')
BETWEEN includes both ends. With dates that have a time, this is a trap.
~~~sql
SELECT name, city FROM customers WHERE city IN ('Austin', 'Dallas') ORDER BY name LIMIT 4;
SELECT COUNT(*) FROM orders WHERE amount BETWEEN 20 AND 50;
SELECT COUNT(*) FROM orders WHERE order_date >= '2026-02-01' AND order_date < '2026-03-01';
~~~
% The bouncer has a list of names (IN). The ride at the fair has a sign: from 6 to 12 years (BETWEEN).
! BETWEEN '2026-01-01' AND '2026-01-31' loses 31 January after midnight, if the column has a time.
? What is the safe way for a month? || At least the first day, and before the first day of the next month. It works for every length of month and with times.
@ Does BETWEEN 1 AND 5 include 5? | Yes | No | Only for text | Only in MySQL || Both ends belong to it.
@ What does NOT IN do with a NULL in the list? | It finds nothing at all | It works normally | It finds everything | An error || Unknown makes the whole answer unknown.
@ Shorter way for three ORs on the same column? | IN (...) | BETWEEN | LIKE | DISTINCT || One list.

=== s-math | Calculating in SQL | 5 | arithmetic, integer division, round, cast
> You can calculate with columns in each row, but be careful with whole numbers.
& vs: 7 / 2: 3 ; whole numbers | 7 * 1.0 / 2: 3.5 ; one of them has a point
~~~sql
SELECT 7 / 2 AS whole, 7 / 2.0 AS real, 7 % 2 AS rest, ROUND(2.0 / 3, 2) AS r;
SELECT name, price, ROUND(price * 0.9, 2) AS sale FROM products ORDER BY price DESC LIMIT 3;
SELECT CAST('42' AS INTEGER) + 1 AS n, ABS(-5) AS a, 10 + NULL AS unknown;
~~~
SQLite, PostgreSQL and SQL Server cut off the rest. MySQL and BigQuery do not.
% Sharing 7 cookies between 2 children. Whole cookies: 3 each. With a knife: 3.5.
! A share like «paid / total» is suddenly 0 everywhere, because both are whole numbers.
? Where should you round? || Only in the last SELECT. If you round in a subquery, the small mistakes are added up.
@ What is 1 / 4 in SQLite? | 0 | 0.25 | 4 | NULL || Both are whole numbers.
@ How do you get 0.25? | 1.0 / 4 | 1 / 4 | ROUND(1 / 4) | 1 % 4 || One number with a point.
@ What is 5 + NULL? | NULL | 5 | 0 | An error || Unknown stays unknown.

=== s-insert | Creating a table and filling it | 5 | create table, insert, drop, temp table
> CREATE makes the empty table, INSERT puts rows in.
& flow: CREATE TABLE > INSERT INTO > SELECT > DROP TABLE
Say for each column its name and type. You can also make a table directly from a query.
~~~sql
CREATE TABLE pets (id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT DEFAULT 'cat', age INTEGER);
INSERT INTO pets (name, age) VALUES ('Mimi', 3), ('Tom', 7);
INSERT INTO pets (name, kind) VALUES ('Rex', 'dog');
SELECT * FROM pets;
CREATE TABLE big_orders AS SELECT * FROM orders WHERE amount > 100;
SELECT COUNT(*) FROM big_orders;
DROP TABLE pets; DROP TABLE big_orders;
~~~
% First buy the shelf and label the boards, then put the books in.
! Always name the columns in INSERT. If someone adds a column later, a list without names breaks or mixes things up.
? What is a temporary table? || CREATE TEMP TABLE lives only until you close the connection. Good for steps in between that nobody else should see.
@ What does NOT NULL say? | The value must be there | It is a number | It is unique | It is empty || Rows without it are refused.
@ Rex has no age. What is stored? | NULL | 0 | An error | '' || The unknown value.
@ What does DROP TABLE do? | Deletes the table with everything in it | Empties it | Hides it | Copies it || There is no "undo" outside a transaction.

=== s-comments | Queries that people can read | 6 | style, format, comment, readable, convention
> Write queries as if the reader were tired. Often that is you, in three months.
& vs: Hard: select a,b,sum(c) from t where d=1 group by 1,2 | Easy: one line for each part; clear names; a sentence at the top
Key words in capitals, one column per line if there are many, and a comment that says **why**.
~~~sql
-- Paid orders per city. Refunds are left out, finance counts them separately.
SELECT
  c.city,
  COUNT(*)              AS orders,
  ROUND(SUM(o.amount))  AS sales
FROM orders AS o
JOIN customers AS c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city
ORDER BY sales DESC;
~~~
% A kitchen with labels on the jars. Salt and sugar look the same, too.
! A comment such as "-- sums the amount" says nothing. Say why refunds are left out.
? Should you write GROUP BY 1, 2? || It is short and fine for quick looks. In a query that stays, write the names. If someone changes the order of the columns, the numbers point to the wrong ones.
@ What should a comment explain? | Why | What each word means | Who you are | Nothing || The what is already in the code.
@ What is wrong with SELECT * in a saved query? | New columns slip in | It is shorter | It is slower to type | Nothing || Name what you need.
@ How do you start a comment? | -- | # | // | % || Or /* ... */ for several lines.

=== s-havingplus | Conditional sums: CASE inside SUM | 6 | conditional aggregation, sum case, filter, flags
> Several questions in one pass: count or add up only the rows that fit.
& grid: city, all, paid, refunds | Austin, 12, 10, 2 | Dallas, 9, 9, 0
«SUM(CASE WHEN ... THEN 1 ELSE 0 END)» counts. Newer databases also know «COUNT(*) FILTER (WHERE ...)».
~~~sql
SELECT c.city, COUNT(*) AS n,
       SUM(CASE WHEN o.status = 'paid' THEN 1 ELSE 0 END) AS paid,
       COUNT(*) FILTER (WHERE o.status = 'refund') AS refunds,
       ROUND(100.0 * AVG(o.status = 'refund'), 1) AS refund_pct
FROM orders o JOIN customers c USING (customer_id)
GROUP BY c.city ORDER BY n DESC;
~~~
% One walk through the car park with three counters in your hand: red, blue, all.
! «COUNT(CASE WHEN ... THEN 1 ELSE 0 END)» counts every row, because 0 is also a value. Leave out the ELSE, or use SUM.
? Why not three queries? || Each would read the whole table again, and you would have to join the results. In one pass it is quicker, and all numbers surely belong to the same moment.
@ What does SUM(CASE WHEN x THEN 1 ELSE 0 END) give? | How many rows fit | The sum of x | All rows | The mean || It adds a 1 for each.
@ What gives the share that fits? | AVG of 1 and 0 | MAX | COUNT(*) | MIN || The mean of ones and zeros.
@ What is FILTER (WHERE ...)? | A condition for one aggregate | The same as WHERE | A sort | A join || Only this one number is limited.

=== s-joincount | Why did my sum double? Fan-out | 6 | fan-out, join duplication, one to many, pre-aggregate
> If one row meets three partners, its amount is counted three times.
& flow: order 7: 50 euros > joined with 3 items > 50, 50, 50 > SUM = 150 is wrong
Repair: add up first, join afterwards.
~~~sql
SELECT ROUND(SUM(amount)) AS truth FROM orders;
SELECT ROUND(SUM(o.amount)) AS doubled FROM orders o JOIN order_items i USING (order_id);
SELECT ROUND(SUM(o.amount)) AS right_again, SUM(i.n) AS items
FROM orders o LEFT JOIN (SELECT order_id, SUM(quantity) AS n FROM order_items GROUP BY order_id) i USING (order_id);
~~~
% A family of five shares one phone number. If you count phone numbers per person, you find five phones.
! SUM(DISTINCT amount) is not a repair. Two different orders of 50 euros would become one.
? How do you notice it early? || Count the rows before and after each join. If orders joined with items has more rows than orders, no column of orders may be added up any more.
@ Orders joined with items. What must you not add up? | The amount of the order | The quantity | Both are fine | The price of the item || It is repeated for each item.
@ What is the clean repair? | Add up items per order first, then join | DISTINCT | LIMIT | A different sort || One row per order on both sides.
@ How do you check? | Count rows before and after the join | Look at the colours | Run it twice | Nothing helps || More rows means repeated ones.

=== s-multijoin | Joining three and more tables | 5 | multi join, bridge table, chain, many to many
> Join step by step along the keys, like walking over bridges.
& flow: customers > orders > order_items > products
order_items is a **bridge**: an order has many products, and a product is in many orders.
~~~sql
SELECT c.name, p.category, SUM(i.quantity) AS pieces
FROM customers c
JOIN orders o       ON o.customer_id = c.customer_id
JOIN order_items i  ON i.order_id = o.order_id
JOIN products p     ON p.product_id = i.product_id
WHERE o.status = 'paid'
GROUP BY c.name, p.category ORDER BY pieces DESC LIMIT 5;
~~~
% From the hotel to the beach: bus, then ferry, then on foot. Each ticket fits the next one.
! After a LEFT JOIN, one normal JOIN further down throws out the empty rows again. Keep LEFT to the end.
? In which order should you join? || For the result of inner joins it does not matter, and the database picks a quick order itself. For the reader: begin with the thing one row should stand for.
@ What does a bridge table do? | Connects two tables with many on both sides | Stores pictures | Sorts | Deletes || For example orders and products.
@ How many ON conditions for four tables? | Three | Four | One | Two || One for each bridge.
@ What can go wrong with a missing ON? | Every row meets every row | Nothing | No rows | An empty table || It is a cross join.

=== s-leftfilter | ON or WHERE? The left join trap | 6 | left join, on, where, condition, filter
> In a LEFT JOIN, a condition on the right table belongs into ON, not into WHERE.
& vs: In ON: all customers stay; those without a match show NULL | In WHERE: customers without a match are thrown out
WHERE looks at the finished rows. NULL = 'paid' is not true, so the row is gone.
~~~sql
SELECT COUNT(*) AS rows_on FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.amount > 150;
SELECT COUNT(*) AS rows_where FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id WHERE o.amount > 150;
SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.amount > 150
WHERE o.order_id IS NULL ORDER BY c.name LIMIT 4;
~~~
% You invite the whole class. "Bring a cake if you like" (ON). "Only with a cake" (WHERE).
! «WHERE o.status = 'paid'» after a LEFT JOIN turns it secretly into an inner join.
? And conditions on the left table? || They belong into WHERE. In ON they would not remove any left row, only its partners.
@ You want all customers and their large orders, if any. Where does the condition go? | ON | WHERE | HAVING | SELECT || Then all customers stay.
@ What does WHERE o.id IS NULL after a LEFT JOIN find? | Rows without a partner | All rows | Mistakes | Large orders || An anti join.
@ For an INNER JOIN: ON or WHERE? | The result is the same | ON only | WHERE only | Neither || Write it where it is easier to read.

=== s-cte | WITH: one step at a time | 6 | cte, with, readable, steps
> A CTE gives a query a name, so the next step can use it like a table.
& flow: WITH per_customer > , ranked > SELECT from ranked
You read from top to bottom, like a recipe. Without it you read from the inside out.
~~~sql
WITH per_customer AS (
  SELECT customer_id, SUM(amount) AS total FROM orders WHERE status = 'paid' GROUP BY customer_id
), mean AS (
  SELECT AVG(total) AS m FROM per_customer
)
SELECT c.name, ROUND(p.total) AS total
FROM per_customer p JOIN customers c USING (customer_id), mean
WHERE p.total > mean.m ORDER BY total DESC LIMIT 4;
~~~
% Cooking with small bowls: the onions here, the sauce there. In the end you put them together.
! A CTE lives only for this one query. The next query does not know it.
? Does it make the query slower? || Usually not, the database melts the steps together. Some databases store the result of a CTE that is used twice, which can help or hurt. Look at the plan if it matters.
@ What does WITH do? | Gives a step a name | Makes a table for ever | Sorts | Deletes || Only for this query.
@ How do you separate two CTEs? | With a comma | With a second WITH | With a semicolon | With AND || WITH stands only once.
@ How do you check a long query? | Select from one step after the other | Read it twice | Delete the comments | Run it at night || Each step can be looked at alone.

=== s-coalesce | COALESCE and NULLIF | 5 | coalesce, nullif, ifnull, default, null
> COALESCE takes the first value that is not missing. NULLIF turns a certain value into missing.
& flow: mobile? > home phone? > "no number"
~~~sql
SELECT name, COALESCE(email, 'no mail') AS mail FROM customers ORDER BY email IS NOT NULL, name LIMIT 4;
SELECT COALESCE(NULL, NULL, 3, 4) AS first_one, 10 / NULLIF(0, 0) AS safe, NULLIF('n/a', 'n/a') AS gap;
SELECT c.name, COALESCE(SUM(o.amount), 0) AS total FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.order_date >= '2026-06-01'
GROUP BY c.customer_id ORDER BY total, c.name LIMIT 4;
~~~
Dividing by «NULLIF(x, 0)» gives NULL instead of an error.
% Plan A, plan B, plan C. You take the first one that works.
! Do not turn every NULL into 0. "Did not answer" is not "answered zero", and the average will be wrong.
? Where is it dangerous? || In a join or in WHERE: COALESCE(a.x, 0) = b.x stops the index from being used, and joins unknown with zero.
@ What does COALESCE(NULL, 5, 7) give? | 5 | NULL | 7 | 12 || The first that is there.
@ What does NULLIF(x, 0) do? | Turns 0 into NULL | Turns NULL into 0 | Compares with NULL | Deletes || Good before dividing.
@ Customers without orders should show 0. What do you write? | COALESCE(SUM(amount), 0) | SUM(0) | NULLIF(SUM(amount), 0) | COUNT(NULL) || The sum of nothing is NULL.

=== s-setsales | Sales per month, also the empty ones | 6 | calendar, missing months, generate series, date spine
> Rows that do not exist cannot appear. Make a calendar first and join the data to it.
& flow: calendar with all months > LEFT JOIN sales > gaps become 0
~~~sql
WITH RECURSIVE cal(m) AS (
  SELECT date('2026-01-01') UNION ALL SELECT date(m, '+1 month') FROM cal WHERE m < '2026-07-01'
)
SELECT strftime('%Y-%m', cal.m) AS month, COUNT(o.order_id) AS orders, COALESCE(ROUND(SUM(o.amount)), 0) AS sales
FROM cal LEFT JOIN orders o ON o.order_date >= cal.m AND o.order_date < date(cal.m, '+1 month') AND o.status = 'refund'
GROUP BY cal.m ORDER BY cal.m;
~~~
Many companies keep a calendar table with weekdays, holidays and business years.
% An attendance list: the names are on it already. So you see who is missing.
! COUNT(*) would show 1 for an empty month, because the calendar row is there. Count a column of the right table.
? Why does it matter for averages? || "Average per day" is too high if days without sales are left out. 100 euros on 5 of 10 days is 50 per day, not 100.
@ Why is a month missing in the report? | It had no rows | A mistake in the date | The sort order | A lock || GROUP BY only shows what exists.
@ What do you count in the left join? | COUNT(o.order_id) | COUNT(*) | COUNT(cal.m) | COUNT(1) || Empty months then give 0.
@ What is a date spine? | A complete list of days or months | A backup | An index | A chart || The backbone of the report.

=== s-firstlast | The first and the last order of each customer | 5 | first, last, latest row, row_number, min max
> Number the rows of each customer by date, and keep number 1.
& grid: customer, date, number | Ana, May 9, ==1== | Ana, Mar 2, 2 | Leo, Apr 4, ==1==
MAX(date) gives only the date. For the whole row use ROW_NUMBER.
~~~sql
WITH n AS (
  SELECT customer_id, order_date, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn FROM orders
)
SELECT c.name, n.order_date, n.amount FROM n JOIN customers c USING (customer_id) WHERE rn = 1 ORDER BY order_date DESC LIMIT 4;
SELECT customer_id, MIN(order_date) AS first, MAX(order_date) AS last,
       CAST(julianday(MAX(order_date)) - julianday(MIN(order_date)) AS INT) AS days FROM orders GROUP BY customer_id LIMIT 3;
~~~
% A pile of letters per person, the newest on top. You take the top one of each pile.
! MAX(order_date) next to a plain column «amount» is not allowed in most databases, and in others the amount is from any row.
? What if two orders are on the same day? || Then chance decides, unless you add a second column to the order, such as the id. Always make the order clear.
@ How do you get the whole latest row? | ROW_NUMBER, then rn = 1 | MAX(*) | LIMIT 1 | DISTINCT || One per customer.
@ What does PARTITION BY do? | Starts again for each customer | Sorts | Deletes | Joins || Each has an own numbering.
@ LIMIT 1 gives | one row in total | one per customer | the largest always | an error || Not one for each group.

=== s-runningtotal | Running totals | 5 | running total, cumulative, sum over, window
> SUM(...) OVER (ORDER BY day) adds up everything until now, and keeps every row.
& grid: day, amount, total so far | 1, 10, 10 | 2, 5, 15 | 3, 20, ==35==
~~~sql
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date, order_id) AS so_far
FROM orders WHERE status = 'paid' ORDER BY order_date, order_id LIMIT 4;
WITH m AS (SELECT strftime('%m', order_date) AS month, SUM(amount) AS s FROM orders GROUP BY 1)
SELECT month, s, SUM(s) OVER (ORDER BY month) AS year_to_date,
       ROUND(100.0 * SUM(s) OVER (ORDER BY month) / SUM(s) OVER ()) AS pct FROM m;
~~~
An empty OVER () is the sum of all rows.
% Your savings box: each week you write next to the new coins how much is in it now.
! If two rows have the same day, both get the same total, unless you add a second column to the order.
? How do you begin again each year? || PARTITION BY year ORDER BY day. Then the total starts at zero every January.
@ What does SUM(x) OVER () give? | The total in every row | A running total | One row | NULL || No order, no part: everything.
@ What makes it "running"? | ORDER BY inside OVER | GROUP BY | LIMIT | DISTINCT || Up to this row.
@ How many rows come out of 40? | 40 | 1 | One per day | 20 || Windows keep all rows.

=== s-sharewin | Share of the group | 6 | share, ratio, window, partition, percent of total
> Divide each row by the sum of its own group, without losing any row.
& grid: category, product, sales, share | Tech, A, 60, 60% | Tech, B, 40, 40% | Home, C, 50, 100%
~~~sql
SELECT category, name, price,
       ROUND(100.0 * price / SUM(price) OVER (PARTITION BY category), 1) AS pct,
       ROUND(price - AVG(price) OVER (PARTITION BY category), 1) AS vs_mean
FROM products ORDER BY category, price DESC LIMIT 6;
SELECT department, name, salary FROM (
  SELECT *, AVG(salary) OVER (PARTITION BY department) AS m FROM employees) WHERE salary > m;
~~~
% A pizza for each table. You ask how much of your table's pizza you have eaten, not of all pizzas.
! You cannot use a window function in WHERE. Put the query into brackets or a CTE and filter outside.
? How would it look without windows? || A GROUP BY for the sums, then a join back to all rows. It works, but you read the table twice and write twice as much.
@ What does PARTITION BY category do in a sum? | Adds up inside each category | Filters | Sorts | Joins || Each row sees only its group.
@ What is the sum of all shares in a group? | 100% | 1% | The mean | It depends || All parts of one thing.
@ Where do you filter by a window result? | In an outer query | In WHERE of the same query | In FROM | In ON || Windows are worked out after WHERE.

=== s-datebucket | Weeks, months, quarters | 5 | date_trunc, strftime, week, quarter, group by month
> Bring each date to the beginning of its month or week, then group by that.
& flow: 2026-03-17 > month start 2026-03-01 > GROUP BY
SQLite uses «strftime» and «date», PostgreSQL and Snowflake use «DATE_TRUNC('month', d)».
~~~sql
SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS n FROM orders GROUP BY month;
SELECT date(order_date, 'weekday 0', '-6 days') AS monday, COUNT(*) AS n FROM orders GROUP BY monday ORDER BY monday LIMIT 4;
SELECT 'Q' || ((CAST(strftime('%m', order_date) AS INT) + 2) / 3) AS quarter, ROUND(SUM(amount)) AS s FROM orders GROUP BY quarter;
SELECT CASE strftime('%w', order_date) WHEN '0' THEN 'weekend' WHEN '6' THEN 'weekend' ELSE 'week' END AS part, COUNT(*) FROM orders GROUP BY part;
~~~
% Receipts in twelve envelopes. You look at the month and throw it in.
! Group by year **and** month. Otherwise January 2025 and January 2026 land in the same envelope.
? What is the trouble with week numbers? || The last days of December can belong to week 1 of the next year, and in the US weeks begin on Sunday. Use the date of the Monday as the name of the week. Then it is clear.
@ What does DATE_TRUNC('month', '2026-03-17') give? | 2026-03-01 | 2026-03 | 17 | 2026-03-31 || The first day of the month.
@ Why not only the month number? | Different years get mixed | It is too short | It is text | It sorts badly || March is in every year.
@ In which quarter is August? | 3 | 2 | 4 | 8 || July to September.

=== s-dedupe | Deleting doubles in a table | 5 | delete duplicates, row_number, rowid, unique
> Number equal rows, keep number 1, delete the rest, and then forbid new doubles.
& flow: look > number > copy the bad ones > delete > UNIQUE
~~~sql
CREATE TABLE mails (id INTEGER PRIMARY KEY, mail TEXT, city TEXT);
INSERT INTO mails (mail, city) VALUES ('ana@x.com', 'A'), ('leo@x.com', 'B'), ('Ana@x.com', 'A'), ('ana@x.com', 'C');
SELECT lower(mail) AS m, COUNT(*) AS n FROM mails GROUP BY m HAVING n > 1;
DELETE FROM mails WHERE id IN (
  SELECT id FROM (SELECT id, ROW_NUMBER() OVER (PARTITION BY lower(mail) ORDER BY id DESC) AS rn FROM mails) WHERE rn > 1);
SELECT * FROM mails;
CREATE UNIQUE INDEX one_mail ON mails (lower(mail));
DROP TABLE mails;
~~~
% Three copies of the same key on the hook. You keep the newest and throw the others away.
! Write the SELECT first and look at what would be deleted. Then change SELECT to DELETE.
? Why a unique index at the end? || Because otherwise you do the same work again next month. The database then refuses the second row at the door.
@ Which row stays with ORDER BY id DESC and rn = 1? | The newest | The oldest | Any | None || The largest id comes first.
@ What do you run before a DELETE? | The same condition as a SELECT | DROP TABLE | Nothing | VACUUM || You see what will go.
@ What stops new doubles? | A UNIQUE rule | A comment | A backup | ORDER BY || Refused at the door.

=== s-textclean | Cleaning text in SQL | 5 | trim, lower, replace, substr, split
> TRIM takes away spaces, LOWER makes small letters, REPLACE swaps signs.
& flow: " Ana@X.com " > TRIM > LOWER > "ana@x.com"
~~~sql
SELECT LOWER(TRIM('  Ana@X.com ')) AS mail, REPLACE('+1 (512) 555', ' ', '') AS phone;
SELECT DISTINCT substr(email, instr(email, '@') + 1) AS domain FROM customers WHERE email IS NOT NULL ORDER BY domain;
SELECT name, UPPER(substr(name, 1, 1)) || LOWER(substr(name, 2)) AS nice, length(name) AS n FROM customers LIMIT 3;
SELECT printf('%05d', 42) AS padded, 'a' || 'b' AS joined;
~~~
% Washing vegetables before cooking. Nobody sees it later, but everyone would taste it if you forgot.
! A function around a column in WHERE or ON switches off the index. Better clean the column once and store it.
? How do you split "Austin, TX"? || Find the comma with instr (or POSITION, STRPOS), take the left part and the right part. PostgreSQL has SPLIT_PART, others SPLIT.
@ What does TRIM do? | Takes away spaces at the ends | All spaces | Cuts to 10 letters | Makes small letters || Spaces inside stay.
@ 'Ana ' = 'Ana' is | false in many databases | always true | an error | NULL || The blank at the end counts.
@ Which function takes a piece out of a text? | SUBSTR | TRIM | LENGTH | LOWER || Text, start, number of signs.

=== s-anti | What is not there? Finding what is missing | 5 | anti join, not exists, missing, except
> The most interesting rows are often the ones that do not exist.
& venn: all customers | ordered in May | both
Three ways: LEFT JOIN with IS NULL, NOT EXISTS, or EXCEPT.
~~~sql
SELECT name FROM customers c WHERE NOT EXISTS
  (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) ORDER BY name;
SELECT name FROM products WHERE product_id NOT IN (SELECT product_id FROM order_items);
SELECT customer_id FROM logins EXCEPT SELECT customer_id FROM orders;
WITH RECURSIVE n(i) AS (SELECT 101 UNION ALL SELECT i + 1 FROM n WHERE i < 140)
SELECT COUNT(*) AS missing_numbers FROM n WHERE i NOT IN (SELECT order_id FROM orders);
~~~
% The teacher counts heads: who is **not** here? For that she needs the list of all.
! NOT IN gives no rows at all if the inner list has one NULL. NOT EXISTS has no such trap.
? What do you always need? || A complete list to compare with: all customers, all days, all numbers. Without it you cannot see a gap.
@ Which way is safe with NULL? | NOT EXISTS | NOT IN | <> | LIKE || It only asks: is there a row?
@ What does A EXCEPT B give? | What is in A and not in B | Both | What is in B only | Doubles || Each value once.
@ What do you need to find missing days? | A list of all days | More data | An index | A chart || Compare with the calendar.

=== s-types | Column types in databases | 5 | data types, integer, numeric, varchar, timestamp, boolean
> Choose the type that allows only sensible values.
& grid: for ; type | money ; NUMERIC(10, 2) | names ; TEXT or VARCHAR | a moment ; TIMESTAMPTZ | yes or no ; BOOLEAN | ids ; BIGINT or UUID
~~~sql
SELECT typeof(1) AS a, typeof(1.5) AS b, typeof('1') AS c, typeof(NULL) AS d;
SELECT '10' < '9' AS as_text, CAST('10' AS INT) < CAST('9' AS INT) AS as_numbers;
SELECT 0.1 + 0.2 = 0.3 AS float_equal, (10 + 20) = 30 AS cents_equal;
CREATE TABLE t (n INTEGER) STRICT; INSERT INTO t VALUES ('42'); SELECT n, typeof(n) FROM t; DROP TABLE t;
~~~
% Egg box, bottle crate, envelope. The shape says what belongs in it.
! Never keep money as FLOAT. 0.1 + 0.2 is not exactly 0.3. Use NUMERIC or whole cents.
? Why is SQLite special? || It takes almost any value in any column, unless the table is STRICT. PostgreSQL refuses a text in a number column at once. Practise with both in mind.
@ Best type for money? | NUMERIC | FLOAT | TEXT | BOOLEAN || Exact to the cent.
@ '10' < '9' is true. Why? | Text is compared letter by letter | A mistake | 10 is smaller | NULL || 1 comes before 9.
@ A phone number should be | text | a whole number | a float | a date || Zeros and + at the start matter.

=== s-self-hier | Who is the boss of whom? | 5 | self join, employees, manager, hierarchy, tree
> A table can be joined to itself: once as the person, once as the boss.
& tree: Mara | Ken | Rosa | Ivan
Give the two roles two names. Otherwise nobody knows which "name" is meant.
~~~sql
SELECT e.name AS person, m.name AS boss FROM employees e
LEFT JOIN employees m ON m.emp_id = e.manager_id ORDER BY boss, person LIMIT 6;
SELECT e.name, e.salary, m.name AS boss, m.salary AS boss_salary
FROM employees e JOIN employees m ON m.emp_id = e.manager_id WHERE e.salary > m.salary;
SELECT m.name, COUNT(*) AS team FROM employees e JOIN employees m ON m.emp_id = e.manager_id GROUP BY m.emp_id ORDER BY team DESC;
~~~
% A class photo printed twice. On one you point at the child, on the other at the friend.
! The top boss has no boss. An inner join leaves this person out. Use LEFT JOIN.
? How do you get the boss of the boss? || Join a third time. If you do not know how many levels there are, use a recursive CTE.
@ Why two names for the same table? | To tell the roles apart | It is quicker | Because it is large | For the index || e is the person, m the boss.
@ Who disappears with an inner join? | The person without a boss | The youngest | Nobody | All managers || No partner, no row.
@ Which question needs a self join? | Who earns more than the own boss? | How many employees? | The mean salary? | Who is in sales? || Two rows of one table are compared.

=== s-casebands | Making groups with CASE | 5 | case, bucket, band, segment, group by case
> CASE puts a label on each row, and you group by the label.
& flow: age 27 > CASE > "20s" > GROUP BY
The first WHEN that fits wins. So begin with the narrowest or the highest.
~~~sql
SELECT CASE WHEN amount >= 100 THEN '3 large' WHEN amount >= 40 THEN '2 medium' ELSE '1 small' END AS size,
       COUNT(*) AS n, ROUND(SUM(amount)) AS s FROM orders GROUP BY size ORDER BY size;
SELECT (age / 10) * 10 AS decade, COUNT(*) AS n FROM customers GROUP BY decade ORDER BY decade;
SELECT name, CASE city WHEN 'Austin' THEN 'home' ELSE 'away' END AS place FROM customers ORDER BY name LIMIT 3;
~~~
% Sorting letters: "bills", "family", "adverts". One look, one box.
! Without ELSE everything that does not fit becomes NULL, and a nameless group appears.
? How do you sort the labels sensibly? || Put a number in front, or sort by MIN(amount). By the alphabet "large" comes before "medium" before "small", which is wrong in most cases.
@ Which WHEN counts if two fit? | The first | The last | Both | None || From top to bottom.
@ What is (37 / 10) * 10 with whole numbers? | 30 | 37 | 40 | 3.7 || The rest falls away.
@ What happens without ELSE? | NULL | 0 | An error | The last label || Unknown group.

=== s-avgtrap | The average that lies | 5 | average of averages, weighted, avg, ratio of sums
> Divide sum by sum. Do not take the average of ready-made averages or rates.
& grid: shop, visitors, buyers, rate | A, 10, 5, 50% | B, 990, 99, 10% | average of rates, , , 30% | ==true==, 1000, 104, ==10.4%==
~~~sql
WITH s(shop, visitors, buyers) AS (VALUES ('A', 10, 5), ('B', 990, 99))
SELECT ROUND(AVG(1.0 * buyers / visitors), 3) AS wrong, ROUND(1.0 * SUM(buyers) / SUM(visitors), 3) AS right_one FROM s;
SELECT ROUND(AVG(amount), 1) AS per_order,
       (SELECT ROUND(AVG(t), 1) FROM (SELECT SUM(amount) AS t FROM orders GROUP BY customer_id)) AS per_customer FROM orders;
~~~
% One tiny village and one large city each vote. If each has one voice, the village rules.
! "Average order" and "average per customer" are two different numbers. Say which one it is.
? When is the average of averages right? || When every group should count the same on purpose: "how does a typical shop do?" Then say so in the title.
@ What is the correct total rate? | Sum of buyers by sum of visitors | Mean of the rates | The largest rate | The median || Large shops count more.
@ Why is the wrong one 30%? | Both shops count the same | A mistake in SQL | Whole numbers | NULL || (50 + 10) / 2.
@ "Average per customer" needs | first a sum per customer | only AVG(amount) | a join with cities | LIMIT || Two steps.

=== s-seclast | The second largest, the nth, the median | 5 | second highest, nth, dense_rank, limit offset
> "The second highest" needs a decision: do equal values count once or twice?
& grid: salary, ROW_NUMBER, RANK, DENSE_RANK | 90, 1, 1, 1 | 90, 2, 1, 1 | 80, 3, 3, ==2== | 70, 4, 4, 3
~~~sql
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;
SELECT MAX(salary) AS second FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);
SELECT department, name, salary FROM (
  SELECT *, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r FROM employees)
WHERE r = 2 ORDER BY department;
SELECT (SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 99) AS nobody;
~~~
% Two runners share the gold medal. Is the next one second or third? At the Olympics: third, bronze.
! If there is no second value, the simple query gives no row. In brackets as a value it gives NULL.
? Why is this asked so often? || It shows if you ask back about ties, know windows, and think of the empty case. The answer itself is one line.
@ Salaries 90, 90, 80. The second highest with DENSE_RANK? | 80 | 90 | NULL | None || Equal ones share one place.
@ Which one leaves no gaps? | DENSE_RANK | RANK | ROW_NUMBER | NTILE || 1, 1, 2, 3.
@ What does OFFSET 1 LIMIT 1 give? | The second row | The first | Two rows | The last || It skips one.

=== s-lateral | For each row, its own little query | 6 | lateral, correlated subquery, top per row, cross apply
> LATERAL lets a subquery look at the current row of the table before it.
& flow: customer Ana > her 2 latest orders | customer Leo > his 2 latest orders
SQLite does not have LATERAL. A correlated subquery or ROW_NUMBER does the same.
~~~sql
-- PostgreSQL: SELECT c.name, o.* FROM customers c CROSS JOIN LATERAL (SELECT ... WHERE o.customer_id = c.customer_id ORDER BY order_date DESC LIMIT 2) o;
SELECT c.name, o.order_date, o.amount FROM customers c JOIN orders o ON o.order_id IN (
  SELECT order_id FROM orders x WHERE x.customer_id = c.customer_id ORDER BY x.order_date DESC, x.order_id DESC LIMIT 2)
ORDER BY c.name, o.order_date DESC LIMIT 5;
SELECT name, (SELECT MAX(amount) FROM orders o WHERE o.customer_id = c.customer_id) AS best FROM customers c ORDER BY best DESC LIMIT 3;
~~~
% A waiter goes from table to table and asks each one the same question, with their own names in it.
! For a million rows the inner query runs a million times. It needs an index on the column that connects them.
? When is it better than ROW_NUMBER? || When there are few outer rows and an index: the database picks 2 rows for each customer directly, and does not number millions first.
@ What can a correlated subquery see? | The row outside | Only itself | All databases | Nothing || It uses c.customer_id.
@ What does it need to be quick? | An index | DISTINCT | A view | More columns || It runs again for each row.
@ CROSS JOIN LATERAL and a customer without orders? | The customer disappears | NULL | An error | 0 || LEFT JOIN LATERAL ... ON true keeps them.

=== s-overlap | Overlapping times | 6 | overlap, interval, booking, range, concurrent
> Two periods overlap if each begins before the other one ends.
& cells: A A *A+B* *A+B* B B | from 3 to 4 both are there
In SQL: «a.start < b.end AND b.start < a.end». That one line covers all cases.
~~~sql
CREATE TABLE room (id INTEGER, who TEXT, s TEXT, e TEXT);
INSERT INTO room VALUES (1, 'Ana', '09:00', '10:00'), (2, 'Leo', '09:30', '11:00'), (3, 'Mei', '10:00', '10:30'), (4, 'Tom', '12:00', '13:00');
SELECT a.who, b.who AS with_whom FROM room a JOIN room b ON a.id < b.id AND a.s < b.e AND b.s < a.e;
WITH ev AS (SELECT s AS t, 1 AS d FROM room UNION ALL SELECT e, -1 FROM room)
SELECT t, SUM(d) OVER (ORDER BY t, d) AS at_once FROM ev ORDER BY t, d;
DROP TABLE room;
~~~
% Two friends in a café: they meet if each comes before the other has left.
! Decide if the end belongs to the period. Here it does not: 10:00 to 10:30 may follow 9:00 to 10:00.
? How do you find the busiest moment? || Turn each start into +1 and each end into -1, sort by time and add up. The largest running total is the answer. At the same moment take the -1 first.
@ When do two periods overlap? | Each begins before the other ends | Same start | Same length | Same day || One line for all cases.
@ Why a.id < b.id? | Each pair only once, and nobody with himself | To sort | For the index | It is quicker || Without it: A-B and B-A.
@ What do +1 and -1 give? | How many are there at once | The total time | The mean | The longest stay || A running count.

=== s-attribution | Attribution: thanks for which advert? | 5 | attribution, first touch, last touch, marketing, window
> First touch thanks the first contact, last touch the last one, linear shares it.
& grid: model, advert, mail, search | first, 100, 0, 0 | last, 0, 0, 100 | linear, 33, 33, 33
~~~sql
WITH t(u, day, ch) AS (VALUES (1, 1, 'advert'), (1, 3, 'mail'), (1, 5, 'search'), (2, 2, 'mail'), (2, 4, 'search'), (3, 1, 'advert')),
buy(u, day, eur) AS (VALUES (1, 6, 90), (2, 5, 60), (3, 1, 30)),
j AS (SELECT t.ch, b.eur, ROW_NUMBER() OVER (PARTITION BY t.u ORDER BY t.day) AS f,
             ROW_NUMBER() OVER (PARTITION BY t.u ORDER BY t.day DESC) AS l, COUNT(*) OVER (PARTITION BY t.u) AS n
      FROM t JOIN buy b ON b.u = t.u AND t.day <= b.day)
SELECT ch, SUM(CASE WHEN f = 1 THEN eur ELSE 0 END) AS first, SUM(CASE WHEN l = 1 THEN eur ELSE 0 END) AS last, SUM(1.0 * eur / n) AS linear FROM j GROUP BY ch;
~~~
% A goal in football: does it belong to the one who shot it, or also to the two who passed the ball?
! None of these models shows a cause. Someone who searches for your name wanted to buy anyway.
? How do you find out what an advert really brings? || Leave it out for a random part of the people or regions, and compare. That is an experiment, and it often tells another story.
@ What does last touch overrate? | Search, right before buying | The first advert | Nothing | Friends || The last step gets everything.
@ Why t.day <= b.day? | Only contacts before the purchase count | To sort | For the index | To round || Later ones cannot have helped.
@ What must be equal in all models? | The total in euros | Each channel | The first place | Nothing || It is only shared differently.

=== s-anomaly | Strange values with SQL | 6 | z-score, outlier, anomaly, iqr, window
> Compare each value with its own group, not with all.
& flow: value > minus the mean of the group > divided by the spread > more than 3? look at it
~~~sql
WITH s AS (SELECT category, name, price, AVG(price) OVER w AS m, AVG(price * price) OVER w AS m2 FROM products WINDOW w AS (PARTITION BY category))
SELECT category, name, price, ROUND((price - m) / SQRT(m2 - m * m), 1) AS z FROM s ORDER BY ABS((price - m) / SQRT(m2 - m * m)) DESC LIMIT 3;
WITH d AS (SELECT order_date AS day, amount, AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 7 PRECEDING AND 1 PRECEDING) AS before FROM orders)
SELECT day, amount, ROUND(before, 1) AS usual FROM d WHERE amount > 3 * before LIMIT 4;
~~~
% A two-metre man is not strange among basketball players. In a class of ten-year-olds he is.
! Leave the current row out of its own comparison, or a large value hides itself by pulling the mean up.
? What if there are only few values? || A group of 3 can never have a z above about 1.2. Then use a simple rule from people who know the business.
@ What is a z-score? | Distance from the mean in units of spread | The rank | The share | The difference in euros || 3 is far away.
@ Why "1 PRECEDING" at the end of the window? | So the row does not judge itself | It is faster | To sort | Because of NULL || Only the days before.
@ What do you do with a strange value? | Look at it and ask why | Delete it at once | Ignore it | Set it to 0 || It may be the best discovery.

=== s-merge-scd | Keeping the history: changes over time | 6 | scd, slowly changing dimension, valid from, valid to, history
> Do not overwrite. Close the old row and write a new one with its own dates.
& grid: customer, city, from, to | Ana, Austin, Jan 1, Mar 9 | Ana, Dallas, Mar 10, open
Then you can ask: where did Ana live when she bought this?
~~~sql
CREATE TABLE dim (who TEXT, city TEXT, f TEXT, t TEXT);
INSERT INTO dim VALUES ('Ana', 'Austin', '2026-01-01', '9999-12-31');
UPDATE dim SET t = '2026-03-10' WHERE who = 'Ana' AND t = '9999-12-31';
INSERT INTO dim VALUES ('Ana', 'Dallas', '2026-03-10', '9999-12-31');
WITH o(who, day, eur) AS (VALUES ('Ana', '2026-02-01', 10), ('Ana', '2026-03-10', 20))
SELECT o.*, d.city FROM o JOIN dim d ON d.who = o.who AND o.day >= d.f AND o.day < d.t;
DROP TABLE dim;
~~~
% An address book where you cross out the old address instead of using correction fluid.
! If you join only on the name, each order meets both rows and is counted twice. The dates belong into ON.
? Which types are there? || Type 1 overwrites, the past is lost. Type 2 adds a row, the full history. Type 3 has one extra column "previous". Most warehouses use type 2.
@ What does type 2 do? | Adds a new row with dates | Overwrites | Deletes | Adds a column for each change || All versions stay.
@ What does the date 9999-12-31 mean? | Still valid | A mistake | The end of the world | Unknown customer || Easier to compare than NULL.
@ What belongs into the join? | Key and date range | Only the key | Only the date | The city || One order, one version.

=== s-stats | Statistics inside SQL | 5 | variance, correlation, regression, sql statistics
> Averages of x, y, x times y and x squared are enough for spread, correlation and a line.
& flow: AVG(x), AVG(y), AVG(xy), AVG(xx) > covariance > slope
Large databases have «STDDEV», «CORR» and «REGR_SLOPE» built in. SQLite does not, so you see how it works.
~~~sql
WITH d(x, y) AS (SELECT c.age, SUM(o.amount) FROM customers c JOIN orders o USING (customer_id) GROUP BY c.customer_id),
m AS (SELECT COUNT(*) AS n, AVG(x) AS mx, AVG(y) AS my, AVG(x * y) AS mxy, AVG(x * x) AS mxx, AVG(y * y) AS myy FROM d)
SELECT n, ROUND(SQRT(myy - my * my), 1) AS spread, ROUND((mxy - mx * my) / SQRT((mxx - mx * mx) * (myy - my * my)), 2) AS corr,
       ROUND((mxy - mx * my) / (mxx - mx * mx), 2) AS slope FROM m;
~~~
% You do not need the whole orchestra to hear the tune. Five numbers carry it.
! With 9 customers a correlation says almost nothing. The database will not tell you that.
? Why do it in the database? || Because a billion rows should not travel to your laptop. Five sums travel easily. This is also how large systems train a linear model.
@ What do you need for the variance? | AVG(x) and AVG(x * x) | Only AVG(x) | MAX and MIN | The median || Mean of squares minus square of the mean.
@ Which can be put together from parts? | Sums | Medians | Ranks | Texts || So it works on many machines.
@ STDDEV_SAMP and STDDEV_POP differ by | dividing by n - 1 or n | nothing | the square | the sort || Sample or everything.

=== s-ab | Reading an A/B test with SQL | 5 | ab test, conversion, z test, experiment, assignment
> One row per person first, then compare the groups.
& grid: group, people, buyers, rate | A, 1000, 100, 10.0% | B, 1010, 131, 13.0%
~~~sql
WITH r(grp, n, x) AS (VALUES ('A', 1000, 100), ('B', 1010, 131)),
a AS (SELECT * FROM r WHERE grp = 'A'), b AS (SELECT * FROM r WHERE grp = 'B')
SELECT ROUND(1.0 * a.x / a.n, 3) AS pa, ROUND(1.0 * b.x / b.n, 3) AS pb,
  ROUND((1.0 * b.x / b.n - 1.0 * a.x / a.n) / SQRT((1.0 * (a.x + b.x) / (a.n + b.n)) * (1 - 1.0 * (a.x + b.x) / (a.n + b.n)) * (1.0 / a.n + 1.0 / b.n)), 2) AS z,
  ROUND((a.n - (a.n + b.n) / 2.0) / SQRT((a.n + b.n) / 4.0), 2) AS split_check FROM a, b;
SELECT customer_id, CASE WHEN (customer_id * 2654435761 % 4294967296) % 2 = 0 THEN 'A' ELSE 'B' END AS grp FROM customers LIMIT 5;
~~~
A z beyond about 2 would be rare by luck alone.
% Two fields, two seeds. You compare per field, not per ear of corn.
! If one person visits ten times, these are not ten independent people. Count people, not visits.
? What is the split check for? || If you planned 50 to 50 and got 60 to 40, something is broken in the assignment, and the result cannot be trusted, however nice it looks.
@ What is one row in the test table? | One person | One click | One day | One group || The unit that was assigned by chance.
@ z = 2.1 means | rare by luck alone | proven for ever | 10% better | a mistake || About 4 in 100 without an effect.
@ Planned half and half, got 700 to 300. What now? | Do not trust the test | Go on | Take the larger group | Divide by 2 || The assignment is broken.

=== s-udf | Generated columns and own functions | 5 | generated column, udf, function, computed
> A generated column is worked out by the database itself and can never be out of date.
& flow: price, quantity > total = price * quantity, always
~~~sql
CREATE TABLE line (price REAL, qty INTEGER, total REAL GENERATED ALWAYS AS (price * qty) STORED,
                   size TEXT AS (CASE WHEN qty > 10 THEN 'bulk' ELSE 'normal' END));
INSERT INTO line (price, qty) VALUES (2.5, 4), (1, 20);
UPDATE line SET qty = 12 WHERE price = 2.5;
SELECT * FROM line;
DROP TABLE line;
~~~
In PostgreSQL you can write functions with CREATE FUNCTION, in BigQuery and Snowflake also in Python or JavaScript.
% A price tag that calculates itself. Nobody can forget to change it.
! An own function in Python for each row can be a hundred times slower than normal SQL. First look for a built-in way.
? STORED or VIRTUAL? || Stored takes room and is written with the row. Virtual is worked out when you read. Both can have an index in most databases.
@ What is good about a generated column? | It always fits the others | It is random | It is secret | It is larger || Nobody has to update it.
@ What are own functions often bad for? | Speed | Names | Safety of types | Sorting || The database cannot look inside.
@ Can you write into a generated column? | No | Yes | Only once | Only NULL || It follows from the others.

=== s-fulltext | Searching in long texts | 5 | full text search, fts, match, inverted index, bm25
> A full-text index is like the index at the end of a book: word → pages.
& grid: word, where | battery, 3 8 12 | broken, 8 | ==both==, ==8==
~~~sql
WITH docs(id, t) AS (VALUES (1, 'the battery is great'), (2, 'screen broken after a week'), (3, 'battery broken, battery hot'))
SELECT id, t, (length(t) - length(replace(t, 'battery', ''))) / 7 AS hits FROM docs WHERE t LIKE '%battery%' ORDER BY hits DESC;
-- PostgreSQL: SELECT * FROM docs WHERE to_tsvector('english', t) @@ websearch_to_tsquery('english', 'broken battery');
-- SQLite:     CREATE VIRTUAL TABLE d USING fts5(t); SELECT * FROM d WHERE d MATCH 'broken AND battery' ORDER BY rank;
~~~
It also knows that "batteries" belongs to "battery", and it can sort by how well a text fits.
% You do not read the whole cookbook to find "cinnamon". You look at the last pages.
! LIKE '%word%' reads everything, finds "scar" in "oscar", and cannot sort by quality.
? Full text or vectors? || Full text finds exact words, names and numbers. Vectors find the same meaning in other words. Good search uses both and mixes the lists.
@ What does an inverted index store? | Word → texts | Text → words | Only dates | Pictures || Like at the end of a book.
@ Why is LIKE '%x%' slow? | It reads every text | It sorts | It locks | It counts || No index can help.
@ What is BM25? | A score for how well a text fits | A file | A database | A type || Rare words count more.

=== s-perm | Who may see what? Rights | 5 | grant, revoke, role, row level security, least privilege
> Give rights to roles, and give people roles. Always as little as is needed.
& tree: database | analyst: may read reports | app: may read and write orders | admin: may change tables
~~~sql
-- PostgreSQL:
-- CREATE ROLE analyst; GRANT SELECT ON sales_view TO analyst; GRANT analyst TO ana;
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY own_city ON orders USING (city = current_setting('app.city'));
CREATE VIEW customers_safe AS
SELECT customer_id, city, (age / 10) * 10 AS decade, substr(email, instr(email, '@')) AS domain FROM customers;
SELECT * FROM customers_safe LIMIT 3;
DROP VIEW customers_safe;
~~~
% Hotel keys: guests open their room, cleaners all rooms, and only one person has the safe.
! An analyst with write access will one day run UPDATE without WHERE. Not from bad will. On a Friday.
? What is row level security? || The database itself adds a filter to each query, depending on who asks. So the shop in Dallas cannot see Austin, not even with a very clever query.
@ Who should get rights? | Roles | Each person alone | Everybody | Nobody || People come and go, roles stay.
@ What is least privilege? | Only the rights you need | No rights | All rights | Rights for a day || Less can go wrong.
@ How can you hide a column? | A view without it | A comment | A small font | Sorting || Give rights on the view only.

=== s-debugquery | Finding the mistake in a long query | 5 | debugging, step by step, sanity check, test query
> Take it apart from the inside, and check the number of rows at each step.
& flow: FROM alone: 40 rows > + JOIN: 58 ! > here it is
~~~sql
SELECT 'orders' AS step, COUNT(*) AS n FROM orders
UNION ALL SELECT 'paid', COUNT(*) FROM orders WHERE status = 'paid'
UNION ALL SELECT 'with items', COUNT(*) FROM orders o JOIN order_items i USING (order_id) WHERE status = 'paid'
UNION ALL SELECT 'different orders', COUNT(DISTINCT o.order_id) FROM orders o JOIN order_items i USING (order_id) WHERE status = 'paid';
SELECT * FROM orders WHERE customer_id = 1 ORDER BY order_date LIMIT 3;   -- one person you can check by hand
~~~
% The light does not work. You check the bulb, then the switch, then the fuse. Not all at once.
! A query without an error message is not a correct query. It only means that the grammar was right.
? What are the five usual suspects? || A join that doubles rows, NULL in a comparison, a filter in the wrong place, whole-number division, and the end of a date range.
@ What do you check first? | The number of rows per step | The font | The names | The server || Where does it jump?
@ How do you test a total? | Work it out by hand for one customer | Run it again | Ask a colleague's opinion | Trust it || Small and exact.
@ No error message means | the grammar is right | the result is right | it is fast | the data is right || More it does not say.

=== s-metrics | Active users: day, week, month | 5 | dau, mau, wau, stickiness, active users
> DAU counts different people per day, MAU per month. DAU by MAU shows how often they come back.
& flow: logins > different people per day > mean > divided by people per month
~~~sql
SELECT login_date, COUNT(DISTINCT customer_id) AS dau FROM logins GROUP BY login_date ORDER BY login_date LIMIT 4;
WITH d AS (SELECT strftime('%Y-%m', login_date) AS m, login_date, COUNT(DISTINCT customer_id) AS dau FROM logins GROUP BY m, login_date),
     mau AS (SELECT strftime('%Y-%m', login_date) AS m, COUNT(DISTINCT customer_id) AS n FROM logins GROUP BY m)
SELECT mau.m, n AS mau, ROUND(SUM(1.0 * dau) / 30, 2) AS mean_dau, ROUND(SUM(1.0 * dau) / 30 / n, 2) AS stickiness FROM mau JOIN d USING (m) GROUP BY mau.m;
SELECT a.login_date AS day, COUNT(DISTINCT b.customer_id) AS last_7_days FROM (SELECT DISTINCT login_date FROM logins) a
JOIN logins b ON b.login_date > date(a.login_date, '-7 days') AND b.login_date <= a.login_date GROUP BY day LIMIT 3;
~~~
% A café: how many guests per day, how many different faces per month, and who is a regular?
! You cannot add up daily users to monthly users. The same person comes on many days.
? Why divide by 30 and not by the number of days with data? || Days without any login count as zero. If you leave them out, the average looks better than life is.
@ DAU 50 and MAU 200 give a stickiness of | 0.25 | 4 | 150 | 0.5 || A user comes on about 7 of 30 days.
@ Can you add up 30 DAUs to get MAU? | No, people repeat | Yes | Only in May | Only with DISTINCT || You need the raw rows.
@ What is one active user? | You must define it | Always a login | A click | A purchase || Login, or something useful done?

=== s-qualify | Shortcuts in modern databases | 5 | qualify, snowflake, bigquery, except, group by all, dialect
> Each database has its own shortcuts. The ideas are the same.
& grid: idea ; standard way ; shortcut | filter by window ; outer query ; QUALIFY rn = 1 | all but one column ; write all names ; SELECT * EXCEPT (x) | group by the rest ; write all names ; GROUP BY ALL
~~~sql
-- Snowflake, BigQuery, DuckDB:
-- SELECT * FROM orders QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;
-- SELECT city, status, COUNT(*) FROM t GROUP BY ALL;
-- the way that works everywhere:
SELECT customer_id, order_date, amount FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn FROM orders)
WHERE rn = 1 ORDER BY customer_id LIMIT 3;
SELECT sqlite_version() >= '3.40' AS new_enough;
~~~
% Bread, pain, Brot. If you know what you want, you only need the local word.
! A query copied from the web may be for another database. Look which one, before you search for the mistake for an hour.
? What differs most? || Dates first: DATE_TRUNC, DATE_DIFF, strftime. Then text joining, quotes (BigQuery uses other quotes for names), LIMIT or TOP, and whole-number division.
@ What does QUALIFY do? | Filters by a window function | Sorts | Checks rights | Counts || HAVING for windows.
@ How does SQL Server write LIMIT 5? | TOP 5 | FIRST | LIMIT 5 | MAX 5 || SELECT TOP 5 ...
@ What differs most between databases? | Date functions | SELECT | COUNT | WHERE || Always look them up.

=== s-cross | All combinations: CROSS JOIN | 6 | cross join, combinations, grid, cartesian
> CROSS JOIN puts every row of one table next to every row of the other.
& grid: , S, M, L | red, red S, red M, red L | blue, blue S, blue M, blue L
3 rows times 4 rows gives 12. That is useful for complete lists and dangerous for large tables.
~~~sql
WITH size(s) AS (VALUES ('S'), ('M'), ('L')), colour(c) AS (VALUES ('red'), ('blue')) SELECT c || ' ' || s AS shirt FROM colour CROSS JOIN size;
SELECT ci.city, p.category, COALESCE(ROUND(SUM(CASE WHEN o.order_id IS NOT NULL THEN i.quantity END)), 0) AS pieces
FROM (SELECT DISTINCT city FROM customers) ci CROSS JOIN (SELECT DISTINCT category FROM products) p
LEFT JOIN customers c ON c.city = ci.city LEFT JOIN orders o ON o.customer_id = c.customer_id
LEFT JOIN order_items i ON i.order_id = o.order_id AND i.product_id IN (SELECT product_id FROM products WHERE category = p.category)
GROUP BY ci.city, p.category ORDER BY pieces LIMIT 4;
~~~
% Three shirts and four trousers: how many different ways can you get dressed? Twelve.
! If you forget the ON, you get a cross join by accident: a million times a million rows, and a phone call from the admin.
? What is it good for in reports? || To get a row for every pair, also for pairs that never happened. Then join the real data to it and fill the gaps with 0.
@ How many rows do 5 and 6 rows give? | 30 | 11 | 6 | 5 || Each with each.
@ When is it useful? | For complete grids | For finding one customer | For sorting | For deleting || All cities with all months.
@ What happens if ON is forgotten? | Every row meets every row | No rows | An error always | The first row only || Often by mistake.

=== s-nullorder | NULL in sorting, groups and joins | 6 | null, nulls last, group by null, is distinct from
> NULL is not equal to NULL, but GROUP BY and DISTINCT put them into one pile.
& grid: where ; what happens | WHERE x = NULL ; never true | GROUP BY x ; one group | COUNT(x) ; not counted | JOIN ON a = b ; no match | ORDER BY x ; first or last, it depends
~~~sql
SELECT email IS NULL AS no_mail, COUNT(*) AS n FROM customers GROUP BY no_mail;
SELECT name, email FROM customers ORDER BY email NULLS LAST LIMIT 2;
SELECT NULL = NULL AS equal, NULL IS NULL AS is_null, NULL IS NOT DISTINCT FROM NULL AS same;
SELECT COUNT(*) AS n FROM customers WHERE email <> 'ana@site.org';
SELECT COUNT(*) AS n FROM customers WHERE email IS DISTINCT FROM 'ana@site.org';
~~~
% Two sealed envelopes. Do they hold the same letter? You cannot say yes, and you cannot say no.
! «email <> 'x'» also loses all rows without an email. Add «OR email IS NULL».
? How do you join on columns that can be NULL? || With IS NOT DISTINCT FROM, or in MySQL with <=>. But first ask if two unknown things should really be a pair.
@ What is NULL = NULL? | NULL | True | False | An error || Unknown.
@ How many groups do three NULLs make? | One | Three | None | It depends on the day || GROUP BY puts them together.
@ WHERE city <> 'A' leaves out | A and NULL | only A | only NULL | nothing || Unknown is not "different".

=== s-returning | UPDATE and DELETE with care | 5 | update, delete, returning, transaction, rollback
> First SELECT, then BEGIN, then UPDATE, look, and only then COMMIT.
& flow: SELECT the rows > BEGIN > UPDATE > look > COMMIT or ROLLBACK
~~~sql
BEGIN;
UPDATE products SET price = ROUND(price * 1.1, 2) WHERE category = 'Stationery' RETURNING name, price;
SELECT COUNT(*) AS changed FROM products WHERE category = 'Stationery';
ROLLBACK;
SELECT name, price FROM products WHERE category = 'Stationery' LIMIT 2;
BEGIN; DELETE FROM orders; SELECT COUNT(*) AS oh_no FROM orders; ROLLBACK;
SELECT COUNT(*) AS saved FROM orders;
~~~
RETURNING shows at once which rows were changed.
% Pencil first, ink later. ROLLBACK is the eraser.
! UPDATE without WHERE changes every row. Some people write the WHERE first and go back to the beginning.
? What does a soft delete do? || It sets a column deleted_at instead of deleting. You can undo it, but every query must leave these rows out, and personal data that must go is still there.
@ What does ROLLBACK do? | Takes back everything since BEGIN | Saves | Deletes | Repeats || As if nothing had happened.
@ What do you do before an UPDATE? | SELECT with the same WHERE | DROP | Restart | Nothing || See which rows are meant.
@ When does nothing help any more? | After COMMIT | After BEGIN | After SELECT | After ROLLBACK || Then only a backup.

=== s-metadata | Finding your way in a strange database | 6 | information_schema, schema, describe, explore
> Ask the database itself: which tables, which columns, how many rows, since when?
& flow: list of tables > columns > ten rows > number and dates > keys
In most databases the answers are in «information_schema». SQLite has «sqlite_master» and «pragma».
~~~sql
SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name LIMIT 8;
SELECT m.name AS tab, p.name AS col, p.type FROM sqlite_master m, pragma_table_info(m.name) p WHERE p.name LIKE '%customer_id%';
SELECT COUNT(*) AS n, COUNT(DISTINCT order_id) AS ids, MIN(order_date) AS since, MAX(order_date) AS until FROM orders;
~~~
% A new city: first the map, then a walk, then you ask someone who lives there.
! Table names lie. "orders_new_final" can be five years old. Look at the newest date in it.
? How do you find out which table is the right one? || See which one the most important dashboard uses, look at the newest date, and ask the owner. Ten minutes of asking beat a day of guessing.
@ Where are names of tables and columns? | information_schema | In the first row | In a text file | Nowhere || A table about tables.
@ How do you see if order_id is a key? | COUNT(*) equals COUNT(DISTINCT order_id) | It is the first column | It has "id" in its name | Sort it || Each only once.
@ What does the newest date tell you? | If the table is still filled | The number of rows | The owner | The size || Old tables stay around for years.

=== s-hist | Histograms and percentiles in one go | 5 | histogram, percentile, ntile, percent_rank, width_bucket
> Round each value down to its bucket, then count.
& bars: 0 to 40 15 | 40 to 80 13 | 80 to 120 8 | 120 to 160 4
~~~sql
SELECT CAST(amount / 40 AS INT) * 40 AS from_, COUNT(*) AS n, printf('%.*c', COUNT(*), '#') AS bar FROM orders GROUP BY from_;
SELECT quarter, MIN(amount) AS low, MAX(amount) AS high FROM (SELECT amount, NTILE(4) OVER (ORDER BY amount) AS quarter FROM orders) GROUP BY quarter;
SELECT amount FROM (SELECT amount, PERCENT_RANK() OVER (ORDER BY amount) AS p FROM orders) WHERE p >= .9 ORDER BY amount LIMIT 1;
~~~
PostgreSQL and others know «PERCENTILE_CONT(0.9) WITHIN GROUP (ORDER BY amount)».
% Coins in glasses: ones, twos, fives. The height of each glass tells the story.
! Empty buckets do not appear. A gap in the data looks like neighbours in the table.
? Why look at the 90th percentile? || The average hides the unhappy ones. "90% of the orders arrive within 4 days" is a promise people can feel.
@ Bucket of 87 with width 40? | 80 | 87 | 40 | 2 || 87 / 40 is 2, times 40.
@ What does NTILE(4) do? | Four groups of equal size | Four equal widths | Every fourth row | The fourth row || Quarters.
@ "p90 is 120" means | 90% are 120 or less | 90 orders | The mean is 120 | 10% are below || The upper tenth is above.

=== s-session | From clicks to visits in SQL | 5 | session, lag, gap, sum over, clickstream
> Look at the time since the last click. A long pause begins a new visit.
& flow: LAG: time before > pause > over 30 minutes?: 1, else 0 > running sum = number of the visit
~~~sql
WITH e(u, t) AS (VALUES ('a', 600), ('a', 604), ('a', 700), ('a', 705), ('b', 610)),
p AS (SELECT u, t, CASE WHEN t - LAG(t) OVER (PARTITION BY u ORDER BY t) <= 30 THEN 0 ELSE 1 END AS fresh FROM e),
s AS (SELECT u, t, SUM(fresh) OVER (PARTITION BY u ORDER BY t) AS visit FROM p)
SELECT u, visit, COUNT(*) AS clicks, MAX(t) - MIN(t) AS minutes FROM s GROUP BY u, visit;
~~~
% Footprints in the snow. After a long gap somebody else has begun, or the same person came back.
! The first click has nothing before it. LAG gives NULL, and the ELSE makes it a new visit. That is right here.
? Which pattern is behind this? || "Mark the start, then add up the marks." It works for visits, streaks, periods of the same status, and everything that has a beginning but no name.
@ What does LAG give? | The value of the row before | The next value | The largest | The pause || In the order you choose.
@ What makes the number of the visit? | The running sum of the marks | COUNT(*) | RANK | DISTINCT || Each 1 begins the next.
@ Limit 30 minutes, clicks at 0, 20, 45, 100. Visits? | 2 | 1 | 3 | 4 || Pauses 20, 25, 55.

=== s-pathrec | Trees and paths with recursion | 5 | recursive cte, path, bill of materials, graph, depth
> Begin with the top, add the children again and again, and carry the path with you.
& tree: bike | wheel x2: spoke x32, tyre x1 | frame
~~~sql
WITH RECURSIVE part(whole, piece, n) AS (VALUES ('bike', 'wheel', 2), ('bike', 'frame', 1), ('wheel', 'spoke', 32), ('wheel', 'tyre', 1)),
t(piece, n, path) AS (
  SELECT 'bike', 1, 'bike'
  UNION ALL SELECT p.piece, t.n * p.n, t.path || ' > ' || p.piece FROM t JOIN part p ON p.whole = t.piece
  WHERE instr(t.path, p.piece) = 0          -- no going round in circles
) SELECT piece, n, path FROM t ORDER BY path;
WITH RECURSIVE up AS (SELECT emp_id, name, manager_id, 0 AS lvl FROM employees WHERE name = 'Ivan'
  UNION ALL SELECT m.emp_id, m.name, m.manager_id, lvl + 1 FROM employees m JOIN up ON m.emp_id = up.manager_id) SELECT name, lvl FROM up;
~~~
% A Russian doll: open, look inside, open the next one, until there is none left.
! If the data has a circle, the query never ends. Keep the path and check it, or limit the depth.
? How do you add up the prices of a whole tree? || Multiply the numbers along the path, as here, then join the prices to the last pieces and add up.
@ What is the first part of a recursive CTE? | The starting rows | The end | The sort | The sum || The second part uses them again and again.
@ When does it stop? | When no new rows come | After 10 rounds | Never | At COMMIT || No children left.
@ How many spokes has a bike here? | 64 | 32 | 2 | 34 || 2 · 32.

=== s-incremental | Only the new rows: incremental loading | 5 | incremental, watermark, idempotent, load, merge
> Remember how far you have come, and next time take only what is newer.
& cycle: read the mark > take newer rows > write or replace > move the mark
~~~sql
CREATE TABLE sales_day (day TEXT PRIMARY KEY, eur REAL);
INSERT INTO sales_day SELECT order_date, SUM(amount) FROM orders WHERE order_date < '2026-06-15' GROUP BY order_date;
INSERT INTO sales_day SELECT order_date, SUM(amount) FROM orders
WHERE order_date >= date((SELECT MAX(day) FROM sales_day), '-3 days') GROUP BY order_date
ON CONFLICT (day) DO UPDATE SET eur = excluded.eur;
SELECT (SELECT SUM(eur) FROM sales_day) AS loaded, (SELECT SUM(amount) FROM orders) AS truth, (SELECT MAX(day) FROM sales_day) AS mark;
DROP TABLE sales_day;
~~~
% A bookmark. You do not begin the novel again each evening. But you read the last page once more.
! Some rows arrive late. Always go back a few days and replace them, or they are missing for ever.
? What does idempotent mean here? || Running the job twice gives the same result as running it once. Insert-or-replace has this property, plain INSERT does not. Then you can simply start it again after a failure.
@ What is a watermark? | How far you have loaded | A password | The number of rows | A backup || Usually the newest date.
@ Why go back three days? | For late rows | For luck | To save time | For the index || They are replaced, not doubled.
@ The job ran twice. With ON CONFLICT DO UPDATE the result is | the same | doubled | empty | random || Idempotent.

=== s-indexuse | Why is my index not used? | 6 | index, sargable, function, leading column, explain
> An index helps only if the column stands alone on one side.
& vs: No index: WHERE strftime('%Y', d) = '2026' | Index: WHERE d >= '2026-01-01' AND d < '2027-01-01'
An index on (city, age) helps for city, and for city with age, but not for age alone.
~~~sql
CREATE INDEX i_day ON orders (order_date); CREATE INDEX i_two ON customers (city, age);
EXPLAIN QUERY PLAN SELECT amount FROM orders WHERE strftime('%m', order_date) = '03';
EXPLAIN QUERY PLAN SELECT amount FROM orders WHERE order_date >= '2026-03-01' AND order_date < '2026-04-01';
EXPLAIN QUERY PLAN SELECT city, age FROM customers WHERE city = 'Austin' AND age > 30;
EXPLAIN QUERY PLAN SELECT name FROM customers WHERE age > 30;
DROP INDEX i_day; DROP INDEX i_two;
~~~
% A phone book sorted by last name, then first name. Try to find all people called "Maria".
! Too many indexes slow down every INSERT, because each one has to be updated.
? What is a covering index? || All columns the query needs are in the index itself, so the table is not touched at all. The plan says "COVERING INDEX".
@ Which condition can use the index on d? | d >= '2026-01-01' | YEAR(d) = 2026 | d + 1 > x | LOWER(d) = 'x' || The column stands alone.
@ Index on (a, b). Which question is not helped? | b = 5 | a = 1 | a = 1 AND b = 5 | a = 1 ORDER BY b || The first column is missing.
@ What do you look for in the plan? | SEARCH instead of SCAN | SCAN instead of SEARCH | The number 0 | The word SLOW || SCAN reads everything.

=== s-planwarehouse | Paying for what you read: partitions and clusters | 6 | partition pruning, clustering, bigquery, snowflake, cost
> In the cloud you often pay for the bytes that are read. Read fewer columns and fewer days.
& bars: SELECT *, all days 100 | 3 columns, all days 12 | 3 columns, one day 1
Tables are cut into parts, usually by day. A filter on that column lets the database skip all other parts.
~~~sql
-- BigQuery: CREATE TABLE sales PARTITION BY day CLUSTER BY city AS SELECT ...;
-- cheap:    SELECT city, SUM(eur) FROM sales WHERE day >= '2026-06-01' GROUP BY city;
WITH part(day, gb) AS (VALUES ('05', 40), ('06', 40), ('07', 40)), col(c, share) AS (VALUES ('city', .05), ('eur', .05), ('rest', .9))
SELECT 'SELECT *' AS q, SUM(gb * share) AS gb_read FROM part, col
UNION ALL SELECT 'two columns', SUM(gb * share) FROM part, col WHERE c <> 'rest'
UNION ALL SELECT 'two columns, one part', SUM(gb * share) FROM part, col WHERE c <> 'rest' AND day = '07';
~~~
% A taxi with the meter running. You do not ask the driver to pass through every street.
! LIMIT 10 does not make it cheaper. In many systems the whole column is read first.
? What is clustering good for? || Inside each part the rows are sorted, for example by city. The database knows the smallest and largest value of each block and skips blocks that cannot fit.
@ What is partition pruning? | Skipping parts that cannot fit | Deleting old data | Sorting | Making backups || The filter must be on the partition column.
@ What is the easiest saving? | Naming columns instead of * | LIMIT 1 | More indexes | Shorter names || Only these columns are read.
@ Best column for partitions of an event table? | The day | The user name | The text | A random number || Nearly each question has a date.

=== s-skewjoin | How a join works inside | 6 | hash join, merge join, nested loop, broadcast, skew
> Three ways: look up each one, sort both, or build a table of keys.
& grid: way ; good for | nested loop ; few rows and an index | merge join ; both already sorted | hash join ; large and not sorted
~~~sql
EXPLAIN QUERY PLAN SELECT c.name FROM orders o JOIN customers c ON c.customer_id = o.customer_id WHERE o.order_id = 105;
WITH cost(a, b) AS (VALUES (1000000.0, 1000.0))
SELECT a * b AS every_pair, a * 10 AS nested_with_index, a + b AS hash_join, a * 20 + b * 10 + a + b AS sort_and_merge FROM cost;
SELECT customer_id, COUNT(*) AS n, ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER ()) AS pct FROM orders GROUP BY customer_id ORDER BY n DESC LIMIT 3;
~~~
On many machines, small tables are copied to all of them (broadcast). Two large ones must be sent around by key.
% Matching socks: take one and search the pile, sort both piles first, or lay out all left ones and go through the right ones.
! If one key has half of all rows, one machine does half of the work and all others wait. That is skew.
? What do you do about skew? || Handle the giant key separately, add a random digit to it on both sides, or leave out keys that mean "unknown". NULL and 0 are often the giants.
@ Which join suits two large unsorted tables? | Hash join | Nested loop | Cross join | None || Build a table from the smaller side.
@ What is a broadcast join? | The small table goes to every machine | A slow join | A join by radio | Sorting both || The large one stays where it is.
@ What is skew? | Some keys have far more rows | A sorted table | A broken index | Too many columns || One machine drowns.

=== s-concurrency | Two people at the same time | 6 | race condition, lost update, optimistic lock, select for update, isolation
> Read, calculate, write: if two do it at once, one change gets lost.
& flow: Ana reads 5 > Leo reads 5 > Ana writes 4 > Leo writes 4 > two sold, but only one counted
~~~sql
CREATE TABLE stock (item TEXT, n INTEGER, version INTEGER); INSERT INTO stock VALUES ('lamp', 5, 1);
UPDATE stock SET n = 4 WHERE item = 'lamp'; UPDATE stock SET n = 4 WHERE item = 'lamp';     -- both had read 5
SELECT n AS wrong FROM stock;
UPDATE stock SET n = 5; UPDATE stock SET n = n - 1 WHERE item = 'lamp' AND n > 0; UPDATE stock SET n = n - 1 WHERE item = 'lamp' AND n > 0;
SELECT n AS right_one FROM stock;
UPDATE stock SET n = 2, version = 2 WHERE item = 'lamp' AND version = 1; UPDATE stock SET n = 9, version = 2 WHERE item = 'lamp' AND version = 1;
SELECT n, version, changes() AS second_changed FROM stock; DROP TABLE stock;
~~~
% Two people edit the same paper copy at home. On Monday one of them has worked for nothing.
! A test on your computer never shows this. It appears on the day with many customers.
? Pessimistic or optimistic? || Pessimistic: lock the row while you work (SELECT ... FOR UPDATE), the others wait. Optimistic: nobody waits, but on writing you check if the version is still the same, and try again if not.
@ What is the simplest repair here? | SET n = n - 1 | SET n = 4 | Reading twice | Waiting || The database calculates on the newest value.
@ What does the version column show? | If someone was quicker | The age | The price | Who it was || Then the update finds no row.
@ What do you do if 0 rows were changed? | Read again and repeat | Nothing | Delete | Write anyway || Somebody else was first.

=== s-dimmodel | Facts and dimensions: a star for analysis | 6 | star schema, fact table, dimension, grain, kimball
> In the middle what happened, around it who, what, where and when.
& hub: sales: quantity, euros | date | customer | product | shop
First say in one sentence what one row of the fact table is: "one product on one receipt".
~~~sql
WITH fact AS (SELECT o.order_date AS day, o.customer_id, i.product_id, i.quantity, i.quantity * p.price AS eur
              FROM orders o JOIN order_items i USING (order_id) JOIN products p USING (product_id) WHERE o.status = 'paid'),
dim_date AS (SELECT DISTINCT day, strftime('%m', day) AS month, strftime('%w', day) IN ('0', '6') AS weekend FROM fact)
SELECT d.weekend, p.category, SUM(f.quantity) AS pieces, SUM(f.eur) AS eur
FROM fact f JOIN dim_date d USING (day) JOIN products p USING (product_id) GROUP BY 1, 2 ORDER BY 1, 4 DESC;
~~~
% A receipt in the middle of the table. Around it: the calendar, the customer card, the catalogue.
! Do not mix two grains in one fact table. A row with the shipping cost of the whole order next to single items will be counted several times.
? Why not simply one very wide table? || For a single report that is fine and quick, and column stores like it. The star keeps each fact in one place. Many teams keep the star and build wide tables from it.
@ What stands in the fact table? | Numbers and keys | Names and addresses | Pictures | Only dates || What happened and how much.
@ What do you decide first? | What one row is | The colours | The index | The names || The grain.
@ Where is the weekday stored? | In the date dimension | In the fact table | Nowhere | In the customer table || Together with holidays and business years.

=== s-costopt | Making a slow query fast | 5 | optimise, slow query, filter early, plan, materialize
> Find the step where most of the time goes, and give it less to do.
& flow: read the plan > biggest number of rows > filter earlier or add up earlier > measure again
~~~sql
CREATE TABLE big AS WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 20000) SELECT i, i % 9 + 1 AS customer_id, i % 100 AS x FROM n;
EXPLAIN QUERY PLAN SELECT * FROM big WHERE i = 5;
CREATE INDEX b_i ON big (i); EXPLAIN QUERY PLAN SELECT * FROM big WHERE i = 5;
-- first join 20,000 rows, then add up:   SELECT c.name, SUM(x) FROM big JOIN customers c USING (customer_id) GROUP BY c.name
-- first add up to 9 rows, then join:
SELECT c.name, s.t FROM (SELECT customer_id, SUM(x) AS t FROM big GROUP BY customer_id) s JOIN customers c USING (customer_id) ORDER BY t DESC LIMIT 2;
DROP TABLE big;
~~~
% A traffic jam. A wider road helps only at the narrowest place.
! Do not change five things at once. Afterwards you will not know what helped, and what did harm.
? Which tricks work most often? || Read only the needed columns, filter early, add up before joining, replace OR by UNION ALL, avoid functions on columns, store results that are needed often, and check that the statistics are up to date.
@ What do you do first? | Read the plan | Add an index | Buy a server | Rewrite all || Know where the time goes.
@ Why add up before the join? | Fewer rows to join | It looks better | It is required | To avoid NULL || 9 rows instead of 20,000.
@ Estimated 1 row, really 2 million. What is wrong? | Old statistics | The network | The names | Nothing || ANALYZE helps.

=== s-graphsql | Networks in SQL: friends of friends | 5 | graph, shortest path, recursive, friends, reachability
> A table of pairs is a network. Recursion walks along it, one step per round.
& hub: Ana | Leo: 1 step | Mei: 1 step | Tom: 2 steps, over Leo
~~~sql
WITH RECURSIVE e(a, b) AS (VALUES ('Ana', 'Leo'), ('Leo', 'Tom'), ('Ana', 'Mei'), ('Mei', 'Tom'), ('Tom', 'Zoe')),
both(a, b) AS (SELECT a, b FROM e UNION SELECT b, a FROM e),
walk(who, steps, path) AS (SELECT 'Ana', 0, 'Ana' UNION ALL
  SELECT b, steps + 1, path || '-' || b FROM walk JOIN both ON a = who WHERE instr(path, b) = 0 AND steps < 4)
SELECT who, MIN(steps) AS steps, path FROM walk GROUP BY who ORDER BY steps, who;
WITH e(a, b) AS (VALUES ('Ana', 'Leo'), ('Leo', 'Tom'), ('Ana', 'Mei'), ('Mei', 'Tom'), ('Tom', 'Zoe')), both AS (SELECT a, b FROM e UNION SELECT b, a FROM e)
SELECT x.a, y.b, COUNT(*) AS shared FROM both x JOIN both y ON x.b = y.a AND x.a < y.b GROUP BY 1, 2 HAVING shared > 1;
~~~
% "I know someone who knows someone." Two steps, and you have a plumber.
! The number of paths explodes. Limit the steps, or use a graph database for long walks.
? How do you suggest new friends? || Count the shared friends of two people who do not know each other yet. Exactly the second query, minus the pairs that already exist.
@ What does one round of the recursion do? | Goes one step further | Starts again | Sorts | Deletes || From everyone reached so far.
@ Why store both directions? | Friendship goes both ways | It is quicker | To sort | For luck || Otherwise you can walk only one way.
@ What does MIN(steps) give? | The shortest way | All ways | The longest way | The number of friends || In steps.

=== s-approx | Big questions, rough answers in SQL | 5 | approx_count_distinct, sampling, tablesample, hyperloglog
> If 1% off is fine, the answer can come a hundred times sooner.
& vs: Exact: COUNT(DISTINCT user); every value must be remembered | Rough: APPROX_COUNT_DISTINCT(user); a few kilobytes
~~~sql
CREATE TABLE ev AS WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 50000)
SELECT i, (i * 7919) % 12000 AS u, (i * 31) % 97 AS x FROM n;
SELECT ROUND(AVG(x), 2) AS exact, (SELECT ROUND(AVG(x), 2) FROM ev WHERE (i * 2654435761) % 4294967296 < 42949673) AS one_percent FROM ev;
SELECT COUNT(DISTINCT u) AS exact, (SELECT COUNT(DISTINCT u) * 16 FROM ev WHERE (u * 2654435761) % 16 = 3) AS from_a_16th FROM ev;
SELECT (SELECT COUNT(DISTINCT u) FROM ev WHERE (i * 2654435761) % 4294967296 < 268435456) * 16 AS wrong_way;
DROP TABLE ev;
~~~
% A cook tastes one spoon. For the number of different spices in the pot, though, one spoon is not enough.
! A sample is fine for means and shares. For "how many different" you must sample the users, not the rows.
? Why does hashing the user work? || All rows of one user land together, inside or outside the sample. So a sixteenth of the users is really a sixteenth, however often each one came.
@ What can you estimate from a sample of rows? | The mean | The number of different users | The maximum | The rarest value || Counts of different things need another way.
@ What does APPROX_COUNT_DISTINCT save? | Memory and time | Accuracy | Rows | Rights || The error is 1 to 2%.
@ When do you need the exact number? | For bills | For a trend | For a first look | For a dashboard of visitors || Money is not "about".

=== s-datediff | Days between two orders | 6 | date difference, julianday, datediff, interval, gap
> Subtract dates to get days, and use LAG to compare with the order before.
& grid: customer, order, before, days | Ana, Jan 10, , | Ana, Feb 3, Jan 10, 24 | Ana, Mar 6, Feb 3, 31
SQLite: julianday(a) - julianday(b). PostgreSQL: a - b. Snowflake and others: DATEDIFF('day', b, a).
~~~sql
WITH d AS (SELECT customer_id, order_date, julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS gap FROM orders)
SELECT customer_id, COUNT(*) AS n, ROUND(AVG(gap), 1) AS mean_gap, MAX(gap) AS longest FROM d GROUP BY customer_id HAVING n > 2 ORDER BY mean_gap LIMIT 4;
SELECT name, signup_date, CAST((julianday('2026-06-30') - julianday(signup_date)) / 7 AS INT) AS weeks FROM customers LIMIT 3;
SELECT date('2026-01-31', '+1 month') AS surprise, date('2026-03-31', 'start of month', '-1 day') AS end_of_feb;
~~~
% How long since you last saw the dentist? You need two dates, not one.
! A month has no fixed length. "One month after 31 January" is 3 March in SQLite and 28 February elsewhere.
? How do you use the gap? || If somebody usually comes every 20 days and has been away for 60, write to that person. The own rhythm says more than one limit for all.
@ What does julianday(a) - julianday(b) give? | Days | Months | Seconds | A date || Also with decimals.
@ What is the gap of the first order? | NULL | 0 | 1 | An error || There is nothing before it.
@ How do you find the last day of a month? | First day of the next month minus one day | Always 31 | Always 30 | MAX(day) || Works for February, too.

=== s-ratiochange | This month against last month | 5 | month over month, growth, lag, year over year
> One row per month, LAG for the month before, divide.
& plot: month; sales|sales: 1,115 2,290 3,462 4,468 5,406 6,649
~~~sql
WITH m AS (SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS s FROM orders GROUP BY month)
SELECT month, s, s - LAG(s) OVER w AS diff, ROUND(100.0 * (s - LAG(s) OVER w) / LAG(s) OVER w, 1) AS pct,
       ROUND(AVG(s) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS mean_3 FROM m WINDOW w AS (ORDER BY month);
WITH m AS (SELECT strftime('%m', order_date) AS month, SUM(amount) AS s FROM orders GROUP BY month)
SELECT month, s FROM (SELECT *, LAG(s) OVER (ORDER BY month) AS p FROM m) WHERE s < p;
~~~
% Marks on the door frame: not only how tall, but how much since last time.
! If a month is missing, LAG takes the one before that, and calls it "last month". Fill the gaps with a calendar first.
? How do you compare with last year? || LAG(s, 12), if no month is missing. Safer is a join on the month minus one year.
@ What do you divide by? | The earlier value | The later value | The mean | 100 || Change by the start.
@ What does WINDOW w AS (...) do? | Gives a window a name | Makes a table | Sorts the result | Filters || Write it once, use it often.
@ From 200 to 150 is | -25% | -33% | -50% | 25% || -50 by 200.

=== s-string-agg | Many rows into one line of text | 5 | group_concat, string_agg, listagg, array_agg
> GROUP_CONCAT joins the texts of a group into one, with commas between them.
& flow: three rows, Tech: Keyboard, Webcam, Headphones > STRING_AGG > "Headphones, Keyboard, Webcam"
In PostgreSQL it is called STRING_AGG, in Snowflake and Oracle LISTAGG.
~~~sql
SELECT category, GROUP_CONCAT(name, ', ') AS things FROM (SELECT * FROM products ORDER BY name) GROUP BY category;
SELECT c.name, GROUP_CONCAT(DISTINCT p.category) AS likes FROM customers c JOIN orders o USING (customer_id)
JOIN order_items i USING (order_id) JOIN products p USING (product_id) GROUP BY c.customer_id LIMIT 4;
~~~
% A shopping list on one line: milk, bread, salt.
! Do not store such lists in a table. You cannot search, join or count them well. They are for reading only.
? How do you turn it around? || Split the text into rows. PostgreSQL has string_to_table or unnest, Snowflake SPLIT_TO_TABLE, SQLite json_each with a small trick.
@ What does GROUP_CONCAT give for each group? | One text | One row per value | A number | A new table || All values in a line.
@ What is it called in PostgreSQL? | STRING_AGG | TEXT_SUM | JOIN_ALL | CONCAT_WS || Others say LISTAGG.
@ Where should such lists not go? | Into a stored table | Into a report | Onto a slide | Into a mail || One value for each cell.

=== s-privacy | Small groups give people away | 6 | privacy, small cells, suppression, k-anonymity, aggregate
> A report on groups can still tell on a single person, if the group is small.
& grid: department, people, mean salary | Data, 14, 118k | Legal, ==1==, ==146k==
Hide groups below a limit, often 5 or 10. And take care of subtraction: all minus the others is the hidden one.
~~~sql
SELECT department, COUNT(*) AS n, ROUND(AVG(salary)) AS mean FROM employees GROUP BY department;
SELECT CASE WHEN n >= 3 THEN department ELSE '(other)' END AS dep, SUM(n) AS people,
       CASE WHEN SUM(n) >= 3 THEN ROUND(SUM(s) / SUM(n)) END AS mean
FROM (SELECT department, COUNT(*) AS n, SUM(salary) AS s FROM employees GROUP BY department) GROUP BY dep;
SELECT city, (age / 20) * 20 AS band, COUNT(*) AS n FROM customers GROUP BY 1, 2 HAVING n < 2;
~~~
% "One of the teachers earns more than the head, I will not say who." There are two teachers.
! If you publish the total and all groups but one, the missing one can be worked out. Hide two, or join small ones.
? Is a limit of 5 enough? || Against curious looks, usually. Not against someone who asks many clever questions. Then you need noise and a budget, as in differential privacy.
@ What is the danger of a group with one person? | The mean is that person's value | The query is slow | The mean is wrong | None || Nothing is averaged.
@ Total 100, three of four groups published. The fourth is | easy to work out | secret | zero | unknown || Subtract.
@ What do you do with small groups? | Put them together or hide them | Delete the people | Show them in red | Round the names || "Other" is a good friend.

=== sx-think | Say it in words before you write SQL | 3 | query planning, natural language
> From which table? Which rows? In which groups? What do I want to see? Four answers, and the query is nearly written.
& flow: FROM: which table > WHERE: which rows > GROUP BY: per what > SELECT: what do I see > ORDER BY: in which order
Try it with this question: which three cities had the most orders over 50 dollars in May? From which table? orders. Which rows? May, and amount over 50. In which groups? Per city. What do I see? City and number of orders. In which order? Largest first, only three. Each answer is one line of the query. The database also works in roughly this order, which is why SELECT is written first but comes nearly last.
% Ordering in a foreign language: first think what you want, then look for the words.
! Beginning with SELECT and then not knowing what comes next. Begin with FROM.
? What if it becomes long? || Write each step as a WITH block and look at it by itself.
@ Which part do you think of first? | FROM | SELECT | LIMIT | ORDER BY || Without a table there is nothing to choose from.
@ "Only orders over 50 dollars" belongs in which part? | WHERE | GROUP BY | SELECT | LIMIT || It chooses single rows before they are grouped.
=== sx-alias-group | Can I use my new name in WHERE? | 3 | alias, order of execution, HAVING
> A name you create in SELECT does not exist yet in WHERE. In ORDER BY it does.
& flow: FROM > WHERE > GROUP BY > HAVING > SELECT (names are born here) > ORDER BY
~~~sql
WITH s(item, qty, price) AS (VALUES ('cup', 4, 5), ('rug', 1, 90), ('pen', 9, 1))
SELECT item, total FROM (SELECT item, qty * price AS total FROM s)
WHERE total > 10 ORDER BY total DESC;
~~~
The database works in this order: take the table, filter rows, build groups, filter groups, work out the columns, sort. The name «total» is born in the fifth step. WHERE is the second, so it cannot know it. The example wraps the query: inside, total is created, and outside it is an ordinary column. Cup gives 20, rug 90 and pen 9, so only rug and cup pass. A WITH block does the same and is easier to read.
% A baby has no name before it is born.
! Repeating the formula three times. Wrap the query once and use the name outside.
? Why does it sometimes work anyway? || Some databases, such as SQLite and DuckDB, are kind. Others are not. Write it so that it works everywhere.
@ Where may you surely use a new name? | In ORDER BY | In WHERE | In FROM | In ON || It comes after SELECT.
@ Which part runs before SELECT and can filter groups? | HAVING | ORDER BY | LIMIT | AS || It comes after GROUP BY and before SELECT.
=== sx-intdiv | Why is 1 / 2 zero? Whole numbers in SQL | 3 | integer division, CAST, rounding
> Two whole numbers divided give a whole number in many databases. Multiply by 1.0 first.
& vs: 1 / 2 ; 0 | 1.0 / 2 ; 0.5
~~~sql
SELECT 1 / 2 AS wrong, 1.0 / 2 AS right_one, ROUND(100.0 * 7 / 9, 1) AS percent;
~~~
The first column gives 0, the second 0.5 and the third 77.8. In the third, 100.0 comes first, so 100.0 times 7 is already a decimal number, and the division keeps the decimals. PostgreSQL, SQLite and SQL Server cut whole numbers like this. MySQL and BigQuery give 0.5 for 1 / 2. Since you often do not know which one you will meet, always write the decimal number. The remainder of a division has its own sign: 7 % 2 is 1.
% Sharing one apple between two children, but the knife is forbidden.
! A rate of 0 for everybody. Nobody wonders, because "it is a new campaign".
? Where does the 1.0 go? || At the front, before the division. (1 / 2) * 1.0 is too late.
@ What is 7 / 2 with whole numbers? | 3 | 3.5 | 4 | An error || The rest is thrown away.
@ Which one gives a correct percentage in every database? | 100.0 * a / b | a / b * 100 | (a / b) * 100.0 | 100 * (a / b) || The decimal number must come in before the division.
=== sx-countif | Counting only some rows | 3 | COUNT, CASE, FILTER, SUM of condition
> SUM over a condition counts the rows where it is true. So you get several counts in one row.
& grid: shop ; all ; large | A ; 3 ; 1 | B ; 2 ; 2
~~~sql
WITH o(shop, amount) AS (VALUES ('A', 5), ('A', 80), ('A', 7), ('B', 60), ('B', 99))
SELECT shop, COUNT(*) AS n, SUM(CASE WHEN amount > 50 THEN 1 ELSE 0 END) AS large,
       COUNT(*) FILTER (WHERE amount < 10) AS small
FROM o GROUP BY shop;
~~~
For each row, CASE gives 1 or 0. Adding them up counts the ones. Shop A has 5, 80 and 7, so there is one amount over 50 and two below 10. Shop B has two over 50 and none below 10. All counts come from one walk through the table, which is quicker than three queries. If you leave out ELSE, the other rows give NULL. Then COUNT works as well, because it skips NULL.
% A door counter with three buttons: child, adult, dog.
! COUNT(CASE WHEN ... THEN 1 ELSE 0 END). COUNT counts the zeros, too.
? What is FILTER? || The clearer form of the same. PostgreSQL, SQLite and DuckDB know it.
@ COUNT(x) counts what? | Rows where x is not NULL | All rows | Different values | Rows where x is 1 || Zero is not NULL.
@ How do you get the share of large orders? | AVG(CASE WHEN amount > 50 THEN 1.0 ELSE 0 END) | COUNT(amount > 50) | MAX(amount > 50) | SUM(amount) / 50 || The mean of ones and zeros is the share of ones.
=== sx-dateparts | Months without mixing the years | 3 | date_trunc, strftime, month
> Group by year and month together. "May" alone mixes all Mays.
& vs: GROUP BY month ; May 2025 and May 2026 in one pot | GROUP BY year-month ; 2025-05, 2026-05
~~~sql
WITH s(day, amount) AS (VALUES ('2025-05-03', 10), ('2026-05-01', 20), ('2026-05-30', 5))
SELECT strftime('%Y-%m', day) AS month, SUM(amount) AS total FROM s GROUP BY month ORDER BY month;
~~~
«strftime('%Y-%m', day)» cuts the date down to year and month. The result has two rows: 2025-05 with 10 and 2026-05 with 25. With only the month, you would get one row with 35, and nobody would notice that two years are mixed. This format also sorts itself. The year stands first, then the month with two digits, so the order of the text is the order in time.
% A photo album: "summer" or "summer 2026"?
! Sorting month names. April, August, December. Sort by the number.
? How is it written elsewhere? || date_trunc('month', day) in PostgreSQL and Snowflake, DATE_TRUNC(day, MONTH) in BigQuery.
@ What does '2026-05' sort correctly by? | As text, year first | By chance | By the month name | Not at all || That is why people write it like this.
@ Why is 2026-5 a bad way to write May? | As text it comes after 2026-12 | It is too short to read | SQL forbids it | It means the fifth day || Without the zero, 5 is compared with 1, and May lands behind December.
=== sx-between | The last day that disappears: BETWEEN and times | 3 | BETWEEN, timestamp, half-open interval
> BETWEEN '1 May' AND '31 May' ends at midnight at the start of the 31st. Write >= start AND < next month.
& vs: BETWEEN ; loses 31 May after 0:00 | >= and < ; complete
~~~sql
WITH o(t) AS (VALUES ('2026-05-01 09:00'), ('2026-05-31 18:30'), ('2026-06-01 00:00'))
SELECT SUM(t BETWEEN '2026-05-01' AND '2026-05-31') AS lost_one,
       SUM(t >= '2026-05-01' AND t < '2026-06-01') AS right_one FROM o;
~~~
The order of 31 May at 18:30 is later than the text '2026-05-31', which counts as midnight. So BETWEEN finds one row, and the second form finds two. If the column holds only dates without a time, BETWEEN is fine. The trouble starts when somebody changes the column to a timestamp years later. With "from, and below the next" you are safe in both cases.
% "Open until the 31st." Also in the evening of the 31st?
! Writing 23:59:59. Then the last second is missing, and in 2028 you search for it.
? Why "smaller than the next month"? || It fits months of every length, and neighbours never overlap.
@ Which condition catches all of May? | t >= 1 May and t < 1 June | BETWEEN 1 and 31 May | t < 31 May | month = 'may' || From the start up to, but not including, the next.
@ Which condition gives all of the 5th of May? | t >= '2026-05-05' AND t < '2026-05-06' | t = '2026-05-05' | t BETWEEN '2026-05-05' AND '2026-05-05' | t > '2026-05-05' || From midnight up to, but not including, the next midnight.
=== sx-null3 | True, false, unknown | 3 | three-valued logic, NULL, IS DISTINCT FROM
> A comparison with NULL is neither true nor false. It is unknown, and WHERE lets only true pass.
& grid: x ; x = 5 ; x <> 5 | 5 ; true ; false | 7 ; false ; true | NULL ; unknown ; unknown
~~~sql
WITH t(x) AS (VALUES (5), (7), (NULL))
SELECT SUM(x = 5) AS five, SUM(x <> 5) AS not_five, SUM(x IS NOT 5) AS not_five_or_empty, COUNT(*) AS n FROM t;
~~~
The table has three rows. One is 5, one is not 5, and one is unknown. So «= 5» counts 1 and «<> 5» also counts 1, and together that is 2 and not 3. «IS NOT 5» counts 2, because it treats the empty value as different. The same idea works in longer conditions. "False AND unknown" is false, because one false is enough. "True AND unknown" stays unknown, and WHERE drops the row.
% "Is the person behind the curtain taller than you?" Unknown.
! Thinking "= 5" and "<> 5" together give all rows. The NULL rows are in neither.
? How do I compare safely? || IS DISTINCT FROM treats NULL like a value. In SQLite it is IS NOT.
@ How many rows does WHERE x <> 5 return for 5, 7, NULL? | 1 | 2 | 3 | 0 || Only the 7.
@ What is TRUE OR unknown? | True | Unknown | False | NULL plus 1 || One true is enough, whatever the other one is.
=== sx-antijoin | Who is missing? Three ways | 3 | anti join, NOT EXISTS, NOT IN, LEFT JOIN
> "Customers without an order": NOT EXISTS is safe. NOT IN returns nothing if there is a NULL in the list.
& flow: customer > is there an order? > no: keep
~~~sql
WITH c(id) AS (VALUES (1), (2), (3)), o(cust) AS (VALUES (1), (NULL))
SELECT (SELECT COUNT(*) FROM c WHERE id NOT IN (SELECT cust FROM o)) AS not_in,
       (SELECT COUNT(*) FROM c WHERE NOT EXISTS (SELECT 1 FROM o WHERE o.cust = c.id)) AS not_exists;
~~~
There are customers 1, 2 and 3. One order belongs to 1, and one has no customer. The right answer is 2 customers without an order. NOT IN gives 0, because for customer 2 it asks "is 2 different from 1 and different from unknown?", and that is unknown. NOT EXISTS asks "is there a row with this number?" and gets a clear no. The third way is a LEFT JOIN with «WHERE o.cust IS NULL». It is also safe.
% A guest list and the coats in the cloakroom: whose coat is missing?
! Trusting NOT IN. One empty value, and the answer is empty.
? Why does it do that? || "Is 2 different from NULL?" Unknown. So no row is surely missing.
@ What is the safest way for "has none"? | NOT EXISTS | NOT IN | <> ALL | DISTINCT || NULL does not disturb it.
@ What is the third way, besides NOT EXISTS and NOT IN? | LEFT JOIN and then keep rows where the right side IS NULL | INNER JOIN | UNION | GROUP BY || Rows without a partner have empty columns on the right.
=== sx-semijoin | Has at least one: EXISTS | 3 | semi join, EXISTS, duplicates
> If you only want to know that there is a partner, take EXISTS. A join would repeat the customer for each order.
& vs: JOIN ; Ana, Ana, Ana, one per order | EXISTS ; Ana, once
~~~sql
WITH c(id, name) AS (VALUES (1, 'Ana'), (2, 'Ben')), o(cust, amount) AS (VALUES (1, 5), (1, 70), (1, 90))
SELECT name FROM c WHERE EXISTS (SELECT 1 FROM o WHERE o.cust = c.id AND amount > 50);
~~~
Ana has two orders over 50, so a join would show her twice. EXISTS asks for each customer: is there at least one such order? For Ana the answer is yes, and the database can stop looking at the first hit. Ben has none, so he does not appear. The doubles of a join are dangerous when you add up afterwards. A customer's credit of 100 would count twice. With EXISTS there is one row per customer, always.
% "Do you have children?" Yes. Not: Tom, yes, Mia, yes, Jo, yes.
! Repairing the doubles with DISTINCT. It works and hides that the question was asked wrongly.
? What does SELECT 1 mean? || Nothing. The database only looks whether a row exists and stops at the first.
@ A customer has 3 orders. How often in the result with EXISTS? | Once | Three times | Never | Six times || It only asks yes or no.
@ You also want to show the amount of the order. Is EXISTS enough? | No, then you need a join | Yes | Only with DISTINCT | Only for one order || EXISTS only answers yes or no and adds no columns.
=== sx-latest | The newest row for each customer | 3 | ROW_NUMBER, latest per group, QUALIFY
> Number the rows of each customer from new to old and keep number 1.
& flow: per customer > sort by date, newest first > number them > keep 1
~~~sql
WITH a(cust, day, city) AS (VALUES ('Ana', '2025-01-01', 'Rome'), ('Ana', '2026-02-01', 'Oslo'), ('Ben', '2024-05-05', 'Bern'))
SELECT cust, city FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY cust ORDER BY day DESC) AS r FROM a) WHERE r = 1;
~~~
«ROW_NUMBER()» counts 1, 2, 3 within each customer, and «ORDER BY day DESC» puts the newest first. Ana gets 1 for Oslo and 2 for Rome. The outer query keeps only number 1, so the result is Ana in Oslo and Ben in Bern. You need the outer query, because a window is worked out after WHERE. Snowflake, BigQuery and DuckDB let you write «QUALIFY r = 1» instead. The same trick with «r <= 3» gives the newest three.
% Of each stack of letters the top one.
! MAX(day) and MAX(city). The largest city in the alphabet is not the newest one.
? What if two have the same date? || Add a second sort, such as the id. Otherwise the winner changes from day to day.
@ What does PARTITION BY do? | Starts counting anew for each customer | Deletes rows | Sorts everything | Cuts the table on the disk || One stack per customer.
@ How do you get the three newest rows per customer? | WHERE r <= 3 | LIMIT 3 | MAX(day) * 3 | GROUP BY 3 || LIMIT would give three rows for everybody together.
=== sx-dedupdel | Keep one, delete the rest | 3 | duplicates, DELETE, ROW_NUMBER, rowid
> First look at the doubles with a SELECT. Only when the list is right, turn it into a DELETE.
& flow: SELECT the doubles > check > BEGIN > DELETE > count > COMMIT
~~~sql
WITH m(id, mail) AS (VALUES (1, 'a@x'), (2, 'b@x'), (3, 'a@x'), (4, 'a@x'))
SELECT id, mail FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY mail ORDER BY id) AS r FROM m) WHERE r > 1;
~~~
The mail a@x is there three times, with the ids 1, 3 and 4. They are numbered 1, 2, 3 by id. The query shows 3 and 4, the rows that would go. Id 1 stays, because it is the oldest. Is the oldest the right one to keep? Think about it, and check if other tables point to the rows you delete. An order that belongs to customer 4 must first be moved to customer 1.
% Before you throw boxes away, you look into them.
! DELETE without a transaction. There is no Ctrl+Z.
? How do I stop new doubles? || A unique index on the mail. Then the database says no by itself.
@ Which rows are shown by r > 1? | All doubles except the first | The first ones | All rows | None || The first stays.
@ Orders point to customer 4, a double of 1. What do you do first? | Move the orders to customer 1 | Delete customer 1 | Delete the orders | Nothing || Otherwise these orders belong to nobody.
=== sx-pivotcase | A small cross table with CASE | 3 | pivot, conditional aggregation
> One SUM(CASE ...) per column, and rows become columns.
& grid: shop ; Jan ; Feb | A ; 5 ; 7 | B ; 0 ; 3
~~~sql
WITH s(shop, month, amount) AS (VALUES ('A', 'Jan', 5), ('A', 'Feb', 7), ('B', 'Feb', 3))
SELECT shop, SUM(CASE month WHEN 'Jan' THEN amount ELSE 0 END) AS jan, SUM(CASE month WHEN 'Feb' THEN amount ELSE 0 END) AS feb FROM s GROUP BY shop;
~~~
Each CASE lets only one month through and turns the rest into 0. SUM then adds them up per shop. The result is A with 5 and 7, and B with 0 and 3. Think about what an empty cell should mean. ELSE 0 says "nothing was sold". Without ELSE you get NULL, which says "we do not know". For a shop that opened in February, NULL would be more honest for January.
% Sorting letters into labelled boxes.
! Forgetting that a new month needs a new column in the code. For a table with growing columns, turn it in the tool.
? PIVOT exists, why not use it? || Snowflake, SQL Server and DuckDB have it, each in its own form. CASE works everywhere.
@ Shop B has no row for January. What stands there with ELSE 0? | 0 | NULL | An error | 3 || The zero comes from ELSE.
@ Shop B opened in February. What is more honest for January? | NULL | 0 | 3 | The mean || Zero would say that it was open and sold nothing.
=== sx-calendar | Days on which nothing happened: a calendar | 3 | generate series, calendar table, gaps
> Days without sales are not in the sales table. Make a list of days and join the sales to it.
& flow: list of all days > LEFT JOIN sales > empty: 0
~~~sql
WITH RECURSIVE d(day) AS (SELECT '2026-05-01' UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2026-05-04'),
s(day, amount) AS (VALUES ('2026-05-01', 9), ('2026-05-04', 3))
SELECT d.day, COALESCE(amount, 0) AS amount FROM d LEFT JOIN s USING (day) ORDER BY 1;
~~~
The first part of the query makes the days 1 to 4 May: it starts with one day and adds the next until the end. Then the sales are joined to it with a LEFT JOIN, so every day stays. On 2 and 3 May there is no partner, the amount is NULL, and COALESCE turns it into 0. Four rows come out: 9, 0, 0, 3. A chart now shows the quiet days. Without the calendar it would draw a line straight across them.
% A class register: also those who are absent have a line.
! An average over days that leaves out the zero days. It is always too high.
? Where do I keep it? || Make a calendar table once, with weekday, holiday and week, and use it for years.
@ Sales of 9 and 3 on two of four days. Average per day? | 3 | 6 | 12 | 4 || 12 divided by 4 days.
@ Why LEFT JOIN from the calendar and not from the sales? | All days must stay, also the empty ones | It is quicker | Sales have no dates | It sorts the rows || The table on the left keeps all its rows.
=== sx-percenttotal | Percent of the total in one line | 3 | window function, SUM OVER, share
> SUM(x) OVER () is the total, written next to each row. Divide by it.
& grid: item ; amount ; share | cup ; 20 ; 20 percent | rug ; 80 ; 80 percent
~~~sql
WITH s(item, amount) AS (VALUES ('cup', 20), ('rug', 80), ('pen', 100))
SELECT item, amount, ROUND(100.0 * amount / SUM(amount) OVER (), 1) AS pct FROM s ORDER BY pct DESC;
~~~
The total is 200. Pen has 100, which is 50 percent, rug has 40 and cup 10. GROUP BY would press all rows into one. A window keeps every row and writes the total beside it. If you add «PARTITION BY category», each row is compared with its own category. Watch out for WHERE: it runs first. If you filter to rug only, the total is 80 and rug has 100 percent.
% Each guest sees his part of the bill and the bill itself.
! A total that was calculated after a filter. "Percent of what?" changes with WHERE.
? What do the empty brackets mean? || The window is the whole table. With PARTITION BY shop it would be the shop.
@ What does OVER () look at? | All rows of the result | Only this row | The first row | Nothing || No borders, so everything.
@ You add WHERE item = 'rug'. Which percent does rug get now? | 100 | 40 | 80 | 0 || The filter runs first, so the total contains only rug.
=== sx-growthsafe | Growth against last month, without crashes | 3 | LAG, NULLIF, growth rate
> LAG fetches the row before. NULLIF turns a zero below the line into an empty value, so nothing crashes.
& flow: this month > LAG: last month > difference / NULLIF(last, 0)
~~~sql
WITH m(month, v) AS (VALUES (1, 0), (2, 50), (3, 75))
SELECT month, v, LAG(v) OVER (ORDER BY month) AS before,
       ROUND(100.0 * (v - LAG(v) OVER (ORDER BY month)) / NULLIF(LAG(v) OVER (ORDER BY month), 0), 1) AS pct FROM m;
~~~
In month 1 there is no month before, so LAG gives NULL and the growth is empty. In month 2 the value before is 0. NULLIF turns it into NULL, so the division gives NULL and not an error. In month 3 it goes from 50 to 75, and that is 25 divided by 50, so 50 percent. One more trap: going from 50 to 75 is plus 50 percent, but going back from 75 to 50 is only minus 33.3 percent.
% Comparing your height with last year's mark on the door frame.
! A missing month. Then LAG takes the month before that and says nothing.
? What is growth from 0 to 50? || It has no percent. Write "new".
@ NULLIF(0, 0) gives? | NULL | 0 | 1 | An error || Equal, so empty.
@ Sales go from 75 back to 50. How many percent is that? | -33.3 | -50 | -25 | +50 || 25 divided by 75, because now 75 is the base.
=== sx-streak | The longest row of good days | 3 | gaps and islands, streak, window
> Day minus running number is the same for all days in a row. Group by it, and you have the streaks.
& grid: day ; number ; difference | 3 ; 1 ; 2 | 4 ; 2 ; 2 | 7 ; 3 ; 4 | 8 ; 4 ; 4
~~~sql
WITH a(day) AS (VALUES (3), (4), (7), (8), (9)), b AS (SELECT day, day - ROW_NUMBER() OVER (ORDER BY day) AS g FROM a)
SELECT MIN(day) AS start, MAX(day) AS finish, COUNT(*) AS length FROM b GROUP BY g ORDER BY length DESC;
~~~
The days are 3, 4, 7, 8 and 9. Their running numbers are 1 to 5. The differences are 2, 2, 4, 4 and 4. Inside a streak, both the day and the number grow by one, so the difference stays. After a gap, the day jumps but the number does not. So each streak has its own difference, and you can group by it. The result: 7 to 9 with length 3, and 3 to 4 with length 2. With real dates, subtract the number as days.
% Footprints: as long as the distance is the same, it is one walk.
! Doubled days. Then the numbers run ahead. Take DISTINCT first.
? Where is this used? || Learning streaks, machines without a stop, weeks above the target.
@ Days 5, 6, 9 with numbers 1, 2, 3. Differences? | 4, 4, 6 | 5, 6, 9 | 1, 2, 3 | 4, 5, 6 || Two streaks.
@ Day 4 is in the table twice. What must you do first? | Remove the double with DISTINCT | Delete day 4 | Nothing | Add day 5 || The number would run ahead and break the streak.
=== sx-uniondist | UNION or UNION ALL? | 3 | UNION ALL, duplicates, stacking
> UNION ALL puts tables below each other. UNION also throws out doubles, and that costs time and sometimes rows you need.
& vs: UNION ALL ; all rows, quick | UNION ; without doubles, slower
~~~sql
WITH jan(item, amount) AS (VALUES ('cup', 5), ('cup', 5)), feb(item, amount) AS (VALUES ('cup', 5))
SELECT (SELECT COUNT(*) FROM (SELECT * FROM jan UNION ALL SELECT * FROM feb)) AS all_rows,
       (SELECT COUNT(*) FROM (SELECT * FROM jan UNION SELECT * FROM feb)) AS distinct_rows;
~~~
In the example there are three equal rows: two in January and one in February. UNION ALL shows 3 and UNION shows 1. So UNION removes doubles everywhere, also inside one table. To do that, the database has to compare all rows, and for large tables this takes time. If you put months together, add a column that says where a row came from, for example 'jan' AS month. Then nothing gets lost and you can check it later.
% Putting two stacks of receipts together. Two equal ones can both be real.
! UNION for sales. Two customers bought the same cup, and one sale is gone.
? What must fit? || The number and order of columns. Names do not matter, so check the order.
@ Three equal rows with UNION. How many remain? | 1 | 3 | 0 | 2 || Doubles go.
@ You want each mail address from three lists only once. What do you take? | UNION | UNION ALL | JOIN | EXCEPT || Here you do want the doubles to go.
=== sx-stringagg | Many rows, one text | 3 | STRING_AGG, GROUP_CONCAT, LISTAGG
> All products of an order in one cell: STRING_AGG(name, ', '). In SQLite it is called GROUP_CONCAT.
& flow: cup, rug, pen in three rows > "cup, rug, pen" in one
~~~sql
WITH o(id, item) AS (VALUES (1, 'cup'), (1, 'rug'), (2, 'pen'))
SELECT id, GROUP_CONCAT(item, ', ') AS items, COUNT(*) AS n FROM o GROUP BY id;
~~~
Order 1 has two rows, and GROUP_CONCAT puts them into one cell: "cup, rug". The number of items stands next to it. The function skips NULL. If the order matters, say so inside: «STRING_AGG(name, ', ' ORDER BY name)» in PostgreSQL. Why should you not store such texts? If you later ask who bought a rug, you have to search inside a text, and "rug" is also found in "drug". One row per item answers that directly.
% Threading beads on a string.
! Saving such texts in a table. You can read them, but no longer calculate with them.
? In which order do they come? || Often by chance. Many databases let you add ORDER BY inside.
@ What is it good for? | Showing to people | Joining tables | Saving space | Sorting || For reading, at the very end.
@ Why is a list inside one cell bad for storing? | You cannot search or join it properly | It needs too much paper | It is forbidden | It is not text || One fact per cell keeps questions simple.
=== sx-coltypes | Text that looks like a number | 3 | type mismatch, implicit cast, sorting
> '10' is smaller than '9' as text. Check the column type before you sort or compare.
& vs: As text ; 1, 10, 2, 9 | As number ; 1, 2, 9, 10
~~~sql
WITH t(x) AS (VALUES ('9'), ('10'), ('2'))
SELECT GROUP_CONCAT(x) AS as_text, (SELECT GROUP_CONCAT(y) FROM (SELECT CAST(x AS INT) AS y FROM t ORDER BY y)) AS as_number
FROM (SELECT x FROM t ORDER BY x);
~~~
Texts are compared letter by letter from the left. For '10' and '9' the first letters are 1 and 9, and 1 is smaller. So '10' comes first, although it has more digits. As text the order is 10, 2, 9, and as numbers 2, 9, 10. «CAST(x AS INT)» changes the type. If a value such as 'n/a' is in the column, some databases stop with an error, and SQLite quietly makes 0 out of it. So look for such values first.
% House numbers in a dictionary: 1, 10, 100, 11, 2.
! Joining a text id with a number id. '007' and 7 do not meet.
? Which numbers should be text? || Postcodes, phone numbers, ids. You never add them up, and the zeros at the front matter.
@ Is '100' < '20' as text? | Yes | No | An error | Unknown || 1 comes before 2.
@ Somebody saves the postcode 02139 as a number. What is lost? | The zero at the front | The last digit | Nothing | The city || As a number it is 2139, and that is no postcode.
=== sx-exceptcheck | Are two tables really the same? | 3 | EXCEPT, reconciliation, testing
> A EXCEPT B shows what is only in A. Do it both ways. Both empty? Then they agree.
& venn: Old table | New table | the same rows
~~~sql
WITH a(id, v) AS (VALUES (1, 5), (2, 6)), b(id, v) AS (VALUES (1, 5), (2, 7))
SELECT 'only old' AS wher, * FROM (SELECT * FROM a EXCEPT SELECT * FROM b)
UNION ALL SELECT 'only new', * FROM (SELECT * FROM b EXCEPT SELECT * FROM a);
~~~
Row 1 is the same in both tables, so it does not show up. Row 2 has 6 in the old table and 7 in the new one, so it appears twice, once in each direction. That tells you exactly what changed. EXCEPT compares all columns, and a tiny difference in a decimal number counts as different. So round before you compare. Also, EXCEPT treats two NULLs as equal, which is what you want here.
% Laying two sheets on top of each other against the light.
! Comparing only the number of rows. Both have 1,000, and 40 are different.
? What does it miss? || Doubles. EXCEPT throws them out. Count the rows as well.
@ What shows that both agree? | Both directions are empty | One direction is empty | The sums are similar | They have the same name || A can be a part of B.
@ A EXCEPT B is empty, B EXCEPT A has 5 rows. What do you know? | B has rows that A lacks | Both are equal | A is wrong | B is empty || Everything in A is also in B, but not the other way round.
=== sx-explainsimple | Ask the database what it is going to do | 3 | EXPLAIN, query plan, scan, search
> Put EXPLAIN in front. SCAN means: it reads everything. SEARCH means: it uses an index.
& flow: EXPLAIN QUERY PLAN > SCAN orders: slow for large tables > SEARCH orders USING INDEX: quick
~~~sql
EXPLAIN QUERY PLAN SELECT * FROM sqlite_master WHERE name = 'x';
~~~
The database does not run the query. It only shows its plan. Imagine a book with 1,000 pages. A scan reads every page to find a word. A search opens the index at the end and goes straight to the right page. In PostgreSQL the words are "Seq Scan" and "Index Scan", and «EXPLAIN ANALYZE» really runs the query and shows the time of each step. Be careful with that and DELETE, because the rows are really deleted.
% Asking the taxi driver for the route before you get in.
! Being afraid of every SCAN. For a small table reading everything is the quickest way.
? What do I look for? || The step with the most rows. There lies the time.
@ What does SCAN mean? | Every row is read | An index is used | Rows are deleted | The result is saved || From the first to the last.
@ What is special about EXPLAIN ANALYZE in PostgreSQL? | It really runs the query | It only reads the text | It repairs the query | It creates an index || That gives real times, but it also makes real changes.
=== sx-sargable | A function that switches off your index | 3 | sargable, index, function on column
> WHERE year(day) = 2026 has to calculate each row. WHERE day >= '2026-01-01' AND day < '2027-01-01' can jump there.
& vs: Function around the column ; reads all | Column alone ; uses the index
An index on the day is a sorted list. If you ask for days from 1 January on, the database jumps to that place and reads on. If you ask for «year(day) = 2026», it has no sorted list of years, so it must work out the year of every row. Rule: the column stands alone on one side, and everything else goes to the other side. «price * 2 > 10» becomes «price > 5». The result is the same, only the way is different.
% Looking for everybody whose name has five letters. The alphabet does not help you.
! lower(mail) = '...'. Either save the mail in small letters or build an index on lower(mail).
? Is LIKE quick? || 'Ana%' yes, because the beginning is known. '%ana' no.
@ Which condition can use an index on day? | day >= '2026-05-01' | month(day) = 5 | day + 1 > '2026-05-01' | cast(day as text) like '%05%' || The column stands alone.
@ How do you rewrite WHERE amount / 100 > 5? | WHERE amount > 500 | WHERE amount > 5 | WHERE 100 / amount > 5 | It cannot be changed || Multiply both sides by 100, and the column stands alone.
=== sx-compound | An index over two columns: the order counts | 4 | composite index, leftmost prefix
> An index on (city, age) is like a phone book: by city, then age. It helps for city, or city and age, not for age alone.
& tree: (city, age) > Austin > 20, 31, 45 ; (city, age) > Rome > 19, 60
In the tree you see Austin with the ages 20, 31 and 45, then Rome with 19 and 60. Inside one city the ages are sorted. For "Rome and older than 30" the database goes to Rome and reads from 30 on. For "age = 31" without a city it would have to look into every city. Most databases then read the whole table instead. Each index also has a price: every new row must be put into all of them.
% A phone book by surname and first name. Look for all Annas.
! Ten indexes for ten queries. One good one for three queries is better.
? Which column first? || The one you compare with =. Then the one with a range or for sorting.
@ Index on (city, age). Which query does it not help? | WHERE age = 30 | WHERE city = 'Rome' | WHERE city = 'Rome' AND age > 30 | WHERE city = 'Rome' ORDER BY age || The first column is missing.
@ The query is WHERE city = 'Rome' AND day > '2026-01-01'. Which index is best? | (city, day) | (day, city) | (day) | One index per letter || First the column with the equals sign, then the one with the range.
=== sx-covering | The answer is already in the index | 3 | covering index, index-only scan
> If the index holds all columns that you ask for, the database does not open the table at all.
& vs: Normal ; index, then the table, for each row | Covering ; only the index
Normally the index only says where the row lies, like the index of a book gives a page number. Then the database turns to that page. For 10,000 hits these are 10,000 jumps. If the index is built on (city, age), then the age stands right there, and no jump is needed. PostgreSQL lets you add a column without sorting by it: «CREATE INDEX i ON p (city) INCLUDE (age)». This also shows why «SELECT *» is slow: no index holds all columns.
% The back of the book already says all you wanted to know.
! Putting all columns into the index. Then you have a second table that has to be updated with each change.
? How do I see it? || The plan says "COVERING INDEX" or "Index Only Scan".
@ SELECT age FROM p WHERE city = 'Rome'. Which index covers it? | (city, age) | (city) | (age) | (name, city) || Both needed columns are inside.
@ Why can SELECT * hardly ever use a covering index? | It asks for all columns | The star is forbidden | It sorts | It has no WHERE || Any column outside the index forces a walk to the table.
=== sx-cardinality2 | Why does the planner choose a bad way? | 3 | statistics, cardinality estimate, ANALYZE
> The database guesses how many rows will come. If the guess is wrong by a factor of a thousand, the plan is wrong, too.
& flow: old statistics > guess: 10 rows > true: 2 million > the wrong way
If the database expects ten rows, it takes them one by one and looks up each partner. For ten rows that is perfect. For two million it is terrible, and building a hash table once would be much better. The planner has no eyes, it only has statistics from the last count. In PostgreSQL, «EXPLAIN ANALYZE» shows both: the guessed rows and the true rows. Find the first step where they are far apart. The trouble starts there.
% Cooking for four when forty come.
! Rewriting the query for hours. Often ANALYZE table; is enough. It counts anew.
? When do guesses go wrong? || After large loads, with columns that belong together such as city and postcode, and after functions.
@ What does ANALYZE do? | It renews the statistics | It deletes rows | It explains the result | It draws a chart || Then the guesses are better.
@ You loaded ten million rows, and now a query is slow. What do you try first? | ANALYZE on the table | A new server | Delete the index | Write it in Python || The statistics still describe the small table.
=== sx-isolation | Two people, one last ticket | 3 | race condition, SELECT FOR UPDATE, isolation
> Both read "1 left", both sell. Lock the row while you decide, or decide and change in one single step.
& flow: A reads 1 > B reads 1 > A sells > B sells > minus 1 tickets
~~~norun
UPDATE tickets SET left_over = left_over - 1
WHERE id = 7 AND left_over > 0;      -- one step. 0 rows changed? Then it was sold out.
~~~
The UPDATE does two things in one step: it checks that a ticket is left, and it takes one. The database holds the row while it does this. A second UPDATE for the same row must wait. When its turn comes, it checks again, finds 0, and changes nothing. Your program looks at the number of changed rows. If it is 1, the ticket is yours. If it is 0, you say "sold out". No customer pays for a ticket that does not exist.
% Two hands reaching for the last biscuit.
! Reading in one query and writing in the next, with your program in between.
? What does FOR UPDATE do? || It holds the row until you are done. Others wait at the door.
@ How do you see that the ticket was gone? | 0 rows were changed | An error message | The price is 0 | The row vanishes || The condition did not hold any more.
@ Your program gets "0 rows changed". What does it tell the customer? | Sold out | Welcome | Please pay twice | Nothing || The condition left_over > 0 was no longer true.
=== sx-savepoint | Going back only a little: SAVEPOINT | 3 | savepoint, rollback, transaction
> Inside a transaction you can set marks. If something goes wrong, you go back to the mark and not to the start.
& flow: BEGIN > step 1 > SAVEPOINT a > step 2 fails > ROLLBACK TO a > step 3 > COMMIT
~~~norun
BEGIN;
INSERT INTO orders VALUES (1, 'cup');
SAVEPOINT a;
INSERT INTO orders VALUES (1, 'rug');   -- error: id is used
ROLLBACK TO a;
COMMIT;                                 -- the cup stays
~~~
In the example, the cup is saved in the transaction. Then comes the mark a. The rug has the same id 1, and that gives an error. Without a mark, PostgreSQL would refuse every further command and you would lose the cup too. With «ROLLBACK TO a» only the part after the mark is undone, and you can go on. At COMMIT, the cup becomes final. Many programming tools use this quietly when you write one transaction inside another.
% Saving in a computer game before the boss fight.
! A transaction that stays open during lunch. All others are waiting.
? What is saved in the end? || Only what still stands at COMMIT.
@ After ROLLBACK TO a, what is with step 1? | It is kept | It is gone | It is done twice | It is open for all || The mark comes after it.
@ What would happen without the mark? | The whole transaction is lost | The rug is saved | Both are saved | Nothing changes || After an error, PostgreSQL only accepts a full rollback.
=== sx-constraints | Rules that nobody can forget: constraints | 4 | CHECK, NOT NULL, FOREIGN KEY, UNIQUE
> Write the rule into the table. Then no program can break it, not even the one from 2014.
& grid: rule ; stops | NOT NULL ; empty names | CHECK (price > 0) ; negative prices | UNIQUE ; the same mail twice | FOREIGN KEY ; orders of nobody
~~~norun
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer INTEGER NOT NULL REFERENCES customers(id),
  price REAL CHECK (price > 0)
);
~~~
Read the table line by line. «PRIMARY KEY» means that each id is there once and never empty. «NOT NULL REFERENCES customers(id)» means that every order has a customer who really exists. «CHECK (price > 0)» refuses a price of -5. Note that an empty price passes the check, because an unknown is not false. If you want a price in every row, add NOT NULL there too. In SQLite, foreign keys are only checked after «PRAGMA foreign_keys = ON».
% A key that fits only the right lock.
! Checking only in the app. The next colleague writes directly into the table.
? Why do warehouses often not check them? || For speed. Snowflake and BigQuery write the rule down but do not enforce most of them. There you need tests.
@ What does a foreign key prevent? | Rows that point to nothing | Slow queries | Large tables | Text in number columns || The customer must exist.
@ The rule is CHECK (price > 0). Is an empty price accepted? | Yes, unless NOT NULL is added | No | Only on Sundays | It becomes 0 || The comparison gives unknown, and a check refuses only what is false.
=== sx-surrogate | Which column is the key? | 3 | natural key, surrogate key, UUID
> A natural key comes from life, such as a mail address. It can change. A made-up number never does.
& vs: Natural ; ana@x.com ; means something, can change | Made up ; 10482 ; means nothing, stays
Say Ana's mail is the key in 14 tables. When it changes, all 14 must change together, or her orders point to nobody. With a made-up number, one cell in one table changes. The mail still needs a rule: put UNIQUE on it, so nobody registers twice. A small warning about counting numbers in web addresses: whoever sees "order/10482" can try 10483. A UUID is harder to guess, but every page must still check who is allowed to look.
% Your name and your student number.
! Taking the mail as key. She marries, the mail changes, and 14 tables have to change.
? Number or UUID? || A number is short and shows how many there are. A UUID can be made anywhere without asking, and nobody can guess the next one.
@ Why is a mail a bad main key? | It can change | It is too short | It has an @ | It is secret || And it is in all other tables.
@ You use a made-up key. What should the mail column get as well? | A UNIQUE rule | A second key number | Nothing | A price || Otherwise the same person can be there twice under two numbers.
=== sx-softdelete | Deleted, but not gone | 3 | soft delete, deleted_at, audit
> Instead of deleting, write the time into deleted_at. All queries then need WHERE deleted_at IS NULL.
& vs: DELETE ; gone | deleted_at = now ; hidden, can come back
~~~sql
WITH c(name, deleted_at) AS (VALUES ('Ana', NULL), ('Ben', '2026-03-01'))
SELECT COUNT(*) AS in_table, SUM(deleted_at IS NULL) AS active FROM c;
~~~
Two rows are in the table, and only Ana is active. The date in «deleted_at» also tells you when somebody left, which a yes or no column would not. The price is that every query must think of the filter, also those of colleagues. Another trap: a UNIQUE rule on the mail blocks Ben from coming back, because his old row is still there. PostgreSQL can put the rule on active rows only.
% A box in the attic with the date on it.
! Forgetting the filter in one of forty queries. Put it into a view, and use only the view.
? And if somebody has a right to be deleted? || Then hidden is not enough. The personal data must really go.
@ What does deleted_at IS NULL mean? | The row is active | The row is deleted | The date is unknown | An error || No date, not deleted.
@ What is better about a date than a column "deleted: yes"? | You also know when it happened | It is shorter | It needs no filter | It cannot be empty || The same column answers whether and when.
=== sx-viewmat | A view, or a saved result? | 3 | view, materialized view, refresh
> A view saves the question, a materialized view saves the answer. The answer is quick and gets old.
& vs: View ; asks anew each time ; always fresh | Materialized ; answer is stored ; needs a refresh
When you ask a view, the database puts its text into your query and calculates everything now. If 50 people open the dashboard, it is calculated 50 times. A materialized view was calculated once, at the last refresh, and is only read. So write the time of the refresh on the dashboard. In PostgreSQL you start it with «REFRESH MATERIALIZED VIEW name», for example each night. SQLite and MySQL do not have it. There you save the result in a table.
% A recipe, or a cake in the freezer.
! Views on views on views. Nobody knows any more what happens at the bottom, and it takes a minute.
? When do I freeze? || If many people ask the same heavy question and an hour-old answer is fine.
@ What must you do with a materialized view? | Refresh it | Delete it daily | Lock it | Print it || Else it shows the past.
@ The numbers must be right to the second. What do you choose? | A normal view | A materialized view | A backup | A spreadsheet || Only the view calculates from the current data.
=== sx-paramquery | Never glue text into SQL | 3 | SQL injection, parameters, placeholders
> If a name from outside is glued into the query, it can become an order. Use placeholders.
& flow: name = "x'; DROP TABLE users; --" > glued into the text > two orders > table gone
~~~
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE u(name, secret)")
db.execute("INSERT INTO u VALUES ('ana', 'cat')")
evil = "nobody' OR '1'='1"
print("glued:      ", db.execute(f"SELECT * FROM u WHERE name = '{evil}'").fetchall())
print("placeholder:", db.execute("SELECT * FROM u WHERE name = ?", (evil,)).fetchall())
~~~
In the first query, the quote inside the name closes the text early. The rest, OR '1'='1', becomes part of the order and is true for every row. So the secret comes out. With the placeholder, the database receives the query and the value separately. It looks for somebody who is really called "nobody' OR '1'='1" and finds no one. The sign differs: «?» in SQLite, «%s» in the usual PostgreSQL driver. Table names cannot be passed like this. Choose them from a fixed list.
% A form with a box "name". What stands in it is a name, whatever it is.
! Believing that removing quotes is enough. There are always more tricks than you know.
? Is that still a topic? || Yes, since 1998 and every year. Also with queries written by an AI.
@ What does the ? do? | It keeps data and order apart | It asks the user | It searches for signs | It makes it quicker || The content can never become an order.
@ May you build the query with an f-string if the value comes from a form? | No, never | Yes, if it is short | Yes, for numbers and names | Only on Fridays || Pass values as parameters, always.
=== sx-sample | A random handful from a huge table | 4 | TABLESAMPLE, random sample, hash sampling
> LIMIT 100 gives the first ones, not random ones. Sample by the hash of the id and you get the same handful each time.
& vs: LIMIT 100 ; the oldest rows | hash(id) % 100 = 7 ; one percent, always the same
~~~sql
WITH RECURSIVE n(id) AS (SELECT 1 UNION ALL SELECT id + 1 FROM n WHERE id < 1000)
SELECT COUNT(*) AS about_100, MIN(id) AS first_id, MAX(id) AS last_id FROM n WHERE (id * 2654435761) % 1000 < 100;
~~~
The multiplication with a large odd number mixes the ids well. Then «% 1000 < 100» lets through about one in ten, spread over the whole table. Because the rule depends only on the id, you get the same rows tomorrow, and a colleague gets them too. If you use the customer id in two tables, the samples fit together in a join. PostgreSQL and others also have «TABLESAMPLE», which is quick but gives other rows each time.
% Tasting from the middle of the pot, not only from the top.
! ORDER BY RANDOM() on a billion rows. It sorts all of them.
? Why by customer id? || Then you have all orders of the chosen customers, not a tenth of each one's.
@ What is wrong with LIMIT 100 as a sample? | These rows are not typical | They are too many | They change the table | LIMIT is slow || Often the oldest or those of one day.
@ Why is "the same handful each time" useful? | Others can repeat your result | It is always the best rows | It is larger | It needs no id || And two tables sampled by the same id still fit together.
=== sx-approx | Nearly exact, a hundred times quicker | 3 | APPROX_COUNT_DISTINCT, HyperLogLog, sketch
> Counting different people exactly needs a list of all. A sketch needs a few kilobytes and is about 2 percent off.
& vs: COUNT(DISTINCT) ; exact ; gigabytes of memory | APPROX_COUNT_DISTINCT ; plus or minus 2 percent ; kilobytes
~~~
import hashlib

def sketch(items, m=256):
    top = [0] * m
    for x in items:
        h = int(hashlib.md5(str(x).encode()).hexdigest(), 16)
        i, r = h % m, h // m
        z = 1
        while r % 2 == 0 and z < 60:
            r //= 2
            z += 1
        top[i] = max(top[i], z)
    return 0.7213 / (1 + 1.079 / m) * m * m / sum(2.0**-t for t in top)

print("true 50000, sketch:", round(sketch(range(50000)), -2))
~~~
The trick is called HyperLogLog. Each person is turned into a random-looking number. Half of all numbers are even, a quarter can be divided by 4, an eighth by 8. If you have seen a number that can be divided by 1,024, you have probably seen about a thousand different people. One such guess is wild, so the example takes 256 of them and combines them. Seeing the same person twice changes nothing, because the number is the same. This small version is 3 percent off, larger ones do better.
% Guessing how many people were at the concert from the longest queue.
! Using it for the invoice. For money you count exactly.
? A nice extra? || Sketches of single days can be put together to a month. Exact counts cannot.
@ When is an approximate count fine? | For a chart of millions of visitors | For salaries | For a vote | For 20 rows || Nobody sees 2 percent in the line.
@ Why do repeated visitors not disturb the count? | The same person always gives the same number | They are deleted | They are counted double | They come rarely || The largest value stays as it is.
=== sx-arrays | A list in a cell: arrays and UNNEST | 3 | UNNEST, arrays, JSON each, BigQuery
> Modern databases can keep lists in one cell. UNNEST makes one row per element.
& flow: order 1: [cup, rug] > UNNEST > 1 cup, 1 rug
~~~sql
WITH o(id, items) AS (VALUES (1, '["cup","rug"]'), (2, '["pen"]'))
SELECT o.id, j.value AS item FROM o, json_each(o.items) AS j;
~~~
In SQLite the list is JSON and json_each unpacks it. In BigQuery and PostgreSQL it is UNNEST.
Order 1 holds two items and order 2 holds one, so three rows come out. The comma between the table and json_each means: do this for every row. That is also why an empty list disappears. There is nothing to put beside the order. With «LEFT JOIN json_each(o.items) ON true» the order stays, and the item is NULL. After unpacking, a value of the order, such as shipping, is repeated in every row. So do not add it up.
% Opening a box and laying the things in a row.
! Empty lists. With a plain UNNEST the order disappears completely. Use a LEFT JOIN.
? Why lists at all? || No join is needed, and all is read at once. For events with many details that is quick.
@ An order with an empty list and a normal UNNEST. Rows? | None | One | Two | An error || It vanishes.
@ How do you keep orders with an empty list? | With a LEFT JOIN | With LIMIT | With DISTINCT | They cannot be kept || The left table keeps all of its rows.
=== sx-window-named | The same window three times? Name it | 3 | WINDOW clause, readability
> WINDOW w AS (...) gives a window a name. Then each function only says OVER w.
& flow: define w once > SUM OVER w > AVG OVER w > RANK OVER w
~~~sql
WITH s(shop, day, amount) AS (VALUES ('A', 1, 5), ('A', 2, 7), ('B', 1, 3))
SELECT shop, day, SUM(amount) OVER w AS so_far, COUNT(*) OVER w AS n FROM s WINDOW w AS (PARTITION BY shop ORDER BY day);
~~~
The window says: per shop, ordered by day. Because there is an order, SUM runs from the first day to the current one. Shop A shows 5 and then 12, and n shows 1 and then 2. Shop B begins again with 3. When you name a window, you can also build on it: «OVER (w ROWS 6 PRECEDING)» takes the partition and the order from w and adds a frame. PostgreSQL, SQLite, MySQL and DuckDB know it. SQL Server does since 2022.
% Saying "the usual place" instead of the address each time.
! Changing the window in two of three lines. With a name that cannot happen.
? Where does it stand? || After WHERE and GROUP BY, before ORDER BY.
@ What does OVER w mean? | Use the window called w | A column w | The week | Over all rows || It is defined at the end.
@ Why does SUM not show the total of the shop? | Because of ORDER BY it adds up only to the current row | SUM is broken | The shop has one day | w is too short || Without ORDER BY in the window, each row would show the full total.
=== sx-firstlast | First and last value in a group | 3 | FIRST_VALUE, LAST_VALUE, frame
> FIRST_VALUE works as expected. LAST_VALUE does not: by default it looks only up to the current row.
& vs: LAST_VALUE as it is ; the current row | with ROWS to UNBOUNDED FOLLOWING ; the true last one
~~~sql
WITH s(day, v) AS (VALUES (1, 5), (2, 9), (3, 7))
SELECT day, FIRST_VALUE(v) OVER (ORDER BY day) AS first, LAST_VALUE(v) OVER (ORDER BY day) AS trap,
       FIRST_VALUE(v) OVER (ORDER BY day DESC) AS last FROM s ORDER BY day;
~~~
On day 1 the window holds only day 1, so the "last" value is 5. On day 2 it holds days 1 and 2, so it is 9. Only on day 3 is the answer right. To repair it, write the frame: «ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING». That means from the very first to the very last row. The other way is the one in the example: sort the other way round and take the first.
% Looking back from a mountain path: you see the start, not the summit.
! Trusting LAST_VALUE without a frame.
? A simple way out? || FIRST_VALUE with the order turned round.
@ LAST_VALUE(v) OVER (ORDER BY day) on day 2 of 3 gives? | The value of day 2 | The value of day 3 | The value of day 1 | NULL || The window ends at the current row.
@ Which frame looks at all rows? | ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING | ROWS CURRENT ROW | No frame at all | ORDER BY day DESC || From the first row to the last one.
=== sx-ntile | Customers in four equal boxes: NTILE | 3 | NTILE, quartiles, segments
> NTILE(4) sorts and deals the rows into four groups of equal size.
& bars: box 1: most money 4 | box 2 3 | box 3 2 | box 4: least 1
~~~sql
WITH c(name, spent) AS (VALUES ('A', 900), ('B', 40), ('C', 300), ('D', 80), ('E', 5), ('F', 120), ('G', 700), ('H', 60))
SELECT box, COUNT(*) AS n, MIN(spent) AS from_, MAX(spent) AS to_ FROM (SELECT spent, NTILE(4) OVER (ORDER BY spent DESC) AS box FROM c) GROUP BY box;
~~~
Sorted by money, the eight customers are 900, 700, 300, 120, 80, 60, 40 and 5. Box 1 gets the first two, box 2 the next two, and so on. So every box has the same number of people but a very different range of money. If the number cannot be divided evenly, the first boxes get one more. If equal customers must land in the same group, use fixed limits with CASE, or «PERCENT_RANK», which gives equal values the same rank.
% Dealing out sorted cards to four players, a stack each.
! Equal values can land in different boxes. Two customers with 100 dollars, one is "gold" and one is not.
? What is it good for? || Quick groups for a mailing or a check: does the top box really behave differently?
@ 10 rows with NTILE(4). Sizes? | 3, 3, 2, 2 | 4, 4, 1, 1 | 2, 2, 2, 2 | 10, 0, 0, 0 || The first boxes get one more.
@ Two customers with the same amount must be in the same group. What do you use? | Fixed limits with CASE | NTILE | ROW_NUMBER | LIMIT || NTILE only counts places and may cut between equal values.
=== sx-weekday | Monday to Monday: averages per weekday | 3 | weekday, strftime, seasonality
> Group by weekday to see the rhythm of the week. First sum per day, then take the average of the days.
& flow: sum per day > weekday of the day > average per weekday
~~~sql
WITH s(day, amount) AS (VALUES ('2026-11-02', 10), ('2026-11-02', 20), ('2026-11-09', 50), ('2026-11-03', 5)),
d AS (SELECT day, SUM(amount) AS total FROM s GROUP BY day)
SELECT strftime('%w', day) AS weekday, AVG(total) AS per_day FROM d GROUP BY weekday;
~~~
2 November and 9 November 2026 are Mondays. The first has two purchases, 10 and 20, so the day has 30. The second has 50. The average Monday is 40. If you averaged the purchases directly, you would get 26.7, a number that says nothing about Mondays. One trap remains: a Monday without any sale is not in the table, so it is not counted as 0. Join a calendar first if that can happen.
% How full is the train on Mondays? You do not average passengers, you average trains.
! AVG(amount) per weekday. That is the average purchase, not the average Monday.
? Which number is Monday? || In SQLite 0 is Sunday, elsewhere 0 or 1 is Monday. Look it up each time.
@ Mondays with 30 and 50. Average Monday? | 40 | 80 | 30 | 20 || (30 + 50) / 2.
@ One Monday had no sales at all. What does the query do with it? | It leaves it out, so the average is too high | It counts it as 0 | It stops | It takes Sunday instead || Only days with rows are in the table.
=== sx-pctdiff-groups | Test against control in one query | 3 | A/B test, conversion rate, SQL
> Per group: how many people, how many bought, and the rate. One row per person first, otherwise eager clickers count twice.
& flow: events > one row per person > per group: people, buyers, rate
~~~sql
WITH e(person, grp, bought) AS (VALUES (1, 'old', 0), (1, 'old', 1), (2, 'old', 0), (3, 'new', 1), (4, 'new', 1), (4, 'new', 0)),
p AS (SELECT person, grp, MAX(bought) AS b FROM e GROUP BY person, grp)
SELECT grp, COUNT(*) AS people, SUM(b) AS buyers, ROUND(AVG(b), 2) AS rate FROM p GROUP BY grp;
~~~
Person 1 appears twice, once without and once with a purchase. MAX makes one row with a yes. So the old group has 2 people and 1 buyer, a rate of 0.5, and the new group has 2 people and 2 buyers. This small table cannot prove anything. With thousands of people you need the range of the difference as well. Also check that the groups have the sizes you planned. If you wanted 50 to 50 and got 60 to 40, something is wrong with the drawing.
% Counting heads, not footsteps.
! Counting visits instead of people. The groups were drawn by people.
? What is still missing? || The doubt. Take people and buyers and calculate the range in Python.
@ A person bought twice. How often does she count as buyer? | Once | Twice | Not at all | Four times || MAX makes a yes out of it.
@ You planned half and half but got 6,000 and 4,000 people. What now? | Look for a mistake before reading the result | Take the larger group | Add 2,000 people by hand | Ignore it || Such a gap does not come by chance.
=== sx-gapsfill | Carry the last known value forward | 3 | forward fill, IGNORE NULLS, LAST_VALUE
> A sensor writes only when something changes. For each empty hour take the last value before it.
& cells: 20 . . 23 . 21 | becomes 20 20 20 23 23 21
~~~sql
WITH t(h, v) AS (VALUES (1, 20), (2, NULL), (3, NULL), (4, 23), (5, NULL)),
g AS (SELECT h, v, COUNT(v) OVER (ORDER BY h) AS grp FROM t)
SELECT h, MAX(v) OVER (PARTITION BY grp) AS filled FROM g ORDER BY h;
~~~
«COUNT(v)» only counts true values. Along the hours it gives 1, 1, 1, 2, 2. So hour 1 and the two gaps after it have group 1, and hour 4 with its gap has group 2. In each group there is exactly one true value, and MAX finds it. The result is 20, 20, 20, 23, 23. If the first hours are empty, they get group 0 and stay empty, which is right, because nothing was known yet. Some databases have «LAST_VALUE(v IGNORE NULLS)».
% The price on the sign holds until somebody changes the sign.
! Filling over a week. After some hours "last known" becomes "invented". Set a limit.
? How does the trick work? || COUNT counts only true values, so all gaps after a value get the same group number.
@ Values 5, NULL, NULL, 8. Group numbers? | 1, 1, 1, 2 | 1, 2, 3, 4 | 0, 0, 0, 1 | 1, 0, 0, 2 || It only rises at a true value.
@ The first two hours are empty. What do they become? | They stay empty | 0 | The next value | The mean || Before the first measurement nothing is known.
=== sx-merge2 | New rows in, old rows up to date: MERGE | 3 | MERGE, UPSERT, ON CONFLICT
> If the key exists, change the row. If not, add it. One command for both.
& tree: new row > key exists > update ; new row > key is new > insert
~~~norun
INSERT INTO stock (item, n) VALUES ('cup', 5)
ON CONFLICT (item) DO UPDATE SET n = excluded.n;       -- PostgreSQL, SQLite

MERGE INTO stock s USING news x ON s.item = x.item     -- warehouses
WHEN MATCHED THEN UPDATE SET n = x.n
WHEN NOT MATCHED THEN INSERT (item, n) VALUES (x.item, x.n);
~~~
Take a table with cup 3 and new rows cup 5 and pen 2. For cup, the key exists, so 3 becomes 5. Pen is new and gets a row. «excluded» is the name for the row that could not be inserted because the key was taken. If you run the job again, cup is set to 5 once more, and nothing changes. But if you write «n = stock.n + excluded.n», the second run adds again and gives 10. So set values, and add only when you are sure that it runs once.
% The class list: a new pupil gets a line, an address that has changed is corrected.
! Doubles in the new rows. Then the database does not know which one wins, and stops, or takes any.
? Why is it good for nightly jobs? || Run it twice, and the result is the same.
@ The key exists already. What does an upsert do? | Changes the row | Adds a second one | Deletes it | Nothing, ever || Update, otherwise insert.
@ Which form is safe to run twice? | n = excluded.n | n = stock.n + excluded.n | n = n * 2 | n = n + 1 || Setting the same value again changes nothing.
=== sx-jsonpath | Reaching into JSON | 3 | json_extract, ->>, semi-structured
> With a path you take one value out of a JSON text: '$.user.city'.
& tree: event > user > name, city ; event > price
~~~sql
WITH e(j) AS (VALUES ('{"user":{"city":"Rome"},"price":5}'), ('{"user":{},"price":7}'))
SELECT json_extract(j, '$.user.city') AS city, json_extract(j, '$.price') * 2 AS double_price FROM e;
~~~
The path starts with «$», the whole document. Each dot goes one step deeper, and «[0]» takes the first member of a list. The first row gives Rome and 10. In the second row, the user has no city, so you get NULL and 14. To notice typing errors, count the empty results: if every row is NULL, the path is probably wrong. PostgreSQL writes the same as «j -> 'user' ->> 'city'», where the double arrow gives text.
% Directions: into the hall, second door, top drawer.
! A typing error in the path. There is no error message, only NULL.
? Should I leave everything in JSON? || Take out the fields that you ask for often as true columns. They are quicker and have a type.
@ The path does not exist. What comes back? | NULL | An error | An empty text | 0 || So check how many are NULL.
@ All 10,000 rows give NULL for one path. What is likely? | A typing error in the path | All users have no city | The table is empty | JSON is broken everywhere || Names in JSON are exact, also in capital and small letters.
=== sx-testsql | Tests for a query | 3 | dbt tests, unit test, assertions
> Write queries that must return nothing: doubles, gaps, negative prices. If a row comes, something is wrong.
& flow: build the table > run the test queries > zero rows: fine > otherwise stop
~~~sql
WITH t(id, price) AS (VALUES (1, 5), (2, -3), (2, 4))
SELECT 'double id' AS problem, id FROM t GROUP BY id HAVING COUNT(*) > 1
UNION ALL SELECT 'negative price', id FROM t WHERE price < 0;
~~~
The example finds two problems: id 2 is there twice, and id 2 has a price of -3. Each query names its problem in words, so the person who reads the alarm at night knows what to look for. Good first tests are: the key is unique, important columns are not empty, values are in a sensible range, each order has a customer, and there are rows from today. The last one finds the most common failure of all: the load did not run.
% A smoke detector: silence is good news.
! Only testing that the query runs. It can run perfectly and be wrong.
? How do I test the logic? || With five invented rows for which you know the result by heart.
@ What is the good result of such a test? | No rows | Many rows | One row | An error || Each row is a problem.
@ Which test finds a load that silently did not run? | Are there rows from today? | Is the price above 0? | Is the id unique? | Is the name long enough? || Old data passes all other tests without a problem.
=== sx-costread | What does this query cost? | 3 | bytes scanned, columnar, SELECT star
> In a cloud warehouse you pay for what is read. SELECT * reads all columns, also those you never look at.
& bars: SELECT star 100 | 3 columns 9 | 3 columns, 1 day 1
~~~
def cost(tb, cols, all_cols, share, per_tb=6.25):
    return tb * cols / all_cols * share * per_tb

print("everything:        ", cost(4, 40, 40, 1), "dollars")
print("3 of 40 columns:   ", round(cost(4, 3, 40, 1), 2))
print("and one day of 365:", round(cost(4, 3, 40, 1 / 365), 4))
~~~
The table has 4 terabytes and 40 equal columns. At an example price of 6.25 dollars per terabyte, reading everything costs 25 dollars. Three columns are 3/40 of that, 1.88. With a filter on one day of a year, it is half a cent. This only works if the table is partitioned by day. Prices change, so look them up. The idea stays: read less, pay less. A dashboard that runs the big query every five minutes costs 7,200 dollars a day.
% A buffet where you pay for what you put on the plate, not for what you eat.
! LIMIT 10 to save money. The columns are read completely anyway.
? How do I see it before? || BigQuery shows the bytes before you run it. Others show it in the plan or afterwards.
@ What makes a query cheaper? | Fewer columns and a filter on the partition | LIMIT | Shorter names | Running it at night || Read less.
@ Why does LIMIT 10 not make the query cheaper here? | The columns are read before the limit cuts | LIMIT costs extra | 10 is too many | It does make it free || The price depends on what is read, not on what is shown.
=== sx-dialect | The same idea, five dialects | 4 | SQL dialects, portability, sqlglot
> SQL is one language with accents. Dates, texts and limits differ most.
& grid: idea ; SQLite ; PostgreSQL ; SQL Server ; BigQuery | first 5 ; LIMIT 5 ; LIMIT 5 ; TOP 5 ; LIMIT 5 | today ; date('now') ; CURRENT_DATE ; GETDATE() ; CURRENT_DATE() | glue text ; a followed by two bars and b ; the same ; a + b ; CONCAT(a, b)
The core is the same everywhere: SELECT, FROM, WHERE, JOIN, GROUP BY and windows. What differs are the names of functions and small rules. Joining texts is «||» in most databases, «+» in SQL Server and «CONCAT» in MySQL. Double quotes mean a column name in standard SQL, and MySQL treats them as text unless you change a setting. So when a query fails after moving it, look at dates, texts, quotes and LIMIT first.
% Bread roll: every region has its own word.
! Learning all functions by heart. Learn that a function exists, and look up its name.
? Is there a translator? || The Python package sqlglot turns one dialect into another. Check dates by hand.
@ Which part differs most between databases? | Dates and texts | SELECT and FROM | GROUP BY | The idea of a join || The core is the same everywhere.
@ A query from the internet fails with an error at TOP 5. What do you try in PostgreSQL? | LIMIT 5 at the end | HEAD 5 | FIRST(5) | WHERE 5 || TOP belongs to SQL Server.
=== sx-tz | Which day was it, and where? Time zones in SQL | 3 | AT TIME ZONE, UTC, day boundary
> Times are saved in UTC. The day changes at midnight of the place. Convert first, then cut to the day.
& vs: Cut first ; 3 a.m. UTC counts as today | Convert first ; it was still yesterday evening in Houston
~~~sql
SELECT date('2026-12-02 03:00') AS utc_day, date('2026-12-02 03:00', '-6 hours') AS houston_day;
~~~
At 3:00 UTC on 2 December it is 21:00 on 1 December in Houston. If you cut to the day first, the order lands on the wrong day. All orders between 18:00 and midnight local time would move to tomorrow, and that is often the busiest time of a shop. In PostgreSQL write «(t AT TIME ZONE 'America/Chicago')::date» if t is a timestamp with a zone. The name of the place knows when summer time begins, a fixed number does not.
% New Year's Eve: Sydney is already dancing while Houston is having breakfast.
! Adding a fixed minus 6 hours for the whole year. In summer it is 5. Use AT TIME ZONE with the name of the place.
? Which zone for a world company? || Choose one for all reports and write it on the page.
@ 3:00 UTC in winter. Which hour in Houston? | 21:00 the day before | 9:00 | 3:00 | 12:00 || Six hours less.
@ Which orders land on the wrong day if you forget the zone in Houston? | Those from the evening | Those from noon | Those from the morning | None || In the evening it is already the next day in UTC.
=== sx-readlong | How to read a query of 200 lines | 3 | CTE, reading code, refactoring
> Begin at the end: what comes out? Then go through the WITH blocks from top to bottom and write one sentence for each.
& stack: Last SELECT: what comes out? | Block 3: joins both | Block 2: orders per customer | Block 1: only valid orders
Say the last SELECT returns customer, orders and money. Now you know the goal. Block 1 removes test orders: "one row is one valid order". Block 2 groups: "one row is one customer". Block 3 joins customers and block 2: "one row is one customer with a name". If your sentence changes from "one customer" to "one customer and month" without a reason, you have probably found the mistake. Count the rows after each block as you go.
% A recipe: first look at the photo, then at the steps.
! Changing something before you have understood it. First run each block alone with LIMIT 5.
? What do I write down? || For each block: one row is one ... . This sentence finds most mistakes.
@ Where do you begin to read? | At the last SELECT | In the middle | At the comments only | With the longest line || What should come out?
@ What do you write next to each block? | What one row stands for | The time of day | The author's age | The number of letters || This sentence shows where rows are lost or doubled.
=== sx-topn-other | The first five, and all others together | 3 | top N, others, UNION
> Rank the groups, give everybody after place five the name "others", and add up once more.
& bars: A 40 | B 25 | C 15 | others 20
~~~sql
WITH s(item, v) AS (VALUES ('A', 40), ('B', 25), ('C', 9), ('D', 6), ('E', 2)),
r AS (SELECT item, v, ROW_NUMBER() OVER (ORDER BY v DESC) AS k FROM s)
SELECT CASE WHEN k <= 2 THEN item ELSE 'others' END AS item, SUM(v) AS v FROM r GROUP BY 1 ORDER BY MIN(k);
~~~
The window gives the largest item rank 1, the next 2, and so on. CASE keeps the names for ranks 1 and 2 and calls the rest "others". Then the outer query adds up per name. You get A 40, B 25 and others 17, together 82, the same as before. Compare the totals each time, because this is the quickest proof that nothing got lost. If "others" is the largest bar, your list is too short to say much.
% The winners' stand has three places. The rest get a round of applause together.
! Only LIMIT 5. Then the shares do not add up to 100, and nobody says so.
? Why sort by MIN(k)? || So "others" comes last, even if it is larger than the rest.
@ What does "others" protect from? | Shares that do not add up to 100 | Slow queries | NULL | Doubles || Nothing is hidden.
@ The others are 70 percent of everything. What does that tell you? | The top list explains little | The query is wrong | The top is excellent | Nothing was counted || Most of the money lies outside your list.
=== sx-pk-find | Finding the key in an unknown table | 3 | profiling, uniqueness, exploration
> Compare the number of rows with the number of different values. If both are equal, you have found a key.
& flow: count rows > count different values per column > equal? key > otherwise try two columns together
~~~sql
WITH t(a, b) AS (VALUES (1, 'x'), (1, 'y'), (2, 'x'))
SELECT COUNT(*) AS n, COUNT(DISTINCT a) AS a, COUNT(DISTINCT b) AS b, COUNT(DISTINCT a || '-' || b) AS both FROM t;
~~~
The table has 3 rows. Column a has 2 different values and b has 2, so neither is a key alone. Together they have 3, as many as there are rows. So a and b together name each row. The sign "-" between them matters. Without it, 1 and 23 would look the same as 12 and 3. Remember that DISTINCT does not count NULL. A key found in this way is only a guess: the next row can break it.
% Trying keys on a door in an old house.
! Trusting the column called id. In a history table each id is there many times.
? And if none fits? || Then there are true doubles, or a column is missing. Ask how the table is filled.
@ 4 rows, 4 different values in a column. What can it be? | A key | A sum | A foreign key only | An error || Each row has its own.
@ Why is there a '-' between the two columns? | Without it, 1 and 23 look like 12 and 3 | SQL demands it | It makes it quicker | It means minus || The sign keeps the two values apart.
`);
