"use client"

import { useEffect, useState } from "react"
import type { BlockType, NewsletterBlock } from "../core/types"
import { BlockPalette } from "./BlockPalette"
import { LayersPanel } from "./LayersPanel"

type LeftTab = "layers" | "blocks"

export function LeftPanel({
  blocks,
  hydrated,
  selectedId,
  onAdd,
  onSelect,
  onToggleLock,
  onToggleHidden,
}: {
  blocks: NewsletterBlock[]
  hydrated: boolean
  selectedId: string | null
  onAdd: (type: BlockType) => void
  onSelect: (id: string) => void
  onToggleLock: (id: string) => void
  onToggleHidden: (id: string) => void
}) {
  const [tab, setTab] = useState<LeftTab | null>(null)
  const hasBlocks = blocks.length > 0

  useEffect(() => {
    if (hydrated && tab === null) setTab(hasBlocks ? "layers" : "blocks")
  }, [hydrated, hasBlocks, tab])

  const active: LeftTab = tab ?? "blocks"

  return (
    <aside className="nl-palette">
      <div className="nl-panel-tabs" role="tablist">
        {(["layers", "blocks"] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active === id}
            className={active === id ? "nl-active" : ""}
            onClick={() => setTab(id)}
          >
            {id === "layers" ? "Layers" : "Blocks"}
          </button>
        ))}
      </div>
      {active === "layers" ? (
        <LayersPanel
          blocks={blocks}
          selectedId={selectedId}
          onSelect={onSelect}
          onToggleLock={onToggleLock}
          onToggleHidden={onToggleHidden}
        />
      ) : (
        <BlockPalette onAdd={onAdd} />
      )}
    </aside>
  )
}
