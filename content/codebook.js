/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* What the parts of the code mean: name | one simple sentence | small example. Shown in the bubble when you select code. */
window.CODEBOOK = {
py: String.raw`
print | shows something on the screen | print("hi") shows hi
len | counts how many things are inside | len([5, 7, 9]) is 3
range | gives whole numbers one after another. The end number itself is left out | range(3) gives 0, 1, 2
sum | adds everything up | sum([1, 2, 3]) is 6
max | the largest one | max(4, 9) is 9
min | the smallest one | min(4, 9) is 4
abs | the size of a number without its sign | abs(-3) is 3
round | rounds a number to so many places | round(3.14159, 2) is 3.14
sorted | gives a new list in order. The old one stays as it was | sorted([3, 1, 2]) is [1, 2, 3]
reversed | goes through something from the end to the start | list(reversed([1, 2])) is [2, 1]
zip | walks through two lists side by side, like closing a zip | zip([1, 2], ["a", "b"]) gives (1, "a"), (2, "b")
enumerate | gives each item together with its number, starting at 0 | enumerate(["a", "b"]) gives (0, "a"), (1, "b")
map | does the same thing to every item | map(str, [1, 2]) gives "1", "2"
filter | keeps only the items that pass a test | filter(None, [0, 3]) gives 3
any | True if at least one is true | any([False, True]) is True
all | True only if every one is true | all([True, False]) is False
int | makes a whole number. Everything after the point is cut off | int("7") is 7
float | makes a number with a point | float("2.5") is 2.5
str | makes text | str(5) is "5"
bool | makes True or False. Empty things and 0 are False | bool("") is False
list | a row of things in order that you can change | list("ab") is ["a", "b"]
dict | a collection of pairs: a name and its value | dict(a=1) is {"a": 1}
set | a bag where every item appears only once | set([1, 1, 2]) is {1, 2}
tuple | a fixed row of things. It cannot be changed | tuple([1, 2]) is (1, 2)
type | tells what kind of thing it is | type(3) is int
isinstance | asks: is this thing of that kind? | isinstance(3, int) is True
input | asks the user to type something and gives it back as text | input("Name? ")
open | opens a file | open("a.txt")
iter | makes something you can walk through step by step | iter([1, 2])
next | takes the next item from something you walk through | next(iter([5, 6])) is 5
hash | turns something into one number, always the same for the same thing | hash("a")
id | the address of a thing in memory | id(x)
super | the parent class. Used to call the parent's version | super().__init__()
getattr | reads a property by its name as text | getattr(x, "name")
divmod | how often it fits, and what is left | divmod(7, 2) is (3, 1)
pow | one number to the power of another | pow(2, 3) is 8
chr | the character with this number | chr(65) is "A"
ord | the number of this character | ord("A") is 65
exec | runs text as Python code. Be careful with it | exec("x = 1")
repr | the exact form of a thing, as you would type it | repr("a") is "'a'"
.append | puts one item at the end of a list | [1].append(2) makes [1, 2]
.extend | puts all items of another list at the end | [1].extend([2, 3]) makes [1, 2, 3]
.pop | takes one item out and gives it to you | [1, 2].pop() is 2
.insert | puts an item at a given place | l.insert(0, "first")
.remove | removes the first item with this value | [1, 2].remove(1) leaves [2]
.sort | puts the list itself in order | l.sort()
.reverse | turns the list around | l.reverse()
.index | at which place is this item? | ["a", "b"].index("b") is 1
.count | how often does it appear? | "banana".count("a") is 3
.copy | makes a separate copy, so the first one stays safe | b = a.copy()
.items | all pairs of a dict: name and value | for k, v in d.items()
.keys | all names of a dict | d.keys()
.values | all values, without the names | d.values()
.get | looks up a name. If it is missing you get None or your own default, no error | d.get("x", 0)
.setdefault | looks up a name, and puts a default there if it is missing | d.setdefault("x", [])
.update | adds or overwrites several pairs at once | d.update(other)
.add | puts one item into a set | s.add(3)
.split | cuts text into pieces and gives a list | "a b".split() is ["a", "b"]
.join | glues a list of texts together, with the text in front between them | "-".join(["a", "b"]) is "a-b"
.strip | cuts away spaces at both ends | " a ".strip() is "a"
.rstrip | cuts away spaces at the right end | "a ".rstrip() is "a"
.lower | makes all letters small | "Ab".lower() is "ab"
.upper | makes all letters large | "Ab".upper() is "AB"
.title | makes the first letter of each word large | "a b".title() is "A B"
.replace | swaps one piece of text for another | "aXb".replace("X", "-") is "a-b"
.startswith | does the text begin like this? | "data.csv".startswith("data") is True
.endswith | does the text end like this? | "data.csv".endswith(".csv") is True
.format | puts values into the gaps of a text | "{} years".format(3)
.splitlines | cuts text into its lines | text.splitlines()
.encode | turns text into bytes, the form for files and networks | "é".encode()
.decode | turns bytes back into text | b"a".decode()
.isdigit | are all characters digits? | "12".isdigit() is True
Counter | counts how often each thing appears | Counter("aab") gives a: 2, b: 1
.most_common | the most frequent ones first | Counter("aab").most_common(1)
defaultdict | a dict that makes a fresh default for a missing name | defaultdict(list)
deque | a list that is quick at both ends | deque([1, 2])
.popleft | takes the first item out | q.popleft()
.appendleft | puts an item at the front | q.appendleft(0)
combinations | all ways to pick so many items, order does not matter | combinations("abc", 2) gives ab, ac, bc
permutations | all orders of the items | permutations("ab") gives ab, ba
product | every item of one with every item of the other | product([1, 2], "ab")
Path | the address of a file or folder | Path("data") / "a.csv"
.read_text | reads the whole file as text | Path("a.txt").read_text()
.write_text | writes text into a file and replaces what was there | Path("a.txt").write_text("hi")
.read | reads the content | f.read()
.write | writes text into a file | f.write("hi")
.close | closes it, so nothing stays open | f.close()
.loads | turns JSON text into Python lists and dicts | json.loads("[1, 2]")
.dumps | turns Python lists and dicts into JSON text | json.dumps({"a": 1})
.sleep | waits so many seconds | time.sleep(1)
.perf_counter | an exact clock, for measuring how long something takes | t = time.perf_counter()
.findall | finds every place that fits the pattern | re.findall(r"\d+", "a1b22") is ["1", "22"]
.search | finds the first place that fits the pattern | re.search(r"\d", "a1")
.sub | replaces every place that fits the pattern | re.sub(r"\d", "#", "a1") is "a#"
.match | does the text begin with this pattern? | re.match(r"\w+", "hi there")
.group | the piece of text that was found | m.group()
.compile | prepares a pattern so that it can be used often | re.compile(r"\d+")
.sha256 | makes a fingerprint of the data. Any change gives another one | hashlib.sha256(b"a")
.hexdigest | shows the fingerprint as letters and digits | h.hexdigest()
.__name__ | the name of a function or class | f.__name__
__init__ | runs when a new object is made and fills it | def __init__(self, name)
self | the object itself, inside its own class | self.name = name
dataclass | writes the boring parts of a class for you | @dataclass
timedelta | a length of time | timedelta(days=2)
.strftime | shows a date in the form you want | d.strftime("%Y-%m-%d")
.now | the time right now | datetime.now()
partial | a function with some inputs already filled in | partial(pow, 2)
reduce | combines a list into one value, step by step | reduce(add, [1, 2, 3])
lru_cache | remembers results, so the same question is answered at once | @lru_cache
.array | makes a NumPy array: numbers of one kind in a grid, very fast | np.array([1, 2, 3])
.arange | whole numbers in an array, the end is left out | np.arange(4) is [0 1 2 3]
.linspace | so many numbers, evenly spread between two ends | np.linspace(0, 1, 3) is [0, 0.5, 1]
.zeros | an array full of zeros | np.zeros((2, 3))
.ones | an array full of ones | np.ones(3)
.full | an array full of one number | np.full(3, 7) is [7 7 7]
.eye | a square with ones on the diagonal | np.eye(2)
.zeros_like | zeros in the same shape as another array | np.zeros_like(a)
.shape | the size: rows, then columns | a.shape is (2, 3)
.size | how many numbers in total | a.size
.dtype | which kind of number is stored | a.dtype
.dtypes | the kind of data in each column | df.dtypes
.astype | turns it into another kind of number or text | a.astype(int)
.reshape | the same numbers in another shape. -1 means: work it out yourself | np.arange(6).reshape(2, -1)
.ravel | makes one long row out of it | a.ravel()
.T | swaps rows and columns | a.T
.transpose | changes the order of the axes | a.transpose(1, 0, 2)
.swapaxes | swaps two axes | a.swapaxes(1, 2)
.sum | adds everything up. With axis it adds along one direction | a.sum(axis=0)
.mean | the average: add up, divide by the number of values | np.mean([1, 2, 6]) is 3
.median | the middle value after sorting | np.median([1, 2, 9]) is 2
.std | how far the values usually are from the average | np.std([1, 1, 1]) is 0
.var | the spread, squared. Its root is the standard deviation | a.var()
.min | the smallest value | a.min()
.max | the largest value | a.max()
.argmax | the place of the largest value, not the value itself | np.argmax([3, 9, 5]) is 1
.argmin | the place of the smallest value | np.argmin([3, 9, 1]) is 2
.argsort | the order that would sort it, as places | np.argsort([3, 1, 2]) is [1 2 0]
.cumsum | adds up as it goes along | np.cumsum([1, 2, 3]) is [1 3 6]
.prod | multiplies everything | np.prod([2, 3]) is 6
.diff | the step from each value to the next | np.diff([1, 4, 9]) is [3 5]
.where | picks from two choices, depending on a condition | np.where(x > 0, "yes", "no")
.clip | pulls values that are too small or too large back to a limit | np.clip([-1, 5], 0, 3) is [0 3]
.maximum | compares two arrays and keeps the larger value at each place | np.maximum(x, 0)
.minimum | compares two arrays and keeps the smaller value at each place | np.minimum(x, 1)
.exp | e to the power of x. Grows very fast | np.exp(0) is 1
.log | the natural logarithm: e to which power gives this number? | np.log(1) is 0
.log2 | 2 to which power gives this number? | np.log2(8) is 3
.log1p | log of 1 + x, exact for tiny x | np.log1p(0) is 0
.sqrt | the square root | np.sqrt(9) is 3
.abs | the size without the sign | np.abs(-2) is 2
.sin | the sine, a wave between -1 and 1 | np.sin(0) is 0
.cos | the cosine, a wave between -1 and 1 | np.cos(0) is 1
.tanh | squeezes any number into the range from -1 to 1 | np.tanh(0) is 0
.sign | only the sign: -1, 0 or 1 | np.sign(-5) is -1
.ceil | rounds up | np.ceil(2.1) is 3
.floor | rounds down | np.floor(2.9) is 2
.pi | the number 3.14159... | np.pi
.nan | not a number: a gap in the data | np.nan
.inf | infinity, larger than every number | np.inf
.dot | multiplies pairs and adds them up | np.dot([1, 2], [3, 4]) is 11
.outer | every number of one with every number of the other, as a table | np.outer([1, 2], [3, 4])
.einsum | says with letters which axes to multiply and add | np.einsum("ij,jk->ik", A, B)
.linalg | the part of NumPy for matrices | np.linalg.norm(v)
.norm | the length of a vector | np.linalg.norm([3, 4]) is 5
.inv | the matrix that undoes another one | np.linalg.inv(A)
.solve | finds x so that A times x is b | np.linalg.solve(A, b)
.lstsq | finds the best fit when no exact answer exists | np.linalg.lstsq(A, b, rcond=None)
.pinv | an inverse that also works for matrices that are not square | np.linalg.pinv(A)
.svd | splits a matrix into turn, stretch, turn | U, S, Vt = np.linalg.svd(A)
.eigh | the directions a symmetric matrix only stretches | np.linalg.eigh(C)
.det | how much a matrix stretches areas | np.linalg.det(A)
.concatenate | puts arrays one after another | np.concatenate([a, b])
.stack | puts arrays on top of each other as a new axis | np.stack([a, b])
.vstack | puts rows under each other | np.vstack([a, b])
.column_stack | puts columns beside each other | np.column_stack([a, b])
.repeat | repeats each item | np.repeat([1, 2], 2) is [1 1 2 2]
.tile | repeats the whole array | np.tile([1, 2], 2) is [1 2 1 2]
.roll | moves everything along, and what falls out comes in on the other side | np.roll([1, 2, 3], 1) is [3 1 2]
.unique | each value once, sorted | np.unique([2, 1, 2]) is [1 2]
.bincount | counts how often 0, 1, 2 ... appear | np.bincount([0, 2, 2]) is [1 0 2]
.histogram | counts how many values fall into each range | np.histogram(x, bins=5)
.percentile | the value below which so many percent lie | np.percentile(x, 95)
.quantile | the value below which this share lies | np.quantile(x, .5) is the median
.corrcoef | how closely two things move together, from -1 to 1 | np.corrcoef(x, y)[0, 1]
.cov | how two things vary together | np.cov(x, y)
.allclose | are the numbers the same, apart from tiny rounding? | np.allclose(a, b)
.isclose | the same, for one number | np.isclose(.1 + .2, .3) is True
.isnan | where are the gaps? | np.isnan(x)
.triu | keeps the upper triangle, the rest becomes 0 | np.triu(A, 1)
.diag | the diagonal, or a matrix with this diagonal | np.diag([1, 2])
.polyfit | fits a line or curve through points | np.polyfit(x, y, 1)
.convolve | slides one row of numbers over another and adds up | np.convolve(x, k)
.searchsorted | where would this value go in a sorted array? | np.searchsorted([1, 5], 3) is 1
.tolist | turns an array into a normal list | a.tolist()
.item | takes the single number out of an array | a.item()
.random | the part that makes random numbers | np.random.default_rng(0)
.default_rng | starts a random generator. The number in it makes the result repeatable | rng = np.random.default_rng(0)
.normal | random numbers from the bell curve: centre, spread, how many | rng.normal(0, 1, 5)
.uniform | random numbers, all equally likely between two ends | rng.uniform(0, 1, 5)
.integers | random whole numbers, the end is left out | rng.integers(0, 10, 5)
.choice | picks at random from a list | rng.choice(["a", "b"])
.permutation | a random order | rng.permutation(5)
.shuffle | mixes the list itself | rng.shuffle(x)
.exponential | random waiting times | rng.exponential(2, 5)
.poisson | random counts, such as calls per hour | rng.poisson(3, 5)
.binomial | how many successes in n tries | rng.binomial(10, .5)
.seed | makes the random numbers repeatable | random.seed(0)
.DataFrame | a table with named columns | pd.DataFrame({"a": [1, 2]})
.Series | one column with labels | pd.Series([1, 2])
.read_csv | reads a table from a CSV file | pd.read_csv("a.csv")
.to_csv | writes the table to a CSV file | df.to_csv("a.csv", index=False)
.StringIO | text that behaves like a file | io.StringIO("a,b")
.head | the first rows | df.head(3)
.columns | the names of the columns | df.columns
.loc | picks rows and columns by their labels | df.loc[df.age > 30, "name"]
.iloc | picks rows and columns by their position | df.iloc[0]
.groupby | makes groups with the same value, so each can be summed up | df.groupby("city").price.mean()
.agg | several summaries at once | g.agg(total=("price", "sum"))
.apply | runs your own function on each row or group. Often slow | df.apply(f, axis=1)
.transform | a group result, written back to every row | g.price.transform("mean")
.assign | adds columns and gives a new table | df.assign(total=df.a + df.b)
.merge | joins two tables on a common column | a.merge(b, on="id")
.pivot | turns values of a column into new columns | df.pivot(index="day", columns="city")
.unstack | turns the inner row labels into columns | s.unstack()
.sort_values | sorts the rows by a column | df.sort_values("price")
.value_counts | how often does each value appear? | df.city.value_counts()
.isna | where is something missing? | df.isna().sum()
.dropna | throws away rows with gaps | df.dropna()
.fillna | fills the gaps | df.fillna(0)
.duplicated | marks rows that were there before | df.duplicated()
.drop_duplicates | keeps each row only once | df.drop_duplicates()
.drop | removes columns or rows | df.drop(columns="a")
.isin | is the value one of these? | df.city.isin(["Rome", "Oslo"])
.between | lies the value between two limits? | df.age.between(18, 30)
.query | filters rows with a short text | df.query("age > 30")
.cut | puts numbers into ranges | pd.cut(age, [0, 18, 65])
.to_datetime | turns text into real dates | pd.to_datetime("2026-01-31")
.to_numeric | turns text into numbers | pd.to_numeric(s, errors="coerce")
.dt | the door to parts of a date: day, month, hour | s.dt.month
.str | the door to text functions for a whole column | s.str.lower()
.shift | moves the values down by one row | s.shift(1)
.rolling | a window that slides over the rows | s.rolling(7).mean()
.set_index | makes a column the row label | df.set_index("day")
.reset_index | makes the row label a normal column again | df.reset_index()
.corr | the correlation between columns | df.corr()
.to_dict | turns it into a dict | s.to_dict()
.nlargest | the rows with the largest values | s.nlargest(3)
.memory_usage | how much memory does it need? | df.memory_usage(deep=True)
.fit | learns from the data. For a model this is the training | model.fit(X, y)
.predict | gives the model's answer for new data | model.predict(X_new)
.predict_proba | the chance of each class instead of only the winner | model.predict_proba(X)[:, 1]
.fit_transform | learns the rule from the data and applies it at once | scaler.fit_transform(X)
.fit_predict | learns and gives each row its group | KMeans(3).fit_predict(X)
.score | a quick grade: accuracy, or R squared for numbers | model.score(X_test, y_test)
.coef_ | the weights the model learned | model.coef_
.intercept_ | the starting value the model learned | model.intercept_
.feature_importances_ | how much each column helped the trees | model.feature_importances_
.components_ | the directions that were found | pca.components_
train_test_split | keeps some rows apart, for an honest test | train_test_split(X, y, random_state=0)
cross_val_score | tests a model several times on different parts of the data | cross_val_score(model, X, y, cv=5)
make_pipeline | puts steps in a row, so nothing leaks from the test data | make_pipeline(StandardScaler(), LogisticRegression())
StandardScaler | puts every column on the same scale: average 0, spread 1 | StandardScaler()
LinearRegression | the best straight line through the data | LinearRegression().fit(X, y)
LogisticRegression | a simple, strong model for yes or no | LogisticRegression().fit(X, y)
Ridge | a line with a leash: large weights cost something | Ridge(alpha=1)
RandomForestClassifier | many different trees that vote | RandomForestClassifier()
DecisionTreeClassifier | a tree of yes and no questions | DecisionTreeClassifier(max_depth=3)
KNeighborsClassifier | asks the nearest known examples | KNeighborsClassifier(5)
SVC | finds the widest street between two classes | SVC()
KMeans | finds k groups by moving k centres | KMeans(3)
PCA | finds the few directions with the most spread | PCA(2)
MLPClassifier | a small neural network | MLPClassifier((32,))
SimpleImputer | fills gaps, for example with the median | SimpleImputer(strategy="median")
TfidfVectorizer | turns texts into numbers; rare words count more | TfidfVectorizer()
load_digits | small pictures of handwritten digits, for practice | load_digits()
make_classification | makes practice data with classes | make_classification()
f1_score | one number for finding enough and being right | f1_score(y, p)
minimize | searches for the input with the smallest result | minimize(f, x0)
.ttest_ind | is the difference between two groups more than chance? | stats.ttest_ind(a, b)
.pvalue | how often chance alone would give a result like this | res.pvalue
.tensor | an array that can also run on a graphics card | torch.tensor([1., 2.])
.backward | works out which way to change each weight | loss.backward()
.step | changes the weights a little | optimizer.step()
.zero_grad | clears the old directions before the next round | optimizer.zero_grad()
.no_grad | says: only use the model, do not learn now | with torch.no_grad():
.parameters | all weights of the model | model.parameters()
.Linear | one layer: multiply by weights and add a bias | nn.Linear(4, 2)
.ReLU | keeps positive numbers and makes negative ones 0 | nn.ReLU()
.Sequential | layers one after another | nn.Sequential(...)
.softmax | turns scores into shares that add up to 1 | F.softmax(x, dim=-1)
.simplefilter | says what to do with warnings | warnings.simplefilter("ignore")
numpy | the library for fast numbers in grids, called np
np | short name for NumPy, the library for fast numbers in grids
pandas | the library for tables, called pd
pd | short name for pandas, the library for tables
sklearn | scikit-learn, the library with ready machine learning models
scipy | the library for science: statistics, optimising, signals
torch | PyTorch, the library for neural networks
re | the library for patterns in text (regular expressions)
json | the library for JSON, a text form for data
math | the library for simple maths
random | the library for chance
time | the library for clocks and waiting
datetime | dates and times
itertools | the library for clever loops
functools | the library for tools that work on functions
collections | extra containers such as Counter and deque
os | the library for files, folders and settings of the computer
rng | the random generator that was made above
def | makes a function: a recipe with a name
return | ends the function and hands back this value
for | repeats the lines below for every item
while | repeats the lines below as long as the condition is true
in | in a loop: take each item from. In a test: is it inside?
if | does the lines below only when the condition is true
elif | otherwise, if this is true
else | in all other cases
import | brings in a library, so you can use its tools
from | takes a part out of a library
as | gives it a short name
class | a plan for objects that belong together with their functions
try | tries the lines below. If something goes wrong, except takes over
except | what to do when it went wrong
finally | is done in every case, error or not
raise | stops with an error on purpose
with | opens something and closes it safely at the end
lambda | a tiny function without a name
yield | hands out one value, waits, and carries on from here
assert | checks that something is true and stops if it is not
break | leaves the loop at once
continue | jumps to the next round of the loop
pass | does nothing. It only holds the place
and | true only if both are true
or | true if at least one is true
not | turns true into false and the other way round
is | is it the very same thing? For None, use this one
None | nothing: there is no value
True | yes
False | no
async | a function that can wait without blocking others
await | waits here for the answer and lets others work meanwhile
global | uses the variable from outside the function
del | removes a name or an item
ValueError | the error for a value that makes no sense here
KeyError | the error for a name that is not in the dict
TypeError | the error for the wrong kind of thing
keepdims | keeps the shape as a table, so that it still fits in the next step
max_iter | the largest number of rounds it may try
key | the rule to sort or compare by
return_X_y | gives the data and the answers as two things
cv | into how many parts the data is cut for testing
ddof | 1 means: divide by n - 1, for a sample
n_init | how many times it starts again
max_depth | how many questions deep a tree may go
n_estimators | how many trees
axis | which direction: axis=0 goes down the columns, axis=1 goes along the rows
random_state | a fixed start for chance, so you get the same result every time
`,
op: String.raw`
== | asks: are both sides equal? | 3 == 3 is True
!= | asks: are both sides different? | 3 != 4 is True
<= | smaller or equal
>= | larger or equal
** | to the power of | 2 ** 3 is 8
// | divides and drops the rest | 7 // 2 is 3
% | the rest after dividing | 7 % 2 is 1
/= | divides and stores it again | x /= 2
@ | matrix multiplication: rows times columns | A @ B
+= | adds something to the value and stores it again | x += 1
-= | takes something away and stores it again | x -= 1
*= | multiplies and stores it again | x *= 2
:= | stores a value and uses it at the same time
-> | says what kind of value comes back. Only a note for people
= | gives the thing on the right a name on the left
< | smaller than
> | larger than
+ | adds numbers, or glues texts and lists together
- | subtracts
* | multiplies. In front of a list it unpacks the items
/ | divides
| | either one or the other. Between two tests on arrays: or
& | between two tests on arrays: and
~ | turns every True into False and the other way round
`,
sql: String.raw`
SELECT | says which columns you want to see
FROM | says which table to read
WHERE | keeps only the rows that pass the test
GROUP BY | puts rows with the same value together, so you can count or sum each group
HAVING | keeps only the groups that pass the test. WHERE is for rows, HAVING is for groups
ORDER BY | sorts the result
DESC | from large to small
ASC | from small to large
LIMIT | shows only so many rows
JOIN | puts two tables side by side where the condition fits
LEFT JOIN | keeps every row of the left table, also without a partner. Missing values become NULL
INNER JOIN | keeps only rows that have a partner in both tables
CROSS JOIN | every row with every row
ON | says which rows belong together
AS | gives a column or table a new name
AND | both must be true
OR | one of them is enough
NOT | the opposite
IN | is the value one of these?
BETWEEN | from here to there, both ends included
LIKE | fits a pattern. % stands for any text
IS NULL | is the value missing? You cannot use = for that
NULL | missing: nobody knows the value. It is not zero
DISTINCT | each value only once
COUNT | counts rows. COUNT(column) skips missing values
SUM | adds up
AVG | the average
MIN | the smallest
MAX | the largest
ROUND | rounds to so many places
CASE | chooses a value: when this, then that
WHEN | the condition inside CASE
THEN | the value if the condition is true
ELSE | the value in all other cases
END | the end of CASE
WITH | gives a query a name, so the next one can use it like a table
OVER | makes a window: look at other rows without squeezing them together
PARTITION BY | a separate window for each group
ROW_NUMBER | numbers the rows 1, 2, 3 in the window
RANK | places like in sport: equal values share a place and the next one is skipped
DENSE_RANK | places without gaps
LAG | the value from the row before
LEAD | the value from the row after
COALESCE | the first value that is not missing
NULLIF | makes NULL when both are equal. Useful against dividing by zero
CAST | turns a value into another kind
UNION ALL | puts the rows of two queries under each other
UNION | the same, but each row only once
EXISTS | is there at least one matching row?
EXCEPT | rows of the first query that are not in the second
INTERSECT | rows that are in both
CREATE TABLE | makes a new table
CREATE INDEX | makes a sorted list for quick searching, like the index of a book
CREATE VIEW | gives a query a name for good
INSERT INTO | adds rows
VALUES | the rows to add
UPDATE | changes rows
SET | says which column gets which value
DELETE | removes rows
PRIMARY KEY | the column that identifies each row
USING | join on the column that has this name in both tables
DROP | throws a table away
ALL | keeps repeated rows
EXPLAIN QUERY PLAN | shows how the database wants to find the answer, without running it
JULIANDAY | turns a date into a number of days, so you can subtract dates
EXPLAIN | shows how the database wants to find the answer
RECURSIVE | a query that calls itself, for trees and chains
STRFTIME | takes a part out of a date, such as the month
DATE | a date, or makes one from text
SUBSTR | a piece of a text
LENGTH | how many characters
UPPER | all letters large
LOWER | all letters small
ROWS | says which rows the window covers
PRECEDING | the rows before this one
CURRENT ROW | this row itself
* | all columns
`,
r: String.raw`
<- | gives the thing on the right a name. Read it as an arrow | x <- 5
|> | hands the result to the next step. Read it as: and then
%>% | the older pipe. Hands the result to the next step
c | puts values together into a vector | c(1, 2, 3)
function | makes a function | square <- function(x) x^2
library | loads a package | library(dplyr)
data.frame | makes a table | data.frame(a = 1:3)
tibble | a table that prints more neatly
mean | the average | mean(c(1, 2, 6)) is 3
sd | the standard deviation, the usual distance from the average
summary | a short overview
str | shows how a thing is built
filter | keeps only the rows that pass the test
select | keeps only these columns
mutate | adds or changes a column
arrange | sorts the rows
group_by | makes groups
summarise | makes one row per group
ggplot | starts a plot
aes | says which column goes to x, y or colour
geom_point | draws points
geom_line | draws a line
geom_col | draws bars
lm | fits a straight line | lm(y ~ x)
~ | is explained by. y ~ x reads: y depends on x
$ | takes one column out of a table | df$age
nrow | how many rows
ncol | how many columns
head | the first rows
paste | glues texts together
seq | a row of numbers with a step
sapply | runs a function on each item
ifelse | picks one of two values for each item
NA | a missing value
TRUE | yes
FALSE | no
set.seed | makes the random numbers repeatable
rnorm | random numbers from the bell curve
t.test | compares two averages
cor | the correlation between two columns
length | how many items
print | shows something
is.na | where is something missing?
factor | text with fixed groups
read.csv | reads a CSV file
`
};
