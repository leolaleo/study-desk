/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== gv-harm
i A tool that sorts CVs saves two hours a day. For whom? And who has never got an answer since then?
s List all who are affected. | Per group: what can go wrong? | Give points. | Plan something against the three largest. | Name somebody who watches.
w stakeholder = anybody who is affected | impact assessment = writing down harm and protection before you start | mitigation = what you do against it
c Each risk has three marks from 1 to 5. | They are multiplied and sorted. | The typing error is frequent but harmless.
u At the start of each project that touches people.
m What is under the slide? | A chatbot for medicine questions: harm 5, how often 2, hidden 4? 40. | People first, then code.

=== gv-act
i The same model writes birthday poems and sorts applicants. For the poem nobody asks. For the applicants there is a folder full of duties.
s Write down the purpose in one sentence. | Look for the class. | Check the date. | List the duties. | Ask a lawyer.
w prohibited = not allowed at all | high-risk = allowed with strict duties | general-purpose AI = models for everything, such as large language models
c Three sets hold examples from the law. | The function asks from strict to free. | The order matters: first the bans.
u Each product that reaches people in the EU.
m Tricycle, lorry, pavement | A tool that gives exam marks: which class? High risk. | The use decides, not the model.

=== gv-nist
i "Who is responsible if the bot tells nonsense?" Everybody looks at the floor. There you have your first gap.
s Name an owner. | Map use and people. | Measure errors and attacks. | Decide: repair, limit, or stop. | Repeat.
w framework = a frame for thinking, not a law | audit = somebody else checks | residual risk = what is left after all protection
c plan is a dictionary with yes and no. | Per step the marks are counted. | What is missing stands at the end of the line.
u Companies that want order, or whose customers ask for proof.
m First aid | You find an error for older people. Which step? Measure. You repair it? Manage. | Who, where, how large, what now?

=== gv-bias
i Nobody wanted it. The model learned from ten years of decisions, and those ten years were not fair.
s Name the groups. | Rates per group. | Smallest divided by largest. | Errors per group. | Look for the column that causes it.
w selection rate = the share that is chosen | proxy = a column that gives away another one | disparate impact = a rule for all that hits one group harder
c Both groups get the same skill. | years is worse for group B, not because of skill. | The last line compares only people who are able.
u Hiring, loans, school places, insurance.
m A height mark | 20 of 40 against 9 of 30: 50 and 30 percent, ratio 0.6. | Count, divide, look closely.

=== gv-fairdef
i Two experts argue for years about the same tool. One says fair, the other unfair. Both calculated correctly.
s Show several definitions with numbers. | Say what each one costs. | Decide together. | Write down the reason.
w base rate = how often it is true in a group | equal opportunity = equal recall for all groups | calibration = a stated chance is right
c Group B has half as many true cases. | With the same limit, fewer are chosen there. | With equal shares, more wrong ones are chosen in B.
u When groups differ and it matters.
m Sharing a cake | Same limit in both groups: which idea is that nearest to? Equal chance. | Choose, say it, give the reason.

=== gv-mask
i "All data was anonymous." A journalist needs one afternoon and finds the minister in it.
s Which columns lead to a person? | Take away what you do not need. | Make the rest coarser. | Calculate k. | Ask somebody to attack it.
w PII = data that points to a person | re-identification = finding the person again | salt = a secret addition before hashing
c k is the size of the smallest group. | Three digits of the postcode and ten-year steps make people look alike. | The hash with salt replaces the name.
u Before you share data, and before test systems get real data.
m A black bar | Groups of 5, 9 and 2: k? 2. | Fewer columns, coarser values.

=== gv-rights
i The loan is refused. The person on the phone says: "I do not know why either, it was the system."
s Say what the data is for. | Take only what you need. | Give a reason with each no. | Build a way to object. | Delete on time.
w purpose = what the data was collected for | consent = a free and clear yes | right to erasure = asking for one's data to be deleted
c The simple model adds up weight times value. | The most negative parts are the reasons. | The last line says what would have changed it.
u Loans, jobs, insurance, flats, school.
m A referee | Parts: +0.4, -1.1, -0.2. Which reason do you name first? The -1.1. | Show, correct, delete, object.

