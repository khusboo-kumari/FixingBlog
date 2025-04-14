import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'logo',
  title: 'Logo',
  type: 'document',
  validation: Rule => 
    Rule.custom(async (_, context) => {
      const {getClient} = context
      const client = getClient({apiVersion: '2024-03-19'})
      
      try {
        const query = `count(*[_type == "logo" && !(_id in path("drafts.**"))])`
        const totalLogos = await client.fetch(query)
        const documentId = context.document?._id || ''
        const isNewDocument = !documentId || documentId.startsWith('drafts.')
        const effectiveTotal = isNewDocument ? totalLogos + 1 : totalLogos
        
        return effectiveTotal <= 1 || 'Only one logo is allowed. Please delete the existing logo first.'
      } catch (error) {
        console.error('Validation error:', error)
        return true
      }
    }),
  fields: [
    defineField({
      name: 'title',
      title: 'Logo Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Logo Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Alternative text for accessibility',
    }),
    defineField({
      name: 'link',
      title: 'Logo Link',
      type: 'url',
      description: 'Optional URL the logo should link to',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})