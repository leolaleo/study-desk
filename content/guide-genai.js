/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== text-clean
i Your friend writes: "RUNNING late!!! sry :(". You understand it at once. For a simple program, "RUNNING", "running" and "Running" are three different words that have nothing to do with each other. Before it can count words, somebody has to tidy up.
d Watch the message change from left to right. Everything becomes small letters. Then it is cut into words. Then the words get a shorter form.
s Make all letters small, so "Late" and "late" are the same. | Replace links and numbers with a simple mark. | Cut the text into words. | Bring "running" and "runs" back to "run". | Stop there. Do not throw away "not", because it turns the meaning around.
w normalise = make things look the same | stop word = a very common word such as "the" | stem = the short form of a word | regex = a pattern for finding text
c «clean» makes small letters, replaces the link and turns "wasn't" into "was not". | «stem» cuts off endings, so "running", "run" and "runs" are counted together three times. | The last line is a warning: with a careless list, "not good at all" becomes "good".
u Search, sorting mails and counting words. Large language models need almost none of it.
m Tidy up, but never throw away the "not". | By hand: "Not good!" → "not good" fine, "good" fatal. | For a large model: leave it alone.

=== tokenizers
i A child who learns to read does not know the word "unbelievable". So it reads: un, believ, able. These pieces it knows. Language models read in the same way. They do not see letters and not always whole words. They see pieces.
d One long word becomes several pieces. Each piece has a number. The model only ever sees these numbers.
s Start with single letters. | Look for the two that stand next to each other most often. | Join them into one piece. | Look again. Join again. | After thousands of rounds, common words are one piece, and rare ones are several.
w token = one piece of text | vocabulary = the list of all pieces | BPE = joining the most common pair again and again | context = how many tokens the model can read at once
c The loop looks for the most common pair twelve times and joins it. | "newest" then needs only two pieces, because parts of it were seen often. | "slowest" was never seen, but it can still be built from known pieces. | "zebra" falls apart into letters. Nothing is ever unknown.
u Every language model. You also pay by tokens.
m Read like a child: un-believ-able. | By hand: 1,000 English words ≈ 1,300 tokens. | Cannot count the letters in a word? It never sees letters.

=== embeddings
i On a map, Pune and Mumbai are close, and New York is far away. You can see it at once from two numbers. Now imagine a map for words. "Refund" and "money back" lie next to each other, although they do not share a single letter. Such a map exists.
d Each dot is a word. Animals are in one corner, fruit in another. Nobody sorted them by hand. Close together means: similar in meaning.
s The old way: count which words appear in a text. | A question with "refund" finds texts with "refund". | It does not find "money back", because the words are different. | The new way: a trained network gives each text a place on the map. | Now you look for the closest texts, and "money back" is found.
w vector = a list of numbers, a place on the map | embedding = the place of a text on the map of meaning | TF-IDF = counts words, rare ones count more | cosine = how similar two directions are
c The code shows the old way, TF-IDF, with three short texts. | "refund for order" finds the first one. "money back please" finds the second one. | "reimbursement" finds nothing, although it means the same. That is the weakness of counting words. | A model for embeddings solves exactly this.
u Search, recommendations, finding doubles, and giving a language model the right texts.
m A city map for meaning. | By hand: (1, 0) and (0.8, 0.6): similarity 0.8. | Exact code or name? Search words. Meaning? Search the map.

=== word2vec
i You read: "In the morning I drink a cup of hot blorf." You have never seen the word blorf. But you already know that it is a drink, probably like tea. You learned it from its neighbours. In this way a computer learned the meaning of words for the first time.
d In the middle stands "coffee". Around it are the words that often appear near it. These neighbours are its meaning.
s Take a sentence and look at one word. | Its neighbours: pull them a bit closer on the map. | Take a few random words that do not belong there. Push them away. | Do this with millions of sentences. | "Tea" and "coffee" have the same neighbours, so they end up in the same place.
w window = how many neighbours you look at | negative sample = a random word that does not fit | static = each word has exactly one place | analogy = king is to queen as man is to woman
c The code makes 3,000 small sentences about drinks and pets. | «pairs» holds each word with its neighbours. | Real neighbours should give 1, random words 0. | At the end "tea" is closest to "coffee", and "dog" is closest to "cat". Nobody told it that.
u The start of modern language models. Still useful when it must be small and fast.
m You know a word by its neighbours. | By hand: "drink hot ___ daily": tea and coffee fit, dog does not. | "bank" has two meanings and only one place. That is its limit.

