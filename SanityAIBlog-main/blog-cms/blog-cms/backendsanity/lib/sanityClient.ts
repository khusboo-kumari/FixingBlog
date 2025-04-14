import { createClient } from '@sanity/client';
import OpenAI from 'openai';

// Initialize Sanity Client
export const sanityClient = createClient({
  projectId: 'w13yoxnx',
  dataset: 'production',
  apiVersion: '2025-02-07',
  token: 'skTu3lm4LDUyDKS6efGbD7iPFIOX2DabdGVuWh8zd8P0bNkeqLH6fnDgMwueUdug6JyyAxUkLi6agNC1oz6qe6ZfrsqYttRD6oBllUU7ApXW9uAYiaeVYxikKLcJOjaMM4TQQrRLGW02iTcNcwtOtqHtKRZ7xVwHdDazPnzJaFXmlI4raNOl',
  useCdn: false,
  perspective: 'raw'
});

// Initialize OpenAI
export const openai = new OpenAI({
  apiKey: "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",
  dangerouslyAllowBrowser: true
}); 