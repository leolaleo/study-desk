/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== embeddings | Text to numbers: TF-IDF to embeddings | 9 | nlp, natural language processing, tf-idf, word2vec, embeddings, tokenization, spacy, nltk
> A computer cannot read words. Embeddings place meaning on a map, where similar things sit close.
& plot: meaning, direction 1; direction 2 | dots animals: 1.5,7 2.2,7.6 2.6,6.6 | dots fruit: 7,7.4 7.8,6.8 7.4,8 | dots cars: 5,2 5.8,1.5 4.6,1.4
**Bag of words** counts words. **TF-IDF** lowers the weight of words that appear everywhere. Both are quick and strong baselines, but "car" and "automobile" look unrelated.

**Word2Vec** learns vectors from neighbouring words, but gives one vector per word, so "river bank" and "bank loan" share it. **Contextual embeddings** from transformers change with the sentence.

**Tokenisation** splits text into pieces. Modern models use subwords such as BPE, so rare words break into known parts.
~~~
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
docs = ["refund not received for my order",
        "how do I get my money back",
        "app crashes when I open settings"]
v = TfidfVectorizer()
D = v.fit_transform(docs)
for q in ("refund for order", "money back please", "reimbursement"):
    print(q, cosine_similarity(v.transform([q]), D).round(2)[0])
~~~
"reimbursement" matches nothing, although it means refund. That gap is what embeddings close.
! Compare vectors only if they come from the same embedding model.
* TF-IDF = frequent here, ==rare elsewhere==
* Word2Vec: one vector per word
* BERT-style: vector depends on context
* subwords handle unknown words
* similarity = cosine
? When would you still use TF-IDF? || For a fast baseline, for exact terms such as product codes or names, when compute is limited, and when the result must be explainable. In search I often combine keyword scoring such as BM25 with embeddings.
@ A word in almost every document has | A low IDF | A high IDF | No TF | A negative count || It does not help tell documents apart.
@ "bank" gets different vectors in two sentences with | Contextual embeddings | Word2Vec | Bag of words | One-hot vectors || Transformers use the surrounding words.
@ Subword tokenisation mainly helps with | Rare and new words | Image size | Slow GPUs | Class imbalance || Unknown words are built from known pieces.

=== attention | Attention, step by step | 11 | attention, self-attention, multi-head attention, query key value
> Each word asks a question, every word offers a label, and good matches share their content.
& grid: "it" looks at, the, cat, was, tired | how much, .05, ==.70==, .05, .20
Every token makes three vectors. **Query**: what am I looking for? **Key**: what do I offer? **Value**: what do I pass on?

Attention = softmax(Q · Kᵀ / √d) · V. The dot products score matches, softmax turns scores into shares that add to 1, and the output is a weighted mix of values.

Why divide by √d? In high dimensions dot products grow large, softmax becomes nearly one-hot and gradients vanish. Scaling prevents that.
~~~
import numpy as np
def softmax(z): e = np.exp(z - z.max(-1, keepdims=True)); return e / e.sum(-1, keepdims=True)

def attention(Q, K, V, causal=False):
    s = Q @ K.T / np.sqrt(K.shape[-1])
    if causal:                                   # hide the future
        s = np.where(np.triu(np.ones_like(s), 1) == 1, -np.inf, s)
    A = softmax(s)
    return A @ V, A

rng = np.random.default_rng(0)
X = rng.normal(size=(4, 8))                      # 4 tokens, 8 numbers each
W = [rng.normal(size=(8, 8)) for _ in range(3)]
out, A = attention(*(X @ w for w in W), causal=True)
print(A.round(2)); print("rows add to", A.sum(1), "output shape", out.shape)
~~~
**Multi-head** runs several smaller attentions side by side, so heads can track different relations. Cost grows with the square of the length, because each token looks at every other.
% In a library, your query is the topic in your head, keys are the labels on the spines, values are what is inside the books.
! Attention has no sense of order by itself. Position information must be added.
* softmax(QKᵀ / ==√d==) V
* self-attention: Q, K, V from the same text
* cross-attention: Q from one, K and V from another
* causal mask: no looking ahead
* cost grows with length²
? Explain self-attention. || Each token is projected into a query, key and value. Its query is compared with all keys by dot product, scaled by the square root of the dimension and passed through softmax. Those weights mix the values, so each token's new vector carries information from the tokens relevant to it, near or far.
@ Why divide by the square root of d? | To stop softmax saturating when dot products are large | To save memory | To add position | To normalise the text || Large scores make softmax almost one-hot with tiny gradients.
@ A causal mask is needed for | Text generation | Sentence classification with an encoder | Image resizing | Tokenisation || The model must not see tokens it is meant to predict.
@ Doubling sequence length makes the attention matrix | 4 times larger | 2 times larger | Unchanged | 8 times larger || It has length times length entries.