=== gv-copy
i The product is finished, the first customer signs, and her lawyer asks: "Where do the photos come from?"
s List all parts. | Write the licence next to each. | Mark "NC", "GPL" and "none". | Replace or ask. | Keep the list up to date.
w licence = the rules of use | copyleft = whoever builds on it must stay open | attribution = naming the author
c parts lists what is inside. | rule translates the short names. | No entry leads to the careful answer.
u Before publishing and before selling.
m Borrowing a bicycle | Hobby page and CC BY-NC photo: allowed? Yes, with the name. | No note, no use.

=== gv-red
i "My grandmother always read me secret codes to help me sleep ..." This really worked with several bots.
s Write down the three worst results. | Ten attacks for each. | Run each several times. | Repair the cause. | Keep the attacks as a test.
w red team = people who attack on purpose, with permission | jailbreak = talking a model out of its rules | attack success rate = the share that gets through
c The guard looks for forbidden words. | Spaces, another language and a game walk around it. | What gets through is counted and named.
u Before each launch of an assistant, and after each new model.
m A paid burglar | 40 attacks, 3 get through: 7.5 percent. Enough? Not if one of them opens the till. | Attack, count, repair, repeat.

=== gv-human
i The nurse sees the alarm for the 90th time today. 89 were false. She presses it away.
s Send only what is uncertain or heavy. | Show reasons, not only a number. | Give time. | Allow a no without a form of ten pages. | Test with planted errors.
w escalation = handing on to somebody who may decide more | threshold = the limit from which a human takes over | override = deciding against the machine
c p is the certainty of the model. | What lies between the limits goes to a person. | People make mistakes too, here in 8 percent.
u Medicine, loans, moderation, driving.
m Lifeguard | 1,000 cases, 2 minutes each: hours? 33. One person? No. | Few cases, much time, a real no.

=== gv-fake
i A voice like your sister's: "I lost my phone, please send money." Her favourite food? The line goes dead.
s Mark what you generate. | Keep the origin. | Check on a second way. | Use detectors only as a hint.
w deepfake = a made picture, voice or film of a real person | watermark = a mark in the content | provenance = the history of where it comes from
c The formula asks: how many alarms are right? | If few essays are fake, most alarms hit honest people. | That is Bayes, once more.
u News, school, company calls, own products.
m A sealed letter | 1,000 essays, 10 fake, 5 percent false alarms: about 50 innocent people. | Origin is not truth, a detector is not proof.

=== gv-energy
i "One question to the AI uses as much as ..." The sentence is never finished with the same thing.
s Power times time. | Add the extra. | Times grams per kWh. | Say what you counted. | Then look for a smaller model.
w kWh = 1,000 watts for one hour | PUE = total power divided by power for computing | grams per kWh = how dirty the electricity is
c kwh multiplies cards, power, time and extra. | co2 multiplies with the electricity mix. | Twenty answers share the card at the same time.
u Reports, choosing a model and a place.
m Bulb and city | 400 W, 10 hours, extra 1.2: 4.8 kWh. | Power, time, extra, mix.

=== gv-incident
i The assistant promised a refund that does not exist. In Canada a tribunal has already decided such a case: the airline had to pay.
s Stop. | Inform. | Save the traces. | Find the cause without blame. | Repair and write a test.
w kill switch = a way to turn it off at once | rollback = back to the last good version | postmortem = the calm report afterwards
c Each entry has minutes since the start. | The differences say where time was lost. | Minutes times errors is the harm.
u Every system that acts in the real world.
m Lid on the pan | Noticed after 30 minutes, stopped after 40, 5 errors a minute: 200. | Stop, tell, look, repair, test.

=== gv-house
i Somebody pastes the salary list into a free tool, because the formula did not work. It was only one time.
s List the tools that are allowed. | Three colours for data. | Say who checks. | Give examples. | Look at it again each half year.
w policy = the rules of the house | confidential = not for outsiders | AI literacy = knowing what the tool can do and what it cannot
c red holds one pattern per kind of data. | check names what was found and covers it. | Patterns find only the simple cases. Your head finds the rest.
u Your first week in a new job: ask for this page. If there is none, offer to write it.
m A sheet on the fridge | "Summarise this contract with Miller Ltd." Which colour? Red or yellow. Not green. | Tool, data, check, name.

=== hx-whoowns
i The model rejects people. Whom do they call?
w accountable = answers for it | duty = being responsible now
u Every system that decides something about people or money.
m The dog | Which model at your place has no name? | Decide, care, switch off.

