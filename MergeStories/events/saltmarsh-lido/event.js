/* The Saltmarsh Lido: a Merge Stories cartridge. Story outline: STORY.md (written first, from the storytelling guide).
   A warm hug and a kick in the butt. Great-Aunt June, 81, has "gone to France for the summer" and left you the keys to a
   seawater lido shut for twenty years. Why did the ticket lady who "never swam a stroke" leave you a note that says "Get in"?
   Balance is Wickham Green's (the right one): same generators, order sizes, side stall, sell prices and coin spend per chapter,
   with the spellbook's coins moved onto repairs (orders with pay) and a new mechanic, Admiral's bottles, in its place. */
const EVENT = {
  id: 'saltmarsh-lido', title: 'The Saltmarsh Lido', tagline: 'Get In', version: 'v3',
  themeColor: '#0f2a36', helper: '🦭',
  cover: { art: `<svg class="cover" viewBox="0 0 360 230" role="img" aria-label="An old seaside lido at sunrise: bunting over a blue pool, a diving board, a white swimming hat with a daisy on the poolside, and a seal on the steps"><defs><linearGradient id="slSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5f7a"/><stop offset=".55" stop-color="#f0a46b"/><stop offset="1" stop-color="#f7d58a"/></linearGradient><linearGradient id="slSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fa8"/><stop offset="1" stop-color="#1b5a73"/></linearGradient></defs><rect width="360" height="230" fill="url(#slSky)"/><circle cx="250" cy="98" r="30" fill="#ffe7a1"/><rect y="98" width="360" height="40" fill="url(#slSea)"/><path d="M0 108 Q30 104 60 108 T120 108 T180 108 T240 108 T300 108 T360 108" stroke="#bfe6ee" stroke-width="1.5" fill="none" opacity=".7"/><path d="M190 104 h120" stroke="#fff3c4" stroke-width="3" opacity=".7"/><rect y="138" width="360" height="92" fill="#e9e2cf"/><rect x="40" y="150" width="280" height="60" rx="6" fill="#5fb8c9" stroke="#f7f1e3" stroke-width="5"/><path d="M60 170 h240 M60 190 h240" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="6 6" opacity=".6"/><g transform="translate(286 128)"><rect x="0" y="0" width="6" height="30" fill="#f7f1e3"/><rect x="-34" y="-2" width="40" height="6" rx="2" fill="#2e86a8"/></g><path d="M10 40 Q90 70 180 52 T350 48" stroke="#2a3b46" stroke-width="1.2" fill="none"/><g><path d="M30 48 l8 0 l-4 10z" fill="#e8735a"/><path d="M70 58 l8 0 l-4 10z" fill="#f2c14e"/><path d="M110 62 l8 0 l-4 10z" fill="#5fb8c9"/><path d="M150 56 l8 0 l-4 10z" fill="#e8735a"/><path d="M190 52 l8 0 l-4 10z" fill="#f2c14e"/><path d="M230 52 l8 0 l-4 10z" fill="#5fb8c9"/><path d="M270 52 l8 0 l-4 10z" fill="#e8735a"/><path d="M310 50 l8 0 l-4 10z" fill="#f2c14e"/></g><g transform="translate(336 186) scale(.8)"><ellipse cx="0" cy="10" rx="24" ry="5" fill="#00000022"/><ellipse cx="0" cy="0" rx="22" ry="12" fill="#ffffff"/><path d="M-22 0 a22 12 0 0 1 44 0" fill="#ffffff"/><circle cx="2" cy="-4" r="4" fill="#f2c14e"/><g fill="#ffffff" stroke="#e7dcc0" stroke-width=".8"><circle cx="2" cy="-10" r="3"/><circle cx="8" cy="-4" r="3"/><circle cx="-4" cy="-4" r="3"/><circle cx="2" cy="2" r="3"/></g><circle cx="2" cy="-4" r="2.5" fill="#f2c14e"/></g><g transform="translate(36 152)"><ellipse cx="0" cy="8" rx="20" ry="9" fill="#7d8a93"/><circle cx="-14" cy="0" r="9" fill="#8c99a2"/><circle cx="-17" cy="-2" r="1.4" fill="#1d2a31"/><circle cx="-11" cy="-2" r="1.4" fill="#1d2a31"/><path d="M-16 3 q2 2 4 0" stroke="#1d2a31" stroke-width="1" fill="none"/><path d="M14 10 q10 -2 12 4" stroke="#7d8a93" stroke-width="5" fill="none" stroke-linecap="round"/></g><g fill="#ffffff" opacity=".8"><path d="M60 24 q5 -5 10 0 q5 -5 10 0" stroke="#ffffff" stroke-width="2" fill="none"/><path d="M300 20 q4 -4 8 0 q4 -4 8 0" stroke="#ffffff" stroke-width="2" fill="none"/></g></svg>`,
    sub: 'Get In',
    key: [["🔍", "Find out why June left you a lido, and where she really went"], ["🧩", "Merge and fill orders to bring the Saltmarsh Lido back to life"], ["☀️", "No timer. Play at your own pace"]],
    more: ["Tap a generator twice to make items; drag two matching items together to merge", "Generators are free to tap; they rest after a while", "⏲️ Kitchen timers refill a resting generator. You get one; after that, buy them at the kiosk. Each costs more than the last, up to 150", "🔐 The lockers open at stage 5, with another every second stage: room to keep things off the board", "🦭 Admiral the seal wants one thing at a time. Give it to him and he brings up a message in a bottle", "Story orders need bottles opened, and some repairs cost coins, so keep some back", "🏷️ Bernie’s Bric-a-Brac takes anything you can spare, for coins and hope; his story orders need sales", "Finished items sell for good money, rare ones most of all", "Tea isn’t for drinking: drop it on a generator and it finds rare items more often", "⛲ The wishing fountain takes what you’re done with and gives you a little bit of hope", "📦 Lost parcels are free to tap, then fold flat", "⏱️ Time chargers make the generators around them recharge twice as fast", "Tap 🪙 for the kiosk"] },
  terms: {
    passName: 'Hope', tokenNoun: 'bright spell', tokenIcon: '🌤️',
    passHelp: '• Hope 🌤️ drops from generators, orders, the wishing fountain and Bernie’s table<br>• Tap twice to claim it any time: 🌤️ 1 · ☀️ 3 · 🌈 7 · 🌅 16 points<br>• Merging first is worth more, but takes board space<br>• Every 3rd reward comes with a letter from Frank ✉️',
    notesTitle: 'From June’s notebook', notesItem: 'A new kind of hope. June kept a notebook page for each kind of weather: tap it to read hers. It can’t be merged until you do.',
    lettersTitle: 'Letters from Frank', letterWord: 'Letter',
    sheetBlocked: 'That part of the lido is still under a tarpaulin.', sheetTap: 'Still under a tarpaulin.',
    sideSold: '🏷️ Sold at Bernie’s table. Rewards are on the board',
    sideSay: 'For the table! Anything you can spare.', sideLucky: 'A lucky find! Something small for the table.',
    doneTitle: 'The lido is open', doneHas: 'Frank’s megaphone is on the poolside, and the whole of Saltmarsh is in the water.', doneNot: 'Keep merging. Frank’s megaphone is still somewhere in June’s things.',
    presentDesc: 'Something somebody wanted you to have.',
    loreFound: 'Found in June’s things', loreHeading: 'June’s Things', loreEmpty: 'Nothing yet. June’s kiosk is still locked.',
  },
  complete: { title: 'Midsummer', text: 'You opened the Saltmarsh Lido, read every bottle and found out where June went.',
    note: 'The lido is yours. Merge as long as you like. One thing nobody has ever done: bring Admiral a lobster. Merge his fish all the way up and see what he brings you.' },
  focusTaps: [1,3,6,12,25],                   // tea: taps of better rare finds per level
  passMore: { every:20, rw:[['C',3]] },       // after the last Hope tier: a purse every 20 points, for ever
  storage: { name:'Lockers', one:'locker', e:'🔐', from:5, every:2, max:10, intro:[
    ['N','The old lockers by the changing rooms. Pound in the slot, pound back when you’re done.'],
    ['N','One key hangs on a hook with a luggage label: “For June’s lot.” More keys turn up as the lido comes back to life.'],
    ['N','<em>• Tap 🔐 to open your lockers<br>• Drag something in to keep it off the board<br>• Tap it to bring it back<br>• Orders can’t see what’s in there, so remember what you put away</em>'],
  ]},
  rewards: {
    order: { coins:[[30,3],[14,2],[0,1]], xp:[[4,3],[2,2],[0,1]], points:[[3,2],[0,1]] },
    finale: [['C',4],['X',4],['N',3]],
    side: { coins:[[24,3],[8,2],[0,1]], bigPoints:24, timerAt:12, timerChance:0, lucky:[['C',1],['N',1]] },
    discovery: { coinsPerLevel:0, topCoins:8, xpFrom:3 },
    quests: [[['X',1],['E',1]],[['E',2],['H',1]],[['E',3],['H',1]],[['C',3],['H',2],['N',1]],[['E',4],['H',2],['N',2]],[['C',4],['H',3],['N',3]]],
    sell: { normal:[2,3,5,7,10,14,20], rare:[3,7,14,26], top:1.5 },
  },
  css: ":root{--bg:#0f2a36;--panel:#16394a;--panel2:#1d4a5e;--wood:#24566b;--wood2:#1f4c60;--ink:#f7f1e3;--muted:#a8c4cc;--gold:#f2c14e;--velvet:#e8735a}\n"
     + "body{background-image:radial-gradient(120% 60% at 50% -10%, #2f6f8a 0%, transparent 60%)}\n"
     + "#title{background-image:radial-gradient(90% 55% at 50% 30%,#3a7f9a 0%,transparent 70%)}\n"
     + "#board{box-shadow:0 0 0 3px #123241,0 0 0 4px #f2c14e88,0 14px 30px #0009}\n"
     + ".cell.sheet{background:repeating-linear-gradient(90deg,#3d5a66 0 12px,#35505b 12px 14px,#3d5a66 14px 26px)}\n"
     + ".dlg{background:linear-gradient(180deg,#1d4a5e,#14374a)}\n.overlay{background:#06141bcc}\n#scene.clear{background:#06141b33}\n"
     + ".order.side{background:#1a3a48}\n#toast .t{background:linear-gradient(180deg,#22566c,#173e50);border-color:#f2c14e88}\n#title .go{background:linear-gradient(transparent,var(--bg) 30%)}",
  wheel: null,
  /* Admiral's bottles (the new mechanic): give him what he points at, he brings up the next page of an anonymous 1969 swim log.
     Pages come in order and can only run 2 ahead of the story, so page k is first possible in the chapter where
     (bottles the orders have asked for so far + 2) ≥ k: pages 1–15 never name the swimmer; page 16 (why she turned back)
     can't come before chapter 5. */
  bottles: { title:'🍾 The Bottles', sub:'Twenty pages, in order', icon:'🍾', one:'Bottle', many:'bottles', him:'him',
    awayWho:'Admiral', rest: 90000, ahead: 2, wants:['P','F','T','L'], levels:[[0,1],[3,2],[8,3]],   // what he wants climbs: level 1, then 2 from bottle 4, 3 from bottle 9
    awayShort:'Admiral is out fishing', awayIcon:'🎣', stuckShort:'Admiral is having a doze on the steps. More bottles later in the story',
    doneShort:'Admiral has brought up every bottle', readLabel:'Bottles', whoWants:'Give Admiral what he points at', empty:'No bottles yet.',
    how:['Give Admiral what he points at for the next bottle','Pages come in order: an old swim log, hour by hour','After each bottle he goes fishing for a minute or two','Story orders need bottles opened'],
    intro:[
      ['N','Admiral is waiting on the bottom step, looking at you as if you’re late.'],
      ['A','<em>(He points his nose at the thing he wants, and waits.)</em>'],
      ['N','<em>• Give Admiral what he points at<br>• He dives, and brings up a message in a bottle: the next page of an old swim log<br>• Then he goes fishing for a minute or two<br>• Story orders need bottles opened<br>• He only brings them a couple ahead of the story</em>'],
    ],
    last:[
      ['I','That’s all of them. Twenty bottles.'],
      ['I','She threw them in herself, you know. One a year, off the end of the pier, every fourteenth of August. I always thought she was feeding the gulls.'],
    ],
    pages:[
      {n:'3:40 a.m., Dover', gift:['H',2], story:[['L','Goose fat everywhere. A white hat with a daisy painted on, for luck. Frank says the cold is a choice.'],['L','Frank has never been in.']]},
      {n:'Hour 1', gift:['E',2], story:[['L','Cold enough to hear. Frank shouts my time through a megaphone every half hour, as if I’d asked.']]},
      {n:'Hour 2', gift:['X',2], story:[['L','Jellyfish. Three of them. I apologised to each one.']]},
      {n:'Hour 3', gift:['E',3], story:[['L','Sunrise behind me, gulls overhead. I sing in my head to keep the stroke going. It isn’t helping. It isn’t not helping.']]},
      {n:'Hour 4', gift:['N',2], story:[['L','Tea from a flask on a string. Best tea of my life. Frank says if I touch the boat it doesn’t count.']]},
      {n:'Hour 5', gift:['C',2], story:[['L','A tanker the size of a street goes past. I feel like a full stop.']]},
      {n:'Hour 6', gift:['N',2], story:[['L','Frank holds up a board: HALFWAY. As if I couldn’t tell. Everything hurts, in a very organised way.']]},
      {n:'Hour 7', gift:['H',1], story:[['L','My shoulders have opinions. I’ve stopped listening to them. That’s the trick, apparently.']]},
      {n:'Hour 8', gift:['V',2], story:[['L','Rain. You can’t get any wetter. That’s the one comfort of the Channel.']]},
      {n:'Hour 9', gift:['E',2], story:[['L','The newspaper’s boat has come out to watch. A man with a camera shouts “Smile!” I am in the sea.']]},
      {n:'Hour 10', gift:['H',1], story:[['L','France. A grey line on the edge of everything, like someone drew it in pencil.']]},
      {n:'Hour 11', gift:['X',2], story:[['L','Frank is shouting faster. The camera boat is shouting. Everyone is shouting. The sea isn’t.']]},
      {n:'Hour 12', gift:['N',2], story:[['L','The cliffs keep getting bigger, and I keep thinking about the lido at six in the morning, when nobody’s there.']]},
      {n:'Hour 13', gift:['E',3], story:[['L','Three miles. I’m not tired. I’m something else, and I haven’t got a word for it yet.']]},
      {n:'Hour 14', gift:['H',2], story:[['L','Two miles. I stopped, rolled onto my back and looked at the sky. Frank thought it was cramp.']]},
      {n:'Hour 14, still', gift:['C',2], story:[['L','It wasn’t cramp. I didn’t want France. I wanted the swimming back, the way it was before everybody started watching.'],['L','I said, “Take me home, Frank.” He cried. I didn’t.']]},
      {n:'The next day', gift:['N',3], story:[['L','The paper says CRAMP. I let it. It’s easier than explaining that I won.']]},
      {n:'A week later', gift:['E',3], story:[['L','Six in the morning, at the lido. Nobody there. Four lengths, slowly. The best swim of my life.']]},
      {n:'1970', gift:['X',3], story:[['L','Frank is going to try it himself. I hope he makes it. I hope he enjoys one single minute of it.']]},
      {n:'1970, on the quay', gift:['H',2], story:[['L','Frank, the morning he went: “Two miles, June. I owe you two miles.”']]},
    ] },
  /* a bright seaside tune in D: a skipping bass, offbeat plucks and a music box, then a soft flute takes the tune */
  music: { bpm: 108, beats: 128,
    mix: { lp: 2700, send: .45, rev: .45, fb: .2, dlp: 1500, wet: .14, wetToRev: true },
    pad: { wave: 'triangle', det: 9, g: .011, a: .5, lp: [650, 1050, 700] },
    compose({voice, puff, pad, mallet, BEAT}) {
      const CH={D:[38,[50,54,57]], A:[45,[49,52,57]], Bm:[47,[50,54,59]], G:[43,[50,55,59]]};
      const SONG=['D','A','Bm','G', 'D','A','G','A', 'Bm','G','D','A', 'G','A','D','D'];
      const MEL=[
        [[0,78,1],[1,81,1],[2,86,1.5],[3.5,85,.5]], [[0,83,1],[1,81,1],[2,76,2]], [[0,78,1],[1,83,1],[2,81,1],[3,78,1]], [[0,79,2],[2,76,1],[3,74,1]],
        [[0,74,1],[1,78,1],[2,81,1],[3,86,1]], [[0,85,1.5],[1.5,83,.5],[2,81,2]], [[0,79,1],[1,83,1],[2,81,1],[3,79,1]], [[0,76,3],[3,73,1]],
        [[0,78,1],[1,81,1],[2,83,1.5],[3.5,81,.5]], [[0,79,1],[1,81,1],[2,83,1],[3,86,1]], [[0,86,1.5],[1.5,85,.5],[2,83,1],[3,81,1]], [[0,81,1],[1,85,1],[2,88,1],[3,85,1]],
        [[0,86,1],[1,83,1],[2,79,1],[3,83,1]], [[0,81,1.5],[1.5,79,.5],[2,76,1],[3,73,1]], [[0,74,1],[1,78,1],[2,81,1],[3,78,.5],[3.5,76,.5]], [[0,74,3]],
      ];
      const bass=(m,t,dur,g=.14)=>{ voice({m,t,dur,g,a:.012,wave:'sine',det:0,lp:400,lpEnd:250}); voice({m:m+12,t,dur:dur*.5,g:g*.2,a:.01,wave:'triangle',det:3,lp:650}); };
      const pluck=(m,t,g=.013)=>voice({m,t,dur:.24,g,a:.008,wave:'triangle',det:6,lp:2000,lpEnd:700});
      const flute=(m,t,len)=>voice({m,t,dur:len*BEAT*.92,g:.034,a:.05,wave:'sine',det:4,lp:2200,lpEnd:1500});
      const brush=(t,g)=>puff({t,dur:.08,g,f:2400,to:1500});
      for(let bar=0;bar<32;bar++){
        const half=Math.floor(bar/16), b16=bar%16, t0=bar*4*BEAT+.02, [root,chord]=CH[SONG[b16]];
        pad(chord,t0,BEAT*4.1);
        bass(root,t0,BEAT*.9); bass(root+7,t0+2*BEAT,BEAT*.9,.11);
        chord.forEach(m=>{ pluck(m,t0+BEAT); pluck(m,t0+3*BEAT,.011); });
        for(let b=0;b<4;b++) brush(t0+b*BEAT, b%2?.004:.007);
        MEL[b16].forEach(([bt,m,len])=>{ const t=t0+bt*BEAT;
          if(!half) mallet(m,t,.055,Math.min(1.4,len*BEAT+.4));
          else { flute(m,t,len); mallet(m+12,t,.014,len*BEAT*.6); } });
        if(b16%4===3) [81,86,90].forEach((m,j)=>mallet(m,t0+(3+j*.2)*BEAT,.011,.7));
      }
    } },
};

