"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Play, Plus, Search } from "lucide-react";
import { Simbolo } from "../marca";
import { Cena } from "./arte";
import { Rotulo } from "./pecas";
import { Molecula3D } from "../molecula";
import { Chama } from "../vidro";
import { Grade } from "../tabela";
import { Equacao, Q } from "../formula";
import { MOLECULAS } from "@/lib/moleculas";
import { CHAMAS } from "@/lib/chama";
import { ELEMENTOS, FAMILIAS, POR, type Categoria } from "@/lib/elementos";
import { balancear } from "@/lib/motor/equacao";
import { ErroQuimico, composicao, massaMolar } from "@/lib/motor/formula";
import { fix } from "@/lib/fmt";
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export function Trilho({ cabeca, children, nome }: { cabeca: ReactNode; children: ReactNode; nome: string }) { const r = useRef<HTMLDivElement>(null), vai = (d: number) => { const e = r.current!; e.scrollBy({ left: d * ((e.firstElementChild?.clientWidth ?? 400) + 30), behavior: calmo() ? "auto" : "smooth" }); }; return <><div className="dentro mb-12 flex flex-wrap items-end justify-between gap-6">{cabeca}<div className="flex gap-3"><button type="button" className="seta" aria-label="Anterior" onClick={() => vai(-1)}><ChevronLeft strokeWidth={2.8} /></button><button type="button" className="seta" aria-label="Próximo" onClick={() => vai(1)}><ChevronRight strokeWidth={2.8} /></button></div></div><div className="trilho" ref={r} tabIndex={0} role="region" aria-label={nome}>{children}</div></>; }
type Placa = { t: string; g: string; h: string; foto?: string; cena?: string; cor?: string; s?: string };
export function Esteiras({ itens }: { itens: Placa[] }) {
  const grupos = ["Tudo", ...new Set(itens.map((x) => x.g))], [g, setG] = useState("Tudo"), l = itens.filter((x) => g === "Tudo" || x.g === g), dobra = (a: Placa[]) => { let r = a; while (r.length < 6) r = [...r, ...a]; return r; }, m = Math.ceil(l.length / 2), fil = l.length > 5 ? [l.slice(0, m), l.slice(m)] : [l, [...l].reverse()];
  const P = (x: Placa, k: string, esc: boolean) => <Link key={k} href={x.h} className="placa" tabIndex={esc ? -1 : undefined} style={{ background: x.cor }}>{x.foto ? <Image src={`/fotos/${x.foto}.webp`} alt="" width={640} height={470} sizes="410px" /> : x.cena ? <Cena id={x.cena} /> : <svg viewBox="0 0 400 294" aria-hidden><text x="200" y="190" textAnchor="middle" fontSize="150" fontWeight="700" fill="#111">{x.s}</text></svg>}<span className="mais" aria-hidden><Plus className="size-8" strokeWidth={3} /></span><span className="cima"><b>{x.t}</b><span>{x.g}</span></span></Link>;
  return <><div className="dentro mb-12"><div className="abas" role="group" aria-label="Filtrar">{grupos.map((x) => <button key={x} type="button" className="aba" aria-pressed={x === g} onClick={() => setG(x)}>{x}</button>)}</div></div><div className="esteiras grid gap-[26px] overflow-hidden">{fil.map((f, k) => { const d = dobra(f); return <div key={`${g}${k}`} className="esteira" data-volta={k || undefined} style={{ ["--dur" as string]: `${d.length * 9}s` }}><div className="flex gap-[26px]">{d.map((x, i) => P(x, `${i}`, i >= f.length))}</div><div className="flex gap-[26px]" aria-hidden inert>{d.map((x, i) => P(x, `b${i}`, true))}</div></div>; })}</div></>;
}
export function Demos() {
  const [m, setM] = useState(1), [c, setC] = useState(0), A = MOLECULAS[m], C = CHAMAS[c];
  return <div className="grid gap-8 lg:grid-cols-2"><div className="demo" style={{ background: "#d7ecfb" }}><p className="absolute left-7 top-6 text-[#111]"><b className="block text-[24px]">{A.nome}, <Q t={A.formula} /></b>{A.forma}</p><Molecula3D key={A.id} m={A} alto={440} className="pt-12" /><button type="button" className="toca" aria-label="Ver outra molécula" onClick={() => setM((m + 1) % MOLECULAS.length)}><Play fill="currentColor" /></button></div>
    <div className="demo grid content-end pt-16 [--color-ink:#cfd6d4] [--color-slate:#7f8b88]" style={{ background: "#14121f" }}><p className="absolute left-7 top-6 text-white"><b className="block text-[24px]">{POR[C.s].nome}</b>{C.nome}</p><Chama cor={C.cor} alto={360} /><button type="button" className="toca" aria-label="Queimar outro metal" onClick={() => setC((c + 1) % CHAMAS.length)}><Play fill="currentColor" /></button></div></div>;
}
export function Mini() {
  const [t, setT] = useState("Ca(OH)2"), r = useMemo(() => { try { return { m: massaMolar(t), c: composicao(t) }; } catch (e) { return { erro: e instanceof ErroQuimico ? e.message : "Confira a fórmula." }; } }, [t]);
  return <div className="caixa grao"><p className="h3 mb-5">Quanto pesa um mol?</p><label className="campo">Escreva a fórmula<input value={t} onChange={(e) => setT(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} /></label><div className="mt-3 flex flex-wrap gap-2">{["H2O", "C12H22O11", "H2SO4", "C8H10N4O2"].map((x) => <button key={x} type="button" className="pilula" onClick={() => setT(x)}><Q t={x} /></button>)}</div><div className="mt-6 min-h-[118px]" aria-live="polite">{r.m !== undefined ? <><p className="text-[clamp(32px,3.4vw,46px)] font-semibold leading-none text-[#111]">{fix(r.m)} g/mol</p><p className="mt-3">{r.c!.map((x) => `${POR[x.elemento].nome} ${fix(x.pct, 1)}%`).join(", ")}</p></> : <p className="font-medium text-[#a02c00]">{r.erro}</p>}</div><Link href="/painel/massa-molar" className="bt grao mt-4"><Rotulo>Ver a conta inteira</Rotulo></Link></div>;
}
export function MiniEquacao() {
  const [t, setT] = useState("Fe + O2 -> Fe2O3"), r = useMemo(() => { try { return { e: balancear(t) }; } catch (e) { return { erro: e instanceof ErroQuimico ? e.message : "Confira a equação." }; } }, [t]);
  return <div className="caixa grao"><label className="campo">Escreva a reação<input value={t} onChange={(e) => setT(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} /></label><div className="mt-3 flex flex-wrap gap-2">{[["C3H8 + O2 -> CO2 + H2O", "Gás de cozinha"], ["N2 + H2 -> NH3", "Amônia"], ["NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2", "Vulcão"]].map(([x, n]) => <button key={x} type="button" className="pilula" onClick={() => setT(x)}>{n}</button>)}</div><p className="mt-6 min-h-[84px] text-[clamp(22px,2.4vw,34px)] font-medium text-[#111] [&_.text-brand]:text-[#c43f0b]" aria-live="polite">{r.e ? <Equacao r={r.e.reagentes} p={r.e.produtos} /> : <span className="text-[18px] text-[#a02c00]">{r.erro}</span>}</p></div>;
}
const sem = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function TabelaSite() {
  const r = useRouter(), [q, setQ] = useState(""), [fam, setFam] = useState<Categoria | null>(null), n = sem(q.trim()), bate = (e: (typeof ELEMENTOS)[number]) => (!n || sem(e.nome).includes(n) || sem(e.s) === n || String(e.z) === n) && (!fam || e.cat === fam), l = ELEMENTOS.filter(bate);
  return <><div className="mb-7 flex flex-wrap items-end gap-6"><label className="campo relative flex-1 basis-[280px]">Procurar<Search className="absolute bottom-[19px] left-5 size-5" aria-hidden /><input className="!pl-13" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ouro, Au ou 79" onKeyDown={(e) => { if (e.key === "Enter" && l[0]) r.push(`/elementos/${l[0].s}`); }} /></label><p className="pb-4" role="status">{l.length === 118 ? "118 elementos. Toque em um para ver a ficha." : l.length === 1 ? `Um elemento: ${l[0].nome}` : `${l.length} elementos`}</p></div>
    <div className="caixa grao !px-3 sm:!px-7"><Grade clicar={(e) => r.push(`/elementos/${e.s}`)} fora={(e) => !bate(e)} /></div>
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" role="group" aria-label="Famílias">{(Object.keys(FAMILIAS) as Categoria[]).map((k) => <button key={k} type="button" aria-pressed={fam === k} onClick={() => setFam(fam === k ? null : k)} className="rounded-[20px] border-[3px] border-transparent p-4 text-left text-[#111] transition-colors aria-[pressed=true]:border-black" style={{ background: FAMILIAS[k].cor }}><b className="block text-[18px]">{FAMILIAS[k].nome}</b><span className="text-[15.5px] leading-snug">{FAMILIAS[k].frase}</span></button>)}</div></>;
}
type Ex = { id: string; nome: string; resumo: string; onde: string; tempo: string; tema: string; cor: string };
export function Experimentos({ itens }: { itens: Ex[] }) { const [o, setO] = useState("todos"), l = itens.filter((x) => o === "todos" || x.onde === o); return <><div className="abas mb-14" role="group" aria-label="Onde fazer">{[["todos", "Todos"], ["casa", "Em casa"], ["escola", "Na escola"]].map(([v, n]) => <button key={v} type="button" className="aba" aria-pressed={o === v} onClick={() => setO(v)}>{n}</button>)}</div><div className="grade">{l.map((x) => <CartaoExp key={x.id} x={x} />)}</div></>; }
export function CartaoExp({ x }: { x: Ex }) { return <Link href={`/experimentos/${x.id}`} className="cartao grao"><span className="cena" style={{ background: x.cor }}><Cena id={x.id} /></span><span className="mt-6"><span className="pilula">{x.onde === "casa" ? "Em casa" : "Na escola"}</span></span><b className="h3 mt-3 block">{x.nome}</b><span className="mb-5 mt-2 block">{x.resumo}</span><span className="pe-cartao"><span>{x.tempo}</span><span>{x.tema}</span></span></Link>; }
export function Marca3() { return <Simbolo className="w-full" cor="#0b0b0b" />; }
