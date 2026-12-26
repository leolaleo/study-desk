/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== ngram
i "Once upon a ..." You know it. "Happy birthday to ..." You know that, too. You have never studied it. You have only heard it so often that the next word comes by itself. Exactly this can be done with a pencil and a list of tally marks.
d After "the" came the cat six times, the dog three times and the moon once. So the next guess is easy.
s Go through a text, word by word. | For each word, note what came after it. | Turn the marks into chances. | Draw the next word, add it, and go on. | Look back two words and not one, and the text gets better.
w n-gram = n words in a row | context = the words before | perplexity = how surprised it is | smoothing = a small chance for everything
c The text is made of a few simple sentences. | Looking back further makes the model less surprised, but the gain gets smaller. | At the end it writes new sentences that sound right, although it understands nothing.
u Keyboards, spelling, quick checks of text, and to understand what the large models do.
m Tally marks that talk. | By hand: "a b a c a b": after a: b 2, c 1 → b with 67%. | A large model surprises you? It does the same, only with a much longer memory.

=== ner
i A letter from the insurance. You look for only three things: how much, until when, and to which account. You skim the rest. Your eyes jump to numbers and names. A computer can learn this kind of jumping.
d The marked words are what you are looking for. Below stands what kind each of them is.
s Which facts do you need? Write a short list. | For dates, amounts and numbers, write a pattern. | For names, let a model mark the words: begins, goes on, outside. | Join the marked words. | Compare with the text: does it really stand there?
w entity = a name, place, date or amount | span = from here to there in the text | BIO = begins, inside, outside | extraction = pulling facts out
c Five patterns find five facts. | «spans» joins B and I tags to whole names. | The model has found "York" only, so this one counts as wrong. | The last line catches an invented city: Bergen is not in the text.
u Bills, contracts, medical letters, news, and filling databases.
m Marker, not crystal ball. | By hand: "Leo met Mei Ling" → B, O, B, I. | An answer looks strange? Search for it in the text.

=== text-metrics
i Your friend translates a joke. It is still funny, but not one word is the same as in your translation. Whose is better? You cannot count that. But if you have to compare a thousand translations tonight, you will count anyway. So you should know what the counting cannot see.
d Look at the last column. Each measure is blind in one eye, and each in another one.
s Take a good text that a person has written. | Count how many pieces are the same. | Few? Then it may be bad, or only different. | Many? Then it may be good, or have one fatal "not" in it. | So read a few yourself, always.
w reference = the good text from a person | n-gram overlap = equal pieces | faithful = says nothing that is not in the source | judge = a model or a person that gives marks
c The copy gets 1. | The one with the same meaning gets almost nothing. | The wrong one, with "not", looks excellent. | So never trust a single number.
u Translation, summaries, chatbots, and comparing two versions of a prompt.
m Twins in words are not twins in meaning. | By hand: "a b c d" against "a b x d" → 3 of 4 words = 0.75. | A score went up? Read ten examples before you celebrate.

=== token-cost
i You call a friend who forgets everything as soon as you hang up. Each time you must tell the whole story from the beginning. The first call takes a minute, the tenth takes half an hour. With a language model you pay for each of these minutes.
d The bars show how much goes in at each turn. Your question is always the same length. What grows is the past.
s Count the fixed part: your instructions. | Add the history. It grows at each turn. | Add the new question and the answer. | Multiply by the prices. | Now try: cache the beginning, or keep only the last part.
w token = about four letters of English | input and output = what you send and what comes back | prompt cache = a discount for an equal beginning | latency = how long you wait
c «chat» adds up all turns. | 40 turns cost far more than 40 times the first one. | With a cache the price falls to a small part. | The last line works out how long an answer takes.
u Every product with a language model, and planning before you start.
m The past rides along, and it pays full fare. | By hand: 1,000 in at 3 and 200 out at 15 per million → 0.003 + 0.003 = 0.006 dollars. | Too expensive? First look at what you send.

=== context-eng
i You ask a very clever stranger for help, but he has only one sheet of paper in front of him and no memory. What do you write on it? Not your life story. Also not only "help!". This one sheet decides how good his answer is.
d Five layers from top to bottom. The rules stand first, the task and the form last. In between there is only what is needed for this question.
s Write the rules, short and clear. | Look for facts that fit the question. Take only the best. | Take the newest messages. Shorten the old ones. | Write the task at the end. | Count: does it still fit? If not, throw out the least useful thing.
w context = everything the model sees now | compaction = making the old part short | distraction = text that leads it astray | budget = how many tokens you allow
c «score» chooses the facts about refunds. The cat stays outside. | The history is filled from the back, so the order number is kept. | The long small talk is replaced by one line. | The task stands at the very end.
u Assistants, agents, programs that write code, RAG.
m One sheet of paper. Fill it well. | By hand: 1,000 tokens allowed, rules 200, task 50, answer 250 → 500 left for facts and history. | A bad answer? First read what the model really got to see.

