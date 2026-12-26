/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== sql-group | GROUP BY and HAVING in depth | 7 | group by, having, count, distinct, conditional count
> GROUP BY makes one row per group, WHERE filters rows before that, HAVING filters groups after it.
& flow: all rows > WHERE: which rows? > GROUP BY: make piles > HAVING: which piles? > SELECT
Every column in the SELECT must either be in the GROUP BY or stand inside a function such as SUM. Otherwise the database would not know which value of the pile you mean.
~~~sql
SELECT customer_id,
       COUNT(*)                                            AS orders,
       ROUND(SUM(amount), 2)                               AS total,
       SUM(CASE WHEN status = 'refund' THEN 1 ELSE 0 END) AS refunds
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY customer_id
HAVING COUNT(*) >= 2
ORDER BY total DESC
LIMIT 5;
~~~
~~~sql
SELECT COUNT(*) AS lines, COUNT(DISTINCT customer_id) AS people FROM orders;
~~~
% Sorting laundry: first throw out the dirty things, then make piles, then look only at the large piles.
! WHERE COUNT(*) > 2 does not work. When WHERE runs, there are no piles yet.
? What is the difference between COUNT(*), COUNT(x) and COUNT(DISTINCT x)? || The first counts rows, the second counts rows where x is not NULL, the third counts how many different values x has.
@ Which one filters groups? | HAVING | WHERE | ORDER BY | LIMIT || HAVING runs after the groups are made.
@ COUNT(city) with 10 rows and 3 NULLs gives | 7 | 10 | 3 | NULL || NULLs are not counted.
@ Can you use WHERE and HAVING together? | Yes, first rows and then groups | No | Only without GROUP BY | Only with a join || They work at different moments.

=== sql-exists | EXISTS, IN and the NULL trap | 7 | exists, in, not in, not exists, semi join, anti join
> EXISTS only asks "is there at least one?", so it never doubles your rows.
& vs: Join: gives you columns of both; can double rows | EXISTS: only yes or no; never doubles
Use a join when you need something from the other table. Use EXISTS when you only want to know if there is a partner. For "has none", NOT EXISTS is the safe way.
~~~sql
SELECT c.name
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.amount > 100)
ORDER BY c.name LIMIT 5;
~~~
~~~sql
SELECT c.name
FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);
~~~
~~~sql
SELECT 'without NULL' AS list, 3 NOT IN (1, 2)       AS answer
UNION ALL
SELECT 'with NULL',            3 NOT IN (1, 2, NULL);
~~~
% The bouncer asks: "Do you know anybody inside?" One name is enough. He does not want the whole list.
! NOT IN with a NULL in the list gives no rows at all. The database says: "I do not know."
? Why does NOT IN fail with a NULL? || 3 NOT IN (1, NULL) means 3 is not 1 and 3 is not NULL. The second part is unknown, so the whole answer is unknown, and WHERE keeps only what is true.
@ What does EXISTS return? | True or false | A number | The first row | All rows || It stops at the first match.
@ Which one is safe when NULLs are possible? | NOT EXISTS | NOT IN | != ALL | A cross join || It is not disturbed by unknown values.
@ Why can a join double rows? | One customer has several orders | It is slow | NULLs are added | It sorts || Each match gives a line of its own.

=== sql-percent | Percent, ratios and safe division | 6 | percent, ratio, integer division, nullif, share, weighted
> Divide the sums, not the averages, and guard against zero and whole numbers.
& cells: 1/4 = *0* | whole number by whole number gives a whole number. Write 1.0/4
Three small traps wait in every ratio: whole numbers lose the part behind the point, zero below the line stops the query, and the average of percents is not the percent.
~~~sql
SELECT 1/4 AS wrong, 1.0/4 AS right_way, 10.0/NULLIF(0, 0) AS no_crash;
~~~
~~~sql
SELECT status,
       COUNT(*)                                             AS n,
       ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1)   AS percent
FROM orders GROUP BY status ORDER BY n DESC;
~~~
~~~sql
WITH d(day, visits, sales) AS (VALUES ('Mon', 1000, 20), ('Tue', 10, 5))
SELECT ROUND(AVG(100.0 * sales / visits), 1)      AS average_of_percents,
       ROUND(100.0 * SUM(sales) / SUM(visits), 1) AS real_percent
