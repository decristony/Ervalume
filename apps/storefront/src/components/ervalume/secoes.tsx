import Image from "next/image"
import Link from "next/link"
import { ProductCard } from "@/components/product/product-card"
import { RichText } from "@/components/rich-text"
import type { Banner } from "@/lib/appearance"
import { inStock, priceOf, type Product } from "@/lib/medusa/catalog"
import { richToPlain, type RichNode } from "@/lib/rich-text/types"
import type { ThemeDefinition } from "@/themes"
import { Folhagem, type FolhaViva } from "./folha"
import { Rotina, type Passo } from "./rotina"
import { Seletor } from "./seletor"
import { Tipos, tiposDaLoja } from "./tipos"

const linhas = (doc: RichNode | null) => richToPlain(doc).split("\n").map((l) => l.trim()).filter(Boolean)

/** Ícones dos benefícios da capa, na ordem em que o texto vem do painel: folha, pata e broto. */
const TRACOS = [
  "M5 19C4 10 10 4 20 4C20 14 14 20 5 19ZM5 19L13 11",
  "M12 12.5C9 12.5 6.5 15 6.5 17.3C6.5 19 7.8 19.8 9.2 19.5C11 19.1 13 19.1 14.8 19.5C16.2 19.8 17.5 19 17.5 17.3C17.5 15 15 12.5 12 12.5ZM5.5 9.2V11M9.3 5.2V7.6M14.7 5.2V7.6M18.5 9.2V11",
  "M12 20V11M12 13C12 9 9 6.5 4.5 6.5C4.5 10.5 7.5 13 12 13ZM12 11C12 7 15 4 19.5 4C19.5 8.5 16.5 11 12 11Z",
]

const Seta = () => <svg className="ev-seta" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" /><path d="M8.5 14h11M15 9.5l4.5 4.5-4.5 4.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>

/** As três últimas palavras do título saem manuscritas. Título curto fica inteiro na serifada. */
function TituloAMao({ texto }: { texto: string }) {
  const p = texto.trim().split(/\s+/)
  if (p.length < 5) return texto
  return <>{p.slice(0, -3).join(" ")} <span className="ev-mao">{p.slice(-3).join(" ")}</span></>
}

const NA_CAPA: FolhaViva[] = [
  { x: 84, y: -9, l: 26, g: -28, perto: 1.2, so: "pc" },
  { x: 93, y: 8, l: 20, g: -62, perto: 1, so: "pc" },
  { x: -9, y: 76, l: 34, g: 200, perto: 2.6, foco: true, so: "pc" },
  { x: 43, y: -20, l: 22, g: -96, perto: 2, foco: true, so: "pc" },
  { x: 66, y: 5, l: 58, g: -34, perto: 1, so: "cel" },
  { x: -34, y: 57, l: 80, g: 192, perto: 1, foco: true, so: "cel" },
]

