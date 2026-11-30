import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'
import {SquareIcon} from '@sanity/icons/Square'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  alignmentField,
  blockGroups,
  colorField,
  htmlField,
  inGroup,
  layerFlagFields,
  stripHtml,
  uploadedImageField,
  urlField, fontField,
} from '../objects/shared'

const WASH_OPTIONS = [
  {title: 'Sky', value: 'sky'},
  {title: 'Meadow', value: 'meadow'},
  {title: 'Iris', value: 'iris'},
  {title: 'Dawn', value: 'dawn'},
]

export const imageBlock = defineType({
  name: 'imageBlock',
  title: 'Image',
  type: 'object',
  icon: ImageIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      uploadedImageField('image', 'Image'),
      urlField('src', 'Hosted image URL'),
      defineField({name: 'alt', title: 'Alt text', type: 'string'}),
      urlField('linkUrl', 'Link'),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'width',
        title: 'Width',
        type: 'string',
        options: {
          list: [
            {title: '42%', value: 'small'},
            {title: '72%', value: 'medium'},
            {title: 'Full', value: 'full'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'full',
      }),
      defineField({
        name: 'radius',
        title: 'Corners',
        type: 'number',
        options: {
          list: [
            {title: 'Square', value: 0},
            {title: 'Soft', value: 8},
            {title: 'Round', value: 12},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 8,
      }),
      alignmentField(),
    ]),
    ...layerFlagFields,
  ],
  preview: {
    select: {alt: 'alt', media: 'image', src: 'src'},
    prepare: ({alt, media, src}) => ({title: alt || src || 'Image', subtitle: 'Image', media}),
  },
})

export const bannerBlock = defineType({
  name: 'bannerBlock',
  title: 'Banner',
  type: 'object',
  icon: SquareIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'eyebrow', title: 'Label', type: 'string'}),
      defineField({name: 'title', title: 'Title', type: 'string'}),
      defineField({name: 'subtitle', title: 'Body', type: 'string'}),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'fill',
        title: 'Background',
        type: 'string',
        options: {list: [...WASH_OPTIONS, {title: 'Solid color', value: 'solid'}]},
        initialValue: 'sky',
      }),
      {
        ...colorField('backgroundColor', 'Solid color'),
        hidden: ({parent}: {parent?: {fill?: string}}) => Boolean(parent?.fill && parent.fill !== 'solid'),
      },
      colorField('titleColor', 'Title color'),
      colorField('subtitleColor', 'Body color'),
      defineField({name: 'showMark', title: 'Accent mark', type: 'boolean', initialValue: false}),
      {
        ...colorField('markColor', 'Mark color'),
        hidden: ({parent}: {parent?: {showMark?: boolean}}) => !parent?.showMark,
      },
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {title: 'title', eyebrow: 'eyebrow'},
    prepare: ({title, eyebrow}) => ({title: title || 'Banner', subtitle: eyebrow ? `Banner · ${eyebrow}` : 'Banner'}),
  },
})

export const cardBlock = defineType({
  name: 'cardBlock',
  title: 'Card',
  type: 'object',
  icon: ThLargeIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'title', title: 'Title', type: 'string'}),
      htmlField('body', 'Body'),
      defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
      urlField('buttonUrl', 'Button link'),
      uploadedImageField('image', 'Image'),
      urlField('imageUrl', 'Hosted image URL'),
      defineField({name: 'imageAlt', title: 'Image alt text', type: 'string'}),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'buttonVariant',
        title: 'Button variant',
        type: 'string',
        options: {
          list: [
            {title: 'Filled', value: 'filled'},
            {title: 'Outline', value: 'outline'},
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'outline',
      }),
      colorField('buttonColor', 'Button color'),
      defineField({
        name: 'radius',
        title: 'Corners (px)',
        type: 'number',
        initialValue: 4,
        validation: (rule) => rule.min(0).max(24).integer(),
      }),
      defineField({
        name: 'placeholder',
        title: 'Placeholder when there is no image',
        type: 'string',
        options: {list: WASH_OPTIONS},
        initialValue: 'iris',
      }),
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {title: 'title', body: 'body', media: 'image'},
    prepare: ({title, body, media}) => ({title: title || 'Card', subtitle: stripHtml(body) || 'Card', media}),
  },
})