FROM d;
~~~
% Two classes: one with 30 children, one with 2. The average grade of the school is not the middle of the two averages.
! "Up by 5 percent" and "up by 5 percentage points" are not the same: from 10 to 10.5, or from 10 to 15.
? How do you show a conversion rate per week when some weeks have no visits? || Sum of orders times 1.0 divided by NULLIF of the sum of visits and 0. Weeks without visits then show NULL and not an error, and I can decide what to print.
@ What is 1/4 in PostgreSQL or SQLite? | 0 | 0.25 | 4 | An error || Both are whole numbers. Multiply by 1.0 first. MySQL gives 0.25, so test yours.
@ What does NULLIF(x, 0) do? | It makes NULL out of 0 | It makes 0 out of NULL | It tests if x is NULL | It divides || Dividing by NULL gives NULL and not an error.
@ From 20% to 25% is a growth of | 5 percentage points | 5 percent | 20 percentage points | 125 percent || In percent it is 25, because 5 is a quarter of 20.

=== sql-rank | Ranking: ROW_NUMBER, RANK, DENSE_RANK, NTILE | 7 | row_number, rank, dense_rank, ntile, ranking, window
> All of them count from the top. They only differ in what they do with a draw.
& grid: points, ROW_NUMBER, RANK, DENSE_RANK | 90, 1, 1, 1 | 90, 2, 1, 1 | 80, 3, 3, 2 | 70, 4, 4, 3
A window function works out its number without squeezing the rows together. PARTITION BY starts again for each group, ORDER BY says who comes first.
~~~sql
WITH s(name, points) AS (VALUES ('Ana', 90), ('Leo', 90), ('Mei', 80), ('Sam', 70))
SELECT name, points,
       ROW_NUMBER() OVER (ORDER BY points DESC, name) AS row_no,
       RANK()       OVER (ORDER BY points DESC)       AS rnk,
       DENSE_RANK() OVER (ORDER BY points DESC)       AS dense,
       NTILE(2)     OVER (ORDER BY points DESC)       AS half
FROM s;
~~~
~~~sql
SELECT customer_id, order_date, amount FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS n FROM orders
) WHERE n = 1 ORDER BY customer_id LIMIT 5;
~~~
% At the Olympics two people share gold, and then nobody gets silver. That is RANK.
! Without a second sort column, ROW_NUMBER decides a draw by chance, and the result may change tomorrow.
? "Find the second highest salary." Which one do you take? || DENSE_RANK equal to 2. If two people share the highest one, RANK would jump from 1 to 3 and find nobody, and ROW_NUMBER would give the second person with the highest one.
@ Points 90, 90, 80. RANK gives the third | 3 | 2 | 1 | 4 || After a draw of two, one place is left out.
@ Which one never gives the same number twice? | ROW_NUMBER | RANK | DENSE_RANK | NTILE || It simply counts the rows.
@ What does NTILE(4) do? | It splits the rows into four parts | It shows the top 4 | It rounds to 4 digits | It skips 4 rows || For example the best quarter of all customers.

=== sql-lag | Compare with the row before: LAG and LEAD | 7 | lag, lead, first_value, change, difference, window
> LAG brings the value from the row before to this row, so you can subtract.
& flow: Monday 10 > Tuesday 14, before: 10 > change: +4
Without LAG you would have to join the table with itself. LEAD looks forward. FIRST_VALUE looks back to the beginning.
~~~sql
WITH m AS (SELECT substr(order_date, 1, 7) AS month, ROUND(SUM(amount), 0) AS eur FROM orders GROUP BY 1)
SELECT month, eur,
       LAG(eur) OVER (ORDER BY month)                                              AS before,
       ROUND(100.0 * eur / LAG(eur) OVER (ORDER BY month) - 100, 1)                AS change_percent,
       ROUND(100.0 * eur / FIRST_VALUE(eur) OVER (ORDER BY month), 0)              AS start_is_100
FROM m ORDER BY month LIMIT 6;
~~~
~~~sql
SELECT customer_id, ROUND(AVG(gap), 1) AS days_between_orders FROM (
  SELECT customer_id, julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS gap FROM orders
) WHERE gap IS NOT NULL GROUP BY customer_id ORDER BY 2 LIMIT 5;
~~~
% The door frame at home with pencil marks. The new mark is only interesting next to the old one.
! If a month is missing, LAG takes the month before that. Build a full calendar first.
? How do you find customers who came back after more than 60 days? || LAG gives the date of the order before, for each customer. The difference in days is the break. Then I keep the rows with more than 60. The first order has no LAG and drops out.
@ What does LAG give for the first row? | NULL | 0 | The same value | An error || There is nothing before it. You can set another start value.
@ Which one looks at the next row? | LEAD | LAG | FIRST_VALUE | RANK || It leads the way.
@ Why PARTITION BY customer_id? | So one customer does not see another one's order | To sort by date | To make it faster | It is always needed || LAG starts again for each customer.

