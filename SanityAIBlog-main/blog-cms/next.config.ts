/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.rankingeek.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
};

export default nextConfig;
