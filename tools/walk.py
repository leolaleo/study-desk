"""Explains a Python program the way a patient friend would: line by line, in plain words, with the real values.

The program is run once. For every line we remember what came out of it, so the explanation can say
"age gets 3,000 random numbers between 20 and 70. Now: 51.8, 33.5, 22.0, ..." and not only what the command is called.

  from walk import walk
  walk(code)  ->  [{"a": first line, "b": last line, "d": depth, "h": heading, "s": sentence, "n": value now, "i": inner steps, "o": output}]

tools/make_walks.py uses it for all lessons. The page also runs it in the browser for code that you change yourself."""
import ast, builtins, contextlib, io, re, sys

MODS = {"numpy": "fast calculations with many numbers at once", "pandas": "working with tables", "math": "mathematics, such as roots and logarithms", "random": "random numbers",
 "time": "clocks and waiting", "re": "finding patterns in text", "json": "reading and writing JSON, a common text form for data", "sqlite3": "a small database inside Python", "torch": "neural networks",
 "torch.nn": "the building blocks of neural networks", "torch.nn.functional": "ready-made steps for neural networks", "scipy": "science: statistics, optimisation, signals", "scipy.stats": "statistics",
 "matplotlib.pyplot": "drawing charts", "sklearn": "machine learning", "statistics": "simple statistics", "itertools": "clever ways to walk through lists", "collections": "special kinds of lists and dictionaries",
 "functools": "tools for working with functions", "hashlib": "fingerprints of data", "os": "files, folders and settings of the computer", "sys": "Python itself", "datetime": "dates and times", "pathlib": "paths of files and folders",
 "heapq": "always having the smallest item at hand", "string": "groups of letters and digits", "csv": "reading and writing CSV files", "logging": "keeping a diary of what a program does", "asyncio": "doing other things while waiting",
 "threading": "doing several things side by side", "concurrent.futures": "sharing work among several workers", "typing": "notes about which kind of value belongs where", "dataclasses": "small classes with little typing",
 "decimal": "exact decimal numbers, for example for money", "fractions": "exact fractions", "io": "files that only live in memory", "warnings": "switching warnings on or off", "copy": "real copies of things",
 "inspect": "looking inside functions", "ast": "reading Python code as data", "dis": "seeing the small steps behind Python code", "struct": "numbers as raw bytes", "bisect": "finding a place in a sorted list by halving",
 "contextlib": "helpers for the word with", "abc": "rules for classes", "enum": "fixed lists of choices", "unittest": "testing code", "secrets": "random values that nobody can guess", "base64": "writing bytes as plain letters",
 "zlib": "packing data", "gzip": "packing files", "urllib": "web addresses", "uuid": "unique numbers", "textwrap": "fitting text into lines", "difflib": "comparing texts", "operator": "signs such as + as functions",
 "tempfile": "files that disappear by themselves", "shutil": "copying and moving files", "argparse": "options typed behind a command", "gc": "tidying up memory", "tracemalloc": "measuring memory", "weakref": "names that do not keep a thing alive",
 "traceback": "error messages", "statsmodels": "statistics with full reports", "statsmodels.api": "statistics with full reports", "cProfile": "measuring where the time goes", "pstats": "reading such measurements", "graphlib": "putting jobs in the right order",
 "unicodedata": "letters of all languages", "html": "text for web pages", "pickle": "saving Python things to a file", "calendar": "months and weeks", "zoneinfo": "time zones", "types": "kinds of things in Python", "networkx": "networks of points and lines"}
CLS = {"LinearRegression": "draws the best straight line through the data", "LogisticRegression": "answers yes or no and says how likely it is", "Ridge": "draws a straight line, but keeps its numbers small", "Lasso": "draws a straight line and drops inputs that do not help",
 "ElasticNet": "a straight line that both shrinks and drops inputs", "SVC": "looks for the widest gap between two groups", "SVR": "a support vector model for numbers", "LinearSVC": "looks for the widest straight gap between two groups", "KMeans": "sorts points into groups, each around its own middle",
 "KNeighborsClassifier": "asks the nearest known examples", "KNeighborsRegressor": "takes the mean of the nearest known examples", "NearestNeighbors": "finds the nearest points", "DecisionTreeClassifier": "asks a chain of yes-or-no questions", "DecisionTreeRegressor": "asks a chain of yes-or-no questions and answers with a number",
 "RandomForestClassifier": "many decision trees that vote", "RandomForestRegressor": "many decision trees, and the mean of their answers", "ExtraTreesClassifier": "many very random trees that vote", "GradientBoostingClassifier": "small trees one after another, each repairs the mistakes so far", "GradientBoostingRegressor": "small trees one after another, each repairs the mistakes so far",
 "HistGradientBoostingClassifier": "a quick form of boosting: small trees one after another, each repairs the mistakes so far", "HistGradientBoostingRegressor": "a quick form of boosting: small trees one after another, each repairs the mistakes so far", "AdaBoostClassifier": "weak models one after another that look at the hard cases",
 "MLPClassifier": "a small neural network", "MLPRegressor": "a small neural network for numbers", "GaussianNB": "naive Bayes: quick and simple, treats each column alone", "MultinomialNB": "naive Bayes for counted words", "BernoulliNB": "naive Bayes for yes-or-no columns", "GaussianMixture": "describes the data as several bell-shaped heaps",
 "GaussianProcessRegressor": "draws a smooth curve and says how unsure it is", "PCA": "squeezes many columns into a few that keep most of the differences", "TruncatedSVD": "squeezes a large table into few columns", "NMF": "takes a table apart into a few building blocks", "TSNE": "draws many columns as a map with two axes",
 "StandardScaler": "brings each column to mean 0 and spread 1", "MinMaxScaler": "brings each column between 0 and 1", "RobustScaler": "scales columns without being fooled by extreme values", "OneHotEncoder": "turns words into columns of 0 and 1", "OrdinalEncoder": "turns words into numbers", "LabelEncoder": "turns names into numbers", "SimpleImputer": "fills empty cells",
 "PolynomialFeatures": "adds squares and products of the columns", "TfidfVectorizer": "turns texts into numbers: rare, telling words count more", "CountVectorizer": "turns texts into numbers by counting words", "HashingVectorizer": "turns texts into numbers without keeping a word list", "SelectKBest": "keeps the best columns", "ColumnTransformer": "treats different columns differently",
 "Pipeline": "several steps in a fixed order", "GridSearchCV": "tries all settings in a list and keeps the best", "RandomizedSearchCV": "tries random settings and keeps the best", "KFold": "cuts the data into parts, each is the test once", "StratifiedKFold": "cuts the data into parts with the same mixture", "GroupKFold": "keeps rows that belong together on one side", "TimeSeriesSplit": "always learns from the past and tests on later data",
 "GroupShuffleSplit": "a random split that keeps groups together", "DBSCAN": "finds crowded places and calls them groups", "AgglomerativeClustering": "joins the nearest points step by step to groups", "IsolationForest": "finds odd points: they are easy to cut off", "LocalOutlierFactor": "finds points in lonely places", "OneClassSVM": "learns what is normal", "CalibratedClassifierCV": "repairs chances that are too sure or too shy",
 "VotingClassifier": "several models that vote", "StackingClassifier": "a model that learns whom of the other models to trust", "DummyClassifier": "a model that only guesses, for comparison", "DummyRegressor": "always says the mean, for comparison", "Counter": "counts how often each thing appears", "defaultdict": "a dictionary that makes a start value by itself", "deque": "a row that is quick at both ends", "Path": "the path of a file or folder", "Decimal": "an exact decimal number",
 "Fraction": "an exact fraction", "partial": "a function with some inputs already filled in", "reduce": "melts a list into one value, two at a time", "accumulate": "adds up and keeps every step", "combinations": "all ways to pick some, order does not matter", "permutations": "all orders", "product": "every one with every other", "lru_cache": "remembers earlier answers",
 "train_test_split": "divides the data into a part for learning and a part for the test", "cross_val_score": "tests a model several times, each time on another part", "make_pipeline": "puts steps in a row", "load_digits": "small pictures of handwritten digits", "load_iris": "measurements of 150 flowers", "load_breast_cancer": "measurements of cells, harmless or not", "load_wine": "measurements of 178 wines", "load_diabetes": "data of 442 patients",
 "make_classification": "makes practice data with groups", "make_regression": "makes practice data with a number to predict", "make_blobs": "makes practice data in round heaps", "make_moons": "makes practice data in two half moons", "make_circles": "makes practice data in two rings", "dataclass": "writes the boring parts of a class for you", "ThreadPoolExecutor": "several workers that share the work", "Random": "a private source of chance", "Image": "pictures", "namedtuple": "a small row whose places have names"}
HINT = {"X": "«X» is the usual name for what a model may look at: one row for each example, one column for each fact.", "y": "«y» is the usual name for the right answers, the thing we want to predict.", "n": "«n» is the usual name for “how many”.", "df": "«df» is short for data frame, a table in pandas.",
 "Xtr": "«tr» stands for training, «te» for test.", "Xa": "The part with a is for learning, the part with b is for the test.", "lr": "«lr» stands for learning rate: how large each step is.", "eps": "«eps» is the usual name for a very small number."}
VERB = r"(draws|answers|looks|sorts|asks|finds|describes|squeezes|brings|turns|adds|keeps|tries|joins|learns|fills|treats|scales|repairs|takes|always|cuts|counts|tests|divides|drops|makes|writes|remembers|melts|says)\\b"
W2N = {ast.Add: "+", ast.Sub: "-", ast.Mult: "x", ast.Div: "/"}

class Skip(Exception): pass

def fmt(x, k=3):
    if isinstance(x, bool) or type(x).__name__ in ("bool", "bool_"): return "yes (True)" if x else "no (False)"
    if type(x).__module__ == "numpy" and hasattr(x, "item") and getattr(x, "ndim", 0) == 0: x = x.item()
    if isinstance(x, int): return f"{x:,}" if abs(x) < 10 ** 15 else f"{x:.3g}"
    if isinstance(x, float):
        if x != x: return "nan (no value)"
        if x in (float("inf"), float("-inf")): return "endless" if x > 0 else "minus endless"
        if x == int(x) and abs(x) < 1e9: return f"{x:,.1f}" if abs(x) < 1000 else f"{x:,.0f}"
        return f"{x:.{k}g}" if abs(x) < 1000 and abs(x) >= 1e-4 else f"{x:,.0f}" if 1000 <= abs(x) < 1e9 else f"{x:.1e}"
    if isinstance(x, complex): return f"{x:.2f}"
    if isinstance(x, str): s = x.replace("\n", " / "); return f"“{s if len(s) < 42 else s[:39] + '...'}”"
    if isinstance(x, bytes): return repr(x if len(x) < 20 else x[:17]) + ("..." if len(x) >= 20 else "")
    if x is None: return "nothing (None)"
    return None

def short(x):
    f = fmt(x)
    if f: return f.replace("yes (True)", "yes").replace("no (False)", "no").replace("nothing (None)", "nothing").replace("nan (no value)", "empty")
    if isinstance(x, (list, tuple)): return ("[" if isinstance(x, list) else "(") + ", ".join(short(a) for a in list(x)[:4]) + (", ..." if len(x) > 4 else "") + ("]" if isinstance(x, list) else ")")
    if isinstance(x, dict): return "{" + ", ".join(f"{short(a)}: {short(b)}" for a, b in list(x.items())[:3]) + (", ..." if len(x) > 3 else "") + "}"
    if isinstance(x, (set, frozenset)): return "{" + ", ".join(sorted((short(a) for a in list(x)[:200]))[:5]) + (", ..." if len(x) > 5 else "") + "}"
    n = type(x).__name__
    if n in ("Timestamp", "datetime", "date", "Period"): return str(x)[:16].replace(" 00:00", "")
    if n == "ndarray": return "[" + ", ".join(short(a) for a in x.ravel()[:4].tolist()) + (", ..." if x.size > 4 else "") + "]"
    if hasattr(x, "__dataclass_fields__"): r = repr(x); return r if len(r) < 60 else r[:57] + "..."
    return f"a {n}"

def many(n, w): return f"{n:,} {w if n == 1 else w + 's'}"

def value(v):
    """a value in words, short enough to read"""
    try: return value_(v)
    except Exception: return None

