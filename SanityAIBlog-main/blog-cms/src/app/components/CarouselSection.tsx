'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

interface Post {
  _id: string
  title: string
  excerpt: string
  mainImage: string
  publishedAt: string
  categories: { title: string }[]
  author: { name: string } | null
}

interface CarouselSectionProps {
  posts: Post[]
}

// Helper function for consistent date formatting
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export default function CarouselSection({ posts }: CarouselSectionProps) {
  const [isListView, setIsListView] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [direction, setDirection] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-slide interval (2 seconds)
  const SLIDE_INTERVAL = 2000

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection)
    setActiveIndex((prevIndex) => {
      let newIndex = prevIndex + newDirection
      if (newIndex < 0) newIndex = posts.length - 1
      if (newIndex >= posts.length) newIndex = 0
      return newIndex
    })
  }, [posts.length])

  // Auto-slide effect
  useEffect(() => {
    setMounted(true)
    
    if (!isListView && !isPaused) {
      const slideTimer = setInterval(() => {
        paginate(1)
      }, SLIDE_INTERVAL)

      return () => clearInterval(slideTimer)
    }
  }, [isListView, isPaused, paginate])

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  return (
    <section 
      className={`relative ${isListView ? 'list-view min-h-[60vh]' : 'h-[65vh]'} mb-0 bg-[#D4C4B5] mt-0 pt-0`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[2000px] mx-auto relative h-full">
        <div className="absolute top-4 right-8 z-50 flex gap-4">
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${!isListView ? 'bg-white text-black' : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/30'}`}
            onClick={() => setIsListView(false)}
          >
            Carousel
          </button>
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${isListView ? 'bg-white text-black' : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/30'}`}
            onClick={() => setIsListView(true)}
          >
            List
          </button>
        </div>
        
        <div className={`${isListView ? 'grid grid-cols-1 gap-8 p-8' : 'relative h-full overflow-hidden'}`}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
            {posts.map((post, index) => (
              index === activeIndex || isListView ? (
                <motion.article 
                  key={`${post._id}-${isListView ? 'list' : 'carousel'}-${index}`}
                  custom={direction}
                  variants={variants}
                  initial={isListView ? false : "enter"}
                  animate={isListView ? false : "center"}
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  drag={!isListView ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x)
                    if (swipe < -swipeConfidenceThreshold) {
                      paginate(1)
                    } else if (swipe > swipeConfidenceThreshold) {
                      paginate(-1)
                    }
                  }}
                  className={`relative ${!isListView ? 'absolute inset-0 h-full w-full' : 'min-h-[50vh]'}`}
                >
                  {post.mainImage && (
                    <div key={`content-wrapper-${post._id}-${index}`} className="h-full">
                      <div className="absolute inset-0 w-full h-full">
                        <Image
                          src={post.mainImage}
                          alt={post.title}
                          fill
                          className="object-cover"
                          priority
                          quality={90}
                        />
                        <div className="absolute inset-0 bg-black/60" />
                      </div>
                      <div className="relative z-10 h-full flex items-center">
                        <div className="container mx-auto px-4 md:px-8">
                          <div className="max-w-4xl">
                            <div className="flex gap-3 mb-3">
                              {post.categories?.map((cat, catIndex) => (
                                <Link
                                  key={`${post._id}-${cat.title}-${catIndex}`}
                                  href={`/category/${encodeURIComponent(cat.title.toLowerCase())}`}
                                  className="px-3 py-1 rounded-full text-sm font-medium bg-white/10 text-white backdrop-blur-sm
                                    hover:bg-white/30 transition-all duration-300"
                                >
                                  {cat.title}
                                </Link>
                              ))}
                            </div>
                            <Link href={`/post/${post._id}`} className="group block">
                              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                                {post.title}
                              </h2>
                              <p className="text-sm md:text-base text-gray-300 mb-3 max-w-2xl leading-relaxed line-clamp-2">
                                {post.excerpt}
                              </p>
                              <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <div className="flex items-center">
                                  <span>{post.author?.name || 'Anonymous'}</span>
                                </div>
                                <span>•</span>
                                <span suppressHydrationWarning>
                                  {mounted ? formatDate(post.publishedAt) : ''}
                                </span>
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.article>
              ) : null
            ))}
          </AnimatePresence>

          {/* Navigation Arrows */}
          {!isListView && (
            <div key="navigation-arrows" className="absolute inset-0 pointer-events-none">
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 pointer-events-auto"
                onClick={() => paginate(-1)}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 pointer-events-auto"
                onClick={() => paginate(1)}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom gradient transition to connect with Latest Stories section */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-[#D4C4B5] to-[#F9F6F3] z-10"></div>
    </section>
  )
} 