const CONFIG = {
  chargerScale: 1/6,
  cols: 7, rows: 9,
  saveKey: 'merge-stories:saltmarsh-lido',
  sosTimer: false,       // kitchen timers are bought; you get exactly one, in chapter 2
};

const CHAINS = {
  P:{name:'Paperwork', items:[
    {e:'🎫',n:'Ticket Stub'},{e:'🧾',n:'Till Roll'},{e:'📃',n:'Pool Rules'},{e:'✉️',n:'Old Postcard'},
    {e:'📰',n:'Old Newspaper'},{e:'📒',n:'Season-Ticket Ledger'},{e:'🗂️',n:'Box of Files'}]},
  F:{name:'Woollies & Swim Kit', items:[
    {e:'🧶',n:'Ball of Wool'},{e:'🧦',n:'Bed Socks'},{e:'🧤',n:'Mittens'},{e:'🧣',n:'Knitted Scarf'},
    {e:'🩱',n:'Knitted Swimsuit'},{e:'🥽',n:'Goggles'},{e:'🧥',n:'Changing Robe'}]},
  T:{name:'Tools', items:[
    {e:'🔩',n:'Bolt'},{e:'🔧',n:'Spanner'},{e:'🧽',n:'Scrubbing Sponge'},{e:'🪣',n:'Bucket'},
    {e:'🧰',n:'Toolbox'},{e:'🪜',n:'Ladder'},{e:'🛟',n:'Lifebuoy'}]},
  L:{name:'Lights & Bunting', items:[
    {e:'🕯️',n:'Candle'},{e:'🔦',n:'Torch'},{e:'💡',n:'Light Bulb'},{e:'🏮',n:'Paper Lantern'},
    {e:'🎏',n:'Bunting'},{e:'🎆',n:'Box of Fireworks'}]},
  E:{name:'Seaside Snacks', type:'boost', items:[
    {e:'🍵',n:'Builder’s Tea'},{e:'☕',n:'Hot Chocolate'},{e:'🍟',n:'Bag of Chips'},{e:'🥪',n:'Bacon Butty'},{e:'🍓',n:'Strawberries & Cream'}]},
  C:{name:'Coins', type:'res', claim:'coins', items:[
    {e:'🪙',n:'Penny',v:1},{e:'💷',n:'Pound Note',v:5},{e:'👛',n:'Purse',v:12},{e:'💰',n:'Money Bag',v:30},{e:'💎',n:'Lucky Find',v:75}]},
  X:{name:'Cheer', type:'res', claim:'xp', items:[
    {e:'👍',n:'Nod',v:1},{e:'🙌',n:'Cheer',v:3},{e:'🎉',n:'Hooray',v:8},{e:'🎊',n:'Celebration',v:20},{e:'🏆',n:'Saltmarsh Cup',v:50}]},
  N:{name:'Hope', type:'res', claim:'points', items:[
    {e:'🌤️',n:'Bright Spell',v:1},{e:'☀️',n:'Sunshine',v:3},{e:'🌈',n:'Rainbow',v:7},{e:'🌅',n:'Sunrise',v:16}]},
  H:{name:'Time Skips', type:'res', claim:'skip', items:[{e:'⏳',n:'Hourglass',v:15},{e:'⌛',n:'Sand Timer',v:60},{e:'🗓️',n:'Calendar Page',v:240}]},
  /* rare chains: each generator's occasional bonus drop */
  B:{name:'Lost & Found', rare:true, items:[{e:'🎀',n:'Hair Ribbon'},{e:'🕶️',n:'Sunglasses'},{e:'👒',n:'Straw Hat'},{e:'🏅',n:'Swimming Medal'}]},
  K:{name:'Beachcombing', rare:true, items:[{e:'🐚',n:'Seashell'},{e:'🪨',n:'Holey Stone'},{e:'🦪',n:'Oyster Pearl'},{e:'⚓',n:'Brass Anchor'}]},
  R:{name:'Seaside Treats', rare:true, items:[{e:'🍬',n:'Stick of Rock'},{e:'🍩',n:'Sugared Doughnut'},{e:'🍦',n:'99 with a Flake'},{e:'🍨',n:'Knickerbocker Glory'}]},
  /* left out of every order on purpose: the ending invites you to finish it */
  W:{name:'Fish for Admiral', rare:true, items:[{e:'🐟',n:'Sprat'},{e:'🐠',n:'Mackerel'},{e:'🦑',n:'Squid'},
    {e:'🦞',n:'Lobster', secret:true, loreTitle:'The First Bottle',
     lore:'Admiral takes the lobster with enormous dignity, dives, and comes up with a bottle so old it has gone cloudy. Inside, in June’s handwriting, 1970: “If anybody finds this: I’m fine. Better than fine. I swim every morning, nobody watches, and it’s the best thing I ever did. Get in. — J.”'}]},
  /* the story chain: June's things, from her kiosk, beach hut and house */
  M:{name:'June’s Things', story:true, items:[
    {e:'🧢',n:'Daisy Swimming Hat', lore:'A white rubber swimming hat with a daisy painted on it. Another one. How many swimming hats does a woman who never swims need?'},
    {e:'🥫',n:'Tin of Goose Fat', lore:'Half used. Channel swimmers grease themselves against the cold. Somebody in this town has been very cold, on purpose.'},
    {e:'📻',n:'Marine Radio', lore:'Bernie’s old marine radio, bought last month. Tuned to the Dover coastguard. Not the cricket.'},
    {e:'📓',n:'Dawn Logbook', lore:'One line a day, always at six in the morning. “Cold. Lovely.” “Cold. Lovely.” “Admiral came.” The last line, this spring: “Two miles. Easy. Hm.”'},
    {e:'🖼️',n:'Photo of Frank', lore:'A young man in a duffel coat on a fishing boat, shouting through a megaphone, 1969. On the back, in June’s hand: “Frank. Two miles.”'},
    {e:'🗺️',n:'Chart of the Strait', lore:'Dover to Cap Gris-Nez. A pencil line from 1969 stops two miles short of France. A new line, in fresh ink, goes all the way.'},
    {e:'📣',n:'Frank’s Megaphone', lore:'Dented, and it still works. Frank gave it to June in 1970, “for shouting at yourself”. Somebody has painted on it, recently: GO ON, THEN.'}]},
  ET:{name:'Kitchen Timers', items:[{e:'⏲️',n:'Kitchen Timer'}]},
  Q:{name:'Lost Parcels', gen:true, items:[
    {e:'📦',n:'Lost Parcel', free:true, uses:6, drop:[['C',1,30],['E',1,12],['X',1,20],['P',1,10],['F',1,10],['N',1,8],['V',1,6]]},
    {e:'📫',n:'Post Sack', free:true, uses:14, drop:[['C',1,22],['C',2,12],['E',1,12],['E',2,4],['X',1,14],['N',1,5],['V',1,8],['H',1,8],['X',2,2]]}]},
  V:{name:'Time Chargers', items:[
    {e:'🕐',n:'Charger Shard'},{e:'🕒',n:'Shard Pair'},{e:'🕕',n:'Shard Cluster'},{e:'🕘',n:'Charger Core'},
    {e:'⏱️',n:'Small Time Charger',hours:2},{e:'⏰',n:'Medium Time Charger',hours:4},{e:'⌚',n:'Big Time Charger',hours:8},{e:'🌀',n:'Huge Time Charger',hours:16}]},
  gC:{name:'Pier Clock', gen:true, main:'V', items:[
    {e:'🕰️',n:'Pier Clock', charges:8, rechargeMs:240000, drop:[['V',1,85],['V',2,15]]},
    {e:'🗼',n:'Clock Tower', charges:10, rechargeMs:200000, drop:[['V',1,60],['V',2,30],['V',3,10]]}]},
  /* the wishing fountain: give it something you're done with and it gives you a little bit of hope */
  Z:{name:'Wishing Fountain', gen:true, items:[{e:'⛲',n:'Wishing Fountain', want:true, wants:[['F',1],['F',2],['P',1],['P',2],['T',1],['T',2]], gives:'N', count:1}]},
  /* Admiral (EVENT.bottles) */
  AD:{name:'Admiral', gen:true, bottles:true, items:[{e:'🦭',n:'Admiral'}]},
  /* generators: each can make what it drops */
  gD:{name:'Lost Property Box', gen:true, main:'P', rare:'B', items:[
    {e:'🗃️',n:'Lost Property Box', charges:24, rechargeMs:60000, drop:[['P',1,75],['P',2,10],['B',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🗄️',n:'Filing Cabinet', charges:20, rechargeMs:75000, drop:[['P',1,44],['P',2,28],['P',3,10],['B',1,9],['B',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏛️',n:'Council Archive', charges:16, rechargeMs:90000, drop:[['P',1,22],['P',2,30],['P',3,22],['P',4,6],['B',1,8],['B',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gS:{name:'June’s Beach Bag', gen:true, main:'F', rare:'K', items:[
    {e:'👜',n:'June’s Beach Bag', charges:24, rechargeMs:60000, drop:[['F',1,75],['F',2,10],['K',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🎒',n:'Swim Bag', charges:20, rechargeMs:75000, drop:[['F',1,44],['F',2,28],['F',3,10],['K',1,9],['K',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏪',n:'Lido Shop', charges:16, rechargeMs:90000, drop:[['F',1,22],['F',2,30],['F',3,22],['F',4,6],['K',1,8],['K',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gT:{name:'Tackle Box', gen:true, main:'T', rare:'W', items:[
    {e:'🪝',n:'Tackle Box', charges:24, rechargeMs:60000, drop:[['T',1,75],['T',2,10],['W',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🛶',n:'Rowing Boat', charges:20, rechargeMs:75000, drop:[['T',1,44],['T',2,28],['T',3,10],['W',1,9],['W',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'⛵',n:'Fishing Boat', charges:16, rechargeMs:90000, drop:[['T',1,22],['T',2,30],['T',3,22],['T',4,6],['W',1,8],['W',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gL:{name:'Bunting Tent', gen:true, main:'L', rare:'R', items:[
    {e:'🎪',n:'Bunting Tent', charges:24, rechargeMs:60000, drop:[['L',1,75],['L',2,10],['R',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🎡',n:'Pier Wheel', charges:20, rechargeMs:75000, drop:[['L',1,44],['L',2,28],['L',3,10],['R',1,9],['R',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🎢',n:'Funfair', charges:16, rechargeMs:90000, drop:[['L',1,22],['L',2,30],['L',3,22],['L',4,6],['R',1,8],['R',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gM:{name:'June’s Kiosk', gen:true, main:'M', rare:'X', items:[
    {e:'🎟️',n:'June’s Kiosk', charges:24, rechargeMs:60000, drop:[['M',1,80],['M',2,8],['X',1,7],['C',1,5],['N',1,5]]},
    {e:'🛖',n:'June’s Beach Hut', charges:20, rechargeMs:75000, drop:[['M',1,50],['M',2,26],['M',3,10],['X',1,8],['X',2,3],['C',1,3],['N',1,5]]},
    {e:'🏠',n:'June’s House', charges:16, rechargeMs:90000, drop:[['M',1,26],['M',2,30],['M',3,20],['M',4,6],['X',1,8],['X',2,4],['C',1,2],['N',1,6]]}]},
  gK:{name:'Ivy’s Teapot', gen:true, main:'E', items:[
    {e:'🫖',n:'Ivy’s Teapot', free:true, charges:3, rechargeMs:480000, drop:[['E',1,70],['E',2,25],['E',3,5]]}]},
};

/* board: 9 rows × 7. Bottom three rows open at the start; each chapter pulls back another tarpaulin */
const LAYOUT = [
  'bM4 bF5 bC3 bP5 bgT1 bL4 bM3',   // zone 3: opens chapter 4
  'bP3 wM2 bT4 bgM1 bF2 wL2 bX2',
  'bM2 bL3 bgD1 bF4 bT3 bgL1 bP4',  // zone 2: opens chapter 3
  'wM1 bQ1 bT1 bP2 wL1 bF3 bM1',
  'bF3 bP2 bL1 bgS1 bT2 bQ1 bF1',   // zone 1: opens chapter 2
  'wT1 bL2 bP1 wE2 bF2 wT2 bP3',
  'bP1 bgT1 wP1 bF2 wF1 bQ1 bT1',   // zone 0: the poolside
  'wF2 oP1 o. o. o. oF1 wP2',
  'oE1 ogD1 o. o. o. ogS1 oE1',
];

const CAST = {
  N:{name:'', av:''},
  D:{name:'Dev', av:'📋'},
  I:{name:'Ivy', av:'🌊'},
  A:{name:'Admiral', av:'🦭'},
  B:{name:'Bernie', av:'🍦'},
  J:{name:'June’s note', av:'🌼'},
  L:{name:'A swim log, 1969', av:'🍾'},
  F:{name:'Frank', av:'✉️'},
  O:{name:'Midsummer Morning', av:'🌅'},
  S:{name:'Bernie’s Bric-a-Brac', av:'🏷️'},
};

/* The question ladder (STORY.md): why leave me a lido? → who's been swimming? → who tried the Channel? →
   why hide it? → why turn back? → where is she now? (end of chapter 5). The finale pays off threads from chapter 1. */
const CHAPTERS = [
  { title:'Get In', zone:0, gifts:[],
    intro:[
      ['N','Saltmarsh, the first week of June. Great-Aunt June has gone to France for the summer and left you two things: the keys to the Saltmarsh Lido, and a note.'],
      ['J','“Get in. The water’s lovely. (It isn’t. Get in anyway.) — J.”'],
      ['N','The lido has been shut for twenty years. Tarpaulins over everything, gulls on the diving board, and a seal asleep on the steps of the tidal pool.'],
      ['A','<em>(The seal opens one eye, looks at you, and goes back to sleep.)</em>'],
      ['N','<em>• Tap the 🗃️ lost property box or 👜 beach bag twice to make things<br>• Drag matching items together to merge<br>• Fill orders to bring the lido back to life</em>'],
    ],
    outro:[
      ['D','The file says your aunt sold tickets here for forty years and never once went in. It’s in the minutes. Somebody minuted it.'],
      ['N','Under the last tarpaulin, at the edge of the empty main pool, lies a white swimming hat with a daisy painted on it.'],
      ['N','It’s wet.'],
      ['I','Coo-ee! Ivy Penhaligon. I swim off the beach every morning, so don’t look at me like that. You’ll be June’s lot. Kettle on, then.'],
    ]},
  { title:'Midsummer or Flats', zone:1, gifts:[['gL',1],['gK',1],['ET',1]],
    intro:[
      ['D','“NOTICE: Saltmarsh Lido will be demolished on Midsummer’s Day unless it is open to the public by then.” That’s mine. I wrote that. Sorry.'],
      ['I','Midsummer’s three weeks off. Right. Lists.'],
      ['D','I’m not allowed to help. I’m allowed to measure. …I could measure slowly.'],
      ['I','The bunting tent from the pier and my teapot are in your gifts. Tea from it isn’t for drinking: drop a cup on anything that makes things and it finds rarer stuff. And here’s June’s spare kitchen timer. She only ever kept the one.'],
    ],
    outro:[
      ['D','Mrs Penhaligon, you have a key to the side gate, and you swim every day. I do have to ask.'],
      ['I','I swim in the sea, young man, like a grown-up. And my hats are orange, so the boats can see me.'],
      ['N','Ivy turns the daisy hat over in her hands. There’s grease on the strap, thick and yellow.'],
      ['I','Goose fat. Channel swimmers use it, against the cold. Somebody in this town swims somewhere very cold, on purpose, and doesn’t want anybody to know.'],
      ['A','<em>(In the tidal pool, Admiral claps his flippers twice.)</em>'],
    ]},
  { title:'The Kiosk', zone:2, gifts:[['gM',1],['Z',1]],
    intro:[
      ['N','Behind the next tarpaulin: June’s ticket kiosk, locked since 2006. Ivy has the key on a string with eleven others.'],
      ['I','She gave it to me “in case”. In case of what, she never said.'],
      ['D','Before anyone asks: yes, I was here at eleven last night, measuring the diving board. I used to dive. County champion, under-twelves.'],
      ['I','You never.'],
      ['D','Twice.'],
      ['N','<em>• 🎟️ June’s kiosk: tap it to go through her things<br>• ⛲ The wishing fountain: give it what you’re done with, and it gives you a little bit of hope</em>'],
    ],
    outro:[
      ['N','In the kiosk drawer, under forty years of till rolls, is a newspaper cutting from August 1969.'],
      ['N','“SALTMARSH GIRL TURNS BACK TWO MILES FROM FRANCE.” The photo is grainy: a young woman in a white hat with a daisy on it.'],
      ['D','The caption says: “Miss J. Whitlow, 24, was forced to abandon her attempt with cramp.”'],
      ['I','June? June couldn’t swim a stroke. She told me so herself. In 1966.'],
      ['N','Ivy sits down on the kiosk step and doesn’t say anything for a long while.'],
    ]},
  { title:'Two Miles', zone:3, gifts:[['E',2]],
    intro:[
      ['I','Sixty years we’ve been friends. Forty years she sat in that kiosk every morning while I went in the sea, and she never said a word.'],
      ['D','Maybe it was the cramp. People get embarrassed.'],
      ['I','June doesn’t get embarrassed. June gets even.'],
      ['B','Everyone said cramp. My dad said cramp. Mind you, my dad said a lot of things.'],
    ],
    outro:[
      ['N','On the shelf above the kiosk window: fifty-six logbooks. One line a day, every day since 1970, at six in the morning.'],
      ['N','“Cold. Lovely.” “Cold. Lovely.” “Admiral came.” “Cold. Lovely.”'],
      ['D','She swam here every morning before she opened up. And when they shut the place, she kept coming, through the side gate. That’s why the hat was wet.'],
      ['I','She wasn’t hiding that she swam. She was keeping it for herself.'],
      ['I','So if she loved it that much… why did she turn back?'],
      ['A','<em>(Admiral nudges the next bottle up onto the steps, and looks at you.)</em>'],
    ]},
  { title:'Gone to France', zone:null, gifts:[['E',3],['gC',1]],
    intro:[
      ['N','Two weeks to Midsummer. The lido is starting to look like a lido: a turnstile that turns, blue paint on the diving board, Bernie’s ice-cream hatch propped open “for luck”.'],
      ['D','I’ve written my report. It says “fit for purpose”. I’ve never written that about anything.'],
      ['I','And I’ve written to June, care of the post office in Calais. Not a word back.'],
      ['N','<em>(A 🕰️ pier clock is in your gifts. It makes time charger shards: merge them up, switch one on, and the generators around it recharge twice as fast.)</em>'],
    ],
    outro:[
      ['N','Bernie comes running down the prom, waving the marine radio from June’s kiosk.'],
      ['B','I left it on. Dover coastguard. I’ve just heard her name.'],
      ['B','“Pilot boat Saucy Sue. Midsummer’s Day, five a.m., Shakespeare Beach to France. Swimmer: Whitlow, J. Age: eighty-one.”'],
      ['I','She’s not on holiday. She’s swimming it. She’s swimming it again.'],
      ['D','On Midsummer’s Day? The same day as… She can’t be in two places at once.'],
      ['I','No. So she left the other one to us.'],
      ['N','For a moment nobody says anything. Then Ivy laughs, properly, for the first time since the kiosk.'],
      ['I','Eighty-one. The cheek of the woman. Right. Then we’d better do our half.'],
    ]},
  { title:'Midsummer', zone:null, gifts:[['E',3]],
    intro:[
      ['N','Midsummer’s Eve. The inspector comes at dawn, and the gates open at five, or never.'],
      ['N','Half of Saltmarsh has turned up to help. The other half says it’s coming in the morning, in dressing gowns.'],
      ['I','She left a note in the kiosk for tomorrow. It says: “A hat, a flask, a whistle, and somebody to go first.”'],
      ['D','I’ve brought a flask. Am I… is that allowed? I’ve brought a flask.'],
      ['B','Ice creams from six tomorrow! Nobody wants an ice cream at six. They will tomorrow.'],
    ],
    outro:[
      ['N','Midsummer morning, five o’clock. The sky over the sea is going from grey to gold. Dev unlocks the gates, in his suit.'],
      ['N','On the poolside, the marine radio crackles: Frank, from the pilot boat. “She’s in. Flat sea. She says to tell you: get in.”'],
      ['N','Somebody has to go first. Everybody looks at you.'],
      ['N','You get in. The water is not lovely. It’s cold enough to hear. And then, after a moment, it is.'],
      ['N','Ivy goes in after you, then Dev in his suit, then Bernie, then the whole of Saltmarsh, shrieking. Admiral surfaces in the deep end as if he’s been waiting twenty years for the company.'],
      ['N','Nobody goes home. All day the town swims, queues for Bernie’s ices and listens to the radio. “Halfway.” “Rain.” “Two miles to go, and she’s singing.”'],
      ['N','At 7:42 that evening, with the sun low over the sea, the radio crackles one last time. “She’s touched France,” says Frank, and then he can’t say anything else.'],
      ['N','Bernie wades over, holding an envelope above the water. “She left it at my stall. Said to give it you once you were wet.”'],
      ['J','“It was never about France. It was about getting in. — J.”'],
      ['J','“P.S. Same time next year. Bring a hat.”'],
      ['I','Well. You heard her.'],
      ['N','In the deep end, Admiral rolls onto his back and looks at the sky, the way June did once, two miles out.'],
    ]},
];

/* orders. Wickham Green's sizes. Bernie (ids 200+) needs sales at his table; bottles:n needs bottles opened;
   pay:n costs coins when handed over (the repairs: 9 · 38 · 66 · 106 · 144 · 210 per chapter, the spellbook's old spend).
   Every order asks for things you could carry over to a friend. */
const TASKS = [
  // ch1 — get in
  {ch:0, who:'A', need:[['F',2]], coins:8, say:'(Admiral flops up onto the steps and stares hard at the beach bag. He wants a sock. Nobody knows why.)', beat:['A','<em>(He takes the sock into the tidal pool. Ten minutes later it floats back up, beautifully clean.)</em>']},
  {ch:0, who:'D', need:[['P',2]], coins:8, say:'Dev Mistry, council surveyor. Sorry. I’ve come to measure the place for demolition. Sorry. Could you find me one of the old till rolls from lost property? The file needs “historic paperwork”.', beat:['D','Forty years of tickets, and the last one in the roll says “6 a.m., no charge”. Odd time to sell a ticket.']},
  {id:200, side0:1, ch:0, who:'B', need:[['P',2],['F',1]], coins:8, say:'Bernie Moss, Bric-a-Brac, on the prom by the pier. Got a till roll and a ball of wool going spare? I buy anything, I sell everything, and I never ask where it came from.', beat:['B','Lovely. You’re June’s lot, aren’t you? She bought my old marine radio last month. Mad as a box of frogs, your aunt. I mean that kindly.'], more:[['B','My table’s open every day. Bring me what you can spare, and I’ll pay in coins and, now and then, a bit of hope.'],['N','<em>(Bernie’s Bric-a-Brac is open. His orders never run out: sell him anything you can spare for coins and hope.)</em>']]},
  {ch:0, who:'D', pay:9, payFor:'the inspection fee', need:[['P',3]], coins:10, say:'I need a copy of the pool rules for my report, to see which ones you’re breaking. And there’s a nine-coin inspection fee. I’m so sorry.', beat:['D','Rule one: “No running.” Rule two: “No bombing.” Rule eleven, added in pen: “Get in.” Same handwriting as your note.']},
  {ch:0, who:'A', need:[['T',1],['F',2]], gifts:[['AD',1]], coins:8, say:'(Admiral has dragged a rusty bolt onto the steps and is looking at the socks again. He seems to be building something.)', beat:['N','He has made a sort of nest on the bottom step of the shallow end, and moved in.'], more:[['N','<em>(Admiral is in your gifts. Give him what he points at, and see what he brings up from the bottom of the tidal pool.)</em>']]},
  {ch:0, who:'A', after:true, bottles:1, need:[['T',2],['F',3]], coins:12, say:'(Admiral wants you to open his first bottle. Then he points at the tackle box and the beach bag, very firmly. A spanner. Some mittens.)', beat:['N','The spanner frees the rusted side gate. The mittens, Admiral wears on his flippers. Nobody mentions it.']},
  // ch2 — midsummer or flats
  {ch:1, who:'A', need:[['L',2]], coins:12, say:'(Admiral keeps diving to the bottom of the tidal pool and coming up looking puzzled. He wants a torch.)', beat:['A','<em>(He comes up with a 1970 penny, a pair of goggles and an air of great achievement.)</em>']},
  {ch:1, who:'D', pay:18, payFor:'a new turnstile spring', need:[['P',4]], coins:14, say:'The file needs “proof of public interest”. Could you find me a postcard of the lido when it was open? And the turnstile needs a new spring. That’s 18.', beat:['D','1976. Two hundred people in the water and a queue round the block. I’m not allowed to have feelings about postcards.']},
  {ch:1, who:'I', need:[['F',4]], coins:12, say:'Find me a scarf, love. I’ve swum in the sea every morning since 1958 and I still come out blue.', beat:['I','June knitted this one, you know. Half the scarves in Saltmarsh, she knitted in that kiosk. Never went near the water. Said it was “for other people”.']},
  {id:201, ch:1, who:'B', sales:3, need:[['F',3]], coins:12, say:'Make three sales at my table, and find me a pair of mittens for the window. In June. Trust me: people panic-buy mittens at the seaside.', beat:['B','Sold out by noon. Told you. Summer of ’76, I sold eleven hundred ice creams in one day. A man doesn’t forget a thing like that.'], more:[['I','He tells everyone that.'],['B','Because it’s true, Ivy.']]},
  {ch:1, who:'A', bottles:3, need:[['T',3],['L',1]], coins:14, say:'(Admiral wants three bottles opened. Then a sponge and a candle. He’s started staring at the locked kiosk.)', beat:['N','He leaves the candle on the kiosk step, carefully, as if he has done it many times before.']},
  {ch:1, who:'D', pay:20, payFor:'brushes for the tiles', need:[['P',4],['K',2]], coins:16, say:'Someone has wedged a holey stone in the turnstile. Could you bring it, with another postcard? Evidence comes in pairs. And the tiles need scrubbing: 20 for brushes.', beat:['D','There’s a date scratched into the stone: 14.8.69. I’ll put it in the file. I don’t know what it means.']},
  {x:1, ch:1, who:'I', need:[['F',4],['L',3]], coins:14, say:'A scarf and a light bulb. If we’re opening this place we’ll need lights, and I’ll need a scarf.', beat:['I','Lights on in the café, first time in twenty years. I didn’t cry. The scarf’s a bit damp, that’s all.']},
  // ch3 — the kiosk
  {ch:2, who:'A', need:[['M',2]], coins:16, say:'(Admiral has found a tin in June’s kiosk and won’t let go of it until you bring him the one from the shelf.)', beat:['I','Goose fat. There’s a whole crate of it in the stockroom. Twelve tins, ordered in April.']},
  {ch:2, who:'I', need:[['L',4],['R',2]], coins:18, say:'Bring me a paper lantern and a doughnut, love. The lantern’s for the café. The doughnut’s for my nerves.', beat:['I','I keep thinking about that hat. Whoever wore it was very cold and very brave. I know everybody in this town. I’d have known.']},
  {ch:2, who:'D', pay:22, payFor:'new lane ropes', need:[['F',5]], coins:18, say:'Lost property has a knitted swimsuit in it from about 1960. I need it for the file, and I don’t want to touch it. Could you? Also, lane ropes: 22.', beat:['D','There’s a name tape sewn in the back. It’s been unpicked, very carefully. Someone didn’t want it found.']},
  {id:202, ch:2, who:'B', sales:4, need:[['B',2]], coins:18, say:'Four more sales, and find me some sunglasses. If this place opens, I’m selling sunglasses, ice creams and optimism. Mostly ice creams.', beat:['B','Your aunt bought a 99 off me every single morning at half six, when I opened. Always had wet hair. Said it was the shower.'], more:[['I','June hasn’t got a shower. She’s got a bath and opinions.']]},
  {ch:2, who:'A', bottles:6, need:[['M',3]], coins:20, say:'(Admiral wants six bottles opened. Then he wants the radio from the kiosk, and tilts his head at it as if it might say something.)', beat:['N','The radio is tuned to the Dover coastguard. Not the cricket. Not the shipping forecast. Dover.']},
  {ch:2, who:'D', pay:22, payFor:'paint for the diving board', need:[['P',5]], coins:18, say:'I asked the archive for every newspaper from 1969. A hunch. Surveyors aren’t supposed to have hunches. Could you bring me one? And the diving board needs paint: 22.', beat:['D','August is missing. Every other month is here. Somebody took August.']},
  {x:1, ch:2, who:'I', pay:22, payFor:'a tea urn', need:[['P',5],['B',2]], coins:20, say:'A newspaper and some sunglasses. And the café needs a tea urn: 22. A lido without tea is just a puddle.', beat:['I','There. Tea for forty. Now all we need is forty people.']},
  // ch4 — two miles
  {ch:3, who:'A', need:[['M',4]], coins:22, say:'(Admiral is sitting on a logbook on the kiosk step like a hen on an egg. He wants another one from the shelf.)', beat:['N','Inside: one line a day. “6 a.m. Cold. Lovely.” Page after page.']},
  {ch:3, who:'I', pay:26, payFor:'hinges for the café hatch', need:[['T',5],['K',3]], coins:22, say:'Bring me a toolbox and a pearl, love. I’m fixing the café hatch, and I’m wearing a pearl while I do it, because I’m eighty-four. Hinges are 26.', beat:['I','June gave me a pearl just like this, in 1970. Said it came out of an oyster in Calais. June’s never been to Calais. Or so she says.']},
  {ch:3, who:'D', pay:26, payFor:'testing the filter pump', need:[['F',5],['P',6]], coins:22, say:'I need the season-ticket ledger, and that swimsuit again, for comparison. I don’t know what I’m comparing yet. And the filter pump test is 26.', beat:['D','Season ticket number one: D. Mistry, age six, Saturdays. Paid for by J. Whitlow. She let me in free every week. Said I had a good kick.']},
  {id:203, ch:3, who:'B', sales:5, need:[['L',3]], coins:22, say:'Five more sales, and a light bulb for my ice-cream sign. If it lights up, I’ll know it’s really happening.', beat:['B','Look at that. “BERNIE’S ICE.” The S went in 1998. Still. Lit up, first time since 2006.'], more:[['I','One ice, then.'],['B','One ice at a time, Ivy. That’s how you get to eleven hundred.']]},
  {ch:3, who:'A', bottles:10, need:[['M',5]], coins:26, say:'(Admiral wants ten bottles opened. Then he wants the photograph from the back of the kiosk. He’s very particular about the photograph.)', beat:['I','Frank Albright. Lord, I haven’t thought of Frank in fifty years. Went to Australia. Broke half the hearts in Saltmarsh.'], more:[['I','Not mine. Mine was busy.']]},
  {ch:3, who:'D', pay:27, payFor:'the diving board’s second coat', need:[['B',3],['F',6]], coins:20, say:'A straw hat and some goggles, please. The diving board needs its second coat, 27, and I’m doing it myself. I used to dive. I’d like to look the part.', beat:['D','Blue. The same blue as 1976. I checked the postcard.']},
  {x:1, ch:3, who:'I', pay:27, payFor:'bolts for the deep-end ladder', need:[['T',6],['K',3]], coins:24, say:'A ladder and another pearl. The deep-end ladder’s rusted through, 27 for bolts, and the pearl’s for June when she gets back. She owes me one.', beat:['I','There. Now anybody can get out of the deep end. Getting in is their own business.']},
  // ch5 — gone to france
  {ch:4, who:'I', pay:28, payFor:'the flags', need:[['T',6],['L',5]], coins:28, say:'A ladder and some bunting. The flags are 28. A lido without bunting is a car park with water in it.', beat:['I','There. Now it looks like somewhere people are allowed to be happy.']},
  {ch:4, who:'D', pay:29, payFor:'the safety certificate', need:[['F',6],['L',6]], coins:30, say:'The safety certificate is 29. And I’d like some goggles and a box of fireworks. Not for safety. For Midsummer. I’ve stopped pretending to be neutral.', beat:['D','Certificate signed. “Fit for purpose.” I have never been so happy about a form.']},
  {ch:4, who:'I', pay:29, payFor:'the café licence', need:[['M',5],['R',3]], coins:30, say:'Bring me Frank’s photo and a 99, love. I want to look at it properly, with an ice cream. And the café licence is 29.', beat:['I','“Frank. Two miles.” That’s June’s writing. She turned back two miles out. Two miles, after all that.']},
  {id:204, ch:4, who:'B', sales:6, pay:29, payFor:'a new freezer motor', need:[['P',6]], coins:30, say:'Six more sales, and the old ledger for my licence. And a new freezer motor, 29. If I’m doing ices on Midsummer, I’m doing them properly.', beat:['B','Freezer’s humming. Eleven hundred cones, Ivy. You watch.'], more:[['I','I’ll believe it when I’m queuing.']]},
  {ch:4, who:'A', bottles:16, need:[['P',7],['K',3]], coins:30, say:'(Admiral wants sixteen bottles opened. Then the box of season-ticket files and a pearl, on the kiosk counter, side by side.)', beat:['N','He puts the pearl on top of the files, then looks at the marine radio. Then at you.']},
  {x:1, ch:4, who:'D', pay:29, payFor:'the last lane ropes', need:[['F',6],['T',6]], coins:30, say:'The last lane ropes are 29. And goggles and a ladder, please. I’ve put my name down for the first length. I haven’t told anyone. I’m telling you.', beat:['D','Lane ropes in. Lane one says “MISTRY”. I wrote it on the tape myself.']},
  // ch6 — midsummer
  {ch:5, who:'I', pay:50, payFor:'the lifeguard', need:[['T',7],['R',4]], coins:34, say:'A lifebuoy and a knickerbocker glory, love. The lifebuoy’s for safety, the pudding’s for after. And the lifeguard wants 50 for the morning. Worth every penny.', beat:['I','Lifeguard booked. He’s nineteen and terrified of me. Good.']},
  {ch:5, who:'A', need:[['M',6]], coins:34, say:'(Admiral has a rolled-up chart in his mouth. He drops it at your feet, then points at the kiosk for the other half.)', beat:['D','A chart of the Channel. A pencil line from 1969 stops two miles short. A new line, in fresh ink, goes all the way.'], more:[['I','Two miles. She’s going to finish it.']]},
  {ch:5, who:'D', pay:50, payFor:'the opening permit', need:[['F',7],['B',4]], coins:34, say:'The opening permit is 50, and I’d like a changing robe and the medal from lost property. It has her name on it. Look.', beat:['D','“J. Whitlow. Saltmarsh Junior Champion, 1957.” Never swam a stroke. Honestly.']},
  {x:1, ch:5, who:'B', pay:50, payFor:'the first batch of cones', need:[['L',6],['R',4]], coins:34, say:'Fireworks and a knickerbocker glory for the sign, and 50 for the first batch of cones. Eleven hundred, I’m telling you.', beat:['B','Freezer full. Sign lit. If she touches France, I’m giving the whole town a free 99.']},
  {ch:5, who:'O', bottles:20, pay:60, payFor:'the council’s last fee', need:[['M',7]], coins:50, say:'Every bit of the lido is ready. Open the last bottle, pay the council its last 60, and carry Frank’s megaphone out to the poolside.'},
];

/* Hope: points unlock rewards and, every third, a letter from Frank. Letters wait until chapter 4 (they'd say June swam) */
const PASS=[
  {pts:12, rw:[['E',2]]},
  {pts:25, rw:[['H',1]]},
  {pts:37, ch:3, rw:[['C',2],['X',2]]},
  {pts:50, rw:[['E',3]]},
  {pts:62, rw:[['gD',2]]},
  {pts:75, ch:3, rw:[['H',2]]},
  {pts:87, rw:[['E',3],['C',3]]},
  {pts:100, rw:[['gS',2]]},
  {pts:112, ch:4, rw:[['H',2]]},
  {pts:125, rw:[['E',4]]},
  {pts:137, rw:[['gT',2]]},
  {pts:150, ch:5, rw:[['H',2],['X',3]]},
  {pts:165, rw:[['E',4],['C',3]]},
  {pts:182, rw:[['H',3]]},
  {pts:200, ch:5, rw:[['E',5],['C',4]]},
];
/* Frank: the counter-voice. He crossed in 1970 and felt nothing; she turned back and found the thing he never did */
const FELIX=[
  [['N','Tucked into the reward is an airmail letter, Dover, 1970.'],['F','“June, I made it. Fourteen hours, eleven minutes. Everyone cheered, and I looked back the whole way, for you. — F.”']],
  [['F','“Sydney, 1974. Swam round Manhattan last month. Got a medal the size of a saucer. Felt like I’d posted a letter. Do you still swim? — F.”']],
  [['F','“1988. Fifty-two big swims. I don’t think I enjoyed one. Bernie writes that you sell tickets at the lido now. You swim, though. Don’t answer. I know you do. — F.”']],
  [['F','“This spring. Your letter came. You want to try again, at eighty-one. Of course I’ll pilot the boat. I’ve been waiting fifty-six years to be asked. — F.”']],
  [['F','“Midsummer, 4 a.m., on the boat. Flat sea, low tide. You’re asleep in the cabin as if it’s a Sunday. I’m the happiest I’ve been since 1969. I’ve brought the two miles. — F.”']],
];
/* June's notebook: one line for each kind of hope, building to the thesis without saying it */
const MOON_NOTES=[
  [['N','June kept a notebook with a page for each kind of weather. The first page says “Bright spells”.'],['J','“On grey days, look for the bright spells. They’re short. That’s what makes them bright.”']],
  [['N','The page headed “Sunshine”.'],['J','“You don’t have to feel like it. You just have to start. The feeling usually turns up halfway.”']],
  [['N','The page headed “Rainbows”.'],['J','“Rain first, then the rainbow. Nobody has ever managed it the other way round.”']],
  [['N','The page headed “Sunrise”, in the oldest ink.'],['J','“Every morning the sea starts again from nothing. So can you.”']],
];
const P2={ shopName:'The Kiosk', shopBlurb:'June’s old stock, at June’s old prices. Repairs cost coins too, so keep some back' };
const SHOP_ITEMS=[
  {id:'ET', item:['ET',1], price:{base:35, mult:1.3, max:150}, what:'Refills one generator. Drag it onto the one you need. Dearer each time, up to 150'},
  {id:'H1', item:['H',1], price:60, what:'Skips 15 minutes on every generator and the teapot'},
  {id:'E2', item:['E',2], price:25, what:'Hot chocolate: drop it on a generator for 3 taps of better rare finds'},
];

const REFLECTIONS=[
  ['N','September on the seafront. The lido is open at weekends now, “until further notice”. Dev wrote the notice. He laminated it.'],
  ['D','I asked to be moved to Parks and Pools. They said yes. Apparently nobody has ever asked before.'],
  ['B','Nine hundred and twelve cones on Midsummer’s Day. Not eleven hundred. I’ll get there.'],
  ['I','June’s home. She swims at six in the lido, I swim at six in the sea, and we argue about whose water is colder. Mine is.'],
  ['J','“Ivy is wrong. — J.”'],
  ['I','She never said sorry for keeping it from me. She brought me a white hat with a daisy painted on it. Same thing, really.'],
  ['N','Frank stayed. He has a room above Bernie’s, and every morning he shouts the time at the six o’clock swimmers through a megaphone, whether they want it or not.'],
  ['N','And on the bottom step of the tidal pool, Admiral waits for whoever is first in.'],
];

/* every generator gets a little story the first time it appears (no plot: generators can turn up early) */
const GEN_STORY={
  gD1:[['N','Lost property. Forty years of other people’s Saturdays, in one box.']],
  gD2:[['D','The council filing cabinet. Every form anybody ever filled in about this place. I find it very soothing.']],
  gD3:[['D','The whole council archive. Mostly planning permission for sheds.']],
  gS1:[['N','June’s beach bag. Knitting on top, shells at the bottom, sand in everything.']],
  gS2:[['I','A proper swim bag. Towel, hat, flask. You can tell a lot about somebody from their flask.']],
  gS3:[['B','The lido shop! Goggles, rubber rings, postcards. I’ve had my eye on this shop for years.']],
  gT1:[['N','The lido’s old tackle box. Spanners, bolts, and a tin of bait with “ADMIRAL” on the lid.']],
  gT2:[['I','The lido’s old rowing boat. They used it to fish out lost shoes. And the occasional uncle.']],
  gT3:[['B','A proper fishing boat. Smells of diesel and other people’s weekends.']],
  gL1:[['B','Bunting, lanterns, bulbs: everything a seaside needs to look cheerful in the rain.']],
  gL2:[['I','The pier wheel. I was kissed at the top of that in 1959. I’m not telling you who.']],
  gL3:[['B','The whole funfair. If it lights up or plays a tune, it’s in here somewhere.']],
  gM1:[['I','June’s kiosk. Forty years she sat in there with her knitting and a flask.']],
  gM2:[['I','June’s beach hut. Number nine, painted yellow, like a daisy.']],
  gM3:[['I','June’s whole house. Key’s under the gnome. Everyone knows.']],
  gK1:[['I','My teapot. It’s on loan, mind. Tea’s for drinking, but drop a cup on anything that makes things and it’ll find something rare.']],
  gC1:[['D','The pier clock. It’s been three minutes slow since 1983. It’s in the file.']],
  gC2:[['D','The clock tower. It chimes the quarters, unless it’s windy, when it chimes whatever it likes.']],
  Z1:[['I','The wishing fountain off the prom. Give it something you don’t need, and it gives you back a little bit of hope. Don’t ask me how.']],
  Q1:[['N','A parcel left on the lido steps, addressed to nobody. Open it: finders keepers.']],
  Q2:[['B','A whole sack of post. Half of it’s postcards that say “Wish you were here.” Well, you are.']],
  AD1:[['I','That’s Admiral. There’s always been an Admiral in the tidal pool. This one’s the third, I think. Give him what he points at. He always gives something back.']],
};

const QUESTS=[
  {id:'gen',     ic:'🔨', n:'Use generators',        steps:[25,100,250,500,1000,2000]},
  {id:'merge',   ic:'🔗', n:'Make merges',           steps:[20,50,150,300,600,1200]},
  {id:'bottle',  ic:'🍾', n:'Open Admiral’s bottles', steps:[3,8,15,20]},
  {id:'side',    ic:'🏷️', n:'Sell at Bernie’s table', steps:[3,10,25,50,100]},
  {id:'compost', ic:'⛲', n:'Feed the wishing fountain', steps:[3,10,25,50]},
  {id:'rare',    ic:'💎', n:'Find rare items',       steps:[3,10,25,50,100]},
  {id:'story',   ic:'📜', n:'Fill story orders',     steps:[3,10,20]},
  {id:'high',    ic:'🌟', n:'Make level 5+ items',   steps:[3,10,25,60]},
  {id:'claim',   ic:'🪙', n:'Claim coins, cheers & hope', steps:[10,40,100,250]},
  {id:'open',    ic:'📦', n:'Open boxes & cobwebs',  steps:[10,25,45]},
  {id:'disc',    ic:'🧩', n:'Discover new items',    steps:[15,30,50,70]},
];
