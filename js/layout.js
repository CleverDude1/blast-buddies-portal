// Shared layout: builds the sidebar + top bar on every page, so edits happen in ONE place.
const CONFIG = {
  siteName: 'Blast Buddies Tracker',
  currentSeason: 3,                                // change this number each season
  discordInvite: 'https://discord.gg/7QWQKTzUDH', // put your invite link here
  gameUrl: 'https://poki.com/en/g/blast-buddies', // the logo links here
  groupHome: true,                                 // true = the Home page buttons are grouped under the same headings as the sidebar; false = one flat list
  languages: [['en','English'],['es','Español'],['fr','Français'],['de','Deutsch'],['pt','Português']]
};
// Daily, weekly, ranked seasons, clans and clan history all live on ONE page (daily-rankings.html), so the
// pages share a single API request. Its id stays 'daily' (the page's data-page) so the icon and highlight keep working.
// An entry with id '#' is not a page: it is a section heading in the sidebar (everything below it belongs to that section).
// To add a page: add a line under the right heading. The id must match the page's data-page and the icon file images/icons/<id>.png.
// New icons needed for the newest pages: images/icons/modes.png, perks.png, ranked.png, battlepass.png, skincatalog.png and hitboxes.png (until they exist the placeholder is shown).
const NAV = [
  ['home','Home','index.html'],

  ['#','Leaderboards'],
  ['daily','Rankings','daily-rankings.html'],
  ['league','Clan League','league.html'],
  ['podium','Podium','podium.html'],

  ['#','Players & Clans'],
  ['compare','Compare','compare.html'],
  ['player-updates','Player Updates','player-updates.html'],
  ['clan-updates','Clan Updates','clan-updates.html'],
  ['player-database','Player Database','players.html'],

  ['#','Game Guide'],
  ['weapons','Weapons','weapons.html'],
  ['abilities','Abilities','abilities.html'],
  ['perks','Perks','perks.html'],
  ['vehicles','Vehicles','Vehicles.html'],
  ['maps','Maps','maps.html'],
  ['modes','Game Modes','modes.html'],
  ['ranked','Ranked','ranked.html'],
  ['hitboxes','Hitboxes','hitboxes.html'],
  ['battlepass','Battle Pass','battle-pass.html'],
  ['skincatalog','Skin Catalog','skin-catalog.html'],

  ['#','Tools'],
  ['xp','XP Calculator','xp.html'],
  ['skin','Skin Lab','skin-lab.html'],
  ['extensions','Extensions','extension.html'],

  ['#','Community'],
  ['vote','Community Vote','vote.html'],
  ['updates','Updates','updates.html'],
  ['proposed','Proposed Updates','proposed-updates.html'],

  ['#','Analytics'],
  ['statistics','Statistics','statistics.html'],
  ['activity','Player Activity','player-activity.html'],
  ['performance','Player Performance','performance.html'],
  ['clan-performance','Clan Performance','clan-performance.html']
];
const page = document.body.dataset.page;
const icon = id => `<img src="images/icons/${id}.png" alt="" onerror="this.onerror=null;this.src='images/placeholder.png'">`;
const flag = c => `images/flags/${c}.png`;

