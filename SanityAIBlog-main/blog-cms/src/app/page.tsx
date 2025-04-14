// export const dynamic = 'force-dynamic'
// export const revalidate = 0

// import { getAllPosts, getAllCategories } from '@/lib/sanity'
// import PostGrid from './components/PostGrid'
// import CarouselSection from './components/CarouselSection'
// import Link from 'next/link'
// import { IconType } from 'react-icons'
// import { FaNewspaper, FaPlane, FaStore, FaShoppingBag } from 'react-icons/fa'
// import { GiLotus } from 'react-icons/gi'
// import { IoShirtOutline } from 'react-icons/io5'

// interface Category {
//   _id: string
//   title: string
//   image?: string
// }

// export default async function Home() {
//   const [posts, categories] = await Promise.all([
//     getAllPosts(),
//     getAllCategories()
//   ])
  
//   // Use the first 5 posts for the carousel
//   const featuredPosts = posts.slice(0, 5)
  
//   // Use the remaining posts for the grid
//   const gridPosts = posts.slice(5)

//   return (
//     <>
//       {/* Use a div instead of main to avoid Next.js container styles */}
//       <div className="w-full">
//         {/* Carousel Section - full width */}
//         <div className="w-full">
//           <CarouselSection posts={featuredPosts} />
//         </div>

//         {/* Pinterest-style Grid Section */}
//         <section className="pt-4 pb-12 px-4 relative overflow-hidden bg-[#F9F6F3]">
//           {/* Section Title */}
//           <div className="container mx-auto max-w-6xl mb-12">
//             <h2 className="text-4xl font-serif text-[#4A3B27] text-center mb-4">Latest Stories</h2>
//             <div className="w-24 h-1 bg-[#D4C4B5] mx-auto"></div>
//           </div>

//           {/* Decorative diagonal lines */}
//           <div className="absolute inset-0 opacity-20">
//             {[1, 2, 3].map((index) => (
//               <div
//                 key={`diagonal-${index}`}
//                 className="absolute h-[200%] w-[1px] bg-[#D4C4B5] rotate-45"
//                 style={{ left: `${30 * (index - 1)}%`, top: '-50%' }}
//               />
//             ))}
//           </div>

//           <div className="container mx-auto max-w-6xl relative">
//             <PostGrid posts={gridPosts} />

//             {/* Decorative corner elements */}
//             <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
//               <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
//                 <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
//               </svg>
//             </div>
//             <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2">
//               <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
//                 <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
//               </svg>
//             </div>
//           </div>
//         </section>

