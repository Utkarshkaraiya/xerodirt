/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify's Next.js runtime is required for secure API routes and uploads.
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
