/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== sql-start
i Think of a library. One drawer holds cards for the books, another holds cards for the readers, and a third notes who borrowed what. You do not search the drawers yourself. You ask the librarian: "Show me the three oldest readers." A database is this library, and SQL is the language the librarian understands.
d There are three tables. The arrows show that they are connected. An order carries the number of its customer, so you can always look up who it was.
s Decide what you want to see: name, city and age. That goes after SELECT. | Decide where it is stored: in customers. That goes after FROM. | Decide on the order: oldest first. «ORDER BY age DESC». | Decide how many rows: «LIMIT 3». | Read it aloud. "Select name, city, age from customers, order by age, limit 3." It is almost English.
w table = rows and columns about one kind of thing | primary key = the number that names one row, never repeated | foreign key = a column that points to a row in another table | query = a question to the database
c «ORDER BY age DESC» sorts from high to low. Without DESC it sorts from low to high. | «SELECT DISTINCT city» shows each city only once. | «price * 0.9 AS sale_price» calculates a new column and gives it a name. The table itself does not change. | Each query ends with a semicolon.
u Almost every company, app and website keeps its data in tables that you can ask with SQL.
m You say what, the database decides how. | By hand: SELECT name FROM people = the column "name", all rows. | Is it a table full of ids? You need a join.

=== sql-filter
i You stand in front of a huge wardrobe and look for a blue shirt in size M. You do not carry everything out. You push aside what does not fit until only the right shirts remain. WHERE does this for a table.
d On the left is what you write. On the right is what stays in the result. Try to read each line as a yes or no question.
s You want customers between 20 and 40 years old. Write «WHERE age BETWEEN 20 AND 40». | You only want two cities. Add «AND city IN ('Austin', 'Houston')». | The database asks both questions for every row. | Ana is 34 and lives in Austin. Yes and yes, so she stays. | Priya is 37 but lives in Dallas. She goes.
w condition = a question with yes or no | AND = both must be true | OR = one is enough | LIKE = compare with a pattern, where % means "anything"
c «BETWEEN» includes both ends, so 20 and 40 count. | The brackets around «status = 'refund' OR amount > 100» make sure this pair is decided first. | «LIKE '%i%'» finds every name with an i somewhere in it. | Text always stands in single quotes, numbers do not.
u Finding one customer, looking at last week only, or checking a single product.
m AND makes it smaller, OR makes it larger. | By hand: 100 rows, 20 red, 10 large, 5 both → AND 5, OR 25. | AND and OR together? Set brackets.

=== sql-basics
i At the end of the day a cafe owner does not want to read 400 receipts. She asks: "How many coffees did we sell, and what was the average bill per waiter?" Many rows go in, a few numbers come out. That is what this lesson is about.
d This is the order in which the database works. It is not the order in which you write. It starts with the table, throws rows away, makes groups, throws groups away, and only then shows columns.
s Start with all 12 customers. | WHERE keeps the adults. Omar is 17, so 11 are left. | GROUP BY city makes four piles. | For each pile, count the people and work out the average age. | HAVING keeps the piles with at least two people, and ORDER BY sorts them.
w aggregate = one number from many rows, such as a sum | GROUP BY = make piles | HAVING = a filter for piles | COUNT(*) = how many rows
c «COUNT(*)» counts all rows in the pile. | «AVG(age)» works out the average and skips missing ages. | «WHERE age >= 18» looks at single people. «HAVING COUNT(*) >= 2» looks at whole groups. | «ORDER BY n_customers DESC» can use the new name, because sorting comes last.
u Totals per month, average marks per class, visitors per page.
m Written: SELECT first. Done: SELECT nearly last. | By hand: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY. Say it five times. | A name from SELECT is unknown in WHERE. Now you know why.

