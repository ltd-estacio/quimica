import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Texto } from "@/components/formula";
import { Botao, Faixa } from "@/components/site/pecas";
import { AULAS } from "@/lib/c/aulas";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false; export const generateStaticParams = () => AULAS.map((a) => ({ id: a.id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, a = AULAS.find((x) => x.id === id); return a ? { title: a.titulo, description: a.resumo, alternates: { canonical: `/aulas/${id}` } } : {}; }
export default async function Pagina({ params }: P) {
  const { id } = await params, i = AULAS.findIndex((x) => x.id === id), a = AULAS[i]; if (!a) notFound(); const px = AULAS[i + 1] ?? AULAS[0];
  return <><Faixa titulo={a.titulo} trilha={[["Aulas", "/aulas"]]}>{a.resumo}</Faixa><section className="secao"><div className="dentro grid gap-14 lg:grid-cols-[1fr_440px]"><article className="prosa text-[19px]">{a.partes.map((p) => <section key={p.t} className="mb-11"><h2>{p.t}</h2>{p.p.map((x) => <p key={x}><Texto>{x}</Texto></p>)}</section>)}<div className="flex flex-wrap gap-4 [&_a]:no-underline"><Botao href={a.tela[0]}>{a.tela[1]}</Botao>{a.tema && <Botao href={`/painel/exercicios?t=${a.tema}`} branco>Praticar este tema</Botao>}</div></article>
    <aside className="grid content-start gap-10"><div className="caixa grao" style={{ ["--fundo-g" as string]: "#fff0c2" }} data-sobe><p className="manusc">Exemplo resolvido</p><b className="h3 block"><Texto>{a.exemplo.t}</Texto></b><ol className="mt-4 list-decimal space-y-2 pl-5 text-[#2b2f30]">{a.exemplo.p.map((x) => <li key={x}><Texto>{x}</Texto></li>)}</ol></div><div className="caixa grao" style={{ ["--fundo-g" as string]: "#ffd9e2" }} data-sobe><p className="manusc">Erro comum</p><p className="text-[#2b2f30]"><Texto>{a.erro}</Texto></p></div><p className="fio">Próxima aula<br /><Link href={`/aulas/${px.id}`} className="elo mt-1 text-[22px]">{px.titulo}</Link></p></aside></div></section></>;
}
