/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== nl-levels
i Someone says "nice weather" in the pouring rain. Every word is clear, and still a computer gets it wrong. The joke lives on the top floor.
s Ask which floor your task needs. | Test each floor alone. | Look for the lowest floor with an error. | Repair there first.
w morphology = how words are built from parts | syntax = how words form a sentence | semantics = what it means | pragmatics = what the speaker wants with it
u To find out where a voice assistant fails: hearing, understanding or reacting.
m A house with floors | Take "He did not take the unopened letters". Find word parts, doer, action and thing. | Repair the lowest broken floor first.

=== nl-stem
i In a search box you type "mouse" and miss the page about "mice". One small lookup table would have helped.
s Ask whether the task needs word forms at all. | For search, try stems or lemmas. | Look at fifty results by eye. | For language models, change nothing.
w inflection = the change of a word for time, number or person | stem = the word with its ending cut off | lemma = the form in the dictionary
c The first rule turns ies and ied into i. | The second rule cuts ing, ed and s. | The small dictionary knows the true forms, also the odd ones like mice.
u Search boxes, word counts, and word clouds.
m Coat and wardrobe | children, better, sang: child, good, sing. | Cut for search, look up for clean, leave it for language models.

=== nl-pos
i "Time flies like an arrow." Is "flies" what time does, or are they insects? You did not hesitate. A computer has to calculate.
s Collect sentences with known tags. | Count which tag a word likes. | Count which tag follows which. | Multiply both and take the best.
w part of speech = the job of a word: noun, verb, adjective | transition = how often one tag follows another | Viterbi = a way to find the best chain of tags at once
c Each word comes with its tag after the slash. | word counts words per tag, move counts tag after tag. | score multiplies both, and max takes the best tag.
u Counting opinions, cleaning keywords, checking grammar.
m The neighbour gives it away | "Can you can a can?" The first is a helper verb, the second a verb, the third a noun. | Word times neighbour.

=== nl-parse
i "I saw the man with the telescope." Who has the telescope? There are two trees, and both are right.
s Find the verb. | Ask who does it. | Ask to whom or what. | Hang the small words on their neighbours.
w head = the word that another word hangs on | root = the word at the top, mostly the verb | dependency = the thread between two words
c head gives for each word the position of its parent, and -1 means root. | job names the thread. | The last lines read subject and object of the root.
u Reading facts from news, contracts and reports.
m A mobile above a cot | Draw it for "The nurse gave the child water": gave, below it nurse, child and water. | Verb on top, then ask who and whom.

=== nl-coref
i Mother tells a story: "And then he said to him that he should give it to her." The whole family laughs. That is how a computer feels.
s Mark all names and small words. | Check gender and number. | Take the nearest that fits. | Ask whether the meaning agrees.
w mention = each place where somebody is named or meant | coreference = two mentions of the same one | pronoun = a stand-in such as he, she, it
c people and pron give each word a gender. | seen remembers who has appeared so far. | The last one that fits gets the link.
u Summaries, chat with memory, searching in long documents.
m Threads on a pinboard | "Tom lost his key. It was in the car." his to Tom, it to key. | Nearest first, then meaning.

=== nl-wsd
i You type "jaguar" into the search box. A cat or a car? The search engine quickly looks at what you searched before.
s List the possible meanings. | Collect hint words for each. | Compare with the sentence. | Take the meaning with the most hits.
w word sense = one of the meanings of a word | context = the words around it | Lesk = the old method that counts shared words
c Each meaning has a set of hint words. | The sentence becomes a set, too. | The sign & keeps the shared words, and the larger number wins.
u Search, translation, counting names in the news.
m An actor and a costume | "He hit the ball with a bat" and "The bat sleeps by day": sport, animal. | The neighbours decide.

