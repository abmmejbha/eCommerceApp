import { createSlice } from "@reduxjs/toolkit";
import { removeStorage, writeStorage } from "@/lib/utils/storage";

// localStorage is not available during SSR, so the store always starts empty
// and <Providers /> fills it in on the client via `hydrateAuth`.
const initialState = {
  userInfo: null,
  hydrated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state, action) => {
      state.userInfo = action.payload ?? null;
      state.hydrated = true;
    },
    setCredentials: (state, action) => {
      state.userInfo = action.payload;
      writeStorage("userInfo", action.payload);
    },
    logout: (state) => {
      state.userInfo = null;
      removeStorage("userInfo");
    },
  },
});

export const { hydrateAuth, setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
