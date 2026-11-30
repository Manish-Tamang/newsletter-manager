import type {
  BannerData,
  ButtonData,
  CalloutData,
  CardData,
  ColumnsData,
  DividerData,
  FooterData,
  HeaderData,
  HeadingData,
  ImageData,
  LinksData,
  ListData,
  LogoData,
  MetaData,
  NewsletterBlock,
  SocialsData,
  SpacerData,
  TextData,
  BlockType,
} from "./types"
import { CARD_BORDER_WIDTHS, CARD_SHADOWS, DEFAULT_THEME, FONT_STACKS, MONO_STACK, TEXT_LINK_COLOR, WEB_FONT_FAMILIES, normalizeTheme, type EmailTheme } from "./theme"
import { PARAGRAPH_GAP, overrideCss, resolveTextStyle, typeCss } from "./typography"
import { stackSpace } from "./stack"
import { buttonLook } from "./button"
import { SOCIAL_ICON_URLS } from "./social-icons"

const SOCIAL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  twitter: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  website: "Website",
}
import { CARD_DEFAULT_RADIUS, CARD_PLACEHOLDERS } from "./types"

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function sanitizeRichHtml(html: string, gap: number = PARAGRAPH_GAP): string {
  if (!html) return ""
  return tightParagraphs(gap,
    html
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
      .replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/javascript:/gi, "")
  )
}

function tightParagraphs(gap: number, html: string): string {
  const PARA_MARGIN = `margin:0 0 ${gap}px 0;`
  const spaced = html.replace(/<(p|div)(\s[^>]*)?>/gi, (_match, tag: string, attrs = "") => {
    if (/style\s*=/i.test(attrs)) {
      if (/margin\s*:/i.test(attrs)) return `<${tag}${attrs}>`
      return `<${tag}${attrs.replace(/style\s*=\s*(['"])/i, (_full: string, quote: string) => `style=${quote}${PARA_MARGIN}`)}>`
    }
    return `<${tag}${attrs} style="${PARA_MARGIN}">`
  })
  const last = spaced.lastIndexOf(PARA_MARGIN)
  return last === -1 ? spaced : spaced.slice(0, last) + "margin:0;" + spaced.slice(last + PARA_MARGIN.length)
}

function webFontLink(theme: EmailTheme, blocks: NewsletterBlock[]): string {
  const families: string[] = []
  const fonts = new Set<EmailTheme["font"]>([theme.font])
  for (const block of blocks) {
    const font = (block.data as { font?: string }).font
    if (font) fonts.add(font as EmailTheme["font"])
  }
  for (const font of fonts) {
    const family = WEB_FONT_FAMILIES[font]
    if (family) families.push(family)
  }
  if (blocks.some((block) => block.type === "callout" && (block.data as CalloutData).mono)) families.push("Geist+Mono:wght@500;600")
  if (families.length === 0) return ""
  const query = families.map((family) => `family=${family.replace(/ /g, "+")}`).join("&")
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?${query}&display=swap" rel="stylesheet">`
}

