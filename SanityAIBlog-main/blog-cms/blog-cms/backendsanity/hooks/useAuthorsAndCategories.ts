import { useState, useEffect } from 'react';
import { sanityClient } from '../lib/sanityClient';

interface Category {
  title: string;
}

interface Author {
  name: string;
}

export const useAuthorsAndCategories = () => {
  const [categories, setCategories] = useState<Array<Category>>([]);
  const [authors, setAuthors] = useState<Array<Author>>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesResult, authorsResult] = await Promise.all([
          sanityClient.fetch(`*[_type == "category" && !(_id in path("drafts.**"))] {
            title
          }`),
          sanityClient.fetch(`*[_type == "author"] {
            name
          }`)
        ]);
        setCategories(categoriesResult);
        setAuthors(authorsResult);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    
    fetchData();
  }, []);

  return { categories, authors };
}; 