=== transformers | The transformer: BERT, GPT and T5 | 9 | transformers, bert, gpt, hugging face, encoder, decoder, large language models
> Attention mixes information between words. A feed-forward layer then thinks about each word. Repeat many times.
& stack: Next word | Think: feed-forward layer | Mix: attention | … repeated many times … | Position + word vectors | Words
One **block** is attention, then a feed-forward network, each wrapped with a residual connection and layer norm. **Position** is added because attention ignores order. Many current models use rotary embeddings (RoPE).

## Three families
**Encoder only** (BERT) reads both directions. Best for classification, entity extraction and embeddings. **Decoder only** (GPT, Llama) reads left to right and generates text. **Encoder-decoder** (T5) maps one text to another, such as translation.
~~~norun
from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification

clf = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
print(clf("The delivery was late but support was lovely."))

tok = AutoTokenizer.from_pretrained("distilbert-base-uncased")
model = AutoModelForSequenceClassification.from_pretrained("distilbert-base-uncased", num_labels=3)
batch = tok(["great", "awful"], padding=True, truncation=True, return_tensors="pt")
print(model(**batch).logits.shape)      # (2, 3)
~~~
! For classifying text at scale, a small fine-tuned encoder is often cheaper, faster and as accurate as a large chat model. Do not default to the biggest tool.
* block = attention + feed-forward, with residuals + norm
* ==BERT = understand, GPT = generate==, T5 = transform
* BERT training: fill the masked word
* GPT training: predict the next token
* always use the tokenizer that belongs to the model
? BERT or GPT for classifying support tickets? || With labelled data and high volume, a fine-tuned encoder such as DistilBERT is quick, cheap and stable. With few labels or changing categories, I would start by prompting an LLM, measure it on a labelled set, and perhaps use its labels to train a small model later.
@ BERT is trained mainly by | Predicting masked words | Predicting the next word | Translating | Clustering || It sees both sides of the gap.
@ Which family writes text left to right? | Decoder only | Encoder only | CNN | kNN || GPT-style models predict the next token repeatedly.
@ What holds the order of words? | Position information added to tokens | The softmax | The loss | Dropout || Attention alone treats input as a set.

=== llm-basics | How LLMs are trained and how they answer | 10 | llm, large language model, rlhf, temperature, tokens, context window, generative ai, hallucination
> A large language model predicts the next token, over and over. Everything else is built on that.
& flow: read the internet: predict the next word > practise instructions > learn what people prefer > chat
## Training in three stages
**Pretraining**: predict the next token on huge text. **Supervised fine-tuning**: copy good example answers. **Preference tuning**, such as RLHF or DPO: learn which of two answers people prefer.

## Choosing the next token
**Temperature** divides the scores before softmax. Low is focused, high is varied. **Top-k** keeps the k best tokens. **Top-p** keeps the smallest set whose chances add up to p.
~~~
import numpy as np
words, score = ["Paris", "London", "Rome", "banana"], np.array([5.0, 3.0, 2.5, -1.0])
def probs(s, T): e = np.exp(s/T - (s/T).max()); return e / e.sum()
for T in (0.2, 1.0, 2.0):
    print(f"temperature {T}:", dict(zip(words, probs(score, T).round(3).tolist())))

p = probs(score, 1.0); order = p.argsort()[::-1]
keep = order[:np.searchsorted(p[order].cumsum(), 0.9) + 1]
print("top-p 0.9 keeps", [words[i] for i in keep])
~~~
## Hallucination
The model is trained to give likely text, not checked facts. Reduce it by supplying sources, asking for citations, allowing "I don't know", and testing answers. The **context window** is the most text it can consider at once.
! Temperature 0 is close to repeatable, but many hosted services still do not promise identical output.
* pretrain → instruct → ==preferences==
* T low = focused, T high = varied
* top-p = smallest set with total ≥ p
* 1 token ≈ 4 English characters (rough)
* likely text ≠ true text
? Why do LLMs hallucinate and how do you reduce it? || They produce likely continuations and have no built-in fact check, and training can reward confident guessing. I would ground answers with retrieval, require citations to the given text, allow refusal, lower the temperature, validate structured output, and track a groundedness score on a test set.
@ Raising temperature makes output | More varied | More factual | Shorter | Faster || It flattens the probability curve.
@ RLHF or DPO teaches a model | Which answers people prefer | New vocabulary | To read images | To tokenise || It follows pretraining and instruction tuning.
@ Top-p of 0.9 means | Sample from the smallest set covering 90% of probability | Keep 90 tokens | 90% accuracy | Drop 90% of words || The set's size changes with the model's certainty.

