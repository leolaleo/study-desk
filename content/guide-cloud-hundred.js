/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== cl-three
i Two people talk about "Blob" and "Bucket" for ten minutes and mean the same thing.
s Choose one cloud. | Learn five things: files, computers, tables, rights, bill. | Build one small project. | Then translate the names.
w region = the place where the computers stand | managed service = the provider runs it for you | bucket = a folder for files at S3
u First day in a new team.
m Three supermarkets | What is Compute Engine called at AWS? EC2. | One cloud well, then a dictionary.

=== cl-rights
i A student puts an access key on GitHub. Nine minutes later forty computers are digging for coins, on her bill.
s Start with no rights. | Write down what the program needs. | Allow exactly that. | Use roles instead of keys. | Take away unused rights.
w IAM = the service that says who may do what | policy = a list of rules | least privilege = only the rights that are really needed
c Each rule has an effect, an action and a place. The star stands for "anything". | may collects all rules that fit. | Deny is asked first, then Allow.
u Each time you connect two services.
m Gardener and safe | A report program writes into /reports. Which rights? Read data, write only there. | No, unless yes. And no beats yes.

=== cl-s3
i The bill rises each month. Nobody has built anything. The old files are simply still there.
s How often is it read? | How quickly must it come? | Choose the class. | Write a rule for old files. | Switch on versions for important things.
w object = a file together with its name and notes | storage class = price and speed for storing | lifecycle = what happens to a file with its age
c Two plans for 5,000 GB. | Each part is multiplied by its price. | Moving old files saves most of the money.
u Training data, models, logs.
m Wardrobe and cellar | Photos of last week, of last year, of 2009: which class for each? | How often, how quick, how old?

=== cl-gpu-bill
i "I only wanted to try something quickly." 2,300 dollars. The computer was called test-2.
s Alarm for money. | Smallest size that works. | Spot for training, with saving. | Switch off by itself in the evening.
w spot = leftover computers at a low price | on demand = by the hour without a contract | instance = a rented computer
c Each quarter of an hour the computer may be taken away. | After that only the last saved state counts. | Saving often makes the cheap way really cheap.
u Before each training in the cloud.
m Standby with a packed bag | 10 hours at 4 dollars or 12 hours at 1.20? 40 against 14.40. | Alarm, small, spot, off.

=== cl-sagemaker
i Your laptop trains since yesterday and sounds like a hair dryer.
s Data into S3. | A script that reads and saves. | Choose the computer and start. | Put the model into the registry. | Set up and later delete the endpoint.
w training job = a task that starts computers and stops them again | endpoint = a permanent address for predictions | script mode = your script in a ready environment
c SKLearn says which script and which computer. | fit starts the job. | deploy opens an address, delete_endpoint closes it.
u Companies that already live in AWS.
m A bakery for rent | One prediction a week for all customers: endpoint? No, a batch job. | Bring recipe, take bread, lock up.

=== cl-endpoints
i The model needs 0.02 seconds. The answer needs 9. It had fallen asleep.
s Who waits, and how long? | How many questions, how evenly? | How large is the input? | Choose, then measure.
w cold start = the time to wake up | batch transform = scoring everything in one go | multi-model endpoint = many models behind one address
c First the question: all together? | Then size and time. | What is left is divided by the number per day.
u Before a model goes live.
m Fire, taxi, parcel, bus | A chat for 20 employees: which? Serverless. | Who waits, how many, how large?

=== cl-bedrock
i Monday: a new model is out, and everybody wants it. With one address it is one line and one test run.
s Choose two or three models. | Test with your own questions. | Add documents. | Set guards. | Keep an eye on tokens and time.
w foundation model = a large ready-made model | guardrail = a filter in front of and behind the model | token = a piece of text that is counted and paid
c converse works the same for all models. | system sets the frame, messages hold the talk. | The guard is named in the last line of the call.
u Assistants inside companies.
m A food court | Same question to three models: what do you write down? Right, how long, how dear. | One address, own tests.

