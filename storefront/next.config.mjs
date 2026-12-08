/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "user-management-backend-r07v.onrender.com",
      },
    ],
  },
};

export default nextConfig;