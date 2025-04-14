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
        {post.imageUrl ? (
          <div style={generatePostsStyles.imageContainer}>
            <img 
              src={post.imageUrl} 
              alt="Generated blog image"
              style={generatePostsStyles.image}
              onError={(e) => {
                console.error('Image failed to load:', post.imageUrl);
                const img = e.target as HTMLImageElement;
                if (!img.src.startsWith('data:')) {
                  img.src = post.blogImage;
                }
              }}
            />
          </div>
        ) : (
          <TextInput
            value={post.blogImage}
            onChange={(event) => updatePost('blogImage', event.currentTarget.value)}
            placeholder="AI will generate image"
            padding={3}
          />
        )}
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