// import { createClient } from 'next-sanity'
// import imageUrlBuilder from '@sanity/image-url'

// export const client = createClient({
//   projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
//   dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
//   apiVersion: '2024-01-01',
//   useCdn: false,
//   perspective: 'published',
//   stega: {
//     enabled: false
//   }
// })

// const builder = imageUrlBuilder(client)

// export function urlFor(source: any) {
//   return builder.image(source)
// }

// // Helper to fetch all posts
// export async function getAllPosts() {
//   return client.fetch(
//     `*[_type == "post"] | order(publishedAt desc, _createdAt desc) {
//       _id,
//       title,
//       excerpt,
//       "mainImage": mainImage.asset->url,
//       publishedAt,
//       categories[]->{title},
//       author->{name}
//     }`,
//     {},
//     {
//       cache: 'no-store'
//     }
//   )
// }

// export async function getAllCategories() {
//   return client.fetch(`*[_type == "category"] { title, description }`);
// }

// export async function getLogo() {
//   try {
//     const result = await client.fetch(
//       `*[_type == "logo"][0] {
//         title,
//         "imageUrl": image.asset->url,
//         altText
//       }`
//     );

//     console.log('Raw Sanity Logo Result:', result);

//     if (!result) {
//       console.log('No logo found in Sanity');
//       return null;
//     }

//     // Return the result directly since Sanity already provides a full URL
//     return result;
//   } catch (error) {
//     console.error('Error fetching logo:', error);
//     return null;
//   }
// } 


import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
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

export async function getAllCategories() {
  return client.fetch(`*[_type == "category"] { title, description }`);
}

export async function getLogo() {
  try {
    const result = await client.fetch(
      `*[_type == "logo"][0] {
        title,
        "imageUrl": image.asset->url,
        altText
      }`
    );

    console.log('Raw Sanity Logo Result:', result);

    if (!result) {
      console.log('No logo found in Sanity');
      return null;
    }

    // Return the result directly since Sanity already provides a full URL
    return result;
  } catch (error) {
    console.error('Error fetching logo:', error);
    return null;
  }
} 