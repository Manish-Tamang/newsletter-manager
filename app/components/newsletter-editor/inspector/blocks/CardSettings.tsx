"use client"

import { Scan } from "lucide-react"
import { CARD_DEFAULT_RADIUS, CARD_PLACEHOLDERS, type CardData, type CardPlaceholder } from "../../core/types"
import { BUTTON_PALETTE } from "./ButtonSettings"
import { ColorField, Field, NumberField, Section, Segmented, TextField, ImageUploadField, FontField } from "../controls"
import type { BlockSettingsProps } from "./types"

export function CardSettings({ block, onUpdate, theme }: BlockSettingsProps<CardData>) {
  const data = block.data
  return (
    <>
      <Section title="Media">
        <ImageUploadField value={data.imageUrl} alt={data.imageAlt} onChange={(imageUrl) => onUpdate({ imageUrl })} />
        {data.imageUrl ? (
          <TextField label="Alt text" value={data.imageAlt} onChange={(imageAlt) => onUpdate({ imageAlt }, { typing: true })} />
        ) : (
          <Field label="Placeholder">
            <Segmented
              value={data.placeholder ?? "iris"}
              onChange={(placeholder) => onUpdate({ placeholder })}
              options={(Object.keys(CARD_PLACEHOLDERS) as CardPlaceholder[]).map((id) => ({
                value: id,
                label: CARD_PLACEHOLDERS[id].label,
              }))}
            />
          </Field>
        )}
      </Section>
      <Section title="Style">
        <NumberField
          label="Corner radius"
          icon={<Scan />}
          value={data.radius ?? CARD_DEFAULT_RADIUS}
          min={0}
          max={24}
          onChange={(radius) => onUpdate({ radius })}
        />
      </Section>
      <Section title="Button">
        <TextField
          label="URL"
          type="url"
          value={data.buttonUrl}
          placeholder="https://"
          onChange={(buttonUrl) => onUpdate({ buttonUrl: buttonUrl.trim() }, { typing: true })}
        />
        <Field label="Variant">
          <Segmented
            value={data.buttonVariant}
            onChange={(buttonVariant) => onUpdate({ buttonVariant })}
            options={[
              { value: "filled" as const, label: "Filled" },
              { value: "outline" as const, label: "Outline" },
            ]}
          />
        </Field>
        <ColorField
          label="Button"
          value={data.buttonColor}
          onChange={(buttonColor) => onUpdate({ buttonColor })}
          presets={Array.from(new Set([theme.accentColor, ...BUTTON_PALETTE]))}
        />
      </Section>
      <Section title="Typography">
        <FontField value={data.font} theme={theme} onChange={(font) => onUpdate({ font })} />
      </Section>
    </>
  )
}
