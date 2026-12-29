import Link from "next/link"
import type { ReactNode } from "react"
import { RichText } from "@/components/rich-text"
import { rich, text, type Appearance } from "@/lib/appearance"
import { listCategories } from "@/lib/medusa/catalog"
import { Folhagem } from "./folha"
import { Newsletter } from "./newsletter"

/** Rodapé verde: newsletter, categorias, páginas, atendimento, redes e pagamento. Contato e redes só aparecem se o painel tiver. */
export async function Rodape({ appearance, storeName, logo }: { appearance: Appearance; storeName: string; logo: ReactNode }) {
  const cats = (await listCategories().catch(() => [])).filter((c) => !c.parent_category_id).slice(0, 6)
  const email = text(appearance, "contact_email"), horario = text(appearance, "contact_hours"), empresa = text(appearance, "company_info")
  const zap = text(appearance, "contact_whatsapp").replace(/\D/g, "").replace(/^55(?=\d{10})/, "")
  const redes = [["Instagram", "instagram"], ["Facebook", "facebook"], ["TikTok", "tiktok"]].map(([nome, k]) => ({ nome, url: text(appearance, k) })).filter((r) => /^https:\/\//.test(r.url))
  return (
    <footer className="ev-rodape mt-auto">
      <Folhagem folhas={[{ x: 84, y: -14, l: 26, g: -40, perto: 1.4 }, { x: 95, y: 6, l: 20, g: -78, perto: 1 }, { x: -10, y: 66, l: 30, g: 205, perto: 2, foco: true, so: "pc" }]} />
      <div className="sf-container ev-rodape-topo">
        <div>
          <p className="bt-logo"><span className="sr-only">{storeName}</span>{logo}</p>
          <RichText doc={rich(appearance, "footer_about")} className="ev-rodape-sobre" />
        </div>
        <Newsletter />
      </div>
      <div className="sf-container ev-rodape-colunas">
        <nav aria-label="Categorias no rodapé">
          <h2>Produtos</h2>
          <ul>{cats.map((c) => <li key={c.id}><Link href={`/categoria/${c.handle}`}>{c.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Institucional">
          <h2>A loja</h2>
          <ul>{appearance.pages.map((p) => <li key={p.handle}><Link href={`/${p.handle}`}>{p.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Atendimento</h2>
          <ul>
            {horario && <li><span>{horario}</span></li>}
            {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
            {zap.length >= 10 && <li><a href={`https://wa.me/55${zap}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
            <li><Link href="/pedido">Acompanhar pedido</Link></li>
            {redes.map((r) => <li key={r.nome}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.nome}</a></li>)}
          </ul>
        </div>
        <div>
          <h2>Pagamento e segurança</h2>
          <ul>
            <li><span>Pagamento de teste: nenhuma cobrança real é feita.</span></li>
            <li><span>Arrependimento em até 7 dias depois de receber.</span></li>
          </ul>
        </div>
      </div>
      <p className="sf-container ev-rodape-fim">© {new Date().getFullYear()} {storeName}{empresa ? `, ${empresa}` : ""}</p>
    </footer>
  )
}
