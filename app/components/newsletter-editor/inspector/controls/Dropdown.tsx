"use client"

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react"
import { createPortal } from "react-dom"
import { Check, ChevronDown } from "lucide-react"

export interface DropdownOption<T extends string> {
  value: T
  label: string
  style?: CSSProperties
}

export function Dropdown<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  placeholder = "Select",
}: {
  value: T
  options: DropdownOption<T>[]
  onChange: (value: T) => void
  ariaLabel?: string
  placeholder?: string
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [placement, setPlacement] = useState<CSSProperties>({})
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value))
  const selected = options.find((option) => option.value === value)

  const place = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (!rect) return
    const gap = 4
    const edge = 8
    const width = Math.max(rect.width, 168)
    const left = Math.min(rect.left, window.innerWidth - width - edge)
    const below = window.innerHeight - rect.bottom - gap - edge
    const above = rect.top - gap - edge
    const wanted = Math.min(280, options.length * 28 + 8)
    if (below >= wanted || below >= above) {
      setPlacement({ left, width, top: rect.bottom + gap, maxHeight: Math.max(120, Math.min(280, below)) })
    } else {
      setPlacement({ left, width, bottom: window.innerHeight - rect.top + gap, maxHeight: Math.max(120, Math.min(280, above)) })
    }
  }, [options.length])

  const openMenu = () => {
    place()
    setActive(selectedIndex)
    setOpen(true)
  }

  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) triggerRef.current?.focus()
  }

  const choose = (index: number) => {
    const option = options[index]
    if (option) onChange(option.value)
    close()
  }

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target) || listRef.current?.contains(target)) return
      setOpen(false)
    }
    const onMove = () => place()
    document.addEventListener("mousedown", onPointer)
    window.addEventListener("resize", onMove)
    window.addEventListener("scroll", onMove, true)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      window.removeEventListener("resize", onMove)
      window.removeEventListener("scroll", onMove, true)
    }
  }, [open, place])

  useLayoutEffect(() => {
    if (!open) return
    listRef.current?.focus()
    const row = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)
    row?.scrollIntoView({ block: "nearest" })
  }, [open, active])

  const onTriggerKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      openMenu()
    }
  }

  const onListKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((index) => Math.min(options.length - 1, index + 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((index) => Math.max(0, index - 1))
    } else if (event.key === "Home") {
      event.preventDefault()
      setActive(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActive(options.length - 1)
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      choose(active)
    } else if (event.key === "Escape") {
      event.preventDefault()
      close()
    } else if (event.key === "Tab") {
      close(false)
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`nl-dropdown-trigger ${open ? "nl-is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        onClick={() => (open ? close(false) : openMenu())}
        onKeyDown={onTriggerKey}
      >
        <span className="nl-dropdown-value" style={selected?.style}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown size={12} className="nl-dropdown-chevron" aria-hidden />
      </button>
      {open
        ? createPortal(
            <div
              ref={listRef}
              id={listId}
              role="listbox"
              tabIndex={-1}
              aria-label={ariaLabel}
              aria-activedescendant={`${listId}-${active}`}
              className="nl-dropdown-menu"
              style={placement}
              onKeyDown={onListKey}
            >
              {options.map((option, index) => {
                const isSelected = option.value === value
                return (
                  <div
                    key={option.value || "__empty"}
                    id={`${listId}-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    className={`nl-dropdown-option ${index === active ? "nl-is-active" : ""}`}
                    onMouseEnter={() => setActive(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(index)}
                  >
                    <span className="nl-dropdown-check">{isSelected ? <Check size={12} /> : null}</span>
                    <span className="nl-dropdown-label" style={option.style}>
                      {option.label}
                    </span>
                  </div>
                )
              })}
            </div>,
            document.body
          )
        : null}
    </>
  )
}
