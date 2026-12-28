# Seagulls Can't Fly: games site

Static studio site, served by GitHub Pages from the root of `main`. No build step. Each game is served from its own repository.

## Add a released game

1. Save a 1520 x 1060 screenshot as `images/GAME.png` (the "Play another game" box uses it).
2. Crop it to the board, with no menus, in an 8:5 shape, and save it as `images/cards/GAME.jpg` at 760 x 475. The home page uses this one.
3. Add the game at the top of `<ul class="grid">` in `index.html`. The grid lists every game, including the featured one:

```html
<li class="game" data-kind="words">
  <a href="https://sebharmsworth.github.io/GAME-REPO/">
    <img src="images/cards/GAME.jpg" width="760" height="475" alt="" loading="lazy">
    <h3>Game name</h3>
    <p>One-line hook.</p>
    <span class="play">Play<span class="sr"> Game name</span></span>
  </a>
</li>
```

4. To feature it, change the link, picture, name and hook in `<a class="featured">`.

`data-kind` picks the filter button that shows the game: `words` (Words and numbers), `maps` (Sea and hills), `blocks` (Boards and blocks) or `draw` (Drawing).

If you change `style.css`, raise the number in `style.css?v=2` in `index.html`, so nobody sees the old styles.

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
- The VR tab also shows small pictures: save the top 8:5 of the screenshot as `images/cards/GAME-vr.jpg` at 760 x 475. Never put the full PNG on a page: nine of them made the VR tab take 30 seconds on a slow phone.
- Set `"live": true` in `vr-games.json` once a VR game's repo is live.
- Before every push, run `python3 check-site.py`. It fails if a VR game reaches the homepage or `games.json`, if a page links a game missing from its list, if the VR tab shows a game that isn't live, if the homepage links the VR tab before it has a live game, or if a picture is missing.

The VR tab went live on 2026-12-23 with its first game, Safe Water VR. VR pictures are 1520 x 1060 like the others, taken from the game's view from the helm.
