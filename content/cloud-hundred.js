/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== cl-three | Three big clouds, one idea | 7 | AWS, Azure, Google Cloud, region, managed service
> A cloud rents you computers, storage and finished services by the minute. AWS, Azure and Google sell the same things under other names.
& grid: what ; AWS ; Azure ; Google | store files ; S3 ; Blob Storage ; Cloud Storage | rent a computer ; EC2 ; Virtual Machines ; Compute Engine | big tables ; Redshift ; Fabric, Synapse ; BigQuery | train models ; SageMaker ; Azure Machine Learning ; Vertex AI, now part of the Gemini Enterprise Agent Platform | use large models ; Bedrock ; Foundry ; Model Garden
% Three supermarkets. The milk stands on another shelf, but it is milk.
! Learning all three at once. Learn one properly. The second is then mostly a dictionary.
? Which one first? || The one your future employers use. If you do not know that yet: AWS stands in the most job adverts, Azure in companies that live with Microsoft, Google in teams that love data.
@ What is S3? | A place for files | A computer | A language | A chart || Azure calls it Blob Storage, Google Cloud Storage.
@ You know AWS well and change to Azure. What is new above all? | The names | Everything | Computing itself | The internet || The ideas stay.
@ What does "managed service" mean? | The provider looks after updates and failures | Your boss looks after it | It is free | It runs on your laptop || You use it, others repair it.

=== cl-rights | Who may do what? Rights in the cloud | 6 | IAM, role, policy, least privilege, access key
> Everything is forbidden until a rule allows it. Give each person and each program only what it really needs.
& flow: somebody asks > is there a rule that forbids? > is there one that allows? > otherwise no
~~~
import fnmatch

policy = [
    {"effect": "Allow", "action": "s3:Get*", "resource": "shop-data/*"},
    {"effect": "Allow", "action": "s3:Put*", "resource": "shop-data/reports/*"},
    {"effect": "Deny", "action": "s3:*", "resource": "shop-data/salaries/*"},
]

def may(action, resource):
    hit = [
        p["effect"]
        for p in policy
        if fnmatch.fnmatch(action, p["action"])
        and fnmatch.fnmatch(resource, p["resource"])
    ]
    return (
        "no (forbidden)"
        if "Deny" in hit
        else "yes" if "Allow" in hit else "no (nothing allows it)"
    )

for a, r in [
    ("s3:GetObject", "shop-data/may.csv"),
    ("s3:PutObject", "shop-data/may.csv"),
    ("s3:PutObject", "shop-data/reports/a.html"),
    ("s3:GetObject", "shop-data/salaries/all.csv"),
]:
    print(f"{a:13} {r:27} {may(a, r)}")
~~~
% A house with many doors. The gardener gets the key to the shed, not the key to the safe.
! Giving "everything" because the error message was annoying. That is how most data leaks begin.
? What is a role? || A hat with rights. A program puts it on for a short time and gets a pass that runs out. No password lies in the code.
@ No rule fits. What happens? | It is forbidden | It is allowed | The boss is asked | It is allowed for one hour || No is the normal case.
@ One rule allows, one forbids. Who wins? | The one that forbids | The one that allows | The older one | The longer one || Deny always wins.
@ A program needs to read files. What do you give it? | A role with only the right to read | Your own password | All rights, for safety | A key in the code || As little as possible, for a short time.

=== cl-s3 | Files for ever: object storage | 7 | S3, bucket, storage class, lifecycle, EBS, EFS
> A bucket holds any number of files for little money. For a program that writes all the time you need a disk instead.
& grid: kind ; like ; good for | object storage (S3) ; a huge cloakroom ; data, models, backups | block storage (EBS) ; the disk in your computer ; one server, very quick | file storage (EFS) ; a shared drive ; many servers, one folder
~~~
gb = 5000
price = {"daily use": 0.023, "rarely": 0.0125, "archive": 0.001}
plans = {
    "all in daily use": {"daily use": gb},
    "old files move": {"daily use": 500, "rarely": 1500, "archive": 3000},
}
for name, p in plans.items():
    print(f"{name:17} {sum(price[k] * v for k, v in p.items()):7.2f} dollars a month")
~~~
Prices change and differ by region. These are typical sizes, look at the current list before you plan.
% Wardrobe, cellar, and a storage unit outside the town. The further away, the cheaper and the slower.
! Forgetting the way out. Storing is cheap, but taking a lot of data out of the cloud costs extra.
? Can I change one line in a file in a bucket? || No. An object is written as a whole. You upload a new version. That is why tables with changes use formats such as Delta or Iceberg on top.
@ Ten years of logs that nobody reads, but must be kept. Where? | In an archive class | On a quick disk | In the memory | In a notebook || Cheap and slow is fine here.
@ What does a lifecycle rule do? | It moves or deletes old files by itself | It counts visitors | It makes files faster | It writes backups to paper || After 90 days into the cellar.
@ Two hundred servers read the same folder. What fits? | File storage or a bucket | A disk on one server | A USB stick | A mail || A disk belongs to one server.

=== cl-gpu-bill | Renting computers without tears | 7 | instance type, spot, savings plan, GPU hour, on-demand
> You pay by the hour, also when nobody works. Choose the right size, use cheap leftovers for training, and switch off.
& grid: way to pay ; price ; catch | on demand ; full ; none | spot ; often 60 to 90 percent less ; may be taken away at any time | commitment for 1 or 3 years ; clearly less ; you pay even when it stands still
~~~
import random
random.seed(3)
def train(hours, p_stop, save_every):
    done = paid = 0.0
    while done < hours:
        run = 0.0
        while done + run < hours and random.random() > p_stop * .25:
            run += .25
        paid += max(run, .25)
        done = hours if done + run >= hours else done + run // save_every * save_every
    return paid
def avg(*a): return sum(train(*a) for _ in range(400)) / 400
print("on demand, 20 hours at 4.00:         ", 20 * 4.0)
print("spot at 1.20, saving every half hour:", round(avg(20, .08, .5) * 1.2, 1))
print("spot at 1.20, saving every 10 hours: ", round(avg(20, .08, 10) * 1.2, 1))
~~~
% A flight on standby: very cheap, but have your bag packed.
! A notebook computer with a graphics card that runs all weekend. Set an alarm for money before you start the first one.
? How do I choose the size? || Start small and look at the numbers. Card at 30 percent, and the processor at 100? Then the data comes too slowly, and a larger card helps nobody.
@ What must you do on spot computers? | Save in between | Pray | Work only by day | Print everything || Then only a little is lost.
@ The graphics card is busy only 30 percent of the time. What does it mean? | It waits for something, often for data | It is broken | You need three more | It is too warm || Feed it better first.
@ Which protection comes first? | An alarm at a money limit | A long password | A larger screen | A second cloud || Before the first computer starts.

=== cl-sagemaker | SageMaker: the workshop of AWS | 6 | SageMaker, training job, endpoint, built-in algorithm, script mode, Clarify
> You hand over data and a script. AWS starts computers, trains, puts the model into a bucket and switches the computers off.
& flow: data in S3 > training job > model in S3 > registry > endpoint > monitoring
~~~norun
from sagemaker.sklearn import SKLearn

job = SKLearn(entry_point="train.py", role=role, framework_version="1.2-1",
              instance_type="ml.m5.xlarge", hyperparameters={"depth": 6})
job.fit({"train": "s3://shop-data/train/"})                     # computers start, work and stop
api = job.deploy(initial_instance_count=1, instance_type="ml.t2.medium")   # a permanent address
api.predict([[34, 2, 1]])
api.delete_endpoint()                                            # otherwise it costs day and night
~~~
% A bakery for rent. You bring the recipe, they bring oven and cleaning.
! Forgetting the endpoint. It waits for questions, 24 hours a day, also at your expense.
? Three ways to train? || Ready-made algorithms such as XGBoost: only settings. Your own script in a ready environment: the most common. Your own container: when you need something special.
@ What happens to the computers after a training job? | They stop by themselves | They run on | They are deleted with the data | They become yours || You pay for the time of the job.
@ Where does the finished model lie? | In S3 | On your laptop | In the notebook | In the mail || The training script writes it, AWS copies it into the bucket.
@ What is Clarify for? | Checking bias and explaining predictions | Cleaning windows | Making texts clear | Choosing colours || One of the exam topics.

=== cl-endpoints | Four ways to give answers | 7 | real-time, serverless, asynchronous, batch transform, multi-model endpoint
> How quickly must the answer come, and how evenly do the questions come? These two decide.
& grid: way ; when ; example | real time ; at once, all day ; fraud at the till | serverless ; at once, but rarely ; an internal tool | asynchronous ; large input, some minutes are fine ; a long video | batch ; everything together at night ; a score for all customers
~~~
def choose(per_day, seconds, megabytes, all_together):
    if all_together:
        return "batch"
    if megabytes > 6 or seconds > 60:
        return "asynchronous"
    return "serverless" if per_day < 2000 else "real time"

for name, case in {
    "till": (900_000, 0.05, 0.01, False),
    "internal tool": (150, 2, 0.1, False),
    "video": (400, 240, 800, False),
    "all customers": (1, 3600, 5000, True),
}.items():
    print(f"{name:14} -> {choose(*case)}")
~~~
The limits in this code are rough rules, not law. Look up the current limits of your provider.
% Fire brigade, taxi, parcel, bus. All of them bring something from here to there.
! Real time for a list that is read once a week. The fire brigade is parked in front of the door, with a running engine.
? A thousand small models, one per customer? || A multi-model endpoint holds them in the bucket and loads the ones that are needed. The first question to a sleeping model takes a little longer.
@ A score for all customers each Sunday. What fits? | Batch | Real time | Serverless | A phone call || All together, nobody waits.
@ What is the weak point of serverless? | The first question after a pause is slow | It costs all night | It understands no numbers | It works only with pictures || The cold start.
@ An hour of video as input. What fits? | Asynchronous | Real time | A till | None || Put it into the queue, get a message when done.

=== cl-bedrock | Large models from the shelf: Bedrock and friends | 6 | Bedrock, Foundry, Model Garden, knowledge base, guardrails, prompt management
> Behind one address stand many models from many makers. You add your documents, set guards, and pay per token.
& stack: Your app | Guards: topics, personal data, insults | Knowledge base: your documents, cut and searchable | One address for many models | The makers: Anthropic, Meta, Amazon, Mistral ...
~~~norun
import boto3
llm = boto3.client("bedrock-runtime")
answer = llm.converse(
    modelId=MODEL_ID,                                             # change the model here, nothing else
    system=[{"text": "Answer only from the document."}],
    messages=[{"role": "user", "content": [{"text": question}]}],
    inferenceConfig={"maxTokens": 300, "temperature": 0},
    guardrailConfig={"guardrailIdentifier": GUARD, "guardrailVersion": "1"})
print(answer["output"]["message"]["content"][0]["text"])
~~~
% A food court. Many kitchens, one tray, one bill.
! Changing the model and not testing the prompts again. The address is the same, the character is not.
? Why not go straight to the maker? || You can. The shelf in your cloud has other advantages: the same rights, the same bill, your data stays in the network your company already trusts.
@ What does a knowledge base do for you? | It cuts, saves and finds your documents | It writes the documents | It trains a new model each night | It checks spelling || RAG as a finished part.
@ You swap the model. What must you do? | Run your tests again | Nothing | Change all documents | Buy new computers || Each model has other habits.
@ How do you normally pay? | Per token | Per year | Per employee | Per building || Input and output counted, or a fixed capacity for large loads.

=== cl-glue | From raw to clean in AWS | 6 | Glue, EMR, Athena, Kinesis, Redshift, Step Functions
> Raw files in, clean tables out. Each step has its service. The art is to take the smallest one that does the job.
& flow: Kinesis: events come in > S3: raw > Glue: clean > S3: Parquet > Athena: ask with SQL
~~~
gb = 800
print("CSV, all columns:        ", round(gb / 1000 * 5, 2), "dollars per question")
parquet = gb * 0.25
print(
    "Parquet, 3 of 30 columns:",
    round(parquet * 3 / 30 / 1000 * 5, 3),
    "dollars per question",
)
print("... and only one day of 365:", round(parquet * 3 / 30 / 365 / 1000 * 5, 5))
~~~
Athena takes money for the data it reads, about 5 dollars per terabyte. So the file format is your bill.
% A kitchen line: delivery, washing, cutting, plate.
! Starting a large Spark cluster for a file of 200 MB. One pandas script would be done before the cluster is awake.
? Glue or EMR? || Glue: you bring the script, the rest is hidden. EMR: you own the cluster and can set everything, and you have to. Start with Glue.
@ What does Athena do? | SQL directly on files in S3 | It stores photos | It trains models | It sends mail || No server, you pay per data read.
@ How do you make Athena cheaper? | Parquet and folders by day | More columns | Longer names | CSV with quotes || It then reads only what is needed.
@ Events come every second. Which service catches them? | Kinesis or Kafka | Athena | A spreadsheet | IAM || A stream, not a file.

=== cl-bqml | Models inside the database: BigQuery ML | 6 | BigQuery ML, AutoML, SQL, partition, slot
> In BigQuery you can train a model with SQL. The data does not leave the house, and analysts can do it without Python.
& flow: table > CREATE MODEL > ML.EVALUATE > ML.PREDICT > new column in the report
~~~norun
CREATE OR REPLACE MODEL shop.will_leave
OPTIONS (model_type = 'logistic_reg', input_label_cols = ['left_us']) AS
SELECT months, orders, complaints, left_us FROM shop.customers WHERE day < '2026-06-01';

SELECT * FROM ML.EVALUATE(MODEL shop.will_leave);
SELECT customer, predicted_left_us_probs FROM ML.PREDICT(MODEL shop.will_leave, TABLE shop.customers_now);
~~~
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score

