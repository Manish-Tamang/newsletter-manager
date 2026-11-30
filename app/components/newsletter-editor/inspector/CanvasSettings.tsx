"use client"

import { MoveHorizontal, Scan } from "lucide-react"
import { CANVAS_FONT_STACKS, FONT_OPTIONS, type CardBorder, type CardShadow, type EmailTheme } from "../core/theme"
import { AlignField, ColorField, FieldRow, NumberField, Section, SelectField, Toggle } from "./controls"

export function CanvasSettings({
  theme,
  onChange,
}: {
  theme: EmailTheme
  onChange: (patch: Partial<EmailTheme>) => void
}) {
  return (
    <div className="nl-inspector-stack">
      <Section title="Layout">
        <AlignField label="Alignment" value={theme.align} onChange={(align) => onChange({ align })} />
        <FieldRow>
          <NumberField
            label="Side padding"
            icon={<MoveHorizontal />}
            value={theme.paddingX}
            min={24}
            max={48}
            onChange={(paddingX) => onChange({ paddingX })}
          />
          <NumberField
            label="Corner radius"
            icon={<Scan />}
            value={theme.cardRadius}
            min={0}
            max={16}
            onChange={(cardRadius) => onChange({ cardRadius })}
          />
        </FieldRow>
        <Toggle
          label="Accent bar"
          hint="Thin brand strip at the top of the email"
          checked={theme.showAccentBar}
          onChange={(showAccentBar) => onChange({ showAccentBar })}
        />
      </Section>

      <Section title="Stroke">
        <FieldRow>
          <SelectField<CardBorder>
            label="Border"
            value={theme.cardBorder ?? "none"}
            onChange={(cardBorder) => onChange({ cardBorder })}
            options={[
              { value: "none", label: "None" },
              { value: "thin", label: "Thin · 1" },
              { value: "thick", label: "Thick · 2" },
            ]}
          />
          {theme.cardBorder && theme.cardBorder !== "none" ? (
            <ColorField
              label="Color"
              value={theme.cardBorderColor}
              fallback="#e5e5e5"
              onChange={(cardBorderColor) => onChange({ cardBorderColor })}
            />
          ) : null}
        </FieldRow>
      </Section>

      <Section title="Effects">
        <FieldRow>
          <SelectField<CardShadow>
            label="Shadow"
            value={theme.cardShadow ?? "soft"}
            onChange={(cardShadow) => onChange({ cardShadow })}
            options={[
              { value: "none", label: "None" },
              { value: "soft", label: "Soft" },
              { value: "medium", label: "Medium" },
              { value: "large", label: "Large" },
            ]}
          />
        </FieldRow>
      </Section>

      <Section title="Typography">
        <SelectField
          label="Font"
          value={theme.font}
          onChange={(font) => onChange({ font })}
          options={FONT_OPTIONS.map((option) => ({
            value: option.id,
            label: option.label,
            style: { fontFamily: CANVAS_FONT_STACKS[option.id] },
          }))}
        />
      </Section>

      <Section title="Background">
        <FieldRow>
          <ColorField label="Page" value={theme.pageBackground} onChange={(pageBackground) => onChange({ pageBackground })} />
          <ColorField label="Card" value={theme.cardBackground} onChange={(cardBackground) => onChange({ cardBackground })} />
        </FieldRow>
      </Section>

      <Section title="Text colors">
        <FieldRow>
          <ColorField label="Heading" value={theme.headingColor} onChange={(headingColor) => onChange({ headingColor })} />
          <ColorField label="Body" value={theme.textColor} onChange={(textColor) => onChange({ textColor })} />
        </FieldRow>
        <FieldRow>
          <ColorField label="Muted" value={theme.mutedColor} onChange={(mutedColor) => onChange({ mutedColor })} />
          <ColorField label="Link" value={theme.linkColor} onChange={(linkColor) => onChange({ linkColor })} />
        </FieldRow>
      </Section>

      <Section title="Accent">
        <FieldRow>
          <ColorField label="Buttons and bar" value={theme.accentColor} onChange={(accentColor) => onChange({ accentColor })} />
        </FieldRow>
      </Section>
    </div>
  )
}