=== sql-null
i You find an old photo with a date on the back, but the year is smudged. Is it from the year 2000? You cannot say yes. You also cannot say no. The honest answer is "I do not know". Databases have a special value for exactly this, and it behaves differently from everything else.
d Each line is a question with a NULL in it. Most answers are "unknown", because you cannot compare with something you do not know. Only the last line asks the right question.
s Mei has no email in the table. The cell is NULL, not empty text. | You ask for all emails that are not 'ana@site.org'. | For Mei the database thinks: is an unknown address different? I do not know. | "I do not know" is not "yes", so Mei disappears from the result. | To include her, add «OR email IS NULL».
w NULL = no value known | IS NULL = the correct way to ask for it | COALESCE = take the first value that is not NULL | unknown = the third answer besides true and false
c «COALESCE(email, 'no email')» shows a friendly text where the email is missing. | «COUNT(*)» gives 12 people, «COUNT(email)» only 9, because it skips the missing ones. | The third query loses everyone without an email. | «NULLIF(0, 0)» turns the zero into NULL, so dividing gives NULL and not an error.
u In every real table. Forgetting NULL is one of the most common reasons for wrong numbers.
m NULL is a closed envelope. | By hand: 5 + NULL = NULL. Unknown plus five is still unknown. | Never "= NULL". Always "IS NULL".

=== sql-case
i A parcel service looks at the weight. Under 2 kilos it is "small", under 10 it is "medium", everything else is "large". Nobody writes these words by hand. There is a rule. CASE lets you put such a rule into your question.
d The amount enters at the top. The three boxes are checked from left to right. The first one that fits gives the word.
s An order has the amount 85. | Is it 100 or more? No. | Is it 40 or more? Yes. So the answer is 'medium', and the checking stops. | If nothing fits, ELSE decides. | Now put 1 for "refund" and 0 for the rest. If you add these up, you have counted the refunds.
w CASE = if and else inside SQL | WHEN = the question | THEN = the answer if it is true | conditional sum = adding only what fits a rule
c The first query writes a size next to each order. | «SUM(CASE WHEN status = 'refund' THEN 1 ELSE 0 END)» counts refunds without a second query. | «AVG» of the same ones and zeros is the share of refunds. | Times 100 makes a percent. In February it is 1 of 5, so 20.
u Age groups, price levels, marks, and several counts in one table.
m The first WHEN that is true wins. | By hand: age 70 with "WHEN > 18 adult, WHEN > 65 senior" → adult! | No ELSE? Then the rest is NULL.

=== sql-joins
i You have a guest list with numbers and names. You have another list with numbers and meals. To know that Ana ordered pasta, you put a finger on her number in the first list and look for it in the second. A join does this for all guests at once.
d The left circle holds all customers, the right one all orders. In the middle are the pairs that belong together. An INNER JOIN gives you only the middle. A LEFT JOIN gives you the whole left circle.
s Take the first customer, Ana, with number 1. | Look in orders for customer_id 1. There are several, so Ana gets several rows. | Take Omar, number 4. There is no order. | With INNER JOIN Omar disappears. With LEFT JOIN he stays, and the order columns are empty. | Those empty ones are the people who never ordered.
w join = bring rows from two tables together | ON = the rule for what belongs together | INNER JOIN = only pairs | LEFT JOIN = everything from the first table, with or without a partner
c «ON o.customer_id = c.customer_id» says that the numbers must match. The letters c and o are short names for the tables. | «WHERE o.order_id IS NULL» keeps only customers without an order. | «SUM(o.amount)» adds up all orders of a customer. | «COALESCE(..., 0)» shows 0 for people without orders and not an empty cell.
u Nearly every useful question needs two tables: orders and customers, students and marks, films and actors.
m INNER: both must come. LEFT: the left one comes anyway. | By hand: 3 people, 1 without an order, 1 with two → INNER 3 rows, LEFT 4. | A filter on the right table in WHERE turns LEFT into INNER.