/** Capa: a cena inteira é foto; o texto fica na parede livre e o convite num painel de gel. */
export function Capa({ banner, titulo, beneficios }: { banner?: Banner; titulo: string; beneficios: RichNode | null }) {
  if (!banner) return <section className="sf-container py-14 md:py-24"><h1 className="sf-display ev-capa-titulo">{titulo}</h1></section>
  const itens = linhas(beneficios).slice(0, 3)
  return (
    <section className="ev-capa">
      <div className="ev-capa-foto">
        <Image src={banner.image.url} alt={banner.alt} fill priority sizes="100vw" className={`object-cover ${banner.mobile_image ? "max-md:hidden" : ""}`} />
        {banner.mobile_image && <Image src={banner.mobile_image.url} alt={banner.alt} fill priority sizes="100vw" className="object-cover md:hidden" />}
        <span className="ev-luz" aria-hidden="true" />
      </div>
      <Folhagem folhas={NA_CAPA} />
      <div className="sf-container ev-capa-texto">
        <h1 className="sf-display ev-capa-titulo"><TituloAMao texto={banner.title || titulo} /></h1>
        <div className="ev-capa-convite">
          {banner.subtitle && <p>{banner.subtitle}</p>}
          {banner.link && banner.button_label && <Link href={banner.link} className="ev-vivo"><span className="ev-vivo-folhas" aria-hidden="true"><i /><i /><i /></span><span className="ev-vivo-vidro" aria-hidden="true"><b /></span><span>{banner.button_label}</span><span className="ev-vivo-seta" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg></span></Link>}
        </div>
      </div>
      {!!itens.length && (
        <ul className="ev-beneficios ev-gel">
          {itens.map((b, i) => (
            <li key={b}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={TRACOS[i]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {b}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** Produtos com o seletor de tipos no mesmo bloco. */
export async function Produtos({ products, theme }: { products: Product[]; theme: ThemeDefinition }) {
  if (!products.length) return <p className="text-muted py-12">Os produtos aparecem aqui assim que forem publicados no painel.</p>
  const tipos = await tiposDaLoja()
  return (
      <Seletor
        nomes={Object.fromEntries(tipos.map((t) => [t.handle, t.nome]))}
        titulo={
          <div className="ev-cabeca">
            <h2 id="ev-seletor" className="sf-display ev-titulo">Escolha pelo tipo</h2>
            <Link href="/busca" className="ev-busca">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 20l-4-4M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              {theme.buscaRotulo ?? "Buscar"}
            </Link>
          </div>
        }
        faixas={Object.fromEntries(["", ...tipos.map((t) => t.handle)].map((h) => [h, <Tipos key="tipos" tipos={tipos} ativo={h} />]))}
        itens={products.map((p) => ({ id: p.id, tipos: (p.categories ?? []).map((c) => c.handle ?? ""), cartao: <ProductCard product={p} theme={theme} /> }))}
        dica={
          <a href="#ev-rotina">
            {theme.Mark && <theme.Mark />}
            <strong>Não sabe por onde começar?</strong>
            <span>Monte a rotina em três passos</span>
          </a>
        }
      />
  )
}

/** Editorial: foto grande de um lado e a apresentação da linha num cartão que avança sobre ela. */
export function Editorial({ banner, doc }: { banner?: Banner; doc: RichNode | null }) {
  if (!banner && !richToPlain(doc)) return null
  return (
    <section className="ev-editorial" data-foto={!!banner}>
      {banner && <div className="ev-editorial-foto"><Image src={banner.image.url} alt={banner.alt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" /></div>}
      <div className="ev-editorial-texto ev-gel">
        <h2 className="sf-display ev-titulo">{banner?.title || "Textura leve, uso simples"}</h2>
        {richToPlain(doc) && <RichText doc={doc!} className="ev-editorial-corpo" />}
        <Link href={banner?.link || "/busca"} className="sf-btn">{banner?.button_label || "Conhecer a linha"}<Seta /></Link>
      </div>
    </section>
  )
}

/** Rotina: três passos com preço real. Quem compra tira o que não quer e vê o total mudar. */
export function MonteRotina({ banner, products }: { banner?: Banner; products: Product[] }) {
  const passos = products.flatMap((p): Passo[] => {
    const v = p.variants?.length === 1 ? p.variants[0] : undefined, preco = priceOf(p)
    return v && preco && inStock(v) ? [{ id: v.id, href: `/produto/${p.handle}`, nome: p.title, tamanho: v.title ?? "", preco: preco.amount, moeda: preco.currency ?? "brl", foto: p.thumbnail ?? null }] : []
  })
  if (!banner || passos.length < 2) return null
  return (
    <section className="ev-rotina" id="rotina" aria-labelledby="ev-rotina">
      <div className="ev-rotina-foto"><Image src={banner.image.url} alt={banner.alt} fill sizes="(min-width: 768px) 100vw, 320vw" className="object-cover" /></div>
      <div className="ev-rotina-dentro">
      <div className="ev-rotina-lado">
        <h2 id="ev-rotina" className="sf-display ev-titulo">{banner.title || "Monte a rotina"}</h2>
        {banner.subtitle && <p className="ev-rotina-sub">{banner.subtitle}</p>}
      </div>
      <div className="ev-rotina-painel ev-gel">
        <Rotina passos={passos} botao={banner.button_label || "Pôr a rotina na sacola"} />
      </div>
      </div>
    </section>
  )
}

/** Prova: só o que a loja garante de verdade (texto de entrega e troca do painel, horário de atendimento). */
export function AntesDeComprar({ care, horario }: { care: RichNode | null; horario: string }) {
  const itens = [...linhas(care), ...(horario ? [`Atendimento de ${horario.charAt(0).toLowerCase()}${horario.slice(1)}.`] : [])].slice(0, 3)
  if (!itens.length) return null
  return (
    <section className="ev-prova" aria-labelledby="ev-prova">
      <h2 id="ev-prova" className="sf-display ev-titulo">Antes de comprar</h2>
      <ul>{itens.map((t) => <li key={t}>{t}</li>)}</ul>
      <Link href="/trocas-e-devolucoes" className="sf-btn sf-btn-ghost">Ver trocas e devoluções</Link>
    </section>
  )
}
