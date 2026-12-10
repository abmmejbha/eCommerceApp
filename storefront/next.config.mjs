const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.API_URL ||
  "http://localhost:3000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "user-management-backend-r07v.onrender.com",
      },
    ],
  },
  // Old React-router URL (/product/:id) -> new SEO URL (/products/:slug-or-id)
  async redirects() {
    return [
      { source: "/product/:id", destination: "/products/:id", permanent: true },
    ];
  },
  // Browser -> Next (same origin) -> Express. This keeps the httpOnly auth
  // cookie first-party, so login works even with `sameSite: "strict"` and
  // the backend does not need any CORS change.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;
