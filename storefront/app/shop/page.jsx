import { getJson } from "@/lib/api";
import ShopClient from "@/components/ShopClient";

export const metadata = {
  title: "Shop",
  description: "Browse all products. Order now with cash on delivery.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [data, categories] = await Promise.all([
    getJson("/api/products", { products: [] }),
    getJson("/api/category", []),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Shop</h1>
      <ShopClient
        initialProducts={data.products ?? []}
        categories={Array.isArray(categories) ? categories : []}
      />
    </main>
  );
}