=== nl-sent
i 4.2 stars on average, and still the guests stay away. Someone reads by topic: the food has 4.9, the waiting time 1.8.
s Choose the parts: food, service, price. | Cut the text at "but" and at full stops. | Mood per part. | Check a hundred by hand.
w polarity = good, bad or neutral | aspect = the part that is spoken about | negation = turning the meaning with "not" or "never"
c The text is cut at full stops and at "but". | Each piece finds its topic. | A "not" within two words before turns the value around.
u Reviews, support mails, surveys with free text.
m A school report | "Nice room, terrible bed, no breakfast." Room good, bed bad, breakfast bad. | First the part, then the mood.

=== nl-qa
i You ask for the notice period in a contract. Do you want a nice sentence, or do you want to see paragraph 7? In a contract: paragraph 7.
s Find the right place. | Give the place, or a sentence plus the place. | Set a limit for "I do not know". | Test with questions that have no answer.
w span = a piece of the text with start and end | exact match = the answer is the same, letter by letter | unanswerable = the text does not hold the answer
c The text is cut into sentences. | Question and sentences become vectors, and the product is the likeness. | Below the limit there is no answer.
u Help pages, contracts, house rules.
m An exam with an open book | Text: "Rent is due on the third." Q: when is rent due? Underline "on the third". Q: how high? Not there. | Point first, then write.

=== nl-ner2
i In "Bank of America" the model marks only "America". The report then says: a country has gone bankrupt.
s Give each word B, I or O. | Turn tags into whole names. | Compare start, end and kind. | Report precision and recall on names.
w BIO = begin, inside, outside | sequence labelling = one label per word | CRF = a layer that knows which label may follow which
c spans walks along the tags and notes start and end. | The sets a and b hold whole names. | Shared elements are the hits.
u Names in mails, medicines in reports, blackening of personal data.
m Locomotive and wagons | "Ana Lopez flew to Rio de Janeiro": B I O O B I I. | Whole name or no point.

=== nl-topics
i The boss asks: "What are people writing to us about?" You have 40,000 mails and one afternoon.
s Throw out greetings and signatures. | Turn texts into numbers. | Try 5, 10 and 20 topics. | Read ten texts per topic. | Give names.
w topic = a group of words that appear together | NMF = splitting a table into parts that only add up | LDA = the classic: each text is a mix of topics
c TfidfVectorizer turns each comment into a row of numbers. | NMF looks for three patterns. | components_ holds how important each word is per topic.
u Support mails, open answers in surveys, many news texts.
m A box of buttons | late, parcel, courier: which name? Delivery. | Machine groups, you name.

=== nl-mt
i The leaflet for a medicine is translated. Everything reads well. One "not" is missing.
s Read the full sentence. | Write word by word, look back each time. | Check numbers, names and "not". | Let a speaker read a sample.
w encoder = the part that reads | decoder = the part that writes | beam search = keeping several half-finished sentences and dropping the weak ones | chrF = like BLEU, but with letters
c The table says how strongly each new word looks at each old one. | The softmax turns it into shares that add up to 1. | argmax shows the place with the strongest look.
u Shops in several countries, subtitles, support.
m The finger on the page | "I do not like it": which word must never get lost? not. | Fluent is not faithful.

=== nl-lowres
i The assistant answers your grandmother politely, but in the wrong dialect, and half of it is wrong. In the report it said: works in 100 languages.
s Look for a related language with much data. | Collect plain text in the small language. | Make pairs by translating back. | Report each language alone.
w low-resource = a language with little text for training | back-translation = making rough pairs from clean text | transfer = using what was learned elsewhere
c The model learns only Spanish. | Whole words often do not match in Galician. | Letter groups such as "bue" or "ente" are shared by both languages, so look at whether they carry over.
u Offices, health information and voice services for everybody.
m The menu in Portugal | Count shared letters in "night", "Nacht", "noite". | Neighbour first, average never alone.

