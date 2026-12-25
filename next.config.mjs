/** @type {import('next').NextConfig} */
const nextConfig = {
  // Footer year, refreshed each time the site is built.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
};
export default nextConfig;