=== cl-glue
i The same question, the same answer: 4 dollars or less than a cent. Only the folder looks different.
s Save raw data and never touch it. | Clean with the smallest tool. | Write Parquet, folders by day. | Ask with SQL.
w Glue = cleaning without your own servers | Athena = SQL on files | EMR = your own Spark cluster on AWS
c 800 GB are 0.8 TB, times 5 dollars. | Parquet is packed, here a quarter. | Few columns and one day shrink it again.
u Preparing training data, reports from logs.
m Kitchen line | 100 GB read, 5 dollars per TB: price? 50 cents. | Raw, clean, packed, by day.

=== cl-bqml
i The export takes two hours, the training ten seconds. So why export?
s One table, one label. | CREATE MODEL. | EVALUATE. | PREDICT into a table. | Show it in the report.
w BigQuery = the big table service of Google | AutoML = the service tries models by itself | partition = the table cut by day
c Three statements: train, judge, use. | The Python part shows the same with made-up customers. | The label is the column that you want to know.
u Teams of analysts with a lot of SQL.
m Cooking at the market | Table of 2 TB, you need 1 of 20 equal columns: how much is read? 0.1 TB. | Do not move data, move the question.

=== cl-dataflow
i The live number says 1,204, the report from the night says 1,187. Two programs, two truths.
s Describe the steps. | Test on a small file. | Choose windows. | Let it run as a stream.
w Beam = a language for data pipelines | runner = the machine that carries it out | window = a piece of time that is summed up together
c parse cuts the time down to five minutes. | pipeline does not know whether a list or a stream comes. | With each event a fresher sum appears.
u Live counters, features for models, cleaning of events.
m One recipe | 10:01, 10:04, 10:06 in windows of five minutes: 2 and 1. | One logic, two speeds.

=== cl-pyspark
i The program runs through forty lines in one second. Great! Then comes show(), and you can get a coffee.
s Read. | Choose columns and rows early. | Group and join. | Look at a few rows. | Write the result as a file.
w lazy = first write down, later work | action = the call that starts the work | driver = the computer that leads the others
c The PySpark part reads like pandas with functions in F. | The small class shows the trick: filter and map only add to a plan. | show walks through the plan.
u Tables that do not fit on one computer.
m A shopping list | read, filter, join, count, write: which are actions? count and write. | Write down first, run once.

=== cl-delta
i Somebody deletes 40,000 customers by mistake. With the diary: one line, and they are back.
s Save as Delta or Iceberg. | Change with MERGE. | Join small files from time to time. | Tidy up, with a time limit.
w ACID = a change happens completely or not at all | time travel = reading an old state | compaction = making a few large files out of many small ones
c files are never changed. | update writes a new file and a new line in the diary. | read(0) uses the old line and sees the old price.
u The lakehouse, in Databricks, Snowflake, BigQuery and others.
m A house book | Files a, b. You change one row in b. Which files count now? a and the new one. | Do not rub out, write anew.

=== cl-dbx
i One team has the table on a laptop, one in a bucket, one in a mail. Each is right, a little.
s Files into a lakehouse. | Give names and rights in the catalogue. | Clean with SQL or Spark. | Train and register models. | Let jobs run by plan.
w lakehouse = cheap files with the behaviour of a database | Genie = asking data in words | job = work that starts by itself
c Three names lead to a table. | The second question sends each review to a model. | The answer comes back as a column.
u Many large companies, and several certificates.
m House, room, shelf | shop.sales.orders: which is the schema? sales. | One place, one list of rights.

=== cl-mlflow
i "Attempt 14 was super!" "What was different in it?" Silence.
s Open a run for each attempt. | Log settings, data version, result. | Compare in a table. | Give the best an alias.
w run = one attempt | artifact = a file that belongs to a run | registry = the list of finished models with versions
c The first part shows the true commands. | The second does the same with a list, so you see there is no magic. | Sorted by AUC the best stands on top.
u Each project with more than three attempts.
m A cook's book | What do you write down so that you can do it again next year? Data, code, settings, result. | No run without an entry.