=== nl-dialog
i "For Friday, please." "How many people?" "Four. No, five, my sister is coming." A good waiter crosses out a number. A bad program starts again.
s Write down which facts you need. | Fill what was said. | Ask for one missing thing. | Repeat everything, then act.
w intent = what the person wants, for example to book | slot = a fact that is needed | dialogue state = all boxes and what stands in them now
c read looks for a day, a time and a number. | box keeps what was said before. | If something is missing it asks, otherwise it repeats everything.
u Bookings, hotlines, orders by voice.
m A form with a voice | "Pizza at 6 for two": which box is empty? Which pizza. | Fill, ask, repeat, act.

=== nl-ngram
i "Good morning, ladies and ..." You know the word. "Tomorrow I will buy a ..." Now you hesitate between hundreds. That is perplexity.
s Take text the model has never seen. | Ask at each word: how likely was it? | Average the logarithms. | Turn it back with exp.
w n-gram = n words in a row | perplexity = the number of words it hesitates between | smoothing = a small chance for what was never seen
c one counts words, two counts pairs. | p gives the chance of b after a, with a crumb for unseen pairs. | The average of the logs, turned back, is the perplexity.
u Comparing language models with the same tokens, finding odd texts.
m Ladies and ... | Chances 1/2 and 1/8: product 1/16, root 1/4, so perplexity 4. | Less surprise is better.

=== nl-phon
i On the phone your name becomes "Anna with an M?". The line cuts off the high tones, and exactly there lives the difference between s and f.
s Record with 16,000 values per second. | Cut into short pieces. | Measure the tones in each. | Lay the pieces side by side as a picture.
w phoneme = the smallest sound that changes a word | formant = a strong tone made by the shape of the mouth | spectrogram = the picture of tones over time
c Each vowel is built here from two tones. | rfft measures how strong each tone is. | The two largest are the ones that were put in.
u The start of every speech recognition and every voice.
m A bottle that changes shape | Say "ee" and "oo" slowly and feel your lips. | Time, pitch, strength.

=== nl-asr
i The doctor dictates "no fever". The text says "low fever". Only one word is wrong.
s Collect real recordings from your users. | Write the true text by hand. | Count the errors. | Look at numbers, names and "no" apart.
w ASR = automatic speech recognition | WER = wrong, missing and extra words, divided by all true words | mel = a scale of pitch as the ear feels it
c The table d holds the fewest steps to turn one text into the other. | Each step is one missing, extra or changed word. | The corner at the bottom right is the answer.
u Dictation, subtitles, notes from meetings.
m Dictation at school | True: "I am here now". Got: "I here right now". One missing, one extra: 2 of 4. | Same rate, different damage.

=== nl-tts
i "I never said she stole it." Say it seven times and stress another word each time. Seven sentences.
s Write out numbers and short forms. | Turn words into sounds. | Set melody and pauses. | Make the wave and listen to it yourself.
w prosody = the melody of speech | vocoder = the part that makes a wave out of a picture of tones | SSML = marks in the text for pauses and stress
c num turns a number into words, in three steps of size. | speak first replaces the short forms. | re.sub finds each number and calls num.
u Reading aloud, navigation, help for people who cannot see well.
m Reading to a child | "St. James St. 21": saint james street twenty one. | Words, sounds, melody, wave.

=== nl-diar
i The minutes of the meeting say: "I will do it by Friday." Everybody looks at everybody.
s Cut out silence. | Make pieces of one or two seconds. | Turn each into a vector. | Group near ones. | Match with the text.
w diarization = who spoke when | voice activity = is anybody speaking at all? | speaker embedding = a vector for a voice
c Each speaker has a vector, each piece is that vector plus noise. | The vectors get length 1, so only the direction counts. | Pieces nearer than 0.6 come into one group.
u Minutes, interviews, calls in support.
m Closed eyes | Pieces at 0.1, 0.9, 0.2, 0.8: how many voices? Two. | Sound, vector, group.

