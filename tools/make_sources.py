#!/usr/bin/env python3
"""Writes content/sources.js: for each lesson the official pages to read on.

A link is only written if the page really exists: names are looked up in the source files of the
documentation itself (cloned from GitHub into DOCS). Two ways lead to a link:
  1. the code of the lesson uses a function, and that function has a page of its own
  2. title or search words name an idea, and a rule below knows the page about it
Lessons without a match get no link here. The page then shows the general links of the subject.

  python tools/make_sources.py /path/to/docs
"""
import json, re, sys, glob, os, collections
D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/docs'
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(p, encoding='utf-8', errors='ignore').read()

BASE = {  # short name: (who, address before, address after)
 'py':  ('Python', 'https://docs.python.org/3/', '.html'),
 'skg': ('scikit-learn guide', 'https://scikit-learn.org/stable/modules/', '.html'),
 'skl': ('scikit-learn', 'https://scikit-learn.org/stable/modules/generated/', '.html'),
 'pdg': ('pandas guide', 'https://pandas.pydata.org/docs/user_guide/', '.html'),
 'pd':  ('pandas', 'https://pandas.pydata.org/docs/reference/api/', '.html'),
 'npg': ('NumPy guide', 'https://numpy.org/doc/stable/user/', '.html'),
 'np':  ('NumPy', 'https://numpy.org/doc/stable/reference/generated/', '.html'),
 'sp':  ('SciPy', 'https://docs.scipy.org/doc/scipy/reference/generated/', '.html'),
 'pt':  ('PyTorch', 'https://docs.pytorch.org/docs/stable/generated/', '.html'),
 'ptg': ('PyTorch', 'https://docs.pytorch.org/docs/stable/', '.html'),
 'd2l': ('Dive into Deep Learning', 'https://d2l.ai/chapter_', '.html'),
 'pg':  ('PostgreSQL', 'https://www.postgresql.org/docs/current/', '.html'),
 'r':   ('R help', 'https://stat.ethz.ch/R-manual/R-devel/library/', '.html'),
 'hf':  ('Hugging Face course', 'https://huggingface.co/learn/llm-course/', ''),
 'git': ('Git', 'https://git-scm.com/docs/', ''),
 'act': ('EU AI Act', 'https://artificialintelligenceact.eu/article/', '/'),
}
# ---------- what exists ----------
OK = collections.defaultdict(set)
for p in glob.glob(f'{D}/py/Doc/**/*.rst', recursive=True): OK['py'].add(os.path.relpath(p, f'{D}/py/Doc')[:-4])
OK['skg'] = {os.path.basename(p)[:-4] for p in glob.glob(f'{D}/skl/doc/modules/*.rst')}
api = read(f'{D}/skl/doc/api_reference.py'); mod = None
for m in re.finditer(r'^    "(sklearn[\w.]*)": \{|^\s+"([A-Za-z_][\w.]*)",?$', api, re.M):
    if m[1]: mod = m[1]
    elif mod: OK['skl'].add(f'{mod}.{m[2]}')
for m in re.finditer(r'"autosummary": \[([^\]]*)\]', api):
    k = re.findall(r'^    "(sklearn[\w.]*)": \{', api[:m.start()], re.M)[-1]
    for n in re.findall(r'"([\w.]+)"', m[1]): OK['skl'].add(f'{k}.{n}')
OK['pdg'] = {os.path.basename(p)[:-4] for p in glob.glob(f'{D}/pd/doc/source/user_guide/*.rst')}
for p in glob.glob(f'{D}/pd/doc/source/reference/*.rst'):
    for n in re.findall(r'^\s{3,}([A-Za-z_][\w.]+)\s*$', read(p), re.M): OK['pd'].add('pandas.' + re.sub(r'^pandas\.', '', n))
OK['npg'] = {os.path.basename(p)[:-4] for p in glob.glob(f'{D}/np/doc/source/user/*.rst')}
for p in glob.glob(f'{D}/np/doc/source/reference/**/*.rst', recursive=True):
    t = read(p); cur = 'numpy'
    for line in t.split('\n'):
        m = re.match(r'\.\. (?:currentmodule|module):: (\S+)', line)
        if m: cur = m[1]
        m = re.match(r'^\s{3,}([a-z_A-Z][\w.]*)(\s|$)', line)
        if m: n = m[1]; OK['np'].add(n if n.startswith('numpy') else f'{cur}.{n}')
