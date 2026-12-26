/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== ax-what | A sheet is a wall of small calculators | 4 | spreadsheet, excel, google sheets, cell, worksheet
> Every box can hold a text, a number or a formula. Change one number, and everything that depends on it changes by itself.
& grid: / A ; B ; C | 1 ; Coffee ; 3 | 2 ; Cake ; 4 | 3 ; Together ; =B1+B2
Think of a wall of small boxes. In B1 stands 3, in B2 stands 4, in B3 the instruction "add the two above". Now the coffee gets dearer and you write 5 into B1. B3 jumps from 7 to 9 without you touching it. That is the whole idea, and it is why sheets took over the world's offices. A box holds one of three things: a text, a number, or a formula that begins with =. If you add up in your head and type 7, it looks the same today and is wrong tomorrow. So nobody types a result that the sheet can work out. Click on a box and look at the line above the sheet: there you see what is really in it.
% A kitchen scale that weighs again as soon as you put something on it.
! Working out the result in your head and typing it in. Then nothing changes any more.
? Why do offices love sheets? || One sees data, calculation and result at the same time, and nobody has to install anything new.
@ B1 changes from 3 to 5. B3 holds =B1+B2 with B2 = 4. What does B3 show? | 9 | 7 | =B1+B2 | An error || The formula runs again by itself: 5 + 4.
@ In B3 you see 7. How do you find out whether it was typed or calculated? | Click on it and look at the line above | By the colour | Not at all | By its size || The formula bar shows the = if there is one.
=== ax-ref | A1, B2:B9 and other addresses | 3 | cell reference, range, column, row
> Letter for the column, number for the row. A colon means: from here to there.
& cells: A1 *B1* C1 A2 *B2* C2 | B1:B2 is the marked part
B2 is an address, like a house in a street: column B, row 2. B2:B9 are all houses from 2 to 9 in this street. B2:C4 is a block, two streets wide and three houses long, so six boxes. Inside a formula the address stands for whatever is in the box now. If you insert a row above, the sheet moves all addresses along by itself. Another page is written with an exclamation mark, Sheet2!B4, and with a space in the name you need quotes: 'My plan'!B4. The most common mistake is a circle: a sum in B10 over B1:B10 contains itself, and the sheet complains about a circular reference. End one row earlier. You need not type addresses. Click on the boxes while writing the formula.
% Seats in a cinema: row 7, seat C.
! Whole columns such as B:B in a formula that itself stands in column B. It then counts itself, and the sheet complains about a circle.
? What does Sheet2!B4 mean? || Cell B4 on the page with the name Sheet2.
@ How many cells are in B2:C4? | 6 | 4 | 3 | 9 || 2 columns times 3 rows.
@ How many boxes are in A1:C5? | 15 | 8 | 5 | 3 || 3 columns times 5 rows.
=== ax-formula | Your first formula: it all begins with = | 3 | formula, operators, order of operations, percent
> Without = it is text. With = the sheet calculates. Times and divided come before plus and minus, brackets come first of all.
& flow: =B2*C2 > look into B2 > look into C2 > multiply > show
~~~
qty, price = 3, 5
print(
    "=B2*C2 gives",
    qty * price,
    "  with 10 % off, =B2*C2*(1-10%) gives",
    qty * price * (1 - 0.10),
)
~~~
Each formula begins with =. Then the sheet reads it as you learned in school: brackets first, then powers, then times and divided, then plus and minus. So =2+3*4 is 14 and =(2+3)*4 is 20. For 3 cups at 5 dollars with 10 percent off: =B2*C2*(1-10%), which is 13.50. The bracket gives 90 percent of the price. If you write =B2*C2-10%, you subtract 0.1 dollars, and nobody notices at first sight. Percent is simply a number divided by a hundred, 10% is 0.1. When a result looks odd, split the formula into two boxes and look at each part. And keep numbers such as the discount in a box of their own, so that you can change it later without touching the formula.
% A recipe card: the card stays, what comes out depends on what lies on the table.
! Typing 3*5 without the equals sign and wondering why nothing happens.
? How do I raise a price by 19 percent? || =C2*(1+19%), or =C2*1.19. Both are the same.
@ What does =2+3*4 give? | 14 | 20 | 24 | 9 || Times comes first: 3 times 4 is 12, plus 2.
@ The price is 80 in C2, and 15 percent is added. Which formula? | =C2*(1+15%) | =C2+15% | =C2*15% | =C2/1.15 || 80 times 1.15 is 92.
=== ax-fill | Write it once, pull it down | 4 | fill down, relative reference, autofill
> Copy a formula one row down and its addresses walk along. =B2*C2 becomes =B3*C3. That is why one formula is enough for 10,000 rows.
& grid: row ; formula | 2 ; =B2*C2 | 3 ; =B3*C3 | 4 ; =B4*C4
In D2 stands =B2*C2. The sheet does not remember "B2 and C2" but "the two boxes to my left". So when you copy it one row down, it becomes =B3*C3, and in row 10,000 =B10000*C10000. You write one formula and pull it down. A double click on the small square at the corner fills down as far as the neighbouring column has values. If there is a gap in the neighbour, it stops there, so check the end with Ctrl and arrow. After pulling down, look at the first, one in the middle and the last. If somebody types a number over one of the formulas, that row is frozen, and nobody sees it. In a table made with Ctrl+T the filling happens by itself, and new rows get the formula too.
% “Take the two boxes to your left.” The sentence is true in every row.
! Typing each row by hand. The one with the mistake is the one nobody finds.
? How do I do it quickly? || Double click on the small square at the corner of the cell. It fills down as far as the neighbours go.
@ D2 holds =B2-C2. You copy it to D5. What stands there? | =B5-C5 | =B2-C2 | =E2-F2 | =B2-C5 || Three rows down, so every row number grows by 3.
@ E3 holds =C3+D3. You copy it to F3, one to the right. What stands there? | =D3+E3 | =C3+D3 | =C4+D4 | =E3+F3 || One column to the right, so each letter moves on by one.
=== ax-dollar | The $ sign: this one stays where it is | 3 | absolute reference, dollar sign, mixed reference, F4
> A $ nails a part of the address down. $F$1 stays F1 wherever you copy it. The key F4 puts the signs in.
& vs: B2 ; walks along, for the row | $F$1 ; stays, for the one tax rate
500 prices in B, one tax rate in F1. In D2 you write =B2*F1, and it is right. You pull it down, and D3 reads =B3*F2. F2 is empty, so 0. All rows below show 0. The addresses walked along, but the tax rate should have stayed. So write =B2*$F$1. The $ is a nail: before the letter it holds the column, before the number the row. The key F4 puts them in while you write. With only one nail you can build a multiplication table: =$A2*B$1. The left number may change its row but not its column, the upper one the other way round. Then one formula fills the whole square. If you do not like nails, give the box a name such as tax_rate and write =B2*tax_rate.
% Everybody at the table takes their own plate, but all use the same salt.
! A tax rate in F1 and no $: the first row is right, all others multiply by an empty cell and give 0.
? What does B$1 mean? || The column may walk, the row stays. Useful for a multiplication table.
@ You copy =B2*$F$1 from D2 to D3. What stands in D3? | =B3*$F$1 | =B3*$F$2 | =B2*$F$1 | =C2*$F$1 || B2 walks, $F$1 stays.
@ You want each amount as a share of the total in B20. Which formula goes into C2? | =B2/$B$20 | =B2/B20 | =$B$2/B20 | =B20/B2 || The total must stay where it is when you pull down.
=== ax-sum | SUM, AVERAGE, MIN, MAX, COUNT | 3 | aggregate functions, sum, average, count, counta
> Name, bracket, range, bracket. Five functions answer half of all questions.
& bars: SUM 100 | MAX 40 | AVERAGE 25 | MIN 10 | COUNT 4
~~~
v = [10, 20, 30, 40]
print(
    "SUM",
    sum(v),
    " AVERAGE",
    sum(v) / len(v),
    " MIN",
    min(v),
    " MAX",
    max(v),
    " COUNT",
    len(v),
)
~~~
SUM adds, AVERAGE divides by the number, MIN and MAX find the ends, COUNT counts. You write the name, then the range in brackets: =SUM(D2:D40). The important detail is the empty box. 10, 20, empty, 30: AVERAGE gives 20, because it skips the empty one. If a 0 stands there, it gives 15. So ask what the empty box means: "nothing sold" is a 0, "nobody asked" stays empty. COUNT counts only numbers. If you have 40 rows and COUNT says 38, then two "numbers" are really texts, perhaps with a space or a letter O. That is a quick test before every calculation. COUNTA counts everything that is not empty, also names. The key Alt and = writes the sum under a column for you.
% The bottom line of a receipt: everything together, how many things, the dearest one.
! An empty cell and a 0 are not the same. AVERAGE skips the empty one but counts the 0.
? What is the difference between COUNT and COUNTA? || COUNT counts numbers only. COUNTA counts everything that is not empty, names as well.
@ 10, 20, an empty cell, 30. What does AVERAGE give? | 20 | 15 | 30 | An error || The empty cell is skipped: 60 divided by 3.
@ 50 rows are filled, COUNT gives 47. What is wrong? | Three of them are text | Three are too large | SUM is broken | Nothing || COUNT only sees real numbers.
=== ax-if | IF: the sheet decides | 3 | if function, condition, logical test
> Three parts: question, answer if yes, answer if no. =IF(D2>=50, "large", "small").
& tree: D2 >= 50 ? > large ; D2 >= 50 ? > small
~~~
for d in (80, 50, 12): print(d, "->", "large" if d >= 50 else "small")
~~~
IF has three parts: a question, the answer for yes, the answer for no. =IF(D2>=50, "large", "small"). With 80 you read large, with 12 small. Exactly 50 is large too, because of the equals sign in >=. Many mistakes sit just there, so test the border. Words need quotation marks, numbers and boxes do not. The answers may be formulas: =IF(E2="yes", D2*0.9, D2) takes off 10 percent for members only. If you leave out the third part, the sheet shows FALSE, which confuses readers. For "nothing" write "". You can put one IF into another, but from the third one on nobody can read it any more. Then take IFS or, better, a small table in which one looks things up.
% A fork in the road with a signpost.
! Text without quotation marks. =IF(D2>50, large, small) looks for something that is called large and says #NAME?.
? May the answer be a calculation? || Yes. =IF(E2="yes", D2*0.9, D2) gives a discount only to members.
@ What does =IF(7>10, "A", "B") give? | B | A | 7 | TRUE || 7 is not greater than 10, so the last part counts.
@ =IF(D2>50, "large", "small") and D2 is exactly 50. What do you read? | small | large | FALSE | 50 || 50 is not greater than 50.
=== ax-countif | COUNTIF and SUMIF: only the ones that fit | 3 | countif, sumif, averageif, criteria
> COUNTIF asks: how many are like this? SUMIF asks: how much do they make together?
& grid: City ; Total | Austin ; 20 | Dallas ; 30 | Austin ; 50 | =SUMIF(A:A,"Austin",B:B) ; 70
~~~
import pandas as pd

