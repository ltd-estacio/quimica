const S = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** Número em português com algarismos significativos. Muito grande ou muito pequeno vira potência de dez. */
export function f(v: number | null | undefined, sig = 4): string {
  if (v === null || v === undefined || Number.isNaN(v)) return "sem dado";
  if (!Number.isFinite(v)) return "sem limite";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= 1e7 || a < 1e-3) { const [m, e] = v.toExponential(Math.max(0, sig - 1)).split("e"), n = Number(e); return `${Number(m).toLocaleString("pt-BR", { maximumFractionDigits: sig - 1 })} × 10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((d) => S[Number(d)]).join("")}`.replace("-", "−"); }
  return v.toLocaleString("pt-BR", { maximumSignificantDigits: a >= 10 ** sig ? 7 : sig }).replace("-", "−");
}
export const fix = (v: number, c = 2) => v.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c }).replace("-", "−");
export const curto = (v: number) => { const a = Math.abs(v); return a && (a >= 1e5 || a < 1e-3) ? f(v, 2) : v.toLocaleString("pt-BR", { maximumFractionDigits: 4 }).replace("-", "−"); };
/** Aceita 0,1 e 0.1 e 1,8e-5 e 1.000,5. */
export function num(t: string): number { const x = t.trim().replace(/\s/g, "").replace("−", "-"); if (!x) return NaN; return Number(x.includes(",") ? x.replace(/\./g, "").replace(",", ".") : x); }
