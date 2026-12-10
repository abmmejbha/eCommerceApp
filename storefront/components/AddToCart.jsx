"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { addToCart } from "@/lib/redux/features/cart/cartSlice";

// `product` is passed from the (server) product page, already trimmed to the
// fields the cart needs: _id, slug, name, image, price, countInStock.
export default function AddToCart({ product }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const [qty, setQty] = useState(1);

  if (!(product.countInStock > 0)) return null;

  const handleAdd = () => {
    dispatch(addToCart({ ...product, qty }));
    router.push("/cart");
  };

  return (
    <div className="mt-6 flex items-center gap-3">
      <select
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
        className="rounded border p-2"
        aria-label="Quantity"
      >
        {[...Array(product.countInStock).keys()].map((x) => (
          <option key={x + 1} value={x + 1}>
            {x + 1}
          </option>
        ))}
      </select>
      <button
        onClick={handleAdd}
        className="rounded bg-brand-blue px-5 py-2 font-medium text-white transition hover:bg-brand-sky"
      >
        Add to cart
      </button>
    </div>
  );
}
