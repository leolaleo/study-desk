/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== data-kinds
i A shop writes down every sale: the time, the product, the price, the size, the postcode. Some of these are numbers you can add. Some are only names. If you take the average of the postcodes, the computer will happily give you a number, and it will mean nothing. So before any calculation, look at what each column really is.
d Start with one column and ask what it is. If it is a number you can count or measure, go left. If it is a name for a group, go to the middle. Dates, text and pictures go right.
s Look at the column "size" with small, medium and large. | Can you add them? No. So it is a category. | Is there a natural order? Yes: small, medium, large. So it is an ordered category. | Look at "postcode". It has digits, but adding two postcodes makes no sense. It is a category too. | Look at "price". Adding and averaging make sense. It is a real number.
w numeric = numbers you can add and average | category = a name for a group | ordered = categories with a natural order | tidy table = one row per thing, one column per fact
c «messy» has one column for each subject. That is nice to read but hard to work with. | «melt» turns it around: one row for each student and subject. | Now «groupby("subject")» gives the average mark per subject in one line. | «pd.Categorical(..., ordered=True)» teaches pandas that small comes before large.
u At the start of every project. The kind of a column decides which chart, which average and which model you can use.
m One row, one thing. One column, one fact. | By hand: a table with columns Jan, Feb, Mar has three facts in one row. Make three rows. | Can you take the average of it? If not, it is a name.

=== numpy
i You have the temperatures of a million days in Celsius and need them in Fahrenheit. With a normal loop, Python takes one number, thinks, stores it, and takes the next. With NumPy you say "do this to all of them", and it happens in one go, many times faster.
d The numbers inside are the data. At the right edge is the average of each row. At the bottom is the average of each column. Same data, two different questions.
s Put your numbers into an array: «X = np.array([[1, 3], [5, 7]])». | Ask for the average of each column with «X.mean(axis=0)». You get 3 and 5. | Ask for the average of each row with «X.mean(axis=1)». You get 2 and 6. | Multiply everything by 2 with «X * 2». No loop is needed. | Keep only the large ones with «X[X > 4]». You get 5 and 7.
w array = a grid of numbers of the same kind | axis = the direction you walk: 0 is down, 1 is across | broadcasting = stretching a small array to fit a large one | mask = a grid of True and False that picks values
c «X.mean(axis=0)» gives one average per column. | «(X - X.mean(axis=0)) / X.std(axis=0)» brings both columns to the same scale, although one had hundreds and the other had ones. | «ages[ages >= 18]» keeps only the adults. | «np.where(ages >= 18, "adult", "minor")» writes one word or the other for each age.
u pandas, scikit-learn and PyTorch all think in arrays. Pictures and sound are arrays of numbers too.
m One order for the whole platoon. | By hand: [1, 2, 3] * 2 + 1 → 3, 5, 7. | Are you writing a loop over numbers? Stop and look for the array way.

=== np-shapes
i You have 12 eggs. You can put them in one long row, in 3 rows of 4, or in 2 rows of 6. The eggs stay the same, only the box changes. Arrays work like that. Many errors in AI code happen because the eggs are in the wrong box.
d The top row shows six numbers in a line. The text below shows how the same six fill two different boxes. They always fill one row completely before starting the next.
s Make 12 numbers: «a = np.arange(12)». The shape is (12,). | Write «a.reshape(3, 4)». Now you have 3 rows and 4 columns. | Check: 3 × 4 = 12. It must match, or you get an error. | Write «a.reshape(3, -1)». The -1 means "work it out for me". It becomes 4. | Print «.shape» whenever you are not sure.
w shape = how many rows, columns and so on | reshape = the same numbers in another box | transpose = swap rows and columns | stack = put arrays together along a new direction
c «m.T» turns 3 by 4 into 4 by 3. | «x[:, None]» makes a flat row of three into a column of three. | «np.concatenate([m, m])» gives 6 rows. «np.stack([m, m])» gives two separate layers. | «m[rows, best]» picks one value from each row, here the largest.
u Feeding data into neural networks, joining batches, and working with images, which have height, width and colours.
m The last number is what lies side by side. | By hand: 12 numbers fit into (3, 4), (2, 6), (2, 2, 3), but not into (5, 2). | Let the computer count: one side may be −1.

