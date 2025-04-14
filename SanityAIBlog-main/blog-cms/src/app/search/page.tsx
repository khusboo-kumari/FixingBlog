import { client } from '@/lib/sanity';
import Link from 'next/link';
import Image from 'next/image';

interface SearchPageProps {
  searchParams: { q: string };
}

async function getSearchResults(query: string) {
  const posts = await client.fetch(
    `*[_type == "post" && (
      lower(title) match $query ||
      lower(excerpt) match $query ||
      lower(pt::text(content)) match $query ||
      count((categories[]->title)[lower(@) match $query]) > 0
    )] {
      _id,
      title,
      excerpt,
      "mainImage": mainImage.asset->url,
      publishedAt,
      "category": categories[0]->title,
      "author": author->name
    }`,
    { query: `*${query.toLowerCase()}*` }
  );
  return posts;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const posts = await getSearchResults(query);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-semibold mb-6">
        Search Results for "{query}"
      </h1>
      
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No posts found matching your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link 
              key={post._id} 
              href={`/post/${post._id}`}
              className="group"
            >
              <article className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-200 hover:scale-[1.02]">
                {post.mainImage && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={post.mainImage}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-[#8b572a] transition-colors">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    {post.category && (
                      <span className="bg-gray-100 px-2 py-1 rounded">
                        {post.category}
                      </span>
                    )}
                    {post.author && (
                      <span>By {post.author}</span>
                    )}
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
} 