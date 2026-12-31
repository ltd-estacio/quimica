import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/c/site";
import Abertura from "@/components/abertura";
import "./globals.css";
const d = "Aulas curtas, experimentos, tabela periódica e calculadoras que mostram o caminho da conta. Gratuito e sem cadastro. Projeto do LTD Estácio.";
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: "Química para Todos: aulas, experimentos e calculadoras", template: "%s | Química para Todos" }, description: d, applicationName: SITE.nome, openGraph: { type: "website", locale: "pt_BR", siteName: SITE.nome, description: d }, twitter: { card: "summary_large_image" } };
export const viewport: Viewport = { themeColor: "#7b4a98" };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR" suppressHydrationWarning><body><Abertura />{children}</body></html>; }
