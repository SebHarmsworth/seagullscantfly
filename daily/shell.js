// What the daily word search and the daily sudoku share: the date, streaks, the week, the clock and sharing a result.
// The puzzles come from the game's own daily.js. Everything is worked out from the player's date, so there is no daily build.
const $ = i => document.getElementById(i);
const mk = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
function DailyShell(cfg) {
  const root = $('daily'), PREVIEW = root.dataset.preview === '1';
  const NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  // Days are whole numbers counted from Monday 21 December 2026, using the calendar date where the player is.
  const MON0 = Date.UTC(2026, 11, 21) / 864e5, dayOf = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) - MON0;
  const [fy, fm, fd] = root.dataset.first.split('-').map(Number), FIRST = dayOf(new Date(fy, fm - 1, fd)), now = () => Math.max(FIRST, dayOf(new Date()));
  const dateOf = d => new Date((d + MON0) * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's'), clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  // done: {day: [seconds, hints, late, ...game]}, best: longest streak, h: this week's boards
  let S = { done: {}, best: 0, h: {} };
  try { const x = JSON.parse(localStorage.getItem(cfg.key) || 'null'); if (x && x.done && x.h) S = Object.assign(S, x); } catch {}
  const save = () => { try { localStorage.setItem(cfg.key, JSON.stringify(S)); } catch {} };
  let today = now(), day = today;
  for (const k in S.h) if (+k < today - 7) delete S.h[k];
  const onTime = d => S.done[d] && !S.done[d][2];
  const streak = () => { let d = onTime(today) ? today : today - 1, n = 0; while (onTime(d)) { n++; d--; } return n; };
  const api = {
    get day() { return day; }, save,
    get h() { return S.h[day] || (S.h[day] = { s: null, t: 0, hints: 0 }); },
    get done() { return S.done[day]; },
    begin() { if (api.h.s === null) api.h.s = now(); },
    // a puzzle started on its own day keeps the streak even if it is finished after midnight
    finish(...extra) { const h = api.h; if (!S.done[day]) { S.done[day] = [h.t, h.hints, h.s === day ? 0 : 1, ...extra]; S.best = Math.max(S.best, streak()); } save(); },
    draw, plural, clock
  };
  function tick() {
    const t = new Date(), m = Math.ceil((new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1) - t) / 6e4), h = Math.floor(m / 60);
    $('next').textContent = `Next one in ${h ? plural(h, 'hour') + (m % 60 ? ' ' : '') : ''}${m % 60 || !h ? plural(m % 60, 'minute') : ''}.`;
  }
  function draw() {
    const D = S.done[day];
    $('title').textContent = day === today ? cfg.title : `${NAMES[day % 7]}’s ${cfg.what}`;
    $('date').textContent = `${NAMES[day % 7]} ${dateOf(day)}, number ${day - FIRST + 1}`;
    $('share').hidden = $('next').hidden = !D; if (!D) $('text').hidden = true; tick();
    const mon = today - today % 7;
    $('week').replaceChildren(...[6, 5, 4, 3, 2, 1, 0].map(i => {
      const a = mon + i, x = S.done[a], open = a >= FIRST && (a <= today || PREVIEW), li = mk('li', a <= today ? 'wet' : ''), b = mk('button', a === day ? 'cur' : '', li);
      b.append(NAMES[i]); mk('span', '', b).textContent = x ? (x[1] ? '✓ ' : '★ ') + clock(x[0]) : a === today ? 'today' : open ? 'open' : a < FIRST ? '' : 'locked';
      b.disabled = !open; if (a === day) b.setAttribute('aria-current', 'true');
      if (x) b.setAttribute('aria-label', `${NAMES[i]}, solved in ${clock(x[0])}${x[1] ? '' : ' without hints'}`);
      b.onclick = () => go(a); return li;
    }));
    const all = Object.keys(S.done), k = streak();
    $('stats').textContent = all.length ? `${k ? `Streak: ${plural(k, 'day')}. ` : 'No streak right now. '}Best: ${plural(S.best, 'day')}. Solved ${all.length}, ${all.filter(a => !S.done[a][1]).length} without hints.` : 'Solve today’s to start a streak.';
  }
  function go(d) { day = d; $('text').hidden = true; cfg.load(api); draw(); if (innerWidth <= 800) $('title').scrollIntoView({ block: 'start' }); }
  // A page left open overnight moves on by itself, unless there is a puzzle half done.
  function roll() {
    const t = now(); if (t === today) { tick(); return; }
    const was = today; today = t;
    if (day === was && (S.done[day] || api.h.s === null)) go(today); else { draw(); cfg.note('A new one is out. It’s waiting for you under This week.'); }
  }
  setInterval(roll, 2e4); addEventListener('pageshow', roll);
  // The clock runs from the first move, and only while the page is on screen.
  setInterval(() => { if (document.hidden || S.done[day] || api.h.s === null) return; api.h.t++; if (api.h.t % 10 === 0) save(); }, 1e3);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else roll(); });
  $('share').onclick = async () => {
    const D = S.done[day], k = streak(), b = $('share');
    const t = [`${cfg.name} Daily ${day - FIRST + 1}, ${NAMES[day % 7]}`, ...cfg.result(D), ...(day === today && k > 1 ? [`Streak: ${k} days`] : []), cfg.url].join('\n');
    if (navigator.share && matchMedia('(pointer:coarse)').matches) try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(t); b.textContent = 'Copied. Paste it to a friend.'; setTimeout(() => b.textContent = 'Share my result', 2500); }
    catch { const a = $('text'); a.hidden = false; a.value = t; a.focus(); a.select(); }
  };
  $('wait').hidden = true; $('play').hidden = false; go2();
  function go2() { cfg.load(api); draw(); }
}