d = pd.DataFrame({"city": ["Austin", "Dallas", "Austin"], "total": [20, 30, 50]})
print(
    "COUNTIF", (d.city == "Austin").sum(), " SUMIF", d.total[d.city == "Austin"].sum()
)
~~~
Your list has cities and amounts. "How many orders from Austin?" is COUNTIF: =COUNTIF(A2:A99, "Austin") gives 2. "How much money from Austin?" is SUMIF: =SUMIF(A2:A99, "Austin", B2:B99) gives 70. First where to look, then what for, then what to add. Better than typing the word is a box: =SUMIF(A:A, E2, B:B) with Austin in E2. Then you pull the formula down, and each city below gets its sum. Comparisons go into quotation marks: ">50", and with a box ">"&F1. Upper and lower case do not matter, but a space at the end does: "Austin " is another city for the sheet. The sum over all cities must equal the plain sum. If something is missing, there are names you did not think of.
% Sorting coins: only the quarters, please. How many, and how much?
! Forgetting the quotation marks around a comparison. It must read COUNTIF(B2:B9, ">50").
? Can I look for a part of a word? || Yes, with a star: "Aus*" fits everything that begins with Aus.
@ Which one adds up column B where column A says Austin? | =SUMIF(A2:A9,"Austin",B2:B9) | =SUMIF(B2:B9,"Austin",A2:A9) | =COUNTIF(A2:A9,"Austin") | =SUM(A2:B9) || First where to look, then what for, then what to add.
@ How do you count the orders above the limit in F1? | =COUNTIF(B:B, ">"&F1) | =COUNTIF(B:B, ">F1") | =SUM(B:B>F1) | =COUNT(F1) || Inside the quotation marks F1 would only be two letters and not a box.
=== ax-sumifs | SUMIFS: two conditions and more | 4 | sumifs, countifs, multiple criteria
> The order changes: here the numbers to add come first. Then pairs follow: where to look, what for.
& flow: numbers to add > column 1, condition 1 > column 2, condition 2 > sum of the rows where all are true
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "city": ["Austin", "Austin", "Dallas"],
        "item": ["Cup", "Lamp", "Cup"],
        "eur": [10, 60, 12],
    }
)
print(d.eur[(d.city == "Austin") & (d.item == "Cup")].sum())
~~~
"How much did we sell in cups in Austin?" Two conditions, so SUMIFS: =SUMIFS(C2:C99, A2:A99, "Austin", B2:B99, "Cup") gives 10. The order is different from SUMIF: here what is added comes first, then pairs of "where to look, what for". All conditions must be true at the same time. For "Austin or Dallas" add two SUMIFS together. A month is two conditions on the date: from the first on, and before the first of the next: ">="&F1 and "<"&EDATE(F1,1). With "up to the 31st" you lose times on the last day and get confused in February. All ranges must be equally long, otherwise #VALUE! appears. With cities on the left and products on top, one formula with $ in the right places fills the whole report.
% A job advert: experience AND driving licence. Whoever has only one is out.
! Ranges of different length. B2:B99 with A2:A100 gives #VALUE!.
? How do I add up a month? || Two conditions on the date: ">="&F1 and "<"&EDATE(F1,1), with the first of the month in F1.
@ What comes first in SUMIFS? | The numbers to add | The first condition | The first column to search | The word AND || In SUMIF they come last, in SUMIFS first. Everybody mixes this up once.
@ You want cups in Austin or Dallas. What do you do? | Add two SUMIFS | One SUMIFS with both cities | COUNTIF | It is not possible || Two conditions on the same column would both have to be true at once.
=== ax-ifs | AND, OR and IFS: several questions at once | 3 | and, or, ifs, nested if
> AND wants all to be true. OR is happy with one. IFS goes through a list and takes the first that fits.
& flow: >= 90 ? A > >= 80 ? B > >= 70 ? C > else D
~~~
for p in (95, 84, 71, 40):
    print(p, "A" if p >= 90 else "B" if p >= 80 else "C" if p >= 70 else "D")
~~~
Marks: from 90 an A, from 80 a B, from 70 a C, else D. IFS goes through the questions from left to right and stops at the first that fits: =IFS(A2>=90,"A", A2>=80,"B", A2>=70,"C", TRUE,"D"). With 84 the first is not true, the second is, so B. If you begin with >=70, 95 points become a C, because the first question already fits. So the strictest one comes first. The last pair with TRUE catches everything else. AND wants all parts to be true, OR is happy with one: =IF(AND(B2>=18, C2="yes"), "may", "may not"). For long lists a small table is better, with 0 D, 70 C, 80 B, 90 A, and a lookup that takes the next smaller value. Then nobody has to touch the formula when the limits change.
% Security at the airport: ticket AND passport. At the lounge: gold card OR first class.
! The wrong order. If “>= 70” stands first, somebody with 95 gets a C.
? What is the “else” in IFS? || A last pair whose question is simply TRUE: IFS(..., TRUE, "D").
@ =IF(AND(5>3, 2>4), "yes", "no") gives? | no | yes | TRUE | An error || The second part is not true, and AND wants both.
@ Which question comes first with limits 100, 500 and 1,000? | >= 1000 | >= 100 | It does not matter | >= 500 || The strictest first, otherwise the loosest one catches all.
=== ax-xlookup | XLOOKUP: fetch it from another table | 3 | xlookup, lookup, join, match
> What are you looking for? In which column? Which column do you want back? Three answers, and the two tables are connected.
& flow: “Lamp” > find it in the product column > go to the same row in the price column > 30
~~~
import pandas as pd

