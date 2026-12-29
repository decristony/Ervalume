import Image from "next/image"
import Link from "next/link"
import { getAppearance } from "@/lib/appearance"

export type Tipo = { handle: string; nome: string; foto: string }

/** Categorias com foto, na ordem do painel. */
export async function tiposDaLoja(): Promise<Tipo[]> {
  const a = await getAppearance()
  return (a.banners["home-categories"] ?? []).flatMap((b) => {
    const handle = b.link?.match(/^\/categoria\/([^/?#]+)/)?.[1]
    return handle && b.title ? [{ handle, nome: b.title, foto: b.image.url }] : []
  })
}

/** Seletor de categorias que fica dentro do bloco. São links de verdade: sem JavaScript abrem a página da categoria. */
export function Tipos({ tipos, ativo }: { tipos: Tipo[]; ativo?: string | null }) {
  return (
    <nav className="ev-tipos" aria-label="Tipos de produto">
      <ul>
        {tipos.map((t) => (
          <li key={t.handle}>
            <Link href={`/categoria/${t.handle}`} scroll={false} aria-current={ativo === t.handle ? "true" : undefined}>
              <Image src={t.foto} alt="" fill sizes="(min-width: 768px) 25vw, 45vw" className="object-cover" />
              <strong>{t.nome}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
