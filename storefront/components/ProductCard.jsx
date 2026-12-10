import Image from "next/image";
import Link from "next/link";
import { imageUrl } from "@/lib/api";

export default function ProductCard({ product }) {
  return (
    <div className="flex max-w-xs flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div>
        <div className="relative mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-md bg-gray-100">
          {product.image ? (
            <Image
              src={imageUrl(product.image)}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          ) : (
            <span className="text-sm text-gray-400">No Image</span>
          )}
        </div>

        <h2 className="mb-2 truncate text-lg font-semibold text-gray-800">
          {product.name}
        </h2>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">{product.price}৳</span>
        <Link
          href={`/products/${product.slug || product._id}`}
          className="rounded bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
