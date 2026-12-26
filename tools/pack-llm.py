"""Packs a small language model for the page, so that the prompt lab works without the internet.

    npm install @wllama/wllama        (llama.cpp for the browser, MIT)
    pip download --no-deps llm-smollm2 (holds SmolLM2-135M-Instruct, Apache 2.0)
    python tools/pack-llm.py node_modules/@wllama/wllama SmolLM2-135M-Instruct.Q4_1.gguf
"""
import base64, gzip, pathlib, re, sys
W, model = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); O = pathlib.Path(__file__).resolve().parent.parent / "llm"; O.mkdir(exist_ok=True)
s = (W / "esm/index.min.js").read_text("utf-8")
s = s.replace('return new Worker(t,{type:"module"})', "return new Worker(t)")  # a page opened from the disk may not start module workers
m = re.search(r"export\s*\{([^}]*)\};?\s*(//.*)?\s*$", s)
name = next(x.split(" as ")[0].strip() for x in m[1].split(",") if x.strip().split(" as ")[-1] == "Wllama")
(O / "wllama.js").write_text("/* wllama, llama.cpp for the browser (MIT) */\n(function(){" + s[:m.start()] + f";window.WllamaClass={name};}})();\n", "utf-8", newline="\n")
(O / "wasm.js").write_text('LLMPACK("wasm",0,"' + base64.b64encode(gzip.compress((W / "esm/wasm/wllama.wasm").read_bytes(), 9)).decode() + '");\n')
data, size = gzip.compress(model.read_bytes(), 9), 17_000_000; parts = [data[i:i + size] for i in range(0, len(data), size)]
for old in O.glob("model-*.js"): old.unlink()
for i, p in enumerate(parts): (O / f"model-{i}.js").write_text(f'LLMPACK("model",{i},"' + base64.b64encode(p).decode() + '");\n')
(O / "index.js").write_text(f'/* {model.name} */\nwindow.LLM_PARTS = {len(parts)};\n')
print(len(parts), "parts")
