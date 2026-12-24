import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: 'security',
  },
  async redirects() {
    return [
      {
        source: '/about',
        destination: '/about-me',
        permanent: true,
      },
      {
        source: '/ideas-frameworks',
        destination: '/work',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