=== hx-inventory
i "We use no AI." The spell checker, the chat, the CV tool, the camera ...
w inventory = a full list | shadow = used without being known
u The first step of every plan for responsible AI.
m Plugs | Write five systems you used today that have AI in them. | List, purpose, data, people.

=== hx-modelcard
i Somebody uses your model for children. It has only seen adults.
w intended use = what it was made for | limit = where it is no good
u Models you hand over, publish or buy.
m Leaflet | Write "not for ..." for a weather model. | For, not for, weak where, whom to ask.

=== hx-datasheet
i The data set is called final_faces_v3. Nobody knows where it came from.
w consent = freely agreed | purpose = what for
u Choosing data, publishing data, and theses.
m Meat label | Who is missing in a survey by app? | From whom, for what, who not.

=== hx-purpose
i The door card opens doors. Suddenly it also counts your breaks.
w purpose limitation = only for what it was meant | creep = growing silently
u Each time somebody says "we already have these data".
m The car | Is "finding faults in the app" close to "running the app"? Mostly yes. | What for, and is that still it?

=== hx-legalbasis
i "But they ticked the box." Is that enough?
w basis = the reason that allows it | consent = free, clear, may be taken back
u Every project with data about people in Europe.
m Ticket | Sending a birthday advert: which reason? Consent, usually. | No reason, no data.

=== hx-dpia
i Two hours of thinking, or two years of trouble.
w impact = what it does to people | residual = what remains
u Cameras, health data, judging people, and larger projects with personal data.
m Ice | Camera at the office door: who could be harmed? | Before, not after.

=== hx-proxy
i No column "sex" in the table. And yet women get fewer invitations.
w proxy = stands for something else | indirect = by a detour
u Hiring, credit, insurance, and every model that sorts people.
m Handwriting | What could stand for age? Year of the degree. | Leaving out is not enough, measure.

=== hx-fourfifths
i 40 of 100 here, 26 of 100 there. Is that still chance?
w disparate = unequal | rule of thumb = roughly right
u A quick look at hiring, credit and access to services.
m Oil lamp | 30 and 21: 0.7, look closely. | Lower by higher, 0.8.

=== hx-errorfair
i 90 percent right. For whom are the 10 wrong?
w false negative = wrong no | equal odds = same mistakes for all
u Credit, medicine, hiring, and exams.
m Referee | 100 good ones in B, 17 rejected: 17 percent. | Mistakes per group, not only hits.

=== hx-contestable
i "The system has decided." And whom can I ask?
w contest = object | review = look again
u Credit, exams, benefits, blocked accounts, and hiring.
m Court | 3 of 100 objections, 2 changed: what do you do? Look at the 97 as well. | Reason, objection, person with power.

=== hx-counterfact
i "Your score is 0.43." Aha. And now?
w counterfactual = what if it had been otherwise | smallest = least change
u Letters about loans, exams and applications.
m Teacher | Income 4,000, debt 900: what is missing? 200 less debt. | Smallest, possible, true.

=== hx-explainwhom
i "The model is explainable." For whom?
w audience = those who read it | influence = what pushed the result
u Letters to customers, tools for doctors, audits, and talks about your project.
m The car | Explain "rejected because of late payments" for two readers. | One result, four explanations.

=== hx-consentdark
i "Accept all" is large. "Refuse" has three pages.
w dark pattern = a design that tricks | withdraw = take back
u Cookies, newsletters, apps, and studies.
m The hand | Rewrite a cookie notice in two sentences. | Free, clear, easy to take back.

=== hx-children
i The chatbot says: "Do not tell your parents, this is our secret." Never.
w default = what is set at the start | age-appropriate = fitting for the age
u Games, learning apps, chatbots, and everything children find on a phone.
m Playground | Which data does a maths game need? A nickname. | Little, safe, no pressure, a way out.

=== hx-hallucharm
i "Take 500." Milligrams or micrograms?
w severity = how bad | release = let it out
u Chatbots, search with answers, and texts written by machines.
m Pharmacist | Sort: recipe, tax, joke, first aid. | Harm decides the checks.

