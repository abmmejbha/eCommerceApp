// In the browser every API call goes to the same origin ("/api/...").
// next.config.mjs rewrites "/api/*" to the Express backend, so the auth cookie
// is first-party (works with sameSite: "strict") and no CORS setup is needed.
export const BASE_URL = "";

export const PRODUCT_URL = "/api/products";
export const USERS_URL = "/api/users";
export const UPLOAD_URL = "/api/upload";
export const CATEGORY_URL = "/api/category";
export const ORDER_URL = "/api/orders";
