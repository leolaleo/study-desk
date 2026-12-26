/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== terminal
i In a restaurant without a picture menu you have to say what you want. It feels strange for a minute. Then you notice that it is quicker. The terminal is the same. No buttons. You say to the computer in short words what you want, and it does it.
d On the left is what you type. On the right is what happens. With these few you can already do most things.
s Open the terminal. It waits for you. | «pwd» asks: where am I? «ls» asks: what is here? | «cd data» goes into the folder data. | «head sales.csv» shows the first lines, without opening the whole file. | Join commands with a line «|». The result of the first goes into the second.
w shell = the program that reads your commands | path = the way to a file | pipe = passes the result on | environment variable = a value that programs can read
c «wc -l» counts lines. «grep -c» counts the lines with a word. | The long line cuts out column 3, sorts it, counts it and shows the top five. | «nohup ... &» lets a long training go on when you close the window. | The last lines do the same counting in Python, so you can run it here.
u On every server, in the cloud, and with Git. A server usually has no mouse.
m Say it, do not click it. | By hand: cat «a.txt | sort | uniq» → sorted, no doubles. | rm has no undo. Read it twice.

=== envs
i You bake your grandmother's cake in a new kitchen. The same recipe, but the oven is different, the flour is different, and the cake falls in. "But it worked at my place!" Programmers say this sentence every day. The answer is to pack the kitchen as well.
d Look from outside to inside. Your computer, then Python, then the small room for this one project, with exact versions of everything.
s Make a small room for each project of its own. | Install only what this project needs in there. | Write down the exact versions in a list. | Someone else takes the list and builds the same room. | A new version of a library in one project can no longer break another.
w environment = a room of its own for one project | dependency = a library that you need | lock file = the list with exact versions | seed = makes chance repeatable
c «uv init» and «uv add» make the room and write the list. | «uv sync» builds it again on another computer. | «snapshot()» shows which versions are running. | «seed_all» makes sure that the same random numbers come each time. | The last line reads version numbers: the same first number usually means that nothing breaks.
u Every project, from the first day on.
m Pack the kitchen, too. | By hand: 2.1.3 → 2.2.0 fine, → 3.0.0 careful. | "Works for me"? Write down the versions.

=== git-testing
i You write a long letter, and you save it as letter, letter_new, letter_new2, letter_final and letter_final_really. You know this. Git saves every version for you, with a date and a reason, and you can always go back. And tests tell you at once if you have broken something.
d From left to right. You work on your own copy, save, and ask someone to look at it. The tests run by themselves. Then it becomes part of the whole.
s Make a branch. It is a copy to play with. | Change something small. | Save it with a sentence that says why. | Tests run and check that the old things still work. | Someone looks over it. Then it is joined with the main version.
w commit = one saved version | branch = a line of work of its own | merge = join two lines | test = code that checks other code
c «late_rate» works out how many deliveries were late. | «test_basic» gives it three orders and knows the right answer: 0.5. The one not delivered must not count. | «test_empty» asks what happens without any orders. The answer must be None and not a crash. | This second kind finds most of the real mistakes.
u In every team that writes code, and also when you work alone.
m Save points in a game. | By hand: main, branch, two commits, merge. Draw it once. | Describe the change in one sentence. You cannot? It is two changes.

=== project-structure
i Two kitchens. In the first one everything is in one large box. In the second one the knives are here, the pots there and the spices above. In both you can cook. But only in one can somebody else find the salt.
d A folder for each kind of thing. Someone new looks at it and knows after a minute where to search.
s Your notebook has 80 cells, and you no longer know in which order they run. | Take the parts that work and make functions of them. | Put them in a folder «src». | Put the numbers you change into one place at the top. | Write a page: what is this, and how do I start it?
w module = a file with functions | config = all settings in one place | README = the first page that people read | side effect = a function secretly changes something else
c «Config» holds the settings. «frozen=True» means that nobody can change them by accident. | «clean», «add_price» and «total» each do one thing. | «run» puts them together. So you can see the whole way in one line. | The last line checks two things: it works with an empty list, and the data was not changed.
u As soon as something should live longer than a week.
m Knives here, pots there. | By hand: load.py, clean.py, train.py: you know what is inside without opening. | Could a stranger start it in five minutes?

