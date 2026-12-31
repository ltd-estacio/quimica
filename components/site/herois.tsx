"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Atominho, Balao, Bequer, Rabiscos } from "./arte";
import { Botao } from "./pecas";
const CORES = ["#e8430a", "#8d46a5", "#0c84a8", "#d98200", "#1f8a0a", "#1850ac", "#c31fb4", "#d3123c", "#c97a00", "#3f8f2c"];
const S = [
  { slug: "Do átomo à cozinha", t: "Química que se vê", p: "Aulas curtas, experimentos e simulações para entender por que as coisas mudam de cor, borbulham e pegam fogo.", b: ["/aulas", "Começar pelas aulas"], b2: ["/painel", "Abrir o painel"], foto: "turma", alt: "Turma em aula prática no laboratório" },
  { slug: "Com o que há em casa", t: "Bote a mão na massa", p: "Doze roteiros com lista de material, passo a passo, explicação e o cuidado de cada um. Nove deles cabem na cozinha.", b: ["/experimentos", "Ver os experimentos"], b2: ["/seguranca", "Regras de segurança"], foto: "bancada", alt: "Mãos montando uma vidraria com líquidos coloridos" },
  { slug: "118 elementos", t: "Conta com caminho", p: "Balanceie equações, ache o pH e descubra o limitante. Cada resultado mostra os passos, para você aprender a refazer.", b: ["/calculadoras", "Abrir calculadoras"], b2: ["/tabela-periodica", "Tabela periódica"], foto: "balao", alt: "Pesquisador observa um líquido laranja em um frasco" },
] as const;
const BLOB = "M.5 .012C.6 -.02 .7 .03 .745 .09C.83 .06 .93 .12 .945 .23C1 .3 1.005 .42 .96 .5C1.01 .6 .99 .73 .91 .78C.9 .89 .79 .97 .69 .925C.62 1.005 .49 1.01 .42 .945C.33 1 .2 .97 .165 .87C.06 .86 -.005 .76 .03 .65C-.015 .56 -.005 .43 .055 .36C.03 .25 .1 .14 .215 .135C.27 .04 .39 -.02 .5 .012Z";
export function Heroi() {
  const [i, setI] = useState(0), [auto, setAuto] = useState(true), vai = (d: number) => { setAuto(false); setI((x) => (x + d + S.length) % S.length); };
  useEffect(() => { if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = setInterval(() => !document.hidden && setI((x) => (x + 1) % S.length), 7500); return () => clearInterval(t); }, [auto]);
  let n = 0;
  return <section className="quadro" aria-roledescription="carrossel" aria-label="Destaques" onPointerEnter={() => setAuto(false)} onFocus={() => setAuto(false)}>
    <Rabiscos op={0.42} itens={[["balao", 3, 10, 1.4, -12], ["atomo", 45, 8, 1.6], ["benzeno", 92, 10, 1.3, 14], ["agua", 40, 76, 1.2], ["seta", 24, 6, 1.1], ["tubo", 95, 48, 1.2, 14], ["estrela", 2, 46, 0.9], ["chama", 60, 86, 1, -8], ["espiral", 30, 88, 1], ["lupa", 76, 4, 1], ["estrela", 52, 48, 0.6]]} />
    <svg width="0" height="0" className="absolute" aria-hidden><clipPath id="nuvem" clipPathUnits="objectBoundingBox"><path d={BLOB} /></clipPath></svg>
    <div className="slides">{S.map((s, k) => { n = 0; const H = k ? "h2" : "h1"; return <div key={s.t} className="slide" data-on={k === i || undefined} aria-hidden={k !== i} inert={k !== i} role="group" aria-label={`${k + 1} de ${S.length}`}><div>
      <p className="slug">{s.slug}</p><H className="letronas" aria-label={s.t}>{s.t.split(" ").map((w) => <span key={w} aria-hidden>{[...w].map((c, z) => { const o = n++; return <i key={z} style={{ color: CORES[o % 10], ["--i" as string]: o, ["--y" as string]: o % 2 ? "-24px" : "24px" }}>{c}</i>; })}</span>)}</H>
      <p className="lead mt-6 max-w-[46ch] text-[20px] leading-relaxed">{s.p}</p><div className="acoes mt-8 flex flex-wrap gap-4"><Botao href={s.b[0]}>{s.b[1]}</Botao><Botao href={s.b2[0]} branco seta={false}>{s.b2[1]}</Botao></div></div>
      <div className="nuvem"><svg className="forma" viewBox="-.03 -.03 1.06 1.06" preserveAspectRatio="none" aria-hidden><path d={BLOB} fill="#fff" stroke="#000" strokeWidth=".008" /></svg><div style={{ clipPath: "url(#nuvem)", scale: "0.93" }}><Image src={`/fotos/${s.foto}.webp`} alt={s.alt} fill sizes="(max-width: 960px) 92vw, 720px" priority={k === 0} className="object-cover" /></div></div></div>; })}</div>
    <div className="espia left-[1%] w-[clamp(84px,11vw,190px)]"><Balao className="w-full" /></div><div className="espia espia-d right-[2%] w-[clamp(84px,11vw,190px)]"><Bequer className="w-full" /></div><div className="espia espia-d left-[31%] w-[clamp(70px,7vw,120px)] max-lg:hidden"><Atominho className="w-full" /></div>
    <div className="setas"><button type="button" className="seta" aria-label="Anterior" onClick={() => vai(-1)}><ChevronLeft strokeWidth={2.8} /></button><button type="button" className="seta" aria-label="Próximo" onClick={() => vai(1)}><ChevronRight strokeWidth={2.8} /></button></div>
  </section>;
}