=== cl-snow
i At 9 o'clock 200 people open the report, while a colleague trains something big. In the old world: standstill.
s One unit per kind of work. | Start small. | Switch off after a minute. | Clone before you try something.
w virtual warehouse = a computing unit in Snowflake | credit = the unit in which you pay | clone = a second table without copying
c Each size is twice as strong as the one before. | Time shrinks, price per hour grows. | The product stays the same.
u Companies with many teams on the same data.
m One well, many pumps | A 40-minute job on S. On L? 10 minutes. | Separate, small, off.

=== cl-keras
i A job advert says TensorFlow, you know PyTorch. The layers have the same names. You are nearly there.
s Stack layers. | compile: how does it learn? | fit: with a held-back part. | Callbacks: stop and save.
w Sequential = layers one after the other | callback = something that happens after each epoch | backend = the engine below
c The first part is true Keras code. | The second shows what fit does inside: a loop with a check. | patience counts epochs without progress.
u Quick first networks, models on phones.
m Automatic gears | Which line of Keras replaces zero_grad, backward, step? fit. | Stack, compile, fit.

=== cl-jax
i You write a formula for one planet. With one more word it works for a million planets.
s Write a pure function for one example. | Check it. | grad for the slope. | vmap for many. | jit at the very end.
w pure = same input, same output, no hidden effects | jit = translate just before running | TPU = Google's chip for matrices
c The own grad pushes each weight a little and looks at the change. | The own vmap is a hidden loop. | JAX does both exactly and quickly.
u Large trainings, physics, own learning methods.
m Attachments | f(x) = x squared. grad(f)(3)? 6. | One function, three words.

=== cl-hf
i You look for a model that recognises plants. There are 312. Which one? The one whose card does not leave you alone.
s Filter by task. | Check licence and size. | Read the card. | Test on ten own examples. | Fix the version.
w hub = the page with models and data | model card = the leaflet for a model | revision = the exact version that you load
c pipeline loads model and tokenizer together. | The small table multiplies numbers by bits. | 20 percent extra are for the work space.
u The start of nearly each project with text, sound or pictures.
m Read the leaflet | 7 billion in 16 bits: 14 GB. In 4 bits? 3.5. | Licence, size, card, own test.

=== cl-graph
i The agent has searched 63 times for the same price. It was very polite about it.
s Draw the rooms on paper. | Say what the state holds. | Write the doors. | Set a limit. | Put a person before dangerous rooms.
w node = a room: a step of work | edge = a door between steps | checkpoint = the saved state after a step
c Each room is a function: state in, state out. | door says what comes next. | saved keeps each step, so you could go on from anywhere.
u Assistants with several steps and checks.
m Dice and board | Which room needs a person: search or pay? Pay. | State, rooms, doors, limit.

=== cl-frames
i Three weeks with a framework, and nobody can say why the second search happens. With 40 own lines you would know.
s Write the loop yourself once. | Note what is missing. | Choose the framework for that. | Keep your parts outside. | Look at traces from the start.
w SDK = ready building blocks for programmers | vendor lock-in = leaving becomes dear | trace = the log of all steps
c tools is a dictionary with functions. | model says which tool it wants, or gives the answer. | The loop calls the tool and writes the result into the history.
u Before you build an assistant with others.
m Van or hotel | One agent, three tools, for learning: what do you take? Your own loop. | First understand, then buy.

=== cl-ray
i 48 settings, half an hour each: one day. With 24 helpers it is one hour.
s Make one attempt a function. | Pack small work together. | Send all, collect tickets. | Fetch the results.
w task = a function that runs somewhere | actor = a helper that keeps its memory | future = a ticket for a result that comes later
c The first part shows Ray itself. | The second plans tasks on three helpers with a heap: who is free first? | The order changes the end time.
u Searching settings, simulations, preparing data for training.
m Calling out orders | Tasks 6, 3, 3 on two helpers: 6 minutes at best. | Large pieces, large first.

=== cl-nvidia
i The model answers in 11 ms. With 1,200 questions per second, 1,100 people are waiting after the first second.
s Fix the longest allowed waiting time. | Measure group sizes. | Compile for the card. | Try fewer bits, check quality. | Measure under load.
w compile = translate for a certain chip | throughput = answers per second | Triton = a server that hosts many models
c Each call has a fixed cost and a cost per item. | Large groups share the fixed cost. | Waiting for the group is added.
u When one card must serve many people.
m A full lift | Fixed 10 ms, 1 ms each: 10 questions alone 110 ms, together 20. | Limit first, then group size.

