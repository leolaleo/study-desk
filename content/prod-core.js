/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== git-testing | Git, tests and clean projects | 8 | git, github, unit testing, pytest, ci/cd, version control, linux
> Your notebook is a sketch. A project is something another person can run tomorrow.
& flow: branch > commit > pull request > review > merge > tests run by themselves
**Git flow**: branch, small commits with clear messages, pull request, review, merge. Never commit passwords, keys or raw data. Use «.gitignore».

**Tests** for data work: does the function give the right answer on a tiny input, does it handle empty and missing values, does the row count stay as expected?
~~~
def late_rate(rows):
    """Share of delivered orders that arrived late. None if there are none."""
    done = [r for r in rows if r["delivered"]]
    return None if not done else sum(r["days"] > r["promised"] for r in done) / len(done)

def test_basic():
    rows = [{"delivered": True, "days": 5, "promised": 3},
            {"delivered": True, "days": 2, "promised": 3},
            {"delivered": False, "days": 9, "promised": 3}]
    assert late_rate(rows) == 0.5          # undelivered is ignored
def test_empty():
    assert late_rate([]) is None

for t in (test_basic, test_empty): t(); print(t.__name__, "passed")
~~~
## A tidy layout
«README.md», «requirements.txt» with versions, «src/», «tests/», «notebooks/», and «data/» ignored by Git. **CI** runs the tests on every push.
! If a secret was ever pushed, deleting the file is not enough. It stays in history, so revoke the key at once.
* branch → commit → pull request → review → merge
* git status, add, commit, push, pull, log, diff
* undo safely: ==git revert==
* small test inputs with answers you know
* pin versions, set seeds
? How do you make an analysis reproducible? || Version the code in Git, pin package versions, fix random seeds, record the data version or snapshot, keep settings in a config file, and provide one command that runs everything. I check it by running from a clean environment.
@ An API key was pushed to GitHub. First action? | Revoke the key | Delete the file | Make a new branch | Edit the README || It remains in history and may already be copied.
@ Safest way to undo a shared commit? | git revert | git reset --hard then force push | Delete the repo | git stash || Revert adds a new commit and keeps history intact.
@ CI is | Running checks automatically on each push | A cloud GPU | A code editor | A database || It catches breaks before they are merged.

=== deployment | Serving models: APIs, Docker, batch or live | 10 | docker, fastapi, flask, kubernetes, model deployment, rest api, aws, azure, gcp, sagemaker
> A model creates value only when something else can call it.
& vs: Batch: all at once, at night; simple and cheap | Live: one at a time, now; an API | Stream: as events arrive; most work
**Batch**: score everyone nightly. Simple and cheap, good when answers can be a day old. **Real time**: an API answers in milliseconds. **Streaming**: react to events as they arrive. Choose the simplest one that meets the need.

**Docker** packs code, libraries and system parts in one image, so it runs the same everywhere. **Kubernetes** runs many containers and restarts or scales them.
~~~norun
# app.py
from fastapi import FastAPI
from pydantic import BaseModel, Field
import joblib

app = FastAPI()
model = joblib.load("model.joblib")          # load once at startup

class Order(BaseModel):
    amount: float = Field(gt=0)
    distance_km: float = Field(ge=0)

@app.get("/health")
def health(): return {"ok": True}

@app.post("/predict")
def predict(o: Order):
    p = float(model.predict_proba([[o.amount, o.distance_km]])[0, 1])
    return {"late_risk": round(p, 3), "model_version": "2026-12-01"}

# Dockerfile
# FROM python:3.12-slim
# WORKDIR /app
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
# COPY . .
# CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
~~~
## Safe releases
**Shadow**: run beside the old model without using its answers. **Canary**: send it 5% of traffic. **Blue-green**: switch everything with an instant way back.
! **Training-serving skew**: features computed one way in the notebook and another way in the API. Share the same feature code, or save the full pipeline.
* batch if a day old is fine
* validate inputs, return the ==model version==
* Docker: same everywhere
* shadow → canary → full
* save the pipeline, not only the model
? How would you deploy a churn model? || Churn changes slowly, so I would score customers in a nightly batch job and write results where the sales team already works. I would package the full pipeline, version it, validate the input data, log predictions, and track real churn later. I would build an API only if someone needed live scores.
@ Weekly email targeting needs | Batch scoring | A real-time API | Streaming | A GPU cluster || No one waits for the answer.
@ Shadow deployment means | The new model runs but its output is not used | Night-time release | Hidden features | Deleting the old model || You compare it safely on real traffic.
@ Training-serving skew is | Features differ between training and live use | Unequal classes | A slow GPU | Too many epochs || The model then sees inputs it was not trained on.

