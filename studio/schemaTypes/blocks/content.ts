import {defineArrayMember, defineField, defineType} from 'sanity'
import {TextIcon} from '@sanity/icons/Text'
import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {UlistIcon} from '@sanity/icons/Ulist'
import {LaunchIcon} from '@sanity/icons/Launch'
import {CommentIcon} from '@sanity/icons/Comment'
import {TagIcon} from '@sanity/icons/Tag'
import {
  alignmentField,
  blockGroups,
  colorField,
  htmlField,
  inGroup,
  layerFlagFields,
  stripHtml,
  urlField, fontField, textStyleFields,
} from '../objects/shared'

export const headingBlock = defineType({
  name: 'headingBlock',
  title: 'Heading',
  type: 'object',
  icon: BlockElementIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [htmlField('content', 'Heading')]),
    ...inGroup('style', [
      defineField({
        name: 'level',
        title: 'Size',
        type: 'number',
        options: {
          list: [
            {title: 'Large (H1)', value: 1},
            {title: 'Medium (H2)', value: 2},
            {title: 'Small (H3)', value: 3},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 1,
      }),
      alignmentField(),
      colorField('color', 'Color'),
    ]),
    ...inGroup('style', [fontField(), ...textStyleFields({paragraphs: false})]),
    ...layerFlagFields,
  ],
  preview: {
    select: {content: 'content', level: 'level'},
    prepare: ({content, level}) => ({title: stripHtml(content) || 'Heading', subtitle: `Heading ${level ?? 1}`}),
  },
})

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  icon: TextIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [htmlField('content', 'Text')]),
    ...inGroup('style', [
      defineField({
        name: 'size',
        title: 'Size',
        type: 'string',
        options: {
          list: [
            {title: 'Small', value: 'small'},
            {title: 'Body', value: 'body'},
            {title: 'Large', value: 'large'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'body',
      }),
      alignmentField(),
      colorField('color', 'Color'),
    ]),
    ...inGroup('style', [fontField(), ...textStyleFields({paragraphs: true})]),
    ...layerFlagFields,
  ],
  preview: {
    select: {content: 'content'},
    prepare: ({content}) => ({title: stripHtml(content) || 'Text', subtitle: 'Text'}),
  },
})

export const listBlock = defineType({
  name: 'listBlock',
  title: 'List',
  type: 'object',
  icon: UlistIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({
        name: 'items',
        title: 'Items',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'listItem',
            title: 'Item',
            type: 'object',
            fields: [htmlField('content', 'Item')],
            preview: {
              select: {content: 'content'},
              prepare: ({content}) => ({title: stripHtml(content) || 'Item'}),
            },
          }),
        ],
      }),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'style',
        title: 'Markers',
        type: 'string',
        options: {
          list: [
            {title: 'Bullets', value: 'bullet'},
            {title: 'Numbers', value: 'number'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'bullet',
      }),
      colorField('markerColor', 'Marker color'),
      alignmentField(),
    ]),
    ...inGroup('style', [fontField(), ...textStyleFields({paragraphs: false})]),
    ...layerFlagFields,
  ],
  preview: {
    select: {items: 'items'},
    prepare: ({items}) => ({title: `${items?.length ?? 0} items`, subtitle: 'List'}),
  },
})

export const buttonBlock = defineType({
  name: 'buttonBlock',
  title: 'Button',
  type: 'object',
  icon: LaunchIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required()}),
      urlField('url', 'Link'),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'variant',
        title: 'Variant',
        type: 'string',
        options: {
          list: [
            {title: 'Filled', value: 'filled'},
            {title: 'Outline', value: 'outline'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'filled',
      }),
      defineField({
        name: 'borderRadius',
        title: 'Corners',
        type: 'string',
        options: {
          list: [
            {title: 'Square', value: 'none'},
            {title: 'Small', value: 'small'},
            {title: 'Medium', value: 'medium'},
            {title: 'Large', value: 'large'},
            {title: 'Pill', value: 'full'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'full',
      }),
      defineField({
        name: 'size',
        title: 'Size',
        type: 'string',
        options: {
          list: [
            {title: 'Small', value: 'small'},
            {title: 'Medium', value: 'medium'},
            {title: 'Large', value: 'large'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'medium',
      }),
      defineField({
        name: 'width',
        title: 'Width',
        type: 'string',
        options: {
          list: [
            {title: 'Fit to label', value: 'auto'},
            {title: 'Full width', value: 'full'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'auto',
      }),
      colorField('color', 'Color'),
      alignmentField(),
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {label: 'label', url: 'url'},
    prepare: ({label, url}) => ({title: label || 'Button', subtitle: url || 'Button'}),
  },
})

export const calloutBlock = defineType({
  name: 'calloutBlock',
  title: 'Callout',
  type: 'object',
  icon: CommentIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      htmlField('content', 'Content'),
      defineField({
        name: 'mono',
        title: 'Code style',
        type: 'boolean',
        description: 'Monospace, spaced out. Good for sign-in codes.',
        initialValue: false,
      }),
    ]),
    ...inGroup('style', [
      colorField('backgroundColor', 'Background'),
      colorField('textColor', 'Text'),
      defineField({
        name: 'radius',
        title: 'Corners (px)',
        type: 'number',
        initialValue: 4,
        validation: (rule) => rule.min(0).max(24).integer(),
      }),
      alignmentField(),
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {content: 'content'},
    prepare: ({content}) => ({title: stripHtml(content) || 'Callout', subtitle: 'Callout'}),
  },
})

export const metaBlock = defineType({
  name: 'metaBlock',
  title: 'Meta',
  type: 'object',
  icon: TagIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'label', title: 'Label', type: 'string'}),
      defineField({name: 'value', title: 'Value', type: 'string'}),
      urlField('valueUrl', 'Value link'),
    ]),
    ...inGroup('style', [alignmentField()]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {label: 'label', value: 'value'},
    prepare: ({label, value}) => ({title: [label, value].filter(Boolean).join(': ') || 'Meta', subtitle: 'Meta'}),
  },
})
