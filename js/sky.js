/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The Unfinished Sky: the game that opens after seven days of study.
   You draw from star to star without lifting. What you draw wakes up, and its shape decides what it is:
   a line becomes a ribbon that swims to and fro, a closed ring becomes a lantern with a large light, a fork becomes a bird that blows clouds away,
   a ring with a tail becomes a ray that turns. A small lost light, the wisp, only goes where there is light. Bring it to its door.
   Every night has its own law, so no two nights play the same. After ten nights two laws come together, in ever new skies. */
'use strict';
const LAWS = {
  calm:['A calm night', 'Draw from star to star without lifting. Then let go.'],
  hush:['The dark clouds', 'Clouds swallow light. Something with wings could blow them away.'],
  drift:['The stars are wandering', 'Nothing stays where it was. Draw where they will be.'],
  mirror:['The lake', 'Tonight the sky is reflected. Whatever you draw is drawn twice.'],
  blind:['The hidden stars', 'The stars are shy. They show themselves only near you and near light.'],
  tide:['The tide', 'Dark water rises and falls. What is under it does not shine.'],
  twins:['Two lost lights', 'One from each side. Both want to go home.'],
  song:['The door is singing', 'The door is closed. Draw through stars of the kinds it shows, in that order.'],
  wind:['The wind', 'Everything you wake is carried away slowly. Think ahead.'],
  moonshade:['The great shadow', 'Something very large is passing by. It does not see you.']
};
const NIGHTS = ['calm', 'hush', 'mirror', 'blind', 'song', 'drift', 'tide', 'twins', 'wind', 'moonshade'];
/* the letters. Words in [brackets] are found on the way: collect the glints to read them */
const LETTERS = [
  'You are the first one in a long time who looks up. I turned off the lamps because I thought [nobody] was here. Forgive me for the [dark]. Please keep [drawing].',
  'You asked who I am. I am what is left when the day [stops talking]. People are afraid of me, but every seed I know begins in the [ground], without any [light].',
  'A star does not go out because it is old. It goes out when the last person who [remembers] it forgets. That is why I ask you to look at each one [twice].',
  'The small light you carried home was once a [question]. Somebody asked it, got no answer and stopped. Questions get [lost] so easily. They need someone to go [with] them.',
  'I counted your ribbons and lanterns. No one before you has made [this] shape. I looked through all my [old skies] to be sure.',
  'You will not believe it, but the clouds are made of [almost]. Almost started, almost asked, almost [called back]. A little wind is [enough].',
  'I know what you do in the day. I see the lamp in your [window]. You read a line, and frown, and read it [again]. That frown is a star being [born].',
  'There is a door in every night. I did not [build] them. They were here before me. They open for whoever comes back a [seventh] time.',
  'Today I tried to draw something too. It looked like a [chair]. I have been the night for four billion years and I cannot draw a [bird]. Will you [show] me?',
  'The great shadow that passed is only my [sister], the shade of the Earth. She is shy and very large. She asked about [you].',
  'I have started to turn the lamps on again. One for each thing you [remember]. Look: this part of the sky is [yours] now.',
  'Do you see how the lights are linked? They hold each other [up]. One alone falls. That is also how you [learn], I think.',
  'If you ever stop coming, the creatures will [wait]. They do not count days. I [do], a little. But I am very [patient].',
  'The sky was never meant to be finished. I only understood that when I watched [you]. Something finished has no room for [tomorrow].'
];
const KIND = {ribbon:['Ribbon', 'A line. It swims to and fro and carries the light with it.', '#7fb4ff'], lantern:['Lantern', 'A closed ring. It stays, and gives a large light.', '#f3cf63'], bird:['Bird', 'A fork. Its wings blow clouds away.', '#ff9d7a'], ray:['Ray', 'A ring with a tail. It turns slowly and sweeps the sky.', '#7fdcb0']};
const NOTE = [[4, '#f3cf63'], [3, '#7fb4ff'], [5, '#ff9d7a'], [2, '#7fdcb0']];
const skyName = s => { let h = 7; for (const c of s) h = h * 31 + c.charCodeAt(0) >>> 0; const a = ['Lu', 'Mi', 'No', 'Sa', 'Te', 'Vo', 'Ri', 'O', 'Ka', 'Fe', 'Ba', 'Zi'], b = ['mo', 'ra', 'li', 'na', 'ven', 'shi', 'to', 'le', 'pa', 'ndu'], c = ['', '', 'n', 'ri', 's', 'lo', 'a']; return a[h % 12] + b[(h >>> 5) % 10] + c[(h >>> 11) % 7]; };