=== sql-upsert | Upserts and changes over time | 8 | upsert, on conflict, merge, slowly changing, history, scd
> An upsert says: insert it if it is new, change it if it is already there.
& tree: is the key already there? | no: insert a new row | yes: update the old one
Running a load twice must not double the rows. An upsert with a unique key makes that sure. If you must know what was true last March, do not overwrite. Close the old row and add a new one.
~~~sql
CREATE TEMP TABLE stock (sku TEXT PRIMARY KEY, qty INT, seen INT DEFAULT 1);
INSERT INTO stock (sku, qty) VALUES ('pen', 5), ('cup', 2);
INSERT INTO stock (sku, qty) VALUES ('cup', 9), ('hat', 1)
ON CONFLICT (sku) DO UPDATE SET qty = excluded.qty, seen = seen + 1;
SELECT * FROM stock ORDER BY sku;
~~~
~~~sql
CREATE TEMP TABLE address (person TEXT, city TEXT, from_day TEXT, to_day TEXT);
INSERT INTO address VALUES ('Ana', 'Oslo', '2024-01-01', NULL);
UPDATE address SET to_day = '2026-03-01' WHERE person = 'Ana' AND to_day IS NULL;
INSERT INTO address VALUES ('Ana', 'Pune', '2026-03-01', NULL);
SELECT city AS lived_in_2025 FROM address
WHERE person = 'Ana' AND from_day <= '2025-06-01' AND (to_day IS NULL OR to_day > '2025-06-01');
~~~
% Your phone's contacts: a new number for an old friend changes the entry. It does not make a second friend.
! ON CONFLICT needs a unique key. Without one, nothing ever conflicts, and the doubles come in.
? What is a slowly changing dimension of type 2? || Each change makes a new row with a start and an end date. The old row stays. So reports of the past use the value that was true at that time. Type 1 simply overwrites.
@ What does an upsert do with an existing key? | It updates the row | It adds a second row | It raises an error | It deletes the row || Insert or update in one step.
@ Why is it good for daily jobs? | Running it twice changes nothing more | It is shorter | It needs no key | It keeps all versions || That is called idempotent.
@ How do you keep old addresses? | Rows with a from and a to date | Overwrite the city | A longer text | A second database || Then you can ask for any day in the past.

=== sql-json | JSON inside SQL | 7 | json, json_extract, json_each, semi structured, nested
> A JSON column holds data with changing fields, and special functions pull single values out of it.
& flow: {"city":"Oslo","tags":["a","b"]} > '$.city' gives Oslo > '$.tags' gives a list > one row for each tag
Events and answers from APIs often have different fields each time. Keep the raw JSON, and pull out what you need often into real columns.
~~~sql
WITH e(id, body) AS (VALUES
  (1, '{"type":"buy","user":{"name":"Ana"},"items":[{"sku":"pen","n":2},{"sku":"cup","n":1}]}'),
  (2, '{"type":"view","user":{"name":"Leo"}}'),
  (3, '{"type":"buy","user":{"name":"Leo"},"items":[{"sku":"pen","n":5}]}'))
SELECT json_extract(i.value, '$.sku') AS sku, SUM(json_extract(i.value, '$.n')) AS pieces
FROM e, json_each(e.body, '$.items') AS i
WHERE json_extract(e.body, '$.type') = 'buy'
GROUP BY sku ORDER BY pieces DESC;
~~~
~~~sql
SELECT json_extract('{"a":{"b":7}}', '$.a.b') AS inside, json_extract('{"a":1}', '$.x') AS missing,
       json_object('name', 'Ana', 'n', 3) AS made;
~~~
% A drawer with labelled bags. Each bag holds something different, but you know how to open them.
! A spelling mistake in the path gives NULL and no error. Test with a value that you know.
? When do you put data into JSON and when into columns? || Columns for everything that I filter, join or sum often, because they have types, checks and indexes. JSON for rare or changing fields, and for the raw answer of another system.
@ What does '$.user.name' mean? | Start, then user, then name | Dollars of a user | A file path | A column called user.name || The dollar sign is the top of the JSON.
@ What does json_each do? | It makes one row for each element | It counts | It checks the JSON | It sorts keys || So you can group and sum the elements.
@ What do you get for a field that is not there? | NULL | An error | An empty list | 0 || Therefore check your paths.

