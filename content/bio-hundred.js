/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== yx-what | Data about life: what is different? | 3 | health data, characteristics
> Few people, many values each. Measured by busy humans with different machines. And mistakes cost health.
& vs: Shop ; a million buyers, 10 columns | Hospital ; 200 patients, 20,000 columns
A shop has a million buyers and ten columns. A clinic has 200 patients and 20,000 genes. If you test 20,000 genes at 5 percent, 1,000 of them look important although nothing is there. So everything must be stricter: fewer questions, corrections, and a second group of people as an exam. The data are also different. They were typed in by tired people, with different machines, and a missing value often means "nobody saw a reason to measure". Who is in there at all? Mostly those who came to a hospital, not the healthy ones. And a mistake costs more than a wrong advert. So the first questions are always: who, how measured, what for, and who is missing? This subject teaches how to handle data and is no medical advice.
% A garden, not a factory.
! Taking the methods for advertising clicks one to one.
? What is asked first? || Who is in there, who is not, how was it measured, and what for?
@ 200 patients, 20,000 genes. What is the danger? | Finding patterns by chance | Too much paper | Too many patients | Nothing || 20,000 tries bring many false hits.
@ You test 500 markers at 5 percent, and none has an effect. How many look important? | About 25 | 0 | 500 | 5 || 5 percent of 500, by pure chance.
=== yx-vitals | Pulse, pressure, breath: numbers of the day | 3 | vital signs, normal ranges, plausibility
> Learn the usual ranges, so you notice what cannot be. A pulse of 7 is a typing mistake, or an emergency.
& grid: value ; usual at rest, adults | pulse ; about 60 to 100 | temperature ; about 36 to 37.5 | oxygen ; about 95 to 100
~~~
ROOM = {"pulse": (25, 250), "temp": (30, 44), "oxygen": (40, 100)}
row = {"pulse": 7, "temp": 98.6, "oxygen": 97}
print([k for k, v in row.items() if not ROOM[k][0] <= v <= ROOM[k][1]])
~~~
Before calculating with body values, you must know what is possible. A resting pulse of adults is mostly 60 to 100, so 7 is either a typing mistake for 70 or an emergency, and nobody can tell from the table. A temperature of 98.6 would be deadly in Celsius, but in Fahrenheit it is quite normal, 37. So make a table with limits that no living person passes, for example pulse 25 to 250, and mark everything outside. These limits are for finding mistakes in data. They say nothing about whether somebody is healthy. Do not repair silently. Write the original into one column, your correction into a second, and the reason into a third. If you find a hundred such cases, ask the ward. Perhaps a device is set wrongly.
% A map with the coast drawn in: ships on land are odd.
! Temperature 98.6: not dead, but Fahrenheit. Look at the unit.
? What do I do with impossible ones? || Mark, ask, never correct silently. This lesson is about cleaning data, not about judging anyone's health.
@ Temperature 98.6 in a Celsius column. What is it probably? | Fahrenheit | Fever | A dead person | Rounding || 98.6 F is 37 C.
@ A height of 1.75 stands in a column in cm. What do you do? | Turn it into 175 and note it | Delete the person | Leave it | Write 0 || It is metres, and the note makes it checkable.
=== yx-units | mg, µg, mmol: a factor of thousand | 3 | units, lab values, conversion
> The same value has different numbers in different countries. Convert with a table, and keep the original.
& grid: sugar in blood ; number | USA, mg/dL ; 90 | many others, mmol/L ; 5.0
~~~
to_mmol = lambda mg: round(mg / 18.016, 1)
print([to_mmol(x) for x in (90, 126, 200)])
~~~
Blood sugar of 90 in the USA is the same as 5.0 in most other countries. One measures in milligrams per decilitre, the other in millimoles per litre, and the factor is 18 for sugar. For other substances it is another one, for cholesterol about 38.7, so you need a table. If you join two hospitals without looking, you have values around 5 and around 95 in the same column, and half of the people suddenly look very ill. You see it at once when you draw it: two hills far apart. Keep the original and its unit in the table and add a new column with the common unit. If the unit is missing, do not guess by a single value. Ask, or look at the whole hospital.
% Miles and kilometres on the same road sign.
! Joining two hospitals without looking at the units. Half of the patients suddenly look ill.
? How do I notice it without a label? || Draw the values: two hills far apart mean two units.
@ Two hills, at 5 and at 95, in one sugar column. Reason? | Two units | Two illnesses | Two sexes | Chance || A factor of 18.
@ Sugar 126 mg/dL. How much is that in mmol/L? | About 7 | About 126 | About 18 | About 2,268 || 126 divided by 18.
=== yx-codes | Illnesses as short codes | 3 | ICD, coding systems, SNOMED, LOINC
> Hospitals write codes: E11 stands for type 2 diabetes. They were made for bills, so they show what was paid, not always what was there.
& grid: list ; for | ICD ; illnesses | LOINC ; lab values | ATC ; medicines
~~~
rows = ["E11.9", "E11.65", "I10", "E10.1"]
print(sum(r.startswith("E11") for r in rows), "times type 2 diabetes")
~~~
In hospital files an illness is a short code. E11 is type 2 diabetes, E11.9 the same without complications, I10 high blood pressure. So with «startswith("E11")» you find all kinds of it. For lab values there is another list (LOINC), for medicines one more (ATC). Codes were made for bills. "Suspected heart attack" often gets the same code as a real one, and an illness that brings no money may be missing. So one code is a hint and not a proof. Studies make it surer: two codes on different days, or a code plus a fitting medicine. Then let a doctor read 50 files and count how often your rule was right. Lists change over the years, so note which version you used.
% Postcodes: short, but the house number is missing.
! A code as the truth. "Suspected" often gets the same one.
? How do I make it surer? || Two codes on two days, or a code plus the matching medicine.
@ Why is a single code uncertain? | It can be a suspicion or a mistake | It is too long | It is secret | It is always right || Bills are not diagnoses.
@ Your rule finds 50 people, and by reading the files 40 really have the illness. How good is it? | 80 percent of the found ones are right | 40 percent | 100 percent | It finds everybody || How many it misses must be checked separately.
=== yx-ehr | The patient file: a novel in 40 tables | 3 | electronic health records, OMOP
> Visits, values, medicines, notes: all with times. Build one timeline per person first.
& flow: visits + values + medicines + notes > sort by time > one line per person
~~~
ev = [
    ("Ana", "2026-03-02", "lab 7.1"),
    ("Ana", "2026-02-27", "visit"),
    ("Ben", "2026-03-01", "visit"),
    ("Ana", "2026-03-03", "tablet"),
]
t = {}
for p, d, w in sorted(ev, key=lambda e: e[1]):
    t.setdefault(p, []).append(w)
print(t)
~~~
A patient file is no table but forty: visits, values, medicines, notes, each with its own times. So first build one line per person: visit on 27 February, lab value on 2 March, tablet on 3 March. Many questions can then be answered by reading from left to right. Did the value come before or after the tablet? The gaps tell something as well. Healthy people have few entries. A missing value rarely means "normal". It means that nobody saw a reason to measure. So add a column "was measured, yes or no", and do not simply fill in the mean. And the times deserve a look: many files store when something was typed and not when it happened. For questions across several hospitals there is a common plan of tables called OMOP.
% A box full of letters: sort by date, then read.
! Healthy people have few entries. "No value" means "nobody saw a reason", not "normal".
? What is OMOP? || A common plan of tables so that many hospitals can ask the same question.
@ A value is missing in many files. What does that often mean? | Nobody thought it was needed | Value is 0 | Normal | Lost || The gap itself tells something.
@ A lab value is missing for 60 percent of the patients. What do you add? | A column that says whether it was measured | 0 | The largest value | Nothing || The fact that somebody ordered it is information.
=== yx-indextime | What did one know at that moment? | 3 | index time, leakage in clinical prediction
> Fix a moment. Only what was known before may go in. Whether it happens afterwards is the question.
& flow: past: may go in > *now* > future: what we ask
You want to say at 10 o'clock whether a patient will get a dangerous infection in the next six hours. What may you use? Only what was known at 10. The blood was taken at 8, but the result came at 11, so it may not go in. The diagnosis on the last page was written days later. The antibiotic at 12 shows that the doctor already suspected it. With such columns your model reaches 0.98 and is useless. So fix one moment for each patient, write it into a column, and throw out everything with a later time stamp. Two times matter: when it was taken and when it was visible. If one column alone makes the model wonderful, ask first when it was written. That is nearly always the leak.
% Betting before the race, not at the finish.
! "Got antibiotic X" as a column for predicting the infection. The doctor already knew.
? How do I find such leaks? || Look at the best column. If it is too good, ask when it was written.
@ Which column is forbidden for "sepsis in the next 6 hours"? | Diagnosis at discharge | Age | Pulse an hour ago | Weight at admission || It was written days later.
@ "Will the customer cancel next month?" Which column is forbidden? | Call to the cancellation line in that month | Age of the contract | Number of visits last month | Price || It belongs to the future you want to predict.
=== yx-basetest | Good test, rare illness: a surprise | 3 | base rate, positive predictive value, screening
> 1 in 1,000 is ill. The test finds 99 percent and is wrong for 5 percent of the healthy. Positive: about 2 percent are ill.
& bars: ill and positive 1 | healthy and positive 50
~~~
n = 100_000
ill = n // 1000
tp, fp = ill * 0.99, (n - ill) * 0.05
print("really ill among the positives:", f"{tp / (tp + fp):.1%}")
~~~
100,000 people, 100 of them ill. The test finds 99 of them. Of the 99,900 healthy ones it is wrongly positive for 5 percent, and that is 4,995. So 5,094 people get a positive result, and 99 of them are ill: 1.9 percent. That surprises nearly everybody, doctors too. The reason is not that the test is bad. The healthy are so many that even a small share of them is a crowd. If 1 in 100 is ill, it is already 17 percent. That is why one tests people with signs first and always confirms with a second, different test. Remember it with people: draw 1,000 dots, colour the one ill person, then the 50 wrong alarms. This explains numbers. A real result should be talked over with a doctor.
% A smoke detector that is also set off by toast.
! "99 percent exact" as an answer to "am I ill?".
? What does one do then? || A second, different test. And test people for whom it is more likely.
@ What makes a positive result surer? | A more frequent illness in the group | More people | A quicker test | A prettier machine || More real ones among the positives.
@ 1,000 mails, 10 are fraud. The filter finds all 10 and also marks 90 good ones. How many of the marked are fraud? | 10 percent | 90 percent | 100 percent | 1 percent || 10 of 100.
=== yx-sensspec | Finding all or accusing nobody? | 3 | sensitivity, specificity, thresholds
> Sensitive: misses few ill people. Specific: frightens few healthy ones. Moving the limit gives one and takes the other.
& plot: limit; percent | finds the ill: 1,99 2,93 3,80 4,55 | leaves the healthy alone: 1,50 2,78 3,92 4,99
~~~
ill, well = [6, 7, 8, 9, 5, 8], [3, 4, 5, 6, 2, 4]
for c in (4, 5, 7):
    print(
        "limit",
        c,
        " finds",
        f"{sum(x >= c for x in ill) / 6:.0%}",
        " leaves alone",
        f"{sum(x < c for x in well) / 6:.0%}",
    )
