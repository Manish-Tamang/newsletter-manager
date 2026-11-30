"use client"

import type { HeadingData } from "../../core/types"
import { AlignField, ColorField, Section, SelectField, TypographyFields } from "../controls"
import type { BlockSettingsProps } from "./types"

export function HeadingSettings({ block, onUpdate, theme }: BlockSettingsProps<HeadingData>) {
  const data = block.data
  return (
    <>
      <Section title="Typography">
        <TypographyFields
          data={data}
          theme={theme}
          onUpdate={onUpdate}
          size={
            <SelectField<"1" | "2" | "3">
              label="Size"
              value={String(data.level) as "1" | "2" | "3"}
              onChange={(next) => onUpdate({ level: Number(next) as HeadingData["level"] })}
              options={[
                { value: "1", label: "Large · 28" },
                { value: "2", label: "Medium · 21" },
                { value: "3", label: "Small · 17" },
              ]}
            />
          }
        />
      </Section>
      <Section title="Layout">
        <AlignField label="Alignment" value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
      </Section>
      <Section title="Color">
        <ColorField
          label="Text"
          value={data.color}
          fallback={theme.headingColor}
          onChange={(color) => onUpdate({ color })}
          onReset={() => onUpdate({ color: "" })}
        />
      </Section>
    </>
  )
}
