"use client"

import { MoveHorizontal } from "lucide-react"
import type { LogoData } from "../../core/types"
import { AlignField, ColorField, NumberField, Section, TextField, Toggle, ImageUploadField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function LogoSettings({ block, onUpdate, theme }: BlockSettingsProps<LogoData>) {
  const data = block.data
  return (
    <>
      <Section title="Image">
        <ImageUploadField
          label="Logo"
          usage="logo"
          fit="contain"
          value={data.src}
          alt={data.alt}
          onChange={(src) => onUpdate({ src })}
        />
        <TextField
          label="Alt text"
          value={data.alt}
          placeholder="Brand name"
          onChange={(alt) => onUpdate({ alt }, { typing: true })}
        />
        <NumberField label="Width" icon={<MoveHorizontal />} value={data.width || 120} min={32} max={240} onChange={(width) => onUpdate({ width })} />
        <AlignField value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
      </Section>
      <Section title="Rule">
        <Toggle label="Accent rule" hint="Short line under the mark" checked={data.showRule} onChange={(showRule) => onUpdate({ showRule })} />
        {data.showRule ? (
          <ColorField
            label="Rule"
            value={data.ruleColor}
            fallback={theme.accentColor}
            onChange={(ruleColor) => onUpdate({ ruleColor })}
          />
        ) : null}
      </Section>
    </>
  )
}
