import type { Metadata, Viewport } from "next"
import type { CSSProperties, ReactNode } from "react"
import { Bottom, Top } from "@/components/demo/shell"
import { Abertura } from "@/components/ervalume/abertura"
import { Rodape } from "@/components/ervalume/rodape"
import { Announcement } from "@/components/layout/announcement"
import { navItems } from "@/components/layout/header"
import { getAppearance, text } from "@/lib/appearance"
import { BASE_URL } from "@/lib/config"
import { getTheme } from "@/themes"
import "./globals.css"

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Ervalume", template: "%s | Ervalume" },
  openGraph: { siteName: "Ervalume", locale: "pt_BR", type: "website" },
  manifest: `${base}/manifest.webmanifest`,
  icons: { icon: `${base}/icones/aba.png`, apple: `${base}/icones/180.png` },
  appleWebApp: { title: "Ervalume", statusBarStyle: "default" },
  // Marca fictícia: fora do Google
  robots: { index: false, follow: false },
}

export async function generateViewport(): Promise<Viewport> {
  const { colors } = await getAppearance()
  return { themeColor: colors.header_bg ?? colors.primary }
}

const vars = (prefix: string, colors: Record<string, string>) => Object.fromEntries(Object.entries(colors).map(([k, v]) => [prefix + k, v]))

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [a, items] = await Promise.all([getAppearance(), navItems()])
  const theme = getTheme(a.theme)
  const Logo = theme.Logo!
  const Mark = theme.Mark!
  return (
    <html lang="pt-BR" suppressHydrationWarning data-theme={theme.key} className={theme.fontClass} style={{ ...vars("--sf-", a.colors), ...vars("--sf-on-", a.on_colors) } as CSSProperties}>
      <body>
        <Abertura />
        <div className="ev-ceu" aria-hidden="true"><i /><i /></div>
        <div className="ev-copa" aria-hidden="true"><i /></div>
        <a href="#conteudo" className="sf-skip">Ir para o conteúdo</a>
        <Announcement text={text(a, "announcement")} />
        <Top storeName={a.store_name} logo={<Logo />} items={items} />
        <main id="conteudo" className="flex-1">{children}</main>
        <Rodape appearance={a} storeName={a.store_name} logo={<Logo />} />
        <Bottom mark={<Mark className="bt-mark" facetas />} />
      </body>
    </html>
  )
}
