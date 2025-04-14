import { NextResponse } from 'next/server';
import { client } from '@/lib/sanity';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.toLowerCase().trim() || '';

  if (!query) {
    return NextResponse.json({ 
      posts: [], 
      message: 'Please enter a search term' 
    });
  }

  try {
    // Search posts in Sanity using GROQ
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
        "author": author->name,
        content
      }`,
      { query: `*${query}*` }
    );

    return NextResponse.json({ 
      posts: posts,
      message: posts.length > 0 
        ? `Found ${posts.length} matching posts` 
        : 'No matching posts found'
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    );
  }
} 