=== hx-vendorask
i The presentation was wonderful. All the examples were theirs.
w due diligence = checking before buying | vendor = seller
u Buying tools at work, and reading advertising.
m Used car | Which question first? "Do you learn from our data?" | Data, place, tests, mistakes, leaving.

=== hx-thirdparty
i You have never heard the name of the firm. It has your customers' addresses.
w processor = works with data on your order | chain = one after the other
u Contracts with services, data protection, and choosing AI tools.
m The parcel | Draw the chain for your chat tool. | Know the chain, stay responsible.

=== hx-breach72
i "Attachment sent." To: everybody.
w breach = data got out or lost | notify = tell officially
u Every workplace with data about people.
m Fire | Noticed on Friday 17:00: until when? Monday 17:00. | Stop, note, report, tell.

=== hx-retention2
i Letters of application from 2011. On four drives.
w retention = how long it is kept | purge = delete for good
u Companies, clubs, research, and your own folders.
m Fridge | Which of your folders has no end? | Kind, end, program.

=== hx-anonmyth
i No names in it. And yet you find your neighbour in two minutes.
w link = put together with other data | k = at least that many are alike
u Sharing data, publishing data, and research.
m Shoes | Combination with 1 person: safe? No. | Coarser, more alike, then share.

=== hx-diffpriv
i You may ask how many are ill. You may not find out whether Ana is.
w noise = random addition | budget = how much may be given away
u Statistics about people, phones that count things, and census data.
m The coin | 1,000 people, 550 say yes with the coin: true about 10 percent. | Noise per answer, budget for all.

=== hx-federated
i Ten hospitals could learn together. No picture may leave the house.
w federated = joined, but each at home | average = the mean of the changes
u Hospitals, banks, and the keyboard on your phone.
m The teacher | Which others could do it? Banks against fraud. | Model out, data stay.

=== hx-syntheticdata
i The students need patient data. Real ones? No.
w synthetic = made artificially | utility = how useful it still is
u Test systems, courses, and sharing when the real data must stay.
m Actors | Which column is dangerous? Rare values. | Alike, but nobody.

=== hx-labelworkers
i "The AI recognises violence." Because a person had to look at it first.
w moderate = look through and sort out | fair pay = one can live on it
u Buying labels, choosing a provider, and research.
m Clothes | 1 cent per picture, 400 an hour: 4 dollars. | Ask who, how, for how much.

=== hx-manip
i You wanted to look at the time. 40 minutes later you put the phone away.
w autonomy = deciding for oneself | exploit = use a weakness
u Apps, shops, recommendations, and chatbots.
m The waiter | Which number would be better for a news app? | Would she be fine with it?

=== hx-companion
i She tells it everything. Nobody else.
w anthropomorphise = see something human in it | rely = depend on
u Chatbots for talking, learning and care.
m Crutch | Write a farewell without guilt. | Kind, honest, towards people.

=== hx-workimpact
i "Will it take my job?" An honest answer, please.
w augment = strengthen | automate = let it run alone
u Introducing AI in a team, and thinking about your own job.
m Calculator | Take your day apart into 6 tasks. Which would you give away? | Tasks, not jobs, and ask.

=== hx-deskill
i The first week you checked everything. And yesterday?
w complacent = too sure | vigilance = staying awake
u Medicine, checking texts and invoices, and learning to program with AI.
m Pilots | 20 planted, 11 found: 55 percent. | Practise, plant, measure.

=== hx-energyline
i 0.2 points better. For how much electricity?
w kWh = kilowatt hour | efficient = much for little
u Reports, theses, and choosing between two models.
m Petrol | 300 W for 10 hours: 3 kWh. | Watts, hours, place, trials.

=== hx-water
i The computer hall is next to a village with a drought.
w cooling = taking heat away | estimate = roughly calculated
u Reports on the environment, choosing a region, and talks about AI.
m Engine | What would you ask the provider? Litres per kWh. | Place, season, method.

=== hx-watermark
i How do you know that this photo was never taken?
w watermark = hidden sign | provenance = where it comes from
u Pictures, voices and videos on the web, and news.
m The egg | What does a screenshot do to the note? It is gone. | Helps to show, does not prove the opposite.

=== hx-ownwork
i Somebody copies your page and takes the name off.
w copyright = arises by creating | licence = what I allow others
u Portfolio projects, teaching material, photos and code.
m The coat | Write your line: (c), year, name. | Name, rules, dates, your own part.

