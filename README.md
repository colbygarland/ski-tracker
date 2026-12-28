# Ski Days

A one-button ski day tracker for a phone. Press "We skiied today!" on each ski day. Two skiers move down the hill, a surprise sticker appears, and the count shows how many more days pay off the season passes. That is the chalet on the map. After that, the trail runs on and the app counts free days towards last season's total, then new records.

## How it works

- The app is in `index.html`: no build step and nothing to install.
- Each day counts once.
- Hold a sticker for about a second to take that day back.
- Stickers don't repeat until all 14 have been used.

## Change the numbers

Edit this line near the top of the script:

```js
const PASSES=725, PER_DAY=48+34, GOAL=Math.ceil(PASSES/PER_DAY), LAST=20;
```

`PASSES` is the total cost of the passes. `PER_DAY` is what day tickets would cost for everyone who skis. `LAST` is last season's ski days, and must be more than the days needed to pay off the passes. The hill is drawn for about 9 flags above the chalet and 11 below, so much larger numbers will crowd it.

Tap the hill to peek at the trail ahead.

## Where the days are saved

The page keeps the days in the browser's `localStorage`, under the key `ski-days`, as `{"2026-12-27": {"s": "bunny", "w": {…}}}`: the sticker and the weather. A day with no weather yet is just the sticker name. There is no account and no server. A new browser starts with the days in `FIRST`, near the top of the script.

The days stay in that one browser on that one phone. Clearing its data erases them. On an iPhone, add the page to the home screen and use it from there: Safari can erase a site's saved data after 7 days of use without a visit to the site. Home screen apps are exempt.

## Weather

Each day records the high, the low, the new snow and the sky at the hill, from [Open-Meteo](https://open-meteo.com/). It is free for non-commercial use and needs no key. To use another hill, change `HILL` in the script.

With no signal, the day still saves, and its weather fills in the next time the app opens online. The numbers update once more after the day ends. Days more than about 12 weeks old don't fill in.

## Host it

It is a static site on Vercel: framework preset Other, no build command, root directory `./`. Each push to `main` deploys it.

Install it from the production address, not a preview one. Each address keeps its own saved days.

## Install it on a phone

- **iPhone:** open the page in Safari, tap Share, then Add to Home Screen.
- **Android:** open the page in Chrome, open the menu, then tap Install app or Add to Home screen.

After one visit online, `sw.js` keeps a copy on the phone, so the app opens with no signal. When you change an icon or a font, also change `CACHE` in `sw.js`.

The font is Baloo 2, under the licence in `fonts/LICENSE`.
