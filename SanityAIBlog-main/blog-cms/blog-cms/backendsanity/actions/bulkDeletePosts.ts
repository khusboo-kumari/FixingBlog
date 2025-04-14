import { type DocumentActionProps, SanityClient } from 'sanity'

interface ActionResult {
  type: string;
  message: string;
}

interface ExtendedDocumentActionProps extends Omit<DocumentActionProps, 'onComplete'> {
  onComplete: (result: ActionResult) => void;
  getClient: (options: {apiVersion: string}) => SanityClient;
}

export default function bulkDeleteAction(props: ExtendedDocumentActionProps) {
  const { getClient } = props

  return {
    label: 'Bulk Delete Selected',
    tone: 'critical',
    onHandle: async () => {
      try {
        const client = getClient({apiVersion: '2024-03-19'})

        // Get all selected documents
        const selectedDocuments = props.selectedDocuments || []

        if (selectedDocuments.length === 0) {
          props.onComplete({
            type: 'info',
            message: 'Please select posts to delete first'
          })
          return
        }

        const transaction = client.transaction()

        // Delete each selected document and its assets
        for (const doc of selectedDocuments) {
          // If the post has an image, delete it first
          if (doc.mainImage?.asset?._ref) {
            transaction.delete(doc.mainImage.asset._ref)
          }
          transaction.delete(doc._id)
        }

        // Commit all deletions
        await transaction.commit()

        props.onComplete({
          type: 'success',
          message: `Successfully deleted ${selectedDocuments.length} posts`
        })

      } catch (err) {
        console.error('Bulk delete failed:', err)
        props.onComplete({
          type: 'error',
          message: err instanceof Error ? err.message : 'Failed to delete selected posts'
        })
      }
    }
  }
} 