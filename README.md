# Ski Days

A one-button ski day tracker for a phone. Press "We skied today!" on each ski day. Two skiers move down the hill, a surprise sticker appears, and the count shows how many more days pay off the season passes. After that, it counts free days.

## How it works

- Everything is in `index.html`: no build step and nothing to install.
- Each day counts once.
- Hold a sticker for about a second to take that day back.
- Stickers don't repeat until all 14 have been used.

## Change the numbers

Edit this line near the top of the script:

```js
const PASSES=725, PER_DAY=48+34, GOAL=Math.ceil(PASSES/PER_DAY);
```

`PASSES` is the total cost of the passes. `PER_DAY` is what day tickets would cost for everyone who skis. The hill is drawn for about 9 flags, so a much larger goal will crowd it.

## Where the days are saved

The page saves through `window.claude.use('db')`, which exists only when the page runs as a Claude artifact. Each day is one document, `days/YYYY-MM-DD`, that holds the sticker's name.

Opened anywhere else, such as GitHub Pages or a local file, the page shows the hill but can't load or save days. To host it elsewhere, replace the `db` calls with another store, such as `localStorage`.