try:
    import scipy.stats, scipy.optimize, scipy.signal, scipy.linalg, scipy.cluster.hierarchy, scipy.spatial.distance, scipy.ndimage
    for m in (scipy.stats, scipy.optimize, scipy.signal, scipy.linalg, scipy.cluster.hierarchy, scipy.spatial.distance, scipy.ndimage):
        OK['sp'] |= {f'{m.__name__}.{n}' for n in m.__all__ if n in m.__doc__}
except ImportError: pass
for p in glob.glob(f'{D}/pt/docs/source/*.md') + glob.glob(f'{D}/pt/docs/source/*.rst'):
    OK['ptg'].add(re.sub(r'\.(md|rst)$', '', os.path.basename(p))); t = read(p); cur = 'torch'
    for line in t.split('\n'):
        m = re.match(r'^\s*(?:\.\. )?(?:currentmodule|py:module):: (\S+)', line)
        if m: cur = m[1]
        m = re.match(r'^\s{0,8}(~?[A-Za-z_][\w.]*)\s*$', line)
        if m: n = m[1].lstrip('~'); OK['pt'].add(n if n.startswith('torch') else ('torch.' + n if n.split('.')[0] in ('nn', 'optim', 'autograd', 'cuda', 'func') else f'{cur}.{n}'))
OK['d2l'] = {p[len('chapter_'):-3] for p in os.popen(f'git -C {D}/d2l ls-tree -r --name-only HEAD').read().split('\n') if p.startswith('chapter_') and p.endswith('.md')}
for p in glob.glob(f'{D}/pg/doc/src/sgml/**/*.sgml', recursive=True):
    OK['pg'] |= {i.lower() for i in re.findall(r'<(?:chapter|sect1|refentry)[^>]*?id="([\w-]+)"', read(p))}
for p in glob.glob(f'{D}/rsrc/src/library/*/man/*.Rd'): a = p.split('/'); OK['r'].add(f'{a[-3]}/html/{a[-1][:-3]}')
OK['hf'] = set(re.findall(r'local: (chapter\S+)', read(f'{D}/hfc/chapters/en/_toctree.yml')))
OK['git'] = {f'git-{c}' for c in 'add am archive bisect blame branch checkout cherry-pick clean clone commit config diff fetch gc init log merge mv pull push rebase reflog remote reset restore revert rm show stash status switch tag worktree cat-file'.split()}
OK['ptg'].add('data')  # moved inside the source, the address stays
OK['act'] = {str(i) for i in range(1, 114)}