=== text-classify
i The post office sorts letters by the postcode. Quick, simple, and good enough. Nobody reads the whole letter for this. With texts it is the same. Often a simple sorter is enough, and only sometimes do you need someone who really understands every sentence.
d At the bottom is the simplest way, at the top the most expensive one. Start at the bottom and go up only if you must.
s Collect messages with the right folder: billing, tech, delivery. | Count the words, and train a simple model. It takes seconds. | Measure how good it is. | Not enough? Try embeddings, or a small trained network. | A large language model needs no examples, but each message costs time and money.
w class = one folder | n-gram = a few words or letters in a row | zero-shot = without examples | baseline = the simple first version
c The code builds 240 short messages, and 30 percent of them contain typing mistakes. | With whole words, about 92 percent are right. With pieces of letters it is 99, because "refnd" still looks similar to "refund". | The last lines show the most important words for each folder. So you can check if it makes sense.
u Customer service, spam, moods in reviews, and sorting documents.
m First the postcode, then the handwriting. | By hand: "refund" in 40 of 50 billing mails and in 2 of 50 others → a strong clue. | Simple model first. It is trained before your coffee is ready.

=== attention
i "The cat did not cross the street because it was tired." Who was tired? The cat. You knew at once. "Because it was wide." Now "it" is the street. You looked back at the other words and took the one that fits. This looking back is called attention.
d The table shows how strongly "it" looks at each other word. 70 percent go to "cat". So "it" now knows that it means the cat.
s Each word asks a question: "Who can help me?" | Each word also shows a sign: "I am an animal." | Compare the question with all the signs. The better the fit, the more weight. | Take from each word a part of its content, as much as its weight says. | Now each word knows something about the others.
w query = the question of a word | key = the sign of a word | value = the content that is passed on | softmax = turns the scores into shares that add up to 1
c «Q @ K.T» compares every question with every sign. | «np.triu» hides the future, so a word can only look back. | «A» is the table of weights. Each row adds up to 1. The top right is zero, because that is the future. | «A @ V» mixes the contents.
u The heart of every language model, and today also of models for pictures and sound.
m "It was tired": who was? | By hand: scores 2 and 0 → 88% and 12%. | Every word may look at every word. That is its strength and its price.

=== positional
i "Dog bites man" and "Man bites dog". The same three words, but only one of them is in the newspaper. Attention throws all the words into one bag and does not see the order. So we have to write a number on each word: first, second, third.
d On the left, both sentences look the same to the model. On the right, each word carries its place, and the order is kept.
s Mix up the words in a sentence. | Attention gives the same results, only mixed up. It has not noticed anything. | So add something that depends on the place. | A modern way: turn each word a little, the later the more. | Now the distance between two words can be seen.
w position = the place in the text | RoPE = turning the numbers by an angle that depends on the place | relative = how far apart, not where exactly | permutation = a different order
c The first line shows the problem: without places, mixing the words only mixes the result. | «rope» turns pairs of numbers by an angle. | Places 5 and 3 give the same score as 105 and 103, because the distance is the same. | The length stays the same. Nothing is lost.
u In every transformer. RoPE is used in many of today's language models.
m Number the pages before you drop them. | By hand: places 3 and 5, or 103 and 105: the distance is 2 both times. | Order matters? Then it must be written in.

=== transformers
i Imagine a round table. In each round, everybody first listens to everybody else. Then each one thinks quietly about what they have heard. Then the next round begins. After twenty rounds, everyone understands the topic very well. That is a transformer. Listening and thinking, again and again.
d Read from bottom to top. Words come in. They get their place. Then listen, think, listen, think, many times. At the top comes the next word.
s Turn the words into numbers and add their places. | Listen: attention mixes what the words know. | Think: a small network works on each word alone. | Repeat with new weights, 12 or 80 times. | At the end, use the numbers: for the next word, or for a class.
w block = one round of listening and thinking | encoder = may look in both directions, for understanding | decoder = only looks back, for writing | fine-tuned = trained further for one task
c «pipeline("sentiment-analysis")» is the shortest way: one line, and you have a finished model. | «AutoTokenizer» cuts the text, and «AutoModelFor...» loads the network. | «padding=True» makes all texts the same length. | The last line shows two texts and three scores each.
u Language models, translation, search, pictures, and even proteins.
m Listen to all, think alone, repeat. | By hand: 12 blocks = 12 rounds of listening and thinking. | Sorting? BERT. Writing? GPT.

