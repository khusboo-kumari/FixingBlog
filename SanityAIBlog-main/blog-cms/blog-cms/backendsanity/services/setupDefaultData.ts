import { sanityClient } from '../lib/sanityClient';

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

export const setupDefaultData = async () => {
  try {
    // Check if categories exist
    const existingCategories = await sanityClient.fetch(`*[_type == "category"]`);
    if (existingCategories.length === 0) {
      console.log('Creating default categories...');
      for (const category of defaultCategories) {
        await sanityClient.create({
          _type: 'category',
          ...category,
          slug: {
            _type: 'slug',
            current: category.title.toLowerCase().replace(/\s+/g, '-')
          }
        });
      }
    }

    // Check if authors exist
    const existingAuthors = await sanityClient.fetch(`*[_type == "author"]`);
    if (existingAuthors.length === 0) {
      console.log('Creating default authors...');
      for (const author of defaultAuthors) {
        await sanityClient.create({
          _type: 'author',
          ...author,
          slug: {
            _type: 'slug',
            current: author.name.toLowerCase().replace(/\s+/g, '-')
          }
        });
      }
    }

    console.log('Default data setup complete!');
    return { success: true };
  } catch (error) {
    console.error('Error setting up default data:', error);
    return { success: false, error };
  }
}; 