def value_(v):
    n, mod = type(v).__name__, type(v).__module__ or ""
    f = fmt(v, 4)
    if f: return f
    if n == "ndarray":
        if v.dtype == object: return f"{many(v.size, 'thing')}: " + ", ".join(short(a) for a in v.ravel()[:4])
        k = "yes or no" if v.dtype == bool else "number"
        if v.size == 0: return "an empty row of numbers"
        if v.ndim == 0: return fmt(v.item(), 4) or "one value"
        if v.ndim == 1:
            s = ", ".join(short(a) for a in v[:5].tolist()) + (", ..." if v.size > 5 else "")
            if v.dtype.kind in "US": return f"{many(v.size, 'text')}: {s}"
            return f"{many(v.size, 'answer') if k != 'number' else many(v.size, 'number')}: {s}" + (f" ({v.mean():.0%} yes)" if k != "number" else "")
        if v.ndim == 2: return f"a table with {many(v.shape[0], 'row')} and {many(v.shape[1], 'column')}. First row: " + ", ".join(short(a) for a in v[0][:5].tolist()) + (", ..." if v.shape[1] > 5 else "")
        return f"{v.size:,} numbers in a block of " + " x ".join(map(str, v.shape))
    if n == "DataFrame":
        c = [str(a) for a in v.columns]; s = f"a table with {many(len(v), 'row')} and {many(len(c), 'column')}: " + ", ".join(c[:6]) + (", ..." if len(c) > 6 else "")
        return s + (". First row: " + ", ".join(short(a) for a in v.iloc[0].tolist()[:6]) if len(v) else "")
    if n == "Series":
        if v.index.dtype == object or n and str(v.index.dtype).startswith("str"): return f"{many(len(v), 'value')}: " + ", ".join(f"{a}: {short(b)}" for a, b in list(v.items())[:4]) + (", ..." if len(v) > 4 else "")
        return f"a column with {many(len(v), 'value')}: " + ", ".join(short(a) for a in v.tolist()[:5]) + (", ..." if len(v) > 5 else "")
    if n in ("csr_matrix", "csr_array", "csc_matrix", "coo_matrix"): return f"a table with {many(v.shape[0], 'row')} and {many(v.shape[1], 'column')}, mostly zeros"
    if n in ("Tensor", "Parameter") and hasattr(v, "shape"): return f"numbers in the shape {tuple(v.shape)}"
    if isinstance(v, dict):
        if not v: return "empty so far"
        return f"{many(len(v), 'pair')}: " + ", ".join(f"{short(a)}: {short(b)}" for a, b in list(v.items())[:4]) + (", ..." if len(v) > 4 else "")
    if isinstance(v, (list, tuple, set, frozenset)) or n == "deque":
        if not len(v): return "empty so far"
        L = list(v)[:5] if not isinstance(v, (set, frozenset)) else sorted(v, key=str)[:5]
        return (many(len(v), "thing") + ": " if len(v) > 2 else "") + ", ".join(short(a) for a in L) + (", ..." if len(v) > 5 else "")
    if n == "range": return f"counts from {v.start} to {v.stop - 1}" if v.step == 1 else None
    if mod.startswith("sklearn"):
        kind = n if n != "Pipeline" else "chain: " + " then ".join(type(a[1]).__name__ for a in v.steps)
        fitted = any(k.endswith("_") and not k.startswith("_") for k in vars(v)) or n == "Pipeline" and any(k.endswith("_") and not k.startswith("_") for k in vars(v.steps[-1][1] or v))
        if n == "Bunch": return "a box with " + ", ".join(list(v.keys())[:5])
        return f"a model that has learned ({kind})" if fitted and hasattr(v, "predict") else f"ready, has learned ({kind})" if fitted else f"new, has learned nothing yet ({kind})"
    if n in ("Timestamp", "datetime", "date", "timedelta", "Timedelta", "PosixPath", "Decimal", "Fraction"): return str(v)
    if n == "DatetimeIndex": return f"{many(len(v), 'date')}: " + ", ".join(str(a)[:10] for a in v[:3]) + ("..." if len(v) > 3 else "")
    if hasattr(v, "__dataclass_fields__") or n.endswith("Result"): r = re.sub(r"np\.\w+\(([^)]*)\)", r"\1", repr(v)); return r if len(r) < 110 else r[:107] + "..."
    return None

# ---------- the words for the commands. {0} {1} are the inputs, {o} is what stands before the dot, [..] is left out when the input is missing ----------
T = {}
def add(s):
    for l in s.strip().split("\n"):
        k, v = l.split(" | ", 1)
        for x in k.split(): T[x] = v
