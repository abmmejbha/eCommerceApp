"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/lib/redux/store";
import { hydrateAuth } from "@/lib/redux/features/auth/authSlice";
import { hydrateCart } from "@/lib/redux/features/cart/cartSlice";
import { readStorage } from "@/lib/utils/storage";

export default function Providers({ children }) {
  const [store] = useState(() => makeStore());

  // Load the saved login + cart from localStorage once, on the client.
  useEffect(() => {
    store.dispatch(hydrateAuth(readStorage("userInfo", null)));
    store.dispatch(hydrateCart(readStorage("cart", null)));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
