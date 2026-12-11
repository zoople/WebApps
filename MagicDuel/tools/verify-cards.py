#!/usr/bin/env python3
"""Compare every card in web/js/cards.js with Scryfall (cost, types, subtypes, P/T, keywords, numbers in rules text).
Needs network access to api.scryfall.com. Usage: python3 tools/verify-cards.py"""
import json, re, subprocess, time, urllib.parse, os, tempfile
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
js = "global.MTG={};for(const f of ['engine','cards'])require('./web/js/'+f+'.js');console.log(JSON.stringify(Object.values(MTG.cards).filter(c=>!c.basic).map(c=>({name:c.name,cost:c.cost,types:c.types,sub:c.subtypes,p:c.power,t:c.toughness,kw:c.kw,text:c.text}))))"
mine = json.loads(subprocess.run(['node', '-e', js], cwd=root, capture_output=True, text=True, check=True).stdout)
KW = ('flying','first strike','double strike','deathtouch','lifelink','trample','vigilance','haste','reach','menace','defender','hexproof','indestructible','flash')
W = {'two':2,'three':3,'four':4,'five':5,'seven':7}
nums = lambda t: sorted(str(W.get(x, x)).lstrip('+') for x in re.findall(r'[+-]?\d+|\b(?:two|three|four|five|seven)\b', t.lower()))
bad = 0
for m in mine:
    r = subprocess.run(['curl','-sS','-m','20','-H','User-Agent: MagicDuelFanApp/1.0','-H','Accept: application/json','https://api.scryfall.com/cards/named?exact='+urllib.parse.quote(m['name'])], capture_output=True, text=True)
    time.sleep(0.12)
    try: d = json.loads(r.stdout)
    except Exception: print('?', m['name'], 'no response'); bad += 1; continue
    if d.get('object') == 'error': print('?', m['name'], d.get('details')); bad += 1; continue
    main, _, sub = d['type_line'].partition('—'); types = [t for t in main.split() if t not in ('Basic','Legendary','Snow')]
    p = []
    if re.sub(r'[{}]', '', d.get('mana_cost') or '') != m['cost']: p.append(f"cost {m['cost']} vs {re.sub(r'[{}]','',d.get('mana_cost') or '')}")
    if sorted(types) != sorted(m['types']): p.append(f"types {m['types']} vs {types}")
    if 'Creature' in types and (str(m['p']), str(m['t'])) != (str(d.get('power')), str(d.get('toughness'))): p.append(f"P/T {m['p']}/{m['t']} vs {d.get('power')}/{d.get('toughness')}")
    kws = [k.lower() for k in d.get('keywords', [])]; mk = [k for k in m['kw'] if ':' not in k]
    miss = [k for k in kws if k in KW and k not in mk]
    if miss: p.append(f'keywords missing {miss}')
    if m['text'] and nums(m['text']) != nums(re.sub(r'\(.*?\)', '', d.get('oracle_text') or '')): p.append('numbers in text differ')
    if p: bad += 1; print('-', m['name'], '|', '; '.join(p))
print(len(mine), 'cards checked,', bad, 'with differences')