=== testing-ml
i You test a calculator. 2 + 2 must be 4. That is easy. But what do you test with a model that says "73 percent risk"? You do not know the right number. But you know a few things that must be true. More debt must never mean less risk. This you can test.
d From bottom to top: first the data, then how the model behaves, then the whole way once with very little data. At the bottom there are many small tests, at the top only a few.
s Test the data: is every age between 0 and 120? | Test the output: is every chance between 0 and 1? | Test the direction: more debt, not less risk. | Test what should not matter: the group must hardly change anything. | Test if it can learn at all: ten rows it must know by heart.
w unit test = checks one small piece | invariance = this must not change the answer | direction test = this must only go one way | smoke test = does it run at all?
c A model for risk is trained from income, debt and group. | Then there are five tests, each with a name that says what it checks. | «test_more_debt_never_lowers_risk» adds 10 to the debt and compares. | «test_can_learn_ten_rows» finds mistakes in the training code. | The loop at the end runs them all.
u Before a new model replaces the old one.
m More debt, never less risk. | By hand: income 50, debt 20 → 30%. Debt 30 → must be ≥ 30%. | You do not know the right answer? You know what must not happen.

=== config-logging
i A ship has a logbook. When something goes wrong in the night, you read it in the morning: 02:10, storm, sails down. Without it you can only guess. A program that runs at night while you are asleep needs a logbook too.
d The job writes down its settings, then each step, and at the end a summary. If the network is gone for a moment, it tries again before it wakes somebody up.
s At the start, write down all the settings. | For each step write: how many rows, how long. | The server does not answer. Wait a moment and try again. | After three times stop, and say it clearly. | At the end: 10 rows read, 3 thrown away. Is that too many? Then sound the alarm.
w log = a line in the logbook | level = how important it is: INFO, WARNING, ERROR | retry = try again | backoff = wait longer each time
c «log» writes each line as JSON, so that a computer can search it as well. | «retry» wraps a function and tries it up to three times. | It does this only for errors that may go away by themselves. | «load» fails twice and works the third time. | At the end 30 percent were dropped, so there is an ERROR.
u Every program that runs without you.
m A ship's log. | By hand: wait 1, 2, 4 seconds, then give up loudly. | At three in the morning, will this line help you?

=== api-design
i At the counter of an office there is a form. You fill it in, hand it over, and get an answer. If a field is empty, the clerk says: "Your date of birth is missing." He does not just shake his head. A good interface for a model is such a counter.
d A request passes several checks before the model sees it. The answer says which version of the model has answered.
s A program sends: distance 40, items 3. | Is everything there? Is it a number? Is it in a sensible range? | If not, say exactly what is wrong. | If yes, ask the model. | Send back the answer and the version, and write both into the logbook.
w API = a counter where programs ask each other | endpoint = one address at this counter | status code = 200 is good, 4xx is your mistake, 5xx is our mistake | validation = checking the input
c «check» looks for unknown fields, missing ones, wrong types and impossible numbers. | «handle» is the counter: which address, which method, then the answer. | The requests at the end show each case: health, a good one, a wrong one, one with an extra field. | Each error says what to do better.
u When a website, an app or another team wants to use your model.
m A counter with a friendly clerk. | By hand: {"km": −5} → "km must be between 0 and 2000", not "error". | Every answer says which version spoke.

=== docker
i In the past, sacks, barrels and boxes were carried onto a ship one by one. Then came the container. Everything goes in, the door is closed, and every crane in the world can lift it. Nobody has to know what is inside. Docker does this with programs.
d From outside to inside: your computer, Docker, and in it a closed box with a small Linux, Python, the libraries and your code.
s Write a list: which base, which libraries, which files, how to start. | Docker builds a box from it. That is the image. | Start it. Now it is a container and is running. | Take it to another computer. It runs there in the same way. | Put things that rarely change at the top, then building is quick.
w image = the packed box | container = a box that is running | layer = one step, which Docker keeps | port = the door through which you talk to it
c The first part installs the libraries. The second takes only the result, so the box stays small. | «USER app» means that it does not run with all rights. | «HEALTHCHECK» asks regularly if it is still alive. | The Python part counts: libraries first, and a change of code takes 1 second. The other way round it takes 91.
u When your program should run on another computer, a server or in the cloud.
m Put it in a container and close the door. | By hand: libraries 90 s, code 1 s. Code on top → rebuild in 1 s. | Never put a key inside.

