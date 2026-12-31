import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Texto } from "@/components/formula";
import { Cabeca, Chamada, Faixa } from "@/components/site/pecas";
import { PERGUNTAS } from "@/lib/c/site";
export const metadata: Metadata = { title: "Perguntas frequentes", description: "Dúvidas comuns de química, como por que o gelo flutua, e sobre como usar o site.", alternates: { canonical: "/perguntas" } };
export default function Pagina() { const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PERGUNTAS.flatMap((g) => g.itens).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }; return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /><Faixa titulo="Perguntas">Curiosidades de química e dúvidas sobre o site.</Faixa>{PERGUNTAS.map((g, i) => <section key={g.grupo} className={`secao ${i ? "pt-0" : ""}`}><div className="dentro grid gap-10 lg:grid-cols-[1fr_1.7fr]"><Cabeca sobre={i ? "Como funciona" : "Curiosidade"}>{g.grupo}</Cabeca><div data-fila>{g.itens.map(([q, a]) => <details key={q} name={g.grupo} className="sanfona"><summary>{q}<Plus strokeWidth={3} aria-hidden /></summary><div><Texto>{a}</Texto></div></details>)}</div></div></section>)}<Chamada /></>; }
