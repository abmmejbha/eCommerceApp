import { API } from "@/lib/api";

export default async function sitemap() {
  const site = process.env.SITE_URL;
  let products = [];
  try {
    const res = await fetch(`${API}/api/products/sitemap`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) products = await res.json();
  } catch (e) {}

  return [
    { url: site, lastModified: new Date() },
    ...products.map((p) => ({
      url: `${site}/products/${p.slug}`,
      lastModified: p.updatedAt,
    })),
  ];
}