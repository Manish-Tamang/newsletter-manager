"use client"

import { MoveHorizontal } from "lucide-react"
import type { HeaderData } from "../../core/types"
import { AlignField, ColorField, NumberField, Section, Toggle, FieldRow, ImageUploadField, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function HeaderSettings({ block, onUpdate, theme }: BlockSettingsProps<HeaderData>) {
  const data = block.data
  return (
    <>
      <Section title="Brand">
        <ImageUploadField
          label="Logo"
          usage="logo"
          fit="contain"
          value={data.logoUrl}
          onChange={(logoUrl) => onUpdate({ logoUrl })}
        />
        {data.logoUrl ? (
          <NumberField label="Logo width" icon={<MoveHorizontal />} value={data.logoWidth || 120} min={48} max={200} onChange={(logoWidth) => onUpdate({ logoWidth })} />
        ) : null}
        <Toggle label="Show date" checked={data.showDate} onChange={(showDate) => onUpdate({ showDate })} />
        <AlignField value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
      <Section title="Color">
        <FieldRow>
          <ColorField label="Text" value={data.textColor} onChange={(textColor) => onUpdate({ textColor })} />
          <ColorField label="Background" value={data.backgroundColor} onChange={(backgroundColor) => onUpdate({ backgroundColor })} />
        </FieldRow>
      </Section>
    </>
  )
}