=== monitoring | Monitoring, drift and experiment tracking | 9 | mlops, mlflow, model monitoring, data drift, concept drift, airflow, weights and biases
> A model starts ageing the day it ships. Watch it like any other machine.
& stack: Outcomes: was it right? | Predictions: their spread | Data: missing, ranges | Service: up, fast, no errors
**Data drift**: the inputs change, such as new customer types. **Concept drift**: the link between input and outcome changes, such as fraudsters adapting. The second one hurts even if inputs look the same.

Monitor four levels: service (latency, errors), data (missing, ranges), predictions (their spread), and outcomes (real performance when labels arrive).
~~~
import numpy as np
def psi(expected, actual, bins=10):
    edges = np.quantile(expected, np.linspace(0, 1, bins + 1)); edges[0], edges[-1] = -np.inf, np.inf
    e = np.histogram(expected, edges)[0] / len(expected) + 1e-6
    a = np.histogram(actual, edges)[0] / len(actual) + 1e-6
    return ((a - e) * np.log(a / e)).sum()
rng = np.random.default_rng(0)
base = rng.normal(50, 10, 10_000)
print("same source:", psi(base, rng.normal(50, 10, 5_000)).round(3))
print("shifted    :", psi(base, rng.normal(58, 12, 5_000)).round(3))
~~~
A common rule of thumb: PSI below 0.1 is stable, 0.1 to 0.25 needs a look, above 0.25 is a large shift.
## Track every experiment
Save the code version, data version, settings, metrics and model file. **MLflow** and **Weights & Biases** do this. A **model registry** records which version is live.
! Automatic retraining on bad data makes a worse model automatically. Require it to beat the current one on a recent test set.
* data drift: P(x) changes. ==concept drift: P(y|x) changes==
* watch: service → data → predictions → outcomes
* PSI > 0.25 = big shift
* log code + data + settings + metrics
* retrain: on schedule, on drift or on performance
? Performance dropped in production. How do you investigate? || First rule out a pipeline break: missing values, schema or unit changes, latency. Then compare input distributions with training and look at performance by segment to find where it fell. If inputs are stable but errors rose, I suspect concept drift. I would roll back or fall back if the harm is large, then retrain on recent data and add an alert.
@ Inputs look the same but the relationship changed. This is | Concept drift | Data drift | Leakage | Underfitting || P(y given x) moved.
@ True labels arrive after 60 days. Meanwhile watch | Input and prediction distributions | Nothing | Training loss | Only CPU || They give early warning before outcomes are known.
@ A model registry mainly records | Model versions and which one is live | User passwords | Raw images | Emails || It makes rollback and audit simple.

=== big-data | Pipelines, Spark and the cloud | 8 | spark, pyspark, databricks, airflow, etl, elt, hadoop, kafka, dbt, data pipeline, redshift, hive, big data
> When data outgrows one computer, move the work to the data and split it up.
& tree: driver, makes the plan | worker 1: pile A | worker 2: pile B | worker 3: pile C
**ETL** cleans before loading. **ELT** loads raw data into the warehouse and transforms it there, often with **dbt**. **Airflow** schedules steps in order as a graph and retries failures. **Kafka** carries live events.

**Spark** splits data into partitions across machines. It is **lazy**: steps are planned and only run when you ask for a result. A **shuffle**, which moves data between machines for a join or group, is the slow part.
~~~norun
from pyspark.sql import SparkSession, functions as F
spark = SparkSession.builder.getOrCreate()

orders = spark.read.parquet("s3://bucket/orders/")
cities = spark.read.parquet("s3://bucket/cities/")          # small table

daily = (orders
    .filter(F.col("status") == "paid")
    .join(F.broadcast(cities), "city_id")                    # avoids a shuffle
    .groupBy("order_date", "region")
    .agg(F.sum("amount").alias("revenue")))
daily.write.mode("overwrite").partitionBy("order_date").parquet("s3://bucket/daily/")
~~~
## Before reaching for Spark
Many jobs up to tens of gigabytes run well on one machine with DuckDB or Polars, or inside the warehouse. Use a cluster when you need it.
! A job must be safe to run twice. Overwrite a partition instead of appending, or a retry will double your revenue.
* ETL: clean then load. ==ELT==: load then clean
* Spark: lazy, partitions, avoid shuffles
* broadcast the small table in a join
* parquet = by column, compressed
* idempotent: running twice = same result
? What does lazy evaluation mean in Spark? || Transformations such as filter and join only build a plan. Work starts when an action such as count or write is called. That lets Spark optimise the whole plan, for example by filtering early and reading only needed columns.
@ Which is usually the costly step in Spark? | A shuffle | A filter | Selecting columns | Reading one partition || Data moves across the network and disk.
@ An idempotent pipeline | Gives the same result when run twice | Runs only once | Never fails | Needs no schedule || That makes retries safe.
@ A 2 GB CSV once a day needs | A single machine with DuckDB or pandas | A 20-node cluster | Kafka | Kubernetes || Simple tools handle this size.

