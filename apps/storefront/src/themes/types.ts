import type { ComponentType } from "react"

/**
 * Tema = design da AGÊNCIA (layout, tipografia, CSS). A estrutura e os dados são os mesmos
 * para todos os temas; o dono da loja só muda cores principais, banners e textos pelo painel.
 */
export type HomeSection = "hero" | "intro" | "categories" | "new" | "middle" | "collections" | "explore" | "circles" | "offer" | "gift"
  // Seções da Ervalume
  | "capa" | "seletor" | "editorial" | "rotina" | "prova"

export type ThemeDefinition = {
  key: string
  /** Classes das fontes (next/font, servidas pela própria loja — sem chamada ao Google no navegador). */
  fontClass: string
  /** "app" = casca de aplicativo (barra inferior no celular, topo flutuante). Padrão: site. */
  shell?: "site" | "app"
  /**
   * Casca "app" com barra inferior de rótulos, sacola em gaveta, transição da foto entre
   * lista e produto, segunda foto e bolinhas de banho no cartão. Os textos dizem "sacola".
   */
  boutique?: boolean
  /** Logotipo da marca. Sem ele, o nome da loja aparece em texto. */
  Logo?: ComponentType<{ className?: string }>
  /** Símbolo da marca: telas vazias, contador e confirmação da sacola. */
  Mark?: ComponentType<{ className?: string; facetas?: boolean }>
  /** "drop" ou "broto" = símbolo da marca na aba e na tela inicial, e loja instalável como app. Sem isso, a inicial do nome. */
  appIcon?: "drop" | "broto"
  /** Coração nos produtos (página /favoritos). */
  favorites?: boolean
  /** Ordenação da lista em botões, em vez da caixa do navegador */
  sortButtons?: boolean
  header: "left" | "center"
  hero: "full-bleed" | "split" | "showcase" | "stage"
  /** Proporção das fotos de produto. */
  productImage: "square" | "portrait"
  /** Colunas da grade de produtos (celular / tablet / computador). */
  grid: { base: 1 | 2; md: 2 | 3; lg: 3 | 4 | 5 }
  /** Ordem das seções da página inicial. */
  home: HomeSection[]
  /** Quantos produtos na vitrine "novidades". */
  newCount: number
  /** Rótulo do botão de busca na inicial. Padrão: texto de joias (lojas antigas). */
  buscaRotulo?: string
  /** Produtos (handle) da seção "rotina", na ordem de uso. */
  rotina?: string[]
  /** O site inteiro numa cena só: fundo fixo com sombra de copa e as seções dentro de um painel de vidro. */
  cena?: boolean
  /** Cartão com botão escrito (ex.: "Adicionar") no lugar do "+" sobre a foto. */
  cartaoBotao?: string
  /** Etiquetas do produto (cadastradas no painel) que viram selo na foto do cartão. */
  selos?: string[]
  /** Rodapé escuro com newsletter, pagamento e redes. */
  rodapeCompleto?: boolean
}