/* ---------- a drawn figure: which kind, and how it moves ---------- */
class Being {
  constructor(pts, edges, free) {
    this.p = pts.map(p => ({x:p.x, y:p.y})); this.e = edges; this.free = free; this.t = 0; this.a = 0; this.off = {x:0, y:0}; this.v = {x:0, y:0};
    const n = pts.length, deg = this.deg = Array(n).fill(0); for (const [a, b] of edges) { deg[a]++; deg[b]++; } const ring = edges.length >= n, fork = deg.some(d => d > 2), tail = deg.some(d => d === 1);
    this.kind = ring ? tail ? 'ray' : 'lantern' : fork ? 'bird' : 'ribbon'; this.len = edges.reduce((s, [a, b]) => s + Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y), 0);
    this.cx = pts.reduce((s, p) => s + p.x, 0) / n; this.cy = pts.reduce((s, p) => s + p.y, 0) / n;
    if (this.kind === 'ribbon') { const o = [deg.indexOf(1)]; while (o.length < n) { const c = last(o), nx = edges.map(([a, b]) => a === c ? b : b === c ? a : -1).find(x => x >= 0 && !o.includes(x)); if (nx == null) break; o.push(nx); } if (o[0] !== 0 && last(o) === 0) o.reverse(); this.order = o; const A = pts[o[0]], B = pts[last(o)], d = Math.hypot(B.x - A.x, B.y - A.y) || 1; this.dir = {x:(B.x - A.x) / d, y:(B.y - A.y) / d}; this.amp = Math.min(140, this.len * .28); }
    this.hub = deg.indexOf(Math.max(...deg));
    if (ring) { const m = deg.map((d, i) => i), left = new Set(m); let ch = true; while (ch) { ch = false; for (const i of [...left]) { const d = edges.filter(([a, b]) => (a === i && left.has(b)) || (b === i && left.has(a))).length; if (d < 2) { left.delete(i); ch = true; } } } this.loop = [...left]; const L = this.loop, x = L.reduce((s, i) => s + pts[i].x, 0) / L.length, y = L.reduce((s, i) => s + pts[i].y, 0) / L.length; this.lx = x; this.ly = y; this.loop.sort((i, j) => Math.atan2(pts[i].y - y, pts[i].x - x) - Math.atan2(pts[j].y - y, pts[j].x - x)); let ar = 0; L.forEach((i, k) => { const j = L[(k + 1) % L.length]; ar += pts[i].x * pts[j].y - pts[j].x * pts[i].y; }); this.area = Math.abs(ar) / 2; this.rad = Math.sqrt(this.area / Math.PI); }
    this.r = {ribbon:44, lantern:66 + Math.min(70, (this.rad || 0) * .45), bird:50, ray:52 + Math.min(40, (this.rad || 0) * .3)}[this.kind]; this.q = pts.map(p => ({x:p.x, y:p.y}));
  }
  step(dt, wind) {
    this.t += dt; const t = this.t, on = Math.min(1, t / 1.4), px = this.off.x, py = this.off.y; if (wind) { this.w = Math.min(230, (this.w || 0) + 15 * dt); } const wx = (this.w || 0) * (wind?.x || 0), wy = (this.w || 0) * (wind?.y || 0);
    if (this.kind === 'ribbon') { const s = Math.sin(Math.max(0, t - .8) * .62) * this.amp; this.off = {x:this.dir.x * s + wx, y:this.dir.y * s + wy}; } else this.off = {x:wx, y:wy + Math.sin(t * .9) * 5};
    this.v = {x:this.off.x - px, y:this.off.y - py}; if (this.kind === 'ray') this.a = Math.max(0, t - 1) * .32;
    this.p.forEach((p, i) => { let x = p.x, y = p.y;
      if (this.kind === 'ribbon') { const k = this.order.indexOf(i), w = Math.sin(t * 3.2 - k * .95) * 9 * on; x += -this.dir.y * w; y += this.dir.x * w; }
      else if (this.kind === 'lantern') { const s = 1 + Math.sin(t * 1.5) * .035 * on; x = this.cx + (x - this.cx) * s; y = this.cy + (y - this.cy) * s; }
      else if (this.kind === 'bird') { const h = this.p[this.hub], s = this.deg[i] === 1 ? Math.sin(t * 5 + i) * .16 * on : Math.sin(t * 5) * .03, dx = x - h.x, dy = y - h.y; x = h.x + dx * Math.cos(s) - dy * Math.sin(s); y = h.y + dx * Math.sin(s) + dy * Math.cos(s); }
      else { const a = this.a, dx = x - this.lx, dy = y - this.ly, w = this.loop.includes(i) ? 0 : Math.sin(t * 2.4) * .12; x = this.lx + dx * Math.cos(a + w) - dy * Math.sin(a + w); y = this.ly + dx * Math.sin(a + w) + dy * Math.cos(a + w); }
      this.q[i].x = x + this.off.x; this.q[i].y = y + this.off.y; });
  }
  /* how far is a point from the body? 0 inside a ring */
  dist(x, y) {
    let d = 1e9; for (const [a, b] of this.e) { const A = this.q[a], B = this.q[b], vx = B.x - A.x, vy = B.y - A.y, k = Math.max(0, Math.min(1, ((x - A.x) * vx + (y - A.y) * vy) / (vx * vx + vy * vy || 1))); d = Math.min(d, Math.hypot(x - A.x - vx * k, y - A.y - vy * k)); }
    if (this.loop) { let c = false; const L = this.loop; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const A = this.q[L[i]], B = this.q[L[j]]; if (A.y > y !== B.y > y && x < (B.x - A.x) * (y - A.y) / (B.y - A.y) + A.x) c = !c; } if (c) return 0; } return d;
  }
  draw(c, al = 1) {
    const [, , col] = KIND[this.kind], q = this.q, on = Math.min(1, this.t / 1.2) * al; c.save(); c.globalAlpha = on; c.lineCap = c.lineJoin = 'round';
    if (this.loop) { const g = c.createRadialGradient(this.lx + this.off.x, this.ly + this.off.y, 4, this.lx + this.off.x, this.ly + this.off.y, this.rad * 1.5 + 20); g.addColorStop(0, col + '88'); g.addColorStop(1, col + '14'); c.fillStyle = g; c.beginPath(); this.loop.forEach((i, k) => k ? c.lineTo(q[i].x, q[i].y) : c.moveTo(q[i].x, q[i].y)); c.closePath(); c.fill(); }
    if (this.kind === 'bird') { const h = q[this.hub], nb = this.e.filter(e => e.includes(this.hub)).map(([a, b]) => a === this.hub ? b : a).sort((a, b) => Math.atan2(q[a].y - h.y, q[a].x - h.x) - Math.atan2(q[b].y - h.y, q[b].x - h.x)); c.fillStyle = col + '30'; nb.forEach((i, k) => { const j = nb[(k + 1) % nb.length], A = q[i], B = q[j], m = {x:(A.x + B.x + h.x) / 3, y:(A.y + B.y + h.y) / 3}; let an = Math.atan2(B.y - h.y, B.x - h.x) - Math.atan2(A.y - h.y, A.x - h.x); if (an < 0) an += 6.283; if (an > 2.7) return; c.beginPath(); c.moveTo(h.x, h.y); c.lineTo(A.x, A.y); c.quadraticCurveTo(m.x, m.y, B.x, B.y); c.closePath(); c.fill(); }); }
    for (const [w, o] of [[11, '26'], [4.5, 'ff']]) { c.strokeStyle = col + o; c.lineWidth = w; if (this.kind === 'ribbon') { const o2 = this.order.map(i => q[i]); c.beginPath(); c.moveTo(o2[0].x, o2[0].y); for (let i = 1; i < o2.length - 1; i++) c.quadraticCurveTo(o2[i].x, o2[i].y, (o2[i].x + o2[i + 1].x) / 2, (o2[i].y + o2[i + 1].y) / 2); c.lineTo(last(o2).x, last(o2).y); c.stroke(); } else { c.beginPath(); for (const [a, b] of this.e) { c.moveTo(q[a].x, q[a].y); c.lineTo(q[b].x, q[b].y); } c.stroke(); } }
    if (this.kind === 'ribbon') { c.fillStyle = col + '55'; const d = this.dir, f = Math.sign(Math.cos(Math.max(0, this.t - .8) * .62)) || 1; this.order.slice(1, -1).forEach((i, k) => { const s = 9 + Math.sin(this.t * 3 + k) * 3; for (const u of [1, -1]) { c.beginPath(); c.moveTo(q[i].x + d.x * 7, q[i].y + d.y * 7); c.lineTo(q[i].x - d.y * u * s * 1.6 - d.x * f * 9, q[i].y + d.x * u * s * 1.6 - d.y * f * 9); c.lineTo(q[i].x - d.x * 7, q[i].y - d.y * 7); c.fill(); } }); }
    for (const p of q) { c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 3.4, 0, 7); c.fill(); }
    /* the head, with two eyes that blink */
    const hi = this.kind === 'ribbon' ? Math.cos(Math.max(0, this.t - .8) * .62) >= 0 ? last(this.order) : this.order[0] : this.kind === 'bird' ? this.hub : -1, H = hi >= 0 ? q[hi] : {x:this.lx + this.off.x, y:this.ly + this.off.y}; c.fillStyle = col; c.beginPath(); c.arc(H.x, H.y, 11, 0, 7); c.fill(); c.fillStyle = '#0b0b0c'; const bl = (this.t * .31 + this.cx) % 1 > .96 ? .3 : 2.3; for (const u of [-4, 4]) { c.beginPath(); c.ellipse(H.x + u, H.y - 1, 1.9, bl, 0, 0, 7); c.fill(); } c.restore();
  }
}

