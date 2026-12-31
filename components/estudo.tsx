"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
/** Tudo o que o aluno faz fica no navegador dele, em uma chave só. */
export type Resposta = { t: string; s: number; ok: boolean; d: string };
export type Nota = { id: string; d: string; titulo: string; texto: string; tela: string };
export type Prova = { d: string; certas: number; total: number; seg: number };
export type Guardado = { v: 1; nome: string; respostas: Resposta[]; aulas: Record<string, string>; cartoes: Record<string, { c: number; ate: string }>; notas: Nota[]; provas: Prova[]; meta: number };
export const VAZIO: Guardado = { v: 1, nome: "", respostas: [], aulas: {}, cartoes: {}, notas: [], provas: [], meta: 10 };
const CHAVE = "qt_estudo";
export const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const soma = (d: string, n: number) => { const [a, m, x] = d.split("-").map(Number); return dia(new Date(a, m - 1, x + n)); };
export const br = (d: string) => d.slice(0, 10).split("-").reverse().join("/");
/** Lê uma cópia de segurança com cuidado: o que não tem o formato certo é ignorado. */
export function validar(x: unknown): Guardado {
  const o = (typeof x === "object" && x ? x : {}) as Record<string, unknown>, l = (v: unknown) => (Array.isArray(v) ? v : []) as Record<string, unknown>[], t = (v: unknown, n = 4000) => (typeof v === "string" ? v.slice(0, n) : ""), D = /^\d{4}-\d\d-\d\d$/;
  const obj = (v: unknown) => Object.entries((typeof v === "object" && v && !Array.isArray(v) ? v : {}) as Record<string, unknown>);
  return { v: 1, nome: t(o.nome, 60), meta: Math.min(100, Math.max(1, Math.round(Number(o.meta)) || 10)),
    respostas: l(o.respostas).filter((r) => typeof r?.t === "string" && typeof r.ok === "boolean" && D.test(t(r.d))).slice(-5000).map((r) => ({ t: t(r.t, 40), s: Number(r.s) || 0, ok: r.ok as boolean, d: t(r.d) })),
    aulas: Object.fromEntries(obj(o.aulas).filter(([, d]) => D.test(t(d)))) as Record<string, string>,
    cartoes: Object.fromEntries(obj(o.cartoes).map(([k, c]) => [k, c as { c: number; ate: string }] as const).filter(([, c]) => Number.isInteger(c?.c) && c.c >= 0 && c.c <= 5 && D.test(t(c.ate))).map(([k, c]) => [k, { c: c.c, ate: c.ate }])),
    notas: l(o.notas).filter((n) => t(n?.id) && D.test(t(n.d))).slice(-500).map((n) => ({ id: t(n.id, 60), d: t(n.d), titulo: t(n.titulo, 160), texto: t(n.texto), tela: /^\/painel(\/[a-z0-9-]+)?$/.test(t(n.tela)) ? t(n.tela) : "" })),
    provas: l(o.provas).filter((p) => D.test(t(p?.d)) && Number(p.total) > 0).slice(-200).map((p) => ({ d: t(p.d), certas: Number(p.certas) || 0, total: Number(p.total), seg: Number(p.seg) || 0 })) };
}
type Ctx = { e: Guardado; pronto: boolean; cheio: boolean; muda: (f: (g: Guardado) => Guardado) => void; responder: (r: Omit<Resposta, "d">) => void; anotar: (titulo: string, texto: string, tela: string) => void };
const C = createContext<Ctx | null>(null);
export function Estudo({ children }: { children: React.ReactNode }) {
  const [e, setE] = useState<Guardado>(VAZIO), [pronto, setPronto] = useState(false), [cheio, setCheio] = useState(false);
  useEffect(() => { const ler = () => { try { const x = localStorage.getItem(CHAVE); setE(x ? validar(JSON.parse(x)) : VAZIO); } catch { setE(VAZIO); } }; ler(); setPronto(true); const on = (ev: StorageEvent) => ev.key === CHAVE && ler(); addEventListener("storage", on); return () => removeEventListener("storage", on); }, []);
  const muda = useCallback((f: (g: Guardado) => Guardado) => setE((g) => { const n = f(g); try { localStorage.setItem(CHAVE, JSON.stringify(n)); setCheio(false); } catch { setCheio(true); } return n; }), []);
  const v = useMemo<Ctx>(() => ({ e, pronto, cheio, muda, responder: (r) => muda((g) => ({ ...g, respostas: [...g.respostas, { ...r, d: dia() }].slice(-5000) })), anotar: (titulo, texto, tela) => muda((g) => ({ ...g, notas: [...g.notas, { id: `${Date.now()}-${g.notas.length}`, d: dia(), titulo, texto, tela }].slice(-500) })) }), [e, pronto, cheio, muda]);
  return <C.Provider value={v}>{cheio && <p role="alert" className="fixed inset-x-3 top-3 z-50 rounded-2xl bg-warn-bg px-4 py-3 text-[14px] text-warn">O navegador não deixou guardar. Verifique se está em janela anônima ou sem espaço.</p>}{children}</C.Provider>;
}
export const useEstudo = () => useContext(C)!;
/** Dias seguidos com pelo menos uma questão, contando até hoje ou ontem. */
export function seguidos(r: Resposta[]) { const s = new Set(r.map((x) => x.d)); let d = dia(), n = 0; if (!s.has(d)) d = soma(d, -1); while (s.has(d)) { n++; d = soma(d, -1); } return n; }
