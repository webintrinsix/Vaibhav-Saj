import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '*.run.app',
    'ais-dev-cz4xeyft455qcr7itpzwpx-976984771404.asia-southeast1.run.app',
    'ais-pre-cz4xeyft455qcr7itpzwpx-976984771404.asia-southeast1.run.app',
  ],
};

export default nextConfig;
