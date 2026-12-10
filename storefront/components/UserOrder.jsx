"use client";

import Link from "next/link";
import { useGetMyOrdersQuery } from "@/lib/redux/api/orderApiSlice";

export default function UserOrder() {
  const { data: orders, isLoading, isError } = useGetMyOrdersQuery();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((order) => (
        <div key={order._id}>
          <Link href={`/order/${order._id}`}>Order #{order._id}</Link>
          <span>{order.isPaid ? "Paid" : "Unpaid"}</span>
        </div>
      ))}
    </div>
  );
}