=== sql-selfjoin
i In one list you have people and their cities. You want to know who lives in the same city as whom. The answer is not in a second table. It is hidden in the same table, if you hold it up twice and compare it with itself, like looking into a mirror.
d Each line is one way of combining tables. The right side shows which question it answers. The last two only check if something exists.
s Take the customer table and call it a. Take it again and call it b. | Compare every person in a with every person in b. | Keep the pairs with the same city. | Ana with Ana is useless, and Ana with Leo is the same as Leo with Ana. | The rule «a.customer_id < b.customer_id» removes both problems.
w alias = a short name for a table | self join = a table joined to itself | cross join = every row with every row | EXISTS = is there at least one?
c The first query uses the same table twice, as a and b. | «EXISTS (SELECT 1 ...)» stops at the first order above 100, so each customer appears only once. | «CROSS JOIN» combines every city with every category, also the pairs where nothing was sold.
u Employees and their managers, similar products, calendars without holes, and finding doubles.
m The same table, twice, with two hats. | By hand: 3 players, everyone against everyone: 3 pairs with a.id < b.id. | "Has none"? LEFT JOIN and look for NULL.

=== sql-sets
i Two friends compare their film lists. Which films have both of them seen? Which has only one of them seen? What does the list look like if they put both together? These three questions have three words in SQL.
d Each circle is the result of one query. The middle is what both have in common. Everything together is UNION. The left part alone is EXCEPT.
s Query A gives the customers who ordered before March. | Query B gives those who ordered from March on. | INTERSECT keeps the customers that are in both lists. They came back. | EXCEPT takes one list and removes everyone who is in the other. | UNION ALL simply puts one list under the other.
w UNION = both lists together, without repeats | UNION ALL = both lists together, with repeats | INTERSECT = only what is in both | EXCEPT = in the first, but not in the second
c The first query finds loyal customers. | The second takes all customers and removes those with orders. The people who never ordered remain. | The third builds a small overview of three tables, one line each. | Both parts must have the same number of columns.
u Comparing two months, checking if two results are equal, and putting files of the same form together.
m UNION stacks, JOIN stands side by side. | By hand: {1, 2} UNION ALL {2, 3} → 4 rows, UNION → 3. | You know there are no doubles? UNION ALL is quicker.

=== sql-subquery
i "Who is taller than average?" Before you can answer, you need another answer: what is the average? You solve the small question first, keep the number in your head, and use it for the big one. SQL lets you put the small question inside the large one.
d The inner box is worked out first. Its answer is then used by the outer box.
s The inner query finds the average amount of all orders, about 60. | The outer query now reads: show orders above 60. | Next, a harder one: above the average of the same customer. | For each order, the inner query looks only at that customer's orders. | So Ana is compared with Ana, and Ravi with Ravi.
w subquery = a query inside another query | outer query = the main question | correlated = the inner query uses something from the outer row | IN = is it in this list?
c «(SELECT AVG(amount) FROM orders)» is one number, so you can compare with it. | «WHERE x.customer_id = o.customer_id» connects the inner query with the current order. | The third query gives the same result with a window. It goes through the table only once.
u Above-average orders, customers in a list, and any question that needs another answer first.
m First answer the small question, then the large one. | By hand: above average of 2, 4, 9: average 5 → only 9. | Nested three times? Name the steps with WITH.

=== sql-dates
i "How many days until my birthday?" You count on a calendar. "Which month sells most?" You group by month. Dates look simple, but each database has its own words for these small actions. Learn the three ideas, and look up the words when you need them.
d The rows show four wishes. The middle column is for PostgreSQL, the right column for SQLite, which this page uses. The idea is the same, only the spelling is different.
s You have the date 2026-01-10. | Cut it to the month: «strftime('%Y-%m', order_date)» gives 2026-01. | Add 30 days: «date(order_date, '+30 days')» gives 2026-02-09. | Count the days between two dates: turn both into day numbers and subtract. | Group by the month and you get one row per month.
w truncate = cut a date to the month or year | interval = a length of time, such as 7 days | julianday = a date written as a running number of days | weekday number = 0 for Sunday to 6 for Saturday here
c The first query shows the month, a due date, and if it was a weekend. | «MIN(o.order_date)» finds the first order of each customer. | Subtracting the sign-up date gives the waiting time in days. | «CAST(... AS INTEGER)» removes the decimals.
u Sales per month, late deliveries, birthdays, and how long customers stay.
m Greater or equal the first, less than the next first. | By hand: March = >= 03-01 and < 04-01. Then 31 March, 23:59, is in it. | "BETWEEN" loses the last evening.

