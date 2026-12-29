export type NewsState = { ok?: boolean; error?: string; email?: string }

/** Demonstração: confere o formato e responde, sem enviar nem guardar o e-mail. */
export async function assinarNewsletter(_: NewsState, form: FormData): Promise<NewsState> {
  const email = String(form.get("email") ?? "").trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { ok: true } : { error: "Confira o e-mail: falta uma parte dele.", email }
}
