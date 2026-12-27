/* The Wickham Green Hex: a Merge Stories cartridge.
   A cosy, joyful witchcraft mystery. You arrive to mind Great-Aunt Agatha's shop for Midwinter and find the village
   under a gentle hex. One question runs the whole way through: who hexed Wickham Green, and why?
   Balance is Left Luggage's (generators, order sizes, side stall, deck prices), with the lessons from finishing it:
   kitchen timers capped at 150, finished items that sell for real money, storage from stage 5, and one chain
   (Mabel's spell jars) that no order asks for, left on purpose and offered as a last mystery at the end. */
const EVENT = {
  id: 'wickham-green', title: 'The Wickham Green Hex', tagline: 'Who Cast It?', version: 'v3',
  themeColor: '#141a2b', helper: '🐈‍⬛',   // the hint line's little helper
  cover: { art: `<svg class="cover" viewBox="0 0 360 230" role="img" aria-label="A snowy village shop at night with lit windows, lanterns on a string, a broom by the door and a black cat on the step, with snow drifting upwards"><defs><linearGradient id="wgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2547"/><stop offset="1" stop-color="#141a2b"/></linearGradient><radialGradient id="wgGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6e" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf6e" stop-opacity="0"/></radialGradient></defs><rect width="360" height="230" fill="url(#wgSky)"/><circle cx="300" cy="44" r="18" fill="#f4ecda" opacity=".9"/><circle cx="307" cy="39" r="16" fill="#1c2547"/><path d="M0 196 Q90 182 180 192 T360 188 V230 H0Z" fill="#e9edf7"/><path d="M0 204 Q100 194 200 202 T360 198" stroke="#c9d2ea" stroke-width="2" fill="none"/><g transform="translate(96 92)"><path d="M-8 34 L84 -18 L176 34Z" fill="#3a2f4a"/><path d="M-12 36 L84 -22 L180 36" stroke="#e9edf7" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="4" y="34" width="160" height="72" fill="#5b4a6b"/><rect x="130" y="-6" width="14" height="30" fill="#4a3d58"/><rect x="127" y="-10" width="20" height="6" fill="#e9edf7"/><rect x="16" y="48" width="44" height="34" rx="3" fill="#ffcf6e"/><path d="M38 48 V82 M16 65 H60" stroke="#5b4a6b" stroke-width="3"/><rect x="108" y="48" width="44" height="34" rx="3" fill="#ffcf6e"/><path d="M130 48 V82 M108 65 H152" stroke="#5b4a6b" stroke-width="3"/><rect x="70" y="56" width="28" height="50" rx="12" fill="#2f6b52"/><circle cx="92" cy="82" r="2" fill="#e8b44f"/><rect x="36" y="22" width="96" height="16" rx="3" fill="#2a2140" stroke="#e8b44f" stroke-width="1.5"/><text x="84" y="34" font-size="9" text-anchor="middle" fill="#e8b44f" font-family="serif" letter-spacing="1">THISTLEWOOD’S</text></g><rect x="60" y="100" width="240" height="110" fill="url(#wgGlow)"/><path d="M20 60 Q100 92 180 72 T340 70" stroke="#2a2140" stroke-width="1.5" fill="none"/><g><circle cx="52" cy="70" r="6" fill="#ffcf6e"/><circle cx="104" cy="82" r="6" fill="#e88f6e"/><circle cx="156" cy="76" r="6" fill="#ffcf6e"/><circle cx="208" cy="70" r="6" fill="#8fd1a7"/><circle cx="262" cy="68" r="6" fill="#ffcf6e"/><circle cx="314" cy="70" r="6" fill="#e88f6e"/></g><g transform="translate(260 150) rotate(14)"><rect x="-2" y="-46" width="4" height="58" rx="2" fill="#8a6a45"/><path d="M-10 10 L10 10 L14 30 L-14 30Z" fill="#c9a25a"/><path d="M-6 12 L-8 30 M0 12 V30 M6 12 L8 30" stroke="#8a6a45" stroke-width="1.5"/></g><g transform="translate(172 172)"><ellipse cx="0" cy="18" rx="16" ry="12" fill="#151320"/><circle cx="0" cy="0" r="11" fill="#151320"/><path d="M-10 -6 L-8 -18 L-2 -9Z M10 -6 L8 -18 L2 -9Z" fill="#151320"/><circle cx="-4" cy="-1" r="2.4" fill="#8fd1a7"/><circle cx="4" cy="-1" r="2.4" fill="#8fd1a7"/><path d="M14 22 Q30 20 26 4" stroke="#151320" stroke-width="5" fill="none" stroke-linecap="round"/></g><g fill="#ffffff"><circle cx="30" cy="150" r="2"/><circle cx="44" cy="118" r="1.6"/><circle cx="70" cy="40" r="1.4"/><circle cx="128" cy="30" r="1.8"/><circle cx="210" cy="24" r="1.4"/><circle cx="236" cy="120" r="1.6"/><circle cx="330" cy="130" r="2"/><circle cx="344" cy="96" r="1.4"/><circle cx="20" cy="96" r="1.4"/><circle cx="190" cy="52" r="1.2"/></g><g stroke="#ffffff" stroke-width="1" opacity=".5"><path d="M30 156 v8 M236 126 v8 M330 136 v8 M44 124 v7"/></g></svg>`,
    sub: 'Who Cast It?',
    key: [["🔍", "Find out who hexed Wickham Green, and why"], ["🧩", "Merge and fill orders to mind Great-Aunt Agatha’s shop"], ["☀️", "No timer. Play at your own pace"]],
    more: ["Tap a generator twice to make items; drag two matching items together to merge", "Generators are free to tap; they rest after a while", "⏲️ Kitchen timers refill a resting generator. You get one; after that, buy them at the till. Each costs more than the last, up to 150", "🚪 The broom cupboard opens at stage 5, with another shelf every second stage: room to keep things off the board", "📖 Agatha’s spellbook: pay coins to cast a spell; every spell is new and gives a small blessing", "Story orders need spells cast, so keep some coins back. The book only opens a couple of spells ahead of the story", "🏷️ Mabel’s Swap Shelf takes anything you can spare, for coins and glimmers; her story orders need swaps", "Finished items sell for good money, rare ones most of all", "Tea isn’t for drinking: drop it on a generator and it finds rare items more often", "🫕 The cauldron takes what you’re done with and gives you a glimmer of wonder", "📦 Doorstep parcels are free to tap, then fold flat", "⏱️ Time chargers make the generators around them recharge twice as fast", "Tap 🪙 for the shop till"] },
  terms: {
    passName: 'Wonder', tokenNoun: 'glimmer', tokenIcon: '✨',
    passHelp: '• Glimmers ✨ drop from generators, orders, the cauldron and Mabel’s Swap Shelf<br>• Tap twice to claim them any time: ✨ 1 · 💫 3 · 🌠 7 · 🌌 16 points<br>• Merging first is worth more, but takes board space<br>• Every 3rd reward comes with a postcard from Great-Aunt Agatha ✉️',
    notesTitle: 'Pudding on wonder', notesItem: 'A new kind of glimmer. Tap it to hear what Pudding makes of it. It can’t be merged until you do.',
    lettersTitle: 'Postcards from Agatha', letterWord: 'Postcard',
    sheetBlocked: 'That corner of the shop is still buried under Agatha’s boxes.', sheetTap: 'Still buried under boxes.',
    sideSold: '🏷️ Swapped at Mabel’s shelf. Rewards are on the board',
    sideSay: 'For the Swap Shelf, dear. Anything you can spare.', sideLucky: 'A lucky find! Something small for the shelf.',
    doneTitle: 'The Muddle is lifted', doneHas: 'Agatha’s lantern is lit, and so is every other lantern on the green.', doneNot: 'Keep merging. Agatha’s lantern is still somewhere among the evidence.',
    presentDesc: 'Something somebody wanted you to have.',
    loreFound: 'A new clue', loreHeading: 'The Clues', loreEmpty: 'No clues yet. Somewhere in Wickham Green is whoever cast the hex.',
  },
  complete: { title: 'Lantern Night', text: 'You lifted the Muddle, cast all twenty-two spells and found out who hexed Wickham Green.',
    note: 'The shop is yours. Merge as long as you like. One mystery is still open: nobody ever asked for Mabel’s old spell jars. Merge one all the way up and find out what her 1979 spell really did.' },
  /* reward numbers (the engine hands them out). Tables read "value or more → level" */
  focusTaps: [1,3,6,12,25],                   // tea: taps of better rare finds per level
  passMore: { every:20, rw:[['C',3]] },       // after the last Wonder tier: a purse every 20 points, for ever
  storage: { name:'Broom Cupboard', one:'shelf', e:'🚪', from:5, every:2, max:10, intro:[
    ['G','Agatha’s broom cupboard. It’s bigger on the inside, but it only lets you use one shelf to begin with.'],
    ['G','It opens another shelf every couple of stages, once it trusts you. It’s very particular. Like its owner.'],
    ['N','<em>• Tap 🚪 to open the cupboard<br>• Drag something in to keep it off the board<br>• Tap it to bring it back<br>• Orders can’t see what’s in there, so remember what you put away</em>'],
  ]},
  rewards: {
    order: { coins:[[30,3],[14,2],[0,1]], xp:[[4,3],[2,2],[0,1]], points:[[3,2],[0,1]] },
    finale: [['C',4],['X',4],['N',3]],
    side: { coins:[[24,3],[8,2],[0,1]], bigPoints:24, timerAt:12, timerChance:0, lucky:[['C',1],['N',1]] },
    discovery: { coinsPerLevel:0, topCoins:8, xpFrom:3 },
    /* no kitchen timers here: every quest line pays its 2nd step, so a timer there meant about ten free ones */
    quests: [[['X',1],['E',1]],[['E',2],['H',1]],[['E',3],['H',1]],[['C',3],['H',2],['N',1]],[['E',4],['H',2],['N',2]],[['C',4],['H',3],['N',3]]],
    /* finished items are worth real money, rare ones most (Left Luggage lesson): top of a 7-level chain 30, rare top 39.
       Sized from a bot that merges everything to the top and sells it: higher prices made selling a bigger faucet than the whole story */
    sell: { normal:[2,3,5,7,10,14,20], rare:[3,7,14,26], top:1.5 },
  },
  css: ":root{--bg:#141a2b;--panel:#1c2440;--panel2:#252f55;--wood:#323e68;--wood2:#2b365c;--ink:#f4ecda;--muted:#aab3cf;--gold:#e8b44f;--velvet:#4f9a72}\n"
     + "body{background-image:radial-gradient(120% 60% at 50% -10%, #26336a 0%, transparent 60%)}\n"
     + "#title{background-image:radial-gradient(90% 55% at 50% 30%,#2b3a72 0%,transparent 70%)}\n"
     + "#board{box-shadow:0 0 0 3px #1a2140,0 0 0 4px #e8b44f88,0 14px 30px #0009}\n"
     + ".cell.sheet{background:repeating-linear-gradient(90deg,#6b5236 0 12px,#5e4830 12px 14px,#6b5236 14px 26px)}\n"
     + ".dlg{background:linear-gradient(180deg,#232c52,#19203b)}\n.overlay{background:#0a0d18cc}\n#scene.clear{background:#0a0d1833}\n"
     + ".order.side{background:#22283f}\n#toast .t{background:linear-gradient(180deg,#27315a,#1c2342);border-color:#e8b44f88}\n#title .go{background:linear-gradient(transparent,var(--bg) 30%)}",
  wheel: null,
  /* Agatha's spellbook: the engine's deck, as spells. Drawn without replacement; each spell is a short scene and a blessing */
  deck: { title: '📖 Agatha’s Spellbook', sub: 'Twenty-two spells',
    /* the second stop on spells: at most 2 ahead of what the story has asked for (coins alone can't hold it back late on) */
    ahead: 2, stuck: 'The next pages are stuck together. Pudding says the book only opens as far as you’re ready for.', stuckShort: 'The pages are stuck. More open as the story goes on',
    words: { one:'Spell', icon:'📖', cards:'spells', read:'cast', reading:'spell', next:'the next spell', turn:'Turn the page', open:'Open',
      how:['every spell is a new one','Each spell costs a little more than the last','Every spell gives a small blessing','Story orders need spells cast'] },
    /* the same per-spell prices as Left Luggage's cards, which were fitted to the coin curve (573 for all 22) */
    price: { table: [9,18,20,21,22,23,25,26,27,28,28,28,29,29,30,30,30,30,30,30,30,30] },
    ask: 'A spell costs a silver coin. It always has. Cross the book with silver, or gold. Any works.',
    button: 'Cross it with silver',
    teasers: ['The page is warm. That’s either magic or the radiator.', 'Hold the book still. It wriggles when it’s excited.', 'I know this one by the smell. Toast and thunder.', 'Go on, turn the page. It won’t bite. Probably.', 'Oh, you’re going to like this one.', 'Mind your eyebrows.', 'The kettle’s stopped singing. It wants to watch.', 'Every witch remembers the first time she cast this one.'],
    intro: [
      ['G','Agatha’s spellbook. Twenty-two spells, and each one works once for each witch. After that it’s yours, like a recipe you know by heart.'],
      ['G','A spell costs a coin. Cross the book with silver, or gold, any works. The good spells cost a bit more.'],
      ['N','You point out that you aren’t a witch.'],
      ['G','Nobody is, until the first page. Turn it.'],
      ['N','<em>• Pay coins to cast a spell: every page is new<br>• Spells get dearer as you go, so earn as you cast<br>• Each spell gives a small blessing<br>• Story orders need spells cast<br>• The book only opens a couple of spells ahead of the story</em>'],
    ],
    last: [
      ['G','All twenty-two. The whole book, cover to cover.'],
      ['G','It took me forty years to do that. Don’t let it go to your head.'],
    ],
    /* spells arrive in any order, so none of them may mention the plot */
    cards: [
      {num:'I', n:'The Kettle Charm', e:'♨️', effect:{gift:['H',2]}, story:[['G','The Kettle Charm: “to make the kettle boil when you need a cup more than usual.”'],['G','Every witch’s first spell. It still works. It’s working now, in fact. Put the kettle on.']]},
      {num:'II', n:'The Finding Spell', e:'🔎', effect:{focus:3}, story:[['G','The Finding Spell. For keys, spectacles and the end of the sticky tape.'],['G','It doesn’t find what you’ve lost. It finds what you need. Mostly that’s the sticky tape.']]},
      {num:'III', n:'The Wake-Up Charm', e:'🌷', effect:{unweb:3}, story:[['G','The Wake-Up Charm. For bulbs, hedgehogs and anyone who has slept through spring.'],['G','Use it gently. Nobody likes being woken up by a witch.']]},
      {num:'IV', n:'Warm Hands', e:'🔥', effect:{gift:['E',3]}, story:[['G','Warm Hands. Whisper it into your mittens on a cold morning.'],['G','It’s the most useful spell in the book, and nobody ever learns it first.']]},
      {num:'V', n:'Brave Heart', e:'🦁', effect:{gift:['H',2]}, story:[['G','Brave Heart. Not for being fearless: for doing the thing while you’re frightened.'],['G','That’s the only kind of brave there is, really.']]},
      {num:'VI', n:'Good Neighbours', e:'🏘️', effect:{gift:['C',3]}, story:[['G','Good Neighbours. It makes every fence in the village an inch lower.'],['G','An inch is plenty. It’s enough to see over and say good morning.']]},
      {num:'VII', n:'The Tidy Wind', e:'🌬️', effect:{gift:['N',2]}, story:[['G','The Tidy Wind. Leaves into a pile, worries out of the window.'],['G','It doesn’t do dishes. Nothing does dishes. Believe me, I’ve looked.']]},
      {num:'VIII', n:'Quick Feet', e:'🐇', effect:{refill:true}, story:[['G','Quick Feet. Everything you’re making hurries up a little.'],['G','Never cast it on a cat. Cats are exactly as quick as they intend to be.']]},
      {num:'IX', n:'The Bee Blessing', e:'🐝', effect:{gift:['V',2]}, story:[['G','The Bee Blessing. Say it to the hives at Midwinter and they’ll hum all spring.'],['G','You’re meant to tell the bees the village news, too. They love gossip. Who doesn’t?']]},
      {num:'X', n:'Lamplight', e:'🔦', effect:{focus:3}, story:[['G','Lamplight. A little light that walks one step ahead of you.'],['G','You don’t need to see the whole road. Just the next bit.']]},
      {num:'XI', n:'The Merry-Go-Round', e:'🎡', effect:{refill:true}, story:[['G','The Merry-Go-Round. What goes round comes round, and it usually brings biscuits.'],['G','This one’s a bit of a show-off. Let it be.']]},
      {num:'XII', n:'The Truth Sneeze', e:'🤧', effect:{gift:['C',3]}, story:[['G','The Truth Sneeze. Anyone who tells a fib sneezes, just once.'],['G','The constable would love a copy. I’d never give her one. The village would never stop sneezing.']]},
      {num:'XIII', n:'The Upside-Down Hour', e:'🙃', effect:{unweb:3}, story:[['G','The Upside-Down Hour. Everything looks different from the other way up.'],['G','If you can’t manage the spell, hang off the sofa. It works nearly as well.']]},
      {num:'XIV', n:'The Spring Clean', e:'🧽', effect:{unweb:4}, story:[['G','The Spring Clean. Dust out of the corners, cobwebs off the ceiling, grudges out of the cupboard.'],['G','The grudges put up the biggest fight.']]},
      {num:'XV', n:'Patience', e:'🐌', effect:{gift:['H',1]}, story:[['G','Patience. It takes three days to cast, which is rather the point.'],['G','Most witches skip it. Most witches wish they hadn’t.']]},
      {num:'XVI', n:'Mischief', e:'😼', effect:{gift:['C',4]}, story:[['G','Mischief. Small trouble, harmlessly made: hats on statues, that sort of thing.'],['G','It pays surprisingly well. Don’t ask me how I know.']]},
      {num:'XVII', n:'The Thunderclap', e:'⚡', effect:{unweb:5}, story:[['G','The Thunderclap. One enormous bang, and everything that was stuck comes loose.'],['G','Warn the neighbours first. Somebody always drops a teapot.']]},
      {num:'XVIII', n:'The Wishing Star', e:'🌟', effect:{gift:['N',3]}, story:[['G','The Wishing Star. One wish, not too big, said quietly.'],['G','Big wishes are for birthdays. This one’s for Tuesdays.']]},
      {num:'XIX', n:'The Moonlit Path', e:'🌙', effect:{focus:5}, story:[['G','The Moonlit Path. For walking home late without getting lost.'],['G','It never takes the quickest way. It takes the nicest.']]},
      {num:'XX', n:'Sunny Day', e:'☀️', effect:{refill:true}, story:[['G','Sunny Day. Not the weather: a mood. Everything you touch goes a little better.'],['G','Don’t be suspicious of it. Some days are simply good.']]},
      {num:'XXI', n:'Coming Home', e:'🏠', effect:{gift:['N',3]}, story:[['G','Coming Home. The porch light comes on just before you reach the door.'],['G','The oldest spell in the book. Nobody remembers who wrote it. Everybody uses it.']]},
      {num:'XXII', n:'The Gathering', e:'🤝', effect:{gift:['H',2]}, story:[['G','The Gathering. The last page. One witch can’t cast it alone; it needs a crowd.'],['G','The best spells are like that. Annoyingly.']]},
    ] },
  /* a bright folk tune in G: a skipping bass, offbeat plucks and a music box, then a soft flute takes the tune */
  music: { bpm: 104, beats: 128,
    mix: { lp: 2600, send: .45, rev: .45, fb: .22, dlp: 1400, wet: .14, wetToRev: true },
    pad: { wave: 'triangle', det: 9, g: .011, a: .5, lp: [650, 1000, 700] },
    compose({voice, puff, pad, mallet, BEAT}) {
      const CH={G:[43,[55,59,62]], D:[38,[54,57,62]], Em:[40,[52,55,59]], C:[36,[52,55,60]]};
      const SONG=['G','D','Em','C', 'G','C','D','D', 'Em','C','G','D', 'C','D','G','G'];
      const MEL=[
        [[0,71,1],[1,74,1],[2,79,1],[3,78,.5],[3.5,76,.5]], [[0,74,2],[2,78,1],[3,81,1]], [[0,79,1],[1,76,1],[2,71,1],[3,76,1]], [[0,72,1.5],[1.5,74,.5],[2,76,2]],
        [[0,71,1],[1,67,1],[2,71,1],[3,74,1]], [[0,76,1],[1,79,1],[2,76,1],[3,72,1]], [[0,74,1],[1,78,1],[2,81,1],[3,78,1]], [[0,74,2],[2,78,1],[3,74,1]],
        [[0,79,1.5],[1.5,78,.5],[2,76,1],[3,71,1]], [[0,72,1],[1,76,1],[2,79,1],[3,84,1]], [[0,83,1.5],[1.5,81,.5],[2,79,1],[3,74,1]], [[0,78,1],[1,81,1],[2,78,1],[3,74,1]],
        [[0,76,1],[1,79,1],[2,84,1],[3,79,1]], [[0,78,1],[1,74,1],[2,78,1],[3,81,1]], [[0,79,1.5],[1.5,78,.5],[2,76,.5],[2.5,74,.5],[3,71,1]], [[0,67,3]],
      ];
      const bass=(m,t,dur,g=.14)=>{ voice({m,t,dur,g,a:.012,wave:'sine',det:0,lp:400,lpEnd:250}); voice({m:m+12,t,dur:dur*.5,g:g*.2,a:.01,wave:'triangle',det:3,lp:650}); };
      const pluck=(m,t,g=.013)=>voice({m,t,dur:.24,g,a:.008,wave:'triangle',det:6,lp:2000,lpEnd:700});
      const flute=(m,t,len)=>voice({m,t,dur:len*BEAT*.92,g:.036,a:.05,wave:'sine',det:4,lp:2200,lpEnd:1500});
      const brush=(t,g)=>puff({t,dur:.08,g,f:2400,to:1500});
      for(let bar=0;bar<32;bar++){
        const half=Math.floor(bar/16), b16=bar%16, t0=bar*4*BEAT+.02, [root,chord]=CH[SONG[b16]];
        pad(chord,t0,BEAT*4.1);
        bass(root,t0,BEAT*.9); bass(root+7,t0+2*BEAT,BEAT*.9,.11);
        chord.forEach(m=>{ pluck(m,t0+BEAT); pluck(m,t0+3*BEAT,.011); });
        for(let b=0;b<4;b++) brush(t0+b*BEAT, b%2?.004:.007);
        MEL[b16].forEach(([bt,m,len])=>{ const t=t0+bt*BEAT;
          if(!half) mallet(m,t,.06,Math.min(1.4,len*BEAT+.4));
          else { flute(m,t,len); mallet(m+12,t,.016,len*BEAT*.6); } });
        if(b16%4===3) [83,86,91].forEach((m,j)=>mallet(m,t0+(3+j*.2)*BEAT,.012,.7));
      }
    } },
};

