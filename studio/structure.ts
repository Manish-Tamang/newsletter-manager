import type {StructureResolver} from 'sanity/structure'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {ImagesIcon} from '@sanity/icons/Images'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Patra')
    .items([
      S.listItem()
        .title('Emails')
        .icon(EnvelopeIcon)
        .child(
          S.documentTypeList('newsletter')
            .title('Emails')
            .filter('_type == "newsletter" && kind != "template"')
            .initialValueTemplates([S.initialValueTemplateItem('newsletter-email')]),
        ),
      S.listItem()
        .title('Templates')
        .icon(DocumentsIcon)
        .child(
          S.documentTypeList('newsletter')
            .title('Templates')
            .filter('_type == "newsletter" && kind == "template"')
            .initialValueTemplates([S.initialValueTemplateItem('newsletter-template')]),
        ),
      S.divider(),
      S.documentTypeListItem('media').title('Media').icon(ImagesIcon),
    ])
