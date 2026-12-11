'use strict';
/* Decks: Jumpstart-style theme packs (20 cards; pick two to make a 40-card deck) and ready-made starter decks.
 * Decks are plain data — lists of [cardName, quantity] — so a deck builder can create/save more later.
 * Custom decks are stored in localStorage under "magicduel.decks" (see Decks.saveCustom).
 */
(function () {
const MTG = (globalThis.MTG = globalThis.MTG || {});

const pack = (id, name, color, blurb, plan, spells, lands) => ({ id, name, color, blurb, plan, list: spells, lands: lands || [[{ W: 'Plains', U: 'Island', B: 'Swamp', R: 'Mountain', G: 'Forest' }[color], 8]] });

const PACKS = [
  pack('w-soldiers', 'Soldiers', 'W', 'Cheap attackers, tokens and an Anthem.', 'Go wide: flood the board with small creatures, then pump them all with Glorious Anthem.',
    [['Savannah Lions', 2], ['Healer\'s Hawk', 1], ['Knight of Grace', 1], ["Ajani's Pridemate", 1], ['Charming Prince', 1], ['Raise the Alarm', 1], ['Pacifism', 1], ['Glorious Anthem', 1], ['Pillarfield Ox', 1], ['Serra Angel', 1], ["Gideon's Reproach", 1]]),
  pack('w-angels', 'Angels & Fliers', 'W', 'Evasive creatures and clean answers.', 'Win in the air: block on the ground, remove their best threat, attack with flyers.',
    [['Healer\'s Hawk', 2], ['Pegasus Courser', 1], ['Youthful Valkyrie', 2], ['Serra Angel', 1], ['Banishing Light', 1], ['Valorous Stance', 1], ['Raise the Alarm', 1], ['Pacifism', 1], ['Charming Prince', 1], ["Gideon's Reproach", 1]]),
  pack('u-wizards', 'Wizards', 'U', 'Counterspells, card draw and a pinger.', 'Control: hold up counterspells, draw extra cards, and win late with the Djinn.',
    [['Opt', 2], ['Essence Scatter', 1], ['Cancel', 1], ['Negate', 1], ['Prodigal Sorcerer', 1], ['Divination', 1], ['Frost Lynx', 1], ['Unsummon', 1], ['Mulldrifter', 1], ['Giant Octopus', 1], ['Tempest Djinn', 1]]),
  pack('u-skies', 'Skies', 'U', 'A flock of flyers with tempo tricks.', 'Tempo: land evasive threats early and use Sleep or bounce to race through the sky.',
    [['Wind Drake', 2], ['Cloudkin Seer', 2], ['Spectral Sailor', 2], ['Air Elemental', 1], ['Sleep', 1], ['Tidings', 1], ['Frost Lynx', 1], ['Unsummon', 1], ['Essence Scatter', 1]]),
  pack('b-vampires', 'Vampires', 'B', 'Lifelink, flying and cheap removal.', 'Midrange aggro: trade removal for their blockers while lifelinkers swing the race.',
    [['Vampire Interloper', 2], ['Vampire of the Dire Moon', 1], ['Gifted Aetherborn', 1], ['Vampire Nighthawk', 1], ['Vampire Sovereign', 1], ["Sovereign's Bite", 1], ['Doom Blade', 1], ['Moment of Craving', 1], ['Disfigure', 1], ['Murder', 1], ['Walking Corpse', 1]]),
  pack('b-graveyard', 'Graveyard', 'B', 'Deathtouch, recursion and removal.', 'Grind: trade one-for-one, recur Skeletons and Gravediggers, and let Rotting Regisaur finish.',
    [['Typhoid Rats', 2], ['Walking Corpse', 1], ['Reassembling Skeleton', 2], ['Gravedigger', 2], ['Rotting Regisaur', 1], ['Eviscerate', 1], ['Murder', 1], ['Doom Blade', 1], ['Disfigure', 1]]),
  pack('r-goblins', 'Goblins', 'R', 'Swarm tokens, burn and a Commander.', 'Aggro: curve out, burn blockers, and finish with Siege-Gang Commander.',
    [['Raging Goblin', 2], ['Mogg Fanatic', 1], ['Goblin Instigator', 2], ['Goblin Chainwhirler', 1], ['Siege-Gang Commander', 1], ['Shock', 2], ['Lightning Strike', 1], ['Brute Strength', 1], ['Viashino Pyromancer', 1]]),
  pack('r-dragons', 'Dragons & Fire', 'R', 'Big flyers and plenty of burn.', 'Burn control: kill everything early, land a Dragon, and aim the rest at their face.',
    [['Viashino Pyromancer', 1], ['Furnace Whelp', 2], ['Shivan Dragon', 1], ['Hill Giant', 2], ['Fireball', 1], ['Pyroclasm', 1], ['Act of Treason', 1], ['Lightning Strike', 2], ['Shock', 1]]),
  pack('g-elves', 'Elves', 'G', 'Mana creatures that ramp into huge threats.', 'Ramp: accelerate with mana elves, then slam big creatures a turn or two early.',
    [['Llanowar Elves', 2], ['Elvish Mystic', 2], ['Wood Elves', 1], ['Rampant Growth', 1], ["Garruk's Companion", 1], ['Kalonian Tusker', 1], ['Giant Growth', 1], ['Rancor', 1], ['Overrun', 1], ['Craw Wurm', 1]]),
  pack('g-beasts', 'Beasts', 'G', 'Big efficient bodies and fight spells.', 'Midrange: out-size the opponent every turn; use Hunt the Weak to remove their best creature.',
    [['Grizzly Bears', 2], ['Centaur Courser', 2], ['Giant Spider', 1], ['Craw Wurm', 1], ['Pelakka Wurm', 1], ['Hunt the Weak', 1], ['Plummet', 1], ['Blossoming Defense', 1], ['Kalonian Tusker', 1], ['Giant Growth', 1]]),
];

const starter = (id, name, blurb, plan, list) => ({ id, name, blurb, plan, list, kind: 'starter' });
const STARTERS = [
  starter('s-rw', 'Crimson Vanguard', 'Red/White aggro. Cheap attackers, burn and an Anthem.', 'Beatdown: apply pressure every turn from turn 1 and finish with burn.',
    [['Mountain', 7], ['Plains', 6], ['Wind-Scarred Crag', 2], ['Evolving Wilds', 1],
     ['Savannah Lions', 2], ['Raging Goblin', 2], ["Healer's Hawk", 1], ['Knight of Grace', 2], ['Goblin Instigator', 1], ['Viashino Pyromancer', 1], ['Pegasus Courser', 1], ['Charming Prince', 1],
     ['Hill Giant', 1], ['Serra Angel', 1], ['Shivan Dragon', 1], ['Shock', 2], ['Lightning Strike', 2], ['Raise the Alarm', 1], ['Glorious Anthem', 1], ['Bonesplitter', 1], ['Short Sword', 1], ["Gideon's Reproach", 1], ['Brute Strength', 1]]),
  starter('s-ub', 'Deep Hex', 'Blue/Black control. Counterspells, removal and card advantage.', 'Control: answer threats, draw cards, win with flyers and Vampire Sovereign.',
    [['Island', 7], ['Swamp', 7], ['Dismal Backwater', 2],
     ['Opt', 2], ['Essence Scatter', 1], ['Cancel', 1], ['Wind Drake', 2], ['Cloudkin Seer', 2], ['Typhoid Rats', 2], ['Vampire Nighthawk', 1], ['Gravedigger', 1], ['Mulldrifter', 1], ['Air Elemental', 1],
     ['Doom Blade', 2], ['Murder', 1], ['Eviscerate', 1], ['Moment of Craving', 1], ['Divination', 1], ['Vampire Sovereign', 1], ['Prodigal Sorcerer', 1], ['Frost Lynx', 1], ['Mind Stone', 1]]),
  starter('s-gr', 'Verdant Fury', 'Green/Red stompy. Big creatures backed by burn.', 'Midrange: ramp a little, out-size the opponent, burn away their blockers.',
    [['Forest', 8], ['Mountain', 6], ['Rugged Highlands', 2],
     ['Llanowar Elves', 2], ['Elvish Mystic', 1], ["Garruk's Companion", 2], ['Kalonian Tusker', 2], ['Centaur Courser', 2], ['Giant Spider', 1], ['Wood Elves', 1], ['Craw Wurm', 1], ['Pelakka Wurm', 1], ['Furnace Whelp', 1],
     ['Grizzly Bears', 1], ['Hunt the Weak', 1], ['Rancor', 1], ['Giant Growth', 1], ['Shock', 2], ['Lightning Strike', 2], ['Fireball', 1], ['Juggernaut', 1]]),
  starter('s-wb', 'Blood & Light', 'White/Black lifelink. Gain life, trade up and win the long game.', 'Midrange: stabilise with lifelink and removal, then win with Angels and Vampires.',
    [['Plains', 7], ['Swamp', 7], ['Scoured Barrens', 2],
     ["Healer's Hawk", 2], ["Ajani's Pridemate", 2], ['Vampire of the Dire Moon', 2], ['Gifted Aetherborn', 1], ['Knight of Grace', 1], ['Charming Prince', 1], ['Youthful Valkyrie', 1], ['Vampire Nighthawk', 1], ['Serra Angel', 1],
     ['Vampire Sovereign', 1], ['Pacifism', 1], ['Doom Blade', 2], ['Murder', 1], ['Moment of Craving', 1], ["Sovereign's Bite", 1], ['Banishing Light', 1], ['Short Sword', 1], ['Valorous Stance', 1], ['Gravedigger', 1], ['Glorious Anthem', 1]]),
];

// ---- Commander (1v1, 40-card singleton: the commander + 39 cards in its colours) ----
const ART6 = ['Short Sword', 'Bonesplitter', 'Juggernaut', 'Mind Stone', "Wayfarer's Bauble", 'Ornithopter'];
const cmdDeck = (id, name, commander, blurb, plan, spells, basic, nBasic) => ({ id, name, kind: 'commander', commander, blurb, plan, list: [...spells.map((n) => [n, 1]), [basic, nBasic], ['Evolving Wilds', 1]] });
const COMMANDERS = [
  cmdDeck('c-akroma', "Akroma's Wrath", 'Akroma, Angel of Wrath', 'White angels and efficient creatures, with an enormous commander.', 'Ramp with Mind Stone and Bauble while you build a board, then bring Akroma down: first strike, flying, haste and protection from black and red.',
    ['Savannah Lions', "Healer's Hawk", 'Knight of Grace', "Ajani's Pridemate", 'Charming Prince', 'Pegasus Courser', 'Youthful Valkyrie', 'Pillarfield Ox', 'Serra Angel', 'Raise the Alarm', 'Pacifism', 'Glorious Anthem', 'Banishing Light', 'Valorous Stance', "Gideon's Reproach", ...ART6], 'Plains', 17),
  cmdDeck('c-talrand', "Talrand's Tempest", 'Talrand, Sky Summoner', 'Blue spells deck: every instant and sorcery makes a flying Drake.', 'Control the game with counters and draw, and let every spell you cast build an air force with Talrand.',
    ['Wind Drake', 'Cloudkin Seer', 'Mulldrifter', 'Air Elemental', 'Giant Octopus', 'Spectral Sailor', 'Frost Lynx', 'Prodigal Sorcerer', 'Tempest Djinn', 'Opt', 'Essence Scatter', 'Negate', 'Cancel', 'Unsummon', 'Divination', 'Tidings', 'Sleep', 'Short Sword', 'Bonesplitter', 'Juggernaut', 'Mind Stone', "Wayfarer's Bauble"], 'Island', 16),
  cmdDeck('c-sheoldred', "Sheoldred's Court", 'Sheoldred, the Apocalypse', 'Black removal and lifelink vampires around a deathtouch bomb.', 'Kill everything that matters and keep a clean board; Sheoldred drains the opponent each draw step and gains you life.',
    ['Vampire Interloper', 'Vampire of the Dire Moon', 'Typhoid Rats', 'Walking Corpse', 'Gifted Aetherborn', 'Vampire Nighthawk', 'Gravedigger', 'Reassembling Skeleton', 'Rotting Regisaur', 'Vampire Sovereign', 'Disfigure', 'Moment of Craving', 'Murder', 'Doom Blade', 'Eviscerate', "Sovereign's Bite", ...ART6], 'Swamp', 16),
  cmdDeck('c-krenko', "Krenko's Warband", 'Krenko, Mob Boss', 'Red goblins and burn: Krenko doubles your goblins every turn.', 'Go wide with goblin tokens, protect Krenko, and let him tap each turn to double the army, then finish with burn.',
    ['Raging Goblin', 'Mogg Fanatic', 'Goblin Instigator', 'Viashino Pyromancer', 'Goblin Chainwhirler', 'Hill Giant', 'Furnace Whelp', 'Shivan Dragon', 'Siege-Gang Commander', 'Shock', 'Lightning Strike', 'Fireball', 'Pyroclasm', 'Brute Strength', 'Act of Treason', ...ART6], 'Mountain', 17),
  cmdDeck('c-mirri', "Mirri's Pride", 'Mirri, Cat Warrior', 'Green stompy: mana elves into big beasts, led by a fast first-strike cat.', 'Accelerate with elves, deploy bigger creatures than the opponent, and use Mirri as an early beater that is hard to block.',
    ['Llanowar Elves', 'Elvish Mystic', 'Grizzly Bears', "Garruk's Companion", 'Kalonian Tusker', 'Centaur Courser', 'Giant Spider', 'Craw Wurm', 'Pelakka Wurm', 'Wood Elves', 'Giant Growth', 'Blossoming Defense', 'Rampant Growth', 'Plummet', 'Hunt the Weak', 'Overrun', 'Rancor', 'Short Sword', 'Bonesplitter', 'Juggernaut', 'Mind Stone', "Wayfarer's Bauble"], 'Forest', 16),
];
const expand = (list) => { const out = []; for (const [n, q] of list) for (let i = 0; i < q; i++) out.push(n); return out; };
const colorsOf = (names) => { const s = new Set(); for (const n of names) { const d = MTG.cards[n]; if (d) d.colors.forEach((c) => s.add(c)); } return ['W', 'U', 'B', 'R', 'G'].filter((c) => s.has(c)); };

const Decks = {
  packs: PACKS, starters: STARTERS, commanders: COMMANDERS, expand, colorsOf,
  fromPacks(a, b) {
    const list = [...a.list, ...a.lands, ...b.list, ...b.lands];
    return { id: 'js-' + a.id + '+' + b.id, kind: 'jumpstart', name: a.name + ' + ' + b.name, blurb: a.blurb + ' ' + b.blurb, plan: a.plan + ' Plus: ' + b.plan, list: Decks.merge(list) };
  },
  merge(list) { const m = new Map(); for (const [n, q] of list) m.set(n, (m.get(n) || 0) + q); return [...m.entries()]; },
  names(deck) { return expand(deck.list); },
  size(deck) { return deck.list.reduce((a, [, q]) => a + q, 0) + (deck.commander ? 1 : 0); },
  validate(deck) {
    const errs = [];
    for (const [n] of deck.list) if (!MTG.cards[n]) errs.push('Unknown card ' + n);
    if (Decks.size(deck) < 40) errs.push('Deck has fewer than 40 cards');
    if (deck.commander) {
      const cd = MTG.cards[deck.commander]; if (!cd || !cd.commander) errs.push('Not a commander: ' + deck.commander);
      else {
        for (const [n, q] of deck.list) { const d = MTG.cards[n]; if (!d) continue; if (!d.basic && q > 1) errs.push('Singleton rule: ' + n + ' ×' + q); for (const col of d.colors) if (!cd.colors.includes(col)) errs.push(n + ' is outside the commander\'s colour identity'); const lc = d.dual ? d.dual.split('') : []; for (const col of lc) if (!cd.colors.includes(col)) errs.push(n + ' produces off-colour mana'); }
      }
    }
    return errs;
  },
  // ----- custom decks (deck-builder hook) -----
  loadCustom() { try { return JSON.parse(localStorage.getItem('magicduel.decks') || '[]'); } catch (e) { return []; } },
  saveCustom(deck) {
    try { const all = Decks.loadCustom().filter((d) => d.id !== deck.id); all.push(Object.assign({ kind: 'custom' }, deck)); localStorage.setItem('magicduel.decks', JSON.stringify(all)); } catch (e) { /* storage unavailable */ }
  },
  all() { return [...STARTERS, ...Decks.loadCustom()]; },
  randomJumpstart(rng) { const r = rng || Math.random; return Decks.fromPacks(PACKS[Math.floor(r() * PACKS.length)], PACKS[Math.floor(r() * PACKS.length)]); },
};
MTG.Decks = Decks;
})();
