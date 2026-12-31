/** Lê fórmulas químicas: Ca(OH)2, CuSO4·5H2O, SO4^2-, NH4+. Não depende de tela. */
import { MASSAS } from "./massas";

export type Atomos = Record<string, number>;
export type Formula = { texto: string; atomos: Atomos; carga: number };
export class ErroQuimico extends Error {}

const SUB = "₀₁₂₃₄₅₆₇₈₉", SOB = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** Troca subscritos, sobrescritos e pontos por texto simples. */
export function limpar(t: string) {
  return t.trim()
    .replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c)))
    .replace(/[⁰¹²³⁴-⁹]+[⁺⁻]?|[⁺⁻]/g, (c) => "^" + [...c].map((x) => (x === "⁺" ? "+" : x === "⁻" ? "-" : String(SOB.indexOf(x)))).join(""))
    .replace(/[−–]/g, "-").replace(/[•∙⋅*]/g, "·").replace(/\s+/g, "");
}

/** Separa a carga do fim: ^2-, ^+, ou um + ou - solto. */
function separarCarga(t: string): [string, number] {
  const a = /\^(\d*)([+-])$/.exec(t);
  if (a) return [t.slice(0, a.index), (a[1] ? Number(a[1]) : 1) * (a[2] === "+" ? 1 : -1)];
  const b = /([+-])$/.exec(t);
  if (b) return [t.slice(0, -1), b[1] === "+" ? 1 : -1];
  if (t.includes("^")) throw new ErroQuimico("Escreva a carga no fim, como em SO4^2- ou Na+.");
  return [t, 0];
}

function parte(t: string): Atomos {
  let i = 0;
  const numero = () => { const m = /^\d+/.exec(t.slice(i)); if (!m) return 1; i += m[0].length; const n = Number(m[0]); if (!n) throw new ErroQuimico("O índice zero não existe em uma fórmula."); return n; };
  const grupo = (fecha?: string): Atomos => {
    const r: Atomos = {};
    while (i < t.length) {
      const c = t[i];
      if (c === fecha) return r;
      if (c === "(" || c === "[") {
        i++; const f = c === "(" ? ")" : "]", d = grupo(f);
        if (t[i] !== f) throw new ErroQuimico(`Falta fechar o parêntese "${c}".`);
        i++; const n = numero();
        for (const k in d) r[k] = (r[k] ?? 0) + d[k] * n;
      } else if (/[A-Z]/.test(c)) {
        const dois = t.slice(i, i + 2), s = /^[A-Z][a-z]$/.test(dois) ? dois : c;
        if (!Object.hasOwn(MASSAS, s)) throw new ErroQuimico(`"${s}" não é um elemento. Confira maiúsculas e minúsculas: CO é monóxido de carbono, Co é cobalto.`);
        i += s.length; r[s] = (r[s] ?? 0) + numero();
      } else if (/[a-z]/.test(c)) throw new ErroQuimico(`O símbolo de um elemento começa com letra maiúscula. Confira o "${c}".`);
      else throw new ErroQuimico(`Não entendi "${c}" na fórmula.`);
    }
    return r;
  };
  const r = grupo();
  if (i < t.length) throw new ErroQuimico("Há um parêntese fechado a mais.");
  return r;
}

export function lerFormula(entrada: string): Formula {
  const cru = limpar(entrada).replace(/\((s|l|g|aq)\)$/i, "");
  if (!cru) throw new ErroQuimico("Escreva uma fórmula, como H2SO4.");
  if (cru.length > 120) throw new ErroQuimico("Fórmula longa demais.");
  if (/^e(\^?-)$/.test(cru)) return { texto: "e-", atomos: {}, carga: -1 };
  const [corpo, carga] = separarCarga(cru), atomos: Atomos = {};
  for (const p of corpo.split("·")) {
    if (!p) throw new ErroQuimico("Falta algo ao lado do ponto da hidratação.");
    const m = /^\d+/.exec(p), n = m ? Number(m[0]) : 1, d = parte(m ? p.slice(m[0].length) : p);
    if (!n || !Object.keys(d).length) throw new ErroQuimico("Fórmula incompleta.");
    for (const k in d) atomos[k] = (atomos[k] ?? 0) + d[k] * n;
  }
  return { texto: cru, atomos, carga };
}

export function massaMolar(f: string | Formula) {
  const x = typeof f === "string" ? lerFormula(f) : f;
  return Object.entries(x.atomos).reduce((s, [e, n]) => s + MASSAS[e] * n, 0);
}

/** Parte de cada elemento na massa, da maior para a menor. */
export function composicao(f: string | Formula) {
  const x = typeof f === "string" ? lerFormula(f) : f, total = massaMolar(x);
  return Object.entries(x.atomos).map(([elemento, n]) => ({ elemento, n, massa: MASSAS[elemento] * n, pct: (MASSAS[elemento] * n * 100) / total })).sort((a, b) => b.massa - a.massa);
}

const mdc = (a: number, b: number): number => (b ? mdc(b, a % b) : a);

/** Da porcentagem em massa para a fórmula mínima. */
export function formulaMinima(partes: { elemento: string; pct: number }[]) {
  const l = partes.filter((p) => p.pct > 0);
  if (!l.length) throw new ErroQuimico("Informe a porcentagem de pelo menos um elemento.");
  const mols = l.map((p) => { if (!Object.hasOwn(MASSAS, p.elemento)) throw new ErroQuimico(`"${p.elemento}" não é um elemento.`); return p.pct / MASSAS[p.elemento]; });
  const menor = Math.min(...mols), razao = mols.map((m) => m / menor);
  for (let k = 1; k <= 12; k++) {
    if (razao.every((r) => Math.abs(r * k - Math.round(r * k)) < 0.04 * Math.sqrt(k))) {
      const n = razao.map((r) => Math.round(r * k)), d = n.reduce(mdc);
      return { n: n.map((x) => x / d), razao, fator: k / d, formula: l.map((p, i) => `${p.elemento}${n[i] / d === 1 ? "" : n[i] / d}`).join("") };
    }
  }
  throw new ErroQuimico("As porcentagens não levam a números inteiros pequenos. Confira os valores.");
}

/** Partes da fórmula para a tela desenhar subscrito e sobrescrito. */
export function pedacos(texto: string): { t: string; tipo: "n" | "sub" | "sup" }[] {
  const x = limpar(texto), fase = /\((s|l|g|aq)\)$/.exec(x), semFase = fase ? x.slice(0, fase.index) : x;
  const c = /\^(\d*[+-])$/.exec(semFase) ?? /([+-])$/.exec(semFase), corpo = c ? semFase.slice(0, c.index) : semFase, r: { t: string; tipo: "n" | "sub" | "sup" }[] = [];
  corpo.split("·").forEach((p, k) => {
    if (k) r.push({ t: "·", tipo: "n" });
    const m = /^\d+/.exec(p); if (m) r.push({ t: m[0], tipo: "n" });
    for (const q of (m ? p.slice(m[0].length) : p).split(/(\d+)/)) if (q) r.push({ t: q, tipo: /^\d+$/.test(q) ? "sub" : "n" });
  });
  if (c) r.push({ t: c[1].replace("-", "−"), tipo: "sup" });
  if (fase) r.push({ t: ` (${fase[1]})`, tipo: "n" });
  return r;
}
