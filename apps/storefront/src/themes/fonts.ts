import { Albert_Sans, Archivo, Bricolage_Grotesque, Cabin, Corinthia, Figtree, Newsreader, Outfit } from "next/font/google"

// Baixadas no build e servidas pela loja (sem requisição ao Google no navegador do cliente — LGPD).
// Sem preload: ele vale para o arquivo todo, e cada loja baixaria as fontes de todos os temas. Assim o navegador
// só baixa a do tema em uso, com a fonte reserva de mesmas medidas até ela chegar.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", preload: false })
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", preload: false })
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap", preload: false })
export const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert", display: "swap", preload: false })
export const cabin = Cabin({ subsets: ["latin"], variable: "--font-cabin", display: "swap", preload: false })
export const newsreader = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-newsreader", display: "swap", preload: false })
export const corinthia = Corinthia({ subsets: ["latin"], weight: "700", variable: "--font-mao", display: "swap", preload: false })
export const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", preload: false })
