import {defineField, defineType} from 'sanity'
import {SplitVerticalIcon} from '@sanity/icons/SplitVertical'
import {RemoveIcon} from '@sanity/icons/Remove'
import {ExpandIcon} from '@sanity/icons/Expand'
import {
  blockGroups,
  colorField,
  htmlField,
  inGroup,
  layerFlagFields,
  stripHtml,
  uploadedImageField,
  urlField, fontField,
} from '../objects/shared'

export const columnsBlock = defineType({
  name: 'columnsBlock',
  title: 'Columns',
  type: 'object',
  icon: SplitVerticalIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      htmlField('left', 'Left column'),
      htmlField('right', 'Right column'),
      uploadedImageField('rightImageAsset', 'Right column image'),
      urlField('rightImage', 'Right column hosted image URL'),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'variant',
        title: 'Style',
        type: 'string',
        options: {
          list: [
            {title: 'Plain', value: 'plain'},
            {title: 'Card', value: 'card'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'plain',
      }),
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {left: 'left', right: 'right'},
    prepare: ({left, right}) => ({title: stripHtml(left) || stripHtml(right) || 'Columns', subtitle: 'Columns'}),
  },
})

export const dividerBlock = defineType({
  name: 'dividerBlock',
  title: 'Divider',
  type: 'object',
  icon: RemoveIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('style', [
      defineField({
        name: 'style',
        title: 'Line',
        type: 'string',
        options: {
          list: [
            {title: 'Solid', value: 'solid'},
            {title: 'Dashed', value: 'dashed'},
            {title: 'Dotted', value: 'dotted'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'solid',
      }),
      colorField('color', 'Color'),
    ]),
    ...layerFlagFields,
  ],
  preview: {
    select: {style: 'style'},
    prepare: ({style}) => ({title: 'Divider', subtitle: style || 'solid'}),
  },
})

export const spacerBlock = defineType({
  name: 'spacerBlock',
  title: 'Spacer',
  type: 'object',
  icon: ExpandIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('style', [
      defineField({
        name: 'height',
        title: 'Height (px)',
        type: 'number',
        options: {list: [8, 12, 16, 24, 32, 48, 64]},
        initialValue: 12,
      }),
    ]),
    ...layerFlagFields,
  ],
  preview: {
    select: {height: 'height'},
    prepare: ({height}) => ({title: 'Spacer', subtitle: `${height ?? 12}px`}),
  },
})

