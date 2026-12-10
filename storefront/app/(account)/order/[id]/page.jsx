"use client";

import { useParams } from "next/navigation";
import { useGetOrderDetailsQuery } from "@/lib/redux/api/orderApiSlice";

export default function OrderPage() {
  const { id: orderId } = useParams();
  const { data: order, isLoading, isError } = useGetOrderDetailsQuery(orderId);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Order not found</p>;

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Order #{order._id}</h1>
      <p>
        Address: {order.shippingAddress.address}, {order.shippingAddress.city}
      </p>
      <p>Payment: {order.isPaid ? "Paid ✅" : "Pending ❌"}</p>
      <p>
        Delivery: {order.isDelivered ? "Delivered ✅" : "Not Delivered Yet ❌"}
      </p>

      {order.orderItems.map((item) => (
        <p key={item._id}>
          {item.name} × {item.qty} = {(item.qty * item.price).toFixed(2)}৳
        </p>
      ))}

      <h3 className="font-semibold">Total: {order.totalPrice}৳</h3>
    </div>
  );
}