=== sql-strings
i Someone types his email with a space in front and capital letters in the middle. It looks fine on the screen. But when you search for it, nothing is found. A little cleaning inside the database saves everybody else from the same surprise.
d Follow the text from left to right. First the spaces go, then the capitals. After that you can cut out the part behind the @.
s Start with '  ANA@Site.org '. | TRIM removes the spaces at both ends. | LOWER makes all letters small: 'ana@site.org'. | INSTR finds the place of the @. It is number 4. | SUBSTR takes everything from number 5 on: 'site.org'.
w TRIM = remove spaces at the ends | SUBSTR = cut out a part | INSTR = find the position of something | concatenate = glue texts together
c The first query makes an initial, such as "A.", and finds the domain. | The second counts how many people use each domain. | «'a' || NULL» gives NULL. One unknown part makes the whole text unknown. | «GROUP_CONCAT» writes all names of a city into one line.
u Cleaning names and emails, making labels, and finding the most used email provider.
m % = anything, _ = exactly one. | By hand: 'a%' finds "ana" and "a". 'a_' finds only "ab". | Searching with % at the front? It reads everything.

=== sql-write
i Reading a letter does no harm. Rewriting it with a pen does. Until now you only asked questions. In this lesson you change things. There is no undo button by default, so careful people always look first and write second.
d Look at the first two boxes. Before you change anything, you ask for exactly the rows you are about to change. BEGIN and COMMIT put a safety net around it.
s You want to lower the price of all Tech products. | First look: «SELECT * FROM products WHERE category = 'Tech'». Are these the right rows? | Say BEGIN. From now on nothing is final. | Change them: «UPDATE products SET price = price * 0.9 WHERE category = 'Tech'». | Check again. Happy? COMMIT. Not happy? ROLLBACK, and everything is as before.
w INSERT = add a row | UPDATE = change rows | DELETE = remove rows | upsert = add it, or change it if it is already there
c «INSERT» adds a desk. | «ON CONFLICT ... DO UPDATE» means: product 1 exists already, so change its price. | «DELETE ... WHERE product_id = 5» removes one row. | Without WHERE, each of these commands would hit the whole table.
u Loading new data every day, correcting mistakes, and saving what a user types in an app.
m Write the WHERE first, then the UPDATE. | By hand: run SELECT with the same WHERE. 3 rows? Then go on. | BEGIN before, COMMIT only when you have looked.

=== sql-ddl
i A good form does not let you write your name in the date box. It stops the mistake before it happens. When you build a table, you can add such rules. They work day and night and never forget.
d On the left is the rule, on the right the mistake that it stops. You choose the rules when you create the table.
s Create a table for course marks. | Say that a student must have a name: NOT NULL. | Say that a mark lies between 0 and 100: CHECK. | Say that nobody can take the same course twice: UNIQUE. | Now try to add a mark of 140. The database refuses.
w schema = the plan of your tables | constraint = a rule that every row must follow | type = the kind of value a column holds | default = the value if you give none
c «id INTEGER PRIMARY KEY» gives every row its own number. | «OR IGNORE» skips a bad row, so the example can continue. Without it you would get an error. | Ana's second entry breaks UNIQUE. Mia's 140 breaks CHECK. Neither is in the table. | «ALTER TABLE» adds a column later.
u Every time you store something new, from a small app to a company database.
m The table should say no for you. | By hand: age INTEGER CHECK (age >= 0) → −5 stays outside. | Every table needs one key that never changes.