add("""
len | the number of things in {0}
sum | everything in {0} added up
max | the largest of {*}
min | the smallest of {*}
abs .abs .absolute .fabs | {0} without the minus sign: only the size counts
round | {0}, rounded[ to {1} digits after the point]
.round | {o}, rounded[ to {0} digits after the point]
sorted | {0} in order. The old one stays as it is
list | {0} as a list
set | {0} as a set: each thing only once
tuple | {0} as a fixed row
dict | a dictionary, that is names with their values
int | {0} as a whole number
float | {0} as an ordinary number with a point
str | {0} as text
bool | {0} as yes or no
zip | {*} side by side: the first with the first, the second with the second
enumerate | the items of {0} together with their number[, counting from {1}]
reversed | {0} from back to front
map | the function {0} used on each item of {1}
filter | only those of {1} that pass the test {0}
any | the answer to: is at least one of {0} true?
all | the answer to: are all of {0} true?
isinstance | the answer to: is {0} of the kind {1}?
type | what kind of thing {0} is
next | the next item of {0}[, or {1} if there is none left]
iter | a finger on the first item of {0}, ready to walk through it
ord | the number that stands for the letter {0}
chr | the letter with the number {0}
hash | a number that stands for {0}
id | the place of {0} in memory
divmod | how often {1} fits into {0}, and what is left
pow | {0} to the power of {1}
open | the opened file {0}
input | what the person types
callable | the answer to: can {0} be called like a function?
getattr | the part {1} of {0}
vars | everything that {0} knows, as a dictionary
exec | runs the text {0} as Python code
eval | works out the text {0} as Python code
repr | {0} the way you would type it
format | {0} as text in the form {1}
slice | a cut-out from {0} to {1}
.default_rng | a source of random numbers
.RandomState | a source of random numbers
.seed | a fixed starting point for chance: everybody gets the same random numbers
.mean | the mean (average) of {o|0}{axis}
.average | the mean of {0}[, with the weights {weights}]
.median | the middle value of {o|0}{axis}: half are smaller, half are larger
.std | how far the values in {o|0} usually lie from their mean{axis}
.var | the spread of {o|0}, squared{axis}
.sum | everything in {o|0} added up{axis}
.prod | everything in {o|0} multiplied{axis}
.max .amax | the largest value in {o|0}{axis}
.min .amin | the smallest value in {o|0}{axis}
.argmax | the place where {o|0} is largest{axis} (counting starts at 0)
.argmin | the place where {o|0} is smallest{axis} (counting starts at 0)
.idxmax | the name of the row where {o} is largest
.idxmin | the name of the row where {o} is smallest
.argsort | the order: which place comes first if {o|0} is sorted from small to large
.sort | {o|0} put in order
.lexsort | the order when sorting by several things
.cumsum | the running total of {o|0}: after each value, the sum so far
.cumprod | the running product of {o|0}
.diff | the steps in {o|0}: each value minus the one before
.exp | e (about 2.718) to the power of {0}: always above 0, grows very fast
.expm1 | e to the power of {0}, minus 1
.log | the logarithm of {0}: turns times into plus and tames large numbers
.log1p | the logarithm of 1 + {0}, which also works for 0
.log2 | how often you must halve {0} until 1 is left
.log10 | how many zeros {0} has, roughly (the power of ten)
.sqrt | the square root of {0}
.square | {0} times itself
.sin | the sine of {0}: a wave between -1 and 1
.cos | the cosine of {0}: a wave between -1 and 1
.tanh | {0} squeezed between -1 and 1
.arctan2 | the angle to the point with height {0} and width {1}
.sign | only the sign of {0}: -1, 0 or 1
.floor | {0} rounded down
.ceil | {0} rounded up
.hypot | the straight distance for the sides {0} and {1}
.clip | {o|0}, cut off so that nothing is outside the limits
.where | one value for each place: {1} where «{0c}» is true, otherwise {2}
.select | for each place the first rule that fits
.maximum | place by place the larger one of {0} and {1}
.minimum | place by place the smaller one of {0} and {1}
.array .asarray | {0} as a NumPy array, so that we can calculate with all numbers at once
.arange | whole numbers in a row{arange}
.linspace | {2} numbers, evenly spread from {0} to {1}
.logspace .geomspace | {2} numbers between {0} and {1}, each the same factor larger
.zeros | a block of zeros in the size {0}, to be filled later
.ones | a block of ones in the size {0}
.full | a block in the size {0}, filled with {1}
.empty | an empty block in the size {0}
.eye .identity | a square table with ones from corner to corner and zeros elsewhere (size {0})
.zeros_like | zeros in the same size as {0}
.ones_like | ones in the same size as {0}
.full_like | {1} everywhere, in the same size as {0}
.diag | the values on the line from corner to corner of {0}
.reshape | the same numbers as in {o|0}, arranged in another shape: {rest}
.ravel .flatten | {o|0} as one long row
.transpose | {o|0} with its directions swapped
.swapaxes | {o|0} with two directions swapped
.squeeze | {o|0} without needless brackets
.expand_dims | {0} with one more direction
.concatenate | {0} joined end to end
.vstack | {0} on top of each other, as rows
.hstack | {0} next to each other
.column_stack | {0} next to each other, as the columns of one table
.stack | {0} stacked into one block
.append | {0} with {1} at the end
.tile | {0} repeated as a pattern, {1} times
.repeat | each item of {0} repeated {1} times
.roll | {0} moved along by {1}. What falls off at the end comes back in front
.flip | {0} turned around
.unique | the different values in {o|0}, each once
.bincount | how often each number appears in {0}: first the zeros, then the ones, ...
.histogram | how many values of {0} fall into each drawer
.digitize | the drawer into which each value of {0} falls
.searchsorted | the place where {1} would fit into the sorted row {0}
.percentile | the value below which {1} percent of {0} lie
.quantile | the value below which this share of {o|0} lies: {0|1}
.corrcoef | how strongly {0} and {1} go together: 1 fully, 0 not at all, -1 in opposite directions
.cov | how {0} spreads and moves together, as a small table
.dot | {o|0} times {1|0}, multiplied pair by pair and added up
.matmul | {0} times {1} as matrices
.outer | a table: each value of {0} times each value of {1}
.einsum | multiplies and adds up along the letters {0}
.norm | the length of {0}{axis}
.inv | the reverse of the matrix {0}: it undoes what the matrix does
.pinv | the best possible reverse of {0}
.det | how much {0} enlarges areas (the determinant)
.solve | the unknown numbers that make the equations {0} times ? = {1} come true
.lstsq | the best numbers for {0} times ? = {1}: the sum of the squared errors is as small as possible
.svd | {0} taken apart into turning, stretching, turning
.eig .eigh .eigvals .eigvalsh | the directions that {0} only stretches, and by how much
.qr | {0} taken apart into directions at right angles
.cholesky | the “square root” of the matrix {0}
.matrix_rank | how many truly different directions are in {0}
.polyfit | the numbers of the best curve through {0} and {1} (degree {2})
.polyval | the height of the curve {0} at {1}
.interp | the values at {0}, read off the straight lines between known points
.convolve | {1} slid along {0}: multiply, add up, go one further
.cross | an arrow at a right angle to {0} and {1}
.trapezoid .trapz | the area under the curve {0}
.isnan | the answer, value by value: is it empty?
.isfinite | the answer, value by value: is it an ordinary number?
.isclose .allclose | the answer to: are {0} and {1} the same, apart from tiny rounding errors?
.isin | the answer, value by value: is {o|0} one of {0|1}?
.any | the answer to: is at least one true in {o|0}?{axis}
.all | the answer to: are all true in {o|0}?{axis}
.nonzero .flatnonzero .argwhere | the places where {0} is not zero
.meshgrid | all points of a grid from {0} and {1}
.triu | {0}, but everything below the corner line is 0
.tril | {0}, but everything above the corner line is 0
.fft .rfft | how strong each rhythm is in {0}
.rfftfreq .fftfreq | which rhythm (how many waves per time) belongs to each result
.astype | {o} turned into another kind: {0}
.tolist | {o} as an ordinary list
.item | {o} as an ordinary number
.copy .deepcopy | a separate copy of {o|0}, so that the first one stays safe
.view | {o} seen in another shape
.normal .randn .standard_normal | {size}random numbers in a bell shape: most lie near {0=0}, usually about {1=1} away
.uniform | {size}random numbers between {0=0} and {1=1}, every value equally likely
.random .rand | {size0}random numbers between 0 and 1
.integers .randint .randrange | {size}random whole numbers{ints}
.choice .choices | {size}random picks from {0}
.sample | {1|0} random picks from {0|o}, nothing twice
.shuffle | {0} in random order
.permutation | {0} in random order
.exponential .expovariate | {size}random waiting times: many short ones, few long ones[ (mean {0})]
.poisson | {size}random counts, {0} on average, like calls in an hour
.binomial | {size}random counts of hits: {0} tries, each succeeds with a chance of {1}
.beta .betavariate | {size}random chances between 0 and 1, shaped by {0} and {1}
.gamma | {size}random numbers above 0 with a long tail
.lognormal | {size}random numbers above 0: many small ones, few very large ones
.multivariate_normal | {size}random points in a cloud around {0}
.dirichlet | random shares that add up to 1
.laplace | {size}random numbers with a sharp peak at {0=0}
.multinomial | how often each case comes up in {0} tries
.gauss | a random number near {0}, usually about {1} away
.fit | {o} after learning from {*}
.predict | the answers of the model {o} for {0}
.predict_proba | how likely the model {o} finds each answer, for {0}
.score | the mark of the model {o} on {0}: 1.0 would be perfect
.transform | {0} changed by {o}, with what it learned before
.fit_transform | {0}, changed by {o} after learning how
.fit_predict | the group or answer for each row of {0}, found by {o}
.decision_function | how far each row of {0} lies on one side or the other
.get_feature_names_out | the names of the columns that {o} made
.DataFrame | a table (data frame) from {0}
.Series | one column of a table from {0}
.read_csv | the table from the file {0}
.to_csv | the table {o} as a CSV text or file
.head | the first rows of {o}
.tail | the last rows of {o}
.groupby | {o}, sorted into heaps by {0}
.agg .aggregate | for each heap of {o} the wanted numbers: {0}
.merge | {o|0} and {0|1} joined where the key is the same[ (key: {on})]
.join | {join}
.sort_values | {o} sorted[ by {0}]
.sort_index | {o} sorted by its row names
.reset_index | {o} with new row numbers 0, 1, 2, ...
.set_index | {o} with {0} as the names of the rows
.value_counts | how often each value appears in {o}, the most frequent first
.nunique | how many different values {o} has
.dropna | {o} without the rows that have empty cells
.fillna | {o} with the empty cells filled by {0}
.isna .isnull | the answer, cell by cell: is it empty?
.notna | the answer, cell by cell: is there something in it?
.duplicated | the answer, row by row: was this one already there before?
.drop_duplicates | {o} without repeated rows
.drop | {o} without {0|columns}
.rename | {o} with new names
.assign | {o} with new or changed columns
.apply | the function {0} used on each part of {o}
.map | each value of {o} replaced with the help of {0}
.pivot .pivot_table | {o} turned into a wide table: groups become columns
.melt | {o} turned into a long table: columns become rows
.stack_ | {o} stacked
.unstack | {o} with one level of row names turned into columns
.crosstab | a table that counts {0} against {1}
.cut | {0} sorted into drawers with the borders {1}
.qcut | {0} sorted into drawers with equally many values
.to_datetime | {0} as real dates, so that one can calculate with them
.date_range | a row of dates from {0}[, {periods} of them]
.Timestamp | the moment {0}
.Timedelta .timedelta | a length of time
.to_numeric | {0} as numbers
.rolling | a window that slides over {o}, {0} values wide
.expanding | everything in {o} up to each row
.ewm | a mean of {o} in which old values fade
.shift | {o} moved down by {0=1}: next to each row stands the one before
.pct_change | the change from row to row in percent
.resample | {o} sorted into time steps: {0}
.between | the answer, row by row: is it between {0} and {1}?
.query | only the rows of {o} where {0}
.nlargest | the {0} largest of {o|1}
.nsmallest | the {0} smallest of {o|1}
.describe | a short description of {o}: mean, spread, smallest, largest
.memory_usage | how much memory {o} needs
.to_dict | {o} as a dictionary
.to_string | {o} as text
.to_numpy | the bare numbers of {o}
.interpolate | {o} with the holes filled along a straight line
.explode | {o} with one row for each item of a list
.corr | how strongly the columns of {o} go together
.get_dummies | {0} as columns with 0 and 1, one for each word
.filter | only the wanted part of {o}
.items | the pairs of {o}: name and value
.keys | the names in {o}
.values | the values in {o}, without their names
.get | what {o} has under {0}. If there is nothing, {1=nothing (None)}
.setdefault | what {o} has under {0}. If there is nothing yet, {1} is put there first
.pop | {o} loses one item, and we get it
.popleft | the first item of {o}. It leaves the row
.index | the place of {0} in {o}
.count | how often {0} appears in {o}
.most_common | the most frequent things in {o}[, the first {0}]
.split | {o} cut into pieces[ at each {0}]
.rsplit | {o} cut into pieces from the right[ at {0}]
.partition | {o} cut at the first {0}: before, the sign, after
.splitlines | the lines of {o}
.strip | {o} without spaces at both ends
.lstrip | {o} without signs at the left end
.rstrip | {o} without signs at the right end
.lower .casefold | {o} in small letters
.upper | {o} in capital letters
.title .capitalize | {o} with a capital letter at the start
.replace | {o} with {0} replaced by {1}
.startswith | the answer to: does {o} begin with {0}?
.endswith | the answer to: does {o} end with {0}?
.find | the place where {0} begins in {o}, or -1
.isdigit | the answer to: are there only digits in {o}?
.isalpha | the answer to: are there only letters in {o}?
.zfill | {o} with zeros in front, {0} signs long
.rjust .ljust .center | {o} filled up with spaces to {0} signs
.encode | {o} as bytes, the raw form in the computer
.decode | the bytes {o} as text again
.hex .hexdigest | the fingerprint {o} written with digits and letters
.sha256 .md5 .blake2b .sha1 | a fingerprint of {0}: the smallest change gives quite another one
.findall | all pieces of {1} that fit the pattern {0}
.search | the first place in {1} that fits the pattern {0}, or nothing
.match .fullmatch | the answer to: does {1} fit the pattern {0}?
.sub | {2} with everything that fits the pattern {0} replaced by {1}
.finditer | all places in {1} that fit the pattern {0}
.group | the piece of text that was found[: part {0}]
.groups | all pieces that stand in brackets in the pattern
.compile | the pattern {0}, prepared for use
.loads | the JSON text {0} as Python lists and dictionaries
.dumps | {0} as JSON text
.load | the content of the file {0}
.StringIO | a file made of the text {0}, only in memory
.BytesIO | a file made of bytes, only in memory
.read_text | the whole text of the file {o}
.write_text | {0} written into the file {o}
.read | the content of {o}
.write | {0} written into {o}
.exists | the answer to: is {o} there?
.glob | all files in {o} that fit {0}
.perf_counter .time .monotonic | the time right now, for measuring
.sleep | a pause of {0} seconds
.now .today .utcnow | the time right now
.strftime | the date {o} as text in the form {0}
.strptime | the text {0} as a date
.isoformat | the date {o} as text
.isocalendar | the year and week of {o}
.fromisoformat | the text {0} as a date
.getsizeof | how many bytes {0} needs
.connect | an open line to the database {0}
.execute | the SQL command {0} carried out
.executemany | the SQL command {0} carried out for each row
.fetchall | all rows of the answer
.fetchone | the first row of the answer
.commit | the changes saved for good
.heappush | {1} put into the heap {0}. The smallest stays on top
.heappop | the smallest item of the heap {0}. It leaves the heap
.heapify | {0} arranged so that the smallest is on top
.bisect .bisect_left .bisect_right .insort | the place where {1} fits into the sorted list {0}
.gcd | the largest number that divides both {0} and {1}
.comb | how many ways there are to pick {1} out of {0}
.factorial | {0} x {0} minus 1 x ... x 1
.ttest_ind | the test: could the difference between {0} and {1} be chance?
.ttest_rel | the test for pairs: could the changes from {0} to {1} be chance?
.ttest_1samp | the test: could the mean of {0} be {1} in truth?
.mannwhitneyu | the test by ranks: does {0} usually lie higher or lower than {1}?
.chi2_contingency | the test: do rows and columns of {0} have to do with each other?
.binomtest | the test: {0} hits in {1} tries, could that be chance?
.pearsonr .spearmanr | how strongly {0} and {1} go together, and how sure that is
.linregress | the best straight line through {0} and {1}
.cdf | the chance for a value up to {0}
.sf | the chance for a value above {0}
.pdf .pmf | how likely the value {0} is
.ppf | the value below which the share {0} lies
.rvs | random values of this kind
.minimize | the input at which {0} becomes smallest, starting the search at {1}
.curve_fit | the numbers with which the curve {0} fits best to {1} and {2}
.pairwise_distances .cdist .pdist | how far every point is from every other
.partial_fit | {o} after learning a bit more from {*}
.setdiff1d | the values of {0} that are not in {1}
.intersect1d | the values that are both in {0} and in {1}
.take .take_along_axis | the values of {0} at the places {1}
.put | something stored in {o}
.unravel_index | place number {0} as row and column
.sliding_window_view | all windows of {1} neighbours in {0}
.fill_diagonal | {1} on the line from corner to corner
.logaddexp | two chances added up while staying in logarithms
.nan_to_num | {0} with empty values replaced
.count_nonzero | how many are not zero in {0}
.compress .deflate | {0} packed small
.decompress | {0} unpacked
.simplefilter .filterwarnings | warnings switched off or on
.format | {o} with its gaps filled
.isoweekday .weekday | the number of the weekday of {o}
.pad | {0} with an edge around it
.allequal | the same
.to_records | rows
.as_integer_ratio | {o} as a fraction of two whole numbers
.bit_length | how many zeros and ones {o} needs
.combine_first | {o}, with its holes filled from {0}
.merge_asof | {0} and {1} joined at the nearest earlier time
.iterrows .itertuples | the rows of {o}, one after the other
.transform_ | each value of its group
.rank | the place of each value if {o} is sorted
.mode | the most frequent value
.product | everything multiplied
.kurtosis .skew | how lopsided or how long-tailed {o|0} is
.hsv_to_rgb .rgb_to_hsv | a colour in another form
Counter | how often each thing appears in {0}
defaultdict | a dictionary that starts missing names by itself with {0}
deque | {0} as a row that is quick at both ends
combinations .combinations | all ways to pick {1} out of {0}
permutations .permutations | all orders of {0}
product .product_ | every item of one with every item of the other
accumulate .accumulate | {0} added up step by step, every step is kept
reduce .reduce | {1} melted into one value with {0}
partial .partial | the function {0} with some inputs already filled in
Path | the path {0}
Decimal | {0} as an exact decimal number
Fraction | {0} as an exact fraction
train_test_split | the data divided by chance into a part for learning and a part for the test
cross_val_score | several test marks for the model: each time another part of the data is the test
make_pipeline Pipeline | a chain of steps that always run in this order
load_digits | small pictures of handwritten digits, 8 x 8 points each
load_iris | the measurements of 150 flowers of three kinds
load_breast_cancer | measurements of cells from 569 people, with the finding
load_wine | measurements of 178 wines
load_diabetes | measurements of 442 patients
make_classification | practice data: rows that belong to groups
make_regression | practice data: rows with a number to predict
make_blobs | practice data: points in round heaps
make_moons | practice data: points in the shape of two half moons
make_circles | practice data: points in two rings
accuracy_score | the share of right answers
f1_score | the F1 score: one mark for “found” and “right” together
precision_score | how many of the alarms were right
recall_score | how many of the real cases were found
roc_auc_score | the AUC: how well the model sorts, 0.5 is guessing and 1.0 is perfect
average_precision_score | how clean the top of the list is
mean_absolute_error | how far the guesses are off on average
mean_squared_error | the mean of the squared errors
r2_score | how much of the differences the model explains, 1.0 is everything
log_loss | the price for wrong and overconfident chances
confusion_matrix | a table: what it really was against what the model said
silhouette_score | how clearly the groups are separated, 1.0 is best
adjusted_rand_score | how well two groupings agree, 1.0 is the same
brier_score_loss | the mean squared error of the chances
minimize .fmin | the input at which {0} becomes smallest
curve_fit | the numbers with which the curve {0} fits best
norm | the bell curve
sqrt | the square root of {0}
exp | e (about 2.718) to the power of {0}
log | the logarithm of {0}
log2 | how often you must halve {0} until 1 is left
sin | the sine of {0}
cos | the cosine of {0}
mean | the mean of {0}
median | the middle value of {0}
stdev pstdev | how far {0} usually lies from its mean
factorial | {0} multiplied by all whole numbers below it
comb | how many ways there are to pick {1} out of {0}
ttest_ind | the test: could the difference between {0} and {1} be chance?
binomtest | the test: {0} hits in {1} tries, could that be chance?
find_peaks | the places of the peaks in {0}
datetime | the date {*}
date | the date {*}
timedelta | a length of time
range | {range}
.normalize | {0} in its standard form
.parameters .named_parameters | all numbers that {o} can learn
.getvalue | everything that was written into {o}
.AdamW .Adam .SGD | an optimiser: it changes the weights step by step
.uint8 | whole numbers from 0 to 255
.float32 .float16 | decimal numbers with less room, so they are quicker but coarser
.tz_convert .astimezone | {o} shown in the time zone {0}
.json_normalize | nested data {0} spread out into a flat table
export_text | the questions of the tree {0} as text
.to | {o} moved or changed to {0}
.sobel .gaussian_filter gaussian_filter uniform_filter | {0}, changed by looking at the neighbours of each point
.mkdtemp .TemporaryDirectory | a new empty folder for a short time
.ArgumentParser | a reader for the options behind a command
.parse_args | the options as values
.fsum | the exact sum of {0}
field | a rule for one field of the class
.walk | all parts of {0|o}, one after the other
.Profile | a stopwatch for every function
.gather | waits for several things at the same time
.getrefcount | how many names point to {0}
.unpack | the bytes {1} read as numbers
.pack | numbers written as bytes in the form {0}
.get_close_matches | the words that look most like {0}
.concat | the tables {0} joined under each other
.rfind | the last place of {0} in {o}
NormalDist | a bell curve[ around {0}][ with the spread {1}]
.chisquare | the test: do the counts {0} fit to what was expected?
make_friedman1 | practice data with a bent pattern
.toarray | {o} as an ordinary table
.Linear | a layer that multiplies by weights: {0} numbers in, {1} out
.relu | {0}, with everything below 0 set to 0
.array_split .hsplit .vsplit | {0} cut into {1} parts
.finfo .iinfo | the limits of this kind of number
.degrees .rad2deg | the angle {0} in degrees
.radians .deg2rad | the angle {0} in the unit that mathematicians use
.label | neighbouring points of {0} counted as one thing each
.arcsin .arccos .arctan | the angle that belongs to {0}
.ptp | the distance from the smallest to the largest in {0}
.cond | how touchy the equations of {0} are: large means small mistakes grow
.irfft .ifft | the line put together again from its rhythms
.token_hex | a random text that nobody can guess
ZoneInfo | the time zone {0}
bin | {0} written with zeros and ones
hex | {0} written with the digits 0 to 9 and a to f
KNNImputer | a new «KNNImputer»: it fills empty cells with the mean of the nearest rows
make_column_transformer | a step that treats different columns differently
milp linprog | the best solution within the given limits
.no_grad .inference_mode | a mode in which nothing is noted for learning, which saves time
.escape | {0} with special signs made harmless
.getLogger | the diary of the program with the name {0}
.cache_info | how often the memory could help
.maketrans | a table that says which sign becomes which
.translate | {o} with each sign exchanged as the table {0} says
.removesuffix | {o} without the ending {0}
.removeprefix | {o} without the beginning {0}
.isqrt | the whole part of the square root of {0}
.lcm | the smallest number that both can divide
.stdev .pstdev | how far {0} usually lies from its mean
pairwise | neighbouring pairs from {0}
chain .chain | the items of {*}, one after the other
islice .islice | only some items of {0}
.date | only the day of {o|0}, without the time
.total_seconds | {o} in seconds
.day_name | the name of the weekday of {o}
.permuted | {0} in random order
.gumbel .zipf .weibull .pareto .triangular .chisquare_ .standard_t | {size}random numbers with a special shape
.staged_predict_proba .staged_predict | the answers after each tree
.log_prob .logpdf | the logarithm of how likely the value {0} is
.mod .fmod | what is left when {0} is divided by {1}
.gradient | the slope of {0} at each place
.piecewise | different rules for different ranges
.trace | the sum of the values from corner to corner of {0}
.subtract | {0} minus {1}
.add_ | {0} plus {1}
.multiply | {0} times {1}, place by place
.divide | {0} divided by {1}, place by place
.power | {0} to the power of {1}
.logical_and | is both true, place by place?
.logical_or | is at least one true, place by place?
.logical_not | the opposite, place by place
.block .kron | small blocks put together to a large table
.atleast_2d | {0} as a table
.broadcast_to | {0} stretched to the size {1}, without using more memory
.real | the ordinary part of {o|0}
.triu_indices .tril_indices .diag_indices | the places on one side of the corner line
.nanmean | the mean of {0}, empty values left out
.nansum | the sum of {0}, empty values left out
.nanmax .nanmin | the extreme value of {0}, empty values left out
.cummax | the largest value so far, row by row
.cumcount | the number of the row within its heap
.size | how many rows are in each heap of {o}
.first | the first row of each heap of {o}
.last | the last row of each heap of {o}
.nth | one row of each heap of {o}
.idxmax_ | the name of the largest
.to_period | {o} as months, weeks or years
.to_frame | {o} as a table
.squeeze_ | without needless brackets
.str | the texts
.itertuples_ | rows
.where_ | keeps
.mask | {o}, with values hidden where {0}
.isocalendar_ | week
.extract | the part of {o} that fits the pattern {0}
.contains | the answer, text by text: does {o} contain {0}?
.len | the length of each text in {o}
.cat | texts joined
.year | the year
.toordinal | {o} as a running number of days
.combine | a day and a time put together
.expit expit sigmoid | {0} squeezed between 0 and 1
.softmax softmax | {0} turned into shares that add up to 1
.logsumexp logsumexp | many chances added up while staying in logarithms
.erf erf | the area under the bell curve up to {0}
gammaln .gammaln .lgamma | the logarithm of a very large product
clone | a fresh copy of the model {0} that has learned nothing
cross_val_predict | an answer for every row, always from a model that has not seen the row
cross_validate | several test marks and times, each time another part is the test
learning_curve | the marks for more and more data
validation_curve | the marks for several settings
permutation_importance | how much the mark falls when one column is mixed up
partial_dependence | how the answer changes when only one column changes
classification_report | a table with all marks per class
precision_recall_curve | pairs of “how clean” and “how complete” for every limit
roc_curve | pairs of false and true alarms for every limit
calibration_curve | said chances against what really happened
cosine_similarity | how much the directions of {0} and {1} agree
euclidean_distances pairwise_distances cdist | how far every point is from every other
pdist | how far the points of {0} are from each other
linkage | the order in which the nearest points are joined
fcluster | the groups after cutting the tree
fetch_california_housing | data about houses in California
mutual_info_classif mutual_info_regression | how much each column tells about the answer
f_classif | how strongly each column differs between the groups
ttest_rel | the test for pairs: could the changes be chance?
mannwhitneyu | the test by ranks: does {0} usually lie higher than {1}?
pearsonr spearmanr | how strongly {0} and {1} go together, and how sure that is
kstest ks_2samp | the test: do {0} and {1} have the same shape?
chi2_contingency | the test: do rows and columns of {0} have to do with each other?
linregress | the best straight line through {0} and {1}
beta | a curve for chances between 0 and 1
binom | the curve for hits in several tries
poisson | the curve for counts
interp1d | a curve through the known points
quad | the area under the curve {0}
odeint solve_ivp | how the system moves on, step by step
root brentq fsolve | the place where {0} becomes zero
hasattr | the answer to: does {0} have a part called {1}?
setattr | writes {2} into {0} under the name {1}
memoryview | a window on the bytes of {0}, without a copy
bytes | {0} as bytes
bytearray | bytes that can be changed
object | an empty thing
property | a value that is worked out when somebody reads it
frozenset | {0} as a set that cannot be changed
super | the parent class
ValueError RuntimeError KeyError TypeError Exception PermissionError NotImplementedError StopIteration | an error with the message {0}
""")
DOES = {".append": "Puts {0} at the end of {o}.", ".extend": "Puts all items of {0} at the end of {o}.", ".add": "Puts {0} into {o}. If it is already in there, nothing changes.", ".remove": "Takes {0} out of {o}.", ".insert": "Puts {1} into {o} at place {0}.", ".sort": "Puts {o} in order.", ".reverse": "Turns {o} around.", ".clear": "Empties {o}.",
 ".update": "Puts all pairs or items of {0} into {o}.", ".shuffle": "Mixes {0} by chance.", ".pop": "Takes an item out of {o}.", ".popleft": "Takes the first item out of {o}.", ".appendleft": "Puts {0} at the front of {o}.", ".sleep": "Waits {0} seconds.", ".seed": "Fixes the starting point of chance, so that everybody gets the same random numbers.", ".fit": "Lets the model {o} learn from {*}.",
 ".heappush": "Puts {1} into the heap {0}. The smallest item stays on top.", ".heapify": "Arranges {0} so that the smallest item is on top.", ".execute": "Sends this SQL command to the database: {0}.", ".executemany": "Sends the SQL command once for each row.", ".executescript": "Sends several SQL commands to the database.", ".commit": "Saves the changes in the database for good.", ".close": "Closes {o}.", ".write": "Writes {0} into {o}.", ".write_text": "Writes {0} into the file {o}.",
 ".simplefilter": "Tells Python to stay quiet about warnings.", ".filterwarnings": "Tells Python to stay quiet about warnings.", ".put": "Stores something in {o}.", ".fill_diagonal": "Writes {1} on the line from corner to corner of {0}.", ".backward": "Works out for every weight in which direction the error grows.", ".step": "Changes the weights a little so that the error becomes smaller.", ".zero_grad": "Clears the notes of the last round.", ".mkdir": "Makes the folder {o}.", ".unlink": "Deletes the file {o}.", ".start": "Starts {o}.", ".join": "Waits until {o} has finished.", ".show": "Shows the chart.", ".plot": "Draws a line.", ".scatter": "Draws points.", ".info": "Writes a note into the diary of the program.", ".warning": "Writes a warning into the diary of the program.", ".setdefault": "If {o} has nothing under {0} yet, {1} is put there.", ".at": "Adds the values at the given places of {0}, also when a place comes several times.", ".disable": "Stops the measuring.", ".enable": "Starts the measuring.", ".set_option": "Changes how tables are shown.", ".set_printoptions": "Changes how numbers are shown."}