# ---------- ideas: (words in title or search words, pages, only in these subjects) ----------
A = 'appendix-mathematics-for-deep-learning/'; T = 'attention-mechanisms-and-transformers/'
RULES = [
 # Python
 (r'\bfloat|decimal places|0\.1', 'py:tutorial/floatingpoint', 'python cs data maths'), (r'comprehension|dictionar|\btuple|\bsets?\b|\blists?\b|slicing', 'py:tutorial/datastructures', 'python'),
 (r'\bfor loop|\bwhile\b|\brange\b|\bmatch\b|\bbreak\b|\bif\b|lambda|\bargs\b|default (arg|val)', 'py:tutorial/controlflow', 'python'), (r'exception|\btry\b|raise|\berrors?\b', 'py:tutorial/errors', 'python prod'),
 (r'\bclass(es)?\b|inherit|\bself\b|\boop\b|object', 'py:tutorial/classes', 'python'), (r'f-string|format|print|\binput\b', 'py:tutorial/inputoutput', 'python'), (r'\bimport\b|module|package', 'py:tutorial/modules', 'python prod'),
 (r'virtual env|\bvenv\b|\bpip\b', 'py:tutorial/venv', 'python prod'), (r'regex|regular exp', 'py:howto/regex', 'python data nlp cs'), (r'\bsort', 'py:howto/sorting', 'python cs'), (r'unicode|utf-8|encoding of text|encodings', 'py:howto/unicode', 'python cs data nlp'),
 (r'\blogging|\blogs?\b', 'py:howto/logging', 'python prod'), (r'generator|iterator|itertools', 'py:howto/functional', 'python'), (r'descriptor|property', 'py:howto/descriptor', 'python'), (r'\bgil\b|free.threading|threads?\b', 'py:library/threading', 'python cs prod'), (r'async', 'py:library/asyncio', 'python prod cs'),
 (r'type hint|typing', 'py:library/typing', 'python prod'), (r'decorator|lru_cache|\bcache', 'py:library/functools', 'python cs'), (r'context manager|\bwith\b', 'py:library/contextlib', 'python'), (r'\bdates?\b|time zone', 'py:library/datetime', 'python'), (r'pathlib|\bpaths?\b', 'py:library/pathlib', 'python prod'),
 (r'profil', 'py:library/profile', 'python prod cs'), (r'debug|\bpdb\b', 'py:library/pdb', 'python prod'), (r'dataclass', 'py:library/dataclasses', 'python'), (r'\benum\b', 'py:howto/enum', 'python'), (r'argparse|command line arg', 'py:howto/argparse', 'python prod'), (r'multiprocess|processes', 'py:library/multiprocessing', 'python cs'),
 (r'\bstring|text methods', 'py:builtins/stdtypes', 'python'), (r'\btesting|unit ?test|pytest', 'py:library/unittest', 'python prod'), (r'pickle', 'py:library/pickle', 'python prod data'), (r'\bjson\b', 'py:library/json', 'python data'), (r'\bcsv\b', 'py:library/csv', 'python'), (r'garbage|memory leak', 'py:library/gc', 'python cs'), (r'\bhash|secrets?\b', 'py:library/hashlib', 'python cs'),
 # data
 (r'broadcast', 'npg:basics.broadcasting', 'data python dl maths'), (r'\bviews?\b|copy', 'npg:basics.copies', 'data'), (r'numpy|\barray', 'npg:absolute_beginners', 'data'), (r'fancy index|boolean mask', 'npg:basics.indexing', 'data'), (r'dtype|structured', 'npg:basics.types', 'data cs'),
 (r'group ?by|\bagg\b|transform\b', 'pdg:groupby', 'data'), (r'\bmerge|\bjoin|concat', 'pdg:merging', 'data'), (r'pivot|melt|reshape|\blong\b|\bwide\b', 'pdg:reshaping', 'data'), (r'missing|\bnan\b|\bna\b|impute', 'pdg:missing_data', 'data time'), (r'categor', 'pdg:categorical', 'data'), (r'time ?series|resampl|\bdates?\b|time zone|asof', 'pdg:timeseries', 'data time'),
 (r'rolling|window|moving average|ewm|expanding', 'pdg:window', 'data time'), (r'\bread_|\bcsv\b|parquet|excel|\bfiles?\b', 'pdg:io', 'data'), (r'duplicate', 'pdg:duplicates', 'data'), (r'\bloc\b|iloc|\bindex', 'pdg:indexing', 'data'), (r'copy.on.write|chained', 'pdg:indexing', 'data'), (r'multiindex', 'pdg:advanced', 'data'), (r'memory|large data|chunk|bigger than', 'pdg:scale', 'data'), (r'text|string', 'pdg:text', 'data'), (r'chart|plot', 'pdg:visualization', 'data'), (r'speed|numba|vectori', 'pdg:enhancingperf', 'data'), (r'sparse', 'pdg:sparse', 'data'), (r'arrow', 'pdg:pyarrow', 'data'),
 # SQL
 (r'window function|\brank|row_number|\blag\b|\blead\b|running total|ntile|partition by|frames?\b', 'pg:functions-window', 'sql'), (r'recursive|\bcte\b|\bwith\b', 'pg:queries-with', 'sql'), (r'explain|query plan|\bplan\b|slow quer', 'pg:using-explain', 'sql'), (r'covering index', 'pg:indexes-index-only-scans', 'sql'), (r'partial index', 'pg:indexes-partial', 'sql'), (r'\bindex', 'pg:indexes-intro', 'sql cs'), (r'\bnull|coalesce|\bcase\b', 'pg:functions-conditional', 'sql'),
 (r'\blike\b|pattern|regex', 'pg:functions-matching', 'sql'), (r'\bdates?\b|month|interval|time zone', 'pg:functions-datetime', 'sql'), (r'string|\btext\b|concat', 'pg:functions-string', 'sql'), (r'json', 'pg:functions-json', 'sql'), (r'transaction|acid|isolation|deadlock|\block', 'pg:transaction-iso', 'sql'), (r'mvcc|vacuum', 'pg:routine-vacuuming', 'sql'), (r'constraint|foreign key|primary key', 'pg:ddl-constraints', 'sql'), (r'partition', 'pg:ddl-partitioning', 'sql'), (r'\bviews?\b|materiali', 'pg:sql-creatematerializedview', 'sql'),
 (r'upsert|on conflict|insert', 'pg:sql-insert', 'sql'), (r'\bmerge\b', 'pg:sql-merge', 'sql'), (r'\bupdate\b|delete', 'pg:sql-update', 'sql'), (r'union|except|intersect', 'pg:queries-union', 'sql'), (r'subquer|exists|\bin\b list|anti|semi', 'pg:functions-subquery', 'sql'), (r'lateral|\bjoin|group by|having|grouping sets|rollup|cube', 'pg:queries-table-expressions', 'sql'), (r'\bcount|\bsum\b|\bavg|aggregate|percentile|median|filter', 'pg:functions-aggregate', 'sql'), (r'order by|sort', 'pg:queries-order', 'sql'), (r'limit|offset|paging|page', 'pg:queries-limit', 'sql'), (r'distinct', 'pg:sql-select', 'sql'), (r'create table|data ?types?|ddl', 'pg:ddl-basics', 'sql'), (r'trigger', 'pg:triggers', 'sql'), (r'permission|grant|row.level', 'pg:ddl-rowsecurity', 'sql'), (r'array', 'pg:arrays', 'sql'), (r'full.text', 'pg:textsearch-intro', 'sql'), (r'\bcopy\b|bulk|load', 'pg:populate', 'sql'), (r'\bselect\b|\bwhere\b|alias', 'pg:tutorial-select', 'sql'),
 # machine learning
 (r'cross.valid|k.?fold|\bsplits?\b|group ?kfold|nested', 'skg:cross_validation', 'mlbase models bio time'), (r'precision|recall|confusion|\bf1\b|roc|\bauc\b|metric|log ?loss|brier|\bmae\b|rmse|r2', 'skg:model_evaluation', 'mlbase models stats time'), (r'threshold|cut-?off|cost', 'skg:classification_threshold', 'mlbase models'), (r'calibrat', 'skg:calibration', 'mlbase models bio vision dl stats'), (r'grid search|hyperparam|tuning|random search|halving', 'skg:grid_search', 'mlbase models'), (r'learning curve|overfit|underfit|bias.*variance|validation curve', 'skg:learning_curve', 'mlbase models dl'),
 (r'pipeline|columntransformer|leak', 'skg:compose', 'mlbase models data bio'), (r'scal(e|ing)|standardi|normali[sz]|one.hot|encod|\bbins?\b|polynomial', 'skg:preprocessing', 'mlbase models data'), (r'feature selection|rfe|mutual information', 'skg:feature_selection', 'mlbase models'), (r'imput', 'skg:impute', 'mlbase models data bio'), (r'permutation importance|feature importance', 'skg:permutation_importance', 'mlbase models'), (r'partial dependence|\bice\b|ale\b', 'skg:partial_dependence', 'mlbase models'), (r'tf.?idf|bag of words|countvector', 'skg:feature_extraction', 'nlp mlbase genai'),
 (r'\btrees?\b|cart|gini', 'skg:tree', 'models mlbase'), (r'forest|boost|bagging|stacking|voting|ensemble|adaboost|histogram.gradient', 'skg:ensemble', 'models mlbase'), (r'linear regression|ridge|lasso|elastic|logistic|\bglm\b|huber|quantile regression|ransac|bayesian ridge|poisson regression|tweedie', 'skg:linear_model', 'models mlbase stats'), (r'\bsvm|support vector|kernel trick|\bsvr\b', 'skg:svm', 'models'), (r'nearest neighbo|\bknn\b|kd.?tree|ball tree', 'skg:neighbors', 'models mlbase'), (r'naive bayes', 'skg:naive_bayes', 'models nlp maths'), (r'k-?means|dbscan|hdbscan|cluster|linkage|silhouette|spectral|affinity', 'skg:clustering', 'models mlbase'), (r'gaussian mixture|\bgmm\b|\bem algorithm|dirichlet', 'skg:mixture', 'models stats'), (r'\bpca\b|\bnmf\b|\bica\b|\bsvd\b|factor analysis|topic model|\blda\b.*topic|dictionary learning', 'skg:decomposition', 'models mlbase maths nlp'), (r't-?sne|umap|isomap|manifold|\bmds\b', 'skg:manifold', 'models bio mlbase'), (r'gaussian process|kriging', 'skg:gaussian_process', 'models stats'), (r'anomal|outlier|isolation forest|novelty|\blof\b', 'skg:outlier_detection', 'models mlbase data time vision'), (r'semi.superv|self.training|label propagation', 'skg:semi_supervised', 'models mlbase'), (r'discriminant|\bqda\b', 'skg:lda_qda', 'models'), (r'isotonic', 'skg:isotonic', 'models mlbase'), (r'kernel density|\bkde\b', 'skg:density', 'models stats'), (r'random projection|johnson', 'skg:random_projection', 'models maths'), (r'stochastic gradient|online learning|partial_fit', 'skg:sgd', 'models mlbase'), (r'multiclass|multi.?label|one.vs', 'skg:multiclass', 'mlbase models'), (r'perceptron|\bmlp\b', 'skg:neural_networks_supervised', 'models'),
 # deep learning
 (r'backprop|chain rule', 'd2l:multilayer-perceptrons/backprop', 'dl maths'), (r'dropout', 'd2l:multilayer-perceptrons/dropout', 'dl'), (r'initiali|vanish|explod', 'd2l:multilayer-perceptrons/numerical-stability-and-init', 'dl'), (r'activation|relu|gelu|hidden layer|\bmlp\b|perceptron|neuron', 'd2l:multilayer-perceptrons/mlp', 'dl'), (r'weight decay|\bl2\b', 'd2l:linear-regression/weight-decay', 'dl'), (r'softmax|cross.entropy|temperature', 'd2l:linear-classification/softmax-regression', 'dl genai'), (r'distribution shift|covariate shift|\bdrift\b|label shift', 'd2l:linear-classification/environment-and-distribution-shift', 'dl mlbase prod'),
 (r'\badam\b|adamw|optimi[sz]er', 'd2l:optimization/adam', 'dl'), (r'momentum|nesterov', 'd2l:optimization/momentum', 'dl'), (r'learning rate|warm.?up|schedule|cosine', 'd2l:optimization/lr-scheduler', 'dl'), (r'gradient descent', 'd2l:optimization/gd', 'dl maths mlbase'), (r'mini.?batch|batch size', 'd2l:optimization/minibatch-sgd', 'dl'), (r'convex', 'd2l:optimization/convexity', 'maths dl stats'), (r'saddle|local minim|loss landscape|sharpness', 'd2l:optimization/optimization-intro', 'dl maths'),
 (r'convolution|\bcnns?\b|filter|kernel|receptive', 'd2l:convolutional-neural-networks/conv-layer', 'dl vision'), (r'padding|stride', 'd2l:convolutional-neural-networks/padding-and-strides', 'dl vision'), (r'pooling', 'd2l:convolutional-neural-networks/pooling', 'dl vision'), (r'channels?|1 ?x ?1', 'd2l:convolutional-neural-networks/channels', 'dl vision'), (r'batch ?norm|layer ?norm|normali[sz]ation', 'd2l:convolutional-modern/batch-norm', 'dl'), (r'resnet|residual|skip connection', 'd2l:convolutional-modern/resnet', 'dl vision'), (r'densenet', 'd2l:convolutional-modern/densenet', 'dl'),
 (r'\blstm|\bgates?\b', 'd2l:recurrent-modern/lstm', 'dl'), (r'\bgru\b', 'd2l:recurrent-modern/gru', 'dl'), (r'\brnns?\b|recurrent', 'd2l:recurrent-neural-networks/rnn', 'dl nlp'), (r'through time|truncated', 'd2l:recurrent-neural-networks/bptt', 'dl'), (r'seq2seq|encoder.decoder|teacher forcing', 'd2l:recurrent-modern/seq2seq', 'dl nlp'), (r'beam search|greedy decod', 'd2l:recurrent-modern/beam-search', 'dl nlp genai'), (r'language model|n-?gram|perplexity', 'd2l:recurrent-neural-networks/language-model', 'nlp dl genai'), (r'bidirectional', 'd2l:recurrent-modern/bi-rnn', 'dl nlp'),
 (r'multi.?head', f'd2l:{T}multihead-attention', 'dl genai'), (r'positional|rotary|\brope\b', f'd2l:{T}self-attention-and-positional-encoding', 'dl genai nlp'), (r'attention', f'd2l:{T}queries-keys-values', 'dl genai nlp'), (r'transformer', f'd2l:{T}transformer', 'dl genai nlp'), (r'vision transformer|\bvit\b', f'd2l:{T}vision-transformer', 'dl vision'), (r'\bbert\b|masked language|pretrain|scaling law', f'd2l:{T}large-pretraining-transformers', 'genai nlp dl'),
 (r'object detect|\byolo|detector', 'd2l:computer-vision/ssd', 'vision dl'), (r'bounding box|\biou\b|non.max|\bnms\b', 'd2l:computer-vision/anchor', 'vision dl'), (r'segment', 'd2l:computer-vision/semantic-segmentation-and-dataset', 'vision dl bio'), (r'augment|mixup|cutmix|cutout', 'd2l:computer-vision/image-augmentation', 'vision dl'), (r'transfer|fine.?tun', 'd2l:computer-vision/fine-tuning', 'vision dl'), (r'transposed|deconv|upsampl', 'd2l:computer-vision/transposed-conv', 'vision dl'), (r'style transfer', 'd2l:computer-vision/neural-style', 'vision dl'), (r'\bgans?\b|adversarial network', 'd2l:generative-adversarial-networks/gan', 'dl vision'),
 (r'word2vec|word embedding|skip.gram', 'd2l:natural-language-processing-pretraining/word2vec', 'nlp dl genai'), (r'glove', 'd2l:natural-language-processing-pretraining/glove', 'nlp'), (r'subword|fasttext', 'd2l:natural-language-processing-pretraining/subword-embedding', 'nlp'), (r'sentiment', 'd2l:natural-language-processing-applications/sentiment-analysis-and-dataset', 'nlp'), (r'entail|inference between', 'd2l:natural-language-processing-applications/natural-language-inference-and-dataset', 'nlp'),
 (r'multiple gpu|data parallel|several cards|distributed', 'd2l:computational-performance/multiple-gpus', 'dl cloud cs'), (r'hardware|\bgpu\b|cache line|latency', 'd2l:computational-performance/hardware', 'cs dl'), (r'autograd|computation graph', 'ptg:autograd', 'dl'), (r'mixed precision|\bamp\b|bf16|half precision', 'ptg:amp', 'dl'), (r'state_dict|checkpoint|save.*model', 'd2l:builders-guide/read-write', 'dl'), (r'dataloader|dataset class', 'ptg:data', 'dl'), (r'torch\.compile|\bjit\b', 'ptg:torch.compiler_api', 'dl cs'), (r'recommend|collaborative|matrix factori', 'd2l:recommender-systems/mf', 'models mlbase'), (r'factori[sz]ation machine', 'd2l:recommender-systems/fm', 'models'), (r'bayesian optimi|hyperband|successive halving', 'd2l:hyperparameter-optimization/sh-intro', 'mlbase models dl'),
 # maths and statistics
 (r'eigen', f'd2l:{A}eigendecomposition', 'maths stats'), (r'entropy|mutual information|\bkl\b|surprise', f'd2l:{A}information-theory', 'maths stats'), (r'integral|area under', f'd2l:{A}integral-calculus', 'maths stats'), (r'likelihood|\bmle\b', f'd2l:{A}maximum-likelihood', 'stats maths'), (r'gradient|hessian|jacobian|partial deriv|taylor|multivariable', f'd2l:{A}multivariable-calculus', 'maths stats'), (r'derivative|slope', f'd2l:{A}single-variable-calculus', 'maths stats'), (r'dot product|hyperplane|determinant|\brank\b|linear depend|projection|cosine|\bangle', f'd2l:{A}geometry-linear-algebraic-ops', 'maths stats'), (r'\bmatri|vector|\bnorms?\b|transpose|tensor', 'd2l:preliminaries/linear-algebra', 'maths stats dl'), (r'random variable|covariance|variance|expect|correlation|chebyshev', f'd2l:{A}random-variables', 'maths stats'), (r'binomial|poisson|normal distr|gaussian|bernoulli|exponential distr|uniform', f'd2l:{A}distributions', 'stats maths'), (r'confidence interval|p-?value|hypothesis|estimator|bias of|\btests?\b|power', f'd2l:{A}statistics', 'stats maths'), (r'bayes|conditional prob|probabilit|\bchance\b|dice|coin', 'd2l:preliminaries/probability', 'maths stats'),
 # language models
 (r'byte.pair|\bbpe\b', 'hf:chapter6/5', 'genai nlp'), (r'wordpiece', 'hf:chapter6/6', 'nlp genai'), (r'tokeni[sz]|\btokens?\b', 'hf:chapter6/1', 'genai nlp'), (r'\blora\b|adapter|peft', 'hf:chapter11/4', 'genai'), (r'chat template|chat format|system message', 'hf:chapter11/2', 'genai'), (r'\bsft\b|instruction tun|supervised fine', 'hf:chapter11/3', 'genai'), (r'grpo|deepseek|reasoning model', 'hf:chapter12/3', 'genai'), (r'\brlhf|\bdpo\b|reinforcement|reward model', 'hf:chapter12/2', 'genai'), (r'named entity|\bner\b|token classif', 'hf:chapter7/2', 'nlp'), (r'summari[sz]', 'hf:chapter7/5', 'nlp genai'), (r'translat', 'hf:chapter7/4', 'nlp'), (r'question answer', 'hf:chapter7/7', 'nlp'), (r'semantic search|vector search|\bfaiss|retriev|\brag\b|embedding', 'hf:chapter5/6', 'genai nlp'), (r'model card|\bhub\b', 'hf:chapter4/4', 'genai prod gov'), (r'\bllm|large language|next word|inference|\bkv\b|context window|sampling|top-p', 'hf:chapter1/8', 'genai'), (r'serving|deploy|vllm|batching', 'hf:chapter2/8', 'genai'), (r'bias|hallucinat|limits', 'hf:chapter1/9', 'genai nlp'), (r'gradio|demo app', 'hf:chapter9/2', 'prod genai'), (r'annotat|label', 'hf:chapter10/4', 'nlp'),
 # law
 (r'prohibited|forbidden', 'act:5', 'gov'), (r'high.risk', 'act:6', 'gov'), (r'risk (matrix|management|register|plan)', 'act:9', 'gov'), (r'data governance|datasheet', 'act:10', 'gov'), (r'audit|record|\blogs?\b', 'act:12', 'gov'), (r'human (oversight|in the loop|control)|kill switch|red button', 'act:14', 'gov'), (r'watermark|disclos|deepfake|synthetic media|transparen', 'act:50', 'gov'), (r'impact assess|fundamental rights', 'act:27', 'gov'), (r'incident', 'act:73', 'gov'), (r'explain|right to', 'act:86', 'gov'), (r'literacy|training staff', 'act:4', 'gov'), (r'general.purpose|foundation model', 'act:53', 'gov'), (r'robust|security|accuracy', 'act:15', 'gov'), (r'vendor|deployer|buying', 'act:26', 'gov'),
]
RULES = [(re.compile(a, re.I), b, set(c.split())) for a, b, c in RULES]
bad = []
for _, k, _ in RULES:
    p, n = k.split(':', 1)
    if n not in OK[p]: bad.append(k)
