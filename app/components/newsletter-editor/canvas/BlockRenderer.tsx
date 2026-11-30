"use client"

import { ChevronDown, ChevronUp, Copy, Lock, LockOpen, Trash2 } from "lucide-react"
import type { BlockData, BlockType, NewsletterBlock } from "../core/types"
import { BLOCK_META } from "../core/types"
import type { BlockUpdater } from "../core/types"
import { stackSpace } from "../core/stack"
import { renderBlockContent } from "../blocks/registry"
import { CANVAS_FONT_STACKS, type EmailFont } from "../core/theme"

export function BlockRenderer({
  block,
  previousType,
  isSelected,
  isFirst,
  isLast,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onToggleLock,
}: {
  block: NewsletterBlock
  previousType: BlockType | null
  isSelected: boolean
  isFirst: boolean
  isLast: boolean
  onSelect: (id: string) => void
  onUpdate: BlockUpdater<BlockData>
  onDelete: (id: string) => void
  onDuplicate: (id: string) => void
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
  onToggleLock: (id: string) => void
}) {
  const space = stackSpace(block.type, previousType)
  const locked = Boolean(block.locked)
  const blockFont = (block.data as { font?: string }).font
  const fontStack = blockFont ? CANVAS_FONT_STACKS[blockFont as EmailFont] : undefined

  return (
    <div
      className={`nl-block-wrapper ${isSelected ? "nl-block-selected" : ""} ${locked ? "nl-block-locked" : ""}`}
      onMouseDown={(event) => {
        if (locked) return
        event.stopPropagation()
        onSelect(block.id)
      }}
    >
      <div className="nl-block-controls" onMouseDown={(event) => event.stopPropagation()}>
        {locked ? null : (
          <>
            <button type="button" className="nl-block-control-btn" title="Move up" disabled={isFirst} onClick={() => onMoveUp(block.id)}>
              <ChevronUp size={13} />
            </button>
            <button type="button" className="nl-block-control-btn" title="Move down" disabled={isLast} onClick={() => onMoveDown(block.id)}>
              <ChevronDown size={13} />
            </button>
            <button type="button" className="nl-block-control-btn" title="Duplicate" onClick={() => onDuplicate(block.id)}>
              <Copy size={13} />
            </button>
          </>
        )}
        <button
          type="button"
          className={`nl-block-control-btn ${locked ? "nl-is-on" : ""}`}
          title={locked ? "Unlock (Ctrl+Shift+L)" : "Lock (Ctrl+Shift+L)"}
          onClick={() => onToggleLock(block.id)}
        >
          {locked ? <Lock size={13} /> : <LockOpen size={13} />}
        </button>
        {locked ? null : (
          <button type="button" className="nl-block-control-btn nl-danger" title="Delete" onClick={() => onDelete(block.id)}>
            <Trash2 size={13} />
          </button>
        )}
      </div>
      {isSelected ? (
        <span className="nl-block-chip">
          {locked ? <Lock size={9} strokeWidth={2.5} /> : null}
          {BLOCK_META[block.type].label}
        </span>
      ) : null}
      <div
        className="nl-block-inner"
        style={{
          paddingTop: space.top,
          paddingBottom: space.bottom,
          paddingLeft: "var(--nl-pad-x)",
          paddingRight: "var(--nl-pad-x)",
          ...(fontStack ? { fontFamily: fontStack, ["--nl-font" as string]: fontStack } : null),
        }}
      >
        {renderBlockContent({
          block,
          isSelected: isSelected && !locked,
          onUpdate: (data, options) => onUpdate(data, options),
        })}
      </div>
    </div>
  )
}
