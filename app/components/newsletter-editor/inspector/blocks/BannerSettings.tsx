"use client"

import { CARD_PLACEHOLDERS, type BannerData, type BannerFill, type CardPlaceholder } from "../../core/types"
import { ColorField, Section, SelectField, Toggle, FieldRow, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

const FILL_OPTIONS: { value: BannerFill; label: string }[] = [
  ...(Object.keys(CARD_PLACEHOLDERS) as CardPlaceholder[]).map((id) => ({ value: id, label: CARD_PLACEHOLDERS[id].label })),
  { value: "solid", label: "Solid color" },
]

export function BannerSettings({ block, onUpdate, theme }: BlockSettingsProps<BannerData>) {
  const data = block.data
  const fill = data.fill ?? "solid"
  return (
    <>
      <Section title="Fill">
        <SelectField label="Background" value={fill} options={FILL_OPTIONS} onChange={(next) => onUpdate({ fill: next })} />
        {fill === "solid" ? (
          <ColorField label="Color" value={data.backgroundColor} onChange={(backgroundColor) => onUpdate({ backgroundColor })} />
        ) : null}
      </Section>
      <Section title="Text">
        <FieldRow>
          <ColorField label="Title" value={data.titleColor} onChange={(titleColor) => onUpdate({ titleColor })} />
          <ColorField label="Body" value={data.subtitleColor} onChange={(subtitleColor) => onUpdate({ subtitleColor })} />
        </FieldRow>
      </Section>
      <Section title="Mark">
        <Toggle label="Accent mark" checked={data.showMark} onChange={(showMark) => onUpdate({ showMark })} />
        {data.showMark ? (
          <ColorField label="Color" value={data.markColor} onChange={(markColor) => onUpdate({ markColor })} />
        ) : null}
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
    </>
  )
}
