/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== sql-start | Tables, keys and your first query | 8 | database, table, primary key, foreign key, select, order by, limit
> A database is a set of tables that point at each other. SQL is how you ask it questions.
& flow: customers: customer_id, name > orders: order_id, customer_id, amount > order_items: order_id, product_id
Each table holds one kind of thing. A **primary key** is a column that names each row, with no repeats. A **foreign key** is a column that points to another table's primary key. That is how an order knows its customer.

A query says **what** you want, not how to find it. SELECT picks columns, FROM picks the table, ORDER BY sorts and LIMIT keeps the first few.
~~~sql
SELECT name, city, age
FROM customers
ORDER BY age DESC
LIMIT 3;

SELECT DISTINCT city FROM customers ORDER BY city;

SELECT name, price, price * 0.9 AS sale_price
FROM products
ORDER BY sale_price;
~~~
**AS** gives a column a new name in the result. **DISTINCT** removes repeated rows.
% Tables are like class lists in a school. The student number is the key. Every other list uses that number in place of the full name and address.
! Without ORDER BY, rows can come back in any order, even if they looked sorted last time.
* SELECT columns FROM table
* ORDER BY x DESC → largest first
* LIMIT n → first n rows
* primary key = ==unique name of a row==
* foreign key = points to another table
? Why split data into several tables in place of one big sheet? || To store each fact once. If a customer's city sat on every order, moving house would mean changing many rows, and missing one would leave two answers. With keys, the city lives in one place and queries join it when needed.
@ A primary key must be | Unique and never missing | A number | The first column | Sorted || It identifies exactly one row.
@ To see the 5 most expensive products | ORDER BY price DESC LIMIT 5 | ORDER BY price LIMIT 5 | LIMIT price 5 | MAX(price) 5 || DESC puts the largest first.
@ SELECT without ORDER BY returns rows | In no promised order | Alphabetically | By primary key always | Newest first || Only ORDER BY gives a promise.

=== sql-filter | Filtering with WHERE | 8 | where, in, between, like, and or, operators
> WHERE keeps the rows that answer yes to your question.
& grid: write ; keeps | age >= 18 ; 18 and over | city IN ('Austin', 'Dallas') ; either city | amount BETWEEN 10 AND 50 ; 10 to 50, both ends | name LIKE 'A%' ; starts with A | name LIKE '%a' ; ends with a | status <> 'refund' ; everything else
Text goes in **single quotes**. In LIKE, «%» stands for any number of characters and «_» stands for exactly one.

**AND** is worked out before **OR**, just as times comes before plus. Use brackets to say what you mean.
~~~sql
SELECT name, city, age
FROM customers
WHERE age BETWEEN 20 AND 40
  AND city IN ('Austin', 'Houston')
ORDER BY name;

SELECT order_id, amount, status
FROM orders
WHERE (status = 'refund' OR amount > 100)
  AND order_date >= '2026-02-01'
ORDER BY amount DESC;

SELECT name FROM customers WHERE name LIKE '%i%';
~~~
! «BETWEEN '2026-01-01' AND '2026-01-31'» misses most of 31 January if the column also holds a time. Use «>= '2026-01-01' AND < '2026-02-01'».
* text in 'single quotes'
* IN (list), BETWEEN a AND b (both ends)
* % any characters, _ one character
* AND before OR → ==use brackets==
* dates: >= start AND < next start
? Why is "date >= start AND date < next start" safer than BETWEEN for months? || BETWEEN includes both ends, and an end date without a time means midnight. Anything later on the last day is dropped. The half-open form covers the whole month, needs no thought about month length, and never counts a row in two months.
@ LIKE '_a%' matches | "Dallas" | "Austin" | "a" | "Boston" || Exactly one character, then an a.
@ WHERE a OR b AND c is read as | a OR (b AND c) | (a OR b) AND c | An error | a AND b AND c || AND binds more tightly than OR.
@ BETWEEN 10 AND 20 includes | Both 10 and 20 | Only 10 | Only 20 | Neither || Both ends are included.

=== sql-null | NULL: the unknown value | 8 | null, coalesce, is null, nullif, three-valued logic
> NULL means "we do not know". Almost anything you do with an unknown is also unknown.
& grid: ask, answer | 5 = NULL, unknown | NULL = NULL, unknown | NULL + 1, NULL | TRUE OR NULL, true | FALSE AND NULL, false | NULL IS NULL, true
WHERE keeps only rows that are **true**. Unknown is not true, so those rows disappear without a word.

**COALESCE** returns the first value that is not NULL. **NULLIF(a, b)** returns NULL when a equals b, which is a neat way to avoid dividing by zero.
~~~sql
SELECT name, email, COALESCE(email, 'no email') AS shown
FROM customers;

SELECT COUNT(*) AS everyone,
       COUNT(email) AS with_email,
       SUM(email IS NULL) AS without_email
FROM customers;

SELECT name FROM customers WHERE email <> 'ana@site.org';   -- people with no email vanish
SELECT 10 / NULLIF(0, 0) AS safe_divide;
~~~
## The NOT IN trap
«x NOT IN (1, 2, NULL)» is never true, because x might equal the unknown value. The query returns nothing. Use **NOT EXISTS**, or filter out NULLs first.
! SUM, AVG, MIN and MAX skip NULLs. So AVG divides by the number of known values, not by the number of rows.
* use IS NULL, ==never = NULL==
* COALESCE(a, b, 0) → first known value
* NULLIF(x, 0) avoids divide by zero
* NOT IN + a NULL = empty result
* COUNT(*) rows, COUNT(col) known values
? A query with NOT IN suddenly returns no rows. What happened? || The list inside probably contains a NULL. Comparing with an unknown gives unknown, so NOT IN can never be true for any row. I switch to NOT EXISTS, or add WHERE column IS NOT NULL inside the subquery.
@ WHERE score <> 5 keeps rows where score is NULL? | No | Yes | Only in the first row | It raises an error || The comparison is unknown, which is not true.
@ COALESCE(NULL, NULL, 7, 9) returns | 7 | NULL | 9 | 16 || It gives the first value that is not NULL.
@ AVG of 10, NULL, 20 is | 15 | 10 | NULL | 30 || NULLs are skipped, so it is 30 divided by 2.

=== sql-case | IF logic with CASE | 8 | case when, conditional aggregation, bucket
> CASE lets a column decide its own value: if this, then that, otherwise something else.
& tree: amount | 100 or more: large | 40 to 99: medium | anything else: small
CASE checks the conditions from top to bottom and takes the first that is true. With no ELSE, the result is NULL.