=== tool-calls
i You are on the phone with your grandmother and fix her computer. You see nothing. You say: "Click on the blue button." She clicks and tells you what happens. You know what to do, and she has the hands. A model and your program work together like that.
d The model never does anything itself. It writes a wish. Your code decides, does it, and tells the model how it went.
s Describe each tool: name, purpose, values. | The model chooses one and fills in the values. | Check: does it exist? Is everything there? Is the type right? | Run it. If it fails, say clearly why. | Give the result back, and the model writes the answer.
w schema = the exact form of the values | validate = check before running | enum = only these values are allowed | side effect = it changes something in the world
c «call» is the guard. It checks step by step, from the JSON to the values. | "town" is a wrong name, "kelvin" a wrong value, "delete_all" does not exist. | Each error tells the model how to do it right. | Even Atlantis does not crash the program.
u Assistants that look something up, calculate, book or write.
m The head asks, the hands decide. | By hand: tool add with a = "2" → text, not a number → refused. | A tool that deletes or pays? A person must press the button.

=== hallucination
i "What was the name of your teacher in third grade?" You think: Miss ... Baker? Or was it Barker? You say "Baker", and it feels right. Your brain has filled a gap. You do it every day. A language model does it too, and it never blushes.
d Four things that help. The first one is the strongest: whoever may look it up does not need to guess.
s Give it the text in which the answer stands. | Say: if it is not there, say so. | Cut the answer into single sentences. | Look for each one in the source. Do the numbers fit? | What is not found is thrown out or marked.
w hallucination = sounds right, is made up | grounded = supported by a source | faithful = says only what the source says | abstain = rather say nothing
c The first sentence stands in the source. The second has a wrong number. The third one is invented. | Comparing words and numbers finds both mistakes. | Asking ten times shows the difference between knowing and guessing.
u Everywhere somebody relies on the answer.
m Fluent is not true. | By hand: source "open 9 to 5", answer "open 9 to 6" → 6 is not in the source → mistake. | A detail that is strangely exact? Check it first.

=== assistant-memory
i Your doctor sees fifty people a day. She does not remember you. But before you come in, she looks at your card for ten seconds: allergy to penicillin, knee last spring. And then she talks to you as if she knew you. The card is the memory.
d On the left something is said. A small part goes into the notebook. Next time only the notes that fit are brought back.
s After a chat ask: is there anything that will still matter next month? | Write it down as one short sentence. | Does it replace an old note? Then change that one. | Before the next answer, look for notes that fit. | Let the person read and delete them.
w short-term = the current conversation | long-term = notes between conversations | recall = bring back what fits | stale = no longer true
c «learn» picks out facts by simple patterns. In real systems a model does this. | Oslo is replaced by Pune, because there is only one place for the city. | «recall» finds the bad exam because the words fit. | «forget» really deletes.
u Personal assistants, tutors, customer service.
m A card in the drawer, not a tattoo. | By hand: "I like tea", later "I prefer coffee now" → keep only coffee. | Would the person be shocked to read this note? Do not write it.

=== graph-rag
i Who is the cousin of your neighbour's teacher? It is not written anywhere. But you know the neighbour, the neighbour knows the teacher, the teacher has a cousin. Three small steps, and you are there. Normal search cannot take steps. It can only find.
d In the middle is one company. Each line leads to something that stands in another document. Follow two lines, and you know something that nobody has written down.
s Read each document and write down small facts: who, does what, with whom. | Join the same names. Now there is a net. | A question comes: where does it begin, and where does it end? | Walk along the lines. | Give the model the facts on the way, with their sources.
w triple = who, relation, whom | hop = one step in the net | community = a group that is closely connected | entity resolution = Blue Ocean and Blue Ocean Ltd are the same
c Four documents give five small facts. | «path» finds the way from the company to Leo Berg, over a second document. | No single document names both. | «parts» finds groups that you could summarise beforehand.
u Investigations, law, medicine, spare parts, large collections of company papers.
m Red threads on the wall. | By hand: A → B in d1, B → C in d2 → A and C are 2 hops apart. | Is the answer in one paragraph? Then you do not need a graph.

