# Design lessons (read before balancing a new story)

These come from playing Larkspur Attic and Pennywhistle Fete to the end. Each lesson says where it came from.

## Economy
- **Every activity must be needed.**
  - A currency you never run short of is noise.
  - Energy was cut (Fete, 19 Oct 2026). Generators are free to tap and rest when empty, and that's the pacing.
- **One item, one job.**
  - Tea was both energy and a rarity booster, so it got claimed by accident and nobody found the booster.
  - Now tea only boosts, and it can't be claimed.
  - The tiered, limited boost (2/5/12/30/75 taps) was a hit. Keep it.
- **Coins need a sink** you feel: egg timers, time skips, wheel tickets.
- **Sell where the need is.** A resting generator or a short wheel offers the purchase right there (the mini shop), not in the menu.
- **When a cost goes up, don't raise the matching income.** (Repo rule.)
- **Never reward two of the same item in one go.** Give one item of a higher level. (Repo rule.)

## Side stall (Jumble Sale / White Elephant)
- On its own the stall gets ignored, so its pass points go unearned (Attic and Fete).
- **Fix:** the stall keeper becomes a story character, and some of their story orders need stall sales (`sales:n`).
  - Fete used 3/4/5/6 sales across chapters 2–5.
  - With that, the bot reached about 200 of 290 pass points without trying.
- Keep the stall open after the ending, so the pass can still be finished.

## Chance systems (the wheel)
- **Do the maths before shipping.** Lighting all 20 segments of a fair wheel takes about 72 spins (the coupon-collector problem).
- At 10 tickets a spin, with roughly 150 tickets in an event, that's about 12 lights. A Ticket Strip refund on repeats only adds about 1 light.
- A wheel that looks completable but isn't turns fun into frustration at the end (Fete).
- Decide up front: either the wheel isn't meant to be finished (and say so), or add a pity rule or let it lean towards dark segments.
- **The chain that pays tickets must reach a spin.** The Ticket Roll was worth 8 when a spin cost 10. It's now 10.
- **Refund something on a "nothing new" result.** Tickets back, not a penny.

## Feeders (compost bin and similar)
- **Never ask for something the player can't make yet.**
  - The bin asked for orchard fruit, which only grows from the bin's own seedlings: a circular dependency.
  - The engine now only asks for chains that are on the board or made by a generator there.

## Messages
- Short feedback floats up from the tile and fades: claims, nudges, refills.
- Only things you must read or decide on stay until dismissed: sell warnings, no room, new finds, quests, stage gifts.

## Story
- Attic (cosy mystery about who someone was) is the favourite so far. Fete (joyful, wholesome) was good, but a step behind.
- Big reveals get a short scene (3–5 lines, 2+ speakers) right when they happen, and Reflections retell them at the end. See the vault's Story Notes.
- A side character who drives a mechanic works best with a small arc of their own (Mrs Hale: Ron, 1976, the roof).

## Generator trees (Bellavista Gardens, rebuilt from Merge Mansion's Ignatius Boulton event)
- **Generators that make generators clog the board.** A pallet that drops tills and clocks filled the board with spares in testing.
  - Spare generators can now be sold. Your last one of a kind can't.
  - Give every generator chain at least two levels, so duplicates can merge.
- **Never let an order eat a progression piece.** An order that took the statue made the stonemason's yard impossible to build.
  - Ask for what the piece *makes* instead.
- **Watch the last chapter.** The first balance put half the taps into chapter 6 (two "9"s and two big story items).
  - Spread the big asks across chapters 4–6.
- **Merge bonuses (stars from merging numbers) make lots of points.** Size the pass tiers from a bot run, not by guessing.
- **A feeder that pays 6 at once needs room.** The starting board needs about 8 free tiles.
- **Avoid keycap emoji (0️⃣ 1️⃣…) and other combined sequences.** On some phones the digit comes from the game font and the keycap box shows as a broken square. Use `tile:true` with plain characters instead.

## Bellavista Gardens, first play (28 Oct 2026)
- **Cobwebs must always be clearable.** A box could open into a cobweb holding an egg timer or duster (one-level items), which can never be merged free.
  - The engine now only webs items that can be merged (not generators, not one-level or top-of-chain items). Old saves heal on load.
