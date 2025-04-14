import { type DocumentActionProps, SanityClient } from 'sanity'

interface ActionResult {
  type: string;
  message: string;
}

interface ExtendedDocumentActionProps extends Omit<DocumentActionProps, 'onComplete'> {
  onComplete: (result: ActionResult) => void;
  getClient: (options: {apiVersion: string}) => SanityClient;
}

export default function deleteCategoryAction(props: ExtendedDocumentActionProps) {
  const { draft, published, getClient } = props

  if (!published && !draft) return null

  return {
    label: 'Delete References First',
    tone: 'critical',
    onHandle: async () => {
      try {
        const categoryId = published?._id || draft?._id
        if (!categoryId) {
          throw new Error('No category ID found')
        }

        const client = getClient({apiVersion: '2024-03-19'})

        // Find the specific document that references this category
        const query = `*[references($categoryId)] {
          _id,
          _type,
          _rev
        }`
        const referencingDocs = await client.fetch(query, { categoryId })

        if (referencingDocs.length === 0) {
          // If no references exist, delete the category
          await client.delete(categoryId)
          props.onComplete({
            type: 'success',
            message: 'Category deleted successfully'
          })
          return
        }

        // Create patches to remove category references
        const transaction = client.transaction()

        for (const doc of referencingDocs) {
          console.log('Removing reference from:', doc._id)
          
          // Create a patch to remove the category reference
          transaction.patch(doc._id, {
            // Remove any references to this category
            unset: ['category'],
            // If there's a categories array, filter out this category
            set: {
              categories: [] // Reset categories array
            }
          })
        }

        // Commit the transaction to remove references
        await transaction.commit()

        props.onComplete({
          type: 'success',
          message: 'References removed. Please try deleting the category again.'
        })

      } catch (err) {
        console.error('Failed to remove references:', err)
        props.onComplete({
          type: 'error',
          message: 'Failed to remove references. Please try again.'
        })
      }
    }
  }
} 