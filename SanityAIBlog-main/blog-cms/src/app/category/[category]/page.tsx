export const dynamic = 'force-dynamic'
export const revalidate = 0

import Image from 'next/image'
import Link from 'next/link'
import { getPostsByCategory } from '@/lib/sanity'

interface Post {
  _id: string
  title: string
  excerpt: string
  mainImage: string
  publishedAt: string
  categories: { title: string }[]
  author: { name: string } | null
}

interface Props {
  params: {
    category: string
  }
}

const categoryColors: { [key: string]: string } = {
  'Technology': 'bg-blue-100 text-blue-800',
  'Health': 'bg-green-100 text-green-800',
  'Photography': 'bg-purple-100 text-purple-800',
  'Wellness': 'bg-amber-100 text-amber-800',
  'Environment': 'bg-emerald-100 text-emerald-800',
  'Marketing': 'bg-rose-100 text-rose-800',
  'default': 'bg-gray-100 text-gray-800'
}

// Generate static params for all possible categories
// export async function generateStaticParams() {
//   return []
// }

// export default async function CategoryPage({ params }: Props) {
//   try {
//     const category = await Promise.resolve(params.category)
//     const decodedCategory = decodeURIComponent(category)
//     const posts = await getPostsByCategory(decodedCategory)
export default async function CategoryPage({ params }: Props) {
  try {
    const decodedCategory = decodeURIComponent(params.category);
    const posts = await getPostsByCategory(decodedCategory);

    return (
      <div className="min-h-screen bg-[#F9F6F3]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link 
            href="/"
            className="inline-flex items-center text-[#8B7355] hover:text-[#4A3B27] transition-colors mb-8"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          <h1 className="text-4xl font-serif text-[#4A3B27] mb-4 capitalize">{decodedCategory}</h1>
          <p className="text-lg text-[#8B7355] mb-8">
            Explore all posts in {decodedCategory}
          </p>

          {posts.length > 0 ? (
            <div className="grid gap-8">
              {posts.map((post: Post) => (
                <article key={post._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div>
                    {post.mainImage && (
                      <Link href={`/post/${post._id}`}>
                        <div className="relative h-64 w-full">
                          <Image
                            src={post.mainImage}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover"
                            priority
                          />
                        </div>
                      </Link>
                    )}
                    <div className="p-6">
                      <Link href={`/post/${post._id}`}>
                        <h2 className="text-2xl font-serif text-[#4A3B27] mb-3 hover:text-[#8B7355] transition-colors">
                          {post.title}
                        </h2>
                      </Link>
                      <div className="flex items-center gap-4 text-[#8B7355] mb-4">
                        {post.author?.name && (
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                            </svg>
                            {post.author.name}
                          </span>
                        )}
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                          </svg>
                          {new Date(post.publishedAt).toLocaleDateString()}
                        </span>
                      </div>
                      {post.excerpt && (
                        <p className="text-[#4A3B27] mb-4">{post.excerpt}</p>
                      )}
                      <div className="flex gap-2">
                        {post.categories?.map(category => (
                          <Link
                            key={category.title}
                            href={`/category/${encodeURIComponent(category.title)}`}
                            className="bg-[#F0EBE3] text-[#8B7355] px-3 py-1 rounded-full text-sm hover:bg-[#E6DFD4] transition-colors"
                          >
                            {category.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl text-[#8B7355] mb-4">No posts found in this category.</h3>
              <Link 
                href="/"
                className="text-[#4A3B27] hover:text-[#8B7355] transition-colors"
              >
                Browse all posts
              </Link>
            </div>
          )}
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error in CategoryPage:', error);
    return (
      <div className="min-h-screen bg-[#F9F6F3] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#4A3B27] mb-4">Something went wrong</h1>
          <Link 
            href="/"
            className="text-[#8B7355] hover:text-[#4A3B27] transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }
} 