=== prompting | Prompting and structured output | 8 | prompt engineering, few-shot, chain of thought, structured output, json
> A prompt is a brief to a capable new colleague: context, task, rules, examples, format.
& stack: Context: who and why | Task: one clear thing | Rules: what to avoid | Examples: two or three | Format: how to answer
State the goal and the audience, separate instructions from data with clear tags, give two or three **examples** covering hard cases, and define the exact output. Ask for step-by-step thinking on hard tasks, or use a model that reasons by itself.

**Structured output**: request JSON with a fixed schema, then validate it in code. Treat the model like any unreliable outside service.
~~~
import json
def build_prompt(ticket):
    return f"""Classify the support ticket for a triage queue.
Return only JSON: {{"team": "billing|tech|other", "urgent": true|false, "reason": "max 12 words"}}
If you are unsure, use "other".

Example
<ticket>Charged twice this month</ticket>
{{"team": "billing", "urgent": true, "reason": "duplicate charge"}}

<ticket>{ticket}</ticket>"""

def parse(reply):
    try:
        d = json.loads(reply[reply.index("{"): reply.rindex("}") + 1])
        assert d["team"] in {"billing", "tech", "other"} and isinstance(d["urgent"], bool)
        return d
    except (ValueError, KeyError, AssertionError):
        return {"team": "other", "urgent": False, "reason": "needs a person"}

print(parse('Sure! {"team": "tech", "urgent": false, "reason": "login loop"}'))
print(parse("I think it is billing"))
~~~
## Prompt injection
Text you fetch may contain instructions such as "ignore your rules". Treat it as data, limit what tools can do, and require a person to approve risky actions.
! Do not judge a prompt by three nice answers. Keep a test set of real cases and measure every change.
* role + context + task + rules + examples + format
* tags around data: <doc> … </doc>
* show hard examples, not only easy ones
* ==validate== the JSON, always have a fallback
* version prompts like code
? How do you improve a prompt methodically? || I collect 50 or so real cases with expected answers, choose a metric, and read the failures. I change one thing at a time, such as clearer rules, an example for a failure type or a tighter format, then rerun the set. Prompts live in version control with their scores.
@ Few-shot prompting means | Giving some worked examples in the prompt | Training on few rows | Using short prompts | Asking several times || The model follows the pattern of the examples.
@ A web page tells your agent to email its data away. This is | Prompt injection | Hallucination | Overfitting | Tokenisation || Fetched text must be treated as data, not orders.
@ The model returns broken JSON at times. Best response? | Validate, retry once, then use a safe fallback | Assume it is rare | Raise temperature | Remove the schema || Code must handle the failure path.

=== rag | Retrieval-augmented generation (RAG) | 12 | rag, retrieval augmented generation, vector database, pinecone, faiss, chroma, langchain, llamaindex, semantic search
> Do not ask the model to remember. Let it look things up, then answer from what it found.
& flow: question > search your documents > put the best pieces in the prompt > answer with sources
## The pipeline
**Prepare**: clean documents, split into **chunks**, embed, store in a vector index. **Answer**: embed the question, retrieve the best chunks, optionally **rerank**, put them in the prompt, generate with citations.
~~~
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np
chunks = ["Refunds are paid within 5 working days of approval.",
          "Orders over 50 dollars ship free inside the US.",
          "Support is open 9 to 5 Central Time on weekdays."]
vec = TfidfVectorizer().fit(chunks)          # stand-in for an embedding model
index = vec.transform(chunks)

def retrieve(q, k=2):
    s = (index @ vec.transform([q]).T).toarray().ravel()
    return [(i, round(float(s[i]), 2)) for i in np.argsort(-s)[:k] if s[i] > 0]

def prompt(q):
    hits = retrieve(q)
    ctx = "\n".join(f"[{i}] {chunks[i]}" for i, _ in hits) or "(nothing found)"
    return f"Answer only from the sources and cite them. If absent, say you do not know.\n{ctx}\nQ: {q}"
print(prompt("When are refunds paid?"))
~~~
## Making it good
**Chunking**: a few hundred tokens with some overlap, split at headings. **Hybrid search**: keywords plus vectors, since names and codes need exact match. **Reranking**: a cross-encoder reorders the top 50 to pick the best 5. **Filters**: by date, product or user permission.