=== cl-net
i "Only for testing" the database was open to all for an evening. In the morning there was a letter in it, asking for money.
s Private is the normal case. | One entrance, only port 443. | Allow by name of the group, not by "all". | Lock on the disk and in the cable.
w VPC = your fenced network in the cloud | subnet = a street inside it | security group = the guard with the list | port = the number of a door
c Each rule names a network and a door. | ipaddress checks whether an address belongs to the network. | If no rule fits, the answer is no.
u Each project with real data.
m Reception and archive | Which door for web pages? 443. | Closed, unless there is a reason.

=== cl-label
i Is a joke about the boss "angry"? Three people, four answers.
s Write the rules with examples. | Label 50 together. | Two people per example. | Discuss differences. | Then the large number, with gold questions.
w annotation = writing labels | kappa = agreement beyond chance | adjudication = a third person decides
c Two lists of labels, one by one. | kappa subtracts what chance would do. | The last line finds the cases to talk about.
u Before each training with your own labels.
m A jury | 10 examples, 8 the same: percent? 80. And if all said "ok" anyway? Then it is worth little. | Rules, two people, compare.

=== cl-certs
i A date in the calendar changes everything. "Some day" becomes "Thursday, chapter 4".
s Choose the job. | Choose one certificate. | Colour the list of topics. | Learn, build, test. | Book the date when 80 percent is green.
w exam guide = the official list of topics with weights | associate = the middle level at many makers | practice test = questions as in the exam
u When you want a goal for the next two or three months.
m Rules and road | Weights 30, 30, 25, 15 and 40 hours: how many for the first? 12. | One job, one certificate, one project.

=== kx-why
i One large calculation. A computer for 30,000 dollars? Or 18 dollars?
w elastic = grows and shrinks | on-premises = in your own house
u Deciding where a project runs, also your own.
m Taxi | 3 dollars an hour, day and night: about 2,200 a month. | How many hours do you really need?

=== kx-regions
i The cloud is not in the sky. It hums in a hall near Frankfurt.
w region = a place | zone = a building with its own electricity
u Choosing a place for a website, a database or a training.
m The chain | Two zones: what may fail? One building. | Near, allowed, two zones.

=== kx-models
i Who installs the updates on Sunday night? You, or they?
w managed = somebody else looks after it | serverless = you do not see a server
u Planning a project, and the classic question in every cloud exam.
m Restaurant | Who repairs a broken disk in a managed database? They. | Less work, less freedom.

=== kx-shared
i 100 million records in the open. The provider had done everything right.
w responsibility = who must look after it | setting = what you choose
u Security talks, cloud exams, and the first look at a project.
m The window | Who encrypts? They offer it, you switch it on. | Their house, your windows.

=== kx-price3
i The machine cost 40 dollars. The bill says 940.
w egress = data going out | per GB = price by amount
u Planning costs, and explaining a bill.
m Parking house | 1 TB out: about 90 dollars. | Calculate, store, carry out.

=== kx-spot
i Same card, a third of the price. Where is the catch?
w preempt = take away | checkpoint = saved state
u Training, large calculations, and tests that may start again.
m Standby | Saved each 10 minutes: average loss? 5 minutes. | Cheap, if you can begin again.

=== kx-reserve
i You pay the hourly price. For 26 months without a break.
w commit = promise | floor = the lowest use
u Costs of a company that has been in the cloud for a while.
m Monthly ticket | 40 percent off: worth it from 60 percent of the time. | Floor reserved, peaks by the hour.

=== kx-iampolicy
i "Access denied." Quick solution: a star. Expensive solution: a star.
w policy = a list of rights | least = as few as possible
u Every program and every person in a cloud account.
m The key | Allow all, forbid delete: may it delete? No. | Who, what, where, no stars.