orders = pd.DataFrame({"item": ["Lamp", "Cup", "Pen"]})
prices = pd.DataFrame({"item": ["Cup", "Lamp"], "price": [6, 30]})
print(orders.merge(prices, on="item", how="left"))
~~~
On one page are the orders, on the other the prices. For the lamp in A2 you want the price. =XLOOKUP(A2, E:E, F:F) reads: look for A2, in column E, bring back from F. It finds Lamp, goes to the same row, and brings 30. For the pen there is no price, so #N/A. A fourth part says what should stand there instead: "not in the list". Do not write 0, because then a missing price looks like a gift. If a name is there and still not found, it is nearly always a space at the end or a number stored as text. TRIM helps with the first. If a name occurs twice in the list, you only get the first one, so check the list for duplicates. In pandas it is «merge», in SQL a LEFT JOIN.
% A phone book: the finger goes down the names, then across to the number.
! Names that only look equal: “Lamp” and “Lamp ” with a space at the end. The sheet says #N/A.
? What if nothing is found? || Give a fourth part: XLOOKUP(A2, E:E, F:F, "not in the list").
@ Which part of XLOOKUP(A2, E:E, F:F) holds the answers? | F:F | E:E | A2 | All three || Search in E, bring back from F.
@ The price list has Lamp twice, with 30 and with 35. What does XLOOKUP bring? | The first one, without a warning | Both | The mean | An error || That is why one checks the list for duplicates.
=== ax-vlookup | VLOOKUP, the old one everybody still asks for | 4 | vlookup, exact match, column index
> It only looks in the first column and counts columns with a number. The last word FALSE means: exactly this, please.
& vs: VLOOKUP ; first column only, breaks when a column is added | XLOOKUP ; any column, both directions, exact by default
VLOOKUP is the old way, and half of all old files are full of it. =VLOOKUP(A2, E:G, 3, FALSE): look for A2 in the first column of E:G and bring the third column of it, so G. Two weak points. It counts the columns. If somebody inserts one in between, the 3 suddenly means something else, and wrong prices appear without any error. And it only looks to the right, never to the left. The last word matters most. FALSE means exactly this one. If you leave it out, the sheet looks for something close and assumes a sorted list, and you get the price of another product. So read old formulas with these two questions: does it end with FALSE, or 0? Does the column number still fit? In new files take XLOOKUP.
% An old lift: it works, but it only goes up.
! Leaving out FALSE. The sheet then looks for something “about like it” and gives a wrong price without a warning.
? Why learn it at all? || Old files are full of it, and so are interview tests.
@ What does the 3 mean in VLOOKUP(A2, E:G, 3, FALSE)? | Bring back the third column of E:G | Look in row 3 | Find three results | Search column 3 of the sheet || Counted from E: E is 1, F is 2, G is 3.
@ A new column is put into the middle of E:G. What happens to the 3? | It now brings another column | It adapts | An error appears | Nothing || The number is fixed and does not know about the new column.
=== ax-indexmatch | INDEX and MATCH: the pair that always works | 4 | index, match, two-way lookup
> MATCH tells you in which place something stands. INDEX goes to this place. Together they find in all directions, in every version of Excel.
& flow: MATCH("Lamp", E2:E9, 0) > place 3 > INDEX(F2:F9, 3) > 30
~~~
names, prices = ["Cup", "Pen", "Lamp"], [6, 2, 30]
place = names.index("Lamp") + 1
print("MATCH ->", place, "  INDEX ->", prices[place - 1])
~~~
Two small steps. MATCH says in which place something stands: Lamp is the third in the list. INDEX brings the third from another list: 30. Together: =INDEX(F2:F9, MATCH(A2, E2:E9, 0)). The 0 means exactly equal, do not forget it. Why this way, if there is XLOOKUP? It works in every version, also in that of the customer from 2010, and it can look to the left. If a column is inserted, nothing breaks, because no number is counted. With two MATCHes you find a crossing: one looks for the city in the first column, one for the month in the first row, and INDEX brings the box where they meet. Both ranges must begin in the same row. If one begins at 2 and the other at 1, all results are shifted by one.
% “Seat 14, please.” One person finds the number, the other brings you there.
! Forgetting the 0 at the end of MATCH. It stands for “exactly equal”.
? What is a two-way lookup? || Two MATCHes: one finds the row, one finds the column. INDEX brings the cell where they cross.
@ What does MATCH give back? | A place, as a number | The value itself | TRUE or FALSE | The address, such as F4 || Only the position in the list. INDEX makes a value of it.
@ MATCH ranges over E2:E9, INDEX over F1:F9. What is the result? | Each value comes from one row too high | All is right | An error | Only the first is wrong || Place 1 is row 2 in one and row 1 in the other.
=== ax-errors | #N/A, #DIV/0!, #REF!: what the sheet is trying to say | 4 | excel errors, iferror, ifna
> Each one names its trouble. Read it before you hide it.
& grid: Message ; Means | #N/A ; not found | #DIV/0! ; divided by nothing | #REF! ; the cell was deleted | #NAME? ; I do not know this word | #VALUE! ; a text where a number should be | ##### ; the column is too narrow
Each message is a sentence. #N/A: I looked and did not find it. #DIV/0!: you divide by zero or by an empty box. #REF!: the box I need was deleted. #NAME?: I do not know this word, mostly a typing mistake or missing quotation marks. #VALUE!: I should calculate with a text. #SPILL!: something is in my way. So first read, then repair. Many people wrap everything in =IFERROR(..., 0), and all messages are gone, the true mistakes too. Then a missing price counts as 0, and the total is too small for months. IFNA only catches "not found" and leaves the rest visible. And write something honest for it, "price missing", so that somebody can act. With #REF! press Ctrl+Z at once, because then the deleted column comes back.
% Lamps in a car. One can also stick tape over them.
! IFERROR around everything. Then real mistakes look like zeros, and nobody notices for months.
? When is IFERROR all right? || When you know exactly which error comes and why. IFNA is better, because it only catches “not found”.
@ A cell shows #REF!. What happened most likely? | Somebody deleted a column the formula needs | The number is too large | The name was not found | The file is damaged || The address points to nothing now.
@ =SUMM(A1:A5) shows #NAME?. What is the reason? | SUMM is misspelled | A1 is empty | The column is deleted | Division by zero || The sheet does not know this word.
=== ax-text | Cleaning text: TRIM, PROPER, SUBSTITUTE | 3 | trim, proper, upper, lower, substitute, clean data
> TRIM throws away spaces too many. PROPER makes Ana Lopez out of aNA lOPEZ. SUBSTITUTE swaps one piece for another.
& flow: “  aNA   lOPEZ ” > TRIM > PROPER > “Ana Lopez”
~~~
s = "  aNA   lOPEZ "
print(repr(" ".join(s.split()).title()))
~~~
Lists from people contain "  aNA   lOPEZ ". TRIM takes away the spaces at the ends and leaves one between words. PROPER writes the first letters large. Together: =PROPER(TRIM(A2)) gives Ana Lopez. PROPER does not know names such as McDonald or van Gogh, so look them over. SUBSTITUTE swaps a piece: =SUBSTITUTE(B2, ",", ".") turns a comma into a point. Texts from web pages often hold another kind of space, number 160, which TRIM does not see. =SUBSTITUTE(A2, CHAR(160), " ") cures it. How do you notice it? =LEN(A2) counts the signs. If "Lamp" has 5, one of them is invisible. Always clean in a new column beside the old one. When you are done and have checked, copy it and paste it as values.
% Washing vegetables before cooking.
! Overwriting the original. Clean in a new column and keep the old one until you have compared them.
? What about spaces that TRIM does not catch? || From websites come special ones. SUBSTITUTE(A2, CHAR(160), " ") turns them into normal ones.
@ “Lamp ” is not found in a list that contains “Lamp”. What helps first? | TRIM | PROPER | SUM | ROUND || A space at the end is the most frequent reason.
@ LEN("Lamp") in A2 gives 5, and TRIM does not help. What is in it? | A special space, CHAR(160) | A hidden number | A formula | A picture || It often comes along when copying from web pages.
=== ax-split | Take a text apart, put it together | 3 | left, right, mid, find, textsplit, textjoin, flash fill
> LEFT, RIGHT and MID cut out letters. FIND tells where something stands. TEXTJOIN glues with something in between.
& flow: ana@site.org > FIND("@") = 4 > LEFT(A2, 3) = ana > MID(A2, 5, 99) = site.org
~~~
m = "ana@site.org"
k = m.index("@")
print(m[:k], m[k + 1 :], ", ".join(["Ana", "Ravi", "Mei"]))
~~~
You want the part before the @ from ana@site.org. FIND("@", A2) says it stands at place 4. So take one letter fewer from the left: =LEFT(A2, FIND("@", A2)-1) gives ana. With Ravi the @ stands at 5, and it fits as well. If you simply took three letters, Ravi would become Rav. For the part after it: =MID(A2, FIND("@", A2)+1, 99), begin one further and take up to 99. The other way round TEXTJOIN(", ", TRUE, A2:A9) glues a column into one line, and TRUE skips empty boxes. Newer versions have TEXTBEFORE, TEXTAFTER and TEXTSPLIT, which save you the counting. Flash Fill, Ctrl and E, guesses from two examples. It is quick, but it writes fixed texts, so nothing changes later when the source changes.
% Scissors and glue.
! Cutting at a fixed place. LEFT(A2, 3) fits Ana and turns Ravi into Rav.
? Is there something quicker? || Flash Fill, Ctrl and E: type two examples, and Excel guesses the rest. Check it. And newer versions have TEXTBEFORE, TEXTAFTER and TEXTSPLIT.
@ How do you get the part before the @? | =LEFT(A2, FIND("@",A2)-1) | =LEFT(A2, 5) | =RIGHT(A2, "@") | =MID("@", A2) || Find the place, and take one letter fewer.
@ "US-2041" in A2. How do you get the number behind the dash, however long it is? | =MID(A2, FIND("-",A2)+1, 99) | =RIGHT(A2, 4) | =LEFT(A2, 2) | =LEN(A2) || RIGHT 4 only fits as long as there are exactly four digits.
=== ax-dates | A date is a number in a costume | 3 | dates, serial number, datedif, networkdays, eomonth
> Excel counts days since 1900. 1 January 2026 is really the number 46023. That is why you can take one date from another.
& vs: What you see ; 1 Jan 2026 | What is stored ; 46023
~~~
from datetime import date

