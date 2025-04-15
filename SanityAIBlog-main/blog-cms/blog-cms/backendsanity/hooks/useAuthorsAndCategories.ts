import { useState, useEffect } from 'react';
import { sanityClient } from '../lib/sanityClient';

interface Category {
  _id: string;
  title: string;
  description?: string;
}

interface Author {
  _id: string;
  name: string;
  bio?: string;
}

export const useAuthorsAndCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch existing data
        const [categoriesResult, authorsResult] = await Promise.all([
          sanityClient.fetch(`*[_type == "category"] {
            _id,
            title,
            description
          }`),
          sanityClient.fetch(`*[_type == "author"] {
            _id,
            name,
            bio
          }`)
        ]);

        if (!categoriesResult?.length || !authorsResult?.length) {
          // Create default data if none exists
          const defaultCategories = [
            { title: 'Technology', description: 'Tech-related content' },
            { title: 'Lifestyle', description: 'Lifestyle and wellness' },
            { title: 'Business', description: 'Business and entrepreneurship' },
            { title: 'Travel', description: 'Travel and adventures' },
            { title: 'Food', description: 'Food and cuisine' }
          ];

          const defaultAuthors = [
            { name: 'AI Generated', bio: 'AI-generated content' },
            { name: 'Admin', bio: 'Site administrator' }
          ];

          // Create categories if they don't exist
          if (!categoriesResult?.length) {
            const createdCategories = await Promise.all(
              defaultCategories.map(category =>
                sanityClient.create({
                  _type: 'category',
                  ...category,
                  slug: {
                    _type: 'slug',
                    current: category.title.toLowerCase().replace(/\s+/g, '-')
                  }
                })
              )
            );
            setCategories(createdCategories);
          } else {
            setCategories(categoriesResult);
          }

          // Create authors if they don't exist
          if (!authorsResult?.length) {
            const createdAuthors = await Promise.all(
              defaultAuthors.map(author =>
                sanityClient.create({
                  _type: 'author',
                  ...author,
                  slug: {
                    _type: 'slug',
                    current: author.name.toLowerCase().replace(/\s+/g, '-')
                  }
                })
              )
            );
            setAuthors(createdAuthors);
          } else {
            setAuthors(authorsResult);
          }
        } else {
          setCategories(categoriesResult);
          setAuthors(authorsResult);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to fetch categories and authors');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { categories, authors, loading, error };
}; 