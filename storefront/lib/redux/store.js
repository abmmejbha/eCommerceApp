import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./api/apiSlice";
import authReducer from "./features/auth/authSlice";
import cartReducer from "./features/cart/cartSlice";
import favoritesReducer from "./features/favorites/favoriteSlice";
import shopReducer from "./features/shop/shopSlice";

// A factory (not a singleton): in Next.js every server request / browser
// session must get its own store so state is never shared between users.
export const makeStore = () =>
  configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
      auth: authReducer,
      cart: cartReducer,
      favorites: favoritesReducer,
      shop: shopReducer,
    },
    middleware: (getDefault) => getDefault().concat(apiSlice.middleware),
  });
