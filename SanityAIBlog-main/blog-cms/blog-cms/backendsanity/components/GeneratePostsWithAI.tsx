// 'use client'

// import React, { memo, useState, useCallback } from 'react'
// import { Box, Button, Card, Flex, Stack, Text, TextInput } from '@sanity/ui'
// import { useClient } from 'sanity'

// interface AIPost {
//   topic: string;
//   category: string;
//   reference: string;
//   blogTitle: string;
//   blogImage: string;
//   blogText: string;
//   blogMetaText: string;
//   metaDescription: string;
//   urlTitle: string;
//   author: string;
//   createdAt: string;
//   imageUrl: string;
// }

// const GeneratePostsWithAI = memo(function GeneratePostsWithAI() {
//   const [posts, setPosts] = useState<AIPost[]>([{
//     topic: '',
//     category: '',
//     reference: '',
//     blogTitle: '',
//     blogImage: '',
//     blogText: '',
//     blogMetaText: '',
//     metaDescription: '',
//     urlTitle: '',
//     author: 'AI Generated',
//     createdAt: new Date().toISOString(),
//     imageUrl: '',
//   }]);
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [isPublishing, setIsPublishing] = useState(false);
//   const [isFullScreen, setIsFullScreen] = useState(false);
//   const client = useClient();

//   const toggleFullScreen = () => {
//     setIsFullScreen(!isFullScreen);
//   };

//   const handleGenerateContent = async (post: AIPost, index: number) => {
//     setIsGenerating(true);
//     try {
//       // Here you would integrate with your AI service
//       // This is a placeholder for the AI content generation
//       const updatedPosts = [...posts];
//       updatedPosts[index] = {
//         ...post,
//         blogTitle: `Generated Title for ${post.topic}`,
//         blogText: `Generated content about ${post.topic}`,
//         blogMetaText: `Meta text for ${post.topic}`,
//         metaDescription: `Description about ${post.topic}`,
//         urlTitle: post.topic.toLowerCase().replace(/\s+/g, '-'),
//       };
//       setPosts(updatedPosts);
//     } catch (error) {
//       console.error('Error in content generation:', error);
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   const handlePublishPost = async (post: AIPost) => {
//     setIsPublishing(true);
//     try {
//       const doc = {
//         _type: 'post',
//         title: post.blogTitle,
//         content: post.blogText,
//         category: post.category,
//         author: post.author,
//         metaDescription: post.metaDescription,
//         urlTitle: post.urlTitle,
//         aiGenerated: true,
//         publishedAt: new Date().toISOString()
//       };

//       await client.create(doc);
//       // Remove the published post from the list
//       setPosts(posts.filter(p => p !== post));
//     } catch (error) {
//       console.error('Error publishing post:', error);
//     } finally {
//       setIsPublishing(false);
//     }
//   };

//   return (
//     <Card padding={4} radius={2} shadow={1} style={{ margin: '-24px' }}>
//       <Stack space={4}>
//         <Flex justify="space-between" align="center">
//           <Text size={2} weight="semibold">Generate Posts with AI</Text>
//           <Flex gap={2}>
//             <Button
//               fontSize={1}
//               mode="ghost"
//               padding={2}
//               text={isFullScreen ? "Exit Full Screen" : "View Full Table"}
//               tone="primary"
//               onClick={toggleFullScreen}
//               icon={isFullScreen ? "close" : "expand"}
//             />
//             <Button
//               fontSize={1}
//               mode="ghost"
//               padding={2}
//               text="Add New Row"
//               tone="primary"
//               onClick={() => setPosts([...posts, {
//                 topic: '',
//                 category: '',
//                 reference: '',
//                 blogTitle: '',
//                 blogImage: '',
//                 blogText: '',
//                 blogMetaText: '',
//                 metaDescription: '',
//                 urlTitle: '',
//                 author: 'AI Generated',
//                 createdAt: new Date().toISOString(),
//                 imageUrl: '',
//               }])}
//             />
//           </Flex>
//         </Flex>

//         <div style={{
//           position: isFullScreen ? 'fixed' : 'relative',
//           top: isFullScreen ? '0' : 'auto',
//           left: isFullScreen ? '0' : 'auto',
//           right: isFullScreen ? '0' : 'auto',
//           bottom: isFullScreen ? '0' : 'auto',
//           zIndex: isFullScreen ? 9999 : 'auto',
//           background: 'var(--card-bg-color)',
//           padding: isFullScreen ? '24px' : '0',
//           overflow: 'auto',
//           height: isFullScreen ? '100vh' : 'auto'
//         }}>
//           {/* Table Header */}
//           <Flex gap={4} paddingBottom={4} style={{ 
//             borderBottom: '1px solid var(--card-border-color)',
//             position: 'sticky',
//             top: isFullScreen ? '24px' : '0',
//             background: 'var(--card-bg-color)',
//             zIndex: 1000,
//             padding: '12px',
//             marginBottom: '16px',
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}>
//             <Box flex={1.5}><Text size={1} weight="semibold">Topic</Text></Box>
//             <Box flex={1.5}><Text size={1} weight="semibold">Category</Text></Box>
//             <Box flex={1.5}><Text size={1} weight="semibold">Reference</Text></Box>
//             <Box flex={2}><Text size={1} weight="semibold">Blog Title</Text></Box>
//             <Box flex={2}><Text size={1} weight="semibold">Blog Image</Text></Box>
//             <Box flex={2}><Text size={1} weight="semibold">Blog Text</Text></Box>
//             <Box flex={2}><Text size={1} weight="semibold">Meta Text</Text></Box>
//             <Box flex={2}><Text size={1} weight="semibold">Meta Description</Text></Box>
//             <Box flex={1.5}><Text size={1} weight="semibold">URL</Text></Box>
//             <Box flex={1}><Text size={1} weight="semibold">Author</Text></Box>
//             <Box flex={1}><Text size={1} weight="semibold">Created</Text></Box>
//             <Box flex={1.5}><Text size={1} weight="semibold">Actions</Text></Box>
//           </Flex>

