import {defineField} from 'sanity'

export const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

export function colorField(name: string, title: string, description?: string) {
  return defineField({
    name,
    title,
    type: 'string',
    description: description ?? 'Hex color, for example #090b0c. Leave empty to use the email theme.',
    validation: (rule) =>
      rule.custom((value) => (!value || HEX_COLOR.test(value) ? true : 'Use a hex color like #090b0c')),
  })
}

export function alignmentField(name = 'alignment', title = 'Alignment') {
  return defineField({
    name,
    title,
    type: 'string',
    options: {
      list: [
        {title: 'Left', value: 'left'},
        {title: 'Center', value: 'center'},
        {title: 'Right', value: 'right'},
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
    initialValue: 'left',
  })
}

export function htmlField(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'text',
    rows: 4,
    description: 'Rich text as HTML, exactly as the Patra editor saves it.',
  })
}

export function urlField(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'url',
    validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto'], allowRelative: true}),
  })
}

export function uploadedImageField(name: string, title: string, description?: string) {
  return defineField({
    name,
    title,
    type: 'image',
    description:
      description ?? 'Upload to Sanity. When set, it is used instead of the hosted URL field.',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        validation: (rule) => rule.warning().required(),
      }),
    ],
  })
}

/** Lock and hide flags, matching the Layers panel in the editor. */
export const layerFlagFields = [
  defineField({
    name: 'locked',
    title: 'Locked',
    type: 'boolean',
    description: 'Locked layers cannot be edited, moved or deleted in the editor.',
    initialValue: false,
    group: 'layer',
  }),
  defineField({
    name: 'hidden',
    title: 'Hidden',
    type: 'boolean',
    description: 'Hidden layers are left out of the email that is sent.',
    initialValue: false,
    group: 'layer',
  }),
]

export const blockGroups = [
  {name: 'content', title: 'Content', default: true},
  {name: 'style', title: 'Style'},
  {name: 'layer', title: 'Layer'},
]

export function stripHtml(value?: string): string {
  return (value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

type FieldDef = ReturnType<typeof defineField>

export function inGroup(group: 'content' | 'style' | 'layer', fields: FieldDef[]): FieldDef[] {
  return fields.map((field) => ({...field, group}) as FieldDef)
}

const radio = (list: {title: string; value: string}[]) => ({list, layout: 'radio' as const, direction: 'horizontal' as const})

export function fontField() {
  return defineField({
    name: 'font',
    title: 'Font',
    type: 'string',
    description: 'Leave empty to use the email font.',
    options: {
      list: [
        {title: 'Geist', value: 'geist'},
        {title: 'System', value: 'system'},
        {title: 'Inter', value: 'inter'},
        {title: 'Arial', value: 'arial'},
        {title: 'Georgia', value: 'georgia'},
      ],
    },
  })
}

export function textStyleFields({paragraphs = false} = {}) {
  const fields: FieldDef[] = [
    defineField({
      name: 'weight',
      title: 'Weight',
      type: 'string',
      description: 'Leave empty for the default weight.',
      options: radio([
        {title: 'Regular', value: 'regular'},
        {title: 'Medium', value: 'medium'},
        {title: 'Semibold', value: 'semibold'},
        {title: 'Bold', value: 'bold'},
      ]),
    }),
    defineField({
      name: 'lineHeight',
      title: 'Line height',
      type: 'string',
      options: radio([
        {title: 'Tight', value: 'tight'},
        {title: 'Normal', value: 'normal'},
        {title: 'Relaxed', value: 'relaxed'},
        {title: 'Loose', value: 'loose'},
      ]),
      initialValue: 'normal',
    }),
    defineField({
      name: 'letterSpacing',
      title: 'Letter spacing',
      type: 'string',
      options: radio([
        {title: 'Tight', value: 'tight'},
        {title: 'Normal', value: 'normal'},
        {title: 'Wide', value: 'wide'},
      ]),
      initialValue: 'normal',
    }),
  ]
  if (paragraphs) {
    fields.push(
      defineField({
        name: 'paragraphSpacing',
        title: 'Paragraph spacing',
        type: 'string',
        options: radio([
          {title: 'None', value: 'none'},
          {title: 'Small', value: 'small'},
          {title: 'Normal', value: 'normal'},
          {title: 'Large', value: 'large'},
        ]),
        initialValue: 'normal',
      }),
    )
  }
  return fields
}
