"use client"

import type { TextData } from "../../core/types"
import { AlignField, ColorField, Section, SelectField, TypographyFields } from "../controls"
import type { BlockSettingsProps } from "./types"

export function TextSettings({ block, onUpdate, theme }: BlockSettingsProps<TextData>) {
  const data = block.data
  const size = data.size || "body"
  return (
    <>
      <Section title="Typography">
        <TypographyFields
          data={data}
          theme={theme}
          onUpdate={onUpdate}
          paragraphs
          size={
            <SelectField<TextData["size"]>
              label="Size"
              value={size}
              onChange={(next) => onUpdate({ size: next })}
              options={[
                { value: "small", label: "Small · 13" },
                { value: "body", label: "Body · 15" },
                { value: "large", label: "Lead · 17" },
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
          fallback={size === "small" ? theme.mutedColor : size === "large" ? theme.headingColor : theme.textColor}
          onChange={(color) => onUpdate({ color })}
          onReset={() => onUpdate({ color: "" })}
        />
      </Section>
    </>
  )
}
