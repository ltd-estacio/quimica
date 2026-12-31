/** Balanceamento exato por frações e contas de estequiometria. */
import { ErroQuimico, lerFormula, massaMolar, type Formula } from "./formula";

export type Especie = { formula: string; f: Formula; coef: number };
export type Equacao = { reagentes: Especie[]; produtos: Especie[] };
const mdc = (a: bigint, b: bigint): bigint => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };

type Fr = [bigint, bigint];
const fr = (n: bigint, d = 1n): Fr => { if (d < 0n) { n = -n; d = -d; } const g = mdc(n, d) || 1n; return [n / g, d / g]; };
const menos = (a: Fr, b: Fr) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const vezes = (a: Fr, b: Fr) => fr(a[0] * b[0], a[1] * b[1]);
const div = (a: Fr, b: Fr) => fr(a[0] * b[1], a[1] * b[0]);

function separar(lado: string) {
  // O + separa espécies só quando está cercado de espaço ou seguido de um novo termo: Na+ + Cl-
  return lado.replace(/\s+/g, " ").trim().split(/\s\+\s|\+(?=\s*\d*\s*[A-Z([])/).map((x) => x.trim()).filter(Boolean);
}

export function lerEquacao(texto: string): Equacao {
  const lados = texto.split(/<?=+>?|<?-+>|→|⇌|⟶/);
  if (lados.length !== 2) throw new ErroQuimico("Separe reagentes e produtos com uma seta. Exemplo: H2 + O2 -> H2O");
  const monta = (l: string) => separar(l).map((t) => { const s = t.replace(/^\d+\s*(?=[A-Z([e])/, ""); return { formula: s, f: lerFormula(s), coef: 1 }; });
  const reagentes = monta(lados[0]), produtos = monta(lados[1]);
  if (!reagentes.length || !produtos.length) throw new ErroQuimico("Faltam substâncias em um dos lados da seta.");
  if (reagentes.length + produtos.length > 14) throw new ErroQuimico("São substâncias demais para uma equação só.");
  return { reagentes, produtos };
}

export function balancear(texto: string): Equacao {
  const eq = lerEquacao(texto), todos = [...eq.reagentes, ...eq.produtos], nR = eq.reagentes.length, n = todos.length;
  const el = [...new Set(todos.flatMap((e) => Object.keys(e.f.atomos)))];
  for (const e of el) {
    const a = eq.reagentes.some((x) => x.f.atomos[e]), b = eq.produtos.some((x) => x.f.atomos[e]);
    if (a !== b) throw new ErroQuimico(`O elemento ${e} aparece só ${a ? "nos reagentes" : "nos produtos"}. Nenhum átomo some em uma reação.`);
  }
  const m: Fr[][] = el.map((e) => todos.map((x, j) => fr(BigInt((x.f.atomos[e] ?? 0) * (j < nR ? 1 : -1)))));
  if (todos.some((x) => x.f.carga)) m.push(todos.map((x, j) => fr(BigInt(x.f.carga * (j < nR ? 1 : -1)))));
  const pivos: number[] = [];
  let l = 0;
  for (let c = 0; c < n && l < m.length; c++) {
    const p = m.findIndex((x, i) => i >= l && x[c][0] !== 0n);
    if (p < 0) continue;
    [m[l], m[p]] = [m[p], m[l]];
    const d = m[l][c]; m[l] = m[l].map((x) => div(x, d));
    m.forEach((x, i) => { if (i !== l && x[c][0] !== 0n) { const k = x[c]; m[i] = x.map((v, j) => menos(v, vezes(k, m[l][j]))); } });
    pivos.push(c); l++;
  }
  const livres = [...Array(n).keys()].filter((c) => !pivos.includes(c));
  if (!livres.length) throw new ErroQuimico("Esta equação não tem como ser balanceada. Confira as fórmulas.");
  if (livres.length > 1) throw new ErroQuimico("Há mais de um jeito de balancear: são duas ou mais reações escritas juntas. Separe cada uma.");
  const s: Fr[] = Array.from({ length: n }, () => fr(0n)); s[livres[0]] = fr(1n);
  pivos.forEach((c, i) => { s[c] = fr(-m[i][livres[0]][0], m[i][livres[0]][1]); });
  const mmc = s.reduce((a, x) => (a * x[1]) / mdc(a, x[1]), 1n);
  let v = s.map((x) => (x[0] * mmc) / x[1]); const g = v.reduce((a, x) => mdc(a, x), 0n) || 1n; v = v.map((x) => x / g);
  if (v.every((x) => x <= 0n)) v = v.map((x) => -x);
  if (v.some((x) => x <= 0n)) throw new ErroQuimico("Alguma substância está do lado errado da seta ou não participa da reação.");
  todos.forEach((x, i) => { x.coef = Number(v[i]); });
  return eq;
}

/** Contagem de átomos dos dois lados, para mostrar a conferência. */
export function conferir(eq: Equacao) {
  const soma = (l: Especie[]) => { const r: Record<string, number> = {}; l.forEach((e) => { for (const k in e.f.atomos) r[k] = (r[k] ?? 0) + e.f.atomos[k] * e.coef; }); return r; };
  const a = soma(eq.reagentes), b = soma(eq.produtos), carga = (l: Especie[]) => l.reduce((s, e) => s + e.f.carga * e.coef, 0);
  return { atomos: Object.keys(a).map((e) => ({ elemento: e, antes: a[e], depois: b[e] ?? 0 })), cargaAntes: carga(eq.reagentes), cargaDepois: carga(eq.produtos) };
}

const comSinal = (e: Especie) => `${e.coef === 1 ? "" : `${e.coef} `}${e.formula}`;
export const escrever = (eq: Equacao) => `${eq.reagentes.map(comSinal).join(" + ")} → ${eq.produtos.map(comSinal).join(" + ")}`;

/** Massas dadas em gramas, na ordem dos reagentes. null quer dizer "em excesso". */
export function estequiometria(eq: Equacao, massas: (number | null)[], rendimento = 100) {
  const r = eq.reagentes.map((e, i) => { const mm = massaMolar(e.f), g = massas[i] ?? null; if (g !== null && !(g > 0)) throw new ErroQuimico("A massa precisa ser maior que zero."); return { ...e, mm, g, mol: g === null ? null : g / mm, avanco: g === null ? Infinity : g / mm / e.coef }; });
  const lim = r.reduce((a, b) => (b.avanco < a.avanco ? b : a));
  if (!Number.isFinite(lim.avanco)) throw new ErroQuimico("Informe a massa de pelo menos um reagente.");
  if (!(rendimento > 0 && rendimento <= 100)) throw new ErroQuimico("O rendimento vai de 0 a 100%.");
  const x = lim.avanco, k = rendimento / 100;
  return {
    limitante: lim.formula, avanco: x,
    reagentes: r.map((e) => ({ formula: e.formula, coef: e.coef, mm: e.mm, g: e.g, mol: e.mol, usado: x * e.coef * e.mm, sobra: e.g === null ? null : Math.max(0, e.g - x * e.coef * e.mm) })),
    produtos: eq.produtos.map((e) => { const mm = massaMolar(e.f), mol = x * e.coef; return { formula: e.formula, coef: e.coef, mm, mol, g: mol * mm, real: mol * mm * k }; }),
  };
}
