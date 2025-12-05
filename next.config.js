const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'lh3.googleusercontent.com',
      'sc04.alicdn.com',
      's.alicdn.com',
      'cbu01.alicdn.com',
      'localhost',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.alicdn.com',
      },
    ],
  },
  experimental: {
    serverActions: true,
  },
};

module.exports = withPWA(nextConfig);