=== nl-bertscore
i A pupil writes "the king died" and the solution says "the monarch passed away". The strict teacher gives zero points.
s Write good answers by hand. | Turn words into vectors. | Find the nearest partner for each word. | Average in both directions. | Check numbers and names apart.
w reference = the good answer to compare with | recall = how much of the reference was covered | precision = how much of the answer is supported
c The small vectors here are made by hand. A real score takes them from a model. | s holds the likeness of every pair. | The best partner per row and per column, averaged, gives recall and precision.
u Comparing versions of a summary or a translation.
m Two cooks, one dish | "He bought a car" and "He purchased an automobile": BLEU low, BERTScore high. | Good for meaning, blind for numbers.

=== nl-style
i You read the letter from the insurance company three times. You are not stupid. The letter has 41 words per sentence.
s Count words per sentence. | Cut at "and" and "which". | Swap long words for short ones. | Check that nothing is missing.
w readability = how much effort reading costs | syllable = a beat in a word: ta-ble has two | plain language = writing that is understood at first reading
c syll counts groups of vowels, and a silent e at the end does not count. | flesch puts sentence length and word length into one number. | The second text wins clearly.
u Letters, leaflets, help pages, prompts.
m Roots and hills | "We regret to inform you that the item is unavailable": We do not have it. Sorry. | One thought, one sentence.

=== nl-spell
i Your phone turned "see you at the bar" into "see you at the war". It knew the letters, but not you.
s Is the word known? Leave it. | List all words one step away. | Take the most frequent. | If none fits, change nothing.
w edit distance = the number of steps from one word to another | noisy channel = the idea that a clear word went through a noisy line | autocomplete = guessing the end of a word
c near builds all words that are one step away: delete, swap, change, add. | fix leaves known words alone. | Among the known candidates the most frequent one wins.
u Search boxes, keyboards, cleaning of typed data.
m Near and frequent | "hte": the, hate? One swap gives the, one letter gives hate. "the" is more frequent. | Unknown name? Hands off.

=== nl-pipeline
i A team pays a large model to find the word "invoice" in the subject line. Two million times a day.
s Can a rule do it? | Can a small model do it? | What does a mistake cost? | Only then the large model. | Later teach a small one.
w rule = a pattern written by hand | fine-tune = teaching a finished model your task | distil = a small model learns from a large one
c Each line is a task with its number per day. | cost holds invented prices per request. | The product shows what the day costs.
u The first design meeting for each text project.
m Crane and picture | 50 texts a day or 5 million: which one gets the large model? The 50. | Smallest thing that works.

=== nx-unicode
i You search for "café". It stands there. Not found.
w Unicode = a number for each sign of the world | NFC = the short form
u Cleaning texts from the web, names in lists, and search.
m Twins | len of "e" plus accent: 2. | Normalise first, then compare.

=== nx-casefold
i "Will Will Smith?" Try that in small letters.
w lowercase = make small | clue = helps to decide
u Search, sorting texts, finding names, and choosing a model.
m The party | "MAY" and "May": what is lost? Month or maybe. | Depends on the task.

=== nx-sentsplit
i "Prof." is not a sentence. The program thinks so.
w segment = cut into parts | abbreviation = short form with a dot
u Preparing texts for translation, search and reading aloud.
m Red lights | "At 5 p.m. it rained.": 1. | Dot, space, capital, and no short form.

=== nx-stopw
i 5 stars for a review that said "not worth a single star".
w stop word = frequent, says little | negation = turning into the opposite
u Word counts, topics, and reading older code.
m Packing | Which others besides not? no, never, without. | Read the list before using it.

=== nx-bow
i How does a program calculate with sentences? First very crudely.
w vector = a row of numbers | vocabulary = all different words
u Sorting mails and news by topic, and a first number to beat.
m The bag | "to be or not to be": to 2, be 2, or 1, not 1. | Count, ignore the order.

=== nx-ngramfeat
i "good" alone: happy. "not good": no longer.
w bigram = two neighbours | feature = a column for the model
u Sorting reviews and mails with simple models.
m The couple | "I am here": I am, am here. | Neighbours belong together.

