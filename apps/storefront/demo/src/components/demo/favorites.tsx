"use client"
import { useSyncExternalStore, type ReactNode } from "react"
import { FAVORITES_COOKIE, parseFavorites } from "@/lib/favorites"
import { GRID } from "./catalog"

const readFavorites = () => parseFavorites(document.cookie.split("; ").find((c) => c.startsWith(`${FAVORITES_COOKIE}=`))?.slice(FAVORITES_COOKIE.length + 1))
const subscribe = (cb: () => void) => { window.addEventListener("sf:favorites", cb); return () => window.removeEventListener("sf:favorites", cb) }

/** Favoritos na ordem em que foram guardados. `null` = o navegador ainda não leu a lista. */
export function Favorites({ cards, empty }: { cards: Record<string, ReactNode>; empty: ReactNode }) {
  const saved = useSyncExternalStore<string | null>(subscribe, () => readFavorites().join("."), () => null)
  if (saved === null) return <div className="min-h-[50vh]" />
  const list = saved.split(".").filter((h) => cards[h])
  return list.length ? <ul className={GRID}>{list.map((h) => <li key={h}>{cards[h]}</li>)}</ul> : empty
}
