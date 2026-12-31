"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Simbolo } from "../marca";
import { MENU } from "@/lib/c/site";
import { Botao } from "./pecas";
export function Topo() {
  const rota = usePathname(), g = useRef<HTMLDialogElement>(null), [rolou, setRolou] = useState(false);
  useEffect(() => { const f = () => setRolou(scrollY > 16); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { g.current?.close(); }, [rota]);
  const aqui = (h: string) => (h === "/" ? rota === "/" : rota.startsWith(h) || (h === "/tabela-periodica" && rota.startsWith("/elementos")));
  return <header className="topo" data-rolou={rolou || undefined}><div>
    <Link href="/" className="marca" aria-label="Química para Todos, início"><Simbolo cor="#0b0b0b" /><span>Química<span className="max-[380px]:sr-only"> para Todos</span></span></Link>
    <nav aria-label="Principal"><ul>{MENU.slice(0, 7).map(([n, h]) => <li key={h}><Link href={h} aria-current={aqui(h) ? "page" : undefined}>{n}</Link></li>)}</ul></nav>
    <div className="flex items-center gap-3"><Link href="/tabela-periodica" className="bola max-sm:hidden" aria-label="Procurar um elemento"><Search className="size-5" strokeWidth={2.4} /></Link><span className="max-[520px]:hidden"><Botao href="/painel" pequeno>Abrir o painel</Botao></span><button type="button" className="bola so-gaveta" onClick={() => g.current?.showModal()} aria-label="Abrir o menu"><Menu className="size-5" strokeWidth={2.6} /></button></div></div>
    <dialog ref={g} className="gaveta" aria-label="Menu" onClick={(e) => e.target === g.current && g.current?.close()}><div className="mb-5 flex items-center justify-between"><span className="marca"><Simbolo cor="#0b0b0b" />Química</span><button type="button" onClick={() => g.current?.close()} aria-label="Fechar o menu" className="bola"><X className="size-5" strokeWidth={2.6} /></button></div><ul className="mb-8">{MENU.map(([n, h, t]) => <li key={h}><Link href={h} aria-current={aqui(h) ? "page" : undefined}>{n}<small>{t}</small></Link></li>)}</ul><Botao href="/painel">Abrir o painel</Botao></dialog></header>;
}
