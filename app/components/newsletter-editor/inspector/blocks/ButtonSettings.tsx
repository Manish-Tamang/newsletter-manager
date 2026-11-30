"use client"

import type { ButtonCorners, ButtonData } from "../../core/types"
import { AlignField, ColorField, Field, FieldRow, Section, Segmented, TextField, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export const BUTTON_PALETTE = ["#111827", "#2563eb", "#0ea5e9", "#16a34a", "#7c3aed", "#e11d48", "#f97316", "#71717a"]

const CORNERS: { value: ButtonCorners; title: string; icon: number }[] = [
  { value: "none", title: "Square", icon: 0 },
  { value: "small", title: "Small", icon: 2 },
  { value: "medium", title: "Medium", icon: 4 },
  { value: "large", title: "Large", icon: 6 },
  { value: "full", title: "Pill", icon: 12 },
]

const CORNER_OPTIONS = CORNERS.map((corner) => ({
  value: corner.value,
  title: corner.title,
  label: <span className="nl-corner-icon" style={{ borderTopLeftRadius: corner.icon }} aria-hidden />,
}))

export function ButtonSettings({ block, onUpdate, theme }: BlockSettingsProps<ButtonData>) {
  const data = block.data
  return (
    <>
      <Section title="Link">
        <TextField
          label="Label"
          value={data.label}
          placeholder="Button text"
          onChange={(label) => onUpdate({ label }, { typing: true })}
        />
        <TextField
          label="URL"
          type="url"
          value={data.url}
          placeholder="https://"
          onChange={(url) => onUpdate({ url }, { typing: true })}
          hint={!data.url ? "Buttons without a URL will link to #." : undefined}
        />
      </Section>
      <Section title="Style">
        <Field label="Variant">
          <Segmented
            value={data.variant}
            onChange={(variant) => onUpdate({ variant })}
            options={[
              { value: "filled" as const, label: "Filled" },
              { value: "outline" as const, label: "Outline" },
            ]}
          />
        </Field>
        <Field label="Corner radius">
          <Segmented
            value={data.borderRadius}
            onChange={(borderRadius) => onUpdate({ borderRadius })}
            options={CORNER_OPTIONS}
            ariaLabel="Corner radius"
          />
        </Field>
        <FieldRow>
          <Field label="Size">
            <Segmented
              value={data.size ?? "medium"}
              onChange={(size) => onUpdate({ size })}
              options={[
                { value: "small" as const, label: "S", title: "Small" },
                { value: "medium" as const, label: "M", title: "Medium" },
                { value: "large" as const, label: "L", title: "Large" },
              ]}
            />
          </Field>
          <Field label="Width">
            <Segmented
              value={data.width ?? "auto"}
              onChange={(width) => onUpdate({ width })}
              options={[
                { value: "auto" as const, label: "Fit", title: "Fit to label" },
                { value: "full" as const, label: "Full", title: "Full width" },
              ]}
            />
          </Field>
        </FieldRow>
        {data.width === "full" ? null : (
          <AlignField value={data.alignment} onChange={(alignment) => onUpdate({ alignment })} />
        )}
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
      <Section title="Color">
        <ColorField
          label="Button"
          value={data.color}
          onChange={(color) => onUpdate({ color })}
          presets={Array.from(new Set([theme.accentColor, ...BUTTON_PALETTE]))}
        />
      </Section>
    </>
  )
}
