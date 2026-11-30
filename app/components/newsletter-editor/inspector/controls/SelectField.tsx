"use client"

import type { CSSProperties } from "react"
import { Field } from "./Section"
import { Dropdown } from "./Dropdown"

export interface SelectOption<T extends string> {
  value: T
  label: string
  style?: CSSProperties
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  hint,
}: {
  label?: string
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
  hint?: string
}) {
  const control = <Dropdown value={value} options={options} onChange={onChange} ariaLabel={label} />
  if (!label) return control
  return (
    <Field label={label} hint={hint}>
      {control}
    </Field>
  )
}
