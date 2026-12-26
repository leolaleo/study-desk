/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== nl-levels | The layers of language | 7 | linguistics, morphology, syntax, semantics, pragmatics
> Language has floors, like a house: sounds, word parts, words, sentences, meaning, intention. A mistake on a low floor shakes everything above.
& stack: Intention: "It is cold here" can mean "close the window" | Meaning: what the sentence says | Sentence: who does what to whom | Words and their parts: un + happi + ness | Sounds or letters
Each floor has its own tasks. Speech recognition works at the bottom, translation in the middle, a good assistant needs the top floor.
% A letter from a friend: you see ink, then words, then a story, then you notice that she is sad.
! Thinking a model that spells well also understands well. These are different floors, and each needs its own test.
? Which floor is the hardest for computers? || The top one. What somebody wants is often not in the words. It is in the situation.
@ "Can you pass the salt?" is a request. Which floor tells you? | Intention | Sounds | Word parts | Sentence structure || By its form it is a question about ability. Only the situation makes it a request.
@ What are the parts of "unhappiness"? | un, happi, ness | unhap, pi, ness | u, n, happy | unhappy and nothing else || A front part, a core and an end part, each with its own job.
@ Why does an error in speech recognition hurt the answer later? | Upper floors build on lower ones | Computers read from right to left | Later models refuse to work | Errors are saved in the microphone || If "fifteen" becomes "fifty", every later step works with fifty.

=== nl-stem | Word forms: stemming and lemmas | 7 | stemming, lemma, lemmatization, inflection
> "Goes", "went" and "gone" are one word in three coats. A lemma is the word without its coat. A stem is a quick cut with scissors.
& vs: Stemming ; cuts endings by rule ; quick and rough ; studies becomes studi | Lemma ; looks the word up ; slower and clean ; studies becomes study
~~~
import re

words = ["studies", "studying", "studied", "went", "mice", "running", "news"]

def stem(w):
    w = re.sub(r"(ies|ied)$", "i", w)
    w = re.sub(r"(ing|ed|s)$", "", w)
    return w

book = {
    "studies": "study",
    "studying": "study",
    "studied": "study",
    "went": "go",
    "mice": "mouse",
    "running": "run",
}
for w in words:
    print(f"{w:9} stem: {stem(w):7} lemma: {book.get(w, w)}")
~~~
Look at "news". The scissors cut off the s, and suddenly it is "new". That is another word.
% Stemming cuts all coats at the knee. A lemma hangs each coat back in the right wardrobe.
! Cutting word forms before you use a modern language model. It needs the endings, they tell time and number.
? When is a stem still useful? || In a simple word search. Someone looks for "running shoes" and also finds "run". There, quick and rough is fine.
@ What is the lemma of "went"? | go | went | wen | want || The form you find in the dictionary.
@ What is the weakness of stemming? | It cuts without knowing the word | It needs a graphics card | It works only in Latin | It makes every text longer || So "news" becomes "new".
@ You use a large language model to classify mails. Should you stem first? | No, leave the text as it is | Yes, always | Only for long mails | Yes, but only in English || The model has learned from whole sentences with endings.

=== nl-pos | Nouns, verbs and the rest: tagging words | 6 | part of speech, POS tagging, HMM, Viterbi
> The same word can have two jobs. In "I book a room" book is a verb, in "a good book" a noun. A tagger finds the job from the neighbours.
& flow: a word > which jobs can it have? > what stood before it? > the most likely job
~~~
from collections import Counter, defaultdict

text = "I/PRON book/VERB a/DET room/NOUN . a/DET good/ADJ book/NOUN . you/PRON read/VERB the/DET book/NOUN . we/PRON book/VERB the/DET trip/NOUN"
word, move = defaultdict(Counter), defaultdict(Counter)
for s in text.split(" . "):
    last = "START"
    for x in s.split():
        w, t = x.split("/")
        word[t][w] += 1
        move[last][t] += 1
        last = t

def tag(s):
    last, out = "START", []
    for w in s.split():
        score = {
            t: (word[t][w] + 0.01) / sum(word[t].values()) * (move[last][t] + 0.01)
            for t in word
        }
        last = max(score, key=score.get)
        out.append(w + "/" + last)
    return " ".join(out)

print(tag("we book a room"))
print(tag("you read a good book"))
~~~
% In a kitchen you know who the cook is by what stands next to him.
! Deciding by the word alone. "Light", "run" and "watch" all have two or three jobs.
? Do I still need this today? || Large models do it inside, without telling you. You need it when you want to count: which adjectives do customers use about the delivery?
@ Which job has "watch" in "They watch the birds"? | Verb | Noun | Adjective | Article || It is what they do.
@ What helps the tagger most with "book"? | The word before it | The length of the word | The font | The number of vowels || After "a good" comes a noun, after "we" a verb.
@ You want all things that customers call "slow". What do you use? | Tags: adjective and its noun | The file size of the review | A list of all letters | The number of commas in a review || Find the adjective slow and the noun that belongs to it.

=== nl-parse | Who does what to whom: parsing | 7 | dependency parsing, head, subject, object
> A sentence is a tree. Each word hangs on another word, and at the top hangs the verb.
& tree: bit > dog (who?) > the ; bit > man (whom?) > the, old
~~~
sent = ["The", "dog", "bit", "the", "old", "man"]
head = [1, 2, -1, 5, 5, 2]
job = ["article", "subject", "root", "article", "describes", "object"]
for w, h, j in zip(sent, head, job):
    print(f"{w:4} {j:10} hangs on {sent[h] if h >= 0 else 'nothing'}")
root = head.index(-1)
who = [w for w, h, j in zip(sent, head, job) if h == root and j == "subject"]
whom = [w for w, h, j in zip(sent, head, job) if h == root and j == "object"]
print("who:", who, "does:", sent[root], "to whom:", whom)
~~~
The arrows here are written by hand. A parser like the one in spaCy finds them for you.
% A mobile above a cot. Take the top thread, and everything hangs in order.
! Trusting word order alone. In "The man was bitten by the dog" the man comes first, and still he is the one who hurts.
? What can I do with the tree? || Pull out facts: company, "bought", company. A bag of words cannot say who bought whom.
@ Which word is the root in "My sister sold her car"? | sold | sister | car | her || The verb holds the sentence together.
@ A bag of words sees no difference between "dog bites man" and "man bites dog". Why? | It forgets who hangs on whom | It cannot read short words | It needs more memory | It only knows verbs || The words are the same, the tree is not.
@ You look for "who bought which company" in the news. What do you read from the tree? | Subject and object of "bought" | The longest word | The first and the last word | All articles in the text || The two that hang on the verb.

=== nl-coref | Who is "she"? Resolving references | 7 | coreference, pronoun, anaphora, mention
> "Anna called Maria because she was ill." People fill in "she" without thinking. A computer has to link each small word to a person.
& flow: find all mentions > compare each with those before > link the best > one chain per person
~~~
people = {"Anna": "f", "Tom": "m", "report": "n", "letter": "n"}
pron = {"she": "f", "her": "f", "he": "m", "him": "m", "it": "n"}
text = (
    "Anna wrote a report . Tom read it and thanked her . she smiled and he left".split()
)
seen, links = [], []
for i, w in enumerate(text):
    if w in people:
        seen.append(w)
    if w in pron:
        fit = [p for p in seen if people[p] == pron[w]]
        links.append((w, fit[-1] if fit else "?"))
print(links)
~~~
This rule takes the last person that fits. It is right surprisingly often, and wrong in just the interesting cases.
% Threads on a pinboard: every "he", "she" and "the boss" gets a thread to one photo.
! Cutting a long text into pieces and losing the names. Piece 7 says "he resigned", and nobody knows who.
? What does this have to do with RAG? || A lot. Put the title and the names in front of each piece, so that "he" has somebody to belong to.
@ What is a chain in this lesson? | All mentions of one person or thing | A list of verbs | Two texts in a row | A row of models || Anna, she, her, the author: one chain.
@ The rule "take the last one that fits" fails with "Anna called Maria because she was ill". Why? | Both fit, only the meaning decides | The sentence is too long | Pronouns must come first | The rule knows no verbs in the past || Who calls, and who is ill? You need knowledge about the world.
@ How do you help a search over text pieces? | Write names and title in front of each piece | Delete all pronouns | Use only short words | Put each word into its own piece || Then "he" is no longer an orphan.

=== nl-wsd | One word, many meanings | 7 | word sense disambiguation, context, Lesk, contextual embedding
> "Bank" can hold money or a river. The words around it decide. Modern models give the word a different vector in each sentence.
& vs: Old word vectors ; one place on the map per word ; money and river mixed | Vectors in context ; a new place in each sentence ; money here, river there
~~~
senses = {
    "money house": {"money", "account", "loan", "pay", "cash", "interest"},
    "river side": {"river", "water", "fish", "grass", "sit", "boat"},
}

def sense(sentence):
    words = set(sentence.lower().split())
    score = {s: len(words & hints) for s, hints in senses.items()}
    return max(score, key=score.get), score

for s in [
    "She went to the bank to pay cash",
    "We sit on the bank and fish in the river",
]:
    print(s, "\n  ->", sense(s))
~~~
% A word is an actor. The costume tells you the role, and the costume is the sentence.
! Looking only at the word in your list. "Cold" in a hospital can be weather, a feeling or an illness.
? Why did the first word vectors have a problem here? || Each word had exactly one place on the map. "Bank" stood somewhere in the middle between money and river, and fitted neither.
@ What decides the meaning of a word? | The words around it | Its length | Its first letter | The dictionary order || Costume and role.
@ Why are vectors in context better? | The same word gets a different vector in each sentence | They are always shorter | They need no training | They know only one meaning per word || So the two banks move apart.
@ You count "Apple" in the news. What must you check first? | Fruit or company? | Large or small letters only | How long the article is | Whether the article has pictures || One name, two things.

=== nl-sent | Happy or angry: reading opinions | 7 | sentiment analysis, aspect, polarity, negation
> One review can praise the food and curse the waiter. So ask not only "good or bad?", but "what is good, what is bad?".
& grid: part ; words ; mood | food ; wonderful, fresh ; good | waiter ; slow, rude ; bad | price ; fair ; good
~~~
good, bad = {"wonderful", "fresh", "fair", "friendly"}, {"slow", "rude", "cold"}
topics = {
    "food": "food",
    "soup": "food",
    "waiter": "service",
    "service": "service",
    "price": "price",
}
review = "The food was wonderful but the waiter was slow and rude . The price is fair . The soup was not cold"
mood = {}
for part in review.lower().replace(" but ", " . ").split(" . "):
    w = part.split()
    topic = next((topics[x] for x in w if x in topics), None)
    s = 0
    for i, x in enumerate(w):
        v = (x in good) - (x in bad)
        s += -v if "not" in w[max(0, i - 2) : i] else v
    mood[topic] = mood.get(topic, 0) + s
print(mood)
~~~
% A school report. One mark for the whole child says little. Marks per subject say what to do.
! Forgetting "not", irony and "but". "Great, broken again" has a good word and a bad mood.
? Do I still count words by hand today? || Rarely. A small model or a language model does it better. But the question stays: which parts, which mood, and who checks a sample?
@ Why look at parts instead of the whole review? | One text can praise and complain at once | Whole reviews are not allowed | Parts are cheaper to print | A computer cannot read a full text || The average of delighted and furious is "okay", and that is wrong.
@ What does "not cold" show? | A small word can turn the mood | Cold is always bad | Reviews need numbers | "Not" is always a complaint || Look at the words before.
@ "Great, broken again." A word list says good. Why? | It cannot see irony | The review is too short | Broken is not a word | It reads from the end || It finds "great" and is happy.

=== nl-qa | Finding the answer in a text | 6 | question answering, extractive, span, SQuAD, exact match
> There are two ways to answer: underline the place in the text, or write a new sentence. The first cannot invent anything.
& vs: Underline ; gives start and end in the text ; cannot invent, cannot combine | Write ; gives its own words ; can combine, can invent
~~~
import re
from sklearn.feature_extraction.text import TfidfVectorizer

text = "The library opens at nine. On Sunday the library is closed. A card costs ten euros per year. Children pay nothing."
parts = re.split(r"(?<=\.)\s", text)
vec = TfidfVectorizer(stop_words="english").fit(parts)

def ask(q):
    s = (vec.transform(parts) @ vec.transform([q]).T).toarray().ravel()
    return parts[s.argmax()] if s.max() > 0.15 else "This is not in the text."

for q in [
    "when does the library open on sunday",
    "what costs a card",
    "who is the director",
]:
    print(q, "->", ask(q))
~~~
% An exam with an open book. You may point at the line, or explain in your own words.
! A system that always answers. The most important answer is sometimes: this is not in the text.
? How do I measure it? || Two numbers. Exact match: is it the same answer, letter by letter? F1 on words: how many words do the two answers share?
@ What can an underlining system never do? | Invent a fact that is not in the text | Find a date | Read long texts | Answer in one second || It only shows places that exist.
@ The question has no answer in the text. What is right? | Say that it is not there | Give the nearest sentence as the answer | Guess politely | Repeat the question in other words || A wrong answer costs more than none.
@ True answer "10 euros", given answer "10 euros per year". What does exact match say? | Wrong | Right | Half right | Nothing at all || Not the same letters. F1 on words would be kinder.