function paintLinks(html: string, color: string = TEXT_LINK_COLOR): string {
  return html.replace(/<a\b([^>]*)>/gi, (_match, rawAttrs: string) => {
    const style = `color:${color};text-decoration:underline;`
    if (/style\s*=/i.test(rawAttrs)) {
      const attrs = rawAttrs.replace(/style\s*=\s*(["'])([\s\S]*?)\1/i, (_full: string, quote: string, value: string) => {
        const cleaned = value
          .replace(/color\s*:[^;]+;?/gi, "")
          .replace(/text-decoration\s*:[^;]+;?/gi, "")
          .trim()
        return `style=${quote}${style}${cleaned}${quote}`
      })
      return `<a${attrs}>`
    }
    return `<a${rawAttrs} style="${style}">`
  })
}

/** Gmail and iOS turn street addresses into blue links; zero-width joiners stop the detection. */
function noAutoLink(text: string): string {
  return text.replace(/ /g, " &zwnj;").replace(/(\d)/g, "$1&zwnj;")
}

function hostedSrc(src: string): string {
  if (!src) return ""
  if (src.startsWith("data:")) return ""
  return src
}

function fontOf(theme: EmailTheme): string {
  return FONT_STACKS[theme.font]
}

export function blocksToHtml(allBlocks: NewsletterBlock[], themeInput?: Partial<EmailTheme>): string {
  const blocks = allBlocks.filter((block) => !block.hidden)
  const theme = normalizeTheme({ ...DEFAULT_THEME, ...themeInput })
  const font = fontOf(theme)
  const body = blocks
    .map((block, index) => blockToHtml(block, theme, index > 0 ? blocks[index - 1].type : null))
    .join("\n")
  const accent = theme.showAccentBar
    ? `<tr><td style="height:4px;line-height:4px;font-size:0;background-color:${theme.accentColor};">&nbsp;</td></tr>`
    : ""

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${webFontLink(theme, blocks)}
<style>
  body { margin: 0; padding: 0; }
  table { border-spacing: 0; border-collapse: collapse; }
  img { border: 0; display: block; }
  a { color: ${TEXT_LINK_COLOR}; text-decoration: underline; }
  p, div { margin: 0; padding: 0; }
  body, td { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
  a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
  u + #body a { color: inherit; text-decoration: none; font-size: inherit; font-family: inherit; font-weight: inherit; line-height: inherit; }
${mobileCss(theme)}
</style>
<!--[if mso]>
<style>body, table, td, p, a, h1, h2, h3, li, span { font-family: 'Segoe UI', Arial, sans-serif !important; }</style>
<![endif]-->
</head>
<body id="body" style="margin:0;padding:0;background-color:${theme.pageBackground};font-family:${font};color:${theme.textColor};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${theme.pageBackground};">
<tr><td class="nl-outer" align="center" style="padding:28px 16px;">
<table class="nl-container" role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:${theme.cardBackground};border-radius:${theme.cardRadius}px;overflow:hidden;font-family:${font};${cardFrameCss(theme)}">
${accent}
${body}
</table>
</td></tr>
</table>
</body>
</html>`
}

export const MOBILE_BREAKPOINT = 620

/** Phone layout. Inline styles win elsewhere, so every rule here needs !important. */
function mobileCss(theme: EmailTheme): string {
  const sidePad = Math.min(theme.paddingX, 20)
  return `  @media only screen and (max-width: ${MOBILE_BREAKPOINT}px) {
    .nl-outer { padding: 12px 8px !important; }
    .nl-container { width: 100% !important; max-width: 100% !important; }
    .nl-cell { padding-left: ${sidePad}px !important; padding-right: ${sidePad}px !important; }
    .nl-h1 { font-size: 24px !important; line-height: 1.22 !important; }
    .nl-h2 { font-size: 19px !important; line-height: 1.3 !important; }
    .nl-h3 { font-size: 16px !important; }
    .nl-banner-title { font-size: 20px !important; line-height: 1.25 !important; }
    .nl-banner-body { padding: 22px !important; }
    .nl-hide-mobile { display: none !important; width: 0 !important; overflow: hidden !important; }
    .nl-stack { display: block !important; width: 100% !important; box-sizing: border-box !important; }
    .nl-stack-first { padding-right: 0 !important; padding-bottom: 12px !important; }
    .nl-stack-last { padding-left: 0 !important; }
    .nl-inset .nl-stack-first { padding: 12px 12px 0 !important; }
    .nl-inset .nl-stack-last { padding: 12px !important; }
    .nl-card-copy { padding: 16px 16px 8px !important; }
    .nl-card-media { padding: 4px 16px 16px !important; }
    img { max-width: 100% !important; height: auto !important; }
  }`
}

function cardFrameCss(theme: EmailTheme): string {
  const width = CARD_BORDER_WIDTHS[theme.cardBorder] ?? 0
  const shadow = CARD_SHADOWS[theme.cardShadow] ?? "none"
  return `${width ? `border:${width}px solid ${theme.cardBorderColor || "#e5e5e5"};` : ""}${shadow !== "none" ? `box-shadow:${shadow};` : ""}`
}

function cellStyle(theme: EmailTheme, type: BlockType, previous: BlockType | null, extra = ""): string {
  const space = stackSpace(type, previous)
  return `padding:${space.top}px ${theme.paddingX}px ${space.bottom}px;font-family:${fontOf(theme)};${extra}`
}

function blockToHtml(block: NewsletterBlock, emailTheme: EmailTheme, previous: BlockType | null): string {
  const blockFont = (block.data as { font?: string }).font
  const theme: EmailTheme = blockFont ? { ...emailTheme, font: blockFont as EmailTheme["font"] } : emailTheme
  const font = fontOf(theme)

  switch (block.type) {
    case "logo": {
      const d = block.data as LogoData
      const src = hostedSrc(d.src)
      const align = d.alignment || "left"
      const width = d.width || 120
      const img = src
        ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(d.alt || "Logo")}" width="${width}" style="width:${width}px;height:auto;display:block;border:0;${align === "center" ? "margin:0 auto;" : align === "right" ? "margin-left:auto;" : ""}" />`
        : ""
      const rule = d.showRule
        ? `<div style="height:2px;width:72px;background-color:${d.ruleColor || theme.accentColor};margin-top:12px;${align === "center" ? "margin-left:auto;margin-right:auto;" : align === "right" ? "margin-left:auto;" : ""}"></div>`
        : ""
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "logo", previous, `text-align:${align};`)}">${img}${rule}</td></tr>`
    }
    case "heading": {
      const d = block.data as HeadingData
      const color = d.color || theme.headingColor
      const content = paintLinks(sanitizeRichHtml(d.content)) || "Heading"
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "heading", previous, `text-align:${d.alignment};`)}">
<h${d.level} class="nl-h${d.level}" style="margin:0;${typeCss(d.level === 1 ? "h1" : d.level === 2 ? "h2" : "h3")}${overrideCss(resolveTextStyle("heading", d))}color:${color};">${content}</h${d.level}>
</td></tr>`
    }
    case "text": {
      const d = block.data as TextData
      const size = d.size || "body"
      const roles = { small: "small", body: "body", large: "lead" } as const
      const color = d.color || (size === "small" ? theme.mutedColor : theme.textColor)
      const look = resolveTextStyle("body", d)
      const content = paintLinks(sanitizeRichHtml(d.content, look.paragraphGap)) || "&nbsp;"
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "text", previous, `text-align:${d.alignment};${typeCss(roles[size])}${overrideCss(look)}color:${color};`)}">
<div style="margin:0;">${content}</div>
</td></tr>`
    }
    case "meta": {
      const d = block.data as MetaData
      const value = d.valueUrl
        ? `<a href="${escapeHtml(d.valueUrl)}" style="color:${theme.linkColor};text-decoration:none;">${escapeHtml(d.value)}</a>`
        : `<span style="color:${theme.linkColor};">${escapeHtml(d.value)}</span>`
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "meta", previous, `text-align:${d.alignment};${typeCss("small")}color:${theme.mutedColor};`)}">
${escapeHtml(d.label)}${d.label ? ": " : ""}${value}
</td></tr>`
    }
    case "button": {
      const d = block.data as ButtonData
      const look = buttonLook(d)
      const label = escapeHtml(d.label)
      const href = escapeHtml(d.url || "#")
      const linkStyle = `display:${look.fullWidth ? "block" : "inline-block"};padding:${look.padding};background-color:${look.background};color:${look.textColor};border:${look.border};border-radius:${look.radius}px;text-decoration:none;text-align:center;${typeCss("button")}font-size:${look.fontSize}px;font-family:${font};`
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "button", previous, `text-align:${d.alignment};`)}">
<a href="${href}" target="_blank" style="${linkStyle}">${label}</a>
</td></tr>`
    }
    case "callout": {
      const d = block.data as CalloutData
      const content = paintLinks(sanitizeRichHtml(d.content)) || "&nbsp;"
      const family = d.mono ? MONO_STACK : font
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "callout", previous)}">
<div style="background-color:${d.backgroundColor};color:${d.textColor};border-radius:${d.radius ?? 4}px;padding:16px;text-align:${d.alignment};${typeCss(d.mono ? "code" : "callout")}font-family:${family};">${content}</div>
</td></tr>`
    }
    case "list": {
      const d = block.data as ListData
      const tag = d.style === "number" ? "ol" : "ul"
      const look = resolveTextStyle("body", d)
      const items = (d.items || [])
        .map((item) => {
          const content = paintLinks(sanitizeRichHtml(item.content)) || "&nbsp;"
          return `<li style="margin:0 0 6px;${typeCss("body")}${overrideCss(look)}color:${theme.textColor};">${content}</li>`
        })
        .join("")
      const align = d.alignment || "left"
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "list", previous, `text-align:${align};`)}">
<${tag} style="margin:0;padding:0 0 0 18px;list-style-type:${tag === "ol" ? "decimal" : "disc"};color:${d.markerColor || theme.mutedColor};text-align:${align};">
${items}
</${tag}>
</td></tr>`
    }
    case "banner": {
      const d = block.data as BannerData
      const mark = d.showMark
        ? `<td class="nl-hide-mobile" width="64" valign="middle" style="padding:0 0 0 12px;"><div style="width:44px;height:44px;border-radius:22px;background-color:${d.markColor};font-size:0;line-height:44px;">&nbsp;</div></td>`
        : ""
      const eyebrow = d.eyebrow
        ? `<p style="margin:0 0 10px;${typeCss("eyebrow")}color:${d.subtitleColor};">${escapeHtml(d.eyebrow)}</p>`
        : ""
      const wash = d.fill && d.fill !== "solid" ? CARD_PLACEHOLDERS[d.fill] : null
      const fill = wash
        ? `background-color:${wash.base};background-image:${wash.layers.join(", ")};`
        : `background-color:${d.backgroundColor};`
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "banner", previous)}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${fill}border-radius:4px;">
<tr>
<td class="nl-banner-body" style="padding:28px;vertical-align:middle;">
${eyebrow}
<p class="nl-banner-title" style="margin:0;${typeCss("bannerTitle")}color:${d.titleColor};">${escapeHtml(d.title)}</p>
${d.subtitle ? `<p style="margin:8px 0 0;${typeCss("bannerBody")}color:${d.subtitleColor};">${escapeHtml(d.subtitle)}</p>` : ""}
</td>
${mark}
</tr>
</table>
</td></tr>`
    }
    case "card": {
      const d = block.data as CardData
      const src = hostedSrc(d.imageUrl)
      const radius = d.buttonVariant === "outline" ? "999px" : "999px"
      const bg = d.buttonVariant === "filled" ? d.buttonColor : "transparent"
      const textColor = d.buttonVariant === "filled" ? "#ffffff" : d.buttonColor
      const border = d.buttonVariant === "outline" ? `1px solid ${d.buttonColor}` : "none"
      const button = d.buttonLabel
        ? `<a href="${escapeHtml(d.buttonUrl || "#")}" style="display:inline-block;margin-top:14px;padding:8px 14px;background:${bg};color:${textColor};border:${border};border-radius:${radius};text-decoration:none;${typeCss("buttonSm")}font-family:${font};">${escapeHtml(d.buttonLabel)}</a>`
        : ""
      const cardRadius = d.radius ?? CARD_DEFAULT_RADIUS
      const wash = CARD_PLACEHOLDERS[d.placeholder ?? "iris"] ?? CARD_PLACEHOLDERS.iris
      const media = src
        ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(d.imageAlt || "")}" width="220" style="width:100%;max-width:220px;height:auto;border-radius:${cardRadius}px;display:block;" />`
        : `<div style="width:100%;height:108px;border-radius:${cardRadius}px;background-color:${wash.base};background-image:${wash.layers.join(", ")};">&nbsp;</div>`
      const body = paintLinks(sanitizeRichHtml(d.body))
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "card", previous)}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e5e5;border-radius:${cardRadius}px;">
<tr>
<td class="nl-stack nl-card-copy" width="58%" valign="top" style="padding:16px 8px 16px 16px;">
<p style="margin:0;${typeCss("cardTitle")}color:${theme.headingColor};">${escapeHtml(d.title)}</p>
<div style="margin:6px 0 0;${typeCss("cardBody")}color:${theme.textColor};">${body}</div>
${button}
</td>
<td class="nl-stack nl-card-media" width="42%" valign="middle" style="padding:12px 12px 12px 8px;">${media}</td>
</tr>
</table>
</td></tr>`
    }
    case "image": {
      const d = block.data as ImageData
      const src = hostedSrc(d.src)
      if (!src) return ""
      const widths: Record<string, string> = { full: "100%", medium: "72%", small: "42%" }
      const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(d.alt)}" width="536" style="width:${widths[d.width] || "100%"};max-width:100%;height:auto;display:block;border:0;border-radius:${d.radius || 0}px;${d.alignment === "center" ? "margin:0 auto;" : d.alignment === "right" ? "margin-left:auto;" : ""}" />`
      const wrapped = d.linkUrl ? `<a href="${escapeHtml(d.linkUrl)}" target="_blank">${img}</a>` : img
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "image", previous, `text-align:${d.alignment};`)}">${wrapped}</td></tr>`
    }
    case "divider": {
      const d = block.data as DividerData
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "divider", previous)}">
<div style="border-top:1px ${d.style} ${d.color};font-size:0;line-height:0;height:0;">&nbsp;</div>
</td></tr>`
    }
    case "spacer": {
      const d = block.data as SpacerData
      return `<tr><td style="height:${d.height}px;line-height:${d.height}px;font-size:0;">&nbsp;</td></tr>`
    }
    case "columns": {
      const d = block.data as ColumnsData
      const src = hostedSrc(d.rightImage || "")
      const right = src
        ? `<img src="${escapeHtml(src)}" alt="" width="240" style="width:100%;height:auto;display:block;border-radius:8px;" />`
        : `<div style="margin:0;${typeCss("column")}color:${theme.textColor};">${paintLinks(sanitizeRichHtml(d.right)) || "&nbsp;"}</div>`
      const frame = d.variant === "card" ? "border:1px solid #e5e5e5;border-radius:4px;" : ""
      const inset = d.variant === "card" ? "12px" : "0"
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "columns", previous)}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"${d.variant === "card" ? ' class="nl-inset"' : ""} style="${frame}">
<tr>
<td class="nl-stack nl-stack-first" width="50%" valign="top" style="padding:${inset};padding-right:10px;">
<div style="margin:0;${typeCss("column")}color:${theme.textColor};">${paintLinks(sanitizeRichHtml(d.left)) || "&nbsp;"}</div>
</td>
<td class="nl-stack nl-stack-last" width="50%" valign="top" style="padding:${inset};padding-left:10px;">
${right}
</td>
</tr>
</table>
</td></tr>`
    }
    case "header": {
      const d = block.data as HeaderData
      const align = d.alignment || "center"
      const src = hostedSrc(d.logoUrl)
      const logo = src
        ? `<img src="${escapeHtml(src)}" alt="Logo" width="${d.logoWidth || 80}" style="width:${d.logoWidth || 80}px;height:auto;display:${align === "center" ? "inline-block" : "block"};margin:0 0 8px;" />`
        : ""
      const dateString = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      const dateTag = d.showDate
        ? `<p style="margin:8px 0 0;${typeCss("caption")}color:${d.textColor};opacity:0.6;">${dateString}</p>`
        : ""
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "header", previous, `background-color:${d.backgroundColor};text-align:${align};`)}">
${logo}
<p style="margin:0;${typeCss("h2")}color:${d.textColor};">${escapeHtml(d.title)}</p>
${d.subtitle ? `<p style="margin:4px 0 0;${typeCss("small")}color:${d.textColor};opacity:0.75;">${escapeHtml(d.subtitle)}</p>` : ""}
${dateTag}
</td></tr>`
    }
    case "footer": {
      const d = block.data as FooterData
      const align = d.alignment || "center"
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "footer", previous, `background-color:${d.backgroundColor};text-align:${align};${typeCss("caption")}color:${d.textColor};`)}">
<p style="margin:0 0 4px;">${escapeHtml(d.text)}</p>
<p style="margin:0;">${escapeHtml(d.companyName)}</p>
<p style="margin:0 0 8px;">${noAutoLink(escapeHtml(d.address))}</p>
<p style="margin:0;"><a href="${escapeHtml(d.unsubscribeUrl || "#")}" style="color:${d.textColor};text-decoration:underline;">Unsubscribe</a></p>
</td></tr>`
    }
    case "links": {
      const d = block.data as LinksData
      const parts = (d.items || [])
        .filter((item) => item.label)
        .map(
          (item) =>
            `<a href="${escapeHtml(item.url || "#")}" style="color:${theme.linkColor};text-decoration:none;${typeCss("caption")}">${escapeHtml(item.label)}</a>`
        )
        .join(`<span style="color:#d4d4d4;padding:0 8px;${typeCss("caption")}">|</span>`)
      if (!parts) return ""
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "links", previous, `text-align:${d.alignment};`)}">${parts}</td></tr>`
    }
    case "socials": {
      const d = block.data as SocialsData
      const active = d.links.filter((link) => link.enabled && link.url)
      if (active.length === 0) return ""
      const glyph = d.iconSize || 16
      const bubble = glyph * 2
      const fill = d.iconColor || "#737373"
      const cells = active
        .map((link) => {
          const src = SOCIAL_ICON_URLS[link.platform]
          const label = SOCIAL_LABELS[link.platform] ?? link.platform
          return `<td style="padding:0 4px;">
<a href="${escapeHtml(link.url)}" target="_blank" style="text-decoration:none;display:inline-block;">
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:separate;"><tr><td width="${bubble}" height="${bubble}" align="center" valign="middle" style="width:${bubble}px;height:${bubble}px;border-radius:${bubble / 2}px;background-color:${fill};text-align:center;vertical-align:middle;line-height:0;font-size:0;">${
            src
              ? `<img src="${src}" width="${glyph}" height="${glyph}" alt="${escapeHtml(label)}" style="display:inline-block;width:${glyph}px;height:${glyph}px;border:0;outline:none;" />`
              : `<span style="color:#ffffff;font-size:11px;line-height:${bubble}px;">${escapeHtml(label)}</span>`
          }</td></tr></table>
</a>
</td>`
        })
        .join("")
      const tableAlign = d.alignment === "center" ? "margin:0 auto;" : d.alignment === "right" ? "margin-left:auto;" : ""
      return `<tr><td class="nl-cell" style="${cellStyle(theme, "socials", previous, `text-align:${d.alignment};`)}">
<table role="presentation" cellpadding="0" cellspacing="0" style="${tableAlign}"><tr>${cells}</tr></table>
</td></tr>`
    }
    default:
      return ""
  }
}
