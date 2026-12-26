"""Would search by meaning find more lessons than search by words?   python evaluation/search_by_meaning.py

The search of the desk counts words. A story and its lesson often mean the same in different words, and then it fails.
Here each question and each passage becomes a list of 256 numbers. Texts with a similar meaning get similar numbers.
The vectors come from WordLlama (MIT licence): one vector for each of 32,000 word pieces, 16 MB, small enough for a browser.

  words      the search of the desk, js/memory.js
  meaning    cosine between question and lesson, plus the best passage of the lesson
  both       words / best score of the question  +  a * (meaning, in standard deviations) / 4

The share a is chosen on the dev half. The test half and the real-life cases are only reported.
Needs: node evaluation/export-search.js (writes results/desk_scores.csv.gz), then
       pip install tokenizers==0.22.2 safetensors, and pip download wordllama==0.4.0.post1 --no-deps -d /tmp/wordllama"""
import re
import sys
import time
import zipfile
from pathlib import Path

import numpy as np
import pandas as pd
from safetensors.numpy import load
from tokenizers import Tokenizer

HERE = Path(__file__).resolve().parent
wheel = next(Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/wordllama").glob("wordllama-*.whl"))
with zipfile.ZipFile(wheel) as z:
    VECTORS = load(z.read("wordllama/weights/l2_supercat_256.safetensors"))["embedding.weight"].astype(np.float32)
    PIECES = Tokenizer.from_str(z.read("wordllama/tokenizers/l2_supercat_tokenizer_config.json").decode())
PIECES.no_padding()
PIECES.no_truncation()

docs = pd.read_csv(HERE / "data/documents.csv.gz").fillna("")
questions = pd.read_csv(HERE / "data/questions.csv.gz").fillna("")
questions = questions[questions.set != "other"].reset_index(drop=True)
place = {lesson: i for i, lesson in enumerate(docs.lesson)}
truth = questions.lesson.map(place).to_numpy()


def pieces(texts):
    return [np.array(e.ids, dtype=int) for e in PIECES.encode_batch(list(texts), add_special_tokens=False)]


# rare word pieces say more than common ones
seen = np.zeros(len(VECTORS))
for ids in pieces(docs.text):
    seen[np.unique(ids)] += 1
IDF = np.log(1 + (len(docs) - seen + .5) / (seen + .5)).astype(np.float32)


def embed(texts):
    out = np.stack([(VECTORS[ids] * IDF[ids, None]).sum(0) if len(ids) else np.zeros(VECTORS.shape[1], np.float32) for ids in pieces(texts)])
    return out / np.maximum(np.linalg.norm(out, axis=1, keepdims=True), 1e-9)


# passages: three sentences, moved on by two, with the title in front
passages, owner = [], []
for i, (title, text) in enumerate(zip(docs.title, docs.text)):
    sentences = re.split(r"(?<=[.!?])\s+", text)
    for k in range(0, len(sentences), 2):
        passages.append(title + ". " + " ".join(sentences[k:k + 3]))
        owner.append(i)
starts = np.r_[0, np.flatnonzero(np.diff(owner)) + 1]
start = time.time()
WHOLE, PASSAGE = embed(docs.text), embed(passages)
print(f"{len(docs)} lessons, {len(passages)} passages, {time.time() - start:.1f} s to embed")

saved = pd.read_csv(HERE / "results/desk_scores.csv.gz")


def by_words(typos):
    scores = np.zeros((len(questions), len(docs)), np.float32)
    rows = saved[saved.typos == typos]
    where = {q: i for i, q in enumerate(questions.id)}
    np.maximum.at(scores, (rows.id.map(where).to_numpy(), rows.lesson.map(place).to_numpy()), rows.score.clip(lower=0).to_numpy(np.float32) + 1e-3)
    return scores


def by_meaning(texts):
    q = embed(texts)
    return q @ WHOLE.T + np.maximum.reduceat(q @ PASSAGE.T, starts, axis=1)


def both(words, meaning, a):
    z = (meaning - meaning.mean(1, keepdims=True)) / meaning.std(1, keepdims=True)
    return words / np.maximum(words.max(1, keepdims=True), 1e-6) + a * z / 4


def rank_of_truth(scores):
    mine = scores[np.arange(len(truth)), truth][:, None]
    return (scores > mine).sum(1) + (scores == mine).sum(1)          # a tie counts against the system


dev = (questions.part == "dev").to_numpy()
W = {t: by_words(t) for t in (0, 1)}
M = {t: by_meaning(questions[c]) for t, c in ((0, "question"), (1, "with_typos"))}
shares = [.05, .1, .2, .3, .5, .8]
on_dev = [np.mean(1 / rank_of_truth(both(W[0], M[0], a))[dev]) for a in shares]
a = shares[int(np.argmax(on_dev))]
print("MRR on dev:", dict(zip(shares, np.round(on_dev, 4))), "-> share", a)

out = []
for typos in (0, 1):
    for name, scores in (("by words", W[typos]), ("by meaning", M[typos]), ("both", both(W[typos], M[typos], a))):
        out.append(pd.DataFrame({"system": name, "typos": typos, "id": questions.id, "rank": rank_of_truth(scores)})[~dev])
ranks = pd.concat(out)
ranks.to_csv(HERE / "results/ranks_meaning.csv.gz", index=False)
t = ranks.merge(questions[["id", "set"]], on="id")
print(t.groupby(["set", "typos", "system"])["rank"].agg(first=lambda r: (r == 1).mean(), top5=lambda r: (r <= 5).mean(), mrr=lambda r: (1 / r).mean()).round(3))
