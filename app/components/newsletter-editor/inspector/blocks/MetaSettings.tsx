"use client"

import type { MetaData } from "../../core/types"
import { AlignField, Section, TextField, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function MetaSettings({ block, onUpdate, theme }: BlockSettingsProps<MetaData>) {
  const data = block.data
  return (
    <>
      <Section title="Value">
        <TextField
          label="Link"
          type="url"
          value={data.valueUrl}
          placeholder="Optional URL for the value"
          onChange={(valueUrl) => onUpdate({ valueUrl: valueUrl.trim() }, { typing: true })}
        />
        <AlignField value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
    </>
  )
}