CMP = {ast.Eq: "is {a} equal to {b}?", ast.NotEq: "is {a} different from {b}?", ast.Lt: "is {a} smaller than {b}?", ast.LtE: "is {a} at most {b}?", ast.Gt: "is {a} larger than {b}?", ast.GtE: "is {a} at least {b}?", ast.In: "is {a} in {b}?", ast.NotIn: "is {a} missing in {b}?", ast.Is: "is {a} the same thing as {b}?", ast.IsNot: "is {a} something other than {b}?"}

def cap(s): return s[:1].upper() + s[1:]
def dot(s): s = s.rstrip(); return s if s[-1:] in ".?!”" and not s.endswith("...”") or s.endswith((".", "?", "!")) else s + "."

class Words:
    def __init__(self, src, vals):
        self.src, self.vals, self.alias, self.own, self.mods = src, vals, {}, {}, {}
    def code(self, n, m=46):
        s = re.sub(r"\s+", " ", ast.get_source_segment(self.src, n) or ast.unparse(n)); return "«" + (s if len(s) <= m else s[:m - 3].rstrip() + "...") + "»"
    def scalar(self, n):
        """a plain number behind a name, if it never changes"""
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)) and not isinstance(n.value, bool): return n.value
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, ast.USub) and isinstance(n.operand, ast.Constant) and isinstance(n.operand.value, (int, float)): return -n.operand.value
        if isinstance(n, ast.Name): return self.vals.get(n.id)
        if isinstance(n, ast.BinOp) and type(n.op) in (ast.Add, ast.Sub, ast.Mult, ast.Pow):
            a, b = self.scalar(n.left), self.scalar(n.right)
            if isinstance(a, int) and isinstance(b, int) and abs(a) < 1e9 and 0 <= abs(b) < (1e9 if not isinstance(n.op, ast.Pow) else 30): return {ast.Add: a + b, ast.Sub: a - b, ast.Mult: a * b, ast.Pow: a ** abs(b) if b >= 0 else None}[type(n.op)]
        return None
    def a(self, n, m=44):
        """an input, as short as possible"""
        if isinstance(n, ast.Constant): return "nothing (None)" if n.value is None else fmt(n.value) if not isinstance(n.value, float) else repr(n.value)
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, ast.USub) and isinstance(n.operand, ast.Constant): return "-" + self.a(n.operand)
        if isinstance(n, ast.Name):
            v = self.scalar(n); return f"«{n.id}»" + (f" ({fmt(v)})" if v is not None else "")
        if isinstance(n, ast.Starred): return "everything in " + self.a(n.value)
        if isinstance(n, ast.Call):
            try:
                p = self.call(n, 1)
                if len(p) < 62 and "?" not in p and ":" not in p and ". " not in p: return p
            except Exception: pass
        return self.code(n, m)
    def size(self, n, a, k, i):
        s = k.get("size") or (a[i] if len(a) > i else None)
        if s is None: return ""
        if isinstance(s, (ast.Tuple, ast.List)):
            d = [self.scalar(x) for x in s.elts]; e = [f"{x:,}" if isinstance(x, int) else self.code(y) for x, y in zip(d, s.elts)]
            return f"a table with {e[0]} rows and {e[1]} columns of " if len(e) == 2 else "a block (" + " x ".join(e) + ") of "
        v = self.scalar(s); return f"{v:,} " if isinstance(v, int) else f"{self.code(s)} " if not isinstance(s, ast.Name) else f"«{s.id}» "
    def name_of(self, f):
        if isinstance(f, ast.Name): return f.id, None
        if isinstance(f, ast.Attribute): return "." + f.attr, f.value
        return "", None
    def is_mod(self, n):
        while isinstance(n, ast.Attribute): n = n.value
        return isinstance(n, ast.Name) and n.id in self.mods
    def fill(self, t, c, nm, obj):
        a, k = c.args, {x.arg: x.value for x in c.keywords if x.arg}; has = obj is not None and not self.is_mod(obj)
        if has and nm in (".mean", ".sum", ".max", ".min", ".std", ".var", ".argmax", ".any", ".all", ".cumsum", ".median", ".argmin", ".prod", ".quantile", ".round", ".clip", ".reshape", ".argsort", ".sort"): ax = k.get("axis") or (a[0] if a and nm not in (".quantile", ".round", ".clip", ".reshape") else None)
        else: ax = k.get("axis") or (a[1] if len(a) > 1 and nm in (".mean", ".sum", ".max", ".min", ".std", ".argmax", ".norm") and not (nm == ".norm" and len(a) == 2) else None)
        axv = self.scalar(ax) if ax is not None else None
        def one(m):
            key = m[1]
            if key == "*": return " and ".join(self.a(x) for x in a[:3]) or "nothing"
            if key == "axis": return "" if axv is None else {0: ", column by column", 1: ", row by row", -1: ", along the last direction"}.get(axv, "")
            if key == "size": return self.size(c, a, k, {".normal": 2, ".uniform": 2, ".integers": 2, ".randint": 2, ".exponential": 1, ".poisson": 1, ".binomial": 2, ".beta": 2, ".gamma": 2, ".lognormal": 2, ".choice": 1, ".multivariate_normal": 2, ".laplace": 2, ".randn": 0, ".standard_normal": 0}.get(nm, 9)) if nm not in (".randn",) or a else ""
            if key == "size0": return self.size(c, a, k, 0) if nm != ".rand" or len(a) < 2 else self.size(c, [ast.Tuple(elts=a)], k, 0)
            if key == "ints":
                lo, hi = (0, self.scalar(a[0])) if len(a) == 1 else (self.scalar(a[0]), self.scalar(a[1])) if len(a) > 1 else (None, None)
                if lo == 0 and hi == 2: return ", each 0 or 1, like throwing a coin"
                return f" from {fmt(lo)} to {fmt(hi - (0 if obj is not None and isinstance(obj, ast.Name) and obj.id == 'random' and nm == '.randint' else 1))}" if isinstance(lo, (int, float)) and isinstance(hi, (int, float)) else ""
            if key == "arange":
                v = [self.a(x) for x in a]; return f": 0, 1, 2, ... below {v[0]}" if len(v) == 1 else f" from {v[0]}, below {v[1]}" + (f", in steps of {v[2]}" if len(v) > 2 else "") if v else ""
            if key == "range":
                v = [self.a(x) for x in a]; return f"the numbers 0, 1, 2, ... below {v[0]}" if len(v) == 1 else f"the numbers from {v[0]} on, below {v[1]}" + (f", in steps of {v[2]}" if len(v) > 2 else "")
            if key == "rest": return " x ".join("as many as needed" if self.scalar(x) == -1 else self.a(x) for x in (a if has else a[1:])) or "another one"
            if key == "join":
                return f"the pieces {self.a(a[0])} glued to one text, with {self.a(obj)} between them" if isinstance(obj, (ast.Constant, ast.JoinedStr)) else f"{self.a(obj)} with the columns of {self.a(a[0]) if a else 'another table'} added"
            if key.endswith("c") and key[:-1].isdigit(): return self.code(a[int(key[:-1])], 60).strip("«»")
            key, _, dflt = key.partition("="); opts = key.split("|")
            if "o" in opts:
                if has: return self.code(obj, 40) if isinstance(obj, ast.Call) and nm in ('.predict', '.predict_proba', '.score', '.transform', '.fit_transform', '.fit_predict', '.decision_function') else self.a(obj)
                opts = [x for x in opts if x != "o"] or ["0"]
            elif not has and len(opts) > 1: opts = opts[1:]
            for x in opts:
                if x.isdigit() and int(x) < len(a): return self.a(a[int(x)])
                if x in k: return self.a(k[x])
            if dflt: return dflt
            raise Skip
        def opt(m):
            try: return re.sub(r"\{([^}]*)\}", one, m[1])
            except Skip: return ""
        lone = "{size" in t; t = re.sub(r"\[([^\[\]]*\{[^\]]*)\]", opt, t)
        t = re.sub(r"\{([^}]*)\}", one, t).replace(" to 1 digits", " to 1 digit")
        if lone and t.startswith("random"):
            for x, y in (("random numbers in a bell shape: most lie near", "one random number from a bell curve: probably near"), ("random whole numbers", "one random whole number"), ("random numbers", "one random number"), ("random picks", "one random pick"), ("random counts", "one random count"), ("random chances", "one random chance"), ("random points", "one random point"), ("random waiting times", "one random waiting time"), ("random values", "one random value")):
                if t.startswith(x): t = y + t[len(x):].replace(", each 0 or 1,", ", 0 or 1,").replace(", every value equally likely", ""); break
        return t
    def grouped(self, c):   # d.groupby("city").eur.sum() -> the sum of «eur» for each «city»
        W = {"sum": "the sum", "mean": "the mean", "count": "the number", "size": "the number of rows", "max": "the largest value", "min": "the smallest value", "median": "the middle value", "std": "the usual distance from the mean", "nunique": "the number of different values"}
        if not (isinstance(c.func, ast.Attribute) and c.func.attr in W): return None
        g, col = c.func.value, None
        if isinstance(g, ast.Attribute): g, col = g.value, g.attr
        elif isinstance(g, ast.Subscript) and isinstance(g.slice, ast.Constant): g, col = g.value, g.slice.value
        if not (isinstance(g, ast.Call) and isinstance(g.func, ast.Attribute) and g.func.attr == "groupby" and g.args): return None
        k = g.args[0]; ks = k.elts if isinstance(k, (ast.List, ast.Tuple)) else [k]
        return W[c.func.attr] + (f" of «{col}»" if col and c.func.attr != "size" else "") + " for each " + " and each ".join(f"«{x.value}»" if isinstance(x, ast.Constant) else self.code(x, 40) for x in ks) + f", from the table {self.code(g.func.value, 40)}"
    def call(self, c, deep=0):
        r = self.grouped(c)
        if r: return r
        if self.name_of(c.func)[0] == ".DataFrame" and c.args:   # a table typed in by hand
            d = c.args[0]
            if isinstance(d, ast.Dict) and d.keys and all(isinstance(k, ast.Constant) for k in d.keys):
                k = [str(k.value) for k in d.keys]; return f"a table that is written down right here. Its column{'s' if len(k) > 1 else ''}: {', '.join(k[:6])}{', ...' if len(k) > 6 else ''}" if not deep else f"a table with the column{'s' if len(k) > 1 else ''} {', '.join(k[:6])}"
        nm, obj = self.name_of(c.func); real = self.alias.get(nm, nm)
        if nm in self.own:
            k = self.own[nm]; arg = ", ".join(self.a(x, 30) for x in c.args[:3])
            return f"a new «{nm}»" + (f" with {arg}" if arg else "") if k == "class" else f"what our own function «{nm}» gives back" + (f" for {arg}" if arg else "")
        if nm == ".fit" and isinstance(obj, ast.Call) and c.args:
            z, _ = self.name_of(obj.func); z = self.alias.get(z, z); d = CLS.get(z); return f"a model that has already learned from {self.a(c.args[0])}" + (f" and the right answers {self.a(c.args[1])}" if len(c.args) > 1 else "") + (f". Its kind is «{z}»: it {d}" if d and re.match(VERB, d) else f". Its kind is «{z}»: {d}" if d else "")
        if nm == ".fit" and obj is not None and c.args: return f"{self.a(obj)} after learning from {self.a(c.args[0])}" + (f" with the right answers {self.a(c.args[1])}" if len(c.args) > 1 else "")
        if nm in (".append", ".log", ".max", ".min", ".sort", ".choice", ".add", ".sub", ".sum", ".time", ".norm", ".compile", ".split", ".filter", ".product", ".rank", ".mode", ".stack") and obj is not None and not self.is_mod(obj) and nm in (".append", ".log", ".compile", ".norm"): raise Skip
        if real in CLS and real not in T: d = CLS[real]; return f"a new «{real}», which has learned nothing yet. It {d}" if re.match(VERB, d) else f"a new «{real}»: {d}"
        if not c.args and not c.keywords and real in ("set", "Counter", "deque", "list", "dict", "tuple", "frozenset", ".StringIO", ".BytesIO", "str"): return {"set": "an empty set: each thing can be in it only once", "Counter": "an empty counter", "deque": "an empty row that is quick at both ends", ".StringIO": "an empty file that only lives in memory", ".BytesIO": "an empty file that only lives in memory", "str": "an empty text"}.get(real, f"an empty {real}") + ("" if "only" in real else "")
        if real in ("deque", "defaultdict") and c.keywords and not c.args: return f"an empty row that keeps only the newest {self.a(c.keywords[0].value)}"
        t = T.get(real) or (T.get("." + real) if obj is None and nm in self.alias else None)
        if t and real not in dir(builtins) and obj is None and nm not in self.alias: t = None
        if t: return self.fill(t, c, real if real.startswith(".") else "." + real if "{size" in t else real, obj)
        if isinstance(c.func, ast.Attribute): return f"the result of «.{c.func.attr}»" + (f" on {self.a(obj)}" if not self.is_mod(obj) else "") + (f" for {', '.join(self.a(x, 30) for x in c.args[:3])}" if c.args else "")
        return f"the result of {self.code(c.func, 30)}" + (f" for {', '.join(self.a(x, 30) for x in c.args[:3])}" if c.args else "")
    def idx(self, n):
        o, s = self.a(n.value), n.slice
        if isinstance(n.value, ast.Attribute) and n.value.attr in ("c_", "r_") and isinstance(s, ast.Tuple): return " and ".join(self.a(x) for x in s.elts) + (" side by side, as the columns of one table" if n.value.attr == "c_" else " joined to one long row")
        def cut(x, w):
            lo, hi, st = x.lower, x.upper, x.step
            if st is not None and self.scalar(st) == -1 and lo is None and hi is None: return f"all {w}, turned around"
            if st is not None: return f"every {self.a(st)}. of the {w}" + (f" from {self.a(lo)} on" if lo is not None else "")
            if lo is None and hi is None: return f"all {w}"
            nl, nh = self.scalar(lo) if lo is not None else None, self.scalar(hi) if hi is not None else None
            if lo is None: return f"the last {w} left out ({-nh})" if isinstance(nh, int) and nh < 0 else f"the first {self.a(hi)} {w}"
            if hi is None: return f"the last {-nl} {w}" if isinstance(nl, int) and nl < 0 else f"the {w} from place {self.a(lo)} on"
            return f"the {w} from place {self.a(lo)} up to, but without, {self.a(hi)}"
        if isinstance(s, ast.Slice): return cut(s, "values") + f" of {o}"
        if isinstance(s, ast.Tuple) and len(s.elts) == 2:
            r, c = s.elts; R = cut(r, "rows") if isinstance(r, ast.Slice) else f"row {self.a(r)}" if self.scalar(r) is not None else f"the rows {self.a(r)}"
            K = cut(c, "columns") if isinstance(c, ast.Slice) else "the last column" if self.scalar(c) == -1 else f"column {self.a(c)}" if self.scalar(c) is not None else f"the columns {self.a(c)}" if not (isinstance(c, ast.Constant) and c.value is None) else "one more direction"
            return f"{R}, {K} of {o}"
        if isinstance(s, ast.Constant) and isinstance(s.value, str): return f"what stands under {fmt(s.value)} in {o}" if not (isinstance(n.value, ast.Name) and n.value.id in ("df", "d", "t")) else f"the column {fmt(s.value)} of {o}"
        v = s.value if isinstance(s, ast.Constant) else self.scalar(s) if isinstance(s, ast.UnaryOp) else None
        if v == 0: return f"the first one of {o}"
        if v == -1: return f"the last one of {o}"
        if isinstance(v, int): return f"place {v} of {o} (counting starts at 0)" if v > 0 else f"number {-v} from the end of {o}"
        if isinstance(s, (ast.Compare, ast.BoolOp)) or isinstance(s, ast.UnaryOp) and isinstance(s.op, ast.Invert): return f"only those of {o} for which this is true: {self.code(s)}"
        if isinstance(s, ast.List): return f"the parts {self.code(s)} of {o}"
        return f"what {o} has at {self.a(s)}"
    def x(self, n, deep=0):
        """any expression as a phrase"""
        try: return self._x(n, deep)
        except (Skip, RecursionError, IndexError, KeyError, AttributeError, TypeError, ValueError): return f"the result of {self.code(n, 60)}"
    def _x(self, n, deep):
        if isinstance(n, ast.Constant):
            v = n.value
            return "nothing (None)" if v is None else f"{'yes (True)' if v else 'no (False)'}" if isinstance(v, bool) else f"the number {fmt(v) if not isinstance(v, float) else repr(v)}" if isinstance(v, (int, float)) else f"the text {fmt(v)}" if isinstance(v, str) else self.code(n)
        if isinstance(n, ast.UnaryOp): return (f"the number {self.a(n)}" if self.scalar(n) is not None and isinstance(n.operand, ast.Constant) else f"minus {self.a(n.operand)}") if isinstance(n.op, ast.USub) else f"the opposite of {self.a(n.operand)}"
        if isinstance(n, ast.Name): return f"the value of «{n.id}»"
        if isinstance(n, ast.Await): return "after waiting for it, " + self.x(n.value)
        if isinstance(n, ast.JoinedStr):
            F = [v for v in n.values if isinstance(v, ast.FormattedValue)]; o = []
            for v in F[:4]:
                sp = "".join(c.value for c in v.format_spec.values if isinstance(c, ast.Constant)) if v.format_spec else ""; how = " as a percent" if sp.endswith("%") else f" with {sp[sp.index('.') + 1]} digits after the point" if re.search(r"\.\df$", sp) and sp[-2] != "0" else " as a whole number" if sp.endswith(".0f") else " in short form with e for the zeros" if sp.endswith("e") else " with commas between the thousands" if sp.endswith(",") else ""
                o.append(self.code(v.value, 40) + how.replace(" 1 digits", " 1 digit"))
            return ("a text. Its gaps, marked by { }, are filled with " + ", ".join(o) + (" and more" if len(F) > 4 else "") if deep == 0 else "a text with " + ", ".join(o) + " filled in") if F else f"the text {self.code(n)}"
        if isinstance(n, ast.Call): return self.call(n, deep)
        if isinstance(n, ast.Subscript): return self.idx(n)
        if isinstance(n, ast.Attribute):
            if n.attr == "T": return f"{self.a(n.value)} with rows and columns swapped"
            W = {"shape": "the size of {}: rows, then columns", "size": "how many values {} has", "coef_": "the weights that {} has learned", "intercept_": "the starting value that {} has learned", "pvalue": "the p-value of {}: how often chance alone would do this", "columns": "the column names of {}", "index": "the row names of {}", "values": "the bare values of {}", "dtype": "the kind of number in {}", "iloc": "the rows of {} by number", "loc": "the rows of {} by name", "labels_": "the group of each row, found by {}", "x": "the x of {}", "data": "the data in {}", "target": "the right answers in {}", "statistic": "the test number of {}", "pi": "the number pi (3.14159...)", "e": "the number e (2.71828...)", "inf": "endless", "nan": "an empty value", "feature_importances_": "how much each column helped {}", "cluster_centers_": "the middles of the groups that {} found", "best_params_": "the best settings that {} found", "nbytes": "how many bytes {} needs", "explained_variance_ratio_": "how much each new column of {} keeps", "str": "the texts in {}", "dt": "the dates in {}", "ndim": "how many directions {} has", "stem": "the file name of {} without its ending", "name": "the name of {}", "inertia_": "how far the points of {} are from their middles"}
            return W[n.attr].format(self.a(n.value)) if n.attr in W else f"the part «{n.attr}» of {self.a(n.value)}" if not self.is_mod(n.value) else f"«{n.attr}» from the tool «{ast.unparse(n.value)}»"
        if isinstance(n, ast.BinOp):
            l, r = n.left, n.right
            if isinstance(n.op, ast.Pow): return f"{self.a(l)} times itself (squared)" if self.scalar(r) == 2 and isinstance(r, ast.Constant) else f"the square root of {self.a(l)}" if self.scalar(r) == .5 else f"{self.a(l)} to the power of {self.a(r)}"
            if isinstance(n.op, ast.MatMult): return f"{self.a(l)} times {self.a(r)} as matrices: rows times columns, added up"
            if isinstance(n.op, ast.Mod): return f"a text with filled gaps" if isinstance(l, ast.Constant) and isinstance(l.value, str) else f"what is left when {self.a(l)} is divided by {self.a(r)}"
            if isinstance(n.op, ast.FloorDiv): return f"how often {self.a(r)} fits into {self.a(l)}, without the rest"
            if isinstance(n.op, (ast.Add, ast.Sub)) and any(isinstance(z, ast.Call) for z in (l, r)):
                L, R = self.x(l, 1), self.x(r, 1); w = "plus" if isinstance(n.op, ast.Add) else "minus"
                if self.is_noise(r): return f"{L}. Then a little random wobble is added ({self.code(r)}), because real data are never perfect"
                return f"{L}, {w} {R}" if len(L) + len(R) < 130 and "?" not in L and ". " not in L else f"{self.code(l)} {w} {self.code(r)}"
            w = {ast.Add: "plus", ast.Sub: "minus", ast.Mult: "times", ast.Div: "divided by", ast.BitAnd: "and also", ast.BitOr: "or", ast.BitXor: "either-or", ast.LShift: "shifted left by", ast.RShift: "shifted right by"}[type(n.op)]
            if isinstance(n.op, (ast.BitAnd, ast.BitOr)): return f"the answer to: {self.code(l)} {w} {self.code(r)}?"
            return f"{self.a(l, 50)} {w} {self.a(r, 50)}"
        if isinstance(n, ast.Compare):
            if len(n.ops) == 1 and isinstance(n.comparators[0], ast.Constant) and n.comparators[0].value is None: return f"the answer to: is {self.a(n.left)} still empty (None)?" if isinstance(n.ops[0], (ast.Is, ast.Eq)) else f"the answer to: does {self.a(n.left)} already have a value?"
            q = CMP[type(n.ops[0])].format(a=self.a(n.left), b=self.a(n.comparators[0])) if len(n.ops) == 1 else f"is {self.code(n)} true?"; return f"the answer to: {q}"
        if isinstance(n, ast.BoolOp):
            w = " and also " if isinstance(n.op, ast.And) else " or else "; return "the answer to: " + w.join(self.code(v) for v in n.values) + "?"
        if isinstance(n, ast.IfExp): return f"{self.a(n.body)} if {self.code(n.test)} is true, otherwise {self.a(n.orelse)}"
        if isinstance(n, ast.Lambda): return f"a small function: it takes {', '.join(f'«{x.arg}»' for x in n.args.args) or 'nothing'} and gives back {self.x(n.body, 1) if len(self.x(n.body, 1)) < 90 else self.code(n.body, 60)}"
        if isinstance(n, (ast.ListComp, ast.SetComp, ast.GeneratorExp, ast.DictComp)):
            g = n.generators[0]; what = f"{self.a(n.elt, 60)}" if not isinstance(n, ast.DictComp) else f"the pair {self.code(n.key)} and {self.a(n.value, 50)}"; kind = {ast.ListComp: "a new list", ast.SetComp: "a new set (each thing once)", ast.GeneratorExp: "a row of values", ast.DictComp: "a new dictionary"}[type(n)]
            t = self.names(g.target); rg = isinstance(g.iter, ast.Call) and self.name_of(g.iter.func)[0] == "range" and len(g.iter.args) == 1; cond = f", but only if {self.code(g.ifs[0])}" if g.ifs else ""
            if rg and t == "round": return f"{kind}: {self.a(g.iter.args[0])} times in a row we take {what}" + cond
            if rg and len(n.generators) == 1: return f"{kind}. {t} counts 0, 1, 2, ... below {self.a(g.iter.args[0])}, and each time we take {what}" + cond
            more = "".join(f", and inside that for every {self.names(h.target)} in {self.a(h.iter)}" for h in n.generators[1:])
            return f"{kind}. For every {t} in {self.a(g.iter)}{more} we take {what}" + cond
        if isinstance(n, (ast.List, ast.Tuple, ast.Set)):
            if isinstance(n, ast.Tuple) and 1 < len(n.elts) < 4 and all(not isinstance(x, ast.Constant) for x in n.elts): return f"{len(n.elts)} things together: " + " and ".join(self.a(x) for x in n.elts)
            k = {ast.List: "a list", ast.Tuple: "a fixed row", ast.Set: "a set"}[type(n)]; return f"{k} with {many(len(n.elts), 'thing')}" if n.elts else f"an empty {k[2:]}, to be filled later"
        if isinstance(n, ast.Dict): return f"a dictionary with {many(len(n.keys), 'pair')}: a name on the left, its value on the right" if n.keys else "an empty dictionary, to be filled later"
        if isinstance(n, ast.NamedExpr): return self.x(n.value) + f", kept as «{n.target.id}»"
        if isinstance(n, ast.Yield): return self.x(n.value) if n.value else "nothing"
        return f"the result of {self.code(n, 60)}"
    def is_noise(self, n):
        return isinstance(n, ast.Call) and self.name_of(n.func)[0] in (".normal", ".randn", ".standard_normal") and (not n.args or self.scalar(n.args[0]) == 0 or self.name_of(n.func)[0] != ".normal")
    def names(self, t):
        return " and ".join(self.names(x) for x in t.elts) if isinstance(t, (ast.Tuple, ast.List)) else f"«{ast.unparse(t)}»" if ast.unparse(t) != "_" else "round"
    def loop(self, it, tg):
        nm, _ = self.name_of(it.func) if isinstance(it, ast.Call) else ("", None); t = self.names(tg)
        if nm == "range":
            a = [self.scalar(x) for x in it.args]; s = [self.a(x) for x in it.args]
            if len(a) == 1: return f"A loop: the indented lines run {s[0]} times." + ("" if t == "round" else f" {t} counts along: 0, 1, 2 ..." + (f" up to {a[0] - 1:,}." if isinstance(a[0], int) else ""))
            return f"A loop: {t} counts from {s[0]}" + (f" up to {a[1] - 1:,}" if isinstance(a[1], int) and len(a) == 2 else f", stopping before {s[1]}") + (f", in steps of {s[2]}" if len(a) > 2 else "") + ". The indented lines run each time."
        if nm == "enumerate" and isinstance(tg, ast.Tuple) and it.args: return f"A loop over {self.a(it.args[0])}: {self.names(tg.elts[0])} is the number of the round, {self.names(tg.elts[1])} is the item."
        if nm == "zip": return f"A loop over {' and '.join(self.a(x) for x in it.args[:3])} side by side: in each round {t} are the next pair."
        if nm == ".items" and isinstance(tg, ast.Tuple): return f"A loop over the pairs of {self.a(it.func.value)}: {self.names(tg.elts[0])} is the name, {self.names(tg.elts[1])} its value."
        two = isinstance(tg, (ast.Tuple, ast.List)); nxt = f"{t} are the parts of the next one" if two else f"{t} is the next one"
        if isinstance(it, (ast.Tuple, ast.List)): return f"A loop over {many(len(it.elts), 'thing')}: {self.code(it, 60)}. In each round {nxt}, and the indented lines run."
        return f"A loop over {self.a(it, 60)}. In each round {nxt}, and the indented lines run."
    def stmt(self, s, depth, after=None):
        if isinstance(s, ast.Import):
            o = []
            for a in s.names: d = MODS.get(a.name) or MODS.get(a.name.split(".")[0]); o.append(f"Gets the tool «{a.name}» ready" + (f". From now on we call it «{a.asname}» for short" if a.asname else "") + (f". It is for {d}" if d else ""))
            return ". ".join(o) + "."
        if isinstance(s, ast.ImportFrom):
            o = []
            for a in s.names: d = CLS.get(a.name) or (re.split(r"[\[{]", T.get(a.name, T.get("." + a.name, "")))[0].strip(" :,").replace("how far", "how far the values usually lie from their mean").removesuffix(" of") if "{" not in T.get(a.name, T.get("." + a.name, "{"))[:4] else ""); o.append(f"«{a.name}»" + (f" (here called «{a.asname}»)" if a.asname and a.asname != a.name else "") + (f": {d}" if d else ""))
            return f"Takes {'this' if len(o) == 1 else 'these'} out of the toolbox «{s.module or '.'}»: " + "; ".join(o) + "."
        if isinstance(s, (ast.FunctionDef, ast.AsyncFunctionDef)):
            a = [x.arg for x in s.args.args if x.arg not in ("self", "cls")]; ret = [x.value for x in ast.walk(s) if isinstance(x, ast.Return) and x.value is not None]
            if s.name == "__init__": return f"This runs when a new object is made. It needs {', '.join(f'«{x}»' for x in a) or 'nothing'} and stores it in the object."
            if s.name.startswith("__"): return f"A special method: Python calls «{s.name}» by itself at the right moment."
            r = self.x(ret[-1], 1) if ret else ""; r = r if r and len(r) < 110 else self.code(ret[-1], 60) if ret else ""
            return f"Teaches Python a new command: «{s.name}»." + (f" You give it {' and '.join(', '.join(f'«{x}»' for x in a).rsplit(', ', 1)) if a else 'nothing'}" + (f", and it gives back {dot(r)}" if r else ".")) + (" Nothing happens yet: it only runs when it is called." if depth == 0 else "")
        if isinstance(s, ast.ClassDef): return f"A plan for a new kind of thing, called «{s.name}»" + (f", built on «{ast.unparse(s.bases[0])}»" if s.bases else "") + ". The lines below say what it knows and what it can do."
        if isinstance(s, (ast.For, ast.AsyncFor)): return self.loop(s.iter, s.target)
        if isinstance(s, ast.While): return "A loop without a fixed end. It runs until something inside stops it." if isinstance(s.test, ast.Constant) and s.test.value else f"A loop: the indented lines run again and again, as long as {self.code(s.test, 60)} is true."
        if isinstance(s, ast.If):
            if ast.unparse(s.test) == "__name__ == '__main__'": return "This part runs only when you start this file itself, not when another file imports it."
            q = self.x(s.test, 1).removeprefix("the answer to: "); return f"A question: {q if q.endswith('?') else 'is ' + self.code(s.test, 60) + ' true?'} Only if yes, the indented lines run."
        if isinstance(s, ast.Return): return f"The end of the function. It hands back {dot(self.x(s.value))}" if s.value else "The end of the function."
        if isinstance(s, ast.With): i = s.items[0]; return f"Opens {self.x(i.context_expr)}" + (f", calls it {self.names(i.optional_vars)}" if i.optional_vars else "") + ", and closes it safely at the end."
        if isinstance(s, ast.Try): return "Tries the indented lines. If an error happens, the program does not crash but goes to «except»."
        if isinstance(s, ast.Raise): return f"Stops on purpose with an error" + (f": {self.code(s.exc, 70)}" if s.exc else "") + "."
        if isinstance(s, ast.Assert): return f"A safety check: {self.code(s.test, 70)} must be true. If not, the program stops here."
        if isinstance(s, ast.Break): return "Leaves the loop at once."
        if isinstance(s, ast.Continue): return "Skips the rest of this round and goes on with the next one."
        if isinstance(s, ast.Pass): return "Does nothing. It only fills the place."
        if isinstance(s, (ast.Global, ast.Nonlocal)): return f"Says that «{', '.join(s.names)}» is the one from outside the function."
        if isinstance(s, ast.Delete): return f"Throws {', '.join(self.code(x) for x in s.targets)} away."
        if isinstance(s, ast.AugAssign):
            t, v = self.code(s.target), self.a(s.value, 60)
            return {ast.Add: f"Adds {v} to {t}.", ast.Sub: f"Takes {v} away from {t}.", ast.Mult: f"Multiplies {t} by {v}.", ast.Div: f"Divides {t} by {v}."}.get(type(s.op), f"Changes {t} with {v}.") + (" (A yes counts as 1, a no as 0.)" if isinstance(s.value, ast.Compare) else "")
        if isinstance(s, (ast.Assign, ast.AnnAssign)):
            if s.value is None: return f"Says that {self.code(s.target)} will be of the kind {self.code(s.annotation)}."
            tg = s.targets[0] if isinstance(s, ast.Assign) else s.target; v = s.value
            if isinstance(tg, (ast.Tuple, ast.List)):
                if isinstance(v, (ast.Tuple, ast.List)) and len(v.elts) == len(tg.elts): return "Several at once: " + "; ".join(f"{self.names(a)} gets {self.x(b, 1)}" for a, b in zip(tg.elts, v.elts)) + "."
                x = self.x(v); return f"{cap(self.names(tg).replace(' and ', ', ', max(0, len(tg.elts) - 2)))} each get one part of this: {dot(x)}"
            x = self.x(v)
            if isinstance(tg, ast.Subscript) and isinstance(tg.slice, (ast.Tuple, ast.Slice)): return f"Writes {x} into {self.idx(tg)}."
            if isinstance(tg, ast.Subscript): return f"Writes {x} into {self.a(tg.value)}, at {self.a(tg.slice)}." if not isinstance(tg.slice, ast.Constant) or not isinstance(tg.slice.value, str) else f"Stores {x} in {self.a(tg.value)} under the name {fmt(tg.slice.value)}."
            if isinstance(tg, ast.Attribute): return f"The object remembers {x} as «{ast.unparse(tg)}»."
            if isinstance(v, ast.Call) and self.name_of(v.func)[0] in (".default_rng", ".RandomState"): return f"«{tg.id}» becomes our source of random numbers." + (f" The {self.a(v.args[0])} is its starting point: with the same start everybody gets the same random numbers, so your result looks like the one here." if v.args else "")
            if isinstance(v, ast.Constant): return f"We store {x} under the name «{ast.unparse(tg)}»."
            if isinstance(v, (ast.List, ast.Tuple, ast.Dict, ast.Set)) and (v.keys if isinstance(v, ast.Dict) else v.elts): return f"We write down {x.split(': a name')[0]} and call it «{ast.unparse(tg)}»." + (" On the left of each : stands a name, on the right its value." if isinstance(v, ast.Dict) else "")
            return f"«{ast.unparse(tg)}» gets {dot(x)}"
        if isinstance(s, ast.Expr):
            v = s.value
            if isinstance(v, ast.Constant) and isinstance(v.value, str): return "A note for people. Python does not need it."
            if isinstance(v, (ast.Yield, ast.YieldFrom)): return f"Hands out {self.x(v.value) if v.value else 'nothing'}, and waits here until the next one is asked for."
            if isinstance(v, ast.Await): return "Waits for " + self.code(v.value, 60) + ". Meanwhile other work can go on."
            if isinstance(v, ast.Call):
                nm, obj = self.name_of(v.func)
                if nm == "print":
                    A = [x for x in v.args]
                    if not A: return "Prints an empty line."
                    w, i = [], 0
                    while i < len(A) and len(w) < 4:
                        x = A[i]; lab = isinstance(x, ast.Constant) and isinstance(x.value, str) and x.value.strip()
                        if lab and i + 1 < len(A) and not (isinstance(A[i + 1], ast.Constant) and isinstance(A[i + 1].value, str)): w.append(f"{fmt(x.value.strip())} and behind it {self.short_x(A[i + 1])}"); i += 2
                        else: w.append(fmt(x.value.strip()) if lab else self.short_x(x)); i += 1
                    return "Writes on the screen: " + "; then ".join(w) + ("." if i >= len(A) else "; and more.")
                if nm in DOES and not (nm == ".append" and self.is_mod(obj)):
                    try: return cap(self.fill(DOES[nm], v, nm, obj))
                    except Skip: pass
                if nm in self.own: return f"Calls our own function «{nm}»" + (f" with {', '.join(self.a(x, 34) for x in v.args[:3])}" if v.args else "") + "."
            return dot(cap(self.x(v)))
        return f"{self.code(s, 70)}"
    def short_x(self, n):
        x = self.x(n, 1); 
        while isinstance(n, ast.Call) and self.name_of(n.func)[0] in ("round", "float", "int", "str", ".round", ".tolist") and (n.args or isinstance(n.func, ast.Attribute)):
            n = n.args[0] if isinstance(n.func, ast.Name) else n.func.value; x = self.x(n, 1)
        return x if len(x) < 120 and ". " not in x or isinstance(n, ast.JoinedStr) else self.code(n, 60)

