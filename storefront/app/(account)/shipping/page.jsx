"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { saveShippingAddress } from "@/lib/redux/features/cart/cartSlice";

// Inner form is mounted only after the cart is loaded from localStorage,
// so the inputs start with the saved address.
function ShippingForm({ shippingAddress }) {
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || "");
  const [country, setCountry] = useState(shippingAddress.country || "");

  const dispatch = useDispatch();
  const router = useRouter();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    router.push("/placeorder");
  };

  const inputClass = "rounded border p-2";

  return (
    <form onSubmit={submitHandler} className="flex max-w-sm flex-col gap-3">
      <h1 className="text-2xl font-bold">Shipping</h1>
      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className={inputClass}
      />
      <input
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className={inputClass}
      />
      <input
        placeholder="Postal Code"
        value={postalCode}
        onChange={(e) => setPostalCode(e.target.value)}
        className={inputClass}
      />
      <input
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className={inputClass}
      />
      <button type="submit" className="rounded bg-blue-600 p-2 text-white">
        Continue
      </button>
    </form>
  );
}

export default function ShippingPage() {
  const { shippingAddress, hydrated } = useSelector((state) => state.cart);
  if (!hydrated) return null;
  return <ShippingForm shippingAddress={shippingAddress} />;
}