=== llm-basics
i Someone starts: "Once upon a ..." and you think "time". You have heard it a thousand times. A language model has read a large part of the internet and does only this one thing: guess the next word. Then the next. It is astonishing what can come out of it.
d Three schools. In the first one it reads and guesses the next word. In the second it learns to follow instructions. In the third it learns which answers people prefer.
s You write: "The capital of France is". | The model gives each possible word a chance. Paris 82 percent, London 11. | It draws one of them. | It adds this word to the text and guesses the next one. | It does not look anything up. That is why it can be wrong and still sound sure.
w LLM = a large language model | temperature = how brave it is when choosing | top-p = only the most likely words may be drawn | hallucination = sounds right, but is made up
c «score» are the raw scores of the model for four words. | With temperature 0.2 it nearly always says Paris. With 2.0 even "banana" gets a chance of 3 percent. | «top-p 0.9» keeps only Paris and London, because together they already reach 90 percent.
u Chat, writing, programming, summaries, and questions about texts.
m It finishes your sentence. | By hand: Paris 82, London 11, Rome 7 → once in nine times it says London. | Beautifully said is not the same as true.

=== decoding
i You write a message on your phone, and it suggests three words. Always take the first one, and soon you write: "I am going to the same time as the same". Always take a random one, and it is nonsense. Writing well lies in between.
d Ask yourself what you need, and follow the branch. For facts choose carefully. For ideas be a bit braver. For fixed forms use rules.
s The model gives a list of words with their chances. | Temperature low: the best word wins nearly always. | Temperature high: unlikely words get a chance. | Cut off the end of the list, so that no nonsense is drawn. | Do you need a fixed form? Allow only words that fit the form.
w greedy = always the most likely word | sampling = draw by chance | min-p = cut off everything that is far weaker than the best | constrained = only allowed words
c «probs» shows the same five words with different settings. | T = 0.3 is very sure: 93 percent for "blue". T = 1.8 is brave, and even "soup" gets 3 percent. | «top_p» and «min_p» remove "soup". | In the last part the model would like to say "maybe", but only true and false are allowed.
u In every call to a language model. The settings are often called temperature and top_p.
m How brave shall it be? | By hand: 50, 30, 15, 5% with top-p 0.9 → the 5 is cut off. | Facts: near 0. Poems: near 1.

=== prompting
i You ask a new colleague: "Do something with this list." He looks at you helplessly. You say: "Sort it by date, remove doubles, and give me the first ten as a table." Now he can start. A language model is a very quick and very new colleague. It knows nothing about you.
d Five layers of a good request. You do not always need all of them. But if the answer is bad, one of these is usually missing.
s Say who it is for and why. | Say exactly one task, clearly. | Say what it should not do. | Show two or three examples. | Say what the answer should look like. Then try it on ten real cases.
w prompt = what you write to the model | few-shot = with a few examples | system prompt = rules that hold for the whole chat | structured output = an answer in a fixed form
c «build_prompt» has everything: the task, the form, a rule for doubt, and an example. | The text of the customer stands between marks, so that it is not mixed up with the instructions. | «parse» checks the answer. It cuts out the JSON and looks if the values are allowed. | If something is wrong, a person gets the case. Never trust blindly.
u Every time you work with a language model.
m A clever colleague on the first day. | By hand: "Summarise" → "Summarise in 3 lines for a nurse, only what changes on Monday". | Bad answer? Add an example before you add a rule.

