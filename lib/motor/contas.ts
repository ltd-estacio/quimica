/** Soluções, pH, gases, eletroquímica, calor, cinética e decaimento. Unidades no nome de cada campo. */
import { ErroQuimico } from "./formula";

export const R_ATM = 0.082057366; // L·atm/(mol·K)
export const R_J = 8.314462618; // J/(mol·K)
export const F = 96485.33212; // C/mol
export const N_A = 6.02214076e23;
export const KW = 1.0e-14; // a 25 °C
const positivo = (v: number, nome: string) => { if (!(v > 0) || !Number.isFinite(v)) throw new ErroQuimico(`${nome} precisa ser maior que zero.`); return v; };

/* ---------- soluções ---------- */
export const molaridade = (g: number, mm: number, litros: number) => positivo(g, "A massa") / positivo(mm, "A massa molar") / positivo(litros, "O volume");
export const massaParaPreparar = (molar: number, litros: number, mm: number) => positivo(molar, "A concentração") * positivo(litros, "O volume") * positivo(mm, "A massa molar");
/** C1·V1 = C2·V2. Devolve quanto pegar da solução forte e quanto de água pôr. */
export function diluir(c1: number, c2: number, v2: number) {
  positivo(c1, "A concentração inicial"); positivo(c2, "A concentração final"); positivo(v2, "O volume final");
  if (c2 > c1) throw new ErroQuimico("Diluir só deixa mais fraco: a concentração final não pode passar da inicial.");
  const v1 = (c2 * v2) / c1; return { v1, agua: v2 - v1 };
}

/* ---------- ácidos e bases ---------- */
/** Raiz de uma função crescente ou decrescente em pH, por bisseção. */
function acharPH(balanco: (h: number) => number) {
  let a = -2, b = 16;
  for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (balanco(10 ** -m) > 0) a = m; else b = m; }
  return (a + b) / 2;
}
export type Tipo = "acido-forte" | "base-forte" | "acido-fraco" | "base-fraca";
/** pH a 25 °C pelo balanço de cargas, sem a aproximação do x pequeno. K é Ka ou Kb, para os fracos. */
export function pH(tipo: Tipo, c: number, k = 0) {
  positivo(c, "A concentração"); if (tipo.endsWith("fraco") || tipo.endsWith("fraca")) positivo(k, "A constante");
  const ph = acharPH((h) => {
    const oh = KW / h;
    if (tipo === "acido-forte") return h - oh - c;
    if (tipo === "base-forte") return h + c - oh;
    if (tipo === "acido-fraco") return h - oh - (c * k) / (k + h);
    const ka = KW / k; return h + (c * h) / (ka + h) - oh;
  });
  const h = 10 ** -ph, ion = tipo === "acido-fraco" ? k / (k + h) : tipo === "base-fraca" ? h / (KW / k + h) : 1;
  return { ph, poh: 14 - ph, h, oh: KW / h, ionizado: ion * 100 };
}
/** Tampão por Henderson-Hasselbalch. */
export const tampao = (pka: number, acido: number, base: number) => pka + Math.log10(positivo(base, "A base") / positivo(acido, "O ácido"));

export type Titulado = { tipo: Tipo; c: number; v: number; k?: number };
/** pH depois de pôr vT mL de titulante forte de concentração cT em v mL de amostra. */
export function phTitulacao(a: Titulado, cT: number, vT: number) {
  const V = a.v + vT, ca = (a.c * a.v) / V, ct = (cT * vT) / V, acido = a.tipo.startsWith("acido");
  return acharPH((h) => {
    const oh = KW / h, titulante = acido ? ct : -ct; // Na+ ou Cl-
    const amostra = a.tipo === "acido-forte" ? -ca : a.tipo === "base-forte" ? ca : a.tipo === "acido-fraco" ? -(ca * a.k!) / (a.k! + h) : (ca * h) / (KW / a.k! + h);
    return h + titulante + amostra - oh;
  });
}
export const equivalencia = (a: Titulado, cT: number) => (a.c * a.v) / positivo(cT, "A concentração do titulante");
export function curva(a: Titulado, cT: number, vMax: number, n = 160) {
  return Array.from({ length: n + 1 }, (_, i) => { const v = (vMax * i) / n; return { v, ph: phTitulacao(a, cT, v) }; });
}

/* ---------- gases ---------- */
export type Gas = { p: number; v: number; n: number; t: number }; // atm, L, mol, K
export function gasIdeal(d: Partial<Gas>): Gas {
  const falta = (["p", "v", "n", "t"] as const).filter((k) => d[k] === undefined);
  if (falta.length !== 1) throw new ErroQuimico("Deixe vazio só o valor que você quer descobrir.");
  for (const k of ["p", "v", "n", "t"] as const) if (d[k] !== undefined) positivo(d[k]!, { p: "A pressão", v: "O volume", n: "A quantidade", t: "A temperatura em kelvin" }[k]);
  const { p = 0, v = 0, n = 0, t = 0 } = d;
  return falta[0] === "p" ? { p: (n * R_ATM * t) / v, v, n, t } : falta[0] === "v" ? { p, v: (n * R_ATM * t) / p, n, t } : falta[0] === "n" ? { p, v, n: (p * v) / (R_ATM * t), t } : { p, v, n, t: (p * v) / (n * R_ATM) };
}
/** Velocidade média quadrática, em m/s. mm em g/mol. */
export const velocidade = (t: number, mm: number) => Math.sqrt((3 * R_J * positivo(t, "A temperatura")) / (positivo(mm, "A massa molar") / 1000));