~~~
Six ill people with values 5 to 9, six healthy ones with 2 to 6. If you say "ill from 4 on", you find all ill ones, but only a third of the healthy are left alone. From 7 on nobody healthy is frightened, but a third of the ill are missed. In between lies 5: all found, two thirds left alone. No limit is perfect, because the two groups overlap. Which one do you take? Ask which mistake is worse. For a first quick test of a dangerous but curable illness, miss nobody. A second test sorts out the rest. Before a heavy operation you want to be sure instead. The first number is called sensitivity, the second specificity. Always give both. One of them alone can be made perfect by a trick: call everybody ill.
% A fishing net: fine mesh catches everything, also boots.
! Choosing the limit by "most often right". Ask which mistake is worse.
? When rather sensitive? || First look, dangerous illness, harmless further test.
@ First quick test for a deadly but curable illness. What counts? | Missing hardly anybody | Few false alarms | Beauty | Speed only || A second test sorts out.
@ A test calls everybody ill. Which number is perfect? | Sensitivity | Specificity | Both | Neither || It misses nobody and frightens everybody.
=== yx-calibrisk | "20 percent risk": is that true? | 3 | calibration of risk models
> Of 100 people to whom it says 20, about 20 should become ill. Good sorting alone is not enough for that.
& plot: said; happened | perfect: 0,0 50,50 100,100 | this model: 0,0 20,10 50,28 80,60 100,85
~~~
import numpy as np

r = np.random.default_rng(0)
true = r.beta(1, 6, 50_000)
y = r.random(true.size) < true
said = np.clip(true * 1.8, 0, 1)
for a, b in ((0.1, 0.2), (0.3, 0.4), (0.5, 0.6)):
    m = (said >= a) & (said < b)
    print(f"said {said[m].mean():.0%}, happened {y[m].mean():.0%}")
~~~
The model says "20 percent risk" to a hundred people. Then about 20 should really become ill. In the example it says 15 and 8 happen, it says 35 and 19 happen. It always exaggerates, although it sorts people into the right order. That is fatal, because decisions hang on the number: "from 20 percent on we treat". So make groups: all with 10 to 20 percent, all with 30 to 40, and compare what was said with what happened. The commonest reason is a move. In the old hospital 30 of 100 were ill, in the new one 10. The repair is small: take some hundred cases from the new place and learn a curve that turns said into happened. The order stays the same.
% A weather man whose "30 percent" really brings rain in 30 of 100 cases.
! Moving a model to a hospital with fewer ill people without adjusting it.
? How does one repair it? || A small correction with some hundred cases from the new place.
@ Says 40, happens 20. What is it? | Too frightened | Too careless | Perfect | Badly sorted for sure || It exaggerates.
@ 300 people get "10 percent", and 60 become ill. What is the model? | Too careless | Too frightened | Just right | Unusable for sorting || 20 percent happened, twice as much as said.
=== yx-km | How many are still well? Curves with steps | 3 | Kaplan-Meier, censoring
> At each event the curve falls. Whoever leaves the study counts until then, and is marked with a small line.
& plot: month; share | with medicine: 0,1 3,0.95 6,0.9 12,0.8 | without: 0,1 3,0.85 6,0.7 12,0.5
~~~
t = [2, 3, 3, 5, 8, 9, 12, 12]
e = [1, 1, 0, 1, 0, 1, 0, 0]
S = 1
for k in sorted({a for a, b in zip(t, e) if b}):
    S *= 1 - sum(a == k and b for a, b in zip(t, e)) / sum(a >= k for a in t)
    print("month", k, round(S, 2))
~~~
Eight people. After 2 months one has an event, so 7 of 8 are left: 0.88. After 3 months one more, and another moves away, healthy. After 5 months one: 5 were still being watched, 4 remain, so the curve falls by a fifth to 0.6. Those who moved away count until the day they left, and then no more. Why not throw them out? They were healthy for three months, and this is information. Why not call them healthy? Nobody knows what came later. So each step is: how many of those still being watched got through? Multiply the steps. At the far right only two people are left, and one event makes the curve fall by half. So write below how many are still in it.
% A marathon in which some leave the course for a coffee, unhurt.
! Calling those who left "cured", or throwing them out.
? What is at the far right? || Only a few people. The steps there are large and unsure.
@ One person moved away after 8 months, healthy. What do we know? | Healthy for at least 8 months | Healthy for ever | Ill | Nothing || Until then he counts.
@ 20 are being watched, 2 have an event. The curve stood at 0.8. Where does it go? | 0.72 | 0.6 | 0.78 | 0.9 || 0.8 times 18/20.
=== yx-hazard | Half the risk: hazard ratio | 3 | Cox model, hazard ratio, relative and absolute
> 0.5 means: at each moment half as many events. How much that is in people depends on how frequent it was.
& grid: ; without ; with ; saved of 1,000 | frequent ; 200 ; 106 ; 94 | rare ; 2 ; 1 ; 1
~~~
for base in (0.20, 0.002):
    w = 1 - (1 - base) ** 0.5
    print(f"without {base:.1%}  with {w:.2%}  saved per 1,000: {1000 * (base - w):.0f}")
~~~
"Halves the risk!" Take two illnesses. The first hits 200 of 1,000 people, with the medicine 106, so 94 are saved. The second hits 2 of 1,000, with the medicine 1. Both times the hazard ratio is 0.5, and both headlines read the same. For you the second one means: 999 of 1,000 take it for nothing and still have its side effects. So always ask: from how many to how many? Exactly speaking the ratio compares the speed: at each moment half as many events among those who are still well. That only makes sense if it stays roughly the same over time. If the two curves cross, a single number hides the story. Whether something is worth it for a person is a talk with her doctor.
% "50 percent off": of a car or of a chewing gum?
! Newspapers: "halves the risk!" From 2 to 1 in 1,000.
? What is the condition? || That the ratio stays about the same over time. If the curves cross, it does not.
@ Risk 4 in 1,000 becomes 2 in 1,000. How many are saved per 1,000? | 2 | 50 percent | 500 | 4 || 4 - 2.
@ Without: 6 in 1,000. With: 3 in 1,000. How many must take it so that one is saved? | About 333 | 3 | 1,000 | 2 || 1,000 divided by 3.
=== yx-rct | By lot: why the coin is so strong | 3 | randomised trial, control group, blinding
> The coin makes both groups alike, also in what nobody has thought of. Then the difference is due to the medicine.
& flow: 400 people > coin > medicine or sugar pill > nobody knows who > compare
~~~
import numpy as np

r = np.random.default_rng(1)
age = r.normal(60, 12, 400)
hidden = r.normal(0, 1, 400)
g = r.permutation(np.repeat([0, 1], 200))
print(
    "age:",
    age[g == 0].mean().round(1),
    age[g == 1].mean().round(1),
    "  something nobody knows of:",
    hidden[g == 0].mean().round(2),
    hidden[g == 1].mean().round(2),
)
~~~
If doctors choose who gets the new medicine, perhaps the fitter ones get it, and then it looks good. So a coin decides. In the example the mean age is 58.3 and 59.8, nearly the same. The best part: it also makes things alike that nobody measured, here 0.03 and -0.14. No other method can do that. In addition neither the patient nor the doctor knows who gets what, because hope alone changes how people feel and how others measure. It needs enough people. With five on each side the coin can easily put all old ones together, with some hundred hardly. And count everybody in the group they were drawn into, also those who stopped. Otherwise only the brave ones remain, and the balance is gone.
% Two teams by lot, not by friendship.
! Letting doctors choose who gets it. Then the weaker ones get it, or the stronger.
? Why must nobody know? || Hope makes healthier, and those who measure also hope.
@ What does the lot equalise? | Known and unknown differences | Only the age | Only the sex | Nothing || That is its magic.
@ Some people stop taking the tablets. Which group do you count them in? | The one they were drawn into | The other one | None | Both || Leaving them out would destroy the balance.
=== yx-confound | Coffee and cancer: the third one | 3 | confounding, adjustment, DAG
> Coffee drinkers more often smoked. Compare smokers with smokers, and the coffee is innocent.
& tree: smoking > coffee ; smoking > illness
~~~
import numpy as np

r = np.random.default_rng(0)
s = r.random(100_000) < 0.3
c = r.random(s.size) < np.where(s, 0.8, 0.4)
ill = r.random(s.size) < np.where(s, 0.10, 0.01)
print("all:", ill[c].mean().round(3), ill[~c].mean().round(3))
[
    print(
        "smokers" if k else "others",
        ill[c & (s == k)].mean().round(3),
        ill[~c & (s == k)].mean().round(3),
    )
    for k in (1, 0)
]
~~~
Of those who drink coffee 5.2 percent are ill, of the others 2.1. So coffee is dangerous? Split them by smoking. Smokers with coffee 10.1, without 10.0. Others 1.1 and 1.0. The difference is gone. Coffee drinkers simply smoke more often. Smoking is called a confounder: it influences both. So one compares like with like. But not everything belongs into the comparison. If something lies on the way from cause to effect, it must stay out. Example: a tablet lowers the blood pressure and thereby prevents strokes. If you compare only people with the same blood pressure, the tablet seems useless. So first draw a small picture with arrows. And if the third thing was never measured, say that openly, because no calculation will bring it back.
% Two shadows move together because one person walks.
! Adjusting for everything you have. What lies on the way from cause to effect must stay out.
? And if the third one is not in the table? || Then you cannot calculate it away. Say so.
@ Storks and births go together. What is the third thing? | Countryside | The colour | The stork | Chance only || Many storks and many children there.
@ Cities with more fire engines have more fires. What is the third thing? | The size of the city | The colour of the engines | The weather | The firemen || Large cities have more of both.
=== yx-immortal | Time in which one cannot die | 3 | immortal time bias
> "Winners of the prize live longer." They had to live long enough to win it. Count time only from the prize on.
& cells: *alive alive alive* prize . . . | the marked years were guaranteed
~~~
import numpy as np