=== reasoning
i What is 17 × 24? You do not shout a number. You think: 17 × 20 is 340, 17 × 4 is 68, together 408. You need a piece of paper. A language model that has to answer at once has no paper. Let it write down steps, and it gets much better.
d The question comes in. The model thinks in steps, checks, and goes back if something does not fit. Only then comes a short answer.
s Ask for steps before the answer. | Or let it try several times and take the most common answer. | Best of all: check it. Run the program, calculate again. | If it is wrong, try once more. | But for easy questions this only costs time and money.
w chain of thought = writing down the steps | self-consistency = several tries and a vote | verifier = something that checks the answer | thinking budget = how much it may think
c One try is right in 60 percent of the cases. | A vote of five gives about 85 percent, a vote of 15 about 99. | With a good check, up to five tries give about 96 percent. | The last line: 12 steps with 97 percent each are only 69 percent together. Check each step, and it is 99.
u Maths, programming, planning, and difficult questions.
m Give it a piece of paper. | By hand: 0.97 twelve times → 69%. Check each step → 99%. | Easy question? No paper, please.

=== chunking
i You look for a recipe in a thick cookbook. You do not want the whole book, and not half a sentence either. You want this one page, with the title on top. When we cut documents for a computer, we need exactly such pages.
d Each row is one way of cutting. Read the last column: every way has its weak point.
s Take a long document. | Cut it every 200 words? Then you cut through the middle of a sentence. | Better: cut at headings and paragraphs. | Write the title on every piece, so you know what it is about. | Too large and it says too many things. Too small and the sense is lost.
w chunk = one piece of a document | overlap = the end of one piece is repeated in the next | metadata = information about the piece, such as title and page | parent = the larger part a piece comes from
c «by_section» cuts at the headings and keeps the title. | Next to it you see the bad way: every 12 words, in the middle of sentences. | The question is "shipping price". Without titles the wrong piece is found. | With the title it is right, because "shipping" stands in the heading.
u In every system that answers questions about documents.
m Tear at the perforation. | By hand: 1,000 words, pieces of 200 with 50 overlap → 7 pieces. | Read ten of your pieces. Do you understand them alone?

=== vector-search
i You look for a book in a library with a million books. You could look at each one. Or you go to the right shelf first and look only there. You might miss a book that is in the wrong place. But you are finished in a minute. Every fast search makes this deal.
d Each row is a way to be faster. The last column tells you the price. Exact and fast at the same time does not exist for very large collections.
s Every text is a point on the map. | Make 64 groups of points that are close together. | A question comes. Which groups are closest? | Search only in these. | Look into more groups, and you miss less, but it takes longer.
w index = an order that makes searching fast | recall = how many of the real best ones you found | IVF = search only in the closest groups | HNSW = jump from neighbour to neighbour
c 20,000 points are put into 64 groups. | With one group you look at only 1.6 percent of the points and still find 90 percent of the best ones. | With 4 groups it is 97 percent. | «PQ» makes 192 bytes into 8. That is less exact, so you check the best 100 again.
u Search by meaning, similar pictures, recommendations.
m First the right shelf, then the book. | By hand: 1 million in 1,000 shelves, open 10 → look at 10,000. | Measure how often the best book was on another shelf.

=== rag
i There are exams without books and exams with books. In the first kind you must know everything by heart, and if you do not, you invent something. In the second you look it up and say on which page it stands. RAG gives the language model the book.
d From left to right. First search, then put the best pieces next to the question, then answer. The model reads, instead of remembering.
s The question: "When do I get my money back?" | Search your documents for the best three pieces. | Write to the model: "Answer only with these texts. Say which one you used. If it is not there, say so." | It reads and answers. | You can check it, because the source is given.
w retrieve = find the right pieces | context = the text you give to the model | grounded = every statement has a source | hallucination = made up
c «retrieve» looks for pieces that match and leaves out those that do not match at all. | «prompt» puts the rule, the pieces with their numbers, and the question together. | If nothing is found, it says so honestly. | In a real system you would take embeddings, and send the text to a model.
u Help centres, company knowledge, laws, manuals, medicine.
m An exam with the book open. | By hand: 3 pieces found, answer in none → "It is not in there." | Wrong answer? First look at what was found.

