"use client"

import type { ColumnsData } from "../../core/types"
import { Field, Section, Segmented, ImageUploadField, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function ColumnsSettings({ block, onUpdate, theme }: BlockSettingsProps<ColumnsData>) {
  const data = block.data
  return (
    <>
      <Section title="Layout">
        <Field label="Style">
          <Segmented
            value={data.variant || "plain"}
            onChange={(variant) => onUpdate({ variant })}
            options={[
              { value: "plain" as const, label: "Open" },
              { value: "card" as const, label: "Card" },
            ]}
          />
        </Field>
      </Section>
      <Section title="Right cell">
        <ImageUploadField
          value={data.rightImage || ""}
          onChange={(rightImage) => onUpdate({ rightImage })}
        />
        <p className="nl-field-hint">Leave empty to keep two text columns.</p>
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
    </>
  )
}
