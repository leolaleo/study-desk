/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The picture on the Study page: rings, one per subject. Each dot is a lesson, in order, and lights up when you understand it. */
'use strict';
function rings() {
  const C = 330, R0 = TRACKS.length > 10 ? 66 : 88, GAP = (312 - R0) / (TRACKS.length - 1), out = [];
  TRACKS.forEach((t, k) => {
    const r = R0 + (TRACKS.length - 1 - k) * GAP, ls = TR[t.id].lessons, n = ls.length, d = Math.min(7, GAP * .33, 2.7 + r * .0135, r * Math.PI * 1.5 / n * .36), at = i => { const a = -Math.PI / 2 + (i + .7) / (n + .2) * Math.PI * 1.5; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    out.push(`<path class="orbit" d="M${C} ${C - r}A${r} ${r} 0 1 1 ${C - r} ${C}"/><a href="#study-${t.id}" tabindex="-1"><text x="${C - 10}" y="${C - r + 5}" text-anchor="end">${esc(t.name)}</text></a>`);
    ls.forEach((l, i) => { const [x, y] = at(i), s = status(l.id); out.push(`<a href="#lesson-${l.id}" tabindex="-1" class="${s}" data-n="${esc(l.title)}"><circle class="hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(d + 1, r * Math.PI * .75 / n).toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${d.toFixed(1)}"/></a>`); });
  });
  return `<svg viewBox="0 0 660 660" aria-hidden="true">${out.join('')}</svg><p class="ringname mono" aria-hidden="true">Point at a dot to see the lesson</p>`;
}
