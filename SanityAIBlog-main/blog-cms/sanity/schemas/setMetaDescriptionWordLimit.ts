export default {
  name: 'setMetaDescriptionWordLimit',
  title: 'Set Meta Description Word Limit',
  type: 'document',
  fields: [
    {
      name: 'minWords',
      title: 'Minimum Words',
      type: 'number',
      validation: Rule => Rule.required().min(1)
    },
    {
      name: 'maxWords',
      title: 'Maximum Words',
      type: 'number',
      validation: Rule => Rule.required().min(1)
    }
  ],
  preview: {
    select: {
      min: 'minWords',
      max: 'maxWords'
    },
    prepare({ min, max }) {
      return {
        title: `${min}-${max}`
      }
    }
  }
} 