export type BlockType =
  | "heading"
  | "text"
  | "image"
  | "button"
  | "divider"
  | "spacer"
  | "columns"
  | "header"
  | "footer"
  | "socials"
  | "logo"
  | "callout"
  | "list"
  | "meta"
  | "links"
  | "banner"
  | "card"

export type Align = "left" | "center" | "right"

export type BlockFont = "" | "geist" | "system" | "inter" | "arial" | "georgia"
export type TextWeight = "regular" | "medium" | "semibold" | "bold"
export type LineSpacing = "tight" | "normal" | "relaxed" | "loose"
export type LetterSpacing = "tight" | "normal" | "wide"
export type ParagraphSpacing = "none" | "small" | "normal" | "large"

/** Per-block font. Empty or missing means "use the email's font". */
export interface FontOverride {
  font?: BlockFont
}

/** Optional typography overrides. Missing values fall back to the shared type scale. */
export interface TextStyleOverrides extends FontOverride {
  weight?: TextWeight
  lineHeight?: LineSpacing
  letterSpacing?: LetterSpacing
  paragraphSpacing?: ParagraphSpacing
}

export interface HeadingData extends TextStyleOverrides {
  content: string
  level: 1 | 2 | 3
  alignment: Align
  color: string
}

export interface TextData extends TextStyleOverrides {
  content: string
  alignment: Align
  size: "small" | "body" | "large"
  color: string
}

export interface ImageData {
  src: string
  alt: string
  width: "full" | "medium" | "small"
  alignment: Align
  linkUrl: string
  radius: 0 | 8 | 12
}

export type ButtonCorners = "none" | "small" | "medium" | "large" | "full"
export type ButtonSize = "small" | "medium" | "large"

export interface ButtonData extends FontOverride {
  label: string
  url: string
  variant: "filled" | "outline"
  color: string
  alignment: Align
  borderRadius: ButtonCorners
  size?: ButtonSize
  width?: "auto" | "full"
}

export interface DividerData {
  style: "solid" | "dashed" | "dotted"
  color: string
}

export interface SpacerData {
  height: 8 | 12 | 16 | 24 | 32 | 48 | 64
}

export interface ColumnsData extends FontOverride {
  left: string
  right: string
  rightImage: string
  variant: "plain" | "card"
}

export interface HeaderData extends FontOverride {
  title: string
  subtitle: string
  logoUrl: string
  logoWidth: number
  showDate: boolean
  backgroundColor: string
  textColor: string
  alignment: Align
}

export interface FooterData extends FontOverride {
  text: string
  companyName: string
  address: string
  unsubscribeUrl: string
  backgroundColor: string
  textColor: string
  alignment: Align
}

export interface SocialLink {
  platform: "facebook" | "twitter" | "instagram" | "linkedin" | "youtube" | "website"
  url: string
  enabled: boolean
}

export interface SocialsData {
  links: SocialLink[]
  alignment: Align
  iconSize: 16 | 20 | 24 | 28
  iconColor: string
}

export interface LogoData {
  src: string
  alt: string
  alignment: Align
  width: number
  showRule: boolean
  ruleColor: string
}

export const LOGO_FORMATS = ["svg", "png", "jpg", "jpeg"] as const