/* ---------- one night ---------- */
class Night {
  constructor(n, wide, part = 0) {
    const r0 = seeded(n * 7907 + 131), r = this.rand = seeded(n * 7907 + 131 + part * 1009); this.part = part; this.n = n; this.W = wide ? 1200 : 700; this.H = wide ? 680 : 1080; this.wide = wide; const W = this.W, H = this.H;
    this.laws = (n < 10 ? [NIGHTS[n]] : (() => { const a = 1 + r0() * 9 | 0; let b = 1 + r0() * 9 | 0; if (b === a) b = 1 + a % 9; return [NIGHTS[a], NIGHTS[b]]; })()); const has = this.has = k => this.laws.includes(k);
    const at = (u, v) => wide ? {x:70 + u * (W - 140), y:60 + v * (H - 160)} : {x:60 + v * (W - 120), y:H - 120 - u * (H - 230)};
    this.start = [at(0, .3 + r() * .4)]; this.door = at(1, .3 + r() * .4); if (has('twins')) { this.start = [at(0, .3 + r() * .4), at(1, .3 + r() * .4)]; this.door = at(.5, .1 + r() * .75); }
    if (has('mirror')) { this.start[0] = at(0, .5); this.door = at(1, .5); }
    const pts = [], ok = (p, m) => pts.every(q => Math.hypot(p.x - q.x, p.y - q.y) > m) && [...this.start, this.door].every(q => Math.hypot(p.x - q.x, p.y - q.y) > 46); let tries = 0; const want = has('mirror') ? 17 : 34;
    while (pts.length < want && tries++ < 4000) { const v = r(), p = at(.03 + r() * .94, has('mirror') ? v * .44 : v); if (ok(p, tries > 2500 ? 62 : 82)) pts.push(p); }
    this.stars = pts.map((p, i) => ({x:p.x, y:p.y, x0:p.x, y0:p.y, f:r() * 6.28, k:r() * 4 | 0, m:-1, i}));
    if (has('mirror')) { const n0 = this.stars.length; for (const s of [...this.stars]) { const q = wide ? {x:s.x, y:2 * at(0, .5).y - s.y} : {x:2 * at(0, .5).x - s.x, y:s.y}; s.m = n0 + s.i; this.stars.push({...q, x0:q.x, y0:q.y, f:s.f, k:s.k, m:s.i, i:n0 + s.i}); } }
    const D = has('twins') ? this.start.reduce((s, p) => s + Math.hypot(p.x - this.door.x, p.y - this.door.y), 0) : Math.hypot(this.start[0].x - this.door.x, this.start[0].y - this.door.y); this.max = D * ((n === 0 ? .85 : has('mirror') ? .42 : has('song') ? .68 : has('twins') ? .38 : .6) - part * .035); this.extra = 0;
    this.wisps = this.start.map(p => ({x:p.x, y:p.y, vx:0, vy:0, path:[], home:p, in:false, tr:[]})); this.beings = []; this.hush = []; this.t = 0; this.stroke = null; this.over = false; this.glints = [];
    const mid = (a, b) => { const i = this.start[0], d = this.door, u = a + r() * (b - a); return {x:i.x + (d.x - i.x) * u, y:i.y + (d.y - i.y) * u}; };
    if (has('hush')) for (const [a, b] of [[.22, .34], [.48, .58], [.72, .82]]) { const p = mid(a, b); this.hush.push({x:p.x, y:p.y, r:78 + r() * 20, hx:p.x, hy:p.y, f:r() * 6}); }
    for (const u of [[.5], [.3], [.7]][part]) { const p = at(u + (r() - .5) * .12, has('mirror') ? .25 + r() * .5 : .12 + r() * .76), near = [...this.stars].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0]; this.glints.push({x:near.x + 24, y:near.y - 22, got:false}); }
    if (has('song')) { const k = [...this.stars].sort((a, b) => Math.hypot(a.x - W / 2, a.y - H / 2) - Math.hypot(b.x - W / 2, b.y - H / 2)), a = k[r() * 6 | 0], nb = s => this.stars.filter(q => q !== s).sort((x, y) => Math.hypot(x.x - s.x, x.y - s.y) - Math.hypot(y.x - s.x, y.y - s.y)), b = nb(a)[r() * 3 | 0], c = nb(b).find(q => q !== a); this.tune = [a.k, b.k, c.k]; this.locked = true; }
    if (has('wind')) { const a = r() * 6.28; this.wind = {x:Math.cos(a) * .8, y:Math.sin(a) * .8}; }
    this.C = 25; this.gw = Math.ceil(W / this.C); this.gh = Math.ceil(H / this.C); this.lit = new Uint8Array(this.gw * this.gh); this.gt = 0; this.events = [];
  }
  get used() { return this.beings.reduce((s, b) => s + (b.free ? 0 : b.len), 0) + (this.stroke?.len || 0); }
  get thread() { return this.max + this.extra - this.used; }
  star(x, y, r = 34) { let b = null, d0 = r; for (const s of this.stars) { if (s.by) continue; const d = Math.hypot(s.x - x, s.y - y); if (d < d0) { d0 = d; b = s; } } return b; }
  water() { return this.has('tide') ? this.H * (.80 - .42 * (.5 - .5 * Math.cos(this.t * .34))) : 1e9; }
  shade() { if (!this.has('moonshade')) return null; const p = this.t * 26 % (this.W + this.H * .6 + 520) - 260; return {x:p, r:190, y:this.H * .5}; }
  light(x, y) {
    if ([...this.start, this.door].some(p => Math.hypot(p.x - x, p.y - y) < 78)) return true; if (y > this.water()) return false; const m = this.shade(); if (m && Math.hypot(m.x - x, m.y - y) < m.r) return false;
    let on = false; for (const b of this.beings) if (b.t > .5 && b.dist(x, y) < b.r) { on = true; break; } if (!on) return false; for (const h of this.hush) if (Math.hypot(h.x - x, h.y - y) < h.r * .92) return false; return true;
  }
  grid() { for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) this.lit[j * this.gw + i] = this.light((i + .5) * this.C, (j + .5) * this.C) ? 1 : 0; }
  /* where should the wisp go? A search over the lit squares: first glints, then the door, else as near to the door as the light reaches */
  route(w) {
    const {gw, gh, C, lit} = this, cell = p => Math.max(0, Math.min(gh - 1, p.y / C | 0)) * gw + Math.max(0, Math.min(gw - 1, p.x / C | 0)), from = Array(gw * gh).fill(-2), s = cell(w), q = [s]; from[s] = -1; const goal = cell(this.door), G = this.glints.filter(g => !g.got).map(cell); let best = s, bd = 1e9, gl = -1;
    if (!lit[s]) { let bi = -1, d0 = 130; for (let k = 0; k < lit.length; k++) if (lit[k]) { const x = (k % gw + .5) * C, y = ((k / gw | 0) + .5) * C, d = Math.hypot(x - w.x, y - w.y); if (d < d0) { d0 = d; bi = k; } } w.path = bi >= 0 ? [bi] : []; w.lost = true; return; } w.lost = false;
    for (let h = 0; h < q.length; h++) { const k = q[h], i = k % gw, j = k / gw | 0; if (gl < 0 && G.some(g => g === k || g === k + 1 || g === k - 1 || g === k + gw || g === k - gw)) gl = k; const d = Math.hypot((i + .5) * C - this.door.x, (j + .5) * C - this.door.y); if (d < bd) { bd = d; best = k; } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= gw || y >= gh) continue; const m = y * gw + x; if (from[m] !== -2 || !lit[m]) continue; from[m] = k; q.push(m); } }
    let t = gl >= 0 ? gl : from[goal] !== -2 ? goal : best; const p = []; while (t >= 0) { p.unshift(t); t = from[t]; } w.path = p.slice(1);
  }
  begin(x, y) { const s = this.star(x, y); if (!s) return false; this.stroke = {s:[s], e:[], len:0, cur:s, x, y}; this.events.push(['touch', s]); return true; }
  move(x, y) {
    const k = this.stroke; if (!k) return; k.x = x; k.y = y; const s = this.star(x, y, 30); if (!s || s === k.cur) return; const a = k.s.indexOf(k.cur); let b = k.s.indexOf(s); const has = b >= 0 && k.e.some(e => e.includes(a) && e.includes(b)), d = Math.hypot(s.x - k.cur.x, s.y - k.cur.y); if (!has) { if (d > this.thread + .5) { this.events.push(['short']); return; } if (b < 0) { b = k.s.length; k.s.push(s); } k.e.push([a, b]); k.len += d; } k.cur = s; this.events.push(['touch', s]);
  }
  end() {
    const k = this.stroke; this.stroke = null; if (!k) return null; if (!k.e.length) return null; const make = (st, free) => { const b = new Being(st, k.e, free); b.stars = st; st.forEach(s => s.by = b); this.beings.push(b); return b; }; const b = make(k.s, false);
    if (this.has('mirror')) { const m = k.s.map(s => this.stars[s.m]); if (m.every(s => !s.by)) { const c = make(m, true); b.twin = c; c.twin = b; } }
    if (this.locked) { const seq = k.s.map(s => s.k), T = this.tune; for (let i = 0; i + 3 <= seq.length; i++) if (T.every((t, j) => seq[i + j] === t)) this.locked = false; if (!this.locked) this.events.push(['open']); }
    this.events.push(['wake', b]); return b;
  }
  free(x, y) { const b = this.beings.find(b => b.t > .6 && b.dist(x, y) < 26); if (!b) return false; for (const c of [b, b.twin]) if (c) { c.stars.forEach(s => s.by = null); this.beings = this.beings.filter(z => z !== c); } this.events.push(['gone', b]); return true; }
  step(dt) {
    this.t += dt; if (this.t > 75 && this.extra < this.max * .6) this.extra += dt * this.max * .004; const {W, H} = this;
    if (this.has('drift')) for (const s of this.stars) if (!s.by && !this.stroke?.s.includes(s)) { s.x = Math.max(30, Math.min(W - 30, s.x0 + Math.sin(this.t * .22 + s.f) * 62)); s.y = Math.max(30, Math.min(H - 50, s.y0 + Math.cos(this.t * .17 + s.f * 2) * 52)); }
    for (const b of this.beings) b.step(dt, this.wind);
    for (const h of this.hush) { let px = (h.hx + Math.sin(this.t * .3 + h.f) * 20 - h.x) * .25, py = (h.hy + Math.cos(this.t * .24 + h.f) * 20 - h.y) * .25; for (const b of this.beings) { const c = b.kind === 'bird' ? b.q[b.hub] : null, x = c ? c.x : b.cx, y = c ? c.y : b.cy, d = Math.hypot(h.x - x, h.y - y) || 1; if (c && d < 250) { px += (h.x - x) / d * 95; py += (h.y - y) / d * 95; } if (b.kind === 'lantern' && b.dist(h.x, h.y) < h.r) h.r = Math.max(34, h.r - 2.2 * dt); } h.x += px * dt; h.y += py * dt; }
    this.gt -= dt; if (this.gt <= 0) { this.gt = .16; this.grid(); for (const w of this.wisps) if (!w.in) this.route(w); }
    for (const w of this.wisps) {
      if (w.in) continue; const C = this.C; for (const b of this.beings) if ((b.kind === 'ribbon' || b.kind === 'ray') && b.dist(w.x, w.y) < b.r) { w.x += b.v.x; w.y += b.v.y; break; }
      let tx = w.x, ty = w.y; const n = w.path[Math.min(1, w.path.length - 1)]; if (n != null) { tx = (n % this.gw + .5) * C; ty = ((n / this.gw | 0) + .5) * C; } const d = Math.hypot(tx - w.x, ty - w.y), sp = w.lost ? 170 : 135; if (d > 3) { w.vx += ((tx - w.x) / d * sp - w.vx) * Math.min(1, dt * 6); w.vy += ((ty - w.y) / d * sp - w.vy) * Math.min(1, dt * 6); } else { w.vx *= .9; w.vy *= .9; }
      w.x += w.vx * dt; w.y += w.vy * dt; if (w.lost && !w.path.length) { w.cold = (w.cold || 0) + dt; if (w.cold > 5) { w.x = w.home.x; w.y = w.home.y; w.cold = 0; this.events.push(['back']); } } else w.cold = 0;
      w.tr.push([w.x, w.y]); if (w.tr.length > 26) w.tr.shift(); for (const g of this.glints) if (!g.got && Math.hypot(g.x - w.x, g.y - w.y) < 34) { g.got = true; this.events.push(['glint', g]); }
      if (!this.locked && Math.hypot(w.x - this.door.x, w.y - this.door.y) < 26) { w.in = true; this.events.push(['home']); if (this.wisps.every(v => v.in)) { this.over = true; this.events.push(['dawn']); } }
    }
  }
}

