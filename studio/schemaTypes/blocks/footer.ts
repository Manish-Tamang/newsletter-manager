import {defineArrayMember, defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'
import {ShareIcon} from '@sanity/icons/Share'
import {DocumentIcon} from '@sanity/icons/Document'
import {alignmentField, blockGroups, colorField, inGroup, layerFlagFields, urlField, fontField} from '../objects/shared'

export const linksBlock = defineType({
  name: 'linksBlock',
  title: 'Links',
  type: 'object',
  icon: LinkIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({
        name: 'items',
        title: 'Links',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'linkItem',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({name: 'label', title: 'Label', type: 'string'}),
              urlField('url', 'URL'),
            ],
            preview: {select: {title: 'label', subtitle: 'url'}},
          }),
        ],
      }),
    ]),
    ...inGroup('style', [alignmentField()]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {items: 'items'},
    prepare: ({items}) => ({
      title: (items ?? []).map((item: {label?: string}) => item.label).filter(Boolean).join(' · ') || 'Links',
      subtitle: 'Links',
    }),
  },
})

export const socialsBlock = defineType({
  name: 'socialsBlock',
  title: 'Socials',
  type: 'object',
  icon: ShareIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({
        name: 'links',
        title: 'Networks',
        type: 'array',
        of: [
          defineArrayMember({
            name: 'socialLink',
            title: 'Network',
            type: 'object',
            fields: [
              defineField({
                name: 'platform',
                title: 'Network',
                type: 'string',
                options: {
                  list: [
                    {title: 'Facebook', value: 'facebook'},
                    {title: 'X / Twitter', value: 'twitter'},
                    {title: 'Instagram', value: 'instagram'},
                    {title: 'LinkedIn', value: 'linkedin'},
                    {title: 'YouTube', value: 'youtube'},
                    {title: 'Website', value: 'website'},
                  ],
                },
                validation: (rule) => rule.required(),
              }),
              urlField('url', 'URL'),
              defineField({name: 'enabled', title: 'Show', type: 'boolean', initialValue: true}),
            ],
            preview: {
              select: {platform: 'platform', url: 'url', enabled: 'enabled'},
              prepare: ({platform, url, enabled}) => ({
                title: platform || 'Network',
                subtitle: `${enabled === false ? 'Off · ' : ''}${url || ''}`,
              }),
            },
          }),
        ],
      }),
    ]),
    ...inGroup('style', [
      defineField({
        name: 'iconSize',
        title: 'Icon size (px)',
        type: 'number',
        options: {list: [16, 20, 24, 28], layout: 'radio', direction: 'horizontal'},
        initialValue: 16,
      }),
      colorField('iconColor', 'Icon color'),
      alignmentField(),
    ]),
    ...layerFlagFields,
  ],
  preview: {
    select: {links: 'links'},
    prepare: ({links}) => ({
      title: `${(links ?? []).filter((link: {enabled?: boolean}) => link.enabled !== false).length} networks`,
      subtitle: 'Socials',
    }),
  },
})

export const footerBlock = defineType({
  name: 'footerBlock',
  title: 'Footer',
  type: 'object',
  icon: DocumentIcon,
  groups: blockGroups,
  fields: [
    ...inGroup('content', [
      defineField({name: 'text', title: 'Note', type: 'text', rows: 2}),
      defineField({name: 'companyName', title: 'Company', type: 'string'}),
      defineField({name: 'address', title: 'Address', type: 'string'}),
      urlField('unsubscribeUrl', 'Unsubscribe link'),
    ]),
    ...inGroup('style', [colorField('backgroundColor', 'Background'), colorField('textColor', 'Text'), alignmentField()]),
    ...inGroup('style', [fontField()]),
    ...layerFlagFields,
  ],
  preview: {
    select: {companyName: 'companyName'},
    prepare: ({companyName}) => ({title: companyName || 'Footer', subtitle: 'Footer'}),
  },
})