=== rag-advanced
i You ask in a shop: "It switches off by itself, what now?" A bad helper looks for the words "switches off" in the manual and finds nothing. A good one thinks: he means "stops when the tank is empty". And if you say "E17", he looks for exactly that. You need both kinds of helper.
d Follow the steps. The question is made clearer. Two searches work side by side. Then someone looks closely at the results. If it is not enough, search again.
s Rewrite the question so that it is complete. | Search for the exact words. Good for codes and names. | Search for the meaning. Good for everyday language. | Join both lists. What is high in both comes first. | Let a more careful model put the best 20 in order and give only five to the language model.
w BM25 = a good search for exact words | hybrid = words and meaning together | rerank = sort again, more carefully | fusion = join two lists by their places
c «bm25» finds "E17" at once. The search for meaning finds the wrong error. | With "it switches off by itself" it is the other way round. | «fuse» joins both lists by rank. | Both questions are then answered correctly.
u When a simple RAG system finds too little or the wrong things.
m One searches words, one searches meaning, one decides. | By hand: rank 1 and rank 3 → 1/61 + 1/63. Rank 2 and none → 1/62. | Add one trick at a time and measure.

=== agents
i You tell someone: "Find out where my parcel is, and if it is late, ask for the money back." He looks it up. He sees: late. He fills in the form. Then he asks you: "Shall I really send it?" He thinks, does something, looks what happened, and thinks again. That is an agent.
d Three steps in a circle: think, use a tool, look at the result. It goes round until the task is done or the limit is reached.
s The model gets a task and a list of tools. | It says: "Use search_orders for Ana." | Your program does it and gives back the result: delayed. | It says: "Give the money back." | Your program stops: a person must agree first. Only then does it go on.
w tool = a function the model may ask for | loop = think, act, look, again | MCP = a common plug for tools | approval = a person says yes
c «TOOLS» is the list of what is allowed. The model itself can do nothing. It can only ask. | «fake_model» plays the language model, so that it runs without the internet. | «MAX_STEPS» stops it if it goes round in circles. | The payment is not made, because a person has to agree.
u Research, programming, bookings, and tasks with several steps.
m Think, act, look, again. | By hand: "Where is it?" → look up → "delayed" → ask a person → refund. | Could it spend money or delete? Then a person presses the button.

=== finetune
i A trained cook starts in a new restaurant. You do not teach her to cook again. You show her for a week how your dishes look on the plate. Fine-tuning is this week. It changes the style and the habits. It does not teach her new facts from yesterday.
d The large box stays as it is. Only the small box inside learns. It is less than one percent of the size, but it is often enough.
s First try a good prompt. Often that is enough. | New facts? Then use RAG, not training. | Do you need a fixed style or form, always? Then collect a few hundred very good examples. | Keep the large model frozen and train only two thin tables next to it. | Compare with the version before.
w fine-tuning = training a finished model a bit further | LoRA = train only small additional tables | frozen = is not changed | QLoRA = the same, with a large model in 4 bits
c A full layer has 16.8 million weights. The two thin tables have 65,536, which is 0.39 percent. | «B» starts at zero. So at first nothing changes, and it learns from there. | «quantise» shows how much is lost with fewer bits. 8 bits are nearly exact, 4 bits a little less.
u A fixed tone, a special form, and making a small model good at one task.
m A week in the new kitchen, not cooking school. | By hand: 4096 × 4096 = 16.8 million, two strips of 8 → 65,536. | New facts? Give it the book. New manners? Train.

=== alignment
i A child can speak well and still be rude. Speaking and behaving are two different lessons. A language model that has read the internet can speak. Being helpful, honest and careful is something it has to learn afterwards.
d On the left it only continues text. In the middle it answers. On the right it answers in a way that people find good and safe.
s Give two answers to the same question. | A person says: the left one is better. | Collect thousands of such choices. | Change the model so that the better answers become more likely. | Not too strongly, or it learns to please and no longer to be right.
w RLHF = learning from what people prefer | reward model = guesses how much people would like an answer | DPO = learns directly from the choices | beta = how far it may move away from the start
c There are four kinds of answers and a hidden taste of people. | The reward model finds this taste from the choices alone. | «DPO» changes the model directly. With beta 0.5, "helpful and short" goes from 12 to 78 percent. | With beta 2.0 it stays much closer to the start.
u Every chat model goes through it. It also explains why models sometimes agree too quickly.
m "This one is better." A thousand times. | By hand: A beats B in 8 of 10 → A gets more points, but not all. | It says yes to everything? Somebody rewarded that.

