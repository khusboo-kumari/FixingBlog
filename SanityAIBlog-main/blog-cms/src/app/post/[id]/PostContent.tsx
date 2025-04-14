'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';

// Helper function for consistent date formatting
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

interface Post {
  title: string;
  mainImage?: string;
  categories: Array<{ _id: string; title: string }>;
  author?: { name: string };
  publishedAt: string;
  excerpt?: string;
  content?: any[];
  metaText?: string;
  metaDescription?: string;
  blogText?: string;
  blogMetaText?: string;
}

interface PostContentProps {
  post: Post;
}

export default function PostContent({ post }: PostContentProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Client-side debug logging to verify post data
    console.log('Client-side - Post data received:', {
      title: post.title,
      hasBlogText: !!post.blogText,
      blogTextLength: post.blogText?.length || 0,
      blogTextFirstChars: post.blogText ? post.blogText.substring(0, 30) + '...' : 'NONE',
      hasMetaText: !!post.metaText,
      metaTextFirstChars: post.metaText ? post.metaText.substring(0, 30) + '...' : 'NONE',
      hasMetaDescription: !!post.metaDescription,
      metaDescriptionFirstChars: post.metaDescription ? post.metaDescription.substring(0, 30) + '...' : 'NONE',
      hasBlogMetaText: !!post.blogMetaText,
      blogMetaTextFirstChars: post.blogMetaText ? post.blogMetaText.substring(0, 30) + '...' : 'NONE',
      hasCategories: Array.isArray(post.categories) && post.categories.length > 0,
      contentLength: post.content?.length || 0
    });
    
    setMounted(true);
  }, [post]);

  return (
    <article className="min-h-screen bg-[#F9F6F3] py-12 px-4 relative overflow-hidden">
      {/* Decorative diagonal lines */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[200%] w-[1px] bg-[#D4C4B5] rotate-45"
            style={{ left: `${30 * i}%`, top: '-50%' }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Back to Home Link */}
        <Link 
          href="/"
          className="inline-flex items-center text-[#8B7355] hover:text-[#4A3B27] transition-colors mb-8"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Post Header and Content in a single container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-md"
        >
          <h1 className="text-3xl md:text-4xl font-serif text-[#4A3B27] mb-4">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-[#8B7355] mb-6">
            {post.author?.name && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
                {post.author.name}
              </span>
            )}
            <div className="flex items-center gap-2">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                {formatDate(post.publishedAt)}
              </span>
              {Array.isArray(post.categories) && post.categories.length > 0 && (
                <div className="flex gap-2">
                  {post.categories.map((category) => (
                    <span
                      key={category._id}
                      className="bg-[#F0EBE3] text-[#8B7355] px-3 py-1 rounded-full text-sm"
                    >
                      {category.title}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {post.mainImage && (
            <div className="relative h-[400px] w-full rounded-lg overflow-hidden mb-8">
              <Image
                src={post.mainImage}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Meta Description Section */}
          {post.excerpt && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-[#4A3B27] mb-2">Summary</h3>
              <p className="text-lg text-[#4A3B27] italic border-l-4 border-[#D4C4B5] pl-4 py-2">
                {post.excerpt}
              </p>
            </div>
          )}

          {/* Meta Content Section */}
          {post.metaDescription && (
            <div className="mb-4">
              <div className="bg-[#F0EBE3] p-4 rounded-md text-[#4A3B27]">
                <p className="whitespace-pre-line">{post.metaDescription}</p>
              </div>
            </div>
          )}

          {post.metaText && (
            <div className="mb-4">
              <h3 className="text-lg font-medium text-[#4A3B27] mb-2">Key Points</h3>
              <div className="bg-[#F0EBE3] p-4 rounded-md text-[#4A3B27]">
                <p className="whitespace-pre-line">{post.metaText}</p>
              </div>
            </div>
          )}

          {post.blogMetaText && (
            <div className="mb-4">
              <h3 className="text-lg font-medium text-[#4A3B27] mb-2">Overview</h3>
              <div className="bg-[#F0EBE3] p-4 rounded-md text-[#4A3B27]">
                <p className="whitespace-pre-line">{post.blogMetaText}</p>
              </div>
            </div>
          )}
        
          {/* Post Content - directly inside the same container */}
          {post.blogText ? (
            <div className="mt-6">
              <div className="text-[#4A3B27]">
                <p className="whitespace-pre-line" data-testid="blog-content">{post.blogText}</p>
              </div>
            </div>
          ) : post.content && post.content.length > 0 ? (
            <div className="mt-6">
              <PortableText
                value={post.content}
                components={{
                  block: {
                    normal: ({children}) => <p className="text-[#4A3B27] mb-4">{children}</p>,
                    h1: ({children}) => <h1 className="text-3xl font-serif text-[#4A3B27] mb-6">{children}</h1>,
                    h2: ({children}) => <h2 className="text-2xl font-serif text-[#4A3B27] mb-4">{children}</h2>,
                    h3: ({children}) => <h3 className="text-xl font-serif text-[#4A3B27] mb-3">{children}</h3>,
                    blockquote: ({children}) => (
                      <blockquote className="border-l-4 border-[#D4C4B5] pl-4 italic my-6">
                        {children}
                      </blockquote>
                    ),
                  },
                  marks: {
                    strong: ({children}) => <strong className="font-semibold">{children}</strong>,
                    em: ({children}) => <em className="italic">{children}</em>,
                    link: ({value, children}) => {
                      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
                      return (
                        <a 
                          href={value?.href} 
                          target={target}
                          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                          className="text-[#8B7355] hover:text-[#4A3B27] underline transition-colors"
                        >
                          {children}
                        </a>
                      )
                    },
                  },
                  list: {
                    bullet: ({children}) => <ul className="list-disc pl-6 mb-4">{children}</ul>,
                    number: ({children}) => <ol className="list-decimal pl-6 mb-4">{children}</ol>,
                  },
                  types: {
                    image: ({value}) => (
                      <div className="relative h-[300px] w-full my-8">
                        <Image
                          src={value.asset.url}
                          alt={value.alt || 'Post image'}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain"
                        />
                      </div>
                    ),
                  }
                }}
              />
            </div>
          ) : post.excerpt ? (
            <p className="text-[#4A3B27]">{post.excerpt}</p>
          ) : (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
              <p className="text-amber-800">No content available for this post.</p>
              <p className="text-sm text-amber-600 mt-2">
                Please check if this post has been properly generated with content in Sanity.
              </p>
              <div className="mt-4 p-2 bg-gray-100 rounded text-xs font-mono overflow-auto">
                <pre>Debug info: Post has title "{post.title}" but no content fields were found.</pre>
              </div>
            </div>
          )}
        </motion.div>

        {/* Decorative corner elements */}
        <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
          <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
            <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2">
          <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
            <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </article>
  );
} 