import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemas'
import { structure } from './sanity/deskStructure'
import './sanity/styles/tooltip.css'
import { StudioStyles } from './sanity/components/StudioStyles'
import { ComponentType } from 'react'

interface StudioLayoutProps {
  children: React.ReactNode
}

const StudioLayout: ComponentType<StudioLayoutProps> = ({ children }) => (
  <>
    <StudioStyles />
    {children}
  </>
)

export default defineConfig({
  name: 'default',
  title: 'Blog CMS',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  basePath: '/studio',

  plugins: [
    deskTool({
      structure
    }),
    visionTool()
  ],

  schema: {
    types: schemaTypes,
  },

  studio: {
    components: {
      layout: StudioLayout
    },
  },
}) 