"use client";
import { useEffect, useRef, useState } from "react";
import { Lightbulb } from "lucide-react";
import { corrigir, gabarito, type Questao } from "@/lib/exercicios";
import { num } from "@/lib/fmt";
import { Texto } from "./formula";
/** Uma questão com resposta e solução. `quieta` só recolhe a resposta, para o simulado. */
export function Pergunta({ q, responder, quieta, extra }: { q: Questao; responder: (ok: boolean) => void; quieta?: boolean; extra?: React.ReactNode }) {
  const [v, setV] = useState(""), [sel, setSel] = useState<number | null>(null), [ok, setOk] = useState<boolean | null>(null), [dica, setDica] = useState(false), campo = useRef<HTMLInputElement>(null), r = q.tipo === "escolha" ? sel : num(v), da = r !== null && Number.isFinite(r);
  useEffect(() => { setV(""); setSel(null); setOk(null); setDica(false); if (q.tipo === "numero" && matchMedia("(pointer: fine)").matches) campo.current?.focus({ preventScroll: true }); }, [q]);
  const manda = () => { if (!da || ok !== null) return; const c = corrigir(q, r!); if (!quieta) setOk(c); responder(c); };
  return <form onSubmit={(e) => { e.preventDefault(); manda(); }}>
    <p className="max-w-[68ch] text-[19px] font-medium leading-snug tracking-[-0.01em] sm:text-[22px]"><Texto>{q.texto}</Texto></p>
    {q.tipo === "escolha" ? <div className="mt-5 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Alternativas">{q.opcoes.map((o, i) => <button key={o} type="button" role="radio" aria-checked={sel === i} disabled={ok !== null} onClick={() => setSel(i)} className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left text-[17px] transition-colors ${ok !== null && i === q.certo ? "border-ok bg-ok-bg text-ok" : ok === false && sel === i ? "border-bad bg-bad-bg text-bad" : sel === i ? "border-(--acento) bg-brand-50" : "border-line hover:border-faint"}`}><span className="grid size-7 shrink-0 place-items-center rounded-full border border-current font-mono text-[12px]">{"abcd"[i]}</span><Texto>{o}</Texto></button>)}</div>
      : <label className="mt-5 flex max-w-[380px] items-center gap-3"><span className="sr-only">Resposta</span><input ref={campo} className="input h-14 min-w-0 flex-1 border border-line px-4 font-mono text-[20px]" value={v} onChange={(e) => setV(e.target.value)} disabled={ok !== null} inputMode="decimal" autoComplete="off" placeholder="0,00" /><span className="text-[17px] text-muted">{q.un}</span></label>}
    {dica && ok === null && <p className="mt-4 rounded-2xl bg-brand-50 p-4 text-[14.5px]"><Texto>{q.dica}</Texto></p>}
    {ok !== null && <div role="status" className={`mt-5 rounded-2xl p-5 ${ok ? "bg-ok-bg" : "bg-warn-bg"}`}><p className={`text-[17px] font-semibold ${ok ? "text-ok" : "text-warn"}`}>{ok ? "Certo." : <>A resposta é <Texto>{gabarito(q)}</Texto>.</>}</p><ol className="mt-2 list-decimal space-y-1 pl-5 text-[14.5px] leading-relaxed text-ink">{q.passos.map((p) => <li key={p}><Texto>{p}</Texto></li>)}</ol></div>}
    <div className="mt-5 flex flex-wrap gap-2">{ok === null && <button className="btn btn-primary h-11 px-5" disabled={!da}>{quieta ? "Confirmar" : "Conferir"}</button>}{ok === null && !quieta && !dica && <button type="button" className="btn btn-ghost h-11" onClick={() => setDica(true)}><Lightbulb className="size-4" /> Dica</button>}{extra}</div></form>;
}