document.body.insertAdjacentHTML('afterbegin', `
<aside class="sidebar">
  <a class="brand" href="${CONFIG.gameUrl}" target="_blank" rel="noopener">
    <img src="images/logo.png" alt="${CONFIG.siteName}" onerror="this.onerror=null;this.src='images/placeholder.png'">
  </a>
  <div class="side-scroll">
    <nav class="nav">
      ${NAV.map(([id,label,href]) => id === '#' ? `<div class="nav-label">${label}</div>` : `<a href="${href}" class="${id===page?'active':''}">${icon(id)}${label}</a>`).join('')}
    </nav>
    <section class="hr" id="hr"><h4><span id="hrTitle">PAST HOUR</span> <small id="hrAt"></small></h4><div id="hrBody"><p class="hr-note">Loading...</p></div></section>
  </div>
</aside>
<div class="main">
  <header class="topbar">
    <button class="toggle" id="toggle" aria-label="Toggle menu">✕</button>
    <div class="spacer"></div>
    <div class="api-status" id="apiStatus"></div>
    <a class="pill" href="${CONFIG.discordInvite}" target="_blank" rel="noopener">${icon('discord')}Discord</a>
    <a class="pill hide-sm" href="about.html">${icon('about')}About</a>
    <a class="pill hide-sm" href="api.html">${icon('api')}API</a>
    <div class="lang" id="lang">
      <button class="pill" id="langBtn" aria-haspopup="true"><img id="langFlag" src="${flag('en')}" alt="Language">▾</button>
      <div class="lang-menu">
        ${CONFIG.languages.map(([c,n]) => `<button data-lang="${c}"><img src="${flag(c)}" alt="">${n}</button>`).join('')}
      </div>
    </div>
  </header>
  <main class="content" id="content"></main>
</div>`);

document.getElementById('content').append(document.getElementById('page-content').content);

const toggle = document.getElementById('toggle');
toggle.onclick = () => {
  document.body.classList.toggle('collapsed');
  toggle.textContent = document.body.classList.contains('collapsed') ? '☰' : '✕';
};
if (innerWidth <= 800) { document.body.classList.add('collapsed'); toggle.textContent = '☰'; }

const lang = document.getElementById('lang');
document.getElementById('langBtn').onclick = e => { e.stopPropagation(); lang.classList.toggle('open'); };
document.addEventListener('click', () => lang.classList.remove('open'));
const setFlag = c => document.getElementById('langFlag').src = flag(c);
lang.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
  setFlag(b.dataset.lang);
  try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {} // hook up real translations later
});
try { const s = localStorage.getItem('lang'); if (s) setFlag(s); } catch (e) {}

// Home page grid reuses the same buttons as the sidebar. With CONFIG.groupHome the section headings are kept
// (each heading spans the full row); otherwise it is one flat list like before.
const grid = document.getElementById('explore');
if (grid) grid.innerHTML = NAV.filter(n => n[0] !== 'home')
  .map(([id,label,href]) => id === '#'
    ? (CONFIG.groupHome ? `<div class="nav-label explore-label" style="grid-column:1/-1;flex-basis:100%;width:100%;margin-top:10px">${label}</div>` : '')
    : `<a class="card-link" href="${href}">${icon(id)}${label}<i>›</i></a>`).join('');