Put CASE inside SUM or COUNT and you can count several things in one pass. This is called **conditional aggregation**, and it is one of the most useful tricks in SQL.
~~~sql
SELECT order_id, amount,
       CASE WHEN amount >= 100 THEN 'large'
            WHEN amount >= 40  THEN 'medium'
            ELSE 'small' END AS size
FROM orders
ORDER BY amount DESC
LIMIT 6;

SELECT strftime('%Y-%m', order_date) AS month,
       COUNT(*) AS orders,
       SUM(CASE WHEN status = 'refund' THEN 1 ELSE 0 END) AS refunds,
       ROUND(100.0 * AVG(CASE WHEN status = 'refund' THEN 1 ELSE 0 END), 1) AS refund_pct
FROM orders
GROUP BY month;
~~~
The average of ones and zeros is the share of ones. That gives you a percentage without a second query.
! Order matters. If «amount >= 40» came first, no order could ever be "large".
* CASE WHEN test THEN value ELSE other END
* first true test wins
* no ELSE → NULL
* SUM(CASE ...) = ==count with a condition==
* AVG(1 or 0) = share
? How do you count paid and refunded orders side by side in one query? || I use one SUM(CASE WHEN ...) per status, grouped by whatever I want per row, such as month. The table is read once and each status becomes its own column, which is quicker and clearer than joining two separate counts.
@ CASE with no ELSE and no match gives | NULL | 0 | An empty text | An error || Add an ELSE when you want a default.
@ AVG(CASE WHEN passed THEN 1 ELSE 0 END) gives | The pass rate | The number passed | The average mark | Always 1 || It is the share of ones.
@ In CASE, if two conditions are true | The first one wins | The last one wins | Both are returned | It fails || Checking stops at the first match.

=== sql-selfjoin | Self joins, cross joins and anti joins | 9 | self join, cross join, anti join, semi join, exists
> A table can be joined to itself, to everything, or used only to check whether a match exists.
& grid: join, answers | self join, how do rows in one table relate? | cross join, what are all the pairs? | semi join (EXISTS), who has at least one? | anti join (NOT EXISTS), who has none?
A **self join** gives the same table two nicknames. A **cross join** makes every combination, which is handy for building a full calendar so that empty days still show as zero.

**EXISTS** stops at the first match and never multiplies rows. That makes it safer than a join when you only need a yes or no.
~~~sql
-- pairs of customers in the same city
SELECT a.name AS one, b.name AS two, a.city
FROM customers a
JOIN customers b ON a.city = b.city AND a.customer_id < b.customer_id
ORDER BY a.city, one
LIMIT 6;

-- customers with at least one order over 100, each shown once
SELECT name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o
              WHERE o.customer_id = c.customer_id AND o.amount > 100);

-- every city with every category, even when nothing was sold
SELECT t.city, k.category
FROM (SELECT DISTINCT city FROM customers) t
CROSS JOIN (SELECT DISTINCT category FROM products) k
ORDER BY t.city, k.category
LIMIT 6;
~~~
! In a self join, «a.id < b.id» keeps each pair once. With «<>» you get every pair twice.
* self join: same table, two nicknames
* cross join: rows × rows, careful!
* ==EXISTS== = has a match, no duplicates
* NOT EXISTS = has none, safe with NULLs
* calendar cross join shows the zeros
? Why use EXISTS in place of a JOIN to find customers who ordered? || A join returns one row per order, so a customer with five orders appears five times and needs DISTINCT. EXISTS only asks whether any order exists, so each customer appears once, and the database can stop looking after the first match.
@ Cross joining 100 rows with 30 rows gives | 3,000 rows | 130 rows | 100 rows | 30 rows || Every row pairs with every other.
@ In a self join for pairs, a.id < b.id | Removes mirrored pairs and self pairs | Sorts the output | Finds the smallest | Is required syntax || Each pair then appears once.
@ Days with no sales are missing from your report. Fix it by | Left joining sales to a full calendar | Adding LIMIT | Using HAVING | Sorting by date || The calendar supplies the missing days.

=== sql-sets | UNION, INTERSECT and EXCEPT | 7 | union, union all, intersect, except, set operations
> Stack results on top of each other, keep what they share, or subtract one from the other.
& venn: query A | query B | INTERSECT
Joins put tables **side by side**. Set operations put results **on top of each other**. Both queries need the same number of columns, in the same order, with matching types.

**UNION** removes repeated rows, which takes extra work. **UNION ALL** keeps everything and is faster.
~~~sql
SELECT customer_id FROM orders WHERE order_date <  '2026-03-01'
INTERSECT
SELECT customer_id FROM orders WHERE order_date >= '2026-03-01';   -- ordered in both periods

SELECT customer_id FROM customers
EXCEPT
SELECT customer_id FROM orders;                                     -- never ordered

SELECT 'customers' AS table_name, COUNT(*) AS n FROM customers
UNION ALL SELECT 'orders', COUNT(*) FROM orders
UNION ALL SELECT 'products', COUNT(*) FROM products;
~~~
EXCEPT is also a quick test. If «A EXCEPT B» and «B EXCEPT A» both return nothing, the two results hold the same rows.
! Columns are matched by position, not by name. Swapping two number columns gives wrong data and no error.
* UNION: stack, no repeats
* UNION ALL: stack, keep all, ==faster==
* INTERSECT: in both
* EXCEPT: in the first only
* same number and order of columns
? How can you check that a rewritten query gives the same result as the old one? || I run old EXCEPT new and new EXCEPT old. Both should be empty. I also compare the row counts, because EXCEPT ignores how many times a row repeats.
@ UNION ALL compared with UNION | Keeps duplicates and is faster | Removes duplicates | Sorts the rows | Joins on a key || No duplicate check is needed.
@ Which finds ids in A but not in B? | A EXCEPT B | A UNION B | A INTERSECT B | B EXCEPT A || EXCEPT subtracts the second set.
@ The two halves of a UNION must have | The same number of columns | The same table | The same number of rows | The same WHERE || Types should match by position too.

=== sql-subquery | Subqueries: a query inside a query | 9 | subquery, correlated subquery, scalar subquery, derived table
> Use one question's answer inside another question.
& nest: outer query: which orders are above ... | inner query: the average amount
There are three shapes. A **single value**, which you can compare with. A **list**, which you use with IN. A **table**, which you put in FROM.

