import Image from "next/image";
import Link from "next/link";
import { API, imageUrl } from "@/lib/api";

export default async function Home() {
  const res = await fetch(`${API}/api/products`, { next: { revalidate: 60 } });
  const data = res.ok ? await res.json() : { products: [] };

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Our Products</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {data.products.map((p) => (
          <Link
            key={p._id}
            href={`/products/${p.slug || p._id}`}
            className="rounded border p-3"
          >
            <div className="relative mb-2 aspect-square w-full">
              <Image
                src={imageUrl(p.image)}
                alt={p.name}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
            <h2 className="font-semibold">{p.name}</h2>
            <p>৳{p.price}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
