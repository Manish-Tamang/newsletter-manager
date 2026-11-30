import type { LetterSpacing, LineSpacing, ParagraphSpacing, TextStyleOverrides, TextWeight } from "./types"

export interface TypeStyle {
  size: number
  line: number
  weight: number
  tracking: string
}

export const TYPE = {
  h1: { size: 28, line: 1.2, weight: 700, tracking: "-0.026em" },
  h2: { size: 21, line: 1.3, weight: 600, tracking: "-0.018em" },
  h3: { size: 17, line: 1.4, weight: 600, tracking: "-0.012em" },
  lead: { size: 17, line: 1.55, weight: 400, tracking: "-0.008em" },
  body: { size: 15, line: 1.65, weight: 400, tracking: "0em" },
  small: { size: 13, line: 1.55, weight: 400, tracking: "0em" },
  caption: { size: 12, line: 1.6, weight: 400, tracking: "0.005em" },
  eyebrow: { size: 12, line: 1.4, weight: 600, tracking: "0.01em" },
  button: { size: 14, line: 1.2, weight: 600, tracking: "-0.005em" },
  buttonSm: { size: 13, line: 1.2, weight: 600, tracking: "0em" },
  callout: { size: 15, line: 1.5, weight: 500, tracking: "0em" },
  code: { size: 20, line: 1.3, weight: 600, tracking: "0.16em" },
  bannerTitle: { size: 24, line: 1.2, weight: 700, tracking: "-0.024em" },
  bannerBody: { size: 14, line: 1.5, weight: 400, tracking: "0em" },
  cardTitle: { size: 16, line: 1.35, weight: 600, tracking: "-0.012em" },
  cardBody: { size: 14, line: 1.55, weight: 400, tracking: "0em" },
  column: { size: 14, line: 1.6, weight: 400, tracking: "0em" },
} satisfies Record<string, TypeStyle>

export type TypeRole = keyof typeof TYPE

export const PARAGRAPH_GAP = 12

export function typeCss(role: TypeRole): string {
  const t = TYPE[role]
  return `font-size:${t.size}px;line-height:${t.line};font-weight:${t.weight};letter-spacing:${t.tracking};`
}

export function typeVars(): Record<string, string> {
  const vars: Record<string, string> = { "--nl-para-gap": `${PARAGRAPH_GAP}px` }
  for (const [role, t] of Object.entries(TYPE)) {
    vars[`--nl-${role}-size`] = `${t.size}px`
    vars[`--nl-${role}-line`] = String(t.line)
    vars[`--nl-${role}-weight`] = String(t.weight)
    vars[`--nl-${role}-tracking`] = t.tracking
  }
  return vars
}

export type TextKind = "heading" | "body"

const LINE: Record<Exclude<LineSpacing, "normal">, Record<TextKind, number>> = {
  tight: { heading: 1.1, body: 1.4 },
  relaxed: { heading: 1.4, body: 1.85 },
  loose: { heading: 1.6, body: 2.05 },
}

const TRACKING: Record<Exclude<LetterSpacing, "normal">, Record<TextKind, string>> = {
  tight: { heading: "-0.04em", body: "-0.02em" },
  wide: { heading: "0.01em", body: "0.025em" },
}

export const WEIGHTS: Record<TextWeight, number> = { regular: 400, medium: 500, semibold: 600, bold: 700 }

export const PARAGRAPH_GAPS: Record<ParagraphSpacing, number> = { none: 0, small: 6, normal: PARAGRAPH_GAP, large: 20 }

export interface ResolvedTextStyle {
  lineHeight?: number
  letterSpacing?: string
  fontWeight?: number
  paragraphGap: number
}

/** Turns preset overrides into concrete values. Missing presets keep the shared type scale. */
export function resolveTextStyle(kind: TextKind, overrides: TextStyleOverrides): ResolvedTextStyle {
  const { lineHeight, letterSpacing, weight, paragraphSpacing } = overrides
  return {
    lineHeight: lineHeight && lineHeight !== "normal" ? LINE[lineHeight][kind] : undefined,
    letterSpacing: letterSpacing && letterSpacing !== "normal" ? TRACKING[letterSpacing][kind] : undefined,
    fontWeight: weight ? WEIGHTS[weight] : undefined,
    paragraphGap: PARAGRAPH_GAPS[paragraphSpacing ?? "normal"] ?? PARAGRAPH_GAP,
  }
}

/** Inline CSS for the export. Appended after typeCss() so it wins. */
export function overrideCss(style: ResolvedTextStyle): string {
  return [
    style.lineHeight !== undefined ? `line-height:${style.lineHeight};` : "",
    style.letterSpacing ? `letter-spacing:${style.letterSpacing};` : "",
    style.fontWeight ? `font-weight:${style.fontWeight};` : "",
  ].join("")
}
