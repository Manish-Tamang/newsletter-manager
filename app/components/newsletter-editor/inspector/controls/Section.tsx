"use client"

import type { ReactNode } from "react"

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="nl-section">
      <header className="nl-section-head">
        <h4>{title}</h4>
        {action}
      </header>
      <div className="nl-section-body">{children}</div>
    </section>
  )
}

export function Field({
  label,
  hint,
  trailing,
  stacked = false,
  children,
}: {
  label: string
  hint?: string
  trailing?: ReactNode
  stacked?: boolean
  children: ReactNode
}) {
  return (
    <div className="nl-field nl-field-stacked" data-stacked={stacked || undefined}>
      <div className="nl-field-head">
        <span className="nl-field-label" title={label}>{label}</span>
        {trailing}
      </div>
      {children}
      {hint ? <p className="nl-field-hint">{hint}</p> : null}
    </div>
  )
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="nl-field-row">{children}</div>
}

export function SubLabel({ children }: { children: ReactNode }) {
  return <p className="nl-sublabel">{children}</p>
}
