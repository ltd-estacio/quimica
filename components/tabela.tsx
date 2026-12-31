"use client";
import type { ReactNode } from "react";
import { ELEMENTOS, FAMILIAS, type Elemento } from "@/lib/elementos";
/** A tabela de 18 colunas. Quem usa decide a cor, o que fica apagado e o que o clique faz. */
export function Grade({ cor, fora, sel, clicar, meio, baixo, leitor }: { cor?: (e: Elemento) => string; fora?: (e: Elemento) => boolean; sel?: string[]; clicar: (e: Elemento) => void; meio?: ReactNode; baixo?: (e: Elemento) => string; leitor?: string }) {
  return <div className="rolagem -mx-2 overflow-x-auto px-2 py-2" tabIndex={0} role="region" aria-label={leitor ?? "Tabela periódica"}><div className="tp">
    {meio && <div style={{ gridColumn: "3 / 13", gridRow: "1 / 4" }} className="min-w-0 px-2 pb-2">{meio}</div>}
    <span style={{ gridColumn: 3, gridRow: 6 }} className="grid place-items-center rounded-[10px] border border-line text-[11px] text-muted">57 a 71</span><span style={{ gridColumn: 3, gridRow: 7 }} className="grid place-items-center rounded-[10px] border border-line text-[11px] text-muted">89 a 103</span><span style={{ gridRow: 8, gridColumn: 1 }} className="h-2" />
    {ELEMENTOS.map((e) => <button key={e.s} type="button" className="tp-e" data-fora={fora?.(e) || undefined} aria-pressed={sel ? sel.includes(e.s) : undefined} aria-label={`${e.nome}, ${e.s}, ${e.z}`} title={e.nome} onClick={() => clicar(e)} style={{ gridColumn: e.col, gridRow: e.lin, background: cor ? cor(e) : FAMILIAS[e.cat].cor }}><span className="font-mono text-[9.5px] opacity-80">{e.z}</span><b className="mt-0.5 text-[16px]">{e.s}</b>{baixo && <span className="mt-0.5 max-w-full truncate px-0.5 font-mono text-[8.5px]">{baixo(e)}</span>}</button>)}
  </div></div>;
}
/** Bohr: um círculo por camada. */
export function Camadas({ n, s, className = "" }: { n: number[]; s: string; className?: string }) { return <svg viewBox="-110 -110 220 220" className={className} role="img" aria-label={`Elétrons por camada: ${n.join(", ")}`}>{n.map((q, i) => { const r = 32 + ((i + 1) * 70) / n.length; return <g key={i} className="orbita" style={{ animationDuration: `${14 + i * 6}s`, animationDirection: i % 2 ? "reverse" : "normal" }}><circle r={r} fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />{Array.from({ length: q }, (_, k) => <circle key={k} cx={r * Math.cos((k / q) * 6.2832)} cy={r * Math.sin((k / q) * 6.2832)} r={q > 18 ? 2.6 : 3.8} fill="#f15f25" />)}</g>; })}<circle r="25" fill="#ffae00" stroke="#111" strokeWidth="2.5" /><text y="7" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111">{s}</text></svg>; }
