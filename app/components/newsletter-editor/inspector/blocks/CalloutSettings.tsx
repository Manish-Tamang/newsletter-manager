"use client"

import { Scan } from "lucide-react"
import type { CalloutData } from "../../core/types"
import { AlignField, ColorField, NumberField, Section, Toggle, FieldRow, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function CalloutSettings({ block, onUpdate, theme }: BlockSettingsProps<CalloutData>) {
  const data = block.data
  return (
    <>
      <Section title="Style">
        <Toggle label="Monospace" hint="Use for codes and IDs" checked={data.mono} onChange={(mono) => onUpdate({ mono })} />
        <AlignField value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
        <NumberField label="Corner radius" icon={<Scan />} value={data.radius} min={0} max={16} onChange={(radius) => onUpdate({ radius })} />
      </Section>
      {data.mono ? null : (
        <Section title="Typography">
          <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
        </Section>
      )}
      <Section title="Color">
        <FieldRow>
          <ColorField label="Text" value={data.textColor} onChange={(textColor) => onUpdate({ textColor })} />
          <ColorField label="Background" value={data.backgroundColor} onChange={(backgroundColor) => onUpdate({ backgroundColor })} />
        </FieldRow>
      </Section>
    </>
  )
}
