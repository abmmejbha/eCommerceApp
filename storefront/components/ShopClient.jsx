"use client";

import { useDispatch, useSelector } from "react-redux";
import { useGetFilteredProductsQuery } from "@/lib/redux/api/productApiSlice";
import { setChecked } from "@/lib/redux/features/shop/shopSlice";
import ProductCard from "@/components/ProductCard";

// The server page renders `initialProducts` + `categories` (good for SEO).
// RTK Query is only used once the visitor ticks a category filter.
export default function ShopClient({ initialProducts, categories }) {
  const dispatch = useDispatch();
  const { checked, radio } = useSelector((state) => state.shop);

  const isFiltered = checked.length > 0 || radio.length > 0;
  const {
    data: filtered,
    isFetching,
    isError,
  } = useGetFilteredProductsQuery({ checked, radio }, { skip: !isFiltered });

  const products = isFiltered ? (filtered ?? []) : initialProducts;

  const handleCheck = (isChecked, categoryId) => {
    const updatedChecked = isChecked
      ? [...checked, categoryId]
      : checked.filter((c) => c !== categoryId);
    dispatch(setChecked(updatedChecked));
  };

  return (
    <div className="grid gap-6 md:grid-cols-[200px_1fr]">
      <aside className="space-y-2">
        <h2 className="font-semibold">Categories</h2>
        {categories.map((c) => (
          <label key={c._id} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={checked.includes(c._id)}
              onChange={(e) => handleCheck(e.target.checked, c._id)}
            />
            {c.name}
          </label>
        ))}
      </aside>

      <div>
        {isFiltered && isFetching && <p>Loading...</p>}
        {isFiltered && isError && <p>Could not load filtered products.</p>}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        {!isFetching && products.length === 0 && <p>No products found.</p>}
      </div>
    </div>
  );
}