print(
    (date(2026, 1, 1) - date(1899, 12, 30)).days,
    " days until 15 March:",
    (date(2026, 3, 15) - date(2026, 1, 1)).days,
)
~~~
Behind each date is a number: the days since the beginning of 1900. 1 January 2026 is 46023. That is why =B2-A2 gives the days in between, and =A2+30 a date a month later or so. EDATE(A2, 1) is exactly a month later, EOMONTH(A2, 0) the last day of the month, NETWORKDAYS(A2, B2) counts working days. If the result of a subtraction looks like a date in 1900, only the format is wrong: set it to number. The worst trap is a date that is a text. It sticks to the left edge, sorts by letters, and =ISNUMBER(A2) says FALSE. It mostly comes from files from another country: 13/04/2026 cannot be read by an American Excel and stays text, while 03/04 is silently taken for March. So ask for 2026-04-03.
% A house number with a name plate on top of it.
! Dates that are really text. They stand at the left edge of the cell, do not sort properly and cannot be calculated with. DATEVALUE helps.
? Is 03/04/2026 March or April? || That depends on the country. Write 2026-04-03, then nobody has to guess.
@ A2 is 1 March, B2 is 11 March. What does =B2-A2 give? | 10 | 11 | A date | An error || Two numbers, one difference.
@ How do you test whether a date is really a date? | =ISNUMBER(A2) | By its colour | =LEN(A2) | =SUM(A2) || A real date is a number, a text is not.
=== ax-format | What you see is not always what is there | 3 | number format, rounding, percent format, decimals
> A format changes only the look. 0.256 can be shown as 26%, and the sheet still calculates with 0.256.
& vs: Stored ; 0.256 | Shown ; 26%
~~~
a = [1.4, 1.4]
print([f"{x:.0f}" for x in a], "together", f"{sum(a):.0f}", " shown as 1 + 1 = 3")
~~~
The box holds 0.256, you see 26%. The format is only a costume, and the sheet goes on calculating with 0.256. Mostly this is what you want. It becomes awkward with sums: 1.4 and 1.4 are shown as 1 and 1, and below stands 3, because 2.8 is rounded. A reader thinks that you cannot add. Either show one more digit, or write "differences come from rounding", or really round with ROUND. For invoices one rounds each line, because nobody can pay a third of a cent. Dates are costumes too: behind 1 January 2026 stands 46023. If a box shows only ####, nothing is broken, the column is just too narrow. And if a number sticks to the left edge, it is probably a text.
% Sunglasses. The world stays as bright as it was.
! 1 + 1 = 3 in a report, because both were 1.4. Say “differences come from rounding”, or really round with ROUND.
? When do I use ROUND? || When the rounded number counts, for instance for money on an invoice.
@ A cell shows 5, but it holds 4.7. What does =A1*2 give? | 9.4 | 10 | 5 | 9 || It calculates with what is stored.
@ A box shows ####. What do you do? | Make the column wider | Delete the formula | Restart Excel | Type it anew || The number has no room to be shown.
=== ax-sortfilter | Sort and filter without breaking anything | 4 | sort, filter, autofilter
> Filtering hides rows, sorting moves them. Both are harmless if every row stays whole.
& vs: Filter ; hides, nothing is lost | Sort ; moves whole rows
Filtering hides rows and loses nothing. Sorting moves rows. Both are safe as long as each row stays whole. The accident happens when somebody marks only column B and sorts it. Now 500 amounts stand beside the wrong names, and everything looks tidy. Excel asks whether to "expand the selection", and the right answer is yes. Undo with Ctrl+Z at once if in doubt. If the list is a real table (Ctrl+T), this cannot happen. A second surprise: you filter for Austin and SUM still adds all cities, because it does not care what is hidden. =SUBTOTAL(109, B2:B500) adds only what you see. And before you hand over a file, take all filters off, or the reader thinks that there are only three rows.
% A pack of cards: you may shuffle the cards, but not tear them apart.
! Marking one single column and sorting it. Now the names stand beside the wrong amounts, and one cannot see it.
? How do I protect myself? || Turn the range into a table with Ctrl and T. Then rows always stay together.
@ You filter and then use SUM. What is added up? | All rows, the hidden ones too | Only what you see | Nothing | Only the first row || SUM does not care. SUBTOTAL(109, ...) adds only what is visible.
@ You filter for one city and want the sum of the visible rows. What do you take? | SUBTOTAL(109, ...) | SUM | COUNT | MAX || SUM would add the hidden ones too.
=== ax-table | Ctrl+T: from a heap of cells to a real table | 3 | excel table, structured references, listobject
> A table knows its name, its headings and where it ends. New rows belong to it at once, formulas fill themselves.
& vs: =SUM(D2:D500) ; row 501 is forgotten | =SUM(Orders[Total]) ; everything, always
Click into your list and press Ctrl+T. Now it has a name, say Orders, and headings that stay visible. =SUM(Orders[Total]) always adds the whole column. With =SUM(D2:D500) row 501 is forgotten, and nobody notices, because the sum still looks fine. A formula in one row is filled into all rows by itself, and it reads almost like a sentence: =[@Qty]*[@Price]. New rows pasted below belong to it at once, and pivot tables and charts built on it grow along after a refresh. The condition is a clean list: one heading row, one row per thing, no gaps, no sum in the middle, no merged boxes. This is exactly the form that SQL and pandas want as well. So whoever makes tables here has already learned half of what databases ask for.
% A folder with a label instead of loose sheets of paper.
! Empty rows, two headings and a sum in the middle of the data. Then no tool finds its way: one heading, one row for each thing, no gaps.
? What does [@Price] mean? || The price in this row. =[@Qty]*[@Price] reads almost like a sentence.
@ Why is Orders[Total] better than D2:D500? | It grows with the data | It is quicker to type | It rounds | It hides mistakes || New rows are in it by themselves.
@ What must not be in the middle of such a list? | A row with a subtotal | A date | A text | A formula per row || It would be counted as one more order.
=== ax-pivot | The pivot table: from 10,000 rows to one answer | 3 | pivot table, summarise, group, rows, values
> Drag a word into Rows, a number into Values. The sheet makes one line per group. No formula at all.
& flow: 10,000 orders > Rows: City > Values: sum of Total > 5 lines
~~~
import pandas as pd

