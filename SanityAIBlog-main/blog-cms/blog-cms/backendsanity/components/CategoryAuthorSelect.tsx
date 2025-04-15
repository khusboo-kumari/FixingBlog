import React, { useEffect } from 'react';
import { Box, Select } from '@sanity/ui';
import { useAuthorsAndCategories } from '../hooks/useAuthorsAndCategories';
import { setupDefaultData } from '../services/setupDefaultData';

interface CategoryAuthorSelectProps {
  selectedCategory: string;
  selectedAuthor: string;
  onCategoryChange: (value: string) => void;
  onAuthorChange: (value: string) => void;
}

export const CategoryAuthorSelect: React.FC<CategoryAuthorSelectProps> = ({
  selectedCategory,
  selectedAuthor,
  onCategoryChange,
  onAuthorChange,
}) => {
  const { categories, authors, loading, error } = useAuthorsAndCategories();

  useEffect(() => {
    const initializeData = async () => {
      try {
        await setupDefaultData();
      } catch (error) {
        console.error('Error initializing data:', error);
      }
    };

    initializeData();
  }, []);

  if (loading) {
    return <div>Loading categories and authors...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Box>
      <Box marginBottom={3}>
        <Select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.currentTarget.value)}
          padding={3}
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category._id} value={category.title}>
              {category.title}
            </option>
          ))}
        </Select>
      </Box>
      <Box>
        <Select
          value={selectedAuthor}
          onChange={(event) => onAuthorChange(event.currentTarget.value)}
          padding={3}
        >
          <option value="">Select Author</option>
          {authors.map((author) => (
            <option key={author._id} value={author.name}>
              {author.name}
            </option>
          ))}
        </Select>
      </Box>
    </Box>
  );
}; 