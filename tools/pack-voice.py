"""Pack the offline voice (speaking and listening) into small scripts, so that the page can load it from disk without a server.

1. npm pack sherpa-onnx@1.13.8, and unpack it as SRC/package
2. From https://github.com/k2-fsa/sherpa-onnx/releases unpack into SRC:
   tts-models/vits-piper-en_US-libritts_r-medium-int8, tts-models/vits-piper-en_US-arctic-medium-int8,
   asr-models/sherpa-onnx-streaming-zipformer-en-kroko-2025-08-06
3. python tools/pack-voice.py SRC
"""
import base64, gzip, json, pathlib, sys

PART = 17_000_000          # packed bytes in one part. As text that is 23 MB, below the 25 MB that the GitHub website accepts

def main(src):
    src, out = pathlib.Path(src), pathlib.Path(__file__).resolve().parent.parent / "voice"
    out.mkdir(exist_ok=True)
    for f in out.glob("*.js"):
        f.unlink()
    eng = (src / "package/sherpa-onnx-wasm-nodejs.js").read_text("utf-8")
    a = eng.index("if(!ENVIRONMENT_IS_NODE){throw new Error(\"NODERAWFS")          # this build talks to the disk of Node; use files in memory instead
    b = eng.index("for(var _key in NODERAWFS){")
    e = eng.index("}", b) + 1
    eng = eng[:a] + eng[eng.index("}", a) + 1:b] + eng[e:]
    eng = eng.replace("var ENVIRONMENT_IS_NODE=globalThis.process?.versions?.node", "var ENVIRONMENT_IS_NODE=false&&globalThis.process?.versions?.node", 1)
    path = """{isAbsolute:p=>p[0]==="/",normalize(p){const a=p[0]==="/",o=[];for(const x of p.split("/"))if(x==="..")o.pop();else if(x&&x!==".")o.push(x);return(a?"/":"")+o.join("/")||(a?"/":".")},join(...a){return P.normalize(a.filter(Boolean).join("/"))},dirname(p){const i=p.lastIndexOf("/");return i<0?".":i?p.slice(0,i):"/"},basename:p=>p.split("/").pop(),resolve(...a){let r="";for(const x of a)r=x[0]==="/"?x:r+"/"+x;return P.normalize(r)}}"""
    eng = f"self.require=n=>{{const P={path};P.posix=P;return n.includes('path')?P:{{}}}};\n" + eng
    wrap = lambda n, f: "(()=>{" + (src / f"package/{n}.js").read_text("utf-8") + "\n;return {" + f + "}})()"
    engine = f"{eng}\n;self.SherpaModule=Module;self.SherpaASR={wrap('sherpa-onnx-asr', 'createOnlineRecognizer')};self.SherpaTTS={wrap('sherpa-onnx-tts', 'createOfflineTts')};"
    K, R, A = (src / n for n in ("sherpa-onnx-streaming-zipformer-en-kroko-2025-08-06", "vits-piper-en_US-libritts_r-medium-int8", "vits-piper-en_US-arctic-medium-int8"))
    es = R / "espeak-ng-data"
    say = {n: base64.b64encode((es / n).read_bytes()).decode() for n in ("en_dict", "intonations", "phondata", "phonindex", "phontab", "lang/gmw/en", "lang/gmw/en-US")}
    files = {"engine.js": engine.encode(), "engine.wasm": (src / "package/sherpa-onnx-wasm-nodejs.wasm").read_bytes(), "say.json": json.dumps(say).encode(),
             "us.onnx": (R / "en_US-libritts_r-medium.onnx").read_bytes(), "us.txt": (R / "tokens.txt").read_bytes(),
             "in.onnx": (A / "en_US-arctic-medium.onnx").read_bytes(), "in.txt": (A / "tokens.txt").read_bytes(),
             **{f"hear-{n}.onnx": (K / f"{n}.onnx").read_bytes() for n in ("encoder", "decoder", "joiner")}, "hear.txt": (K / "tokens.txt").read_bytes()}
    index = {}
    for name, raw in files.items():
        z = gzip.compress(raw, 9); parts = [z[i:i + PART] for i in range(0, len(z), PART)]
        index[name] = []
        for i, p in enumerate(parts):
            js = name.replace(".", "-") + (f"-{i + 1}" if len(parts) > 1 else "") + ".js"
            (out / js).write_text(f'PYPACK("{js}","{base64.b64encode(p).decode()}");\n'); index[name].append(js)
        print(f"{name:20s}{len(z) / 1e6:6.1f} MB in {len(parts)}")
    (out / "index.js").write_text("/* Which packed scripts hold which file. Made by tools/pack-voice.py. */\nwindow.VOICE_INDEX = " + json.dumps(index, indent=1) + ";\n")

if __name__ == "__main__":
    main(sys.argv[1])