=== pandas-start
i You know spreadsheets: rows, columns, a name on top of each column. pandas is a spreadsheet that you control with words and not with a mouse. That sounds harder at first. But the work you did once can then be repeated on a new file in one second.
d The large box is the whole table. Inside are columns, and each column is a Series. The index is the label at the left side of each row.
s Load a file with «pd.read_csv("people.csv")». | Look at the size with «df.shape»: 4 rows, 4 columns. | Look at the kinds with «df.dtypes». | Look at the first rows with «df.head()». | Count the holes with «df.isna().sum()». One age is missing.
w DataFrame = a table | Series = one column | index = the labels of the rows | NaN = "not a number", which means a missing value
c «parse_dates=["joined"]» turns the text in that column into real dates. | «df["age"].mean()» skips the missing age by itself. | «df["age_next"] = df["age"] + 1» makes a new column for all rows at once. | «value_counts()» tells you how often each town appears.
u Almost every data project starts with these lines.
m A spreadsheet that you talk to. | By hand: 4 rows, 1 empty cell: count says 3, len says 4. | First three words with any table: head, info, describe.

=== pandas-select
i In an online shop you tick "size M", "under 50 euros" and "blue". The shop hides everything else. You have just filtered a table. In pandas you write these ticks as small questions, and pandas keeps the rows where the answer is yes.
d The question is asked for every row. The answers form a long column of True and False. Then only the rows with True stay.
s Ask: «df["age"] > 25». You get True, False, True, True. | Put the question inside: «df.loc[df["age"] > 25]». Three rows stay. | Add a second question with «&» for "and". Put each one in brackets. | Choose the columns too: «df.loc[..., ["name", "age"]]». | To change values, use the same form: «df.loc[df["age"] >= 40, "group"] = "40 plus"».
w filter = keep only some rows | mask = the column of True and False | loc = choose by label or question | iloc = choose by position number
c «isin(["Pune", "Dallas"])» asks if the city is one of these. | «df.query("age > 25 and city == 'Pune'")» is the same filter written like a sentence. | «loc["a":"c"]» includes c. «iloc[0:2]» stops before 2. | «assign» adds a column and gives you a new table, so the old one stays clean.
u Looking at one group of customers, removing bad rows, and fixing values that are wrong.
m loc = Label, iloc = Integer place. | By hand: df.loc[df.age > 30, "city"] = rows first, then the column. | "SettingWithCopy"? Say loc in one step, or copy first.

=== pandas-core
i A teacher has a pile of tests from three classes. She wants the average of each class. She first makes three piles, then works out each pile, then writes three numbers on a list. You will do these same three moves hundreds of times with data.
d All orders are in one table. They are split into piles by city, each pile is added up, and the results go into one small table with one row per city.
s You have six orders from Austin and Pune. | Split: put the Austin orders on one pile and the Pune orders on another. | Apply: add up each pile. Austin has 50 + 20 = 70. Pune has 75 + 10 + 40 + 5 = 130. | Combine: write a new table with two rows. | In pandas this is one line: «orders.groupby("city")["amt"].sum()».
w groupby = split into piles | aggregate = one number per pile, such as sum or mean | merge = join two tables by a shared column | key = the column that both tables share
c «loc[orders["amt"] > 15, ["cust", "amt"]]» keeps orders above 15 and only two columns. | «.agg(total=("amt", "sum"), orders=("amt", "size"))» makes two results and gives them names. | «merge(..., how="left")» keeps all orders and adds the name if it is known. | Customer 3 has no name in the other table, so you see NaN there.
u Sales per month, average mark per class, visits per page. Whenever someone says "per".
m Filter, group, join: ninety percent of the work. | By hand: A 10, A 20, B 5 → mean: A 15, B 5. | Say it with "per": sales per city → groupby city.