r = np.random.default_rng(0)
life = r.exponential(10, 200_000)
start = r.uniform(0, 10, life.size)
got = life > start
print(
    "wrong: with",
    life[got].mean().round(1),
    "without",
    life[~got].mean().round(1),
    "  right, from the start on:",
    (life - start)[got].mean().round(1),
)
~~~
The table says: those who took a tablet lived 14.2 years, the others 2.8. A miracle? In this example the tablet does nothing at all. But to get it, one had to live until the day of the first prescription. Whoever died before counts as "without". So the group "with" was guaranteed some years, and that is why it is called immortal time. Count only from the first tablet on, and it is 10.0, exactly as built in. The time before belongs to the group without. You find this trap everywhere: Oscar winners, people with grandchildren, customers with five orders. The test question is always the same: what had to happen first, so that somebody could get into this group at all?
% "Everybody who finished the marathon survived the marathon."
! Groups by something that happens only later, for example "took it for at least a year".
? How does one do it right? || The person counts as "without" until the day of the first pill, and as "with" from then on.
@ "Patients with 5 prescriptions live longer." What is odd? | One must live long enough for 5 | 5 is few | The price | Nothing || The time was guaranteed.
@ "Customers who bought 10 times stay with us longer." What is the trap? | One must stay long to buy 10 times | None | 10 is an even number | They are richer || The group is made of those who stayed.
=== yx-dna | A book with four letters | 3 | DNA, bases, reverse complement
> A, C, G, T. Two strands, facing each other: A with T, C with G. Three letters make one building block.
& cells: A C G T | T G C A | each letter knows its partner
~~~
s = "ATGGCC"
print(
    "other strand:",
    s[::-1].translate(str.maketrans("ACGT", "TGCA")),
    " blocks:",
    [s[i : i + 3] for i in range(0, 6, 3)],
)
~~~
The book of life has four letters: A, C, G, T. It is written twice, on two strands that face each other: A always with T, C always with G. So if you know one strand, you know the other. The second one is read in the other direction. ATGGCC has the partner TACCGG, and read backwards this is GGCCAT. When a machine reads a short piece, you do not know from which strand it is, so you search for both. Three letters stand for one building block of a protein, ATG for the start. The whole book has about 3 billion letters, and nearly each cell holds two copies, one from the mother, one from the father. For a computer it is simply a very long text.
% A zip fastener with four kinds of teeth.
! Forgetting that a piece can come from either strand. Then you find only half.
? How long is the book? || About 3 billion letters, twice in nearly each cell.
@ Partner of ACG, read backwards? | CGT | TGC | ACG | GCA || Partner TGC, turned round CGT.
@ What is the partner of GATC, read backwards? | GATC | CTAG | GTAC | TCGA || Partner CTAG, turned round GATC. Some scissors for DNA look for just such places.
=== yx-protein | From letters to a tool | 3 | transcription, translation, genetic code
> DNA is copied to RNA, RNA is read in threes, each three stands for one of 20 building blocks. The chain folds and works.
& flow: DNA > RNA > chain of building blocks > folded protein
~~~
C = {"AUG": "M", "GCC": "A", "UUU": "F", "UAA": "*"}
def read(dna):
    out = ""
    for i in range(0, len(dna) - 2, 3):
        a = C[dna[i:i + 3].replace("T", "U")]
        if a == "*": break
        out += a
    return out
print(read("ATGGCCTTTTAA"), read("ATGGCC"))
~~~
DNA is the book in the library, RNA the copy you take along. In the copy T becomes U. Then it is read in threes: AUG is M, GCC is A, UUU is F, UAA means stop. So ATGGCCTTTTAA becomes the chain M, A, F. The chain folds up into a shape, and the shape does the work: carrying oxygen, digesting sugar. There are 64 possible threes, but only 20 building blocks and stop, so several mean the same. A changed letter often makes no difference at all. If one letter is lost, however, everything after it is read shifted, and nearly every block is wrong. That is why such a loss is mostly worse than a change. Programs such as AlphaFold guess the shape from the chain, which took years in the lab.
% A recipe copied from the thick book, then cooked.
! One letter too many: everything afterwards is read shifted.
? Does each changed letter do harm? || No. Many threes mean the same.
@ One letter is lost in the middle. What happens? | All threes after it are wrong | Only one block is wrong | Nothing | It becomes longer || The frame shifts.
@ Three neighbouring letters are lost. What happens? | One block is missing, the rest is read correctly | Everything after it is wrong | Nothing at all | The chain gets longer || The rhythm of three stays the same.
=== yx-fastq | Letters with a question mark: sequencer files | 3 | FASTQ, Phred quality
> For each letter the machine also says how sure it is. 20 means 1 mistake in 100, 30 means 1 in 1,000.
& bars: start 36 | middle 35 | end 18
~~~
q = "IIII?5+"
Q = [ord(c) - 33 for c in q]
print(Q, " expected mistakes:", round(sum(10 ** (-x / 10) for x in Q), 2))
~~~
A sequencing machine writes four lines for each snippet: a name, the letters, a plus, and a row of odd signs. Each sign is a number for certainty. "I" means 40, one mistake in 10,000. "5" means 20, one in 100. "+" means 10, one in 10. In the example with 7 letters you expect 0.11 mistakes, and nearly all of it comes from the last one. That is typical: the machine gets tired towards the end. So cut the end off before you go on, as soon as the quality falls below about 20. The mean hides this, so look at the quality place by place, the program FastQC draws it. A file has many millions of such snippets, and is therefore packed (.fastq.gz) and read line by line.
% A witness who adds how sure he is.
! Looking at the mean only. The end is often bad: cut it off.
? What are the four lines? || Name, letters, a plus, quality.
@ Quality 40 means one mistake in ... | 10,000 | 40 | 400 | 100 || 10 to the 4.
@ A snippet has 200 letters, all with quality 30. How many mistakes do you expect? | 0.2 | 2 | 20 | 30 || 200 times 1/1,000.
=== yx-align | A billion snippets, one book | 3 | read alignment, seeds, BWA idea
> Where in the 3 billion letters does this snippet fit? First look up short exact parts, then compare exactly there.
& flow: snippet > short exact part > list of places > compare fully > best place
~~~
ref = "ACGTTAGCCGATTAGCA"
k = 4
idx = {}
for i in range(len(ref) - k + 1):
    idx.setdefault(ref[i : i + k], []).append(i)
read = "GATTCGCA"
hits = {}
for j in range(len(read) - k + 1):
    for i in idx.get(read[j : j + k], []):
        hits[i - j] = hits.get(i - j, 0) + 1
p = max(hits, key=hits.get)
print("place", p, " mistakes", sum(a != b for a, b in zip(read, ref[p:])))
~~~
A machine gives you a billion snippets of 150 letters. Where in the 3 billion letters of the book does each belong? Comparing everywhere would take years. So a list is made first: at which places does ACGT stand, at which CGTT? The snippet GATTCGCA is cut into pieces of 4, and one looks them up. Two of them point to place 9. Only there one compares exactly and finds a single mistake, which may be a reading error or a real difference. That is the trick behind BWA, Bowtie and minimap2. Some stretches occur hundreds of times in the book. There the program says "not sure", with a mapping quality of 0, and you leave these out. You use such programs and never build them, but it helps to know why they sometimes hesitate.
% A piece of a torn newspaper: look for a rare word first.
! Places that occur several times in the book. Then nobody knows where it belongs.
? Who does it in practice? || BWA, Bowtie, minimap2. You use them, you do not build them.
@ Why short exact parts first? | Looking up is quick, comparing is slow | It is more exact | It is prettier | Snippets are short || Only a few places remain.
@ A snippet fits equally well at 40 places. What does the program report? | A mapping quality near 0 | The first place, for sure | An error | 40 genes || It cannot know which one is right.
=== yx-variant | One letter different: illness or eye colour? | 3 | variants, VCF, zygosity
> Everybody differs in some 4 to 5 million places. Nearly all are harmless. Count how many snippets show it: half means one of the two copies.
& cells: A A *G* A *G* *G* A G | half G: one copy from mother, another from father
~~~
for g in (0, 9, 20):
    n = 20
    print(
        g,
        "of",
        n,
        "->",
        {0: "as in the book", 1: "one copy", 2: "both copies"}[round(2 * g / n)],
    )
~~~
At one place the reference book says A. Of the 20 snippets lying over it 9 show G. About half: one of your two copies has a G, the other an A. If all 20 showed G, both copies would have it. If it were 1 of 20, it would probably be a reading mistake. Everybody has four to five million such differences, and nearly all are harmless, otherwise nobody would be here. So "found something" means little. To find the one that matters, people ask: is it rare in healthy people? Does it change the protein? Was it seen in others with this illness? Does it go through the family together with the illness? Whether a finding means something for a person is decided by specialists in genetics, not by a script.
% Two editions of the same book with small differences.
! Calling a rare difference the cause because it is there.
? How does one find the important one? || Is it rare, does it change the protein, has it been seen in ill people, does it run in the family?
@ 30 snippets, 14 show G instead of A. What is it? | One of two copies | Both copies | A mistake | Nothing || About half.
@ 40 snippets, 39 show G instead of A. What is it, probably? | Both copies have G | One copy | A reading mistake | Not to be said || Nearly all, one of them is a reading error.
=== yx-count-rna | Which genes are switched on? Counting copies | 4 | RNA-seq, normalisation, CPM
> Count the RNA copies per gene. But one sample has 10 million, the other 30: divide by the total first.
& grid: gene ; sample 1 ; sample 2 | A ; 100 ; 300 | total ; 10 million ; 30 million | per million ; 10 ; 10
~~~
import numpy as np

X = np.array([[100, 300], [50, 600], [850, 2100]])
print((X / X.sum(0) * 1e6).round(0))
~~~
The genes are the same in each cell, but not all are switched on. One counts the copies. Gene A: 100 in sample one, 300 in sample two. Three times as active? Sample two was simply read three times as deeply, 30 million instead of 10. Per million it is 10 in both. So first divide by the total. Yet this has a trap as well. If one gene explodes and takes up half of all copies, all others seem to have fallen. That is why programs such as DESeq2 look at the ratio for every gene and take the middle one, because most genes do not change. Long genes also give more snippets. That matters when you compare genes with each other, and not when you compare the same gene in two samples.
% How many people read which book? First ask how many visitors the library had.
! Comparing raw numbers. The deeper sample always "wins".
? Is dividing enough? || If one gene explodes, all others seem to fall. Better methods look at the middle of the ratios.
@ Gene: 200 of 10 million against 400 of 40 million. Where is it more active? | In the first | In the second | The same | Nobody knows || 20 against 10 per million.
@ 50 copies of 5 million against 80 of 10 million. Where is the gene more active? | In the first | In the second | Equal | Not to be said || 10 per million against 8.
=== yx-volcano | Large and sure: the volcano picture | 3 | volcano plot, fold change, multiple testing
> To the right: how many times more. Upwards: how sure. Interesting is what stands at the top on the outside.
& plot: change; certainty | genes: -3,8 -2,1 -1,2 0,0.5 0.5,1 1,1.5 2,1.8 3,9
~~~
import numpy as np
from scipy.stats import ttest_ind

r = np.random.default_rng(0)
A, B = r.normal(8, 0.5, (2000, 5)), r.normal(8, 0.5, (2000, 5))
B[:40] += 2
p = ttest_ind(A, B, axis=1).pvalue
s = np.sort(p)
k = np.where(s <= 0.05 * np.arange(1, 2001) / 2000)[0]
print(
    "under 5 percent:",
    (p < 0.05).sum(),
    " after correction:",
    0 if not len(k) else k[-1] + 1,
    " truly changed: 40",
)
~~~
2,000 genes, 40 of them really changed. Under 5 percent there are 140, so about 100 are false alarms. After a correction for many tests (Benjamini-Hochberg) 35 remain, and nearly all are real. The picture shows both at once. To the right and left: how large the change is, in steps of doubling. +1 is twice as much, +2 four times, -1 half. Upwards: how sure it is. Interesting ones stand at the top on the outside. At the top in the middle: sure, but tiny. At the bottom outside: large, but the values are so scattered that it can be chance. Choose the two limits before you look. And with three samples per group you can hardly find anything, however pretty the picture is.
% A mountain: the interesting ones stand on the edges and high up.
! Counting everything under 5 percent as a discovery.
? What does "twice as much" look like? || As +1, because one takes the log to base 2.
@ A gene at the far right, but at the bottom. What is it? | Large difference, but unsure | A sure hit | Boring | A mistake || Too much spread.
@ A gene stands at -3 on the horizontal axis. How much is left of it? | An eighth | A third | Three times as much | Minus three || Half, half and half again.
=== yx-singlecell | Not the smoothie but the fruit: single cells | 3 | single-cell RNA-seq, clustering
> Before: mean of a million cells. Now each one by itself. Group them, look for what they have switched on, give them names.
& flow: cells x genes > clean > scale > PCA > groups > names by markers
~~~
import numpy as np
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans

