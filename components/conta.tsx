"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Check, NotebookPen } from "lucide-react";
import { ErroQuimico } from "@/lib/motor/formula";
import { useEstudo } from "./estudo";
import { Quadro } from "./campos";
/** Faz a conta e separa o erro que o aluno pode corrigir. */
export function tenta<T>(f: () => T): { v: T; erro: null } | { v: null; erro: string } { try { return { v: f(), erro: null }; } catch (e) { return { v: null, erro: e instanceof ErroQuimico ? e.message : "Não deu para fazer a conta com esses valores." }; } }
export function Entrada({ nome, valor, mudar, un, dica, largo, placeholder }: { nome: string; valor: string; mudar: (v: string) => void; un?: string; dica?: string; largo?: boolean; placeholder?: string }) {
  return <label className={`block min-w-0 ${largo ? "basis-full" : "flex-1 basis-[150px]"}`}><span className="mb-1.5 block text-[12.5px] font-medium text-muted">{nome}</span><span className="relative block"><input className={`input w-full border border-line px-3.5 ${largo ? "h-14 font-mono text-[17px]" : "h-11 font-mono text-[15px]"} ${un ? "pr-16" : ""}`} value={valor} onChange={(e) => mudar(e.target.value)} inputMode={largo ? "text" : "decimal"} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder={placeholder} />{un && <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-[13px] text-muted">{un}</span>}</span>{dica && <span className="mt-1 block text-[12px] text-muted">{dica}</span>}</label>;
}
export function Resultado({ rotulo, valor, nota, className = "" }: { rotulo: string; valor: ReactNode; nota?: ReactNode; className?: string }) { return <section className={`min-w-0 rounded-[26px] bg-(--acento) p-6 text-(--sobre) ${className}`} aria-live="polite"><p className="text-[13px] font-semibold opacity-80">{rotulo}</p><p className="mt-2 break-words font-mono text-[clamp(26px,3.2vw,40px)] font-semibold leading-tight tracking-[-0.04em]">{valor}</p>{nota && <p className="mt-2 text-[14px] leading-relaxed">{nota}</p>}</section>; }
export function Erro({ children }: { children: ReactNode }) { return <section role="alert" className="min-w-0 rounded-[26px] bg-warn-bg p-5 text-[15px] text-warn sm:col-span-2 lg:col-span-4">{children}</section>; }
export function Passos({ itens, titulo = "O caminho da conta", className }: { itens: ReactNode[]; titulo?: string; className?: string }) { return <Quadro titulo={titulo} className={className}><ol className="space-y-3">{itens.map((p, i) => <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 font-mono text-[11.5px] font-semibold text-brand">{i + 1}</span><span className="min-w-0 pt-px">{p}</span></li>)}</ol></Quadro>; }
export function Guardar({ titulo, texto, tela }: { titulo: string; texto: string; tela: string }) {
  const { anotar } = useEstudo(), [ok, setOk] = useState(false); useEffect(() => setOk(false), [texto]);
  return <button type="button" className="btn btn-ghost" disabled={ok} onClick={() => { anotar(titulo, texto, tela); setOk(true); }}>{ok ? <Check className="size-4" /> : <NotebookPen className="size-4" />}{ok ? "No caderno" : "Guardar no caderno"}</button>;
}
export function Exemplos({ itens, escolher }: { itens: [string, string][]; escolher: (v: string) => void }) { return <div className="flex basis-full flex-wrap items-center gap-1.5 text-[12.5px] text-muted">Exemplos: {itens.map(([v, n]) => <button key={v} type="button" onClick={() => escolher(v)} className="rounded-full border border-line px-3 py-1.5 text-slate hover:border-faint hover:text-ink">{n}</button>)}</div>; }