=== sql-views
i You have a long question that you ask every Monday. It joins three tables and has twenty lines. You could copy it from an old email each time. Or you give it a name, and from then on you only say the name.
d On the left you save only the question. It is asked fresh each time. On the right you save the answer. It is quicker, but it can be old.
s Write the long query once and check that it is right. | Put «CREATE VIEW customer_value AS» in front of it. | Now «customer_value» behaves like a table. | «SELECT * FROM customer_value WHERE spent > 150» is all you write. | When new orders arrive, the view shows them at once, because it asks again.
w view = a saved question | materialised view = a saved answer | trigger = something that happens by itself when a row changes | procedure = a small program stored in the database
c The view joins customers and orders, and counts only paid ones. | The next query uses it as if it were a table. | The trigger watches the prices. When one changes, it writes the old and the new price into «price_history». | The UPDATE changes three products, and the history has three rows, although nobody wrote them by hand.
u Shared definitions, such as "active customer", simple tables for reports, and keeping a history.
m A view is a window, not a photo. | By hand: the table changes → the view shows it at once, a materialised one only after a refresh. | A trigger works in secret. Leave a note.

=== sql-window
i In a race each runner has a time. You want to write the place next to each name: first, second, third. Every runner stays on the list, and only a new column is added. GROUP BY cannot do this, because it would melt all runners into one line. A window can.
d Every row is still there. The right column grows inside each person and starts again for the next one. That is a running total.
s Split the orders by customer, but do not melt them. | Inside each customer, sort by date. | Walk down the rows. The first order of Ana is 85. | The second is 60, so the running total is 145. The third is 5, so 150. | Then comes Ravi, and the total starts again at 30.
w window = the rows a calculation may look at | PARTITION BY = start again for each group | running total = the sum up to here | LAG = the value from the row before
c «ROW_NUMBER()» numbers the orders of each customer: 1, 2, 3. | «SUM(amount) OVER (...)» gives the running total. | «LAG(amount)» shows the previous amount, and NULL for the first order. | All three have the same shape: a function, then OVER with the rules in brackets.
u Rankings, running totals, comparing with last month, and moving averages.
m Look around without leaving your chair. | By hand: 10, 20, 30 with SUM OVER () → 60 next to each row. | Rows gone? That was GROUP BY and not OVER.

=== sql-frames
i You look out of a train window. You do not see the whole country, only the part in front of you. As the train moves, the view moves too. A window frame is that view. It says how many rows before and after the current one may be seen.
d You are standing at the row with 50. The frame says "two rows before me and myself". So you see 30, 40 and 50, and their average is 40. At the next row the frame moves on.
s First make one total for each day. | Sort the days. | For each day, look at this day and the two before it. | Work out the average of these three. | Move one row down and do it again. The jumps in the line become smoother.
w frame = the rows that count for the current row | preceding = before this row | moving average = the average of the last few values | NTILE = split into equal parts
c «ROWS BETWEEN 2 PRECEDING AND CURRENT ROW» is the frame of three rows. | «ROWS UNBOUNDED PRECEDING» starts at the very first row, so it gives a running total. | «NTILE(4)» puts employees into four equal groups by salary. | «SUM(salary) OVER ()» with empty brackets is the total of everybody.
u Smoothing daily sales, comparing with the last seven days, and percent of a total.
m The frame says: from where to where may I look? | By hand: 3, 6, 9 with "1 before and me" → 3, 4.5, 7.5. | Draws in the order? Write ROWS, not RANGE.

