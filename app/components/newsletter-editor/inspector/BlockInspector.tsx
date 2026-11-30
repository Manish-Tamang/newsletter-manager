"use client"

import type { BlockData, NewsletterBlock } from "../core/types"
import type { EmailTheme } from "../core/theme"
import type { BlockUpdater } from "../core/types"
import { renderBlockSettings } from "./settings-registry"

export function BlockInspector({
  block,
  theme,
  onUpdate,
}: {
  block: NewsletterBlock
  theme: EmailTheme
  onUpdate: BlockUpdater<BlockData>
}) {
  return (
    <div className="nl-inspector-stack">
      {renderBlockSettings({ block, theme, onUpdate })}
    </div>
  )
}
