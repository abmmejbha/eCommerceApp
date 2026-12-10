"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
} from "@/lib/redux/features/cart/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, hydrated } = useSelector((state) => state.cart);

  // wait for the saved cart to load from localStorage
  if (!hydrated) return <main className="mx-auto max-w-5xl px-4 py-6" />;

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        Cart Empty —{" "}
        <Link href="/shop" className="text-blue-600 hover:underline">
          Go to Shop
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold">Shopping Cart</h1>
      {cartItems.map((item) => (
        <div key={item._id} className="mb-4 border-b pb-4">
          <Link
            href={`/products/${item.slug || item._id}`}
            className="font-semibold text-blue-600 hover:underline"
          >
            {item.name}
          </Link>
          <p>Price: {item.price}৳</p>

          <select
            value={item.qty}
            onChange={(e) => addToCartHandler(item, Number(e.target.value))}
            className="mt-2 rounded border p-1"
          >
            {[...Array(item.countInStock).keys()].map((x) => (
              <option key={x + 1} value={x + 1}>
                {x + 1}
              </option>
            ))}
          </select>

          <button
            onClick={() => removeFromCartHandler(item._id)}
            className="ml-3 text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="text-xl font-semibold">
        Total Price:{" "}
        {cartItems
          .reduce((acc, item) => acc + item.qty * item.price, 0)
          .toFixed(2)}
        ৳
      </h2>

      <Link
        href="/shipping"
        className="mt-4 inline-block rounded bg-brand-blue px-5 py-2 font-medium text-white hover:bg-brand-sky"
      >
        Proceed to checkout
      </Link>
    </main>
  );
}
