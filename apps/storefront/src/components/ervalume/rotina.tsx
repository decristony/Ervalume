"use client"
import Image from "next/image"
import Link from "next/link"
import { useRef, useState, useTransition } from "react"
import { dropIntoBag, openBag } from "@/components/boutique/bag-events"
import { formatMoney } from "@/lib/format"
import { addToCart } from "@/lib/medusa/cart"

export type Passo = { id: string; href: string; nome: string; tamanho: string; preco: number; moeda: string; foto: string | null }

export function Rotina({ passos, botao }: { passos: Passo[]; botao: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [fora, setFora] = useState<string[]>([])
  const [erro, setErro] = useState<string | null>(null)
  const [indo, comeca] = useTransition()
  const dentro = passos.filter((p) => !fora.includes(p.id))
  const total = dentro.reduce((s, p) => s + p.preco, 0)
  const leva = () => comeca(async () => {
    setErro(null)
    // Um de cada vez: a sacola é criada no primeiro item, e os outros entram nela
    const feitos: string[] = []
    for (const p of dentro) {
      const r = await addToCart(p.id, 1)
      if (!r.ok) {
        setFora((f) => [...f, ...feitos]) // o que já entrou não vai de novo na próxima tentativa
        return setErro(`${p.nome}: ${r.error}`)
      }
      feitos.push(p.id)
    }
    await dropIntoBag(ref.current)
    openBag({ added: true, from: ref.current })
  })
  return (
    <>
      <ol className="ev-passos">
        {passos.map((p) => {
          const on = !fora.includes(p.id)
          return (
            <li key={p.id} data-on={on}>
              <span className="ev-passo-foto">{p.foto && <Image src={p.foto} alt="" fill sizes="96px" className="object-cover" />}</span>
              <span className="ev-passo-nome"><Link href={p.href}>{p.nome}</Link><small>{p.tamanho}</small></span>
              <span className="ev-passo-preco">{formatMoney(p.preco, p.moeda)}</span>
              <button type="button" aria-pressed={on} aria-label={`${p.nome} na rotina`} onClick={() => setFora((f) => (on ? [...f, p.id] : f.filter((x) => x !== p.id)))}>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={on ? "M5 12.5l4.5 4.5L19 7.5" : "M12 5v14M5 12h14"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="ev-total" aria-live="polite"><span>Total de {dentro.length} {dentro.length === 1 ? "item" : "itens"}</span><strong>{formatMoney(total, passos[0].moeda)}</strong></p>
      <button ref={ref} type="button" className="sf-btn ev-leva" disabled={indo || !dentro.length} aria-busy={indo} onClick={leva}>{indo ? "Colocando" : botao}</button>
      {erro && <p role="alert" className="bt-error">{erro}</p>}
    </>
  )
}
