import type { Align, NewsletterBlock } from "./types"

export type EmailFont = "geist" | "system" | "inter" | "arial" | "georgia"

export interface EmailTheme {
  pageBackground: string
  cardBackground: string
  cardRadius: number
  accentColor: string
  linkColor: string
  headingColor: string
  textColor: string
  mutedColor: string
  font: EmailFont
  paddingX: number
  showAccentBar: boolean
  align: Align
  cardShadow: CardShadow
  cardBorder: CardBorder
  cardBorderColor: string
}

export type CardShadow = "none" | "soft" | "medium" | "large"
export type CardBorder = "none" | "thin" | "thick"

export const CARD_SHADOWS: Record<CardShadow, string> = {
  none: "none",
  soft: "0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.06)",
  medium: "0 2px 4px rgba(0, 0, 0, 0.06), 0 16px 40px rgba(0, 0, 0, 0.1)",
  large: "0 4px 8px rgba(0, 0, 0, 0.08), 0 28px 64px rgba(0, 0, 0, 0.16)",
}

export const CARD_BORDER_WIDTHS: Record<CardBorder, number> = { none: 0, thin: 1, thick: 2 }

const SYSTEM_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Helvetica, Arial, sans-serif"

export const FONT_STACKS: Record<EmailFont, string> = {
  geist: `Geist, ${SYSTEM_SANS}`,
  system: SYSTEM_SANS,
  inter: `Inter, ${SYSTEM_SANS}`,
  arial: "Arial, Helvetica, sans-serif",
  georgia: "Georgia, 'Times New Roman', Times, serif",
}

export const CANVAS_FONT_STACKS: Record<EmailFont, string> = {
  ...FONT_STACKS,
  geist: `var(--font-geist-sans), ${FONT_STACKS.geist}`,
  inter: `var(--font-inter), ${FONT_STACKS.inter}`,
}

export const MONO_STACK = "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
export const CANVAS_MONO_STACK = `var(--font-geist-mono), ${MONO_STACK}`

export const WEB_FONT_FAMILIES: Partial<Record<EmailFont, string>> = {
  geist: "Geist:wght@400;500;600;700",
  inter: "Inter:wght@400;500;600;700",
}

export const FONT_OPTIONS: { id: EmailFont; label: string }[] = [
  { id: "geist", label: "Geist" },
  { id: "system", label: "System" },
  { id: "inter", label: "Inter" },
  { id: "arial", label: "Arial" },
  { id: "georgia", label: "Georgia" },
]

export const ASIDE = {
  ink: "#090b0c",
  text: "#404040",
  muted: "#737373",
  subtle: "#a1a1a1",
  border: "#e5e5e5",
  surface: "#f5f5f5",
  link: "#0084cc",
} as const

export const TEXT_LINK_COLOR = ASIDE.link

export const DEFAULT_THEME: EmailTheme = {
  pageBackground: ASIDE.surface,
  cardBackground: "#ffffff",
  cardRadius: 4,
  accentColor: ASIDE.ink,
  linkColor: ASIDE.link,
  headingColor: ASIDE.ink,
  textColor: ASIDE.text,
  mutedColor: ASIDE.muted,
  font: "geist",
  paddingX: 40,
  showAccentBar: false,
  align: "left",
  cardShadow: "soft",
  cardBorder: "none",
  cardBorderColor: ASIDE.border,
}

const LEGACY_ORANGES = new Set(["#f6821f", "#f97316", "#ea580c"])

function isLegacyOrange(value: unknown): boolean {
  return typeof value === "string" && LEGACY_ORANGES.has(value.toLowerCase())
}

const LEGACY_BLOCK_COLOR_KEYS: Record<string, { key: string; to: "ink" | "link" | "muted" }[]> = {
  button: [{ key: "color", to: "ink" }],
  card: [{ key: "buttonColor", to: "ink" }],
  list: [{ key: "markerColor", to: "muted" }],
  logo: [{ key: "ruleColor", to: "ink" }],
  banner: [{ key: "markColor", to: "ink" }],
}

export function migrateLegacyColors(doc: EditorDocument): EditorDocument {
  const theme = { ...doc.theme }
  if (isLegacyOrange(theme.accentColor)) theme.accentColor = ASIDE.ink
  if (isLegacyOrange(theme.linkColor)) theme.linkColor = ASIDE.link
  const swap = { ink: ASIDE.ink, link: ASIDE.link, muted: ASIDE.muted }
  const blocks = doc.blocks.map((block) => {
    const keys = LEGACY_BLOCK_COLOR_KEYS[block.type]
    if (!keys) return block
    const data = block.data as unknown as Record<string, unknown>
    const changed = keys.filter(({ key }) => isLegacyOrange(data[key]))
    if (changed.length === 0) return block
    const next = { ...data }
    for (const { key, to } of changed) next[key] = swap[to]
    return { ...block, data: next as unknown as NewsletterBlock["data"] }
  })
  return { ...doc, theme, blocks }
}

export function normalizeTheme(input?: Partial<EmailTheme> | null): EmailTheme {
  if (!input) return { ...DEFAULT_THEME }
  return { ...DEFAULT_THEME, ...input }
}

export interface EditorDocument {
  version: 2
  theme: EmailTheme
  blocks: NewsletterBlock[]
}

export function parseEditorDocument(raw: string): EditorDocument | null {
  try {
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) {
      return migrateLegacyColors({ version: 2, theme: { ...DEFAULT_THEME }, blocks: parsed as NewsletterBlock[] })
    }
    if (parsed && typeof parsed === "object" && Array.isArray((parsed as { blocks?: unknown }).blocks)) {
      const doc = parsed as { theme?: Partial<EmailTheme>; blocks: NewsletterBlock[] }
      return migrateLegacyColors({ version: 2, theme: normalizeTheme(doc.theme), blocks: doc.blocks })
    }
  } catch {
    return null
  }
  return null
}