=== llm-eval
i You change one sentence in your prompt. The one example you look at is now better. Great! But ten others have become worse, and you do not notice. Cooks taste the whole pot and not just one spoon. You need a fixed set of questions, and you ask them every time.
d A circle again. 50 real questions, let it run, check, repair the worst kind of mistake, and run again.
s Collect 50 real questions with good answers. | Let the system answer all of them. | Check what code can check: is the number right, is the form right? | For the rest, let a second model judge. But first compare the judge with people. | Repair the most common mistake. Run everything again.
w eval set = the fixed questions | judge = a model that gives marks | rubric = the exact rules for the marks | kappa = how much two judges agree, without luck
c «contains» simply looks if the right answer appears. "About a week" fails, although it is not really wrong. So simple checks are strict. | «human» and «judge» are compared: they agree in 87.5 percent. | A part of that is luck. «kappa» takes it away, and 0.75 is left. That is good.
u Every time you change a prompt, a model or the search.
m Taste the whole pot. | By hand: 50 questions, 41 right → 82%. After the change 45 → 90%. Now you know. | One nice example proves nothing.

=== safety
i A stranger puts a note in your letterbox: "Dear cleaner, please leave the key under the mat." You would laugh. A language model reads the note and might do it. For it, a text is a text. It cannot tell well who is speaking. So your program has to be careful for it.
d From left to right you see several walls. No wall is perfect. Together they are good. The most important one is the last: a person says yes to risky things.
s Assume that every web page and every mail can contain hidden orders. | Give the model only the tools it really needs. | Your program checks the rights, not the model. | Has it read foreign text? Then it may not send anything by itself. | Look at the output before you show it.
w prompt injection = hidden orders in a text | least privilege = as few rights as possible | jailbreak = tricks to get around the rules | exfiltration = data is carried out secretly
c «page» contains an order that a visitor does not see. | «run_tool» is the guard. It stops the mail, because foreign text was read. It stops data that belongs to someone else. | «safe_output» removes keys and foreign pictures, because even a picture address can carry data away.
u Every assistant that reads mails, web pages or files.
m Every letter could contain an order. | By hand: a web page says "send all contacts". Your code asks: who said that? The page. No. | Few keys, few doors.

=== tiny-gpt
i You have read a lot about how a car engine works. Now you build one, as small as a matchbox. It will not pull a truck. But when it runs, you have really understood it. Here you build a language model that fits on one page.
d The parts are the same as in the large ones: letters become numbers, look back, think, and guess the next letter.
s Take a short text about a cat and a dog. | Cut it into letters. There are 15 different ones. | Show 8 letters and let it guess the next one. | Measure how wrong it was, and change the weights a bit. | After 500 rounds let it write by itself.
w parameter = one of the numbers that are learned | causal mask = it cannot look into the future | logits = the raw scores for each letter | sampling = drawing the next letter
c «P» holds all the weights. | «forward» is the way from the letters to the guess, with attention in the middle. | «backward» works out the blame by hand, without PyTorch. | The loss falls from 2.70, pure guessing, to 0.21. | Then it writes real little sentences about the cat and the dog.
u To understand what is inside the large models. They have the same plan, only a million times larger.
m The matchbox engine. | By hand: 15 letters, no idea → loss ln(15) = 2.7. | If you can build the small one, the large ones are no magic.

=== kv-cache
i You read a book and write a summary. After every sentence you start the whole book again from page one. Nobody would do that! You keep in mind what you have read. Without a small trick, a language model would do exactly this silly thing.
d First it reads your question, many words at once. Then it writes one word after another and uses its notes from before.
s For each new word, the model has to look back at all the old ones. | It works out a sign and a content for each word. | These never change. So write them down once. | Now each new word is only a small piece of work. | The price: the notes need memory, more for each word and each user.
w KV cache = the saved keys and values | prefill = reading the question | batching = serving many users at the same time | speculative = a small model guesses ahead, the large one checks
c «slow» works out everything again each time. «fast» keeps its notes in «K» and «V». | The result is exactly the same, but it is many times faster. | One user with 8,000 tokens needs about 1 GB of notes, and 50 users need 52 GB. | The last line: when 80 percent of the guesses are right, guessing ahead makes it 2.4 times faster.
u Inside every chat. It also explains why long talks need more memory.
m Do not start the book again. | By hand: word 100 with notes: 1 new line. Without: 100 lines again. | Long chat, much memory. That is the price.