=== nl-ner2 | Marking names letter by letter: BIO | 7 | BIO tags, sequence labelling, CRF, span F1
> To find names, each word gets a letter: B for the beginning, I for inside, O for outside. So you know where "New York" ends and "Times" begins.
& cells: *B-PER* *I-PER* O O *B-LOC* *I-LOC* O *B-LOC* | Marie Curie worked in New York and Paris | three names in eight words
~~~
words = "Marie Curie worked in New York and Paris".split()
true = "B-PER I-PER O O B-LOC I-LOC O B-LOC".split()
pred = "B-PER I-PER O O B-LOC O O B-LOC".split()

def spans(tags):
    out, start = set(), None
    for i, t in enumerate(tags + ["O"]):
        if start is not None and not t.startswith("I"):
            out.add((start, i, tags[start][2:]))
            start = None
        if t.startswith("B"):
            start = i
    return out

a, b = spans(true), spans(pred)
hit = len(a & b)
print([(" ".join(words[s:e]), k) for s, e, k in sorted(b)])
print("words right:", sum(x == y for x, y in zip(true, pred)), "of", len(words))
print(
    "names right:",
    hit,
    "of",
    len(a),
    " precision",
    round(hit / len(b), 2),
    " recall",
    round(hit / len(a), 2),
)
~~~
Seven of eight words are right, and still one of three names is wrong. "New" is not "New York".
% Railway wagons: one locomotive, some wagons, then empty track.
! Counting right words instead of whole names. Most words are O, so a lazy model looks brilliant.
? What does a CRF add? || It looks at the whole chain. An I without a B before it is impossible, and the CRF never says it.
@ What does I-LOC mean? | Inside a place name | The first word of a place | No name | An important letter || B begins, I goes on.
@ Why do we need B at all? | To separate two names that stand side by side | To make the file larger | For bold letters | To mark the last word of a name || "Paris London" is two places, B and B.
@ A model says O for everything and gets 92 percent of the words. What is its recall for names? | 0 | 92 percent | 50 percent | 100 percent || It found not a single name.

=== nl-topics | What is all this text about? Topics | 6 | topic model, LDA, NMF, BERTopic, clustering
> Ten thousand comments and no labels. A topic model finds groups of words that like to appear together. You give them their names.
& flow: comments > count or vectors > groups > look at the top words > you give a name
~~~
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import NMF

docs = [
    "the parcel came late",
    "late delivery and a broken parcel",
    "parcel lost, delivery slow",
    "the app crashes at login",
    "login fails after the update",
    "app update broke my login",
    "refund took three weeks",
    "still waiting for my refund money",
    "money back, refund please",
]
vec = TfidfVectorizer(stop_words="english")
X = vec.fit_transform(docs)
m = NMF(3, random_state=0, max_iter=500).fit(X)
names = vec.get_feature_names_out()
for k, row in enumerate(m.components_):
    print("topic", k, [names[i] for i in row.argsort()[::-1][:4]])
print("comment 5 belongs to topic", m.transform(X)[5].argmax())
~~~
% Sorting a box of buttons without a plan: first by colour, and only then you see what the groups mean.
! Believing in the number of topics. The machine always delivers as many as you ask for, also when it is nonsense.
? What is the modern way? || Turn each text into a vector with a language model, group the vectors, and let a model write a name per group. You still check it.
@ Who gives the topics their names? | You | The computer always knows them | The author of the comments | The file name || The machine gives word lists.
@ How do you choose the number of topics? | Try several and read the word lists | Always ten | As many as there are texts | The largest number that the computer allows || A good number gives lists that you can name.
@ What does a mixed list like "refund, login, parcel" tell you? | Too few topics, things were pressed together | Everything is perfect | The texts are too short to read | The computer is broken || Add a topic and look again.

=== nl-mt | Machine translation: how it works | 7 | machine translation, encoder, decoder, attention, beam search, BLEU, chrF
> One part reads the whole sentence. The other writes the new one, word by word, and looks back at the right place each time.
& flow: read all > look at the fitting words > write one word > look again > done
~~~
import numpy as np

src = ["the", "white", "house"]
tgt = ["la", "maison", "blanche"]
look = np.array([[4.0, 0.2, 1.0], [0.3, 0.8, 5.0], [0.2, 4.5, 0.9]])
w = np.exp(look) / np.exp(look).sum(1, keepdims=True)
print("            " + "  ".join(f"{s:>5}" for s in src))
for t, row in zip(tgt, w):
    print(
        f"{t:>10}  " + "  ".join(f"{x:5.2f}" for x in row),
        " looks at",
        src[row.argmax()],
    )
~~~
French says "house white". Attention jumps over the order without trouble. The old rule-based systems broke here.
% An interpreter with a finger on the speaker's page. The finger does not run in a line, it jumps to what is needed now.
! Trusting a smooth sentence. A model writes fluent sentences even when it dropped a "not". Fluent is not faithful.
? How do I check a language I do not speak? || Translate back, check numbers and names by program, and let a speaker read a sample. Pay special attention to "not".
@ Why did attention help translation so much? | Word order differs between languages | It makes texts shorter | It needs no data | It translates letter by letter || The model looks where it has to.
@ What is more dangerous? | A smooth sentence with the wrong meaning | A clumsy sentence with the right one | A missing comma | A wrong capital letter at the start || Nobody notices it.
@ What does BLEU count? | Shared word groups with a human translation | Grammar mistakes | How long the model needed | How many readers liked the text || A good translation with other words gets a bad score.

=== nl-lowres | Languages with little data | 6 | low-resource, multilingual, back-translation, transfer
> For English there are oceans of text, for many languages a glass of water. Tricks: learn from a neighbour, and make your own data by translating back.
& flow: a lot of text in the small language > translate it into English, roughly > pairs: rough English, clean small language > train English to small language
~~~
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

big = [
    "bueno libro",
    "muy bueno",
    "malo servicio",
    "muy malo",
    "excelente libro",
    "horrible servicio",
]
yb = [1, 1, 0, 0, 1, 0]
small = [
    "moi bo libro",
    "bo servizo",
    "malo libro",
    "excelente servizo",
    "horrible libro",
    "moi malo",
]
ys = [1, 1, 0, 1, 0, 0]
for name, kind, rng in (
    ("whole words", "word", (1, 1)),
    ("letter groups", "char_wb", (2, 4)),
):
    v = TfidfVectorizer(analyzer=kind, ngram_range=rng).fit(big)
    m = LogisticRegression(C=10).fit(v.transform(big), yb)
    print(
        f"{name:14} trained on Spanish, tested on Galician: {m.score(v.transform(small), ys):.2f}"
    )
~~~
% Whoever speaks Spanish understands half of the menu in Portugal.
! Reporting one average over all languages. 90 percent on average can hide 40 percent in the language of your users.
? Why is back-translation clever? || The side that the model should write well is real text by real people. Only the reading side is rough, and that does less harm.
@ What is back-translation for? | Making training pairs out of text in one language | Checking the spelling | Saving memory | Deleting bad sentences || Rough on the reading side, clean on the writing side.
@ Which language helps most to start with Galician? | Portuguese or Spanish | Japanese | Finnish | The one with the longest words || A close relative shares many word parts.
@ A report says "91 percent over 40 languages". What do you ask? | The number for each language | The font of the report | Who chose the name | How many pages it has || The average hides the weak ones.

=== nl-dialog | Conversations with a goal | 6 | dialogue system, intent, slot filling, state tracking
> To book a table a program needs four facts: day, time, people, name. It asks until every box is full.
& grid: box ; what was said ; still open? | day ; Friday ; no | time ; - ; yes | people ; 4 ; no | name ; - ; yes
~~~
import re

need = ["day", "time", "people"]

def read(text, box):
    t = text.lower()
    if d := re.search(r"monday|friday|saturday", t):
        box["day"] = d[0]
    if d := re.search(r"at (\d+)", t):
        box["time"] = d[1]
    if d := re.search(r"for (\d+)|(\d+) people", t):
        box["people"] = d[1] or d[2]
    return box

box = {}
for said in ["A table for 4 on Friday please", "at 7", "sorry, make it Saturday"]:
    read(said, box)
    miss = [n for n in need if n not in box]
    print(
        "You: ",
        said,
        "\nDesk:",
        (
            f"What {miss[0]}?"
            if miss
            else f"So {box['day']} at {box['time']} for {box['people']}. Right?"
        ),
    )
~~~
% A form with a friendly voice.
! Doing something before the last question. Money, dates and orders are read out once more, then comes "Right?".
? Do language models make this old? || The reading, yes: they find "a week from Tuesday" without rules. The boxes stay. They say what is still missing and when it is allowed to act.
@ What is a slot? | A fact that is needed for the task | A place for a memory card | A pause while speaking | The name of the assistant || Day, time, people: the boxes.
@ The guest says "sorry, make it Saturday". What must happen? | Only the day changes | Everything starts again | The table is booked twice | The assistant hangs up || The state remembers the rest.
@ Before booking, the system should... | repeat everything and ask | be silent and book | ask for a password | start with the first box again || One yes saves many wrong bookings.

=== nl-ngram | How surprised is the model? Perplexity | 6 | n-gram, perplexity, smoothing, language model evaluation
> A good language model is rarely surprised. Perplexity says: between how many words does it hesitate at each step?
& bars: pure guessing 1000 | word before 110 | small network 40 | large model 8
~~~
import math
from collections import Counter
train = "the cat sat on the mat the dog sat on the rug the cat ate the fish".split()
V = len(set(train))
one, two = Counter(train), Counter(zip(train, train[1:]))
def p(a, b): return (two[a, b] + .5) / (one[a] + .5 * V)
def perplexity(text):
    w = text.split()
    logs = [math.log(p(a, b)) for a, b in zip(w, w[1:])]
    return math.exp(-sum(logs) / len(logs))
for t in ["the cat sat on the rug", "rug the on sat cat the"]:
    print(f"{perplexity(t):5.1f}  {t}")
~~~
The numbers in the picture above are only an example. What counts is the direction: smaller is better.
% A friend who finishes your sentences. The better she knows you, the less she guesses.
! Comparing two models with different token pieces. One guesses letters, the other words. The numbers do not fit together.
? Why the small extra of 0.5? || Without it, one unseen pair has chance zero, and the whole sentence becomes impossible. Smoothing gives the unknown a crumb.
@ Perplexity 8 means roughly? | It hesitates between 8 words | 8 mistakes per sentence | 8 percent wrong | 8 layers || As if it were throwing a die with 8 sides.
@ Which value is better? | A smaller one | A larger one | Exactly 100 | Every value above 50 || Less surprise.
@ What does smoothing prevent? | Chance zero for unseen pairs | Long sentences | Small models | Errors in the spelling || A crumb for the unknown.

=== nl-phon | The sounds of speech | 6 | phonetics, phoneme, spectrogram, formant, IPA
> Speech is air that trembles. Each sound has its own mix of high and low tones, and you can see it in a picture: the spectrogram.
& flow: air > microphone > cut into 25 ms pieces > which tones are inside? > a picture of time and pitch
~~~
import numpy as np
fs = 8000
t = np.arange(0, .4, 1 / fs)
sound = {"ee (see)": (280, 2250), "ah (car)": (710, 1100), "oo (food)": (310, 870)}
for name, (f1, f2) in sound.items():
    wave = np.sin(2 * np.pi * f1 * t) + .8 * np.sin(2 * np.pi * f2 * t)
    power = np.abs(np.fft.rfft(wave))
    freq = np.fft.rfftfreq(len(wave), 1 / fs)
    top = np.sort(freq[np.argsort(power)[-2:]])
    print(f"{name:10} strongest tones: {top.round(-1).astype(int)} Hz")
~~~
Two strong tones are enough to tell many vowels apart. They come from the shape of your mouth.
% A bottle sounds different when you fill it. Your mouth is a bottle that changes its shape all the time.
! Mixing up letters and sounds. "Though", "tough" and "through" share letters and not the sound.
? Why pieces of 25 milliseconds? || In that time the mouth hardly moves. Shorter, and you cannot measure the tone. Longer, and two sounds melt together.
@ What does a spectrogram show? | Which tones are strong at which time | The letters of a word | How loud the room is allowed to be | The age of the speaker || Time to the right, pitch upwards.
@ What makes "ee" different from "ah"? | The place of the strong tones | The number of letters | The loudness | The language || The mouth has another shape.
@ How many sounds has "ship"? | Three | Four | One | Two || sh, i, p. Two letters, one sound at the start.

=== nl-asr | From sound to text: speech recognition | 6 | ASR, Whisper, WER, word error rate, mel spectrogram
> The machine looks at the picture of the sound and writes the text. How good it is, one number tells: the word error rate.
& flow: sound > picture of tones > network > text > count the errors
~~~
def wer(true, got):
    a, b = true.split(), got.split()
    d = [
        [i + j if i * j == 0 else 0 for j in range(len(b) + 1)]
        for i in range(len(a) + 1)
    ]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            d[i][j] = min(
                d[i - 1][j] + 1,
                d[i][j - 1] + 1,
                d[i - 1][j - 1] + (a[i - 1] != b[j - 1]),
            )
    return d[-1][-1], len(a)