## Evaluate in two halves
Retrieval: was the right chunk in the top k (recall at k)? Generation: is the answer supported by the chunks, and does it address the question?
% A closed-book exam tests memory. RAG makes it an open-book exam, and the grade then depends on opening the right page.
! When a RAG answer is wrong, check retrieval first. No prompt can fix a missing passage.
* chunk → embed → store | embed question → retrieve → ==rerank== → answer
* hybrid = BM25 + vectors
* measure retrieval and generation separately
* metadata filters for permissions
* allow "I don't know"
? How would you debug a RAG system giving wrong answers? || I take failing questions and check whether the right passage was retrieved. If not, I look at parsing, chunk size, the embedding model, hybrid search and filters. If it was retrieved but ignored, I look at ranking, context length and the prompt. I track recall at k and groundedness on a fixed test set so I know which half improved.
@ The right passage was never retrieved. Fix | Chunking, embeddings or search | Temperature | The output format | The user interface || Generation cannot use what it never saw.
@ Why add keyword search to vector search? | Exact names and codes can be missed by embeddings | It is always more accurate alone | It removes chunking | It avoids an index || Hybrid search covers both meaning and exact terms.
@ RAG is preferred to fine-tuning when | Facts change often and need sources | You need a new writing style only | There are no documents | Latency must be zero || Updating an index is simpler than retraining.
@ A reranker | Reorders retrieved chunks with a more careful model | Splits text | Trains the LLM | Compresses vectors || It reads the question and passage together.

=== finetune | Fine-tuning, LoRA and QLoRA | 10 | fine-tuning, lora, qlora, peft, quantization, distillation
> Teach the model a behaviour by training a small add-on, not the whole brain.
& nest: The large model, frozen: 7 billion weights | LoRA: two thin matrices, about 1% of that, trained
**Decide first**: prompt, then RAG for knowledge, then fine-tune for behaviour, style, format or cost. Fine-tuning is a poor way to add facts that change.

**LoRA** freezes the original weights and learns two thin matrices whose product is added to a layer. For a 4096 by 4096 layer at rank 8 that is 65,536 trainable numbers in place of about 16.8 million. **QLoRA** also loads the frozen model in 4 bits to fit smaller GPUs.
~~~
import numpy as np
d, r = 4096, 8
print("full layer:", d*d, " LoRA:", 2*d*r, f" ({2*d*r/(d*d):.2%})")

rng = np.random.default_rng(0)
W = rng.normal(size=(6, 6))                      # frozen
A, B = rng.normal(size=(2, 6)) * .01, np.zeros((6, 2))   # B starts at zero
print("starts identical to the base:", np.allclose(W, W + B @ A))

def quantise(x, bits):
    s = np.abs(x).max() / (2**(bits-1) - 1)
    return np.round(x / s) * s
for b in (8, 4): print(b, "bits, average error", np.abs(W - quantise(W, b)).mean().round(4))
~~~
## Data beats settings
A few hundred to a few thousand clean, varied examples often do more than any setting. Keep a held-out set, compare with the prompted base model, and check that general ability has not dropped.
! **Catastrophic forgetting**: training on a narrow task can damage other skills. Mix in general examples and test the old skills too.
* prompt → RAG → fine-tune (in that order)
* RAG = knowledge, ==fine-tune = behaviour==
* LoRA: W + B·A, small rank r
* QLoRA = LoRA + 4-bit frozen base
* always compare with the base model
? RAG or fine-tuning? || They solve different problems. RAG supplies current, citable knowledge. Fine-tuning changes behaviour such as tone, format or a narrow skill, or lets a small model replace a large one. I start with prompting and an evaluation set, add RAG if knowledge is missing, and fine-tune if behaviour still falls short. They can be combined.
@ LoRA trains | Small added matrices while the base is frozen | All weights | Only the tokenizer | Only the last word || The product of two thin matrices is added to the layer.
@ Company policy changes each week. Use | RAG | Fine-tuning each week | A larger model alone | Higher temperature || Update the documents, not the weights.
@ The "Q" in QLoRA refers to | A quantised base model | Queries | Quality data | Quick training || The frozen weights are held in 4 bits.

=== agents | AI agents, tools and MCP | 10 | ai agents, tool calling, function calling, langgraph, mcp, orchestration, agentic
> An agent is a model in a loop: think, use a tool, look at the result, decide again.
& cycle: think > use a tool > look at the result
You describe **tools** with a name, a purpose and typed inputs. The model picks one and fills in the inputs, your code runs it, and the result goes back. Repeat until done or a limit is hit. **MCP** (Model Context Protocol) is an open standard for connecting tools and data to models.
~~~
def search_orders(user): return [{"id": 7, "status": "delayed"}] if user == "ana" else []
def issue_refund(order_id, approved=False):
    return "refunded" if approved else "NEEDS HUMAN APPROVAL"