/* ---------- drawing and playing ---------- */
const Sky = {
  on:false, N:null, id:'',
  open(id) {
    this.id = id; const u = S.gift[id] ||= G0(); this.part = 0; this.got = []; this.made = []; if (spent(u)) { toast('This pass is used up.'); return; } if (Timer.running && Timer.s.ph === 'focus') Timer.pause(); Voice.stop(); const d = $('#skyd'); if (!d.open) d.showModal(); this.on = true; d.requestFullscreen?.().catch(() => {}); Snd.ctx; this.night();
  },
  /* the next night: S.me.night counts the nights that are over */
  night(part = 0) {
    const d = $('#skyd'), n = S.me.night || 0; this.part = part; if (!part) { this.got = 0; this.made = []; } d.innerHTML = `<canvas></canvas><div class="skytop"><div><p class="mono">Night ${n + 1} / light ${part + 1} of 3</p><h2></h2><p class="law"></p></div><div class="skyr"><span class="mono" id="skyT"></span><button class="ghost" data-sky="undo">Let all go</button><button class="ghost" data-sky="leave">Leave</button></div></div><div class="beasts" aria-hidden="true"></div><p class="skymsg" role="status"></p><div class="thr" role="img" aria-label="Thread left"><i></i></div>`;
    const c = $('canvas', d), N = this.N = new Night(n, d.clientWidth > d.clientHeight * 1.05, part); $('h2', d).textContent = N.laws.map(l => LAWS[l][0]).join(' + '); $('.law', d).textContent = N.laws.map(l => LAWS[l][1]).join(' '); this.dust = Array.from({length:150}, () => [Math.random(), Math.random(), Math.random()]); this.sparks = []; this.end = 0; if (part) this.say(part === 1 ? 'Home. There is another one out there.' : 'One more. Then the sun comes up.', 5); this.best0 = null; this.ptr = null; this.mic(); this.size();
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left - this.ox) / this.k, (e.clientY - r.top - this.oy) / this.k]; }; let p0 = null;
    c.onpointerdown = e => { if (N.over) return; c.setPointerCapture(e.pointerId); const [x, y] = at(e); p0 = [x, y]; this.ptr = [x, y]; if (!N.begin(x, y)) p0.push(N.free(x, y)); this.drain(); }; c.onpointermove = e => { const [x, y] = at(e); this.ptr = [x, y]; if (N.stroke) { const o = N.stroke, m = Math.max(1, Math.ceil(Math.hypot(x - o.x, y - o.y) / 14)), ax = o.x, ay = o.y; for (let i = 1; i <= m; i++) N.move(ax + (x - ax) * i / m, ay + (y - ay) * i / m); this.drain(); } }; c.onpointerup = c.onpointercancel = () => { N.end(); this.drain(); };
    let t0 = performance.now(), acc = 0, sec = 0; const id = this.run = {}; const f = t => { if (this.run !== id || !this.on) return; requestAnimationFrame(f); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (!document.hidden) { sec += dt; if (sec >= 1) { sec -= 1; S.gift[this.id].sec++; if (S.gift[this.id].sec % 10 === 0) save(); } if (!N.over) { acc += dt; while (acc > 1 / 60) { N.step(1 / 60); acc -= 1 / 60; } } else { this.end += dt; for (const b of N.beings) b.step(dt); if (this.end > (part < 2 ? 1.7 : 3.4) && !this.shown) { this.shown = true; this.got += N.glints.filter(x => x.got).length; this.made.push(...N.beings.filter(b => !b.free)); part < 2 ? this.night(part + 1) : this.morning(); } } this.drain(); } this.draw(t / 1000, dt); }; this.shown = false; requestAnimationFrame(f);
  },
  size() { const d = $('#skyd'), c = $('canvas', d), w = d.clientWidth, h = d.clientHeight, q = Math.min(2, devicePixelRatio || 1), N = this.N, top = Math.min(110, h * .15), bot = 58; if (!c) return; c.width = w * q; c.height = h * q; this.q = q; this.w = w; this.h = h; this.k = Math.min(w / N.W, (h - top - bot) / N.H); this.ox = (w - N.W * this.k) / 2; this.oy = top + (h - top - bot - N.H * this.k) / 2; },
  mic() { const f = S.me.kinds || []; $('.beasts').innerHTML = Object.entries(KIND).map(([k, v]) => `<span class="${f.includes(k) ? '' : 'un'}" style="--c:${v[2]}"><i>${{ribbon:'<svg viewBox="0 0 40 24"><path d="M4 15Q12 5 20 12T36 9"/></svg>', lantern:'<svg viewBox="0 0 40 24"><path d="M20 3 31 10 27 21H13L9 10Z"/></svg>', bird:'<svg viewBox="0 0 40 24"><path d="M20 20V12L6 4M20 12 34 4"/></svg>', ray:'<svg viewBox="0 0 40 24"><path d="M14 4 25 8 22 18 10 17Z M25 8 37 4"/></svg>'}[k]}</i><b>${f.includes(k) ? v[0] : '?'}</b></span>`).join(''); },
  say(t, s = 4) { const m = $('.skymsg'); if (!m) return; m.textContent = t; clearTimeout(this.mt); this.mt = setTimeout(() => m.textContent = '', s * 1000); },
  drain() {
    const N = this.N, tone = s => [262, 294, 330, 392, 440, 523, 587, 659, 784, 880][Math.max(0, Math.min(9, 9 - s.y / N.H * 10 | 0))];
    for (const [k, v] of N.events.splice(0)) {
      if (k === 'touch') { pip(tone(v), .5, .07); this.puff(v.x, v.y, '#fff', 6); } else if (k === 'short') { if (!this.sh || now() - this.sh > 1500) { this.sh = now(); this.say('No thread left. Tap a creature to let it go.'); pip(130, .2, .06); } }
      else if (k === 'wake') { v.stars.forEach((s, i) => setTimeout(() => this.on && pip(tone(s), .6, .05), 120 + i * 110)); this.puff(v.cx, v.cy, KIND[v.kind][2], 24); const f = S.me.kinds ||= []; if (!f.includes(v.kind)) { f.push(v.kind); save(); this.mic(); this.say(`You found the ${KIND[v.kind][0].toLowerCase()}. ${KIND[v.kind][1]}`, 7); } if (!this.best0 || v.stars.length > this.best0.stars.length || 0) this.best0 = v; }
      else if (k === 'gone') { v.q.forEach(p => this.puff(p.x, p.y, KIND[v.kind][2], 5)); pip(220, .3, .05); } else if (k === 'glint') { [880, 1175].forEach((f, i) => setTimeout(() => pip(f, .5, .06), i * 90)); this.puff(v.x, v.y, '#fff3c4', 20); this.say('A word for the letter.'); }
      else if (k === 'open') { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => pip(f, .7, .06), i * 130)); this.say('The door knows this song. It is open.'); } else if (k === 'back') this.say('It got cold in the dark and went back.');
      else if (k === 'home') pip(1047, .8, .07); else if (k === 'dawn') { [392, 494, 587, 784, 988].forEach((f, i) => setTimeout(() => pip(f, 1.4, .06), i * 170)); $('.skymsg').textContent = ''; }
    }
  },
  puff(x, y, col, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 20 + Math.random() * 90; this.sparks.push({x, y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, l:1, col}); } },
  draw(t, dt) {
    const c = $('canvas', $('#skyd'))?.getContext('2d'), N = this.N; if (!c) return; const {w, h, k, ox, oy, q} = this; c.setTransform(q, 0, 0, q, 0, 0); const e = N.part < 2 ? Math.min(.25, this.end / 7) : Math.min(1, this.end / 3.2), bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, e ? `rgb(${8 + e * 60},${9 + e * 74},${18 + e * 112})` : '#08090f'); bg.addColorStop(1, e ? `rgb(${14 + e * 235},${15 + e * 150},${30 + e * 76})` : '#0e1020'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#cfd3ff'; for (const [x, y, z] of this.dust) { c.globalAlpha = (.12 + .3 * z * (.6 + .4 * Math.sin(t * (1 + z) + x * 40))) * (1 - e); c.fillRect(x * w, y * h, 1 + z, 1 + z); } c.globalAlpha = 1; c.translate(ox, oy); c.scale(k, k);
    if (this.quake) c.translate(0, 0);
    /* light on the sky */
    c.globalCompositeOperation = 'lighter'; const glow = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col + Math.round(a * 255).toString(16).padStart(2, '0')); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
    for (const b of N.beings) { const on = Math.min(1, b.t), col = KIND[b.kind][2]; if (b.loop) glow(b.lx + b.off.x, b.ly + b.off.y, b.rad + b.r * 1.35, col, .26 * on); for (const [i, j] of b.e) { const A = b.q[i], B = b.q[j], m = Math.max(1, Math.hypot(A.x - B.x, A.y - B.y) / 55 | 0); for (let z = 0; z <= m; z++) glow(A.x + (B.x - A.x) * z / m, A.y + (B.y - A.y) * z / m, b.r * 1.35, col, .1 * on); } }
    for (const p of N.start) glow(p.x, p.y, 88, '#8fa4d8', .3); glow(N.door.x, N.door.y, 105, N.locked ? '#8a6d9a' : '#ffd98a', .42 + .08 * Math.sin(t * 2)); c.globalCompositeOperation = 'source-over';
    /* the door: an arch */
    c.save(); c.translate(N.door.x, N.door.y); c.strokeStyle = N.locked ? '#a58cb8' : '#ffe2a0'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, 24); c.lineTo(-17, -6); c.arc(0, -6, 17, Math.PI, 0); c.lineTo(17, 24); c.stroke(); if (!N.locked) { c.fillStyle = 'rgba(255,226,160,.28)'; c.fill(); } if (N.locked) N.tune.forEach((z, i) => { this.shape(c, (i - 1) * 34, -58, 9, z); if (i) { c.strokeStyle = '#8a86a0'; c.lineWidth = 1.5; c.beginPath(); c.moveTo((i - 1) * 34 - 22, -58); c.lineTo((i - 1) * 34 - 12, -58); c.stroke(); } }); c.restore();
    /* stars */
    const see = s => { if (!N.has('blind') || e) return 1; let d = this.ptr ? Math.hypot(s.x - this.ptr[0], s.y - this.ptr[1]) : 1e9; if (N.stroke?.s.includes(s)) return 1; for (const p of [...N.start, N.door]) d = Math.min(d, Math.hypot(s.x - p.x, s.y - p.y) + 20); for (const b of N.beings) d = Math.min(d, b.dist(s.x, s.y) + 30); return Math.max(.04, Math.min(1, 1.9 - d / 110)); };
    for (const s of N.stars) if (!s.by) { c.globalAlpha = see(s) * (1 - e) * (.78 + .22 * Math.sin(t * 2 + s.f)); if (N.tune) this.shape(c, s.x, s.y, 9, s.k); else { c.fillStyle = '#fff'; c.beginPath(); c.arc(s.x, s.y, 5, 0, 7); c.fill(); } if (this.ptr && Math.hypot(s.x - this.ptr[0], s.y - this.ptr[1]) < 34) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(s.x, s.y, 14, 0, 7); c.stroke(); } } c.globalAlpha = 1;
    for (const g of N.glints) if (!g.got) { c.save(); c.translate(g.x, g.y + Math.sin(t * 2 + g.x) * 3); c.rotate(t * .7); c.fillStyle = '#fff3c4'; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 2.4 : 10; c.lineTo(Math.cos(i * .785) * r, Math.sin(i * .785) * r); } c.fill(); c.restore(); }
    for (const b of N.beings) { c.save(); if (e) c.translate(0, -e * e * 420 * (1 + (b.cx % 7) / 10)); b.draw(c, 1 - e * .5); c.restore(); }
    /* the line you are drawing */
    const K = N.stroke; if (K) { c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); for (const [a, b] of K.e) { c.moveTo(K.s[a].x, K.s[a].y); c.lineTo(K.s[b].x, K.s[b].y); } c.stroke(); c.setLineDash([3, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(K.cur.x, K.cur.y); c.lineTo(K.x, K.y); c.stroke(); c.setLineDash([]); if (N.has('mirror')) { c.globalAlpha = .35; c.lineWidth = 3; c.beginPath(); for (const [a, b] of K.e) { const A = N.stars[K.s[a].m], B = N.stars[K.s[b].m]; c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); } c.stroke(); c.globalAlpha = 1; } }
    else if (N.n === 0 && N.t < 26 && !N.beings.length) { const q = [...N.stars].sort((a, b) => Math.hypot(a.x - N.start[0].x, a.y - N.start[0].y) - Math.hypot(b.x - N.start[0].x, b.y - N.start[0].y)), A = q[0], B = q.find(s => s !== A && Math.hypot(s.x - N.door.x, s.y - N.door.y) < Math.hypot(A.x - N.door.x, A.y - N.door.y) - 40) || q[1], z = N.t % 2.6 / 1.8, u = Math.min(1, z); c.globalAlpha = z > 1.2 ? 0 : .8; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u); c.stroke(); c.beginPath(); c.arc(A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u, 15, 0, 7); c.stroke(); c.globalAlpha = 1; }
    /* what takes the light */
    for (const H of N.hush) { for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + t * .1, r = H.r * .62; c.fillStyle = 'rgba(3,3,8,.55)'; c.beginPath(); c.arc(H.x + Math.cos(a) * r * .6, H.y + Math.sin(a) * r * .45, r * (.8 + .1 * Math.sin(t + i)), 0, 7); c.fill(); } c.strokeStyle = 'rgba(150,150,190,.28)'; c.lineWidth = 1.5; c.beginPath(); c.arc(H.x, H.y, H.r * .92, 0, 7); c.stroke(); }
    const wy = N.water(); if (wy < N.H + 60) { c.fillStyle = 'rgba(5,14,30,.82)'; c.beginPath(); c.moveTo(-ox / k, N.H + 400); for (let x = -ox / k; x <= N.W + ox / k + 20; x += 20) c.lineTo(x, wy + Math.sin(x * .018 + t * 1.4) * 6); c.lineTo(N.W + ox / k + 20, N.H + 400); c.fill(); c.strokeStyle = 'rgba(127,180,255,.6)'; c.lineWidth = 2; c.beginPath(); for (let x = -ox / k; x <= N.W + ox / k + 20; x += 20) c.lineTo(x, wy + Math.sin(x * .018 + t * 1.4) * 6); c.stroke(); }
    const M = N.shade(); if (M) { const g = c.createRadialGradient(M.x, M.y, M.r * .5, M.x, M.y, M.r); g.addColorStop(0, 'rgba(2,2,6,.92)'); g.addColorStop(.85, 'rgba(2,2,6,.8)'); g.addColorStop(1, 'rgba(2,2,6,0)'); c.fillStyle = g; c.beginPath(); c.arc(M.x, M.y, M.r, 0, 7); c.fill(); c.strokeStyle = 'rgba(160,160,210,.35)'; c.lineWidth = 1.5; c.beginPath(); c.arc(M.x, M.y, M.r - 10, -1.2, .4); c.stroke(); c.fillStyle = 'rgba(200,200,240,.4)'; c.beginPath(); c.arc(M.x + 105, M.y - 24, 4, 0, 7); c.fill(); }
    if (N.wind) { c.strokeStyle = 'rgba(200,210,255,.16)'; c.lineWidth = 2; for (let i = 0; i < 22; i++) { const x = ((i * 173 + t * 90 * N.wind.x) % N.W + N.W) % N.W, y = ((i * 97 + t * 90 * N.wind.y) % N.H + N.H) % N.H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - N.wind.x * 34, y - N.wind.y * 34); c.stroke(); } }
    /* the wisps */
    for (const v of N.wisps) if (!v.in) { v.tr.forEach(([x, y], i) => { c.globalAlpha = i / v.tr.length * .35; c.fillStyle = '#fff7da'; c.beginPath(); c.arc(x, y, 2 + i / 6, 0, 7); c.fill(); }); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter'; glow(v.x, v.y, 44 + Math.sin(t * 6) * 4, '#fff3c4', .75); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(v.x, v.y, 8, 0, 7); c.fill(); c.fillStyle = '#38301a'; const a = Math.atan2(v.vy, v.vx), m = Math.hypot(v.vx, v.vy) > 12 ? 2 : 0; for (const u of [-2.8, 2.8]) { c.beginPath(); c.arc(v.x + u + Math.cos(a) * m, v.y - .5 + Math.sin(a) * m, 1.25, 0, 7); c.fill(); } }
    this.sparks = this.sparks.filter(s => (s.l -= dt * 1.5) > 0); for (const s of this.sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= .97; s.vy *= .97; c.globalAlpha = s.l; c.fillStyle = s.col; c.fillRect(s.x - 1.5, s.y - 1.5, 3, 3); } c.globalAlpha = 1;
    const b = $('.thr i'); if (b) b.style.width = Math.max(0, N.thread / (N.max + N.extra) * 100) + '%'; const T = $('#skyT'); if (T) { const g = S.gift[this.id], l = Math.max(0, PASS.sec - g.sec); T.textContent = `${Timer.fmt(l)}  ${PASS.nights - g.nights} ${PASS.nights - g.nights === 1 ? 'night' : 'nights'}`; }
  },
  shape(c, x, y, r, k) { const [n, col] = NOTE[k]; c.fillStyle = col; c.beginPath(); if (n === 2) c.arc(x, y, r * .72, 0, 7); else if (n === 5) for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r * 1.15, a = i * .628 - 1.571; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } else for (let i = 0; i < n; i++) { const a = i / n * 6.283 - 1.571; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); },
  /* the night is over: what you made, and the letter */
  morning() {
    const N = this.N, g = S.gift[this.id], n = S.me.night || 0; g.nights++; S.me.night = n + 1; const got = this.got, made = this.made.sort((a, b) => b.stars.length - a.stars.length)[0] || this.best0, name = made && skyName(made.stars.map(s => s.i).join() + n);
    if (made) { const m = Math.max(...made.p.map(p => Math.hypot(p.x - made.cx, p.y - made.cy))) || 1; S.sky['n' + (n + 1)] = {t:now(), name, p:made.p.map(p => [Math.round((p.x - made.cx) / m * 100), Math.round((p.y - made.cy) / m * 100)]), e:made.e, s:made.stars.length}; } save();
    let w = 0; const l = LETTERS[n % LETTERS.length].replace(/\[(.+?)\]/g, (_, x) => w++ < got ? `<b>${esc(x)}</b>` : `<i>${'·'.repeat(Math.min(9, x.length))}</i>`), out = spent(g), d = $('#skyd');
    d.insertAdjacentHTML('beforeend', `<div class="morn"><p class="mono">Night ${n + 1} is over</p><h2>${made ? `${name} stays` : 'Morning'}</h2>${made ? `<p>A ${KIND[made.kind][0].toLowerCase()} of ${made.stars.length} stars. It lives in your sky now.</p>` : ''}<blockquote>${l}<footer>The Night</footer></blockquote>${got < 3 && w > got ? `<p class="small">You found ${got} of the glints. Each one fills in a word.</p>` : ''}<p>${out ? 'The sky closes now. Seven days of study, or five hours in a week, and it opens again.' : `${PASS.nights - g.nights} ${PASS.nights - g.nights === 1 ? 'night is' : 'nights are'} left.`}</p><div class="row mid">${out ? '' : '<button data-sky="next">Next night</button>'}<button class="ghost" data-sky="leave">${out ? 'Back to my page' : 'Save the rest for later'}</button></div></div>`); $('.morn button', d).focus();
  },
  close() { this.on = false; this.run = null; save(); const d = $('#skyd'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (d.open) d.close(); d.innerHTML = ''; Here.touch(true); if (route === 'me') mePage(); },
  /* all the creatures so far, swimming about */
  gallery() {
    const d = $('#skyd'), l = Object.values(S.sky).sort((a, b) => a.t - b.t); if (!l.length) return; if (!d.open) d.showModal(); this.on = true; d.innerHTML = '<canvas></canvas><div class="skytop"><div><p class="mono">Your sky</p><h2></h2><p class="law">Point at a creature to read its name.</p></div><div class="skyr"><button class="ghost" data-sky="leave">Close</button></div></div>'; const c = $('canvas', d), w = d.clientWidth, h = d.clientHeight, q = Math.min(2, devicePixelRatio || 1); c.width = w * q; c.height = h * q; const x = c.getContext('2d'), H2 = $('h2', d); H2.textContent = `${l.length} ${l.length === 1 ? 'creature' : 'creatures'}`;
    const cols = Math.ceil(Math.sqrt(l.length * w / h)), rows = Math.ceil(l.length / cols), R = Math.min(w / cols, (h - 130) / rows) * .3, B = l.map((o, i) => { const X = (i % cols + .5) * w / cols, Y = 110 + ((i / cols | 0) + .5) * (h - 130) / rows, b = new Being(o.p.map(p => ({x:X + p[0] / 100 * R, y:Y + p[1] / 100 * R})), o.e); b.amp = Math.min(b.amp || 0, R * .4); b.o = o; b.t = i; return b; }), dust = Array.from({length:160}, () => [Math.random() * w, Math.random() * h, Math.random()]), id = this.run = {}; let t0 = performance.now();
    c.onpointermove = c.onpointerdown = e => { const b = B.find(b => b.dist(e.offsetX, e.offsetY) < 34); if (b) H2.textContent = `${b.o.name}, a ${KIND[b.kind][0].toLowerCase()} of ${b.o.s} stars, ${new Date(b.o.t).toLocaleDateString('en', {day:'numeric', month:'long'})}`; };
    const f = t => { if (this.run !== id || !this.on) return; requestAnimationFrame(f); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; x.setTransform(q, 0, 0, q, 0, 0); x.fillStyle = '#090a12'; x.fillRect(0, 0, w, h); x.fillStyle = '#cfd3ff'; for (const [a, b, z] of dust) { x.globalAlpha = .1 + z * .3; x.fillRect(a, b, 1 + z, 1 + z); } x.globalAlpha = 1; for (const b of B) { b.step(dt); b.draw(x); } }; requestAnimationFrame(f);
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-sky]'); if (!b) return; const k = b.dataset.sky, N = Sky.N; if (k === 'leave') Sky.close(); else if (k === 'next') Sky.night(); else if (k === 'undo' && N) { N.beings = []; N.stars.forEach(s => s.by = null); } });
addEventListener('resize', () => Sky.on && Sky.N && $('.skymsg') && Sky.size());
$('#skyd').addEventListener('close', () => { if (Sky.on) { Sky.on = false; Sky.run = null; save(); $('#skyd').innerHTML = ''; Here.touch(true); if (route === 'me') mePage(); } });
