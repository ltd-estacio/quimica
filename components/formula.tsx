import { pedacos } from "@/lib/motor/formula";
/** Fórmula com os números no lugar certo. Texto que não é fórmula passa direto. */
export function Q({ t, className }: { t: string; className?: string }) { return <span className={`whitespace-nowrap ${className ?? ""}`}>{pedacos(t).map((p, i) => p.tipo === "sub" ? <sub key={i}>{p.t}</sub> : p.tipo === "sup" ? <sup key={i}>{p.t}</sup> : <span key={i}>{p.t}</span>)}</span>; }
/** Texto corrido com fórmulas no meio: H2O, SO4^2-, Ca(OH)2, Na+, Cl−. */
const FORMULA = /((?:\((?=[A-Z])|\[)?(?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*|·\d*)+(?:\^?\d*[+−-](?![\w,]))?)/g;
const PARECE = (t: string) => /\d|\(|·|[+−-]$/.test(t) && /^[A-Z(]/.test(t) && !/^[A-Z]\d+[+]?$/.test(t.replace(/^(H|O|N|F|C|S|P|I|B|K)/, "Xx")) ;
export function Texto({ children }: { children: string }) { return <>{children.split(FORMULA).map((p, i) => i % 2 && PARECE(p) ? <Q key={i} t={p.replace("−", "-").replace(/([A-Za-z\])])(\d+)([+-])$/, "$1^$2$3")} /> : p)}</>; }
export function Equacao({ r, p }: { r: { formula: string; coef: number }[]; p: { formula: string; coef: number }[] }) {
  const L = (l: typeof r) => l.map((x, i) => <span key={i} className="whitespace-nowrap">{i > 0 && <span className="px-1.5 text-muted">+</span>}{x.coef > 1 && <b className="mr-1 font-semibold text-brand">{x.coef}</b>}<Q t={x.formula} /></span>);
  return <span className="inline-flex flex-wrap items-baseline gap-y-1">{L(r)}<span className="px-2.5 text-muted">→</span>{L(p)}</span>;
}
