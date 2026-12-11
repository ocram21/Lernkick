"""Import unchanged official 28x20 layouts; run with extracted KDE repository path.
No network or generated level geometry. Selection is an editorial campaign, not a
claim that all levels have been solved in the browser port.
"""
import sys,re,json,hashlib,pathlib
root=pathlib.Path(sys.argv[1]); out=pathlib.Path('public/games/gold-runner')
commit=sys.argv[2] if len(sys.argv)>2 else '834ff9af7e4a6577f8c76f2903ea4fb3a3448125'
authors={'tute':'Ian Wadham und Familie (Sammlungszuordnung; kein Einzelautor angegeben)','tutea':'Ian Wadham und Familie (Sammlungszuordnung; kein Einzelautor angegeben)','blb':'Jason Self','plws':'Peter Wadham','plwv':'Peter Wadham','kgr':'Marco Krüger und Mitwirkende (kein Einzelautor angegeben)','wad':'Peter, Simon, Genevieve und Ian Wadham','cnt':'Steve Mann','CM':'Steve Mann; Beiträge von Ian Wadham','MAZ':'Steve Mann','sot':'Stuart Popejoy','GMEP':'Gabriel Miltschitzky','GMGR':'Gabriel Miltschitzky','GRII':'Gabriel Miltschitzky','GotD':'Gabriel Miltschitzky','fd':'Jason Self','lars':'Lars Luthman'}
inventory={}; levels={}
for f in sorted((root/'gamedata').glob('game_*.txt')):
 s=f.read_text(); header=re.search(r'// G(\d+) ([TKS]) (\w+) (\w)',s)
 if not header:continue
 count,rules,key,skill=header.groups(); title=re.search(r'i18n\("([^"\n]+)',s[header.end():])[1]
 before=s.split('// L001')[0]; dwf=not bool(re.search(r'\.dwf false',before)); records=[]
 for m in re.finditer(r'// L(\d{3})\n(.*?)(?=// L\d{3}|\Z)',s,re.S):
  number=int(m[1]); chunk=m[2]; line=next(l for l in chunk.splitlines() if l.startswith('//  '))
  layout=line[4:]; assert len(layout)==560,(key,number,len(layout))
  assert set(layout)<=set(' REMXFZHNTab'),(key,number,set(layout))
  name=re.search(r'i18n\("([^"\n]*)',chunk)
  setting=re.search(r'// \.dwf (true|false)',chunk)
  rec={'collection':title,'sourceId':key,'sourceLevel':number,'name':name[1] if name else f'{title} {number}','author':authors[key],'license':'GPL-2.0-or-later (Projektlizenz; keine abweichende Level-Lizenz angegeben)','rules':rules,'digWhileFalling':setting[1]=='true' if setting else dwf,'rows':[layout[i:i+28] for i in range(0,560,28)],'sha256':hashlib.sha256(layout.encode()).hexdigest()}
  records.append(rec);levels[key,number]=rec
 inventory[key]={'title':title,'levels':len(records),'rules':rules,'skill':skill,'author':authors[key],'goldRange':[min(r['rows'].__str__().count('N') for r in records),max(r['rows'].__str__().count('N') for r in records)],'selected':[]}
 assert len(records)==int(count)
# Introduce navigation, ropes, digging, enemies and false bricks before tactics.
stages=[('Einstieg',[('tute',[1,2,5,3,4,6,7]),('blb',[4]),('plws',[3]),('tutea',[1])]),
 ('Einfach',[('blb',[1,3,6,8,9,10,11,12]),('plws',[4,6,7,8]),('tutea',[2,3,4])]),
 ('Mittel',[('blb',[14,18,22,26,30]),('plws',[13,16,20,24,28]),('kgr',[1,2,3,4,5]),('tutea',[5]),('fd',[1,2]),('cnt',[1,2])]),
 ('Anspruchsvoll',[('blb',[35,40,45,50]),('plws',[35,42,50,60]),('kgr',[6,7,8]),('fd',[3,5,8]),('wad',[1,5]),('CM',[1,3]),('MAZ',[1,2])]),
 ('Schwierig',[('blb',[55,60,65,70]),('plws',[70,80,90]),('wad',[6,9,12]),('cnt',[4,6]),('lars',[2,3]),('GMGR',[1,10]),('plwv',[2,3]),('GMEP',[2]),('sot',[2])]),
 ('Meisterklasse',[('plws',[97,100]),('plwv',[1,7,9]),('CM',[6,8]),('MAZ',[8]),('lars',[7]),('GMGR',[11]),('GRII',[3,7]),('GotD',[3]),('GMEP',[3]),('sot',[3])])]
campaign=[]
for stage,groups in stages:
 for key,nums in groups:
  for n in nums:
   rec={**levels[key,n],'id':len(campaign)+1,'stage':stage};campaign.append(rec);inventory[key]['selected'].append(n)
assert len(campaign)==100 and len({(r['sourceId'],r['sourceLevel']) for r in campaign})==100
out.joinpath('levels.json').write_text(json.dumps({'upstreamCommit':commit,'levels':campaign},ensure_ascii=False,indent=2)+'\n')
out.joinpath('collections.json').write_text(json.dumps(inventory,ensure_ascii=False,indent=2)+'\n')
for key in inventory:
 out.joinpath('upstream',f'game_{key}.txt').write_bytes(root.joinpath('gamedata',f'game_{key}.txt').read_bytes())
print(f'Imported {len(campaign)} levels from {len(inventory)} collections, upstream {commit}')
