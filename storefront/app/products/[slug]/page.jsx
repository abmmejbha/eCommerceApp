import Image from "next/image";
import { notFound } from "next/navigation";
import { API, imageUrl } from "@/lib/api";
import AddToCart from "@/components/AddToCart";

async function getProduct(slug) {
  try {
    const res = await fetch(`${API}/api/products/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // backend unreachable -> show 404 instead of crashing
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  const description = product.description.slice(0, 155);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      images: [imageUrl(product.image)],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: imageUrl(product.image),
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: product.price,
      availability:
        product.countInStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${process.env.SITE_URL}/products/${product.slug}`,
    },
  };

  return (
    <main className="mx-auto grid max-w-5xl gap-8 p-6 md:grid-cols-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Image
        src={imageUrl(product.image)}
        alt={product.name}
        width={800}
        height={800}
        priority
        className="h-auto w-full rounded object-cover"
      />
      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-1 text-gray-500">{product.brand}</p>
        <p className="mt-4 text-2xl font-semibold">৳{product.price}</p>
        <p className="mt-2">
          {product.countInStock > 0 ? "In stock" : "Out of stock"}
        </p>
        <p className="mt-4 whitespace-pre-line">{product.description}</p>
        <AddToCart
          product={{
            _id: product._id,
            slug: product.slug,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
          }}
        />
      </div>
    </main>
  );
}