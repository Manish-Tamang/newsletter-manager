"use client"

import { Eye, EyeOff, Lock, LockOpen } from "lucide-react"
import { BLOCK_META, type NewsletterBlock } from "../core/types"
import { BlockIcon } from "../blocks/icons"

const SNIPPET_KEYS = ["title", "content", "label", "text", "eyebrow", "companyName", "value", "alt"] as const

function layerSnippet(block: NewsletterBlock): string {
  const data = block.data as unknown as Record<string, unknown>
  for (const key of SNIPPET_KEYS) {
    const value = data[key]
    if (typeof value === "string" && value.trim()) {
      return value
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim()
    }
  }
  return ""
}

export function LayersPanel({
  blocks,
  selectedId,
  onSelect,
  onToggleLock,
  onToggleHidden,
}: {
  blocks: NewsletterBlock[]
  selectedId: string | null
  onSelect: (id: string) => void
  onToggleLock: (id: string) => void
  onToggleHidden: (id: string) => void
}) {
  if (blocks.length === 0) {
    return <p className="nl-layers-empty">No layers yet. Add a block to start.</p>
  }

  return (
    <div className="nl-layers" role="list">
      {blocks.map((block) => {
        const snippet = layerSnippet(block)
        const label = BLOCK_META[block.type].label
        const classes = [
          "nl-layer",
          block.id === selectedId ? "nl-is-selected" : "",
          block.locked ? "nl-is-locked" : "",
          block.hidden ? "nl-is-hidden" : "",
        ].join(" ")
        return (
          <div
            key={block.id}
            role="listitem"
            className={classes}
            onClick={() => onSelect(block.id)}
            title={snippet ? `${label}: ${snippet}` : label}
          >
            <BlockIcon type={block.type} size="sm" />
            <span className="nl-layer-name">{snippet || label}</span>
            <span className="nl-layer-actions">
              <button
                type="button"
                className={`nl-layer-btn ${block.locked ? "nl-is-on" : ""}`}
                aria-label={block.locked ? "Unlock layer" : "Lock layer"}
                title={block.locked ? "Unlock (Ctrl+Shift+L)" : "Lock (Ctrl+Shift+L)"}
                onClick={(event) => {
                  event.stopPropagation()
                  onToggleLock(block.id)
                }}
              >
                {block.locked ? <Lock size={12} /> : <LockOpen size={12} />}
              </button>
              <button
                type="button"
                className={`nl-layer-btn ${block.hidden ? "nl-is-on" : ""}`}
                aria-label={block.hidden ? "Show layer" : "Hide layer"}
                title={block.hidden ? "Show (Ctrl+Shift+H)" : "Hide (Ctrl+Shift+H)"}
                onClick={(event) => {
                  event.stopPropagation()
                  onToggleHidden(block.id)
                }}
              >
                {block.hidden ? <EyeOff size={12} /> : <Eye size={12} />}
              </button>
            </span>
          </div>
        )
      })}
    </div>
  )
}
