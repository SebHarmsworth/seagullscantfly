# Seagulls Can't Fly: games site

Static studio site, served by GitHub Pages from the root of `main`. No build step. Each game is served from its own repository.

## Add a released game

1. Save a 1520 x 1060 screenshot as `images/GAME.png`. The page shows the top part of it, so keep the board near the top.
2. Make it the featured game: change the link, picture, name and hook in `<a class="featured">` in `index.html`.
3. Move the game that was featured into the grid, at the top of `<ul class="grid">`:

```html
<li class="game" data-tags="gentle logic">
  <a href="https://sebharmsworth.github.io/GAME-REPO/">
    <img src="images/GAME.png" width="1520" height="1060" alt="" loading="lazy">
    <h3>Game name</h3>
    <p>One-line hook.</p>
    <span class="play">Play<span class="sr"> Game name</span></span>
  </a>
</li>
```

`data-tags` takes any of `gentle`, `tricky` and `logic`. The filter buttons that use them are added once there are about eight games; then the grid lists every game, including the featured one, under "All games".

Only list games that are live.

## Play another game box

Every game loads `more-games.js` from this site, which shows a "Play another game" box with a random other game from `games.json`. When you add a game here, add it to `games.json` too (slug, name, hook, image), and every game will start suggesting it. New games need this line before `</head>`:

```html
<script src="https://sebharmsworth.github.io/seagullscantfly/more-games.js" defer></script>
```

`COUNTER` at the top of `more-games.js` turns on the GoatCounter visitor count for every game at once.

## The Daily tab

Three puzzles a day: `daily/index.html` (word ladder), `daily/search/` (word search) and `daily/sudoku/`. They need no daily update: each page picks its puzzle from the date.

- The puzzles and boards are `daily.js` and `daily.css` in the pocket-ladder, vowel-cove and ebb-and-nine repos.
- `daily/shell.js` and `shell.css` hold what the word search and sudoku share: dates, streaks, the week, the clock and sharing. `daily/tabs.js` puts the ticks on the tabs.
- `data-first` in each page is the day number 1 came out, so don't change it.

## Browser games and VR games

Seb's plan (2026-12-23): browser games stay on the homepage, and the homepage hero is always a browser game. VR games have their own tab, `vr/index.html` (the "VR games" link in the nav). Every game, VR included, has its own repo.

- Browser games: `index.html` (featured card and grid) and `games.json`.
- VR games: `vr/index.html` and `vr-games.json` only, each with `"platform": "vr"`. They never go in `games.json`, so the "Play another game" box never suggests them (`more-games.js` also skips anything marked `"platform": "vr"`).
- Set `"live": true` in `vr-games.json` once a VR game's repo is live.
- Before every push, run `python3 check-site.py`. It fails if a VR game reaches the homepage or `games.json`, if a page links a game missing from its list, if the VR tab shows a game that isn't live, if the homepage links the VR tab before it has a live game, or if a picture is missing.

The VR tab went live on 2026-12-23 with its first game, Safe Water VR. VR pictures are 1520 x 1060 like the others, taken from the game's view from the helm.
