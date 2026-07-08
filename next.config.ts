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
        hostname: 'rytjtsyfehwyplognuox.supabase.co', // Ensure NO "https://" here
        pathname: '/storage/v1/object/public/**',     // This is the important path
      },
    ],
  },
};

export default nextConfig;