A **correlated** subquery mentions the outer row, so it is worked out again for each row. It reads naturally but can be slow. A window function often does the same job in one pass.
~~~sql
-- single value: orders above the average
SELECT order_id, amount FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders)
ORDER BY amount DESC LIMIT 5;

-- correlated: orders above that customer's own average
SELECT o.order_id, o.customer_id, o.amount FROM orders o
WHERE o.amount > (SELECT AVG(x.amount) FROM orders x
                  WHERE x.customer_id = o.customer_id)
ORDER BY o.customer_id LIMIT 5;

-- the same idea with a window, one pass
SELECT order_id, customer_id, amount FROM (
  SELECT *, AVG(amount) OVER (PARTITION BY customer_id) AS own_avg FROM orders
)
WHERE amount > own_avg
ORDER BY customer_id LIMIT 5;
~~~
! A subquery used as one value must return one row. If it returns more, many databases raise an error, and SQLite quietly takes the first.
* one value → compare. list → IN. table → FROM
* correlated = ==runs per outer row==
* window function often replaces it
* name long steps with WITH
* test the inner query alone first
? How do you turn a slow correlated subquery into a fast query? || I ask what it computes per group. If it is an aggregate per customer, I either use a window function partitioned by customer, or aggregate once in a CTE and join it back. Both read the table once or twice in place of once per row.
@ A subquery in FROM acts as | A temporary table | A filter | An index | A comment || You select from it like any other table.
@ Which kind mentions a column from the outer query? | Correlated | Scalar only | Derived table | UNION || It depends on the current outer row.
@ Employees paid above their department's average can be found with | AVG() OVER (PARTITION BY department) | LIMIT | ORDER BY salary | COUNT(*) || The window puts the department average on each row.

=== sql-dates | Working with dates in SQL | 8 | date functions, date_trunc, interval, extract, datediff
> Cut dates to the size you need, move them forwards and back, and measure the gaps.
& grid: you want ; PostgreSQL ; SQLite, used here | the month ; date_trunc('month', d) ; strftime('%Y-%m', d) | 7 days later ; d + INTERVAL '7 days' ; date(d, '+7 days') | days between ; b - a ; julianday(b) - julianday(a) | weekday ; EXTRACT(dow FROM d) ; strftime('%w', d)
Every database spells date functions a little differently, but the ideas are the same: **truncate**, **add** and **subtract**. Look up the names for yours.
~~~sql
SELECT order_id, order_date,
       strftime('%Y-%m', order_date) AS month,
       date(order_date, '+30 days')  AS due,
       CASE strftime('%w', order_date) WHEN '0' THEN 'weekend' WHEN '6' THEN 'weekend'
            ELSE 'weekday' END AS kind
FROM orders LIMIT 4;

-- days from sign-up to first order
SELECT c.name, c.signup_date, MIN(o.order_date) AS first_order,
       CAST(julianday(MIN(o.order_date)) - julianday(c.signup_date) AS INTEGER) AS days
FROM customers c JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id ORDER BY days LIMIT 5;
~~~
## Keep the column alone
«WHERE order_date >= '2026-03-01'» can use an index. «WHERE strftime('%m', order_date) = '03'» has to compute every row first, and also mixes March of every year.
! Know the time zone of the column. An order at 8 pm in Texas is already the next day in UTC.
* truncate → group by month
* add: due date, next week
* subtract: days between
* ==do not wrap the column== in WHERE
* check the time zone
? A monthly report is slightly different from the finance team's. Dates are fine on both sides. What do you check? || The time zone used to cut days and months, whether the month end includes the whole last day, and which date is used: order, payment or shipping date. Each one moves a few rows across the border between months.
@ Which filter can use an index on order_date? | order_date >= '2026-03-01' | YEAR(order_date) = 2026 | order_date + 1 = '2026-03-02' | strftime('%m', order_date) = '03' || The column stands alone.
@ date_trunc('month', '2026-03-17') gives | 2026-03-01 | 2026-03-31 | 3 | 2026 || It cuts back to the start of the month.
@ Subtracting two dates usually gives | The number of days between them | A date | A month name | An error always || The exact type depends on the database.

=== sql-strings | Text in SQL | 7 | string functions, concat, substring, trim, upper, replace
> Clean text inside the database, so everyone downstream gets the same clean version.
& flow: '  ANA@Site.org ' > TRIM > LOWER > 'ana@site.org' > part after @ > 'site.org'
The common tools: «TRIM», «LOWER», «UPPER», «LENGTH», «REPLACE», «SUBSTR» and «||», which glues text together. Some databases use «CONCAT».
~~~sql
SELECT name, email,
       UPPER(SUBSTR(name, 1, 1)) || '.' AS initial,
       SUBSTR(email, INSTR(email, '@') + 1) AS domain
FROM customers WHERE email IS NOT NULL;

SELECT SUBSTR(email, INSTR(email, '@') + 1) AS domain, COUNT(*) AS n
FROM customers WHERE email IS NOT NULL
GROUP BY domain ORDER BY n DESC;

SELECT TRIM('  hi  ') AS trimmed, REPLACE('555-01-02', '-', '') AS digits,
       LENGTH('data') AS letters, 'a' || NULL AS glued_with_null;

SELECT city, GROUP_CONCAT(name, ', ') AS people FROM customers GROUP BY city;
~~~
«GROUP_CONCAT», called «STRING_AGG» in PostgreSQL, turns many rows into one line of text.
! Joining on text that was typed by hand is fragile. Clean both sides the same way, or better, join on an id.
* TRIM, LOWER, REPLACE → same shape
* SUBSTR(text, start, how many), starts at 1
* || glues, and ==anything || NULL is NULL==
* STRING_AGG: rows → one text
* case matters in = for most databases
? Two tables should match on email but many rows do not join. What do you look for? || Spaces at the ends, capital letters, and different formats such as plus tags. I compare LOWER(TRIM(email)) on both sides, count how many now match, and look at examples of the rest. Then I fix it where the data enters.
@ SUBSTR('python', 1, 2) gives | py | yt | p | pyt || SQL counts text positions from 1.
@ What does 'Hi ' joined to NULL give? | NULL | 'Hi ' | 'Hi NULL' | 0 || Joining with an unknown gives an unknown.
@ Which turns many rows into one comma list? | STRING_AGG | UNION | TRIM | DISTINCT || GROUP_CONCAT is the SQLite and MySQL name.

