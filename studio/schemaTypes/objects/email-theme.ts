import {defineField, defineType} from 'sanity'
import {ColorWheelIcon} from '@sanity/icons/ColorWheel'
import {alignmentField, colorField} from './shared'

export const emailTheme = defineType({
  name: 'emailTheme',
  title: 'Email theme',
  type: 'object',
  icon: ColorWheelIcon,
  description: 'Shared type, color and spacing that every block in the email follows.',
  fieldsets: [
    {name: 'layout', title: 'Layout', options: {columns: 2}},
    {name: 'colors', title: 'Colors', options: {columns: 2}},
  ],
  fields: [
    defineField({
      name: 'font',
      title: 'Font',
      type: 'string',
      options: {
        list: [
          {title: 'Geist', value: 'geist'},
          {title: 'System', value: 'system'},
          {title: 'Inter', value: 'inter'},
          {title: 'Arial', value: 'arial'},
          {title: 'Georgia', value: 'georgia'},
        ],
      },
      initialValue: 'geist',
    }),
    alignmentField('align', 'Align all blocks'),
    defineField({
      name: 'paddingX',
      title: 'Side padding (px)',
      type: 'number',
      fieldset: 'layout',
      initialValue: 40,
      validation: (rule) => rule.min(24).max(48).integer(),
    }),
    defineField({
      name: 'cardRadius',
      title: 'Corners (px)',
      type: 'number',
      fieldset: 'layout',
      initialValue: 4,
      validation: (rule) => rule.min(0).max(16).integer(),
    }),
    defineField({
      name: 'cardBorder',
      title: 'Border',
      type: 'string',
      fieldset: 'layout',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'Thin', value: 'thin'},
          {title: 'Thick', value: 'thick'},
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'cardShadow',
      title: 'Shadow',
      type: 'string',
      fieldset: 'layout',
      description: 'Shows in Apple Mail and iOS. Gmail and Outlook ignore shadows.',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'Soft', value: 'soft'},
          {title: 'Medium', value: 'medium'},
          {title: 'Large', value: 'large'},
        ],
      },
      initialValue: 'soft',
    }),
    defineField({
      name: 'showAccentBar',
      title: 'Accent bar',
      type: 'boolean',
      description: 'Thin accent strip at the top of the email.',
      initialValue: false,
    }),
    {...colorField('pageBackground', 'Page', 'Background behind the email card.'), fieldset: 'colors', initialValue: '#f5f5f5'},
    {...colorField('cardBackground', 'Card', 'Background of the email card.'), fieldset: 'colors', initialValue: '#ffffff'},
    {...colorField('headingColor', 'Heading'), fieldset: 'colors', initialValue: '#090b0c'},
    {...colorField('textColor', 'Body'), fieldset: 'colors', initialValue: '#404040'},
    {...colorField('mutedColor', 'Muted'), fieldset: 'colors', initialValue: '#737373'},
    {...colorField('linkColor', 'Link'), fieldset: 'colors', initialValue: '#0084cc'},
    {...colorField('accentColor', 'Accent', 'Buttons and the accent bar.'), fieldset: 'colors', initialValue: '#090b0c'},
    {...colorField('cardBorderColor', 'Border', 'Color of the card border.'), fieldset: 'colors', initialValue: '#e5e5e5'},
  ],
})