d = pd.DataFrame(
    {
        "city": ["Austin", "Dallas", "Austin", "Dallas"],
        "month": ["Jan", "Jan", "Feb", "Feb"],
        "eur": [20, 30, 50, 10],
    }
)
print(
    d.pivot_table(
        index="city", columns="month", values="eur", aggfunc="sum", margins=True
    )
)
~~~
You have 10,000 orders and want one line per city. Without a formula: click into the list, Insert, PivotTable. Then drag "city" into Rows and "total" into Values. Done, in ten seconds. Drag "month" into Columns, and you have a table with cities down and months across: Austin 20 in January and 50 in February, 70 together. The four fields are four questions. What on the left, what on top, what is worked out, what is looked at at all. A double click on a number shows the rows behind it, and that is the best way to check. Two traps: it does not renew itself, so press Refresh after changes. And if it says "Count" where you want a sum, there is probably a text or a gap in the column.
% Sorting the washing into heaps and counting each heap.
! Forgetting to refresh. A pivot table shows yesterday until you press Refresh.
? What are the four fields? || Rows: what stands on the left. Columns: what stands on top. Values: what is worked out. Filters: what is looked at at all.
@ You want the turnover per city. Where does City go? | Rows | Values | Nowhere | Into the heading || One line for each city. The money goes into Values.
@ Somebody added 200 rows, and the pivot shows the old numbers. What do you do? | Refresh, and check that the source range covers them | Build it anew | Nothing | Restart || With a real table as source the range grows by itself.
=== ax-pivot2 | Pivot tables that answer the next question | 4 | percent of total, group dates, slicer, calculated field
> Show values as a share of the column. Group days into months. Add a slicer so that others can click.
& stack: slicer: Which year? | grouped dates: months | values as % of column
Your pivot shows Austin 70 and Dallas 40. "What share is that?" Right click, Show Values As, % of Column Total: 64 and 36. "And per month?" Drag the date into Rows and group it, then months stand there instead of 300 days. "And only for 2026?" Add a slicer, a small panel with buttons that everybody can click. A trap that costs many people their point: the mean of means. Shop A sold 1,000 things at 10 on average, shop B 10 things at 100. The mean of both means is 55. Truly it is 10.9. So never put a column into a pivot that is already a mean. Take the raw rows, or sum the money and the pieces separately and divide at the end.
% The same cake, once in grams and once in slices.
! Average of averages. The pivot of a column that already holds averages weighs small shops like big ones.
? It says Count instead of Sum. Why? || There is a text or an empty cell in the column. Clean it and the sum comes back.
@ How do you see which share each city has? | Show Values As, % of Column Total | Sort by name | Add a filter | Double click on the city || The amount stays the same, only the view changes.
@ Class 1 has 30 pupils with a mean of 2, class 2 has 10 with a mean of 4. Mean of all? | 2.5 | 3 | 6 | 2 || (60 + 40) divided by 40.
=== ax-dynamic | FILTER, SORT, UNIQUE: one formula, many cells | 3 | dynamic arrays, spill, filter function, unique
> The result flows over into the cells below. Change the data and the list becomes longer or shorter by itself.
& flow: =SORT(UNIQUE(C2:C9)) > Austin > Dallas > Houston
~~~
c = ["Dallas", "Austin", "Dallas", "Houston"]
print(sorted(set(c)), [x for x in c if x != "Dallas"])
~~~
=UNIQUE(C2:C99) writes each city once, one below the other, and the list grows by itself when a new city turns up. SORT around it puts it in order. FILTER(A2:D99, D2:D99>50) shows all large orders with all columns. You write one formula in one box, and the result flows into the boxes below. If something stands there, you read #SPILL!. Clear the boxes. You refer to the whole result with a #: =COUNTA(E2#) says how many cities there are. Two conditions in FILTER are multiplied: (A2:A99="Austin")*(D2:D99>50), because true times true is 1. If nothing fits, an error comes, so give a third part: "nothing found". With three such formulas you can build a small report that needs no refresh, unlike a pivot table. You need Excel 2021 or 365, or Google Sheets.
% A tap instead of a glass: as much comes as there is.
! Something stands in the way below. Then you read #SPILL!. Clear the cells and it flows.
? What does E2# mean? || Everything that has flowed out of E2, however long it is.
@ What does =UNIQUE(A2:A5) give for Cup, Pen, Cup, Cup? | Cup and Pen | Cup | Pen | 4 || Each one once.
@ =FILTER(...) shows #SPILL!. What do you do? | Clear the boxes below it | Refresh | Add quotation marks | Widen the column || The result needs free room to flow into.
=== ax-let | LET and LAMBDA: names inside a formula | 4 | let, lambda, custom functions, readable formulas
> LET gives a middle result a name, so you do not calculate it twice. LAMBDA turns a formula into your own function.
& flow: =LET(net, B2*C2, tax, net*19%, net+tax) > net 100 > tax 19 > 119
~~~
def gross(qty, price):
    net = qty * price
    tax = net * 0.19
    return net + tax