=== nx-charngram
i 14 ways to write "definitely", all by customers.
w n-gram = n in a row | overlap = what both have
u Search with typing mistakes, names, languages with many endings, and finding out the language.
m Three notes | "cat" with edges in pairs: _c, ca, at, t_. | Small pieces survive mistakes.

=== nx-tfidfidea
i "the" is the most frequent word in each of your texts. Thanks for nothing.
w TF = how often here | IDF = how rare elsewhere
u Search, sorting texts, finding key words, and the first model of a project.
m The spice | Word in 1 of 100 texts: strong. | Often here, rare elsewhere.

=== nx-textbaseline
i Six weeks fine-tuning: 91 percent. The three lines: 90.
w baseline = the score to beat | pipeline = steps in a row
u The first model for every task with texts.
m Bicycle | Which words speak for "boring"? Look at the weights. | Simple first, then compare.

=== nx-w2videa
i "I had a hot cup of wug this morning." What is a wug?
w context = the words around | embedding = the place as numbers
u Similar words for search, older models, and understanding what an embedding is.
m Friends | Which words are near "Monday"? The other days. | Same company, same meaning.

=== nx-analogy
i Numbers that know that Paris is to France what Rome is to Italy.
w analogy = the same relation | bias = leaning to one side
u Understanding embeddings, and checking them for prejudice.
m The way | Paris - France + Italy: Rome. | Directions carry meaning, also bad ones.

=== nx-sentvec
i "I forgot my login" and "reset password" share not a single word.
w pooling = making one out of many | pair = two that belong together
u Search, finding equal questions, groups of texts, and the first half of RAG.
m The gist | Two pairs for your topic: one equal, one only similar. | Same meaning, close together.

=== nx-ctxembed
i "I sat on the bank and thought about the bank."
w contextual = depending on the surroundings | static = always the same
u Finding names, word meanings, translation, and understanding transformers.
m Chameleon | "light": three meanings? Lamp, not heavy, bright. | The sentence gives the meaning.

=== nx-mlm
i "I drink ___ with milk." You already know.
w mask = cover | both sides = before and after
u Sorting, finding names, and search with little money.
m The gaps | "She parked the ___ in front of the house.": car. | Gaps from both sides.

=== nx-gptvsbert
i "Which one is better?" At what?
w encoder = the reader | decoder = the writer
u Choosing a model for a text task and its price.
m Three jobs | "Find all names": reader. | Judge, write, or turn into something else.

=== nx-chunks2
i The model reads 512 tokens. Your contract has 9,000. It read the first page.
w chunk = a piece | window = as much as fits
u Long documents, search, summaries, and recordings.
m The loaf | 1,000 words, pieces of 200 without overlap: 5. | At sentences, with overlap.

=== nx-ner-rules
i A model with 7 billion weights for "find four digits".
w gazetteer = a list of names | pattern = fixed form
u Invoices, mails, forms, and taking out personal data.
m The ruler | Pattern for a time such as 14:05: two digits, colon, two digits. | Form, list, then model.

=== nx-relext
i 10,000 newspaper articles. Who bought whom?
w relation = connection | triple = thing, relation, thing
u News, research on medicines, contracts, and building knowledge graphs.
m The wall | "Rome is the capital of Italy.": (Rome, capital of, Italy). | Names, connection, source.

=== nx-aspect
i Three stars. Is it the soup or the waiter?
w aspect = the thing meant | neutral = often two that cancel out
u Reviews of restaurants, hotels, apps and products.
m Report | "Cheap, loud, clean": price good, quiet bad, cleanliness good. | One mark per thing.

=== nx-sarcasm
i "Super! Third time this week!" The dashboard is happy.
w irony = saying the opposite | agreement = how often people think the same
u Reviews, social networks, and customer mails.
m Clenched teeth | Write one yourself about the weather. | Words alone are not enough.

