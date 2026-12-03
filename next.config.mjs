/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 92],
  },
  // Old multi-page routes now live as sections on the one-page homepage.
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/work', destination: '/#work', permanent: true },
      // Slugs from the previous site
      { source: '/work/planpadi-:rest', destination: '/work/planpadi', permanent: true },
      { source: '/work/msc-hpms', destination: '/work/hpms', permanent: true },
      { source: '/work/unicure', destination: '/work/erp-platform', permanent: true },
      { source: '/work/tochi-health', destination: '/#experience', permanent: true },
    ];
  },
};

export default nextConfig;