- **Two items must never share an emoji** (Mama's Preserves and the Jam Jar were both 🫙). The bundler now refuses to build if they do.
- **Check story order against when things can appear.** Generator stories play whenever that generator first shows up, so they can't reveal later plot (the gazebo line gave away the marriage before you'd met Clara).
  - Keep generator, diary and early order lines to hints.
  - An order that depends on another can wait with `after:true`, which holds it back until the order listed just before it is done.
- **Reordering orders changes their save ids.** Pin `id`s on anything you move (ids 0–99 are the auto ones).

## Bellavista Gardens, finished (28 Oct 2026): story great, balance off
- **The headline mechanic must be needed all the way up.** Nothing asked for the top numbers ("8", "9"), so the number chain was never finished. If a chain is the point of the story, late orders should need its top levels.
- **Points need a job after the big reward.** Once the statue (Star Board level 3) was built, stars were useless. Keep the pass going past the key unlock: more levels, each with a postcard or letter, up to a final reveal.
- **Every story needs a side stall** (Jumble Sale / White Elephant): somewhere to spend spare items, with a character and `sales:n` story orders.
- **Coins must be needed.** If generators alone can finish the story, the shop is decoration. Give coins a real sink tied to progress.
- **A bot that finishes isn't proof.** It also has to show that coins get spent, the pass gets used, the side stall gets used and the headline chain gets topped. Check those numbers before shipping.

## The Left Luggage Office (1 Nov 2026): built from the lessons above
- **Start from a balance that played well.** Generators, order sizes and the side stall are copied from Pennywhistle Fete's numbers, then a new mechanic goes on top.
- **Chance systems without the luck wall:** Vesna's deck draws without replacement, so every reading is new. No coupon-collector grind like the Fete wheel.
- **One currency, one real sink:** readings cost coins and creep up (6 + 1 per card, 363 coins for all 22). The bot earned about 405 and ended with about 40, so coins matter all the way.
- **The headline mechanic is needed to the end:** the finale needs all 22 cards.
- **Points have a job to the end:** Insight tiers run to the last chapter, with Mr Pell's postcards every third tier. Tiers sized so a bot that never merges moons gets 12–14 of 15.
- **Bot report to check before shipping:** cards read, coins in/spent/left, stall sales, pass tiers, top level reached per chain.

## Writing check (6 Nov 2026)
- **Objects must be able to do what the text says.** A page can't be "folded inside" a moon or a sparkle. Pin it to a rosette, read it from a notebook, or have a character react to the object.
- **Text that appears whenever something happens can't assume how far the player has got.** Postcards (pass tiers), generator stories and token notes arrive at unpredictable times, so they mustn't reference later chapters or each other.
- **Introduce a thing when it arrives.** If a chapter gift brings a generator, that chapter's scene names it. A later chapter can't introduce it again.
- **A deck the finale needs in full has already shown every card**, so the ending lays a card down rather than "drawing the last card".
- **Keep numbers consistent** (years, ages, ticket numbers). Read the whole script once, end to end, before shipping.

## Coins: count every source (6 Nov 2026)
- **The bot must collect everything a player does:** orders, stall, pass, card blessings, *and* quest rewards and collection reveals. Leaving out quests and reveals made Left Luggage look balanced at about 410 coins when players really got about 830, most of it early. So readings felt free.
- **Front-loaded income breaks anything priced per use.** Early quest steps and per-level reveal coins pile up in chapters 1–2. In Left Luggage, early quest steps now pay tea, timers and nods, and reveals pay coins only for a chain's top item.
- **Price a coin sink from the income curve:** measure coins at each chapter's end, then fit a price table so the cards each chapter needs cost about 85–95% of what's been earned. Test with a greedy bot that spends every coin; it should get at most 1–2 cards ahead of the story.
- **Test every play style, not one bot.** Left Luggage v4 was checked with five: plain, greedy reader, coin merger, timer buyer, and merger plus buyer. Targets: merging gets you at most about 3 readings ahead; buying 4–6 kitchen timers (~150 coins) still finishes; plain play ends with about 60 spare. Coins should be needed for both readings and the shop, so every purchase is a choice.

