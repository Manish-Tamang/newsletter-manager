"use client"

import type { ReactNode } from "react"
import { CANVAS_FONT_STACKS, FONT_OPTIONS, type EmailTheme } from "../../core/theme"
import type {
  BlockFont,
  LetterSpacing,
  LineSpacing,
  ParagraphSpacing,
  TextStyleOverrides,
  TextWeight,
} from "../../core/types"
import { FieldRow } from "./Section"
import { SelectField } from "./SelectField"

export function FontField({
  value,
  theme,
  onChange,
}: {
  value: BlockFont | undefined
  theme?: EmailTheme
  onChange: (font: BlockFont) => void
}) {
  const emailFont = FONT_OPTIONS.find((option) => option.id === theme?.font)?.label
  return (
    <SelectField<BlockFont>
      label="Font"
      value={value ?? ""}
      onChange={onChange}
      options={[
        { value: "", label: emailFont ? `Email default (${emailFont})` : "Email default" },
        ...FONT_OPTIONS.map((option) => ({
          value: option.id as BlockFont,
          label: option.label,
          style: { fontFamily: CANVAS_FONT_STACKS[option.id] },
        })),
      ]}
    />
  )
}

const WEIGHT_OPTIONS: { value: TextWeight | ""; label: string }[] = [
  { value: "", label: "Default" },
  { value: "regular", label: "Regular" },
  { value: "medium", label: "Medium" },
  { value: "semibold", label: "Semibold" },
  { value: "bold", label: "Bold" },
]

const LINE_OPTIONS: { value: LineSpacing; label: string }[] = [
  { value: "tight", label: "Tight" },
  { value: "normal", label: "Normal" },
  { value: "relaxed", label: "Relaxed" },
  { value: "loose", label: "Loose" },
]

const LETTER_OPTIONS: { value: LetterSpacing; label: string }[] = [
  { value: "tight", label: "Tight" },
  { value: "normal", label: "Normal" },
  { value: "wide", label: "Wide" },
]

const PARAGRAPH_OPTIONS: { value: ParagraphSpacing; label: string }[] = [
  { value: "none", label: "None" },
  { value: "small", label: "Small" },
  { value: "normal", label: "Normal" },
  { value: "large", label: "Large" },
]

/** Figma-style text controls: font, weight, size, line height, letter spacing, paragraph spacing. */
export function TypographyFields({
  data,
  theme,
  onUpdate,
  size,
  paragraphs = false,
  weight = true,
}: {
  data: TextStyleOverrides
  theme?: EmailTheme
  onUpdate: (patch: Partial<TextStyleOverrides>) => void
  size?: ReactNode
  paragraphs?: boolean
  weight?: boolean
}) {
  return (
    <>
      <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      {weight || size ? (
        <FieldRow>
          {weight ? (
            <SelectField<TextWeight | "">
              label="Weight"
              value={data.weight ?? ""}
              onChange={(next) => onUpdate({ weight: next || undefined })}
              options={WEIGHT_OPTIONS}
            />
          ) : null}
          {size}
        </FieldRow>
      ) : null}
      <FieldRow>
        <SelectField<LineSpacing>
          label="Line height"
          value={data.lineHeight ?? "normal"}
          onChange={(lineHeight) => onUpdate({ lineHeight })}
          options={LINE_OPTIONS}
        />
        <SelectField<LetterSpacing>
          label="Letter spacing"
          value={data.letterSpacing ?? "normal"}
          onChange={(letterSpacing) => onUpdate({ letterSpacing })}
          options={LETTER_OPTIONS}
        />
      </FieldRow>
      {paragraphs ? (
        <FieldRow>
          <SelectField<ParagraphSpacing>
            label="Paragraph spacing"
            value={data.paragraphSpacing ?? "normal"}
            onChange={(paragraphSpacing) => onUpdate({ paragraphSpacing })}
            options={PARAGRAPH_OPTIONS}
          />
        </FieldRow>
      ) : null}
    </>
  )
}
