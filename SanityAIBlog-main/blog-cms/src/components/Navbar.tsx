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
        
        console.log('Fetched categories:', fetchedCategories);
        console.log('Fetched logo:', fetchedLogo);
        
        setCategories(fetchedCategories);
        setLogo(fetchedLogo);
        
        console.log('Logo state updated:', fetchedLogo);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, []);

  // Close search results when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search function
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery) {
        setIsSearching(true);
        try {
          const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
          const data = await response.json();
          setSearchResults(data.posts);
          setSearchMessage(data.message);
          setShowResults(true);
        } catch (error) {
          console.error('Search failed:', error);
          setSearchMessage('Failed to perform search');
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
        setSearchMessage('');
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowResults(false);
    }
  };

  return (
    <nav className="bg-[#FAF0E6] shadow-lg relative">
      {/* Bottom edge gradient transition to beige */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-b from-[#FAF0E6] to-[#D4C4B5] z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center mr-6">
              {logo?.imageUrl ? (
                <Image
                  src={logo.imageUrl}
                  alt={logo.altText || 'Site Logo'}
                  width={220}
                  height={50}
                  className="h-11 w-auto object-contain"
                  priority
                  sizes="220px"
                />
              ) : (
                <div className="w-[220px] h-11 bg-gray-100 animate-pulse rounded">
                  <span className="sr-only">Loading logo...</span>
                </div>
              )}
            </Link>

            {/* Desktop Navigation - Categories */}
            <div className="hidden sm:flex sm:space-x-4">
              {categories.map((category) => (
                <Link
                  key={category.title}
                  href={`/category/${encodeURIComponent(category.title.toLowerCase().trim())}`}
                  className="inline-flex items-center px-2 py-2 text-sm font-medium text-gray-900 hover:text-gray-500"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar with 3D Effect */}
            <div className="hidden md:block relative" ref={searchRef}>
              <form onSubmit={handleSearch} className="relative">
                <div className="relative flex items-center">
                  <div className="relative w-64 rounded-full bg-white shadow-md overflow-hidden" style={{
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), inset 0 -2px 5px rgba(0, 0, 0, 0.05)',
                    border: '1px solid rgba(0, 0, 0, 0.06)'
                  }}>
                    <input
                      type="text"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-5 py-2.5 text-sm text-gray-900 border-none rounded-full focus:outline-none bg-transparent"
                      style={{ boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.08)' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#F9F6F3] shadow-md hover:shadow-lg transition-all duration-300"
                    style={{
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1), inset 0 -2px 3px rgba(0, 0, 0, 0.05)',
                      border: '1px solid rgba(0, 0, 0, 0.06)',
                      transform: 'translateY(0px)'
                    }}
                    onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(1px)'}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
                  >
                    {isSearching ? (
                      <svg className="animate-spin h-5 w-5 text-[#4A3B27]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-[#4A3B27]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                {post.mainImage && (
                                  <div className="flex-shrink-0 w-12 h-12 relative">
                                    <Image
                                      src={post.mainImage}
                                      alt={post.title}
                                      fill
                                      className="object-cover rounded"
                                    />
                                  </div>
                                )}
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

            {/* Contact Us Button with Email Icon */}
            <button
              onClick={() => setIsContactOpen(true)}
              className="p-2.5 rounded-full bg-orange-100 shadow-md hover:shadow-lg transition-all duration-300"
              style={{
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1), inset 0 -2px 3px rgba(0, 0, 0, 0.05)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                transform: 'translateY(0px)',
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(1px)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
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