print(gross(4, 25))
~~~
A long formula calculates the same thing three times, and nobody can read it. LET gives parts a name: =LET(net, B2*C2, tax, net*19%, net+tax). Read it aloud: let net be B2 times C2, tax 19 percent of it, and show net plus tax. With 4 and 25: 100, 19, 119. It always goes in pairs, name and value, and the last part is the answer. As net is worked out only once, large sheets also get quicker. LAMBDA goes one step further: you build your own function. In the Name Manager you save =LAMBDA(qty, price, qty*price*1.19) as GROSS, and then everybody in this file writes =GROSS(B2, C2). If the tax changes, you change it in one place. Names should say something: net and not x1. Both need Excel 2021 or 365 (LAMBDA only 365) or Google Sheets.
% “Let us call the butter mixture A.” Every good cookbook does it.
! Names such as x1 and y2. The use of LET is that one can read it.
? Where does a LAMBDA live? || In the Name Manager. Call it GROSS, and everybody in the file can write =GROSS(B2, C2).
@ Why is LET quicker sometimes? | A part that is needed three times is worked out once | It uses the graphics card | It rounds | It saves the file || The named part is stored for the length of the formula.
@ What does =LET(a, 3, b, a+1, a*b) give? | 12 | 9 | 7 | 4 || b is 4, and 3 times 4 is 12.
=== ax-cond | Let the sheet show where to look | 3 | conditional formatting, highlight, color scale
> Rules colour cells: all above 100, all duplicates, the lowest ten percent. The colour changes with the data.
& bars: Mon 40 | Tue 42 | Wed 95 | Thu 41
300 rows, and somewhere an amount is far too high. Give the column a rule: above 100, light red. Now you see it at once, and if tomorrow another value rises, it turns red by itself. To colour the whole row, mark A2:F300 and use a formula as the rule: =$D2>100. The $ before the D makes each box of the row look at column D. Without it, column B would look at E, and the colours would land anywhere. Ready-made rules find duplicates, the top ten, or draw small bars into the boxes. Keep to one rule and one colour for "look here". If everything shines, nobody looks. And do not rely on red and green alone, because about 1 in 12 men can hardly tell them apart. Add a word or a sign.
% A smoke detector: quiet, until something is wrong.
! Seven colours. If everything shines, nobody looks. One rule, one colour, one meaning.
? Can a rule colour the whole row? || Yes, with a formula: =$D2>100. The $ before the D makes every cell of the row look at column D.
@ You want to find names that appear twice. What is quickest? | Highlight duplicates | Read all rows | A chart | SUM || It is a ready-made rule.
@ You mark A2:F99 and want to colour rows with "open" in column C. Which formula? | =$C2="open" | =C2="open" | =$C$2="open" | ="open" || The column stays, the row walks along.
=== ax-valid | Stop wrong entries at the door | 3 | data validation, dropdown list, input rules
> Allow only what makes sense: a list to choose from, a date after today, a number from 1 to 10.
& vs: Free text ; Austin, austin, AUS, Asutin | List ; Austin
Four people type a city: Austin, austin, AUS, Asutin. Afterwards SUMIF finds three of them not at all. A dropdown prevents it: Data, Data Validation, List, and the source is a small table with the cities on its own page. Numbers can have limits, for example 1 to 5, dates must lie after today, a text may have at most 20 signs. You can add a sentence that appears when somebody clicks into the box, "Please choose from the list". The weak point: pasting jumps over the rule. So put a check beside it: =COUNTIF(cities, A2)=0 means "not in the list", and a red colour for it. This is much cheaper than cleaning later. Ten minutes of preparation save an hour every month.
% A slot that only takes coins of the right size.
! Copy and paste jumps over the rule. Important sheets need a second check, for instance COUNTIF against the list.
? Where does the list live? || In a small table on its own page. Add a city there and all dropdowns know it.
@ Four people type a city. What prevents four spellings? | A dropdown list | A larger font | A chart | SUM || What cannot be typed cannot be typed wrongly.
@ In spite of the dropdown there is "Asutin" in the list. How did it get in? | Somebody pasted it | The list invents things | It was a formula | By sorting || Pasting replaces the rule and is not checked.
=== ax-chart | A chart in the sheet that says one thing | 3 | excel chart, chart types, clean chart
> Line for time, bar for comparing, dots for “do these two belong together?”. Then delete everything that does not help.
& plot: month; sales | line: 1,20 2,24 3,23 4,35
Mark the two columns and press Insert, Chart. That was the easy part. Which kind? Something over time: a line. Comparing things: bars, sorted by size. Two numbers per thing: dots. Then take away: frame, dark grid lines, a legend with a single entry, shadows. Then write the message above it. "Sales" says nothing, "Sales grew by 75% since January" says why the chart is there: from 20 to 35. Check the axis: bars must begin at 0, lines need not, but say so. The 3D pie is the best known trick to fool people, because the front slice looks larger than it is. Last test: show it to somebody for five seconds, take it away and ask what she has seen. If she names your title, it is good.
% A road sign: one arrow, one word.
! The 3D pie. It looks grand and makes the front slice larger than it is.
? What do I delete first? || The grid lines, the frame, the legend with a single entry. Then write the message as the title.
@ Turnover for 24 months. Which chart? | A line | A pie | Dots | A 3D bar || Time runs from left to right.
@ Sales per shop for 8 shops. Which chart? | Bars, sorted by size | A line | A 3D pie | Dots || One compares things, and there is no order in time.
=== ax-powerquery | Power Query: clean once, press Refresh for ever | 4 | power query, get and transform, etl, merge queries
> You do the cleaning step by step, and Excel writes down each step. Next month: new file, one click, everything clean.
& flow: folder with 12 files > remove empty rows > fix the dates > join with cities > table
~~~
import pandas as pd

