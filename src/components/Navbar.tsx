'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Fragment } from 'react';
import ContactForm from './ContactForm';
import { getAllCategories, getLogo } from '@/lib/sanity';
import { useRouter } from 'next/navigation';

interface Category {
  title: string;
  description?: string;
}

interface Logo {
  title: string;
  imageUrl: string;
  altText: string;
}

interface SearchResult {
  _id: string;
  title: string;
  excerpt?: string;
  mainImage?: string;
  category?: string;
  author?: string;
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [logo, setLogo] = useState<Logo | null>(null);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const [searchMessage, setSearchMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Starting to fetch data...');
        const [fetchedCategories, fetchedLogo] = await Promise.all([
          getAllCategories(),
          getLogo()
        ]);
        
        console.log('Fetched logo data:', fetchedLogo);
        if (fetchedLogo?.imageUrl) {
          console.log('Logo URL:', fetchedLogo.imageUrl);
        } else {
          console.log('No logo URL found in fetched data');
        }
        
        setCategories(fetchedCategories);
        setLogo(fetchedLogo);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, []);

  // Debug log when logo changes
  useEffect(() => {
    console.log('Logo state updated:', logo);
  }, [logo]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    // Add your search logic here
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo from Sanity */}
            <Link href="/" className="flex-shrink-0 flex items-center mr-8">
              {logo && logo.imageUrl ? (
                <>
                  {/* Debug info */}
                  {process.env.NODE_ENV === 'development' && (
                    <div className="fixed top-0 left-0 bg-black text-white p-2 text-xs z-50">
                      Logo URL: {logo.imageUrl}
                    </div>
                  )}
                  <Image
                    src={logo.imageUrl}
                    alt={logo.altText || 'Site Logo'}
                    width={150}
                    height={40}
                    className="h-8 w-auto"
                    priority
                    sizes="150px"
                    // Force cache bust in development
                    {...(process.env.NODE_ENV === 'development' && {
                      key: logo.imageUrl + Date.now()
                    })}
                  />
                </>
              ) : (
                <div className="w-[150px] h-8 bg-gray-100 animate-pulse rounded">
                  <span className="sr-only">Loading logo...</span>
                </div>
              )}
            </Link>

            {/* Categories */}
            <div className="flex space-x-8">
              {categories.map((category) => (
                <Link
                  key={category.title}
                  href={`/category/${encodeURIComponent(category.title.toLowerCase().trim())}`}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-900 hover:text-gray-500"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side - Search and Contact */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="hidden md:block relative" ref={searchRef}>
              <form onSubmit={handleSearch} className="relative">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 px-4 py-2 text-sm text-gray-900 border rounded-full focus:outline-none focus:ring-2 focus:ring-[#8b572a] focus:border-[#8b572a]"
                  />
                  <button
                    type="submit"
                    className="absolute right-0 top-0 mt-2 mr-3"
                  >
                    {isSearching ? (
                      <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Search Results Dropdown */}
                {showResults && searchQuery && (
                  <div className="absolute z-50 mt-2 w-96 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    {searchResults.length > 0 ? (
                      <div className="max-h-96 overflow-y-auto">
                        <div className="p-2 bg-gray-50 border-b border-gray-200">
                          <p className="text-sm text-gray-600">{searchMessage}</p>
                        </div>
                        {searchResults.map((post) => (
                          <Link
                            key={post._id}
                            href={`/post/${post._id}`}
                            className="block hover:bg-gray-50"
                            onClick={() => {
                              setShowResults(false);
                              setSearchQuery('');
                            }}
                          >
                            <div className="p-4">
                              <div className="flex items-center gap-3">
                               
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-medium text-gray-900 truncate">
                                    {post.title}
                                  </p>
                                  {post.excerpt && (
                                    <p className="text-sm text-gray-500 truncate">
                                      {post.excerpt}
                                    </p>
                                  )}
                                  {post.category && (
                                    <p className="text-xs text-gray-400">
                                      {post.category}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-gray-500">
                        {searchMessage || 'No results found'}
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Contact Us Button */}
            <button
              onClick={() => setIsContactOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#8b572a] hover:bg-[#724820] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8b572a]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {isContactOpen && (
        <ContactForm onClose={() => setIsContactOpen(false)} />
      )}
    </nav>
  );
} 