export function logoSrcError(src: string): string | null {
  const value = src.trim()
  if (!value) return "Add an SVG, PNG, or JPG URL"
  if (value.startsWith("data:")) return "Hosted files only — SVG, PNG, or JPG"
  if (!/^https?:\/\//i.test(value)) return "Use an http or https image URL"
  const path = value.split("?")[0].split("#")[0]
  const ext = path.match(/\.([a-z0-9]+)$/i)?.[1]?.toLowerCase()
  if (ext && !LOGO_FORMATS.includes(ext as (typeof LOGO_FORMATS)[number])) {
    return "Use SVG, PNG, or JPG"
  }
  return null
}

export interface CalloutData extends FontOverride {
  content: string
  backgroundColor: string
  textColor: string
  alignment: Align
  radius: number
  mono: boolean
}

export interface ListItem {
  id: string
  content: string
}

export interface ListData extends TextStyleOverrides {
  items: ListItem[]
  style: "bullet" | "number"
  markerColor: string
  alignment: Align
}

export interface MetaData extends FontOverride {
  label: string
  value: string
  valueUrl: string
  alignment: Align
}

export interface LinkItem {
  id: string
  label: string
  url: string
}

export interface LinksData extends FontOverride {
  items: LinkItem[]
  alignment: Align
}

export interface BannerData extends FontOverride {
  eyebrow: string
  title: string
  subtitle: string
  backgroundColor: string
  titleColor: string
  subtitleColor: string
  showMark: boolean
  markColor: string
  fill?: BannerFill
}

export type BannerFill = "solid" | CardPlaceholder

export interface CardData extends FontOverride {
  title: string
  body: string
  buttonLabel: string
  buttonUrl: string
  buttonVariant: "filled" | "outline"
  buttonColor: string
  imageUrl: string
  imageAlt: string
  radius?: number
  placeholder?: CardPlaceholder
}

export type CardPlaceholder = "sky" | "meadow" | "iris" | "dawn"

export const CARD_PLACEHOLDERS: Record<CardPlaceholder, { label: string; base: string; layers: string[] }> = {
  sky: {
    label: "Sky",
    base: "#f0f9ff",
    layers: [
      "radial-gradient(60% 80% at 80% 110%, rgba(84, 162, 255, 0.45), transparent 70%)",
      "radial-gradient(55% 70% at 10% 100%, rgba(0, 188, 254, 0.28), transparent 70%)",
      "radial-gradient(45% 60% at 95% 10%, rgba(223, 242, 254, 0.95), transparent 70%)",
    ],
  },
  meadow: {
    label: "Meadow",
    base: "#f8fbf8",
    layers: [
      "radial-gradient(55% 75% at 72% 105%, rgba(170, 232, 150, 0.85), transparent 70%)",
      "radial-gradient(45% 65% at 18% 100%, rgba(95, 200, 144, 0.45), transparent 70%)",
      "radial-gradient(35% 55% at 95% 55%, rgba(205, 241, 196, 0.8), transparent 70%)",
      "radial-gradient(30% 45% at 5% 60%, rgba(220, 244, 228, 0.9), transparent 70%)",
    ],
  },
  iris: {
    label: "Iris",
    base: "#f5f6fb",
    layers: [
      "radial-gradient(60% 70% at 15% 95%, rgba(150, 196, 255, 0.55), transparent 70%)",
      "radial-gradient(55% 65% at 75% 100%, rgba(221, 201, 255, 0.72), transparent 70%)",
      "radial-gradient(45% 55% at 90% 20%, rgba(246, 204, 218, 0.45), transparent 70%)",
    ],
  },
  dawn: {
    label: "Dawn",
    base: "#fbf8f5",
    layers: [
      "radial-gradient(60% 70% at 85% 100%, rgba(255, 216, 183, 0.6), transparent 70%)",
      "radial-gradient(50% 60% at 10% 90%, rgba(123, 211, 206, 0.35), transparent 70%)",
    ],
  },
}

export const CARD_DEFAULT_RADIUS = 4

export function cardPlaceholderBackground(id: CardPlaceholder | undefined): string {
  const wash = CARD_PLACEHOLDERS[id ?? "iris"] ?? CARD_PLACEHOLDERS.iris
  return [...wash.layers, wash.base].join(", ")
}

export type BlockData =
  | HeadingData
  | TextData
  | ImageData
  | ButtonData
  | DividerData
  | SpacerData
  | ColumnsData
  | HeaderData
  | FooterData
  | SocialsData
  | LogoData
  | CalloutData
  | ListData
  | MetaData
  | LinksData
  | BannerData
  | CardData

export interface NewsletterBlock {
  id: string
  type: BlockType
  data: BlockData
  locked?: boolean
  hidden?: boolean
}

export interface BlockComponentProps<T extends BlockData = BlockData> {
  block: {
    id: string
    type: BlockType
    data: T
  }
  onUpdate: (data: Partial<T>, options?: { typing?: boolean }) => void
  isSelected: boolean
}

export type BlockUpdater<T extends BlockData = BlockData> = BlockComponentProps<T>["onUpdate"]

export const SPACER_HEIGHTS = [8, 12, 16, 24, 32, 48, 64] as const
export const SOCIAL_ICON_SIZES = [16, 20, 24, 28] as const
export const SOCIAL_PLATFORMS: SocialLink["platform"][] = ["facebook", "twitter", "instagram", "linkedin", "youtube", "website"]

export const BLOCK_TEMPLATES: Record<BlockType, () => BlockData> = {
  heading: () => ({
    content: "Your heading",
    level: 1 as const,
    alignment: "left" as const,
    color: "",
  }),
  text: () => ({
    content: "",
    alignment: "left" as const,
    size: "body" as const,
    color: "",
  }),
  image: () => ({
    src: "",
    alt: "",
    width: "full" as const,
    alignment: "left" as const,
    linkUrl: "",
    radius: 8 as const,
  }),
  button: () => ({
    label: "Continue",
    url: "",
    variant: "filled" as const,
    color: "#090b0c",
    alignment: "left" as const,
    borderRadius: "full" as const,
    size: "medium" as const,
    width: "auto" as const,
  }),
  divider: () => ({
    style: "solid" as const,
    color: "#e5e5e5",
  }),
  spacer: () => ({
    height: 12 as const,
  }),
  columns: () => ({
    left: "",
    right: "",
    rightImage: "",
    variant: "plain" as const,
  }),
  header: () => ({
    title: "Newsletter",
    subtitle: "",
    logoUrl: "",
    logoWidth: 120,
    showDate: false,
    backgroundColor: "#ffffff",
    textColor: "#090b0c",
    alignment: "left" as const,
  }),
  footer: () => ({
    text: "You received this email because you have an account with us.",
    companyName: "Your Company",
    address: "100 Market Street, San Francisco, CA 94105",
    unsubscribeUrl: "",
    backgroundColor: "#ffffff",
    textColor: "#a1a1a1",
    alignment: "left" as const,
  }),
  socials: () => ({
    links: [
      { platform: "facebook", url: "https://facebook.com", enabled: true },
      { platform: "twitter", url: "https://x.com", enabled: true },
      { platform: "instagram", url: "https://instagram.com", enabled: false },
      { platform: "linkedin", url: "https://linkedin.com", enabled: true },
      { platform: "youtube", url: "https://youtube.com", enabled: false },
      { platform: "website", url: "https://example.com", enabled: false },
    ],
    alignment: "left" as const,
    iconSize: 16 as const,
    iconColor: "#737373",
  }),
  logo: () => ({
    src: "",
    alt: "Logo",
    alignment: "left" as const,
    width: 120,
    showRule: false,
    ruleColor: "#090b0c",
  }),
  callout: () => ({
    content: "482913",
    backgroundColor: "#f5f5f5",
    textColor: "#090b0c",
    alignment: "left" as const,
    radius: 4,
    mono: false,
  }),
  list: () => ({
    items: [
      { id: generateBlockId(), content: "First item" },
      { id: generateBlockId(), content: "Second item" },
    ],
    style: "bullet" as const,
    markerColor: "#a1a1a1",
    alignment: "left" as const,
  }),
  meta: () => ({
    label: "Account",
    value: "you@company.com",
    valueUrl: "",
    alignment: "left" as const,
  }),
  links: () => ({
    items: [
      { id: generateBlockId(), label: "Website", url: "https://example.com" },
      { id: generateBlockId(), label: "Help", url: "https://example.com/help" },
      { id: generateBlockId(), label: "Privacy", url: "https://example.com/privacy" },
    ],
    alignment: "left" as const,
  }),
  banner: () => ({
    eyebrow: "This month",
    title: "A clearer way to ship the update",
    subtitle: "Short context that sits under the title.",
    backgroundColor: "#090b0c",
    titleColor: "#090b0c",
    subtitleColor: "#525252",
    showMark: false,
    markColor: "#090b0c",
    fill: "sky" as const,
  }),
  card: () => ({
    title: "A related story",
    body: "One or two lines that explain why this is worth opening.",
    buttonLabel: "Learn more",
    buttonUrl: "",
    buttonVariant: "outline" as const,
    buttonColor: "#090b0c",
    imageUrl: "",
    imageAlt: "",
    radius: CARD_DEFAULT_RADIUS,
    placeholder: "iris" as const,
  }),
}

export type BlockCategory = "brand" | "content" | "media" | "layout" | "footer"

export const BLOCK_CATEGORIES: { id: BlockCategory; label: string }[] = [
  { id: "brand", label: "Brand" },
  { id: "content", label: "Content" },
  { id: "media", label: "Media" },
  { id: "layout", label: "Layout" },
  { id: "footer", label: "Footer" },
]

export const BLOCK_META: Record<BlockType, { label: string; description: string; category: BlockCategory }> = {
  logo: { label: "Logo", description: "SVG, PNG, or JPG mark", category: "brand" },
  header: { label: "Masthead", description: "Title, subtitle and date band", category: "brand" },
  heading: { label: "Heading", description: "Section title in three sizes", category: "content" },
  text: { label: "Text", description: "Paragraph with inline formatting", category: "content" },
  list: { label: "List", description: "Bulleted or numbered items", category: "content" },
  button: { label: "Button", description: "Call to action link", category: "content" },
  callout: { label: "Callout", description: "Highlighted note or code", category: "content" },
  meta: { label: "Meta", description: "Label and value pair", category: "content" },
  image: { label: "Image", description: "Full or partial width picture", category: "media" },
  banner: { label: "Banner", description: "Colored panel with headline", category: "media" },
  card: { label: "Card", description: "Story with image and button", category: "media" },
  columns: { label: "Columns", description: "Two side by side cells", category: "layout" },
  divider: { label: "Divider", description: "Horizontal rule", category: "layout" },
  spacer: { label: "Spacer", description: "Vertical breathing room", category: "layout" },
  links: { label: "Links", description: "Row of footer links", category: "footer" },
  socials: { label: "Socials", description: "Social network icons", category: "footer" },
  footer: { label: "Footer", description: "Legal text and unsubscribe", category: "footer" },
}

export const BLOCK_ORDER: BlockType[] = Object.keys(BLOCK_META) as BlockType[]

export function generateBlockId(): string {
  return `block_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}
