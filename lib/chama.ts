/** Cores e linhas de emissão no visível, em nanômetros (linhas fortes dos átomos e das bandas mais citadas). */
export const CHAMAS = [
  { s: "Li", sal: "cloreto de lítio", cor: "#e0203f", nome: "vermelho carmim", linhas: [610.4, 670.8], onde: "Fogos de artifício e sinalizadores." },
  { s: "Na", sal: "cloreto de sódio", cor: "#ffb400", nome: "amarelo intenso", linhas: [589.0, 589.6], onde: "É a cor das antigas lâmpadas de rua." },
  { s: "K", sal: "cloreto de potássio", cor: "#b18cf0", nome: "lilás", linhas: [404.4, 766.5, 769.9], onde: "Fraca, some se houver um pouco de sódio. Por isso se olha por um vidro azul de cobalto." },
  { s: "Ca", sal: "cloreto de cálcio", cor: "#ff6a2b", nome: "laranja avermelhado", linhas: [422.7, 554, 622], onde: "Aparece quando a água com sal de um cozido cai no fogo." },
  { s: "Sr", sal: "cloreto de estrôncio", cor: "#ff1f1f", nome: "vermelho vivo", linhas: [460.7, 606, 636, 661], onde: "O vermelho dos fogos de artifício." },
  { s: "Ba", sal: "cloreto de bário", cor: "#a6d94a", nome: "verde amarelado", linhas: [493.4, 513, 524, 553.5], onde: "O verde dos fogos de artifício." },
  { s: "Cu", sal: "cloreto de cobre(II)", cor: "#17b890", nome: "verde azulado", linhas: [435, 510.6, 515.3, 521.8], onde: "É o azul difícil dos fogos: o composto se desfaz se a chama esquenta demais." },
  { s: "B", sal: "ácido bórico", cor: "#4fd44f", nome: "verde vivo", linhas: [518, 548, 580], onde: "Serve para reconhecer o ácido bórico no laboratório." },
] as const;
/** Cor aproximada de um comprimento de onda visível. */
export function onda(n: number) { let r = 0, g = 0, b = 0; if (n < 440) { r = (440 - n) / 60; b = 1; } else if (n < 490) { g = (n - 440) / 50; b = 1; } else if (n < 510) { g = 1; b = (510 - n) / 20; } else if (n < 580) { r = (n - 510) / 70; g = 1; } else if (n < 645) { r = 1; g = (645 - n) / 65; } else r = 1; const k = n < 420 ? 0.3 + (0.7 * (n - 380)) / 40 : n > 700 ? 0.3 + (0.7 * (780 - n)) / 80 : 1, c = (x: number) => Math.round(255 * (x * Math.max(0, k)) ** 0.8); return `rgb(${c(r)},${c(g)},${c(b)})`; }
export const INDICADORES = [
  { id: "feno", nome: "Fenolftaleína", de: 8.2, ate: 10, a: "#ffffff", b: "#e8409a", texto: "incolor até 8,2; rosa acima" },
  { id: "bromo", nome: "Azul de bromotimol", de: 6, ate: 7.6, a: "#f2c230", b: "#2a6fd0", texto: "amarelo até 6,0; azul acima de 7,6" },
  { id: "metila", nome: "Alaranjado de metila", de: 3.1, ate: 4.4, a: "#e23b3b", b: "#f5b82e", texto: "vermelho até 3,1; amarelo acima de 4,4" },
  { id: "vermelho", nome: "Vermelho de metila", de: 4.4, ate: 6.2, a: "#d92f5a", b: "#f3cc3c", texto: "vermelho até 4,4; amarelo acima de 6,2" },
] as const;
export type Indicador = (typeof INDICADORES)[number];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function corIndicador(i: Indicador, ph: number) { const t = Math.max(0, Math.min(1, (ph - i.de) / (i.ate - i.de))), a = hex(i.a), b = hex(i.b), inc = i.id === "feno"; return { cor: `rgb(${a.map((x, k) => Math.round(inc ? b[k] : x + (b[k] - x) * t)).join(",")})`, op: inc ? 0.04 + t * 0.7 : 0.72 }; }
export const ISOTOPOS = [["Carbono-14", 5700, "anos", "N"], ["Iodo-131", 8.02, "dias", "Xe"], ["Tecnécio-99m", 6.01, "horas", "Tc-99"], ["Césio-137", 30.1, "anos", "Ba"], ["Cobalto-60", 5.27, "anos", "Ni"], ["Radônio-222", 3.82, "dias", "Po"], ["Potássio-40", 1.25e9, "anos", "Ar e Ca"], ["Urânio-238", 4.47e9, "anos", "Th"]] as const;
