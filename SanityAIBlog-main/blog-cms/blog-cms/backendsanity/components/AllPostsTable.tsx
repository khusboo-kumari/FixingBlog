'use client'

import React, { forwardRef, ForwardedRef, useEffect } from 'react'
import { Box, Button, Card, Flex, Stack, Text } from '@sanity/ui'
import { UserComponent } from 'sanity/desk'
import { createClient } from '@sanity/client'

// Initialize Sanity Client
const sanityClient = createClient({
  projectId: 'w13yoxnx',
  dataset: 'production',
  apiVersion: '2025-02-07',
  token: 'skTu3lm4LDUyDKS6efGbD7iPFIOX2DabdGVuWh8zd8P0bNkeqLH6fnDgMwueUdug6JyyAxUkLi6agNC1oz6qe6ZfrsqYttRD6oBllUU7ApXW9uAYiaeVYxikKLcJOjaMM4TQQrRLGW02iTcNcwtOtqHtKRZ7xVwHdDazPnzJaFXmlI4raNOl',
  useCdn: false,
  perspective: 'raw'
});

interface Post {
  _id: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
}

const AllPostsTable = forwardRef(function AllPostsTable(
  props: { [key: string]: any },
  ref: ForwardedRef<HTMLDivElement>
) {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isFullScreen, setIsFullScreen] = React.useState(false);

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  const fetchPosts = async () => {
    try {
      const fetchedPosts = await sanityClient.fetch(`*[_type == "post"] | order(publishedAt desc) {
        _id,
        title,
        category,
        author,
        publishedAt
      }`);
      setPosts(fetchedPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const deletePost = async (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await sanityClient.delete(postId);
        await fetchPosts();
        console.log('Post deleted successfully');
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Card padding={4} radius={2} ref={ref} {...props}>
      <Stack space={4}>
        <Flex justify="space-between" align="center">
          <Text size={2} weight="semibold">Posts Table</Text>
          <Button
            fontSize={1}
            mode="ghost"
            padding={2}
            text={isFullScreen ? "Exit Full Screen" : "View Full Table"}
            tone="primary"
            onClick={toggleFullScreen}
          />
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
            <Box flex={3}><Text size={1} weight="semibold">Title</Text></Box>
            <Box flex={2}><Text size={1} weight="semibold">Category</Text></Box>
            <Box flex={2}><Text size={1} weight="semibold">Author</Text></Box>
            <Box flex={2}><Text size={1} weight="semibold">Published At</Text></Box>
            <Box flex={1}><Text size={1} weight="semibold">Actions</Text></Box>
          </Flex>

          {/* Post Rows */}
          <Stack space={4} style={{ marginTop: '16px', paddingBottom: '24px' }}>
            {posts.map((post) => (
              <Flex key={post._id} gap={4} align="center" style={{
                padding: '12px',
                borderRadius: '4px',
                background: 'var(--card-code-bg-color)',
                marginBottom: '8px'
              }}>
                <Box flex={3}>
                  <Text size={1}>{post.title}</Text>
                </Box>
                <Box flex={2}>
                  <Text size={1}>{post.category}</Text>
                </Box>
                <Box flex={2}>
                  <Text size={1}>{post.author}</Text>
                </Box>
                <Box flex={2}>
                  <Text size={1}>
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </Text>
                </Box>
                <Box flex={1}>
                  <Button
                    fontSize={1}
                    mode="ghost"
                    padding={2}
                    text="Remove"
                    tone="critical"
                    onClick={() => deletePost(post._id)}
                  />
                </Box>
              </Flex>
            ))}
          </Stack>
        </div>
      </Stack>
    </Card>
  );
});

export default AllPostsTable as UserComponent; 