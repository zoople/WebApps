/* Room Nine: a Merge Stories cartridge. Story bible: STORY.md (written first).
   Hook: a bell rings for a room that doesn't exist, in a snowed-in Highland hotel, and the key is in your pocket.
   Balance is Wickham Green's / the Lido's (same generators, order sizes, stall, sell prices and spend per chapter).
   Every line here is new: tests/dupes.js and tests/phrases.js check it against every other story. */
const EVENT = {
  id: 'room-nine', title: 'Room Nine', tagline: 'Snowed in at the Ptarmigan', version: 'v1',
  themeColor: '#121a2c', helper: '🐕',
  cover: { art: `<svg class="cover" viewBox="0 0 360 230" role="img" aria-label="A snowed-in Highland hotel at night: lit windows, one dark window with a 9 on it, falling snow, a deerhound on the step and a brass key on a luggage tag"><defs><linearGradient id="rnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1324"/><stop offset="1" stop-color="#28385a"/></linearGradient><radialGradient id="rnWin" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffe2a0"/><stop offset="1" stop-color="#e8a54a"/></radialGradient></defs><rect width="360" height="230" fill="url(#rnSky)"/><path d="M0 120 L60 70 L110 105 L170 55 L240 100 L300 65 L360 110 V230 H0Z" fill="#1d2a45"/><path d="M150 72 L170 55 L190 70 L178 68 L170 62 L162 70Z M282 78 L300 65 L318 80 L306 77 L300 72 L292 79Z" fill="#e9eef7"/><rect x="70" y="108" width="220" height="92" fill="#2e3552"/><path d="M60 110 L180 70 L300 110Z" fill="#3a4266"/><path d="M60 110 L180 70 L300 110 L292 112 L180 76 L68 112Z" fill="#f4f7fc"/><rect x="88" y="124" width="22" height="26" rx="2" fill="url(#rnWin)"/><rect x="122" y="124" width="22" height="26" rx="2" fill="url(#rnWin)"/><rect x="156" y="124" width="22" height="26" rx="2" fill="url(#rnWin)"/><rect x="216" y="124" width="22" height="26" rx="2" fill="url(#rnWin)"/><rect x="250" y="124" width="22" height="26" rx="2" fill="#141a2c" stroke="#56618a" stroke-width="2"/><text x="261" y="143" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#c9a24b" text-anchor="middle">9</text><rect x="88" y="162" width="22" height="24" rx="2" fill="url(#rnWin)"/><rect x="250" y="162" width="22" height="24" rx="2" fill="url(#rnWin)"/><rect x="164" y="160" width="32" height="40" rx="3" fill="#6b3a2e"/><circle cx="190" cy="181" r="2" fill="#e1b96a"/><rect x="0" y="196" width="360" height="34" fill="#eef2f9"/><path d="M0 198 Q40 190 80 198 T160 198 T240 198 T320 198 T360 198 V230 H0Z" fill="#f8fafd"/><g transform="translate(206 186)" fill="#7a6f66"><ellipse cx="0" cy="6" rx="16" ry="6"/><path d="M12 4 Q20 -8 24 -14 Q28 -16 30 -12 Q28 -6 22 4Z"/><circle cx="27" cy="-14" r="4"/><path d="M-14 6 Q-24 0 -28 -6" stroke="#7a6f66" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(40 168) rotate(-14)"><rect x="0" y="0" width="34" height="22" rx="3" fill="#e8dcc0" stroke="#a8916a"/><circle cx="6" cy="11" r="2.5" fill="#28385a"/><text x="21" y="16" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#6b3a2e" text-anchor="middle">9</text><path d="M-2 11 Q-14 14 -22 24" stroke="#a8916a" stroke-width="1.4" fill="none"/><g transform="translate(-30 22) rotate(30)"><circle cx="0" cy="0" r="6" fill="none" stroke="#d9b45a" stroke-width="3"/><rect x="5" y="-1.5" width="18" height="3" fill="#d9b45a"/><rect x="17" y="1" width="3" height="5" fill="#d9b45a"/><rect x="21" y="1" width="2.5" height="4" fill="#d9b45a"/></g></g><g fill="#ffffff"><circle cx="30" cy="30" r="1.6"/><circle cx="80" cy="18" r="1.2"/><circle cx="130" cy="40" r="1.8"/><circle cx="210" cy="22" r="1.3"/><circle cx="250" cy="44" r="1.6"/><circle cx="330" cy="28" r="1.4"/><circle cx="300" cy="150" r="1.2"/><circle cx="50" cy="96" r="1.5"/><circle cx="345" cy="96" r="1.7"/><circle cx="120" cy="88" r="1.1"/><circle cx="200" cy="96" r="1.3"/></g></svg>`,
    sub: 'Snowed in at the Ptarmigan',
    key: [["🔔", "A bell keeps ringing for Room Nine. The hotel has eight rooms"], ["🗝️", "Somebody posted you its key. Find out who, and why you"], ["❄️", "Snowed in till Hogmanay, but there’s no clock on you"]],
    more: ["Double-tap a generator and it makes something; slide one thing onto its twin and they combine", "Generators cost nothing to tap, but need a breather now and then", "⏲️ The range timer wakes a sleeping generator at once. Morag lends you one; the till sells more, dearer every time, never above 150", "📬 Pigeonholes behind the desk open at stage 5, and one more every other stage after", "🛗 The Room Nine hatch asks for one thing at a time and sends a page back down", "Story orders need pages read, and some bills cost coins, so don’t spend every penny", "🎟️ Ally’s raffle table takes your spares for coins, and the odd wish; his own orders need tickets sold", "Top-level things fetch the best prices at the till, rare finds best of all", "Feed a generator some food or drink and its finds get rarer for a while", "🔥 The Hogmanay bonfire burns what you’ve finished with and pays you in sparks", "📦 Snowed-in parcels open for free, then fold away to nothing", "⏱️ Clockwork from the lobby clock hurries along every generator touching it", "Tap 🪙 to open the till"] },
  terms: {
    passName: 'Wish Book', tokenNoun: 'spark', tokenIcon: '✨',
    passHelp: '• Sparks ✨ come from generators, orders, the bonfire and the raffle<br>• Tap one twice to bank it: ✨ 1 · ⭐ 3 · 🌟 7 · 🌠 16<br>• Combining before you bank pays better, if there’s room on the board<br>• Every third reward brings one of Ally’s unposted letters ✉️',
    notesTitle: 'From the Ptarmigan Wish Book', notesItem: 'A new kind of spark. Tap it to read a line from the hotel’s Wish Book; it won’t combine until you have.',
    lettersTitle: 'Ally’s unposted letters', letterWord: 'Letter',
    sheetBlocked: 'That wing is shut up for the winter.', sheetTap: 'Shut up for the winter.',
    sideSold: '🎟️ Into Ally’s raffle. Your takings are on the board',
    sideSay: 'For the raffle! Every penny to the mountain rescue.', sideLucky: 'A lucky ticket! Something small, on the house.',
    doneTitle: 'Room Nine is open', doneHas: 'The orange is on the dressing table, and the bell has stopped.', doneNot: 'Keep going. Morag’s orange is still somewhere in Duncan’s lodge.',
    presentDesc: 'Left out for you, with your name on.',
    loreFound: 'Found in Duncan’s lodge', loreHeading: 'Duncan’s Lodge', loreEmpty: 'The lodge is still locked. Morag has the key, and opinions.',
  },
  complete: { title: 'Two-Fourteen', text: 'You opened Room Nine, read every page of Duncan’s night and found out who sent the key.',
    note: 'The Ptarmigan is yours till the snow melts. One chain nobody asked for is still in the boot room: Duncan’s first-foot gifts. Take it to the top and read what he hid behind the coal.' },
  focusTaps: [1,3,6,12,25],
  passMore: { every:20, rw:[['C',3]] },
  storage: { name:'Pigeonholes', one:'pigeonhole', e:'📬', from:5, every:2, max:10, intro:[
    ['N','Behind the night desk: a wall of wooden pigeonholes, one per room, and a dozen spares nobody has used since the telex.'],
    ['N','<em>• Tap 📬 to open the pigeonholes<br>• Slide a thing in to clear some space<br>• Tap it to take it back out<br>• Orders only count what’s on the board, so keep track of what’s tucked away</em>'],
  ]},
  rewards: {
    order: { coins:[[30,3],[14,2],[0,1]], xp:[[4,3],[2,2],[0,1]], points:[[3,2],[0,1]] },
    finale: [['C',4],['X',4],['N',3]],
    side: { coins:[[24,3],[8,2],[0,1]], bigPoints:24, timerAt:12, timerChance:0, lucky:[['C',1],['N',1]] },
    discovery: { coinsPerLevel:0, topCoins:8, xpFrom:3 },
    quests: [[['X',1],['E',1]],[['E',2],['H',1]],[['E',3],['H',1]],[['C',3],['H',2],['N',1]],[['E',4],['H',2],['N',2]],[['C',4],['H',3],['N',3]]],
    sell: { normal:[2,3,5,7,10,14,20], rare:[3,7,14,26], top:1.5 },
  },
  css: ":root{--bg:#121a2c;--panel:#1b2540;--panel2:#24304f;--wood:#3a2f2a;--wood2:#2f2622;--ink:#f3eee4;--muted:#a9b3c9;--gold:#d9b45a;--velvet:#a8433a}\n"
     + "body{background-image:radial-gradient(120% 60% at 50% -10%, #2a3a62 0%, transparent 60%)}\n"
     + "#title{background-image:radial-gradient(90% 55% at 50% 30%,#2c3d66 0%,transparent 70%)}\n"
     + "#board{box-shadow:0 0 0 3px #0d1322,0 0 0 4px #d9b45a88,0 14px 30px #000a}\n"
     + ".cell.sheet{background:repeating-linear-gradient(135deg,#3b3f52 0 10px,#343849 10px 20px)}\n"
     + ".dlg{background:linear-gradient(180deg,#24304f,#18213a)}\n.overlay{background:#070b16cc}\n#scene.clear{background:#070b1633}\n"
     + ".order.side{background:#2a2333}\n#toast .t{background:linear-gradient(180deg,#2b3a60,#1c2744);border-color:#d9b45a88}\n#title .go{background:linear-gradient(transparent,var(--bg) 30%)}",
  wheel: null,
  /* the Room Nine hatch (visitor engine): it asks for one thing; send it up and a page of Duncan's 1962 night log comes down.
     Page k can't arrive before the chapter where (pages the orders have asked for + 2) ≥ k: 3 · 5 · 8 · 12 · 18 · 20.
     Pages 1–8 stay before midnight; the escape starts at 10 (chapter 4); 13–16 (out of the door, the bus, why) need chapter 5. */
  bottles: { title:'📄 Duncan’s Night', sub:'Hogmanay 1962, one page at a time', icon:'📄', one:'Page', many:'pages', him:'the hatch',
    awayWho:'the hatch', rest: 90000, ahead: 2, wants:['P','F','T','L'], levels:[[0,1],[3,2],[8,3]],
    awayShort:'The hatch is quiet', awayIcon:'🔕', stuckShort:'The hatch stays shut. More pages come as the story goes on',
    doneShort:'Every page of Duncan’s night is back', readLabel:'Pages', whoWants:'Send up what the card asks for', empty:'Nothing has come down the hatch yet.',
    how:['The card in the hatch asks for one thing: drop it on the hatch','A page of an old night porter’s log comes back down, in order','Then the hatch has a rest before it asks again','Story orders count the pages you’ve read'],
    intro:[
      ['N','The hatch is the size of a bread bin, with a brass bell-pull and a painted 9. Tucked in the frame: a card, in neat old-fashioned writing.'],
      ['N','“Tea, no sugar. And whatever else this card asks for. — 9”'],
      ['N','<em>• The card asks for one thing: drop it on the hatch<br>• Something comes back down: a page from an old porter’s log<br>• Then it has a rest before it asks again<br>• Story orders count the pages you’ve read<br>• It never runs more than a couple of pages ahead of the story</em>'],
    ],
    last:[
      ['M','That’s the lot. Sixty-three years in a shortbread tin, and you’ve read every page of it.'],
      ['M','Dad would have liked you. He liked anybody who finished a job.'],
    ],
    pages:[
      {n:'6 p.m.', gift:['H',2], story:[['L','Wedding party in. Ninety-one for dinner, ninety-two chairs. Mr Gunn senior has hired a piper who is already unwell in the boot room.']]},
      {n:'7 p.m.', gift:['E',2], story:[['L','Bell from Nine. Tea, no sugar. The bride, ordering her own tea, on her own wedding night. Took it up myself.']]},
      {n:'8 p.m.', gift:['X',2], story:[['L','Speeches. The groom called her “a credit to the family”. She looked out of the window for most of it.']]},
      {n:'9 p.m.', gift:['E',3], story:[['L','Bell from Nine again. She wanted the name of every hill you can see from her window. I knew eleven. She wrote them down.']]},
      {n:'10 p.m.', gift:['N',2], story:[['L','First dance. Young Mr Gunn stood on her feet twice and apologised three times. He’s a decent lad. That might be half the trouble.']]},
      {n:'10:40 p.m.', gift:['C',2], story:[['L','Found her in the boot room in her wedding dress, sitting on the coal. Said she wanted to see where the snow gets in.']]},
      {n:'11 p.m.', gift:['N',2], story:[['L','She asked had I ever wanted something I wasn’t meant to. I said a motorbike. She laughed, properly, first time all day.']]},
      {n:'11:30 p.m.', gift:['H',1], story:[['L','Bell from Nine. A pencil, and paper. “Long paper, Mr Baird, if you have it.” I gave her the back of the wedding menu.']]},
      {n:'Midnight', gift:['V',2], story:[['L','The bells. Everybody kissing everybody. She stood at the top of the stairs and didn’t come down.']]},
      {n:'12:40 a.m.', gift:['E',2], story:[['L','Bell from Nine. “What time is the first bus south, Mr Baird?” Quarter past six, from the road. Seven miles.']]},
      {n:'1:20 a.m.', gift:['H',1], story:[['L','She showed me the menu. A list, both sides, small writing. Number one just says: Go. I read it twice and went for my coat.']]},
      {n:'2 a.m.', gift:['X',2], story:[['L','Gave her my coat. She gave me the ring box to keep. I taped it under the lodge drawer, where the boss never looks.']]},
      {n:'2:14 a.m.', gift:['N',2], story:[['L','Out by the back door. Wee Morag on the stairs in her nightie, wanting water. The young lady gave her the orange off her tray.']]},
      {n:'2:40 a.m.', gift:['E',3], story:[['L','She rode the red sledge; I pulled it, on my father’s skis. She talked the whole seven miles, like someone let out of a box.']]},
      {n:'5:50 a.m.', gift:['H',2], story:[['L','The road. She had nine shillings. I made up the fare and pencilled “paid, D.B.” on the ticket so the driver wouldn’t argue.']]},
      {n:'6:15 a.m.', gift:['C',2], story:[['L','At the bus door she said: “I like him far too much to spend fifty years being polite to him.” Then the doors shut.']]},
      {n:'8 a.m.', gift:['N',3], story:[['L','Back by breakfast. Told the boss I’d been seeing to the coal. Mr Gunn senior wants the police. Young Mr Gunn wants nobody to shout.']]},
      {n:'Noon, New Year’s Day', gift:['E',3], story:[['L','Young Mr Gunn sat on the stairs all morning. I took him tea, two sugars. I never said where she’d gone. She asked me not to.']]},
      {n:'3 January', gift:['X',3], story:[['L','Mr Gunn senior paid the boss to brick up Nine, “so nobody need look at it”. I let them. I kept the key.']]},
      {n:'Twelfth Night', gift:['H',2], story:[['L','My coat came back in the post, cleaned and folded. One line: “Ticked number one. Thank you. — P.”'],['L','Somebody will need that key one day. I’ll keep it till they do.']]},
    ] },
  /* The Ptarmigan Waltz: 3/4 in G mixolydian; a drone, a waltz bass and music box, then a soft bowed line takes the tune */
  music: { bpm: 96, beats: 96,
    mix: { lp: 2500, send: .5, rev: .5, fb: .22, dlp: 1400, wet: .15, wetToRev: true },
    pad: { wave: 'triangle', det: 7, g: .012, a: .6, lp: [600, 950, 650] },
    compose({voice, puff, pad, mallet, BEAT}) {
      const CH={G:[43,[55,59,62]], C:[36,[55,60,64]], F:[41,[57,60,65]], D:[38,[54,57,62]], Em:[40,[55,59,64]]};
      const SONG=['G','C','G','F', 'G','C','D','D', 'Em','C','G','F', 'C','D','G','G'];
      const MEL=[
        [[0,74,1.5],[1.5,76,.5],[2,74,1]], [[0,72,1],[1,71,1],[2,69,1]], [[0,67,2],[2,71,1]], [[0,69,1.5],[1.5,72,.5],[2,77,1]],
        [[0,79,1.5],[1.5,77,.5],[2,74,1]], [[0,76,1],[1,72,1],[2,76,1]], [[0,74,2],[2,72,1]], [[0,71,1],[1,69,2]],
        [[0,71,1.5],[1.5,72,.5],[2,74,1]], [[0,76,1],[1,79,1],[2,76,1]], [[0,74,1.5],[1.5,72,.5],[2,71,1]], [[0,72,1],[1,69,2]],
        [[0,72,1],[1,76,1],[2,79,1]], [[0,81,1.5],[1.5,79,.5],[2,78,1]], [[0,79,1],[1,74,1],[2,71,1]], [[0,67,3]],
      ];
      const low=(m,t,dur,g)=>{ voice({m,t,dur,g,a:.015,wave:'sine',det:0,lp:380,lpEnd:240}); };
      const tick=(m,t,g)=>voice({m,t,dur:.3,g,a:.01,wave:'triangle',det:5,lp:1800,lpEnd:650});
      const bow=(m,t,len)=>{ voice({m,t,dur:len*BEAT*.95,g:.018,a:.09,wave:'sawtooth',det:6,lp:1300,lpEnd:900}); voice({m:m-12,t,dur:len*BEAT*.95,g:.012,a:.1,wave:'sine',det:0,lp:900}); };
      for(let bar=0;bar<32;bar++){
        const half=Math.floor(bar/16), b16=bar%16, t0=bar*3*BEAT+.02, [root,chord]=CH[SONG[b16]];
        pad([root+12,root+19],t0,BEAT*3.1);
        low(root,t0,BEAT*1.2,.13);
        chord.forEach(m=>{ tick(m,t0+BEAT,.011); tick(m,t0+2*BEAT,.009); });
        puff({t:t0, dur:.06, g:.004, f:2000, to:1300});
        MEL[b16].forEach(([bt,m,len])=>{ const t=t0+bt*BEAT;
          if(!half) mallet(m,t,.05,Math.min(1.5,len*BEAT+.5));
          else { bow(m,t,len); mallet(m+12,t,.012,len*BEAT*.5); } });
        if(b16===7||b16===15) [86,83,79].forEach((m,j)=>mallet(m,t0+(1+j*.33)*BEAT,.01,.8));
      }
    } },
};

