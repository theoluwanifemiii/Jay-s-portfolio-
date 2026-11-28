/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Old multi-page routes now live as sections on the one-page homepage.
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/work/:slug', destination: '/#work', permanent: true },
    ];
  },
};

export default nextConfig;
