'use client'
import React, { forwardRef, ForwardedRef, useState, useEffect } from 'react'
import { Box, Button, Card, Flex, Stack, Text, useToast, TextInput } from '@sanity/ui'
import { UserComponent } from 'sanity/desk'
import { AIPost } from '../types/AIPost'
import { useAuthorsAndCategories } from '../hooks/useAuthorsAndCategories'
import { generateAIContent } from '../services/generateAIContent'
import { publishPost } from '../services/publishPost'
import { generatePostsStyles } from '../styles/generatePostsStyles'
import { PostFields } from './PostFields'
import { setupDefaultData } from '../services/setupDefaultData'
import { CategoryAuthorSelect } from './CategoryAuthorSelect'

const GeneratePostsWithAI = forwardRef(function GeneratePostsWithAI(
  props: { [key: string]: any },
  ref: ForwardedRef<HTMLDivElement>
) {
  const [posts, setPosts] = useState<AIPost[]>([{
    topic: '',
    category: '',
    reference: '',
    blogTitle: '',
    blogImage: '',
    blogText: '',
    blogMetaText: '',
    metaDescription: '',
    urlTitle: '',
    author: 'AI Generated',
    createdAt: new Date().toISOString(),
    imageUrl: '',
  }]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const toast = useToast();
  const { categories, authors, loading, error } = useAuthorsAndCategories();

  useEffect(() => {
    setupDefaultData();
  }, []);

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  const handleGenerateContent = async (post: AIPost, index: number) => {
    setIsGenerating(true);
    try {
      await generateAIContent(post, index, setPosts, toast);
    } catch (error) {
      console.error('Error in content generation:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublishPost = async (post: AIPost) => {
    setIsPublishing(true);
    try {
      await publishPost(post, toast);
    } catch (error) {
      console.error('Error in publishing:', error);
    } finally {
      setIsPublishing(false);
    }
  };

  const addNewRow = () => {
    setPosts([
      ...posts,
      {
        topic: '',
        category: '',
        reference: '',
        blogTitle: '',
        blogImage: '',
        blogText: '',
        blogMetaText: '',
        metaDescription: '',
        urlTitle: '',
        author: 'AI Generated',
        createdAt: new Date().toISOString(),
        imageUrl: '',
      },
    ]);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <Card padding={4} radius={2} ref={ref}>
      <Flex gap={3} marginBottom={4} justify="flex-end">
        <Button
          fontSize={1}
          icon={isFullScreen ? "close" : "expand"}
          mode="ghost"
          onClick={toggleFullScreen}
          padding={3}
          text={isFullScreen ? "Exit Full Screen" : "Full Screen"}
        />
        <Button
          fontSize={1}
          icon="add"
          mode="ghost"
          onClick={addNewRow}
          padding={3}
          text="Add Post"
        />
      </Flex>

      <div style={generatePostsStyles.container(isFullScreen)}>
        {/* Table Header */}
        <Flex gap={4} paddingBottom={4} style={generatePostsStyles.tableHeader(isFullScreen)}>
          <Box flex={1.5}><Text size={1} weight="semibold">Topic</Text></Box>
          <Box flex={1.5}><Text size={1} weight="semibold">Category</Text></Box>
          <Box flex={1.5}><Text size={1} weight="semibold">Reference</Text></Box>
          <Box flex={2}><Text size={1} weight="semibold">Blog Title</Text></Box>
          <Box flex={2}><Text size={1} weight="semibold">Blog Image</Text></Box>
          <Box flex={2}><Text size={1} weight="semibold">Blog Text</Text></Box>
          <Box flex={2}><Text size={1} weight="semibold">Meta Text</Text></Box>
          <Box flex={2}><Text size={1} weight="semibold">Meta Description</Text></Box>
          <Box flex={1.5}><Text size={1} weight="semibold">URL</Text></Box>
          <Box flex={1}><Text size={1} weight="semibold">Author</Text></Box>
          <Box flex={1}><Text size={1} weight="semibold">Created</Text></Box>
          <Box flex={1.5}><Text size={1} weight="semibold">Actions</Text></Box>
        </Flex>

        {/* Post Rows */}
        <Stack space={4} style={generatePostsStyles.postStack}>
          {posts.map((post, index) => (
            <Flex key={index} gap={4} align="center" style={generatePostsStyles.postRow}>
              <Box flex={1.5}>
                <TextInput
                  value={post.topic}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, topic: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="Enter topic"
                  padding={3}
                />
              </Box>
              <Box flex={1.5}>
                <select
                  value={post.category}
                  onChange={(e) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, category: e.target.value };
                    setPosts(newPosts);
                  }}
                  style={generatePostsStyles.select}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </Box>
              <Box flex={1.5}>
                <TextInput
                  value={post.reference}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, reference: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="Optional reference"
                  padding={3}
                />
              </Box>
              <Box flex={2}>
                <TextInput
                  value={post.blogTitle}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, blogTitle: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={2}>
                <TextInput
                  value={post.blogImage}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, blogImage: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={2}>
                <TextInput
                  value={post.blogText}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, blogText: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={2}>
                <TextInput
                  value={post.blogMetaText}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, blogMetaText: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={2}>
                <TextInput
                  value={post.metaDescription}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, metaDescription: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={1.5}>
                <TextInput
                  value={post.urlTitle}
                  onChange={(event) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, urlTitle: event.currentTarget.value };
                    setPosts(newPosts);
                  }}
                  placeholder="AI will generate"
                  padding={3}
                />
              </Box>
              <Box flex={1}>
                <select
                  value={post.author}
                  onChange={(e) => {
                    const newPosts = [...posts];
                    newPosts[index] = { ...post, author: e.target.value };
                    setPosts(newPosts);
                  }}
                  style={generatePostsStyles.select}
                >
                  <option value="">Select Author</option>
                  {authors.map((auth) => (
                    <option key={auth._id} value={auth.name}>
                      {auth.name}
                    </option>
                  ))}
                </select>
              </Box>
              <Box flex={1}>
                <div style={{ padding: '8px' }}>
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </Box>
              <Box flex={1.5}>
                <Flex gap={2}>
                  <Button
                    fontSize={1}
                    mode="ghost"
                    padding={3}
                    text="Remove"
                    tone="critical"
                    onClick={() => {
                      setPosts(posts.filter((_, i) => i !== index));
                    }}
                  />
                  <Button
                    fontSize={1}
                    mode="ghost"
                    padding={3}
                    text="Generate"
                    tone="primary"
                    onClick={() => handleGenerateContent(post, index)}
                    disabled={!post.topic || !post.category || isGenerating}
                  />
                  <Button
                    fontSize={1}
                    mode="ghost"
                    padding={3}
                    text="Publish"
                    tone="positive"
                    onClick={() => handlePublishPost(post)}
                    disabled={!post.blogTitle || !post.blogMetaText || isPublishing}
                  />
                </Flex>
              </Box>
            </Flex>
          ))}
        </Stack>
      </div>
    </Card>
  );
});

export default GeneratePostsWithAI as UserComponent; 