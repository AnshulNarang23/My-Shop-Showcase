/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // ← THIS IS REQUIRED FOR NETLIFY STATIC DEPLOYMENT

  images: {
    // Note: Next.js does not support global qualities.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true, // ← IMPORTANT: Required for static export when using <Image>
  },
};

module.exports = nextConfig;
