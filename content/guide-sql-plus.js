/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== sql-group
i A teacher collects the exam papers. First she puts away the ones without a name. Then she makes a pile for each class. Then she takes only the piles with more than twenty papers. Three steps, and the order matters. SQL does the same.
d Follow the rows from left to right. WHERE looks at single rows. HAVING looks at whole piles.
s Take the orders since January. That is WHERE. | Make one pile for each customer. That is GROUP BY. | Count and add up in each pile. | Keep only piles with at least two orders. That is HAVING. | Sort them and show the first five.
w group = all rows with the same value | aggregate = one number out of many, such as SUM | HAVING = a filter for groups | DISTINCT = each value only once
c The CASE inside SUM counts only the refunds. This trick is worth learning by heart. | HAVING asks about the pile and not about one row. | The second query shows the difference between lines and people.
u Almost every report: per day, per customer, per country.
m WHERE before the piles, HAVING after the piles. | By hand: rows A A B, HAVING COUNT(*) > 1 → only A stays. | Error "must appear in GROUP BY"? Put it there, or into MAX().

=== sql-exists
i "Have you ever been to Paris?" You say yes. You do not tell all your five trips. The question only wanted a yes or a no. In SQL there is a word for exactly this kind of question.
d On the left you get the details, and sometimes too many lines. On the right you only get an answer.
s Go through the customers one by one. | For each one, look into the orders. | Is there one above 100? Stop looking, the answer is yes. | Is there none? Then no. | Turn it around with NOT, and you find customers without any order.
w subquery = a query inside another one | correlated = it uses a value from outside | semi join = keep rows that have a partner | anti join = keep rows that have none
c The 1 after SELECT means nothing. Only "is there a row?" counts. | «o.customer_id = c.customer_id» connects the inside with the outside. | The last query shows the trap: with a NULL in the list, the answer is empty and not yes.
u Customers who bought something, products that were never sold, and data that is missing a partner.
m "Is there one?" → EXISTS. "Show me it" → JOIN. | By hand: is 5 NOT IN (1, NULL)? Unknown, not yes. | No rows at all with NOT IN? Look for a NULL.

=== sql-percent
i The newspaper writes: "Risk doubled!" You read on: from one in a million to two in a million. The number was right and still it misled you. With percents you must always ask: percent of what?
d One divided by four should be a quarter. But two whole numbers give a whole number, and the rest is thrown away.
s Multiply by 100.0 first, then divide. | Put NULLIF around the number below the line. | For a share, divide by the sum of all groups. | For a rate over several days, add up first and divide at the end.
w ratio = one number divided by another | share = part of the whole | NULLIF = makes NULL out of a certain value | percentage point = the difference of two percents
c The first query shows both traps side by side. | «SUM(COUNT(*)) OVER ()» is the total over all groups, next to each group. | In the last one, a tiny Tuesday with 50 percent pulls the average up to 26. In truth it is 2.5.
u Conversion rates, error rates, shares of a market, growth.
m First add, then divide. | By hand: 1 of 2 and 1 of 98: average of percents 25.5%, real 2%. | Everything is 0 or 1? Whole numbers were divided.

=== sql-rank
i Two runners cross the line at the same moment. Both get gold. And the next one: silver or bronze? In sport there are different rules for this. In SQL you choose the rule yourself.
d Compare the lines with 90 points. The first way gives 1 and 2, the other two give 1 and 1. Then look at 80: here the last two part ways.
s Sort by points, the best first. | Just count: that is ROW_NUMBER. | Same points, same place, then a gap: RANK. | Same points, same place, no gap: DENSE_RANK. | Split into equal parts: NTILE.
w rank = the place in an order | draw = equal values | partition = start again for each group | window = the rows a function may look at
c In the first query you see all four next to each other. | The second one finds the newest order of each customer. | The number is made inside, and the filter stands outside, because WHERE cannot see it at the same level.
u Top 3 per shop, newest row per customer, removing doubles, best quarter.
m RANK Rests after a draw, DENSE is Dense: no holes. | By hand: 50, 50, 40 → RANK 1 1 3, DENSE 1 1 2. | "Newest per customer"? ROW_NUMBER and then = 1.

=== sql-lag
i "I weigh 70 kilos." So what? "Last month it was 74." Now it is news. A number becomes interesting only next to the one from before. In a table, the one from before stands in another row, and you have to bring it over.
d Tuesday looks one row back, finds 10, and works out +4.
s Put the rows in order, by date. | Look one row back and write that value next to today's. | Subtract, or divide for percent. | For each customer, start again. | The first row has nothing before it, so it stays empty.
w LAG = the row before | LEAD = the row after | FIRST_VALUE = the first row | index = the start is 100
c The first query compares each month with the one before and with the first. | In the second one the dates are subtracted, so you see how many days lie between two orders. | «gap IS NOT NULL» leaves out each first order.
u Growth, breaks between visits, status changes, sensors.
m LAG drags behind, LEAD leads ahead. | By hand: 5, 8, 6 → changes: empty, +3, −2. | Is there a hole in the dates? Then "before" is not yesterday.

