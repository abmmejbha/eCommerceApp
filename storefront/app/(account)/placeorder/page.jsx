"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useCreateOrderMutation } from "@/lib/redux/api/orderApiSlice";
import { clearCartItems } from "@/lib/redux/features/cart/cartSlice";

export default function PlaceOrderPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  useEffect(() => {
    if (cart.hydrated && !cart.shippingAddress.address) {
      router.replace("/shipping");
    }
  }, [cart.hydrated, cart.shippingAddress.address, router]);

  if (!cart.hydrated || !cart.shippingAddress.address) return null;

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
      }).unwrap();

      dispatch(clearCartItems());
      router.push(`/order/${res._id}`);
    } catch (err) {
      alert(err?.data?.error || "Order creation error!");
    }
  };

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Place Order</h1>
      <h2>
        Shipping Address: {cart.shippingAddress.address},{" "}
        {cart.shippingAddress.city}
      </h2>
      {cart.cartItems.map((item) => (
        <p key={item._id}>
          {item.name} × {item.qty} = {(item.qty * item.price).toFixed(2)}৳
        </p>
      ))}
      <h3 className="font-semibold">Total: {cart.totalPrice}৳</h3>
      <div className="flex gap-3 pt-2">
        <button
          disabled={isLoading || cart.cartItems.length === 0}
          onClick={placeOrderHandler}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:bg-blue-400"
        >
          Confirm Order
        </button>
        <button
          onClick={() => router.push("/shipping")}
          className="rounded border px-4 py-2"
        >
          Change Shipping Address
        </button>
      </div>
    </div>
  );
}