=== deployment
i A bakery can bake 500 rolls in the night and put them on the shelf. Or it bakes each one when a customer comes. The first is cheap and simple. The second is always fresh. Models can work in both ways, and the first is enough more often than people think.
d Three ways. On the left the simplest one, on the right the most difficult one. Take the simplest that is fresh enough.
s Ask: how quickly must the answer be there? | Tomorrow morning is enough? Work it out at night and save it in a table. | It must be there at once? Then put the model behind an address on the internet. | Load the model once at the start, not for each question. | First give it to a few users, then to all.
w batch = all at once, at fixed times | online = at once, one by one | endpoint = the address where you ask | rollback = go back to the old version
c «joblib.load» stands at the top, so it happens only once. | «Order» says what is allowed: the amount must be larger than 0. If it is not, FastAPI refuses by itself. | «/health» answers if the program is alive. | The lines at the bottom pack everything into a Docker box.
u Every time a model should help somebody and not only live in a notebook.
m Bread overnight, or one roll at a time? | By hand: 1 million answers at 3 a.m. for one coffee's worth of computing. | Is yesterday fresh enough? Then batch.

=== cicd
i Before an aeroplane takes off, there is a checklist. Always the same, also after the thousandth flight. Not because the pilots are stupid, but because everybody forgets something once. For code there is such a checklist too, and a machine goes through it each time.
d Every box is a check. If one of them says no, everything stops. At the end only a few users get the new version first.
s You save a change. | A computer in the cloud starts and builds everything new. | It runs all tests and a small training. | It compares the new model with the one that is live. | Better, not worse for any group, and quick enough? Then it may go out.
w CI = check every change automatically | CD = bring it out automatically | gate = a door that opens only if everything is good | canary = a few users test it first
c The first part is the checklist for GitHub: get the code, install, check, test, train small, compare. | «gate» is the door. It looks at the score, at each group and at the time. | The first model may go out. | The second has the best score of all, but it is worse for new users and too slow. So: STOP.
u In every team that brings out changes often.
m The pilot's checklist, read by a machine. | By hand: better overall, worse for new users → STOP. | How do you go back? One click, tested.

=== pipelines
i In the morning you make coffee. First boil the water, then pour. Never the other way round. But you can toast the bread at the same time. A pipeline is a plan like that: what must come first, what can happen side by side, and what to do if the toaster is broken.
d Each box waits until the one before it is finished. If "check" says no, nothing further happens, and no wrong numbers reach anybody.
s Write down which step needs which. | Steps that do not need each other run at the same time. | If one fails, repeat only that one. | Running it twice must give the same result as running it once. | Missing three days? Fill them in later, day by day.
w DAG = a plan of steps without circles | idempotent = twice gives the same as once | backfill = fill in days in the past | schedule = when it runs
c «TopologicalSorter» finds the waves: what can run now, what next. | «bad_load» adds the rows each time. Run it twice and the sum is wrong: 60 in place of 30. | «good_load» replaces the day. The sum stays 30. | The last part is the same plan for Airflow, with a start every morning at 6.
u Daily numbers, regular training, and every job that runs at night.
m Water first, then coffee. | By hand: replace Monday twice → the same. Add Monday twice → double. | Can you run it again without fear? That is the test.

