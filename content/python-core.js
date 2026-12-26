/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== py-types | Variables, types and mutability | 9 | python, data types, mutable, immutable
> A Python variable is a name tag tied to an object. Some objects can change in place, and some cannot.
& tree: one list: [1, 2, 3] | a, a name tag | b, another name tag
When you write «x = [1, 2]», Python builds a list and ties the name «x» to it. Writing «y = x» does not copy the list. It ties a second name to the same list.

**Immutable** objects never change once made: int, float, bool, str, tuple, frozenset. **Mutable** objects can change: list, dict, set, and also NumPy arrays and pandas DataFrames.

This matters because a function that edits a mutable argument also edits the caller's data. Many silent data bugs start there.
~~~
a = [1, 2]
b = a            # same list, two names
b.append(3)
print(a)         # [1, 2, 3]

c = a.copy()     # a new list
c.append(4)
print(a)         # still [1, 2, 3]
print(a is b, a == c)
~~~
% Think of a shared Google Doc. Two people holding the link edit the same document. Making a copy gives you your own.
! Never use a mutable default such as «def f(items=[])». The list is created once, when the function is defined, and is shared by every call. Use «items=None» and build the list inside.
* name → object (a name tag, not a box)
* ==immutable==: int, float, str, tuple, bool
* ==mutable==: list, dict, set, array, DataFrame
* b = a → same object. a.copy() → new outer object
* == compares values, "is" compares identity
* nested lists? use copy.deepcopy
? What happens if you use a list as a default argument? || The default is evaluated once at definition time, so every call that relies on it shares one list. Values leak between calls. The fix is a None default and creating the list inside the function.
@ After a = [1]; b = a; b.append(2), what is a? | [1, 2] | [1] | [2] | It raises an error || a and b are two names for one list, so a change through b shows through a.
@ Which of these can be used as a dictionary key? | (1, 2) | [1, 2] | {1, 2} | {"a": 1} || Keys must be hashable. A tuple of immutable values is hashable; lists, sets and dicts are not.
@ What does "is" test? | Whether two names point to the same object | Whether two values are equal | Whether two objects share a type | Whether a variable exists || Use == for equal values. Use "is" mainly for None.

=== py-structures | Lists, dicts, sets and when to use each | 9 | list, dictionary, set, tuple, big o, complexity, data structures
> Choosing the right container is often the whole difference between slow code and fast code.
& grid: container, keeps, good for | list, order and repeats, a sequence you walk through | dict, key → value, looking things up | set, unique items, is it in there? | tuple, a fixed record, a point or a row
A **list** keeps order and allows duplicates. A **dict** maps keys to values. A **set** keeps unique items. A **tuple** is a fixed record.

The key fact is lookup cost. Checking «x in my_list» scans items one by one, so it is O(n). Checking «x in my_set» or «key in my_dict» uses hashing, so it is O(1) on average.
~~~
orders = ["a", "b", "a", "c", "a"]

counts = {}
for o in orders:
    counts[o] = counts.get(o, 0) + 1
print(counts)

from collections import Counter, defaultdict
print(Counter(orders).most_common(1))

seen = set()
unique_in_order = [o for o in orders if not (o in seen or seen.add(o))]
print(unique_in_order)
~~~
## Counting solves more than you think
If a problem says "most frequent", "duplicate", "pair that sums to" or "group by", reach for a dict or a set first.
% A list is a pile of papers you flick through. A dict is a filing cabinet with labelled drawers.
! Removing items from a list while looping over it skips elements. Build a new list instead.
* list → ordered, x in list is ==O(n)==
* set / dict → hashing, lookup is ==O(1)== average
* Counter(x).most_common(k) = instant frequency table
* defaultdict(list) = easy grouping
* tuple = fixed record, can be a dict key
? You must check a million user ids against a list of blocked ids. How? || Turn the blocked ids into a set first. Building it is O(m) and each check is O(1) on average, so the total is O(n + m). A list would make it O(n times m).
@ Average cost of "x in my_set"? | O(1) | O(n) | O(log n) | O(n log n) || Sets are hash tables, so membership does not depend on size on average.
@ Best tool to count word frequency? | A dict or Counter | A sorted tuple | A nested list | A set || You need word to count, which is a mapping. A set would lose the counts.
@ What does d.get("k", 0) return if "k" is missing? | 0 | None and adds the key | KeyError | An empty string || get returns the default and does not insert the key.

=== py-functions | Functions, comprehensions and lambdas | 8 | functions, lambda, comprehension, args, kwargs
> A good function does one thing, takes inputs, returns an output and changes nothing else.
& flow: inputs > function: one job > output
Small pure functions are easy to test, and tests are what let you trust your data code. Keep reading files, cleaning, and modelling in separate functions.

A **comprehension** builds a list, dict or set in one readable line. A **lambda** is a tiny unnamed function, handy as a sort key.
~~~
def pct_change(old, new):
    """Percent change from old to new. None if old is zero."""
    if old == 0:
        return None
    return round((new - old) / old * 100, 1)

pairs = [("jan", 100, 120), ("feb", 120, 90), ("mar", 0, 50)]
print({m: pct_change(a, b) for m, a, b in pairs})

people = [("Asha", 31), ("Ben", 24), ("Chen", 28)]
print(sorted(people, key=lambda p: p[1], reverse=True))

def report(*values, sep=", ", **labels):
    return sep.join(map(str, values)), labels
