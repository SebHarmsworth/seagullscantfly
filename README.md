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