rng = np.random.default_rng(0)
X = np.c_[rng.integers(1, 48, 900), rng.poisson(5, 900), rng.poisson(1, 900)]
y = rng.random(900) < 1 / (1 + np.exp(0.06 * X[:, 0] - 0.9 * X[:, 2]))
m = LogisticRegression().fit(X[:600], y[:600])
print(
    "the same idea in Python, AUC:",
    round(roc_auc_score(y[600:], m.predict_proba(X[600:])[:, 1]), 2),
)
~~~
% Cooking at the market stall instead of carrying everything home first.
! Forgetting that SELECT * reads everything. BigQuery counts the data it reads. Take the columns you need, and limit the days.
? When do I go back to Python? || When you need special features, your own loss, pictures or long texts. For tables, a good first model in SQL is often enough for months.
@ What is the main gain? | The data stays where it is | It is always more exact | It needs no labels | It runs without electricity || No copying, no second system.
@ Which kind of cost does BigQuery have on demand? | Per data read | Per row in the answer | Per user name | Per chart || LIMIT 10 does not help, it still reads the column.
@ What does ML.EVALUATE give? | Quality on held-back rows | A new table of customers | A drawing | A password || By default it keeps some rows aside.

=== cl-dataflow | One pipeline for yesterday and for now | 5 | Dataflow, Apache Beam, Pub/Sub, batch, streaming
> Beam describes what should happen. Whether the data is a file from yesterday or a stream from now does not matter. Dataflow runs it at Google.
& flow: Pub/Sub or file > clean > group in windows > sum > BigQuery
~~~
events = [
    ("10:01", "Austin", 5),
    ("10:03", "Houston", 2),
    ("10:07", "Austin", 4),
    ("10:09", "Austin", 1),
]