=== system-design | Designing a whole ML system | 11 | system design, ml system design, scalability, architecture
> A model is one box in a larger drawing. Think from the goal all the way to monitoring.
& flow: clarify > goal and metric > data > baseline > model > serve > watch
## A frame for any system
1. **Clarify**: who uses it, what decision, how many, how fast? 2. **Frame**: input, output, ML or not? 3. **Metrics**: offline, online, guardrails. 4. **Data**: sources, labels, leakage. 5. **Features**. 6. **Model**: baseline first, then better. 7. **Serving**: batch or live, latency, cost. 8. **Evaluate**: offline then A/B. 9. **Monitor**: drift, feedback loops, fallback.

## Do the sums first
~~~
users, per_day = 10_000_000, 20
qps = users * per_day / 86_400
print(f"average {qps:,.0f} requests a second, plan for a peak near {3*qps:,.0f}")
items, dim = 50_000_000, 256
print(f"item vectors: {items*dim*4/1e9:.0f} GB as float32, {items*dim/1e9:.0f} GB as int8")
tokens_in, tokens_out, price_in, price_out = 3000, 400, 3.0, 15.0      # example prices per million
print(f"LLM cost per request: {(tokens_in*price_in + tokens_out*price_out)/1e6:.4f} dollars")
~~~
## Example: recommend videos
Retrieve a few hundred candidates with embeddings, rank with a boosted tree or neural model on watch probability, then apply rules for variety and safety. Watch for a **feedback loop**: people can only click what you showed them, so keep some exploration.
! Do not start with "I would use a transformer". Start with who needs what, and why.
* clarify → frame → metrics → data → features → model → serve → test → monitor
* always have a ==baseline==
* two stages: retrieve then rank
* state trade-offs: accuracy, latency, cost
* name what could go wrong
? Design a system that answers employee questions from company documents. || I clarify users, document types, permissions and the cost of a wrong answer. Baseline is keyword search. Then RAG: parse and chunk, hybrid retrieval with permission filters, reranking, a grounded answer with citations and a clear "not found". I measure recall at k and groundedness on real questions, track helpfulness and escalations live, control cost with caching and smaller models, and monitor for stale documents and injection.
@ First step when you design a system? | Clarify the goal and constraints | Name a model | Draw the database | Choose a GPU || The right design depends on the purpose and limits.
@ 8.64 million requests a day averages | 100 per second | 1,000 per second | 10 per second | 8,640 per second || 8,640,000 / 86,400 = 100.
@ Why retrieve before ranking? | A careful model cannot score millions of items in time | To raise the learning rate | To avoid metrics | To store labels || A quick filter makes careful ranking affordable.

=== ethics | Fairness, privacy and responsible AI | 8 | responsible ai, fairness, bias, privacy, gdpr, explainability, shap, governance
> A model can be accurate on average and still unfair to someone.
& grid: group, accuracy, truly good and accepted | A, 83%, 100% | B, 67%, ==33%== | all, 75%, 67%
Bias enters through history, through who is missing from the data, and through proxies such as postcode standing in for ethnicity. Removing the protected column does not remove the bias.

**Fairness checks**: compare selection rates (demographic parity) and error rates (equalised odds) by group. In general these cannot all hold at once when base rates differ, so choose with the people affected and explain why.
~~~
import pandas as pd
d = pd.DataFrame({"group": ["A"]*6 + ["B"]*6,
                  "truth": [1,1,1,0,0,0, 1,1,1,0,0,0],
                  "pred":  [1,1,1,1,0,0, 1,0,0,0,0,0]})
print("overall accuracy", (d.truth == d.pred).mean().round(2))
print("selected:", d.groupby("group").pred.mean().round(2).to_dict())
print("recall  :", d[d.truth == 1].groupby("group").pred.mean().round(2).to_dict())
~~~
## Explaining a prediction
**SHAP** shares a prediction among its features. It explains the model, not the real-world cause. **Privacy**: collect less, limit access, remove identifiers, delete on time. Know which rules apply, such as GDPR in Europe or HIPAA for US health data, and ask someone who knows them.
! Do not paste customer or patient data into a public AI tool unless you are allowed to.
* bias: history, sampling, ==proxies==
* compare recall and selection by group
* fairness measures can conflict
* SHAP explains the model, not the cause
* keep a model card: data, use, limits
? How do you check a model for bias? || I compare selection rates, recall, precision and calibration across relevant groups with enough data in each, look for proxy features, and trace gaps to the data. Fixes include better data, reweighting or adjusted thresholds, with legal and domain input. I document the limits and keep monitoring after launch.
@ Dropping the gender column guarantees fairness? | No, other features can act as proxies | Yes | Only for trees | Only with scaling || Related information remains in other columns.
@ SHAP values tell you | How features moved this model's prediction | What causes the outcome in life | Which data is missing | Whether it is legal || They describe the model's behaviour.
@ High overall accuracy but low recall for one group means | The model fails that group | The model is fair | More epochs are needed | The metric is wrong || Averages hide unequal errors.
`);