=== sql-upsert
i You move to another city. Your doctor changes the address on your card and throws the old one away. The tax office keeps both, with dates. Both are right, because they need different things.
d One question decides: do I know this key? If not, a new row. If yes, the old one is changed.
s A list with new numbers comes in. | "hat" is new, so it is added. | "cup" is already there, so its number is changed. | Nothing is there twice. | If you need the past, end the old row with a date and begin a new one.
w upsert = update or insert | conflict = the key already exists | excluded = the row that wanted to come in | history table = keeps every version with dates
c «excluded.qty» is the new number that came in. | «seen» counts how often a thing arrived. | In the second part Ana has two rows, and each one has its time. | The question for June 2025 finds Oslo, although she lives in Pune today.
u Daily loads, lists of customers, prices and stock.
m Known? Change. New? Add. | By hand: {a: 1} upsert (a, 5), (b, 2) → {a: 5, b: 2}. | "What was it back then?" You need dates on each row.

=== sql-json
i A form has 20 fields, and most people fill in three. You could make a table with 20 columns that are nearly always empty. Or you write down for each person only what they said. JSON is the second way.
d The text on the left holds a city and a list. A path that begins with a dollar sign leads you to the value.
s The dollar sign is the top. | A point goes one level down: «$.user.name». | A list is unfolded, so each element becomes a row. | From there on it is normal SQL: filter, group, sum. | What you use every day gets a real column.
w JSON = text with names and values, also nested | path = the way to a value | unnest = make rows out of a list | semi-structured = has some order, but not always the same
c «json_each» makes two rows out of Ana's two items. | «json_extract» takes the name of the thing and the number. | The view of Leo has no items, so it does not appear. | The second query shows: a wrong path gives NULL.
u Events from websites and apps, answers from APIs, and logs. In other databases the words differ, the idea is the same.
m $ is the front door, each dot opens one more door. | By hand: {"a": [3, 4]} → '$.a[1]' is 4, because counting starts at 0. | NULL everywhere? Look at the spelling of the path.

=== sql-median
i "The average family has 1.8 children." Nobody has ever met 0.8 of a child. The average is a number, not a person. To see how it really is, you need the middle and the shape.
d Each bar is a pile of amounts. Most orders are small, a few are large. The average alone would never tell you that.
s Sort all amounts and give them numbers. | Take the one in the middle. With an even number take two and halve. | For the shape: which pile does each amount belong to? | Count each pile. | Draw a small line of signs, and you have a chart in SQL.
w median = the value in the middle | percentile = so many percent are below it | histogram = how many fall into each pile | bucket = one pile
c The first query finds the median and shows the average next to it. | «CAST(amount / 50 AS INT) * 50» puts 87 into the pile from 50. | «substr» draws the bars. | «NTILE(4)» shows where each quarter begins and ends.
u Prices, waiting times, incomes, and all data with a few very large values.
m Mean moves, median stays in the middle. | By hand: 4, 1, 9, 3 → sorted 1, 3, 4, 9 → median 3.5. | Average far above the median? A few giants.

=== sql-checks
i The pilot goes through a list before each flight. Fuel? Doors? Flaps? A hundred times everything is fine. She does it anyway, because of the one time. Your data needs a list like that too.
d From top to bottom, each line is a question to the table. If one gets the wrong answer, do not go on.
s Write down what must always be true. | Turn it around: find rows where it is not true. | Count them. Zero is good. | Do this for all rules and put them into one list. | Compare today's number of rows with last week's.
w unique = each key only once | orphan = a row without its partner | freshness = how new the newest row is | assertion = something that must be true
c Each line looks for rule breakers and counts them. | The LEFT JOIN finds orders whose customer does not exist. | The last query puts next to each day what is usual, taken from the seven days before.
u Every morning, before the reports go out, and before you train a model.
m Silence is good news. | By hand: ids 1, 2, 2, 3 → one broken rule (2 twice). | A strange report? First run the checks, then think.

=== sql-python
i A new pupil comes to school. His name is "Robert'); DROP TABLE Students;". The school types it in, and all the pupils are gone. It is an old joke among programmers, and it still happens every week somewhere.
d On the left the name becomes a part of the command. On the right it stays in its box.
s Open a connection. | Write the query with a question mark where the value belongs. | Give the values extra, as a tuple. | Put changes that belong together into one block. | Bring only the finished result into pandas.
w parameter = a gap in the query that is filled safely | injection = text that turns into a command | transaction = all or nothing | connection = the open line to the database
c The glued query returns everybody, although no one has that name. | The safe one returns nothing, which is right. | «O'Brien» with its quote sign is no problem either. | In the block with an error, Mei is not saved.
u Every program that talks to a database.
m Values go into the box, never into the sentence. | By hand: name = "a' OR 1=1 --". Glue it and read the query aloud. | An f-string with SQL in it? Stop.

=== sql-nosql
i In your kitchen there is a drawer for forks, a shelf for books and a hook for keys. Nobody puts keys on the bookshelf in alphabetical order. For data there are different places too, and each is good at one thing.
d Read each line from left to right: what it is called, what it can do, and a case where you would use it.
s Ask first: how will I read this data? | One thing by its key, very often? Key and value. | A whole object with changing fields? Document. | Who knows whom? Graph. | None of these? Then tables, as always.
w key-value = a giant dictionary | document = one object with all its fields | TTL = after this time it is deleted | eventual consistency = after a while all copies agree
c «put» and «get» are a tiny cache. After its time is over, the value is gone. | «docs» holds two things with completely different fields. | «within» walks along friendships. In a table each step would be one more join.
u Caches, shops with many kinds of products, social networks, and search by meaning.
m Start with tables, leave only with a reason. | By hand: Ana → Leo → Mei: Mei is 2 steps away. | "Which database?" Answer with "How will you read it?".
`);
