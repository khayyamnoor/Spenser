/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // no eslint config is shipped; never block the Vercel build on lint
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