if bad: sys.exit('these pages do not exist: ' + ', '.join(bad))

# ---------- lessons ----------
import subprocess
L = json.loads(subprocess.run(['node', '-e', f'''global.window=global;const fs=require('fs'),p={json.dumps(HERE + "/content/")};
for(const f of fs.readdirSync(p))if(f.endsWith('.js')&&!/^(walks|explain|problems|sources|questions|db)/.test(f))(0,eval)(fs.readFileSync(p+f,'utf8'));
const R={{}};for(const r of RAW)for(const b of r.split(/^=== /m).slice(1))R[b.slice(0,b.indexOf(' | '))]=b;
console.log(JSON.stringify(TRACKS.flatMap(t=>t.ids.flat().map(i=>[i,t.id,R[i]]))))'''], capture_output=True, text=True, check=True).stdout)
DULL = {'numpy.array', 'numpy.random.default_rng', 'numpy.round', 'numpy.arange', 'numpy.linspace', 'pandas.DataFrame', 'pandas.Series', 'sklearn.model_selection.train_test_split', 'numpy.ones', 'numpy.zeros', 'numpy.random.Generator', 'numpy.mean', 'numpy.sqrt', 'numpy.exp', 'numpy.log', 'numpy.sum', 'numpy.abs', 'numpy.ndarray', 'pandas.DataFrame.to_string', 'pandas.Series.tolist', 'pandas.DataFrame.head', 'numpy.sin', 'numpy.cos', 'numpy.pi', 'numpy.max', 'numpy.min', 'numpy.random', 'numpy.dot', 'torch.manual_seed', 'torch.tensor', 'torch.randn', 'pandas.DataFrame.columns', 'pandas.DataFrame.index', 'pandas.DataFrame.values', 'pandas.DataFrame.shape'}
PYDULL = {'random', 'math', 'json', 'time', 'sys', 'io', 'os', 'warnings', '__future__'}
def fromcode(t, track):
    out = []; code = '\n'.join(re.findall(r'^~~~(?:py|norun)?\n(.*?)^~~~', t, re.S | re.M))
    for m, names in re.findall(r'^\s*from ([\w.]+) import ([^\n(]+|\([^)]*\))', code, re.M):
        for n in re.findall(r'\w+', re.sub(r'\bas \w+', '', names)):
            if m.startswith('sklearn'): out.append(('skl', f'{m}.{n}'))
            elif m.startswith('scipy'): out.append(('sp', f'{m}.{n}'))
            elif m.startswith('torch'): out.append(('pt', f'{m}.{n}'))
            elif m.split('.')[0] not in PYDULL: out.append(('py', 'library/' + m))
    for names in re.findall(r'^\s*import ([\w., ]+)$', code, re.M):
        for n in names.split(','):
            n = n.split(' as ')[0].strip()
            if n not in PYDULL: out.append(('py', 'library/' + n))
    out += [('np', 'numpy.' + n) for n in re.findall(r'\bnp\.((?:linalg\.|fft\.|random\.)?\w+)', code)]
    out += [('pd', 'pandas.' + n) for n in re.findall(r'\bpd\.(\w+)', code)]
    if 'pandas' in code: out += [('pd', p + n) for n in re.findall(r'\.(\w+)\(', code) for p in ('pandas.DataFrame.', 'pandas.Series.')]
    out += [('pt', 'torch.nn.' + n) for n in re.findall(r'\bnn\.(\w+)', code)] + [('pt', 'torch.' + n) for n in re.findall(r'\btorch\.((?:optim\.|linalg\.)?\w+)', code)]
    out += [('git', 'git-' + n) for n in re.findall(r'\bgit ([a-z-]+)', t)]
    if track == 'r':
        rc = '\n'.join(re.findall(r'^~~~r\n(.*?)^~~~', t, re.S | re.M))
        for n in re.findall(r'\b([A-Za-z_.][\w.]*)\(', rc): out += [('r', f'{p}/html/{n}') for p in ('stats', 'base', 'utils', 'graphics')]
    return [x for x in dict.fromkeys(out) if x[1] in OK[x[0]] and x[1] not in DULL]