=== nx-langid
i "Gift" is a present or poison, depending on the language.
w clue word = small and frequent | mixed = two languages in one sentence
u Choosing the right model or colleague for a message, and cleaning collections of texts.
m Road signs | "und": German. | Small words tell most.

=== nx-codemix
i The bot understands Hindi and English. Not your grandmother's messages.
w transliterate = write in other letters | mix = switch in the middle
u Products for India, Latin America, Africa, and families everywhere.
m Two kitchens | Which words of another language do you use daily? | Take messages as they are.

=== nx-tokendrift
i Your customers have a new word for "broken". Your search does not know it.
w OOV = not in the dictionary | drift = slow change
u Models that stay in use for years, and following trends.
m 1990 | Which word did you not know two years ago? | Pieces help, watching helps more.

=== nx-dedup2
i 400 newspapers, one text. Is it 400 times as true?
w shingle = a group of words in a row | near = nearly the same
u Collections of news, training data, search results, and finding copied homework.
m Homework | 8 words in groups of 3: 6 groups. | Groups in common by all groups.

=== nx-summev
i 83 percent common words. And the bridge is open now?
w ROUGE = counts common words | faithful = says nothing new
u Summaries of meetings, news, medical notes and studies.
m The map | Write five points for the last news you read. | True, complete, short.

=== nx-mteval
i The translation is lovely. Score: 21 of 100.
w BLEU = counts common word groups | synonym = other word, same meaning
u Choosing a translation service, and checking a new version.
m Two photographers | Which four things do you check? Names, numbers, not, tone. | Meaning before words.

=== nx-werasr
i "Recognise speech" or "wreck a nice beach"?
w insertion = an extra word | deletion = a missing word
u Comparing speech recognisers, subtitles, and phone assistants.
m Dictation | 20 words, 3 mistakes: 15 percent. | Mistakes by spoken words.

=== nx-vad
i Nobody spoke. The transcript says: "Subscribe to my channel."
w activity = something is going on | energy = loudness squared
u Voice assistants, subtitles, and recordings of meetings.
m The light | 20 pieces, 5 with voice: saves 75 percent. | Voice first, words second.

=== nx-prosody
i "Fine." You know exactly that nothing is fine.
w prosody = melody and rhythm | pitch = how high
u Reading aloud, assistants, language learning, and noticing questions.
m The tune | Say "really" in three ways. | Words are only half.

=== nx-coherence
i Every sentence is right. After three you no longer know what it is about.
w coherent = hangs together | connector = because, but, so
u Essays, reports, and checking texts from a language model.
m Pearls | Which connector: "He was ill. He came."? nevertheless. | Shuffle test.

=== nx-plag
i You wrote it yourself. In your third language. "Generated", says the program.
w false alarm = blamed without reason | draft = earlier version
u Schools, universities, newspapers, and protecting yourself against a false accusation.
m Lie detector | 100 honest people, 10 percent false alarm: 10 accused. | A hint at best, never a proof.

=== nx-keyphrase
i 3,000 reports, no titles. What is in box 41?
w phrase = a group of words | key = opens the text
u Tags for articles, search, and the first look at a large pile of texts.
m Moving boxes | Three for your last mail? | Groups, often here, rare elsewhere.

=== nx-topicllm
i 40,000 complaints. "What are people angry about?" By noon.
w cluster = heap | outlier = fits nowhere
u Customer messages, open answers in surveys, and research interviews.
m The room | A heap called "various": what now? Divide it again. | Arrows, heaps, names, look.

=== nx-dialogstate
i "To Oslo on Friday." "Where would you like to go?" Argh.
w slot = a box to fill | state = what is known so far
u Booking, ordering, appointments, and forms by voice.
m The waiter | Boxes for a table: day, time, people. | Fill, ask for the empty, repeat.

=== nx-intent
i "My card is gone!!!" "Gladly! Here are our cards."
w intent = the wish behind it | out of scope = not our job
u Phone menus, chatbots, and sorting support mails.
m The porter | Three wishes for a library? | Few, real sentences, an exit.

