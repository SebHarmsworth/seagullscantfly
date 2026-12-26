// The three daily puzzles share one row of tabs. A tick shows the ones already solved today.
(() => {
  const KEYS = { ladder: 'pocket-ladder-daily-v1', search: 'vowel-cove-daily-v1', sudoku: 'ebb-and-nine-daily-v1' };
  const links = [...document.querySelectorAll('.daily-tabs a')];
  const show = () => {
    const d = new Date(), day = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 21)) / 864e5);
    for (const a of links) {
      let done = false;
      try { done = !!JSON.parse(localStorage.getItem(KEYS[a.dataset.tab])).done[day]; } catch {}
      a.classList.toggle('done', done);
      a.querySelector('i').textContent = done ? ', solved today' : '';
    }
  };
  show();
  for (const e of ['pointerup', 'keyup', 'click']) document.addEventListener(e, () => setTimeout(show, 60));
  document.addEventListener('visibilitychange', show);
  addEventListener('pageshow', show);
  setInterval(show, 3e4);
})();