r = np.random.default_rng(0)
M = np.array([[9, 1, 1], [1, 9, 1], [1, 1, 9]])
kind = r.integers(0, 3, 600)
X = r.poisson(np.c_[np.tile(M[kind], 5), np.full((600, 30), 2)])
Z = np.log1p(X / X.sum(1, keepdims=True) * 1e3)
g = KMeans(3, n_init=5, random_state=0).fit_predict(PCA(5).fit_transform(Z))
print(
    "groups agree:",
    round(
        sum(max((kind[g == k] == j).sum() for j in range(3)) for k in range(3)) / 600, 2
    ),
)
~~~
Before, one ground up a piece of tissue and measured the mean of a million cells, like a smoothie. Now each cell gets its own label, and one sees the fruit. The table is huge: 10,000 cells times 20,000 genes, and mostly zeros. The way is nearly always the same. Throw out broken cells. Divide each cell by its total and take the logarithm. Press 20,000 genes into 30 numbers with PCA. Make groups. Then ask which genes are switched on in group 3 and compare with known signs: this is a T cell. In the example three invented kinds are found again perfectly. Real ones flow into each other. The colourful map with dots is made for looking, distances between far islands on it mean little.
% A smoothie, or a fruit salad.
! Most values are 0: often not "off" but "not seen".
? What are typical disturbances? || Dying cells, two cells in one drop, and different days in the lab.
@ Many zeros in the table. What do they often mean? | Not caught in the measurement | Gene missing | Cell dead for sure | Mistake in the file || Too little material per cell.
@ A gene shows 0 in a cell. What do you know? | It was not seen, it may still be on | It is surely off | The cell is dead | The gene does not exist || Only a part of the copies is caught.
=== yx-batch | Tuesday's machine: batch effects | 3 | batch effects, confounded design
> Samples from Tuesday look like each other because it was Tuesday. If all ill ones were measured on Tuesday, nothing can be saved.
& grid: ; Monday ; Tuesday | bad ; all healthy ; all ill | good ; half and half ; half and half
~~~
import numpy as np

r = np.random.default_rng(0)
ill = np.repeat([0, 1], 50)
day = {"bad": ill, "good": np.tile([0, 1], 50)}
for n, d in day.items():
    y = r.normal(0, 1, 100) + 2 * d
    print(
        n, "plan, false difference:", round(y[ill == 1].mean() - y[ill == 0].mean(), 1)
    )
~~~
All healthy people were measured on Monday, all ill ones on Tuesday. On Tuesday the machine shows a bit more. The result: a difference of 1.9 between ill and healthy, and nothing of it is true. If on each day half of both kinds are measured, it is -0.2, so nearly nothing. No calculation can save the first plan, because day and illness are the same column. So think before the first sample: mix, and write down day, machine and person. If the plan was mixed, one can calculate the day out later. How do you notice it? Draw all samples with PCA and colour them by day. If the colours lie apart, the day speaks more loudly than biology. The same happens with two offices, two interviewers or two versions of a program.
% Tasting wine: all the reds on Monday, all the whites on Friday, with a cold.
! Calculating it out when day and illness are the same thing.
? When must one think about it? || Before the first sample. Mix, and write down day, person, machine.
@ All ill ones on Tuesday. What can one do? | Measure anew, mixed | Correct it by computer | Ignore it | More genes || Day and illness cannot be separated.
@ 30 ill, 30 healthy, 3 days. How do you plan it? | 10 ill and 10 healthy each day | Ill first, then healthy | All on one evening in any order | By name || Then no day belongs to one group.
=== yx-ecg | The heartbeat as a line | 3 | ECG, R peaks, heart rate variability
> High peaks are beats. From their distances you get the pulse, and how much it varies.
& plot: time; voltage | line: 0,0 1,1 2,0 3,9 4,-2 5,0 6,2 7,0 9,0 10,1 11,0 12,9 13,-2 14,0
~~~
import numpy as np
from scipy.signal import find_peaks

fs = 250
t = np.arange(0, 10, 1 / fs)
beats = np.cumsum(np.r_[0.4, np.random.default_rng(0).normal(0.8, 0.04, 11)])
y = sum(np.exp(-(((t - b) / 0.012) ** 2)) for b in beats) + np.random.default_rng(
    1
).normal(0, 0.05, t.size)
p, _ = find_peaks(y, height=0.5, distance=0.3 * fs)
rr = np.diff(p) / fs
print("pulse", round(60 / rr.mean()), " variation", round(rr.std() * 1000), "ms")
~~~
The high peaks are the beats. In the example they lie 0.8 seconds apart, so 60 divided by 0.8, pulse 75. The distances are never exactly equal, here they vary by 29 thousandths of a second. This variation is information too. The program looks for peaks above a height and at least 0.3 seconds apart, because no heart beats faster than 200 at rest. If somebody moves an arm, peaks arise that are none. So look at a few stretches with your own eyes before you count over days. For a model divide by person. Each heart has its own handwriting. If beats of the same person are in training and test, the model recognises the person and not the illness. The measured numbers here are for learning. What an ECG means is for a doctor to say.
% Counting lampposts from a train: distance gives the speed.
! Movement makes peaks as well. Look at some stretches before you count.
? How do I divide for a model? || By person, never by beat. Each heart has its handwriting.
@ Distance between peaks 0.75 s. Pulse? | 80 | 75 | 45 | 133 || 60 / 0.75.
@ The peaks lie 1.2 seconds apart. What is the pulse? | 50 | 72 | 120 | 60 || 60 divided by 1.2.
=== yx-wearable | What does the watch really know? | 3 | wearables, PPG, wear time, validation
> A green light measures how blood pulses in the skin. At rest good, when running worse, sleep stages rather guessed.
& bars: pulse at rest 97 | when running 85 | sleep or awake 88 | sleep stages 65
The watch shines green light into the skin and measures how much comes back. With each beat there is more blood, so less light. At rest this works well. When running, the arm shakes, and it gets worse. It cannot see sleep at all. It guesses it from movement and pulse, and sleep stages are the weakest guess. The numbers in the bars are rough examples and differ from watch to watch. For a project one question is more important than all formulas: was the watch worn? A day with 300 steps can be an ill person or a watch on the desk. So count the hours with a pulse and keep only days with, say, ten or more. Test it also with people with dark skin and tattoos, because the light goes through differently there.
% A bathroom scale: good for the trend, not for one gram.
! Hours without the watch as "slept" or "0 steps".
? What does dark skin or a tattoo change? || Light goes through differently. Test it with these people as well.
@ A day with 300 steps. What do you check first? | Was the watch worn? | Illness | The colour | The brand || Perhaps it lay on the desk.
@ No pulse was measured between 9 and 17. What do you do with the steps of that time? | Mark them as unknown | Count them as 0 | Double the rest | Delete the person || The watch lay somewhere.
=== yx-imagingsplit | One patient, many pictures: dividing properly | 3 | patient-level split, multi-site validation
> All pictures of one person on one side. And the real exam is another hospital.
& vs: By picture ; 0.97, a lie | By person ; 0.86 | Other hospital ; 0.78
~~~
import numpy as np
from sklearn.model_selection import GroupShuffleSplit

pat = np.repeat(np.arange(50), 6)
a, b = next(GroupShuffleSplit(1, test_size=0.2, random_state=0).split(pat, groups=pat))
print(
    "on both sides:", len(set(pat[a]) & set(pat[b])), " test people:", len(set(pat[b]))
)
~~~
300 scans of 50 people. If you mix the scans, the same person is in training and test, and the model recognises her bones instead of the illness: 0.97. Divided by person it is 0.86. In another hospital 0.78. Three numbers for the same model, and only the last two tell the truth. «GroupShuffleSplit» makes sure that nobody is on both sides. Look for hidden doubles: second visits under a new number, copies with other names, both eyes of one person. Why does it fall in another hospital? Another machine, other settings, other people. Sometimes the model has even learned the small letters at the edge of the picture. So report the number from outside, and also say how many people were tested. 10 people are few.
% Recognising a face, not an illness.
! Twins, second visits and copies with other file names.
? Why does it fall elsewhere? || Other machine, other people, other habits. Report it.
@ One person has 12 scans. How many sides may he be on? | One | Two | Three | Twelve || Otherwise it recognises him.
@ 600 pictures of 60 people, a fifth for testing. How many people are in the test? | 12 | 120 | 60 | 6 || A fifth of the people, not of the pictures.
=== yx-segmed | Drawing round the tumour | 3 | U-Net, medical segmentation, inter-rater
> A network that first looks coarsely, then finely, and passes the fine part across. Compare it with how much two doctors differ.
& flow: picture > smaller, smaller > middle > larger, larger > outline ; early fine details > across to the end
~~~
import numpy as np

y, x = np.mgrid[:60, :60]
c = lambda a, b, r: (x - a) ** 2 + (y - b) ** 2 < r * r
d = lambda p, q: round(2 * (p & q).sum() / (p.sum() + q.sum()), 2)
d1, d2, net = c(30, 30, 12), c(31, 30, 13), c(30, 31, 12)
print("doctor 1 and 2:", d(d1, d2), " network and 1:", d(net, d1))
~~~
A network shall draw the edge of a tumour. It makes the picture smaller step by step, so that it sees the whole, then larger again, so that it can draw exactly. The fine details from the beginning are handed across, and drawn as a picture it looks like a U, hence U-Net. How good is it? The Dice number: twice the common area divided by the sum of both. 1 is perfect. In the example the two doctors agree at 0.92, and the network agrees with doctor 1 at 0.95. More than the doctors among themselves can hardly be checked. So always let two people draw some pictures. And look at small tumours separately. With 10 pixels, missing three weighs heavily, but it vanishes in a mean over all pictures.
% Looking at a town from the hill, then walking the streets with that map.
! One mean for all. Small tumours count little there, and they are the ones that matter.
? What helps with few pictures? || Elastic changes, pieces, and ready building sets such as nnU-Net.
@ Doctors agree at 0.85 among themselves. Network at 0.84. What is that? | As good as one can check | Bad | A mistake | Perfect || More cannot be seen from it.
@ Areas 60 and 40 pixels, 30 in common. Dice? | 0.6 | 0.3 | 0.75 | 1.0 || 2 times 30 divided by 100.
=== yx-notes | "No fever": reading doctors' notes | 3 | clinical NLP, negation, abbreviations
> "no", "mother had", "suspected": three little words turn everything. Look at what stands before it.
& grid: sentence ; has he it? | fever since Monday ; yes | no fever ; no | mother: diabetes ; not he | rule out stroke ; unclear
~~~
import re