=== multi-agent
i You want to bake a cake for four people. Do you call a team with a project manager, a flour expert and an egg expert? No. You bake it. But for a wedding with 200 guests, you do need several people, and somebody who keeps the overview.
d Begin at the bottom. Go one floor up only if the floor below was not enough. Most things live on the ground floor.
s Try with one good prompt. | Not enough? Split it into fixed steps. | You do not know the way beforehand? One agent with tools. | Can parts be done independently? Several at once. | Always: let somebody or something check.
w workflow = fixed steps, you decide the way | agent = the model decides the way | orchestrator = shares out the work and joins it | evaluator = checks and sends it back
c Five good steps in a row are together only 77 percent good. | With a check at each step it is far better. | «route» sends each question to the right expert. | The last lines: ten readers are quicker, forty are slower again, because they must talk.
u Research over many pages, large programs, customer service with several topics.
m One cook, one checker. | By hand: 0.9 × 0.9 × 0.9 = 0.73. Three "good" steps. | Somebody proposes ten agents? Ask for the result with one.

=== synthetic-data
i You need a thousand exam questions, but you have only ten. You ask a clever friend to write more. She writes a thousand in an hour. Great! Then you read them: half are nearly the same, some are wrong. Her work was quick. Yours begins now.
d The first arrow is easy. The value arises in the middle, where things are thrown away.
s Collect a few dozen real examples. | Let a model write many new ones, as different as possible. | Check each one: with code, with a second model, a part by hand. | Throw out the nearly equal ones. | Train with the mixture, and test only with real ones.
w synthetic = made and not collected | distillation = a small model learns from a large one | filter = keep only the good ones | collapse = it becomes narrower and narrower
c A quarter of the written labels are wrong. | «good» keeps only what can be checked, and doubles disappear. | The test uses real sentences that nobody generated. | The last line shows how variety shrinks when each generation learns only from the one before.
u Rare cases, private data, small models for one task, tests for assistants.
m Write much, keep little. | By hand: 1,000 written, 30% wrong, half of the rest doubles → 350 left. | It works on made-up data? Now try ten real cases.

=== grpo
i You teach a child to throw a ball through a hoop. You do not say: "Bend the elbow by 40 degrees." It throws eight times. Three go in. It feels what was different in these three. Next time it does more of that. No teacher, only a hoop.
d Go around the circle. The important word is "group": a try is good if it is better than the others for the same task.
s Take a task whose answer can be checked. | Let the model try eight times. | A program checks: right or wrong. | Compare with the average of the eight. | Make the better ways more likely, the worse ones less likely.
w reward = the point for a try | advantage = better or worse than the group | verifiable = a program can check it | reward hacking = finding a hole in the reward
c Four ways to work, each right in a different share of the cases. | After training, the careful way is used nearly always. | With a reward that also likes length, it learns to talk a lot. | «check» runs programs and counts passed tests.
u Reasoning models, programming assistants, maths.
m Hoop, not lecture. | By hand: 8 tries, 2 right → average 0.25. The right ones get +0.75, the wrong ones −0.25. | Before you train: how would you cheat on this reward?

=== interp-llm
i A clock ticks behind glass. You see the hands, but not why they move. You take off the back. Hundreds of wheels! Slowly you find out: this one makes the seconds. You hold it, and the hand stops. Now you know it. In this way people today look into language models.
d The sentence becomes numbers. In these numbers a direction lights up. If you push it by hand, the answer changes. Then it was really the cause.
s Take the inner numbers for many sentences. | Can a small model read from them if the sentence is French? | Then the information is there. | Split the mixture into single ideas. | Push one of them. Does the answer change? Then it is used.
w activation = the inner numbers for one input | feature = a direction that stands for an idea | probe = a small reader | steering = pushing a direction
c 80 ideas share 40 numbers. No single number belongs to one idea. | The probe still reads idea 7 well. | The autoencoder finds most of the 80 directions again. | Pushing direction 7 raises exactly its score.
u Research, safety, finding out why a model fails.
m Take off the back of the clock. | By hand: direction (0.6, 0.8), numbers (3, 4) → 0.6 × 3 + 0.8 × 4 = 5: strongly on. | "The model thinks ..." Ask: did somebody push it, or only look?

=== small-local
i For the evening walk you do not need a car. For the way to school, a bicycle is enough. With language models everybody first thinks of the largest one. But half of all tasks are only around the corner, and there a small one is quick, free and discreet.
d Look for your computer in the middle column. The right column tells you what you can expect from it.
s How much memory does your computer have? | Take a model that needs less than that. | Write a clear prompt with one example. | Test it with fifty real cases. | Not good enough? One size larger, or pass only the hard cases on.
w open weights = you may download the model | quantised = made smaller, for example 4 bits | GGUF = a file format for local models | offline = without the internet
c «gb» works out what fits. 8 billion weights need about 5 to 6 GB. | «speed» divides the speed of the memory by the size. | The mixture is as good as the large one here but needs only a quarter of its calls. | The second block talks to Ollama on your own computer.
u Private notes, companies with strict rules, trains and planes, and this page: the teacher can use such a model.
m Bicycle first. | By hand: 3 billion × 0.5 byte = 1.5 GB plus a bit. | It rambles? Shorter task, clearer form, one example.
`);
