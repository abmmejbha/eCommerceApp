export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/cart", "/checkout", "/profile"],
    },
    sitemap: `${process.env.SITE_URL}/sitemap.xml`,
  };
}