/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.EXPLAIN = window.EXPLAIN || []).push(String.raw`
=== f-assign
i The cook makes a wonderful soup and leaves it in the kitchen. The guest sees nothing.
e A function only hands out what stands behind return. Without it the answer is None.
l A number goes in. | Twice as much. | Hand it out.
o print instead of return. You see the number, but nobody can calculate with it.

=== f-strnum
i What people type is text, even if it looks like a number.
e With texts + means: put them side by side. With int they become numbers.
l Two texts go in. | Make numbers and add them.
o int(a + b). This glues first and then makes 23 out of it.

=== f-eq
i On her 18th birthday she stands at the door, and the machine says no.
e Most mistakes sit exactly at the border. So always test the border itself.
l The age goes in. | 18 or more.
o Changing it to > 17. This works for whole years, but not for 17.5.

=== f-range
i A calendar without the 31st.
e The stop number of range is a wall: you walk up to it but never onto it.
l The number of days goes in. | Up to and including n.
o Beginning with 0 to get n numbers. Then there is a day 0.

=== f-default
i In the shop there is only one basket for all who bring none. It is never emptied.
e A list as a starting value belongs to the function and lives on between calls.
l Thing and basket go in. | No basket brought? | Here is a new one. | Put the thing in. | Give the basket back.
o if not basket. An empty basket that somebody brought would then be replaced as well.

=== f-remove
i You take a book from the shelf, the others slide over, and you go on one place. The one that slid over you never looked at.
e Never change a list while you walk through it. Write what may stay into a new one.
l The numbers go in. | Keep only what is not 0.
o Walking backwards. This works as well, but a new list is easier to read.

=== f-isnot
i In winter the display at the station says “no data” whenever it is exactly 0 degrees.
e “Nothing known” and “the value is zero” are two different things.
l The value goes in. | Really nothing there? | Say so. | Otherwise the number.
o if t == None. It mostly works, but “is None” is the clear question.

=== f-floatkey
i The till says: 0.30000000000000004 dollars are not 0.3 dollars.
e Ask “nearly equal?” with numbers with a point. How near is your decision.
l The tool. | Two prices go in. | Less than a tenth of a cent apart?
o Working with cents as whole numbers is even better. Then the question never comes up.

=== f-shadow
i You write on a note in the hall, but you are standing in the room and there is no note here.
e Every function has its own room with names. Give it the note inside.
l The prices go in. | A fresh note with 0. | One after the other | added. | The sum.
o Writing global s. Then it works once, and the second call goes on with the old sum.

=== f-elseloop
i You look for your key, open one drawer and say: it is not in the flat.
e “Yes” you may say at once. “No” only after you have looked everywhere.
l List and name go in. | One after the other. | Is it this one? | Yes, there. | Looked at all: no.
o Forgetting the last return. Then None comes instead of False.

=== f-sortret
i You ask somebody to tidy the shelf and hold out your hand. They tidied it, but there is nothing to hand you.
e Methods that change the thing itself mostly give back None in Python.
l The list goes in. | A new one in order.
o x.sort(); return x. The result is right, but the list of the caller is changed.

=== f-tupleone
i A box with one thing in it is still a box.
e Round brackets are also used for calculating. Only the comma says: this is a row.
l One thing goes in. | A row with one place.
o tuple(x). With a text this gives a row of letters.

=== f-strip
i You get a clean copy of the letter and throw it away. In your hand is still the dirty one.
e All tools for texts give back a new text. The old one never changes.
l The text goes in. | The clean copy goes out.
o replace(" ", ""). This also removes the spaces between words.

=== f-dictloop
i You saw at the branch on which you are sitting.
e Write down what may stay instead of deleting while you read.
l The pairs go in. | Keep those with a real value.
o if v instead of “is not None”. Then the 0 disappears as well.

=== f-latebind
i Every button shows on the same board. In the end 2 stands on the board, so every button says 2.
e The small function does not remember the number but the name. With i=i it gets a copy at the moment it is made.
l The number of buttons goes in. | Each with its own fixed number.
o Believing that lambda is broken. An ordinary def in a loop does the same.

=== f-recbase
i Everybody passes the question on, and nobody ever answers.
e A function that calls itself needs one case in which it answers at once.
l The list goes in. | The first plus the rest, or 0 for nothing.
o Raising the recursion limit. The question then only runs round for longer.

=== f-exceptall
i A smoke detector that switches everything off, including the fire alarm.
e Only catch what you expect and can handle. All others should be loud.
l Two values go in. | Try | to divide. | Only when it was a 0 | say None.
o except Exception. This is nearly as wide as no name at all.

=== f-closefile
i You read a book to the end and wonder why there is nothing to read any more.
e Keep what you have read. Or put the bookmark back with f.seek(0).
l The file goes in. | Read everything once. | Count both in what was kept.
o Opening the file twice. It works, but with a stream there is no second time.

=== f-gen2
i You drink the juice and then want to measure how much was in the glass.
e A generator flows past once. Whoever needs it twice has to collect it.
l The stream goes in. | Collect it. | Sum divided by number.
o len(gen). A generator does not know how long it is.

=== f-classattr
i Two sisters write into the same diary without knowing it.
e What stands directly in the class belongs to all. What is set on self belongs to one.
l A plan for diaries. | When a new one is made, | it gets its own empty list. | Write something: | append it, | show all.
o notes = () or a text. Then it works by accident, because these cannot be changed.

=== f-utf
i In capital letters the ß becomes SS. For the computer these are different signs.
e casefold is made for comparing: it brings all spellings to the same form.
l Two names go in. | Both in the common form, compared.
o Replacing ß by hand. There are more such letters in other languages.

=== f-pathjoin
i “dataa.csv”: file not found.
e Paths are not ordinary texts. The tool knows where a slash belongs.
l The tool for paths. | Folder and name go in. | Put together with exactly one slash.
o folder + "/" + name. With “data/” there are then two.

=== f-datefmt
i Until the 12th of each month nobody notices anything. On the 13th the program crashes.
e Such mistakes are mean, because they look right for twelve days. Test with a day above 12.
l The tool for dates. | The text goes in. | Day first, then month. | Month and day.
o Letting the program guess. It guesses differently for the 5th and the 25th.

=== f-sortedtext
i In the folder day10 stands before day2. For the alphabet that is right.
e Tell it what to compare: not the name but the number in it.
l The names go in. | Sorted by the number behind “day”.
o Naming files day09. That helps up to day99.

=== f-copydeep
i You copy the folder, but inside are the original sheets.
e An ordinary copy only copies the cover. deepcopy copies everything inside too.
l The tool. | The template goes in. | A copy down to the bottom. | Change only the copy. | Hand it out.
o dict(template). This is also only the cover.

=== f-chain
i For Python every day is suddenly a Sunday. Lovely, but wrong.
e “or” joins two complete questions. "sun" alone is not a question but always “yes”.
l The day goes in. | Is it one of the two?
o day == "sat" and day == "sun". No day is both.

=== f-intdiv
i Two photos did not get into the album.
e Rounding down forgets the rest. Whenever something has to have room, round up.
l Photos and room go in. | Filled up so that a rest makes a page.
o n // per + 1. With exactly 8 photos there is then an empty page.

=== f-minempty
i On the first day nobody has played yet, and the page with the ranking crashes.
e Always ask: what if it is empty? Then decide what the answer should be.
l The marks go in. | The largest, or None.
o default=0. Then it looks as if somebody had got zero points.

=== f-nan
i Two unknown numbers: are they the same? Nobody knows. So the answer is no.
e nan stands for “unknown”. It is equal to nothing, not even to itself.
l The tool. | The values go in. | Count those that are nan.
o v is float("nan"). This compares places in memory and is also always False.

=== f-pandasand
i You ask 1,000 people “yes or no?” and want one single answer.
e “and” is for one question, & answers row by row.
l The table goes in. | Both conditions, row by row.
o Leaving out the brackets. Then 1 & d["b"] is worked out first.

=== f-groupnan
i The sum of all cities is smaller than the number of customers. Where are the others?
e pandas quietly leaves out rows without a key. Give them a name, then they are counted.
l The table goes in. | Name the unknown ones, then count.
o Not noticing at all. Always compare the sum of the groups with the number of rows.

=== f-axis
i Three students, two tests, and out come two means. Something is wrong.
e The axis you name disappears. If columns should disappear, take 1.
l The table goes in. | The mean along each row.
o Testing with a square table. Then the number of results is right in both cases.

=== f-view
i You paint the window pane and wonder why the garden is red.
e Lists copy when you slice them, NumPy arrays do not. That is quick, but one has to know it.
l The array goes in. | A real copy of the first two. | Change the copy. | Hand it out.
o Testing with a list. There it works, and with an array it does not.

=== f-reshape
i Three people with one fact each, or one person with three facts? For the model a great difference.
e Rows are cases, columns are facts. So many rows, one column.
l The flat numbers go in. | As many rows as needed, one column.
o Trying both until the error disappears. With (1, 3) a model may learn one single case.

=== f-fittest
i All new customers are rich. If you scale them by themselves, they look quite ordinary.
e Mean and spread belong to what was learned. New data are measured with the old ruler.
l Tool for numbers. | Both parts go in. | The ruler comes only from the training. | Measure with this ruler. | Both parts.
o Scaling everything before splitting. Then the test has already whispered to the training.

=== f-argmaxlabel
i The model says “1”. Is that a cat or a dog? The user cannot know.
e The columns have the order of the list classes. Go there with the place and fetch the name.
l Tool for numbers. | Probabilities and names go in. | The name at the best place of each row.
o Guessing the order. In scikit-learn it stands in model.classes_, usually by alphabet.

=== f-sigmoid
i After three hours of training one weight becomes large, and everything stops.
e Both formulas are the same for a mathematician. For a computer one of them stays harmless on each side.
l The exponential function. | A number goes in. | Positive? | The usual form. | Otherwise the turned one, which stays small.
o Cutting x at -700. This works too, but it hides that the weights are running away.

=== f-logzero
i A model that says “100 percent” may be right, and the program still falls over.
e Pull 0 and 1 a tiny bit inwards. The mark hardly changes, the crash is gone.
l The logarithm. | Truth and probabilities go in. | None exactly 0 or 1. | The mean punishment.
o Leaving out these rows. Then the worst mistakes are missing from the mark.

=== f-ratesign
i Fog in the mountains. You feel with your foot where it goes up, and then walk exactly there.
e The slope says where it rises. Down is the opposite direction.
l Place, slope and step size go in. | One step against the slope.
o Making the rate negative. Two minus signs then confuse everybody who reads it.

=== f-zerograd
i You carry the shopping of all earlier days with you.
e Each step looks only at its own mistake. In PyTorch slopes add up on purpose, so you have to clear them yourself.
l Data and step size go in. | Begin at 0. | One after the other: | the slope for this one only. | One step. | Where we arrived.
o Forgetting zero_grad. The loss falls at first and then swings wildly. It is the most frequent mistake of all.

=== f-evalmode
i In practice you play blindfolded to become better. In the match you take the blindfold off.
e Training and use are two different states. In PyTorch: model.train() and model.eval().
l Values and state go in. | Not training? | Everything as it is. | Otherwise every second goes, the rest becomes louder.
o Forgetting model.eval(). The same photo then gets a different answer each time.

=== f-softaxis
i For each photo the shares of cat, dog and bird should be 100 percent together, not for each animal over all photos.
e Rows are cases. So add up along the row.
l Tool for numbers. | The marks go in. | Made positive. | Divided by the sum of the row.
o Not checking the sum. In a square table nobody notices the mistake.

=== f-stopword
i “The film is not good” becomes “film good”, and the model is happy about it.
e Ready-made lists of stop words often hold “not”. For moods this is a catastrophe.
l The text goes in. | All words except the really empty ones.
o Copying a list without reading it.

=== f-tokenlimit
i A long article, and behind it your question. The model only sees the article and tells you something nice.
e First keep room for what must not be missing. Only then fill up.
l Text, question and limit go in. | Room that is left for the text. | The shortened text and the whole question.
o Raising the limit. The next article is longer still.

=== f-retrywrong
i You ring three times. If nobody opens, you go home and do not break the door down.
e Decide what should happen after the last try, and write this below the loop.
l What to do and how often go in. | Try after try: | try | and hand it out. | Not reachable? | Next round. | It did not work.
o while True. If the server is down for good, your program knocks for ever.

=== f-secret
i Diaries of programs are read by many people, and they are stored for years.
e Black out secrets before you write, not afterwards.
l The event goes in. | A copy in which the secret is covered. | As text.
o event["password"] = "***". Then the login no longer works, because the real one is gone.

=== f-idem
i You press “pay”, nothing happens, you press again. You want to pay once.
e Every payment gets a number. A number that has been seen is not counted again.
l Known payments, number, amount go in. | Write it down only if the number is new. | The sum.
o Switching off the button. The second message may also come from the network.

=== f-percentpoint
i “Our rate rose by 2 percent.” From 4 to 6 it rose by 2 points, but by 50 percent.
e Points: subtract. Percent: subtract and divide by the beginning. Always say which one you mean.
l Old and new share go in. | The difference as a part of the old one.
o Dividing by the new value. Then 4 to 6 gives 33.

=== f-avgrate
i A tiny shop with 50 percent and a large one with 1 percent. Together 25 percent? No.
e Everybody should count the same, not every shop.
l The shops go in. | All sales divided by all visitors.
o Adding weights on top of the mean. It works, but adding up first is easier.

=== f-survivor
i After a week three lamps out of 100 are broken. “They live 3 days on average.” The other 97 are still shining.
e Whoever only looks at the finished ones forgets the long-lived. Better no number than a wrong one.
l The things go in. | Life of the broken ones. | Fewer than half? | Then say nothing. | Otherwise the mean.
o Counting the running ones with their present days. That is also too low.

=== f-seedloop
i You turn the hourglass back before every throw.
e The seed is the beginning of a long row of numbers. Go to the beginning once and then walk along it.
l The tool for chance. | How many throws? | Begin once. | Then throw n times.
o No seed at all. Then nobody can repeat your result.

=== f-joinmany
i After the join the turnover is twice as high. Nobody sold more.
e Every fitting pair gives a row. Two entries for a person make two rows out of one order.
l Orders and people go in. | Everybody once, then join.
o drop_duplicates on the result. Two real equal orders would then become one.

=== f-datestr
i For the alphabet the 9th comes after the 10th.
e Only dates written as 2026-01-09 sort correctly as text. All others you have to turn into dates.
l The tool for dates. | The texts go in. | The largest one, compared as a date.
o Sorting by the day only. Then 31 January beats 1 February.

=== f-inplace
i You get a clean table and leave it lying there.
e Nearly all pandas tools give back a new table. Give it a name.
l The table goes in. | Without gaps, and keep it. | In order, and keep it. | The column as a list.
o inplace=True. It works, but it changes the table of the caller, and one cannot chain it.

=== f-mutwhile
i You work out half of it in your head and do not write it down.
e In every while something must move towards the end. Look for this line first.
l A number goes in. | An empty list. | As long as it is above 1: | note it, | and really make it smaller. | All values.
o x =/ 2. The sign is the wrong way round, it must be /=.

=== f-booladd
i You ask “how many?” and get the answer “yes”.
e any answers “is there one?”. sum adds up, and a yes counts as 1.
l The ages go in. | Every yes is worth 1.
o len(...) around it. A stream of answers has no length.

=== f-returnloop
i The postman delivers the first letter and goes home.
e return means: finished, for good. So it belongs behind the loop, or use a list in one line.
l The words go in. | Each in capital letters, all in one list.
o yield instead of return. This also works, but then you get a stream and not a list.

=== f-gridcopy
i Three names on the door, but only one room behind it.
e * copies the address of the row and not the row. With for each round builds a new one.
l Height and width go in. | A fresh row each time.
o Testing only by looking. It looks right until somebody writes something into it.

=== f-pvalue
i Throw 20 coins five times each. One of them will show heads five times. Is it a magic coin?
e The more often you look, the more often chance waves at you. So divide the bar by the number of looks.
l The p-values go in. | Only those below the stricter bar.
o Reporting only the one that worked. The reader does not know that there were 19 others.
`);
