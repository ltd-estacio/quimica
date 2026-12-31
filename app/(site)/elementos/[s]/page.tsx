import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Camadas } from "@/components/tabela";
import { Botao, Faixa } from "@/components/site/pecas";
import { ELEMENTOS, FAMILIAS, MEDIDAS, POR, camadas, type Medida } from "@/lib/elementos";
import { f } from "@/lib/fmt";
type P = { params: Promise<{ s: string }> };
export const dynamicParams = false; export const generateStaticParams = () => ELEMENTOS.map((e) => ({ s: e.s }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const e = POR[(await params).s]; return e ? { title: `${e.nome} (${e.s})`, description: `${e.nome}, elemento ${e.z}: massa ${f(e.massa, 6)}, ${FAMILIAS[e.cat].nome.toLowerCase()}. ${e.uso}`.slice(0, 158), alternates: { canonical: `/elementos/${e.s}` } } : {}; }
export default async function Pagina({ params }: P) {
  const e = POR[(await params).s]; if (!e) notFound(); const F = FAMILIAS[e.cat], a = ELEMENTOS[e.z - 2], d = ELEMENTOS[e.z], irmaos = ELEMENTOS.filter((x) => x.cat === e.cat && x.s !== e.s), k = (Object.keys(MEDIDAS) as Medida[]).filter((x) => x !== "massa");
  return <><Faixa titulo={e.nome} trilha={[["Tabela", "/tabela-periodica"]]} cor="#8a3d17">{e.uso}</Faixa>
    <section className="secao"><div className="dentro grid items-start gap-12 lg:grid-cols-[430px_1fr]"><div className="caixa grao text-center text-[#111]" style={{ ["--fundo-g" as string]: F.cor }}><p className="text-left text-[26px] font-semibold leading-none">{e.z}</p><p className="text-[132px] font-semibold leading-none">{e.s}</p><p className="mt-2 text-[22px] font-semibold">{f(e.massa, 6)}</p><Camadas n={camadas(e)} s={e.s} className="mx-auto mt-5 w-full max-w-[290px]" /><p className="mt-3">Elétrons por camada: {camadas(e).join(", ")}</p></div>
      <div><dl className="grid gap-x-12 sm:grid-cols-2">{([["Família", F.nome], ["Período", String(e.periodo)], ["Grupo", e.grupo ? String(e.grupo) : "bloco f, sem número"], ["Estado a 25 °C", e.estado], ["Configuração", e.config], ["Oxidação", e.nox.join(", ") || "sem dado"], ...k.map((x) => [MEDIDAS[x].nome, e[x] === null ? "sem dado" : `${f(e[x])} ${MEDIDAS[x].un}`]), ["Descoberta", e.ano ? String(e.ano) : "Antiguidade"]] as [string, string][]).map(([t, v]) => <div key={t} className="flex justify-between gap-5 border-b-2 border-dashed border-[#cfcfcf] py-3.5"><dt>{t}</dt><dd className="text-right font-semibold text-[#111]">{v}</dd></div>)}</dl><p className="mt-9 text-[19px]">{F.frase}</p><ul className="mt-4 flex flex-wrap gap-2">{irmaos.slice(0, 14).map((x) => <li key={x.s}><Link href={`/elementos/${x.s}`} className="pilula" style={{ background: F.cor, color: "#111" }}>{x.nome}</Link></li>)}</ul><div className="mt-10"><Botao href="/painel/comparar">Comparar no painel</Botao></div><p className="mt-7 text-[15.5px]">Dados do <a className="underline underline-offset-4" href={`https://pubchem.ncbi.nlm.nih.gov/element/${e.z}`}>PubChem</a>. Alguns valores de elementos raros são previsões.</p></div></div>
      <nav className="dentro mt-16 flex justify-between gap-4 text-[20px] font-semibold text-[#111]" aria-label="Elementos vizinhos">{a ? <Link href={`/elementos/${a.s}`} className="flex items-center gap-3"><ArrowLeft aria-hidden />{a.nome}</Link> : <span />}{d && <Link href={`/elementos/${d.s}`} className="flex items-center gap-3">{d.nome}<ArrowRight aria-hidden /></Link>}</nav></section></>;
}