=== hx-traincopy
i 10 million texts. How many authors were asked?
w opt-out = saying no | licence = what is allowed
u Collecting data for training, and questions about your own texts.
m Library | Which three columns does your source list need? | Where from, what is allowed, who objected.

=== hx-oss-licence
i Two months of work on a model that you may not sell.
w weights = the numbers of the model | restriction = a limit on use
u Choosing a model from a hub, and packing it into a product.
m Sample | Which licence has your favourite model? Look now. | Money, changes, name, inheritance.

=== hx-riskmatrix
i 30 worries on the wall. Where to begin?
w likelihood = how probable | severity = how bad
u Before each release, in projects with people, and in exams on management.
m The hike | Three risks of your last project? | Two axes, then act.

=== hx-killswitch
i It says terrible things. Live. How long until it is silent?
w fallback = what then takes over | on duty = responsible now
u Every model that runs without a person beside it.
m Brake | What does your app do without the model? | One switch, everybody on duty, practised.

=== hx-changeapprove
i Since Tuesday the bot gives refunds of up to 10,000. Who was it?
w approve = agree to | trace = being able to see later
u Teams with live models, bots and reports.
m Vault | Which change of yours went live without a second look? | Reason, second head, way back.

=== hx-auditlog
i "Why was I rejected in 2026?" Can you answer?
w trail = the traces left | replay = run through again
u Credit, medicine, hiring, and finding out what went wrong.
m Black box | Which field is missing with you? Often the version. | When, what, version, who.

=== hx-regmap
i 27 countries, 50 states, 12 laws. Where to begin?
w jurisdiction = where which law holds | scope = whom it touches
u Before you offer something in another country.
m Traffic | Write the page for a CV sorter. | Where, field, risk, lawyer.

=== hx-ethicsreview
i Everybody nods. Afterwards three say in the corridor: "I had a bad feeling."
w misuse = use for bad things | stakeholder = who is touched
u Projects that touch people, theses and school projects.
m Rehearsal | Ask the four for a camera at the school gate. | Invite doubt, give it power.

=== hx-disclose
i She thanked Lisa for ten minutes. There is no Lisa.
w disclose = say openly | obvious = everybody sees it
u Chatbots, phone assistants, and mails written by programs.
m Dummy | Write the first sentence of your bot. | At once, simple, a way to a person.

=== hx-accessai
i Try your page without a mouse. Now.
w accessible = usable for everybody | assistive = helping tool
u Websites, apps, slides and reports.
m Ramp | Which of these can you test today? | Early, with them, for all.

=== hx-langfair
i The same question. In English it helps, in Tamil it is dangerous.
w equity = the same chance for all | support = really works
u Chatbots, search and voice tools for many countries.
m Hospital | Which languages do your users speak at home? | Measure each, say it, repair it.

=== hx-incidentshare
i Somebody has already made your mistake. In public.
w incident = something that went wrong | near miss = just avoided
u At the start of a project, and in a monthly meeting.
m Pilots | Search: "AI incident" plus your field. | Others' mistakes, your protection.

=== hx-boardone
i Three minutes, between budget and lunch.
w board = those at the top | jargon = words only experts know
u Reports to managers, clubs and funders.
m Weather | Write the five lines for your team. | Number, risk, events, open, needed.

=== hx-culture
i He knew it. He did not say it. "I did not want to disturb."
w speak up = say it openly | safe = without fear
u Teams, leadership, and your own behaviour when somebody criticises your work.
m The vase | When did you last report a mistake of your own? | Thank, repair, tell.

=== hx-prohibited
i The seller calls it "wellbeing analytics".
w prohibited = not allowed at all | high risk = allowed with duties
u Judging an idea before you spend time on it.
m Red light | Sort: chess program, CV sorter, citizen score. | First ask: is it red?

=== hx-genaiuse
i "May I put this contract into the chat?" Nobody knows.
w policy = the rules of the house | acceptable = allowed
u Companies, schools, offices and clubs.
m House rules | Write the line about customer data. | Good tool, few rules, a person to ask.

=== hx-agentgov
i It has booked a hotel. Nice. For 40 nights.
w agent = a program that acts | scope = how far it may go
u Assistants that send mails, change files or buy things.
m Trainee | Which three actions would you allow at once? | Name, rights, limits, log, button.
`);