=== sql-advanced
i A recipe with twenty steps in one long sentence would be impossible to follow. So a cookbook writes: first make the dough, then the filling, then put them together. Long SQL queries become easy in the same way, when you give each step a name.
d The raw orders go through two named steps. Each step is small and can be checked on its own. The last box is what you wanted.
s Step 1 is called monthly. It adds up the sales of each month. | Look at the result alone. Is it right? | Step 2 is called compared. It takes monthly and puts last month's number next to each month. | The last part calculates the change in percent. | Each step uses the one before, like a chain.
w CTE = a named step, written with WITH | index = a sorted helper that makes searching fast | plan = how the database will do the work | integer division = dividing whole numbers and losing the rest
c «WITH monthly AS (...)» builds the first step. | After the comma comes the next step, which can already use «monthly». | «LAG(revenue)» brings the month before into the same row. | «100.0 *» with a decimal point makes sure you get decimals in the answer.
u Every report with more than one step. Your colleagues will thank you.
m WITH = give each step a name. | By hand: step 1: sum per day. Step 2: the largest one. Two names, two easy queries. | Slow? First look if it reads more than it needs.

=== sql-topn
i In a talent show each group sends its best singer to the final. You do not want the best three of everybody, because they could all come from one group. You want the first one from each group. This question appears again and again in data work.
d First make groups, then sort inside each one, then give numbers. At the end you keep only the number you want.
s You want the latest order of each customer. | Group by customer, without melting the rows. | Inside each group, sort by date with the newest first. | Number them. The newest gets number 1. | Keep only the rows with number 1.
w ROW_NUMBER = 1, 2, 3 without repeats | RANK = equal values get the same number | duplicate = the same thing twice | tie = two rows with the same value
c The inner step gives each order its number, called rn. | The outer step keeps «rn = 1». You cannot do this in the same step, because WHERE runs too early. | «order_id DESC» decides when two orders have the same date. | The second query numbers equal logins. Number 1 is the original, everything higher is a copy.
u Latest status, best product per category, newest price, and removing doubles.
m Number them, then cut. | By hand: A 9, A 7, B 5, top 1 → A 9, B 5. | Doubles? Number them and keep the 1.

=== sql-gaps
i Your language app shows: "7 days in a row!" How does it know? It has only a list of the days when you practised. The trick behind it is short and beautiful, and once you have seen it you never forget it.
d Look at the last column. As long as the days follow each other, day minus number stays the same. When a day is missing, it jumps. Equal numbers belong to the same streak.
s You were active on days 5, 6, 7, 10 and 11. | Number them: 1, 2, 3, 4, 5. | Subtract: 5 - 1 = 4, 6 - 2 = 4, 7 - 3 = 4. Three times the same. | 10 - 4 = 6 and 11 - 5 = 6. A new group. | Count the rows in each group: a streak of three and a streak of two.
w streak = days in a row | island = a block without holes | gap = the hole between two blocks | session = visits that are close together
c «DISTINCT» comes first, because some days are stored twice. | «julianday(login_date) - ROW_NUMBER()» is the trick from the picture. | Grouping by customer and island gives one row per streak. | The second query marks a new visit when more than 30 days have passed, and adds up the marks.
u Streaks in apps, machines without a break, and website sessions.
m Date minus row number stays the same inside a streak. | By hand: days 3, 4, 5, 9 minus 1, 2, 3, 4 → 2, 2, 2, 5. Three belong together. | "In a row" in the question? Think of this trick.

=== sql-pivot
i The computer gives you a long list: Austin, January, 85. Austin, February, 190. And so on. Your colleague wants a small table with the cities on the left and the months on top. Same numbers, but now you can read them in one look.
d The long form has one row per pair. The wide form has one column per status. You make the wide one for people.
s Decide on the columns: jan, feb, mar. | For the column jan, add only the amounts from January. Everything else counts as 0. | Do the same for feb and mar. | Group by city, so that each city gets one row. | The result is a table that fits in an email.
w pivot = turn rows into columns | unpivot = turn columns into rows | conditional sum = add only what fits | wide table = many columns, easy to read
c Each «SUM(CASE WHEN ...)» builds one column. | «WHERE o.status = 'paid'» leaves out the refunds. | The second query goes the other way. It takes one column at a time and puts the parts under each other with UNION ALL.
u Monthly reports, comparing products, and tables for slides.
m One CASE for each new column. | By hand: SUM(CASE WHEN month = 1 THEN eur END) is the January column. | New months next year? Better leave it long.

