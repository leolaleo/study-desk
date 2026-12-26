"""Packs R for the page:  npm install webr  and then  python tools/pack-r.py node_modules/webr/dist
Every file becomes text inside a small script, so it also loads from a file on disk."""
import base64, gzip, pathlib, json
import sys
D=pathlib.Path(sys.argv[1]);O=pathlib.Path(__file__).resolve().parent.parent/"rlang"
main=(D/'webr.js').read_text();import re
m=re.search(r'export\{([^}]*)\};?\s*(//.*)?\s*$',main);ex=dict(x.split(' as ')[::-1] for x in m[1].split(','))
w='new Worker(`${t.baseUrl}webr-worker.js`)';print(main.count(w))
main=main.replace('if(Se(t.baseUrl))','if(false)');m=re.search(r'export\{([^}]*)\};?\s*(//.*)?\s*$',main);main=main[:m.start()].replace(w,'window.RWORKER()')+f';window.WebRLib={{WebR:{ex["WebR"]},ChannelType:{ex["ChannelType"]}}};'
main='(function(){'+main+'})();';(O/'webr.js').write_text('/* webR 0.6.1 (MIT), R 4 for the browser. R itself is under the GPL: https://docs.r-wasm.org */\n'+main.replace('</script','<\\/script').replace('<!--','<\\!--'))
F={'webr-worker.js':'webr-worker.js','R.js':'R.js','R.wasm':'R.wasm','libRlapack.so':'libRlapack.so','libRblas.so':'libRblas.so'}
for q in ['share','library/grDevices/enc','library/grDevices/afm']:
    for e in ['.js.metadata','.data.gz']: F['vfs/usr/lib/R/'+q+e]='vfs/usr/lib/R/'+q+e
F['vfs/usr/lib/R/library/translations/DESCRIPTION']='vfs/usr/lib/R/library/translations/DESCRIPTION'
small={};big=None
for k,f in F.items():
    b=(D/f).read_bytes();z=base64.b64encode(gzip.compress(b,9)).decode()
    if k=='R.wasm': (O/'wasm.js').write_text(f'RPACK({{"R.wasm":"{z}"}});\n')
    else: small[k]=z
(O/'files.js').write_text('RPACK('+json.dumps(small)+');\n')
for f in O.iterdir(): print(f.name,f.stat().st_size)