=== cleaning
i Before you cook, you wash the vegetables and cut away the bad parts. Nobody sees this work in the final dish, but everybody tastes it if you skip it. Data from real life also comes with dirt: spaces, doubles, holes and nonsense. Cleaning takes time, and it is worth it.
d Go from left to right and do not change the order. Each step makes the next one easier. If you look for doubles before fixing the types, for example, you may miss some.
s Look for doubles. Person 2 is in the table twice, so remove one. | Fix the text. " nyc" and "NYC" become the same after removing spaces and making capitals. | Look for impossible values. Nobody is 210 years old, so mark it as missing. | Write down where values are missing, in an extra column. | Fill the holes with the middle value, the median.
w duplicate = the same row twice | outlier = a value far away from the others | impute = fill a hole with a sensible value | median = the middle value when you sort them
c «drop_duplicates()» removes rows that are exactly the same. | «.str.strip().str.upper()» cleans the city names for the whole column. | «~df["age"].between(0, 110)» finds ages outside a possible range. The ~ means "not". | «fillna(df["age"].median())» puts the middle age into the holes.
u In every project with real data. Many people spend more time here than on the model.
m Wash before you cook. | By hand: "12 kg", "12,0", "12.0" are one value in three dresses. | After each step: how many rows are left?

=== missing
i A form asks for the income. Some people forget it. Some older people skip the page. Some rich people do not want to say. In your table all three look the same: an empty cell. But they mean very different things, and you should treat them differently.
d Ask the question in the top box first. Pure chance is the harmless case. In the last case the reason is hidden in the missing value itself, and no filling trick can fully repair that.
s The heights are 150, 160, nothing, 180, 190. | Option 1: leave the row out. You lose the weight of that person too. | Option 2: put in the middle value, 170. | Option 3: look at people with a similar weight and use their heights. | Add a column that says "this was missing". Then nobody is fooled later.
w imputation = filling a missing value | indicator = an extra column that marks what was missing | forward fill = use the last known value | interpolate = draw a straight line between two known values
c «SimpleImputer(strategy="median", add_indicator=True)» fills the hole and adds the marking columns. | «KNNImputer(n_neighbors=2)» uses the two most similar rows. | «temp.ffill()» repeats 20, 20, 20. «temp.interpolate()» gives 22 and 24 in between. | The last lines show the price: after filling with the average, the data looks less spread out than it really is.
u Surveys, medical data, sensors that switch off, and nearly every table from real life.
m An empty chair also tells you something. | By hand: 10, –, 20. Mean 15. Filled with 15 the spread is smaller than it really was. | Ask first why it is empty, and only then what goes in.

=== outliers
i In a class of ten, everyone gets between 5 and 15 euros of pocket money. One child says 300. Is it a typing mistake? A joke? Or a very rich family? You cannot know from the number alone. You have to look.
d The hill is where most values are. The two dots on the right are far away from everybody else. They are not wrong by themselves. They ask for your attention.
s Sort the values: 10, 11, 12, 12, 13, 14, 15, 300. | Find the middle half. It goes from about 12 to 14. | Allow some space on both sides. | 300 is far outside, so mark it. | Now ask where it came from, and only then decide.
w outlier = a value far from the others | quartile = the values at one quarter and three quarters | IQR = the distance between those two | cap = cut a value down to a limit
c The fence is 1.5 times the middle spread. Everything outside it is marked. | «z» counts how far each value is from the average. It misses 300, because 300 has pulled the average towards itself. | The robust version uses the median and finds it. | «np.clip» keeps the row but limits the value.
u Finding fraud, broken sensors and typing mistakes, and stopping one strange value from ruining an average.
m Typing mistake or millionaire? | By hand: 2, 3, 3, 4, 40 → middle 3. 40 is 37 away, the others at most 1. | Never throw one out silently. Write it down.

