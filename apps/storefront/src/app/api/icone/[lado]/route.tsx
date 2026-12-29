import { ImageResponse } from "next/og"
import { getAppearance } from "@/lib/appearance"
import { BrotoIcon, DropIcon } from "@/lib/app-icon"
import { getTheme } from "@/themes"

/** Ícone para a tela inicial do celular (manifesto). */
export async function GET(_: Request, { params }: { params: Promise<{ lado: string }> }) {
  const side = Number((await params).lado)
  const a = await getAppearance()
  if (![180, 192, 512].includes(side) || !getTheme(a.theme).appIcon) return new Response(null, { status: 404 })
  if (getTheme(a.theme).appIcon === "broto") return new ImageResponse(<BrotoIcon side={side} background={a.colors.petal ?? "#e3e8d9"} />, { width: side, height: side, headers: { "cache-control": "public, max-age=86400" } })
  return new ImageResponse(<DropIcon side={side} color={a.colors.accent ?? "#e85275"} background={a.colors.petal ?? "#f8d0d7"} />, { width: side, height: side, headers: { "cache-control": "public, max-age=86400" } })
}