def status(s, w):
    b = s.lower().split(w)[0]
    return (
        "no"
        if re.search(r"\b(no|denies|without)\b", b)
        else (
            "family"
            if re.search(r"mother|father", b)
            else "unclear" if "rule out" in b else "yes"
        )
    )

print(
    [
        status(s, w)
        for s, w in (
            ("Fever since Monday", "fever"),
            ("Denies fever", "fever"),
            ("Mother: diabetes", "diabetes"),
            ("Rule out stroke", "stroke"),
        )
    ]
)
~~~
If you search for "fever", you also find "no fever", "denies fever" and "mother had fever". Half of all hits can be wrong. So look at what stands before the word. "no", "denies", "without": he does not have it. "mother", "father": somebody else. "rule out", "suspected": not known yet. With four such rules the example gets four sentences right. Real notes are worse: "No fever since Monday, but cough" says no to the first and yes to the second, so the no must end somewhere. Language models understand such sentences better. Let them quote the place from which they know it, and check 100 by hand. And first ask whether these notes may be sent to a service at all. Mostly they may not, and then the model must run in the house.
% A telegram: short, without grammar, dangerous to misread.
! Looking only for the word. Half of all "chest pain" is "no chest pain".
? And with large models? || Good, if they must quote the sentence, and if the notes may be sent there at all.
@ "Denies alcohol." What do you store? | No, by his own words | Yes | Unknown word | Family || He says no.
@ "Patient has no pain, but nausea." Your rule says "no" to everything after "no". What goes wrong? | Nausea is taken as "no" | Nothing | Pain is taken as "yes" | The name is missing || The rule must stop at "but".
=== yx-drugint | Two medicines, one problem | 3 | drug interactions, knowledge bases, alerts
> Check pairs in a well-kept database, not by asking a model. And do not warn about everything.
& bars: alerts per day 120 | read 10
~~~
from itertools import combinations

DB = {frozenset(("A", "C")): "serious", frozenset(("B", "C")): "light"}
m = ["A", "B", "C", "D"]
print(
    [
        (p, DB[frozenset(p)])
        for p in combinations(m, 2)
        if DB.get(frozenset(p)) == "serious"
    ]
)
~~~
Six medicines make 15 pairs, ten make 45. Nobody keeps that in mind, so a program checks each pair against a list. Two things decide whether it helps. First the list: it must come from a well-kept source and be renewed, because new warnings arrive every month. A language model is no such source, since it can invent pairs and forget others. Second the amount: if 120 warnings appear per day, they are clicked away, the dangerous one too. So show the serious ones loudly, the light ones quietly, and count how often a warning changed anything. In the code only A with C appears. The program points something out. Whether somebody takes both is decided by a doctor or pharmacist, who also knows dose, kidney and age.
% A car that beeps for everything: soon nobody hears it.
! A list from the internet, once copied, never renewed.
? How many pairs with 10 medicines? || 45. That is why a machine helps. The decision stays with doctor or pharmacist.
@ 120 warnings a day. What happens? | They are clicked away | More safety | Fewer medicines | Nothing || One gets used to it.
@ Of 100 warnings 97 are clicked away. What do you change? | Show fewer, only the serious ones | Add more warnings | A louder sound | Remove all || People only read what is rare and mostly right.
=== yx-dose | A curve that begins, rises and is full | 3 | dose-response, EC50, sigmoid
> Little: nothing. More: more. Much: no more effect, but more harm. The middle is called EC50.
& plot: log dose; effect | effect: -2,1 -1,9 0,50 1,91 2,99 | harm: -2,0 0,2 1,10 2,45
~~~
import numpy as np
from scipy.optimize import curve_fit

f = lambda d, top, mid, h: top / (1 + (mid / d) ** h)
d = np.array([0.01, 0.1, 1, 3, 10, 100])
y = f(d, 100, 2, 1) + np.random.default_rng(0).normal(0, 2, 6)
print(
    dict(
        zip(
            ("top", "middle", "steepness"),
            curve_fit(f, d, y, p0=(90, 1, 1))[0].round(1).tolist(),
        )
    )
)
~~~
A tiny amount does nothing. Then the effect rises, and at some point it is full: more brings no more. That is an S. The program fits it to six measurements and finds: greatest effect about 100, half of it at an amount of 2. This middle is called EC50, and it lets you compare two substances. The one with the smaller value needs less for the same. The horizontal axis runs in steps of ten, 0.01, 0.1, 1, because otherwise the beginning would be squeezed together. A straight line through the points would promise 1,000 percent effect at a large amount. And there is a second curve, the one for harm, which mostly rises later. Between the two lies the useful range. This is about curves in a lab and gives no advice on taking anything.
% Salt in soup.
! A straight line through it. Outside the measured range it promises miracles.
? Why the log? || Doses go from 0.01 to 100. In equal steps one would not see the beginning.
@ What is the EC50? | Dose with half of the greatest effect | Highest dose | 50 mg | Deadly dose || The middle of the rise.
@ Substance A has an EC50 of 2, B of 20. What does it mean? | A needs a tenth of the amount for half the effect | B is ten times better | A is more harmful | Both are equal || Smaller means that less is needed.
=== yx-pk | How long does a tablet stay? Half-life | 3 | pharmacokinetics, half-life, accumulation
> After each half-life half is left. Taken regularly it builds up until as much goes as comes: after about 4 to 5 half-lives.
& plot: hours; amount | amount: 0,100 6,50 6.1,150 12,75 12.1,175 18,88 18.1,188 24,94
~~~
a = 0
for i in range(1, 9):
    a += 100
    peak = a
    a *= 0.5
    (
        print(i, "peak", round(peak), " before the next", round(a))
        if i in (1, 2, 5, 8)
        else None
    )
~~~
Imagine a tub with an open drain. Each hour a certain share flows out, not a fixed amount. After one half-life half is left, after two a quarter, after three an eighth. If you pour in 100 once per half-life, the peaks are 100, 150, 175 and so on, and after about five rounds it stays just under 200, because now as much flows out as comes in. That explains two things. Some medicines only reach their full effect after days. And when the drain gets narrower, for example because the kidneys work badly, the tub becomes fuller with the same amount. The same curve holds for coffee, for radioactive stuff and for forgetting. The lesson is about the curve. How much somebody should take is decided by doctors and pharmacists.
% A bathtub with a small drain and a bucket every six hours.
! Calculating a dose for a real person from it. That is for doctors and pharmacists. Here it is about the curve.
? Why does kidney illness matter? || The drain becomes smaller, and the tub fuller.
@ Half-life 4 hours. What is left after 12? | An eighth | Half | A third | Nothing || Three halvings.
@ 80 units, half-life 3 hours. How much is left after 9 hours? | 10 | 20 | 0 | 27 || 80, 40, 20, 10.
=== yx-epicurve | How quickly does it spread? R and doubling | 3 | epidemiology, reproduction number, incidence
> Each ill person infects R others. Over 1 it grows, under 1 it dies out. A little over is enough.
& plot: round; ill | R 1.5: 0,10 2,22 4,51 6,114 | R 0.8: 0,10 2,6 4,4 6,3
~~~
for R in (.8, 1.1, 1.5): print(R, [round(10 * R ** k) for k in range(0, 11, 2)])
~~~
Ten ill people. If each infects 1.5 others, after ten rounds there are 577 new cases in a round. At 1.1 there are 26, at 0.8 only one. So a little above or below 1 decides everything, and small measures have large effects. The numbers in the newspaper are always late: infected today, ill in five days, tested in seven, in the table after nine. So if something is changed today, you see it after more than a week. And reported cases are not infections. If only half as many are tested, the curve falls without anybody being healthier. Look at the share of positive tests and at the hospitals as well. The simple rounds only fit the beginning, because later many are immune already.
% A rumour in a school.
! Reported cases are not infections: less testing looks like less illness.
? Why are the numbers always old? || Infected today, ill in 5 days, tested in 7, in the table after 9.
@ R = 1.0. What happens? | About the same number each round | It explodes | It vanishes at once | It halves || Each one replaces himself.
@ 8 people, each infects 2. How many new cases are there after three rounds? | 64 | 48 | 24 | 16 || 16, then 32, then 64.
=== yx-sir | Three drawers: healthy, ill, recovered | 3 | SIR model, compartments
> People move from drawer to drawer. How quickly depends on how many meet. The curve bends by itself when few are left.
& plot: day; ill percent | ill: 0,0.1 10,0.6 20,4 30,16 41,31 50,23 60,11 80,2 100,0
~~~
S, I, R, b, g = 0.999, 0.001, 0.0, 0.3, 0.1
top = (0, 0)
for d in range(1, 201):
    n = b * S * I
    h = g * I
    S, I, R = S - n, I + n - h, R + h
    top = max(top, (I, d))
print(
    "peak",
    f"{top[0]:.0%}",
    "on day",
    top[1],
    " in the end ill at some time:",
    f"{R:.0%}",
)
~~~
Three drawers. Healthy people meet ill ones and change drawers, ill ones recover. Each day it is worked out how many move. In the example 0.1 percent are ill at the start. At first the number grows ever faster, on day 41 31 percent are ill at the same time, then it falls, although nobody did anything: hardly any healthy ones are left whom one could infect. In the end 95 percent had it. If people meet half as often, the peak comes later and much lower. That is what such a model is for: comparing two ways. It cannot say how many cases there will be on 14 March, because in truth not everybody meets everybody equally. There are schools, families and holidays. Finer models have more drawers and groups.
% A forest fire that runs out of wood.
! Everybody meets everybody equally often. In truth there are schools, families, borders.
? What can one do with it? || Compare: what if a third fewer meet? Not: how many cases on 14 March.
@ Why does the curve bend without any measure? | Fewer healthy ones are left | The virus gets tired | The weekend | By law || The fire finds no wood.
@ People meet a third less often. What does the model show? | A lower and later peak | The same peak | An earlier peak | No illness at all || Each ill person infects fewer.
=== yx-agestd | Is it more dangerous in Florida? | 3 | age standardisation, rates
> Many old people, more deaths. Compare per age group, or calculate both with the same mixture of ages.
& grid: ; young ; old ; total | town A ; 1 ; 20 ; 10.5 | town B ; 2 ; 25 ; 6.6
~~~
A, B = {"young": (1, 500), "old": (20, 500)}, {"young": (2, 800), "old": (25, 200)}
w = {"young": 0.7, "old": 0.3}
raw = lambda T: round(sum(r * n for r, n in T.values()) / 1000, 1)
std = lambda T: round(sum(T[k][0] * w[k] for k in w), 1)
print("raw", raw(A), raw(B), " same mixture", std(A), std(B))
~~~
Town A: 10.5 deaths per 1,000, town B 6.6. Is A more dangerous? Look at the ages. Young: 1 in A, 2 in B. Old: 20 in A, 25 in B. In each group A is safer. It only looks worse because half of its people are old, and in B only a fifth. So calculate both towns with the same mixture, for example 70 percent young and 30 old: A 6.7, B 8.9. Now the order is right. The trick is called age standardisation. The mixture itself is a free choice, but it must be the same for all, and you must say which one you took. The new number is no real count, it only serves for comparing. The same trap waits everywhere: schools with other children, hospitals with more serious cases.
% Comparing two school classes when one has older children.
! Raw rates between countries.
? Which mixture does one take? || A fixed standard population. It must be the same for all.
@ Town A has more deaths, but fewer in each age group. Why? | More old people live there | Bad doctors | Mistake | Bad air || The mixture differs.
@ Hospital X has more deaths than Y, but takes the most serious cases. What do you do? | Compare within equally serious cases | Close X | Take the raw number | Leave out Y || Otherwise the brave hospital is punished.
=== yx-samplesizebio | Three mice are no proof | 3 | biological vs technical replicates
> Measuring one mouse ten times gives one mouse. Count animals, not measurements.
& vs: 1 mouse, 10 times ; n = 1 | 10 mice, once ; n = 10
~~~
import numpy as np
from scipy.stats import ttest_ind