RD = {'c', 'print', 'cat', 'round', 'length', 'sum', 'mean', 'paste', 'data.frame', 'list', 'rep', 'max', 'min', 'function', 'if', 'for'}
code = {i: fromcode(t, k) for i, k, t in L}; df = collections.Counter(x for v in code.values() for x in v); res = {}
for i, track, t in L:
    h = t.split('\n')[0].split(' | '); words = h[1] + ' | ' + h[3]; pick = []
    for rx, k, tr in RULES:
        if track in tr and rx.search(words): pick.append((rx.search(h[1]) is None, k))
    pick = [k for _, k in sorted(pick, key=lambda x: x[0])][:2]
    own = [x for x in sorted(code[i], key=lambda x: df[x]) if not (x[0] == 'r' and x[1].split('/')[-1] in RD) and not (x[0] in ('pd', 'np') and df[x] > 60)]
    seen = set()
    for x in own:
        n = x[1].split('.')[-1]
        if len(pick) < 3 and n not in seen: pick.append(':'.join(x)); seen.add(n)
    if pick: res[i] = '|'.join(dict.fromkeys(pick))
by = collections.Counter(k for i, k, _ in L if i in res); tot = collections.Counter(k for _, k, _ in L)
print(len(res), 'of', len(L), 'lessons;', {k: f'{by[k]}/{tot[k]}' for k in tot}); print(len({x for v in res.values() for x in v.split('|')}), 'different pages')
with open(HERE + '/content/sources.js', 'w') as f:
    f.write('/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */\n/* Written by tools/make_sources.py. Official pages for each lesson; each page was found in the source of the documentation. */\n')
    f.write('window.SOURCES = ' + json.dumps({'b': BASE, 'l': res}, separators=(',', ':'), ensure_ascii=False).replace('"},"', '"},\n"') + ';\n')
