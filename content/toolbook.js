/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Tools and libraries: what they are for. Shown in the bubble when you select an imported name.
   name | what it does | when you use it | small example */
window.TOOLBOOK = String.raw`
# scikit-learn: simple models and models to compare with
DummyClassifier | a model that does not think. It ignores the data and, for example, always says the most frequent answer | you want to know what “doing nothing” would score. Your real model has to beat this number | DummyClassifier().fit(X, y).score(X, y)
LinearRegression | draws the straight line that fits the points best, and uses it to guess a number | you want to predict a number, such as a price from the size | LinearRegression().fit(X, y).predict([[80]])
LogisticRegression | answers a yes-or-no question and says how sure it is. In spite of its name it sorts into classes | you need a quick, readable first model: will this customer leave? | LogisticRegression().fit(X, y).predict_proba(X)
Ridge | a straight-line model that keeps its numbers small, so it does not run after every little wobble | you have many columns, or columns that say nearly the same | Ridge(alpha=1).fit(X, y)
RidgeCV | the same as Ridge, but it tries several strengths by itself and keeps the best | you do not know how strong the brake should be | RidgeCV(alphas=[0.1, 1, 10]).fit(X, y)
RidgeClassifier | Ridge for sorting into classes | you have very many columns, for instance words, and need a quick answer | RidgeClassifier().fit(X, y)
Lasso | a straight-line model that sets useless columns to exactly 0 | you want to find out which few columns matter | Lasso(alpha=0.1).fit(X, y).coef_
LassoCV | Lasso that finds the right strength by itself | you want a short list of columns without tuning by hand | LassoCV().fit(X, y)
PoissonRegressor | predicts counts, and never gives a number below 0 | you guess how often something happens: calls per hour, accidents per year | PoissonRegressor().fit(X, calls)
TweedieRegressor | predicts amounts where many are exactly 0 and a few are very large | insurance costs, rain, money spent in a shop | TweedieRegressor(power=1.5).fit(X, y)
HuberRegressor | draws a straight line and does not let a few wild points pull it away | the data contain mistakes or extreme values | HuberRegressor().fit(X, y)
RANSACRegressor | tries lines through a few random points and keeps the one most points agree with | a large part of the points is nonsense | RANSACRegressor().fit(X, y)
TheilSenRegressor | draws many small lines and takes the middle one, so outliers hardly count | you have few points and some are wrong | TheilSenRegressor().fit(X, y)
SGDClassifier | learns in small steps, a few rows at a time | the data are too large to look at all at once | SGDClassifier().partial_fit(X, y, classes=[0, 1])
# trees and teams of trees
DecisionTreeClassifier | asks a chain of yes-or-no questions until it knows the class | you want a model that one can read like a flow chart | DecisionTreeClassifier(max_depth=3).fit(X, y)
DecisionTreeRegressor | asks a chain of yes-or-no questions and answers with a number | the connection is not a straight line and you want to read it | DecisionTreeRegressor(max_depth=3).fit(X, y)
export_text | writes the questions of a decision tree as text | you want to read what the tree has learned | print(export_text(tree))
RandomForestClassifier | hundreds of different decision trees that vote | you have a table and want a good result with little tuning | RandomForestClassifier().fit(X, y)
RandomForestRegressor | hundreds of decision trees. The answer is the mean of their numbers | you predict a number from a table and do not want to tune much | RandomForestRegressor().fit(X, y)
ExtraTreesClassifier | like a random forest, but the trees split even more by chance, which makes them quicker | the forest is too slow or wobbles too much | ExtraTreesClassifier().fit(X, y)
GradientBoostingClassifier | builds small trees one after another. Each repairs the mistakes of those before | you want the best result on a table with up to some thousand rows | GradientBoostingClassifier().fit(X, y)
GradientBoostingRegressor | the same idea for numbers: each small tree repairs what is still wrong | you predict a number and every bit of quality counts | GradientBoostingRegressor().fit(X, y)
HistGradientBoostingClassifier | a much quicker form of boosting. It can also cope with empty cells | large tables. Often the best first choice | HistGradientBoostingClassifier().fit(X, y)
HistGradientBoostingRegressor | quick boosting for numbers. It can cope with empty cells | large tables where you predict a number | HistGradientBoostingRegressor().fit(X, y)
VotingClassifier | lets several different models vote | you have three decent models and want them to help each other | VotingClassifier([("a", m1), ("b", m2)])
StackingClassifier | lets several models answer, and a last model learns whom to trust when | you want the last bit of quality, for instance in a competition | StackingClassifier([("a", m1), ("b", m2)])
IsolationForest | finds odd rows: what can be separated from the rest with few cuts is unusual | you look for fraud or broken sensors and have no labels | IsolationForest().fit_predict(X)
# neighbours, margins, chance, small networks
KNeighborsClassifier | looks at the nearest known examples and lets them vote | few columns, and “similar things belong together” makes sense | KNeighborsClassifier(5).fit(X, y)
KNeighborsRegressor | takes the mean of the nearest known examples | you guess a number from similar cases, such as rents nearby | KNeighborsRegressor(5).fit(X, y)
NearestNeighbors | finds the nearest points to a point. It does not predict anything | you look for similar products, people or texts | NearestNeighbors(n_neighbors=3).fit(X).kneighbors(X)
kneighbors_graph | makes a net in which every point is tied to its nearest neighbours | you group points by who is close to whom | kneighbors_graph(X, 5)
LocalOutlierFactor | asks whether a point has fewer neighbours around it than its neighbours have | odd points can also hide between two crowds | LocalOutlierFactor().fit_predict(X)
KernelDensity | puts a small hill on every point. All hills together show where much is going on | you want a smooth picture instead of a histogram | KernelDensity(bandwidth=0.5).fit(X)
SVC | looks for the border with the widest gap between two groups | small or middle data sets with a clear border | SVC(kernel="rbf").fit(X, y)
SVR | the same idea for numbers: small mistakes inside a tube do not count | you predict a number and little mistakes do not matter | SVR().fit(X, y)
GaussianNB | works out for each class how likely this row is, and pretends the columns have nothing to do with each other | you need a very quick first model with few data | GaussianNB().fit(X, y)
MLPClassifier | a small neural network for sorting into classes | you want to try a network without PyTorch | MLPClassifier((32,)).fit(X, y)
MLPRegressor | a small neural network that gives a number | the connection is curved and you have enough data | MLPRegressor((32,)).fit(X, y)
LinearDiscriminantAnalysis | looks along the direction in which the classes lie furthest apart | few data, several classes, or you want to draw the classes | LinearDiscriminantAnalysis().fit(X, y)
QuadraticDiscriminantAnalysis | like the linear one, but every class may have its own shape, so borders can bend | the groups are spread differently | QuadraticDiscriminantAnalysis().fit(X, y)
GaussianProcessRegressor | draws a smooth curve through the points and also says where it is unsure | you have few, expensive measurements | GaussianProcessRegressor().fit(X, y).predict(X, return_std=True)
RBF | a rule for a Gaussian process: points close together have nearly the same value | the curve should be very smooth | RBF(length_scale=1.0)
Matern | like RBF, but the curve may be rougher | real measurements that are not perfectly smooth | Matern(nu=1.5)
WhiteKernel | tells a Gaussian process: a part of this is only noise | the measurements wobble by chance | RBF() + WhiteKernel()
ExpSineSquared | a rule for things that repeat, such as a day or a year | the curve has a rhythm | ExpSineSquared(periodicity=12)
DotProduct | a rule for a straight trend | the values rise or fall steadily | DotProduct() + WhiteKernel()
Nystroem | bends the data into a new space, using a sample of the rows, so that a straight line is enough there | you want an SVM with curves on large data | make_pipeline(Nystroem(), SGDClassifier())
RBFSampler | the same goal as Nystroem, but with random waves instead of sample rows | very large data and a simple model behind it | RBFSampler().fit_transform(X)
SelfTrainingClassifier | lets a model label the rows it is sure about, and learns from them again | few rows have a label and many have none | SelfTrainingClassifier(LogisticRegression()).fit(X, y)
MultiOutputClassifier | trains one model for each question | one row has several answers at once, such as tags | MultiOutputClassifier(LogisticRegression()).fit(X, Y)
ClassifierChain | several yes-or-no models in a row. Each sees the answers before it | the tags belong together: beach often comes with sun | ClassifierChain(LogisticRegression()).fit(X, Y)
# groups without labels, and fewer columns
KMeans | sorts points into k groups. Each point belongs to the nearest middle | you look for customer groups and know roughly how many | KMeans(3).fit_predict(X)
MiniBatchKMeans | KMeans that learns from small portions, so it is much quicker | very many rows | MiniBatchKMeans(3).fit_predict(X)
DBSCAN | finds crowds of any shape and leaves lonely points out | you do not know how many groups there are, and there is noise | DBSCAN(eps=0.5).fit_predict(X)
HDBSCAN | like DBSCAN, but it finds the right distance by itself | crowds of different density | HDBSCAN().fit_predict(X)
AgglomerativeClustering | joins the two nearest groups again and again until few are left | you want groups inside groups, like a family tree | AgglomerativeClustering(3).fit_predict(X)
SpectralClustering | groups by who is connected with whom, not by distance to a middle | rings, snakes and other odd shapes | SpectralClustering(2).fit_predict(X)
GaussianMixture | describes the data as several bell-shaped heaps and says how much a point belongs to each | groups overlap, and “70% this, 30% that” helps you | GaussianMixture(3).fit(X).predict_proba(X)
BayesianGaussianMixture | the same, but heaps that are not needed shrink away | you do not know the number of heaps | BayesianGaussianMixture(n_components=10).fit(X)
PCA | squeezes many columns into a few new ones and keeps as much difference as possible | too many columns, or you want to draw them in two dimensions | PCA(2).fit_transform(X)
FastICA | pulls mixed signals apart again | two voices on two microphones, or heart and muscle in one signal | FastICA(2).fit_transform(X)
NMF | takes a table without negative numbers apart into a few building blocks | topics in texts, parts of faces | NMF(5).fit_transform(X)
LatentDirichletAllocation | finds topics: words that often appear together | a heap of texts, and nobody has read them | LatentDirichletAllocation(5).fit(counts)
TSNE | draws points with many columns on a flat map, so that neighbours stay neighbours | you want to look at groups. Distances between far groups mean nothing | TSNE().fit_transform(X)
trustworthiness | says how many neighbours on the map were neighbours before, from 0 to 1 | you want to check a t-SNE or PCA map | trustworthiness(X, X2)
# getting the data ready
StandardScaler | brings every column to the mean 0 and the usual spread 1 | age and income stand side by side, and the larger numbers must not win only because they are large | StandardScaler().fit_transform(X)
MinMaxScaler | squeezes every column into the space from 0 to 1 | the model wants fixed borders, such as pixels | MinMaxScaler().fit_transform(X)
RobustScaler | scales with the middle value, so that extreme values do not disturb it | the data have outliers | RobustScaler().fit_transform(X)
QuantileTransformer | replaces values by their place in the order | very crooked columns, such as income | QuantileTransformer().fit_transform(X)
OneHotEncoder | makes one yes-or-no column out of each category | a column holds words such as red, blue, and the model needs numbers | OneHotEncoder().fit_transform(df[["colour"]])
TargetEncoder | replaces a category by the mean of the answer in this category, carefully, without cheating | a column with hundreds of different words, such as post codes | TargetEncoder().fit_transform(X, y)
PolynomialFeatures | adds squares and products of the columns | a straight-line model should be able to bend | PolynomialFeatures(2).fit_transform(X)
SplineTransformer | cuts a column into pieces that are joined smoothly | a straight-line model should follow a curve | SplineTransformer().fit_transform(X)
SimpleImputer | fills empty cells with the mean, the middle or the most frequent value | the model does not accept gaps | SimpleImputer(strategy="median").fit_transform(X)
KNNImputer | fills an empty cell with the mean of the most similar rows | gaps where other columns give a hint | KNNImputer().fit_transform(X)
CountVectorizer | turns texts into a table: one column for each word, and how often it appears | a model should read texts | CountVectorizer().fit_transform(["good film", "bad film"])
TfidfVectorizer | counts words too, but words that stand everywhere, such as “the”, count little | searching and sorting texts without a neural network | TfidfVectorizer().fit_transform(texts)
SelectKBest | keeps only the k columns that have most to do with the answer | too many columns | SelectKBest(k=10).fit_transform(X, y)
f_classif | gives each column a mark: how different are its means between the classes? | you look for useful columns with a straight effect | f_classif(X, y)
mutual_info_classif | measures how much a column tells about the class, also when the connection is curved | you look for useful columns of any kind | mutual_info_classif(X, y)
mutual_info_regression | measures how much a column tells about a number | the same as above, for predicting a number | mutual_info_regression(X, y)
make_pipeline | ties several steps into one: scale, then learn | always, when you prepare data. It makes sure that nothing leaks from the test | make_pipeline(StandardScaler(), LogisticRegression())
make_union | does several preparations side by side and puts the columns together | you want word counts and letter counts at the same time | make_union(CountVectorizer(), TfidfVectorizer())
make_column_transformer | gives different columns different treatment | numbers should be scaled and words encoded | make_column_transformer((StandardScaler(), ["age"]), (OneHotEncoder(), ["city"]))
TransformedTargetRegressor | changes the answer before learning and changes it back afterwards | prices, where one learns better with the logarithm | TransformedTargetRegressor(Ridge(), func=np.log1p, inverse_func=np.expm1)
# splitting, testing, tuning
train_test_split | cuts the data by chance into one part for learning and one for testing | always, before the first model. Otherwise you test with questions it already knows | train_test_split(X, y, test_size=0.2)
cross_val_score | tests a model several times on different parts and gives one mark for each | one single split could be luck | cross_val_score(model, X, y, cv=5).mean()
cross_validate | like cross_val_score, but with several marks and the time it took | you want more than one number for each round | cross_validate(model, X, y, scoring=["f1", "recall"])
cross_val_predict | gives a guess for every row, always from a model that has not seen this row | you want to look at the mistakes one by one | cross_val_predict(model, X, y)
KFold | cuts the rows into k equal parts that take turns as the test | cross-validation with ordinary rows | KFold(5, shuffle=True)
StratifiedKFold | the same, but every part has the same share of each class | one class is rare | StratifiedKFold(5)
RepeatedStratifiedKFold | does this several times with new shuffling | few rows, and the marks wobble | RepeatedStratifiedKFold(n_splits=5, n_repeats=10)
GroupKFold | keeps rows that belong together in the same part | several rows for one patient or customer | GroupKFold(5).split(X, y, groups=patient)
GroupShuffleSplit | one random split in which groups stay whole | the same, but you only need one test part | GroupShuffleSplit(test_size=0.2)
TimeSeriesSplit | always learns from earlier rows and tests on later ones | data with a date. The future must not explain the past | TimeSeriesSplit(5)
GridSearchCV | tries all combinations of settings and keeps the best | few settings with few values | GridSearchCV(model, {"C": [0.1, 1, 10]})
RandomizedSearchCV | tries a number of random combinations | many settings. Mostly it finds something good much sooner | RandomizedSearchCV(model, settings, n_iter=30)
learning_curve | shows how the mark grows with more data | you ask: would more data help? | learning_curve(model, X, y)
validation_curve | shows how the mark changes with one setting | you want to see where overfitting begins | validation_curve(model, X, y, param_name="max_depth", param_range=[1, 2, 3])
permutation_importance | shuffles one column and looks how much worse the model becomes | you want to know which columns a model really uses | permutation_importance(model, X, y)
CalibratedClassifierCV | repairs the percentages of a model, so that 80% really means 8 of 10 | you use the probability itself, for prices or medicine | CalibratedClassifierCV(model).fit(X, y)
calibration_curve | compares what a model said (70%) with how often it happened | you want to see whether its percentages can be trusted | calibration_curve(y, p, n_bins=10)
# marks for a model
accuracy_score | the share of right answers | the classes are about equally frequent | accuracy_score([1, 0, 1], [1, 0, 0]) is 0.67
precision_score | of all that the model called “yes”, how many were really yes? | a false alarm is expensive | precision_score(y, said)
recall_score | of all real “yes” cases, how many did the model find? | missing one is expensive, such as an illness | recall_score(y, said)
f1_score | one number out of precision and recall. It is only high when both are high | one class is rare | f1_score(y, said)
confusion_matrix | a small table: what was true and what did the model say? | you want to see which mistakes it makes | confusion_matrix(y, said)
classification_report | precision, recall and F1 for every class as one table | a quick look at everything | print(classification_report(y, said))
roc_auc_score | how often does a real yes get a higher mark than a real no? 0.5 is guessing, 1 is perfect | you judge the order, without choosing a limit yet | roc_auc_score(y, p)
roc_curve | the hits and false alarms for every possible limit | you want to draw the ROC curve or choose a limit | roc_curve(y, p)
average_precision_score | sums up precision over all limits | the yes class is very rare | average_precision_score(y, p)
log_loss | punishes wrong probabilities, and very sure wrong ones most of all | the percentages matter, not only yes or no | log_loss(y, p)
brier_score_loss | the mean squared distance between the probability and what happened. Small is good | you compare forecasts such as “30% rain” | brier_score_loss(y, p)
hamming_loss | the share of wrong labels when a row can have several | tags | hamming_loss(Y, said)
cohen_kappa_score | how much two people agree beyond pure chance | you check whether labels are reliable | cohen_kappa_score(ana, ben)
silhouette_score | says whether groups are tight and far apart, from -1 to 1 | you ask how many clusters are good | silhouette_score(X, groups)
adjusted_rand_score | compares two ways of grouping. 1 is the same, about 0 is chance | you know the true groups and check a clustering | adjusted_rand_score(true, found)
mean_poisson_deviance | how far count forecasts are off, fair for small and large counts | you predict numbers of events | mean_poisson_deviance(y, said)
cosine_similarity | compares the direction of two rows of numbers: 1 is the same, 0 is nothing in common | you compare texts or embeddings | cosine_similarity([[1, 0]], [[1, 1]])
# practice data
load_iris | 150 flowers of three kinds with four measurements | you want to try something quickly | X, y = load_iris(return_X_y=True)
load_wine | 178 wines of three kinds with 13 measurements | a small table with several classes | load_wine(as_frame=True).frame
load_digits | 1,797 handwritten digits as small pictures of 8 by 8 pixels | first steps with pictures | X, y = load_digits(return_X_y=True)
load_breast_cancer | 569 tissue samples with 30 measurements: harmless or not | a real yes-or-no example | X, y = load_breast_cancer(return_X_y=True)
load_diabetes | 442 patients with ten values, and how the illness went on after a year | a real example for predicting a number | X, y = load_diabetes(return_X_y=True)
make_classification | invents a table with classes | you want practice data and know what is true | make_classification(1000, weights=[0.9])
make_regression | invents a table with a number to predict | you want to test a model for numbers | make_regression(200, 5, noise=10)
make_blobs | invents round heaps of points | you try out clustering | make_blobs(300, centers=3)
make_moons | invents two half-moons that lie inside each other | you want to show that a straight border is not enough | make_moons(300, noise=0.1)
make_circles | invents a ring around a ring | the same: no straight line can separate them | make_circles(300, factor=0.5)
make_friedman1 | invents data in which only five columns matter and the connection is curved | you test whether a model finds the important columns | make_friedman1(500)
# science with SciPy
stats | statistics: tests, curves of chance, and measures | you ask: could this be chance? | stats.ttest_ind(a, b).pvalue
norm | the bell curve | how likely is a value below 1.96? | norm.cdf(1.96) is 0.975
binom | how many hits in n tries | coins, clicks, defects | binom.pmf(2, 10, 0.5)
poisson | how many events in a fixed time | calls per hour | poisson.pmf(3, 2.5)
beta | what do we believe about a share after some hits and misses? | Bayesian A/B tests | beta(8, 4).mean()
binomtest | tests whether a share fits an assumption | 60 heads in 100 throws: is the coin fair? | binomtest(60, 100, 0.5).pvalue
ttest_ind | tests whether two groups have different means | group A against group B | ttest_ind(a, b).pvalue
ks_2samp | tests whether two samples look as if they came from the same source | have the data changed since last month? | ks_2samp(old, new).pvalue
trim_mean | the mean after cutting off the largest and smallest few percent | a few extreme values disturb the mean | trim_mean(x, 0.1)
theilslopes | a trend line that outliers cannot bend | measurements with some mistakes | theilslopes(y, x)
wasserstein_distance | how much earth must be moved to make one heap out of the other? | you compare two distributions, for instance for drift | wasserstein_distance(a, b)
minimize | looks for the input that makes a function as small as possible | you want the best settings of something that can be worked out | minimize(lambda x: (x - 3)**2, 0).x is 3
curve_fit | finds the numbers in your own formula so that it fits the points | you know the shape of the curve, for example a decay | curve_fit(lambda t, a, b: a * np.exp(-b * t), t, y)
least_squares | makes a list of mistakes as small as possible together, also with limits | fitting with your own rule for mistakes | least_squares(errors, start)
linprog | finds the best plan when everything is a straight line: costs, limits | how much of each product with limited material? | linprog(costs, A_ub=A, b_ub=b)
milp | the same, but some numbers must be whole | trucks and people come only in whole pieces | milp(c, constraints=limits, integrality=1)
LinearConstraint | writes down a limit such as “together at most 100” | you give it to milp or minimize | LinearConstraint([[1, 1]], ub=100)
Bounds | writes down the smallest and largest value allowed | an amount may not be below 0 | Bounds(0, 10)
nnls | fits a mixture in which no part may be negative | which ingredients are in it, and how much? | nnls(A, b)
linear_sum_assignment | pairs people and tasks so that the whole is cheapest | drivers and trips, detected and real boxes | linear_sum_assignment(cost)
linkage | joins the nearest groups step by step and writes the family tree down | you want to draw a tree of similarities | linkage(X, "ward")
fcluster | cuts this family tree into groups | after linkage | fcluster(Z, 3, "maxclust")
ndimage | tools for pictures and grids of numbers: smoothing, edges, counting shapes | a picture is a table of numbers and you want to change it | ndimage.gaussian_filter(img, 2)
median_filter | replaces each point by the middle value of its neighbours | single wrong pixels, “salt and pepper” | median_filter(img, 3)
uniform_filter | replaces each point by the mean of its neighbours | quick smoothing | uniform_filter(img, 3)
correlate2d | slides a small pattern over a picture and notes how well it fits at each place | this is what a convolution layer does | correlate2d(img, kernel)
find_peaks | finds the tops in a line | heart beats in an ECG, busy hours | find_peaks(signal, height=1)
# Python: lists and counting
Counter | counts how often each thing appears | the most frequent words, votes, letters | Counter("hello") gives l: 2, h: 1, ...
defaultdict | a dictionary that makes a starting value by itself when a key is new | you collect things into groups | d = defaultdict(list); d["a"].append(1)
deque | a row you can add to and take from quickly at both ends | queues, or the last n values | deque(maxlen=3)
OrderedDict | a dictionary that can also move a pair to the end | you build a cache by hand | d.move_to_end("a")
namedtuple | a fixed row whose places have names | small records without a class | namedtuple("Point", "x y")(1, 2).x
bisect | finds the place in a sorted list by halving again and again | many searches in a sorted list | bisect([1, 3, 5], 4) is 2
bisect_left | the same, but before equal values | how many values are smaller than x? | bisect_left([1, 3, 3], 3) is 1
merge | walks through several sorted lists as if they were one | sorted files that are too large together | list(merge([1, 4], [2, 3]))
accumulate | adds up and keeps every step on the way | running totals | list(accumulate([1, 2, 3])) is [1, 3, 6]
chain | hangs several lists behind each other | you want to walk through all of them in one loop | list(chain([1, 2], [3])) is [1, 2, 3]
combinations | all ways to pick n things, when the order does not matter | every pair of columns | list(combinations("abc", 2))
permutations | all orders of the things | small puzzles: which order is best? | list(permutations([1, 2, 3]))
product | every combination of one from each list, like loops inside loops | all settings that should be tried | list(product("ab", [1, 2]))
count | counts for ever: 0, 1, 2, ... | you need numbers without an end | next(count(10)) is 10
groupby | puts neighbours that are equal into one group. Sort first! | runs of equal things | [k for k, g in groupby("aabb")]
islice | takes only the first few of something endless or very large | looking into a huge file | list(islice(count(), 3)) is [0, 1, 2]
pairwise | gives each neighbour pair: first with second, second with third | differences from day to day | list(pairwise([1, 4, 9]))
TopologicalSorter | puts jobs in an order in which nothing begins before what it needs | build steps, data pipelines | list(TopologicalSorter({"b": {"a"}}).static_order())
# Python: functions
lru_cache | remembers answers, so that the same question is not worked out twice | slow functions that are asked the same again | @lru_cache above def fib(n)
cached_property | works a value out once and keeps it in the object | something expensive that belongs to an object | @cached_property above def total(self)
partial | makes a new function in which some inputs are already filled in | you always call it with the same setting | double = partial(pow, exp=2)
reduce | folds a list into one value, two at a time | multiplying all numbers | reduce(lambda a, b: a * b, [2, 3, 4]) is 24
singledispatch | picks the right version of a function by the kind of input | show numbers and lists differently | @singledispatch above def show(x)
wraps | keeps the name and the help text when one function wraps another | inside a decorator | @wraps(f) above def inner()
contextmanager | makes your own word for “with”: something before, something after | open and close, start and stop a clock | @contextmanager above def timer()
suppress | lets one kind of error pass silently | deleting a file that may not be there | with suppress(FileNotFoundError): ...
# Python: classes and kinds
dataclass | writes the boring parts of a class for you: storing the inputs, printing, comparing | a class that mostly holds data | @dataclass above class Point
field | fine settings for one entry of a dataclass, for instance an empty list to begin with | the starting value is a list or a dictionary | items: list = field(default_factory=list)
asdict | turns a dataclass object into a dictionary | you want to save it as JSON | asdict(Point(1, 2))
replace | makes a copy of a dataclass object with one thing changed | objects that must not be changed | replace(p, x=5)
Enum | a fixed list of choices with names | a status can only be open, paid or closed | class Status(Enum): OPEN = 1
IntEnum | an Enum whose choices also behave like whole numbers | levels that can be compared | class Level(IntEnum): LOW = 1
auto | gives the next number by itself in an Enum | the numbers do not matter to you | RED = auto()
ABC | the base for a class that is only a plan. One cannot make objects of it | all kinds of a thing must have the same functions | class Model(ABC)
abstractmethod | marks a function that every real class has to write itself | together with ABC | @abstractmethod above def fit(self)
Protocol | describes what an object must be able to do, whatever class it is | “anything with a fit function is fine” | class HasFit(Protocol)
runtime_checkable | lets isinstance check a Protocol while the program runs | together with Protocol | @runtime_checkable above the class
TypedDict | says which keys a dictionary has and of which kind they are | data from JSON | class User(TypedDict): name: str
NamedTuple | a fixed row with names and kinds for its places | small records | class Point(NamedTuple): x: int
NotRequired | marks a key that may be missing in a TypedDict | optional data | age: NotRequired[int]
Literal | only these exact values are allowed | a setting such as “small” or “large” | size: Literal["s", "l"]
Callable | says: here belongs a function | an input that is a function | f: Callable[[int], str]
TypeVar | a stand-in for a kind: whatever goes in also comes out | functions for lists of anything | T = TypeVar("T")
get_args | reads the parts of a kind note | you want the choices of a Literal as a list | get_args(Literal["s", "l"])
# Python: numbers, dates, text
Decimal | exact decimal numbers. 0.1 + 0.2 is really 0.3 | money | Decimal("0.1") + Decimal("0.2")
ROUND_HALF_UP | the rounding from school: 0.5 goes up | invoices, together with Decimal | Decimal("2.5").quantize(1, ROUND_HALF_UP)
Fraction | exact fractions | a third should stay a third | Fraction(1, 3) + Fraction(1, 6) is 1/2
sqrt | the square root: which number times itself gives this? | distances, spreads | sqrt(9) is 3.0
exp | e (about 2.718) to the power of x. It grows very fast | growth, softmax | exp(0) is 1.0
log | the logarithm: how often must I multiply to get there? It tames large numbers | prices, probabilities | log(100, 10) is 2.0
log2 | how often can I halve until 1 is left? | bits, entropy, binary search | log2(8) is 3.0
ceil | rounds up to the next whole number | how many boxes, buses, pages | ceil(4.1) is 5
comb | how many ways to pick k out of n, order does not matter | lotteries, hands of cards | comb(5, 2) is 10
perm | how many ways to pick k out of n when the order counts | gold, silver, bronze | perm(5, 2) is 20
factorial | multiplies all numbers down to 1: how many orders are there? | arranging things | factorial(4) is 24
prod | multiplies everything | chances that must all come true | prod([2, 3, 4]) is 24
dist | the straight distance between two points | the nearest shop | dist((0, 0), (3, 4)) is 5.0
sin | the height of a wave at this angle | rhythms, circles, maps | sin(0) is 0.0
cos | like sin, but the wave begins at the top | rhythms, circles, maps | cos(0) is 1.0
asin | turns a sine back into an angle | distances on the globe | asin(1) is about 1.57
radians | turns degrees into the unit that sin and cos want | latitude and longitude | radians(180) is about 3.14
erf | a ready-made area under the bell curve | probabilities without SciPy | erf(0) is 0.0
erfc | 1 minus erf: the small rest in the tail | very small probabilities | erfc(3)
mean | the average: everything together, divided by how many | an ordinary middle | mean([1, 2, 6]) is 3
median | the value in the middle when all stand in order | a few extreme values would pull the mean away | median([1, 2, 99]) is 2
mode | the most frequent value | favourite size, favourite answer | mode(["s", "m", "m"]) is "m"
stdev | how far the values usually lie from their mean | is 5 more than usual a lot? | stdev([2, 4, 6]) is 2.0
geometric_mean | the mean for growth: multiply, then take the root | yearly growth rates | geometric_mean([1, 4]) is 2.0
harmonic_mean | the mean for speeds and shares. Small values count more | average speed there and back | harmonic_mean([40, 60]) is 48.0
NormalDist | a bell curve you can calculate with, without SciPy | how likely is more than 180 cm? | NormalDist(170, 8).cdf(180)
datetime | a moment: date and time together | when did it happen? | datetime(2026, 1, 31, 9, 30)
date | a day without a time | birthdays, deadlines | date(2026, 3, 1) - date(2026, 2, 1)
timedelta | a length of time | in 7 days, 3 hours ago | date(2026, 1, 1) + timedelta(days=7)
timezone | says how far a clock is away from world time | times from several countries | datetime.now(timezone.utc)
ZoneInfo | the rules of a real place, with summer time | times for people in a city | datetime.now(ZoneInfo("America/Chicago"))
SequenceMatcher | says how similar two texts are, from 0 to 1 | typing mistakes in names | SequenceMatcher(None, "anna", "ana").ratio()
fnmatch | checks a name against a pattern with a star | all files that end with .csv | fnmatch("a.csv", "*.csv") is True
HTMLParser | reads a web page piece by piece: here a tag begins, here is text | taking text out of simple pages | class P(HTMLParser): def handle_data(self, t)
urlparse | takes a web address apart: host, path, question | which site does this link lead to? | urlparse("https://a.org/x?q=1").netloc
parse_qs | reads the part of an address behind the question mark | which search was it? | parse_qs("q=cat&n=2")
urlencode | builds this part out of a dictionary, with all special signs made safe | asking a web service | urlencode({"q": "red cup"})
Path | an address of a file or folder that you can work with | finding, reading and writing files | Path("data") / "sales.csv"
# Python: several things at once, testing, web
ThreadPoolExecutor | several workers that take turns | the program mostly waits, for websites or files | ThreadPoolExecutor(8).map(load, links)
ProcessPoolExecutor | several real copies of Python side by side | the processor is busy with calculating | ProcessPoolExecutor().map(slow, numbers)
Queue | a safe line for handing things from one worker to another | one makes, the other uses | q = Queue(); q.put(1); q.get()
Mock | a stand-in that accepts everything and remembers how it was called | tests should not really send mails | m = Mock(return_value=5); m()
patch | swaps a function for a stand-in, only while the test runs | testing without the internet | with patch("app.load") as m: ...
BaseModel | describes what data must look like, and checks it when data come in | answers of web services and language models | class User(BaseModel): age: int
Field | extra rules for one entry: smallest, largest, description | an age between 0 and 120 | age: int = Field(ge=0, le=120)
FastAPI | makes a web service out of Python functions | others should be able to ask your model over the web | app = FastAPI()
Image | opens, changes and saves pictures | every program that works with photos | Image.open("cat.jpg").resize((224, 224))
ImageOps | ready-made changes: turn upright, mirror, grey | photos from phones often lie on their side | ImageOps.exif_transpose(img)
# deep learning, language, big data
nn | the building blocks of neural networks: layers, activations, losses | you build a network with PyTorch | nn.Linear(10, 1)
DataLoader | hands out the training data in small shuffled portions | training a network | DataLoader(data, batch_size=32, shuffle=True)
TensorDataset | ties inputs and answers together, row by row | before a DataLoader | TensorDataset(X, y)
SentenceTransformer | turns a sentence into a row of numbers, so that similar meanings lie close together | search by meaning, RAG | SentenceTransformer("all-MiniLM-L6-v2").encode("hi")
pipeline | the quickest way to use a ready model: text in, answer out | trying a model in one line | pipeline("sentiment-analysis")("I like it")
AutoTokenizer | loads the fitting cutter that turns text into the numbers of a model | before every language model | AutoTokenizer.from_pretrained("bert-base-uncased")
AutoModelForSequenceClassification | loads a language model that sorts texts into classes | is this review good or bad? Fine-tuning | AutoModelForSequenceClassification.from_pretrained(name, num_labels=2)
SparkSession | the door to Spark, which shares work among many computers | tables too large for one computer | SparkSession.builder.getOrCreate()
functions | the functions for columns in Spark: sum, avg, when | mostly called F | F.sum("price")
Window | says over which neighbouring rows Spark should calculate | rank inside each city, running totals | Window.partitionBy("city").orderBy("day")
Prophet | a ready-made forecast with trend, seasons and holidays | daily business numbers and little time | Prophet().fit(df).predict(future)
dag | turns a function into a plan for Airflow: which jobs, when, in which order | work that runs every night | @dag(schedule="@daily")
task | turns a function into one step of such a plan | inside an Airflow plan | @task above def load()
SKLearn | sends a scikit-learn program to AWS and trains it there | training in the cloud | SKLearn("train.py", ...)
`;
/* whole libraries: name | what it is for | when you use it */
window.LIBBOOK = String.raw`
numpy | quick calculations with many numbers at once. Nearly every other library is built on it | you have lists of numbers, tables or pictures
pandas | working with tables: read, filter, group, join. Like a spreadsheet you write in words | your data have rows and columns
math | mathematics for single numbers: roots, logarithms, angles | you calculate with one number at a time
random | random numbers and random choices | games, samples, simulations
statistics | simple statistics that come with Python: mean, median, spread | a few numbers and no NumPy
sklearn | scikit-learn, the standard toolbox for machine learning with tables | prepare, learn, test, compare
sklearn.linear_model | models that draw a straight line through the data | a quick, readable first model
sklearn.tree | decision trees: chains of yes-or-no questions | you want to be able to read the model
sklearn.ensemble | teams of many models, such as forests and boosting | good results on tables
sklearn.dummy | models that do not think, for comparing | what would doing nothing score?
sklearn.neighbors | models that ask the nearest examples | similar things belong together
sklearn.svm | models that look for the widest gap between groups | small data with a clear border
sklearn.naive_bayes | quick models that count chances | texts, few data
sklearn.neural_network | small neural networks | a network without PyTorch
sklearn.cluster | sorting things into groups without knowing the answers | customer groups
sklearn.mixture | groups that overlap, as bell-shaped heaps | “70% this, 30% that”
sklearn.decomposition | squeezing many columns into a few | too many columns, or a drawing
sklearn.manifold | flat maps of data with many columns | looking at groups
sklearn.discriminant_analysis | looking along the direction that separates the classes best | few data, several classes
sklearn.gaussian_process | smooth curves that know where they are unsure | few, expensive measurements
sklearn.gaussian_process.kernels | rules that say how smooth or regular such a curve is | together with a Gaussian process
sklearn.kernel_approximation | shortcuts that let a straight-line model bend | large data
sklearn.preprocessing | getting columns ready: scaling, encoding | before the model
sklearn.impute | filling empty cells | the model does not accept gaps
sklearn.compose | different treatment for different columns | numbers and words in one table
sklearn.pipeline | tying steps together into one | so that nothing leaks from the test
sklearn.feature_extraction.text | turning texts into numbers | a model should read
sklearn.feature_selection | choosing the useful columns | too many of them
sklearn.model_selection | splitting, testing fairly, and trying out settings | before you believe a result
sklearn.metrics | marks for a model: how good is it, and which mistakes does it make? | after predicting
sklearn.metrics.pairwise | comparing every row with every other | similar texts or people
sklearn.inspection | looking into a finished model: which columns does it use? | explaining
sklearn.calibration | making percentages honest | 80% should mean 8 of 10
sklearn.datasets | practice data, real and invented | trying something out
sklearn.multioutput | several answers for one row | tags
sklearn.semi_supervised | learning with few labels and many rows without | labels are expensive
scipy | mathematics for science: statistics, best values, signals, pictures | NumPy is not enough
scipy.stats | statistics: tests and curves of chance | could it be chance?
scipy.optimize | looking for the best values and fitting curves | least cost, best plan
scipy.signal | working with signals such as sound or heart beats | filtering, finding peaks
scipy.ndimage | working with pictures and grids | smoothing, counting shapes
scipy.cluster.hierarchy | groups inside groups, as a family tree | how are things related?
matplotlib.pyplot | drawing charts: lines, bars, dots | you want to see your data
seaborn | beautiful statistical charts with little code | a quick look at a table
plotly.express | charts one can touch: hover, zoom, click | web pages and dashboards
torch | PyTorch: neural networks, on the graphics card too | deep learning
torch.nn | the building blocks of a network: layers and losses | building a model
torch.utils.data | handing out training data in portions | training
torchvision | pictures for PyTorch: data, ready models, changes | computer vision
transformers | ready language, picture and sound models from Hugging Face | using or fine-tuning a large model
sentence_transformers | turning sentences into numbers that carry their meaning | search by meaning
timm | hundreds of ready picture models | a strong starting point for pictures
keras | neural networks with few lines | a gentle way into deep learning
jax | NumPy that can work out slopes and run on graphics cards | research and speed
jax.numpy | the NumPy of JAX | the same functions, but quicker on a graphics card
polars | tables like pandas, but quicker and with less memory | large tables on one computer
duckdb | a database inside your program that answers SQL on files at once | SQL on CSV and Parquet
sqlite3 | a small database in one file, comes with Python | storing data without a server
pyspark.sql | tables and SQL on many computers at once | data too large for one machine
ray | sharing Python work among many processors or computers | large experiments
prophet | ready-made forecasts with seasons and holidays | business numbers by day
mlflow | a diary for experiments: settings, marks, models | you try many versions
airflow.sdk | plans for work that runs regularly, in the right order | nightly data jobs
boto3 | talking to Amazon's cloud from Python | files in S3, starting machines
sagemaker.sklearn | training scikit-learn models in Amazon's cloud | large trainings
streamlit | small web apps out of a Python script | showing a model to others
fastapi | web services out of Python functions | other programs ask your model
pydantic | checking that data look as agreed | input from outside
requests | asking web addresses | data from a web service
cv2 | OpenCV: working with pictures and video | reading, cutting, finding edges
PIL | opening, changing and saving pictures (Pillow) | photos
joblib | saving models and sharing out loops | keeping a trained model
collections | special kinds of lists and dictionaries: counting, queues | the ordinary ones are too clumsy
itertools | clever ways to walk through lists | pairs, combinations, running totals
functools | tools for working with functions | remembering answers, filling in inputs
heapq | always having the smallest item at hand | the ten largest of a million
bisect | finding a place in a sorted list by halving | quick searching
copy | real copies of things | changing one without the other
json | reading and writing JSON, the most common text form for data | web services, settings
csv | reading and writing CSV files line by line | simple tables without pandas
re | finding patterns in text (regular expressions) | mail addresses, numbers in a text
os | files, folders and settings of the computer | reading a password from the surroundings
sys | Python itself: its version, its memory, its way out | options and stopping
io | files that only live in memory | treating a text as if it were a file
time | clocks and waiting | how long does it take?
timeit | measuring very short pieces of code exactly | which way is quicker?
datetime | dates and times | how many days between?
zoneinfo | the time zones of the world | clocks in several cities
pendulum | dates and times with less trouble | many time zones
pathlib | addresses of files and folders | all CSV files in a folder
tempfile | files and folders that disappear by themselves | tests
gzip | packing and unpacking files | large text files
zlib | packing data | less memory, less to send
pickle | saving Python things to a file. Never open one from strangers | keeping results for yourself
pickletools | looking inside a pickle without running it | checking a file you do not trust
hashlib | fingerprints of data: the same data give the same sign | has the file changed?
hmac | fingerprints with a secret key | is this message really from him?
secrets | random values nobody can guess | passwords, keys
base64 | writing bytes as plain letters | pictures inside JSON
struct | numbers as raw bytes | binary files
uuid | numbers that exist only once | an identity for each order
decimal | exact decimal numbers | money
fractions | exact fractions | a third stays a third
typing | notes that say which kind of value belongs where | larger programs
types | the names of the kinds of things in Python | asking what something is
dataclasses | small classes with little typing | things that hold data
enum | fixed lists of choices | a status
abc | rules that every class of a family has to keep | plans for classes
contextlib | helpers for the word “with” | open and close
logging | a diary of what a program does | instead of print in real programs
warnings | switching warnings on or off | a known warning disturbs
traceback | the way to an error, as text | writing errors into a diary
argparse | options typed behind a command | your script gets settings
subprocess | starting other programs | calling git or ffmpeg
threading | several things side by side inside one program | waiting for several things
concurrent.futures | sharing work among several workers | many downloads or calculations
asyncio | doing other things while waiting | hundreds of web requests
queue | safe lines between workers | one makes, one uses
unittest.mock | stand-ins for tests | tests without internet or mails
doctest | testing the examples in the help text | small functions
cProfile | measuring where the time goes | the program is slow
pstats | reading these measurements | after cProfile
tracemalloc | measuring who uses the memory | memory grows and grows
inspect | looking at functions from outside: their inputs, their text | tools for programmers
ast | reading Python code as data | checking code without running it
dis | the small steps behind Python code | how does Python work inside?
weakref | names that do not keep a thing alive | caches
platform | which computer and which Python is this? | error reports
importlib | bringing in libraries by their name as text | plug-ins
importlib.metadata | which version of a library is installed? | reports
unicodedata | the letters of all languages | é in two spellings
html | text for web pages, with special signs made safe | showing what users typed
html.parser | reading web pages piece by piece | simple pages
urllib.parse | taking web addresses apart and building them | links
urllib.robotparser | asking whether a site allows programs to read it | before you collect pages
ipaddress | addresses of computers in a network | is this one inside our office?
fnmatch | file names with a star | all .csv files
graphlib | putting jobs in the right order | pipelines
difflib | comparing texts | what has changed?
colorsys | turning colours from one system into another | hue and brightness
tomllib | reading settings files such as pyproject.toml | settings
dplyr | R: working with tables in small readable steps | filter, group, summarise
ggplot2 | R: charts built up in layers | every serious chart in R
arrow | R: large files without loading them completely | Parquet folders
usethis | R: sets up projects and packages for you | a new package
testthat | R: tests for your functions | before others use them
devtools | R: help with building packages | your own package
renv | R: remembers the versions of your packages | the same result next year
shiny | R: web apps with a slider and a chart | letting others play with numbers
sf | R: maps and shapes | data with a place
jsonlite | R: reading and writing JSON | web services
httr2 | R: asking web addresses | web services
DBI | R: talking to databases | SQL from R
RSQLite | R: a small database in one file | practice with SQL
`;
/* more words for the bubble: methods, errors, and R */
window.CODEBOOK.py += String.raw`
.c_ | puts rows of numbers side by side as the columns of one table | np.c_[[1, 2], [3, 4]] is [[1, 3], [2, 4]]
.r_ | hangs rows of numbers behind each other | np.r_[1, 2, 5:8] is 1, 2, 5, 6, 7
.mgrid | makes all points of a grid | np.mgrid[0:3, 0:3]
.beta | random shares between 0 and 1, or the curve of such shares | beta(8, 4) lies mostly near 0.67
.gamma | random waiting times or amounts: always above 0, with a long tail | r.gamma(2, 3, 100)
.lognormal | random amounts such as incomes: many small, a few very large | r.lognormal(3, 0.5, 100)
.multivariate_normal | random points in a cloud whose columns may move together | r.multivariate_normal([0, 0], [[1, .8], [.8, 1]], 100)
.laplace | random numbers with a sharp peak and heavy tails. Used for privacy noise | r.laplace(0, 1, 10)
.dirichlet | random shares that together make 1 | r.dirichlet([1, 1, 1])
.permuted | shuffles each row for itself | r.permuted(a, axis=1)
.randint | a random whole number between two ends | random.randint(1, 6) is a die
.randrange | a random whole number below the end | random.randrange(10) is 0 to 9
.sample | picks some at random, each only once | df.sample(3)
.choices | picks at random, and the same thing may come again | random.choices("ab", k=5)
.seed | fixes the starting point of chance, so everybody gets the same | random.seed(1)
.fft | takes a signal apart into its waves | np.fft.fft(signal)
.rfft | the same for ordinary numbers: how strong is each wave? | np.fft.rfft(signal)
.rfftfreq | says which frequency belongs to which place of the answer | np.fft.rfftfreq(100, 0.01)
.hanning | fades a piece of a signal in and out | np.hanning(8)
.polyval | puts numbers into a polynomial | np.polyval([2, 1], 3) is 7
.polyfit | finds the polynomial that fits the points best | np.polyfit(x, y, 1)
.unravel_index | turns one running number into row and column | np.unravel_index(5, (2, 3)) is (1, 2)
.geomspace | numbers that grow by the same factor | np.geomspace(1, 1000, 4) is 1, 10, 100, 1000
.setdiff1d | what is in the first but not in the second | np.setdiff1d([1, 2, 3], [2]) is [1, 3]
.fill_diagonal | writes one value on the diagonal of a table | np.fill_diagonal(A, 0)
.flatnonzero | the places where something is not 0 or is true | np.flatnonzero([0, 5, 0, 7]) is [1, 3]
.array_split | cuts into parts that are about equally long | np.array_split(range(5), 2)
.toarray | writes a thrifty table out in full, zeros included | X.toarray()
.multiply | multiplies place by place | np.multiply([1, 2], [3, 4]) is [3, 8]
.subtract | takes away place by place | np.subtract([5, 6], [1, 2]) is [4, 4]
.hypot | the long side of a triangle with a right angle | math.hypot(3, 4) is 5.0
.degrees | turns radians into degrees | math.degrees(3.14159) is about 180
.fsum | adds up very exactly | math.fsum([0.1] * 10) is 1.0
.log10 | how many zeros does it have? | np.log10(1000) is 3.0
.matrix_rank | how many rows say something really new | np.linalg.matrix_rank(A)
.qr | takes a matrix apart into directions and lengths | np.linalg.qr(A)
.finfo | the limits of a kind of number | np.finfo(np.float32).eps
.sliding_window_view | all windows of a certain length, one after another | sliding_window_view([1, 2, 3, 4], 2)
.stride_tricks | a corner of NumPy with special ways to look at data | np.lib.stride_tricks
.uint8 | whole numbers from 0 to 255, one byte each. Pixels are stored like this | np.uint8(255)
.float32 | numbers with a point in 4 bytes: about 7 digits | np.float32(0.1)
.float16 | numbers with a point in 2 bytes: about 3 digits | np.float16(0.1)
.int32 | whole numbers in 4 bytes | np.int32(7)
.intp | whole numbers of the size this computer uses for places | np.intp
.nbytes | how many bytes it takes | a.nbytes
.tobytes | the raw bytes | a.tobytes()
.real | the ordinary part of a complex number | (3 + 4j).real is 3.0
.sf | the chance to get more than this. 1 minus cdf | norm.sf(1.96) is 0.025
.cdf | the chance to get this or less | norm.cdf(0) is 0.5
.pdf | the height of the curve at this place | norm.pdf(0) is about 0.4
.pmf | the chance of exactly this number | binom.pmf(1, 2, .5) is 0.5
.ppf | turns it round: which value has this share below it? | norm.ppf(0.975) is 1.96
.interval | the borders between which most of it lies | norm.interval(0.95)
.statistic | the test number: how far away from “nothing going on” | ttest_ind(a, b).statistic
.pvalue | how often chance alone would give something at least this strong | below 0.05 is often called noticeable
.spearmanr | do two things rise together? Looks only at the order | spearmanr(x, y)
.chisquare | do counts fit what one expects? | chisquare([18, 22, 20])
.sobel | finds edges in a picture | ndimage.sobel(img)
.gaussian_filter | makes a picture or a line softer | gaussian_filter(img, 2)
.date_range | a row of dates | pd.date_range("2026-01-01", periods=3)
.period_range | a row of months, weeks or years | pd.period_range("2026-01", periods=3, freq="M")
.Timestamp | one moment for pandas | pd.Timestamp("2026-01-31")
.Timedelta | a length of time for pandas | pd.Timedelta("2 days")
.dt | the tools for dates in a column | d.day.dt.month
.str | the tools for texts in a column | d.name.str.lower()
.dayofweek | the day of the week as a number: Monday is 0 | t.dayofweek
.day_name | the name of the weekday | t.day_name() is Monday
.weekday | the day of the week as a number: Monday is 0 | date(2026, 1, 1).weekday() is 3
.hour | the hour of a moment, from 0 to 23 | t.hour
.day | the day of the month | date(2026, 1, 31).day is 31
.month | the month as a number | date(2026, 1, 31).month is 1
.year | the year | date(2026, 1, 31).year is 2026
.days | how many whole days a length of time has | timedelta(hours=50).days is 2
.seconds | the seconds that are left beside the whole days | timedelta(hours=1).seconds is 3600
.total_seconds | the whole length of time in seconds | timedelta(hours=1).total_seconds()
.strptime | reads a date out of a text. You say how it is written | datetime.strptime("31.1.2026", "%d.%m.%Y")
.strftime | writes a date in the form you want | t.strftime("%d.%m.%Y")
.fromisoformat | reads a date written like 2026-01-31 | date.fromisoformat("2026-01-31")
.isoformat | writes a date like 2026-01-31 | d.isoformat()
.astimezone | the same moment on the clock of another place | t.astimezone(ZoneInfo("Asia/Kolkata"))
.tz_convert | the same moment in another time zone, for a whole column | s.dt.tz_convert("UTC")
.tz_localize | says in which time zone the times were written | s.dt.tz_localize("UTC")
.utc | world time | timezone.utc
.crosstab | counts pairs: how often does this come together with that? | pd.crosstab(d.city, d.size)
.nunique | how many different values there are | d.city.nunique()
.is_unique | does no value appear twice? | d.id.is_unique
.to_string | the whole table as text | d.to_string(index=False)
.to_numpy | the bare numbers without names | d.to_numpy()
.to_dict | the table as a dictionary | d.to_dict("records")
.merge_asof | joins with the nearest earlier time | pd.merge_asof(trades, prices, on="time")
.melt | turns columns into rows: from wide to long | d.melt(id_vars="shop")
.explode | makes one row out of each item of a list | d.explode("tags")
.concat | puts tables under or beside each other | pd.concat([a, b])
.json_normalize | makes a flat table out of nested JSON | pd.json_normalize(data)
.pivot_table | a table by two features, with sums or means inside | d.pivot_table("eur", "city", "month")
.rename | gives columns new names | d.rename(columns={"a": "b"})
.idxmax | the name of the row with the largest value | s.idxmax()
.idxmin | the name of the row with the smallest value | s.idxmin()
.describe | count, mean, spread and quartiles at a glance | d.describe()
.resample | sums or means per day, week or month | s.resample("ME").sum()
.interpolate | fills gaps with values on the line between the neighbours | s.interpolate()
.qcut | cuts into groups with equally many members | pd.qcut(s, 4)
.pct_change | how much it changed against the row before, as a share | s.pct_change()
.pipe | hands the table on to your own function | d.pipe(clean)
.notna | True where a value is there | s.notna()
.isna | True where a value is missing | s.isna()
.Categorical | a column with fixed choices and, if you like, an order | pd.Categorical(s, ["s", "m", "l"])
.empty | is there nothing in the table? | d.empty
.at | one single cell, by the names of row and column | d.at[0, "eur"]
.rank | the place in the order | s.rank()
.average | the mean, with weights if you like | np.average([1, 2], weights=[3, 1])
.partial_fit | goes on learning with a new portion of data | m.partial_fit(X1, y1)
.score_samples | how usual is each row? Low means odd | m.score_samples(X)
.kneighbors | the nearest neighbours: how far and which rows | nn.kneighbors(X)
.get_feature_names_out | the names of the new columns | v.get_feature_names_out()
.best_params_ | the settings that won the search | search.best_params_
.best_score_ | the mark these settings got | search.best_score_
.best_estimator_ | the winning model, ready to use | search.best_estimator_
.cluster_centers_ | the middles of the groups | km.cluster_centers_
.labels_ | which group each row belongs to | km.labels_
.coef_ | the numbers a line model gives each column: how much does it count? | m.coef_
.coefs_ | the weights between the layers of a small network | m.coefs_
.intercept_ | where the line begins when all columns are 0 | m.intercept_
.mean_ | the mean of each column that was learned | scaler.mean_
.scale_ | the usual spread of each column that was learned | scaler.scale_
.feature_importances_ | how useful each column was for the trees | m.feature_importances_
.target | the right answers of a practice data set | load_iris().target
.fun | the smallest value that was found | minimize(f, 0).fun
hidden_layer_sizes | how many neurons in each layer | hidden_layer_sizes=(32, 16)
.heappush | puts something into a heap, and the smallest stays on top | heapq.heappush(h, 3)
.heappop | takes the smallest one out of a heap | heapq.heappop(h)
.static_order | the jobs in an order that works | list(ts.static_order())
.md5 | a short fingerprint of data. Good for comparing, not for secrets | hashlib.md5(b"a").hexdigest()
.sha1 | an older fingerprint of data | hashlib.sha1(b"a")
.sha256 | a safe fingerprint of data | hashlib.sha256(b"a").hexdigest()
.hexdigest | the fingerprint as letters and digits | h.hexdigest()
.token_hex | a random secret that nobody can guess | secrets.token_hex(8)
.compress | packs data so that they need less room | zlib.compress(b)
.pack | turns numbers into raw bytes | struct.pack("<i", 7)
.unpack | reads numbers out of raw bytes | struct.unpack("<i", b)
.getsizeof | how many bytes this one thing takes | sys.getsizeof([])
.getrefcount | how many names point to this thing | sys.getrefcount(x)
.environ | the settings of the surroundings, such as secret keys | os.environ["KEY"]
.exists | is there such a file or folder? | Path("a.txt").exists()
.mkdir | makes a folder | Path("out").mkdir(exist_ok=True)
.mkdtemp | makes a new empty folder for a short time | tempfile.mkdtemp()
.glob | finds files by a pattern | Path(".").glob("*.csv")
.suffix | the ending of the file name | Path("a.csv").suffix is .csv
.stem | the file name without its ending | Path("a.csv").stem is a
.parent | the folder it lies in | Path("a/b.csv").parent is a
.stat | facts about a file | p.stat().st_size
.st_size | how many bytes the file has | p.stat().st_size
.relative_to | the way from one folder to a file | p.relative_to(root)
.DictReader | reads a CSV and gives each row as a dictionary | csv.DictReader(f)
.DictWriter | writes dictionaries as the rows of a CSV | csv.DictWriter(f, ["a", "b"])
.getvalue | everything that was written into the memory file | io.StringIO().getvalue()
.stderr | the exit for error messages | print("oh", file=sys.stderr)
.ArgumentParser | reads options typed behind a command | argparse.ArgumentParser()
.add_argument | says which option exists | p.add_argument("--n", type=int)
.parse_args | reads what was typed | p.parse_args(["--n", "3"])
.basicConfig | sets up the diary: which level, which form | logging.basicConfig(level=logging.INFO)
.INFO | the level for ordinary news in a diary | logging.INFO
.getLogger | gives you a diary with a name | logging.getLogger("app")
.deepcopy | a real copy, also of everything inside | copy.deepcopy(x)
.literal_eval | reads a list or number out of a text, but runs no code | ast.literal_eval("[1, 2]")
.parse | reads a text and takes it apart | ast.parse("1 + 2")
.walk | goes through everything, also the inner parts | ast.walk(tree)
.signature | the inputs of a function | inspect.signature(f)
.Profile | a stopwatch for every function | cProfile.Profile()
.casefold | small letters for comparing, in all languages | "Straße".casefold()
.rfind | the last place where something stands | "a.b.c".rfind(".") is 3
.partition | cuts a text at the first sign into three parts | "a=b".partition("=")
.ljust | fills a text up with spaces on the right | "a".ljust(3)
.rjust | fills a text up with spaces on the left | "7".rjust(3)
.zfill | fills up with zeros in front | "7".zfill(3) is 007
.ratio | how similar, from 0 to 1 | SequenceMatcher(None, a, b).ratio()
.get_close_matches | the most similar words of a list | difflib.get_close_matches("appel", ["apple"])
.wraps | keeps name and help text of a wrapped function | @functools.wraps(f)
.cache | remembers all answers of a function | @functools.cache
.cache_info | how often the memory helped | f.cache_info()
.register | adds another version for another kind of input | @show.register
.execute | sends SQL to the database | con.execute("SELECT 1")
.fetchall | brings all rows of the answer | con.execute(q).fetchall()
.fetchone | brings the next row of the answer | con.execute(q).fetchone()
.connect | opens a database | sqlite3.connect("shop.db")
.commit | saves the changes for good | con.commit()
.put | puts something into the line | q.put(1)
.submit | gives a worker one job | pool.submit(f, 3)
.result | waits for the answer of a job | job.result()
.gather | runs several waiting jobs side by side | await asyncio.gather(a(), b())
.sleep | waits | time.sleep(1)
.perf_counter | a very exact clock for measuring | time.perf_counter()
.time | the present moment, or the part with the time | time.time()
.__setitem__ | what happens at x[key] = value. Here it is called by hand | d.__setitem__("a", 1)
.__doc__ | the help text of a function | len.__doc__
.__dict__ | everything an object remembers | x.__dict__
.__name__ | the name of a function or class | len.__name__ is len
Exception | the family of nearly all errors. Catching it catches almost everything | except Exception as e
RuntimeError | an error for “something went wrong while running” | raise RuntimeError("no data")
TimeoutError | it took too long | except TimeoutError
AssertionError | a check with assert was not true | assert 1 == 2
ConnectionError | the other computer cannot be reached | except ConnectionError
FileNotFoundError | there is no such file | open("nothing.txt")
.JSONDecodeError | the text is not proper JSON | json.loads("{")
case | one possibility inside match | case "stop":
match | looks which of several shapes fits | match word:
nonlocal | says: this name belongs to the function around me | nonlocal n
property | lets a function be read like a value, without brackets | @property above def area(self)
frozenset | a set that cannot be changed | frozenset([1, 2])
hasattr | asks: does it have something with this name? | hasattr(x, "fit")
bin | a number written with zeros and ones | bin(5) is 0b101
eval | works out a text as Python. Dangerous with foreign text | eval("1 + 2") is 3
bytes | raw bytes that cannot be changed | bytes([72, 105]) is b"Hi"
object | the plainest thing there is. Everything is built on it | object()
slice | a piece with beginning, end and step | "hello"[slice(0, 2)] is he
callable | asks: can one call it like a function? | callable(len) is True
vars | everything an object remembers, as a dictionary | vars(x)
dir | the names that belong to a thing | dir([])
.normalize | brings to a common size or spelling | v.normalize()
.enable | switches it on | gc.enable()
.disable | switches it off | gc.disable()
.Stats | reads the measurements of a profile | pstats.Stats(p)
.sort_stats | puts the slowest first | s.sort_stats("cumtime")
.print_stats | shows the measurements | s.print_stats(5)
.Load | the reading of a name in Python code taken apart | ast.Load
.Import | an import line in Python code taken apart | ast.Import
.modules | all libraries that are loaded at the moment | sys.modules
.path | the place where something lies or is looked for | sys.path
.names | the names it found | x.names
.can_fetch | does the site allow programs to read this page? | rp.can_fetch("*", url)
.ptp | the distance from the smallest to the largest | np.ptp([2, 9]) is 7
.binom | the curve for hits in n tries | stats.binom(10, .5)
.geom | how many tries until the first hit | stats.geom(1/6)
.ttest_rel | tests before and after for the same people | ttest_rel(before, after)
.chi2_contingency | do two features have to do with each other? | chi2_contingency(table)
.mannwhitneyu | tests two groups by order, without a bell curve | mannwhitneyu(a, b)
.rvs | draws random values from this curve | norm.rvs(size=5)
.standard_t | random numbers with heavier tails than the bell curve | r.standard_t(3, 10)
.gumbel | random largest values, such as the highest flood of a year | r.gumbel(0, 1, 10)
.triangular | random numbers with a smallest, a likely and a largest value | r.triangular(1, 2, 5)
.eigvalsh | the strengths of a matrix that is the same on both sides of the diagonal | np.linalg.eigvalsh(A)
.irfft | builds the signal again out of its waves | np.fft.irfft(F)
.get_dummies | makes a yes-or-no column out of each category | pd.get_dummies(d.city)
.zipf | random numbers where 1 is very frequent and large ones are rare, like words | r.zipf(2, 10)
.digitize | says into which box each number falls | np.digitize([5], [0, 3, 6])
.importances_mean | how much worse it became on average when a column was shuffled | r.importances_mean
.atleast_2d | makes a table out of a row if needed | np.atleast_2d([1, 2])
.staged_predict_proba | the probabilities after 1, 2, 3 ... trees | m.staged_predict_proba(X)
.oob_score_ | the mark on rows that a tree has not seen | forest.oob_score_
.logspace | numbers that grow by the same factor, given as powers of 10 | np.logspace(0, 2, 3) is 1, 10, 100
.inertia_ | how far the points lie from their middle, all together | km.inertia_
.bic | a mark that punishes needless parts. Small is good | gm.bic(X)
.aic | like bic, but milder | gm.aic(X)
.negative_outlier_factor_ | how lonely each point is. Far below -1 is odd | lof.negative_outlier_factor_
.inverse_transform | turns the change back | scaler.inverse_transform(X2)
.gauss | a random number from the bell curve | random.gauss(0, 1)
.weights_ | how large each heap is, as a share | gm.weights_
.pad | puts a border around it | np.pad(a, 1)
.isfinite | is it an ordinary number, not endless and not nan? | np.isfinite(x)
.kron | enlarges: each value becomes a small block | np.kron(a, np.ones((2, 2)))
.ones_like | the same shape, filled with ones | np.ones_like(a)
.view | reads the same memory in another form | a.view()
.nonzero | the places that are not 0 | np.nonzero(a)
.lstrip | cuts signs away at the left end | "  a".lstrip()
.take_along_axis | picks values with a list of places for each row | np.take_along_axis(a, i, 1)
.digest | the fingerprint as raw bytes | h.digest()
.rand | random numbers between 0 and 1 | np.random.rand(3)
.rglob | finds files in all folders below | Path(".").rglob("*.py")
.is_file | is it a file and not a folder? | p.is_file()
SystemExit | the error that ends the program on purpose | raise SystemExit("no key")
.info | writes ordinary news into the diary | log.info("started")
.uuid4 | a random number that exists only once | uuid.uuid4()
.hex | written with the signs 0 to 9 and a to f | b"a".hex()
.compare_digest | compares two secrets without giving away anything through its speed | hmac.compare_digest(a, b)
.crc32 | a short check number | zlib.crc32(b"a")
.binary_closing | closes small holes in a shape | ndimage.binary_closing(m)
.binary_opening | removes small specks from a picture | ndimage.binary_opening(m)
.argwhere | rows and columns of all places where it is true | np.argwhere(a > 0)
.deg2rad | turns degrees into radians | np.deg2rad(180)
.arccos | turns a cosine back into an angle | np.arccos(1) is 0
.roots | where the polynomial is 0 | np.roots([1, 0, -4]) is 2, -2
.interp | reads a value from the line between known points | np.interp(1.5, [1, 2], [10, 20]) is 15
.ip_network | a range of addresses | ipaddress.ip_network("10.0.0.0/24")
.removesuffix | cuts off this ending if it is there | "a.csv".removesuffix(".csv")
.removeprefix | cuts off this beginning if it is there | "re: hi".removeprefix("re: ")
IndentationError | the spaces at the beginning of a line are wrong | a line that is too far in
.writeheader | writes the column names | w.writeheader()
.writerow | writes one row | w.writerow({"a": 1})
_ | a name for something nobody needs | for _ in range(3)
.isqrt | the whole part of the square root | math.isqrt(10) is 3
.gcd | the largest number that divides both | math.gcd(12, 18) is 6
.lcm | the smallest number both go into | math.lcm(4, 6) is 12
classmethod | a function that belongs to the class, not to one object | @classmethod above def new(cls)
staticmethod | a function that only lives in the class for tidiness | @staticmethod above def f()
.insort | puts something into a sorted list at the right place | bisect.insort(a, 3)
.TemporaryDirectory | a folder that disappears by itself | with tempfile.TemporaryDirectory() as d
.quantize | rounds to a fixed number of digits | Decimal("2.345").quantize(Decimal("0.01"))
._replace | a copy with one entry changed | p._replace(x=5)
.side_effect | what a stand-in should do, for instance raise an error | m.side_effect = OSError
.start | begins | t.start()
.bit_count | how many ones are in the number | (7).bit_count() is 3
.finditer | finds all places one after another | re.finditer("a", "banana")
.groupdict | the named parts of a match | m.groupdict()
NotImplemented | says: I cannot do this with that kind of thing | return NotImplemented
.task_done | says: this job from the line is finished | q.task_done()
.warn | gives a warning without stopping | warnings.warn("old")
.join | glues texts together, or waits until a worker has finished | ", ".join(["a", "b"])
`;
window.CODEBOOK.r += String.raw`
round | rounds a number to so many digits | round(3.14159, 2) is 3.14
table | counts how often each value appears | table(c("a", "b", "a"))
sum | adds everything up | sum(c(1, 2, 3)) is 6
mtcars | a practice table that comes with R: 32 cars from 1974 | head(mtcars)
mpg | miles per gallon: how far a car goes with one gallon | mtcars$mpg
wt | the weight of the car in 1,000 pounds | mtcars$wt
hp | horse power | mtcars$hp
cyl | the number of cylinders | mtcars$cyl
am | 0 is automatic, 1 is manual | mtcars$am
for | does the same for every item | for (i in 1:3) print(i)
if | does something only when it is true | if (x > 0) "plus"
else | in all other cases | if (x > 0) "plus" else "minus"
data.frame | a table with named columns | data.frame(a = 1:2, b = c("x", "y"))
data | the table that is used, or loads a practice table | data = mtcars
.frame | belongs to data.frame, a table with named columns | data.frame(a = 1:2)
set | belongs to set.seed: it fixes the starting point of chance | set.seed(1)
.seed | fixes the starting point of chance | set.seed(1)
as | turns something into another kind, together with what follows | as.numeric("7") is 7
is | asks whether it is of this kind, together with what follows | is.na(NA) is TRUE
.Date | a date | as.Date("2026-01-31")
.numeric | a number | as.numeric("7")
.integer | a whole number | as.integer(7.9) is 7
.character | a text | as.character(7)
.factor | a column with fixed choices | as.factor(c("a", "b"))
.na | is it missing? | is.na(c(1, NA))
.test | a statistical test, together with the letter in front | t.test(a, b)
t | turns a table on its side. In t.test it is the test for two means | t(matrix(1:4, 2))
aggregate | sums or means for each group | aggregate(mpg ~ cyl, mtcars, mean)
unlist | makes a flat row out of a list | unlist(list(1, 2:3))
list | holds different things together | list(a = 1, b = "x")
class | what kind of thing is it? | class(1:3) is "integer"
order | the places in sorted order | x[order(x)]
cat | writes text on the screen | cat("hello\n")
rep | repeats something | rep("a", 3)
predict | uses a model for new data | predict(m, new)
matrix | a table with numbers only | matrix(1:4, 2)
replicate | does something many times and collects the results | replicate(100, mean(rnorm(10)))
merge | joins two tables over a common column | merge(a, b, by = "id")
names | the names of the parts | names(mtcars)
which | the places where it is true | which(c(FALSE, TRUE)) is 2
colSums | the sum of each column | colSums(mtcars)
diff | the steps from one value to the next | diff(c(1, 4, 9)) is 3, 5
prop | belongs to prop.table or prop.test: shares | prop.table(table(x))
duplicated | was this one there before? | duplicated(c(1, 1, 2))
tapply | works something out for each group | tapply(x, group, mean)
coef | the numbers of the line that was found | coef(lm(mpg ~ wt, mtcars))
exp | e to the power of x | exp(0) is 1
Map | walks through several lists side by side | Map(function(a, b) a + b, 1:2, 3:4)
grepl | is this pattern in the text? | grepl("an", "Ana")
gsub | replaces a pattern everywhere in a text | gsub(" ", "", "a b")
sub | replaces the first one only | sub("a", "o", "banana")
quantile | below which value lies this share? | quantile(x, 0.9)
dist | the distances between all rows | dist(matrix(1:4, 2))
apply | does something for each row (1) or each column (2) | apply(m, 1, sum)
sapply | does something for each item and gives a row back | sapply(1:3, sqrt)
lapply | does something for each item and gives a list back | lapply(1:3, sqrt)
rbind | puts rows under each other | rbind(a, b)
cbind | puts columns side by side | cbind(1:2, 3:4)
cumsum | the running total | cumsum(1:3) is 1, 3, 6
abs | the size without the sign | abs(-3) is 3
sprintf | puts values into a text | sprintf("%.1f", 3.14159)
paste | glues texts together with a space | paste("a", "b")
paste0 | glues texts together without a space | paste0("a", 1)
nchar | how many letters | nchar("tea") is 3
strsplit | cuts a text apart | strsplit("a,b", ",")
seq | a row of numbers with a step | seq(0, 1, 0.5)
sample | picks at random | sample(1:6, 1)
rnorm | random numbers from the bell curve | rnorm(5)
runif | random numbers, all equally likely | runif(3)
.max | the largest value, or the place of it in which.max | which.max(c(1, 9, 3)) is 2
.min | the smallest value, or the place of it in which.min | which.min(c(4, 1, 3)) is 2
read | belongs to read.csv: reads a table from a file | read.csv("a.csv")
.csv | a table as text with commas | read.csv("a.csv")
range | the smallest and the largest | range(c(3, 1, 7)) is 1, 7
complete | belongs to complete.cases: rows without gaps | d[complete.cases(d), ]
.cases | rows without gaps | complete.cases(d)
median | the value in the middle | median(c(1, 2, 99)) is 2
plot | draws a chart | plot(mtcars$wt, mtcars$mpg)
abline | draws a straight line into the chart | abline(h = 20)
hist | draws a histogram | hist(x)
cut | puts numbers into boxes | cut(x, c(0, 10, 20))
ifelse | one of two values for each place | ifelse(x > 0, "plus", "minus")
tolower | small letters | tolower("ANA")
toupper | capital letters | toupper("ana")
sqrt | the square root | sqrt(9) is 3
glm | a line model for yes or no, or for counts | glm(am ~ wt, binomial, mtcars)
lm | the straight line that fits best | lm(mpg ~ wt, mtcars)
fitted | what the model says for its own data | fitted(m)
rownames | the names of the rows | rownames(mtcars)
scale | brings columns to mean 0 and spread 1 | scale(mtcars)
prcomp | squeezes many columns into a few | prcomp(mtcars, scale. = TRUE)
hclust | joins the nearest groups again and again | hclust(dist(x))
cutree | cuts this family tree into groups | cutree(h, 3)
kmeans | sorts points into k groups | kmeans(x, 3)
Reduce | folds a list into one value | Reduce("+", 1:4) is 10
Filter | keeps only what passes the test | Filter(function(x) x > 1, 1:3)
any | is at least one true? | any(c(FALSE, TRUE))
all | are all true? | all(c(TRUE, TRUE))
regmatches | takes the found pieces out of a text | regmatches(s, gregexpr("[0-9]+", s))
ceiling | rounds up | ceiling(4.1) is 5
floor | rounds down | floor(4.9) is 4
stopifnot | stops with an error if this is not true | stopifnot(x > 0)
log | the logarithm: tames large numbers | log(exp(1)) is 1
`;
