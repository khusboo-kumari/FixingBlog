import { Buffer } from 'buffer';
import { sanityClient } from '../lib/sanityClient';
import { AIPost } from '../types/AIPost';

export const publishPost = async (post: AIPost, toast: any) => {
  try {
    // First, fetch the category ID based on the title
    const categoryQuery = `*[_type == "category" && title == $title][0]._id`;
    const categoryId = await sanityClient.fetch(categoryQuery, { title: post.category });
    
    if (!categoryId) {
      throw new Error(`Category "${post.category}" not found. Please make sure the category exists.`);
    }

    // Handle image upload to Sanity
    let imageAsset;
    if (post.mainImage?.asset?._ref) {
      // If we already have a mainImage with asset from generation, use that
      imageAsset = { _id: post.mainImage.asset._ref };
      console.log('Using existing Sanity image asset:', imageAsset._id);
    } else if (post.blogImage && post.blogImage.startsWith('data:image')) {
      try {
        // Convert base64 to buffer
        const base64Data = post.blogImage.split(',')[1];
        const imageBuffer = Buffer.from(base64Data, 'base64');

        // Upload to Sanity
        imageAsset = await sanityClient.assets.upload('image', imageBuffer, {
          contentType: 'image/png',
          filename: `${post.urlTitle}-image.png`
        });
        console.log('Uploaded new image to Sanity:', imageAsset._id);
      } catch (error) {
        console.error('Error uploading image:', error);
        toast.push({
          status: 'error',
          title: 'Error uploading image',
          description: error instanceof Error ? error.message : 'Unknown error'
        });
        return;
      }
    }

    // Create the post document
    const postDoc = {
      _type: 'post',
      title: post.blogTitle,
      slug: {
        _type: 'slug',
        current: post.urlTitle
      },
      author: post.author || 'AI Generated', // Using string value directly as per schema
      mainImage: imageAsset ? {
        _type: 'image',
        asset: {
          _type: "reference",
          _ref: imageAsset._id
        },
        hotspot: post.mainImage?.hotspot || {
          x: 0.5,
          y: 0.5,
          height: 1,
          width: 1
        }
      } : undefined,
      categories: [{
        _type: 'reference',
        _ref: categoryId
      }],
      publishedAt: new Date().toISOString(),
      body: [{
        _type: 'block',
        _key: 'content',
        style: 'normal',
        markDefs: [],
        children: [{
          _type: 'span',
          _key: 'content-span',
          text: post.blogText,
          marks: []
        }]
      }],
      description: post.metaDescription
    };

    // Create the document
    const result = await sanityClient.create(postDoc);

    toast.push({
      status: 'success',
      title: 'Post published successfully',
      description: `Post "${post.blogTitle}" has been published`
    });

    return result;

  } catch (error) {
    console.error('Error publishing post:', error);
    toast.push({
      status: 'error',
      title: 'Error publishing post',
      description: error instanceof Error ? error.message : 'Unknown error'
    });
    throw error;
  }
}; 