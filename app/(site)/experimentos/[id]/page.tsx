import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Trash2, TriangleAlert } from "lucide-react";
import { Equacao, Texto } from "@/components/formula";
import { Cena } from "@/components/site/arte";
import { Botao, Cabeca, Faixa } from "@/components/site/pecas";
import { CartaoExp } from "@/components/site/vivos";
import { EXPERIMENTOS } from "@/lib/c/experimentos";
import { balancear } from "@/lib/motor/equacao";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false; export const generateStaticParams = () => EXPERIMENTOS.map((a) => ({ id: a.id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, a = EXPERIMENTOS.find((x) => x.id === id); return a ? { title: a.nome, description: a.resumo, alternates: { canonical: `/experimentos/${id}` } } : {}; }
export default async function Pagina({ params }: P) {
  const { id } = await params, i = EXPERIMENTOS.findIndex((x) => x.id === id), x = EXPERIMENTOS[i]; if (!x) notFound(); const e = x.eq ? balancear(x.eq) : null, outros = [1, 2, 3].map((k) => EXPERIMENTOS[(i + k) % EXPERIMENTOS.length]);
  return <><Faixa titulo={x.nome} trilha={[["Experimentos", "/experimentos"]]} cor="#1f6f8b">{x.resumo}</Faixa>
    <section className="secao"><div className="dentro duas items-start"><div className="lg:sticky lg:top-28"><div className="caixa grao" style={{ ["--fundo-g" as string]: x.cor }}><Cena id={x.id} className="w-full" /></div><dl className="mt-9 grid grid-cols-3 gap-4 text-center">{[["Onde", x.onde === "casa" ? "Em casa" : "Na escola"], ["Tempo", x.tempo], ["Tema", x.tema]].map(([a, b]) => <div key={a}><dt className="manusc !mb-1">{a}</dt><dd className="font-semibold leading-tight text-[#111]">{b}</dd></div>)}</dl></div>
      <div><h2 className="h3 mb-4">Material</h2><ul className="grid gap-3 sm:grid-cols-2">{x.material.map((m) => <li key={m} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-[#2c7a35]" strokeWidth={3} aria-hidden />{m}</li>)}</ul>
        <h2 className="h3 mb-5 mt-12">Passo a passo</h2><ol className="grid gap-5">{x.passos.map((p, k) => <li key={p} className="flex gap-5"><span className="grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-black bg-[#ffae00] font-semibold text-[#111]">{k + 1}</span><span className="pt-1.5">{p}</span></li>)}</ol>
        <div className="caixa grao mt-12" style={{ ["--fundo-g" as string]: "#ffe1d1" }}><p className="flex items-center gap-3 text-[21px] font-semibold text-[#111]"><TriangleAlert aria-hidden />Cuidado</p><p className="mt-2 text-[#33251c]">{x.cuidado}</p><p className="mt-5 flex items-center gap-3 text-[21px] font-semibold text-[#111]"><Trash2 aria-hidden />Descarte</p><p className="mt-2 text-[#33251c]">{x.descarte}</p></div></div></div></section>
    <section className="secao" style={{ background: "#f0eee9" }}><div className="dentro grid gap-12 lg:grid-cols-2"><div><Cabeca sobre="Por que funciona">O que aconteceu</Cabeca><div className="mt-6 text-[19px]">{x.porque.map((p) => <p key={p}><Texto>{p}</Texto></p>)}</div>{e && <p className="mt-7 text-[clamp(20px,2vw,28px)] font-medium text-[#111]"><Equacao r={e.reagentes} p={e.produtos} /></p>}</div><div className="caixa grao self-start"><p className="manusc">Vá além</p><p className="mb-7 text-[19px]"><Texto>{x.tente}</Texto></p><Botao href={x.tela[0]}>{x.tela[1]}</Botao></div></div></section>
    <section className="secao pb-0"><div className="dentro"><h2 className="h2 mb-14" data-tit>Mais três</h2><div className="grade" data-fila>{outros.map((o) => <CartaoExp key={o.id} x={o} />)}</div></div></section></>;
}