=== kx-roles
i The key in the notebook is four years old. Who has a copy?
w role = a set of rights one takes on | temporary = for a short time
u Machines, functions, notebooks and automatic releases.
m Badge | Stolen pass, 50 minutes old, valid for 60: 10 minutes of harm. | Short passes, no keys.

=== kx-vpcidea
i Ten minutes after the start the first strangers try passwords.
w subnet = a part of the network | private = not reachable from outside
u Every project with a database, also a small one.
m The shop | What may be public? Only the front door. | Front small, back closed.

=== kx-storageclass
i You pay for warm storage of photos from 2014.
w tier = kind of storage | lifecycle = what happens with age
u Backups, logs, pictures and old projects.
m Fridge | 100 GB warm: 2.30 a month. | By how often you read.

=== kx-parquetlake
i 2 TB of files, and your question needs three columns of one day.
w lake = place for raw files | partition = folder by day
u Logs, sensors, clicks, and large tables that are asked now and then.
m Library | 5 dollars per TB, 200 GB read: 1 dollar. | By day, by column, never everything.

=== kx-functions
i A server that waits 24 hours for three files a day.
w event = something that happened | handler = what is done then
u Small steps: files that arrive, messages, clocks, and simple web calls.
m Motion detector | What else can set it off? Clock, message, web call. | Short, small, on call.

=== kx-containersvc
i 3 visitors at night, 3,000 at noon. How many machines do you order?
w container = program with everything it needs | scale = more or fewer copies
u Web apps, services for a model, and demos for your portfolio.
m Food truck | 80 questions per copy, 800 at once: 10 copies. | Box, address, no memory.

=== kx-k8swhen
i The app has 200 users. The cluster has 14 machines and a person.
w cluster = many machines as one | orchestrate = arrange who runs where
u Choosing the base for a project, and a favourite interview question.
m The trio | What must you learn? Pods, services, updates, rights ... a lot. | Need first, fame later.

=== kx-warehousepick
i Three sales people, three times "the fastest".
w warehouse = a database for questions over everything | burst = short and heavy
u Choosing a warehouse, and the question "why this one?".
m Taxi | Where are your data already? Often that decides. | How do I pay, where do I stand, what do people know?

=== kx-streamcloud
i Every till calls every program. Each one that sleeps misses something.
w retention = how long it is kept | shard = a part of the belt
u Clicks, tills, sensors and alarms.
m Sushi | 10 MB a second, 2 per part: 5 parts. | Sender and reader need not know each other.

=== kx-triggerflow
i "The night job has failed." Where? Why? From the start?
w workflow = steps with a plan | retry = another try
u Nightly loads, training a model, and everything with more than a few steps.
m Treasure hunt | Which step may safely run twice? All should. | Steps, limits, whom to tell.

=== kx-secretsvc
i The password stands in the wiki. And in the chat. And in Tom's head.
w vault = safe | audit = written down who and when
u Every program with a password or a key.
m Hotel | How often change? By itself, for example monthly. | Safe, role, list.

=== kx-monitorcloud
i You wanted to save money and look at the bill. Second place: logs.
w observe = see from outside what happens inside | retention = how long kept
u Every program that runs in the cloud.
m Diary | 10 GB a day at 0.50: 150 a month. | Little, searchable, with an end.

=== kx-budgetguard
i A student forgets a machine. 72 hours. 6,900 dollars.
w quota = the most that is allowed | shutdown = switch off
u Your own learning account, and teams that try out a lot.
m Pocket money | One card at 4 dollars an hour over a weekend: 240. | Alarm, limit, off by the clock.

=== kx-notebookcloud
i Friday, lid shut, weekend. On Monday: 190 dollars.
w idle = running without work | managed = set up for you
u Courses, first experiments, and work with large data.
m Taxi | 1.50 an hour from Friday 18 to Monday 9: 63 hours, 94.50. | Off by itself, code in Git, data in storage.

=== kx-gpuchoose
i 30 kinds of machine with names like g5.2xlarge. And you?
w instance = a rented machine | fit = finds room in the memory
u Renting a card for training or for a running model.
m The van | 3 billion at 4 bits: about 2 GB. | Memory, then speed, then price.