raw = pd.DataFrame({"City ": ["Austin", None, "Dallas"], "eur": ["20", None, "30"]})
clean = raw.rename(columns=str.strip).dropna().astype({"eur": int})
print(clean, clean.eur.sum())
~~~
Every month a file comes with a space in the heading, empty rows and amounts stored as text. By hand 20 minutes, twelve times a year. In Power Query (Data, Get Data) you do it once: trim the heading, remove empty rows, set the type to number. On the right each step stands in a list. You can click on one and see how it looked at that moment, delete it or change it. Next month you replace the file and press Refresh. Better still read a whole folder, then twelve files become one table, and the new one comes along by itself. The original is never touched. If a step fails because a column was renamed, it says which one, and that is better than a silent wrong number. You find the same tool in Power BI, so it is worth learning twice.
% A washing machine with a saved programme.
! A step that depends on a fixed name, such as “sales_march.csv”. Read the whole folder instead.
? Is it only in Excel? || The same tool is in Power BI. What you learn here, you can use there.
@ What is the great advantage over cleaning by hand? | It can be repeated, and one can read the steps | It is prettier | It needs no data | It is a chart || Same steps, every month, no slip.
@ Next month a column has a new name. What happens? | The step stops and names the column | It silently goes on with zeros | The file is deleted | Nothing || You see it at once and correct one step.
=== ax-datamodel | Several tables, one pivot: the data model | 3 | power pivot, data model, relationships, dax
> Instead of 20 lookup columns you connect the tables once: orders, customers, products. Then the pivot can use all of them.
& hub: Orders > Customers, Products, Dates
Orders know only customer number 3. The city is in the table of customers, the category in that of products. Before, you fetched everything into the orders with 20 lookup columns. In the data model you only draw connections: customer number to customer number, product number to product number. Then the pivot can put the city from one table beside the sum from another. In the middle stands what happens (orders), around it what describes it (customers, products, days). That is called a star. The one condition: on the side of the descriptions each key may occur only once. If customer 3 stands there twice, his orders would count double. Excel refuses then and tells you. So first remove duplicates there. In a data model many millions of rows fit, because they are stored tightly and not in the grid.
% Three card boxes with the same numbers on the cards.
! A connection over a column in which the same key appears twice on both sides. Then sums become too large.
? How many rows may there be? || Many millions, because they are stored tightly in memory and not in the grid.
@ What do you need to connect two tables? | A column with the same key in both | The same number of rows | The same colour | The same sheet || As in a database: customer number to customer number.
@ Excel refuses the connection between orders and customers. What do you check first? | Whether a customer number stands twice among the customers | The colours | The number of orders | The internet || The descriptive side needs unique keys.
=== ax-gsheets | Google Sheets: what is different | 4 | google sheets, query function, importrange, arrayformula, collaboration
> Almost everything is the same. Special are working together at the same time, QUERY, which is a small SQL, and IMPORTRANGE, which fetches from another file.
& vs: Excel ; larger data, Power Query, works without internet | Google Sheets ; together at once, QUERY, a link is enough
~~~sql
SELECT city, COUNT(*) AS people FROM customers GROUP BY city ORDER BY people DESC;
~~~
Google Sheets lives in the browser. Four people type at the same time, and everybody sees everything at once. Nearly all formulas are the same. Three things are special. QUERY is a small SQL: =QUERY(A1:D99, "select B, sum(D) group by B", 1) gives one line per city. IMPORTRANGE fetches a range from another file. And in the version history you see who changed B7 yesterday and can go back. Excel is ahead with large data, Power Query and working without internet. The greatest danger is the share button. "Anybody with the link" really means anybody, and links travel. So give access by name, and look at the list of people every few months. For data about customers ask first whether they may be there at all.
% One whiteboard in one room, and one notebook for each.
! A link that anybody can open, with customer data behind it. Look at “Share” twice.
? How does QUERY look? || =QUERY(A1:D99, "select B, sum(D) group by B", 1). Whoever knows SQL can read it.
@ Four people must type into the same list today. What suits best? | Google Sheets or shared Excel online | A file sent by mail | Paper | Four files || One place, everybody sees everything at once.
@ Somebody overwrote a column yesterday. How do you get it back? | With the version history | Type it anew | Not at all | With QUERY || It holds each earlier state and the name.
=== ax-whatif | What if? Goal Seek, scenarios and Solver | 3 | goal seek, solver, data table, scenario, optimisation
> Goal Seek turns the question round: which price do I need so that 1,000 is left? Solver does it with many numbers and with limits.
& flow: wanted: profit 1,000 > change: price > Goal Seek tries > price = 14
~~~
cost, pieces, fixed = 9, 400, 1000
price = 9.0
while (price - cost) * pieces - fixed < 1000: price += 0.01
print("price needed:", round(price, 2))
~~~
You want 1,000 dollars of profit. Costs are 9 per piece, 400 pieces, 1,000 fixed. Which price? One can think backwards: 2,000 must come in above the costs, by 400 pieces 5 each, so 14. Goal Seek (Data, What-If Analysis) does the same by trying: this box shall become 1,000 by changing that one. It shows 14 or something very near to it, as the loop here gives 14.01. For several inputs and limits there is the Solver: "at most 60 hours, at least 10 tables, as much profit as possible". A data table works out one formula for twenty prices at once, and you see where it tips over. The weak point is always the same: 400 pieces at 14 dollars? Perhaps then only 300 are sold. The tool does not know that. You must write it down.
% Tuning a guitar: turn a little, listen, turn a little.
! Believing the best answer without looking at the assumptions. Solver finds the best of what you wrote down.
? What is a data table? || One formula worked out for a whole row of prices at once. One sees at a glance where it tips over.
@ You know the result you want and look for the input. Which tool? | Goal Seek | Pivot table | SUMIF | Sort || It calculates backwards.
@ Fixed costs 600, 5 dollars left per piece. How many pieces for a profit of 400? | 200 | 80 | 120 | 1,000 || 1,000 divided by 5.
=== ax-layout | Three pages: data, calculation, report | 4 | spreadsheet design, raw data, inputs, documentation
> Raw data stay untouched. Calculations have their own page. The report only shows. And every assumption stands in a cell of its own.
& stack: Report: what the boss sees | Calculation: formulas | Data: never touched by hand
A good workbook has three kinds of pages. Data: as they came, nobody types there. Calculation: only formulas. Report: only shows, with the date on it. In between a page with assumptions, one box each with a label: tax 19 percent, exchange rate 1.08, hours per day 8. If the rate changes, you change one box, and 40 formulas are right. If the 1.08 is hidden in the formulas, somebody must find all 40, and one is always forgotten. Give the input boxes one colour, so that everybody sees where typing is allowed. On the first page write four lines: what is this, where do the data come from, who looks after it, when was it last changed. In half a year this stranger who has to understand it is you.
% Pantry, kitchen, dining room.
! A 1.19 hidden in the middle of a formula. When the tax changes, somebody has to find all 300.
? What belongs on a first page? || What is this, where do the data come from, who looks after it, when was it last changed.
@ The exchange rate is needed in 40 formulas. Where does it go? | Into one cell with a label | Into every formula | Into a comment | Into the file name || Change once, right everywhere.
@ You find =D7*1.19 in 300 rows. What do you do? | Put 1.19 into a box with a label and refer to it | Leave it | Write 1.2 | Delete the formulas || Then the next change is done in one place.
=== ax-audit | Checking a sheet that somebody else built | 4 | spreadsheet errors, trace precedents, audit, checks
> Look for four things: a typed number among formulas, ranges that end too early, hidden rows, and sums that do not fit the source.
& flow: Ctrl+${'`'} shows all formulas > look for the one that is different > trace arrows > compare with the source
~~~
rows = [("=B2*C2"), ("=B3*C3"), ("148"), ("=B5*C5")]
print(
    [i + 2 for i, f in enumerate(rows) if not f.startswith("=")],
    "<- a typed number between formulas",
)
~~~
You inherit a file with 40 pages. Press Ctrl and the key left of the 1: now you see all formulas instead of results. In a column they must look alike. One box holds 148 among formulas: somebody typed over it, and since then it has not moved. Then look at the ends: does the sum stop at row 500 although there are 620? Are there hidden rows, pages or white letters on white? Does the total of the report equal the total of the data? Put this check into the file: =SUM(report)-SUM(data), and red if it is not 0. Then take three rows and work them out by hand. In studies nearly every large workbook that was examined had mistakes in it, so finding some is no accusation. Write down what you changed, with the old number and the new one.
% A doctor's round: always the same questions, always in the same order.
! Trusting it because it looks tidy. In studies almost every large sheet had mistakes in it.
? What is a check cell? || =SUM(report)-SUM(data). It must be 0. Colour it red if it is not.
@ In a column of formulas one cell holds 148. What is it probably? | Somebody typed over it | A rounding error | A date | Normal || A formula was overwritten. From now on it stays 148 for ever.
@ The report says 9,850, the data 10,000. What do you do? | Look for the 150 before anybody uses it | Round it | Write 10,000 into it | Wait || Typing over it would only hide the mistake.
=== ax-limits | When a sheet is no longer the right tool | 4 | excel limits, rows, version control, when to use python
> 1,048,576 rows fit on one page, and it becomes slow long before. When data are large, when it runs every day or when several people build on it, move on.
& vs: Sheet ; small, once, to look at | Python or SQL ; large, every day, with tests
One page has 1,048,576 rows, and with many formulas it gets slow long before that. What does not fit is cut off, mostly quietly. In autumn 2020 nearly 16,000 positive Covid tests were missing from the English reports for days, because files in an old Excel format had run full at 65,536 rows. When should you move on? Ask four questions. Does it run every day? Do several people build on it? Is it over about 100,000 rows? Would a mistake be expensive? Two times yes means: SQL or Python. There each step is written down, one can test it and run it again. The sheet does not disappear. It is still the best place to look at a small result, to try something, and to hand it to people who do not program.
% A bicycle is wonderful. Not for moving house.
! Rows that do not fit are cut off quietly. In 2020 almost 16,000 Covid cases in England were missing for days because an old file format was full.
? Must I choose one? || No. SQL fetches, Python cleans, the sheet shows. Each does what it is good at.
@ A file with 3 million rows. What do you do? | Load it with SQL or Python | Open it in Excel | Split it by hand into three | Print it || It does not fit, and Excel would only load a part.
@ Each morning a colleague copies 200,000 rows into Excel by hand. What do you suggest? | Load and add up with SQL, show the result in the sheet | A larger screen | Two files | Copy faster || It is large and comes back every day.
=== ax-pandas | From Excel to pandas and SQL: a small dictionary | 3 | excel to pandas, excel to sql, translation
> You know more than you think. Every thing in Excel has a twin.
& grid: Excel ; pandas ; SQL | Filter ; df[df.x > 5] ; WHERE | SUMIFS ; groupby.sum ; GROUP BY | XLOOKUP ; merge ; LEFT JOIN | Sort ; sort_values ; ORDER BY | Remove duplicates ; drop_duplicates ; DISTINCT
~~~
import pandas as pd

