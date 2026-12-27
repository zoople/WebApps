# Merge Stories

Merge 2 Events with cozy stories.

A merge-game console. The stories are cartridges.

**The rule:**
- The **engine** (`engine.js`, `index.html`) owns all behaviour: UI, item types, generators, the shop, the wheel, orders, rewards logic and audio.
- A **story** (`events/<id>/event.js`) is configuration only: words, cast, chapters, orders, chains (names, emoji, numbers), board layout, reward numbers, cover art, colours and music.
- A new kind of item or mechanic goes into the engine first. Then a story turns it on through config.

Before balancing a new story, read the lessons in `DESIGN.md`.

## Files
- `index.html`: the console. It shows the story shelf, loads the chosen story, and handles self-update, the offline worker and every style.
- `engine.js`: the shared game.
- `catalog.js`: the shelf, with one line per story.
- `events/<id>/event.js`: one story. See "What a story sets" below.
- `events/<id>/icon.svg`: the story's card art.
- `sw.js`: the offline cache. List new files in `SHELL` and bump `CACHE`.
- `merge-stories.html`: **generated** one-file copy (engine, shelf, every story and icons inside it), for opening straight from a phone's files. Rebuild it after every change: `python3 tools/bundle-merge-stories.py`.

## Android app
- `MergeStories.apk`: the one-file copy (`merge-stories.html`) inside a full-screen WebView. No internet permission, so it only ever runs offline. Saves stay on the phone.
- Built by `.github/workflows/merge-stories-apk.yml` (runs `android/build.sh` on GitHub, then commits the APK back) whenever `merge-stories.html` or `android/` changes.
- Bump `versionCode`/`versionName` in `android/AndroidManifest.xml` on every release. `android/debug.keystore` stays in the repo so updates install over the old app.

## Item types (reserved chain keys)

A story names these chains and sets their numbers. The engine decides how they behave.

| Key | Type | Behaviour |
|---|---|---|
| `E` | booster (`type:'boost'`) | Drop on a generator: its next 2/5/12/30/75 taps by level (a story can set `EVENT.focusTaps`) find its rare chain 5× more often. **Can't be claimed.** |
| `C` | coins (`claim:'coins'`) | Tap twice to claim. Spent in the shop and the mini shop. |
| `X` | applause/xp (`claim:'xp'`) | Fills the stage bar. Each stage gives a gift. |
| `N` | pass points (`claim:'points'`) | Pass tiers, notes and letters. |
| `H` | time skip (`claim:'skip'`) | Fast-forwards every generator's recharge. |
| `CP` | wheel tickets (`claim:'chips'`) | 10 tickets per spin. |
| `ET` | egg timer | Drop on a generator to refill it. |
| `DR` (any `dust:true` chain) | dust remover | Drop on a cobwebbed tile to clear it. The item underneath is yours. |
| `V` | time chargers (`hours`) | Nearby timed generators recharge ×2, then get topped up. |
| `Q` | donation boxes (`free`, `uses`) | Free taps, then the box folds flat. Two unopened boxes merge into a full bigger box. |
| `G`, `Y`, `O` | orchard | Seedlings merge into a tree (a generator with `uses`). The tree drops fruit, then leaves a log. |
| any `want:true` item | feeder (compost bin, mulcher) | Asks for one item from its `wants` (or `CONFIG.bin.wants`), only ones you can make right now. Gives `count` × `gives` at `giveL` (default: one, level 1 or 2). |
| `U` | stove (`fuelled`) | Burns items listed in `CONFIG.fuel`. |
| any `wheel:true` chain | prize wheel | Uses `EVENT.wheel`. |
| the `story:true` chain | lore items | Its top item is "the secret" for the ending banner. |
| `g*` | generators | Use `charges` and `rechargeMs`. Taps are free (there is no energy), and generators rest when empty. A spare generator (another of its kind is on the board) can be sold. Your last one can't. |
| any chain | generators inside a chain | Any item can be `gen:true` with its own `drop` (an orchard tree, or garden furniture that makes story pieces). Generators can drop other generators. |
| any `deck:true` chain | card table (tarot) | Uses `EVENT.deck` (`title`, `price:{base,step,max}`, `intro`, `last`, `cards:[{num,n,e,story,effect}]`). Pay coins to draw; cards are drawn without repeats. Effects: `refill`, `focus:n`, `unweb:n`, `gift:[k,l]`. Orders can need `cards:n`. |
| any chain | `tile:true` | Items are plain characters (e.g. digits) drawn as brass discs. Use this instead of keycap emoji (0️⃣), which some phones can't draw. |
| any chain | `mergeBonus:{from, give}` | Merging up to level `from` or higher also drops `give` (Bellavista: numbers 2+ drop a star). |

