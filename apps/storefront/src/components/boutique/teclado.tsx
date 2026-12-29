"use client"
import { useEffect } from "react"

const deTexto = (e: Element | null) => !!e?.matches("input:not([type=checkbox], [type=radio], [type=range], [type=button], [type=submit]), textarea") && !e.closest(".sf-buybar")

/**
 * Marca <html data-teclado> enquanto o teclado do celular está aberto, para a barra de baixo sair da frente do campo e do botão.
 * Entra no toque do campo e sai quando o teclado fecha, mesmo que o campo continue escolhido (botão voltar do Android).
 */
export function Teclado() {
  useEffect(() => {
    const raiz = document.documentElement, tela = window.visualViewport
    let cheia = tela?.height ?? 0, abriu = false, espera: ReturnType<typeof setTimeout> | undefined
    const marca = (v: boolean) => { clearTimeout(espera); if (v) raiz.dataset.teclado = ""; else delete raiz.dataset.teclado }
    const entra = (e: FocusEvent) => { if (deTexto(e.target as Element)) { abriu = false; marca(true) } }
    // Espera um pouco: quem toca em "Cadastrar" não pode ter a barra voltando por baixo do dedo
    const sai = () => { clearTimeout(espera); espera = setTimeout(() => { if (!deTexto(document.activeElement)) marca(false) }, 350) }
    const mede = () => {
      if (!tela || tela.scale > 1.05) return
      cheia = Math.max(cheia, tela.height)
      const aberto = tela.height < cheia - 140
      if (aberto && deTexto(document.activeElement)) { abriu = true; marca(true) } else if (!aberto && abriu) { abriu = false; marca(false) }
    }
    const gira = () => { cheia = 0; abriu = false }
    document.addEventListener("focusin", entra)
    document.addEventListener("focusout", sai)
    tela?.addEventListener("resize", mede)
    screen.orientation?.addEventListener("change", gira)
    return () => {
      marca(false)
      document.removeEventListener("focusin", entra)
      document.removeEventListener("focusout", sai)
      tela?.removeEventListener("resize", mede)
      screen.orientation?.removeEventListener("change", gira)
    }
  }, [])
  return null
}
