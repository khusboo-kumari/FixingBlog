import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-04-04',
  useCdn: false,
  perspective: 'published',
  stega: {
    enabled: false
  }
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Helper to fetch all posts
export async function getAllPosts() {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc, _createdAt desc) {
      _id,
      title,
      excerpt,
      "mainImage": mainImage.asset->url,
      publishedAt,
      categories[]->{title},
      author->{name}
    }`,
    {},
    {
      cache: 'no-store'
    }
  )
}

// Helper to fetch a single post
export async function getPost(slug: string) {
  return client.fetch(`
    *[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      content,
      mainImage,
      publishedAt,
      author->{
        name,
        image
      },
      categories[]->{
        title
      }
    }
  `, { slug })
}

// Helper to fetch posts by category
export async function getPostsByCategory(category: string) {
  const normalizedCategory = decodeURIComponent(category)
    .trim()
    .toLowerCase()
    .replace(/%20/g, ' '); // Handle URL-encoded spaces

  return client.fetch(
    `*[_type == "post" && count((categories[]->title)[lower(@) match $category]) > 0] | order(publishedAt desc) {
      _id,
      title,
      excerpt,
      "mainImage": mainImage.asset->url,
      publishedAt,
      categories[]->{title},
      author->{name}
    }`,
    { 
      category: normalizedCategory
    },
    {
      cache: 'no-store'
    }
  )
}

export async function getAllCategories() {
  return client.fetch(
    `*[_type == "category"] {
      title,
      description
    }`,
    {},
    {
      cache: 'no-store'
    }
  )
}

interface Category {
  _id: string;
  title: string;
  _type: string;
}

export async function getPostById(id: string) {
  if (!id) {
    throw new Error('Post ID is required');
  }
  try {
    console.log('Sanity: Fetching post with ID:', id);
    
    // Get the post with all necessary fields
    const post = await client.fetch(
      `*[_type == "post" && _id == $id][0] {
        _id,
        title,
        excerpt,
        "mainImage": mainImage.asset->url,
        publishedAt,
        categories[]->{
          _id,
          title
        },
        body,
        content,
        metaText,
        metaDescription,
        blogText,
        blogMetaText,
        description,
        author->{name}
      }`,
      { id },
      {
        cache: 'no-store'
      }
    );
    
    if (!post) {
      console.log('Sanity: No post found with ID:', id);
      return null;
    }

    // Define types for Sanity content blocks
    interface BlockChild {
      _type: string;
      text?: string;
      // Add other possible properties as needed
    }

    interface ContentBlock {
      _type: string;
      children?: BlockChild[];
      // Add other possible properties as needed
    }

    // Extract text from the body field if it exists and has block content
    let extractedBlogText = '';
    if (post.body && Array.isArray(post.body)) {
      extractedBlogText = post.body
        .filter((block: ContentBlock) => block._type === 'block')
        .map((block: ContentBlock) => 
          (block.children || [])
            .filter((child: BlockChild) => child._type === 'span')
            .map((span: BlockChild) => span.text || '')
            .join('')
        )
        .join('\n\n');
    }

    // Use all possible field variations to ensure content is found
    const processedPost = {
      ...post,
      // Use blogText if available, otherwise use extracted text from body
      blogText: post.blogText || extractedBlogText || '',
      // Use metaDescription or description field 
      metaDescription: post.metaDescription || post.description || '',
      // Make sure categories is an array
      categories: Array.isArray(post.categories) ? post.categories : []
    };

    // Log the fetched and processed data for debugging
    console.log('Sanity: Post processed with content:', {
      id: processedPost._id,
      title: processedPost.title,
      hasCategories: Array.isArray(processedPost.categories) && processedPost.categories.length > 0,
      hasMetaText: !!processedPost.metaText,
      metaTextSample: processedPost.metaText?.substring(0, 30),
      hasMetaDescription: !!processedPost.metaDescription,
      metaDescriptionSample: processedPost.metaDescription?.substring(0, 30),
      hasBlogText: !!processedPost.blogText,
      blogTextSample: processedPost.blogText?.substring(0, 30),
      hasBlogMetaText: !!processedPost.blogMetaText,
      blogMetaTextSample: processedPost.blogMetaText?.substring(0, 30),
      extractedFromBody: !!extractedBlogText,
      hasContent: Array.isArray(processedPost.content) && processedPost.content.length > 0
    });

    return processedPost;
  } catch (error) {
    console.error('Sanity: Error fetching post:', error);
    throw error;
  }
}

export async function getLogo() {
  try {
    console.log('Fetching logo from Sanity...');
    const logo = await client.fetch(
      `*[_type == "logo"][0] {
        title,
        "imageUrl": image.asset->url,
        altText
      }`,
      {},
      {
        cache: 'no-store'
      }
    );
    console.log('Fetched logo data:', logo);
    return logo;
  } catch (error) {
    console.error('Error fetching logo:', error);
    return null;
  }
}

export async function updatePostWithAIContent(id: string, aiContent: {
  blogText?: string;
  blogMetaText?: string;
  metaDescription?: string;
}) {
  if (!id) {
    throw new Error('Post ID is required');
  }
  
  try {
    console.log('Sanity: Updating post with AI content:', id);
    
    // First, get the existing post document
    const existingPost = await client.fetch(
      `*[_type == "post" && _id == $id][0]`,
      { id }
    );
    
    if (!existingPost) {
      throw new Error(`Post with ID ${id} not found`);
    }
    
    // Create the update patch
    const patch = client.patch(id)
      .set({
        blogText: aiContent.blogText || null,
        blogMetaText: aiContent.blogMetaText || null,
        metaDescription: aiContent.metaDescription || null,
      });
    
    // Apply the patch
    const result = await patch.commit();
    
    console.log('Sanity: Post updated successfully:', {
      id: result._id,
      rev: result._rev,
      hasBlogText: !!aiContent.blogText,
      hasBlogMetaText: !!aiContent.blogMetaText,
      hasMetaDescription: !!aiContent.metaDescription
    });
    
    return result;
  } catch (error) {
    console.error('Sanity: Error updating post with AI content:', error);
    throw error;
  }
} 