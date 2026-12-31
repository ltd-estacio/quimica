import type { Metadata } from "next";
import { Balao } from "@/components/site/arte";
import { Chamada, Faixa } from "@/components/site/pecas";
import { Experimentos } from "@/components/site/vivos";
import { EXPERIMENTOS } from "@/lib/c/experimentos";
export const metadata: Metadata = { title: "Experimentos de química", description: "Doze experimentos de química com material, passo a passo, explicação, cuidados e descarte. Nove para fazer em casa.", alternates: { canonical: "/experimentos" } };
export default function Pagina() { return <><Faixa titulo="Experimentos" cor="#1f6f8b" arte={<Balao />}>Nove para casa, com material de mercado, e três para o laboratório da escola. Todos dizem o cuidado e onde jogar o que sobra.</Faixa><section className="secao"><div className="dentro"><Experimentos itens={EXPERIMENTOS} /></div></section><Chamada titulo="Antes, as regras de segurança" texto="Seis hábitos e o que fazer se algo der errado." href="/seguranca" botao="Ler agora" /></>; }