class Tag(ast.NodeTransformer):
    """puts little spies into the program: what does each part become?"""
    def __init__(self): self.subs, self.k = [], 0
    def mark(self, n):
        i = len(self.subs); self.subs.append(n); n._id = i
        return ast.copy_location(ast.Call(func=ast.Name("_S_sub", ast.Load()), args=[ast.Constant(i), n], keywords=[]), n)
    def generic_expr(self, n):
        self.generic_visit(n); return self.mark(n)
    def visit_Call(self, n):
        if isinstance(n.func, ast.Attribute): n.func.value = self.visit(n.func.value)
        plain = isinstance(n.func, ast.Name) and n.func.id in ("print", "super", "locals", "globals", "vars", "exec", "eval", "dir")
        n.args = [ast.copy_location(ast.Starred(self.visit(a.value), a.ctx), a) if isinstance(a, ast.Starred) else self.visit(a) for a in n.args]
        for k in n.keywords: k.value = self.visit(k.value)
        return n if plain else self.mark(n)
    visit_BinOp = visit_Compare = visit_ListComp = visit_DictComp = visit_SetComp = visit_BoolOp = visit_IfExp = generic_expr
    def visit_Subscript(self, n):
        self.generic_visit(n); return self.mark(n) if isinstance(n.ctx, ast.Load) else n
    def visit_JoinedStr(self, n): return n
    def visit_arguments(self, n): return n
    def visit_AnnAssign(self, n):
        if n.value: n.value = self.visit(n.value)
        return n
    def visit_ClassDef(self, n):
        n.body = [self.visit(b) for b in n.body]; return n
    def visit_FunctionDef(self, n):
        n.body = [self.visit(b) for b in n.body]; return n
    visit_AsyncFunctionDef = visit_FunctionDef
    def visit_Match(self, n):
        for c in n.cases: c.body = [self.visit(b) for b in c.body]
        return n