=== strings-cat
i You ask 100 people for their city. You get "NYC", "nyc ", "New York", "new yrok" and "N.Y.". You know that this is one place. The computer sees five. If you count now, New York looks small, and your answer is wrong.
d Each step makes some of the different spellings equal. The fourth step, looking at what is left, is the one people skip. Do it every time.
s Cut the spaces and make everything lower case. "NYC" and "nyc " are now the same. | Replace known short forms: "nyc" becomes "new york". | Count again. "new yrok" is still there. | Compare it with the list of correct names. It is very close to "new york", so change it. | Put very rare names together into "other".
w category = a column with a few repeated names | value_counts = how often each name appears | fuzzy match = finding a name that is nearly the same | rare = appears only a few times
c «s.str.strip().str.lower()» cleans the whole column at once. | «replace({"nyc": "new york"})» uses a small dictionary of known short forms. | «difflib.get_close_matches» finds the most similar correct name, but only if it is at least 80 percent similar. | «astype("category")» stores each name once, so the memory drops from several megabytes to about a hundred kilobytes.
u Names of cities, products and companies, job titles, and free text from forms.
m To a computer, "Oslo " is another city. | By hand: " OSLO".strip().title() → Oslo. | Count the different values. More than you know? Clean.

=== dates-data
i "On which weekday do we sell most?" It sounds easy. But if your dates are only text, the computer cannot answer. For it, "2026-03-05" is just ten letters. Turn it into a real date, and suddenly it knows the weekday, the month and the distance to any other day.
d Text goes in on the left and becomes a date. After that you can take it apart, group it by week, or calculate a moving average.
s Turn text into dates with «pd.to_datetime(column)». | Ask for the weekday with «.dt.day_name()». | Subtract two dates and you get the number of days between them. | Put the dates in the index and group by week with «.resample("W").sum()». | Smooth the ups and downs with «.rolling(7).mean()», the average of the last seven days.
w timestamp = a date with a time | resample = group by time | rolling = look back over the last few days | UTC = the world's common clock
c «errors="coerce"» turns text that is not a date into a missing value, so nothing crashes. | «resample("W")» makes weeks out of days. | «sales.shift(7)» puts last week's value next to today's, so you can compare the same weekday. | «tz_convert» shows the same moment on the clock of another country.
u Sales, weather, website visits, sleep data. Most data has a date in it.
m A date is a number in fancy dress. | By hand: 1 March minus 28 February = 1 day, in 2024 it was 2. | Sort order strange? They are still text.

=== reshape
i A calendar on the wall shows the months next to each other. That is nice to look at. A diary has one line per event. That is easier to search. Both can hold the same facts. In data work you often need to turn one into the other.
d On the left is the form that people like to read. On the right is the form that programs like. The facts are the same.
s The wide table has the columns store, jan and feb. | Store A sold 10 in jan and 12 in feb. That is one row. | Melt it. Now there are two rows: A, jan, 10 and A, feb, 12. | Now you can group by month or draw a line easily. | Pivot it to go back to the wide form.
w wide = many columns, few rows | long = few columns, many rows | melt = from wide to long | pivot = from long to wide
c «melt(id_vars="store", ...)» keeps the store and turns the month columns into rows. | «pivot(index="store", columns="month", values="sales")» is the way back. | «pivot_table» can also combine several values, here with the average. | «crosstab» counts how often two things happen together.
u Data from Excel is mostly wide. Charts and models mostly want long. You will switch often.
m Wide for eyes, long for computers. | By hand: 2 people × 3 months wide = 2 rows. Long = 6 rows. | A chart wants colours by month? Make it long.

