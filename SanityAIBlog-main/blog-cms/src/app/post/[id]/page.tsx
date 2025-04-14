export const dynamic = 'force-dynamic'
export const revalidate = 0

import Link from 'next/link';
import { getPostById } from '@/lib/sanity';
import PostContent from './PostContent';

interface PostPageProps {
  params: {
    id: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  if (!params.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Invalid Post ID</h1>
          <p className="text-gray-600 mb-8">No post ID was provided.</p>
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  try {
    console.log('Fetching post with ID:', params.id);
    const post = await getPostById(params.id);
    
    console.log('Server debug - Post data received:', {
      title: post?.title,
      hasBlogText: !!post?.blogText,
      hasMetaText: !!post?.metaText,
      hasMetaDescription: !!post?.metaDescription,
      hasBlogMetaText: !!post?.blogMetaText,
      contentLength: post?.content?.length || 0
    });

    if (!post) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The post you're looking for doesn't exist or has been removed.</p>
            <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
              Return to Homepage
            </Link>
          </div>
        </div>
      );
    }

    // Ensure categories are properly formatted
    const formattedPost = {
      ...post,
      categories: post.categories || []
    };

    return <PostContent post={formattedPost} />;
  } catch (error) {
    console.error('Error fetching post:', error);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Error Loading Post</h1>
          <p className="text-gray-600 mb-8">There was an error loading this post. Please try again later.</p>
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }
} 