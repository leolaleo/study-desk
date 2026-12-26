/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.GUIDE = window.GUIDE || []).push(String.raw`
=== ax-what
i Most calculations in the world of work do not run in Python. They run in a grid with letters on top and numbers on the left.
w cell = one box | formula = a calculation that begins with = | sheet = one page full of cells
u Budgets, lists, plans, and quick calculations at every job.
m The scale | Put 10 in A1 and =A1*2 in A2: 20. Now write 12 in A1: 24. | Type numbers once. Let formulas do the rest.

=== ax-ref
i “It is the number up there on the right.” Nobody finds that on the phone. “F12” everybody finds.
w reference = the address of a cell | range = several cells, from one corner to the other
u Every formula.
m The cinema | A1:A10 has 10 cells. A1:B10 has 20. | First the letter, then the number.

=== ax-formula
i One sign decides whether your sheet thinks or only writes.
w operator = a sign such as + or * | ^ = to the power of
u Prices, discounts, taxes, wages.
m The card | Price 50 in C2, 20 percent off: =C2*(1-20%) gives 40. | First =, then brackets, then times, then plus.

=== ax-fill
i 10,000 rows. One formula. One double click.
w relative = seen from here | fill = copy to the neighbours
u Every list with a calculation per row.
m Two to the left | D2 is =B2*C2. In D7 it reads =B7*C7. | Addresses walk along when you copy.

=== ax-dollar
i The first row is perfect. All rows below show 0. This sign is missing.
w absolute = fixed | mixed = one part fixed, one part free
u Tax, exchange rates, discounts, shares of a total.
m The salt | Rate in F1. =C2*$F$1 may be pulled down 500 rows. | One value for all: nail it down with F4.

=== ax-sum
i A column with 3,000 numbers. The boss asks: “And?”
w function = a ready-made calculation with a name | argument = what stands in the brackets
u The first look at every list of numbers.
m The receipt | SUM(4, 6, 8) is 18, AVERAGE is 6, MAX is 8. | Empty is not zero.

=== ax-if
i “Mark all orders above 50 dollars.” By hand: an afternoon. With IF: one line.
w condition = a question with the answer yes or no | TRUE = the sheet says yes
u Marks, discounts, warnings, sorting into groups.
m The fork | =IF(A1<0, "minus", "plus or zero") with A1 = -3 gives minus. | Question, yes, no.

=== ax-countif
i “How many orders came from Austin, and how much money is that?” Two functions, two answers.
w criterion = the condition a row must meet | range = where to look
u Small reports, checking lists, finding duplicates.
m The coins | Austin 20, Dallas 30, Austin 50: SUMIF for Austin gives 70, COUNTIF gives 2. | Where, what for, what to add.

=== ax-sumifs
i Austin alone is easy. Austin, in March, only cups, only paid ones? Same idea, more pairs.
w & = glues two texts together | EDATE = moves a date by months
u Reports with fixed layout, where a pivot table is too free.
m The advert | SUMIFS(C:C, A:A, "Austin", B:B, "Cup") | Sum first, then pairs.

=== ax-ifs
i Eleven IFs inside each other. The person who wrote it has left. Nobody dares to touch it.
w nested = one inside the other
u Marks, discounts by amount, traffic lights in reports.
m The airport | OR(FALSE, TRUE) is TRUE. AND(FALSE, TRUE) is FALSE. | Strictest question first.

=== ax-xlookup
i Orders here, prices there. Somebody copies 400 prices by hand. You write one line.
w lookup = look something up in a list | #N/A = not found
u Joining two lists: prices, names, addresses, budgets.
m The phone book | XLOOKUP("Cup", E:E, F:F) goes down E to Cup and brings the 6 from F. | What, where, what back.

=== ax-vlookup
i Somebody adds a harmless column in the middle. On Monday all prices are wrong.
w exact match = only if it is really the same
u Old workbooks, colleagues with old versions, interview tests.
m The lift | E product, F colour, G price: the price has number 3. | Never without FALSE.

=== ax-indexmatch
i The question in almost every Excel test: “VLOOKUP cannot look to the left. What do you do?”
w index = go to place number n | match = tell me the place
u Old versions, crossing tables, and interviews.
m The usher | List Cup, Pen, Lamp: MATCH for Pen is 2. | MATCH finds, INDEX fetches.

=== ax-errors
i Six strange words. Each is an honest message.
w IFNA = if not found, then this instead | REF = short for reference
u Every sheet that is older than a week.
m The lamps | =10/A1 with A1 empty: #DIV/0!. | First understand it, then catch it.

=== ax-text
i Two names look the same. The sheet insists that they are different. It is right.
w TRIM = cut off | SUBSTITUTE = replace
u Names, cities and products typed in by hand, and preparing a lookup.
m The vegetables | TRIM("  tea ") has 3 letters. | Trim before you compare.

=== ax-split
i 5,000 mail addresses. Wanted: only the company behind the @.
w MID = from the middle | TEXTJOIN = glue many together
u Mail addresses, names, product numbers such as US-2041.
m Scissors | "US-2041": LEFT 2 is US, RIGHT 4 is 2041. | First find, then cut.

=== ax-dates
i You type 3-4. The sheet makes the 3rd of April out of it. Scientists had to rename genes because of this.
w serial number = the number behind the date | EOMONTH = the last day of the month
u Deadlines, invoices, ages, planning of projects.
m The name plate | =EDATE(A2, 1) is the same day a month later. | A date is a number, so calculate with it.

=== ax-format
i A table for the board. 1 plus 1 is 3. Everybody looks at you.
w format = the clothes of a number | decimals = digits after the point
u Reports, invoices, and finding out why a sum "does not fit".
m Sunglasses | 0.5 with the percent format reads 50%. | Clothes change, the number does not.

=== ax-sortfilter
i The worst mistake in a sheet makes no sound: one column sorted, the others not.
w SUBTOTAL = adds only the visible rows
u Every list with more than a screen.
m The cards | 10 rows, filter shows 3, SUM still adds 10. | Never sort one column alone.

=== ax-table
i On Monday the sum was right. On Tuesday 20 rows came in. The sum did not notice.
w structured reference = names instead of addresses
u Every list that will still grow tomorrow.
m The label | Orders has 40 rows, you add one: Orders[Total] covers 41. | One key: Ctrl+T.

=== ax-pivot
i If you learn only one thing about spreadsheets, learn this one.
w pivot = turn, so you see the data from another side | aggregate = sum, count or average of a group
u Questions such as "how much per ...", reports, and nearly every interview test.
m The washing | Austin 20 and 50, Dallas 30 and 10: two lines, 70 and 40. | Word to Rows, number to Values.

=== ax-pivot2
i Austin sold 70. Is that much? As a share, 64 percent, everybody understands it.
w slicer = buttons for filtering | group = days become months
u Meetings in which the next question always follows.
m The cake | 70 of 110 is 64%. | Double click on a number shows the rows behind it.

=== ax-dynamic
i “All open orders over 50, newest first.” One cell. No button, no copying.
w spill = flow over | array = many values at once
u Lists for dropdowns, small living reports.
m The tap | =FILTER(A2:B9, B2:B9>50) shows only the large ones. | One formula, the list lives.

=== ax-let
i A formula with 400 letters. In it, the same piece, four times.
w LAMBDA = a function without a home, until you give it a name
u Long formulas that others must understand.
m The cookbook | LET(a, 5, a*a+a) is 30. | Name it, then use it.

=== ax-cond
i 400 rows, one of them is wrong. A person needs an hour, a rule needs a second.
w rule = if this, then this colour
u Lists with limits, plans, checking for duplicates.
m The detector | Rule: less than 0 is red. In 10, -4, 7 only one is red. | One colour, one meaning.

=== ax-valid
i The best way to clean data is not to let the dirt in.
w dropdown = a list that opens
u Lists that several people fill in, forms, time sheets.
m The slot | Allowed 1 to 5. Somebody types 50: refused. | Better one list than a hundred corrections.

=== ax-chart
i Two clicks and the chart is there. Two minutes more and people understand it.
w legend = the explanation of the colours
u Reports, presentations, theses.
m The sign | Title “Sales grew by 75% since January”, not “Sales”. | Title says the message.

=== ax-powerquery
i Every first of the month: three hours of copying, deleting, moving. For four years.
w query = a saved chain of steps | M = the language behind it
u Monthly exports, many files of the same kind, preparing data for pivots.
m The machine | 12 files, 1 rule, 1 click. | Done twice by hand? Then make a query.

=== ax-datamodel
i 900,000 rows and 14 XLOOKUPs in each. The laptop begins to hum.
w relationship = this column fits that column | measure = a calculation for the pivot
u Reports from several tables, and as a step towards Power BI and SQL.
m The boxes | Order 7 has customer 3. Customer 3 lives in Austin. So order 7 belongs to Austin. | Connect once, instead of looking up a million times.

=== ax-gsheets
i “Final_v3_new_Ana.xlsx”. If you know this file, you know why shared sheets were invented.
w IMPORTRANGE = fetch a range from another file
u Common lists, small forms, teams in several places.
m The whiteboard | The version history shows who changed B7 yesterday. | One link instead of ten attachments.

=== ax-whatif
i “What must the price be?” is another question than “What is the profit?”
w assumption = something you put in without knowing it for sure
u Prices, loans, budgets, planning.
m The guitar | Fixed 1,000, wanted 1,000, 400 pieces: 5 dollars profit each. | Wanted result, one number that may change.

=== ax-layout
i You open a sheet from last year. It is your own. You understand nothing.
w hard-coded = typed into the formula instead of a cell
u Every workbook that lives longer than a week or goes to somebody else.
m The house | Rate in Inputs!B2, and =D7*Inputs!$B$2 wherever it is needed. | Never cook in the pantry.

=== ax-audit
i In 2013 a student checked a famous paper about state debts. A range in the sheet ended five rows too early.
w precedent = a cell this one depends on | audit = a careful check
u Taking over files, checking before a decision.
m The round | Total of the report 9,850, total of the data 10,000: look for 150. | One cell that must be zero.

=== ax-limits
i The last row has the number 1,048,576. What comes after it simply is not there.
w row limit = more does not fit | version control = one can see every change
u Deciding on the right tool, also in interviews.
m The bicycle | Test: does it run every day? Do three people change it? Is it over 100,000 rows? | One yes: think about moving. Two: move.

=== ax-pandas
i Whoever knows pivot tables already understands GROUP BY.
w twin = the same thought in another language
u Moving from the office to data work.
m The phrase book | Pivot with City and sum: df.groupby("city").eur.sum() | Same question, other words.

=== ax-macro
i A button on a sheet. Nobody knows what it does. Everybody presses it on Fridays.
w macro = a recorded chain of actions |  = PY( = begins a Python cell
u Work that repeats every week, and old files in companies.
m The piano | Recording shows the code of your clicks. Good for learning. | Never open unknown macros.

=== ax-csv
i 400 parcels came back. All post codes that began with 0 had one digit too few.
w delimiter = the sign between the columns | encoding = which signs stand for é and ü
u Exports from any system, and handing files to others.
m The translator | “1E5” becomes 100,000 although it was a room number. | Calculate with it? Number. Otherwise text.

=== ax-keys
i In an interview they look at your hands. Whoever scrolls for 8,000 rows has already told them something.
w shortcut = keys instead of the mouse
u Everybody who works in sheets for more than an hour a week.
m The stairs | Alt + = below a column writes =SUM( ) by itself. | One key a day.

=== ax-report
i Your boss opens it on the phone, between two meetings. You have ten seconds.
w KPI = a number that says how things are going
u Weekly and monthly reports, dashboards.
m The front page | “412k, 8% more than in March” beats “412,338.17”. | One number, one line, one table.

=== ax-interview
i “Please find out why the turnover fell in March.” The clock is running.
w case = a small task from real life
u Applications as an analyst, and every new file at work.
m The mirror | 2,000 rows, 1,988 different ids: 12 are doubled. | Look, check, answer, explain.
`);