//         {/* Categories Section */}
//         <section className="py-16 bg-[#F5F5F1]">
//           <div className="container mx-auto px-4">
//             <div className="max-w-6xl mx-auto">
//               <h2 className="text-4xl font-serif text-[#4A3B27] text-center mb-12">
//                 Explore Categories
//               </h2>
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {categories.map((category: Category, index: number) => {
//                   // Map category titles to icons
//                   const getIconForCategory = (title: string) => {
//                     const iconMap: { [key: string]: IconType } = {
//                       'Yoga': GiLotus,
//                       'Tour': FaPlane,
//                       'SwiggyInstamart': FaStore,
//                       'The New York Times - AI & Tech': FaNewspaper,
//                       'Vogue': IoShirtOutline,
//                       'Jimmy Choo': FaShoppingBag,
//                       // Add more mappings as needed
//                     };
//                     return iconMap[title] || FaStore; // Default icon if no match
//                   };

//                   const Icon = getIconForCategory(category.title);
//                   const bgColors = [
//                     'bg-[#E6F3F3]', // Mint
//                     'bg-[#FFE8E0]', // Peach
//                     'bg-[#E0E8FF]', // Light Blue
//                     'bg-[#FFE0F0]', // Pink
//                     'bg-[#E0FFE8]', // Light Green
//                     'bg-[#F0E0FF]', // Lavender
//                     'bg-[#FFF0E0]', // Light Orange
//                     'bg-[#E0FFF0]'  // Seafoam
//                   ];
                  
//                   const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];

//                   // Create a unique key using both id and index as fallback
//                   const categoryKey = category._id ? `category-${category._id}` : `category-${category.title}-${index}`;

//                   return (
//                     <Link
//                       key={categoryKey}
//                       href={`/category/${encodeURIComponent(category.title.toLowerCase())}`}
//                       className="group"
//                     >
//                       <div className={`${randomBg} rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
//                         <div className="flex flex-col items-center text-center space-y-4">
//                           <div className="w-12 h-12 flex items-center justify-center text-[#4A3B27] group-hover:scale-110 transition-transform duration-300">
//                             <Icon size={32} />
//                           </div>
//                           <h3 className="text-sm font-medium text-[#4A3B27] uppercase tracking-wide">
//                             {category.title}
//                           </h3>
//                         </div>
//                       </div>
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   )
// }


export const dynamic = 'force-dynamic'
export const revalidate = 0

import { getAllPosts, getAllCategories } from '@/lib/sanity'
import PostGrid from './components/PostGrid'
import CarouselSection from './components/CarouselSection'
import Link from 'next/link'
import { IconType } from 'react-icons'
import { FaNewspaper, FaPlane, FaStore, FaShoppingBag } from 'react-icons/fa'
import { GiLotus } from 'react-icons/gi'
import { IoShirtOutline } from 'react-icons/io5'

interface Category {
  _id: string
  title: string
  image?: string
}

export default async function Home() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories()
  ])
  
  // Use the first 5 posts for the carousel
  const featuredPosts = posts.slice(0, 5)
  
  // Use the remaining posts for the grid
  const gridPosts = posts.slice(5)

  return (
    <>
      {/* Use a div instead of main to avoid Next.js container styles */}
      <div className="w-full">
        {/* Carousel Section - full width */}
        <div className="w-full">
          <CarouselSection posts={featuredPosts} />
        </div>

        {/* Pinterest-style Grid Section */}
        <section className="pt-4 pb-12 px-4 relative overflow-hidden bg-[#F9F6F3]">
          {/* Section Title */}
          <div className="container mx-auto max-w-6xl mb-12">
            <h2 className="text-4xl font-serif text-[#4A3B27] text-center mb-4">Latest Stories</h2>
            <div className="w-24 h-1 bg-[#D4C4B5] mx-auto"></div>
          </div>

          {/* Decorative diagonal lines */}
          <div className="absolute inset-0 opacity-20">
            {[1, 2, 3].map((index) => (
              <div
                key={`diagonal-${index}`}
                className="absolute h-[200%] w-[1px] bg-[#D4C4B5] rotate-45"
                style={{ left: `${30 * (index - 1)}%`, top: '-50%' }}
              />
            ))}
          </div>

          <div className="container mx-auto max-w-6xl relative">
            <PostGrid posts={gridPosts} />

            {/* Decorative corner elements */}
            <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
              <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
                <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
              </svg>
            </div>
            <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2">
              <svg width="60" height="60" viewBox="0 0 40 40" className="text-[#D4C4B5]">
                <path d="M20 1C20 1 22 14 28 20C34 26 39 28 39 28C39 28 26 30 20 36C14 42 12 39 12 39C12 39 10 26 4 20C-2 14 1 12 1 12C1 12 14 10 20 4C26 -2 20 1 20 1Z" fill="currentColor"/>
              </svg>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-[#F5F5F1]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-serif text-[#4A3B27] text-center mb-12">
                Explore Categories
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((category: Category, index: number) => {
                  // Map category titles to icons
                  const getIconForCategory = (title: string) => {
                    const iconMap: { [key: string]: IconType } = {
                      'Yoga': GiLotus,
                      'Tour': FaPlane,
                      'SwiggyInstamart': FaStore,
                      'The New York Times - AI & Tech': FaNewspaper,
                      'Vogue': IoShirtOutline,
                      'Jimmy Choo': FaShoppingBag,
                      // Add more mappings as needed
                    };
                    return iconMap[title] || FaStore; // Default icon if no match
                  };

                  const Icon = getIconForCategory(category.title);
                  const bgColors = [
                    'bg-[#E6F3F3]', // Mint
                    'bg-[#FFE8E0]', // Peach
                    'bg-[#E0E8FF]', // Light Blue
                    'bg-[#FFE0F0]', // Pink
                    'bg-[#E0FFE8]', // Light Green
                    'bg-[#F0E0FF]', // Lavender
                    'bg-[#FFF0E0]', // Light Orange
                    'bg-[#E0FFF0]'  // Seafoam
                  ];
                  
                  const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];

                  // Create a unique key using both id and index as fallback
                  const categoryKey = category._id ? `category-${category._id}` : `category-${category.title}-${index}`;

                  return (
                    <Link
                      key={categoryKey}
                      href={`/category/${encodeURIComponent(category.title.toLowerCase())}`}
                      className="group"
                    >
                      <div className={`${randomBg} rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
                        <div className="flex flex-col items-center text-center space-y-4">
                          <div className="w-12 h-12 flex items-center justify-center text-[#4A3B27] group-hover:scale-110 transition-transform duration-300">
                            <Icon size={32} />
                          </div>
                          <h3 className="text-sm font-medium text-[#4A3B27] uppercase tracking-wide">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
