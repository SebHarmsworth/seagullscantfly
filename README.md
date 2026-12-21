# Seagulls Can't Fly: games site

Static studio site, served by GitHub Pages from the root of `main`. No build step. Each game is served from its own repository.

To list a released game, put a screenshot in `images/` and add this inside the games section of `index.html`:

```html
<article class="game">
  <a class="shot" href="https://sebharmsworth.github.io/GAME-REPO/" tabindex="-1" aria-hidden="true"><img src="images/GAME.png" width="1520" height="1040" alt=""></a>
  <div>
    <h3>Game name</h3>
    <p class="tag">One-line hook.</p>
    <p>What you do in it.</p>
    <a class="play" href="https://sebharmsworth.github.io/GAME-REPO/">Play Game name</a>
  </div>
</article>
```

For an unreleased game, use `<article class="game soon">`, with the text directly inside it and `<p class="status">Coming soon</p>` at the end.