def spy(tree, src):
    """after every line: remember the new values and what was printed"""
    ids = []
    def block(body, top):
        out = []
        for s in body:
            i = len(ids); ids.append(s); s._sid = i; names = []
            for f in ("body", "orelse", "finalbody"):
                if isinstance(getattr(s, f, None), list) and not isinstance(s, ast.ClassDef): setattr(s, f, block(getattr(s, f), False))
            if isinstance(s, ast.ClassDef): [block_only(b) for b in s.body]
            for h in getattr(s, "handlers", []): h.body = block(h.body, False)
            for c in getattr(s, "cases", []): c.body = block(c.body, False)
            t = s.targets[0] if isinstance(s, ast.Assign) else s.target if isinstance(s, (ast.AugAssign, ast.AnnAssign)) and getattr(s, "value", None) else s.value.func.value if isinstance(s, ast.Expr) and isinstance(s.value, ast.Call) and isinstance(s.value.func, ast.Attribute) else s.value.args[0] if isinstance(s, ast.Expr) and isinstance(s.value, ast.Call) and isinstance(s.value.func, ast.Attribute) and s.value.args else None
            def flat(t):
                if isinstance(t, (ast.Tuple, ast.List)): return [y for x in t.elts for y in flat(x)]
                if isinstance(t, ast.Starred): return flat(t.value)
                while isinstance(t, ast.Subscript): t = t.value
                return [ast.unparse(t)] if isinstance(t, (ast.Name, ast.Attribute)) else []
            names = [x for x in flat(t) if x not in ("_", "np", "plt", "random", "time", "warnings", "torch", "heapq", "sys", "logging", "log")] if t is not None else []
            is_out = isinstance(s, (ast.Expr, ast.For, ast.If, ast.While, ast.With, ast.Try))
            if is_out and top: out.append(ast.parse(f"_S_in({i})").body[0])
            if isinstance(s, ast.For) and [x for x in flat(s.target) if x != "_"]: s.body.insert(0, ast.parse("_S_now(%d, [%s])" % (i, ", ".join(f"({x!r}, {x})" for x in flat(s.target) if x != "_"))).body[0])
            out.append(s)
            if names: out.append(ast.parse("_S_now(%d, [%s])" % (i, ", ".join(f"({x!r}, {x})" for x in names))).body[0])
            if is_out and top: out.append(ast.parse(f"_S_out({i})").body[0])
        return out
    def block_only(b):
        i = len(ids); ids.append(b); b._sid = i
        if isinstance(b, (ast.FunctionDef, ast.AsyncFunctionDef)): b.body = block(b.body, False)
    doc = tree.body[:1] if tree.body and isinstance(tree.body[0], ast.Expr) and isinstance(tree.body[0].value, ast.Constant) else []
    fut = [s for s in tree.body if isinstance(s, ast.ImportFrom) and s.module == "__future__"]
    tree.body = block(tree.body, True)
    if fut: tree.body = fut + [s for s in tree.body if s not in fut]
    return ids