=== sql-write | Changing data safely | 8 | insert, update, delete, upsert, merge, returning
> Reading is safe. Writing is not. Look first, change second, and be ready to undo.
& flow: SELECT with your WHERE > check the rows > BEGIN > UPDATE > check again > COMMIT or ROLLBACK
**INSERT** adds rows, **UPDATE** changes them, **DELETE** removes them. An **upsert** inserts a row, or updates it if the key already exists. It makes a job safe to run twice.
~~~sql
INSERT INTO products VALUES (9, 'Desk', 'Home', 150);

UPDATE products SET price = price * 0.9 WHERE category = 'Tech';

INSERT INTO products VALUES (1, 'Notebook', 'Stationery', 6)
ON CONFLICT (product_id) DO UPDATE SET price = excluded.price;   -- upsert

DELETE FROM products WHERE product_id = 5;

SELECT * FROM products;
~~~
This page gives you a fresh copy of the database on every run, so nothing here can break.
! «UPDATE products SET price = 0;» with no WHERE changes every row. So does DELETE. Write the WHERE first, as a SELECT.
* write it as ==SELECT first==
* UPDATE ... SET ... WHERE ...
* no WHERE = every row!
* upsert: insert or update by key
* wrap in BEGIN ... COMMIT, or ROLLBACK to undo
? How do you make a daily load job safe to run twice? || I make it idempotent. Either I delete and reload that one day inside a transaction, or I upsert on a unique key. Then a retry after a failure gives the same result and does not double the rows.
@ UPDATE without WHERE | Changes every row | Changes the first row | Does nothing | Asks you to confirm || Most databases run it at once.
@ An upsert | Inserts, or updates when the key exists | Deletes duplicates | Copies a table | Sorts rows || It needs a unique key to detect the conflict.
@ Before a DELETE you should | Run a SELECT with the same WHERE | Drop the table | Add an index | Use LIMIT 0 || You see exactly which rows would go.

=== sql-ddl | Designing tables: types and constraints | 8 | create table, data types, constraints, unique, check, default
> Rules built into the table stop bad data before it gets in.
& grid: rule, stops | PRIMARY KEY, repeated or missing ids | NOT NULL, missing values | UNIQUE, the same email twice | CHECK (age > 0), impossible values | FOREIGN KEY, orders for nobody | DEFAULT, forgetting to fill it
Choose the smallest honest type. Use «DATE» for dates, never text. Use «DECIMAL» for money, never float. Phone numbers are text, since you never add them up.
~~~sql
CREATE TABLE enrolments (
  id         INTEGER PRIMARY KEY,
  student    TEXT    NOT NULL,
  course     TEXT    NOT NULL,
  score      INTEGER CHECK (score BETWEEN 0 AND 100),
  joined     TEXT    DEFAULT '2026-01-01',
  UNIQUE (student, course)
);
INSERT INTO enrolments (student, course, score) VALUES ('Ana', 'SQL', 91), ('Leo', 'SQL', 74);
INSERT OR IGNORE INTO enrolments (student, course, score) VALUES ('Ana', 'SQL', 10);   -- breaks UNIQUE
INSERT OR IGNORE INTO enrolments (student, course, score) VALUES ('Mia', 'SQL', 140);  -- breaks CHECK
SELECT * FROM enrolments;

ALTER TABLE enrolments ADD COLUMN passed INTEGER;
UPDATE enrolments SET passed = score >= 75;
SELECT student, score, passed FROM enrolments;
~~~
Both bad rows were refused.
! Code can forget a rule. The table cannot. Put important rules in the database, not only in the app.
* types: smallest that is honest
* money → DECIMAL, never float
* ==constraints== = rules the table enforces
* UNIQUE (a, b) = pair cannot repeat
* ALTER TABLE changes a live table
? Why put constraints in the database if the app already checks its input? || Data also arrives from scripts, imports, other apps and people fixing things by hand. The database is the one place everything passes through. A constraint there guarantees the rule for good, and it also tells the next reader what is true about the data.
@ Best type for prices? | DECIMAL | FLOAT | TEXT | DATE || Floats round, and cents go missing.
@ UNIQUE (student, course) means | The same student may not take the same course twice | Each student has one course | Each course has one student | Both are primary keys || The pair as a whole must be unique.
@ A foreign key stops | An order for a customer who does not exist | Slow queries | Long names | Null prices || The value must exist in the other table.

=== sql-views | Views, procedures and triggers | 8 | view, materialized view, stored procedure, trigger, function
> Save a query under a name and use it like a table.
& vs: View: stores the question; always fresh; costs time on every read | Materialised view: stores the answer; quick to read; must be refreshed
A **view** hides a complicated join behind a simple name and gives everyone the same definition of, say, "active customer". It stores no data.

A **materialised view** saves the result, so reading is quick, but it is only as fresh as its last refresh. A **stored procedure** is a saved program in the database. A **trigger** runs by itself when a row changes, for example to keep a history.
~~~sql
CREATE VIEW customer_value AS
SELECT c.customer_id, c.name, COUNT(o.order_id) AS orders, COALESCE(SUM(o.amount), 0) AS spent
FROM customers c LEFT JOIN orders o
  ON o.customer_id = c.customer_id AND o.status = 'paid'
GROUP BY c.customer_id, c.name;
SELECT * FROM customer_value WHERE spent > 150 ORDER BY spent DESC;

CREATE TABLE price_history (product_id INTEGER, old REAL, new REAL);
CREATE TRIGGER keep_prices AFTER UPDATE OF price ON products
BEGIN
  INSERT INTO price_history VALUES (old.product_id, old.price, new.price);
END;
UPDATE products SET price = price + 5 WHERE category = 'Home';
SELECT * FROM price_history;
~~~
! Triggers work out of sight. A slow or wrong one is hard to find. Keep them few, short and written down.
* view = saved question
* materialised view = ==saved answer==
* one shared definition for everyone
* trigger runs by itself on change
* procedure = program inside the database
? When would you choose a materialised view? || When the query is heavy, is read often, and does not have to be up to the second, such as a daily summary behind a dashboard. I decide how often to refresh it and show the last update time to readers.
@ An ordinary view stores | The query only | A copy of the data | An index | The result until tomorrow || It runs again each time you read it.
@ A dashboard query takes 2 minutes and data changes nightly. Use | A materialised view | A trigger | A plain view | A cross join || Refresh it after the nightly load.
@ A trigger runs | By itself when data changes | When you call it | Once a day | When the server restarts || It is tied to an insert, update or delete.

