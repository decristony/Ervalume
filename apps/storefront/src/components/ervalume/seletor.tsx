"use client"
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"

// O tipo escolhido mora no endereço. No servidor não há tipo: a página já sai com todos os produtos, mesmo sem JavaScript.
const MUDOU = "ev-tipo"
const ouve = (f: () => void) => { window.addEventListener(MUDOU, f); window.addEventListener("popstate", f); return () => { window.removeEventListener(MUDOU, f); window.removeEventListener("popstate", f) } }
const noEndereco = () => new URLSearchParams(window.location.search).get("tipo")
const escolhe = (t: string | null) => { window.history.replaceState(null, "", t ? `?tipo=${t}` : window.location.pathname); window.dispatchEvent(new Event(MUDOU)) }

type Item = { id: string; tipos: string[]; cartao: ReactNode }

/**
 * Produtos da inicial com o seletor junto: escolher um tipo troca os cartões ali mesmo, sem sair da página.
 * Vale também para os links de categoria do topo. O tipo fica no endereço (?tipo=), então voltar de um produto mantém a escolha.
 */
export function Seletor({ nomes, itens, titulo, faixas, dica }: { nomes: Record<string, string>; itens: Item[]; titulo: ReactNode; faixas: Record<string, ReactNode>; dica: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const pedido = useSyncExternalStore(ouve, noEndereco, () => null)
  const ativo = pedido && nomes[pedido] ? pedido : null

  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.("a[href*='/categoria/']")
      const tipo = a?.getAttribute("href")?.match(/\/categoria\/([^/?#]+)\/?$/)?.[1]
      if (!a || !tipo || !nomes[tipo] || a.closest("footer")) return
      e.preventDefault()
      const dentro = ref.current?.contains(a)
      escolhe(dentro && noEndereco() === tipo ? null : tipo)
      if (!dentro) ref.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
    }
    document.addEventListener("click", clique, true)
    return () => document.removeEventListener("click", clique, true)
  }, [nomes])

  const n = itens.filter((i) => !ativo || i.tipos.includes(ativo)).length
  return (
    <section ref={ref} className="ev-seletor" aria-labelledby="ev-seletor">
      {titulo}
      {faixas[ativo ?? ""]}
      <div className="ev-conta">
        <p aria-live="polite">{n} {n === 1 ? "produto" : "produtos"}{ativo ? ` em ${nomes[ativo]}` : ""}</p>
        {ativo && <button type="button" onClick={() => escolhe(null)}>Ver todos</button>}
      </div>
      <ul className="ev-grade">
        {itens.map((i, k) => <li key={i.id} hidden={!!ativo && !i.tipos.includes(ativo)} style={{ "--i": k } as CSSProperties}>{i.cartao}</li>)}
        <li className="ev-dica" data-c2={n % 2} data-c3={n % 3} data-c4={n % 4}>{dica}</li>
      </ul>
    </section>
  )
}