=== kx-quota
i Everything is ready. "You have exceeded your quota of 0."
w quota = what you may | capacity = what is there
u Training models, courses, and competitions with a deadline.
m Restaurant | Plan B for no large card? Two smaller ones. | Ask early, look elsewhere.

=== kx-endpointscale
i At noon everything is slow. At night six machines are bored.
w autoscale = more and fewer by itself | reserve = one too many on purpose
u Models behind an app with busy and quiet hours.
m Tills | 40 at once: 8 copies. | At least, at most, when.

=== kx-batchinfer
i "Classify 2 million old mails." By tomorrow. For little.
w batch = all in one go | match = bring together again
u Sorting old texts, making summaries, and calculating vectors for a search.
m Laundry | 2 million at 0.0002 live: 400. Batch: 200. | File in, file out, half the price.

=== kx-terraformcloud
i "I was on test!" No. You were not.
w environment = test or real | account = a closed area with its own bill
u Teams that release often, and your second cloud project.
m Railway | Which values differ? Size, number, name. | One plan, two places, a wall between.

=== kx-lockin
i "We can change any time." Try to say how many weeks.
w lock-in = leaving is dear | portable = comes along
u Choosing services for something that shall live for years.
m Furnished | Name one thing of yours that would stay behind. | Data open, the rest knowingly.

=== kx-multicloud
i "Let us use the best of each." Who shall look after it?
w multi-cloud = several at once | trade-off = one thing for another
u Talks about strategy, and understanding large companies.
m Two kitchens | What does 5 TB between them each day cost? About 450. | One well, before two badly.

=== kx-backupcloud
i "DELETE". Enter. Oh.
w version = an older state | lock = nobody may delete it
u Databases, files of a company, and your own thesis.
m Ink | Keep versions for 30 days, then away. | Versions, lock, an end.

=== kx-certplan
i Twelve certificates exist for "data" alone.
w associate = middle level | hands-on = with your own hands
u Students and people who change into cloud or data work.
m Licence | Which cloud stands most often in the adverts you like? | One cloud, one level, one project.

=== kx-examtrap
i Four answers. All would work. Only one is right.
w keyword = the word that decides | eliminate = cross out
u Cloud certificates, and also reading tasks at work carefully.
m Riddle | "May be interrupted, cheap": spot. | Word first, then answers.

=== kx-dataworkbench
i Five people have cleaned the same table. In five ways.
w raw = untouched | layer = one of the rooms
u Data platforms in companies, and tidy folders in your own projects.
m Restaurant | Which room for "sales per shop and month"? Gold. | Keep, clean, serve.

=== kx-sparkshuffle
i 99 percent done after a minute. The rest takes an hour.
w shuffle = the great swap | partition = the pile of one worker
u Large tables with Spark, and finding out why a job is slow.
m Letters | Does "price x 2" swap? No. | Filter early, swap little.

=== kx-skew
i The bar stands at 199 of 200. Since 11 o'clock.
w skew = unevenly spread | salt = a random addition
u Joins and groups on large data.
m The till | 900 rows, 8 endings: about 113 each. | Look for the largest key first.

=== kx-smallfiles
i 1 TB, ten seconds of reading. And 20 minutes of opening.
w compact = join small ones | overhead = work beside the work
u Data lakes, logs and streams.
m Rice | 24 files a day for 200 sensors: 4,800 a day. | Collect, then write.

=== kx-cdn
i The website is quick. In your town.
w edge = near the user | cache = keep a copy
u Websites, videos, downloads, and also web pages with a model behind them.
m Bakery | 10 GB a day, 90 percent hits: 1 GB from the source. | Same for all: near. Personal: never.

=== kx-managedvector
i Every blog post names another database for it.
w vector = a list of numbers | filter = narrow by facts
u Search by meaning, RAG, and planning a system.
m The shelf | 100,000 arrows of 768: 0.3 GB. | Small: what you have.

=== kx-aigateway
i "Who used 9,000 dollars yesterday?" Nobody knows.
w gateway = door for everybody | route = send to the right one
u Companies with several AI projects.
m The exchange | What does it log? Who, how much, how long. Not the content. | One door, one count, one plan B.

