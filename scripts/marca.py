"""Desenha o símbolo: Q que é um balão de fundo redondo, com o gargalo na perna da letra."""
import math,subprocess,os
c=110; R=92; r=67; h=29; hi=13; L=118; s=math.sqrt(.5)
P=lambda x,y:f"{c+(x-y)*s:.1f} {c+(x+y)*s:.1f}"   # gira 45 graus
a=math.sqrt(R*R-h*h); b=math.sqrt(r*r-hi*hi)
corpo=f"M{P(a,-h)}A{R} {R} 0 1 0 {P(a,h)}L{P(L,h)}L{P(L,-h)}ZM{P(b,-hi)}A{r} {r} 0 1 0 {P(b,hi)}L{P(L,hi)}L{P(L,-hi)}Z"
l0,l1,H,q=L-2,L+15,40,7.5
labio=f"M{P(l0+q,-H)}L{P(l1-q,-H)}A{q} {q} 0 0 1 {P(l1,-H+q)}L{P(l1,H-q)}A{q} {q} 0 0 1 {P(l1-q,H)}L{P(l0+q,H)}A{q} {q} 0 0 1 {P(l0,H-q)}L{P(l0,-H+q)}A{q} {q} 0 0 1 {P(l0+q,-H)}Z"
t=57; y=c-4; dx=math.sqrt(t*t-16)
liq=f"M{c-dx:.1f} {y}A{t} {t} 0 1 0 {c+dx:.1f} {y}C{c+34} {y-18} {c+20} {y-14} {c} {y}C{c-20} {y+14} {c-36} {y+14} {c-dx:.1f} {y}Z"
o=lambda x,y,k:f"M{x+k} {y}A{k} {k} 0 1 1 {x-k} {y}A{k} {k} 0 1 1 {x+k} {y}Z"
bol=o(118,70,11)+o(90,82,7.5)
def svg(a,b,d): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Química para Todos"><title>Química para Todos</title><path fill="{a}" fill-rule="evenodd" d="{corpo}"/><path fill="{a}" d="{labio}"/><path fill="{b}" d="{liq}"/><path fill="{d}" d="{bol}"/></svg>'
w=lambda n,x:open(n,'w').write(x)
w('docs/marca/simbolo.svg',svg('#0b0b0b','#f15f25','#ffae00')); w('docs/marca/simbolo-escuro.svg',svg('#fff','#f15f25','#ffae00')); w('docs/marca/simbolo-preto.svg',svg('#000','#000','#000'))
ic=lambda rx,k:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="{rx}" fill="#ffae00"/><g transform="translate({256-128*k},{256-128*k}) scale({k})"><path fill="#0b0b0b" fill-rule="evenodd" d="{corpo}"/><path fill="#0b0b0b" d="{labio}"/><path stroke="#fff" stroke-width="26" d="M{P(b,0)}L{P(L,0)}"/><path fill="#fff" d="M{c+r} {c}A{r} {r} 0 1 1 {c-r} {c}A{r} {r} 0 1 1 {c+r} {c}Z"/><path fill="#f15f25" d="{liq}"/><path fill="#f15f25" d="{bol}"/></g></svg>'
w('docs/marca/icone.svg',ic(116,1.62)); w('app/icon.svg',ic(116,1.86)); w('docs/marca/icone-apple.svg',ic(0,1.45))
w('scripts/marca.txt','\n'.join([corpo,labio,liq,bol]))
w('components/marca.tsx',f'''/** Marca: um Q que é um balão de laboratório. O gargalo é a perna da letra. Desenho em docs/marca, gerado por scripts/marca.py. */
export const CORPO = "{corpo}";
export const LABIO = "{labio}";
export const LIQUIDO = "{liq}";
export const BOLHAS = "{bol}";
export function Simbolo({{ className, cor = "currentColor", liquido = "#f15f25", bolha = "#ffae00" }}: {{ className?: string; cor?: string; liquido?: string; bolha?: string }}) {{ return <svg viewBox="0 0 256 256" className={{className}} aria-hidden><path fill={{cor}} fillRule="evenodd" d={{CORPO}} /><path fill={{cor}} d={{LABIO}} /><path className="marca-liquido" fill={{liquido}} d={{LIQUIDO}} /><path className="marca-bolhas" fill={{bolha}} d={{BOLHAS}} /></svg>; }}
''')