=== merge-deep
i You have one list with orders and another list with customers. You want the city next to each order. Easy, you think. But if one customer is in the list twice, that order suddenly appears twice, and your sales go up although nobody bought anything.
d Read the first column: which table repeats the key? If only one does, the number of rows stays the same. If both do, every match is multiplied. That last row is the danger.
s There are 4 orders. Customer b has two orders. | In the customer list, b appears twice by mistake. | Join them. Each order of b finds two matches. | So the two orders of b become four rows. Now there are 6 rows in place of 4. | Remove the double customer first, or let «validate» warn you.
w join = put two tables together by a shared key | left join = keep all rows of the first table | many to one = many orders, one customer | anti join = the rows that found no partner
c «indicator=True» adds a column that says if a row was found in both tables or only on the left. | «validate="many_to_one"» stops with an error when the key repeats. | «~orders["cust"].isin(people["cust"])» finds orders without a known customer. | «merge_asof» takes the last known price before each trade.
u Every time information sits in more than one table, which is almost always.
m Count rows before and after. Always. | By hand: left has A once, right has A three times → three rows of A. | More rows than before? The key is not unique.

=== eda
i A detective enters a room. She does not name the thief at once. She walks around, looks at the window, the desk, the clock. Only then does she form an idea. Your first hour with new data should be like that walk: curious, slow, and without conclusions.
d Say your question in plain words first. Find it on the left. The right side tells you which chart answers it.
s Look at one column alone. Is "days" mostly small, with a few large values? | Look at two together. Do people with few days leave more often? | Split into groups. In the free plan, three of four left. In the pro plan, one of four. | Ask if a third thing explains it. | Write down three findings and two new questions.
w distribution = how the values are spread | correlation = two things that move together | segment = a group, such as free users | paradox = a result that seems to contradict itself
c «describe()» gives count, average, smallest, largest and the quarters for each number column. | «groupby("plan")["churn"].mean()» gives the share that left in each plan, because the 1s count as "left". | «corr()» gives a number from -1 to 1. Here it is negative: more days, less leaving. | All of this is only eight rows, so treat it as an example and not as proof.
u Before every model and every report.
m Walk around the house before you buy it. | By hand: 1, 2, 2, 3, 90. What would a histogram show? A pile and a loner. | A strange bump? Zoom in before you explain it.