// ---- "Past hour" panel under the menu (inside a function so its names cannot clash with page scripts) ----
(() => {
  const BOARD_LABEL = { day: 'Daily', week: 'Weekly', ranked: 'Ranked', clan: 'Clans' };
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const short = n => { const a = Math.abs(n); return a >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : a >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : String(Math.round(n)); };
  const signed = n => (n > 0 ? '+' : n < 0 ? '-' : '') + short(Math.abs(n));
  const mv = x => x.status === 'left' ? '<span class="mv down">LEFT</span>' : x.status === 'passed' ? '<span class="mv new">BRIEF</span>' : x.isNew ? '<span class="mv new">NEW</span>' : x.move > 0 ? `<span class="mv up">▲${x.move}</span>` : x.move < 0 ? `<span class="mv down">▼${-x.move}</span>` : '';
  const getSpan = () => { try { return localStorage.getItem('hrSpan') === 'day' ? 'day' : 'hour'; } catch (x) { return 'hour'; } };
  const cache = {};                       // summary per span: { hour: {...}, day: {...} }
  let span = getSpan(), cur = 'day';
  const body = document.getElementById('hrBody');
  function draw() {
    const data = cache[span];
    document.getElementById('hrTitle').textContent = span === 'day' ? 'LAST DAY' : 'PAST HOUR';
    document.getElementById('hrAt').textContent = '';
    const spanTabs = `<div class="hr-tabs"><button data-span="hour" class="${span === 'hour' ? 'on' : ''}">Last hour</button><button data-span="day" class="${span === 'day' ? 'on' : ''}" title="Since 00:00 UTC">Last day</button></div>`;
    if (data === undefined) { body.innerHTML = spanTabs + '<p class="hr-note">Loading...</p>'; return; }
    if (data === null) { body.innerHTML = spanTabs + '<p class="hr-note">No hourly data yet.</p>'; return; }
    const tabs = spanTabs + `<div class="hr-tabs">${Object.entries(BOARD_LABEL).map(([k, l]) => `<button data-hr="${k}" class="${k === cur ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const b = data.boards[cur];
    if (!b || !b.ok) { body.innerHTML = tabs + `<p class="hr-note">${span === 'day' ? 'No snapshot since 00:00 UTC yet.' : 'No hourly data for this board yet.'}</p>`; return; }
    if (b.reset) { body.innerHTML = tabs + '<p class="hr-note">This board just reset, so there are no changes to show yet.</p>'; return; }
    const gainers = b.all.filter(x => x.gain > 0).sort((p, q) => q.gain - p.gain).slice(0, 5);
    const movers = b.all.filter(x => x.move !== 0).sort((p, q) => Math.abs(q.move) - Math.abs(p.move)).slice(0, 4);
    document.getElementById('hrAt').textContent = span === 'day' ? `since ${new Date(b.at).toISOString().slice(11, 16)} UTC` : (b.elapsedMin ? `last ${b.elapsedMin >= 50 && b.elapsedMin <= 70 ? '1h' : b.elapsedMin + 'm'}` : '');
    body.innerHTML = tabs
      + `<div class="hr-big"><div><b>${signed(b.totalGain)}</b><span>Total ${e(b.unit)}</span></div><div><b>${b.moved}</b><span>Position changes</span></div></div>`
      + `<div class="hr-sub">Top gains</div><div class="hr-list">${gainers.map(x => `<div><span>${e(x.name)}</span><span class="dlt up" style="margin:0">+${short(x.gain)}</span></div>`).join('') || '<span class="hr-note">Nobody gained.</span>'}</div>`
      + `<div class="hr-sub">Position changes</div><div class="hr-list">${movers.map(x => `<div><span>${e(x.name)}</span>${mv(x)}</div>`).join('') || '<span class="hr-note">No one moved.</span>'}</div>`
      + `<a href="past-hour.html?board=${cur}">Full report &rarr;</a>`;
  }
  async function load() {
    const sp = span;
    if (cache[sp] !== undefined && cache[sp] !== null) { draw(); return; }
    cache[sp] = undefined; draw();
    try { const r = await fetch(`/api/hourly?mode=summary&span=${sp}`); if (!r.ok) throw new Error(); cache[sp] = await r.json(); }
    catch (x) { cache[sp] = null; }
    if (sp === span) draw();
  }
  body.addEventListener('click', ev => {
    const sb = ev.target.closest('[data-span]');
    if (sb) { try { localStorage.setItem('hrSpan', sb.dataset.span); } catch (x) {} window.dispatchEvent(new Event('hr-span')); return; }   // pages listen to this too
    const t = ev.target.closest('[data-hr]'); if (t) { cur = t.dataset.hr; draw(); }
  });
  window.addEventListener('hr-span', () => { span = getSpan(); load(); });
  load();
})();
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="css/ambient.css">');
document.body.append(Object.assign(document.createElement('script'), { src: 'js/ambient.js' }));
// API status buttons in the top bar (New API / Old API)
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="css/status.css">');
document.body.append(Object.assign(document.createElement('script'), { src: 'js/status.js' }));
document.body.append(Object.assign(document.createElement('script'), { src: 'js/bots.js' }));