=== sql-frames | Window frames: moving averages and more | 9 | window frame, rows between, moving average, first_value, ntile, percent_rank
> The frame says which neighbours each row may look at.
& cells: 10 20 *30* *40* *50* 60 70 | ROWS BETWEEN 2 PRECEDING AND CURRENT ROW, seen from the row with 50
**ROWS** counts rows. **RANGE** counts by value, so equal dates are taken together. With ORDER BY and no frame, the default is RANGE from the start to the current value, which is why ties can surprise you.
~~~sql
WITH daily AS (
  SELECT order_date AS day, SUM(amount) AS total FROM orders GROUP BY order_date
)
SELECT day, total,
       ROUND(AVG(total) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS avg_3,
       SUM(total) OVER (ORDER BY day ROWS UNBOUNDED PRECEDING) AS so_far,
       FIRST_VALUE(total) OVER (ORDER BY day) AS first_day
FROM daily LIMIT 6;

SELECT name, salary,
       NTILE(4) OVER (ORDER BY salary DESC) AS quarter,
       ROUND(PERCENT_RANK() OVER (ORDER BY salary), 2) AS pct_rank,
       ROUND(100.0 * salary / SUM(salary) OVER (), 1) AS share_of_pay
FROM employees ORDER BY salary DESC;
~~~
An empty «OVER ()» means "all rows", which makes a share of the total easy.
! LAST_VALUE with the default frame returns the current row, not the last. Add «ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING».
* frame = which rows I can see
* moving average: ROWS BETWEEN n PRECEDING AND CURRENT ROW
* running total: UNBOUNDED PRECEDING
* OVER () = ==the whole table==
* NTILE(4) = quarters
? A 7-day moving average looks wrong when some days have no rows. Why? || ROWS counts rows, not days. If days are missing, seven rows may cover two weeks. I first join to a calendar so each day has a row, with zero where nothing happened, or use a RANGE frame with an interval if the database supports it.
@ ROWS BETWEEN 6 PRECEDING AND CURRENT ROW covers | 7 rows | 6 rows | 13 rows | All rows || Six before, plus this one.
@ salary / SUM(salary) OVER () gives | Each person's share of all pay | The running total | The average | The rank || The empty window is the full table.
@ Why does LAST_VALUE often return the current row? | The default frame ends at the current row | It is broken | It ignores ORDER BY | It needs LIMIT || Widen the frame to the end.

=== sql-topn | Top N per group and removing duplicates | 8 | top n per group, deduplicate, row_number, qualify, latest record
> Number the rows inside each group, then keep the numbers you want.
& flow: split into groups > order inside each > number 1, 2, 3 > keep number 1
One pattern answers many questions: the latest order per customer, the three best products per category, or one clean copy of each duplicate.
~~~sql
-- latest order per customer
WITH numbered AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id
                               ORDER BY order_date DESC, order_id DESC) AS rn
  FROM orders
)
SELECT customer_id, order_id, order_date, amount
FROM numbered WHERE rn = 1 ORDER BY customer_id LIMIT 5;

-- keep one login per customer per day, the rest are duplicates
WITH d AS (
  SELECT customer_id, login_date,
         ROW_NUMBER() OVER (PARTITION BY customer_id, login_date) AS copy_no
  FROM logins
)
SELECT SUM(copy_no = 1) AS keep, SUM(copy_no > 1) AS remove FROM d;
~~~
Some databases, such as Snowflake, BigQuery and DuckDB, let you filter directly with «QUALIFY rn = 1».
## Pick the right numbering
Exactly one row per group: ROW_NUMBER. Everyone tied for first: RANK or DENSE_RANK.
! Give the ORDER BY a tie-breaker, such as the id. Without it the "latest" row can change from run to run.
* PARTITION BY = the group
* ORDER BY = what "best" means
* ==rn = 1== keeps the winner
* add a tie-breaker
* duplicates: partition by the columns that should be unique
? How would you remove duplicates but keep the newest version of each record? || I partition by the columns that define a record, order by the update time descending with the id as tie-breaker, number the rows and keep number one. I count how many are removed first, and I find out why duplicates arrive.
@ Top 3 products in each category needs PARTITION BY | category | product | price | nothing || The numbering restarts for each category.
@ Two people tie for first and you want both. Use | RANK | ROW_NUMBER | LIMIT 1 | NTILE || ROW_NUMBER would drop one of them.
@ Why add order_id to the ORDER BY? | To break ties the same way each time | To speed it up | To group by it | It is required || It makes the result repeatable.

=== sql-gaps | Gaps and islands: streaks | 10 | gaps and islands, streaks, sessions, consecutive days
> Subtract the row number from the date. Inside a streak, the answer stays the same.
& grid: day, row number, day minus number | 5, 1, ==4== | 6, 2, ==4== | 7, 3, ==4== | 10, 4, 6 | 11, 5, 6
Both the date and the row number go up by one inside a streak, so their difference does not move. When a day is skipped, the difference jumps and a new group begins. Grouping by that difference gives you each streak.

For **sessions**, mark a row as "new" when the gap from the row before is too long, then add up the marks.
~~~sql
WITH days AS (SELECT DISTINCT customer_id, login_date FROM logins),
marked AS (
  SELECT customer_id, login_date,
         julianday(login_date) - ROW_NUMBER() OVER (
           PARTITION BY customer_id ORDER BY login_date) AS island
  FROM days
)
SELECT customer_id, MIN(login_date) AS start, MAX(login_date) AS finish, COUNT(*) AS days_in_a_row
FROM marked GROUP BY customer_id, island
ORDER BY days_in_a_row DESC, customer_id LIMIT 6;

WITH g AS (
  SELECT customer_id, order_date,
         julianday(order_date) - julianday(LAG(order_date) OVER (
           PARTITION BY customer_id ORDER BY order_date)) AS gap
  FROM orders
)
SELECT customer_id, order_date,
       SUM(gap IS NULL OR gap > 30) OVER (PARTITION BY customer_id ORDER BY order_date) AS visit_group