print(report(1, 2, 3, team="data"))
~~~
! A comprehension with two loops and two conditions is hard to read. Past one loop and one condition, write a normal loop.
* def → ==one job==, return a value
* [f(x) for x in xs if cond]
* {k: v for k, v in pairs}
* sorted(xs, key=lambda x: x[1])
* *args → tuple of extras, **kwargs → dict of extras
? What are *args and **kwargs? || They collect extra positional arguments into a tuple and extra keyword arguments into a dict. They are useful for wrappers and decorators that must pass arguments through unchanged.
@ What does [x*x for x in range(4) if x % 2] give? | [1, 9] | [0, 4] | [0, 1, 4, 9] | [1, 4, 9] || range(4) is 0 to 3. Odd values are 1 and 3, so the squares are 1 and 9.
@ What makes a function "pure"? | Same input gives same output, with no side effects | It uses no loops | It has no arguments | It is written in one line || Purity is about predictability, which makes testing easy.
@ sorted(rows, key=lambda r: -r["price"]) sorts by price how? | Highest first | Lowest first | Alphabetically | It fails || Negating the number reverses the order.

=== py-oop | Classes and objects for data work | 9 | oop, class, object oriented, inheritance
> A class bundles data with the functions that work on it. scikit-learn and PyTorch are both built on this idea.
& tree: class Model, the recipe | object A: its own mean 5; fit(); predict() | object B: its own mean 9; fit(); predict()
You use classes every day: «model.fit(X, y)» is a method call on an object that remembers what it learned.

**__init__** sets up a new object. **self** is the object itself. **Inheritance** lets a new class reuse an old one, as when your network extends «nn.Module».
~~~
class MeanModel:
    """Predicts the training mean. A real baseline you should always try."""
    def __init__(self):
        self.mean_ = None

    def fit(self, y):
        self.mean_ = sum(y) / len(y)
        return self              # allows chaining

    def predict(self, n):
        if self.mean_ is None:
            raise RuntimeError("call fit first")
        return [self.mean_] * n

print(MeanModel().fit([2, 4, 9]).predict(3))
~~~
## Four words worth knowing
**Encapsulation**: keep inner details inside. **Inheritance**: build on a parent class. **Polymorphism**: different classes answer the same method, so any model with «fit» and «predict» can be swapped in. **Abstraction**: show the simple interface, hide the hard part.
% A class is a recipe card. An object is one actual cake made from it.
! A list written directly in the class body is shared by all objects. Put per-object data in «__init__».
* class = blueprint, object = one real thing
* __init__ runs at creation, ==self== = this object
* fit() learns and stores, predict() uses what is stored
* polymorphism: same method name, many classes
* prefer composition when "has a" fits better than "is a"
? Why does scikit-learn give every model fit and predict? || It is polymorphism. A shared interface lets pipelines, cross-validation and grid search work with any estimator without knowing which one it is.
@ What is self? | The instance the method was called on | The parent class | A reserved global | The class file || Python passes the instance as the first argument.
@ In sklearn, attributes ending in an underscore such as coef_ are | Learned during fit | Private and must not be read | Set by the user | Deprecated || The trailing underscore marks values estimated from data.
@ Swapping LogisticRegression for RandomForest without changing other code shows | Polymorphism | Recursion | Encapsulation only | Overfitting || Both answer the same methods.

=== py-robust | Errors, generators and decorators | 10 | exceptions, generators, decorators, logging, debugging
> Solid code expects bad input, streams big data, and wraps repeated behaviour once.
& flow: 40 GB file > one line > clean it > add it up > next line
**Exceptions**: catch only the error you know how to handle. A bare «except:» hides real bugs.

**Generators** produce one item at a time using «yield». A 40 GB log can be processed with almost no memory.

**Decorators** wrap a function to add behaviour such as timing, caching or retries.
~~~
def read_amounts(lines):
    for n, line in enumerate(lines, 1):
        try:
            yield float(line)
        except ValueError:
            print(f"line {n} skipped: {line!r}")

print(sum(read_amounts(["10.5", "oops", "4"])))

import functools, time
def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        t = time.perf_counter()
        out = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - t:.4f}s")
        return out
    return wrapper

@timed
def slow_sum(n):
    return sum(range(n))
print(slow_sum(100_000))
~~~
% A list is a full bucket of water. A generator is a tap: you take a cup when you need one.
! A generator is used up after one pass. Loop over it twice and the second loop sees nothing.
* catch ==specific== errors, log them, never a bare except
* yield → one item at a time, tiny memory
* (x*x for x in xs) = generator expression
* decorator = function that takes and returns a function
* @functools.lru_cache → free caching
? When would you use a generator instead of a list? || When data is large, endless, or only needs one pass, such as reading a huge file or feeding training batches. It keeps one item in memory. I would use a list if I need indexing, length or several passes.
@ What does yield do? | Pauses the function and hands back one value | Ends the program | Returns a full list | Catches an exception || The function resumes from the same point on the next request.
@ Why is a bare except: risky? | It hides unexpected bugs, even typos | It is slower | It only catches ValueError | It is invalid Python || It also catches things like NameError and KeyboardInterrupt.
@ @lru_cache on a function helps when | The same inputs repeat and the result never changes | The function writes to a database | Inputs are lists | The function is called once || Caching needs hashable, repeating inputs and a pure result.
`);
