import type { Metadata } from "next";
import { Atominho } from "@/components/site/arte";
import { Chamada, Faixa } from "@/components/site/pecas";
import { TabelaSite } from "@/components/site/vivos";
export const metadata: Metadata = { title: "Tabela periódica completa", description: "Tabela periódica com os 118 elementos em português: massa, configuração eletrônica, propriedades e para que cada um serve.", alternates: { canonical: "/tabela-periodica" } };
export default function Pagina() { return <><Faixa titulo="Tabela periódica" cor="#8a3d17" arte={<Atominho />}>Todos os 118 elementos, com ficha própria. Procure pelo nome, pelo símbolo ou pelo número.</Faixa><section className="secao"><div className="dentro"><TabelaSite /></div></section><Chamada titulo="Pinte a tabela por propriedade" texto="No painel, a tabela muda de cor por raio, eletronegatividade, densidade e estado físico." href="/painel/tabela" botao="Abrir no painel" /></>; }
