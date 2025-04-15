import React from 'react'
import { Box, TextInput, Text } from '@sanity/ui'
import { AIPost } from '../types/AIPost'
import { generatePostsStyles } from '../styles/generatePostsStyles'

interface PostFieldsProps {
  post: AIPost
  index: number
  posts: AIPost[]
  setPosts: React.Dispatch<React.SetStateAction<AIPost[]>>
  categories: { title: string }[]
  authors: { name: string }[]
}

export const PostFields: React.FC<PostFieldsProps> = ({
  post,
  index,
  posts,
  setPosts,
  categories,
  authors,
}) => {
  const updatePost = (field: keyof AIPost, value: string) => {
    const newPosts = [...posts];
    newPosts[index] = { ...post, [field]: value };
    setPosts(newPosts);
  };

  return (
    <>
      <Box flex={1.5}>
        <TextInput
          value={post.topic}
          onChange={(event) => updatePost('topic', event.currentTarget.value)}
          placeholder="Enter topic"
          padding={3}
        />
      </Box>
      <Box flex={2}>
        <select 
          value={post.category}
          onChange={(e) => updatePost('category', e.target.value)}
          style={generatePostsStyles.select}
        >
          <option value="">Select Category</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat.title}>
              {cat.title}
            </option>
          ))}
        </select>
      </Box>
      <Box flex={1.5}>
        <TextInput
          value={post.reference}
          onChange={(event) => updatePost('reference', event.currentTarget.value)}
          placeholder="Optional reference"
          padding={3}
        />
      </Box>
      <Box flex={2}>
        <TextInput
          value={post.blogTitle}
          onChange={(event) => updatePost('blogTitle', event.currentTarget.value)}
          placeholder="AI will generate"
          padding={3}
        />
      </Box>
      <Box flex={2}>
        {(() => {
          const hasImage = post.blogImage || (post.mainImage && post.mainImage.asset);
          
          if (hasImage) {
            const imageSource = post.blogImage || (post.mainImage?.asset._ref 
              ? `https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${post.mainImage.asset._ref.replace('image-', '').replace('-png', '')}.png`
              : '');
            
            if (!imageSource) return null;

            return (
              <div style={{
                width: '100%',
                position: 'relative',
                backgroundColor: 'var(--card-bg-color)',
                border: '1px solid var(--card-border-color)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '7px',
                  gap: '8px',
                  borderBottom: '1px solid var(--card-border-color)',
                  backgroundColor: 'var(--card-code-bg-color)'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '2px',
                    flexShrink: 0,
                    backgroundColor: 'var(--card-bg-color)'
                  }}>
                    <img 
                      src={imageSource}
                      alt="Generated blog image"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onLoad={() => {
                        console.log('Image loaded successfully:', {
                          source: imageSource,
                          type: post.blogImage ? 'preview' : 'sanity'
                        });
                      }}
                      onError={(e) => {
                        console.error('Image failed to load:', {
                          source: imageSource,
                          hasBlogImage: !!post.blogImage,
                          hasMainImage: !!post.mainImage,
                          mainImageRef: post.mainImage?.asset._ref
                        });
                      }}
                    />
                  </div>
                  <div style={{
                    flex: 1,
                    fontSize: '13px',
                    color: 'var(--card-fg-color)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {post.mainImage?.asset._ref?.replace('image-', '').replace('-png', '.png') || 'Generated image'}
                  </div>
                </div>
                <div style={{
                  padding: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '100px',
                  backgroundColor: 'var(--card-bg-color)'
                }}>
                  <img 
                    src={imageSource}
                    alt="Generated blog image preview"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '200px',
                      objectFit: 'contain'
                    }}
                  />
                </div>
              </div>
            );
          }

          return (
            <div style={{
              width: '100%',
              position: 'relative',
              backgroundColor: 'var(--card-bg-color)',
              border: '1px solid var(--card-border-color)',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '7px',
                gap: '8px',
                borderBottom: '1px solid var(--card-border-color)',
                backgroundColor: 'var(--card-code-bg-color)'
              }}>
                <div style={{
                  fontSize: '13px',
                  color: 'var(--card-fg-color)',
                }}>
                  AI will generate image
                </div>
              </div>
              <div style={{
                padding: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100px',
                backgroundColor: 'var(--card-bg-color)',
                color: 'var(--card-fg-color-dimmed)',
                fontSize: '13px'
              }}>
                No image selected
              </div>
            </div>
          );
        })()}
      </Box>
      <Box flex={2}>
        <TextInput
          value={post.blogText}
          onChange={(event) => updatePost('blogText', event.currentTarget.value)}
          placeholder="AI will generate"
          padding={3}
        />
      </Box>
      <Box flex={2}>
        <TextInput
          value={post.blogMetaText}
          onChange={(event) => updatePost('blogMetaText', event.currentTarget.value)}
          placeholder="AI will generate"
          padding={3}
        />
      </Box>
      <Box flex={2}>
        <TextInput
          value={post.metaDescription}
          onChange={(event) => updatePost('metaDescription', event.currentTarget.value)}
          placeholder="AI will generate"
          padding={3}
        />
      </Box>
      <Box flex={1.5}>
        <TextInput
          value={post.urlTitle}
          onChange={(event) => updatePost('urlTitle', event.currentTarget.value)}
          placeholder="AI will generate"
          padding={3}
        />
      </Box>
      <Box flex={1.5}>
        <select
          value={post.author}
          onChange={(e) => updatePost('author', e.target.value)}
          style={generatePostsStyles.select}
        >
          <option value="">Select Author</option>
          {authors.map((auth, idx) => (
            <option key={idx} value={auth.name}>
              {auth.name}
            </option>
          ))}
        </select>
      </Box>
      <Box flex={1}>
        <Text size={1} style={{ padding: '8px' }}>
          {new Date(post.createdAt).toLocaleDateString()}
        </Text>
      </Box>
    </>
  );
}; 