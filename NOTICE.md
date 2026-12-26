# Work by others that ships with this project

Each part keeps its own licence. The [LICENSE](LICENSE) of this project covers only the files written for it. It does not limit your rights to the parts below.

| Folder | What | Licence |
|---|---|---|
| `python/` | [Pyodide](https://pyodide.org) 0.27.7, which is Python 3.12 for the browser | MPL 2.0 (Pyodide), PSF (Python) |
| `python/` | NumPy 2.0.2, pandas 2.2.3, SciPy 1.14.1, scikit-learn 1.6.1, joblib, threadpoolctl | BSD 3-Clause |
| `python/` | OpenBLAS 0.3.26 | BSD 3-Clause |
| `python/` | python-dateutil, pytz, six | Apache 2.0 or BSD, MIT, MIT |
| `lib/sql-asm.js` | [sql.js](https://github.com/sql-js/sql.js) 1.10.3 | MIT (SQLite itself is in the public domain) |
| `voice/engine-*.js` | [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 1.13.8, which runs the voices and the recognition. It contains ONNX Runtime | Apache 2.0, MIT (ONNX Runtime) |
| `voice/say-json.js` and parts of the engine | [eSpeak NG](https://github.com/espeak-ng/espeak-ng), which knows how English words sound | GPL 3.0 or later |
| `voice/us-*.js` | [Piper](https://github.com/rhasspy/piper) voice `en_US-libritts_r-medium`, trained on LibriTTS-R | CC BY 4.0 (LibriTTS-R, Google) |
| `voice/in-*.js` | Piper voice `en_US-arctic-medium`, trained on CMU ARCTIC, from which the Indian English speakers are used | free use with notice (CMU ARCTIC, Carnegie Mellon University) |
| `voice/hear-*.js` | Kroko streaming speech recognition for English (2025-08-06), by [Banafo](https://huggingface.co/Banafo/Kroko-ASR) | CC BY-SA (see its page) |
| `fonts/` | Big Shoulders Display, Figtree, JetBrains Mono, Kalam | SIL Open Font License 1.1 |

The files in `python/` are unchanged packages, stored as text so that a page opened from disk can load them.
`tools/pack-python.py` shows how they were made. The files in `voice/` are packed in the same way by `tools/pack-voice.py`.
If you pass on the `voice/` folder, the GPL applies to the eSpeak NG part of it. The page also works without that folder: it then uses the voices of your computer. The licence text of each Python package is inside its package.

## Reading text in pictures (`read/`)

tesseract.js-core and the English model of Tesseract, Apache License 2.0, https://github.com/naptha/tesseract.js-core

## R (`rlang/`)

webR 0.6.1, MIT License, https://github.com/r-wasm/webr. It contains R itself, GPL-2 or GPL-3, source code at https://cran.r-project.org and in the webR repository. If you pass the folder on, keep this notice.

## Small language model (`llm/`)

wllama 4.1.0 (llama.cpp for the browser), MIT License, https://github.com/ngxson/wllama and https://github.com/ggml-org/llama.cpp.

SmolLM2-135M-Instruct by Hugging Face, Apache License 2.0, https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct, in the smaller form Q4_1 (GGUF) from the Python package llm-smollm2. The weights were not changed, only packed into scripts.