=== tracking
i Last week you baked a wonderful bread. How did you do that? More water? Longer in the oven? You do not remember any more. A baker with a notebook does not have this problem. You will train a hundred models. Without a notebook you will not know which one was good, and why.
d On the left is what you write down. On the right is the question it will answer for you later.
s Before each run, write down the settings. | Also which code and which data. | After it, the score and how much it varies. | One sentence: what did I want to find out? | Then sort all runs by the score, and take the best one.
w run = one try | artefact = a file that comes out of it, such as the model | registry = the list of models that are allowed out | hash = a short fingerprint of data
c «track» trains, measures, and writes down everything in one line. | «hashlib» makes a fingerprint of the settings and of the data. If the data changes, so does the fingerprint. | Three tries are compared. | «registry» says which model is live and which one could be next.
u Always, when you train more than two models. MLflow and Weights & Biases do it for you.
m A baker with a notebook. | By hand: run 7: depth 6, data v3, 0.84. Run 8: depth 8, data v3, 0.83. Now you can decide. | Not written down, not happened.

=== data-versioning
i On Friday the report said 1,200 customers. On Monday it says 1,150. Who is right? Perhaps nobody made a mistake. Perhaps someone has cleaned the data at the weekend. If you had kept Friday's version, you could simply look.
d The way of the data from left to right. Each box has a number. So you can say exactly which data are in Monday's report.
s Never change raw data. Only add new versions. | Give each version a fingerprint made from its content. | Write down what was made out of what. | Something is wrong in the report? Go back step by step. | The weather data was wrong? Go forward and see what else is wrong because of it.
w version = the state at one moment | lineage = the way of the data, from where to where | snapshot = a frozen copy | hash = a fingerprint of the content
c «put» makes a fingerprint. The same content gets the same one, so it is stored only once. | «get» brings back the first version exactly as it was. | «upstream» answers: what does the alarm depend on? | «downstream» answers: what must I check, if the weather was wrong?
u When you have to explain a number, repeat a training or find a mistake.
m Same content, same fingerprint. | By hand: report ← features v2 ← orders v3. Orders were wrong? Follow the arrows. | Raw data is a museum: look, do not touch.

=== monitoring
i Your car has lights for oil and for the engine. You do not open the bonnet every morning. But when something is wrong, a light goes on. A model has no lights, unless you build them. It simply goes on giving answers, even if they have been nonsense for weeks.
d Four levels. At the bottom: is it running at all? At the top: was it right? The top one is the most important, but it often comes only after weeks. So watch the lower ones too.
s Is the service up, and quick enough? | Is the data the way it always was? | Are the predictions the way they always were? | Later, when you know the truth: was it right? | Set a limit for each. If it is crossed, somebody gets a message.
w drift = the data slowly changes | PSI = one number for how much something has changed | alert = a message when a limit is crossed | dashboard = all lights on one page
c «psi» compares two groups of numbers: the old ones and the new ones. | It counts how many fall into each of ten boxes and compares the shares. | From the same source it is almost 0. After a shift it is large. | A rule of thumb: below 0.1 is calm, above 0.25 you should look.
u From the first day a model is in use.
m Build the warning lights in. | By hand: 10% in each box before, now 25% in one → look. | An alarm nobody acts on is noise.

=== drift
i Your trousers have become tight. Is it you, or did they shrink in the wash? It is important to know, because you do something different in each case. If the numbers in your data change, the world may have changed. Or somebody has only switched from Celsius to Fahrenheit.
d Compare this week with before. How large is the change? Does the model even use this column? Only if both are true, wake somebody up.
s Take a good period as your reference. | Compare each column with it, week by week. | With very many rows, every tiny change is "significant". So look at the size, not at the p-value. | Is the column important for the model? | Did it jump from one day to the next? Then it is probably a mistake and not drift.
w reference = the time you compare with | p-value = says if there is a change, not how large it is | gradual = slowly, over weeks | sudden = from one moment to the next
c There are three columns with 100,000 rows each. | "age" has a tiny p-value but also a tiny PSI. It is not important. | "basket" has really changed, and the model uses it a lot: ALERT. | "hour" has not changed. | The last line finds the row where a sensor switched its unit.
u To decide when to train again and when to look for a mistake.
m Fat, or shrunk in the wash? | By hand: 20 degrees yesterday, 68 today → Fahrenheit, not climate. | Overnight: bug. Over months: the world.

