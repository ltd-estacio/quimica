import type { Metadata } from "next";
import Link from "next/link";
import { Faixa } from "@/components/site/pecas";
import { LEGAL } from "@/lib/legal";
export const metadata: Metadata = { title: "Documentos legais", description: "Termos, privacidade, cookies, LGPD e segurança do Química para Todos.", alternates: { canonical: "/legal" } };
export default function Pagina() { return <><Faixa titulo="Documentos">Nove textos curtos, em português claro.</Faixa><section className="secao"><div className="dentro grade" data-fila>{Object.entries(LEGAL).map(([k, d]) => <Link key={k} href={`/legal/${k}`} className="cartao grao"><b className="h3">{d.titulo}</b><span className="mb-6 mt-2 block">{d.resumo}</span><span className="pe-cartao"><span>{d.em}</span></span></Link>)}</div></section></>; }
