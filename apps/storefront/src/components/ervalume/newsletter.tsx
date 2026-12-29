"use client"
import Link from "next/link"
import { useActionState } from "react"
import { assinarNewsletter } from "@/lib/medusa/newsletter"

export function Newsletter() {
  const [s, acao, indo] = useActionState(assinarNewsletter, {})
  return (
    <div className="ev-news">
      <h2 id="ev-news" className="sf-display">Novidades por e-mail</h2>
      {s.ok ? <p role="status" className="ev-news-ok">Cadastro feito. O e-mail foi salvo na lista da loja.</p> : (
        <form action={acao} aria-labelledby="ev-news">
          <label htmlFor="ev-news-email">Seu e-mail</label>
          <div>
            <input id="ev-news-email" name="email" type="email" required autoComplete="email" defaultValue={s.email} aria-invalid={!!s.error} aria-describedby={s.error ? "ev-news-erro" : "ev-news-nota"} />
            <button type="submit" disabled={indo}>{indo ? "Enviando" : "Cadastrar"}</button>
          </div>
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="ev-isca" />
          {s.error ? <p id="ev-news-erro" role="alert">{s.error}</p>
            : <p id="ev-news-nota">Ao cadastrar, você aceita receber e-mails da loja, conforme a <Link href="/politica-de-privacidade">política de privacidade</Link>.</p>}
        </form>
      )}
    </div>
  )
}
