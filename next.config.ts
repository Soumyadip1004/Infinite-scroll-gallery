import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.lummi.ai',
      },
      {
        protocol: 'https',
        hostname: 'www.lummi.ai',
      },
    ],
  },
};

export default nextConfig;
