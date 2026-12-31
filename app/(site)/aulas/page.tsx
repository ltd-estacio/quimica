import type { Metadata } from "next";
import Link from "next/link";
import { Bequer } from "@/components/site/arte";
import { Cabeca, Chamada, Faixa } from "@/components/site/pecas";
import { AULAS, BLOCOS } from "@/lib/c/aulas";
export const metadata: Metadata = { title: "Aulas de química", description: "Quinze aulas curtas de química, do átomo à radioatividade, com exemplo resolvido e o erro mais comum.", alternates: { canonical: "/aulas" } };
const C = ["#ffd9e2", "#d7eefb", "#e7dcff", "#fff0c2", "#dcf3dc"];
export default function Pagina() { return <><Faixa titulo="Aulas" arte={<Bequer />}>São {AULAS.length} aulas em cinco blocos. Cada uma tem três partes, um exemplo resolvido e uma tela para praticar.</Faixa>
  {BLOCOS.map((b, i) => <section key={b.nome} className={`secao ${i ? "pt-0" : ""}`}><div className="dentro"><div className="mb-11"><Cabeca sobre={b.frase}>{b.nome}</Cabeca></div><div className="grade" data-fila>{AULAS.filter((a) => a.bloco === b.nome).map((a) => <Link key={a.id} href={`/aulas/${a.id}`} className="cartao grao" style={{ ["--fundo-g" as string]: C[i] }}><span className="text-[64px] font-semibold leading-none text-[#111]">{AULAS.indexOf(a) + 1}</span><b className="h3 mt-5 block">{a.titulo}</b><span className="mb-6 mt-2 block text-[#33383a]">{a.resumo}</span><span className="pe-cartao" style={{ borderColor: "#777" }}><span>{a.min} minutos</span><span>Abrir</span></span></Link>)}</div></div></section>)}<Chamada /></>; }