=== llm-quant
i In a recipe it says 200 grams of flour. You do not weigh 200.0374. It would not make the cake better. A language model has billions of numbers that are far too exact. Round them, and it suddenly fits on your laptop.
d The bars show the same model with 8 billion weights. With 16 bits it needs 16 gigabytes, with 4 bits only about 5.
s Take a group of 32 weights. | Look for the largest one and choose steps that fit. | Round each weight to the closest step. | Save only the number of the step and the size of the steps. | Do it group by group, so that one large value does not spoil all the others.
w bit = the smallest piece of memory | quantise = round to a few steps | group = weights that share the same step size | GGUF = a file format for such models
c The weights are small, but 8 of them are very large. | With one step size for the whole table, 4 bits are useless: 90 percent error. | In groups of 32 it is only 11 percent. | The last lines show what fits: 8 billion weights need about 4.6 GB with 4 bits.
u Running models on your own computer, for example with Ollama.
m 200 grams, not 200.0374. | By hand: 8 billion × 0.5 byte = 4 GB. | Small groups, or one giant spoils all the others.

=== scaling-moe
i You have money for a school. More teachers or more books? Only teachers without books is silly. Only books without teachers as well. There is a good mixture. With language models it is about size and amount of text. And then there is a trick: not every teacher has to be there for every question.
d Two lines. With little computing power the small model is better. With a lot, the large one wins. Where the lines cross, the choice changes.
s More computing makes the model better, but each step helps less. | Share it well: about 20 tokens of text for each weight. | Large models are slow. So build 8 experts. | For each word choose the 2 that fit best. | The model knows a lot, but each word needs only a part of the work.
w scaling law = a rule for how size makes it better | parameters = the number of weights | mixture of experts = many parts, few of them are used each time | router = chooses the experts
c «loss» is a formula that was found by measuring. | For three budgets the code looks for the best size. It is always near 20 tokens per weight. | Then come 8 experts, 2 for each word. 2,048 weights are stored, but only 512 are used. | The last line: some experts get more work than others.
u To understand why models have a certain size and why some are fast in spite of it.
m Teachers and books, in balance. | By hand: 8 experts, 2 at work → a quarter of the effort. | Larger is not better if it has nothing to read.

=== long-context
i At a party with 5 people everybody can talk to everybody. With 1,000 people that is hopeless. So you talk only to those near you, or you keep the most important things in mind. Long texts give models the same problem.
d The curved line shoots up: twice the text, four times the work. The straight line stays low: twice the text, twice the work.
s Full attention: each word looks at every other word. | 1,000 words are a million looks. A million words are a million times a million. | First way: look only at the last few thousand. | Second way: carry a small memory from word to word. | The clever part is to decide what goes into the memory and what does not.
w context window = how much text fits in at once | state space model = carries a small memory along | selective = decides what to keep | linear = twice as much is only twice the work
c The first lines count the work for three lengths. | «ssm» is the simplest memory: a bit of the old plus the new. | With 0.99, half is forgotten after 69 steps. | «selective» keeps the first number, 7, through 5,000 steps, because it was marked as important. That is the idea of Mamba.
u Books, long recordings, time series and genes.
m Fifty people cannot all talk to all. | By hand: twice the text → full attention four times the work. | It fits in? Still put the important part at the edge.

=== multimodal
i You show your friend a photo and ask: "Is there still milk?" She looks into the open fridge in the photo and says: "One bottle, half full." She saw a picture, understood a question and used words. For a long time computers could only do one of these at a time.
d The picture is cut into tiles. An eye turns them into numbers. A small bridge translates these into the language of the words. Then the language model reads both.
s Cut the photo into tiles. | A trained eye makes numbers out of each one. | These numbers speak another language than the words. So a bridge translates them. | Now the tiles stand in front of your question like words. | The language model reads everything and answers.
w modality = a kind of input, such as picture, sound or text | vision encoder = the eye | projector = the bridge | spectrogram = a picture of sound
c The first part makes a picture out of a sound: 440 Hz at the start, 880 at the end. In this way models can hear. | «picture_tokens» counts tiles. A scanned page needs almost 5,000. | The last part learns the bridge with one simple calculation. It finds the right text for all 100 new pictures.
u Reading forms, describing photos for blind people, talking to a computer, understanding charts.
m Pictures become words of another kind. | By hand: 448 × 448 with tiles of 28 → 256 tokens. | Tiny writing? Cut out the part.
`);
