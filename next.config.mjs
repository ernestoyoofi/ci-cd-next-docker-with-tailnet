/** @type {import('next').NextConfig} */

console.log(`[Next Config]: Output as ${process.env.STANDALONE_MODE?"standalone":"default"}`)

const nextConfig = {
  // To decrease size next.js on docker build, using output standalone is solution
  output: process.env?.STANDALONE_MODE? "standalone":undefined,
  images: {
    unoptimized: false, // Keep use optimized image
    remotePatterns: [ // Allow all remote patterns optimization
      { protocol: "http", hostname: "**" },
      { protocol: "https", hostname: "**" },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "5GB" // Server action body request
    },
  },
  reactStrictMode: true,
  compress: false, // Set this option compress to false if proxy with Nginx
  devIndicators: false // Hidden Developer Indicator
};

export default nextConfig;
