interface PostPageProps {
  params: {
    id: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  // Properly handle the id parameter
  const { id } = params;
  const post = await getPostById(id);

  if (!post) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl font-semibold">Post not found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Rest of your post display code */}
      <article className="prose lg:prose-xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        {post.mainImage && (
          <img
            src={post.mainImage}
            alt={post.title}
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />
        )}
        <div className="flex items-center gap-3 text-gray-600 mb-4">
          {post.author?.name && (
            <>
              <span>By {post.author.name}</span>
              <span className="mx-2">•</span>
            </>
          )}
          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
          {post.categories && post.categories.map((category: { title: string }) => (
            <span
              key={category.title}
              className="bg-[#F0EBE3] text-[#8B7355] px-3 py-1 rounded-full text-sm"
            >
              {category.title}
            </span>
          ))}
        </div>
        <div className="prose max-w-none">{post.body}</div>
      </article>
    </div>
  );
} 