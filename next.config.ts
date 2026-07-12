import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'rytjtsyfehwyplognuox.supabase.co', // Add your Supabase hostname here
      },
      {
       protocol: 'https',
        hostname: 'rytjtsyfehwyplognuox.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;