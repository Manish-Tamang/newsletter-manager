import {defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'
import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {
  alignmentField,
  blockGroups,
  colorField,
  inGroup,
  layerFlagFields,
  uploadedImageField,
  urlField, fontField,
} from '../objects/shared'

export const logoBlock = defineType({
  name: 'logoBlock',
  title: 'Logo',
  type: 'object',
  icon: HomeIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      uploadedImageField('image', 'Logo image'),
      urlField('src', 'Hosted logo URL'),
      defineField({name: 'alt', title: 'Alt text', type: 'string', initialValue: 'Logo'}),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'width',
        title: 'Width (px)',
        type: 'number',
        initialValue: 120,
        validation: (rule) => rule.min(40).max(240).integer(),
      }),
      alignmentField(),
      defineField({name: 'showRule', title: 'Accent rule under the logo', type: 'boolean', initialValue: false}),
      colorField('ruleColor', 'Rule color'),
    ]),
    ...layerFlagFields,
  ],
  preview: {
    select: {alt: 'alt', media: 'image'},
    prepare: ({alt, media}) => ({title: alt || 'Logo', subtitle: 'Logo', media}),
  },
})

export const headerBlock = defineType({
  name: 'headerBlock',
  title: 'Masthead',
  type: 'object',
  icon: SplitHorizontalIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'title', title: 'Title', type: 'string'}),
      defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
      uploadedImageField('logo', 'Logo image'),
      urlField('logoUrl', 'Hosted logo URL'),
      defineField({name: 'showDate', title: 'Show date', type: 'boolean', initialValue: false}),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'logoWidth',
        title: 'Logo width (px)',
        type: 'number',
        initialValue: 120,
        validation: (rule) => rule.min(40).max(240).integer(),
      }),
      colorField('backgroundColor', 'Background'),
      colorField('textColor', 'Text'),
      alignmentField(),
    ]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {title: 'title', media: 'logo'},
    prepare: ({title, media}) => ({title: title || 'Masthead', subtitle: 'Masthead', media}),
  },
})