FROM g LIMIT 8;
~~~
! Remove repeated days first. Two logins on one day would break the pattern.
* date − ROW_NUMBER = same inside a streak
* DISTINCT days first
* GROUP BY the difference → streaks
* sessions: ==flag the gap, then running sum==
* longest streak = MAX of the counts
? Explain how you find a user's longest streak of daily logins. || I take one row per user per day, number the days in order, and subtract that number from the date. Consecutive days give the same result, so I group by user and that value, count the rows, and take the largest count per user.
@ Why does date minus row number work? | Both grow by one inside a streak | Dates are numbers | It sorts the rows | It removes NULLs || Their difference changes only when a day is missing.
@ To start a new session after 30 quiet minutes, first use | LAG to measure the gap | COUNT(*) | A cross join | UNION || You compare each event with the one before.
@ Duplicate days in the input would | Break streaks into wrong groups | Do nothing | Speed it up | Raise an error || The row number moves while the date does not.

=== sql-pivot | Turning rows into columns and back | 8 | pivot, unpivot, conditional aggregation, crosstab
> Pivot makes a table for people. Unpivot makes one for computers.
& vs: Long: month, status, n; one row per pair | Wide: month, paid, refund; one column per status
The portable way to pivot is one **CASE** per output column, inside an aggregate. Some databases also have a PIVOT keyword. To go back, stack one SELECT per column with **UNION ALL**.
~~~sql
SELECT c.city,
       SUM(CASE WHEN strftime('%m', o.order_date) = '01' THEN o.amount ELSE 0 END) AS jan,
       SUM(CASE WHEN strftime('%m', o.order_date) = '02' THEN o.amount ELSE 0 END) AS feb,
       SUM(CASE WHEN strftime('%m', o.order_date) = '03' THEN o.amount ELSE 0 END) AS mar
FROM orders o JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city;

WITH wide AS (SELECT 'A' AS store, 10 AS jan, 12 AS feb UNION ALL SELECT 'B', 7, 9)
SELECT store, 'jan' AS month, jan AS sales FROM wide
UNION ALL
SELECT store, 'feb', feb FROM wide
ORDER BY store, month DESC;
~~~
! SQL needs to know the output columns in advance. If new categories appear, a pivot with fixed names silently leaves them out. Add an "other" column to catch them.
* pivot = ==SUM(CASE WHEN key = 'x' THEN value END)==
* one CASE per new column
* unpivot = UNION ALL of the columns
* keep data long in storage, pivot at the end
* add "other" for unknown values
? Why keep data long in the warehouse and pivot only in the last step? || Long tables accept new categories without changing the schema, and they filter, group and join in a uniform way. A wide table needs a new column for each new value. Pivoting is about display, so it belongs at the end.
@ The portable way to pivot is | CASE inside an aggregate | A self join only | ORDER BY | HAVING || It works in every database.
@ A new status "disputed" appears. A fixed pivot will | Leave it out unless you add a column | Add it by itself | Fail | Rename it || The columns are fixed in the query.
@ Unpivot uses | UNION ALL of one SELECT per column | GROUP BY | LAG | EXCEPT || Each part turns one column into rows.

=== sql-cohort | Funnels and cohorts | 10 | funnel, cohort, retention, conversion, event data
> A funnel shows where people stop. A cohort shows whether they come back.
& bars: visited 100 | added to cart 46 | bought 21
Both start from an **event table**: who, what and when. For a funnel, find each person's first time at each step, then count how many got there in the right order. For a cohort, group people by when they started, and follow each group.
~~~sql
WITH f AS (
  SELECT customer_id,
         MIN(CASE WHEN event = 'visit'    THEN event_date END) AS visit,
         MIN(CASE WHEN event = 'cart'     THEN event_date END) AS cart,
         MIN(CASE WHEN event = 'purchase' THEN event_date END) AS purchase
  FROM events GROUP BY customer_id
)
SELECT COUNT(visit) AS visited,
       SUM(cart >= visit) AS then_cart,
       SUM(purchase >= cart AND cart >= visit) AS then_bought
FROM f;

WITH firsts AS (
  SELECT customer_id, MIN(strftime('%Y-%m', order_date)) AS cohort FROM orders GROUP BY customer_id
), act AS (
  SELECT DISTINCT o.customer_id, f.cohort,
    (strftime('%Y', o.order_date) - substr(f.cohort, 1, 4)) * 12
     + strftime('%m', o.order_date) - substr(f.cohort, 6, 2) AS month_no
  FROM orders o JOIN firsts f ON f.customer_id = o.customer_id
)
SELECT cohort, SUM(month_no = 0) AS m0, SUM(month_no = 1) AS m1,
       SUM(month_no = 2) AS m2, SUM(month_no = 3) AS m3
FROM act GROUP BY cohort;
~~~
! The newest cohort has not had time to come back. Leave unfinished months blank, or it will look like a collapse.
* event table: who, what, when
* funnel: first time at each step, ==in order==
* cohort = people grouped by start month
* read along a row: is this group staying?
* read down a column: are newer groups better?
? Overall retention looks flat. Why check cohorts anyway? || A flat total can hide two opposite stories. New users may be leaving faster while a loyal old group props up the number. Splitting by start month shows whether each new group behaves better or worse than the last.
@ In a funnel, a purchase before any visit should | Not count as completing the path | Count twice | Replace the visit | Be an error || The steps must happen in order.
@ A cohort is | People who started in the same period | People in one city | A random sample | The best customers || They are then followed over time.
@ The latest cohort shows low month 2 retention because | Month 2 has not finished yet | Users hate it | The query is wrong | Cohorts always fall to zero || Compare only complete periods.

=== sql-recursive | Recursive queries: trees and sequences | 9 | recursive cte, hierarchy, org chart, tree, graph
> Start with one row, find the next ones from it, and repeat until there are none.
& cycle: start rows > join to find the next level > add them > anything new?
A recursive CTE has two halves joined by UNION ALL. The **anchor** gives the first rows. The **recursive part** joins the table to the rows found so far. It stops when a round finds nothing.

Use it for org charts, categories inside categories, parts inside parts, routes, and lists of dates.
~~~sql
WITH RECURSIVE chain AS (
  SELECT emp_id, name, 0 AS level, name AS path
  FROM employees WHERE manager_id IS NULL            -- anchor: the boss
  UNION ALL
  SELECT e.emp_id, e.name, c.level + 1, c.path || ' > ' || e.name
  FROM employees e JOIN chain c ON e.manager_id = c.emp_id
)
SELECT level, name, path FROM chain ORDER BY path LIMIT 8;