## Storage (every new story)
- `EVENT.storage = {name, one, e, from, every, max, intro}` (e.g. Pigeonholes, pigeonhole, 📬, 5, 2, 10).
- Opens at stage `from` with one space, then one more every `every` stages, up to `max`. The `intro` scene plays when it opens (or on the first tap for older saves).
- Tap the button to open the spaces over the info panel. Drag an item in; tap a stored item to put it back on the board.
- Stored items are off the board: orders, the stall and hints don't see them. Generators, wrapped gifts and story rosettes can't be stored.
- `EVENT.passMore = {every, rw}`: after the last pass tier, every `every` points pays `rw`, for ever (default 20 points → a level-3 coin).
- `EVENT.helper`: the little avatar on the hint line (default 🐕).
- `EVENT.deck.words`: the deck's wording, e.g. `{one:'Spell', icon:'📖', cards:'spells', read:'cast', reading:'spell', next:'the next spell', turn:'Turn the page', open:'Open', how:[4 lines]}` turns the tarot table into a spellbook.
- `EVENT.rewards.sell = {normal:[by level], rare:[by level], top:×}`: sell prices, so finished items are worth real money (the top of a chain gets ×top).
- An item with `secret:true` and `lore` (optional `loreTitle`) shows its lore when first found and keeps it in the journal: use it for the chain no order asks for.
- `CONFIG.sosTimer:false` hides the free egg timer in "I'm stuck" (for stories where timers are bought).

## What a story sets
- `EVENT`:
  - `id`, `title`, `tagline`, `version`, `themeColor`
  - `cover`: `art`, `sub`, `key`, `more`
  - `terms`: every story word
  - `complete`
  - `css`
  - `music`: `bpm`, `beats`, `mix`, `pad`, `compose()`
  - `wheel`: `cost`, `n`, `segs`, `last`, `intro`, `light`, `repeat`
  - `rewards`: `order`, `finale`, `side`, `discovery`, `quests`, optional `stage`. Tables read "value or more → level".
- `CONFIG`:
  - `saveKey`, `legacySaveKey`
  - `sideOpen`
  - `chargerScale`
  - `bin`, `fuel`
- `CHAINS`
- `LAYOUT` (9 rows × 7)
- `CAST` (`S` is the side stall)
- `CHAPTERS`
- `TASKS`, which can also use:
  - `wheel:n` (needs n wheel lights)
  - `cards:n` (needs n cards read from the deck)
  - `sales:n` (needs n stall sales made after the order appears)
  - `gifts`
  - `more`
  - `side0`
  - preset `id` (200+ keeps old saves lined up)
- `PASS`, `FELIX` (letters), `MOON_NOTES`, `P2` (shop name), `REFLECTIONS`, `GEN_STORY`, `QUESTS`
- `SHOP_ITEMS` (data only), with one of:
  - `item:[k,l]`
  - `chips:n`
- Each shop item also sets:
  - `price`: a number, or `{base, mult, max}` (goes up with each purchase)
  - `what`
- The mini shop offers the item with id `ET` at a resting generator, and `TK` at the wheel.

## Add a story
1. Copy an `events/<id>/` folder and rewrite its content.
2. Add the story to `catalog.js`.
3. List its files in `sw.js` (`SHELL`) and bump `CACHE`.
4. Bump `VERSION` in `index.html`.
5. Run `python3 tools/bundle-merge-stories.py` to rebuild `merge-stories.html`.

Each story saves under `merge-stories:<id>`. The chosen story is stored in `merge-stories:current`.

### Visitor with bottles (`EVENT.bottles`)

- A chain with `bottles:true` (one item, e.g. Admiral 🦭) wants one item at a time; drop it on him for the next page.
- `pages:[{n, story:[[who,text]], gift:[key,level]}]` in order; `rest` ms away after each; `levels:[[opened, level]]` sets what he asks for;
  `wants:[chain keys]`; `ahead` (default 2), `stuckShort`, `awayShort`, `doneShort`, `intro`, `last`, `how`, `title`, `sub`, `readLabel`.
- Orders: `bottles:n` needs n pages opened; `pay:n` costs n coins on hand-over (`payFor` names it).