const CONFIG = {
  chargerScale: 1/6,     // a 2h Merge Mansion charger runs 20 min here
  cols: 7, rows: 9,
  saveKey: 'merge-stories:wickham-green',
  sosTimer: false,       // kitchen timers are bought, never handed out (one comes free from a quest)
};

const CHAINS = {
  P:{name:'Herbs', items:[
    {e:'🌱',n:'Seedling'},{e:'🌿',n:'Sprig of Sage'},{e:'🍃',n:'Bunch of Mint'},{e:'🌼',n:'Pot of Chamomile'},
    {e:'💐',n:'Herb Posy'},{e:'🍄',n:'Fairy Toadstool'},{e:'🎄',n:'Little Potted Fir'}]},
  F:{name:'Woollies', items:[
    {e:'🧶',n:'Ball of Wool'},{e:'🧦',n:'Woolly Sock'},{e:'🧤',n:'Mittens'},{e:'🧣',n:'Knitted Scarf'},
    {e:'👢',n:'Witch’s Boots'},{e:'🧥',n:'Starry Cloak'},{e:'👜',n:'Carpet Bag'}]},
  T:{name:'Baking', items:[
    {e:'🌾',n:'Sack of Flour'},{e:'🥚',n:'Fresh Egg'},{e:'🧈',n:'Pat of Butter'},{e:'🍞',n:'Cottage Loaf'},
    {e:'🥨',n:'Pretzel Knot'},{e:'🥧',n:'Mince Pie'},{e:'🎂',n:'Midwinter Cake'}]},
  L:{name:'Spellcraft', items:[
    {e:'🕯️',n:'Candle'},{e:'🪶',n:'Raven Feather'},{e:'🧿',n:'Protective Charm'},{e:'🔮',n:'Crystal Ball'},
    {e:'🪄',n:'Wand'},{e:'📜',n:'Spell Scroll'}]},
  E:{name:'Witch’s Brew', type:'boost', items:[
    {e:'🍵',n:'Nettle Tea'},{e:'☕',n:'Hot Cocoa'},{e:'🍯',n:'Honey Pot'},{e:'🍮',n:'Treacle Pudding'},{e:'🍾',n:'Elderflower Fizz'}]},
  C:{name:'Coins', type:'res', claim:'coins', items:[
    {e:'🪙',n:'Penny',v:1},{e:'💷',n:'Pound Note',v:5},{e:'👛',n:'Purse',v:12},{e:'💰',n:'Money Bag',v:30},{e:'💎',n:'Witch’s Hoard',v:75}]},
  X:{name:'Cheer', type:'res', claim:'xp', items:[
    {e:'👍',n:'Nod',v:1},{e:'🙌',n:'Cheer',v:3},{e:'🎉',n:'Hooray',v:8},{e:'🎊',n:'Celebration',v:20},{e:'🏆',n:'Village Cup',v:50}]},
  N:{name:'Wonder', type:'res', claim:'points', items:[
    {e:'✨',n:'Glimmer',v:1},{e:'💫',n:'Twinkle',v:3},{e:'🌠',n:'Shooting Star',v:7},{e:'🌌',n:'Starry Sky',v:16}]},
  H:{name:'Time Skips', type:'res', claim:'skip', items:[{e:'⏳',n:'Hourglass',v:15},{e:'⌛',n:'Sand Timer',v:60},{e:'🗓️',n:'Calendar Page',v:240}]},
  /* rare chains: each generator's occasional bonus drop */
  B:{name:'Lucky Charms', rare:true, items:[{e:'🍀',n:'Four-Leaf Clover'},{e:'🐞',n:'Ladybird Brooch'},{e:'🌈',n:'Rainbow in a Jar'},{e:'🦄',n:'Unicorn Figurine'}]},
  K:{name:'Heirlooms', rare:true, items:[{e:'🪡',n:'Silver Needle'},{e:'🗝️',n:'Skeleton Key'},{e:'💍',n:'Moonstone Ring'},{e:'🪆',n:'Nesting Doll'}]},
  R:{name:'Sweet Treats', rare:true, items:[{e:'🍬',n:'Humbug'},{e:'🍪',n:'Gingerbread Witch'},{e:'🧁',n:'Fairy Cake'},{e:'🍫',n:'Box of Truffles'}]},
  /* left out of every order on purpose: the ending invites you to finish it */
  W:{name:'Mabel’s Spell Jars', rare:true, items:[{e:'🫙',n:'Old Spell Jar'},{e:'🧴',n:'Cloudy Potion'},{e:'⚗️',n:'Bubbling Alembic'},
    {e:'🎠',n:'The Fair in a Jar', secret:true, loreTitle:'Mabel’s 1979 Spell',
     lore:'The whole 1979 summer fair, bottled: the carousel, the coconut shy, the brass band, and a girl in a yellow dress with a ladybird brooch. Mabel’s spell never made anyone forget the fair. It kept it safe in a jar, for a grey day. Nobody ever opened the jar. Until now.'}]},
  /* the story chain: the clues to who hexed Wickham Green */
  M:{name:'The Clues', story:true, items:[
    {e:'🐾',n:'Pawprinted List', lore:'A shopping list in green ink: milk, sardines, “more sardines”. Across the bottom, a pawprint. Probably nothing.'},
    {e:'🖋️',n:'Green-Ink Pen', lore:'Agatha’s fountain pen, still full and still wet. She takes it everywhere. Odd that she didn’t take it to Scarborough.'},
    {e:'🥫',n:'Tin of Dandelion Tea', lore:'Agatha’s dandelion tea, the tin she calls “pond water” and keeps for guests she doesn’t like. Somebody opened it this week, had one sip and put the lid back in disgust.'},
    {e:'🎫',n:'Unused Train Ticket', lore:'Wickham Green to Scarborough, the 7:15, on the morning the hex began. Never punched.'},
    {e:'🧹',n:'Agatha’s Broom', lore:'Leaning by the back door with frost on its bristles. Brooms don’t go by train. Wherever Agatha went, she walked.'},
    {e:'📃',n:'The Torn Page', lore:'The missing page from Mabel’s Hexbook: “A Muddle, to bring folk together. Small things go gently wrong until the whole village puts them right as one.” Underneath, in green ink: “P.S. Remember to turn back afterwards.”'},
    {e:'🏮',n:'Agatha’s Lantern', lore:'Agatha’s lantern from the last Lantern Night, twenty years ago, unlit ever since. There’s a new candle in it, and a label in green ink: “For whoever comes.”'}]},
  /* kitchen timers: drag onto a generator to refill it straight away */
  ET:{name:'Kitchen Timers', items:[{e:'⏲️',n:'Kitchen Timer'}]},
  /* doorstep parcels (Merge Mansion chests): free taps, then gone. Two unopened ones merge into a bigger one. */
  Q:{name:'Doorstep Parcels', gen:true, items:[
    {e:'📦',n:'Doorstep Parcel', free:true, uses:6, drop:[['C',1,30],['E',1,12],['X',1,20],['P',1,10],['F',1,10],['N',1,8],['V',1,6]]},
    {e:'📫',n:'Post Sack', free:true, uses:14, drop:[['C',1,22],['C',2,12],['E',1,12],['E',2,4],['X',1,14],['N',1,5],['V',1,8],['H',1,8],['X',2,2]]}]},
  /* time chargers: the grandfather clock throws off shards that merge up into chargers */
  V:{name:'Time Chargers', items:[
    {e:'🕐',n:'Charger Shard'},{e:'🕒',n:'Shard Pair'},{e:'🕕',n:'Shard Cluster'},{e:'🕘',n:'Charger Core'},
    {e:'⏱️',n:'Small Time Charger',hours:2},{e:'⏰',n:'Medium Time Charger',hours:4},{e:'⌚',n:'Big Time Charger',hours:8},{e:'🌀',n:'Huge Time Charger',hours:16}]},
  gC:{name:'Grandfather Clock', gen:true, main:'V', items:[
    {e:'🕰️',n:'Grandfather Clock', charges:8, rechargeMs:240000, drop:[['V',1,85],['V',2,15]]},
    {e:'⛪',n:'Church Clock', charges:10, rechargeMs:200000, drop:[['V',1,60],['V',2,30],['V',3,10]]}]},
  /* the cauldron: give it something you're done with and it gives you a glimmer of wonder */
  Z:{name:'The Cauldron', gen:true, items:[{e:'🫕',n:'Mabel’s Cauldron', want:true, wants:[['F',1],['F',2],['P',1],['P',2],['T',1],['T',2]], gives:'N', count:1}]},
  /* Agatha's spellbook (EVENT.deck) */
  TR:{name:'Agatha’s Spellbook', gen:true, deck:true, items:[{e:'📖',n:'Agatha’s Spellbook'}]},
  /* generators */
  gD:{name:'Window Box', gen:true, main:'P', rare:'B', items:[
    {e:'🪴',n:'Window Box', charges:24, rechargeMs:60000, drop:[['P',1,75],['P',2,10],['B',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🌻',n:'Herb Garden', charges:20, rechargeMs:75000, drop:[['P',1,44],['P',2,28],['P',3,10],['B',1,9],['B',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏡',n:'Cottage Garden', charges:16, rechargeMs:90000, drop:[['P',1,22],['P',2,30],['P',3,22],['P',4,6],['B',1,8],['B',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gS:{name:'Knitting Basket', gen:true, main:'F', rare:'K', items:[
    {e:'🧺',n:'Knitting Basket', charges:24, rechargeMs:60000, drop:[['F',1,75],['F',2,10],['K',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🧵',n:'Spinning Wheel', charges:20, rechargeMs:75000, drop:[['F',1,44],['F',2,28],['F',3,10],['K',1,9],['K',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🐑',n:'The Wickham Flock', charges:16, rechargeMs:90000, drop:[['F',1,22],['F',2,30],['F',3,22],['F',4,6],['K',1,8],['K',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gT:{name:'Shopping Basket', gen:true, main:'T', rare:'R', items:[
    {e:'🛒',n:'Shopping Basket', charges:24, rechargeMs:60000, drop:[['T',1,75],['T',2,10],['R',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🚚',n:'Grocer’s Van', charges:20, rechargeMs:75000, drop:[['T',1,44],['T',2,28],['T',3,10],['R',1,9],['R',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏪',n:'Odette’s Bakery', charges:16, rechargeMs:90000, drop:[['T',1,22],['T',2,30],['T',3,22],['T',4,6],['R',1,8],['R',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gL:{name:'Curio Jar', gen:true, main:'L', rare:'W', items:[
    {e:'🏺',n:'Curio Jar', charges:24, rechargeMs:60000, drop:[['L',1,75],['L',2,10],['W',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'⛺',n:'Fortune Tent', charges:20, rechargeMs:75000, drop:[['L',1,44],['L',2,28],['L',3,10],['W',1,9],['W',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏰',n:'Thistlewood Tower', charges:16, rechargeMs:90000, drop:[['L',1,22],['L',2,30],['L',3,22],['L',4,6],['W',1,8],['W',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gM:{name:'Magnifying Glass', gen:true, main:'M', rare:'X', items:[
    {e:'🔍',n:'Magnifying Glass', charges:24, rechargeMs:60000, drop:[['M',1,80],['M',2,8],['X',1,7],['C',1,5],['N',1,5]]},
    {e:'🗃️',n:'Evidence Box', charges:20, rechargeMs:75000, drop:[['M',1,50],['M',2,26],['M',3,10],['X',1,8],['X',2,3],['C',1,3],['N',1,5]]},
    {e:'🏛️',n:'Village Museum', charges:16, rechargeMs:90000, drop:[['M',1,26],['M',2,30],['M',3,20],['M',4,6],['X',1,8],['X',2,4],['C',1,2],['N',1,6]]}]},
  gK:{name:'The Old Kettle', gen:true, main:'E', items:[
    {e:'🫖',n:'The Old Kettle', free:true, charges:3, rechargeMs:480000, drop:[['E',1,70],['E',2,25],['E',3,5]]}]},
};

/* board: 9 rows × 7. Bottom three rows open at the start; each chapter clears more of Agatha's boxes */
const LAYOUT = [
  'bM4 bF5 bC3 bP5 bgT1 bL4 bM3',   // zone 3: opens chapter 4
  'bP3 wM2 bT4 bgM1 bF2 wL2 bX2',
  'bM2 bL3 bgD1 bF4 bT3 bgL1 bP4',  // zone 2: opens chapter 3
  'wM1 bQ1 bT1 bP2 wL1 bF3 bM1',
  'bF3 bP2 bL1 bgS1 bT2 bQ1 bF1',   // zone 1: opens chapter 2
  'wT1 bL2 bP1 wE2 bF2 wT2 bP3',
  'bP1 bgT1 wP1 bF2 wF1 bQ1 bT1',   // zone 0: the shop counter
  'wF2 oP1 o. o. o. oF1 wP2',
  'oE1 ogD1 o. o. o. ogS1 oE1',
];

const CAST = {
  N:{name:'', av:''},
  G:{name:'Pudding', av:'🐈‍⬛'},
  T:{name:'Agatha (the cat)', av:'🐈‍⬛'},   // after the reveal
  C:{name:'Constable Pickering', av:'🚲'},
  D:{name:'Odette', av:'🥖'},
  M:{name:'Mabel', av:'👵'},
  A:{name:'Great-Aunt Agatha', av:'🧙‍♀️'},
  O:{name:'Lantern Night', av:'🌟'},
  F:{name:'A postcard', av:'✉️'},
  S:{name:'Mabel’s Swap Shelf', av:'🏷️'},
};

/* One question runs through every chapter: who hexed Wickham Green? Each chapter clears a suspect and adds a clue.
   Answer: Agatha, who never left. She cast a Muddle to bring the village back together for Lantern Night,
   and has spent the week as her own cat, watching. */
const CHAPTERS = [
  { title:'Snow Falling Up', zone:0, gifts:[],
    intro:[
      ['N','Wickham Green, the week before Midwinter. You step off the last bus with a suitcase and a borrowed key, and the snow is falling the wrong way: up off the pavements, slow and glittering, into a clear night sky.'],
      ['N','Thistlewood’s Teas & Small Magics sits on the corner of the green with every light on. A note in green ink is pinned to the door.'],
      ['N','“Dearest, I’ve gone to my sister’s in Scarborough for Midwinter. Mind the shop. Feed Pudding. Do NOT let him tell you he’s already been fed. Love, Great-Aunt Agatha.”'],
      ['N','Inside, a large black cat is sitting on the counter, exactly where the note said he shouldn’t.'],
      ['G','I have not been fed. Hello. I’m Pudding. Yes, I talk; all of Agatha’s cats do. No, you’re not dreaming.'],
      ['G','Something’s happened to the village. Everything has gone gently wrong. Make yourself useful, and I’ll explain over supper. Mine first.'],
      ['N','<em>• Tap the 🪴 window box or 🧺 knitting basket twice to make things<br>• Drag matching items together to merge<br>• Fill orders to mind the shop</em>'],
    ],
    outro:[
      ['N','A knock at the door. A tall young woman in a cycling cape and a constable’s helmet comes in, holding a notebook with both hands as if it might escape.'],
      ['C','Constable Wren Pickering, Wickham Green’s only police officer. Somebody has hexed this village, and I intend to find out who.'],
      ['C','Snow falling upwards. Every kettle in the village singing sea shanties. The church bell ringing on the hour, in a key nobody can name. That isn’t weather. That’s a hex.'],
      ['C','And in Midwinter week, of all weeks. There used to be a Lantern Night on the green at Midwinter. Nobody’s bothered for years, mind.'],
      ['N','She writes a question at the top of a clean page, in capitals, and underlines it twice: WHO HEXED WICKHAM GREEN?'],
      ['G','<em>(Pudding takes a great interest in the window.)</em>'],
    ]},
  { title:'The Usual Suspects', zone:1, gifts:[['gL',1],['gK',1],['ET',1]],
    intro:[
      ['C','I’ve made a list of suspects. It’s quite short. Wickham Green has two witches, not counting your great-aunt, who is in Scarborough.'],
      ['C','Number one: Odette Moss, from the bakery. She was seen on the green at dawn, chanting at a loaf.'],
      ['C','Number two: Mabel Thorne, at the village hall. She owns an actual Hexbook, and she’s been suspiciously cheerful.'],
      ['G','Agatha’s curio jar and her old kettle are in your gifts. Take them: we’ll need them. <em>(Tea from the 🫖 kettle isn’t for drinking. Drop it on a generator and it finds rare things more often.)</em>'],
      ['G','And here’s Agatha’s spare kitchen timer. Drop it on a resting generator and it’s ready again at once. She only ever keeps the one; any more, you buy at the till.'],
    ],
    outro:[
      ['D','It was a rising spell! For bread! I’m doing Mrs Thistlewood’s correspondence course, and I’m only on lesson four!'],
      ['N','Odette shows you her homework, written in pencil in round, careful letters. The spell makes dough rise. It made a great deal of dough rise. It did nothing at all to the snow.'],
      ['C','So it isn’t her. Which is a relief, because her custard tarts are the only thing keeping this investigation going.'],
      ['G','The hex is old-fashioned, anyway. Very neat work. You don’t see that sort of thing any more.'],
      ['C','How would a cat know that?'],
      ['G','<em>(Pudding becomes very busy washing behind one ear.)</em>'],
    ]},
  { title:'The Hexbook', zone:2, gifts:[['gM',1],['Z',1]],
    intro:[
      ['N','Mabel Thorne runs the Swap Shelf at the village hall: bring something, take something, and stay for a cup of tea whether you wanted one or not.'],
      ['M','A hex? Me? Darling, I haven’t cast a spell since 1979. The summer fair. My spell was meant to make it unforgettable.'],
      ['M','Nobody remembers it at all. Not one person. So I stopped.'],
      ['C','I’m lending you my magnifying glass. Search the shop and bring me anything odd. And Mrs Thorne says you’re to have her old cauldron.'],
      ['N','<em>• 🔍 The magnifying glass: tap it to search the shop for clues<br>• 🫕 The cauldron: feed it what you’re done with, and it gives you a glimmer of wonder</em>'],
    ],
    outro:[
      ['N','Mabel lets you look through her Hexbook. Near the back, one page has been torn out, neatly, along the stitching.'],
      ['N','The page before it is about weather. The page after it is about getting along with neighbours. On the little stub that’s left, there’s one word in green ink: “Muddle”.'],
      ['M','Green ink. There’s only one witch in Wickham Green who writes in green.'],
      ['C','Which clears you, Mrs Thorne. You write in violet. You wrote me a very stern letter about my bicycle bell in violet.'],
      ['C','But Mrs Thistlewood is in Scarborough.'],
      ['N','Everyone turns to look at Pudding. Pudding has left the room.'],
    ]},
  { title:'Postmarks', zone:3, gifts:[['E',2]],
    intro:[
      ['C','I had a postcard from Mrs Thistlewood this morning. “Having a lovely time. The sea is very wet.”'],
      ['C','Postmark: Wickham Green, Tuesday. She never left.'],
      ['N','So where is she? Not in her bedroom, not in the cellar, not at Mabel’s. Pickering searches the shop twice and the cat once.'],
      ['C','<em>(She turns to you with sudden suspicion.)</em> You arrived on the very day the hex began.'],
      ['G','Oh, sit down, Wren. They can barely work the kettle.'],
    ],
    outro:[
      ['N','Under the blanket in Pudding’s basket, you find a pair of reading spectacles with green ink on the hinges.'],
      ['N','Beside them is a half-written postcard, “Having a lovely time, the sea is very—”, in handwriting that wobbles as if someone held the pen in their mouth.'],
      ['N','Pudding is sitting very still, the way cats do when they hope the furniture will hide them.'],
      ['G','…I can explain.'],
    ]},
  { title:'The Cat’s Out of the Bag', zone:null, gifts:[['E',3],['gC',1]],
    intro:[
      ['G','Oh, for goodness’ sake. Yes. It’s me. It’s Agatha.'],
      ['N','The cat sits up straighter, and for a moment, in the lamplight, you can see her: spectacles, cardigan, and a look that has told off three generations of Thistlewoods.'],
      ['C','Mrs Thistlewood! You’re a cat!'],
      ['T','Well spotted, Constable. They’ll make you a sergeant.'],
      ['M','Agatha Thistlewood. Did you hex the whole village and then turn yourself into a cat to watch?'],
      ['T','It isn’t a hex, Mabel. It’s a Muddle. There’s a difference, and you know it.'],
      ['C','Then where’s the real Pudding?'],
      ['T','At the vicarage, being spoiled rotten. He sends his regards.'],
      ['N','<em>(A 🕰️ grandfather clock is in your gifts. It makes time charger shards: merge them up, switch one on, and nearby generators recharge twice as fast.)</em>'],
    ],
    outro:[
      ['T','There hasn’t been a Lantern Night on the green for twenty years. Everyone got busy. Mabel stopped casting, Odette stopped asking, and people stopped knocking on each other’s doors.'],
      ['T','So I cast a Muddle. Small things go wrong until the whole village puts them right together, and it only lifts when every lantern on the green is lit at once.'],
      ['T','But if I’d stayed, everyone would have knocked on my door and said “Agatha, fix it”, and nobody would have knocked on each other’s. So I went to Scarborough. On paper.'],
      ['T','And somebody had to keep an eye on things. Cats see everything, and nobody ever asks a cat to sort anything out.'],
      ['M','And why send for a relative from the city?'],
      ['T','Because a newcomer knocks on every door, Mabel. Somebody had to start it.'],
      ['D','So the snow, and the kettles, and the bell…'],
      ['T','All small enough to fix, and big enough to notice. I’m rather proud of the bell.'],
      ['N','Nobody quite knows what to say to that. Then Odette, very quietly, starts counting lanterns.'],
    ]},
  { title:'Lantern Night', zone:null, gifts:[['E',3]],
    intro:[
      ['N','Midwinter’s Eve. The whole village comes out onto the green with lanterns: jam jars, tin cans, paper globes, and one enormous carriage lamp from the vicarage.'],
      ['C','I put up notices. Nobody read them, but everybody came anyway.'],
      ['M','Someone has to light them all at once. That needs a proper witch.'],
      ['D','Mrs Thorne, you are a proper witch.'],
      ['M','I haven’t cast a spell in forty-seven years, dear.'],
      ['T','Then you’re well rested.'],
    ],
    outro:[
      ['N','Mabel holds up Agatha’s lantern, says one small word, and every lantern on Wickham Green lights at once.'],
      ['N','The snow stops, thinks about it, and begins to fall the right way: down, soft and slow, onto everyone’s hats.'],
      ['N','The kettles stop singing shanties. The church bell finds its key. Two neighbours who haven’t spoken since a hedge dispute in 2009 are sharing a mince pie.'],
      ['N','Agatha, who has been riding on your shoulder for the best view, stretches, and grows, and is suddenly a small woman in spectacles and a cardigan, still with whiskers.'],
      ['A','The whiskers will go in a day or two. Probably. I’ve rather got used to them.'],
      ['A','Thank you, dear. You helped everyone with one small thing after another, and somewhere along the way they started helping each other. That was the whole spell.'],
      ['M','Same time next year, Agatha?'],
      ['A','Every year, Mabel.'],
      ['N','The shop is yours for as long as you want to stay. Merge as long as you like.'],
      ['A','Oh, and one more thing. Mabel never did find out what her 1979 spell really did. Her old spell jars still turn up in my curio jar. Merge one all the way up and see.'],
    ]},
];

/* orders. Left Luggage's order sizes; Mabel (ids 200+) needs Swap Shelf swaps; cards:n needs spells cast.
   Every order asks for things you could reasonably carry over to a friend. */
const TASKS = [
  // ch1 — snow falling up
  {ch:0, who:'G', need:[['F',2]], coins:8, say:'Fetch me a woolly sock from the basket. Not for wearing. I sleep in it.', beat:['G','Perfect. Now nobody sit on me.']},
  {ch:0, who:'D', need:[['P',2]], coins:8, say:'Hello! You must be Mrs Thistlewood’s relative. Could I have a sprig of sage? My bread keeps coming out… loud.', beat:['D','Thank you! I’m Odette, from the bakery. If anything rises unexpectedly, it wasn’t me.']},
  {id:200, side0:1, ch:0, who:'M', need:[['P',2],['F',1]], coins:8, say:'Hello, dear. I’m Mabel Thorne, from the Swap Shelf at the village hall. Would you bring me a sprig of sage and a ball of wool? People bring me what they don’t need, and I find it someone who does.', beat:['M','Lovely. Agatha always said you’d be useful. Mind you, Agatha says a great many things.'], more:[['M','The Swap Shelf never closes. Bring me anything you can spare, any time. I pay in coins and, now and then, a little glimmer of wonder.'],['G','She pays better than Agatha. Don’t tell either of them I said so.'],['N','<em>(Mabel’s Swap Shelf is open. Her orders never run out: swap anything you can spare for coins and glimmers.)</em>']]},
  {ch:0, who:'C', need:[['P',3]], coins:10, say:'(A notice comes through the letterbox.) “NOTICE: Owing to unusual weather, all shops are asked to keep mint tea ready for persons in shock. Please bring one bunch of mint to the police house. — W. Pickering, Constable.”', beat:['C','“NOTICE: Mint received. Persons in shock are now calmer. Investigation to follow. — W.P.”']},
  {ch:0, who:'G', need:[['T',1],['F',2]], gifts:[['TR',1]], coins:8, say:'Bring me a sack of flour and a woolly sock, and I’ll show you where Agatha keeps her spellbook. A shop full of magic, and you’re making the tea by hand. Honestly.', beat:['G','There: Agatha’s spellbook. Tap it whenever you want to cast a spell.'], more:[['G','Every spell works once for each witch. After that it’s yours, like a recipe you know by heart.']]},
  {ch:0, who:'G', after:true, cards:1, need:[['T',2],['F',3]], coins:12, say:'Cast your first spell, then bring me an egg and a pair of mittens. The mittens are for you. The egg is for me. Don’t argue with a cat about eggs.', beat:['G','One spell, and very nicely done. Agatha’s first one set fire to her own hat.']},
  // ch2 — the usual suspects
  {ch:1, who:'G', need:[['L',2]], coins:12, say:'Could you find me a raven feather from the curio jar? Agatha writes her spells with one. Pens are for shopping lists.', beat:['G','Lovely. Now don’t write anything with it. It’s very easily excited.']},
  {ch:1, who:'C', need:[['P',4]], coins:14, say:'“NOTICE: Suspect Odette Moss is to be interviewed. The officer requires a pot of chamomile, for calm. Her calm, not mine. — W.P.”', beat:['C','“NOTICE: Interview conducted. Suspect cried. So did the officer. Custard tarts were involved. — W.P.”']},
  {ch:1, who:'D', need:[['F',4]], coins:12, say:'Could you bring me a scarf? It’s freezing in the bakery: the snow keeps going up the chimney instead of down it.', beat:['D','Oh, it’s lovely. I’ll knit you one back. I can’t knit. I’ll learn.']},
  {id:201, ch:1, who:'M', sales:3, need:[['F',3]], coins:12, say:'Make three swaps at my shelf, dear, and find a pair of mittens for the lost-and-found box. Everyone in this village has one mitten. Nobody has two.', beat:['M','Three swaps, and Mr Ashby from the post office has two matching mittens for the first time since 1998. He wept.'], more:[['G','He did not weep.'],['M','He welled up, Pudding.']]},
  {ch:1, who:'G', cards:3, need:[['T',3],['L',1]], coins:14, say:'Cast three spells, then bring me a pat of butter and a candle. Butter for the cat, candle for the spell. That’s the proper order.', beat:['G','Three spells. You’re getting the hang of it. You hold the book just the way she does.']},
  {ch:1, who:'C', need:[['P',4],['K',2]], coins:16, say:'“NOTICE: A skeleton key has been found in the snow. Please bring it to the officer, with a pot of chamomile. The key is evidence. The chamomile is for the officer, who has been up all night. — W.P.”', beat:['N','The key has a label in green ink: “Back door, in case I’m out.” It fits the back door of the shop.']},
  {x:1, ch:1, who:'D', need:[['F',4],['L',3]], coins:14, say:'Could you bring me a scarf and a protective charm? I’m going to try my spell again, properly this time: wrapped up warm, with a charm in my pocket.', beat:['D','It rose! Only the bread! Nothing else rose at all!']},
  // ch3 — the hexbook
  {ch:2, who:'G', need:[['M',2]], coins:16, say:'There’s a green fountain pen among the constable’s evidence. Bring it here. That’s Agatha’s, and she never goes anywhere without it.', beat:['G','Still full. Still wet. She took the 7:15 to Scarborough on Tuesday, apparently, and left her favourite pen behind.'], more:[['C','Is that suspicious?'],['G','<em>(Pudding says nothing, with great dignity.)</em>']]},
  {ch:2, who:'D', need:[['L',4],['R',2]], coins:18, say:'Could you bring me a crystal ball and a gingerbread witch? I want to look for whoever really did it, and Mrs Thorne says nobody should scry on an empty stomach.', beat:['D','I can see… a cat. Oh, no, it’s the window. Never mind.']},
  {ch:2, who:'C', need:[['F',5]], coins:18, say:'“NOTICE: Footprints in the snow lead from the shop to nowhere. Please bring a pair of witch’s boots, for comparison. — W.P.”', beat:['C','“NOTICE: The boots do not match. The footprints are small and round, with four toes. Investigation ongoing. — W.P.”']},
  {id:202, ch:2, who:'M', sales:4, need:[['B',2]], coins:18, say:'Four more swaps, dear, and find me a ladybird brooch. I had one at the 1979 fair. I don’t remember the fair, but I remember the brooch.', beat:['M','Four swaps, and the brooch, look. I wore it with a yellow dress, I think. I wish I could remember the rest.'], more:[['G','Nobody remembers that fair. Not even the people who ran the coconut shy.']]},
  {ch:2, who:'G', cards:6, need:[['M',3]], coins:20, say:'Cast six spells, then fetch the tin of dandelion tea from the evidence. Agatha keeps it for guests she doesn’t like.', beat:['G','Somebody opened it this week, had one sip and put it back in disgust. I’d know that disgust anywhere.']},
  {ch:2, who:'C', need:[['P',5]], coins:18, say:'“NOTICE: The investigation is moving to the village hall, which smells of old spells. Please bring a herb posy. — W.P.”', beat:['C','“NOTICE: The village hall now smells of rosemary and suspicion. — W.P.”']},
  {x:1, ch:2, who:'G', need:[['P',5],['B',2]], coins:20, say:'A herb posy and a ladybird brooch, please. Agatha always leaves one on Mabel’s doorstep at Midwinter. Somebody has to.', beat:['G','There. Mabel will think it came from Agatha. Which it did, in a manner of speaking.']},
  // ch4 — postmarks
  {ch:3, who:'G', need:[['M',4]], coins:22, say:'The constable has found a train ticket. Bring it here before she gets ideas.', beat:['G','The 7:15 to Scarborough. Never punched.'], more:[['C','So she never got on the train!'],['G','Or she missed it. People miss trains. It happens to the best of us.']]},
  {ch:3, who:'D', need:[['T',5],['K',3]], coins:22, say:'Could you bring me a pretzel knot and a moonstone ring? Mrs Thorne says a ring will find what’s lost. The pretzel is for luck. It’s a bakery thing.', beat:['D','The ring is spinning on the counter… it’s pointing at Pudding. That can’t be right.'], more:[['G','<em>(Pudding knocks the ring onto the floor.)</em>']]},
  {ch:3, who:'C', need:[['F',5],['P',6]], coins:22, say:'“NOTICE: The four-toed footprints end in a ring of toadstools. Please bring a pair of boots and a fairy toadstool, so the officer can stand in the ring and think. — W.P.”', beat:['C','“NOTICE: The officer stood in the fairy ring. The officer now knows the words to three sea shanties. No further progress. — W.P.”']},
  {id:203, ch:3, who:'M', sales:5, need:[['L',3]], coins:22, say:'Five more swaps, dear, and a protective charm. I’m thinking about casting again. Not yet. But I’d like a charm in my pocket while I think about it.', beat:['M','Five swaps. I haven’t said that out loud in forty-seven years: that I’d like to cast again.'], more:[['G','You say it to Agatha every Midwinter.'],['M','Well, Agatha isn’t here, is she?'],['G','<em>(Pudding coughs.)</em>']]},
  {ch:3, who:'G', cards:10, need:[['M',5]], coins:26, say:'Cast ten spells, then bring me Agatha’s broom from the evidence.', beat:['G','Frost on the bristles. Brooms don’t go by train. Wherever she went, she walked.'], more:[['C','Or flew.'],['G','Not in this weather. She isn’t daft.']]},
  {ch:3, who:'C', need:[['B',3],['F',6]], coins:20, say:'“NOTICE: A rainbow has been found in a jar outside the post office. Rainbows are not permitted in jars. Please bring the jar, and a starry cloak for the officer to look official in. — W.P.”', beat:['N','The rainbow is perfectly happy in its jar. The label, in green ink, says: “To cheer up the post office. — A.”']},
  {x:1, ch:3, who:'D', need:[['T',6],['K',3]], coins:24, say:'A mince pie and a moonstone ring, please! I’m going to ask Mrs Thorne to teach me, properly. The ring is to say thank you. The pie is so she says yes.', beat:['D','She said yes! She said it with her mouth full, but she said it.']},
  // ch5 — the cat's out of the bag
  {ch:4, who:'T', need:[['T',6],['L',5]], coins:28, say:'Well, now you know. Bring me a mince pie and a wand. I’ve been a cat for a week, and I’d like something that isn’t sardines.', beat:['T','Bliss. The wand is in case I need to turn back in a hurry. I don’t, yet. I’m not finished.']},
  {ch:4, who:'C', need:[['F',6],['L',6]], coins:30, say:'“NOTICE: Lantern Night is reinstated, by order. The officer requires a starry cloak and a spell scroll, to read out the old rules. — W.P.”', beat:['C','“NOTICE: Rules read aloud. Rule one: everybody comes. There is no rule two. — W.P.”']},
  {ch:4, who:'D', need:[['M',5],['R',3]], coins:30, say:'Mrs Thistlewood, may I borrow your broom? I want to sweep the green for Lantern Night. And could I have a fairy cake, for being brave?', beat:['T','Sweep, dear. Don’t fly. You’re on lesson four.']},
  {id:204, ch:4, who:'M', sales:6, need:[['P',6]], coins:30, say:'Six more swaps, dear, and a fairy toadstool. That’s the last of the old stock. I’m clearing the shelf to make room for lanterns.', beat:['M','There. Empty. Forty-seven years of other people’s odds and ends, all gone to someone who wanted them.'], more:[['M','Agatha, you old so-and-so. You could have just asked us to help.'],['T','I did, Mabel. Every Midwinter. You all said “next year”.'],['M','…We did, didn’t we.']]},
  {ch:4, who:'T', cards:15, need:[['P',7],['K',3]], coins:30, say:'Cast fifteen spells, then bring me a little potted fir and the moonstone ring. The fir is for the green. The ring is a thank-you for Mabel, for lending hers to Odette all week.', beat:['T','Give it to her on Lantern Night. She’ll pretend not to cry. We all will.']},
  {x:1, ch:4, who:'T', need:[['F',6],['T',6]], coins:30, say:'A starry cloak and a mince pie. Not for me: for Wren. She’s been out in the snow all day putting up notices nobody reads.', beat:['C','Thank you. I’ve decided not to arrest the cat.']},
  // ch6 — lantern night
  {ch:5, who:'T', need:[['T',7],['R',4]], coins:34, say:'Bring a midwinter cake and a box of truffles to the green. Lantern Night needs cake. That isn’t a rule. It’s just true.', beat:['T','Wonderful. Now nobody touch it until the lanterns are lit. Especially Wren.']},
  {ch:5, who:'T', need:[['M',6]], coins:34, say:'Bring me the torn page. It’s time Mabel had it back.', beat:['T','“A Muddle, to bring folk together.” I meant to cast it for twenty years. I just needed someone to come.'], more:[['M','You wrote yourself a reminder to turn back.'],['T','I’m seventy-eight, Mabel. I write reminders to remember my reminders.']]},
  {ch:5, who:'D', need:[['F',7],['B',4]], coins:34, say:'Could you bring a carpet bag and the unicorn figurine? Mrs Thorne is giving me my first proper witch’s bag, and the unicorn is going in it, for luck. And because I like it.', beat:['D','Lesson five, here I come!']},
  {x:1, ch:5, who:'C', need:[['L',6],['R',4]], coins:34, say:'“NOTICE: The investigating officer requires one spell scroll and one box of truffles. The truffles are evidence. — W.P.”', beat:['C','“NOTICE: The evidence has been eaten. Case closed. — W.P.”']},
  {ch:5, who:'O', cards:22, need:[['M',7]], coins:50, say:'Every lantern on the green is ready. Cast the last of Agatha’s spells, and carry her old lantern out to the middle of the green.'},
];

/* Wonder: points from glimmers unlock rewards and, every third, a postcard from Agatha. It runs to the end of the story. */
const PASS=[
  {pts:12, rw:[['E',2]]},
  {pts:25, rw:[['H',1]]},
  {pts:37, ch:1, rw:[['C',2],['X',2]]},
  {pts:50, rw:[['E',3]]},
  {pts:62, rw:[['gD',2]]},
  {pts:75, ch:2, rw:[['H',2]]},
  {pts:87, rw:[['E',3],['C',3]]},
  {pts:100, rw:[['gS',2]]},
  {pts:112, ch:4, rw:[['H',2]]},
  {pts:125, rw:[['E',4]]},
  {pts:137, rw:[['gT',2]]},
  {pts:150, ch:4, rw:[['H',2],['X',3]]},
  {pts:165, rw:[['E',4],['C',3]]},
  {pts:182, rw:[['H',3]]},
  {pts:200, ch:5, rw:[['E',5],['C',4]]},
];
/* postcards 1–2 can arrive before the reveal (gated to chapters 2 and 3); 3–5 only after it */
const FELIX=[
  [['N','Tucked into the reward is a postcard of a seaside pier and a very blue sea.'],['F','“Dearest, Scarborough is lovely. The sea is very wet. Do keep Pudding off the counter: he thinks he owns the place. Love, A.”']],
  [['F','“Dearest, the guest house does a lovely kipper. Please tell Mabel her hat is on crooked again. Love, A.”'],['M','<em>(Mabel straightens her hat, then stops.)</em> How would she know that from Scarborough?']],
  [['F','A note on the counter, in very wobbly green ink: “Dearest, no more postcards. Paws are hopeless with a pen, and the postman was starting to look at me oddly. Love, A. (the cat)”']],
  [['F','Another note: “Things I have learned as a cat: sardines are better than they look; Wren talks to herself while she investigates; Mabel hums when she thinks nobody is listening. I should have tried this years ago. — A.”']],
  [['F','“Last note, dear. When the lanterns are lit, look around the green, not up at the sky. The magic is never in the lanterns. — A.”'],['T','<em>(Agatha pretends she didn’t write it. She did. Her paws are green.)</em>']],
];
const MOON_NOTES=[
  [['N','Pudding bats the glimmer across the counter.'],['G','Wonder comes in glimmers. Don’t go chasing it. Sit still and it lands on you.']],
  [['G','A twinkle. That’s wonder that has noticed you noticing it.']],
  [['G','A shooting star. Make a wish. Not out loud, and not to me. I’m a cat; I’d only tell Mabel.']],
  [['G','A whole starry sky. You only see one of these once you’ve stopped hurrying.']],
];
const P2={ shopName:'The Shop Till', shopBlurb:'Agatha’s stock, at Agatha’s prices. Spells cost coins too, so keep some back' };
const SHOP_ITEMS=[
  {id:'ET', item:['ET',1], price:{base:35, mult:1.3, max:150}, what:'Refills one generator. Drag it onto the one you need. Dearer each time, up to 150'},
  {id:'H1', item:['H',1], price:60, what:'Skips 15 minutes on every generator and the kettle'},
  {id:'E2', item:['E',2], price:25, what:'Hot cocoa: drop it on a generator for 3 taps of better rare finds'},
];

const REFLECTIONS=[
  ['N','Spring on Wickham Green. The snow falls down now, when it falls at all, and the kettles have gone back to whistling.'],
  ['A','Lantern Night is on the calendar again, in pen. Wren laminated the notice.'],
  ['C','It’s a very good notice.'],
  ['N','Odette is on lesson nine. Her bread rises exactly as far as it should, and not one inch further.'],
  ['M','I cast a little spell every morning now, just to keep my hand in. Mostly I make the kettle boil faster.'],
  ['A','I never hexed anybody, you know. A Muddle isn’t a curse. It’s an invitation with the edges left a bit rough.'],
  ['A','The whiskers went in the end. I kept one, for sentimental reasons. It’s pressed in the spellbook, at page twenty-two.'],
  ['N','The real Pudding has come home from his week at the vicarage, very fat and very pleased with himself. He doesn’t talk; so much for all of Agatha’s cats talking. He looks at you as if he could, if he felt like it.'],
  ['A','Stay as long as you like, dear. The shop could use a witch.'],
  ['N','You tell her you’re not a witch.'],
  ['A','Twenty-two spells says otherwise.'],
];

/* every generator gets a little story the first time it appears (hints only, nothing from later chapters) */
const GEN_STORY={
  gD1:[['G','Agatha’s window box. She talks to it every morning. It grows out of politeness.']],
  gD2:[['G','The herb garden. Sage for wisdom, mint for manners, and thyme because Agatha likes the joke.']],
  gD3:[['G','The whole cottage garden. Even in winter something’s growing. It’s that sort of garden.']],
  gS1:[['G','The knitting basket. Every witch knits. It’s where the thinking goes.']],
  gS2:[['G','A spinning wheel. Mind your fingers. The stories about those are mostly true.']],
  gS3:[['G','The Wickham flock: twelve sheep, all called Doris. Nobody remembers why.']],
  gT1:[['G','Agatha’s shopping basket. Flour, eggs, butter: everything a bakery needs, and somehow never the thing you went out for.']],
  gT2:[['G','The grocer’s van. It comes round on Thursdays, and on any other day if you leave a note for it on the gate.']],
  gT3:[['G','Odette’s bakery. The best custard tarts in three counties. The oven has opinions.']],
  gL1:[['G','Agatha’s curio jar. Candles, feathers, the odd charm. Never put your hand in without saying please.']],
  gL2:[['G','A fortune tent from the summer fair. Nobody remembers putting it up.']],
  gL3:[['G','Thistlewood Tower. Agatha’s grandmother built it to watch the weather coming. Mostly she watched the neighbours.']],
  gM1:[['C','My magnifying glass. Tap it and search the shop. I’ll write down everything you find, in very neat capitals.']],
  gM2:[['C','The evidence box. I label everything. I labelled the box.']],
  gM3:[['G','The village museum. Two rooms, one stuffed badger, and a lantern from every Lantern Night since 1846.']],
  gK1:[['G','Agatha’s old kettle. The tea is very strong; drop a cup on a generator and watch it work harder. It’s been singing sea shanties all week. Ignore it.']],
  gC1:[['G','The grandfather clock. It runs a minute fast, so everyone in the shop is early for once.']],
  gC2:[['G','The church clock. It rings on the hour, currently in a key nobody can name.']],
  Z1:[['M','My old cauldron. Give it anything you’re finished with, and it gives back a little glimmer of wonder.']],
  Q1:[['G','A parcel on the doorstep. Open it: whoever left it wanted it opened. That’s the rule with doorsteps.']],
  Q2:[['G','The whole post sack. Half of it is Midwinter cards that went up with the snow and came down at the wrong houses.']],
  TR1:[['G','Agatha’s spellbook. Old, soft at the corners, and it smells of lavender and toast.']],
};

const QUESTS=[
  {id:'gen',     ic:'🔨', n:'Use generators',        steps:[25,100,250,500,1000,2000]},
  {id:'merge',   ic:'🔗', n:'Make merges',           steps:[20,50,150,300,600,1200]},
  {id:'deck',    ic:'📖', n:'Cast spells',           steps:[3,8,15,22]},
  {id:'side',    ic:'🏷️', n:'Swap at Mabel’s shelf', steps:[3,10,25,50,100]},
  {id:'compost', ic:'🫕', n:'Feed the cauldron',     steps:[3,10,25,50]},
  {id:'rare',    ic:'💎', n:'Find rare items',       steps:[3,10,25,50,100]},
  {id:'story',   ic:'📜', n:'Fill story orders',     steps:[3,10,20]},
  {id:'high',    ic:'🌟', n:'Make level 5+ items',   steps:[3,10,25,60]},
  {id:'claim',   ic:'🪙', n:'Claim coins, cheers & glimmers', steps:[10,40,100,250]},
  {id:'open',    ic:'📦', n:'Open boxes & cobwebs',  steps:[10,25,45]},
  {id:'disc',    ic:'🧩', n:'Discover new items',    steps:[15,30,50,70]},
];