def parse(e):
    return (e[0][:3] + str(int(e[0][3:]) // 5 * 5).zfill(2), e[1]), e[2]

def pipeline(source):
    state = {}
    for e in source:
        k, v = parse(e)
        state[k] = state.get(k, 0) + v
        yield k, state[k]

print("as a file:  ", dict(pipeline(events)))
print("as a stream:")
for step in pipeline(iter(events)):
    print("   ", step)
~~~
% One recipe, whether you cook for a party or for one plate after the other.
! Writing two programs, one for the past and one for now. After half a year they give different numbers.
? What is a runner? || The machine that carries it out: your laptop, Dataflow, Spark or Flink. The description stays the same.
@ What does Beam describe? | The steps, not the machine | The price | The chart | The password || The runner decides where it runs.
@ Why one program for file and stream? | The numbers fit together | It is shorter to print | Streams are files | It needs no test || One piece of logic, one truth.
@ What is Pub/Sub? | A post office for messages | A table | A model | A backup || Senders and readers do not know each other.

=== cl-pyspark | PySpark: pandas for a hundred computers | 6 | PySpark, lazy evaluation, transformation, action, DataFrame, window
> The code looks like pandas. The difference: Spark first only writes down what you want, and starts when you ask for a result.
& flow: read > filter > group (nothing has happened yet) > show: now everything runs
~~~norun
from pyspark.sql import functions as F, Window
df = spark.read.parquet("/data/sales")                       # not read yet
big = (df.filter(F.col("amount") > 0)                        # written down
         .groupBy("city").agg(F.sum("amount").alias("sales"), F.countDistinct("customer").alias("people")))
big.orderBy(F.desc("sales")).show(5)                         # now it runs
w = Window.partitionBy("customer").orderBy("day")
df = df.withColumn("days_since", F.datediff("day", F.lag("day").over(w)))
~~~
~~~
class Lazy:
    def __init__(s, data, plan=()): s.data, s.plan = data, plan
    def filter(s, f): return Lazy(s.data, s.plan + (("filter", f),))
    def map(s, f): return Lazy(s.data, s.plan + (("map", f),))
    def show(s):
        out = s.data
        for kind, f in s.plan:
            out = [x for x in out if f(x)] if kind == "filter" else [f(x) for x in out]
        print("ran", len(s.plan), "steps:", out)
plan = Lazy([5, -1, 8, 0]).filter(lambda x: x > 0).map(lambda x: x * 10)
print("nothing has run yet, steps written down:", len(plan.plan))
plan.show()
~~~
% A shopping list. Nobody runs for each single thing. You write everything down and walk once, the shortest way.
! Calling collect() on a huge table. All rows come to one computer, and it falls over. Take show(5) or write to a file.
? Why is waiting an advantage? || Spark sees the whole list and tidies it up. If you filter at the end, it filters at the start, and reads only the columns it needs.
@ When does Spark really work? | When you ask for a result | At each line | When the program is saved | At night || show, count, write: those are actions.
@ What is dangerous about collect()? | All rows come to one computer | It deletes data | It is too slow to type | It sorts wrongly || The driver runs out of memory.
@ What is a transformation? | A step that is only written down | A result on the screen | A new computer | An error || filter, select, groupBy.

=== cl-delta | Files that behave like a table: Delta | 6 | Delta Lake, Iceberg, ACID, time travel, MERGE, OPTIMIZE
> A folder of Parquet files plus a diary. The diary says which files belong to the table now. So you can change, go back in time and work at the same moment.
& stack: Diary: 0 created, 1 added, 2 changed | Files: a.parquet, b.parquet, c.parquet
~~~
files = {"a": [("lamp", 10), ("cup", 5)]}
log = [["a"]]

def read(v=-1):
    return [r for f in log[v] for r in files[f]]

def add(name, rows):
    files[name] = rows
    log.append(log[-1] + [name])

def update(item, price):
    old = [f for f in log[-1] if any(i == item for i, _ in files[f])]
    files["new"] = [(i, price if i == item else p) for f in old for i, p in files[f]]
    log.append([f for f in log[-1] if f not in old] + ["new"])

add("b", [("rug", 40)])
update("cup", 7)
print("now:      ", read())
print("version 0:", read(0))
print("diary:    ", log)
~~~
% A house book: nothing is rubbed out, a new line is added. Whoever turns back sees how it was.
! Never tidying up. Old files stay for going back in time, and cost money. VACUUM removes them, and with them the way back.
? What is MERGE? || "If the key is there, change the row, otherwise add it." One command for the most common job in a warehouse.
@ What makes a folder of files a table? | The diary | The file names | A larger disk | A password || It says which files count.
@ How can you read yesterday's state? | By reading an older entry of the diary | By asking the colleagues | It is never possible | By turning the clock back || The old files are still there.
@ After VACUUM you want to go back 60 days. What happens? | It does not work any more | It is faster | It costs double | The table is empty || The old files have been deleted.

=== cl-dbx | Databricks: one place for data and models | 6 | Databricks, Unity Catalog, lakehouse, notebook, jobs, Vector Search, Genie
> Files in your cloud, Spark on top, one list for all rights, and tools for models beside it. That is why data people and model people meet there.
& hub: Unity Catalog: who may see what > Tables, Files, Models, Functions, Search indexes
~~~norun
%sql
SELECT city, SUM(amount) FROM shop.sales.orders GROUP BY city;      -- catalog . schema . table

SELECT review, ai_query('my-model-endpoint', 'Is this review angry? Yes or no: ' || review) AS angry
FROM shop.sales.reviews LIMIT 10;                                     -- a language model inside SQL
~~~
% A library with one catalogue. No matter whether book, film or map: one card, one borrowing rule.
! Leaving large clusters running for small questions. Set them to switch off after 10 minutes, or use serverless.
? What do the three names in front of a table mean? || Catalog, schema, table: like house, room, shelf. Rights can be given on each floor.
@ What does Unity Catalog hold together? | Rights and origin of data and models | Only passwords | The colours of charts | The computers || One place for: who may, and where does it come from?
@ What does ai_query do? | It asks a model from within SQL | It repairs the database | It draws | It deletes duplicates || One row, one question.
@ How do you save money on clusters? | Let them switch off by themselves | Give them longer names | Use them only by night | Start two || Ten minutes without work, then off.

=== cl-mlflow | MLflow: the lab diary | 6 | MLflow, run, artifact, model registry, tracing, scorer
> Each attempt is written down by itself: settings, result, model, picture. After sixty attempts you still know which one was good.
& flow: start a run > log settings > log result > log the model > compare > champion
~~~norun
import mlflow
with mlflow.start_run(run_name="forest-6"):
    mlflow.log_param("depth", 6)
    mlflow.log_metric("auc", 0.87)
    mlflow.sklearn.log_model(model, name="model", registered_model_name="shop.ml.will_leave")
~~~
~~~
import json, time
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

X, y = make_classification(600, 12, n_informative=4, random_state=1)
diary = []
for depth in (2, 5, 9):
    t = time.time()
    auc = cross_val_score(
        RandomForestClassifier(60, max_depth=depth, random_state=0),
        X,
        y,
        cv=3,
        scoring="roc_auc",
    ).mean()
    diary.append({"run": len(diary) + 1, "depth": depth, "auc": round(float(auc), 3)})
for r in sorted(diary, key=lambda r: -r["auc"]):
    print(json.dumps(r))
~~~
% A cook who writes down each soup: how much salt, how long, how good.
! Files called model_final_2_really_final. Nobody knows which data was in it.
? And with language models? || There MLflow writes a trace: each step, each prompt, each tool, with time and tokens. And scorers give marks to the answers.
@ What is logged in one run? | Settings, results, files | Only the best result | The weather | The name of the boss || All that you need to do it again.
@ What is an alias such as "champion" for? | To point to the model that is live | To name the team | To delete old models | To sort a table || Change the pointer, not the program.
@ What does a trace show in an LLM app? | Each step with time and tokens | Only the final answer | The weights | The training data || So you see where it became slow or wrong.

=== cl-snow | Snowflake: computing and storing apart | 7 | Snowflake, virtual warehouse, credit, micro-partition, zero-copy clone, Cortex
> The data lies in one place. As many computing units as you like look at it, each with its own size and its own bill. They do not disturb each other.
& hub: One store of data > Small unit: reports, Large unit: loading at night, Medium unit: data science
~~~
size = {"XS": 1, "S": 2, "M": 4, "L": 8}
def job(minutes_on_xs, s, dollars=2):
    hours = minutes_on_xs / size[s] / 60
    return round(hours * 60, 1), round(hours * size[s] * dollars, 2)
for s in size:
    m, d = job(80, s)
    print(f"{s:2}  {m:5} minutes   {d} dollars")
~~~
If a task divides well, the large unit costs the same and is done earlier. The real price per credit depends on your contract.
% One well, many pumps. A strong pump for the field, a small one for the flowers.
! A large unit with a pause of 10 minutes before it switches off. A question of 3 seconds then costs 10 minutes.
? What is a zero-copy clone? || A second table that points to the same data. It costs nothing until you change something. Perfect for testing on real data.
@ Why do the reports not become slow at night? | Loading uses its own unit | Nobody reads at night | The data is smaller at night | Reports are switched off || Separate pumps.
@ A task divides perfectly. XS needs 80 minutes. M? | 20 minutes for the same price | 20 minutes for four times the price | 80 minutes | 5 minutes for nothing || Four times as strong, a quarter of the time.
@ What costs money when nobody asks anything? | The storage, and units that still run | Nothing at all | The clones | The names of tables || So let them switch off quickly.

=== cl-keras | Keras and TensorFlow for people who know PyTorch | 6 | Keras, TensorFlow, Sequential, compile, fit, callbacks, backend
> PyTorch lets you write the training loop. Keras has it ready: stack layers, choose loss and optimiser, call fit.
& vs: PyTorch ; you write the loop ; full freedom ; more lines | Keras ; the loop is ready ; quick start ; less freedom at first
~~~norun
import keras
model = keras.Sequential([
    keras.Input((20,)),
    keras.layers.Dense(64, activation="relu"),
    keras.layers.Dropout(0.3),
    keras.layers.Dense(1, activation="sigmoid")])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["AUC"])
model.fit(X, y, epochs=50, validation_split=0.2,
          callbacks=[keras.callbacks.EarlyStopping(patience=5, restore_best_weights=True)])
~~~
~~~
import numpy as np

class Tiny:
    def compile(s, rate):
        s.rate = rate

    def fit(s, X, y, epochs, validation_split=0.2, patience=3):
        n = int(len(X) * (1 - validation_split))
        s.w = np.zeros(X.shape[1])
        best, wait = 9e9, 0
        for e in range(epochs):
            s.w -= s.rate * X[:n].T @ (1 / (1 + np.exp(-X[:n] @ s.w)) - y[:n]) / n
            p = 1 / (1 + np.exp(-X[n:] @ s.w))
            loss = -np.mean(np.log(np.where(y[n:] == 1, p, 1 - p)))
            wait = 0 if loss < best - 1e-3 else wait + 1
            best = min(best, loss)
            if wait == patience:
                break
        return e + 1, round(float(best), 3)

rng = np.random.default_rng(0)
X = rng.normal(size=(400, 5))
y = (X[:, 0] - X[:, 1] + rng.normal(size=400) > 0).astype(int)
m = Tiny()
m.compile(rate=1.0)
print("epochs, loss:", m.fit(X, y, 200))
~~~
% Automatic and manual gears. Both bring you up the mountain.
! Mixing two versions. Since version 3 Keras runs on TensorFlow, JAX or PyTorch, and old examples from the web may no longer fit.
? Which one do employers want? || In research and for language models mostly PyTorch. In many running systems, on phones and in older teams, TensorFlow. Whoever knows one reads the other after two days.
@ What does compile fix? | Loss, optimiser and metrics | The number of rows | The colour of the plot | The name of the file || How it learns and how it is judged.
@ What does EarlyStopping do? | It ends training when nothing gets better | It stops at night | It deletes layers | It halves the data || Patience says how long to wait.
@ What is special about Keras 3? | It runs on several engines | It needs no data | It is a spreadsheet | It only works with images || TensorFlow, JAX or PyTorch below.

=== cl-jax | JAX: functions that change functions | 6 | JAX, jit, grad, vmap, functional, TPU
> You write a plain function for one example. grad gives you its slope, vmap does it for many, jit makes it fast.
& flow: f(x) > grad: slope of f > vmap: for a thousand x > jit: translated for the chip
~~~norun
import jax, jax.numpy as jnp
def loss(w, x, y): return (jnp.dot(w, x) - y) ** 2
slopes = jax.jit(jax.vmap(jax.grad(loss), in_axes=(None, 0, 0)))   # one slope per example, fast
~~~
~~~
import numpy as np

def grad(f, h=1e-5):
    def g(w, *a):
        return np.array(
            [(f(w + h * e, *a) - f(w - h * e, *a)) / (2 * h) for e in np.eye(len(w))]
        )

    return g

def vmap(f):
    return lambda w, X, Y: np.stack([f(w, x, y) for x, y in zip(X, Y)])

def loss(w, x, y):
    return (w @ x - y) ** 2

X, Y = np.array([[1.0, 2.0], [3.0, 1.0], [0.0, 1.0]]), np.array([5.0, 5.0, 2.0])
w = np.zeros(2)
for step in range(200):
    w = w - 0.05 * vmap(grad(loss))(w, X, Y).mean(0)
print("found:", w.round(2))
~~~
% A kitchen machine with attachments. The motor is the same, you put on the whisk or the knife.
! Changing things inside a function. JAX wants pure functions: same input, same output, nothing hidden. A print inside jit appears only once.
? Who uses it? || Teams that train on Google's TPUs, and people who simulate physics. For a normal project PyTorch is the shorter way.
@ What does grad give back? | A new function that calculates the slope | A number | A picture | A table || Function in, function out.
@ What is vmap for? | One example becomes many, without a loop | Drawing maps | Saving files | Checking types || You write for one, it works for all.
@ Why pure functions? | Only then can they be translated safely | They look nicer | They need no memory | The law demands it || Hidden changes get lost in translation.

=== cl-hf | Hugging Face: the library for models | 6 | Hugging Face, transformers, datasets, model card, pipeline, safetensors, license
> Hundreds of thousands of models with a page each: what it can do, what it was trained on, what you may do with it.
& flow: task > filter by licence and size > read the card > try with ten own examples > then build
~~~norun
from transformers import pipeline
read = pipeline("sentiment-analysis", model="distilbert/distilbert-base-uncased-finetuned-sst-2-english")
read("The soup was cold, but the waiter was a joy.")
~~~
~~~
def memory(params_billion, bits): return params_billion * bits / 8 * 1.2
print("size     16 bit     8 bit     4 bit   (GB, with 20 percent extra)")
for b in (1, 8, 70):
    print(f"{b:3}B  " + "  ".join(f"{memory(b, k):7.1f}" for k in (16, 8, 4)))
~~~
% A pharmacy with an open shelf. Read the leaflet before you swallow.
! Taking the first hit with many hearts. Hearts are applause, not a test on your data.
? What must I read on the card? || Four things: licence, languages, how it was tested, and what it is not made for. If the card is empty, take another model.
@ What do you look at first for a product? | The licence | The picture | The number of hearts | The age of the author || Some models may not be used for business.
@ How large is a model with 8 billion numbers in 4 bits? | About 4 to 5 GB | About 80 GB | About 400 MB | About 32 GB || 8 times 4 / 8 = 4, plus a little.
@ Why the format safetensors? | It can hold only numbers, no hidden program | It is prettier | It costs less | It contains the training data || Old pickle files can run code when loading.

=== cl-graph | LangGraph: an agent with a floor plan | 6 | LangGraph, state, node, edge, checkpoint, human in the loop
> Instead of "do something", you draw rooms and doors: plan, search, check, write. The model decides within a room, the plan decides which doors exist.
& flow: plan > search > check: enough? > no: search again > yes: a person says ok > write
~~~
def plan(s):
    return {**s, "todo": ["price", "size"], "found": {}}

def search(s):
    k = s["todo"][0]
    return {
        **s,
        "found": {**s["found"], k: {"price": 40, "size": "M"}[k]},
        "todo": s["todo"][1:],
    }

def write(s):
    return {
        **s,
        "answer": f"It costs {s['found']['price']} and comes in {s['found']['size']}.",
    }

nodes = {"plan": plan, "search": search, "write": write}

def door(name, s):
    return {
        "plan": "search",
        "search": "search" if s["todo"] else "write",
        "write": None,
    }[name]

s, room, saved = {"question": "Tell me about the shirt"}, "plan", []
while room and len(saved) < 10:
    s = nodes[room](s)
    saved.append((room, dict(s)))
    room = door(room, s)
print([r for r, _ in saved])
print(s["answer"])
~~~
% A board game. The dice are the model, the board is yours.
! No limit on rounds. Two doors that lead to each other, and the agent walks until your money is gone.
? What is a checkpoint worth? || After each room the state is saved. If something breaks, it goes on from there. And a person can look at it, change it and let it run on.
@ What is the state? | All that is known so far | The country | The colour of the graph | The price || Each room reads it and adds something.
@ Who decides which doors exist? | You | The model | The user | The database || The model only chooses between them.
@ What protects against endless walking? | A limit on steps | A longer prompt | A larger model | A new colour || Here ten rooms at most.

=== cl-frames | Which agent framework, and do I need one? | 8 | agent SDK, framework, MCP, A2A, tracing, vendor lock-in
> A framework saves you the boring parts: loops, tools, memory, traces. It costs you a view inside. Start without one, then you know what you are buying.
& grid: way ; good for ; price | own loop, 40 lines ; learning, one agent ; all by hand | SDK of a model maker ; quick start, tools ready ; tied to the maker | graph framework ; many steps, checks ; more to learn | platform in the cloud ; large companies, rights ; bill and ties
~~~
import json

tools = {"add": lambda a, b: a + b, "price": lambda item: {"lamp": 30, "cup": 5}[item]}

def model(history):
    done = [m for m in history if m["role"] == "tool"]
    if len(done) == 0:
        return {"tool": "price", "args": {"item": "lamp"}}
    if len(done) == 1:
        return {"tool": "price", "args": {"item": "cup"}}
    if len(done) == 2:
        return {
            "tool": "add",
            "args": {"a": done[0]["content"], "b": done[1]["content"]},
        }
    return {"text": f"Together {done[2]['content']} dollars."}

history = [{"role": "user", "content": "Lamp and cup, how much?"}]
for step in range(8):
    out = model(history)
    if "text" in out:
        print("answer:", out["text"])
        break
    result = tools[out["tool"]](**out["args"])
    print("tool:  ", out["tool"], json.dumps(out["args"]), "->", result)
    history.append({"role": "tool", "content": result})
~~~
The "model" here is only a stand-in with fixed answers. Put a true one in its place, and this is an agent.
% Camper van or hotel. In the van you know each screw. In the hotel somebody makes the bed.
! Choosing by the number of stars on GitHub. Frameworks change quickly. Keep your prompts, tools and tests outside of it, then you can move.
? What are MCP and A2A? || MCP is a plug between an agent and tools. A2A is a language between agents from different makers. Both are open, and they do not replace each other.
@ What is the heart of each agent? | A loop: ask, use a tool, look, again | A database | A chart | A long prompt alone || All frameworks hide this loop.
@ What should not live inside the framework? | Your prompts, tools and tests | The loop | The logs | The pictures || Then you can change the framework.
@ What does MCP connect? | An agent with tools and data | Two screens | Two databases with each other | Employees with their boss || A2A is for agent to agent.

=== cl-ray | Ray: Python on many computers | 6 | Ray, task, actor, Ray Tune, Ray Data, parallel hyperparameter search
> Put one word above a function, and it runs on a hundred computers. Good for trying many settings and for preparing data for training.
& flow: function > 200 tasks > spread over the cluster > collect the results
~~~norun
import ray
ray.init()
@ray.remote(num_cpus=1)
def attempt(depth, rate): return train_and_score(depth, rate)
futures = [attempt.remote(d, r) for d in (3, 5, 7) for r in (.01, .1)]   # all start at once
print(max(ray.get(futures)))
~~~
~~~
import heapq
jobs, workers = [9, 7, 6, 5, 4, 4, 3, 2], 3
def finish(order):
    free = [0] * workers
    for j in order: heapq.heappush(free, heapq.heappop(free) + j)
    return max(free)
print("one computer:       ", sum(jobs), "minutes")
print("three, large first: ", finish(sorted(jobs, reverse=True)))
print("three, small first: ", finish(sorted(jobs)))
~~~
% A restaurant kitchen: the chef calls out orders, whoever is free takes the next one.
! Tasks that take a tenth of a second. Sending them costs more than doing them. Pack many into one.
? Ray or Spark? || Spark for tables: join, group, sum. Ray for free Python: train, simulate, many models. Some teams use both.
@ What does .remote() give back at once? | A ticket for the result | The result | An error | A chart || With ray.get you hand in the ticket and wait.
@ Why start large tasks first? | Else a large one is left at the end | Large ones are prettier | Small ones break | It saves electricity || At the end all wait for the last one.
@ What is Ray Tune for? | Trying many settings at once and stopping bad ones early | Tuning pianos | Cleaning tables | Drawing graphs || It gives good attempts more time.

=== cl-nvidia | Serving on graphics cards: from file to speed | 6 | TensorRT, Triton, NIM, vLLM, quantization, compile, throughput
> A trained model is a recipe. For serving it is translated for exactly one card, packed into groups, and measured in answers per second.
& flow: trained model > ONNX or similar > compiled for the card > server that forms groups > measure
~~~
def serve(per_call, per_item, batch, requests_per_s):
    call = per_call + per_item * batch
    wait = batch / requests_per_s / 2
    return round(batch / call), round((wait + call) * 1000)
print("group  answers/s  waiting ms")
for b in (1, 4, 16, 64, 256):
    t, ms = serve(.010, .0005, b, 1200)
    print(f"{b:5} {t:10} {ms:11}", " <- cannot keep up" if t < 1200 else "")
~~~
% A lift. Alone it is quick for you, but the queue downstairs grows. Full, it carries the whole house.
! Quoting only the speed for a single question. At the till a thousand come at once.
? Which one do I take? || vLLM for language models, quick to start. TensorRT when you want the last bit out of an NVIDIA card. Triton as a server for many kinds of models. NIM is a finished box with all of it.
@ What does TensorRT do? | It translates a model for a certain card | It draws charts | It trains from zero | It checks licences || The result fits only this kind of card.
@ Larger groups give? | More answers per second, more waiting for each | Less of both | More quality | Smaller models || Throughput against patience.
@ What do you measure before you choose? | Speed under real load | Only one single call | The size of the box | The number of layers || With as many questions as in real life.

=== cl-net | Walls and doors: networks in the cloud | 6 | VPC, subnet, security group, private endpoint, NAT, encryption, KMS
> Your computers stand in a fenced area. Inside, streets with and without a door to the internet. In front of each house stands a guard with a list.
& nest: Region > Your network (VPC) > Private street: database, training | Public street: only the entrance
~~~
import ipaddress

rules = [
    ("10.0.1.0/24", 5432, "app servers to database"),
    ("0.0.0.0/0", 443, "everybody to the web page"),
]

def may(source, port):
    for net, p, why in rules:
        if p == port and ipaddress.ip_address(source) in ipaddress.ip_network(net):
            return "yes: " + why
    return "no"

print("app -> database:     ", may("10.0.1.17", 5432))
print("internet -> database:", may("83.4.9.1", 5432))
print("internet -> page:    ", may("83.4.9.1", 443))
print("addresses in 10.0.1.0/24:", ipaddress.ip_network("10.0.1.0/24").num_addresses)
~~~
% An office building: reception open to all, archive only with a card from the third floor.
! A database with 0.0.0.0/0. That means: the whole world may knock. Robots find it within minutes.
? What is a private endpoint? || A back door from your network straight to a service, such as the bucket. The data never goes through the open internet.
@ What does 0.0.0.0/0 mean? | Every address in the world | No address | Only my own computer | Ten addresses || Fine for a web page, bad for a database.
@ Where does the training server belong? | In a private street | On the public street | On the desk of the boss | Into the lift || Nobody outside needs to reach it.
@ What are the two kinds of encryption? | At rest and on the way | Large and small | Fast and slow | Old and new || On the disk, and in the cable.

=== cl-label | Who writes the labels? Labelling at work | 6 | Ground Truth, annotation, inter-annotator agreement, active learning, gold questions
> Labels are made by people. You need clear rules, two opinions, hidden test questions, and a computer that chooses what is worth labelling.
& flow: rules on one page > 50 examples together > two people each > compare > improve the rules > the big rest
~~~
from sklearn.metrics import cohen_kappa_score, confusion_matrix

a = "spam ok ok spam ok ok spam ok ok ok spam ok".split()
b = "spam ok ok ok   ok ok spam ok spam ok spam ok".split()
same = sum(x == y for x, y in zip(a, b)) / len(a)
print("same:  ", round(same, 2))
print(
    "kappa: ",
    round(cohen_kappa_score(a, b), 2),
    " (1 = always the same, 0 = like chance)",
)
print("look at these together:", [i for i, (x, y) in enumerate(zip(a, b)) if x != y])
~~~
% A jury at the ice skating. If one gives 9 and another 4, the rules are unclear, not the skater.
! Starting with 100,000 examples. After a week you find out that "angry" meant something else to everybody.
? How do I save labels? || Let the model choose: label where it hesitates. And let a language model make a first suggestion that people check. But hide it for some of them, otherwise they only nod.
@ Two people agree in 60 percent. What do you do? | Make the rules clearer | Dismiss both | Take the average | Train at once || Look together at the cases they see differently.
@ What are gold questions? | Hidden questions with a known answer | Expensive questions | Questions about metals | Questions for the boss || They show who is still paying attention.
@ Why kappa and not only "same in percent"? | It takes out agreement by chance | It is larger | It is newer | It counts people || If nearly all is "ok", agreeing is no art.

=== cl-certs | Which certificate fits me? | 9 | certification, PL-300, MLA-C02, AI-103, AI-300, Databricks, Tableau, study plan
> A certificate does not get you the job. It gives you a plan and a date. Choose the one that fits the job you want, not the easiest one.
& grid: you want to be ; look at ; heavy topics | data analyst ; PL-300 (Power BI) or Tableau Data Analyst ; prepare, model, show | machine learning engineer ; AWS ML Engineer Associate, Google Professional ML Engineer ; data, training, deployment, watching | data scientist ; Databricks ML Associate ; Spark, MLflow, features | AI engineer ; Databricks Generative AI Engineer, Azure AI-103, NVIDIA Generative AI LLMs ; RAG, agents, testing, safety
As of December 2026: Microsoft ended AI-102 in June 2026 and put AI-103 in its place. DP-100 has been followed by AI-300. AWS has a new version called MLA-C02. Such things change, so read the page of the maker before you pay.
% A driving licence. It says you know the rules. Whether you can drive, one sees on the road.
! Collecting five certificates and no project. In the interview they ask: "What have you built?"
? How do I learn for it? || Read the official list of topics and mark each one green, yellow or red. Learn red on this site, then build something small with the real tool, then do a practice test.
@ What comes first? | The list of topics from the maker | A practice test bought somewhere | Paying the fee | Five videos at double speed || It says what is asked, with percentages.
@ Two topics: 28 percent and 8 percent. Both are red. Which one first? | The one with 28 | The one with 8 | Neither | The one with the shorter name || More questions come from there.
@ What does an employer like more? | A certificate and a project with the same tool | Six certificates | A certificate from 2015 | A photo of the exam room || Rule and road.

=== kx-why | Somebody else's computer: what do you gain? | 3 | cloud benefits, on-premises, elasticity
> You pay for hours, not for boxes. Quickly large, quickly small. In return you give up some control and get a bill.
& vs: Own ; pay once, stands there always | Rented ; pay by use, gone tomorrow
~~~
print(
    "rented, 60 h a month:", 60 * 3, " own, per month over 3 years:", round(30_000 / 36)
)
~~~
You need a strong card for 60 hours a month. Rented at 3 dollars it is 180. Bought it costs 30,000, or 833 a month over three years, and it stands idle most of the time. If it ran day and night, renting would be about 2,200 a month, and buying would win. So ask: how many hours really? The second gain is speed: a hundred machines for one hour cost about as much as one for a hundred hours. The price is a bill that grows quietly, less control, and leaving gets harder the more special services you use. Before you rent anything, set an alarm on the money.
% A taxi or a car of your own.
! Renting something that runs day and night for years, without calculating.
? When is owning better? || Steady work, large amounts, strict rules, and people who look after it.
@ A training once a month for 6 hours. What fits? | Renting | Buying | Neither | A laptop for 40 hours || Used for only 6 hours.
@ Rented 3 dollars an hour, owned 833 a month. From how many hours is owning cheaper? | About 280 a month | 60 | 833 | 3 || 833 divided by 3.
=== kx-regions | Where does the cloud stand? | 3 | regions, availability zones, latency
> Regions are places on the map. In each there are several buildings, the zones. Choose near the user, and where the law allows.
& nest: region Frankfurt > zone a | zone b | zone c
~~~
for km in (100, 1500, 9000):
    print(km, "km there and back at least", round(2 * km / 200_000 * 1000, 1), "ms")
~~~
Light in a glass cable runs about 200,000 km a second. So Frankfurt to a town 9,000 km away and back takes at least 90 ms, and no engineer can change this. A page that asks ten times one after the other then needs a second. So take the region near your users. A region consists of several buildings some kilometres apart, the zones. If one loses its power, the others go on, but only if your program runs in two of them. Keep data and computers in the same region, because carrying data between regions is slow and costs money. And ask the law: health data must often stay in the country.
% Shops of a chain: the nearest is quickest.
! Data in one region, computer in another: slow, and the way costs money.
? Why several zones? || If one building has no electricity, the others go on.
@ Customers in India, data must stay there. Which region? | One in India | The cheapest in the USA | Any | All || Near and allowed.
@ Your data are in Virginia, your machine is in Oregon. What happens? | It is slow, and the way costs money | Nothing | It is safer | It is cheaper || Put both into one region.
=== kx-models | How much do you want to do yourself? IaaS, PaaS, serverless | 3 | service models, managed services
> Bare machine: you look after everything. Managed service: only your data. Function: only your code.
& stack: function: only code | managed service: data and settings | machine: everything but the metal
Three steps. A bare machine: you install the system, updates, the database, backups. A managed database: they do all that, and you look after your tables and rights. A function: you only bring code. The higher you go, the less work and the less freedom. A small team should take managed things nearly always. A managed database costs perhaps 100 dollars more a month. A Sunday evening spent on a broken disk costs more. What you lose: some settings are closed, and moving to another provider gets harder. Even with managed services some things stay yours: who may read, which data are in there, and whether you have tried to bring back a backup.
% Cooking yourself, ingredients in a box, restaurant.
! Running a database yourself "because it is cheaper", and paying with weekends.
? What does one lose with managed? || Some freedom, and leaving becomes harder.
@ Three people, no operator, a database is needed. What do you take? | A managed one | A bare machine | A file | None || Sleep is worth something.
@ Who looks after wrong access rights in a managed database? | You | The provider | Nobody | The electricity company || They run the machine, you decide who may read.
=== kx-shared | Who is responsible for what? | 3 | shared responsibility model
> They guard the building and the machines. You guard your data, your rights, your settings. Most leaks are open doors on your side.
& vs: They ; halls, disks, network | You ; who may read, passwords, what is public
The provider guards the halls, the machines and the network between them. You guard what you put in and who may reach it. Nearly all famous leaks were open doors on the customer's side: a bucket that everybody could read, a key on GitHub, a program with the right to do everything. The higher the service, the more they do. With a bare machine even the updates are yours, with a managed database they are theirs. But rights and data are always yours. A good first check takes ten minutes: is anything public? Who has admin rights? Do all people log in with a second factor?
% The landlord has a strong front door. You left the window open.
! "It is in the cloud, so it is safe."
? What are the three classics? || A public bucket, a key on GitHub, rights for everything.
@ A bucket was open to all. Whose fault? | Yours | The provider's | Nobody's | The law's || It was a setting.
@ On a bare machine an old system has a known hole. Whose job was the update? | Yours | The provider's | Nobody's | The user's || From the operating system upwards it is your part.
=== kx-price3 | Three things cost money | 3 | cloud pricing, compute, storage, egress
> Calculating, storing, and carrying out. The third one surprises everybody.
& bars: compute 620 | storage 90 | data out 240
~~~
print("10 TB out at 0.09 per GB:", 10_000 * .09)
~~~
Everybody looks at the price per hour. The bill has two more lines. Storing: small amounts each month, but for ever, and old copies pile up. Carrying out: bringing data into the cloud is mostly free, taking it out costs, in the example 0.09 dollars per GB. 10 TB are 900 dollars. If a website shows large videos, this line can be the largest. So send only results and not raw data, pack files, and let a delivery network near the people do the carrying. Prices change, so look at the current list. After the first month read the bill line by line. There is nearly always a surprise in it.
% Parking house: driving in is free, driving out costs.
! Looking only at the price per hour.
? How do I carry less out? || Calculate where the data lie, only send results, pack them.
@ Which direction usually costs? | Out of the cloud | Into it | Neither | Both the same || In is free.
@ Your page sends 2 TB of pictures a month at 0.09 per GB. How much is it? | 180 dollars | 18 | 1,800 | 0.18 || 2,000 times 0.09.
=== kx-spot | Leftover computers at a third of the price | 3 | spot instances, preemption, checkpointing
> Cheap because they can be taken away at two minutes' notice. Fine if you save the state often.
& flow: train > save every 10 min > taken away > start again from the saved place
~~~
normal, spot = 3.0, 1.0
h = 20
lost = 3 * 10 / 60 / 2
print("normal", normal * h, " spot", round(spot * (h + lost), 1))
~~~
The cloud has machines that nobody uses at the moment, and it gives them away for a third of the price. The catch: if somebody pays the full price, you get two minutes' notice and are out. For a website that is bad, for a training it is fine, if you save every ten minutes. In the example 20 hours cost 60 dollars normally and about 20 this way, although some work is done twice. Save the weights, the state of the optimiser, the number of the step and the random state. And try the restart on purpose: kill the program yourself and see if it goes on at the right place. Otherwise you find out at night.
% Standby tickets: cheap, if you are flexible.
! Running the shop's website only on them.
? What does one save? || Weights, state of the optimiser, step number, starting point of chance.
@ Taken away at step 9,000, saved at 8,800. What is lost? | 200 steps | Everything | 9,000 steps | Nothing || From the last save on.
@ You save only the weights. What goes wrong after a restart? | The optimiser starts from zero, and the loss jumps | Nothing | The data are gone | It gets cheaper || Adam has lost its memory of past slopes.
=== kx-reserve | Promising to stay: discounts | 3 | reserved, savings plans, commitment
> Promise one or three years and pay 30 to 60 percent less. Only for what surely runs always.
& stack: peaks: by the hour | normal days: some reserved | always: reserved
Some machines run always. For these you can promise one or three years and pay 30 to 60 percent less. But a promise is a promise: you pay even if you do not use them. So look at the lowest use of the last months. If it swings between 10 and 30 machines, 10 are always needed, so reserve about 10 and rent the rest by the hour. With 40 percent off it pays if the machine runs more than 60 percent of the time. Do not reserve what will be rebuilt in half a year. Many clouds have flexible promises: a sum per hour instead of a certain type. They save a bit less and forgive more.
% A monthly ticket: worth it from 15 trips on.
! Reserving for three years what will be rebuilt in six months.
? How much? || Look at the lowest use of the last three months. That is the safe floor.
@ Use swings between 10 and 30 machines. How many do you reserve? | About 10 | 30 | 20 | 0 || 10 are always needed.
@ 60 percent off. From which use is reserving worth it? | From 40 percent of the time | From 60 percent | Always | Never || You pay 40 percent of the price, all the time.
=== kx-iampolicy | Reading a rights rule: who, what, where | 3 | IAM policy, least privilege
> Each rule has: allow or forbid, which action, on which thing. A star means everything. Look for stars.
& grid: line ; example | effect ; Allow | action ; s3:GetObject | on ; only the folder reports
~~~
P = [
    {"Effect": "Allow", "Action": "s3:GetObject", "Resource": "reports/*"},
    {"Effect": "Allow", "Action": "*", "Resource": "*"},
]
print(
    "dangerous:",
    [i for i, r in enumerate(P) if r["Action"] == "*" or r["Resource"] == "*"],
)
~~~
A rule has three parts: allow or forbid, which action, on which thing. "Allow, read, the folder reports" is a good one. "Allow, everything, on everything" gives a small program the key to the whole house. If it is hacked, the thief has that key as well. So search for stars. If something does not work, people like to give admin rights "for the moment", and the moment lasts for years. Instead read the error, because it names the missing action, and add exactly this one. What is not allowed is forbidden by itself. If two rules disagree, forbid wins. Tools of the cloud can show you which rights were not used for 90 days.
% A key that opens one door, not the master key.
! "Give it admin, then it works." It stays that way for years.
? What if two rules disagree? || Forbid wins.
@ A program only reads reports. Which right? | Read, only that folder | Everything | Read everything | Write || As little as possible.
@ The error says "not allowed: s3:PutObject". What do you add? | This one action on this one folder | Admin rights | A star | A new account || The message already names what is missing.
=== kx-roles | Roles instead of keys | 3 | IAM roles, temporary credentials
> A machine takes on a role and gets a pass for one hour. So there is no key that can be lost.
& flow: machine > takes on the role > pass for 1 h > reads > pass runs out
A key is like a house key: whoever finds it can use it until you change the lock. A role is like a visitor's pass: the machine shows who it is, gets a pass for one hour, and a new one after that. There is no file that could end up on GitHub or in a mail. If a pass is stolen, it is worthless after an hour. In the program you change nothing. The library fetches the pass by itself when it finds no key. From outside it works too: GitHub Actions can show a signed note, "I am this repository", and get a short pass for it. So search your projects for long-lasting keys and replace them one by one.
% A visitor's badge that is invalid in the evening.
! Long-lasting keys in files, notebooks and images.
? And from outside, from GitHub? || There, too: it shows who it is and gets a short pass (OIDC).
@ What is better about a role? | Nothing lasting can be stolen | It is quicker | It is prettier | It has more rights || The pass runs out.
@ A program on a cloud machine has a key in a file. What is better? | A role for the machine | A longer key | Two keys | The key in the code || Then there is nothing left to steal.
=== kx-vpcidea | A fence around your machines | 3 | VPC, subnets, private endpoints
> Public part: only the front door. Private part: database, models, data. Nothing there can be called from outside.
& nest: your network > public: front door | private: app, database
Draw a fence. Outside is the whole internet, inside are your machines. Only one thing stands at the fence: the front door, a balancer that takes web requests. Behind it, in the private part, are the app, the database and the model. They have no public address, so nobody can even knock. A database with a public address "only for testing" is found by robots within hours, and they try passwords day and night. If you must get in yourself, use a guarded side entrance with your own login, where each visit is written down. And if the machines inside need updates from outside, they go out through a one-way door.
% A shop: customers in the front, stock in the back.
! A database with a public address "only for testing".
? How do I get in? || Through a guarded side entrance, with your own login, and written down.
@ Where does the database belong? | In the private part | At the front door | Both | On a laptop || Nobody outside needs it.
@ How do you reach the database for a repair? | Through a guarded entrance with your own login | Make it public for a moment | By mail | Not at all || The moment is enough for the robots.
=== kx-storageclass | Warm, cool, frozen: where do files sleep? | 3 | storage tiers, lifecycle
> Often read: dear to keep, cheap to fetch. Never read: cheap to keep, dear and slow to fetch. Let a rule move them.
& bars: warm 23 | cool 12 | frozen 1
~~~
tb = 50_000
for n, p in (("warm", 0.023), ("cool", 0.0125), ("deep frozen", 0.001)):
    print(n, round(tb * p), "a month for 50 TB")
~~~
50 TB in the warm drawer cost 1,150 a month, in the cool one 625, and deep frozen 50. Why not freeze everything? Because fetching costs money and time there. From the freezer it can take hours, and often there is a shortest time you must pay for. So ask how often something is read. Photos of the running month: warm. Last year's reports: cool. Logs that the law wants for seven years: frozen. Write a rule once, "after 30 days cool, after 180 frozen, after 7 years delete", and it moves by itself. Do not forget the last part. Nobody deletes by hand.
% Fridge, cellar, bank vault.
! Freezing something that is read weekly.
? What does the rule look like? || After 30 days cool, after 180 frozen, after 7 years delete.
@ Old logs, kept by law, never read. Where? | Frozen | Warm | On a laptop | Three times warm || Cheapest to keep.
@ Something is in the freezer, and you need it in five minutes. What now? | It may take hours | It is there at once | It is deleted | It is free || Deep frozen files must be thawed first.
=== kx-parquetlake | Files that can be asked: a data lake | 3 | data lake, Athena, external tables, partitions
> Cheap files in folders by day, and a machine that asks them with SQL. You pay for what it reads.
& flow: files by day > SQL > reads only the right folder and columns > answer
~~~
gb = 2000
print(
    "all:",
    gb / 1000 * 5,
    "dollars;  one day of 100, 3 of 30 columns:",
    round(gb / 100 * 3 / 30 / 1000 * 5, 3),
)
~~~
You put the files of each day into a folder, day=2026-12-24, and a service lets you ask them with SQL. No server runs in between. You pay for what is read: at 5 dollars per TB, 2 TB cost 10 dollars per question. If you ask for one of 100 days and 3 of 30 columns, it is one cent. So three habits: Parquet instead of CSV, folders by day, and never SELECT *. Files should have about 100 MB to 1 GB. A million tiny ones are slow. A lake quickly becomes a swamp in which nobody finds anything. So keep a list: what is in there, who looks after it, how old it is. Iceberg and Delta add safe changes to such files.
% A library with shelves by year. You do not carry all of it to the table.
! SELECT * without a day. Two dollars, or two hundred.
? Lake or warehouse? || Lake: raw, cheap, everything. Warehouse: tidy, quick, dear. Many use both.
@ How do you pay less per question? | Name columns and days | Ask at night | Shorter SQL | Capital letters || Less is read.
@ 1 TB as CSV or 150 GB as Parquet with the same content. Which one is cheaper to ask? | Parquet, less is read | CSV | Both the same | It depends on the day of the week || And only the needed columns are touched.
=== kx-functions | Code without a server: functions | 3 | AWS Lambda, Cloud Functions, limits
> A file arrives, a function runs for two seconds, then it is gone. You pay for the two seconds.
& flow: file arrives > function runs > result saved > nothing runs any more
~~~
def handler(event, context=None):
    return {"ok": True, "file": event["key"].lower()}

print(
    handler({"key": "Photo.JPG"}),
    " price of 100,000 runs of 0.5 s at 1 GB:",
    round(100_000 * 0.5 * 0.0000166667, 2),
)
~~~
A photo is uploaded. That sets off a function: it makes a small version, saves it, and is gone after two seconds. 100,000 such runs cost less than a dollar in the example, and when nobody uploads anything, it costs nothing. There are limits. After 15 minutes (in AWS) it is cut off, memory is limited, and large models do not fit. After a pause the first run is slow, because it must wake up. An event can also arrive twice, so a double run must do no harm. For work of hours take a job in a container. For a steady stream of requests a normal service is cheaper.
% A light with a motion detector.
! Long work: after 15 minutes it is cut off. Large models: they do not fit in.
? What is odd about it? || The first call after a pause is slow, it must wake up.
@ Work of 3 hours. Function? | No, a job | Yes | Yes, 12 in a row | Only at night || The limit is 15 minutes.
@ The same event arrives twice. What must your function do? | Do no harm the second time | Stop for ever | Save it twice | Send two mails || For example by checking if the small photo is already there.
=== kx-containersvc | A box in the cloud without managing machines | 3 | Cloud Run, Fargate, containers
> Give it your container. It starts as many as are needed, down to none, up to a hundred.
& flow: container > upload > 0 to 100 copies by demand > one address
You have a container that answers questions on your laptop. You hand it to a service such as Cloud Run or Fargate and say: 80 questions at once per copy, at most 20 copies. If nobody comes, there are none, and you pay nothing. If 800 come at once, ten copies start. You never see a machine. The one rule: a copy must not remember anything. If a user uploads a file and it lies on the disk of copy 3, the next request may land in copy 5, and copy 3 may be gone in a minute. So put files into storage and state into a database. If waking up takes too long, keep one copy always awake.
% A food truck: more trucks at noon, none at night.
! Keeping state in the box. The next question lands in another copy.
? Where does the state go? || Into a database or a store, never on the disk in the box.
@ Why did the uploaded file vanish? | It lay in a copy that has gone | Virus | Too large | Wrong name || Boxes come and go.
@ 1,200 questions at once, 80 per copy. How many copies? | 15 | 80 | 1 | 12 || 1,200 divided by 80.
=== kx-k8swhen | Do I need Kubernetes? | 3 | Kubernetes, complexity, when to use
> For three services: no. For fifty services, own graphics cards and a team that looks after it: perhaps.
& tree: How many services? > a few: container service ; How many services? > many, own team: Kubernetes
Kubernetes keeps many containers running on many machines. If one breaks, it starts a new one. It brings in a new version step by step and shares out memory and cards. For that you must learn a great deal: pods, services, rights, networks, updates every few months. For one app and one model, a simple container service does the same with ten settings. A good question is: how many people look after it full time? If the answer is none, leave it. With fifty services, own graphics cards or strict rules it pays off. For your CV it is still worth trying out once on your own computer, with kind or minikube, on a free weekend.
% A conductor for a trio?
! Choosing it because large firms use it. They have 40 people for it.
? What does it do well? || Restarts broken things, shares machines, brings new versions step by step.
@ Two people, one app, one model. What fits? | A simple container service | Own Kubernetes | Three clouds | A mainframe || Less to look after.
@ Which sign speaks for Kubernetes? | Many services and a team that looks after it | One small app | It is famous | A free weekend || Without people for it, it becomes a burden.
=== kx-warehousepick | Which warehouse? The differences that count | 3 | BigQuery, Snowflake, Redshift, comparison
> All can do large SQL. What differs is how you pay: by data read, by minutes, or by a machine that is always on.
& grid: pays by ; good if | data read ; few, well-aimed questions | minutes ; bursts, many teams | machine ; steady work
Snowflake, BigQuery, Redshift, Databricks: all of them answer large SQL questions quickly. The difference is how you pay. By data read: a few large questions a day are cheap, a careless SELECT * is dear. By minutes: good for bursts, and each team can have its own engine. A machine that is always on: good for steady work around the clock. Then look at where your data already are, because moving them costs money and time. And what your colleagues know. Do not trust comparisons from two years ago, because they copy each other's strengths. Take your ten most important questions and your own data, test for a week, and compare time and bill.
% Taxi meter, hourly rental, own car.
! Choosing by a comparison from two years ago. They copy from each other.
? What do I test? || My ten most important queries, with my data, for a week.
@ Few large questions a day. What is mostly cheap? | Paying by data read | A machine always on | All three | Paper || Nothing runs in between.
@ Your data and your team already live in one cloud. What does that mean for the choice? | Its own warehouse has a head start | Nothing | Take another one | Wait two years || Moving and learning anew must first be worth it.
=== kx-streamcloud | A conveyor belt in the cloud | 3 | Kinesis, Pub/Sub, Kafka managed
> Senders put messages on, readers take them at their own speed. The belt keeps them for some days.
& flow: 1,000 tills > belt, keeps 7 days > alarm ; belt > warehouse
~~~
per_s, kb = 5000, 2
shard_mb = 1
print(
    "MB per second:",
    per_s * kb / 1000,
    "-> parts needed:",
    -(-per_s * kb // (shard_mb * 1000)),
)
~~~
5,000 messages of 2 kB come in each second, 10 MB. One part of the belt takes 1 MB per second, so you need ten parts. The belt keeps everything for a while, for example 7 days. If the reader for the warehouse is ill, it goes on where it stopped, and the alarm reader next to it does not notice anything. If the belt keeps 24 hours and the reader was away for 30, six hours are lost. So keep longer than the longest weekend. Within one part the order is kept, between parts it is not. Messages of one customer should therefore always go to the same part. And ask first: would once a day be enough? Then a file is simpler.
% A sushi belt.
! Building it although once a day would do.
? What if a reader is ill for a day? || It goes on where it stopped, as long as the belt remembers.
@ The belt keeps 24 hours, your reader was down for 30. What happens? | 6 hours are lost | Nothing | All is lost | The belt waits || Too old falls off.
@ Messages of a customer must stay in order. What do you do? | Send them to the same part by customer number | Mix them | Send them twice | Use one part per message || Order holds only inside a part.
=== kx-triggerflow | Step after step, with a plan for mishaps | 3 | Step Functions, Workflows, managed Airflow
> Draw the steps, say what to do on failure and how long to wait. The service remembers where you are.
& flow: load > check > train > good enough? > publish ; good enough? > no: tell Mia
A script does 14 things one after the other. At step 12 the network fails, and in the morning you start at step 1 again. A workflow service knows the steps, saves what is done, and goes on at 12. For each step you say how long it may take, how often to try again, and whom to tell. "Good enough?" is a step as well: if the new model is worse, it is not published, and Mia gets a message. Every step must be allowed to run twice, because a repeat is normal. So overwrite instead of adding. Known services are Step Functions, Airflow and Prefect. For three steps a simple script is still fine.
% A treasure hunt with notes at each station.
! One script with 14 steps. If step 12 breaks, you begin at 1.
? What belongs at every step? || Longest time, number of tries, and whom to tell.
@ Step 12 of 14 failed. What do you want? | Go on at 12 | Begin again | Delete | Do 13 and 14 || The work so far is saved.
@ What does each step need, besides its code? | A time limit, tries, and somebody to tell | A colour | Its own machine | A long name || Then a failure at night is handled or at least noticed.
=== kx-secretsvc | Where do passwords sleep in the cloud? | 3 | Secrets Manager, Key Vault, KMS
> In a safe that asks who you are and writes down each opening. The program fetches the password when it starts.
& flow: program with a role > safe > password, only in memory > database
The program needs the password of the database. Not in the code, not in a file on the disk. It asks a safe. The safe looks who is asking: is it the role of this program? Then it hands the password over and writes down when. The program keeps it in memory only. If the password is changed every month, the safe gives out the new one, and nobody has to touch the program. Only one role may read this one secret, so a hacked neighbour gets nothing. Be careful with environment variables: many programs print them all when they crash, and then the password stands in the log. For small projects the safe costs less than a dollar a month.
% A hotel safe with a list of who opened it.
! Environment variables that are printed in the log at a crash.
? What does KMS do? || It holds the keys for encrypting. The key itself never leaves the house.
@ Who should be able to read the database password? | Only the program that needs it | All developers | Everybody in the firm | Nobody || One role, one secret.
@ The password was changed, and the program still uses the old one. What should it do? | Ask the safe again after an error | Give up | Have it in the code | Wait for a year || So a change needs no new release.
=== kx-monitorcloud | Logs, numbers, traces in the cloud | 3 | CloudWatch, observability
> Everything writes to one place. Set limits for how long it is kept: logs for ever are dear.
& bars: machines 300 | logs nobody reads 210 | database 180
Your program runs on five machines, and it breaks. Without one place for all logs you look at five windows. So they all write to the service of the cloud. Then the bill comes: machines 300, logs 210. One program writes every step at level "debug", and everything is kept for ever. Three settings repair it: level "info" in daily use, 30 days of keeping, and one line per request instead of ten. On the first day set up three things: an alarm on errors, one on money, and the time for keeping. Traces show the way of a single request. Keep all with errors, and one in a hundred of the others.
% A diary, not a tape recorder that runs day and night.
! Everything at level "debug" in real operation.
? What do I set up on day one? || Alarm on errors, alarm on money, logs for 30 days.
@ The log bill is larger than the machine. First step? | Write less, keep shorter | Buy a larger machine | Ignore it | Print them || Look which program talks so much.
@ 20 GB of logs a day at 0.50 per GB. How much is it per month? | 300 dollars | 10 | 30 | 600 || 20 times 0.5 times 30.
=== kx-budgetguard | A brake for the bill | 3 | budgets, quotas, auto shutdown
> An alarm tells you, a limit stops it. Machines for trying out switch off by themselves at 8 in the evening.
& flow: 50 percent: mail > 80 percent: call > 100 percent: no new machines
You set a budget of 100 dollars and feel safe. But in most clouds a budget only sends a mail. The machine goes on running, and on Monday the bill is 240. So build the brake yourself. Machines for trying out are switched off at 8 in the evening by a clock. Each trial gets an end date as a label, and a small program stops what is over it. Notebooks stop after 60 minutes of silence. A limit on the number of large cards prevents the worst. For your first own account, set the alarm at 10 dollars, and let it go to your phone and not to a mail you never read.
% Pocket money for a school trip.
! Believing that the budget stops anything. In most clouds it only sends a mail.
? What helps most? || Switch off by the clock, and a fixed end date for each trial.
@ What does a budget alarm do by itself? | It only informs | It switches off everything | It pays | It deletes data || Stopping must be built.
@ What stops a forgotten card on the weekend? | A clock that switches it off | The budget mail | The provider | Good intentions || Only something that really acts.
=== kx-notebookcloud | Notebooks that run in the cloud | 3 | managed notebooks, SageMaker Studio, Colab, Vertex
> Comfortable, and running on when you close the window. Set "off after 60 minutes of silence" at once.
& vs: Closing the lid ; it runs on and costs | Off after 60 minutes ; it stops by itself
You rent a notebook with a card for 1.50 an hour, work until Friday at 6 and close the browser. The machine does not notice. Until Monday at 9 it runs for 63 hours: 94.50 dollars for nothing. So set "off after 60 minutes of silence" as the very first thing. The second trap is the disk: with some services it vanishes when the notebook is deleted. So data go into storage and code into Git, every evening. Then a third thing: a training that takes hours does not belong into a notebook, because one lost connection can end it. Start it as a job, and look at the results in the notebook.
% A taxi waiting before the door with the meter on.
! Making the work of a year only there, without Git.
? Where do the data go? || Into storage, not on the disk of the notebook. It can vanish with it.
@ You close the browser. What does the machine do? | It goes on running | It stops | It deletes itself | It saves and stops || Closed is not off.
@ Where does your code belong in the evening? | Into Git | On the notebook's disk | Into the browser | On paper || The disk can disappear with the machine.
=== kx-gpuchoose | Which card for which work? | 3 | GPU instance types, memory, choosing
> First the memory: does the model fit? Then the speed. Small and many is often cheaper than large and one.
& bars: 16 GB card 0.5 | 24 GB card 1.0 | 80 GB card 2.5
~~~
need = lambda billion, byte: billion * byte * 1.2
for b in (7, 13, 70):
    print(b, "billion:", [round(need(b, x)) for x in (2, 0.5)], "GB at 16 and 4 bits")
~~~
A card has two numbers that matter: how much fits in, and how quick it is. First the fitting. 7 billion weights with 2 bytes each are 14 GB, and with some room for the calculation 17. So a card with 16 GB is just too small, and one with 24 is fine. With 4 bits it is only 4 GB. For training you need three to four times as much, because slopes and the memory of Adam lie there too. Long talks need extra room. Then compare prices per result and not per hour: a card that costs twice as much and is three times as quick is the cheaper one. Try both for ten minutes.
% A van for a piano, a bicycle for a letter.
! An 80 GB card for a model of 300 MB.
? For training? || Three to four times more memory, because gradients and the optimiser lie there too.
@ 8 billion weights at 16 bits. How much roughly? | About 19 GB | 8 | 2 | 80 || 8 x 2 x 1.2.
@ Card A: 1 dollar an hour, 6 hours. Card B: 2.50 an hour, 2 hours. Which is cheaper? | B | A | Both the same | It cannot be known || 5 dollars against 6.
=== kx-quota | "Not available": limits and shortage | 3 | quotas, capacity, planning
> New accounts may use 0 large cards. Ask early, look into other regions, have a plan B.
& flow: day 1: ask for the limit > days later: yes > still full? > other region or other card
Two weeks before the deadline you want to start a large card, and the cloud says no. There are two kinds of no. "Quota exceeded" means you may not: new accounts often have a limit of 0 for large cards. You ask for more in a form, and it takes hours or days. "Insufficient capacity" means there is none free at the moment. Then try another region, another card, or another hour. So ask for the limit on day one, for the region you really use. And have a plan B: two smaller cards, a smaller model, or another provider. Test it for ten minutes before you need it.
% A table in a good restaurant.
! Finding out on the evening before the training.
? What is the difference? || Limit: you may not. Shortage: there is none. Both say "no" in similar words.
@ First thing to do for a training in two weeks? | Ask for the limit now | Wait | Buy a card | Delete data || It takes days.
@ The message says "insufficient capacity". Does asking for a higher limit help? | No, there is simply none free now | Yes, at once | Yes, after a year | Only on Sundays || Try another region or another card.
=== kx-endpointscale | A model address that breathes | 3 | autoscaling endpoints, SageMaker, Vertex
> At least one awake, at most ten. A new one when each has more than 5 questions at once. And slowly back.
& plot: hour; copies | copies: 0,1 8,2 12,6 14,6 18,2 24,1
~~~
from math import ceil

copies = lambda waiting: min(10, max(1, ceil(waiting / 5)))
print([copies(w) for w in (0, 4, 23, 90)])
~~~
At night nobody asks, at noon 40 people at once. With 5 questions per copy you need 8 copies at noon and one at night. The rule: divide the waiting questions by 5, round up, at least 1, at most 10. The upper limit protects your money, the lower one the first visitor. The difficulty is time: a new copy must load a model of many GB, which takes four minutes. So look at the queue and not at the processor, begin earlier, and keep one in reserve. Going down happens slowly, for example after ten quiet minutes. Otherwise copies come and go all the time, and nobody gets an answer.
% Tills in a supermarket.
! Growing takes four minutes, because the model is large. The queue is quicker.
? What helps? || Begin earlier, one in reserve, smaller model files.
@ 23 questions at once, 5 per copy. How many? | 5 | 4 | 23 | 1 || Round up.
@ 47 questions wait, 5 per copy, at most 10. How many copies? | 10 | 9 | 47 | 5 || 47 / 5 is 9.4, rounded up 10.
=== kx-batchinfer | A million answers overnight | 3 | batch transform, batch API
> Nobody waits, so take the cheap way: everything in one file, start at 2, machines off at 4. Many model services give half the price.
& bars: live 100 | batch 50
You want to sort a million mails. Nobody waits for the answers, so do not send a million single calls. Put everything into one file, hand it over, and fetch the result in the morning. Many services take half the price for this, because they use quiet hours. Give each row a number, since the answers can come back in another order. Some rows will fail. Collect their numbers and send only these again. Before the large run, try 100 rows and look at them. A mistake in the prompt costs a cent there and 200 dollars later. For your own model it is the same: a full card at night is much cheaper than a waiting one all day.
% Laundry at night.
! Sending a million single questions to the live address.
? What belongs in each row? || A number, so that you can match the answers. The order can change.
@ Why a number per row? | Answers can come back in another order | For the look | For the price | For the law || So you find what belongs together.
@ What do you do before sending a million rows? | Try 100 and read the answers | Hope | Send them twice | Delete the numbers || A bad prompt is found for a cent.
=== kx-terraformcloud | The same cloud twice: test and real | 3 | environments, infrastructure as code
> One description, two sets of values: small for testing, large for real. In separate accounts.
& flow: one description + values "test" > small ; one description + values "real" > large
One description, two sets of values. For testing: one small machine, a little database. For real: four large ones. Since both come from the same text, what works in the test also works in real life. They live in two accounts. If somebody deletes everything in the test account, no customer notices. Changes run first through the test. The state, a file in which the tool notes what it has built, belongs in a shared store with a lock, so that two people do not build at the same time. Before each change read the plan. If something can only exist once, such as the main address, take care of it by hand once and write it down.
% A model railway and the real one, from the same plan.
! Test and real in the same account. One day somebody deletes the wrong one.
? Why accounts? || A wall for rights, money and mistakes.
@ What differs between test and real? | Only the values | The whole description | The language | The logo || Same plan, other sizes.
@ Why does the state file need a lock? | Two people could change things at the same time | It is secret | It is large | It is old || Then the notes would no longer fit reality.
=== kx-lockin | How hard is it to leave? | 3 | vendor lock-in, portability
> Files in open formats, code in containers, SQL: these come along. Special services do not. Decide knowingly.
& grid: thing ; comes along | Parquet files ; yes | container ; yes | special workflow service ; no
You have built on one cloud for three years. How hard would it be to leave? Parquet files, containers and SQL come along, because everybody understands them. A special workflow service stays behind, and its 40 steps must be built anew. That is no reason to avoid it. If it saves you a day each week, you win 150 days in three years, and moving would perhaps cost 30. So write down for each special service: what would the exit cost, and how likely is it? Keep your data in open formats, because data are the hardest to move. And put a thin layer of your own code around special services, so that only this layer has to change.
% Renting furnished: comfortable, but nothing of it is yours.
! Avoiding everything special and building it yourself for years.
? How do I decide? || What would moving cost, and how likely is it? Often the comfort is worth it.
@ What travels most easily? | Parquet files | A special service | Rights | Dashboards || Every tool can read them.
@ What should be in an open format before everything else? | The data | The logo | The alarms | The invoices || Code can be rewritten, data are what you cannot replace.
=== kx-multicloud | One, two or three clouds? | 3 | multi-cloud, trade-offs
> Two clouds mean twice the knowledge, two sets of rights, and dear ways between them. Do it only for a clear reason.
& vs: Good reason ; a customer or a law demands it | Bad reason ; "to be independent"
"We take two clouds, then we are independent." In practice every team must learn two sets of rights, two networks and two bills. Mistakes in rights become more likely, and every GB between the two costs money: 5 TB a day are about 450 dollars. Few firms really move from one to the other when something fails. Good reasons exist: a customer or a law demands it, a firm was bought, or one special service exists only there. Then split by job and not in the middle of an application: the warehouse here, the office programs there. If you want to be safe against a failure, a second region in the same cloud is much simpler.
% Two kitchens in one house.
! Splitting one application across two.
? When is it fine? || Different jobs in different places: warehouse here, office there.
@ What gets more expensive for sure? | Knowledge and transport between them | Electricity | Nothing | The logo || Everything is learned twice.
@ You want protection if a region fails. What is the simplest way? | A second region of the same cloud | A second cloud | A longer contract | Nothing || Same tools, same rights, other place.
=== kx-backupcloud | Deleted, and yet still there | 3 | versioning, object lock, recovery
> Switch on versions: old states stay. And a lock, so that nobody, not even the administrator, can delete for 30 days.
& flow: file > overwritten > old version still there > bring back
Somebody overwrites a table with rubbish at 14:00. With versions switched on, the state of 13:59 is still there, and you bring it back. This also helps after a deletion, which only puts a marker on the file. Versions cost storage, so say that old ones go after 30 days. Against blackmailers it is not enough. They steal an administrator's password, delete the backups first and then lock your data. So put a lock on the backup: nobody can delete it for 30 days, not even the administrator. And keep one copy in another account. Then test it: bring back one file, and once a quarter the whole thing. Write down how long it took.
% Pencil and eraser, or ink.
! Versions without an end: after a year you pay for 400 copies.
? Against what does the lock help? || Against blackmailers who also delete the backups.
@ Somebody overwrites the table with rubbish. What helps? | The older version | A larger machine | A new password | Nothing || It is still there.
@ The administrator's password was stolen. Why is the locked backup still there? | Nobody can delete it during the 30 days | It is hidden | It is too large | It is on paper || The lock holds even for administrators.
=== kx-certplan | Certificates: is it worth it, and how? | 3 | certification strategy, study plan
> Basics first, one cloud, then one for your job. 6 weeks, 5 hours each, half of it with your hands in the console.
& flow: basics 2 weeks > build something 2 weeks > practice exams 2 weeks > go
A certificate shows that you know the words and the services. It helps a CV through the first filter, above all if you have no work experience yet. Six weeks are enough for the first one: two weeks of basics, two in which you build something small, two with practice exams. When you answer a practice question wrongly, find out why the right one is right. Learning questions by heart is noticed in the first talk. Half of the time your hands should be in the console. Which cloud? The one that is named most in the adverts you like. And the small project you built belongs on GitHub with a picture and its cost.
% Driving licence: theory and hours on the road.
! Learning questions by heart. In the first talk it shows.
? What counts more? || A small project one can open. The certificate opens the door, the project keeps it open.
@ What helps most in the exam? | Having built it once | Reading only | Flash cards only | Luck || Then you know why.
@ You got a practice question wrong. What do you do? | Find out why the right answer is right | Learn the letter by heart | Skip it | Buy another book || The next question will be worded differently.
=== kx-examtrap | How such exam questions think | 3 | exam technique, keywords
> Look for the word: "cheapest", "least effort", "quickest", "real time". It decides between two right answers.
& grid: word ; think of | least effort ; managed | cheapest ; batch, spot, frozen | real time ; stream, live address
In such questions two answers would work. One word decides. "With the least operational effort" means: the managed service, not the clever thing you build yourself. "Cheapest" and "may be interrupted" mean spot. "Rarely read, kept for seven years" means the freezer. "Real time" means a stream and not a nightly job. So read the last sentence first and mark the word. Then cross out two answers that cannot be true, for example because they do not exist in this form. Of the other two take the one that fits the word. Do not take what you would build in your own project. The exam asks for the way the provider recommends.
% A riddle in which one word turns everything.
! Taking the technically nicest solution.
? And if I do not know? || Cross out two impossible ones, take the managed one of the rest.
@ "With the LEAST operational effort" - what is it mostly? | A managed service | Own machines | Kubernetes | A script by hand || Somebody else looks after it.
@ "Real time" and "least effort" stand in one question. What do you look for? | A managed streaming service | A nightly job | An own cluster | A spreadsheet || Both words together lead there.
=== kx-dataworkbench | From raw to gold: three rooms | 3 | medallion architecture, bronze silver gold
> Bronze: as it came. Silver: clean and joined. Gold: ready for people. Each room can be built anew from the one before.
& flow: bronze: raw > silver: clean > gold: for reports
Three rooms. Bronze holds everything as it came, also the mistakes. Silver is clean: doubles out, dates as dates, names joined. Gold holds small tables for people: sales per shop and month. If you find in a year that dollars and euros were mixed up, you repair the step from bronze to silver and calculate silver and gold anew. If you had thrown the raw data away, it would be too late. If you repair in gold by hand, it is overwritten the next night. Who may go where? Analysts read gold and silver, only a few read bronze, because names and addresses still stand there. The names are free. Others say raw, clean and mart.
% Delivery entrance, kitchen, dining room.
! Repairing in gold. Next night it is overwritten.
? Why keep raw? || Because in a year you will find a mistake in the cleaning.
@ Where do you repair a wrong currency? | From bronze to silver | In the report | In gold | In the source by hand || Then everything after it is right.
@ A number in gold is wrong. Where do you repair it? | In the step that made the mistake | In gold by hand | In the report | In the mail || Then it is right tomorrow as well.
=== kx-sparkshuffle | Why is Spark slow? The great exchange | 3 | shuffle, partitions, Spark
> Filtering is easy: each for himself. Grouping means that all must swap rows over the network. That costs.
& flow: each filters alone > everybody swaps > each adds up his part
~~~
rows = [("Rome", 5), ("Oslo", 3), ("Rome", 2), ("Lima", 9)]
parts = {}
for k, v in rows:
    parts.setdefault(ord(k[0]) % 2, []).append((k, v))
print(parts)
~~~
200 workers each have a piece of the table. "Price above 10" or "price times 2" each does alone, without talking to anybody. "Sum per city" is different: the rows of Rome lie on all 200 machines and must come together. So all send rows through the network and write them to disk in between. That is the shuffle, and it is mostly the slowest part. Filter before you group, and take only the columns you need, then there is less to send. If you join a large table with a small one of 10 MB, give every worker a copy of the small one (broadcast). Then nothing has to move. In the plan the word "Exchange" shows you where it happens.
% Sorting letters in an office: first each his pile, then swapping across the tables.
! Grouping first and filtering afterwards.
? How do I save it? || Filter early, few columns, join with small tables by giving everybody a copy.
@ What causes an exchange? | Grouping by city | Filtering | A new column | Reading || Equal cities must come together.
@ A table with 2 billion rows is joined to a list of 200 countries. What is quick? | Every worker gets a copy of the list | All rows move by country | Sort both | Start twice || The large table stays where it is.
=== kx-skew | One works, 199 wait: skew | 3 | data skew, salting, hot key
> One key has half of all rows. One worker gets them all. Give this key a random ending and add up twice.
& bars: worker 1 98 | worker 2 3 | worker 3 2 | worker 4 3
~~~
import random

random.seed(1)
from collections import Counter

rows = ["unknown"] * 900 + ["a"] * 50 + ["b"] * 50
print(
    max(Counter(rows).values()),
    "->",
    max(Counter(f"{k}#{random.randrange(8)}" for k in rows).values()),
)
~~~
199 workers are done after a minute, one works for an hour. Its key is "unknown", and it has 900 of 1,000 rows. More machines do not help, because one key goes to one worker. So you give the key a random ending, unknown#0 to unknown#7, and eight workers share it: the largest pile falls from 900 to 133. Then you add the eight partial sums together. This is called salting. For a mean carry sum and count along, otherwise it gets wrong. Often it is even simpler: do you need the rows "unknown" at all? Filter them out first. Newer Spark versions notice skewed joins and split them by themselves, but not everything.
% One supermarket till with all the full trolleys.
! Buying more machines. The one is still alone.
? Who is it mostly? || Empty values, "unknown", or the largest customer.
@ 200 workers, one runs for an hour. What helps? | Splitting the large key | 400 workers | Waiting | Another colour || Its work must be shared.
@ The large key is NULL and is thrown away after the join. What do you do? | Filter it out before the join | Salt it | Buy machines | Wait || Then nobody has to work on it.
=== kx-smallfiles | A million tiny files | 3 | small files problem, compaction
> Opening takes longer than reading. Join them to files of 100 MB to 1 GB, by a job at night.
& bars: 1,000,000 files of 1 MB 17 | 2,000 files of 500 MB 0.7
~~~
for n, mb in ((1_000_000, 1), (2_000, 500)):
    print(
        n,
        "files:",
        round((n * 0.05 + n * mb / 500) / 60 / 50, 1),
        "min with 50 workers",
    )
~~~
Each file must be found and opened, which takes perhaps 50 ms, before the first row is read. With a million files of 1 MB the opening eats nearly all the time: 17 minutes. The same data in 2,000 files of 500 MB need 0.7. Where do the small ones come from? A sensor that writes one per minute, a stream that saves every ten seconds, or a partition by customer. So let a job at night join the files of the day: 24 times 200 sensors, 4,800 files, become ten. Many tools have a command for it, OPTIMIZE. Files should not be too large either, because then several workers cannot share them well. Some hundred MB is right.
% Carrying rice grain by grain.
! Writing one file per minute and per sensor, for ever.
? What does the tool do for it? || OPTIMIZE, compaction: many know this command.
@ What is a good file size? | Some hundred MB | 1 KB | 1 TB | Does not matter || Few openings, still divisible.
@ You partition by customer, and there are 2 million customers. What do you get? | Millions of tiny files | Quick answers | One large file | Fewer files || Partition by day instead.
=== kx-cdn | Copies near the people | 3 | CDN, edge caching
> Pictures and videos lie in 300 places in the world. The person in Lima fetches them in Lima.
& flow: first visitor: from Frankfurt, 200 ms > copy in Lima > next: 15 ms
Somebody in Lima opens your page in Frankfurt. The picture needs 200 ms for the way. The first time it is fetched and a copy is kept in Lima. The next person there gets it in 15 ms, and Frankfurt has nothing to do. If 90 of 100 requests hit a copy, only 1 GB of 10 comes from you. Only things that are the same for all belong there: pictures, styles, scripts. A page with a name or a bill must not be copied, or Ana sees Ben's. If you change a picture, give it a new name, photo.v7.jpg. Then nobody sees the old one, and you never have to delete copies in 300 places.
% A bakery in each part of the town instead of one factory outlet.
! Personal pages into it. Then Ana sees Ben's bill.
? How do I bring something new out? || A new name per version: photo.v7.jpg. The old one may stay.
@ What belongs in there? | Pictures that are the same for all | My account page | Passwords | Live prices || The same for everybody.
@ You changed the style file, but visitors still see the old one. What helps for ever? | A new file name for each version | Waiting | A larger server | A mail to all || A new name is a new thing for every copy.
=== kx-managedvector | Where do the arrows live? | 3 | vector database in the cloud, pgvector, managed
> Under a million: an extension to the database you have. More, or much traffic: a special service.
& tree: How many? > under a million: pgvector ; How many? > many millions: special service
~~~
n, d = 1_000_000, 768
print(round(n * d * 4 / 1e9, 1), "GB raw for a million arrows")
~~~
You have 100,000 text pieces, each with 768 numbers. That is 0.3 GB and fits into any computer. A plain multiplication finds the nearest ones in a few milliseconds. So a new system is not needed. If you have PostgreSQL anyway, pgvector puts the vectors right beside your other columns, and "only this customer, only since May" is a normal WHERE. From some millions on, or with thousands of questions a second, special services pay off. Before you choose, ask three things: how does filtering work together with the search, how do I delete, and how do I get my data out again? Speed alone is nearly never the problem in a small project.
% A shelf in the study before you rent a warehouse.
! A new system for 5,000 texts. A table and numpy do it.
? What do I need besides near ones? || Filters: only this customer, only since May. Ask about that first.
@ 8,000 text pieces. What do you take? | What is already there | A special service | Ten machines | Nothing works || Very small.
@ 2 million vectors with 1,024 numbers of 4 bytes. How much raw memory? | About 8 GB | 0.8 GB | 80 GB | 2 GB || 2 million times 4,096 bytes.
=== kx-aigateway | One door for all models | 3 | LLM gateway, routing, keys, cost control
> All programs ask one door. It knows the keys, counts the cost, switches over when a service is down.
& flow: apps > door: key, limit, log > model A ; door: key, limit, log > model B if A is down
Eleven teams call language models, each with its own key. Nobody knows what it costs, and when a model is switched off, eleven programs must be changed. With one door in between, all send their question there. The door holds the keys, gives each team a budget, writes down who used how much, and tries model B when A does not answer. If you want to change the model, you change it in one place. It can also keep equal questions and take out names. The price: a few milliseconds, and if the door is closed, everything stands still, so run it twice. Be careful with logs. Counts and times are enough, contents only with a good reason.
% A telephone exchange.
! Eleven teams, eleven keys, no overview.
? What does it cost? || Some milliseconds, and it must itself never fail.
@ What is easy with one door? | Changing the model without touching the apps | Training | Designing | Drawing || One place.
@ Model A has a failure. What does the door do? | It sends the question to model B | It gives up | It sends a mail and waits | It deletes the question || The apps notice nothing.
=== kx-regionlaw | May the data travel? | 3 | data residency, GDPR, transfer
> Some data must stay in the country or the Union. That also holds for backups, logs, and the model you send them to.
& tree: Personal data? > no: anywhere ; Personal data? > yes: which rule, which country?
"The database stands in Frankfurt." Good, but where do the copies go? The nightly backup lies in another region. The logs hold mail addresses and are sent to a tool in the USA. A support tool shows customer data to people in a third country. And the language model you send mails to calculates somewhere else again. All of these are transfers, and for personal data from the EU the rules of the GDPR hold. So draw the way of the data and write a country at each station. Then ask the person for data protection before you build and not after. Many services let you fix the region, but often not for every part. Read the small print about logs and support.
% A passport for data.
! The database in Frankfurt, the support tool in another part of the world.
? Whom do I ask? || The person for data protection, before building. And read where the service calculates.
@ Where are data often forgotten? | In logs and backups | In the database | In the contract | On paper || They travel silently.
@ Which copy is forgotten most often? | Names in logs | The main table | The website | The logo || They travel along quietly with every error message.
=== kx-dr | If the whole region fails | 3 | disaster recovery, RTO, RPO, failover
> Four steps from cheap to dear: backup elsewhere, small copy asleep, small copy awake, two full ones.
& bars: only backup: hours 24 | asleep: hours 4 | awake: hours 0.5 | two full ones 0
What happens if the whole region is gone for a day? Four answers. Only a backup elsewhere: cheap, but you need a day to build everything again. A small sleeping copy: hours. A small copy that is awake: half an hour. Two full ones: no pause, twice the price. Two numbers decide: how long may it stand still, and how many minutes of data may be lost? If an hour costs you 200 dollars, a day costs 4,800, and that happens perhaps once in ten years. Two full systems would be much dearer. For a hospital it is quite different. Whatever you choose: practise it once a year, with a watch. Most plans fail at a password that only lies in the broken region.
% Spare tyre, second car, chauffeur.
! A plan nobody has ever tried.
? How do I choose? || What does an hour of standstill cost? Below it the solution must stay.
@ An hour of standstill costs 200 dollars. What fits? | A backup elsewhere | Two full copies | Nothing at all | Four regions || The rest would be dearer than the harm.
@ Which thing makes most plans fail? | They were never tried | The colour | The price | The language || A plan that nobody has practised is a wish.
=== kx-green | Calculating when the wind blows | 3 | carbon-aware, region choice, efficiency
> The same training makes ten times less CO2 where water and wind give the power, or at noon in the sun.
& bars: coal region 800 | average 400 | sun and wind 60
~~~
kwh = 500
print(
    {k: round(kwh * g / 1000) for k, g in dict(coal=800, mean=400, wind=60).items()},
    "kg CO2",
)
~~~
500 kWh cost the climate 400 kg of CO2 in a coal region, and 30 where wind and water give the power. The calculation is the same, only the plug differs. If the work can wait, the hour counts too: at noon much sun is in the grid. Some tools show the mix hour by hour. But do not carry terabytes to the other end of the world for it. The largest saving is not to calculate at all: stop a training that no longer gets better, take the smaller model, do not try 200 settings when 30 would do. Often this halves the bill as well. To report it honestly, write down the kWh, the region, and what you left out.
% Drying washing outside when the sun shines.
! Moving the calculation and carrying terabytes behind it.
? What brings most? || Not calculating at all: smaller model, stopping early, no needless trials.
@ A training can wait until tomorrow noon. What does one gain? | Often cleaner power | Nothing | A better model | More data || Much sun then.
@ What saves most, if quality stays equal? | Fewer and smaller runs | A new region | A green logo | Calculating at night || What is not calculated needs no power.
=== kx-costtags | Whose money is it? | 3 | cost allocation, tagging, FinOps
> Three labels on every thing: team, project, until when. Without labels it is not allowed to start.
& grid: thing ; team ; project ; until | machine 7 ; search ; ranking ; 1 Feb | bucket 3 ; ? ; ? ; ?
~~~
B = [("search", 410), ("ads", 220), (None, 370)]
print("without a name:", round(370 / sum(v for _, v in B) * 100), "percent")
~~~
The bill says 1,000 dollars, and 370 of them belong to nobody. Is it safe to switch these machines off? Nobody dares. So each thing gets three labels when it is made: team, project, until when. A rule refuses to start anything without them. Then each team sees its own line every month, and that alone makes people tidy up, because nobody likes to be at the top. "Until when" is the best of the three. A program can stop what has run out and ask the team a week before. Adding labels to 2,000 old things later is a job for weeks, so begin on the first day.
% Names in the coats at school.
! Tidying up labels afterwards. Demand them at the start.
? What does one do with it? || Each month each team sees its own line. That alone saves a lot.
@ Which label prevents forgotten machines? | Until when | Colour | Size | City || Then a program may switch them off.
@ Which label lets a program tidy up by itself? | Until when | Team | Project | Colour || It says when a thing is no longer needed.
=== kx-firstproject | Your first cloud project in an afternoon | 3 | starter project, free tier
> File into storage, table out of it, one question in SQL, one chart. Then delete everything.
& flow: money alarm > upload file > table > SQL > chart > delete
Take a file that interests you, for example the bike trips of your city. Set the money alarm first, it takes two minutes. Put the file into storage, make a table from it, ask one question in SQL: "At which hour do most trips start?" Draw one chart. Write a README: a small drawing of the way, the query, the picture, and what it cost, perhaps 0.12 dollars. Then delete everything and look a day later whether the cost is really 0. In one afternoon you have touched storage, rights, a database and a bill. That is more than many people can show. Machine learning can come in the second project.
% A small hut before the house.
! Beginning with machine learning on day one.
? What do I show? || A README with a drawing, the query, a picture, and what it cost: 0.12 dollars.
@ What is the first step? | The alarm on money | The model | The chart | The certificate || It takes two minutes.
@ Why look at the bill again a day after deleting? | Something may still be running | The bill is pretty | It is the law | To pay twice || Disks and addresses are easily forgotten.
=== kx-cli | Typing instead of clicking: the command line | 3 | AWS CLI, gcloud, scripting
> What you click, nobody can repeat. What you type, you can save, share and run again tomorrow.
& vs: Click ; 14 windows, forgotten | Type ; three lines in a file
~~~sh
aws s3 ls s3://my-reports/
aws s3 cp report.csv s3://my-reports/2026/
aws s3 sync ./data s3://my-data --exclude "*.tmp" --dryrun
~~~
In the web page you click through 14 windows. Next month you do not remember which. The same thing in the command line is one line that you can save, send to a friend and run again. The commands are built alike: aws, then the service, then what to do. «aws s3 ls» shows a folder, «cp» copies, «sync» makes two folders equal. «--dryrun» only shows what would happen, so use it before anything with a star or with delete. Ask before large commands: «aws sts get-caller-identity» tells you which account you are in. More than one person has tidied up the wrong one. Later you put such lines into a small script, and then into GitHub Actions.
% A recipe written down instead of "just watch me".
! A delete command with a star, without trying it first. --dryrun only shows what would happen.
? Which account am I in? || aws sts get-caller-identity. Ask before each large command.
@ What does --dryrun do? | Shows what would happen | Runs at night | Deletes faster | Dries the disk || Nothing is really changed.
@ "sync --delete" removes what is missing at the source. What do you do first? | Run it with --dryrun | Run it at once | Run it twice | Close the window || You see the list before anything is gone.
=== kx-sizeright | Half the machine is asleep | 3 | rightsizing, utilisation
> Look at two weeks: processor at 9 percent, memory at 20? Take the next smaller size.
& bars: paid 100 | used 9
~~~
cpu = [8, 11, 7, 9, 38, 10, 9]
print(
    "mean",
    round(sum(cpu) / len(cpu), 1),
    " peak",
    max(cpu),
    "-> half the size is enough:",
    max(cpu) * 2 < 90,
)
~~~
A machine was chosen two years ago "to be safe". The processor is busy 13 percent on average, with a peak of 38. If you take half the size, the same work gives a peak of about 76, and that still fits. So half of the money is saved. Look at two weeks or better a whole month, so that the end of the month is in it. Look at four things: processor, memory, disk and network. If the memory is at 85 percent, you may not halve, however bored the processor is. Then take a type with little processor and much memory. Change one step at a time and watch for a week. And go through all machines every three months, because nobody else does.
% Wearing shoes three sizes too large to be on the safe side.
! Looking only at the mean. The peak must fit.
? How often? || Every three months. Programs change, machines stay by habit.
@ Peak 38 percent, size halved. New peak about? | 76 percent | 19 | 38 | 100 || The same work on half the machine.
@ Processor at 10 percent, memory at 85. What do you choose? | A type with fewer cores and as much memory | Half the size | Twice the size | Nothing at all || Memory is the limit here.
=== kx-schemareg | One place that knows what the columns mean | 3 | data catalog, Glue Catalog, Unity Catalog
> A list of all tables: columns, meaning, owner, who may read. All tools ask there.
& hub: Catalog > SQL tool, Spark, notebooks, rights
A new colleague asks: "Where are the orders, and what does status 3 mean?" Without a list he asks five people. With a catalogue he types "orders" and sees: one row is one order, status 3 means shipped, loaded at 6, owner Mei, column mail is personal. All tools read the same list: SQL, Spark, notebooks. So a table has one name everywhere. Rights hang on it too: "analysts may not see mail" is set once and holds in every tool. Many catalogues also draw where a table comes from and who uses it. It only lives if it fills itself. So let tools read tables and columns, and write by hand only what no machine knows: the meaning.
% The catalogue of a library.
! Files without an entry. They exist, but nobody finds them.
? What else does it do today? || Rights down to the column, the way of the data, and models as entries.
@ What do you ask the catalogue? | Which tables have customer data, and who owns them? | How is the weather? | What does it cost? | How fast is it? || That is what it is for.
@ What must a person write, because no tool knows it? | What the column means | How many rows there are | The type | When it was loaded || Meaning lives in heads, the rest can be read out.
=== kx-inferpick | Renting answers or renting a card? | 3 | API versus self-hosting, break-even
> Below a certain number of questions pay per answer. Above, your own card is cheaper, if it is busy.
& plot: million tokens a day; dollars a day | per answer: 0,0 50,25 100,50 200,100 | own card: 0,60 50,60 100,60 200,60
~~~
per_million, card = 0.5, 60
print("equal at", card / per_million, "million tokens a day")
~~~
Paying per answer: 0.50 dollars per million tokens. Your own card: 60 dollars a day, busy or not. The lines cross at 120 million tokens a day. With 30 million you pay 15 for answers, and the card would cost four times as much. With 300 million the card wins, if it can do that many. Most people forget the nights: a card that is busy for only eight hours costs three times as much per answer. They also forget the person who looks after it. Some things count more than money: data that may not leave the house, or a model that must never change. Prices for answers have been falling for years, so calculate anew every few months.
% Taxi or car again, this time with words.
! Forgetting the nights in which the card sleeps, and the person who looks after it.
? What else speaks for your own? || Data that may not leave, and a model that never changes.
@ 30 million tokens a day at 0.5, or a card for 60. What is cheaper? | Per answer: 15 | The card | Both the same | Neither || 30 x 0.5.
@ 0.40 per million tokens, a card for 80 dollars a day. Where do the lines cross? | 200 million tokens a day | 32 million | 80 million | 40 million || 80 divided by 0.4.
=== kx-eventarch | Telling instead of calling | 3 | event-driven architecture
> "An order came in", says the shop. Who wants to know, listens: stock, mail, statistics. The shop knows none of them.
& hub: "order came in" > stock, mail, statistics, fraud check
When an order comes in, stock, mail and statistics must know. If the shop calls each one, it has to wait for all three, and if the mail service is ill, nobody can buy. So the shop only calls into the room: "Order 771 came in." Who is interested listens. If the fraud check is added next month, nothing changes in the shop. The price: nobody sees any more at one glance what follows from an order. So keep a list of who listens to what. A message may come twice, and listeners must cope with it by looking at the number. And the stock is right a second later, not at the same moment. Decide whether this is fine.
% A bell in the village: whoever is concerned comes.
! Nobody has an overview who hears what. Draw it.
? What if a message comes twice? || Each listener must be able to cope: look at the number of the order.
@ A new listener is to be added. What changes in the shop? | Nothing | Everything | The database | The address || It only rings the bell.
@ Where would "a second later" be a problem? | The last ticket is sold twice | The thank-you mail | The statistics | The newsletter || Such things must be decided in one step.
=== kx-exit | Cleaning up after yourself | 3 | teardown, orphaned resources
> Machines, disks, addresses, copies: deleting the machine often leaves the rest. Look through all regions once a month.
& grid: left over ; a month | disk without a machine ; 40 | unused address ; 4 | old copies ; 65
You deleted the machine, and next month there is still a bill of 109 dollars. The disk was not deleted with it: 40. An address was reserved: 4. Old copies of the disk: 65. All of it lies in a region where you tried something once. So look through the bill by service and by region. Better still, put everything of a project into one group from the start, or describe it in a file with Terraform. Then one command removes all of it. Before you delete, ask whether data in there are still needed, and take a copy. A fixed day in the month for tidying up takes 20 minutes and pays for itself.
% Leaving the holiday flat: gas, water, windows.
! Looking only in your usual region.
? How is it easier? || Everything of a project in one group or one description. Then one command removes it all.
@ You deleted the machine. What often still costs? | Its disk | Its name | Its password | Nothing || It is stored separately.
@ Where do you see forgotten things most quickly? | In the bill, sorted by service and region | On the start page | In the mail | Nowhere || Each forgotten thing has its own line there.
=== kx-sre | SRE: how reliable is reliable enough? | 4 | sre, slo, toil, on call
> Fix a goal, for instance 99.9 percent. What is left over, 43 minutes a month, you may use: for new things, tests, mistakes.
& bars: 99% 432 | 99.9% 43 | 99.99% 4
~~~
for s in (99, 99.9, 99.99):
    print(s, "% ->", round(30 * 24 * 60 * (100 - s) / 100, 1), "minutes a month")
~~~
SRE means site reliability engineering. The idea: do not promise 100 percent. Choose a goal that users would notice, such as "99.9 percent of requests are answered within a second". What is left are 43 minutes a month. As long as they are not used up, the team may try new things. When they are gone, everybody works on stability. So nobody has to argue. The second idea is called toil: work by hand that comes back every week, such as restarting something. It should take at most half of the time, and the rest goes into programs that make it unnecessary. After each failure one writes down calmly what happened, and looks for causes in the system and not in people.
% Pocket money for mistakes: when it is spent, we play it safe.
! Promising 100 percent. It costs endlessly much, and the user's own phone fails more often.
? What is toil? || Work by hand that comes back every week and teaches nobody anything. At most half of the time, better less.
@ The budget is used up on the 12th. What now? | No risky changes until the 1st, repair causes | Go on as before | Lower the goal quietly | Switch off the alarm || That is what it was agreed for.
@ You restart a service by hand every Monday. What is that? | Toil: repair the cause or let a program do it | Good work | An error budget | A release || It teaches nobody anything and comes back.
=== kx-trino | Asking without moving: Trino, Athena and open tables | 4 | trino, presto, athena, iceberg, hudi, delta
> The data stay where they are, as files. The engine comes, reads only the needed columns and goes again.
& flow: SQL > engine splits it up > reads 2 of 80 columns in 40 of 9,000 files > answer
~~~
tb, cols, need, parts, hit = 8, 80, 2, 365, 7
print(
    "read", round(tb * 1000 * need / cols * hit / parts, 1), "GB instead of", tb * 1000
)
~~~
A table has 8 TB in 9,000 files. You ask for two of 80 columns and seven of 365 days. The engine looks at the list of files, takes only the seven days, and in them only the two columns: about 4 GB. At 5 dollars per TB this costs two cents instead of 40 dollars. Between two questions nothing runs. Plain files have weak points: if two write at the same time, you read half of it, and changing one row means writing a file anew. Iceberg, Delta and Hudi put a notebook beside the files that says which ones belong to the current state. So you can change rows, go back to yesterday, and add columns safely.
% Reading in the library instead of buying all the books.
! SELECT * on a table with 8 terabytes. With many services you pay for every byte read.
? What do Iceberg, Delta and Hudi add? || They make a real table out of files: change rows, go back to yesterday, several writers at once.
@ You pay 5 dollars per terabyte read. What saves most? | Only the needed columns and days | A quicker laptop | More users | Longer names || Less read is less paid.
@ What does Iceberg keep beside the files? | A list of which files belong to the current state | A copy of all data | Passwords | A chart || Changing the list in one step makes a change safe.
=== kx-graphdb | Neo4j and Cypher: when the connections matter most | 3 | neo4j, cypher, graph database, relationships
> Points and arrows are stored directly. “Friends of friends of friends” is then a short walk and not three joins.
& hub: Ana > knows Ravi, knows Mei, bought Lamp
~~~
G = {
    "Ana": ["Ravi", "Mei"],
    "Ravi": ["Tom"],
    "Mei": ["Tom", "Eva"],
    "Tom": [],
    "Eva": [],
}
second = {c for b in G["Ana"] for c in G[b]} - set(G["Ana"]) - {"Ana"}
print("(Ana)-[:KNOWS*2]->(x) finds", sorted(second))
~~~
Ana knows Ravi and Mei, they know Tom and Eva. "Who are friends of friends?" In a normal database that is a join of the table with itself, for three steps three joins, and with millions of rows it gets slow. In a graph each point knows its arrows, so you simply walk along them. The question looks like a drawing: MATCH (a {name: 'Ana'})-[:KNOWS*2]->(x) RETURN x. It answers Tom and Eva. Do not forget to leave out those she already knows. This helps with fraud rings, routes, rights and medicines. For sums over all orders it is the wrong tool. And for a few thousand points the Python package networkx is enough.
% A corkboard in a detective film: photos and red strings.
! Using it for everything. Sums over all orders are quicker in a normal database.
? What does Cypher look like? || Like a drawing: MATCH (a)-[:KNOWS]->(b) RETURN b. Round brackets are points, the arrow is an arrow.
@ Which question suits a graph database best? | Which accounts are connected over three corners? | Sum of all orders | Mean age | Largest order || Long ways through connections.
@ "Total sales per month." Graph or normal database? | Normal database | Graph | Both equally | Neither || It is a sum over rows and not a walk along connections.
=== kx-he | Calculating with locked numbers | 3 | homomorphic encryption, secure computation, enclaves, federated
> With homomorphic encryption somebody can add locked numbers without ever seeing them. You unlock only the result.
& flow: 5 and 7 > lock > strangers add > unlock > 12
~~~
p, q = 293, 433
n = p * q
n2 = n * n
lam = (p - 1) * (q - 1)
mu = pow(lam, -1, n)
enc = lambda m, r: pow(n + 1, m, n2) * pow(r, n, n2) % n2
dec = lambda c: (pow(c, lam, n2) - 1) // n * mu % n
a, b = enc(5, 1001), enc(7, 2003)
print("locked:", a, b, "  multiplied and unlocked:", dec(a * b % n2))
~~~
You lock 5 and 7. A stranger multiplies the two locked numbers and gives you the result. You unlock it and read 12. The stranger never saw 5, 7 or 12. The scheme in the example is called Paillier: multiplying outside means adding inside. The numbers in the code are tiny, so do not use it for secrets. Real ones have hundreds of digits. Newer schemes can add and multiply, so even small models can run on locked data. The price is time, often a thousand times slower or more. Therefore other ways are used more often: a protected area in the processor, several parties who each hold only a piece of the number, or learning where the data already are.
% A box with gloves built in: one can work inside, but take nothing out.
! Thinking it is ready for everything. It is a thousand times slower or more. For sums and small models it works.
? What are the alternatives? || Protected areas in the processor, sharing a number among three parties, or federated learning, where the data stay at home.
@ Who can read the result? | Only the one with the key | The computer that adds | Everybody | Nobody || The helper sees only locked numbers.
@ Why may you not use the example's small primes for real secrets? | They can be found in no time | They are too quick | They are odd | They are secret || Anybody can split 126,869 into its two factors.
`);
