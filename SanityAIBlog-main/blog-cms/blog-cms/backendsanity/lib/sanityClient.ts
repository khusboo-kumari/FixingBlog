import { createClient } from '@sanity/client'
import OpenAI from 'openai'

// Create a client with credentials
export const sanityClient = createClient({
  projectId: 'w13yoxnx',
  dataset: 'blog',
  apiVersion: '2024-03-14',
  token: 'skTu3lm4LDUyDKS6efGbD7iPFIOX2DabdGVuWh8zd8P0bNkeqLH6fnDgMwueUdug6JyyAxUkLi6agNC1oz6qe6ZfrsqYttRD6oBllUU7ApXW9uAYiaeVYxikKLcJOjaMM4TQQrRLGW02iTcNcwtOtqHtKRZ7xVwHdDazPnzJaFXmlI4raNOl',
  useCdn: false,
  ignoreBrowserTokenWarning: true
})

// Create OpenAI client with browser support
export const openai = new OpenAI({
  apiKey: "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",
  dangerouslyAllowBrowser: true // Enable browser support
})

// Export client as an alias for backward compatibility
export const client = sanityClient

// This token has the following permissions:
// - Read documents
// - Create documents
// - Update documents
// - Delete documents
// - Create assets
// - Update assets
// - Delete assets 