=== sql-cohort
i Of 100 people who enter a shop, 46 take something in their hand, and 21 pay. Where do you lose the most? And of the people who came in January, how many are still here in March? Two simple questions, and most businesses live from the answers.
d Each bar is one step. The difference between two bars is the number of people who stopped there. The largest drop shows where to look first.
s Take all events of one person: visit, cart, purchase. | Find the first time for each one. | Did the cart come after the visit? Then this person reached step two. | Do this for everyone and count. | For cohorts, sort people by their first month and see who is active one, two and three months later.
w funnel = the steps towards a goal | cohort = people who started at the same time | retention = the share that stays | event = something a person did, with a date
c «MIN(CASE WHEN event = 'visit' THEN event_date END)» finds the first visit of each customer. | «SUM(cart >= visit)» counts those who reached the cart after the visit. | «month_no» is the number of months since the first order. | Each row of the last result is one group of people followed over time.
u Online shops, apps, courses: anywhere people can stop halfway.
m Same start, then watch. | By hand: 100 began in January, 40 are there in February, 30 in March → 100, 40, 30%. | Never compare the old group's month 6 with the new group's month 1.

=== sql-recursive
i In a family tree you start with the grandmother. Then you write her children, then their children, and so on until there is nobody left. You do not know in advance how many levels there are. A normal query cannot do this. A recursive one can.
d Start with the first rows. Use them to find the next ones, add them to the result, and go around again. When a round finds nothing new, it stops.
s Start: who has no manager? That is Dana, on level 0. | Round 1: who reports to Dana? Eli, Fay, Hana and Kai, on level 1. | Round 2: who reports to one of these? Gus, Ivan and Jun, on level 2. | Round 3: nobody. Stop. | You now have everyone with their level.
w recursive = using its own result again | anchor = the starting rows | level = how many steps from the start | hierarchy = things ordered above and below each other
c The part before UNION ALL finds the boss. | The part after it joins employees to the people already found. | «c.path || ' > ' || e.name» builds the chain of names. | The second query uses the same idea to make a list of seven days, so days without sales show a 0.
u Companies, folders, product parts, routes, and calendars without holes.
m Start with one, then: "and from there?" | By hand: 1, then 1 + 1, until 5 → 1 2 3 4 5. | No end condition? It never comes back.

=== sql-index
i You look for "photosynthesis" in a book with 800 pages. You do not read from page one. You open the index at the back, find the word, and go to page 412. A database without an index has to read the whole book, every single time.
d Start at the top with your number. Smaller goes left, larger goes right. After a few steps you are at the right place, even with millions of rows.
s You want the orders of customer 2. | Without an index the database reads all 40 orders and checks each one. | You create an index on customer_id. Now there is a sorted list. | The database jumps to number 2 in this list and finds the places of the rows. | It reads only those few rows.
w index = a sorted list that points to the rows | full scan = reading the whole table | B-tree = the shape of the sorted list | covering index = the index already holds everything you ask for
c «EXPLAIN QUERY PLAN» shows how the database will work. It does not run the query. | Before the index you read SCAN. After it you read SEARCH. | The third query needs only columns that are in the index, so the table is not opened at all. | The last query asks for a date alone. The index is sorted by customer first, so it does not help.
u When a query is slow on a large table. It is usually the first thing to try.
m The index at the back of the book. | By hand: a million rows, halving each time: 20 looks. | An index on (last, first) helps for last, not for first alone.

