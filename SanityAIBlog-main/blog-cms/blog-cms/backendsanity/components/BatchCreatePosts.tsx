'use client'

import React, { forwardRef, ForwardedRef, useCallback, useState, memo } from 'react'
import { Box, Button, Card, Flex, Stack, Text, TextInput } from '@sanity/ui'
import { UserComponent } from 'sanity/desk'
import { useClient } from 'sanity'
import { defineType } from 'sanity'
import { DocumentDefinition } from 'sanity'

interface BatchPost {
  title: string;
  content: string;
  category: string;
  author: string;
  metaDescription: string;
  urlTitle: string;
  image?: File;
}

const BatchCreatePostsComponent = memo(function BatchCreatePosts() {
  const [posts, setPosts] = useState<BatchPost[]>([{
    title: '',
    content: '',
    category: '',
    author: '',
    metaDescription: '',
    urlTitle: '',
    image: undefined
  }]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const client = useClient()

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  const addNewRow = () => {
    setPosts([...posts, {
      title: '',
      content: '',
      category: '',
      author: '',
      metaDescription: '',
      urlTitle: '',
      image: undefined
    }]);
  };

  const removeRow = (index: number) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const updatePost = (index: number, field: keyof BatchPost, value: string | File) => {
    const newPosts = [...posts];
    newPosts[index] = { ...newPosts[index], [field]: value };
    setPosts(newPosts);
  };

  const uploadImage = useCallback(async (image: File) => {
    if (!image) return null
    
    const fileData = await client.assets.upload('image', image)
    return {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: fileData._id
      }
    }
  }, [client])

  const publishPost = useCallback(async (post: BatchPost) => {
    try {
      let imageAsset = null
      if (post.image instanceof File) {
        imageAsset = await uploadImage(post.image)
      }

      const doc = {
        _type: 'post',
        title: post.title,
        content: post.content,
        metaDescription: post.metaDescription,
        urlTitle: post.urlTitle,
        category: post.category,
        author: post.author,
        mainImage: imageAsset,
        publishedAt: new Date().toISOString()
      }

      await client.create(doc)
      // Remove the published post from the state
      setPosts(posts.filter(p => p !== post))
    } catch (error) {
      console.error('Error publishing post:', error)
    }
  }, [client, posts, uploadImage])

  const handleCreateBatch = useCallback(async () => {
    try {
      const batchId = Date.now().toString()
      await client.create({
        _type: 'post',
        title: 'New Batch Post',
        batchId,
        publishedAt: new Date().toISOString()
      })
    } catch (error) {
      console.error('Error creating batch post:', error)
    }
  }, [client])

  return (
    <Card padding={4} radius={2} shadow={1} style={{ margin: '-24px' }}>
      <Stack space={4}>
        <Flex justify="space-between" align="center">
          <Text size={2} weight="semibold">Batch Create Posts</Text>
          <Flex gap={2}>
            <Button
              fontSize={1}
              mode="ghost"
              padding={2}
              text={isFullScreen ? "Exit Full Screen" : "View Full Table"}
              tone="primary"
              onClick={toggleFullScreen}
              icon={isFullScreen ? "close" : "expand"}
            />
            <Button
              fontSize={1}
              mode="ghost"
              padding={2}
              text="Add New Row"
              tone="primary"
              onClick={addNewRow}
            />
            <Button
              fontSize={1}
              mode="ghost"
              padding={2}
              text="Create New Batch"
              tone="primary"
              onClick={handleCreateBatch}
            />
          </Flex>
        </Flex>

        <div style={{
          position: isFullScreen ? 'fixed' : 'relative',
          top: isFullScreen ? '0' : 'auto',
          left: isFullScreen ? '0' : 'auto',
          right: isFullScreen ? '0' : 'auto',
          bottom: isFullScreen ? '0' : 'auto',
          zIndex: isFullScreen ? 9999 : 'auto',
          background: 'var(--card-bg-color)',
          padding: isFullScreen ? '24px' : '0',
          overflow: 'auto',
          height: isFullScreen ? '100vh' : 'auto'
        }}>
          {/* Table Header */}
          <Flex gap={4} paddingBottom={4} style={{ 
            borderBottom: '1px solid var(--card-border-color)',
            position: 'sticky',
            top: isFullScreen ? '24px' : '0',
            background: 'var(--card-bg-color)',
            zIndex: 1000,
            padding: '12px',
            marginBottom: '16px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <Box flex={2}><Text size={1} weight="semibold">Title</Text></Box>
            <Box flex={3}><Text size={1} weight="semibold">Content</Text></Box>
            <Box flex={1.5}><Text size={1} weight="semibold">Meta Description</Text></Box>
            <Box flex={1}><Text size={1} weight="semibold">URL Title</Text></Box>
            <Box flex={1}><Text size={1} weight="semibold">Category</Text></Box>
            <Box flex={1}><Text size={1} weight="semibold">Author</Text></Box>
            <Box flex={1.5}><Text size={1} weight="semibold">Image</Text></Box>
            <Box flex={1.5}><Text size={1} weight="semibold">Actions</Text></Box>
          </Flex>

          {/* Post Rows */}
          <Stack space={4} style={{ marginTop: '16px', paddingBottom: '24px' }}>
            {posts.map((post, index) => (
              <Flex key={index} gap={4} align="center" style={{
                padding: '12px',
                borderRadius: '4px',
                background: 'var(--card-code-bg-color)',
                marginBottom: '8px'
              }}>
                <Box flex={2}>
                  <TextInput
                    value={post.title}
                    onChange={(event) => updatePost(index, 'title', event.currentTarget.value)}
                    placeholder="Enter post title"
                    padding={3}
                  />
                </Box>
                <Box flex={3}>
                  <TextInput
                    value={post.content}
                    onChange={(event) => updatePost(index, 'content', event.currentTarget.value)}
                    placeholder="Enter post content"
                    padding={3}
                  />
                </Box>
                <Box flex={1.5}>
                  <TextInput
                    value={post.metaDescription}
                    onChange={(event) => updatePost(index, 'metaDescription', event.currentTarget.value)}
                    placeholder="Enter meta description"
                    padding={3}
                  />
                </Box>
                <Box flex={1}>
                  <TextInput
                    value={post.urlTitle}
                    onChange={(event) => updatePost(index, 'urlTitle', event.currentTarget.value)}
                    placeholder="Enter URL-friendly title"
                    padding={3}
                  />
                </Box>
                <Box flex={1}>
                  <TextInput
                    value={post.category}
                    onChange={(event) => updatePost(index, 'category', event.currentTarget.value)}
                    placeholder="Enter category"
                    padding={3}
                  />
                </Box>
                <Box flex={1}>
                  <TextInput
                    value={post.author}
                    onChange={(event) => updatePost(index, 'author', event.currentTarget.value)}
                    placeholder="Enter author name"
                    padding={3}
                  />
                </Box>
                <Box flex={1.5}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) {
                        updatePost(index, 'image', file);
                      }
                    }}
                    style={{
                      background: 'var(--card-code-bg-color)',
                      border: '1px solid var(--card-border-color)',
                      borderRadius: '4px',
                      padding: '8px',
                      width: '100%',
                      color: 'var(--card-fg-color)'
                    }}
                  />
                </Box>
                <Box flex={1.5}>
                  <Flex gap={2}>
                    <Button
                      fontSize={1}
                      mode="ghost"
                      padding={3}
                      text="Remove"
                      tone="critical"
                      onClick={() => removeRow(index)}
                    />
                    <Button
                      fontSize={1}
                      mode="ghost"
                      padding={3}
                      text="Publish"
                      tone="positive"
                      onClick={() => publishPost(post)}
                      disabled={!post.title || !post.content || !post.category || !post.author}
                    />
                  </Flex>
                </Box>
              </Flex>
            ))}
          </Stack>
        </div>
      </Stack>
    </Card>
  );
})

export default BatchCreatePostsComponent 