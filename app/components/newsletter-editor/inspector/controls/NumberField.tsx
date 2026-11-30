"use client"

import { useCallback, useRef, useState, type ReactNode } from "react"

export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "px",
  slider = false,
  icon,
}: {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
  unit?: string
  slider?: boolean
  icon?: ReactNode
}) {
  const clamp = useCallback((next: number) => Math.min(max, Math.max(min, next)), [max, min])
  const [scrubbing, setScrubbing] = useState(false)
  const latest = useRef(value)
  latest.current = value

  // Figma-style scrub: drag horizontally on the label to change the value.
  const onScrubStart = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      if (event.button !== 0) return
      event.preventDefault()
      const startX = event.clientX
      const startValue = latest.current
      setScrubbing(true)
      document.body.style.cursor = "ew-resize"

      const snap = (raw: number) => clamp(Math.round(raw / step) * step)

      const onMove = (moveEvent: PointerEvent) => {
        const delta = (moveEvent.clientX - startX) * step
        onChange(snap(startValue + delta))
      }
      const onUp = () => {
        setScrubbing(false)
        document.body.style.cursor = ""
        window.removeEventListener("pointermove", onMove)
        window.removeEventListener("pointerup", onUp)
      }

      window.addEventListener("pointermove", onMove)
      window.addEventListener("pointerup", onUp)
    },
    [clamp, onChange, step]
  )

  const scrubProps = {
    onPointerDown: onScrubStart,
    role: "slider" as const,
    tabIndex: 0,
    "aria-label": `${label} (drag to adjust)`,
    "aria-valuenow": value,
    "aria-valuemin": min,
    "aria-valuemax": max,
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "ArrowUp" || event.key === "ArrowRight") {
        event.preventDefault()
        onChange(clamp(value + step))
      } else if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
        event.preventDefault()
        onChange(clamp(value - step))
      }
    },
  }

  return (
    <div className="nl-field nl-field-stacked">
      <div className="nl-field-head">
        <span className="nl-field-label" title={label}>
          {label}
        </span>
      </div>
      <div className="nl-number-input">
        {icon ? (
          <span className={`nl-number-prefix nl-scrub-label ${scrubbing ? "nl-is-scrubbing" : ""}`} {...scrubProps}>
            {icon}
          </span>
        ) : null}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (!Number.isNaN(next)) onChange(clamp(next))
          }}
          aria-label={`${label} value`}
        />
        {unit ? <span className="nl-number-unit">{unit}</span> : null}
      </div>
      {slider ? (
        <input
          type="range"
          className="nl-range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(clamp(Number(event.target.value)))}
          aria-label={label}
        />
      ) : null}
    </div>
  )
}