=== kx-regionlaw
i The server stands in Europe. The error reports go to three other countries.
w residency = where data live | transfer = bringing them abroad
u Projects with customers, patients or staff.
m Passport | Which three places have copies of your data? | All copies count.

=== kx-dr
i It happens every few years. Then everybody looks at you.
w failover = switching to the other one | standby = ready, but waiting
u Planning for emergencies, and cloud exams.
m Spare tyre | When was the last trial? Write the date. | Cost of standstill against cost of the plan.

=== kx-green
i Same model, same result. Ten times the smoke, or not.
w carbon intensity = grams of CO2 per kWh | flexible = may wait
u Planning long calculations, and the part on resources in a paper.
m Washing | 200 kWh at 400 g: 80 kg. | Less, later, elsewhere.

=== kx-costtags
i 1,000 dollars, 370 of them "unknown".
w allocate = say whose it is | FinOps = looking after cloud money together
u Teams that share one cloud account.
m Coats | Label your last thing: team, project, until. | No name, no start.

=== kx-firstproject
i 200 services. Where do I begin?
w free tier = free up to a limit | tear down = take everything away again
u Your first steps in any cloud, and a page for your portfolio.
m The hut | Which file will you take? One that interests you. | Alarm, file, question, delete.

=== kx-cli
i "How did you set that up?" "Click up there, then ... wait."
w CLI = command line | sync = make both equal
u Repeated work, scripts, and helping others from far away.
m The recipe | Which clicks do you repeat each week? | Type, save, try dry first.

=== kx-sizeright
i "Take the large one, just to be sure." That was two years ago.
w rightsize = choose the fitting size | peak = the highest value
u Saving money without anybody noticing.
m Shoes | Peak 60 percent: halve it? No. | Measure two weeks, look at the peak.

=== kx-schemareg
i "Is there a table with returns?" "Ask Priya."
w catalogue = list of all tables | owner = who answers for it
u Companies with more than a few dozen tables.
m Library | Write the entry for your main table in four lines. | Find, understand, may I?

=== kx-inferpick
i The bill per answer rises. From when is a card worth it?
w break-even = both cost the same | busy = has work
u Deciding how a language model is run.
m Taxi | Price falls to 0.25: equal at 240 million. | Amount, busyness, care.

=== kx-eventarch
i The shop calls stock, stock calls mail, mail is ill. No more orders.
w event = something has happened | listener = who reacts to it
u Shops, banks, apps made of several services.
m The bell | Which events has a library? Borrowed, returned, late. | Say what happened, not what to do.

=== kx-exit
i The project ended in June. The bill did not.
w orphan = left without an owner | teardown = taking everything away
u The end of every trial and every project.
m Holiday flat | 40 + 4 + 65: 109 a month for nothing. | Group, delete, look again next month.

=== kx-sre
i Three in the morning. The phone rings. Whoever is on call should at least find a note that says what to do.
w SLO = the goal we set ourselves | toil = boring repeated work
u Jobs around running services, and calm teams.
m Pocket money | 99.9%: 43 minutes. Yesterday's failure took 20: 23 left. | A goal, a budget, a rule.

=== kx-trino
i The question cost 40 dollars. The same question, written better: 4 cents.
w query engine = calculates, but stores nothing | table format = the rules that make a table of files
u Data lakes, large logs, and questions now and then.
m The library | 2 of 80 columns, 7 of 365 days: about 4 of 8,000 GB. | Bring the question to the data.

=== kx-graphdb
i 40 accounts, one phone number. In tables nobody sees it. As a graph it jumps out at you.
w node = a point | relationship = an arrow with a name
u Finding connections: fraud, recommendations, networks and knowledge.
m The corkboard | Ana knows 2, they know Tom and Eva: 2 new faces. | Ways: graph. Sums: table.

=== kx-he
i “Work out the average of our salaries, but nobody may see a single one.” That is possible.
w homomorphic = the calculation goes through the lock
u Medicine, banks, and voting, where somebody shall calculate without seeing.
m The gloves | Lock 5, lock 7, multiply the locked ones, unlock: 12. | Add without seeing.
`);
