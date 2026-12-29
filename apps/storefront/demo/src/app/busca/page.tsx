import type { Metadata } from "next"
import { Catalog } from "@/components/demo/catalog"
import { Tipos, tiposDaLoja } from "@/components/ervalume/tipos"
import { Nothing, toEntries } from "@/lib/demo/entries"
import { listProducts } from "@/lib/medusa/catalog"

export const metadata: Metadata = { title: "Todos os produtos" }

export default async function SearchPage() {
  const [{ products }, tipos] = await Promise.all([listProducts({ limit: 200 }), tiposDaLoja()])
  return (
    <Catalog
      basePath="/busca" title="Todos os produtos" entries={toEntries(products)}
      intro={<Tipos tipos={tipos} />}
      empty={<Nothing><p className="mb-2 text-lg">Nenhum produto encontrado.</p><p className="text-muted">Confira a ortografia ou use uma palavra mais geral.</p></Nothing>}
    />
  )
}
