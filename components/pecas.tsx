import type { ReactNode } from "react";
import Link from "next/link";
export function Titulo({ children, frase, acao }: { children: ReactNode; frase: ReactNode; acao?: ReactNode }) {
  return <div className="mb-5 mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[34px]">{children}</h1><p className="mt-1 max-w-[62ch] text-[14px] text-muted">{frase}</p></div>{acao}</div>;
}
export function Escolha({ nome, itens, atual }: { nome: string; itens: [string, string][]; atual: string }) {
  return <nav aria-label={nome} className="rolagem flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-line bg-white p-1">{itens.map(([h, n]) => <Link key={h} href={h} aria-current={h === atual ? "page" : undefined} scroll={false} className="shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted hover:text-ink aria-[current=page]:bg-(--acento) aria-[current=page]:text-(--sobre)">{n}</Link>)}</nav>;
}
export function Numero({ rotulo, valor, nota, tom }: { rotulo: string; valor: string; nota?: ReactNode; tom?: "bom" | "ruim" }) {
  return <section className="min-w-0 rounded-[26px] border border-line bg-white p-5"><p className="text-[13px] font-medium text-muted">{rotulo}</p><p className="mt-3 truncate font-mono text-[26px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{valor}</p>{nota && <p className={`mt-2.5 text-[12.5px] ${tom === "bom" ? "text-ok" : tom === "ruim" ? "text-bad" : "text-muted"}`}>{nota}</p>}</section>;
}
/** Tabela que rola sozinha no celular. A primeira coluna é o nome da linha. */
export function Tabela({ titulo, colunas, linhas, vazio = "Nada para mostrar ainda.", rodape, texto = [] }: { titulo: string; colunas: string[]; linhas: ReactNode[][]; vazio?: string; rodape?: ReactNode[]; /** posições das colunas de texto, que ficam à esquerda */ texto?: number[] }) {
  return (
    <section className="min-w-0 rounded-[26px] border border-line bg-white p-5 sm:col-span-2 lg:col-span-4">
      <h2 className="mb-3 text-[13px] font-medium text-muted">{titulo}</h2>
      {!linhas.length ? <p className="py-6 text-[14px] text-muted">{vazio}</p> :
        <div className="rolagem -mx-5 max-h-[560px] overflow-auto px-5" tabIndex={0} role="region" aria-label={titulo}><table className="w-full border-collapse text-[13.5px]">
          <thead><tr>{colunas.map((c, i) => <th key={c} scope="col" className={`sticky top-0 z-[1] whitespace-nowrap border-b border-line bg-white py-2 pr-4 text-[12px] font-medium text-muted ${i && !texto.includes(i) ? "text-right" : "text-left"}`}>{c}</th>)}</tr></thead>
          <tbody>{linhas.map((l, k) => <tr key={k} className="hover:bg-soft">{l.map((x, i) => i ? <td key={i} className={`whitespace-nowrap border-b border-line-2 py-2.5 pr-4 ${texto.includes(i) ? "text-left" : "text-right font-mono tabular-nums"}`}>{x}</td> : <th key={i} scope="row" className="whitespace-nowrap border-b border-line-2 py-2.5 pr-4 text-left font-medium">{x}</th>)}</tr>)}</tbody>
          {rodape && <tfoot><tr>{rodape.map((x, i) => <td key={i} className={`whitespace-nowrap py-3 pr-4 font-semibold ${i ? "text-right font-mono tabular-nums" : ""}`}>{x}</td>)}</tr></tfoot>}
        </table></div>}
    </section>
  );
}
