import { aurora } from "./aurora/config"
import { ervalume } from "./ervalume/config"
import { geada } from "./geada/config"
import { terra } from "./terra/config"
import type { ThemeDefinition } from "./types"

/** Temas disponíveis. Novo tema de cliente: criar a pasta e registrar aqui. */
const THEMES: Record<string, ThemeDefinition> = { aurora, ervalume, geada, terra }

export function getTheme(key: string): ThemeDefinition {
  return THEMES[key] ?? aurora
}
export type { ThemeDefinition }