WITH RECURSIVE days(d) AS (
  SELECT '2026-03-01' UNION ALL
  SELECT date(d, '+1 day') FROM days WHERE d < '2026-03-07'
)
SELECT d, COALESCE(SUM(o.amount), 0) AS sales
FROM days LEFT JOIN orders o ON o.order_date = d GROUP BY d;
~~~
% Tell one friend some news, who tells their friends, who tell theirs, until everyone knows.
! A loop in the data, such as A reports to B and B to A, never ends. Add a level limit, or check that the path does not already hold the name.
* WITH RECURSIVE x AS (anchor UNION ALL step)
* stops when a round adds nothing
* carry level and path along
* ==loop danger== → limit the level
* also makes date lists
? How would you find everyone who reports to a manager, directly or not? || I start the recursive CTE with that manager's row. Each round joins employees whose manager_id is in the rows found so far. The final result holds the whole team, with the level showing how far down each person is.
@ The anchor part | Gives the starting rows | Ends the recursion | Sorts the result | Is optional || Each round builds on what came before.
@ Recursion stops when | A round returns no new rows | It reaches 10 levels | You press stop | The table is sorted || Or at a limit you add yourself.
@ Best use of a recursive CTE? | Categories inside categories of unknown depth | A simple total | Sorting names | Removing spaces || A fixed number of joins cannot handle unknown depth.

=== sql-index | Indexes: how lookups get fast | 10 | index, b-tree, composite index, covering index, selectivity
> An index is a sorted copy of a column with pointers back to the rows.
& tree: 50? | below 50: 10; 20; 30 | 50 and above: 60; 70; 90
Without an index the database reads the whole table, which is a **full scan**. With one it walks down a **B-tree**, a wide, shallow tree. A billion rows need only four or five steps.

An index on two columns is sorted by the first, then the second, like a phone book by surname then first name. It helps with the surname alone, or both, but not with the first name alone.
~~~sql
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 2;

CREATE INDEX idx_orders_customer ON orders(customer_id, order_date);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 2;

EXPLAIN QUERY PLAN
SELECT order_date FROM orders WHERE customer_id = 2 ORDER BY order_date;   -- index alone is enough

EXPLAIN QUERY PLAN SELECT * FROM orders WHERE order_date = '2026-03-05';   -- first column missing
~~~
Look for SCAN turning into SEARCH. "COVERING INDEX" means the table itself was not even opened.
## What it costs
Every insert, update and delete must also update each index. Index the columns you filter and join on, not every column.
! A column with few different values, such as true or false, gains little. If half the rows match, reading the table is quicker.
* index = sorted copy + pointers
* B-tree: few steps even for a billion
* (a, b) helps a, or a and b, ==not b alone==
* covering index = no table visit
* reads faster, writes slower
? You have an index on (country, city). Which queries does it help? || Filters on country alone, on country and city together, and on country with sorting by city. It does not help a filter on city alone, because cities are only sorted inside each country.
@ An index on (a, b) usually does not help | WHERE b = 1 | WHERE a = 1 | WHERE a = 1 AND b = 2 | WHERE a = 1 ORDER BY b || The leading column is missing.
@ Why not index every column? | Each one slows down writes and takes space | It is not allowed | Reads get slower always | Indexes expire || Every change must update them all.
@ A covering index | Holds all columns the query needs | Covers all rows twice | Is unique | Cannot be used for joins || The table does not have to be read.

=== sql-plan | Reading a query plan | 10 | explain, execution plan, hash join, nested loop, merge join, statistics
> EXPLAIN shows how the database will do the work. Read it to find the step that costs the most.
& tree: total by city | join: read orders (scan); look up customers (index)
Read a plan from the inside out: the deepest steps run first.

There are three ways to join. **Nested loop**: for each row here, look there. It is good when one side is small and the other is indexed. **Hash join**: build a lookup table from the smaller side, then pass the larger one through. It suits large unsorted data. **Merge join**: walk two sorted lists together.
~~~sql
EXPLAIN QUERY PLAN
SELECT c.city, SUM(o.amount)
FROM orders o JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city;

EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE order_id + 0 = 105;     -- maths on the column blocks the index
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE order_id = 105;
~~~
In PostgreSQL, «EXPLAIN ANALYZE» runs the query and shows real times and row counts beside the estimates.
## What to look for
A scan of a huge table when you need few rows. An estimate far from the real count, which means the statistics are old, so run ANALYZE. A sort that spills to disk. A nested loop that repeats a million times.
! EXPLAIN ANALYZE really runs the statement. On a DELETE it deletes. Wrap it in a transaction and roll back.
* deepest step runs first
* nested loop: small + index. hash: large. merge: sorted
* estimated vs real rows ==far apart → old statistics==
* no maths on the filtered column
* fix the costliest step, then measure again
? A query was fast last month and is slow today, with no code change. What could it be? || The data grew past a point where the plan changed, statistics are out of date so the planner guessed wrong, an index was dropped, or something else is locking or loading the server. I compare the plan now with the old one, update statistics and check for waiting locks.
@ Best join method for two large unsorted tables? | Hash join | Nested loop | Cross join | Recursive join || One lookup table, one pass.
@ Estimated 10 rows, actual 2 million. First fix? | Refresh the table's statistics | Add LIMIT | Use SELECT * | Restart the server || The planner chose from wrong guesses.
@ Why does WHERE id + 0 = 5 skip the index? | The index stores id, not id + 0 | Plus is slow | Zero is NULL | id is a key || Keep the column alone on its side.

=== sql-normal | Designing a schema: normal forms and stars | 10 | normalization, 3nf, star schema, snowflake schema, fact table, dimension, slowly changing dimension
> For apps, store each fact once. For analysis, build a simple star that is easy to query.
& vs: App database (normalised): many small tables; each fact once; safe to change | Analysis (star): one big fact table; a few wide dimensions; few joins
**Normal forms** in plain words. First: one value per cell. Second and third: every column depends on the key, the whole key and nothing but the key. If a city name depends on the postcode, not on the customer, it belongs in a postcode table.

A **star schema** has a **fact** table of events with numbers, surrounded by **dimensions** that describe who, what, where and when.
~~~sql
CREATE TABLE fact_sales AS
SELECT i.order_id, o.customer_id, i.product_id, o.order_date,
       i.quantity, i.quantity * p.price AS revenue