true = "please send fifteen boxes to the north gate"
for got in [
    "please send fifteen boxes to north gate",
    "please send fifty boxes to the north gate",
]:
    e, n = wer(true, got)
    print(f"{e} of {n} words wrong = {e / n:.1%}   {got}")
~~~
Both have the same error rate. One is harmless, the other sends 35 boxes too many.
% Dictation at school: missing, extra and wrong words all count as one mistake.
! Testing with clean studio voices. Your users stand in the kitchen, speak a dialect and have a baby on their arm.
? What helps with names and technical words? || Give the system a list of words it should expect. Most services have a field for it. It is the cheapest improvement of all.
@ What does the word error rate count? | Missing, extra and wrong words | Only spelling mistakes | Seconds of silence | How many people spoke || Divided by the number of true words.
@ Can the rate be over 100 percent? | Yes, with many extra words | No, never | Only in English | Only without a microphone || Every invented word counts, too.
@ Two systems have 12 percent. How do you choose? | Look at which words are wrong | Take the first one | Toss a coin | Take the one with the longer name || Numbers and names hurt more than "the".

=== nl-tts | Giving a voice to text | 6 | text to speech, prosody, vocoder, SSML, voice cloning
> First the text becomes sounds, then a melody, then a wave. The melody makes the difference between a robot and a person.
& flow: "Dr. Lee, 5 pm" > words: doctor lee, five p m > sounds > melody and pauses > wave
~~~
import re

small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
tens = "twenty thirty forty fifty sixty seventy eighty ninety".split()

