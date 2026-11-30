import {defineArrayMember, defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {emailBlockTypes} from '../blocks'

const BLOCK_GROUPS = [
  {name: 'brand', title: 'Brand', of: ['logoBlock', 'headerBlock']},
  {
    name: 'content',
    title: 'Content',
    of: ['headingBlock', 'textBlock', 'listBlock', 'buttonBlock', 'calloutBlock', 'metaBlock'],
  },
  {name: 'media', title: 'Media', of: ['imageBlock', 'bannerBlock', 'cardBlock']},
  {name: 'layout', title: 'Layout', of: ['columnsBlock', 'dividerBlock', 'spacerBlock']},
  {name: 'footer', title: 'Footer', of: ['linksBlock', 'socialsBlock', 'footerBlock']},
]

export const newsletter = defineType({
  name: 'newsletter',
  title: 'Newsletter email',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    {name: 'letter', title: 'Letter', default: true},
    {name: 'design', title: 'Design'},
    {name: 'delivery', title: 'Delivery'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Internal name. Subscribers see the subject, not this.',
      group: 'letter',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      group: 'letter',
      options: {
        list: [
          {title: 'Email', value: 'email'},
          {title: 'Template', value: 'template'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'email',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subject',
      title: 'Subject line',
      type: 'string',
      group: 'letter',
      validation: (rule) => rule.max(120).warning('Long subjects get cut off in most inboxes'),
    }),
    defineField({
      name: 'previewText',
      title: 'Preview text',
      type: 'string',
      description: 'The grey line shown after the subject in the inbox.',
      group: 'letter',
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: 'blocks',
      title: 'Blocks',
      type: 'array',
      group: 'letter',
      description: 'The email, top to bottom. Each item is one layer in the Patra editor.',
      of: emailBlockTypes.map((block) => defineArrayMember({type: block.name})),
      options: {
        insertMenu: {
          groups: BLOCK_GROUPS,
          views: [{name: 'list'}],
        },
      },
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'emailTheme',
      group: 'design',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'delivery',
      options: {
        list: [
          {title: 'Draft', value: 'draft'},
          {title: 'Scheduled', value: 'scheduled'},
          {title: 'Sent', value: 'sent'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'draft',
      hidden: ({document}) => document?.kind === 'template',
    }),
    defineField({
      name: 'fromEmail',
      title: 'From address',
      type: 'string',
      group: 'delivery',
      validation: (rule) => rule.email(),
      hidden: ({document}) => document?.kind === 'template',
    }),
    defineField({
      name: 'scheduledFor',
      title: 'Scheduled for',
      type: 'datetime',
      group: 'delivery',
      hidden: ({document}) => document?.status !== 'scheduled',
    }),
    defineField({
      name: 'sentAt',
      title: 'Sent at',
      type: 'datetime',
      group: 'delivery',
      readOnly: true,
      hidden: ({document}) => document?.status !== 'sent',
    }),
    defineField({
      name: 'campaignId',
      title: 'App campaign ID',
      type: 'number',
      description: 'The matching campaign in the Patra app database, if any.',
      group: 'delivery',
      readOnly: true,
    }),
    defineField({
      name: 'renderedHtml',
      title: 'Rendered HTML',
      type: 'text',
      rows: 6,
      description: 'Snapshot of the HTML the app last generated from these blocks. Written by the app.',
      group: 'delivery',
      readOnly: true,
    }),
  ],
  orderings: [
    {title: 'Recently edited', name: 'updatedDesc', by: [{field: '_updatedAt', direction: 'desc'}]},
    {title: 'Title', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', subject: 'subject', kind: 'kind', status: 'status'},
    prepare: ({title, subject, kind, status}) => ({
      title: title || 'Untitled email',
      subtitle: [kind === 'template' ? 'Template' : status ? status[0].toUpperCase() + status.slice(1) : 'Draft', subject]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