//           {/* Post Rows */}
//           <Stack space={4} style={{ marginTop: '16px', paddingBottom: '24px' }}>
//             {posts.map((post, index) => (
//               <Flex key={index} gap={4} align="center" style={{
//                 padding: '12px',
//                 borderRadius: '4px',
//                 background: 'var(--card-code-bg-color)',
//                 marginBottom: '8px'
//               }}>
//                 <Box flex={1.5}>
//                   <TextInput
//                     value={post.topic}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, topic: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Enter topic"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={1.5}>
//                   <TextInput
//                     value={post.category}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, category: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Enter category"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={1.5}>
//                   <TextInput
//                     value={post.reference}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, reference: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Enter reference"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={2}>
//                   <TextInput
//                     value={post.blogTitle}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, blogTitle: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated blog title"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={2}>
//                   <TextInput
//                     value={post.blogImage}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, blogImage: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated blog image"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={2}>
//                   <TextInput
//                     value={post.blogText}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, blogText: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated blog text"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={2}>
//                   <TextInput
//                     value={post.blogMetaText}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, blogMetaText: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated meta text"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={2}>
//                   <TextInput
//                     value={post.metaDescription}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, metaDescription: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated meta description"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={1.5}>
//                   <TextInput
//                     value={post.urlTitle}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, urlTitle: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="Generated URL"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={1}>
//                   <TextInput
//                     value={post.author}
//                     onChange={(event) => {
//                       const newPosts = [...posts];
//                       newPosts[index] = { ...post, author: event.currentTarget.value };
//                       setPosts(newPosts);
//                     }}
//                     placeholder="AI Generated"
//                     padding={3}
//                   />
//                 </Box>
//                 <Box flex={1}>
//                   <Text size={1}>{new Date(post.createdAt).toLocaleDateString()}</Text>
//                 </Box>
//                 <Box flex={1.5}>
//                   <Flex gap={2}>
//                     <Button
//                       fontSize={1}
//                       mode="ghost"
//                       padding={3}
//                       text="Remove"
//                       tone="critical"
//                       onClick={() => setPosts(posts.filter((_, i) => i !== index))}
//                     />
//                     <Button
//                       fontSize={1}
//                       mode="ghost"
//                       padding={3}
//                       text="Generate"
//                       tone="primary"
//                       onClick={() => handleGenerateContent(post, index)}
//                       disabled={!post.topic || !post.category || isGenerating}
//                     />
//                     <Button
//                       fontSize={1}
//                       mode="ghost"
//                       padding={3}
//                       text="Publish"
//                       tone="positive"
//                       onClick={() => handlePublishPost(post)}
//                       disabled={!post.blogTitle || !post.blogText || isPublishing}
//                     />
//                   </Flex>
//                 </Box>
//               </Flex>
//             ))}
//           </Stack>
//         </div>
//       </Stack>
//     </Card>
//   );
// });

// export default GeneratePostsWithAI 


'use client'

import React, { forwardRef, ForwardedRef, useState } from 'react'
import { Box, Button, Card, Flex, Stack, Text, useToast } from '@sanity/ui'
import { UserComponent } from 'sanity/desk'
import { AIPost } from '../types/AIPost'
import { useAuthorsAndCategories } from '../hooks/useAuthorsAndCategories'
import { generateAIContent } from '../services/generateAIContent'
import { publishPost } from '../services/publishPost'
import { generatePostsStyles } from '../styles/generatePostsStyles'
import { PostFields } from './PostFields'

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
  const { categories, authors } = useAuthorsAndCategories();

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
          onClick={() => {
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
          }}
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
              <PostFields
                post={post}
                index={index}
                posts={posts}
                setPosts={setPosts}
                categories={categories}
                authors={authors}
              />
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