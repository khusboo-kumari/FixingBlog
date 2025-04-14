import { openai } from '../lib/sanityClient';
import { AIPost } from '../types/AIPost';

export const generateAIContent = async (post: AIPost, index: number, setPosts: (posts: AIPost[]) => void, toast: any) => {
  try {
    // First generate the content
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "Generate concise blog content in JSON format: {\"blogTitle\": \"\", \"blogText\": \"\", \"blogMetaText\": \"\", \"metaDescription\": \"\", \"urlTitle\": \"\"}. Keep responses brief and focused."
        },
        {
          role: "user",
          content: `Topic: "${post.topic}" Category: "${post.category}" ${post.reference ? `Ref: ${post.reference}` : ''}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
      response_format: { type: "json_object" }
    });

    // Track estimated cost for text generation
    const promptTokens = completion.usage?.prompt_tokens || 0;
    const completionTokens = completion.usage?.completion_tokens || 0;
    const textCost = (promptTokens * 0.01 + completionTokens * 0.03) / 1000; // Cost in USD

    let aiResponse;
    try {
      const content = completion.choices[0].message.content || '{}';
      console.log('Raw AI response:', content); // Add logging to debug
      aiResponse = JSON.parse(content.trim());
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      console.error('Raw content:', completion.choices[0].message.content);
      toast.push({
        status: 'error', 
        title: 'Error parsing AI response',
        description: 'Generated content was not in valid JSON format'
      });
      return;
    }

    // Update content first
    setPosts(currentPosts => {
      const newPosts = [...currentPosts];
      newPosts[index] = {
        ...post , 
        blogTitle: aiResponse.blogTitle || '',
        blogText: aiResponse.blogText || '',
        blogMetaText: aiResponse.blogMetaText || '',
        metaDescription: aiResponse.metaDescription || '',
        urlTitle: aiResponse.urlTitle || ''
      };
      return newPosts;
    });

    // Then generate image
    const imageResponse = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Generate a pure visual image for ${post.category}: ${post.topic}. ABSOLUTE REQUIREMENT: Create ONLY imagery - no text, no letters, no numbers, no symbols, no watermarks allowed. The image must be 100% free of any written elements. Focus exclusively on photography, illustrations, or artistic visuals.`,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: "natural",
      response_format: "b64_json"
    });

    // Track total cost (text + image)
    const imageCost = 0.04; // Standard quality DALL-E 3 cost
    const totalCost = textCost + imageCost;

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
      textTokens: { prompt: promptTokens, completion: completionTokens },
      textCost: `$${textCost.toFixed(3)}`,
      imageCost: `$${imageCost.toFixed(2)}`,
      totalCost: `$${totalCost.toFixed(2)}`
    });

    if (imageResponse.data[0]?.b64_json) {
      const base64Image = `data:image/png;base64,${imageResponse.data[0].b64_json}`;
      
      setPosts(currentPosts => {
        const newPosts = [...currentPosts];
        newPosts[index] = {
          ...newPosts[index],
          blogImage: base64Image,
          imageUrl: base64Image
        };
        return newPosts;
      });

      toast.push({
        status: 'success',
        title: 'Content and image generated successfully'
      });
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