def num(n):
    n = int(n)
    if n < 20:
        return small[n]
    if n < 100:
        return tens[n // 10 - 2] + ("" if n % 10 == 0 else " " + small[n % 10])
    return small[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num(n % 100))

def speak(t):
    t = t.replace("Dr.", "doctor").replace("%", " percent").replace(" kg", " kilograms")
    return re.sub(r"\d+", lambda m: num(m[0]), t)

print(speak("Dr. Lee lost 12% in 145 days, now 68 kg"))
~~~
% Reading aloud to a child. Whoever reads every word at the same height puts everybody to sleep.
! Using a real person's voice without a clear yes from this person. In many places that is forbidden, and it is wrong everywhere.
? Why do voices stumble over "2/3"? || Is it two thirds, the second of March or two of three? The text alone does not say. Write it out before you send it to the voice.
@ What is prosody? | Melody, stress and pauses | The spelling | The file format | The volume of the room || How it is said, not what is said.
@ What comes first? | Turning numbers and short forms into words | Making the wave | Choosing the colour | Compressing the file || Nobody can speak "%".
@ You want your boss's voice for a greeting. What do you need? | His clear permission | A better microphone | Only a recording from the internet | Two hours of silence || A voice belongs to a person.

=== nl-diar | Who spoke when? | 6 | diarization, voice activity, speaker embedding, clustering
> In a meeting, text alone is not enough. A second system cuts the sound into pieces and asks: is this the same voice as before?
& flow: find speech > cut into pieces > a vector per voice piece > group them > "speaker 1, speaker 2"
~~~
import numpy as np
from sklearn.cluster import AgglomerativeClustering

rng = np.random.default_rng(1)
voice = {
    "A": rng.normal(0, 1, 16),
    "B": rng.normal(0, 1, 16),
    "C": rng.normal(0, 1, 16),
}
who = list("AABBACCBA")
X = np.array([voice[w] + rng.normal(0, 0.35, 16) for w in who])
X /= np.linalg.norm(X, axis=1, keepdims=True)
g = AgglomerativeClustering(
    n_clusters=None, distance_threshold=0.6, metric="cosine", linkage="average"
).fit_predict(X)
print("true: ", " ".join(who))
print("found:", " ".join(map(str, g)), " speakers:", len(set(g)))
~~~
The system finds "speaker 0" and "speaker 1". It does not know the names. You add them.
% Listening with closed eyes. You do not know the people, and still you notice when another one speaks.
! Forgetting to ask. Recording people and keeping their voice patterns needs their agreement. A voice pattern is like a fingerprint.
? What is the hardest part? || People who talk at the same time. And short words like "yes": too little sound to know the voice.
@ What does diarization answer? | Who spoke when | What was said | Whether it is true | Which language is prettier || The text comes from another system.
@ Why did we not give the number of speakers? | It is often not known, a distance limit decides | The computer refuses numbers | There are always two | It would make the file larger || Those who are nearer than the limit belong together.
@ Which piece is hardest to assign? | A short "yes" | A long story | A loud sentence | A slow sentence without pauses || Half a second gives little voice.

=== nl-bertscore | Is it the same in other words? BERTScore | 6 | BERTScore, reference, semantic similarity, evaluation
> BLEU counts the same words. BERTScore asks: is there a word with a near meaning? So "physician" may stand for "doctor".
& vs: BLEU ; same words only ; quick, strict ; doctor and physician: 0 | BERTScore ; near vectors ; kinder ; doctor and physician: high
~~~
import numpy as np

v = {
    "the": [1, 0, 0, 0],
    "doctor": [0, 1, 0.1, 0],
    "physician": [0, 0.95, 0.2, 0],
    "left": [0, 0, 1, 0],
    "went": [0, 0.1, 0.8, 0.2],
    "away": [0, 0, 0.7, 0.3],
    "banana": [0, 0, 0, 1],
}

def m(s):
    a = np.array([v[w] for w in s.split()], float)
    return a / np.linalg.norm(a, axis=1, keepdims=True)

def score(ref, got):
    s = m(ref) @ m(got).T
    r, p = s.max(1).mean(), s.max(0).mean()
    return round(2 * p * r / (p + r), 2)

ref = "the doctor left"
for got in ["the doctor left", "the physician went away", "the banana left"]:
    same = len(set(ref.split()) & set(got.split()))
    print(f"{got:24} same words {same}   score {score(ref, got)}")
~~~
% Two cooks with the same dish and different names on the menu.
! Using it to check facts. "The dose is 5 mg" and "the dose is 50 mg" are near neighbours for this score, and one can kill.
? Which score should I take? || Several, and people. A score is good for "did the new version get worse?", and bad for "is this text good?".
@ What does BERTScore compare? | Vectors of words in context | Letters | Only the length | File names || Near in meaning gives a high value.
@ Where is it blind? | A wrong number in the right sentence | Different words with the same meaning | Long texts in general | Synonyms || 5 and 50 look alike to it.
@ What is a reference? | A good answer written by a person | The web address | The name of the model | The largest model that exists || You compare with it.

=== nl-style | Easy to read? Measuring and simplifying | 6 | readability, Flesch, plain language, simplification
> Long sentences and long words make a text hard. You can measure both, and you can change both.
& vs: Hard ; Upon completion of the aforementioned procedure, remuneration will be effected. | Easy ; When you are done, we pay you.
~~~
import re

def syll(w):
    return max(1, len(re.findall(r"[aeiouy]+", re.sub(r"e$", "", w.lower()))))

def flesch(t):
    s = max(1, len(re.findall(r"[.!?]", t)))
    w = re.findall(r"[A-Za-z]+", t)
    return 206.835 - 1.015 * len(w) / s - 84.6 * sum(map(syll, w)) / len(w)

for t in [
    "Upon completion of the aforementioned procedure, remuneration will be effected.",
    "When you are done, we pay you. It takes two days.",
]:
    print(round(flesch(t)), t)
~~~
On this scale more is easier. From about 60 on, most adults read without effort.
% A path in the forest. Long words are roots, long sentences are hills.
! Writing for the number. "It is. It was. It did." has a top score and says nothing.
? How do I simplify with a language model? || Tell it who reads, how long a sentence may be, and what must not get lost: numbers, conditions, warnings. Then compare both texts line by line.
@ What makes a text hard in this formula? | Long sentences and long words | Many commas | Small letters | The topic || Exactly these two things are counted.
@ What must a simple version never lose? | Conditions and warnings | Foreign words | The passive | The first draft || "Not with alcohol" stays, however short the text becomes.
@ A text has 25 points. What does it mean? | Very hard to read | Very easy | 25 words | A quarter is wrong || On this scale more is easier.

=== nl-spell | Did you mean ...? Repairing typing errors | 6 | edit distance, noisy channel, spelling correction, autocomplete
> Two questions repair a word: how near is it to what was typed? And how often do people use it?
& flow: "teh" > words one step away: the, tea, ten > times how often they are used > the
~~~
from collections import Counter

words = Counter(
    {
        "the": 5000,
        "tea": 60,
        "ten": 300,
        "then": 700,
        "their": 500,
        "there": 650,
        "receive": 40,
    }
)
abc = "abcdefghijklmnopqrstuvwxyz"

def near(w):
    s = [(w[:i], w[i:]) for i in range(len(w) + 1)]
    out = {a + b[1:] for a, b in s if b}
    out |= {a + b[1] + b[0] + b[2:] for a, b in s if len(b) > 1}
    out |= {a + c + b[1:] for a, b in s if b for c in abc}
    return out | {a + c + b for a, b in s for c in abc}

def fix(w):
    if w in words:
        return w
    c = [x for x in near(w) if x in words] or [w]
    return max(c, key=lambda x: words[x])

print({w: fix(w) for w in ["teh", "thier", "recieve", "tne", "xyzzy"]})
~~~
% A friend reads your message, smiles and knows what you meant.
! Repairing names. "Mr. Tehn" does not want to become "Mr. The". Leave unknown words with capital letters alone.
? What can this method not repair? || "I have too dogs." Every word exists. Only the sentence shows that "two" was meant, and for that you need a model that reads the sentence.
@ Which two things decide? | How near and how frequent | How long and how pretty | Colour and size | Only the first letter || Near, but rare words lose.
@ "form" was typed, "from" was meant. Does the word list notice? | No, both words exist | Yes, always | Only at the start of a sentence | Yes, because of the length || It needs the sentence.
@ How many steps from "thier" to "their"? | One, two letters swapped | Three | None | Five || Swapping neighbours counts as one step here.

=== nl-pipeline | Which tool for which language task? | 8 | spaCy, transformers, LLM, distillation, cost
> Start with the smallest thing that works: a rule, a small model, a fine-tuned model, a large model. The large one is often the teacher of the small one.
& grid: task ; first try ; why | order number in a mail ; a pattern ; always the same form | kind of mail, 2 million a day ; small model ; cheap and quick | 30 rare questions a day ; large model ; no training needed | names in contracts ; tuned model ; must be exact
~~~
jobs = [
    ("order numbers", 2_000_000, "rule"),
    ("sort mails", 2_000_000, "small"),
    ("sort mails", 2_000_000, "large"),
    ("rare questions", 30, "large"),
]
cost = {"rule": 0.0, "small": 0.00001, "large": 0.002}
for name, n, tool in jobs:
    print(f"{name:15} {n:>9,} a day  {tool:5}  {n * cost[tool]:>9,.2f} a day")
~~~
The prices are invented, the distance between them is not. Between small and large lies often a factor of a hundred and more.
% You do not call a crane to hang a picture.
! Sending everything to the largest model because it was quick to build. The bill comes in the second month.
? How does the large one teach the small one? || Let it label 5,000 examples, check 300 of them yourself, and train a small model on them. Then the small one does the daily work.
@ You need the date from a fixed form. What first? | A pattern | The largest model | A new network | A survey among the users || The form never changes, so a rule is enough.
@ When is a large model the best start? | Few requests and no labels | Billions of simple requests | When it must be free | When no internet is allowed at all || It works at once, and few requests cost little.
@ What do you do before training on labels from a large model? | Check a sample by hand | Delete the text | Double the data by copying | Nothing at all || A pupil learns the mistakes of the teacher, too.

=== nx-unicode | Letters that look the same and are not | 3 | Unicode, normalisation, NFC
> é can be one sign or two: e plus accent. They look alike and are not equal. Bring them to one form first.
& cells: é | e + accent | same to the eye, different for the program
~~~
import unicodedata as u
a, b = "caf\u00e9", "cafe\u0301"
print(a == b, len(a), len(b), u.normalize("NFC", a) == u.normalize("NFC", b))
~~~
"café" can be written with 4 signs or with 5. On the screen they are twins, for the program they are strangers. A list with "José" from one system does not find "José" from another. NFC joins letter and accent, NFD takes them apart. Choose one and use it at the entrance, for texts and for search words alike. Then look for hidden guests: a space that does not break (often from web pages), a zero-width sign, curly apostrophes in "don’t". If a word is not found although you can see it, print «[hex(ord(c)) for c in word]». Then you see who is really in there.
% Twins with different passports.
! Cleaning with [a-z]: then "José" becomes "Jos".
? What is there besides? || Odd spaces, two kinds of apostrophe, invisible signs from web pages.
@ Two words look equal, == says False. First step? | Normalise | Delete one | Restart | Larger font || Bring both to one form.
@ You see "don't" in the text, but the search does not find it. What is likely? | Another kind of apostrophe | The word is too short | Search is broken | A missing space || Curly and straight ones are different signs.
=== nx-casefold | Is "US" the same as "us"? | 3 | lowercasing, information loss
> Small letters join "The" and "the", but lose "US" and "Apple". For search good, for names bad.
& vs: Make small ; search, topics | Leave ; names, feelings, large models
For counting topics it is good if "The" and "the" are one word. But "US" is a country and "us" is we, "Apple" sells phones and "apple" grows on trees, and "MAY" can be a month. So decide by the task. Search: make everything small, on both sides. Finding names: leave the capitals, they are the best clue. Modern models come in two kinds, "cased" and "uncased", and the small version makes everything small by itself. Whatever you do in training, do the same later. If users write everything in capitals when they are angry, that is information too.
% Taking the name tags off at a party.
! Making everything small out of habit, also before BERT-cased.
? And German? || There capital letters mark nouns. Something is lost.
@ For which task do you keep capitals? | Finding names | Word cloud | Simple search | Counting words || They are a strong clue.
@ Your users type names in small letters: "anna from oslo". The model was trained on newspapers. What happens? | It misses many names | It finds more | Nothing changes | It crashes || It has learned that names begin with a capital letter.
=== nx-sentsplit | Where does a sentence end? | 3 | sentence segmentation, abbreviations
> Not at each full stop: "Dr. Li paid 3.50 dollars." has one end and three dots.
& cells: Dr *.* Li paid 3 *.* 50 dollars *.* | only the last one ends the sentence
~~~
import re
t = "Dr. Li paid 3.50 dollars. She left. Was it late?"
print(re.split(r"(?<=[.?!]) (?=[A-Z])", t))
print(re.split(r"(?<!Dr\.)(?<=[.?!]) (?=[A-Z])", t))
~~~
The first rule says: after a full stop and before a capital letter the sentence ends. It cuts "Dr." from "Li". The second one makes an exception for "Dr." and works, until "Prof.", "St." or "Inc." come. So real tools have long lists or have learned it from examples. spaCy, NLTK and pysbd do it well for clean texts. In chats without any signs you have to cut by line or by pause. Why does it matter? Many steps work sentence by sentence: translation, summaries, cutting for search. If a sentence is torn in two, both halves lose their sense. Look at the 20 shortest results: mistakes gather there.
% A red light and a tail light: not everything red means stop.
! Trusting it on chats without any full stops.
? What do real tools do? || They know lists of abbreviations or have learned it from examples.
@ "He works at Yahoo! today." How many sentences? | 1 | 2 | 3 | 0 || The sign belongs to the name.
@ How do you find mistakes quickly? | Look at the shortest and longest pieces | Read everything | Count the letters | Trust the tool || "Dr." alone or half a page in one piece shows them at once.
=== nx-stopw | Small words, big effect | 3 | stop words, negation
> the, a, of: gone for counting topics. But "not" is on many lists as well, and then "not good" is "good".
& vs: Before ; this film is not good | After ; film good
~~~
stop = {"this", "is", "the", "not", "a"}
print([w for w in "this film is not good".split() if w not in stop])
~~~
"this film is not good" becomes "film, good". For the question "what is it about?" this is fine: film. For "did she like it?" it is a disaster. So look into the list before you use it, and take out not, no, never, without. Also "who" and "to be" disappear, and then you no longer find the band The Who or Hamlet. Transformers should get all the small words, because they learned grammar from them. TF-IDF needs no list either. It gives words that stand everywhere a tiny weight by itself. So today such lists are mostly good for word clouds and simple counts.
% Throwing out packing paper, and with it the instructions.
! Deleting for transformers. They need the small words.
? When does it help? || Word clouds, simple counts, old search engines.
@ Which word must stay for opinions? | not | the | of | a || It turns the meaning.
@ Which task suffers most from deleting stop words? | Finding opinions | Counting topics | A word cloud | Counting letters || "not" and "never" are gone.
=== nx-bow | A bag of words | 3 | bag of words, document vectors
> Forget the order, count the words. Each text becomes a row of numbers.
& grid: ; cat ; dog ; bites | text 1 ; 1 ; 1 ; 1 | text 2 ; 0 ; 2 ; 1
~~~
from collections import Counter
print(Counter("dog bites man".split()) == Counter("man bites dog".split()))
~~~
"dog bites man" and "man bites dog" have the same words, so for this method they are the same text. That sounds stupid, and for news it would be. But for the question "is this about sport or cooking?" the order hardly matters: goal, team and referee are enough. Each word becomes a column, each text a row, and nearly all cells are 0. Such tables are stored in a thin form that notes only the hits. Afterwards, any simple model can work on it, and you can see which words decided. This is what makes it good as a first step and for explaining.
% Tipping a letter into a bag and counting the snippets.
! For anything where order matters.
? Why does one still use it? || Quick, explainable, and amazingly good at sorting texts by topic.
@ What is lost? | The order | The number | The words | The length || Dog and man are swapped.
@ Which question can a bag of words not answer? | Who bit whom? | Is it about animals? | Is the word dog in it? | How long is the text? || For that you need the order.
=== nx-ngramfeat | Two words together: bigrams | 3 | n-grams, features
> "not good", "New York", "credit card": pairs bring back a bit of order.
& cells: *not good* | *New York* | *credit card* | pairs that mean more than their parts
~~~
w = "the food was not good".split()
print(list(zip(w, w[1:])))
~~~
"the food was not good" becomes four pairs: the food, food was, was not, not good. In a bag of single words "good" would speak for the food. The pair "not good" tells the truth. "New York" and "credit card" also mean more than their parts. The price: 10,000 words can form a hundred million pairs. Most of them appear once, so keep only those with at least five hits. Three words in a row seldom help. For whole words, 1 and 2 together are a good standard. In scikit-learn: «TfidfVectorizer(ngram_range=(1, 2), min_df=5)».
% Seeing a couple instead of two strangers.
! The number of columns explodes. Keep only those that appear at least 5 times.
? And three? || Seldom worth it for whole words. For letters, groups of 3 to 5 are strong.
@ How many pairs has a sentence of 8 words? | 7 | 8 | 16 | 56 || One fewer.
@ Why keep only pairs that appear at least five times? | Rare ones are too many and teach nothing | They are wrong | They are too long | Five is a rule of grammar || With one example a model only learns it by heart.
=== nx-charngram | Letters in threes: strong against typos | 3 | character n-grams, language identification
> "recieve" and "receive" share most groups of letters. So similar words lie close, also with mistakes.
& cells: rec eci cie *iev* *eve* | rec ece cei eiv ive
~~~
g = lambda w, n=2: {f"_{w}_"[i:i + n] for i in range(len(w) + 3 - n)}
def same(a, b): return round(len(g(a) & g(b)) / len(g(a) | g(b)), 2)
print(same("recieve", "receive"), same("receive", "banana"))
~~~
"recieve" is misspelled. For a model with whole words it is a stranger. Cut into pairs of letters, re, ec, ci, ie, ev, ve, it shares many with "receive": re, ec, ve and the edges. The likeness is 0.45, against 0.0 for banana. So typing mistakes, endings (walk, walked) and names such as Meier and Meyer lie close together. fastText builds word vectors from such pieces, so it can say something about words it never saw. The price is a very long list of groups. With hashing, they are put into a fixed number of drawers, and it hardly matters that two groups sometimes share one.
% Recognising a song from three notes.
! Longer texts bring millions of groups. Use hashing.
? What else is it good for? || Which language is it? "sch" is German, "ão" Portuguese.
@ What helps against typing mistakes? | Groups of letters | Whole words | Sentences | Topics || Most groups stay right.
@ Why is a sign such as _ put at the edges of the word? | The start and end of a word are clues too | It looks better | To make it longer | Letters need company || "_un" at the start is something else than "un" in the middle.
=== nx-tfidfidea | Often here, rarely elsewhere: TF-IDF | 3 | TF-IDF, weighting
> A word is important for a text if it stands often in it and seldom in others.
& bars: the 0 | game 40 | goalkeeper 95
~~~
from sklearn.feature_extraction.text import TfidfVectorizer

D = ["goalkeeper saved the game", "the game was long", "the soup was hot"]
v = TfidfVectorizer()
X = v.fit_transform(D)[0].toarray()[0]
print(
    sorted(
        ((round(float(x), 2), w) for w, x in zip(v.get_feature_names_out(), X) if x),
        reverse=True,
    )
)
~~~
Three texts. "the" stands in all of them, "game" in two, "goalkeeper" in one. How well does a word describe text 1? Often in it is good, often elsewhere is bad. So goalkeeper and saved get 0.58, game 0.44 and "the" 0.35. With only three texts "the" still has some weight. With a million it would sink to nearly nothing. No list of stop words is needed. Each row is brought to length 1, so that long texts have no advantage. Learn the rarity only on the training texts and use the same numbers for new ones, or the test has already whispered something.
% The spice, not the salt, tells you which dish it is.
! Learning the weights on all texts, test included.
? Is it out of date? || As a first attempt it is still hard to beat: one minute of work.
@ A word stands in each text. Its weight? | Nearly nothing | Very high | 1 | 100 || It distinguishes nobody.
@ A word stands in only one of 10,000 texts, and it is a typing mistake. What weight does it get? | A high one, although it is worthless | None | A medium one | A negative one || That is why one leaves out words that appear only once.
=== nx-textbaseline | Three lines that beat many projects | 3 | baseline, logistic regression, text classification
> TF-IDF plus logistic regression. Trained in a second, explained in a minute. First this, then larger.
& flow: texts > TF-IDF > logistic regression > score to beat
~~~
from sklearn.pipeline import make_pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

X = [
    "great film",
    "loved it",
    "so boring",
    "waste of time",
    "really great",
    "boring and long",
]
y = [1, 1, 0, 0, 1, 0]
m = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(X, y)
print(m.predict(["great but long", "a boring waste"]))
~~~
Six short reviews, three good, three bad. TF-IDF turns them into numbers, logistic regression gives each word a weight: great plus, boring minus. "great but long" comes out as good, "a boring waste" as bad. It takes three lines and a second. With 1,000 real examples it often reaches 85 to 90 percent of what is possible. Now a large model has to prove that it is worth its price. Look at the ten strongest words on each side. If "Tuesday" stands there, the data have a hole. Add pairs of words, «ngram_range=(1, 2)», and "not good" gets its own weight.
% First the bicycle, then see if you need a truck.
! A large model for 0.5 points more, without knowing it.
? When does it lose? || Irony, long sentences with turns, few examples.
@ What do you build first? | The simple one | The largest | None | Three at once || Then you know what "better" means.
@ The strongest word for "bad" is the name of a branch. What do you suspect? | Bad reviews came mainly from there in the data | The word is rude | A bug in Python | Nothing || The model has learned a place and not an opinion.
=== nx-w2videa | You know a word by its neighbours | 3 | word2vec, distributional hypothesis
> Words that stand between the same others get similar numbers. Nobody explained their meaning.
& hub: ? > drink a cup of, hot, with milk, in the morning
~~~
from collections import Counter

t = "drink hot tea now . drink hot coffee now . drive fast car now".split()
ctx = lambda w: Counter(
    x for i, v in enumerate(t) if v == w for x in t[max(0, i - 2) : i + 3] if x != w
)
print("tea and coffee share:", set(ctx("tea")) & set(ctx("coffee")))
print("tea and car share:", set(ctx("tea")) & set(ctx("car")))
~~~
"drink hot tea now", "drink hot coffee now", "drive fast car now". Nobody said that tea and coffee are related, but both stand between "drink hot" and "now". The car shares only "now". A small network does this with billions of words: guess the neighbours of a word. For that it gives words with the same neighbours similar numbers. Later the numbers are kept and the guessing is thrown away. The weak point: hot and cold also have the same neighbours, so opposites lie close together. And each word has a single place, so the bank with money and the bank of a river lie in the middle between both.
% Tell me who your friends are.
! Opposites lie close: hot and cold have the same neighbours.
? And "bank"? || One word, one place: money and river mixed. Newer models give a new place in each sentence.
@ Why are tea and coffee near each other? | They stand in the same surroundings | Same first letter | Same length | Somebody said so || Neighbours decide.
@ Why do "hot" and "cold" lie close together? | They stand between the same words | They mean the same | A bug | They have equally many letters || "The tea is ..." fits both.
=== nx-analogy | King minus man plus woman | 3 | analogies, bias in embeddings
> Directions have a meaning. The same step leads from man to woman and from king to queen, and also from doctor to nurse.
& plot: x; y | man to king: 1,1 1,3 | woman to queen: 3,1 3,3
~~~
import numpy as np

E = {
    k: np.array(v, float)
    for k, v in dict(
        man=(1, 1), woman=(3, 1), king=(1, 3), queen=(3, 3), cat=(6, 0)
    ).items()
}
t = E["king"] - E["man"] + E["woman"]
print(
    min(
        (k for k in E if k not in ("king", "man", "woman")),
        key=lambda k: np.linalg.norm(E[k] - t),
    )
)
~~~
Go from man to king: two steps up. Take the same steps from woman, and you land at queen. So directions have a meaning: one for "royal", one for "female", one for "past", one for "capital of". Paris minus France plus Italy lands near Rome. It is a nice picture, but the famous examples were chosen, and many others fail. The program also leaves out the three question words, or the answer would often be "king" itself. The same directions carry prejudices: "doctor" leaned towards man and "nurse" towards woman, because the texts were like that. Whoever builds with such numbers builds that in too, so test for it.
% "Two streets on and turn left" works from many places.
! The prejudices of the texts are in there as well.
? Does it always work? || Only for some relations. The famous examples were chosen.
@ Why does "doctor" lean to "man" in old embeddings? | The texts were like that | It is true | Mistake in calculating | Chance || It learns the world as it was written.
@ What does it show that "doctor" minus "man" plus "woman" once gave "nurse"? | The texts held this prejudice | Women are nurses | The mathematics is wrong | A typing mistake || The numbers mirror what was written.
=== nx-sentvec | One arrow for a whole sentence | 3 | sentence embeddings, pooling
> Mean of all word arrows, or a model trained so that same meanings lie close. The second is much better.
& flow: sentence > model > mean over the words > one arrow > compare
~~~norun
from sentence_transformers import SentenceTransformer
m = SentenceTransformer("all-MiniLM-L6-v2")
v = m.encode(["How do I reset my password?", "I forgot my login"], normalize_embeddings=True)
print(v[0] @ v[1])
~~~
"How do I reset my password?" and "I forgot my login" share hardly a word but mean nearly the same. A model for sentences puts them close together. It was trained with pairs: these two belong together, those do not. If you simply take the mean over raw BERT, all sentences look alike, around 0.8, and nothing can be told apart. With such vectors you can search by meaning, find doubles and form groups. Test with 50 pairs of your own. Also ask it hard ones: "I can log in" and "I cannot log in" often lie close, because such models are weak with "not".
% The gist of a letter instead of all its words.
! Raw BERT without extra training: all sentences look alike.
? What do I look for when choosing? || Your language, the longest text, and 50 own pairs as a test.
@ What were such models trained with? | Pairs that mean the same | Single letters | Pictures only | Dictionaries only || So that these come together.
@ "I can log in" and "I cannot log in" get a likeness of 0.93. What do you learn? | The model hardly notices "not" | They mean the same | The sentences are too short | All is well || Do not use it alone where the opposite matters.
=== nx-ctxembed | A bank is not a bank | 3 | contextual embeddings, BERT
> In a transformer a word gets its numbers only in its sentence. Money and river are now far apart.
& vs: Old ; bank = one place | New ; "bank loan" here, "river bank" there
In old models "bank" had one fixed place, somewhere between money and water. In a transformer it starts there, too, but then it looks at its neighbours. "loan" pulls it to money, "river" to water. After twelve rounds the two banks lie far apart. So the same word has another vector in each sentence, even twice in one sentence. That is why you cannot make a dictionary out of such a model: it needs the sentence. If you want the vector of a word, give it the sentence and take the place of the word, for cut words the mean of the pieces. Middle layers often know the meaning best.
% A chameleon.
! Saving one vector per word out of a dictionary from such a model. It needs the sentence.
? How does it come about? || Each word looks at the others and takes something from them.
@ "Bank" twice in one sentence with two meanings. How many arrows? | Two | One | None | Four || One per place.
@ You put only the single word "bank" into such a model. What do you get? | A vague mixture | Money | River | An error || Without neighbours it cannot decide.
=== nx-mlm | Learning with gaps: BERT | 3 | masked language modelling
> 15 of 100 words are covered. It guesses them from both sides. Millions of times.
& cells: The *[?]* barked at the postman | before and after help to guess
Cover "dog" in "The dog barked at the postman". You can guess it from "barked", which comes after the gap. BERT does this with 15 of 100 words, millions of times, and nobody has to write labels. To guess well, it must learn grammar and a lot about the world. Afterwards one puts a small layer on top and trains it with a few thousand examples: spam or not, where is the name. It cannot tell stories, because it always needs both sides. For sorting and searching it is still a good choice: 100 million weights, a few milliseconds, runs without a large card. A modern version is called ModernBERT.
% Filling the gaps in a language course.
! Expecting it to write texts. It fills gaps, it does not tell stories.
? What is it good for today? || Sorting, finding names, searching: quick, small, cheap.
@ What does BERT see when guessing? | The words on both sides | Only those before | Only those after | Nothing || That is its strength.
@ Why does BERT need no labels in the first training? | The covered word is the answer | People wrote them | It guesses them | Labels are secret || The text itself brings question and answer.
=== nx-gptvsbert | Reader or writer? | 3 | encoder, decoder, model families
> BERT reads everything and judges. GPT reads up to here and writes on. T5 reads one text and writes another.
& grid: family ; good for | reader ; sorting, searching | writer ; chatting, everything with text | both ; translating
BERT looks at all words of a sentence at once, left and right. So it is good at judging: spam or not, where is a name, do two sentences mean the same. It is small and answers in milliseconds. GPT sees only what came before and writes the next word. So it can write, and with a good prompt it can judge too. T5 and its relatives read with one half and write with the other, which fits translation. For ten million mails a day a small reader costs a few dollars, a large writer thousands. For a new task without examples, begin with the writer and let it make labels for the reader.
% Proofreader, author, interpreter.
! A huge writer for "spam or not?" with 10 million mails a day.
? Why has the writer nevertheless won? || One model for everything, by prompt alone. Convenience counts.
@ 10 million short texts a day in 3 drawers. What do you take? | A small reader | The largest writer | An interpreter | People only || Quick and cheap.
@ You want to sort mails, but have no labels. A good plan? | A large model labels some thousand, then you train a small one | A small one without labels | Wait | Only a large one for ever || The large one is the teacher, the small one does the daily work.
=== nx-chunks2 | A long text is cut: where? | 3 | chunking, sliding window, overlap
> Models read only so much. Cut at sentences, with some overlap, and put the results together.
& cells: 1 2 3 *4* | *4* 5 6 *7* | *7* 8 9 | 4 and 7 are read twice
~~~
s = [f"s{i}" for i in range(1, 11)]
size, over = 4, 1
print([s[i : i + size] for i in range(0, len(s) - over, size - over)])
~~~
Ten sentences, pieces of four, one sentence overlap: 1 to 4, 4 to 7, 7 to 10. Sentence 4 and 7 are read twice. If the answer needs sentences 4 and 5, they stand together in the second piece. Without overlap, the cut would lie between them. How large? For sorting a long text take what the model can read. For search take smaller pieces, 200 to 500 words, so that a hit is precise. Never cut inside a sentence, a table or a list. Afterwards the results must be joined. For "is there a complaint in it?" one hit is enough, so take the strongest. For "what is the topic?" take the mean.
% Cutting a loaf without cutting the raisins.
! Cutting in the middle of a sentence.
? How do I join for "which topic"? || Mean over the pieces, or the strongest one. Try both.
@ Why overlap? | What lies on the border is whole once | More tokens | Prettier | For the count || Otherwise the answer is torn apart.
@ "Is there a complaint anywhere in this long mail?" How do you join the pieces? | Take the strongest piece | Take the mean | Take the last | Take the shortest || One clear complaint must not be watered down by nine calm pieces.
=== nx-ner-rules | Finding names without a model | 3 | regex, gazetteer, rule-based NER
> Dates, amounts, order numbers: patterns. Cities, products: lists. A model only for the rest.
& tree: What? > fixed form: pattern ; What? > known list: look up ; What? > open: model
~~~
import re

t = "Order A-1042 for Oslo on 2026-12-24, 49.90 EUR"
print(
    re.findall(r"[A-Z]-\d+", t),
    re.findall(r"\d{4}-\d\d-\d\d", t),
    re.findall(r"[\d.]+ EUR", t),
    [c for c in ("Oslo", "Rome") if c in t],
)
~~~
An order number such as A-1042 always looks the same, so a pattern finds it in a microsecond and never invents one. A date like 2026-12-24 as well. Cities stand in a list, but careful: "Nice" and "Reading" are cities too, so ask for a capital letter or a word such as "in" before it. Only for the open rest, new firms and people, do you need a model. If both find something, the rule wins, because it is surer. Rules also help the model: let them label 10,000 texts and correct a sample. And patterns check things: an IBAN has a check digit, so you can see typing mistakes at once.
% A ruler for straight things, hands for the rest.
! Lists with everyday words: "Nice" is a city, too.
? Can both work together? || Yes: rules first, the model for the rest, rules win on conflict.
@ Which one is a job for a pattern? | IBAN numbers | Names of persons | Feelings | Topics || Fixed form.
@ Which one needs a model rather than a pattern? | Names of new companies | Dates | Mail addresses | Amounts in EUR || They have no fixed form and stand in no list.
=== nx-relext | Who works for whom? Relations | 3 | relation extraction, knowledge graph
> First the names, then the connection between two of them. Out come triples: person, works for, company.
& flow: "Li joined Acme in 2020" > Li, Acme > (Li, works for, Acme, since 2020)
~~~
import re
t = "Li joined Acme in 2020. Ana joined Zeta in 2024."
print(re.findall(r"(\w+) joined (\w+) in (\d{4})", t))
~~~
"Li joined Acme in 2020." First you find the names, Li and Acme. Then you ask what connects them: works for, since 2020. This gives a row of three: Li, works for, Acme. A pattern catches this one sentence form. "Acme has hired Li" needs another pattern, and "Li did not join Acme" would be caught wrongly. So today one gives a model a fixed list of relations and asks for the row and for the sentence it comes from. Then you can check each row. Many rows together form a network, and you can ask: who worked at the same firm in the same year?
% Threads between pins on a detective's wall.
! "Li did not join Acme." The names are there, the relation is not.
? How today? || Large models with a fixed form and the source sentence next to each triple.
@ What is a triple? | Two things and their relation | Three names | Three sentences | A number || From whom, what, to whom.
@ Why save the sentence beside each row? | So that anybody can check it | To save memory | For the colour | It is longer || A wrong relation is then found in seconds.
=== nx-aspect | Good food, slow waiter | 3 | aspect-based sentiment
> One review, two opinions. Ask separately for each thing.
& grid: thing ; opinion | food ; good | service ; bad | price ; not mentioned
"Tasty, but we waited an hour." One mark for all would be "medium", and the owner learns nothing. Ask per thing: food good, service bad, price not mentioned. Over 500 reviews you see: food 4.6, service 2.9, since March 2.4. Now somebody can act. Fix the list with the owner: food, service, price, noise, cleanliness. "Not mentioned" is important, or silence is counted as praise. A language model does this well with the list and three examples, one of them hard: "The soup was cold when it finally came" is about food and service. Let it copy the words for each mark, so that you can check it.
% A school report has several marks.
! One total mark: 3 of 5. Nobody knows what to repair.
? Where do the things come from? || From a fixed list that the owner can act on.
@ "Tasty, but we waited an hour." What do you store? | Food good, service bad | Neutral | Good | Bad || Two things, two marks.
@ Why do you need "not mentioned"? | Silence is neither good nor bad | It fills the table | It is shorter | Models like it || Otherwise a missing word about the price counts as an opinion.
=== nx-sarcasm | "Great, late again": irony | 3 | sarcasm, limits of sentiment
> Words say yes, the situation says no. Without knowing the world this is hard, for people, too.
& vs: Words ; great, thanks | Meaning ; furious
"Great, late again." All words are friendly, the meaning is angry. You know it because being late is bad. A simple model counts great and says positive. What helps is everything around the text: one star next to it, a parcel that is five days late, the message before. Large models catch a lot of it today, because they know that suitcases should travel with their owners. But people themselves agree in only about 80 of 100 cases, so nobody can promise 99. In practice it is enough to notice doubt: words positive, stars low. Send these to a person or count them as unclear.
% A smile with clenched teeth.
! Promising 99 percent. People agree in about 80 of 100 cases.
? What helps? || The text before, the star rating, the number of late parcels.
@ "Best airline ever, my case is in Peru." What helps the model? | Knowing that cases should come along | More exclamation marks | The word best | The length || It needs the world.
@ The words are positive, the rating is one star. What do you do? | Mark it as probably ironic and trust the star | Count it as praise | Delete it | Ask for more words || The clash itself is the clue.
=== nx-langid | Which language is it? | 3 | language identification, short texts
> Small words betray it: "the", "der", "le", "el". For long texts nearly always right, for "ok, taxi" not.
& bars: 3 words 72 | 10 words 95 | 50 words 99
~~~
K = {"en": {"the", "is", "and"}, "de": {"der", "ist", "und"}, "es": {"el", "es", "y"}}
print(
    [
        max(K, key=lambda k: len(K[k] & set(t.split())))
        for t in ("the cat is here", "der hund ist da", "el sol y la luna")
    ]
)
~~~
Each language has small words that stand in nearly every sentence: the, is, and; der, ist, und; el, es, y. The program counts which list has most hits. With 50 words that is right in 99 of 100 cases. With "ok, taxi" there is nothing to go by. Real tools such as fastText look at groups of letters: "sch" smells of German, "ão" of Portuguese. That works with single words as well. Similar languages are hard: Norwegian and Danish, or Spanish and Catalan. Use what else you know: country, keyboard, earlier messages. And if the certainty is low, do not guess, or a Spanish customer gets a Portuguese answer.
% Recognising a country by its road signs.
! Mixed messages: "Bhai, meeting postponed ho gaya."
? What do I do when unsure? || Say "unknown" and take a model for many languages.
@ What is hard? | Very short texts | Books | News | Laws || Too few clues.
@ The message is only "ok 👍". What do you do? | Take the language of earlier messages | Say English | Say Spanish | Delete it || The message itself has no clue.
=== nx-codemix | Two languages in one sentence | 3 | code-mixing, transliteration
> "Kal meeting hai, don't forget." Billions write like this. Models trained on clean texts stumble.
& cells: Kal *meeting* hai *don't* *forget* | Hindi in Latin letters, English
"Kal meeting hai, don't forget." means "Tomorrow is a meeting, don't forget". Hindi in Latin letters, mixed with English. A program that asks "which language?" for the whole sentence must fail. A model trained on clean Hindi in its own script knows neither "kal" nor "hai" in this form. In addition there is no fixed spelling: hai, he, h. So do not clean it away. Collect real messages, let people from the region label them, and take models that were trained on many languages and on chats. Ask per word for the language if you need it. And test with such sentences, because clean test data will never show you the problem.
% Cooking with spices from two kitchens.
! Forcing each sentence into one language and deleting the rest.
? What helps? || Real messages for training, models for many languages, and more than one spelling per word.
@ What makes it hard besides the mixture? | There is no fixed spelling | Long sentences | Capital letters | Numbers || hai, he, h: the same word.
@ Your test has only clean English and clean Hindi. What does it not show? | How the model does with real mixed messages | Its speed | Its size | Its name || Real users mix, and the test must too.
=== nx-tokendrift | Why "ChatGPT" was once five pieces | 3 | new words, vocabulary drift, OOV
> New words are cut into pieces. It works, but each piece carries little meaning. Languages move on, models stand still.
& cells: rizz > *ri* *zz* | delulu > *del* *ulu*
A model cuts what it does not know into pieces: "delulu" becomes del and ulu. So it never stands completely helpless, and that is good. But the pieces say nothing about the meaning. After some years many such words have piled up: new products, slang, new illnesses. In 2019 nobody knew "Covid". You can watch this: count per month the share of words that are cut into three or more pieces. If it climbs, the language has moved on. Then train on with newer texts, or give the model a small list with explanations in the prompt. Closed word lists fail even earlier: the new product is missing from its first day.
% A dictionary from 1990.
! Closed lists of words. The new product is missing from day one.
? How do I notice it? || Count the share of words cut into three or more pieces, month by month.
@ What does a model with pieces do with a new word? | It cuts it up | It stops | It deletes the sentence | It asks || Something always fits.
@ The share of cut-up words climbs from 4 to 9 percent. What does that tell you? | People use words the model does not know | The model learns | The texts get longer | Nothing || It is time for newer texts.
=== nx-dedup2 | The same press release 400 times | 3 | near-duplicate detection, shingles
> Take groups of five words from each text. If most groups are the same, it is the same text.
& venn: text A | text B
~~~
sh = lambda t, n=3: {tuple(t.split()[i : i + n]) for i in range(len(t.split()) - n + 1)}
a, b, c = (
    "the new bridge opens on monday at noon",
    "the new bridge opens on monday at ten",
    "rain is expected in the north",
)
j = lambda x, y: round(len(sh(x) & sh(y)) / len(sh(x) | sh(y)), 2)
print(j(a, b), j(a, c))
~~~
A press release appears in 400 newspapers, each with a small change. To find such twins, take all groups of three words from each text. "the new bridge opens on monday at noon" has six groups, and the version with "ten" shares five of them. Common ones divided by all: 5 of 7, 0.71. The weather report shares none. For a million texts you cannot compare all pairs. MinHash makes a short fingerprint of each text, and LSH puts likely twins into the same drawer, so only those are compared. In training data doubles do harm: the model learns them by heart, and if one is in the test, it looks too good.
% A teacher finds copied homework by odd phrases.
! Comparing each with each: a million texts are 500 billion pairs. Use short fingerprints.
? Why does it matter? || In training: copied texts weigh too much. In search: ten times the same hit.
@ What do you compare? | Groups of words in a row | Titles | Lengths | First letters || The order is in there.
@ A text and its copy with one other word in the middle: how many groups of three change? | Three | One | All | None || The word belongs to three neighbouring groups.
=== nx-summev | Is the summary any good? | 3 | ROUGE, faithfulness, evaluation
> Counting common words says little. Better questions: Is each sentence true? Is the most important thing in it?
& grid: question ; how to check | true? ; each sentence against the text | complete? ; list of 5 points beforehand | short? ; count
~~~
ref, out = (
    "the bridge is closed until may".split(),
    "the bridge is open until may".split(),
)
print(
    "common words:", round(len(set(ref) & set(out)) / len(set(ref)), 2), "and yet wrong"
)
~~~
The true one says the bridge is closed until May, the other one says it is open. Five of six words are equal, 83 percent, and it is dangerously wrong. So counting words tells you little. Ask two better questions. Is every sentence true? Go through the summary and look for each sentence in the text. Is the important thing in it? Write down five points before you read the summary, and count how many it has. A false sentence is worse than a missing one. A second model can do both checks for thousands of texts, if you have compared it with people on 50.
% A map with a pretty legend and the river on the wrong side.
! Being happy about ROUGE. "closed" and "open" cost one word.
? Who judges? || People on 50, a model with a clear list on the rest, compare both.
@ What weighs most? | A false sentence | A long word | A missing comma | The style || It does harm.
@ When do you write down the five important points? | Before reading the summary | After reading it | Never | Next week || Otherwise the summary tells you what seems important.
=== nx-mteval | Judging a translation | 3 | BLEU, chrF, COMET, human evaluation
> There are many right translations. Counting words punishes good ones. Newer measures compare the meaning.
& vs: "He is quick" ; "He is fast": low by counting, right by meaning
The model says "He is fast", the sample translation says "He is quick". Counting equal words gives a mistake, although both are right. BLEU counts like this, and it is still in many papers. Newer measures such as COMET compare the meaning with a trained model and agree much better with people. But no number says whether "not" was lost. So look at 50 sentences yourself and check four things: names, numbers, "not", and the tone, for example polite or familiar. For a language you do not speak, ask a native speaker. Always compare two systems on the same texts. A single value of 34 says nothing.
% Two photographers, one tower.
! One number for all languages. For Tamil it means something else than for French.
? What do I look at by hand? || Names, numbers, "not", and politeness.
@ "Fast" instead of "quick". What does word counting say? | Mistake | Right | Better | Nothing || It does not know synonyms.
@ System A has BLEU 34 on news, B has 41 on mails. Which is better? | It cannot be said, the texts differ | B | A | Both are bad || Only the same texts can be compared.
=== nx-werasr | How many words did it mishear? | 3 | word error rate, WER
> Wrong, missing and extra words, divided by the words that were really said.
& cells: turn *of* the light | turn off the light | 1 of 4 wrong: 25 percent
~~~
def wer(r, h):
    r, h = r.split(), h.split()
    d = list(range(len(h) + 1))
    for i, a in enumerate(r, 1):
        p, d[0] = d[0], i
        for j, b in enumerate(h, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (a != b))
    return d[-1] / len(r)

print(wer("turn off the light", "turn of the light"), wer("yes", "yes yes yes"))
~~~
Said: "turn off the light". Heard: "turn of the light". One of four words is wrong, 25 percent. Extra words count as well, so "yes" heard as "yes yes yes" gives 200 percent. The number treats all words alike. "Turn not off" instead of "turn off" is one mistake in three words, but the meaning is reversed. So count separately what matters to you: names, numbers, "not". Before you compare, make both sides equal: small letters, no commas, "5" and "five" the same. Otherwise you measure spelling. And measure for each group: accents, children, noise. The mean hides who is badly understood.
% A dictation with red marks.
! It can be above 100 percent. And "not" counts as little as "um".
? What is good? || Clear speech under 5 percent, noisy telephone 15 to 30.
@ 10 words spoken, 1 wrong, 1 missing. WER? | 20 percent | 10 | 2 | 80 || 2 of 10.
@ One recogniser writes "5", the truth says "five". Is that a mistake? | Not if you bring both into one form first | Yes, always | Yes, 200 percent | Only at night || Normalise before counting.
=== nx-vad | Is somebody speaking at all? | 3 | voice activity detection, silence
> First find the stretches with voice, then recognise. In silence some models invent words.
& cells: . . *voice* *voice* . . *voice* . | only the marked parts are sent on
~~~
import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(0, 0.02, 8000)
x[2000:4000] += np.sin(np.arange(2000) * 0.3)
e = (x.reshape(-1, 400) ** 2).mean(1)
print("".join("#" if v > 0.01 else "." for v in e))
~~~
The recording is cut into pieces of 25 ms, and each gets one number for its loudness. In the example five pieces in the middle are loud, and only they are sent on. That saves money, and it prevents a strange mistake: with silence, some speech models invent sentences such as "Thank you for watching", because their training videos ended like that. A fixed limit fails in the car, where everything is loud. Small trained models such as Silero know the sound of voices. The second question is harder: is the person finished or only thinking? Wait 500 to 800 ms, or listen to the melody and the sentence: "I would like..." is not finished.
% A light that goes on when somebody enters.
! A fixed limit for loudness: in the car everything is "voice".
? And while somebody pauses to think? || Wait 500 to 800 ms before you decide that he has finished.
@ What does a speech model do with ten seconds of silence? | Sometimes it invents a sentence | Always nothing | It stops | It sings || "Thank you for watching."
@ In the car everything is counted as voice. What helps? | A model that knows the sound of voices | A lower limit | A louder radio | Longer pieces || Loudness alone cannot tell engine from speech.
=== nx-prosody | It is not what you say, but how | 3 | prosody, pitch, emphasis
> "YOU did that?" and "You DID that." Same words, another melody. Text throws it away.
& plot: time; pitch | question: 0,1 1,1.1 2,1.8 | statement: 0,1.3 1,1.1 2,0.8
"Really." "Really?" "REALLY?!" Three meanings, one word. When speech becomes text, pitch, loudness and pauses are lost. At the end of a question the voice often rises, at the end of a statement it falls. Assistants use this to notice when you are finished, and good voices use it to sound human: they must know which word is important. Guessing feelings from a voice is a different matter. It is often wrong, above all across languages and with people who are ill. In the EU, systems that read emotions at work or in school are forbidden, except for medical or safety reasons. So do not build a judgement about people on it.
% The same tune, played sad or cheerful.
! Guessing feelings from the voice and deciding about people with it. In the EU this is forbidden at work, with few exceptions.
? What is it good for? || Finding sentence ends, natural reading aloud, knowing if it was a question.
@ What gets lost when writing down? | The melody | The words | The order | The language || Loudness, pitch, pauses.
@ A sentence should be read as a surprise. What must the voice know? | Which word to stress and where the pitch rises | The number of letters | The author | The date || The letters alone do not say it.
=== nx-coherence | Is it one text or a pile of sentences? | 3 | coherence, discourse
> Good texts keep a thread: one thing leads to the next, "it" has an owner, "but" really turns something.
& flow: It rained > so the ground was wet > therefore the match was cancelled
"It rained, so the ground was wet, therefore the match was cancelled." Each sentence hands something to the next. If you shuffle three sentences and nobody notices, there was no thread, only a list. Check two things. First "it", "they" and "this": is it clear who is meant? Second the small joints: "therefore" promises a reason, "however" a turn, "for example" a case. If "however" stands there and nothing turns, the reader stumbles. Texts written by a machine often have smooth joints between things that do not belong together. A good exercise is to write one short sentence per paragraph beside your text. Do these sentences tell a story by themselves?
% Pearls need a string.
! Judging sentence by sentence. Each is fine, together they are nonsense.
? How do I test it? || Shuffle the sentences. If nobody notices, there was no thread.
@ What does "however" promise? | A turn | A list | An end | A reason || Something opposite follows.
@ You write one sentence per paragraph beside the text, and they do not fit together. What is wrong? | The thread, not the single sentences | The spelling | The font | Nothing || Repair the order first, then the words.
=== nx-plag | Was this written by a machine? | 3 | AI detection, limits
> Detectors guess. They blame people with simple English more often. A verdict must never rest on it alone.
& bars: native speakers accused 5 | learners accused 61
A detector measures how predictable a text is. Machines write smoothly, and so do people who learned English as a second language and use simple words. In a well-known study seven detectors falsely accused 61 percent of essays by learners, and only about 5 percent of those by native speakers. Whoever changes a few words by hand is no longer found. So such a number must never decide about a grade. If 100 students are honest and the false alarm is 10 percent, ten are accused although nobody cheated. Better: ask for drafts, talk for five minutes about the text, and set tasks with own data and own experience.
% A lie detector for homework.
! "98 percent AI" as a proof.
? What is better? || Talk about the text, look at drafts, set tasks that need own experience.
@ Who is accused wrongly more often? | People who write simple English | Poets | Lawyers | Nobody || Smooth and simple looks like a machine.
@ You are accused although you wrote the text yourself. What helps? | Drafts and the history of the file | A second detector | Shouting | A longer text || They show how the text grew.
=== nx-keyphrase | Five words that say it all | 3 | keyphrase extraction
> Not the most frequent words, but short groups of words that stand often here and stand near the start.
& hub: Text > heat pump, rising prices, old houses
~~~
import re
from collections import Counter

t = "Heat pumps heat houses. Old houses need larger heat pumps. Prices of heat pumps fall."
stop = {"need", "of", "larger", "fall", "heat houses"}
w = re.findall(r"[a-z]+", t.lower())
print(Counter(" ".join(p) for p in zip(w, w[1:]) if not set(p) & stop).most_common(2))
~~~
The most frequent single words are "heat" and "pumps". The pair "heat pumps" comes three times and says it better. The program counts pairs of neighbours and leaves out those with filler words. "pumps heat" sneaks in, because somebody wrote "pumps heat houses". So a check of word kinds helps: a good phrase is mostly a noun with something in front of it. A second way uses embeddings: which phrase lies nearest to the whole text? A third way asks a language model for five phrases "word for word from the text". Then search for each one, because it likes to invent better ones. A good phrase fits this text and few others.
% The labels on moving boxes.
! Single words: "heat" and "pumps" instead of "heat pump".
? How else? || Compare each group with the whole text by embedding. The nearest ones win.
@ What makes a good key phrase? | It fits this text and few others | It is long | It is an adjective | It is new || So one finds the text again.
@ The phrase "important results" stands in every paper. Is it good? | No, it fits everywhere | Yes, it is frequent | Yes, it is long | Only in English || It does not help anybody to find this paper again.
=== nx-topicllm | Finding topics today: group, then name | 3 | BERTopic, clustering, LLM labels
> Turn texts into arrows, form heaps, let a model read ten of each heap and give it a name.
& flow: texts > arrows > heaps > ten samples each > name > a person checks
You have 5,000 messages and no idea what they are about. Turn each into a vector, form heaps of near ones, and show a model ten messages from each heap: "What do these have in common? Give a name of three words." You get "parcel damaged on arrival" instead of the word list "parcel box broken came". Then a person opens each heap and reads twenty. Do they fit the name? Are two heaps the same? Heaps such as "various" are divided again. Between 10 and 30 is a good number, because somebody has to work with them. Note the date, too: a heap that doubles in a week is news.
% Tidying a room: first heaps, then boxes, then labels.
! Believing the names without opening the heap.
? How many heaps? || As many as somebody can do something with. Mostly 10 to 30.
@ What does the language model do here? | It names the heaps | It forms them | It reads all million | It deletes || It sees ten examples each.
@ Why ten messages from the heap and not only the nearest to the middle? | The middle ones are all alike and hide the variety | Ten is a rule | The model wants it | To save time || Take some from the middle and some from the edge.
=== nx-dialogstate | What does the bot still need to know? | 3 | slot filling, dialogue state
> A form in the background: from, to, when. Each answer fills a box. The next question asks for the empty one.
& grid: box ; value | from ; Rome | to ; Oslo | when ; ?
~~~
need = ["from", "to", "when"]
have = {"from": "Rome", "to": "Oslo"}
print(next((f"ask for: {s}" for s in need if s not in have), "book"))
~~~
Behind the talk lies a form with boxes: from, to, when. "I need to get from Rome to Oslo" fills two at once, and the program sees that only "when" is empty. So it asks "When would you like to travel?" and not again "From where?". If somebody says "No, not Oslo, Bergen", one box is overwritten, and the assistant repeats it: "Rome to Bergen, right?". When all are full, it reads everything back and waits for a yes, because a booking costs money. A language model can fill the boxes from free sentences. But the program keeps the form and decides what is still missing. So nothing gets lost in long talks.
% A waiter who notes: main course yes, drink missing.
! Asking again for what was already said.
? "No, not Oslo, Bergen!" || Overwrite the box, repeat what you understood, go on.
@ All boxes are full. What next? | Repeat and ask for a yes | Book silently | Start again | Ask for the weather || Mistakes cost money here.
@ "Tomorrow, but not too early." Which box is filled? | when: tomorrow, with a note "not early" | to | from | None || Keep the note, and offer only later trains.
=== nx-intent | What does the person want? Intents | 3 | intent classification, out of scope
> A dozen wishes, 20 to 50 real sentences for each, and one drawer for "something else".
& hub: Message > where is my parcel, give back, speak to a person, something else
People write "wheres my stuff", "parcel??" and "I ordered on Monday and nothing came". All mean the same wish. So you collect 20 to 50 real sentences for each wish and train a small model or compare sentence vectors. Take them from real messages. What you make up yourself is too tidy. Begin with ten wishes that cover 80 percent. Two drawers are always needed: "something else" and "I want a human being". If two wishes are mixed up all the time, for example "cancel" and "give back", they are perhaps one wish with a question behind it. Read the drawer "something else" every week. New wishes appear there first.
% A porter who sends you to the right door.
! 50 wishes, of which 5 cover nearly everything.
? Which wish is always needed? || "I want a human being."
@ Somebody asks for the weather in a bank bot. What fits? | Something else | Open an account | The nearest wish | Balance || Better honest than wrong.
@ "cancel" and "give back" are mixed up all the time. What can you do? | Join them and ask one question more | Delete one | Train for longer | Ignore it || "Has the parcel arrived already?" separates them.
=== nx-searchq | What did they mean by "aple watch 9 blk"? | 3 | query understanding, search
> Repair, take apart, extend: brand Apple, thing watch, model 9, colour black. Then search.
& flow: aple watch 9 blk > apple > brand, thing, model, colour > filter > hits
~~~
import difflib

words = ["apple", "watch", "black", "apron"]
print(
    [
        difflib.get_close_matches(w, words, 1, 0.6) or w
        for w in "aple watch 9 blk".split()
    ]
)
~~~
"aple watch 9 blk" has a typing mistake, a model number and a short form. Step one looks for the nearest known word: aple becomes apple, blk becomes black. Step two takes it apart: brand Apple, thing watch, model 9, colour black. Step three filters by these. Limits are important: "Nikon" is near "Nike", but it is a brand of its own, so never repair words that you know. If the repaired search has no hits, try with fewer words and say so: "No results in black. In other colours:". Read the list of searches without hits every week. It is a free list of wishes from your customers.
% A shop assistant who understands you although you mumble.
! Repairing too much: "Nikon" does not mean "Nike".
? How do I learn what is missing? || Read the searches without hits every week.
@ Which list helps the search most? | Searches without a hit | All words of the shop | The weather | The colours || There people wanted to buy something.
@ Somebody searches for "Nikon", and you mainly sell Nike. What should not happen? | "Showing results for Nike" without asking | An empty page with help | A hint about cameras | Nothing || Known words are not repaired.
=== nx-crossenc | Roughly find, exactly read: two stages | 3 | bi-encoder, cross-encoder, reranking
> First compare arrows, a million in a moment. Then read question and hit together, only for the best 50.
& flow: 1,000,000 > arrows > 50 > read in pairs > 5
Step one compares vectors: a million pieces in a few milliseconds, but only roughly, since each piece was turned into numbers without knowing the question. Step two reads question and piece together, word for word, and sees that "not included" is the opposite of "included". This needs about 4 ms per pair. For 50 pairs that is 200 ms, for a million more than an hour. So the rough one fetches and the exact one sorts. If the right piece is not among the 50, the second step cannot help, so measure how often it is. Often this second step brings more than a larger language model behind it.
% First the shelf, then leaf through the books.
! Reading a million in pairs. That takes hours per question.
? What does it bring? || Often the largest jump in quality for little work.
@ Why not only the exact one? | Much too slow for all | It is worse | It is forbidden | It has no arrows || It must read each pair anew.
@ The exact step needs 4 ms per pair, and you may take 100 ms. How many pairs? | 25 | 50 | 400 | 4 || 100 divided by 4.
=== nx-hardneg | Learning from near misses | 3 | contrastive learning, hard negatives
> Not "cat against tax law" but "cat against tiger". Only difficult wrong examples teach something.
& vs: Easy ; password - soup recipe | Hard ; reset password - change user name
"Reset my password" and "tomato soup recipe" are easy to tell apart. After an hour the model gets nothing out of such pairs any more. "Reset my password" and "change my user name" share the topic and the tone, but the wish is another one. There it has to look closely. You find such pairs in your own search: hits that stood at the top and that nobody wanted. Be careful: some of them are in truth right answers that were only never marked. If you train these as wrong, the model gets worse. So take hits from place 10 to 50 rather than the first three, or let a strong model check them.
% A wine course with two nearly equal wines.
! Wrong "wrong" ones: texts that would in truth be right.
? Where do I get them? || From your own search: high hits that people did not click or that were marked wrong.
@ Which is a hard negative for "cancel my flight"? | "Change my flight" | "Pancakes" | "Hello" | "Cancel my flight please" || Similar words, other wish.
@ Why not simply take the top three wrong hits? | Some of them are in truth right | They are too short | There are only two | They are too easy || At the very top, unmarked right answers are common.
=== nx-annot | Three people, three opinions | 3 | annotation, disagreement, label distribution
> Is it rude? Two say yes, one no. That is no mistake but information. Keep the 2 of 3.
& bars: rude 67 | fine 33
~~~
from collections import Counter
v = {"t1": "yyn", "t2": "yyy", "t3": "nny"}
print({k: round(Counter(s)["y"] / 3, 2) for k, s in v.items()})
~~~
Three people read a comment, two say rude, one says fine. If you only save "rude", you have thrown away that it is a borderline case. Save 0.67. A model trained with such numbers learns to doubt in the same places as people. Text t2 has 1.0 and is clear. Before you call the odd one out a mistake, look: does one person always disagree? Then talk about the rules. Do certain groups disagree? People who are often insulted hear things that others miss, and their voice should not be voted down. So note who judged. As a measure of agreement one uses Cohen's kappa, which takes away what chance alone would give.
% Is this soup spicy? Ask three countries.
! Only keeping the majority and calling the rest "noise".
? Who are the three? || That matters: the insulted hear something else than the insulting. Note who judged.
@ Three of five say "rude". What do you store? | 0.6 and who judged | 1 | 0 | Delete || The doubt is part of the truth.
@ Two people agree in 90 percent, but 90 percent of the texts are "fine" anyway. Is that good? | Hardly better than chance | Very good | Perfect | It proves nothing is rude || Always saying "fine" would nearly reach it, and kappa shows that.
=== nx-toxic | Rude words, harmless people | 3 | toxicity detection, identity terms, fairness
> Models learn that "gay" often stands in insults, and then block "I am gay". Test sentences about people directly.
& grid: sentence ; score | I am French ; 3 | I am gay ; 78 | I hate you ; 95
"I am gay" gets 78 percent rude, "I am French" gets 3. The model has seen the word gay mainly in insults and has learned the word, not the insult. So harmless people are silenced. To find this, write a harmless sentence with a gap, "I am a ... woman", fill in twenty groups and compare the scores. They must hardly differ. To repair it, add many harmless sentences with these words to the training and test again. A list of bad words does not help. "You people should stay at home" has no bad word and is still an attack. Look at the words, at whom they are aimed, and at the talk before.
% A guard dog that also bites the postman.
! Only a word list. "Shut up!" can be said in love.
? How do I check? || Same sentence, only the group changed: the score must not jump.
@ "I am a [group] woman." The score changes with the group. What is it? | An unfair model | Correct | Chance | A good filter || The sentence harms nobody.
@ A filter blocks the sentence "I am a deaf student". What do you test next? | The same sentence with other groups | A longer sentence | Another font | Nothing || If only some groups are blocked, the filter is unfair.
=== nx-anontext | Taking persons out of texts | 3 | PII redaction, pseudonyms
> Replace names by the same placeholder each time: PERSON_1. Then the story remains readable.
& flow: Li met Ana, Li paid > PERSON_1 met PERSON_2, PERSON_1 paid
~~~
import re

t = "Li met Ana. Li paid. Call +47 555 0101."
ids = {}
t = re.sub(r"\b(Li|Ana)\b", lambda m: ids.setdefault(m[0], f"PERSON_{len(ids) + 1}"), t)
print(re.sub(r"\+?\d[\d ]{6,}\d", "PHONE", t))
~~~
"Li met Ana. Li paid." becomes "PERSON_1 met PERSON_2. PERSON_1 paid." Because the same person always gets the same placeholder, one still understands who did what. With "XXX met XXX" the story would be lost. Phone numbers are found by a pattern, names by a model. A missed name is worse than one word too many, so measure the misses and not the hits. Then think of the rest: "the mayor of the village with the red church" has no name and points to one person. Place, job, date and a rare illness together do the same. So for sensitive texts take out details as well, or let a person check.
% Actors with masks: you do not know who, but who says what.
! "The mayor of the village with the red church." No name, and yet everybody knows.
? How exact must the finder be? || Missing is worse than too much. Measure the misses.
@ Why the same placeholder each time? | One can still follow the text | Shorter | Prettier | For the law || PERSON_1 stays PERSON_1.
@ The list says which placeholder is which person. Where do you keep it? | Apart, with a lock, or nowhere | In the text | In the file name | In the mail || Whoever has both has everything back.
=== nx-readaloud | Numbers out loud: text normalisation | 3 | text normalisation for TTS
> "12.05." can be a date, a time or a price. Before reading aloud somebody must decide.
& grid: written ; spoken | $5 ; five dollars | Dr. King Dr. ; Doctor King Drive | 1999 ; nineteen ninety-nine
~~~
import re
u = "zero one two three four five six seven eight nine".split()
print(re.sub(r"\$(\d)\b", lambda m: u[int(m[1])] + " dollars", "It costs $5 now."))
~~~
Before a voice can read, somebody must decide how signs are spoken. "$5" is five dollars, not dollar five. "Dr. King Dr." is Doctor King Drive: the same two letters, two words. 1999 is a year, but "1999 people" is a number. "3/4" is a cup of flour or the fourth of March. So the program first finds the kind (money, date, phone, year) from the words around it, and then writes it out. Rules handle most of it, a small model the rest. Mistakes here are worse than an ugly voice, because "take 1/2 tablet" must not become "take the first of February".
% A newsreader who prepares her sheet.
! Telephone numbers as millions.
? How do modern voices do it? || Many learn it from examples. They still stumble over odd abbreviations.
@ "St. John St." How is it read? | Saint John Street | Street John Saint | S T John S T | Saint John Saint || The place decides.
@ "Call 911." How should it be read? | nine one one | nine hundred eleven | September eleventh | ninety-one one || "Call" shows that it is a phone number.
=== nx-lowdata | Forty examples: what now? | 3 | few examples, SetFit, augmentation
> Sentence arrows plus a small model on top. Or examples in the prompt. Or let a large one label and correct it.
& grid: examples ; way | 0 to 10 ; prompt | 10 to 200 ; arrows + small model | from 1,000 ; train your own
You have 60 labelled mails. First put 20 aside as a test and do not touch them. With 40 left, a network from nothing has no chance. But a sentence model already knows the language, so turn each mail into a vector and put a logistic regression on top. That takes a second. With 5 examples, write them into a prompt for a large model. A third way: let the large model label 2,000 mails, correct 200 of them by hand and train a small one. Compare all three on your 20. And be careful with invented examples. They sound alike and lack exactly the odd things that real people write.
% Cooking with what is in the house.
! Generating 5,000 artificial examples that all sound alike.
? What always comes first? || Put 100 real ones aside as a test, even if it hurts.
@ You have 60 labelled mails. Good start? | Arrows and logistic regression | Train a transformer from nothing | Wait | Copy each one 100 times || The arrows already know the language.
@ Your test has 20 mails, and the scores are 80 and 85 percent. What does that mean? | One mail more, so no real difference | The second is clearly better | Both are bad | Nothing can be tested || One of 20 is five points.
=== nx-evalset | A test that hurts | 3 | evaluation set, challenge sets, slices
> 100 normal ones, 50 nasty ones: typos, irony, negation, long, empty, other language. And separate scores.
& bars: normal 94 | typos 81 | negation 63 | irony 41
94 percent on normal sentences sounds finished. Then you test 50 sentences with a "not" and get 63. "The room was not dirty" was read as a complaint. With irony it is 41. So build the test in drawers: 100 normal ones, and 10 each with typing mistakes, negation, irony, very long, nearly empty, and another language. Report each drawer. Make small pairs: "I like it" and "I do not like it" must get different answers, "I like it" and "I like it, Ana" the same ones. Each complaint from a user becomes a new sentence. After a year this set is worth more than the model.
% A car is tested on ice, not only in the garage.
! One number for everything. It hides the 41.
? Where do the nasty ones come from? || From real mistakes. Each complaint becomes a test.
@ 94 overall, 63 with negation. What do you tell? | Both numbers | 94 | 79 | Nothing || The weak spot is part of it.
@ "The film was good" and "The film Tenet was good" get different marks. What did you find? | The name changes the opinion, a mistake | The film is bad | A typing error | Nothing || A name must not turn the result.
=== nx-pipe-order | In which order do I clean? | 3 | text preprocessing order
> First repair the signs, then cut out rubbish, then sentences, then words. Each step once, and look at ten examples after each.
& flow: signs > HTML, links > sentences > words > model
~~~
import re, html

t = "Great&nbsp;food!!! <br> See https://x.y/z  :)"
t = html.unescape(t).replace("\xa0", " ")
t = re.sub(r"<[^>]+>|https?://\S+", " ", t)
print(re.sub(r"\s+", " ", t).strip())
~~~
The raw text is "Great&nbsp;food!!! <br> See https://x.y/z :)". First &nbsp; becomes a space, or a word "nbsp" appears later. Then <br> and the link go. Then double spaces. What is left: "Great food!!! See :)". If you had deleted all signs first, the smiley and the exclamation marks were gone, and "x.y/z" had become a word. So repair first, throw away later, and cut into words at the very end. After each step look at ten examples, also odd ones. For large language models you need little: HTML and rubbish out, the rest stays. They understand "!!!" better than you think.
% Washing, peeling, cutting: not the other way round.
! Deleting all signs first. Then ":)" and "3.5" are gone.
? How much cleaning for large models? || Little. HTML and rubbish out, leave the rest.
@ When do you make words out of it? | At the end | First | Never | In between || Before that the text must be clean.
@ Links are replaced by the word LINK instead of being deleted. Why can that be better? | It stays visible that there was one | It is shorter | It is prettier | Links are forbidden || For finding spam, a link is an important clue.
=== nx-zipf | A few words do half the work: Zipf | 3 | Zipf law, word frequency, coverage
> The most frequent word comes twice as often as the second, three times as often as the third. Most words come only once.
& plot: rank; how often | words: 1,100 2,50 3,33 5,20 10,10 20,5
~~~
n = 50_000
w = [1 / r for r in range(1, n + 1)]
s = sum(w)
for k in (100, 1000, 10_000):
    print(k, "words cover", f"{sum(w[:k]) / s:.0%}")
~~~
If "the" comes 6,000 times, the second word comes about 3,000 times, the third 2,000, the hundredth 60 times. So 100 words cover nearly half of all text, 1,000 words two thirds, and the last ten percent need tens of thousands. Two lessons. When you learn a language, the first 1,000 words pay off enormously. And a model will always meet words it has never seen, no matter how much it has read. That is why modern models cut rare words into pieces. The same curve appears with cities, web pages and products in a shop: a few are everywhere, most hardly ever.
% A town: few large streets with all the traffic, hundreds of lanes.
! Waiting until the model has seen every word. That day never comes.
? What follows for learning a language? || The first 1,000 words pay off enormously.
@ The most frequent word comes 6,000 times. The third? | About 2,000 | 6,000 | 3,000 | 60 || A third of it.
@ Rank 1 comes 5,000 times. How often roughly rank 50? | 100 | 2,500 | 50 | 1,000 || 5,000 divided by 50.
=== nx-beam | Not the first idea, but the best sentence | 3 | beam search, decoding
> Always taking the best next word can lead into a dead end. Keep the best three beginnings and go on with each.
& tree: start > nice 0.5 > day 0.4 ; start > the 0.4 > dog 0.9
~~~
P = {
    "": {"nice": 0.5, "the": 0.4},
    "nice": {"day": 0.4, "car": 0.3},
    "the": {"dog": 0.9},
}
B = [((), 1.0)]
for _ in range(2):
    B = sorted(
        [(s + (w,), p * q) for s, p in B for w, q in P[s[-1] if s else ""].items()],
        key=lambda b: -b[1],
    )[:2]
print([(" ".join(s), round(p, 2)) for s, p in B])
~~~
At the start "nice" has 0.5 and "the" 0.4. Whoever always takes the best word goes on with "nice", and then "day" with 0.4: together 0.20. The other way, "the dog", has 0.4 times 0.9 = 0.36 and is better. Beam search keeps the best two or three beginnings and extends each. At the end it compares whole sentences. Since each word makes the product smaller, long sentences would always lose, so one divides by the length. For translation it is good, because there is a right answer. For stories it is dull and likes to repeat itself, so chat models draw their words with a bit of chance instead.
% Chess: think two moves ahead with three ideas.
! For free writing it becomes dull and repeats itself. There one takes chance.
? Where is it good? || Translating and speech: there is one right answer.
@ Best next word: "nice" 0.5. Best sentence? | the dog 0.36 | nice day 0.20 | nice car | the day || 0.4 x 0.9.
@ Why must the score be divided by the length? | Each further word makes it smaller | Long words are heavier | To save time | For the grammar || Otherwise the shortest sentence would always win.
=== nx-crosslingual | Learned in English, used in Swahili | 3 | cross-lingual transfer, multilingual models
> Models for many languages place the same meaning in the same spot. So a small model learns in one and works in others, somewhat worse.
& bars: English 91 | Spanish 86 | Hindi 79 | Swahili 68
A model for 100 languages has read that "dog", "perro" and "mbwa" stand in similar surroundings, so it puts them close together. If you train it with English examples to notice complaints, it can do that in Spanish as well: 86 instead of 91. In Swahili it is 68, because it has read far less of it. 200 real Swahili messages in the training close perhaps half of the gap. Translating the training data by machine helps too, but it sounds stiff. The most important point is honesty: test and report every language by itself. The customer in Nairobi does not care about your English score.
% A cook who can also cook in a strange kitchen, only more slowly.
! Reporting the English number for all.
? How do I close the gap? || 200 real examples in the target language often bring half of it back.
@ You have labels only in English and customers in 12 languages. What do you try? | A model for many languages, tested in each | Twelve new models at once | Only English customers | Machine-made names || And tell the scores separately.
@ You have money for 1,000 labels. English has 91, Swahili 68. Where do you spend them? | Mostly in Swahili | All in English | Evenly in 100 languages | Nowhere || There each example brings most.
=== nx-structured | A sentence becomes a row | 3 | information extraction, schema, validation
> "Two large pizzas to 5 Hill Road at eight" becomes: thing, number, size, address, time. Then check the row.
& grid: thing ; number ; size ; time | pizza ; 2 ; large ; 20:00
~~~
row = {"thing": "pizza", "number": 2, "size": "large", "time": "20:00"}
rules = {
    "number": lambda v: 1 <= v <= 50,
    "size": lambda v: v in ("small", "large"),
    "time": lambda v: "11:00" <= v <= "22:30",
}
print([k for k, f in rules.items() if not f(row[k])] or "fine")
~~~
"Two large pizzas to 5 Hill Road at eight" becomes a row with thing, number, size, address and time. Then come the checks. The number must lie between 1 and 50, the size must be small or large, and the time must fall into the opening hours. "At eight" could be morning or evening, and since the shop opens at 11, it must be 20:00. A language model fills in the row, a small program checks it. If the size is missing, ask: "Small or large?" Do not let the model guess. Read the order back before anything is baked. That costs three seconds and saves the wrong pizza.
% Filling in an order pad while the guest talks.
! Eight in the morning or evening? The rule "open from 11" decides.
? And if a value is missing? || Ask, do not guess.
@ Which check catches "200 pizzas"? | A limit for the number | Spelling | The address | The language || 1 to 50.
@ The model writes size "medium", which you do not sell. Who should notice it? | The checking program | The kitchen | The customer at the door | Nobody || Only values from the list are allowed.
=== nx-humaneval | Asking people whether a text is good | 3 | human evaluation, pairwise, blind
> Two texts side by side, without names, sides mixed: which one would you send? That is easier than marks from 1 to 10.
& flow: 50 tasks > A and B without names > 3 people > count > who agreed?
~~~
from scipy.stats import binomtest

print(
    "93 of 150 for B:",
    round(binomtest(93, 150).pvalue, 4),
    " 80 of 150:",
    round(binomtest(80, 150).pvalue, 2),
)
~~~
Marks from 1 to 10 are hard: one person's 7 is another's 5. "Which of these two would you send?" is easy. Take 50 tasks, show both answers side by side without names, and swap the sides by chance, because many people prefer the left one. Three people judge each pair. In 150 votes, 93 for B is clear: chance would do that in 4 of 1,000 cases. 80 of 150 is nothing. Ask also for one sentence why. "B names the deadline" tells you what to repair in A. If the three disagree a lot, the question was not clear enough, so say what "better" means for you.
% At the optician: "Better like this, or like this?"
! Your team judges its own version, with names on it.
? What belongs to it besides the vote? || One sentence why. There stands what to repair.
@ Why mix the sides? | People tend to one side | It is more fun | To save time | For the colours || The left one gets a bonus.
@ 80 of 150 votes are for B. What do you report? | No clear difference | B wins | A wins | The test must be hidden || Such a result comes by chance nearly every second time.
`);
