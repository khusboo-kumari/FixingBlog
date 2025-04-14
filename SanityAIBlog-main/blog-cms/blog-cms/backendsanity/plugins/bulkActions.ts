import { definePlugin } from 'sanity'

export const bulkActionsPlugin = definePlugin({
  name: 'bulk-actions',
  document: {
    // Enable bulk actions for posts
    actions: (prev, context) => {
      if (context.schemaType !== 'post') {
        return prev
      }

      return [
        ...prev,
        {
          name: 'bulk-delete',
          label: 'Delete Selected',
          onHandle: async (props) => {
            const { client, selectedDocumentIds } = props

            if (!selectedDocumentIds?.length) {
              return
            }

            try {
              // Create a transaction
              const transaction = client.transaction()

              // Add delete operations for each selected document
              for (const documentId of selectedDocumentIds) {
                // First get the document to check for images
                const doc = await client.getDocument(documentId)
                
                // If the post has an image, delete it first
                if (doc?.mainImage?.asset?._ref) {
                  transaction.delete(doc.mainImage.asset._ref)
                }
                
                // Delete the document
                transaction.delete(documentId)
              }

              // Commit all deletions
              await transaction.commit()

              // Show success message
              props.onComplete({
                type: 'success',
                message: `Successfully deleted ${selectedDocumentIds.length} posts`
              })
            } catch (err) {
              // Show error message
              console.error('Bulk delete failed:', err)
              props.onComplete({
                type: 'error',
                message: err instanceof Error ? err.message : 'Failed to delete selected posts'
              })
            }
          }
        }
      ]
    }
  }
}) 