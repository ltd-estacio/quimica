import dados from "./elementos.json";
export type Elemento = { z: number; s: string; nome: string; massa: number; grupo: number | null; periodo: number; col: number; lin: number; cat: Categoria; config: string; en: number | null; raio: number | null; ei: number | null; ae: number | null; nox: string[]; estado: string; pf: number | null; pe: number | null; dens: number | null; ano: number | null; uso: string };
export type Categoria = "nao-metal" | "gas-nobre" | "alcalino" | "alcalino-terroso" | "semimetal" | "halogenio" | "transicao" | "outro-metal" | "lantanideo" | "actinideo";
export const ELEMENTOS = dados as Elemento[];
export const POR: Record<string, Elemento> = Object.fromEntries(ELEMENTOS.map((e) => [e.s, e]));
/** Cor clara de cada família, sempre com letra preta por cima. */
export const FAMILIAS: Record<Categoria, { nome: string; cor: string; frase: string }> = {
  "nao-metal": { nome: "Não metais", cor: "#bfe3a4", frase: "Ganham ou dividem elétrons. Formam quase tudo que é vivo." },
  halogenio: { nome: "Halogênios", cor: "#8fd9c8", frase: "Falta um elétron para completar a camada, por isso reagem muito." },
  "gas-nobre": { nome: "Gases nobres", cor: "#b9a7ec", frase: "Têm a última camada completa e quase não reagem." },
  semimetal: { nome: "Semimetais", cor: "#ffd97a", frase: "Ficam no meio do caminho. Vários são semicondutores." },
  alcalino: { nome: "Metais alcalinos", cor: "#ff9f80", frase: "Um elétron na última camada. Reagem com água." },
  "alcalino-terroso": { nome: "Alcalinoterrosos", cor: "#ffc29a", frase: "Dois elétrons na última camada. Formam íons 2+." },
  transicao: { nome: "Metais de transição", cor: "#a9d3f5", frase: "Fazem ligas, cores e catalisadores." },
  "outro-metal": { nome: "Outros metais", cor: "#c6cfe0", frase: "Mais macios e com ponto de fusão mais baixo." },
  lantanideo: { nome: "Lantanídeos", cor: "#f6b8d8", frase: "As terras raras de ímãs, telas e lasers." },
  actinideo: { nome: "Actinídeos", cor: "#e3b0a6", frase: "Todos radioativos. Aqui estão o urânio e o plutônio." },
};
const CAMADAS: Record<string, number[]> = {};
const NOBRE: Record<string, string> = { He: "1s2", Ne: "[He]2s2 2p6", Ar: "[Ne]3s2 3p6", Kr: "[Ar]4s2 3d10 4p6", Xe: "[Kr]5s2 4d10 5p6", Rn: "[Xe]6s2 4f14 5d10 6p6" };
/** Elétrons em cada camada, contados a partir da configuração. */
export function camadas(e: Elemento): number[] {
  if (CAMADAS[e.s]) return CAMADAS[e.s];
  const r = [0, 0, 0, 0, 0, 0, 0], soma = (c: string) => { const m = /\[(\w+)\]/.exec(c); if (m) soma(NOBRE[m[1]]); for (const x of c.replace(/\[\w+\]/, "").matchAll(/(\d)[spdf](\d+)/g)) r[Number(x[1]) - 1] += Number(x[2]); };
  soma(e.config); while (r.length && !r[r.length - 1]) r.pop(); return (CAMADAS[e.s] = r);
}
export type Medida = "en" | "raio" | "ei" | "ae" | "pf" | "pe" | "dens" | "massa";
export const MEDIDAS: Record<Medida, { nome: string; un: string; frase: string }> = {
  en: { nome: "Eletronegatividade", un: "", frase: "Cresce para a direita e para cima. O flúor tem o maior valor, 3,98 na escala de Pauling." },
  raio: { nome: "Raio de Van der Waals", un: "pm", frase: "Tende a crescer de cima para baixo na mesma família, porque entram camadas novas." },
  ei: { nome: "Energia de ionização", un: "eV", frase: "Quanto custa tirar o primeiro elétron. É alta nos gases nobres e baixa nos alcalinos." },
  ae: { nome: "Afinidade eletrônica", un: "eV", frase: "Quanto de energia sai quando o átomo ganha um elétron. É maior nos halogênios." },
  pf: { nome: "Ponto de fusão", un: "°C", frase: "O carbono e o tungstênio ficam no topo. Os gases nobres, na base." },
  pe: { nome: "Ponto de ebulição", un: "°C", frase: "Os metais do meio da tabela fervem acima de 4.000 °C." },
  dens: { nome: "Densidade", un: "g/cm³", frase: "Ósmio e irídio são os mais densos. Nos gases, o valor é medido na pressão normal." },
  massa: { nome: "Massa atômica", un: "u", frase: "Cresce com o número atômico, com poucas trocas de ordem, como argônio e potássio." },
};