=== sql-plan
i Your navigation shows the route before you drive. If it goes through the city centre at five o'clock, you choose another one. A database also makes a plan before it starts. You can look at it and see where the traffic jam will be.
d Read from the bottom to the top. The lowest steps are done first: read the orders and look up the customers. Then the results are joined, and at last added up by city.
s Write EXPLAIN in front of your slow query. | Look for SCAN on a large table. There it reads everything. | Ask why. Is an index missing, or is there a calculation on the column? | Change one thing. | Look at the plan again. If SCAN became SEARCH, you won.
w plan = the steps the database chose | nested loop = for each row here, look there | hash join = build a lookup table first, then go through once | statistics = what the database knows about its tables
c The first plan scans orders and finds each customer by its key. | «order_id + 0 = 105» looks harmless. But the database now has to calculate for every row, so it scans. | «order_id = 105» without the calculation goes straight to the row.
u When a report takes minutes, or when a query was fast last month and is slow today.
m Read it from the inside to the outside. | By hand: SCAN = reads all pages, SEARCH = uses the index. | Guess and truth far apart? Refresh the statistics.

=== sql-normal
i You write your friend's address on ten different notes. She moves. Now you must find and change ten notes, and you will forget one. If the address stood in one place only, you would change it once. This simple thought is behind the design of all good databases.
d On the left is a design for apps, where things change all the time. On the right is a design for questions, where people read much and change little.
s An order stores the customer number, not the name and the address. | The address stands once, in the customer table. | When Ana moves, you change one cell, and all her orders are right. | For reports, you build one large table of sales. | Around it stand small tables that explain the product, the customer and the date.
w normalise = store each fact only once | fact table = the events with numbers | dimension = a small table that describes something | star schema = one fact table with dimensions around it
c The first command builds the fact table: one row for each sold item, with its value. | The second asks a question with it: value by category and city. | It needs only simple joins from the middle to the sides. | This shape is easy to understand and quick to read.
u When you plan a new database or a new report.
m Each fact lives in exactly one place. | By hand: the city of a customer in 50 orders: 50 places to forget one. | Reports are allowed to repeat. The source is not.

=== sql-transactions
i You send 50 euros to a friend. The bank takes 50 from you. Then the power fails, before your friend gets the money. Where are the 50 euros? This must never happen. Either both steps are done, or neither of them. A transaction promises exactly that.
d The upper road is the good one. Both steps are done and saved. In the lower road something breaks in the middle, and everything goes back to the start.
s Say BEGIN. | Take 50 from Ana. | Give 50 to Leo. | Is everything right? Say COMMIT. Only now it is final. | Did something go wrong? Say ROLLBACK, and it is as if nothing had happened.
w transaction = a group of changes that belong together | COMMIT = make it final | ROLLBACK = undo everything since BEGIN | lock = a row that is reserved for one person for a moment
c Ana starts with 100 and Leo with 20. | After COMMIT Ana has 50 and Leo has 70. | The second transaction takes 30 from Ana, but ROLLBACK cancels it. She still has 50. | «CHECK (money >= 0)» is an extra safety. Nobody can go below zero.
u Money, bookings, stock, and every change that has more than one step.
m All or nothing. | By hand: −50 here, power cut, +50 never came. With a transaction: nothing happened. | Keep it short. Others are waiting.

=== sql-warehouse
i A small shop keeps its goods so that the next customer is served quickly. A huge warehouse is built differently. It is made for moving whole pallets, not single bottles. For data there are also two kinds of buildings: one for the app that serves people, and one for the questions about millions of rows.
d Compare left and right in each line. The app database makes many tiny steps. The warehouse makes a few huge ones.
s You ask for the sales of the last seven days, and the table has five years. | The table is cut into days. The warehouse opens only seven of them. | It has 40 columns, but you need three. It reads only these three. | So it reads less than one part in a thousand. | You pay for what is read, so this also saves money.
w warehouse = a database for large questions | partition = a cut by date or another column | column storage = each column is kept on its own | clustering = similar rows are kept close together
c The first query calculates how many gigabytes are read in three cases: everything, three columns, and three columns of seven days. | The number falls from 2,000 to less than 1. | The second query compares the date column directly, so the warehouse can skip the other days.
u BigQuery, Snowflake and Redshift. If you ever work with more than some hundred gigabytes, you will meet one.
m Columns, not rows. | By hand: 100 columns, you ask for 3 → 3% of the data is read. | Pay per read? Never SELECT *.
`);
