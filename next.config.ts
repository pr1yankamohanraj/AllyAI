import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/ally-academy',
        destination: '/allyai-academy',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