=== feature-store
i Two cooks make the same soup from the same recipe. One reads "a pinch of salt" as little, the other as a lot. The soup tastes different. If one program works out "spending in the last 30 days" for the training and another one does it for the live system, the same thing happens. And nobody notices.
d One recipe in the middle. One way goes to the training, with the values of the past. The other goes to the live system, with the values of now.
s Write down once how the number is worked out. | Use this one place for training and for live. | For the training ask: what did we know at that moment? | Never use what came later. | Compare from time to time: is the live value the same as the calculated one?
w skew = training and live work out something differently | point in time = only what was known then | online store = quick look-up for now | offline store = the whole history
c «spend_30d» is the only recipe. | «right» uses only orders from before the moment. | «leaky» uses the total of today, also for February. That is a look into the future, and the model would be too good in the test. | «merge_asof» finds the last known value before each moment.
u When several models use the same numbers, and when answers must come quickly.
m One recipe for both kitchens. | By hand: on 1 March you know only orders until 28 February. | Live and training differ? Find the second recipe.

=== big-data
i You have to count a room full of coins. Alone it takes a week. You call 50 friends, each gets a pile, each counts, and at the end you add 50 numbers. That is quick. It only gets difficult when they have to swap coins, because then everybody is running around.
d At the top is the one who makes the plan. Below are the helpers, each with a pile. The top one does not count, it only shares out.
s First ask: is it really that large? 50 GB can be done by one good computer. | If not, share the data out in piles. | Let each helper do as much as possible alone. | Avoid swapping between them. | Save the result by day, so that you later read only the days you need.
w partition = one pile | worker = one helper | shuffle = the swapping between helpers, slow | lazy = Spark only plans first and does it at the end
c «spark.read.parquet» does not read anything yet. It is only planned. | «filter» comes early, so that less has to travel. | «F.broadcast(cities)» gives each helper the small table. Then nobody has to swap. | Only «write» starts the work. | «partitionBy» makes one folder for each day.
u When the data no longer fits on one computer.
m Fifty friends count coins. | By hand: 100 GB, 50 helpers → 2 GB each. | Does it fit on one good computer? Then stay there.

=== spark-deep
i Eight tills are open in the supermarket. At seven of them nobody is waiting. At the eighth there are 50 people, because all of them want the same cashier. The shop is open until this queue is finished. With large data it is the same: the slowest helper decides.
d On the left everybody works alone: quick. On the right the rows have to travel to another helper: slow. Look for the right kind and avoid it.
s Group by shop. All rows of a shop must go to the same helper. | One shop has half of all rows. | One helper works for hours, seven are waiting. | Trick: write a number from 0 to 7 behind the large shop. Now it is eight small ones. | Add them up each, and at the end put the eight together.
w skew = one key has far too many rows | salt = the added number that splits it | broadcast = send the small table to everyone | Exchange = the word for a shuffle in the plan
c «part» counts how many rows each helper gets. One gets more than half. | With salt they are shared out much more evenly. | Then the travelling is compared: 100,000 MB with a normal join, 50 MB with a broadcast. | The last number: add up locally first, and hardly anything has to be sent.
u When a Spark job hangs at 99 percent. Then this is nearly always the reason.
m The shop closes when the longest queue is empty. | By hand: 80 minutes in one pile, 10 in the others → you wait 80. | One giant key? Sprinkle salt.

=== streaming
i The post comes once a day, and you open all the letters together. Messages on your phone come at any time. Some arrive late, because somebody was in a tunnel. How long do you wait before you say: "I have counted everything from this morning"? That is the main question with streaming.
d Events go into a long numbered list. Several readers read it, each at its own speed. They count in windows of five minutes.
s Each event has a time when it happened, and a time when it arrived. | Count by when it happened. | Put it into the window from 10 to 20. | Wait a bit for late ones, then close the window. | If one comes even later, put it aside. Do not simply forget it.
w event time = when it happened | watermark = up to here we think that everything has arrived | window = a piece of time that you count together | Kafka = the long list
c The events arrive in the wrong order: 11, then 4, then 22, then 6. | «mark» says how far we believe we are complete. | When it passes the end of a window, the window is closed. The event from minute 6 comes too late. | The last part: message 2 came twice, but it is counted only once, because it has a number.
u Payments, sensors, live maps, fraud. But only if minutes really matter.
m Postmark, not delivery date. | By hand: happened 10:04, arrived 10:11 → belongs to 10:00 to 10:05. | Is once an hour enough? Then do not stream.

