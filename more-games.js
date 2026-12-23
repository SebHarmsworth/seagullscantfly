/* Seagulls Can't Fly: "Play another game" box for every game, from one list (games.json).
   Each game loads this file once: <script src="https://sebharmsworth.github.io/seagullscantfly/more-games.js" defer></script>
   It also loads the visitor counter when COUNTER is set. */
(function () {
  var BASE = 'https://sebharmsworth.github.io/seagullscantfly/';
  var COUNTER = ''; // GoatCounter code, e.g. 'seagullscantfly'. Empty means no counting.
  if (COUNTER && !document.querySelector('script[data-goatcounter]')) {
    var c = document.createElement('script');
    c.async = true; c.src = 'https://gc.zgo.at/count.js';
    c.setAttribute('data-goatcounter', 'https://' + COUNTER + '.goatcounter.com/count');
    document.head.appendChild(c);
  }
  if (document.getElementById('scf-more')) return;
  var here = location.pathname.split('/')[1] || '';
  fetch(BASE + 'games.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var others = d.games.filter(function (g) { return g.slug !== here && g.platform !== 'vr'; });
    if (!others.length) return;
    var g = others[Math.floor(Math.random() * others.length)];
    var css = document.createElement('style');
    css.textContent = '#scf-more{box-sizing:border-box;max-width:560px;margin:28px auto;padding:20px 22px;background:#f7f7f7;color:#143951;border-radius:16px;border:2px solid #14395122;font:600 16px/1.45 Nunito,Arial,sans-serif;text-align:left}' +
      '#scf-more *{box-sizing:border-box}#scf-more h2{margin:0 0 12px;font:700 19px/1.2 "Libre Baskerville",Georgia,serif;color:#143951}' +
      '#scf-more .scf-card{display:grid;grid-template-columns:140px 1fr;gap:14px;align-items:center;color:#143951;text-decoration:none}' +
      '#scf-more img{width:100%;aspect-ratio:8/5;object-fit:cover;object-position:0 0;border-radius:8px;display:block}' +
      '#scf-more b{font:700 18px/1.2 "Libre Baskerville",Georgia,serif;display:block;margin-bottom:4px}#scf-more .scf-card:hover b{text-decoration:underline}' +
      '#scf-more .scf-all{display:inline-block;margin-top:14px;color:#143951;text-decoration:underline}' +
      '#scf-more a:focus-visible{outline:3px solid #f0b04a;outline-offset:3px;border-radius:6px}' +
      '@media(max-width:420px){#scf-more{margin:20px 12px}#scf-more .scf-card{grid-template-columns:104px 1fr}}';
    var box = document.createElement('aside');
    box.id = 'scf-more'; box.setAttribute('aria-label', 'Play another game');
    box.innerHTML = '<h2>Play another game</h2><a class="scf-card" href=""><img alt="" loading="lazy"><span><b></b><span class="scf-hook"></span></span></a><a class="scf-all" href="' + BASE + '#games">See all our games</a>';
    var a = box.querySelector('.scf-card');
    a.href = 'https://sebharmsworth.github.io/' + g.slug + '/';
    box.querySelector('img').src = BASE + g.image;
    box.querySelector('b').textContent = g.name;
    box.querySelector('.scf-hook').textContent = g.hook;
    document.head.appendChild(css);
    var foot = document.querySelector('.scf-foot') || document.querySelector('body > footer') || document.querySelector('footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(box, foot); else document.body.appendChild(box);
  }).catch(function () {});
})();