const CONFIG = {
  chargerScale: 1/6,
  cols: 7, rows: 9,
  saveKey: 'merge-stories:room-nine',
  sosTimer: false,
};

const CHAINS = {
  P:{name:'Desk Papers', items:[
    {e:'🧾',n:'Bar Tab'},{e:'🏷️',n:'Luggage Tag'},{e:'📨',n:'Telegram'},{e:'🗞️',n:'Old Gazette'},
    {e:'📕',n:'Guest Register'},{e:'🗂️',n:'Box of Registers'},{e:'🗃️',n:'Card Index'}]},
  F:{name:'Linen & Coats', items:[
    {e:'🧵',n:'Cotton Reel'},{e:'🧦',n:'Hiking Socks'},{e:'🧤',n:'Kid Gloves'},{e:'🧣',n:'Tartan Sash'},
    {e:'👒',n:'Going-Away Hat'},{e:'👗',n:'Going-Away Dress'},{e:'🧥',n:'Travelling Coat'}]},
  T:{name:'Boot Room', items:[
    {e:'🪵',n:'Kindling'},{e:'🪓',n:'Hatchet'},{e:'🧹',n:'Yard Brush'},{e:'🔦',n:'Storm Lantern'},
    {e:'⛏️',n:'Ice Pick'},{e:'🛷',n:'Red Sledge'},{e:'🎿',n:'Pair of Skis'}]},
  L:{name:'Ceilidh Kit', items:[
    {e:'🔔',n:'Hand Bell'},{e:'🪈',n:'Tin Whistle'},{e:'🥁',n:'Snare Drum'},{e:'🪗',n:'Accordion'},
    {e:'🎻',n:'Fiddle'},{e:'🎼',n:'Book of Ceilidh Tunes'}]},
  E:{name:'From the Larder', type:'boost', items:[
    {e:'🍵',n:'Cup of Tea'},{e:'☕',n:'Milky Coffee'},{e:'🥣',n:'Bowl of Porridge'},{e:'🥞',n:'Drop Scones'},{e:'🍳',n:'Full Breakfast'}]},
  C:{name:'Coins', type:'res', claim:'coins', items:[
    {e:'🪙',n:'Sixpence',v:1},{e:'💷',n:'Ten-Bob Note',v:5},{e:'👛',n:'Porter’s Tips',v:12},{e:'💰',n:'Night’s Takings',v:30},{e:'💎',n:'Lost Brooch',v:75}]},
  X:{name:'Applause', type:'res', claim:'xp', items:[
    {e:'👏',n:'Clap',v:1},{e:'🥳',n:'Whoop',v:3},{e:'🎉',n:'Party Popper',v:8},{e:'🎊',n:'Confetti Shower',v:20},{e:'🏅',n:'Ceilidh Medal',v:50}]},
  N:{name:'Sparks', type:'res', claim:'points', items:[
    {e:'✨',n:'Spark',v:1},{e:'⭐',n:'Star',v:3},{e:'🌟',n:'Bright Star',v:7},{e:'🌠',n:'Shooting Star',v:16}]},
  H:{name:'Skips', type:'res', claim:'skip', items:[{e:'⏳',n:'Egg Timer',v:15},{e:'⌛',n:'Long Sand-Glass',v:60},{e:'🗓️',n:'Torn-Off Week',v:240}]},
  B:{name:'Keepsakes', rare:true, items:[{e:'💌',n:'Love Note'},{e:'📷',n:'Box Camera'},{e:'🎞️',n:'Roll of Film'},{e:'🖼️',n:'Framed Photograph'}]},
  K:{name:'Sewing Box', rare:true, items:[{e:'🧷',n:'Safety Pin'},{e:'🪡',n:'Needle and Thread'},{e:'🎀',n:'Satin Ribbon'},{e:'👑',n:'Wedding Tiara'}]},
  R:{name:'Wedding Breakfast', rare:true, items:[{e:'🥂',n:'Champagne Coupe'},{e:'🍽️',n:'Wedding China'},{e:'🕯️',n:'Silver Candlestick'},{e:'🦢',n:'Ice-Swan Mould'}]},
  /* never asked for by any order: the ending points you at it */
  W:{name:'First-Foot Gifts', rare:true, items:[{e:'🧂',n:'Pinch of Salt'},{e:'🪨',n:'Lump of Coal'},{e:'🍪',n:'Shortbread'},
    {e:'🥃',n:'Duncan’s Dram', secret:true, loreTitle:'Behind the Coal',
     lore:'Behind the coal in the boot room: a dram glass and a note in Duncan’s hand. “I cut the wire to the Room Nine bell myself, in January 1963. If you ever hear it ring, pour one for her.”'}]},
  M:{name:'Duncan’s Lodge', story:true, items:[
    {e:'🔖',n:'Spare Key Tag', lore:'From the lodge key board. Every hook has its key except one. Hook nine holds only this tag, the twin of the one on yours.'},
    {e:'💐',n:'Dried Bouquet', lore:'White heather, dried to paper. The ribbon is printed with a date: 31 December 1962. Nobody ever threw it.'},
    {e:'📋',n:'Seating Plan', lore:'Ninety-two names in fountain pen. Two of them, at the centre of the top table, scratched out with a pen-knife.'},
    {e:'💍',n:'Ring Box', lore:'Red leather, empty. Inside the lid: R & P · 31.12.62. It spent sixty-three years taped under the lodge drawer.'},
    {e:'🚌',n:'Bus Ticket', lore:'Inverness to London, 1 January 1963. A single, not a return. In the corner, in Duncan’s pencil: paid, D.B.'},
    {e:'📓',n:'Porter’s Logbook', lore:'Duncan’s night book for 1962, with the front pages torn out. Somebody has been sending them back to you, one at a time.'},
    {e:'🍊',n:'The Hogmanay Orange', lore:'Morag puts an orange in the night-desk drawer every Hogmanay, and has since she was six. “In case,” she says, and never says in case of what.'}]},
  ET:{name:'Range Timers', items:[{e:'⏲️',n:'Range Timer'}]},
  Q:{name:'Snowed-In Parcels', gen:true, items:[
    {e:'📦',n:'Snowed-In Parcel', free:true, uses:6, drop:[['C',1,30],['E',1,12],['X',1,20],['P',1,10],['F',1,10],['N',1,8],['V',1,6]]},
    {e:'📫',n:'Postbag', free:true, uses:14, drop:[['C',1,22],['C',2,12],['E',1,12],['E',2,4],['X',1,14],['N',1,5],['V',1,8],['H',1,8],['X',2,2]]}]},
  V:{name:'Clockwork', items:[
    {e:'🕐',n:'Loose Cog'},{e:'🕒',n:'Pair of Cogs'},{e:'🕕',n:'Clock Gears'},{e:'🕘',n:'Clock Movement'},
    {e:'⏱️',n:'Porter’s Stopwatch',hours:2},{e:'⏰',n:'Wind-Up Alarm',hours:4},{e:'⌚',n:'Pocket Watch',hours:8},{e:'🌀',n:'Master Clockwork',hours:16}]},
  gC:{name:'Lobby Clock', gen:true, main:'V', items:[
    {e:'🕰️',n:'Lobby Clock', charges:8, rechargeMs:240000, drop:[['V',1,85],['V',2,15]]},
    {e:'⛪',n:'Kirk Clock', charges:10, rechargeMs:200000, drop:[['V',1,60],['V',2,30],['V',3,10]]}]},
  Z:{name:'Hogmanay Bonfire', gen:true, items:[{e:'🔥',n:'Hogmanay Bonfire', want:true, wants:[['P',1],['P',2],['F',1],['F',2],['T',1],['T',3]], gives:'N', count:1}]},
  HT:{name:'The Room Nine Hatch', gen:true, bottles:true, items:[{e:'🛗',n:'The Room Nine Hatch'}]},
  gD:{name:'Writing Desk', gen:true, main:'P', rare:'B', items:[
    {e:'✒️',n:'Writing Desk', charges:24, rechargeMs:60000, drop:[['P',1,75],['P',2,10],['B',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🗄️',n:'Roll-Top Bureau', charges:20, rechargeMs:75000, drop:[['P',1,44],['P',2,28],['P',3,10],['B',1,9],['B',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏤',n:'Village Post Office', charges:16, rechargeMs:90000, drop:[['P',1,22],['P',2,30],['P',3,22],['P',4,6],['B',1,8],['B',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gS:{name:'Linen Press', gen:true, main:'F', rare:'K', items:[
    {e:'🛏️',n:'Linen Press', charges:24, rechargeMs:60000, drop:[['F',1,75],['F',2,10],['K',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🫧',n:'Hotel Laundry', charges:20, rechargeMs:75000, drop:[['F',1,44],['F',2,28],['F',3,10],['K',1,9],['K',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🚐',n:'Draper’s Van', charges:16, rechargeMs:90000, drop:[['F',1,22],['F',2,30],['F',3,22],['F',4,6],['K',1,8],['K',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gT:{name:'Boot Room', gen:true, main:'T', rare:'W', items:[
    {e:'🥾',n:'Boot Room', charges:24, rechargeMs:60000, drop:[['T',1,75],['T',2,10],['W',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🏚️',n:'Woodshed', charges:20, rechargeMs:75000, drop:[['T',1,44],['T',2,28],['T',3,10],['W',1,9],['W',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🚜',n:'Snowplough', charges:16, rechargeMs:90000, drop:[['T',1,22],['T',2,30],['T',3,22],['T',4,6],['W',1,8],['W',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gL:{name:'The Ballroom', gen:true, main:'L', rare:'R', items:[
    {e:'🎹',n:'The Ballroom', charges:24, rechargeMs:60000, drop:[['L',1,75],['L',2,10],['R',1,8],['E',1,2],['C',1,7],['X',1,2],['N',1,5]]},
    {e:'🎺',n:'Brass Band Case', charges:20, rechargeMs:75000, drop:[['L',1,44],['L',2,28],['L',3,10],['R',1,9],['R',2,3],['E',1,2],['C',1,6],['X',1,2],['N',1,5]]},
    {e:'🏰',n:'Castle Ballroom', charges:16, rechargeMs:90000, drop:[['L',1,22],['L',2,30],['L',3,22],['L',4,6],['R',1,8],['R',2,5],['E',1,2],['C',1,6],['X',1,3],['N',1,6]]}]},
  gM:{name:'Duncan’s Lodge', gen:true, main:'M', rare:'X', items:[
    {e:'🚪',n:'Duncan’s Lodge', charges:24, rechargeMs:60000, drop:[['M',1,80],['M',2,8],['X',1,7],['C',1,5],['N',1,5]]},
    {e:'🧳',n:'Night Porter’s Trunk', charges:20, rechargeMs:75000, drop:[['M',1,50],['M',2,26],['M',3,10],['X',1,8],['X',2,3],['C',1,3],['N',1,5]]},
    {e:'🏡',n:'Duncan’s Cottage', charges:16, rechargeMs:90000, drop:[['M',1,26],['M',2,30],['M',3,20],['M',4,6],['X',1,8],['X',2,4],['C',1,2],['N',1,6]]}]},
  gK:{name:'Morag’s Larder', gen:true, main:'E', items:[
    {e:'🫙',n:'Morag’s Larder', free:true, charges:3, rechargeMs:480000, drop:[['E',1,70],['E',2,25],['E',3,5]]}]},
};

/* board: 9 rows × 7. The bottom three rows are open from the start; each chapter opens another shut-up wing */
const LAYOUT = [
  'bL4 bM3 bgT1 bP5 bF5 bC3 bM4',   // zone 3: opens chapter 4
  'bX2 wL2 bgM1 bF2 bT4 wM2 bP3',
  'bP4 bgL1 bT3 bF4 bL3 bgD1 bM2',  // zone 2: opens chapter 3
  'bM1 bF3 wL1 bQ1 bP2 bT1 wM1',
  'bF1 bQ1 bT2 bgS1 bP2 bF3 bL1',   // zone 1: opens chapter 2
  'bP3 wT2 bF2 wE2 bL2 bP1 wT1',
  'bT1 wF1 bQ1 bF2 bgT1 wP1 bP1',   // zone 0: the front hall
  'wP2 o. oF1 o. oP1 o. wF2',
  'oE1 o. ogS1 o. ogD1 o. oE1',
];

const CAST = {
  N:{name:'', av:''},
  M:{name:'Morag', av:'🗝️'},
  E:{name:'Effie', av:'🎧'},
  A:{name:'Ally', av:'🎟️'},
  B:{name:'Brodie', av:'🐕'},
  L:{name:'Night log, 1962', av:'📄'},
  W:{name:'The Wish Book', av:'📖'},
  P:{name:'A card from Gran', av:'💌'},
  G:{name:'Gran, on the phone', av:'☎️'},
  S:{name:'Ally’s Hogmanay Raffle', av:'🎟️'},
};

/* Question ladder (STORY.md): a bell for a room that doesn't exist → nine feet of nothing → the bridal suite and the legend →
   the groom → she left, and Duncan helped → Morag, the hatch, and Gran → the room, the list, the phone */
const CHAPTERS = [
  { title:'The Bell for Room Nine', zone:0, gifts:[],
    intro:[
      ['N','2:14 a.m., the twenty-seventh of December. Behind the front desk of the Ptarmigan Hotel, the bell for Room Nine rings.'],
      ['N','The Ptarmigan has eight rooms.'],
      ['N','In your pocket is the key that brought you here. It came in the post, no letter. The tag says ROOM 9 — FOR WHEN YOU NEED IT.'],
      ['M','Morag Baird. I own the place. Ignore the bell. There is no Room Nine. There never was.'],
      ['M','You’re the winter porter. Porters don’t answer bells for rooms that don’t exist.'],
      ['N','By the fire, a deerhound the size of a settee lifts his head, looks at the bell, and then, for a long moment, at you.'],
      ['N','<em>• Double-tap the ✒️ writing desk or 🛏️ linen press to make things<br>• Slide two the same together to combine them<br>• Fill orders to dig the old hotel out of its winter</em>'],
    ],
    outro:[
      ['N','Midnight. Effie has found a tape measure, and a look.'],
      ['E','Room Eight is eleven feet wide. The linen press is four. This corridor is twenty-four. That leaves nine feet of absolutely nothing.'],
      ['E','Nine feet. Room NINE. Is nobody else finding this deeply suspicious?'],
      ['M','Bed. All of you.'],
      ['N','Brodie stays where he is, stretched along the blank stretch of wall, one ear up.'],
      ['N','At 2:14, the bell rings again.'],
    ]},
  { title:'The Vanishing Bride', zone:1, gifts:[['gL',1],['gK',1],['ET',1]],
    intro:[
      ['N','The twenty-eighth. Snow over the porch roof. The phones are dead, and so is the wifi.'],
      ['E','No signal means no podcast, so I’m investigating the old-fashioned way. With biscuits and a notebook.'],
      ['M','The ballroom’s open, for what it’s worth. So’s my larder. And this is Dad’s range timer. There’s one. I’d like it back.'],
      ['N','<em>• 🎹 The ballroom makes ceilidh kit<br>• 🫙 Morag’s larder makes food and drink: feed a generator some and its finds get rarer<br>• ⏲️ The range timer wakes a sleeping generator: drag it onto one</em>'],
    ],
    outro:[
      ['N','Folded inside the old drum: a brochure from 1962. “Our Bridal Suite: Room Nine, with views to Ben Wyvis.”'],
      ['E','So there WAS a Room Nine. And I’ve found the legend in a tourist leaflet. The Vanishing Bride.'],
      ['E','Hogmanay 1962. At 2:14 a.m., a bride walked out of Room Nine into the snow. Never seen again.'],
      ['M','Tourist nonsense. Dad bricked that room up because the roof leaked.'],
      ['A','I’d thank you both not to call her that. The Vanishing Bride. She had a name.'],
      ['N','Ally goes up to Room Eight, and closes the door so quietly you hardly hear it.'],
    ]},
  { title:'The Top Table', zone:2, gifts:[['gM',1],['Z',1]],
    intro:[
      ['M','I’ve unlocked Dad’s old lodge. Nobody’s been in since the funeral. Mind the string. He kept string.'],
      ['E','And I’ve built a bonfire in the yard for the bells. Feed it the old year: anything you’re done with.'],
      ['N','<em>• 🚪 Duncan’s lodge: double-tap to go through his things<br>• 🔥 The bonfire: burn what you’ve finished with, and it pays you in sparks</em>'],
    ],
    outro:[
      ['E','Hogmanay 1962, in the register. Room Eight: Mr R. Gunn. Room Nine: “Mrs R. Gunn”, crossed out, and “Miss P.” written over it.'],
      ['E','And Room Eight, every Hogmanay since: Mr A. Gunn.'],
      ['N','Everybody looks at Ally. Ally looks at the register.'],
      ['A','Ronald Alasdair Gunn. Ally, since the school playground. I was the groom.'],
      ['A','I’ve come back every year, in case she did.'],
      ['M','All these years in my bar, Ally, and you never said a word.'],
      ['A','You never asked, Morag. Nobody asks the raffle man anything.'],
    ]},
  { title:'Two-Fourteen', zone:3, gifts:[['E',2]],
    intro:[
      ['E','Theory four: Ally did it. Problem: Ally is lovely. Theory five: Great-Grandad Duncan did it.'],
      ['M','Your great-grandad once carried a wasp outside in a teacup. In a blizzard.'],
      ['A','I didn’t do anything that night, Effie. That’s rather the trouble.'],
    ],
    outro:[
      ['E','A single ticket, paid by Great-Grandad. His sledge gone for hours. Theory six: she didn’t vanish. She left.'],
      ['M','…I was six. I came down for water, and there was a lady in a white coat at the back door.'],
      ['M','She gave me an orange. A whole orange, in the middle of the night. Then Dad took her out into the snow.'],
      ['A','She left. She didn’t vanish. She left me.'],
      ['N','Nobody says anything. Ally turns the ring box over, once.'],
      ['A','Good for her.'],
      ['E','But then why did a key to her room turn up in YOUR post?'],
    ]},
  { title:'Tea, No Sugar', zone:null, gifts:[['E',3],['gC',1]],
    intro:[
      ['N','The thirtieth. The road’s still shut, and Hogmanay is tomorrow.'],
      ['E','Every card in that hatch says “Tea, no sugar”. Do you know who takes tea with no sugar? Everybody over sixty. Useless.'],
      ['M','Dad’s lobby clock is yours now: look in your gifts. It runs eleven minutes fast. He said guests liked a head start.'],
      ['N','<em>(The 🕰️ lobby clock makes cogs. Combine them into a stopwatch or a watch, switch it on, and every generator touching it works twice as fast.)</em>'],
    ],
    outro:[
      ['N','Ten past two in the morning. You and Effie creep down to the old kitchen.'],
      ['N','Morag is down there, under the hatch shaft, with a tray: tea, no sugar, and the next page of her father’s logbook.'],
      ['M','…Aye. It’s me. It’s been me all week.'],
      ['M','A letter came in April, with her old list folded inside. “Send the key to my grandchild, Morag. They need it now.”'],
      ['M','“Let them find me a page at a time. Don’t you dare just tell them.”'],
      ['M','I sent her list up the shaft into Room Nine, to wait. Then I posted you the key.'],
      ['E','Her GRANDCHILD? Wait. The bride is YOUR gran?'],
      ['M','Peggy Lindsay. Dad’s sledge, my orange. She rings this hotel at 2:14 every New Year. Sixty-three years, and I’ve never told a soul.'],
      ['A','Peggy.'],
      ['N','Ally sits down on the kitchen step as if his knees have made the decision for him.'],
      ['N','Upstairs, in the empty corridor, the bell for Room Nine rings. Morag looks at the ceiling.'],
      ['M','That bell has never been me.'],
    ]},
  { title:'Hogmanay', zone:null, gifts:[['E',3]],
    intro:[
      ['N','Hogmanay. The plough got through at dawn, and half the glen is coming to the ceilidh.'],
      ['M','At two-fourteen tonight we open that room. Peggy’s orders.'],
      ['A','I’ll play the fiddle. I’ve sixty years of practice I never used.'],
      ['E','I’m recording everything. Mostly for the podcast. A wee bit for Gran.'],
    ],
    outro:[
      ['N','Two-thirteen on New Year’s morning. The ceilidh has gone quiet. The whole glen is in the corridor.'],
      ['N','Morag swings her father’s lump hammer, once. The plaster comes down like snow.'],
      ['E','Two-fourteen.'],
      ['N','You turn the key. Room Nine opens on 1962: the bed made, a tea tray for one, the curtains open on Ben Wyvis.'],
      ['N','On the dressing table, where Morag sent it in April: the wedding menu. On the back, in small capitals: “1. Go. 2. Eat a whole orange. 3. See the sea.”'],
      ['N','Every line is ticked, in different inks, down the years. The last one is in fresh biro: “31. Send the key.” Ticked.'],
      ['N','Beside it, a blank card with your name at the top, and a pen.'],
      ['N','On the wall, the bell for Room Nine rings. Nobody is touching it. Brodie thumps his tail, once.'],
      ['N','Downstairs, the desk phone rings.'],
      ['G','Well? Have you found it?'],
      ['G','Start small. Mine started with an orange. Write one line tonight, then go and do it.'],
      ['A','Might I…? Hello, Peg.'],
      ['G','Hello, Ronnie. Happy New Year. Thank you for letting me go.'],
      ['E','So nobody got murdered. Worst podcast ever. Best Hogmanay ever.'],
      ['M','Bed. All of you.'],
      ['N','Nobody goes to bed. Ally plays the Ptarmigan Waltz, and you write the first line.'],
    ]},
];

/* orders: the Lido's sizes. Ally's raffle (ids 200+) needs tickets sold; pages:n needs pages read; pay:n is a bill paid on hand-over
   (9 · 38 · 66 · 106 · 144 · 210 per chapter). Every order asks for something you could carry over to a friend. */
const TASKS = [
  // ch1 — the bell for Room Nine
  {ch:0, who:'B', need:[['F',2]], coins:8, say:'(The deerhound rests his chin on your shoe and looks hard at the linen press. He would like some hiking socks. He is not joking.)', beat:['B','<em>(He carries the socks down the corridor, lays them against a blank stretch of wall, and lies down on them.)</em>']},
  {ch:0, who:'E', need:[['P',2]], coins:8, say:'Effie Baird. Morag’s my gran. The bell went, didn’t it? I KNEW it. Find me a luggage tag; I’m labelling evidence.', beat:['E','This tag’s off the old luggage rack. It says “Room 9”. Underneath, in biro, someone’s added: “DON’T.”']},
  {id:200, side0:1, ch:0, who:'A', need:[['P',2],['F',1]], coins:8, say:'Ally Gunn, Room Eight, every Hogmanay since nineteen sixty-two. I run the raffle. Could you spare a luggage tag and a cotton reel for the prize table?', beat:['A','Very kind. It’s all for the mountain rescue. They dug me out of a drift in ’78; I’m still paying them back.'], more:[['A','Whatever you don’t want, the raffle will. Tickets a pound; the prizes are whatever turns up.'],['N','<em>(Ally’s Hogmanay Raffle is open. It always wants something: swap it your spares for coins, and the odd wish.)</em>']]},
  {ch:0, who:'M', pay:9, payFor:'the boiler coal', need:[['P',3]], coins:10, say:'Porters keep the desk tidy. There’s a telegram in the drawer I never got round to. Fetch it. And it’s nine for the boiler coal; this isn’t a charity.', beat:['M','“CONGRATULATIONS ON THE HOTEL STOP DUNCAN DESERVES IT STOP P.” 1979. Hm. Wrong drawer.']},
  {ch:0, who:'B', need:[['T',1],['F',2]], gifts:[['HT',1]], coins:8, say:'(Brodie is scratching at the panelling beside Room Eight. He has brought you a stick of kindling and another sock, as if that settles it.)', beat:['N','Behind the loose panel: a little wooden hatch with a brass bell-pull and a painted 9.'], more:[['N','<em>(The Room Nine hatch is in your gifts. Put it on the board and see what it wants.)</em>']]},
  {ch:0, who:'E', after:true, bottles:1, need:[['T',2],['F',3]], coins:12, say:'Read whatever came down that hatch. Then a hatchet and some gloves, please. For the panelling. For science.', beat:['M','Nobody is taking a hatchet to my panelling. The gloves you can keep. Give me that.']},
  // ch2 — the vanishing bride
  {ch:1, who:'B', need:[['L',2]], coins:12, say:'(Brodie has found the ballroom piano and is howling at it. He would like a tin whistle to howl at instead.)', beat:['B','<em>(He howls one long note at the whistle. Down the corridor, very softly, the hatch knocks back.)</em>']},
  {ch:1, who:'E', pay:18, payFor:'lamp paraffin', need:[['P',4]], coins:14, say:'I need an old gazette from the desk, the older the better. Gran says it’s eighteen for lamp paraffin, which feels like a lot for fire.', beat:['E','The Ptarmigan Gazette, January 1963. Somebody has cut the front page out. Neatly. With nail scissors.']},
  {ch:1, who:'M', need:[['F',4]], coins:12, say:'The ceilidh’s on, snow or no snow. Find me a tartan sash; the moths had mine.', beat:['M','That’s not mine. That’s a bride’s sash. Who has been keeping a bride’s sash in my linen press?']},
  {id:201, ch:1, who:'A', sales:3, need:[['F',3]], coins:12, say:'Three tickets sold, and a pair of kid gloves for the prize table. Folk bid daft money for gloves in a blizzard.', beat:['A','Gone to the minister for four pounds. I’ve never seen a man so warm and so smug at once.']},
  {ch:1, who:'B', bottles:3, need:[['T',3],['L',1]], coins:14, say:'(Three pages down. Now Brodie wants a yard brush and a hand bell. He sweeps nothing. He rings nothing. He waits.)', beat:['N','You ring the hand bell by the blank wall. The hatch knocks back, softly. Somebody is on the other side.']},
  {ch:1, who:'E', pay:20, payFor:'a new fuse', need:[['P',4],['K',2]], coins:16, say:'Another gazette, and a needle and thread: I’m pinning theories to the curtains. Also the fuse box ate a fuse. Twenty.', beat:['E','Theory one: the bride was murdered. Theory two: by the groom. Theory three: the groom is STILL HERE. Discuss.']},
  {x:1, ch:1, who:'M', need:[['F',4],['L',3]], coins:14, say:'A sash, and the snare drum from the ballroom cupboard. Hogmanay without a drum is just a Thursday.', beat:['M','Dad played this drum every Hogmanay till he was eighty. Badly. Never missed a year.']},
  // ch3 — the top table
  {ch:2, who:'B', need:[['M',2]], coins:16, say:'(Brodie noses under Duncan’s desk and backs out sneezing. He wants whatever made him sneeze.)', beat:['N','A bridal bouquet, dried to paper. White heather, and a ribbon printed with a date: 31 December 1962.']},
  {ch:2, who:'M', need:[['L',4],['R',2]], coins:18, say:'The ballroom accordion, and a plate of the old wedding china. Don’t ask what I want sixty-year-old china for. I don’t know yet.', beat:['M','Every plate says “R &”, and the rest is scratched off. All three hundred. Somebody had a long night.']},
  {ch:2, who:'E', pay:22, payFor:'candles', need:[['F',5]], coins:18, say:'There’s a going-away hat in lost property. It’s what brides change into to leave the party. Fetch it? And twenty-two for candles; the lodge has no bulbs.', beat:['E','Hatpin still in it. And a sprig of white heather tucked in the band, same as the bouquet.']},
  {id:202, ch:2, who:'A', sales:4, need:[['B',2]], coins:18, say:'Four more tickets, and a box camera for the top prize. There’s always someone who wants a camera they’ll never use.', beat:['A','There’s still film in it. I won’t have it developed. Some pictures are best left where they are.']},
  {ch:2, who:'B', bottles:6, need:[['M',3]], coins:20, say:'(Six pages down. Brodie pulls a long roll of card off the lodge shelf and will not give it back.)', beat:['N','The 1962 seating plan. Two names at the centre of the top table, scratched out with a pen-knife.']},
  {ch:2, who:'E', pay:22, payFor:'the phone line', need:[['P',5]], coins:18, say:'I need the guest register for 1962. And twenty-two to fix the phone line. No signal, no podcast, no point.', beat:['E','Hogmanay 1962. Room Nine, the bridal suite: two nights booked. Only the first one was ever paid for.']},
  {x:1, ch:2, who:'M', pay:22, payFor:'the sweep', need:[['P',5],['B',2]], coins:20, say:'The register back, please, and that camera. And twenty-two for the sweep. The chimney’s started talking.', beat:['M','Dad’s handwriting, all through it. He wrote “Miss P.” over the top of somebody’s married name. Why would Dad do that?']},
  // ch4 — two-fourteen
  {ch:3, who:'B', need:[['M',4]], coins:22, say:'(Brodie sits in front of Ally and stares at the lodge drawer. He wants what’s under it.)', beat:['N','An empty ring box. Inside the lid: R & P · 31.12.62. Ally holds it a long time, and says nothing.']},
  {ch:3, who:'M', pay:26, payFor:'the plough’s diesel', need:[['T',5],['K',3]], coins:22, say:'An ice pick for the front step, and a satin ribbon. And twenty-six for the plough’s diesel; the road won’t dig itself.', beat:['M','Dad cleared the front step every single night that winter. As if somebody might come back up it.']},
  {ch:3, who:'E', pay:26, payFor:'batteries', need:[['F',5],['P',6]], coins:22, say:'The going-away hat again, and the box of registers. Twenty-six for batteries; my recorder’s dying and so is my career.', beat:['E','Every register since 1964 has the same pencil note on New Year’s Day: “2:14. Phone, desk. D.B.” Every single year.']},
  {id:203, ch:3, who:'A', sales:5, need:[['L',3]], coins:22, say:'Five more tickets, and that snare drum for the raffle. Somebody in this hotel should own a drum who can play one.', beat:['A','Duncan played that drum at my wedding. Loudly. He was the last one dancing, and the only one smiling.']},
  {ch:3, who:'B', bottles:10, need:[['M',5]], coins:26, say:'(Ten pages down. Brodie lies against the blank wall and puts one paw on the lodge’s ticket spike.)', beat:['N','On the spike: a bus ticket. Inverness to London, 1 January 1963. A single. In pencil: “paid, D.B.”']},
  {ch:3, who:'E', pay:27, payFor:'developing the film', need:[['B',3],['F',6]], coins:20, say:'A roll of film and the dress from the press. Twenty-seven to develop it, if the chemist in the village ever digs out.', beat:['E','One photo. The ballroom, midnight, 1962. Everyone’s watching the band. A girl in a going-away dress is watching the door.']},
  {x:1, ch:3, who:'A', pay:27, payFor:'the band’s whisky', need:[['T',6],['K',3]], coins:24, say:'The red sledge from the woodshed, and a satin ribbon. And twenty-seven towards the band’s whisky. House rules.', beat:['A','Duncan had a sledge just like this. It went missing that night. So did he, till breakfast.']},
  // ch5 — tea, no sugar
  {ch:4, who:'M', pay:28, payFor:'coal', need:[['T',6],['L',5]], coins:28, say:'The sledge, and the fiddle from the band case. Twenty-eight for coal. If we’re having a Hogmanay, we’re having it warm.', beat:['M','Dad’s fiddle. He never could play it. Kept it tuned anyway, in case somebody came who could.']},
  {ch:4, who:'E', pay:29, payFor:'the fireworks licence', need:[['F',6],['L',6]], coins:30, say:'The dress, and the book of ceilidh tunes. And twenty-nine for a fireworks licence, which is apparently a real thing.', beat:['E','Pencilled on the last page: “The Ptarmigan Waltz. For P., who left before the last dance.”']},
  {ch:4, who:'M', pay:29, payFor:'the plough, again', need:[['M',5],['R',3]], coins:30, say:'The bus ticket, and a silver candlestick to weigh it down. Twenty-nine for the plough again. The man’s a bandit.', beat:['M','London. She went to London with Dad’s coat and my orange. I hope she liked it there.']},
  {id:204, ch:4, who:'A', sales:6, pay:29, payFor:'the top prize', need:[['P',6]], coins:30, say:'Six more tickets, and the box of registers. And twenty-nine for the top prize: a summer weekend here, for two.', beat:['A','Sixty-four raffles. I always told myself it was for the mountain rescue.']},
  {ch:4, who:'B', bottles:16, need:[['P',7],['K',3]], coins:30, say:'(Sixteen pages. Brodie has dragged the card index out of the bureau and is sitting on it, guarding a satin ribbon.)', beat:['N','Under P in the index, one card: “P. — via the hatch. Tea, no sugar.” The handwriting is Morag’s.']},
  {x:1, ch:4, who:'E', pay:29, payFor:'new hatch rope', need:[['F',6],['T',6]], coins:30, say:'The dress again, and the sledge. Twenty-nine for rope: the hatch rope’s fraying, and I want to know who’s pulling it.', beat:['E','The hatch rope doesn’t go up to Room Nine. It goes DOWN, to the old kitchen.']},
  // ch6 — hogmanay
  {ch:5, who:'M', pay:50, payFor:'the ceilidh band', need:[['T',7],['R',4]], coins:34, say:'A pair of skis for the porch, and the ice-swan mould. Fifty for the band. Don’t argue with me, it’s Hogmanay.', beat:['M','Dad’s father’s skis. Dad wore them the night he took her to the road. Seven miles, and back by breakfast.']},
  {ch:5, who:'B', need:[['M',6]], coins:34, say:'(Brodie brings you a logbook with its front pages torn out, then lies down at the kitchen door to wait for the rest.)', beat:['N','Duncan’s night book, every torn page put back. The last line: “Kept the key. Somebody will need it.”']},
  {ch:5, who:'E', pay:50, payFor:'fireworks', need:[['F',7],['B',4]], coins:34, say:'The travelling coat, and a frame for that photo. Fifty for fireworks; I am not starting this year in the dark.', beat:['E','Framed. The girl in the going-away dress, watching the door. You’ve got her eyebrows. It’s honestly a bit much.']},
  {x:1, ch:5, who:'A', pay:50, payFor:'next year’s Room Eight', need:[['L',6],['R',4]], coins:34, say:'The tune book, and the ice-swan for the top table. And fifty for next year’s Room Eight. I’m booking early, for once in my life.', beat:['A','The Ptarmigan Waltz. Duncan wrote it and never could play it. I’ll play it at two-fourteen.']},
  {ch:5, who:'P', bottles:20, pay:60, payFor:'the wall', need:[['M',7]], coins:50, say:'“Read every page. Pay Morag for the wall: she’ll say no, insist. Then bring an orange, and open the door. — P.”'},
];

/* the Wish Book: points unlock rewards and, every third, one of Ally's unposted letters. Letters wait until he's been unmasked as the groom */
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
/* Ally: the man who was left. His letters, never posted, kept in the Room Eight drawer */
const FELIX=[
  [['N','Folded into the reward: a letter in an old man’s careful hand, never posted. The Room Eight drawer is full of them.'],['A','“1963. P. — I sat on the stairs till the plough came. Nobody would tell me which way you went. I hope it was somewhere warm. — R.”']],
  [['A','“1971. Married Jean, a schoolteacher from Dingwall. She knows all about you. She says you did me a kindness. I’m beginning to think she’s right.”']],
  [['A','“1994. Thirty-two raffles. Morag says I’m part of the furniture. I stopped waiting for the door years ago. I come for the company now.”']],
  [['A','“2019. Jean died in March. I still came. Peg, I hope you wrote a list that night, and ticked off every line.”']],
  [['A','“This Hogmanay. Room Eight again: sixty-four years. Whatever is behind that wall, Peg, I hope it isn’t sad. I hope it’s a door.”']],
];
/* the hotel's Wish Book: one line per guest every Hogmanay since 1931. Four hands, building to the thesis */
const MOON_NOTES=[
  [['N','The Ptarmigan’s Wish Book lives on the bar: one line per guest, every Hogmanay since 1931.'],['W','“1958, in pencil capitals: I WISH FOR SNOW. (It snowed. Everyone blamed me. Aged 7.)”']],
  [['W','“1961. D. Baird, night porter: To stay exactly where I am. If that’s allowed.”']],
  [['W','“1963. Morag, aged seven and a half: For the lady with the orange to come back.”']],
  [['W','“1962. P.: To be brave once. Properly. Before I’m too old to be anything else.”']],
];
const P2={ shopName:'The Night-Desk Till', shopBlurb:'Morag’s prices, Morag’s rules. Bills come out of the same purse, so keep a bit back' };
const SHOP_ITEMS=[
  {id:'ET', item:['ET',1], price:{base:35, mult:1.3, max:150}, what:'Wakes one sleeping generator. Drag it onto the one you want. Dearer every time, never above 150'},
  {id:'H1', item:['H',1], price:60, what:'Hurries every generator and the larder along by 15 minutes'},
  {id:'E2', item:['E',2], price:25, what:'Milky coffee: drop it on a generator for 3 taps of rarer finds'},
];

const REFLECTIONS=[
  ['N','March. The road is clear, and the snow has gone back up to the tops.'],
  ['M','Room Nine’s been plastered and painted. It’s a guest room again, booked every Hogmanay till 2031.'],
  ['E','The podcast has eleven listeners. Nine of them are Peggy’s bowling club. It’s a start.'],
  ['A','Peg and I talk on Sundays now. Mostly about the weather. It’s the best weather I’ve ever had.'],
  ['G','Your list came in the post. Line one ticked already. Good. Now line two.'],
  ['N','Brodie still sleeps against the wall of Room Nine. At 2:14, now and then, his tail thumps once.'],
];

/* each generator gets a line the first time it appears. Zone-0 ones are narrated: nobody has been introduced yet */
const GEN_STORY={
  gD1:[['N','The writing desk in the front hall. Pigeon-grey ink, a blotter, and sixty years of other people’s bar tabs.']],
  gD2:[['N','A roll-top bureau. The roll sticks halfway, like it’s thinking about whether to let you in.']],
  gD3:[['M','The village post office. Mrs Ross runs it and reads every postcard. She calls it “sorting”.']],
  gS1:[['N','The linen press: deep shelves of sheets, a smell of lavender and mothballs, and things nobody has unfolded in years.']],
  gS2:[['M','The hotel laundry. Two mangles, one temper. Both mine.']],
  gS3:[['A','The draper’s van from Dingwall. Jean bought her wedding gloves off that van. Different driver.']],
  gT1:[['N','The boot room: wellies in pairs, coal in a heap, and a red sledge hung on a nail.']],
  gT2:[['M','The woodshed. Dad split every log in it. I’ve still not burned through his last winter.']],
  gT3:[['E','An actual snowplough. Gran, can I drive it? GRAN.']],
  gL1:[['M','The ballroom. Sprung floor, one piano, and a mirror ball Dad bought in 1977 and was very proud of.']],
  gL2:[['A','The brass band’s case. They left it here in 1984 and never came back for it. Musicians.']],
  gL3:[['E','A whole castle ballroom. I don’t know how. I’m not asking.']],
  gM1:[['M','Dad’s lodge. His chair, his kettle, his string. I’ve not sat in that chair. I’m not going to start.']],
  gM2:[['M','Dad’s porter’s trunk. He took it to every job he ever had. He only ever had the one job.']],
  gM3:[['M','Dad’s cottage, across the yard. The key’s under the boot scraper. Everybody knows.']],
  gK1:[['M','My larder. Help yourself. Feed a scone to a generator and it’ll try harder. Same as people.']],
  gC1:[['M','The lobby clock. Eleven minutes fast since 1979. Dad set it himself.']],
  gC2:[['A','The kirk clock. It strikes thirteen at midnight on Hogmanay. Nobody has ever fixed it, on purpose.']],
  Z1:[['E','The bonfire. Throw in what you don’t need any more and out pops a spark. That’s just science.']],
  Q1:[['N','A parcel the postie left on the step before the snow came. Nobody’s name on it. Fair game.']],
  Q2:[['N','A whole postbag, frozen to the step. Half of it is Christmas cards for people who left years ago.']],
  HT1:[['N','A hatch in the wall, where no hatch should be. The brass bell-pull is polished, as if someone uses it.']],
};

const QUESTS=[
  {id:'gen',     ic:'🔨', n:'Tap generators',            steps:[25,100,250,500,1000,2000]},
  {id:'merge',   ic:'🔗', n:'Combine things',            steps:[20,50,150,300,600,1200]},
  {id:'bottle',  ic:'📄', n:'Read pages from the hatch', steps:[3,8,15,20]},
  {id:'side',    ic:'🎟️', n:'Sell raffle tickets',       steps:[3,10,25,50,100]},
  {id:'compost', ic:'🔥', n:'Feed the bonfire',          steps:[3,10,25,50]},
  {id:'rare',    ic:'💎', n:'Turn up rare finds',        steps:[3,10,25,50,100]},
  {id:'story',   ic:'📜', n:'Fill story orders',         steps:[3,10,20]},
  {id:'high',    ic:'🌟', n:'Make level 5+ things',      steps:[3,10,25,60]},
  {id:'claim',   ic:'🪙', n:'Bank coins, applause & sparks', steps:[10,40,100,250]},
  {id:'open',    ic:'📦', n:'Open boxes & cobwebs',      steps:[10,25,45]},
  {id:'disc',    ic:'🧩', n:'Discover new things',       steps:[15,30,50,70]},
];