=== cloud
i You need a van for one day because you are moving. You do not buy one. You rent it, and in the evening you bring it back. If you forget to bring it back, it gets expensive. The cloud is exactly that: renting computers, by the minute.
d On the left is what you need, in the middle the idea, on the right the names. The three large companies have the same things and only call them differently.
s Files: put them into a storage without limits. It is cheap. | Calculate: rent a computer, use it, switch it off. | A few calls now and then? Pay for each call. | A large graphics card only for the hours of training. | Set an alarm for the bill on the very first day.
w bucket = a folder in the cloud | instance = a rented computer | serverless = you pay only when it is used | spot = cheap, but it can be taken away at any time
c A graphics card for 4 dollars an hour that is left on costs 2,920 dollars a month. | Three hours a day cost 360. With spot it is about 139. | Then a small server is compared with paying for each call. | «policy» says who may do what. Nobody may do more than they need.
u Wherever data and models are larger than your laptop.
m A rented van. Bring it back in the evening. | By hand: 4 dollars × 730 hours = 2,920. × 60 hours = 240. | First the bill alarm, then everything else.

=== latency
i At the ice cream stand it takes one minute per customer. With few customers nobody waits. If one comes every minute, there is suddenly a long queue, although the seller is just as fast. The closer you get to the limit, the worse it gets. That is true for servers too.
d To the right the server becomes busier. The waiting time stays low for a long time and then shoots up. So never plan for 100 percent.
s Do not only measure the average. A few very slow answers hide in it. | Ask: how long do 99 of 100 wait at most? | Work through several at once. | Keep in mind what is asked often. | Plan so that the server is about 60 percent busy.
w latency = how long one answer takes | throughput = how many answers per second | p99 = 99 of 100 are at least this quick | cache = keep finished answers
c The average looks good, but p99 is many times higher. | A page with 20 calls meets a slow one in 18 percent of the cases. | «queue» plays a server: at 50 percent busy it is quick, at 95 percent you wait very long. | A batch is much faster than one by one. | The last line shows how much is answered from memory.
u Everywhere people wait for an answer.
m The queue at the ice cream stand. | By hand: 99 times 50 ms, once 5 s → average 100 ms, and one furious person. | Plan for 60% full.

=== kubernetes
i You say to a good caretaker: "There should always be three lamps on in the hallway." One breaks, and he puts in a new one. He does not call you. You said what you want, not how. Kubernetes is such a caretaker for programs.
d From outside to inside: many computers together, one computer, and on it small units with your program.
s Write: I want three copies of this program. | Kubernetes looks: there are none. It starts three. | One crashes. It starts a new one. | A new version? It swaps them one after another, so that somebody is always there. | More users? Then it takes four or six copies.
w pod = the smallest unit, your running program | node = one computer | cluster = all computers together | replica = a copy
c «want» is your wish, «pods» is what is there. | «loop» compares the two and repairs the difference. That is the whole idea. | «pod2» crashes, and «pod4» takes its place. | «rolling» changes the version one by one. | At the bottom is a real file that says the same.
u Companies with many programs. For one small model it is usually too much.
m A caretaker with one sentence: "Three lamps, always." | By hand: want 3, have 2 → start 1. That is the whole loop. | One small app? You do not need a caretaker.