r = np.random.default_rng(0)
wrong = right = 0
for _ in range(1000):
    m = r.normal(0, 1, (2, 3, 1)) + r.normal(0, 0.2, (2, 3, 20))
    wrong += ttest_ind(m[0].ravel(), m[1].ravel()).pvalue < 0.05
    right += ttest_ind(m[0].mean(1), m[1].mean(1)).pvalue < 0.05
print(
    "false alarms:",
    f"{wrong / 1000:.0%} counted by measurement, {right / 1000:.0%} by animal",
)
~~~
You measure 3 animals per group, each 20 times, and count 60 measurements. In 1,000 trials without any effect this gives an alarm in 73 percent. It should be 5. If you take the mean per animal and compare 3 with 3, it is 6 percent. Why? The 20 measurements of one animal are nearly the same. They show how exact the scale is and nothing about other animals. So ask: what would I have to get anew to be surer? More animals, not more measurements. The same mistake is called pseudoreplication and is found in many papers: 200 cells from 3 patients are n = 3. When reading, look for the number of people or animals first. If you want to use all measurements, there are mixed models, which know who belongs to whom.
% Asking one person ten times is not a survey.
! 200 cells from 3 patients as "n = 200".
? What do repeats of the same sample bring? || They show how exact the machine is. Nothing about nature.
@ 5 people, 4 samples each. For "is it so in people?" n is ... | 5 | 20 | 4 | 9 || People are counted.
@ 8 schools, 100 pupils each, and four schools got the new book. How large is n for the book? | 8 schools | 800 pupils | 100 | 4 || The book was given to schools and not to pupils.
=== yx-bland | Two machines, the same value? Bland and Altman | 3 | method agreement, Bland-Altman
> Not "do they go together?" but "how far apart are they?". Draw the difference against the mean.
& plot: mean of both; difference | pairs: 5,0.4 6,0.6 7,0.3 8,0.7 9,0.5 | lean: 5,0.5 9,0.5
~~~
import numpy as np

r = np.random.default_rng(0)
a = r.uniform(4, 12, 200)
b = a + 0.5 + r.normal(0, 0.3, 200)
d = b - a
print(
    "correlation",
    np.corrcoef(a, b)[0, 1].round(3),
    " always off by",
    d.mean().round(2),
    " range",
    (d.mean() - 1.96 * d.std()).round(2),
    "to",
    (d.mean() + 1.96 * d.std()).round(2),
)
~~~
A new cheap device shall replace the old one. Correlation 0.992, so all is well? No. A device that always shows double also has a correlation of 1. The question is how far apart they are. So subtract: the new one shows 0.47 more on average. And in 95 of 100 cases the difference lies between -0.13 and 1.08. Draw the difference upwards and the mean of both sideways. Then you see whether it gets worse with high values. The constant shift is easy to repair, just subtract 0.47. The width is not. Is it good enough? That is no question for statistics. Somebody who works with it must say beforehand which difference would change a decision. If it is 0.5, the device fails.
% Two watches: both run evenly, one is five minutes fast.
! Correlation of 0.99 as a proof. A machine that shows double also has 1.0.
? When is it good enough? || If the range would never change a decision. A doctor must say that beforehand.
@ Machine B always shows twice as much as A. Correlation? | 1 | 0.5 | 0 | 2 || It only sees the going together.
@ The differences between two scales are 2, 2, 2, 2. What do you do? | Subtract 2, then they agree | Throw the scale away | Nothing | Take the mean of 2 and 0 || A constant shift can be corrected.
=== yx-refrange | What is normal? Reference ranges | 3 | reference interval, 2.5 percent
> Usually: the middle 95 percent of healthy people. So 1 in 20 healthy ones lies outside, for each value.
& cells: *low* . . . . . . *high* | 2.5 percent on each side
~~~
for k in (1, 5, 20):
    print(
        k, "values: at least one 'odd' in", f"{1 - .95 ** k:.0%}", "of healthy people"
    )
~~~
How do they know what is normal? One measures many healthy people and takes the middle 95 percent. So by definition 1 in 20 healthy people lies outside. If somebody has 20 values taken, the chance that at least one is marked red is 64 percent, although nothing is wrong. That is worth knowing before somebody is frightened, and before you build a program that sounds an alarm at each red number. The range is not the same for all: age, sex, pregnancy, living high in the mountains, and the lab itself matter. So always store the range together with the value, because 5.1 can be fine in one lab and high in another. What a single red value means for a person is something for her doctor, who knows the rest.
% Shoe sizes: size 48 is rare, but not an illness.
! Colouring every value outside red. With 20 values nearly two thirds of healthy people have a red one.
? Is it the same for all? || No: age, sex, pregnancy, height above the sea, and the lab itself.
@ A healthy person has 20 values taken. How likely is at least one outside? | About 64 percent | 5 percent | 0 | 100 || 1 - 0.95 to the 20.
@ A healthy person has 10 values taken. How likely is at least one outside? | About 40 percent | 5 percent | 50 percent | 0 || 1 minus 0.95 to the power of 10.
=== yx-gwas | A million places, one question: GWAS | 3 | genome-wide association, Manhattan plot, population structure
> Compare each place between ill and healthy people. With a million questions one must be terribly strict: 5 in 100 million.
& bars: place 1 2 | place 2 1 | place 3 14 | place 4 3 | place 5 2
~~~
print("limit:", .05 / 1_000_000, " false hits at 5 percent:", int(.05 * 1_000_000))
~~~
One looks at a million places in the genome and asks of each: is this letter more frequent in ill people? If you accept 5 percent error, you get 50,000 hits by pure chance. So the limit is divided by the number of questions: 0.00000005. Only what gets below counts. The famous picture with towers like a skyline shows this. A tower does not mean that the cause has been found. Letters that lie close together are passed on together, so the true place may be next door. And if the ill people mostly come from one region and the healthy ones from another, you find the region. So one compares people of similar origin or calculates it out. Each hit has mostly only a tiny effect, which is why hundreds of thousands of people are needed.
% Skyscrapers in Manhattan: few towers over many low houses.
! Groups of different origin mixed: then you find the origin, not the illness.
? Why is a hit not the cause? || Neighbouring places are inherited together. The true one may be next door.
@ Why such a strict limit? | A million tests at once | Genes are small | Computers are slow | By tradition only || Otherwise 50,000 false hits.
@ 200 tests, in total 5 percent error is allowed. What limit does each test get? | 0.00025 | 0.05 | 10 | 0.0025 || 0.05 divided by 200.
=== yx-polyrisk | A thousand small nudges: polygenic scores | 3 | polygenic risk score, transferability
> Hardly any single letter matters. Added up they say a little. And they work worst for those who were not in the study.
& bars: origin as in the study 100 | others 45 to 25 35
~~~
import numpy as np

r = np.random.default_rng(0)
G = r.binomial(2, 0.3, (5000, 200))
w = r.normal(0, 0.05, 200)
s = G @ w
y = s + r.normal(0, s.std() * 3, 5000)
top = s > np.quantile(s, 0.9)
print(
    "explained:",
    round(np.corrcoef(s, y)[0, 1] ** 2, 2),
    " mean of the top tenth in spreads:",
    round((y[top].mean() - y.mean()) / y.std(), 2),
)
~~~
Hardly any single letter decides whether somebody gets a common illness. But one can add up thousands of tiny nudges to a score. In the example it explains 9 percent of the differences, and the top tenth lies half a spread above the mean. That is something for a group and very little for a single person: 91 percent come from life, surroundings, luck and what nobody has measured. The second weak point is fairness. The weights were mostly learned from people of European origin. For others the neighbouring letters are different, and the score is clearly worse, often half as good or less. So it may never be read as fate, and never be used without asking for whom it was tested. What a result means for a person is explained by a specialist.
% A thousand people each push a car a little.
! A number as fate. Life, luck and surroundings weigh more for most things.
? Why does it travel badly? || Most studies were done with people of European origin. Weights fit there.
@ For whom is the score worst? | For groups that were hardly in the study | For the young | For the tall | For nobody || Other neighbours in the genome.
@ A score explains 9 percent. A person is in the top tenth. What does it mean for her? | A slightly higher chance, no certainty | She gets the illness | She is safe | Nothing was measured || Most of it is decided elsewhere.
=== yx-structure | From chain to shape: folding | 3 | protein structure prediction, AlphaFold, confidence
> The order of the blocks decides the shape. Models guess it amazingly well and say per place how sure they are.
& bars: middle 95 | edge 78 | loose end 35
~~~
p = [95, 93, 88, 41, 35, 90]
print(
    "trust:",
    [i for i, v in enumerate(p) if v >= 70],
    " loose or unsure:",
    [i for i, v in enumerate(p) if v < 50],
)
~~~
A protein is a chain of 20 kinds of blocks. In water it folds up within a moment, and the shape decides what it can do. For decades each shape was measured in months of work. Since AlphaFold a program guesses it from the chain in minutes. The nice thing: for each place it says how sure it is, from 0 to 100. Above 70 one may build on it, below 50 not. In the example places 3 and 4 are unsure. Often that means more than "I do not know": this piece really has no fixed shape and flaps about. The picture is a still photo. It does not show movement, and hardly what a single changed letter does. So it is a very good starting point for an experiment and does not replace one.
% A paper crane from a strip with fold lines.
! Taking uncertain loops for reality. Low confidence often means: here it really moves.
? What does the picture not show? || How it changes, what a single changed letter does, and often not what it is bound to.
@ A stretch has confidence 35. What do you do? | Do not build on it | Trust it | Delete the protein | Round up || It may be loose.
@ The most interesting stretch has confidence 40. What do you do? | Measure it or look for other evidence | Build a medicine on it | Raise it to 80 by hand | Nothing || The program itself warns you.
=== yx-molml | Molecules for a computer | 3 | SMILES, fingerprints, molecular property prediction
> A molecule as text, as a drawing of dots and lines, or as a row of yes and no: has it this group?
& grid: way ; example | text ; CCO | graph ; C - C - O | fingerprint ; 0 1 1 0 0 1
~~~
from collections import Counter