/* ---------- eletroquímica ---------- */
/** Ordenado do mais redutor ao mais oxidante. Potenciais padrão de redução a 25 °C, em volts. */
export const POTENCIAIS = [
  { par: "Li+/Li", metal: "Li", n: 1, e: -3.04 }, { par: "K+/K", metal: "K", n: 1, e: -2.93 }, { par: "Ca2+/Ca", metal: "Ca", n: 2, e: -2.87 }, { par: "Na+/Na", metal: "Na", n: 1, e: -2.71 },
  { par: "Mg2+/Mg", metal: "Mg", n: 2, e: -2.37 }, { par: "Al3+/Al", metal: "Al", n: 3, e: -1.66 }, { par: "Zn2+/Zn", metal: "Zn", n: 2, e: -0.76 }, { par: "Fe2+/Fe", metal: "Fe", n: 2, e: -0.44 },
  { par: "Ni2+/Ni", metal: "Ni", n: 2, e: -0.25 }, { par: "Sn2+/Sn", metal: "Sn", n: 2, e: -0.14 }, { par: "Pb2+/Pb", metal: "Pb", n: 2, e: -0.13 }, { par: "H+/H2", metal: "H2", n: 1, e: 0 },
  { par: "Cu2+/Cu", metal: "Cu", n: 2, e: 0.34 }, { par: "Ag+/Ag", metal: "Ag", n: 1, e: 0.8 }, { par: "Au3+/Au", metal: "Au", n: 3, e: 1.5 },
] as const;
const mdc = (a: number, b: number): number => (b ? mdc(b, a % b) : a);
/** Pilha entre dois pares. O de menor potencial oxida. cAnodo e cCatodo em mol/L. */
export function pilha(a: number, b: number, cA = 1, cB = 1, t = 298.15) {
  if (a === b) throw new ErroQuimico("Escolha dois metais diferentes.");
  const [ia, ic, ca, cc] = POTENCIAIS[a].e < POTENCIAIS[b].e ? [a, b, cA, cB] : [b, a, cB, cA], an = POTENCIAIS[ia], ct = POTENCIAIS[ic];
  positivo(ca, "A concentração"); positivo(cc, "A concentração");
  const e0 = ct.e - an.e, n = (an.n * ct.n) / mdc(an.n, ct.n), q = ca ** (n / an.n) / cc ** (n / ct.n), e = e0 - ((R_J * t) / (n * F)) * Math.log(q);
  return { anodo: ia, catodo: ic, e0, n, q, e, dG: (-n * F * e0) / 1000 };
}
/** Massa depositada na eletrólise, em gramas. */
export const faraday = (corrente: number, segundos: number, mm: number, n: number) => (positivo(corrente, "A corrente") * positivo(segundos, "O tempo") * positivo(mm, "A massa molar")) / (positivo(n, "O número de elétrons") * F);

/* ---------- calor ---------- */
export const calor = (g: number, c: number, dT: number) => positivo(g, "A massa") * positivo(c, "O calor específico") * dT;
/** Temperatura final da mistura de dois corpos, sem perda. */
export const misturar = (m1: number, c1: number, t1: number, m2: number, c2: number, t2: number) => (m1 * c1 * t1 + m2 * c2 * t2) / (m1 * c1 + m2 * c2);

/* ---------- cinética e decaimento ---------- */
/** Concentração no tempo t, para ordem 0, 1 ou 2. */
export function concentracao(ordem: 0 | 1 | 2, c0: number, k: number, t: number) { return ordem === 0 ? Math.max(0, c0 - k * t) : ordem === 1 ? c0 * Math.exp(-k * t) : c0 / (1 + k * c0 * t); }
export function meiaVida(ordem: 0 | 1 | 2, c0: number, k: number) { positivo(k, "A constante"); positivo(c0, "A concentração"); return ordem === 0 ? c0 / (2 * k) : ordem === 1 ? Math.LN2 / k : 1 / (k * c0); }
/** Arrhenius: Ea em kJ/mol, T em kelvin. */
export const arrhenius = (A: number, ea: number, t: number) => A * Math.exp((-ea * 1000) / (R_J * positivo(t, "A temperatura")));
export const restante = (n0: number, meia: number, t: number) => n0 * 0.5 ** (t / positivo(meia, "A meia-vida"));
export const idade = (fracao: number, meia: number) => { if (!(fracao > 0 && fracao <= 1)) throw new ErroQuimico("A fração que sobrou vai de 0 a 100%."); return -Math.log2(fracao) * positivo(meia, "A meia-vida"); };

/** Equilíbrio A ⇌ B simples: constante pela energia, em kJ/mol. */
export const kEquilibrio = (dG: number, t: number) => Math.exp((-dG * 1000) / (R_J * positivo(t, "A temperatura")));
/** N2O4 ⇌ 2 NO2 em volume fixo. c0 = N2O4 inicial em mol/L. Devolve as concentrações no equilíbrio. */
export function dimero(c0: number, kc: number) { positivo(c0, "A concentração"); positivo(kc, "A constante"); const x = (-kc + Math.sqrt(kc * kc + 16 * kc * c0)) / 8; return { n2o4: c0 - x, no2: 2 * x, alfa: (x / c0) * 100 }; }
