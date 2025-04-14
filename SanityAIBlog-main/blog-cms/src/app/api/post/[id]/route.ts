import { NextResponse } from 'next/server';

// Mock posts data (matching the data shown in the UI)
const posts = [
  {
    id: 1,
    title: "Getting Started with Web Development",
    excerpt: "A comprehensive guide for beginners starting their journey in web development.",
    content: "Web development is an exciting field that combines creativity with technical skills. This guide will help you understand the fundamentals of web development, including HTML, CSS, and JavaScript. We'll cover best practices, tools, and resources to get you started on your journey.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "2024-03-26",
    author: "John Doe",
    category: "Technology"
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    excerpt: "Deep dive into React Hooks and how they revolutionize state management.",
    content: "React Hooks have transformed how we handle state and side effects in React applications. This comprehensive guide explores useState, useEffect, useContext, and custom hooks, with practical examples and best practices.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "2024-03-25",
    author: "Jane Smith",
    category: "Technology"
  },
  {
    id: 3,
    title: "Travel Photography Tips",
    excerpt: "Master the art of capturing stunning travel photos with these expert tips.",
    content: "Travel photography is about capturing the essence of a place and its culture. Learn about composition techniques, camera settings, and post-processing tips to create memorable travel photos that tell compelling stories.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "2024-03-21",
    author: "Emma Davis",
    category: "Photography"
  },
  {
    id: 4,
    title: "Mindful Meditation Guide",
    excerpt: "Discover the benefits of meditation and learn how to start your practice.",
    content: "Mindful meditation is a powerful tool for reducing stress and improving mental clarity. This guide covers meditation techniques, breathing exercises, and tips for establishing a regular practice that fits your lifestyle.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "2024-03-20",
    author: "David Chen",
    category: "Wellness"
  },
  {
    id: 5,
    title: "Sustainable Living Tips",
    excerpt: "Simple ways to reduce your environmental impact and live sustainably.",
    content: "Living sustainably doesn't have to be complicated. Learn practical tips for reducing waste, conserving energy, and making eco-friendly choices in your daily life. Small changes can make a big difference for our planet.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "2024-03-19",
    author: "Lisa Green",
    category: "Environment"
  }
];

// Function to generate a post based on ID
function generatePost(id: number) {
  const topics = {
    food: {
      title: 'Everything You Need to Know About Food',
      excerpt: 'Comprehensive guide about food, covering essential tips, trends, and insights.',
      content: 'Food is not just sustenance; it is a journey of flavors, nutrition, and culture. This guide explores the fundamentals of healthy eating, cooking techniques, and food appreciation.',
      category: 'Food',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    beauty: {
      title: 'Complete Guide to Beauty and Self-Care',
      excerpt: 'Complete guide to beauty, skincare, and self-care routines.',
      content: 'Beauty is about feeling confident and taking care of yourself. Discover essential skincare routines, makeup techniques, and self-care practices for a healthier, more confident you.',
      category: 'Beauty',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    }
  };

  const topic = id >= 1004 ? 'beauty' : 'food';
  const topicContent = topics[topic];

  return {
    id,
    ...topicContent,
    date: new Date().toISOString().split('T')[0],
    author: 'Blog AI',
    isGenerated: true
  };
}

interface RouteParams {
  id: string;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<RouteParams> }
) {
  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);

    // First, try to find an existing post
    const existingPost = posts.find(post => post.id === id);

    if (existingPost) {
      return NextResponse.json({ post: existingPost });
    }

    // If no existing post found and ID is > 1000, generate an AI post
    if (id > 1000) {
      const generatedPost = generatePost(id);
      return NextResponse.json({ post: generatedPost });
    }

    // If no post found and not an AI post ID, return 404
    return NextResponse.json(
      { error: 'Post not found' },
      { status: 404 }
    );
  } catch (error) {
    console.error('Error in GET:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 