def run(tree, src, extra=None):
    now, sub, outs, buf, start = {}, {}, {}, io.StringIO(), {}
    def _S_now(i, L):
        if i in now: return
        now[i] = [(k, value(v), v if isinstance(v, (int, float)) and not isinstance(v, bool) else None) for k, v in L]
    def _S_sub(i, v):
        if i not in sub: sub[i] = None; sub[i] = value(v) if not callable(v) or hasattr(v, "predict") else None
        return v
    def _S_in(i): start[i] = len(buf.getvalue())
    def _S_out(i): outs[i] = buf.getvalue()[start.get(i, 0):]
    g = {"__name__": "__main__", "_S_now": _S_now, "_S_sub": _S_sub, "_S_in": _S_in, "_S_out": _S_out, **(extra or {})}; err = None
    try:
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(io.StringIO()):
            c = compile(ast.fix_missing_locations(tree), "<lesson>", "exec", ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            if c.co_flags & 128: import asyncio, types; asyncio.run(types.FunctionType(c, g)())
            else: exec(c, g)
    except BaseException as e: err = f"{type(e).__name__}: {e}"
    return now, sub, outs, buf.getvalue(), err

HEAD = {"tools": "Get the tools", "own": "Make our own commands", "data": "Prepare the data", "made": "Invent some practice data", "learn": "Let the model learn", "work": "Do the work", "show": "Look at the result"}
def phase(s, W):
    if isinstance(s, (ast.Import, ast.ImportFrom)): return "tools"
    if isinstance(s, (ast.FunctionDef, ast.ClassDef, ast.AsyncFunctionDef)) or isinstance(s, ast.Assign) and isinstance(s.value, ast.Lambda): return "own"
    calls = {W.name_of(c.func)[0] for c in ast.walk(s) if isinstance(c, ast.Call)}
    if isinstance(s, ast.Expr) and "print" in calls or isinstance(s, ast.For) and "print" in calls and not calls & {".fit"}: return "show"
    if isinstance(s, ast.Assign) and isinstance(s.value, ast.Subscript) and ast.unparse(s.value.value) in ("np.c_", "np.r_"): return "data"
    if calls & {".fit", ".fit_predict", ".fit_transform", "cross_val_score"}: return "learn"
    if isinstance(s, ast.Assign):
        real = {W.alias.get(c, c) for c in calls}
        if isinstance(s.value, (ast.Constant, ast.List, ast.Dict, ast.Set)) or isinstance(s.value, ast.Tuple) and not calls or real & {".default_rng", ".DataFrame", ".Series", ".read_csv", ".normal", ".uniform", ".integers", ".random", ".array", ".arange", ".linspace", ".date_range", ".choice", "train_test_split", ".poisson", ".binomial", ".exponential"} or any(str(c).startswith(("load_", "make_")) and c != "make_pipeline" for c in real): return "data"
    if isinstance(s, ast.Expr) and ".seed" in calls: return "data"
    return "work"

def walk(code, extra=None, execute=True):
    src = code.rstrip("\n"); plain = ast.parse(src); tree = ast.parse(src)
    now, sub, outs, out, err = {}, {}, {}, "", None
    ids = None
    if execute:
        tag = Tag(); order = list(ast.walk(tree)); tree = tag.visit(tree); ids = spy(tree, src); subs = tag.subs
        now, sub, outs, out, err = run(tree, src, extra)
    else: subs, ids = [], []
    by_sub = {(n.lineno, n.col_offset, n.end_lineno, n.end_col_offset, type(n).__name__): sub.get(i) for i, n in enumerate(subs)}
    key = lambda s: (s.lineno, s.col_offset, type(s).__name__); by_now = {key(s): now.get(i) for i, s in enumerate(ids) if i in now}; by_out = {key(s): outs.get(i) for i, s in enumerate(ids) if outs.get(i)}
    # numbers that never change may be named with their value
    count, vals = {}, {}
    for s in ast.walk(plain):
        for t in ([s.targets[0]] if isinstance(s, ast.Assign) else [s.target] if isinstance(s, (ast.AugAssign, ast.For, ast.AnnAssign)) else []):
            for x in ast.walk(t):
                if isinstance(x, ast.Name) and isinstance(x.ctx, ast.Store): count[x.id] = count.get(x.id, 0) + (1 if isinstance(s, (ast.Assign, ast.AnnAssign)) else 9)
        if isinstance(s, (ast.FunctionDef, ast.Lambda)):
            for x in s.args.args: count[x.arg] = 99
        if isinstance(s, ast.comprehension):
            for x in ast.walk(s.target):
                if isinstance(x, ast.Name): count[x.id] = 99
    for s in plain.body:
        for k, _, v in by_now.get(key(s)) or []:
            if v is not None and count.get(k) == 1 and isinstance(s, ast.Assign): vals[k] = v
    W = Words(src, vals)
    for s in ast.walk(plain):
        if isinstance(s, ast.Import):
            for a in s.names: W.mods[a.asname or a.name.split(".")[0]] = a.name
        if isinstance(s, ast.ImportFrom):
            for a in s.names:
                W.alias[a.asname or a.name] = a.name
                if a.name in ("stats", "special", "signal", "ndimage", "datasets", "functional", "nn", "linalg"): W.mods[a.asname or a.name] = a.name
        if isinstance(s, (ast.FunctionDef, ast.AsyncFunctionDef)): W.own[s.name] = "def"
        if isinstance(s, ast.ClassDef): W.own[s.name] = "class"
        if isinstance(s, ast.Assign) and isinstance(s.value, ast.Lambda) and isinstance(s.targets[0], ast.Name): W.own[s.targets[0].id] = "def"
    steps, told, notes = [], set(), {}
    try:
        import tokenize
        for t in tokenize.generate_tokens(io.StringIO(src + "\n").readline):
            if t.type == tokenize.COMMENT and t.line.strip()[0] != "#": notes[t.start[0]] = t.string.lstrip("# ").strip()
            elif t.type == tokenize.COMMENT: notes[t.start[0] + 1] = t.string.lstrip("# ").strip()
    except Exception: pass
    def inner(s, v):
        """the parts of a long line, from the inside to the outside"""
        got = []
        def go(n, root=False):
            if isinstance(n, (ast.Lambda,)): return
            for c in ast.iter_child_nodes(n): go(c)
            if root or not isinstance(n, (ast.Call, ast.BinOp, ast.Subscript, ast.Compare, ast.ListComp, ast.DictComp, ast.SetComp)): return
            if isinstance(n, ast.Call) and W.name_of(n.func)[0] in ("round", "float", "int", "str", "print", "range", ".round", ".tolist", "zip", "len", "enumerate", ".items", "list", "tuple", ".default_rng", "super") : return
            if isinstance(n, ast.BinOp) and not any(isinstance(x, (ast.Call, ast.Subscript)) for x in ast.walk(n)) and sum(isinstance(x, ast.BinOp) for x in ast.walk(n)) < 2: return
            if isinstance(n, ast.Subscript) and isinstance(n.slice, ast.Constant): return
            val = by_sub.get((n.lineno, n.col_offset, n.end_lineno, n.end_col_offset, type(n).__name__)); c = W.code(n, 72)
            if val and not c.endswith("...»") and c not in [g[0] for g in got]:
                x = W.x(n, 1); x = x if not x.startswith("the result of «" + ast.unparse(n)[:8]) else ""; got.append([c.strip("«»"), dot(cap(x)) if x else "", val])
        go(v, True); return got[-5:] if len(got) > 1 or isinstance(s, ast.Expr) and got else []
    def one(s, d, head=""):
        k = key(s); last = s.end_lineno; body = getattr(s, "body", None)
        if isinstance(body, list) and body: last = max(s.lineno, body[0].lineno - 1) if body[0].lineno > s.lineno else s.lineno
        first = min([s.lineno] + [x.lineno for x in getattr(s, "decorator_list", [])])
        e = {"a": first, "b": last, "d": d, "s": W.stmt(s, d)}
        if head: e["h"] = head
        if isinstance(s, ast.Assign):
            for x in ast.walk(s.targets[0]):
                if isinstance(x, ast.Name) and x.id in HINT and x.id not in told and d == 0 and not (x.id == "n" and not isinstance(s.value, ast.Constant)) and not (x.id in ("X", "y") and not any(isinstance(c, ast.Call) and W.name_of(c.func)[0] in (".fit", ".predict", "cross_val_score", ".lstsq", ".solve") for c in ast.walk(plain))): told.add(x.id); e["s"] += " " + HINT[x.id]; break
        note = notes.get(last) or notes.get(first)
        if note and note not in told and len(note) > 3: told.add(note); e["s"] += f" The note behind the # says: “{note}”."
        nw = by_now.get(k)
        if nw and not isinstance(s, (ast.FunctionDef, ast.ClassDef)):
            L = [f"«{a}» = {b}" if len(nw) > 1 or isinstance(s, (ast.For, ast.Expr, ast.AugAssign)) or d or isinstance(s, ast.Assign) and not isinstance(s.targets[0], ast.Name) else b for a, b, _ in nw if b]
            simple = isinstance(s, ast.Assign) and (isinstance(s.value, ast.Constant) or isinstance(s.value, ast.UnaryOp) and isinstance(s.value.operand, ast.Constant))
            if L and not simple: e["n"] = ("In the first round: " if isinstance(s, ast.For) else "The first time: " if d else "") + "; ".join(list(dict.fromkeys(L))[:4])
        v = getattr(s, "value", None) if isinstance(s, (ast.Assign, ast.Expr, ast.Return, ast.AugAssign, ast.AnnAssign)) else None
        if v is not None:
            i = inner(s, v)
            if i: e["i"] = i
        if by_out.get(k) and d == 0: o = by_out[k].rstrip("\n").split("\n"); e["o"] = "\n".join(x[:160] for x in o[:9]) + ("\n..." if len(o) > 9 else "")
        steps.append(e)
        if isinstance(body, list) and not isinstance(s, ast.ClassDef) or isinstance(s, ast.ClassDef):
            for b in body or []:
                if isinstance(b, ast.Expr) and isinstance(b.value, ast.Constant): continue
                if b.lineno == s.lineno: 
                    if isinstance(s, (ast.For, ast.If, ast.While, ast.FunctionDef)): e["s"] += " Here: " + (lambda t: t[0].lower() + t[1:] if not t.startswith("«") else t)(W.stmt(b, d + 1))
                    continue
                one(b, d + 1)
        for h in getattr(s, "handlers", []): steps.append({"a": h.lineno, "b": h.lineno, "d": d, "s": f"If {'an error' if h.type is None else 'the error «' + ast.unparse(h.type) + '»'} happened, we land here and do this instead."}); [one(b, d + 1) for b in h.body if b.lineno > h.lineno]
        o = getattr(s, "orelse", None)
        if o:
            if isinstance(s, ast.If) and len(o) == 1 and isinstance(o[0], ast.If) and src.split("\n")[o[0].lineno - 1].lstrip().startswith("elif"): n = len(steps); one(o[0], d); steps[n]["s"] = "Otherwise: " + steps[n]["s"][0].lower() + steps[n]["s"][1:]
            else:
                l = o[0].lineno - 1
                if o[0].lineno > s.lineno and "else" in src.split("\n")[l - 1]: steps.append({"a": l, "b": l, "d": d, "s": "In all other cases, this happens:" if isinstance(s, ast.If) else "When that is finished without a break or an error:"})
                for b in o: one(b, d + 1)
    groups, prev = [], None
    for s in plain.body:
        if isinstance(s, ast.Expr) and isinstance(s.value, ast.Constant): continue
        p = phase(s, W); groups.append((s, p))
    # short interruptions do not get their own heading
    P = [p for _, p in groups]; made = any(isinstance(c, ast.Call) and W.name_of(c.func)[0] in (".default_rng", ".RandomState", ".seed", ".randn") for s, _ in groups for c in ast.walk(s)); P = ["made" if p == "data" and made else p for p in P]
    for i in range(1, len(P) - 1):
        if P[i] != P[i - 1] and P[i - 1] == P[i + 1] and P[i] in ("work", "data", "made"): P[i] = P[i - 1]
    use = len(set(P)) > 1 and len(P) > 3
    for (s, _), p in zip(groups, P):
        one(s, 0, HEAD[p] if use and p != prev else ""); prev = p
    return {"steps": steps, "out": out, "err": err}

if __name__ == "__main__":
    r = walk(open(sys.argv[1]).read() if len(sys.argv) > 1 else sys.stdin.read())
    for e in r["steps"]:
        if e.get("h"): print(f"\n## {e['h']}")
        print(f"{'  ' * e['d']}[{e['a']}-{e['b']}] {e['s']}")
        if e.get("i"): [print("      ·", *x, sep=" | ") for x in e["i"]]
        if e.get("n"): print("      now:", e["n"])
        if e.get("o"): print("      screen:", e["o"])
    if r["err"]: print("ERROR", r["err"])
