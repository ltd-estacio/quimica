import type { Metadata } from "next";
import { Topo } from "@/components/site/topo";
import { Botao, Rodape } from "@/components/site/pecas";
import { Balao, Rabiscos } from "@/components/site/arte";
export const metadata: Metadata = { title: "Página não encontrada" };
export default function NaoAchou() { return <div className="site"><Topo /><main id="conteudo"><section className="quadro grid min-h-[70vh] items-center gap-10 p-[clamp(26px,7vw,120px)] md:grid-cols-[1.4fr_1fr]"><Rabiscos itens={[["atomo", 4, 10, 1.6], ["benzeno", 88, 12, 1.4], ["agua", 52, 78, 1.2]]} /><div><p className="slug">Erro 404</p><h1 className="h1 !text-white" style={{ fontSize: "clamp(44px,6vw,88px)" }}>Esta página evaporou</h1><p className="mb-9 mt-6 max-w-[44ch] text-[20px]">O endereço mudou ou foi digitado com erro. A química continua por aqui.</p><div className="flex flex-wrap gap-4"><Botao href="/">Voltar ao início</Botao><Botao href="/tabela-periodica" branco seta={false}>Tabela periódica</Botao></div></div><Balao className="mx-auto w-[min(260px,60%)]" /></section></main><Rodape /></div>; }
