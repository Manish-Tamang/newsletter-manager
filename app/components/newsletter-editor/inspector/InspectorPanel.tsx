"use client"

import { Eye, EyeOff, Lock, LockOpen, Mail } from "lucide-react"
import { BLOCK_META, type BlockData, type NewsletterBlock } from "../core/types"
import { BlockIcon } from "../blocks/icons"
import type { EmailTheme } from "../core/theme"
import type { BlockUpdater } from "../core/types"
import { BlockInspector } from "./BlockInspector"
import { CanvasSettings } from "./CanvasSettings"
import type { InspectorTab } from "./inspector-context"

export function InspectorPanel({
  tab,
  onTabChange,
  theme,
  selected,
  onThemeChange,
  onUpdateBlock,
  onToggleLock,
  onToggleHidden,
}: {
  tab: InspectorTab
  onTabChange: (tab: InspectorTab) => void
  theme: EmailTheme
  selected: NewsletterBlock | null
  onThemeChange: (patch: Partial<EmailTheme>) => void
  onUpdateBlock: BlockUpdater<BlockData>
  onToggleLock: (id: string) => void
  onToggleHidden: (id: string) => void
}) {
  const locked = Boolean(selected?.locked)
  return (
    <aside className="nl-inspector">
      <div className="nl-inspector-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "email"}
          className={tab === "email" ? "nl-active" : ""}
          onClick={() => onTabChange("email")}
        >
          Email
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "block"}
          className={tab === "block" ? "nl-active" : ""}
          onClick={() => onTabChange("block")}
          disabled={!selected}
        >
          {selected ? BLOCK_META[selected.type].label : "Block"}
        </button>
      </div>
      {tab === "block" && selected ? (
        <div className="nl-inspector-head">
          <BlockIcon type={selected.type} size="md" />
          <div className="nl-inspector-head-copy">
            <strong>{BLOCK_META[selected.type].label}</strong>
            <span>{locked ? "Locked. Unlock to edit." : BLOCK_META[selected.type].description}</span>
          </div>
          <div className="nl-inspector-head-actions">
            <button
              type="button"
              className={`nl-layer-btn ${locked ? "nl-is-on" : ""}`}
              aria-label={locked ? "Unlock layer" : "Lock layer"}
              title={locked ? "Unlock (Ctrl+Shift+L)" : "Lock (Ctrl+Shift+L)"}
              onClick={() => onToggleLock(selected.id)}
            >
              {locked ? <Lock size={13} /> : <LockOpen size={13} />}
            </button>
            <button
              type="button"
              className={`nl-layer-btn ${selected.hidden ? "nl-is-on" : ""}`}
              aria-label={selected.hidden ? "Show layer" : "Hide layer"}
              title={selected.hidden ? "Show (Ctrl+Shift+H)" : "Hide (Ctrl+Shift+H)"}
              onClick={() => onToggleHidden(selected.id)}
            >
              {selected.hidden ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          </div>
        </div>
      ) : null}
      {tab === "email" ? (
        <div className="nl-inspector-head">
          <span className="nl-block-icon nl-block-icon-md" data-category="email" aria-hidden>
            <Mail size={16} strokeWidth={1.75} />
          </span>
          <div className="nl-inspector-head-copy">
            <strong>Email</strong>
            <span>Applies to every block</span>
          </div>
        </div>
      ) : null}
      <div className="nl-inspector-body">
        {tab === "email" ? <CanvasSettings theme={theme} onChange={onThemeChange} /> : null}
        {tab === "block" && selected ? (
          <fieldset className="nl-inspector-fieldset" disabled={locked}>
            <BlockInspector block={selected} theme={theme} onUpdate={onUpdateBlock} />
          </fieldset>
        ) : null}
        {tab === "block" && !selected ? (
          <p className="nl-inspector-empty">Select a block on the canvas to edit its settings.</p>
        ) : null}
      </div>
    </aside>
  )
}
