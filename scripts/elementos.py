"""Junta o PubChem (scripts/pubchem.json) com nomes e usos em português. Gera lib/elementos.json e lib/motor/massas.ts"""
import json,re
R=json.load(open('scripts/pubchem.json'))['Table']['Row']; U={l.split('|')[0]:l.rstrip('\n').split('|')[1:] for l in open('scripts/usos.txt')}
# massas padrão abreviadas da IUPAC onde o PubChem traz menos algarismos
FIX={'Li':6.94,'S':32.06,'Ar':39.95,'Ca':40.078,'Fe':55.845,'Cu':63.546,'Zn':65.38,'Br':79.904,'Kr':83.798,'Zr':91.224,'Ru':101.07,'Ag':107.8682,'Cd':112.414,'Xe':131.293,'Ba':137.327,'Nd':144.242,'Sm':150.36,'Er':167.259,'Os':190.23,'Ir':192.217,'Pt':195.084,'Hg':200.592,'Tl':204.38,'Pb':207.2}
CAT={'Nonmetal':'nao-metal','Noble gas':'gas-nobre','Alkali metal':'alcalino','Alkaline earth metal':'alcalino-terroso','Metalloid':'semimetal','Halogen':'halogenio','Transition metal':'transicao','Post-transition metal':'outro-metal','Lanthanide':'lantanideo','Actinide':'actinideo'}
EST={'Gas':'gás','Solid':'sólido','Liquid':'líquido'}
fim=[2,10,18,36,54,86,118]; n=lambda s:float(s) if s else None; o=[]
for r in R:
    z,s,_,m,_,cfg,en,raio,ei,ae,ox,est,pf,pe,d,cat,ano=r['Cell']; z=int(z); per=next(i for i,x in enumerate(fim) if z<=x)+1; ini=([0]+fim)[per-1]; k=z-ini; tam=fim[per-1]-ini
    lan=57<=z<=71 or 89<=z<=103
    if per==1: g=1 if z==1 else 18
    elif tam==8: g=k if k<=2 else k+10
    elif tam==18: g=k
    else: g=k if k<=2 else (3 if lan else k-14)
    col=3+(z-57 if z<89 else z-89) if lan else g; lin=(9 if z<89 else 10) if lan else per
    c=lambda x:None if x is None else round(x-273.15,2)
    nome,uso=U[s]; mm=FIX.get(s,float(m)) 
    o.append(dict(z=z,s=s,nome=nome,massa=mm,grupo=None if lan else g,periodo=per,col=col,lin=lin,cat=CAT[cat],config=re.sub(r'\s*\((calculated|predicted)\)','',cfg),en=n(en),raio=n(raio),ei=n(ei),ae=n(ae),nox=[x.strip().replace('-','−') for x in ox.split(',') if x.strip()],estado=EST.get(est,'previsto '+{'Expected to be a Solid':'sólido','Expected to be a Gas':'gás','Expected to be a Liquid':'líquido'}.get(est,'')),pf=c(n(pf)),pe=c(n(pe)),dens=n(d),ano=None if ano=='Ancient' else int(ano),uso=uso))
json.dump(o,open('lib/elementos.json','w'),ensure_ascii=False,separators=(',',':'))
open('lib/motor/massas.ts','w').write('/** Massas atômicas em g/mol. Gerado por scripts/elementos.py. */\nexport const MASSAS: Record<string, number> = '+json.dumps({e['s']:e['massa'] for e in o})+';\n')
print(len(o),[(e['s'],e['massa']) for e in o if e['z']<104]); print({e['estado'] for e in o},[e['s'] for e in o if not e['nox']][:9],[e for e in o if e['s'] in('Fe','C')])
