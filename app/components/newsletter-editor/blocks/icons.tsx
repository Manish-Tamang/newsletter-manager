import {
  Columns2,
  Heading1,
  Hexagon,
  Image,
  LayoutTemplate,
  Link2,
  List,
  MessageSquareQuote,
  Minus,
  MousePointerClick,
  PanelBottom,
  PanelTop,
  RectangleHorizontal,
  Share2,
  Tag,
  Type,
  UnfoldVertical,
  type LucideIcon,
} from "lucide-react"
import { BLOCK_META, type BlockType } from "../core/types"

export const BLOCK_ICONS: Record<BlockType, LucideIcon> = {
  logo: Hexagon,
  header: PanelTop,
  heading: Heading1,
  text: Type,
  list: List,
  button: MousePointerClick,
  callout: MessageSquareQuote,
  meta: Tag,
  image: Image,
  banner: RectangleHorizontal,
  card: LayoutTemplate,
  columns: Columns2,
  divider: Minus,
  spacer: UnfoldVertical,
  links: Link2,
  socials: Share2,
  footer: PanelBottom,
}

const TILE_SIZES = {
  sm: { icon: 12, stroke: 2 },
  md: { icon: 16, stroke: 1.75 },
  lg: { icon: 18, stroke: 1.75 },
}

export function BlockIcon({ type, size = "md" }: { type: BlockType; size?: keyof typeof TILE_SIZES }) {
  const Icon = BLOCK_ICONS[type]
  const { icon, stroke } = TILE_SIZES[size]
  return (
    <span className={`nl-block-icon nl-block-icon-${size}`} data-category={BLOCK_META[type].category} aria-hidden>
      <Icon size={icon} strokeWidth={stroke} />
    </span>
  )
}
