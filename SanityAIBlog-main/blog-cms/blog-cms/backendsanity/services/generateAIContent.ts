import { sanityClient as client } from '../lib/sanityClient';
import { AIPost } from '../types/AIPost';
import { openai } from '../lib/sanityClient';
import { ChatCompletionMessageParam } from 'openai/resources';
import { Dispatch, SetStateAction } from 'react';

export const generateAIContent = async (
  post: AIPost, 
  index: number, 
  setPosts: Dispatch<SetStateAction<AIPost[]>>, 
  toast: any
) => {
  try {
    // First fetch the word limits from Sanity
    const [blogTextLimits, metaTitleLimits, metaDescLimits] = await Promise.all([
      client.fetch('*[_type == "setBlogTextWordLimit"][0]{ minWords, maxWords }'),
      client.fetch('*[_type == "setMetaTitleWordLimit"][0]{ minWords, maxWords }'),
      client.fetch('*[_type == "setMetaDescriptionWordLimit"][0]{ minWords, maxWords }')
    ]);

    console.log('Word limits from Sanity:', {
      blogText: `${blogTextLimits.minWords}-${blogTextLimits.maxWords} words`,
      metaTitle: `${metaTitleLimits.minWords}-${metaTitleLimits.maxWords} words`,
      metaDesc: `${metaDescLimits.minWords}-${metaDescLimits.maxWords} words`
    });

    // Prepare the messages for OpenAI
    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: `You are a highly precise content generator that MUST follow word limits EXACTLY.
        
        STRICT WORD COUNT REQUIREMENTS:
        - Blog Text: ${blogTextLimits.maxWords} words MAXIMUM (must be between ${blogTextLimits.minWords}-${blogTextLimits.maxWords} words)
        - Meta Title: ${metaTitleLimits.maxWords} words MAXIMUM
        - Meta Description: ${metaDescLimits.maxWords} words MAXIMUM
        
        CRITICAL: The blog text MUST be extremely brief, using NO MORE than ${blogTextLimits.maxWords} words total.
        If you generate more words, your entire response will be rejected.
        
        Example of acceptable blog text length: "Porsche: Engineering excellence meets timeless design." (6 words)
        
        Format your response as JSON:
        {
          "blogTitle": "short title",
          "blogText": "VERY SHORT TEXT (${blogTextLimits.minWords}-${blogTextLimits.maxWords} words only)",
          "blogMetaText": "short meta title",
          "metaDescription": "short meta description",
          "urlTitle": "url-friendly-title"
        }`
      },
      {
        role: "user",
        content: `Create an extremely brief ${blogTextLimits.minWords}-${blogTextLimits.maxWords} word blog post about:
        Topic: "${post.topic}"
        Category: "${post.category}"
        ${post.reference ? `Reference: ${post.reference}` : ''}
        
        REMEMBER: Blog text MUST be ${blogTextLimits.maxWords} words or less!`
      }
    ];

    // Call OpenAI directly instead of using an API route
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: messages,
    });

    let aiResponse;
    try {
      const content = completion.choices[0].message.content || '{}';
      console.log('Raw AI response:', content);
      aiResponse = JSON.parse(content.trim());

      // Strict word count validation function
      const countWords = (text: string): number => {
        return text.trim().split(/\s+/).length;
      };

      // Pre-validation logging
      console.log('Word counts:', {
        blogText: countWords(aiResponse.blogText),
        metaTitle: countWords(aiResponse.blogMetaText),
        metaDesc: countWords(aiResponse.metaDescription)
      });

      // Strict validation with detailed error messages
      if (countWords(aiResponse.blogText) > blogTextLimits.maxWords) {
        throw new Error(
          `Blog text has ${countWords(aiResponse.blogText)} words, but must be no more than ${blogTextLimits.maxWords} words. ` +
          `Content: "${aiResponse.blogText}"`
        );
      }

      if (countWords(aiResponse.blogText) < blogTextLimits.minWords) {
        throw new Error(
          `Blog text has ${countWords(aiResponse.blogText)} words, but must be at least ${blogTextLimits.minWords} words. ` +
          `Content: "${aiResponse.blogText}"`
        );
      }

      // Validate meta title and description
      if (countWords(aiResponse.blogMetaText) > metaTitleLimits.maxWords) {
        throw new Error(`Meta title exceeds ${metaTitleLimits.maxWords} word limit`);
      }

      if (countWords(aiResponse.metaDescription) > metaDescLimits.maxWords) {
        throw new Error(`Meta description exceeds ${metaDescLimits.maxWords} word limit`);
      }

    } catch (parseError) {
      console.error('Error with AI response:', parseError);
      toast.push({
        status: 'error', 
        title: 'Word limit exceeded',
        description: parseError instanceof Error ? parseError.message : 'Content exceeded word limit'
      });
      return;
    }

    // If validation passes, update content
    setPosts((currentPosts: AIPost[]) => {
      const newPosts = [...currentPosts];
      newPosts[index] = {
        ...post,
        blogTitle: aiResponse.blogTitle || '',
        blogText: aiResponse.blogText || '',
        blogMetaText: aiResponse.blogMetaText || '',
        metaDescription: aiResponse.metaDescription || '',
        urlTitle: aiResponse.urlTitle || ''
      };
      return newPosts;
    });

    // Generate image using DALL-E directly
    const imageResponse = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Generate a pure visual image for ${post.category}: ${post.topic}. ABSOLUTE REQUIREMENT: Create ONLY imagery - no text, no letters, no numbers, no symbols, no watermarks allowed. The image must be 100% free of any written elements. Focus exclusively on photography, illustrations, or artistic visuals.`,
      n: 1,
      size: "1024x1024",
      response_format: "b64_json"
    });

    // Track total cost (text + image)
    const imageCost = 0.04; // Standard quality DALL-E 3 cost
    const totalCost = imageCost;

    // Check if within budget limit (example: $10 limit)
    const BUDGET_LIMIT = 10; // Set your desired budget limit in USD
    if (totalCost > BUDGET_LIMIT) {
      toast.push({
        status: 'error',
        title: 'Budget limit exceeded',
        description: `Estimated cost ($${totalCost.toFixed(2)}) exceeds budget limit ($${BUDGET_LIMIT})`
      });
      return;
    }

    // Log costs for monitoring
    console.log('Generation Costs:', {
      textTokens: { prompt: 0, completion: 0 },
      textCost: `$${(0).toFixed(3)}`,
      imageCost: `$${(imageCost).toFixed(2)}`,
      totalCost: `$${(totalCost).toFixed(2)}`
    });

    if (imageResponse.data[0]?.b64_json) {
      const base64Image = `data:image/png;base64,${imageResponse.data[0].b64_json}`;
      
      try {
        // Convert base64 to blob for Sanity upload
        const fetchResponse = await fetch(base64Image);
        const blob = await fetchResponse.blob();

        // Upload blob to Sanity
        const imageAsset = await client.assets.upload('image', blob, {
          filename: `${post.topic || 'blog'}-image.png`,
          contentType: 'image/png'
        });

        // Create Sanity image reference with proper typing
        const sanityImage = {
          _type: 'image' as const,
          asset: {
            _type: 'reference' as const,
            _ref: imageAsset._id
          },
          hotspot: {
            x: 0.5,
            y: 0.5,
            height: 1,
            width: 1
          }
        };

        // Update posts with both base64 for display and Sanity asset reference
        setPosts((currentPosts: AIPost[]) => {
          const newPosts = [...currentPosts];
          const updatedPost = {
            ...newPosts[index],
            blogImage: base64Image,  // Store base64 for immediate UI display
            mainImage: sanityImage   // Store Sanity reference for Blog Image field
          };

          // Log the update for verification
          console.log('Updating post with image:', {
            hasBlogImage: !!updatedPost.blogImage,
            hasMainImage: !!updatedPost.mainImage,
            imageAssetId: imageAsset._id,
            base64Length: base64Image.length,
            sanityRef: sanityImage.asset._ref,
            fullMainImage: JSON.stringify(sanityImage),
            imageUrl: `https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${imageAsset._id.replace('image-', '').replace('-png', '')}.png`
          });

          newPosts[index] = updatedPost;
          return newPosts;
        });

        // Double-check the update was successful
        setPosts((currentPosts: AIPost[]) => {
          const currentPost = currentPosts[index];
          if (!currentPost.blogImage || !currentPost.mainImage) {
            console.error('Image update verification failed:', {
              hasBlogImage: !!currentPost.blogImage,
              hasMainImage: !!currentPost.mainImage
            });
          }
          return currentPosts;
        });

        toast.push({
          status: 'success',
          title: 'Content and image generated successfully',
          description: 'Image has been generated and will appear in both preview and Blog Image field'
        });
      } catch (imageError) {
        console.error('Error handling image:', imageError);
        toast.push({
          status: 'error',
          title: 'Error with image',
          description: imageError instanceof Error ? imageError.message : 'Unknown error'
        });
      }
    }

  } catch (error) {
    console.error('Error generating content:', error);
    toast.push({
      status: 'error',
      title: 'Error generating content',
      description: error instanceof Error ? error.message : 'Unknown error'
    });
    throw error;
  }
}; 