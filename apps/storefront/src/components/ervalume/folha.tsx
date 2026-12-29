"use client"
import { useEffect, useRef, type CSSProperties } from "react"

/** x, y e largura em % da seção; giro em graus; perto = quanto acompanha o mouse; foco = desfocada, perto da câmera. */
export type FolhaViva = { x: number; y: number; l: number; g: number; perto?: number; foco?: boolean; so?: "pc" | "cel" }

/**
 * Folhas reais (recortadas da foto) em camadas: balançam presas pela base e, no computador, as mais
 * próximas se movem mais que as distantes. Só se movem enquanto aparecem na tela e, com movimento
 * reduzido, ficam paradas no lugar.
 */
export function Folhagem({ folhas, className = "" }: { folhas: FolhaViva[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const olho = new IntersectionObserver(([v]) => el.toggleAttribute("data-viva", v.isIntersecting))
    olho.observe(el)
    return () => olho.disconnect()
  }, [])
  useEffect(() => {
    const el = ref.current, cena = el?.parentElement
    if (!el || !cena || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
    const move = (e: PointerEvent) => {
      const r = cena.getBoundingClientRect()
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
    }
    cena.addEventListener("pointermove", move, { passive: true })
    return () => cena.removeEventListener("pointermove", move)
  }, [])
  return (
    <div ref={ref} className={`ev-folhagem ${className}`} aria-hidden="true">
      {folhas.map((f, i) => (
        <span key={i} data-foco={f.foco} data-so={f.so} style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.l}%`, "--g": `${f.g}deg`, "--p": f.perto ?? 1, "--t": `${7 + (i % 4) * 1.7}s`, "--a": `${-i * 1.9}s` } as CSSProperties}><i /></span>
      ))}
    </div>
  )
}