FROM order_items i
JOIN orders o ON o.order_id = i.order_id
JOIN products p ON p.product_id = i.product_id
WHERE o.status = 'paid';

SELECT p.category, c.city, SUM(f.revenue) AS revenue
FROM fact_sales f
JOIN products p ON p.product_id = f.product_id
JOIN customers c ON c.customer_id = f.customer_id
GROUP BY p.category, c.city ORDER BY revenue DESC LIMIT 5;
~~~
## When facts about people change
A customer moves from Austin to Dallas. Do old sales belong to Austin? **Type 1** overwrites and loses history. **Type 2** adds a new row with start and end dates and keeps it.
! State the grain of a fact table in one sentence, such as "one row per product per order", before you add a single column.
* normal form: ==each fact in one place==
* star: facts in the middle, dimensions around
* fact = event + numbers. dimension = description
* type 1 overwrites, type 2 keeps history
* decide the grain first
? Why is a normalised design good for an app but awkward for analysis? || An app makes many small changes, and storing each fact once keeps them fast and consistent. Analysis reads many rows across many facts, and a normalised design needs a long chain of joins. A star gives few joins and clear names, at the price of some repeated text.
@ "One row per product per order" describes | The grain | The key | The dimension | The index || It says what one row means.
@ To keep a customer's past addresses, use | A type 2 dimension | A type 1 overwrite | A view | A trigger only || New row, with dates of validity.
@ Which belongs in the fact table? | Quantity sold | Product name | Customer city | Month name || Facts are measurements, dimensions describe them.

=== sql-transactions | Transactions, locks and isolation | 10 | transaction, acid, isolation level, lock, deadlock, mvcc
> A transaction is a promise: all of these changes happen, or none of them do.
& flow: BEGIN > take 50 from Ana > give 50 to Leo > COMMIT: both kept | flow: BEGIN > take 50 from Ana > crash > ROLLBACK: nothing changed
**ACID**. Atomic: all or nothing. Consistent: the rules hold before and after. Isolated: people working at once do not see each other's half-done work. Durable: once saved, it survives a power cut.
~~~sql
CREATE TABLE accounts (name TEXT PRIMARY KEY, money INTEGER CHECK (money >= 0));
INSERT INTO accounts VALUES ('Ana', 100), ('Leo', 20);

BEGIN;
UPDATE accounts SET money = money - 50 WHERE name = 'Ana';
UPDATE accounts SET money = money + 50 WHERE name = 'Leo';
COMMIT;
SELECT * FROM accounts;

BEGIN;
UPDATE accounts SET money = money - 30 WHERE name = 'Ana';
ROLLBACK;                          -- changed our mind
SELECT * FROM accounts;
~~~
## Isolation levels
**Read committed**: you only see finished changes, but the same query can give a new answer a moment later. **Repeatable read**: rows you have read stay the same. **Serialisable**: as if everyone took turns. Safer means slower, with more retries.

A **deadlock** is when two transactions each hold what the other needs. The database stops one of them. Always lock things in the same order.
! Keep transactions short. One left open during a coffee break can block everyone else.
* ACID: atomic, consistent, isolated, durable
* BEGIN ... COMMIT or ROLLBACK
* safer isolation = slower
* deadlock: ==same order== avoids it
* keep it short
? Two people buy the last ticket at the same moment. How do you prevent selling it twice? || I do the check and the change in one step inside a transaction, such as UPDATE seats SET sold = 1 WHERE id = 7 AND sold = 0, then look at how many rows changed. Only one buyer gets a one. Locking the row first or a serialisable level also works.
@ A crash happens halfway through a transaction. The database | Undoes the unfinished part | Keeps half | Deletes the table | Repeats it forever || That is atomicity.
@ Strongest isolation level? | Serialisable | Read committed | Read uncommitted | Repeatable read || It behaves as if transactions ran one after another.
@ Best way to avoid deadlocks? | Lock rows in the same order everywhere | Use longer transactions | Turn off indexes | Add more columns || No circle of waiting can form.

=== sql-warehouse | Inside a data warehouse | 10 | data warehouse, columnar storage, partitioning, clustering, snowflake, bigquery, redshift, lakehouse
> A warehouse is built to read billions of rows but only a few columns at a time.
& grid: app database, warehouse | many tiny reads and writes, few huge reads | stored row by row, stored column by column | one machine often, many machines | indexes, partitions and clustering
**Column storage** reads only the columns you ask for and compresses them well. **Partitions** split a table, usually by date, so a query for one day skips every other day. **Clustering** sorts data inside each partition.

Storage and computing are separate. Many teams can query the same data without slowing each other. Often you pay by how much data is read, so a careless query costs real money.
~~~sql
-- PostgreSQL, Snowflake and BigQuery share this shape. Here we only show the thinking.
SELECT 'SELECT * , 5 years'            AS query, 2000.0 AS gb_read
UNION ALL SELECT '3 columns of 40, 5 years', ROUND(2000.0 * 3 / 40, 1)
UNION ALL SELECT '3 columns, last 7 days',   ROUND(2000.0 * 3 / 40 * 7 / 1826, 2);

SELECT order_date, COUNT(*) AS n FROM orders
WHERE order_date >= '2026-03-01' AND order_date < '2026-04-01'     -- lets partitions be skipped
GROUP BY order_date;
~~~
## Lake, warehouse, lakehouse
A **lake** is cheap storage for raw files of any kind. A **warehouse** holds clean tables. A **lakehouse** adds tables, transactions and history on top of lake files with formats such as Delta Lake and Apache Iceberg.
! LIMIT 10 does not make a query cheap. The warehouse may still read every column of every row first.
* columns, not rows → read only what you ask
* ==always filter on the partition column==
* no SELECT * on big tables
* storage and compute are separate
* lakehouse = files + table features
? Your warehouse bill doubled. Where do you look first? || At the queries that read the most data and the ones that run most often. Typical causes are SELECT * on wide tables, missing partition filters, dashboards refreshing every few minutes, and the same heavy query run by many people. I add filters, select columns, and store shared results as a table.
@ Reading 3 of 40 equal-size columns scans about | 7.5% of the data | 40% | 100% | 3 rows || 3 divided by 40.
@ A date partition helps when | The query filters on that date | You add LIMIT | You sort by name | You use SELECT * || Other partitions are skipped entirely.
@ Delta Lake and Iceberg add what to a data lake? | Transactions and table history | Charts | Faster networks | Machine learning models || They make files behave like tables.
`);