=== charts-pick
i Someone shows you a chart for five seconds. What do you remember? If the answer is "many colours", the chart failed. A good chart has one message, and it reaches the reader before they start to think.
d Find your question on the left and take the chart on the right. When you are not sure, take bars. People read them without help.
s You have visitors from four sources: 42, 71, 23 and 55. | The question is "which one is the biggest?", so take bars. | Sort them from large to small. | Colour only the biggest one. Make the rest grey. | Write the answer on top: "Search brings the most visitors".
w axis = the line with the scale | baseline = where the bars start | legend = the box that explains colours | clutter = everything that does not help
c «sorted(data.items(), key=lambda p: -p[1])» puts the largest first. | «'█' * (v // 3)» draws a small bar out of text. | The last lines show a trick to avoid. A true growth of 4% looks like 100% when the bars start at 48.
u Reports, presentations, and your own notes when you explore data.
m Time → line, compare → bars, two numbers → dots. | By hand: 48% and 52% in a pie. Can you see which is larger? In bars, yes. | Take away one thing at a time until it hurts.

=== matplotlib
i You want to draw. First you need a sheet of paper. Then you decide where on the sheet the picture goes. Then you draw lines and dots, and at the end you write a title. Matplotlib works in exactly this order. Once you see the paper and the frame as two different things, it stops being confusing.
d The outer box is the paper. Inside is a frame for one picture. Inside the frame are the title and the labels. In the middle is your data.
s «fig, ax = plt.subplots()» gives you a sheet and one frame. | «ax.scatter(x, y)» puts dots into the frame. | «ax.set(title="...", xlabel="...", ylabel="...")» writes the texts. | «fig.savefig("study.png")» saves the sheet as a picture. | «plt.show()» shows it on the screen.
w figure = the whole sheet | axes = one frame with its own scales | scatter = a chart made of dots | dpi = how sharp the saved picture is
c «plt.subplots(1, 2)» gives one row with two frames, left and right. | «alpha=0.6» makes the dots a little see-through, so you notice when many lie on top of each other. | «hue="group"» lets Seaborn use one colour for each group. | «axvline» draws a straight line, here at the middle score.
u In notebooks, reports and scientific papers.
m Figure = sheet of paper, axes = one drawing on it. | By hand: 2 rows × 3 columns → six drawings, axes[1, 0] is bottom left. | Without a title and units it is only wallpaper.

=== product-sense
i The boss comes in and says: "Sales are down." That is not a question you can answer. Down since when? Everywhere? For everybody? Your first job is to turn the worry into smaller questions, until one of them has a clear answer in the data.
d At the top is the number everybody watches. Below are its parts. When the top number falls, at least one of the parts must have fallen. Find out which one.
s Sales fell this week. First check if the numbers are correct at all. | The number of visitors is the same, 5,000 and 5,000. So that is not it. | The share who buy fell from 5% to 4%. | Split by phone. On iOS it is still 5%. On Android it fell to 3%. | Now you have a real clue: something broke on Android.
w metric = a number you watch over time | conversion = the share of visitors who buy | funnel = the steps from visit to purchase | cohort = people who started in the same period
c «d["conv"] = d.orders / d.visits» works out the share who bought. | «pivot» puts the weeks side by side, so you see the change for each phone. | The last line gives the total for both phones together. | The total fell, and the table above shows where it came from.
u Whenever a number changes and someone asks why. Also for your own goals, such as study time.
m Ask what will be different tomorrow if the number changes. | By hand: 1,000 visits × 3% × 40 euros = 1,200 euros. Which of the three can you move? | Every goal needs a guard: what must not get worse?

=== dashboards
i Look at a car. You see the speed at once. The fuel is a small sign. The oil pressure shows only when something is wrong. The designers asked what the driver needs while driving. A good dashboard does the same for one person and one decision.
d The most important number is at the top left, because that is where people look first. Next to it is its history. Details come last.
s Ask who will look at it, and what they will decide. | Choose one number for the top. | Show if it goes up or down, and compare it with last month. | Add two or three views that explain it. | Remove everything that would not change the decision.
w KPI = a key number that you watch | star schema = one table of events with small tables around it | measure = a number worked out for what you selected | ratio = one number divided by another
c «g.profit / g.sales» first adds everything up and then divides. For the north this is 80 of 400, so 20%. | The second way takes the average of 50% and 10% and gets 30%. That is wrong, because the two stores have very different sizes. | The small store counts as much as the big one in the wrong version.
u Reports that are looked at every week, and small overviews of your own projects.
m One screen, one question. | By hand: today 120, last week 100 → write "+20%", not only "120". | Nobody opens it? Delete it.

=== storytelling
i You come home and say "The house is fine, but first let me tell you about the weather this morning." Nobody can listen until you say what matters. Many reports are written like this. They begin with the method and hide the answer on the last page.
d Start on the left. The answer comes first, and only then the reasons. Many people do it the other way round.
s Say the answer: "Calling these customers is worth it." | Give a number: "We keep about 60 customers, worth 24,000 dollars." | Say what it costs: "The calls cost 12,000." | Say how sure you are: "This is based on a small test." | Say what should happen now: "Let us try it for four weeks."
w headline = the answer in one sentence | evidence = the facts behind it | caveat = what could be wrong | recommendation = what you suggest
c «treated * saved» is how many customers stay because of the call: 2,000 × 3% = 60. | «gain» turns that into money. | The last line takes away the cost of the calls. | Now you have a sentence that anyone understands, without the name of a model.
u Emails, presentations, project reports, and explaining your work to friends.
m First the punch line, then the joke. | By hand: "We lose 1 in 5 at the payment page" beats "20.3% drop-off in step 4". | Could your aunt repeat it? Then it is good.

=== apis-json
i In a restaurant you do not walk into the kitchen. You tell the waiter what you want, in the way the menu says, and he brings it. If something is not there, he tells you. An API is such a waiter between your program and somebody else's data.
d You send a request. The other side checks who you are and sends back data in the form of JSON. You turn that into a table.
s Find the address in the documentation, like a line in the menu. | Send the request with your key. | Look at the number that comes back. 200 means it worked. | Read the data. It looks like Python dictionaries inside lists. | Often you get only the first page. Ask for the next one until there is none.
w API = a door through which programs talk to each other | JSON = data written as nested lists and dictionaries | status code = a number that says how it went | rate limit = how often you may ask
c «pd.json_normalize» flattens nested data, so the name inside user becomes the column user.name. | «all_pages» asks for one page after another and stops when «next» is empty. | «retry» waits 1, then 2, then 4 seconds. That gives a busy server time to recover. | «shaky» fails twice on purpose, so you can see the retries.
u Weather, maps, payments, social media, and every large language model you call from code.
m Ask politely, one page at a time. | By hand: 250 results, 100 per page → 3 requests. | 429 means: slow down. Wait, then try again.

=== scraping
i You want the prices of 200 books from a website. You could copy them by hand all evening. Or you teach a program to read the page, as you would, and write down the title and the price. It is useful, but remember that you are a guest on someone else's site.
d The first two boxes come before any code. Is there an easier way, and is it allowed? Only then do you fetch, slowly, and pick out the parts.
s Open the page and look at its source. It is text with tags. | Find the piece you want. Each book is in a «<li class="book">». | Tell the program: when you see this tag, start a new book. | Read the title from the link and the price from the span. | Skip the advert, because it does not have the class "book".
w HTML = the language web pages are written in | tag = a mark such as <li> or <a> | class = a label on a tag | robots.txt = a file that says what programs may visit
c «handle_starttag» is called each time a tag opens. It checks if a new book begins. | «handle_data» gets the text between the tags and stores it. | «b.rows» is now a list with one dictionary per book, ready for pandas. | «can_fetch» checks the rules of the site before you visit a page.
u Collecting prices, news or public data when there is no API.
m Knock before you enter: robots.txt and terms first. | By hand: 1,000 pages with 1 second of pause = 17 minutes. That is fine. | Is there an API? Take that.

=== file-formats
i You can carry water in a glass, a bottle or a tank. All hold water, but you would not cross a desert with a glass. File formats are like that. CSV is the glass: everyone has one, and it is fine for a small amount. For large data you want something better.
d On the left, the file is written row after row. To read one column you must go through everything. On the right, each column is stored on its own, so you can take only what you need.
s You have a table with 100 columns and need only two. | In a CSV the computer reads all 100 columns and throws 98 away. | In a Parquet file it goes straight to the two columns. | Similar values lie next to each other, so the file also becomes much smaller. | And it remembers that a date is a date.
w CSV = a table as plain text | Parquet = a compact table format, stored by column | compression = making a file smaller without losing anything | schema = the list of columns and their types
c The code writes the same table in several ways and compares the sizes. | When you load a CSV again, dates come back as plain text, and you must convert them. | Compressing text helps, but you still have to read all of it.
u CSV to share with people. Parquet for your own large data. JSON for settings and nested data.
m CSV is a letter, Parquet is a filing cabinet. | By hand: 50 columns, you need 2. CSV reads all 50, Parquet only 2. | Large or used often? Parquet.

=== pandas-speed
i You have to put a stamp on 10,000 letters. You can pick up each letter, stamp it, and put it away. Or you lay them out and roll one big stamp over all of them. pandas can do both. Many people pick up each letter without knowing about the roller.
d A long bar means slow. The top one goes row by row. The last one works on the whole column at once and is so quick that you hardly see its bar.
s You want price × amount for every row. | The slow way: loop over the rows and multiply one by one. | The quick way: «df["price"] * df["amount"]». | Both give the same result. | The second one can be a hundred times faster, and it is shorter to write.
w vectorised = done for the whole column at once | iterrows = the slow way, row by row | dtype = how a column is stored | chunk = a piece of a large file
c The code times the different ways on the same data, so you can compare them on your own computer. | Conditions can also be done for the whole column, with «np.where» or «np.select». | Smaller number types and the category type save memory. | A file that is too large can be read in pieces.
u As soon as a table has more than some ten thousand rows.
m Read less, think in columns. | By hand: a million rows, "yes" and "no" as text: 60 MB. As a category: 1 MB. | Measure first. The slow line is rarely the one you suspect.

=== polars-duckdb
i pandas is a good family car. It takes you almost everywhere. But if you have to move a whole house, you want a truck. Polars and DuckDB are trucks. They use all the cores of your computer and read only what they need, so data that chokes pandas becomes easy.
d Each row is one tool. Look at the middle column to see where it is strong, and at the right column to see which language you speak with it.
s You have 40 GB of weather files, and pandas runs out of memory. | Tell DuckDB in SQL what you want: the average per city. | It looks only at the two columns it needs. | It works through the files piece by piece on all cores. | A small result table comes back, and you can continue with pandas.
w lazy = plan first, run later | parallel = several cores work at the same time | engine = the part that does the calculations | Arrow = a shared format for passing tables between tools
c The SQL part reads Parquet files directly by their name. You do not need to load them first. | «scan_parquet» in Polars does not read anything yet. It only writes down the plan. | The filter and the grouping are added to the plan. | «collect()» starts the work, and Polars can now skip everything that is not needed.
u Large files on your own laptop, when you do not want to set up a cluster.
m DuckDB: SQL on files. Polars: say all of it, then go. | By hand: filter first, then join: 1 million × 2% = 20,000 rows to join. | pandas is fine until it is not. Then change.

=== data-quality
i Milk can look fine and still be sour. You smell it before you pour it into the coffee. Data can also be sour without any sign. The code runs, the chart looks nice, and the answer is wrong. So build a small smell test and run it every time.
d There are two roads. If all checks pass, the data goes on. If one fails, everything stops, and someone who knows the data is told.
s Write down what must be true: "every id appears once". | Test it. The id 2 appears twice, so two rows are bad. | Next rule: "the amount is there". One row fails. | Next rule: "the amount is above zero". One row fails. | Any failure means stop. Do not send bad numbers to people.
w rule = something that must always be true | volume = how many rows arrived | fresh = new enough | contract = an agreement about what the data looks like
c «rules» is a dictionary with a name and a small test for each rule. | «df[~test(df)]» keeps the rows that fail. | The report shows the number of bad rows for each rule. | The last part compares today's 420 rows with the usual 1,000 and raises an alarm.
u Daily reports, model training, and data that comes from other people.
m A lock on the door, not a camera. | By hand: age between 0 and 120, id once, date not tomorrow. Three rules, most mistakes caught. | Does bad data stop the job, or only make it cry?

=== np-einsum
i Recipes in every language use words for the same thing: mix, multiply, add up. In array code you find dot, matmul, sum, transpose, and each has its own rules. einsum has only one rule. You name the directions with letters, and the letters say what should happen.
d Read a line like this: the letters before the arrow name what goes in. The letters after the arrow name what comes out. A letter that disappears has been added up.
s Take two lists, a and b, with three numbers each. | Write «"i,i->"». Both use the letter i, so they are multiplied pair by pair. | After the arrow there is no i, so everything is added up. | The result is one number, the dot product. | For matrices write «"ij,jk->ik"». The j disappears, so it is added up. That is matrix multiplication.
w einsum = a calculation described with letters | batch = many examples at once | view = another look at the same memory | overflow = a number too large to store
c The first line shows that einsum gives the same as the @ sign. | «"bij,jk->bik"» does the multiplication for each example b in a batch. | «A[:, None] - B» subtracts every row of B from every row of A, without a loop. | «np.bincount(idx, val)» adds up the values that belong to the same group.
u Reading and writing research code, especially attention in language models.
m Letters that disappear are added up. | By hand: ij,jk→ik: j disappears, so it is matrix multiplication. | Can you not read it after a week? Write it the long way.
`);