=== llm-serving
i In a hospital a nurse looks at you first. A scratched knee does not need the head doctor. Only the difficult cases go to her. This saves time and money, and nobody is worse off. With language models you can do it in the same way.
d The request passes several stations. Has it been answered before? Is it easy or hard? At the end the answer is checked, and the cost is written down.
s A question comes in. Was exactly this one asked before? Then give the finished answer. | Is it easy? Then take the small, cheap model. | Is it hard? Then take the large one. | It does not answer? Take a second one. | Is the answer not usable? Then a person takes over.
w routing = easy to the small one, hard to the large one | fallback = plan B if something fails | token = a piece of text, which you pay for | guardrail = a check before and after
c 20,000 questions, and 20 percent of them are hard. | The code compares three ways: everything with the large model, sorted, and sorted with memory. Each one is cheaper. | «answer» tries the first model. It does not react. So it takes the second one. | The last line works out how many graphics cards you would need yourself.
u Every product with a language model and many users.
m The nurse looks first. | By hand: 80% easy at 1 cent, 20% hard at 10 → 2.8 in place of 10. | Asked before? Do not think again.

=== system-design
i "Build me a house." A good builder does not start with bricks. He asks: for how many people? How much money? Where? If you are asked to plan a large system, the first five minutes are only for questions. After that everything is easier.
d The order is more important than the details. First understand, then measure, then data, then a simple version. The clever model comes only in the fifth place.
s Ask: who uses it, how many, how quickly must it be? | Say how you measure success. | Where does the data come from? | Draw the simplest version that works. | Make it better where it is really necessary, and say how you will watch it.
w requirement = what it must be able to do | QPS = questions per second | trade-off = more of one means less of the other | bottleneck = the narrowest place
c 10 million people with 20 questions a day are about 2,300 per second. At busy times plan for three times that. | 50 million things with 256 numbers each need 51 GB, or 13 GB with one byte per number. | One call to a language model with these example prices costs about 1.5 cents. | Such rough numbers help you to throw out bad ideas early.
u Before every larger project. It takes one page.
m Ask before you draw. | By hand: 10 million × 20 / 86,400 = 2,300 per second. | Boxes and arrows come after the numbers.

=== ethics
i A model is right in 75 percent of all cases. Sounds good. Then you look more closely. For group A it finds every good candidate. For group B only one out of three. The average has hidden it. Whoever only looks at the average does not see who is hurt.
d Look at the last column. For A 100 percent, for B 33. The row "all" says 67 and hides the problem.
s Work out the score for each group by itself. | Look at both kinds of mistake. | Where does the difference come from? Often from the data of the past. | Talk to people who are affected. | Is there a way to complain and to reach a person?
w bias = a result that is wrong in one direction | proxy = a harmless column that gives away the group, such as the area | fairness = there are several kinds, and not all are possible at once | consent = the person has agreed
c There are 12 people in two groups, and in each group three are really suitable. | In total 75 percent are right. | «groupby("group")» shows the difference: of A 67 percent are chosen, of B only 17. | «recall» is the hardest number: 1.0 against 0.33. | Three lines of code are enough to see it.
u Loans, jobs, medicine, school, police, and everywhere a model decides about people.
m The average hides the one who is hurt. | By hand: 100% and 33% → "67% on average". Who is the 33? | Would you accept this decision about your sister?

=== privacy-security
i Somebody deletes all the names from a list and says: "Now it is anonymous." In the list are age, area and sex. You know a woman of 83 who lives in this small village. There is only one. Now you know everything about her. Without names is not the same as anonymous.
d Each row shows one way to attack. In the middle is what happens, on the right is what you can do against it.
s Do not collect what you do not need. | Make values less exact: "80 to 90" in place of 83. | If you publish numbers, add a little chance to them. | Then nobody can tell if a certain person is in there. | Test your own model: does it know its training data too well?
w anonymous = nobody can be recognised | k-anonymity = at least k people look the same | differential privacy = a bit of chance protects each one | adversarial = a tiny change that fools the model
c Of 5,000 people, more than half are unique by age, area and sex alone. | After grouping, almost nobody is. | A count is published with some noise. A small epsilon means more protection and a less exact number. | A tiny change in every value takes nearly the whole score away: 1.68 becomes 0.09. | The last lines: a tree without limits gives away who was in the training.
u As soon as data about people is involved.
m A woman of 83 in a small village. There is only one. | By hand: age, area, sex: 72 × 60 × 2 = 8,640 drawers for 5,000 people. Most sit alone. | What you do not collect cannot be stolen.
`);
