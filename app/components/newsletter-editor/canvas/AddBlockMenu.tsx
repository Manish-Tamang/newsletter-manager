"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { createPortal } from "react-dom"
import { Plus } from "lucide-react"
import { BLOCK_CATEGORIES, BLOCK_META, BLOCK_ORDER, type BlockType } from "../core/types"
import { BlockIcon } from "../blocks/icons"

export function AddBlockMenu({
  onAdd,
  alwaysVisible = false,
}: {
  onAdd: (type: BlockType) => void
  alwaysVisible?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [placement, setPlacement] = useState<CSSProperties>({ top: 0, left: 0 })
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const place = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (!rect) return
    const width = 360
    const gap = 8
    const edge = 12
    const preferred = 420
    const left = Math.min(Math.max(edge, rect.left + rect.width / 2 - width / 2), window.innerWidth - width - edge)
    const spaceBelow = window.innerHeight - rect.bottom - gap - edge
    const spaceAbove = rect.top - gap - edge
    if (spaceBelow >= Math.min(preferred, 280) || spaceBelow >= spaceAbove) {
      setPlacement({ left, top: rect.bottom + gap, maxHeight: Math.max(160, Math.min(preferred, spaceBelow)) })
    } else {
      setPlacement({
        left,
        bottom: window.innerHeight - rect.top + gap,
        maxHeight: Math.max(160, Math.min(preferred, spaceAbove)),
      })
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onMove = () => place()
    window.addEventListener("resize", onMove)
    window.addEventListener("scroll", onMove, true)
    return () => {
      window.removeEventListener("resize", onMove)
      window.removeEventListener("scroll", onMove, true)
    }
  }, [open, place])

  const toggle = () => {
    if (!open) place()
    setOpen((value) => !value)
  }

  return (
    <div className={`nl-add-block-zone ${alwaysVisible ? "nl-visible" : ""}`}>
      <div className="nl-add-hit">
        <button
          ref={buttonRef}
          type="button"
          className="nl-add-btn"
          aria-label="Add block"
          onClick={toggle}
        >
          <Plus size={12} />
        </button>
      </div>
      {open
        ? createPortal(
            <div
              ref={menuRef}
              className="nl-add-menu nl-add-menu-fixed"
              style={{ ...placement, width: 360 }}
            >
              {BLOCK_CATEGORIES.map((category) => {
                const items = BLOCK_ORDER.filter((type) => BLOCK_META[type].category === category.id)
                return (
                  <div key={category.id} className="nl-add-menu-group">
                    <p>{category.label}</p>
                    <div className="nl-add-menu-grid">
                      {items.map((type) => {
                        return (
                          <button
                            key={type}
                            type="button"
                            className="nl-add-menu-item"
                            onClick={() => {
                              onAdd(type)
                              setOpen(false)
                            }}
                          >
                            <BlockIcon type={type} size="lg" />
                            {BLOCK_META[type].label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>,
            document.body
          )
        : null}
    </div>
  )
}
