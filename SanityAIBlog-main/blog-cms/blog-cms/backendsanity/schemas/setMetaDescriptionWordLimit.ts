import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'setMetaDescriptionWordLimit',
  title: 'Set Meta Description Word Limit',
  type: 'document',
  fields: [
    defineField({
      name: 'minWords',
      title: 'Minimum Words',
      type: 'number',
      validation: (Rule) => Rule.required().min(1)
    }),
    defineField({
      name: 'maxWords',
      title: 'Maximum Words',
      type: 'number',
      validation: (Rule) => Rule.required().min(1)
    })
  ],
  preview: {
    select: {
      min: 'minWords',
      max: 'maxWords'
    },
    prepare(selection) {
      const {min, max} = selection
      return {
        title: `${min}-${max} words`
      }
    }
  }
}) 