import { defineType, DocumentActionComponent, DocumentActionsContext } from 'sanity'
import deleteCategoryAction from '../actions/deleteCategory'

export default defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  validation: Rule => 
    Rule.custom(async (_, context) => {
      const {getClient} = context
      const client = getClient({apiVersion: '2024-03-19'})
      
      try {
        const query = `count(*[_type == "category" && !(_id in path("drafts.**"))])`
        const totalCategories = await client.fetch(query)
        const documentId = context.document?._id || ''
        const isNewDocument = !documentId || documentId.startsWith('drafts.')
        const effectiveTotal = isNewDocument ? totalCategories + 1 : totalCategories
        
        return effectiveTotal <= 6 || 'Oops, The Categories are limit to 6 only :('
      } catch (error) {
        console.error('Validation error:', error)
        return true
      }
    }),
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }
  ],
  preview: {
    select: {
      title: 'title'
    },
    prepare({title}) {
      return {
        title,
        subtitle: 'Category'
      }
    }
  },
  actions: (prev: DocumentActionComponent[], context: DocumentActionsContext) => {
    // Filter out the default delete action
    const filteredActions = prev.filter((action: DocumentActionComponent) => action.action !== 'delete')
    // Add our custom delete action
    return [...filteredActions, deleteCategoryAction]
  }
}) as const 