=== nx-searchq
i 0 hits. The customer is gone. You have 40 of them in stock.
w query = what was typed | facet = brand, colour, size
u Search in shops, libraries and apps.
m Mumbling | "red shoos 42": colour, thing, size. | Repair, take apart, look at zero hits.

=== nx-crossenc
i The right text was there. In place 14.
w rerank = sort anew | pair = question and text together
u Search in documents, shops and help pages, and RAG.
m The shelf | 50 pairs at 4 ms: 200 ms. | Wide and quick, then narrow and exact.

=== nx-hardneg
i The model can tell cats from tax law. Nobody asked.
w negative = example that does not belong | hard = nearly belongs
u Training search models and rerankers with your own data.
m Wine | One for "open an account": close an account. | Near misses teach.

=== nx-annot
i "It was only a joke." For whom?
w annotator = the one who judges | majority = more than half
u Labels for tone, hate, quality and anything that needs judgement.
m The soup | 4 of 10 yes: 0.4. | Keep the shares.

=== nx-toxic
i The filter protects people by silencing them.
w toxic = hurtful | term = word for a group
u Comments, games, schools, and every filter that blocks people.
m Guard dog | Write three harmless sentences for the test. | Change only the group, compare.

=== nx-anontext
i You may use the letters. But without people in them.
w redact = black out | placeholder = stands instead
u Medical notes, court texts, customer mails, and training data.
m Masks | What gives a person away besides the name? Place, job, date. | Same mask, and look for side clues.

=== nx-readaloud
i "Call one billion eight hundred million five hundred fifty-five ..."
w normalise = write out | ambiguous = several ways to read
u Reading apps, navigation, phone assistants, and help for people who cannot see.
m The newsreader | "3/4": three quarters or March 4. | Decide first, then speak.

=== nx-lowdata
i "Do we need a million examples?" No. But a hundred honest ones.
w few-shot = from a few | synthetic = made by a machine
u New tasks, rare categories, and small companies.
m In the house | 60 mails: how many for the test? 20 at least. | Borrow, then train little.

=== nx-evalset
i It works on everything you thought of.
w slice = a part of the test | challenge = made difficult on purpose
u Every text model before it meets customers.
m On ice | Write three nasty sentences for a mood detector. | Normal, nasty, separately.

=== nx-pipe-order
i "&nbsp;" is the most frequent word in your reviews.
w markup = signs for the look | raw = as it came
u Texts from web pages, mails and chats.
m Kitchen | What do you keep for moods? :) and !!! | Look at ten after each step.

=== nx-zipf
i 100 words are nearly half of everything you read.
w rank = place in the list | coverage = share of the text you know
u Choosing a vocabulary, learning languages, search, and planning a shop.
m The town | Rank 10 when rank 1 has 500: 50. | Few often, most hardly ever.

=== nx-beam
i The first word was brilliant. The sentence no longer had a way out.
w beam = number of ideas kept | greedy = always the next best
u Translation, speech recognition, and reading handwriting.
m Chess | 3 beginnings, 5 words each: 15 looked at, 3 kept. | Keep several, decide late.

=== nx-crosslingual
i 5,000 labelled mails in English. Your new customer writes in Swahili.
w transfer = take along what one has learned | gap = difference to the best language
u Products for several countries, and languages with little data.
m Strange kitchen | From 68 to 91: gap 23 points. | Same place for same meaning.

=== nx-structured
i The kitchen cannot read a chat. It needs a row.
w schema = which boxes with which values | validate = check by rules
u Orders by voice or chat, appointments, and forms.
m Order pad | Write the row for: "Table for four tomorrow at seven". | Sentence, boxes, check.

=== nx-humaneval
i "How good is this text, from 1 to 10?" 7. Why? Hm.
w pairwise = two against each other | blind = without knowing whose
u Comparing two prompts, models or translations.
m The optician | 80 of 150: clear? No, chance. | This one or that one, and why?
`);