=== sql-median | Medians, percentiles and histograms in SQL | 7 | median, percentile, histogram, bucket, ntile, distribution
> AVG hides the shape. Percentiles and small piles show it.
& bars: 0 to 50 34 | 50 to 100 21 | 100 to 150 9 | 150 to 200 3
Some databases have PERCENTILE_CONT. Without it you sort, number the rows and take the one in the middle. For a histogram, round each value down to its pile and count.
~~~sql
WITH r AS (SELECT amount, ROW_NUMBER() OVER (ORDER BY amount) AS n, COUNT(*) OVER () AS total FROM orders WHERE amount IS NOT NULL)
SELECT ROUND(AVG(amount), 2) AS median, (SELECT ROUND(AVG(amount), 2) FROM orders) AS average
FROM r WHERE n IN ((total + 1) / 2, (total + 2) / 2);
~~~
~~~sql
SELECT CAST(amount / 50 AS INT) * 50 AS from_eur, COUNT(*) AS orders, substr('##############################', 1, COUNT(*)) AS picture
FROM orders WHERE amount IS NOT NULL GROUP BY 1 ORDER BY 1 LIMIT 10;
~~~
~~~sql
SELECT q AS quarter, ROUND(MIN(amount), 1) AS lowest, ROUND(MAX(amount), 1) AS highest
FROM (SELECT amount, NTILE(4) OVER (ORDER BY amount) AS q FROM orders WHERE amount IS NOT NULL) GROUP BY q;
~~~
% Ten people in a bar earn normal money. A millionaire walks in, and "on average" all are rich.
! You cannot take the median of medians. Go back to the single rows.
? Why report p95 for waiting times? || The average hides the slow cases. The 95th percentile says that 95 of 100 people waited at most this long, so it shows what the unlucky ones feel.
@ The median of 1, 2, 3, 4, 100 is | 3 | 22 | 2 | 100 || The value in the middle after sorting.
@ How do you make piles of 50? | Divide by 50, cut off, times 50 | GROUP BY amount | ORDER BY 50 | LIMIT 50 || 87 becomes 1 and then 50.
@ What does NTILE(4) help you with? | Quarters of the data | The four largest | Rounding | Four columns || Each part has about the same number of rows.

=== sql-checks | Checking data with SQL | 7 | data quality, duplicates, orphan, assert, test, null check
> A good check is a query that returns nothing when all is well.
& stack: Is it fresh? | Is it complete? | Is each key there once? | Does each partner exist? | Are the values possible?
Write each rule as a query that looks for rows that break it. No rows means fine. Then a job can run them all every morning.
~~~sql
SELECT 'customer id twice' AS rule, COUNT(*) AS broken FROM (SELECT customer_id FROM customers GROUP BY customer_id HAVING COUNT(*) > 1)
UNION ALL SELECT 'order without customer', COUNT(*) FROM orders o LEFT JOIN customers c ON c.customer_id = o.customer_id WHERE c.customer_id IS NULL
UNION ALL SELECT 'amount missing or below zero', COUNT(*) FROM orders WHERE amount IS NULL OR amount < 0
UNION ALL SELECT 'date in the future', COUNT(*) FROM orders WHERE order_date > '2027-01-01'
UNION ALL SELECT 'unknown status', COUNT(*) FROM orders WHERE status NOT IN ('paid', 'refund');
~~~
~~~sql
SELECT order_date, COUNT(*) AS n, ROUND(AVG(COUNT(*)) OVER (ORDER BY order_date ROWS BETWEEN 7 PRECEDING AND 1 PRECEDING), 1) AS usual
FROM orders GROUP BY order_date ORDER BY order_date DESC LIMIT 5;
~~~
% A smoke alarm: silent for years, and exactly that is the good news.
! A check that nobody reads is worth nothing. Decide who gets the message and what stops.
? Which three checks do you write first for a new table? || The key is there exactly once, the newest row is from today, and the number of rows is near the usual one. These three find most real problems.
@ What should a check return if all is well? | No rows | All rows | The number 1 | NULL || Every returned row is a problem.
@ What is an orphan? | A row whose partner is missing | A row without a key | A table without rows | A deleted column || For example an order for a customer who does not exist.
@ How do you notice missing data for a day? | Compare the count with the usual one | Count the columns | Sort by date | Look at the average amount || Half the rows means half the files.