fp = lambda s: set(s[i : i + n] for n in (1, 2, 3) for i in range(len(s) - n + 1))
same = lambda a, b: round(len(fp(a) & fp(b)) / len(fp(a) | fp(b)), 2)
print(
    "ethanol and propanol:",
    same("CCO", "CCCO"),
    " ethanol and benzene:",
    same("CCO", "c1ccccc1"),
)
~~~
How do you tell a computer what alcohol is? As text: CCO, two carbons and an oxygen. As a drawing: three dots with lines. Or as a long row of yes and no: does it contain this small group? With the last one two molecules can be compared: what they share divided by everything that occurs. Ethanol and propanol 0.83, ethanol and benzene 0. For a model such rows go into trees, and drawings into graph networks. The important trap lies in testing. If you divide by chance, nearly equal molecules lie on both sides, and the model only has to remember. A new medicine, however, has a new framework. So divide by framework (scaffold). The number gets worse and truer. Tool: RDKit.
% Describing a Lego model by which bricks are in it.
! Dividing at random. Nearly equal ones lie on both sides. Divide by building plan (scaffold).
? Are similar ones equally active? || Mostly. Sometimes one atom changes everything, and that is the interesting part.
@ Why divide by building plan? | New drugs have new plans | It is quicker | It is prettier | By law || The test shall be like reality.
@ Random split 0.92, split by framework 0.74. Which one do you report? | 0.74, with an explanation | 0.92 | The mean | Neither || New molecules have new frameworks.
=== yx-screenml | A million candidates, one hundred tests | 3 | virtual screening, enrichment, active learning
> The model sorts, the lab tests the top. Measure: how many more hits among the first hundred than by chance?
& bars: by chance 1 | with the model 66
~~~
import numpy as np

r = np.random.default_rng(0)
hit = r.random(100_000) < 0.01
s = r.normal(0, 1, hit.size) + 1.8 * hit
top = np.argsort(-s)[:100]
print("hits by chance: 1 of 100;  with the model:", hit[top].sum(), "of 100")
~~~
100,000 molecules, 1 percent of them works. The lab can test 100. By chance it finds one. The model gives each a score, one tests the top hundred, and 66 work. So it is not important how well the model judges all 100,000. Only the top counts, because only that is tested. The number is called enrichment: 66 times as many as by chance. In real projects it is often 5 to 30, and even that saves years. Then the second round: the results, including the failures, go back into the model, and it proposes the next hundred. Mix some in about which it is unsure, because it learns most from these. And let a chemist look over the list. The model likes to propose molecules that nobody can make.
% Panning for gold: first with a detector, then with the sieve.
! A total score over all million. Only the top is ever tested.
? What comes after the first hundred? || Teach the model with the results, also the failures, and choose anew.
@ Which number counts here? | Hits among the first hundred | Right on average | Speed | Number of layers || Only these are tested.
@ By chance 2 of 100 work, from your list 24 of 100. How many times better? | 12 | 24 | 22 | 2 || 24 divided by 2.
=== yx-microbiome | Only shares are known: guests in the belly | 3 | microbiome, compositional data, CLR
> The machine gives shares. If one rises, all others must fall, even if nothing happened to them. Compare ratios.
& grid: ; before ; after | A, truly ; 10 ; 100 | B, truly ; 90 ; 90 | B as a share ; 90 percent ; 47 percent
~~~
import numpy as np

a, b = np.array([10, 90, 50.0]), np.array([100, 90, 50.0])
sh = lambda x: (x / x.sum()).round(2)
print(
    "shares:", sh(a), sh(b), " B to C:", (a[1] / a[2]).round(2), (b[1] / b[2]).round(2)
)
~~~
In your belly live hundreds of kinds of bacteria. The machine only gives shares, never true amounts. Kind A grows from 10 to 100, B stays at 90. In shares B falls from 60 to 38 percent. Somebody writes "B has nearly halved", and it is wrong. The cake is always 100 percent, so if one piece grows, all others shrink. What stays honest is the ratio of two kinds: B to C is 1.8 before and after. So one works with the logarithm of ratios. If you need true amounts, somebody must measure the total as well. The same trap is found with other shares: if rent takes a larger part of the budget, this does not mean that you buy less food.
% A cake: one large slice makes the others smaller.
! "B has halved!" No. A has grown.
? What does one calculate with? || Logs of ratios. Shares are not free numbers.
@ A grows, B stays the same. B as a share? | Falls | Rises | Stays | Is 0 || The cake is always 100 percent.
@ The share of B falls. What do you know about its amount? | Nothing for sure | It fell | It rose | It is 0 || Perhaps something else has grown.
=== yx-eegsleep | Waves of the brain, night by night | 3 | EEG, frequency bands, sleep staging
> Slow large waves: deep sleep. Quick small ones: awake. Take the power per band, every 30 seconds.
& bars: delta 1 to 4 a second 80 | theta 4 to 8 25 | alpha 8 to 12 12 | beta 12 to 30 5
~~~
import numpy as np

r = np.random.default_rng(0)
fs = 100
t = np.arange(3000) / fs

def share(y):
    P = abs(np.fft.rfft(y)) ** 2
    f = np.fft.rfftfreq(y.size, 1 / fs)
    return round(float(P[(f >= 1) & (f < 4)].sum() / P[(f >= 1) & (f < 30)].sum()), 2)

print(
    "deep:",
    share(3 * np.sin(2 * np.pi * 2 * t) + r.normal(0, 1, 3000)),
    " awake:",
    share(np.sin(2 * np.pi * 10 * t) + r.normal(0, 1, 3000)),
)
~~~
Small plates on the head measure tiny voltages, far below a thousandth of a volt. In deep sleep the waves are slow and large, one to four per second. Awake and with eyes closed there are about ten, quick thinking is quicker still. The program cuts the night into pieces of 30 seconds and asks how much power lies in which speed. In the example deep sleep has 0.90 in the slow band, being awake 0.05. So a simple number already separates them. In real nights blinking and chewing are far stronger than the brain, so one cleans first. And the judges do not agree either: two experts give the same stage in about 80 to 85 of 100 pieces. A program with 84 percent is therefore about as good as a person, and 100 would be suspicious.
% Sea at night: long swell or small ripples.
! Blinking and chewing are stronger than thinking. Clean first.
? How well do experts agree? || On about 80 to 85 of 100 pieces. So 100 is no goal for the machine.
@ Many slow, large waves. What is it? | Deep sleep | Awake | Dream only | Broken machine || Delta.
@ Two experts agree in 83 of 100 pieces, your program with one of them in 82. What do you say? | About as good as a person | Bad | 18 percent wrong, so useless | Perfect || More cannot be checked with these labels.
=== yx-hemo | Pressure on a journey: waves in the arteries | 3 | haemodynamics, pulse wave, lumped models
> The heart pushes, elastic vessels store and give back. A small model with a resistance and a store already draws the typical curve.
& plot: time; pressure | pressure: 0,80 1,105 2,120 3,112 4,104 6,94 8,86 10,80
~~~
import numpy as np

R, C, dt = 1.0, 1.5, 0.001
p, out = 80.0, []
for i in range(int(10 / dt)):
    s = (i * dt) % 0.8
    q = 420 * np.sin(np.pi * s / 0.3) if s < 0.3 else 0
    p += dt * (q - p / R) / C
    out.append(p)
last = out[-800:]
print(
    "high",
    round(max(last)),
    " low",
    round(min(last)),
    " mean",
    round(float(np.mean(last))),
)
~~~
The heart pushes blood out for a third of a second and then pauses. Still the pressure never falls to zero. Why? The large vessels are elastic. They stretch, store blood and give it back in the pause. This can be built with two numbers: how hard it is to flow off (resistance) and how much is stored (the so-called windkessel model). The example gives a high of 118 and a low of 83 with a mean of 100. If vessels get stiffer, less is stored, so the high value rises and the low one falls. The mean depends on the resistance. Such small models can invent thousands of patients with known values, and one tries methods on them, because in a real person one never knows the true inner numbers. The figures are for learning and not for judging a person.
% A garden hose with a balloon in it: water comes in bursts, runs out evenly.
! A model that only imitates curves can break physics. Check: does as much flow out as in?
? What do virtual patients bring? || Thousands of invented bodies with known values, to practise methods before real people are measured.
@ Vessels become stiffer (small store). What happens to the high pressure? | It rises | It falls | Nothing | It vanishes || Less is caught.
@ The store becomes smaller, the resistance stays. What happens to the mean pressure? | It stays about the same | It doubles | It falls to 0 | It halves || The mean is set by resistance and flow.
=== yx-pinnbio | A network that must obey nature | 3 | physics-informed learning, inverse problems
> Punish not only wrong values but also broken laws. Then little data are enough, and hidden values can be found.
& hub: Punishment > misses the measurement, breaks the law
~~~
import numpy as np
from scipy.optimize import minimize

r = np.random.default_rng(0)
t = np.array([1, 2, 4.0])
y = 80 * np.exp(-t / 1.5) + r.normal(0, 1, 3)
g = np.linspace(0, 6, 61)
h = g[1] - g[0]

def loss(v):
    p, tau = v[:-1], v[-1]
    return ((np.interp(t, g, p) - y) ** 2).sum() + 50 * (
        (np.diff(p) / h + p[1:] / tau) ** 2
    ).mean()

o = minimize(
    loss,
    np.r_[np.full(61, 40.0), 3.0],
    method="L-BFGS-B",
    bounds=[(0, 200)] * 61 + [(0.2, 9)],
    options={"maxiter": 3000, "maxfun": 400000},
)
print("three points give the hidden number:", round(o.x[-1], 2), "(true 1.5)")
~~~
Three measurements are few. But you also know a law: at each moment a fixed share disappears. So the network is punished twice: when it misses the measurements, and when its curve breaks the law anywhere in between. Now three points are enough to find a hidden number: how quickly it disappears. It says 1.47, and 1.5 is true. That is an inverse question: one sees the outside and wants to know what must be inside, for example the stiffness of a vessel from the pressure. Two weights must be balanced. Too little law, and the curve swings between the points. Too much, and it ignores the measurements. The greatest danger is a wrong law. Then the result looks smooth and convincing and is wrong. For simple equations a classical solver is often quicker and more exact.
% A child who may guess, but water must never flow uphill.
! A wrong law, held to strictly. Then it is wrong in a very convincing way.
? What is an inverse question? || Not "what follows from this?" but "what must have been inside, for this to come out?".
@ What does the second punishment hold on to? | The equation | The colours | The number of layers | The date || Law of nature.
@ You have a wrong law and trust it strongly. What do you get? | A smooth, convincing, wrong result | An error message | The truth | Noise || Nothing in the picture warns you.
=== yx-clinpred | From a good model to real use | 3 | clinical deployment, decision curve, prospective
> Good in the drawer is not yet good at the bedside. Does somebody do something else because of it, and does it help the patient?
& flow: old data > other hospital > silently beside it > small trial > use > watch
~~~
def benefit(tp, fp, n, pt):
    return round(tp / n - fp / n * pt / (1 - pt), 3)