d = pd.DataFrame({"city": ["Austin", "Dallas", "Austin"], "eur": [20, 30, 50]})
print(d[d.eur > 25])
print(d.groupby("city").eur.sum())
~~~
You already know what most commands do, only the words are new. A filter is «df[df.eur > 25]» or WHERE in SQL. SUMIFS becomes «groupby» and «sum», or GROUP BY. XLOOKUP is «merge» or JOIN. A pivot table is «pivot_table». A new column with a formula is «df["net"] = df.qty * df.price», and there is no pulling down, because it holds for all rows at once. Two habits must go. There is no box B7 to click on, you say by a condition what you mean. And nothing is saved by itself: the file stays as it was until you write «df.to_excel("new.xlsx")». The gain is that you can run the same steps on next month's file. A good exercise: take a report you do in Excel and build it once in pandas. If both sums agree, you have understood it.
% A phrase book for the first week abroad.
! Expecting pandas to change the file. It works in memory. You save on purpose, with to_excel.
? How do I read a sheet? || pd.read_excel("file.xlsx", sheet_name="Orders").
@ Which is the twin of XLOOKUP? | merge | sort_values | head | plot || Both bring columns from another table, over a common key.
@ What is the twin of "remove duplicates"? | drop_duplicates and DISTINCT | merge and JOIN | sort_values and ORDER BY | head and LIMIT || The first is pandas, the second SQL.
=== ax-macro | Macros, scripts and Python inside Excel | 4 | vba, macro, office scripts, apps script, python in excel
> A macro repeats clicks. VBA is the old language for it, Office Scripts and Apps Script are the ones for the browser. Newer Excel also runs Python in a cell.
& tree: Repeat it > cleaning: Power Query ; Repeat it > clicks and buttons: macro or script ; Repeat it > statistics, charts: Python in Excel
Each Friday you click the same 30 times. A macro records it, and a button repeats it. The recorded code is VBA, an old language. You need not write it, but reading it helps, because many firms run on it. For the browser there are Office Scripts in Excel and Apps Script in Google. Newer versions also run Python in a box, on the makers' servers. What do you take? If you clean data: Power Query, no code at all. If you press buttons, send or format things: a macro or script. If you calculate something larger: Python. A warning for safety: a macro may do anything on your computer, delete files too. So do not open files with the ending .xlsm from strangers with macros switched on. Excel asks you, and "no" is a good answer.
% A player piano: it plays exactly what was once recorded.
! Opening a file with macros from a stranger. A macro may do anything on your computer.
? Should I learn VBA today? || Be able to read it, because old files are full of it. For new things there are usually better ways.
@ You clean the same report every month. What do you try first? | Power Query | VBA | Doing it by hand | A new sheet || No code, readable steps, one click.
@ A mail from a stranger holds an .xlsm and asks you to "enable content". What do you do? | Do not enable it, and tell IT | Enable it | Forward it | Print it || That is a very common way to break in.
=== ax-csv | The CSV that Excel quietly changes | 3 | csv import, leading zeros, encoding, delimiter
> Double click on a CSV and Excel guesses. 00713 becomes 713, 3-4 becomes a date, and a 16 digit number loses its last digit.
& vs: In the file ; 00713 | After the double click ; 713
~~~
import io
import pandas as pd

f = "zip,eur\n00713,20\n"
print(
    pd.read_csv(io.StringIO(f)).zip[0],
    " with dtype:",
    pd.read_csv(io.StringIO(f), dtype={"zip": str}).zip[0],
)
~~~
A CSV is plain text with commas. When you double click on it, Excel guesses what each column is. The post code 00713 becomes the number 713. "3-4" becomes a date in March or April. A number with 16 digits loses the last one, because only 15 are kept. The room 1E5 becomes 100,000. If you now press save, the damage is in the file, and the original is gone. So open it with Data, From Text/CSV, and say "text" for post codes, phone numbers and customer numbers. The rule: if one does not calculate with it, it is a text. In pandas «dtype={"zip": str}» does the same. If everything sticks in one column, the file uses semicolons, as is usual in many European countries. If names have odd signs, choose UTF-8.
% A translator who “improves” names.
! Opening, looking, saving. Now the zeros are gone from the file for good.
? What is the right way? || Data, From Text/CSV. There you tell each column what it is. Post codes and customer numbers are text.
@ Why should a phone number be text? | One does not calculate with it, and zeros count | It is longer | It is a secret | Text is quicker || A number would lose the zero at the front.
@ Everything stands in column A, with ; in between. What do you do? | Set the separator to semicolon when importing | Type it anew | Delete the ; | Sort || Countries with a decimal comma use semicolons.
=== ax-keys | Ten keys that save an hour a week | 5 | shortcuts, keyboard, productivity
> Ctrl and arrow jumps to the end of the data. With Shift it selects on the way. Ctrl+T, F4, Alt+= and Ctrl+Shift+L do the rest.
& grid: Keys ; What happens | Ctrl + arrow ; jump to the edge | Ctrl + Shift + arrow ; select up to there | Alt + = ; put in a sum | F4 ; the $ signs | Ctrl + T ; make a table | Ctrl + Shift + L ; filter on, off | Ctrl + E ; fill by example | Ctrl + ${'`'} ; show the formulas
Your list has 8,000 rows. With the mouse you scroll for half a minute, Ctrl and arrow down takes you to the end at once. With Shift it selects on the way. So a column of 8,000 values is marked with one grip: Ctrl+Shift+arrow down. Alt and = writes the sum, F4 puts in the $ signs, Ctrl+T makes a table, Ctrl+Shift+L switches filters on. The arrow stops at the first gap, and this is useful too: if it stops at row 412 although the list goes to 8,000, you have just found a hole. On a Mac it is mostly Cmd instead of Ctrl. Do not learn all ten today. Put one on a note at your screen and use it ten times, tomorrow the next.
% Stairs you know: one does not look down any more.
! Learning all of them at once. Take one per day and use it ten times.
? And on a Mac? || Mostly Cmd instead of Ctrl. F4 is Cmd+T there.
@ You stand in B2 and want to select 8,000 rows down. What do you press? | Ctrl + Shift + arrow down | Hold the arrow for a minute | Ctrl + S | F4 || It goes to the last filled cell.
@ Ctrl and arrow down stops at row 412 of 8,000. What have you found? | An empty box in the column | The end of the list | A mistake in Excel | A filter || It jumps to the edge of the filled part.
=== ax-report | A report on one page that answers in ten seconds | 3 | dashboard, excel dashboard, kpi, one page report
> Top left the most important number, with a comparison. Beside it one line over time. Below that one table. Nothing else.
& cells: *412k* +8% line table | number, comparison, course, detail
The boss opens the page and looks at the top left. There stands "412k, 8% more than in March". Beside it one line over twelve months. Below it a table with five rows. After ten seconds she knows how it is going and closes it again, and that is praise. A number without a comparison says nothing: 412k can be wonderful or terrible. So always with last month, with the plan or with the same month a year ago. December against November is unfair for a shop, December against last December is not. Round it: 412k and not 412,338.17. What do you leave out? Everything after which nobody acts. Ask the reader: "What did you do last time because of this page?" What was never named can go to a second page. Print it once. If it fits on one sheet, it is right.
% The front page of a newspaper.
! Twelve charts because there was room for twelve.
? What makes a number speak? || A comparison: with last month, with the plan, with the same month a year ago.
@ What belongs top left? | The one number the reader opens it for | The logo | The date of printing | The longest table || People read from top left. Give them the answer there.
@ Ice cream in July 90k, June 85k, last July 100k. Which comparison tells more? | With last July | With June | With January | None || The season is the same there: 10 percent less.
=== ax-interview | The Excel test in an interview | 4 | excel interview, case, analyst test
> Usually: a table with 2,000 rows, 45 minutes, three questions. They look at how you check, more than at tricks.
& flow: look: rows, gaps, duplicates > make a table > pivot for each question > one chart > two sentences
~~~
import pandas as pd

d = pd.DataFrame({"id": [1, 2, 2, 3], "eur": [10, 20, 20, None]})
print(
    "rows", len(d), " doubled ids", d.id.duplicated().sum(), " gaps", d.eur.isna().sum()
)
~~~
2,000 rows, 45 minutes, three questions. Most people begin to calculate at once and fall into a trap that was put there on purpose. So take five minutes: how many rows, how many empty boxes, how many ids double, are all amounts numbers, is one of them ten times too large? In the small example: 4 rows, one id twice, one gap. Say aloud what you find, because they want to see how you think. Then Ctrl+T, one pivot per question, one simple chart. At the end two sentences: "Austin leads with 64 percent. I removed 12 doubled rows and left 3 rows without an amount out." If you get stuck, say what you would do next. Finish five minutes early and check one number by hand. That impresses more than a third chart.
% A driving test: looking in the mirror counts as much as steering.
! Starting to calculate at once. In the data are traps on purpose: doubled rows, text instead of numbers, one amount with a zero too many.
? What do I write in the end? || The answer first, then what you left out and why. “Austin leads with 64%. I removed 12 doubled rows.”
@ What do you do in the first five minutes? | Check rows, gaps and duplicates | Choose colours | Build a dashboard | Write a macro || Every number later depends on it.
@ What do you say about the 12 doubled rows? | That you removed them, and why | Nothing | That the firm made a mistake | That Excel did it || Naming the decision is worth points.
`);
