import {WebR} from 'webr';import fs from 'fs';const w=new WebR();await w.init();await w.evalRVoid(fs.readFileSync(new URL('walk.R', import.meta.url),'utf8'));
const o=JSON.parse(fs.readFileSync('/tmp/rcodes.json'));const R={};let bad=0;
for(const [id,i,x] of o){try{const s=await new w.Shelter();const r=await s.evalR('walk('+JSON.stringify(x).replace(/\\u/g,'\\u')+')',{captureStreams:false});const t=await r.toString();(R[id]||={})[i]=t.split('\x1e').map(l=>{const p=l.split('\x1f');return [+p[0],+p[1],+p[2],0,p[3],0,p[4]||0,(p[5]||'').split('\n').slice(0,14).map(z=>z.slice(0,110)).join('\n')||0]});await s.purge()}catch(e){bad++;console.log('BAD',id,i,e.message)}}
fs.writeFileSync('/tmp/walksr.json',JSON.stringify(R));console.log(Object.keys(R).length,bad);process.exit(0)
