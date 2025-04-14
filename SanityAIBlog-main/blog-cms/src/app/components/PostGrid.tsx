'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Post {
  _id: string;
  title: string;
  mainImage?: string;
  categories?: { title: string }[];
}

interface PostGridProps {
  posts: Post[];
}

// Motivational quotes to intersperse
const decorativeQuotes = [
  "Don't quit your day dream",
  "What if I can do it?",
  "Prove them wrong",
  "It's up to you",
  "Every moment matters"
];

export default function PostGrid({ posts }: PostGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, index) => {
        const isQuote = index % 3 === 1;
        const quoteIndex = Math.floor(index / 3) % decorativeQuotes.length;

        if (isQuote) {
          return (
            <motion.div
              key={`quote-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8"
            >
              <div className="bg-white rounded-lg p-6 shadow-md relative">
                <p className="text-xl font-serif text-[#4A3B27] text-center">
                  {decorativeQuotes[quoteIndex]}
                </p>
                {/* Decorative floral element */}
                <div className="absolute -top-3 -right-3">
                  <svg width="40" height="40" viewBox="0 0 40 40" className="text-[#D4C4B5]">
                    <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          );
        }

        return (
          <motion.div
            key={`post-${post._id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative p-4"
          >
            <Link href={`/post/${post._id}`} key={`link-${post._id}`}>
              <div className="bg-white rounded-lg p-3 shadow-md transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                {post.mainImage && (
                  <div className="relative aspect-square overflow-hidden rounded-sm">
                    <Image
                      src={post.mainImage}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="mt-3 text-center">
                  <h2 className="text-lg font-serif text-[#4A3B27] mb-2">{post.title}</h2>
                  {post.categories && post.categories.length > 0 && (
                    <p className="text-sm font-serif text-[#8B7355]">
                      {post.categories[0].title}
                    </p>
                  )}
                </div>
                {/* Decorative floral element */}
                <div className="absolute -bottom-2 -left-2">
                  <svg width="30" height="30" viewBox="0 0 40 40" className="text-[#D4C4B5]">
                    <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
} 