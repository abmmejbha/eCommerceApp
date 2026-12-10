import { createSlice } from "@reduxjs/toolkit";
import { persistCart, updateCart } from "@/lib/utils/cartUtils";

// The saved cart is loaded on the client by <Providers /> via `hydrateCart`.
const initialState = {
  cartItems: [],
  shippingAddress: {},
  paymentMethod: "Cash on Delivery",
  hydrated: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state, action) => {
      return { ...initialState, ...(action.payload || {}), hydrated: true };
    },

    addToCart: (state, action) => {
      // eslint-disable-next-line no-unused-vars
      const { user, rating, numReviews, reviews, ...item } = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x,
        );
      } else {
        state.cartItems = [...state.cartItems, item];
      }
      return updateCart(state);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      return updateCart(state);
    },

    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      persistCart(state);
    },

    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      persistCart(state);
    },

    clearCartItems: (state) => {
      state.cartItems = [];
      persistCart(state);
    },

    resetCart: () => ({ ...initialState, hydrated: true }),
  },
});

export const {
  hydrateCart,
  addToCart,
  removeFromCart,
  savePaymentMethod,
  saveShippingAddress,
  clearCartItems,
  resetCart,
} = cartSlice.actions;

export default cartSlice.reducer;
