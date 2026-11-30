import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Patra',

  projectId: 'rup8b1ow',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev.filter((template) => template.id !== 'newsletter'),
      {
        id: 'newsletter-email',
        title: 'Email',
        schemaType: 'newsletter',
        value: {kind: 'email', status: 'draft'},
      },
      {
        id: 'newsletter-template',
        title: 'Template',
        schemaType: 'newsletter',
        value: {kind: 'template'},
      },
    ],
  },
})
