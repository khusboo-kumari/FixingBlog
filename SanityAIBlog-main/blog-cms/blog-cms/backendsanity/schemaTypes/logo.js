export default {
  name: 'logo',
  title: 'Logo',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Logo Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Logo Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Alternative text for accessibility',
    },
    {
      name: 'link',
      title: 'Logo Link',
      type: 'url',
      description: 'Optional URL the logo should link to',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
} 