n, ill = 1000, 100
print(
    "at 10 percent: model",
    benefit(80, 200, n, 0.1),
    " treat all",
    benefit(100, 900, n, 0.1),
    " treat nobody 0",
)
~~~
Your model has a good score. Will it help anybody? Only if somebody does something else because of it. So one asks for the net benefit. Suppose one treats from 10 percent risk on. Of 1,000 people the model finds 80 ill ones and wrongly alarms 200: 0.058. Treating everybody gives 0, treating nobody as well. So the model is worth about 58 more rightly treated people in 1,000, with the harm of false alarms already taken off. Then the way into real life: test it in another hospital, let it run silently beside the work and compare, then a small trial, then use it and keep watching. Many models die at the second step, because the other hospital measures differently. It is better to find that out there than at the bedside.
% A new bridge: calculated, loaded with sand, then opened.
! A warning at which nobody knows what to do.
? What does "silently beside it" mean? || It calculates live, nobody sees it, one compares. Only then the next step.
@ Model is good, but nobody acts otherwise. Use for patients? | None | Large | Middle | Perfect || Only acting helps.
@ Why does it first run silently beside the work? | Mistakes show up without harming anybody | To save power | Because it is slow | It is a law everywhere || One compares its advice with what really happened.
=== yx-ethicsdata | Behind each row lies a person | 3 | ethics approval, consent, data use agreements
> Before the first look: may I? A committee, an agreement, a purpose. Then only as much as needed, and never look for people you know.
& flow: question > committee > agreement > safe place > only what is needed > delete
Row 4,711 is a person who went to the doctor in fear. Before you see it, a committee has asked: is the question important, is there an agreement, how few columns are enough? Then you work in a protected place and not on your laptop. Take what the question needs. For "does the stay get shorter?" you need no birthdays, the age is enough. Never look for people you know. If names turn up although they should not be there, look away and report it. At the end delete what may not stay, and write it down. To practise without permission there are public collections with rules, such as PhysioNet, and invented patients. Read the rules there too: often you may not pass the data on, not to a chat on the web either.
% Being a guest in somebody's bedroom.
! A copy on your laptop, "only for the weekend".
? How do I practise without permission? || Public collections with rules, such as PhysioNet, or invented patients.
@ You see the name of a neighbour in the data. What do you do? | Look away, and report that names are in it | Read on | Tell her | Copy it || It should not have been there.
@ May you paste rows from such a collection into a public chatbot? | No, unless the rules clearly allow it | Yes, there are no names | Yes, for homework | Yes, at night || That would be handing them on.
=== yx-reportguide | Reporting so that others can check it | 3 | TRIPOD, CONSORT, STROBE, reporting guidelines
> There are lists for it: who was in, who dropped out, how it was divided, what is missing, how unsure it is.
& grid: kind ; list | trial by lot ; CONSORT | watching only ; STROBE | prediction model ; TRIPOD+AI
~~~
flow = {"asked": 900, "agreed": 640, "with all values": 512, "until the end": 470}
k = list(flow)
print([f"{a} -> {b}: lost {flow[a] - flow[b]}" for a, b in zip(k, k[1:])])
~~~
900 people were asked, 640 agreed, 512 had all values, 470 stayed until the end. Many reports only name the 470. But who are the 430 that are missing? Perhaps the sickest ones, or those with a long way to the clinic. So one draws the way down with a number at each step. For each kind of study there is a list of what must be told: CONSORT for trials by lot, STROBE for watching only, TRIPOD+AI for prediction models. They are free and take ten minutes to read. Use them while planning, because what you did not write down in January nobody can add in December. Journals ask for them, and for a thesis they are the best table of contents you can get.
% A recipe with amounts, oven and time.
! Reading the list only when the paper is finished. Look at it before the first patient.
? What is missing most often? || How gaps were dealt with, and the model itself so that others can calculate.
@ You report a prediction model. Which list? | TRIPOD+AI | CONSORT | None | A shopping list || It was made for this.
@ 1,000 asked, 200 in the end. What do you want to know first? | How the 800 missing ones differ | The colour of the chart | The name of the program | Nothing || Perhaps only the healthy ones stayed.
=== yx-whichfirst | Where do I begin? Free data and a first project | 3 | public health datasets, starter project
> Take a small public collection, one question, a simple method, and write down honestly whom it is no good for.
& flow: choose data > read the rules > one question > simple method > person-wise test > limits
~~~
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score

X, y = load_breast_cancer(return_X_y=True)
print(
    X.shape,
    cross_val_score(
        make_pipeline(StandardScaler(), LogisticRegression()),
        X,
        y,
        cv=5,
        scoring="roc_auc",
    )
    .mean()
    .round(3),
)
~~~
Take the small collection of breast cells that comes with scikit-learn: 569 rows, 30 measurements. A simple model reaches 0.995 in five rounds. Wonderful, and now the honest part. The cells were measured in one clinic in the 1990s. Each row is a sample that somebody had already chosen. So your report does not say "detects cancer". It says "sorts these measurements into two groups, in this collection". That is not weaker, it is stronger, because experts notice it at once. A good first project has one question, a public source, a simple method, a split by person, and a paragraph "for whom it does not hold". Ten such pages with clean code impress more than a network with 99 percent and no word about limits.
% A small garden bed before the farm.
! Writing "detects cancer" under it. It sorts measurements of cells in one old collection from one clinic.
? Where do I find some? || PhysioNet for signals and intensive care, openFDA for medicines, GEO for genes, WHO for countries.
@ What makes a first project strong? | One clear question and honest limits | The largest network | Ten illnesses | A frightening title || Whoever reads it trusts you.
@ Which sentence belongs in your report? | "Tested only on one old collection from one clinic" | "Detects cancer" | "Better than doctors" | "Ready for use" || Whoever names the limits is believed.
=== yx-fhir | FHIR and HL7: how hospitals talk to each other | 3 | fhir, hl7, interoperability, health records
> FHIR cuts health data into small known pieces: Patient, Observation, Medication. Each has an address and is written as JSON.
& hub: Patient 7 > Observation: pulse 72, Medication: aspirin, Condition: asthma
~~~
import json

obs = json.loads(
    '{"resourceType": "Observation", "subject": "Patient/7", "code": "8867-4", "valueQuantity": {"value": 72, "unit": "beats/minute"}}'
)
print(obs["subject"], obs["valueQuantity"]["value"], obs["valueQuantity"]["unit"])
~~~
Two hospitals want to exchange a pulse. In FHIR it is a small piece called Observation: it belongs to Patient/7, has the code 8867-4 for "heart rate", the value 72 and a unit. All of it is JSON, so Python reads it with one line. Each piece has an address on the web, such as /Observation?patient=7, and one can ask for it like a web page. That solves the grammar but not the vocabulary. If one house writes the code for pulse and the other its own word "HR_rest", nobody understands anybody. So the longest part of such projects is a table that says which code means which. For practice there are open test servers with invented patients. Real ones need permission, and each access is written down.
% Plugs: since all agreed on one shape, every lamp fits every socket.
! “We have FHIR, so it fits.” Two hospitals may still use different codes for the same thing. Map them first.
? What is the older HL7 v2? || Short messages with bars between the parts. Very many hospitals still send them today.
@ What is an Observation in FHIR? | Something measured, with value and unit | A patient | A bill | A doctor || Pulse, blood pressure, a lab value.
@ Two hospitals both send FHIR, but the lab values do not fit together. What is mostly missing? | A table that maps their codes | A faster network | More memory | A new language || The form is the same, the words differ.
=== yx-dicom | DICOM: a picture that knows whom it shows | 3 | dicom, pacs, medical images, hounsfield
> One file holds the picture and hundreds of facts: patient, machine, thickness of the slice, size of a pixel.
& stack: picture: 512 x 512 | machine and settings | size of a pixel in mm | name and birthday
~~~
raw, slope, inter = [0, 1024, 2048], 1, -1024
for v in raw:
    hu = v * slope + inter
    print("stored", v, "->", hu, "HU", {-1024: "air", 0: "water", 1024: "bone"}[hu])
~~~
A scan is more than a picture. In the file also stand the patient, the machine, the thickness of each slice, and how many millimetres one pixel is wide. So 20 pixels at 0.7 mm are 14 mm. Without this number you could not measure anything. The stored numbers are also not yet the real ones. Take them times slope plus intercept: 1,024 becomes 0, which is water, 0 becomes -1,024, air. Each maker stores in his own way, and only after this step are two machines comparable. In Python pydicom reads the file. Careful when handing on: name and birthday stand inside, sometimes even written into the picture itself. Taking out the fields is not enough then. One has to look at the pictures.
% A photo with everything written on the back.
! Passing on files and forgetting the name in them. Sometimes it is even burnt into the picture.
? Why do numbers have to be converted? || Every machine stores differently. Slope and intercept turn them into the common scale.
@ A tumour is 20 pixels wide. What do you need for millimetres? | The pixel spacing from the file | The name | The colour | Nothing || 20 pixels times 0.7 mm is 14 mm.
@ Pixel spacing 0.5 mm, a spot is 30 pixels wide. How wide is it? | 15 mm | 30 mm | 60 mm | 0.5 mm || 30 times 0.5.
=== yx-hipaa | HIPAA and GDPR: what you may do with health data | 4 | hipaa, phi, de-identification, gdpr, privacy
> In the USA HIPAA names 18 things that must go: name, exact dates, address, phone and more. In Europe the GDPR protects health data specially.
& vs: Safe Harbor ; take out 18 kinds of facts | Expert ; a specialist shows that the risk is very small
~~~
import re

t = "Seen on 03/14/2025, call 713-555-0142, MRN 884213."
for p, n in [
    (r"\d{2}/\d{2}/\d{4}", "[DATE]"),
    (r"\d{3}-\d{3}-\d{4}", "[PHONE]"),
    (r"MRN \d+", "[ID]"),
]:
    t = re.sub(p, n, t)
print(t)
~~~
In the USA there are two ways to make health data free to share. The first is a list of 18 kinds of facts that must go: names, exact dates, phone numbers, addresses smaller than a state with few exceptions, faces and more. The year may stay. The second: an expert calculates and writes down that the risk of recognising somebody is very small. In the EU the bar is higher. Health data are specially protected, and as long as somebody could find the person again, the rules hold. The three patterns in the code catch a date, a phone number and an ID. They do not catch "the mayor of our town", so people read samples afterwards. This is an overview and not legal advice. Your clinic has somebody who decides it.
% Not only the name plate has to go, but everything by which the neighbours recognise the house.
! Copying a patient text into a free chat program. It has then left the hospital.
? Is a date so bad? || Yes. Birthday, post code and sex together point to one single person in most cases. One often moves all dates by the same random number of days.
@ Which is allowed after “Safe Harbor”? | The year of the treatment | The exact day | The phone number | The full post code || The year may stay, except for people over 89.
@ "The 97-year-old lighthouse keeper": name removed. Is it safe? | No, everybody knows who it is | Yes | Yes, in the USA | Only on paper || Rare facts are like a name.
`);