=== sql-python | SQL from Python, safely | 7 | sqlite3, parameters, injection, pandas read_sql, connection
> Never build a query by gluing text together. Send the query and the values separately.
& vs: Glued: "… name = '" + name + "'"; one bad name can delete your table | With parameters: "… name = ?", (name,); the value stays a value
The database first reads the query with its gaps, then puts the values in. So a value can never become a command. Let the database do the filtering and summing, and fetch only the result.
~~~norun
import sqlite3, pandas as pd
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, city TEXT)")
con.executemany("INSERT INTO users (name, city) VALUES (?, ?)", [("Ana", "Oslo"), ("Leo", "Pune"), ("O'Brien", "Cork")])
evil = "x' OR '1'='1"
glued = f"SELECT name FROM users WHERE name = '{evil}'"
print("glued :", con.execute(glued).fetchall(), "← everybody!")
print("safe  :", con.execute("SELECT name FROM users WHERE name = ?", (evil,)).fetchall())
print(con.execute("SELECT city FROM users WHERE name = ?", ("O'Brien",)).fetchone())
try:
    with con:                                    # all or nothing
        con.execute("INSERT INTO users (name) VALUES ('Mei')"); con.execute("INSERT INTO nowhere VALUES (1)")
except sqlite3.OperationalError as e: print("rolled back:", e)
print(pd.read_sql("SELECT city, COUNT(*) AS n FROM users GROUP BY city", con))
~~~
% A form with boxes. Whatever you write in the box "name" stays a name, even if it says "open the safe".
! Fetching a whole table to filter it in pandas moves gigabytes for nothing.
? What is SQL injection? || An attacker types text that ends the value and goes on as SQL. If the program glues it into the query, the database runs it. Parameters prevent it, because the value is never read as SQL.
@ What stops SQL injection? | Parameters | Longer passwords | Small letters | A faster server || The value is sent on its own.
@ What does "with con:" do? | All changes together or none | It opens a file | It makes it faster | It closes the program || An error undoes everything inside.
@ Where should the filter run? | In the database | In pandas, after loading all | In the browser | It does not matter || Less data has to travel.

=== sql-nosql | Beyond tables: documents, keys and graphs | 8 | nosql, document, key value, redis, mongodb, graph database, cap
> Tables are the best start. Other kinds of databases are for special needs in speed, size or shape.
& grid: kind, good at, for example | key and value, one look-up in no time, sessions and caches | document, whole objects, a product with all its fields | wide column, enormous amounts of writing, sensor data | graph, who is connected with whom, fraud rings | vector, similar meaning, search and RAG
You give something up each time: joins, strict rules, or the promise that everybody sees the same at once. So first ask how the data will be read.
~~~
import json, time
cache = {}                                                   # key and value, with a time to live
def put(k, v, ttl): cache[k] = (v, time.time() + ttl)
def get(k): v, t = cache.get(k, (None, 0)); return v if time.time() < t else None
put("session:7", {"user": "Ana"}, .05); print(get("session:7")); time.sleep(.06); print(get("session:7"))
docs = [{"_id": 1, "name": "lamp", "watt": 9}, {"_id": 2, "name": "shirt", "size": "M", "colours": ["red", "blue"]}]
find = lambda **q: [d["name"] for d in docs if all(d.get(k) == v or v in (d.get(k) if isinstance(d.get(k), list) else []) for k, v in q.items())]
print(find(colours="red"), find(watt=9))
knows = {"Ana": ["Leo"], "Leo": ["Mei"], "Mei": ["Sam"], "Sam": []}
def within(p, steps): return set() if not steps else {q for x in knows[p] for q in {x} | within(x, steps - 1)}
print("up to 2 steps from Ana:", sorted(within("Ana", 2)))
~~~
% A hammer, a saw, a screwdriver. You can hit a nail with a saw. You should not.
! "We need NoSQL because we will be huge" is a weak reason. A normal database handles millions of rows on one computer.
? What does eventual consistency mean? || After a change, different copies can show different values for a short time, and later all agree. For likes under a photo that is fine. For the balance of an account it is not.
@ Which kind fits login sessions? | Key and value | Graph | A data warehouse | A spreadsheet || One key, one quick look-up, and it may expire.
@ "Friends of friends" is a question for | a graph database | a key value store | a wide column store | a file || It walks along connections.
@ What is a safe first choice? | A relational database | The newest one | All at once | A graph database || Change only when you have a reason that you can measure.
`);
