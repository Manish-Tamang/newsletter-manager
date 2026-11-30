"use client"

import { Eye, Maximize2, Minimize2, Monitor, Smartphone } from "lucide-react"
import type { Align, NewsletterBlock } from "../core/types"
import { blockAlignment } from "../core/document"
import type { SaveStatus } from "../hooks/useEditorDocument"
import type { PresetId } from "../core/presets"
import { AlignmentTools } from "./AlignmentTools"
import { FormatTools } from "./FormatTools"
import { HistoryTools } from "./HistoryTools"
import { LayoutPicker } from "./LayoutPicker"
import { ObjectTools } from "./ObjectTools"
import { SendTestMenu } from "./SendTestMenu"
import { SendMenu } from "./SendMenu"
import { ToolbarButton, ToolbarGroup, ToolbarSeparator } from "./ToolbarGroup"

export function EditorToolbar({
  isFullscreen,
  onToggleFullscreen,
  onAlign,
  emailAlign,
  selected,
  locked,
  isFirst,
  isLast,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onPreview,
  device,
  onDeviceChange,
  getHtml,
  onPickLayout,
  onBlank,
  saveStatus,
}: {
  isFullscreen: boolean
  onToggleFullscreen: () => void
  onAlign: (align: Align) => void
  emailAlign: Align
  selected: NewsletterBlock | null
  locked: boolean
  isFirst: boolean
  isLast: boolean
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  onDuplicate: () => void
  onDelete: () => void
  onPreview: () => void
  device: "desktop" | "phone"
  onDeviceChange: (device: "desktop" | "phone") => void
  getHtml: () => string | null
  onPickLayout: (id: PresetId) => void
  onBlank: () => void
  saveStatus: SaveStatus
}) {
  const selectedAlign = blockAlignment(selected)
  const alignScope = selectedAlign ? "block" : "email"
  const alignValue = selectedAlign ?? emailAlign

  return (
    <div className="nl-toolbar">
      <HistoryTools canUndo={canUndo} canRedo={canRedo} onUndo={onUndo} onRedo={onRedo} />
      <ToolbarSeparator />
      <FormatTools />
      <ToolbarSeparator />
      <AlignmentTools value={alignValue} scope={alignScope} onChange={onAlign} />
      <ToolbarSeparator />
      <ObjectTools
        disabled={!selected || locked}
        isFirst={isFirst}
        isLast={isLast}
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
      />
      <div className="nl-toolbar-end">
        <span className={`nl-save-status nl-save-${saveStatus}`}>
          {saveStatus === "saved" ? "Saved" : saveStatus === "dirty" ? "Saving" : ""}
        </span>
        <ToolbarGroup label="Canvas size">
          <ToolbarButton title="Desktop width" active={device === "desktop"} onClick={() => onDeviceChange("desktop")}>
            <Monitor size={15} />
          </ToolbarButton>
          <ToolbarButton title="Phone width" active={device === "phone"} onClick={() => onDeviceChange("phone")}>
            <Smartphone size={15} />
          </ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <LayoutPicker onPick={onPickLayout} onBlank={onBlank} />
        <SendTestMenu getHtml={getHtml} />
        <SendMenu getHtml={getHtml} />
        <ToolbarGroup label="View">
          <ToolbarButton title="Preview" onClick={onPreview}>
            <Eye size={15} />
          </ToolbarButton>
          <ToolbarButton
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            onClick={onToggleFullscreen}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </ToolbarButton>
        </ToolbarGroup>
      </div>
    </div>
  )
}
