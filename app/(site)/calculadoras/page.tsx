import type { Metadata } from "next";
import Link from "next/link";
import { Icone } from "@/components/icone";
import { Bequer } from "@/components/site/arte";
import { Cabeca, Chamada, Faixa } from "@/components/site/pecas";
import { Mini, MiniEquacao } from "@/components/site/vivos";
import { GRUPOS } from "@/lib/telas";
export const metadata: Metadata = { title: "Calculadoras de química", description: "Balanceamento, massa molar, estequiometria, pH, soluções, gases, pilhas e calor. Cada resultado mostra os passos.", alternates: { canonical: "/calculadoras" } };
export default function Pagina() { const g = GRUPOS.find((x) => x.id === "calcular")!; return <><Faixa titulo="Calculadoras" cor="#2f6b4f" arte={<Bequer />}>{g.telas.length} ferramentas que escrevem o caminho da conta. Teste duas aqui mesmo.</Faixa>
  <section className="secao"><div className="dentro grid items-start gap-12 lg:grid-cols-2"><Mini /><div><Cabeca sobre="Balancear">Ponha os números<br />no lugar</Cabeca><div className="mt-8"><MiniEquacao /></div></div></div></section>
  <section className="secao pt-0"><div className="dentro"><div className="mb-12"><Cabeca centro sobre="No painel">Escolha a sua conta</Cabeca></div><div className="grade" data-fila>{g.telas.map((t, i) => <Link key={t.href} href={t.href} className="cartao grao"><span className="grid size-[78px] place-items-center rounded-full text-[#111]" style={{ background: ["#ffd9e2", "#d7eefb", "#fff0c2", "#dcf3dc", "#e7dcff", "#ffe1d1"][i % 6] }}><Icone nome={t.icone} className="size-8" strokeWidth={1.8} /></span><b className="h3 mt-5 block">{t.nome}</b><span className="mb-5 mt-2 block">{t.texto}</span><span className="pe-cartao"><span>Abrir</span></span></Link>)}</div></div></section><Chamada /></>; }
