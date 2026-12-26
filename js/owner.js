/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Who made this. Change the name here, and it changes everywhere: at the foot of each page, on the certificate, in the game and in the console. */
'use strict';
window.OWNER = {name:'Abhirami Kathirvel', initials:'AK', year:2026, link:''};
/* The game opens after seven days of study. Write true here, and it is open at once, for a test. */
window.TRY_GAME = false;
document.addEventListener('DOMContentLoaded', () => {
  const O = window.OWNER, f = document.getElementById('own'), who = O.link ? `<a href="${O.link}">${O.name}</a>` : O.name;
  if (f) f.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><circle cx="19" cy="9" r="2"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="5" cy="9" r="2"/></svg><p>Study desk, made by <b>${who}</b>. © ${O.year}, all rights reserved.</p><details><summary>What may I do with it?</summary><p>Learn with it, show it to others with the name on it, and quote short parts with the name and a link. Please do not publish copies or changed versions, and do not take the name off. For anything else, ask ${O.name}. Python, R, the fonts and the voices are made by others and keep their own licences.</p></details>`;
  console.log(`%cStudy desk%c  © ${O.year} ${O.name}. All rights reserved.`, 'font:700 18px sans-serif;color:#f3cf63', 'font:14px sans-serif');
});