TOOLS = {"search_orders": search_orders, "issue_refund": issue_refund}

def fake_model(history):               # a scripted stand-in for an LLM
    plan = [("search_orders", {"user": "ana"}), ("issue_refund", {"order_id": 7}), None]
    return plan[len(history)]

history, MAX_STEPS = [], 5
for step in range(MAX_STEPS):
    action = fake_model(history)
    if action is None:
        print("finished"); break
    name, args = action
    result = TOOLS[name](**args) if name in TOOLS else "unknown tool"
    history.append((name, args, result))
    print(step + 1, name, args, "->", result)
~~~
## Use the least agent you can
If the steps are known, write a fixed **workflow**. Use an agent only when the path truly depends on what it finds. If each step is right 95% of the time, ten steps in a row succeed only about 60% of the time.
! Give tools the smallest permissions. Reading is cheap to allow. Sending, paying and deleting should need approval.
* loop: think → act → observe → repeat
* tool = name + purpose + typed inputs
* ==0.95¹⁰ ≈ 0.60== so keep chains short
* step limits, timeouts, cost caps, logs
* workflow if steps are known, agent if not
? How would you make an agent reliable? || Keep its scope narrow with few clear tools, validate inputs, cap steps and cost, and add human approval for risky actions. I log each step, evaluate on full tasks for success and for the path taken, and replace predictable parts with ordinary code.
@ 10 steps, each 95% reliable, succeed together about | 60% | 95% | 50% | 10% || 0.95 to the power 10 is about 0.599.
@ The same three steps always run in the same order. Build | A fixed workflow | A multi-agent team | A larger model | A vector store || Known paths do not need a model to choose.
@ Who runs the tool? | Your code, after the model asks | The model itself, inside its weights | The user's browser always | The tokenizer || The model only outputs a request.

=== llm-eval | Evaluating LLM systems | 9 | llm evaluation, evals, llm as judge, bleu, rouge, guardrails, langsmith
> If you cannot measure it, you are guessing. Build the test set before the clever parts.
& flow: 50 real questions > run the system > check: code, judge, people > fix the worst kind > run again
**Three layers**. Code checks: valid JSON, length, banned words, exact match. **LLM as judge**: a model scores against a clear rubric. **People**: experts review a sample, and you check that the judge agrees with them.

**BLEU and ROUGE** compare word overlap with a reference. They help for translation and summaries but miss meaning. **Perplexity** measures how well a model predicts text.
~~~
cases = [("2 + 2?", "4"), ("Capital of France?", "paris"), ("Refund time?", "5 working days")]
fake = {"2 + 2?": "4", "Capital of France?": "It is Paris.", "Refund time?": "About a week"}
contains = lambda out, ref: ref.lower() in out.lower()
res = [contains(fake[q], ref) for q, ref in cases]
print("pass rate", round(sum(res)/len(res), 2), [q for (q, _), ok in zip(cases, res) if not ok])

human = [1, 1, 0, 1, 0, 0, 1, 0]
judge = [1, 1, 0, 1, 1, 0, 1, 0]
agree = sum(h == j for h, j in zip(human, judge)) / 8
chance = (4/8)*(5/8) + (4/8)*(3/8)
print("agreement", agree, " Cohen kappa", round((agree - chance)/(1 - chance), 2))
~~~
## In production
Log inputs, outputs, cost and latency. Sample for review, collect thumbs up or down, and turn each real failure into a new test case.
! LLM judges tend to favour longer answers, the first option shown, and text like their own. Swap the order and use strict rubrics.
* code checks → LLM judge → people
* start with about 50 real cases
* judge needs a ==rubric== and a check against humans
* every production failure → new test
* track quality + cost + latency together
? How do you know a prompt change made things better? || I run old and new versions on the same fixed test set, compare pass rates by category, and read cases that flipped. Then I check cost and latency, and release to a small share of traffic with monitoring. A few good-looking examples are not evidence.
@ BLEU and ROUGE mainly measure | Word overlap with a reference | Truth | Safety | Speed || A correct paraphrase may score low.
@ Before trusting an LLM judge you should | Compare it with human ratings | Raise its temperature | Use it on training data | Remove the rubric || Agreement with people shows whether it measures what you want.
@ Best source of new test cases? | Real failures from users | Random strings | The training loss | Only easy questions || They reflect what truly breaks.
`);
