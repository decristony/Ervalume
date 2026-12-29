"use server"

import { storeFetch } from "./client"

export type NewsState = { ok?: boolean; error?: string; email?: string }

/** Grava o e-mail no grupo "Newsletter" do painel. A resposta é igual para e-mail novo e repetido. */
export async function assinarNewsletter(_: NewsState, form: FormData): Promise<NewsState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200)
  // Campo escondido: só robô preenche
  if (form.get("site")) return { ok: true }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Confira o e-mail: falta uma parte dele.", email }
  try {
    await storeFetch("/store/newsletter", { method: "POST", body: { email } })
    return { ok: true }
  } catch {
    return { error: "Não foi possível cadastrar agora. Tente de novo em instantes.", email }
  }
}
