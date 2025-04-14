import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import structure from './structure'

export default defineConfig({
  name: 'default',
  title: 'Blog CMS',
  
  projectId: 'w13yoxnx',
  dataset: 'production',
  basePath: '/studio',
  apiVersion: '2025-02-07',

  plugins: [
    deskTool({
      structure
    }),
    visionTool()
  ],

  schema: {
    types: schemaTypes,
  }
}) 