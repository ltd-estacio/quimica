import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TELAS } from "@/lib/telas";
import { Preferencias } from "@/components/preferencias";
import { Ajustes, Caderno, Progresso, Relatorio, Visao } from "@/components/telas/comeco";
import { Comparar, Periodica, Tendencias } from "@/components/telas/tabela";
import { Balancear, Calor, Conversor, Estequiometria, Gases, MassaMolar, PH, Pilhas, Solucoes } from "@/components/telas/calcular";
import { CaixaDeGas, Cinetica, Decaimento, Equilibrio, Moleculas, TesteDeChama, Titulacao } from "@/components/telas/laboratorio";
import { Aulas, Cartoes, Exercicios, Simulado } from "@/components/telas/praticar";
type P = { params: Promise<{ tela?: string[] }> };
const T: Record<string, React.ComponentType> = { "": Visao, progresso: Progresso, caderno: Caderno, tabela: Periodica, comparar: Comparar, tendencias: Tendencias, balancear: Balancear, "massa-molar": MassaMolar, estequiometria: Estequiometria, solucoes: Solucoes, ph: PH, gases: Gases, eletroquimica: Pilhas, calor: Calor, conversor: Conversor, titulacao: Titulacao, "caixa-de-gas": CaixaDeGas, equilibrio: Equilibrio, cinetica: Cinetica, decaimento: Decaimento, chama: TesteDeChama, moleculas: Moleculas, aulas: Aulas, exercicios: Exercicios, cartoes: Cartoes, simulado: Simulado, relatorio: Relatorio };
export async function generateMetadata({ params }: P): Promise<Metadata> { const k = (await params).tela?.join("/"); return { title: TELAS.find((t) => t.href === `/painel${k ? `/${k}` : ""}`)?.nome }; }
export default async function Pagina({ params }: P) {
  const k = (await params).tela?.join("/") ?? "", c = await cookies(); if (k === "ajustes") return <Ajustes preferencias={<Preferencias tema={c.get("qt_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("qt_menu")?.value === "fixo"} />} />;
  if (!Object.hasOwn(T, k)) notFound(); const X = T[k]; return <Suspense><X /></Suspense>;
}