## Spoiler gates and adversarial bots (6 Nov 2026)
- **Orders:** only the first three unfinished orders of the current chapter show, in list order. Favouring one character gets you at most two orders ahead, never into the next chapter. Use `after:true` when an order needs the one before it.
- **Story items:** the engine caps the story chain at the highest level the orders have asked for so far (merges above it are refused, and generators drop no higher). So its lore can't be read ahead of the plot. Everything opens up after the ending.
- **Letters:** a pass tier can carry `ch:n`, so its letter can't arrive before that chapter (the "Chapter n" label shows instead of Claim). Gate any letter that names later plot.
- **Check with the scanner:** list each reveal's keyword and chapter, then scan every text source at its earliest possible time (orders in the visible window, story items under the cap, letters, generator stories, moon notes, cards).
- **Adversarial bots:** a racer (merges coins, sells everything, reads every card it can afford) reached at most 2 readings ahead. A spender (buys everything in the shop at once) never deadlocked, but took up to about twice as long. The shop and mini shop now warn when a purchase would leave you short of a reading the story needs.

## Left Luggage, played (7 Nov 2026): levels, timers and storage
- **Stage levels must be worth something.** Gifts alone felt trivial. Storage (below) now hangs off the stage level, so levelling has a goal.
- **Storage is standard from now on.** Every new story sets `EVENT.storage`, with a story conceit for the spaces (Left Luggage: Mr Holub's pigeonholes).
  - Opens at stage 5 with one space, then one more every second stage, up to 10.
  - Stored things are off the board: orders don't see them and nothing reminds you. Remembering is part of it.
  - A plain bot ends Left Luggage at stage 13, so about 5 spaces by the ending.
- **Egg timers are bought, not given.** The player had about 300 spare coins and every card read, because free timers (quest, card, stall, "I'm stuck") meant the shop was never needed.
  - One free timer ever (an early quest step teaches it). The rest are bought, at a price that climbs (35, then ×1.3 each time, up to 250).
  - `CONFIG.sosTimer:false` removes the free timer from "I'm stuck".
  - Bots still all finish. Buyers can now afford about 2 timers instead of 3–4.
- **Open questions:** finished top-of-chain items pile up because you're afraid an order will want them. The hourglass chain (time skips) isn't exciting.
- **A new storage space is a moment, not a toast.** A big card pops up (the space, pips for open and locked spaces, when the next one comes), then the spaces open with the new one glowing.
- **Tea (rare boost) was too generous in Left Luggage:** the board kept giving tea and each one lasted 2/5/12/30/75 taps, so it never ran out and stopped mattering. Left Luggage now uses `focusTaps:[1,3,6,12,25]`, and its "every generator" cards give 3–5 taps instead of 12–20. Bots still finish (about 630–810 taps, a little slower). Start new stories from these numbers.
- **Juice on rewards (v17).** Claimed coins, points and stars fly from the tile into their meter, and the number counts up as each one lands. The stage bar climbs smoothly; on a level-up it fills to the end, flashes, empties and carries on, and the level-up message waits for it. Before this the bar snapped, and a level-up looked like it had gone down.
- **HUD (v18): no chapter progress bar.** The order count and bar gave the chapter away. Event points get their own row instead (level = tiers reached, bar = progress to the next tier), so they no longer read as tied to the stage bar.
- **The pass never ends.** After the last tier, every `passMore.every` points pays `passMore.rw` (default: a level-3 coin every 20), so points stay worth collecting after the story.

## Left Luggage, finished (7 Nov 2026): balance better, story weaker. For the next story
- **Cap escalating timer prices at about 150.** At 250 the player couldn't afford them by the end, and income couldn't keep up.
- **Top-tier items should sell for real money, rare chains most of all.** The player ended with a pigeonhole full of top-tier items worth about 20 each while a timer cost 200. If the stall doesn't want them, selling should be a real way to earn.
- **Leave one chain unasked on purpose, and say so.** Not every chain needs an order. Pick one the story never asks for, then invite the player at the ending to finish it ("Have you found out who left the last thing?"), with a small reveal in its top item.
- **The story needs a through-line.** Left Luggage's theme (waiting, knowing what you want, moving on) was fine but loose, and the outcome was unclear. Ask one question early, move it forward every chapter, and answer it at the end.

## The Wickham Green Hex (26 Dec 2026): built from the Left Luggage lessons
- **A through-line.** One question on screen in chapter 1 (“Who hexed Wickham Green?”). Each chapter clears a suspect and adds a fair clue (green ink, four-toed footprints, a postmark), the cat-is-Agatha reveal gets a full scene in chapter 5, and the motive (Lantern Night, foreshadowed in chapter 1) lands right after it.
- **One chain left unasked, on purpose.** No order needs Mabel’s spell jars. The ending says so and invites you to merge one to the top, where a `secret` item tells the last small story (what her 1979 spell really did).
- **Kitchen timers: there were hidden free ones.** Quest rewards are paid per step of every quest line, so a timer in the 2nd-step reward meant about ten free timers in Left Luggage, not one. Wickham Green pays a time skip there instead and gives exactly one timer, on purpose, as a chapter 2 gift. Price climbs 35 ×1.3, capped at 150.
- **Sell prices sized by a bot.** The first table (top of a chain 52, rare top 68) let a bot that merges everything to the top and sells it earn more than the whole story pays (600–1,000 coins). Now 30 and 39: a seller ends with about 400–700 spare, plain play about 100–200, the same as Left Luggage.
- **The deck can be anything.** `deck.words` renames cards, readings and the turn button, so the tarot mechanic became a spellbook with no engine change beyond the wording.
- **Tests were rebuilt** (the old scripts were lost with a workspace): a bot that plays the real engine with a fake clock in five styles (plain, shop, greedy, seller, spender), a spoiler scanner, and smoke/audio/offline checks.
- **Harsh review before shipping (v20).** Read every scene and order in play order (the bot can log them), then tested each mechanic in the real UI. Found and fixed:
  - A character gave an order before the story introduced her. Check who speaks first in each chapter.
  - Generators must be able to make what they drop: a notebook can't produce a broom (now a magnifying glass that searches the shop), a mixing bowl can't produce flour (now a shopping basket and the grocer's van).
  - Small contradictions (who is lending what, a phrase shared by two characters' notes), and a suspect who was never actually cleared.
  - After a reveal, relabel the speaker (Pudding → "Agatha (the cat)").
  - Say the motive plainly, and thank the player for what they actually did in play.
- **Selling can't pump money.** A bot that grinds, merges to the top and sells earns a lot (500–1,300 extra coins over 150–700 extra taps), but a bought timer (35–150) only gives about 24 taps, worth about 35 coins of tops. So selling turns spare time into coins and never pays for its own timers.

## The Wickham Green Hex, finished (27 Dec 2026): balance right, story weak
- **Balance verdict: this is the right balance.** All chains topped, every side task done, coins tight but fair. Start new stories from these numbers.
- **Paid chance mechanics need a second stop.** Coins balance well everywhere else, but late on there are enough to race through the spellbook (or wheel). The engine now caps them at the most any order so far has asked for, plus `ahead` (default 2): `deck.ahead`, `wheel.ahead`, with `stuck`/`stuckShort` lines for the story's own reason. A greedy bot now gets at most 2 ahead; every game still finishes. `ahead:null` turns it off.
- **Players didn't find the top generators.** The "merge two for…" hint was the last thing in the info line and got cut off, while spare generators show a Sell button. The hint now comes second, and says "You have two: merge them" when a pair is on the board. Pass tiers give one level-2 generator for three chains; a board box gives a second level 1, so level 3 needs merging both.
- **Chain names show in "Makes …".** A chain called "The Herb Garden" read as the Herb Garden generator. Name chains as kinds of thing (Herbs, Baking), never like a generator.

## Story: what went wrong in the last two (and the fix)
- **The story was the weak part of both Left Luggage and Wickham Green.** Larkspur Attic and the Fete were built from the storytelling guide ("The Attic – Mansion Storytelling"); the last two were invented from scratch, mechanics first. Next story: fill in the guide's story bible, thread × chapter matrix and question ladder *before* any chains or orders, and run its shipping checklist.
- **Characters need a job, a voice and a small arc, not a running gag.** "Writes NOTICES", "on lesson four" and "hasn't cast since 1979" are tics. Each character needs something they want, and the story should change them.
- **A twist needs misdirection.** Wickham Green hinted at the cat in almost every chapter with no believable alternative, so it was obvious from the start. Give real red herrings with their own evidence, plant the true clue among them, and let the cat stay uncanny rather than talking.
- **Don't reveal and then bolt on an ending.** The reveal at the start of chapter 5 left one short chapter about something new (Lantern Night), which felt like a second story. The answer should come late (end of chapter 5) and the finale should pay off threads planted from chapter 1, with every character getting a job in it.

## The Saltmarsh Lido (v22): story first, a visitor instead of a deck

- **Written from the storytelling guide first** (`events/saltmarsh-lido/STORY.md`): premise, cast with one want each, a question
  ladder with the big reveal at the end of chapter 5 (not chapter 4), a thread matrix, and a thesis said once, in the last note.
  The finale is the town doing what the heroine did: getting in. No second story after the reveal.
- **Admiral's bottles (new engine mechanic, `EVENT.bottles`):** a visitor on the board wants one item at a time; give it and he
  brings the next page of a story told in order, then rests. Orders need `bottles:n`. It runs at most 2 ahead of the story,
  like the deck and wheel. Pages are the spoiler-safe way to tell a parallel story: page k can't appear before the chapter where
  (bottles asked so far + 2) ≥ k, so put the answer to a question exactly one page past that limit.
- **Wishes must be cheap.** At levels 2–4 the visitor cost about 40% more taps than Wickham Green. Levels 1 → 2 (from bottle 4)
  → 3 (from bottle 9) matched it.
- **Repairs (`pay:n` on orders) replace the spellbook's coin spend.** Copy the old spend per chapter (9 · 38 · 66 · 106 · 144 · 210)
  and the end-of-game coins stay where they were.
- **Page rewards are `gift`, nothing else.** I first wrote `effect:{…}` and the engine silently ignored it. The UI test caught it
  only because I read the code: check every config key a story uses against the engine before testing.
- **Every character introduces themselves the first time they speak**, including in generator intros on the opening board
  (Dev gave two orders before his outro introduction: the Pickering mistake again). Check with the first-speaker script.
- **Generators must make what they drop, rares included:** a knitting basket can't make pearls (now June's Beach Bag), a
  workbench can't make fish (now a Tackle Box).
- **Check the clock in the last chapter:** booking a lifeguard at dawn on the day reads wrong; it's Midsummer's Eve until the outro.

## Saltmarsh Lido polish (v23)

- **Check the clock on the big day.** A Channel swim takes all day: a radio saying "two miles to go" at the 5 a.m. start, and
  "touched France" at 7:42 (a.m.), were both impossible. Write out the day's timeline before writing the finale.
- **Do the sums on every "forty years" and "sixty years"** against the dates in the story (born, started, shut, now). Make a
  one-line timeline in STORY.md and check every number against it.
- **Don't hide a note in something the player has carried for five chapters.** They'd have found it. Have someone hand it over.
- **One joke, once.** "I'm not crying, it's the…" turned up twice; Ivy's "love" was on nine orders (now five).
- **A clue can point at the secret without pointing at the twist.** "Somebody has tried to swim to France" (chapter 2) gave away
  the ending; "somebody swims somewhere very cold, on purpose" points at the dawn swims, which chapter 4 then explains, so the
  chapter 5 reveal still lands.
- Engine: "You have two: merge them" counted generators still under a locked tarpaulin (every story). It now counts only cells
  you can reach. Time skips now also shorten a visitor's rest. An order you can't afford says how much you're short and where
  to sell.

## Android app: the page must never navigate (v24)

- The app's WebView blocks every navigation so it can't leave the bundled page, and that also blocked "Change story"
  (`location.href=location.pathname`): the story was forgotten, but the shelf only appeared after restarting the app.
  The app now allows its own page, and the page uses `location.reload()`. Anything new that changes page must be tested
  in the app, not only in a browser: the browser tests can't see the app's navigation rule.

## Room Nine (v26): hook first, nothing reused

- **The Lido bored the player.** It opened on a note and an empty pool: no impossible object, no question, no stakes. The guide's
  first checklist item is an impossible object or contradiction in the first scene. Room Nine's first two lines are the hook:
  "the bell for Room Nine rings" / "The Ptarmigan has eight rooms", then the key in your pocket (a personal stake: why *you*?).
- **Don't reuse the guide's premise.** "A great-aunt leaves you a place and a note" had been used three times. Vary who the player
  is, why they're there and what's at stake.
- **No reused lines, ever.** Flavour and how-to-play lines had been copied between stories ("Tea isn't for drinking", "Merge as
  long as you like", "Tucked into the reward is…"). Run before shipping a story, and expect only code in the results:
  - `node tests/dupes.js <story>` — sentences shared with any other story
  - `node tests/phrases.js <story> 5` — five-word phrases shared with any other story
- **Check every artefact's journey.** The finale's list was in a bricked-up room but ticked "down the years": it had to be posted
  back and sent up the shaft. Ask of every object in a scene: how did it get here, and who could have touched it?
- **Numbered running gags must count properly** (Effie's theories went one, two, three… six).
- The visitor engine reskins well: Admiral's bottles became a dumbwaiter hatch whose secret operator is a reveal of its own.
