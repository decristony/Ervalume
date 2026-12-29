import { corinthia, newsreader, outfit } from "../fonts"
import type { ThemeDefinition } from "../types"
import { LogoErvalume, Broto } from "./logo"

/** Ervalume: cuidados para a pele. Casca de app com barra de rótulos, sacola em gaveta e o broto como sinal da marca. */
export const ervalume: ThemeDefinition = {
  key: "ervalume",
  fontClass: `${outfit.variable} ${newsreader.variable} ${corinthia.variable}`,
  shell: "app",
  boutique: true,
  Logo: LogoErvalume,
  Mark: Broto,
  appIcon: "broto",
  favorites: true,
  header: "left",
  hero: "split",
  productImage: "portrait",
  grid: { base: 2, md: 3, lg: 4 },
  home: ["capa", "seletor", "editorial", "rotina", "prova"],
  cena: true,
  newCount: 24,
  rotina: ["gel-limpeza", "serum-leve", "creme-hidratante-leve"],
  buscaRotulo: "Buscar creme, sérum ou óleo",
  cartaoBotao: "Adicionar",
  selos: ["Novidade", "Mais vendido"],
  sortButtons: true,
  rodapeCompleto: true,
}
