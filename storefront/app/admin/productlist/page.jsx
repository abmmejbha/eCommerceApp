"use client";

import { useState } from "react";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "@/lib/redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "@/lib/redux/api/categoryApiSlice";
import { imageUrl as toImageUrl } from "@/lib/api";

export default function ProductListPage() {
  const [imageUrl, setImageUrl] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [brand, setBrand] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const { data: categories = [] } = useFetchCategoriesQuery();
  const [createProduct] = useCreateProductMutation();
  const [uploadProductImage] = useUploadProductImageMutation();

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await uploadProductImage(formData).unwrap();
      setImageUrl(res.image);
    } catch (error) {
      console.error(error);
      alert("Image upload failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      image: imageUrl,
      name,
      price: Number(price),
      brand,
      quantity: Number(quantity),
      description,
      category,
    };

    try {
      await createProduct(productData).unwrap();
      alert("Product created successfully");

      setName("");
      setPrice("");
      setBrand("");
      setQuantity("");
      setDescription("");
      setCategory("");
      setImageUrl("");
    } catch {
      alert("Failed to create product");
    }
  };

  const fieldClass = "rounded border p-2";

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xs flex-col gap-3">
      <h1 className="text-2xl font-bold">Create Product</h1>
      <input type="file" onChange={uploadFileHandler} />
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={toImageUrl(imageUrl)} alt="preview" width="100" />
      )}

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className={fieldClass}
        required
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
        type="number"
        className={fieldClass}
        required
      />
      <input
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        placeholder="Brand"
        className={fieldClass}
      />
      <input
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        placeholder="Quantity"
        type="number"
        className={fieldClass}
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className={fieldClass}
      />
      {/* The backend stores category as an ObjectId, so pick it from a list */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className={fieldClass}
        required
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>

      <button type="submit" className="rounded bg-blue-600 p-2 text-white">
        Create Product
      </button>
    </form>
  );
}
