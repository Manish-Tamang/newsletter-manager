import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'

export const media = defineType({
  name: 'media',
  title: 'Media',
  type: 'document',
  icon: ImagesIcon,
  description: 'Images for your emails: logos, product shots, banners.',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (rule) => rule.warning().required(),
        }),
      ],
    }),
    defineField({
      name: 'usage',
      title: 'Used for',
      type: 'string',
      options: {
        list: [
          {title: 'Logo', value: 'logo'},
          {title: 'Photo', value: 'photo'},
          {title: 'Illustration', value: 'illustration'},
          {title: 'Icon', value: 'icon'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
  ],
  preview: {
    select: {title: 'title', usage: 'usage', media: 'image'},
    prepare: ({title, usage, media}) => ({title, subtitle: usage, media}),
  },
})
