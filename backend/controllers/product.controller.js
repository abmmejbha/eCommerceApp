import asyncHandler from "../middlewares/asyncHandler.js";
import Product from "../models/product.model.js";

// Create a new product
export const addProduct = asyncHandler(async (req, res) => {
  const { name, description, price, quantity, category, image } = req.fields;

  if (!name || !description || !price || !quantity || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const product = new Product({ ...req.fields });
  await product.save();
  res.status(201).json(product);
});

// Read one product by ID
export const fetchProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const product = isObjectId
    ? await Product.findById(id)
    : await Product.findOne({ slug: id });
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

// Read all products
export const fetchProducts = asyncHandler(async (req, res) => {
  const pageSize = 6;
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } }
    : {};
  const count = await Product.countDocuments({ ...keyword });
  const products = await Product.find({ ...keyword }).limit(pageSize);
  res.json({ products, page: 1, pages: Math.ceil(count / pageSize) });
});

//Update
export const updateProductDetails = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { ...req.fields },
    { new: true },
  );
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

//Delete
export const removeProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json({ message: "Product removed" });
});

export const fetchTopProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(4);
  res.json(products);
});

export const filterProducts = asyncHandler(async (req, res) => {
  const { checked, radio } = req.body;

  let args = {};
  if (checked.length > 0) args.category = checked;
  if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };

  const products = await Product.find(args);
  res.json(products);
});

// sitemap-এর জন্য সব product-এর slug দেয়, আর পুরোনো product-এ slug না থাকলে নিজেই বসিয়ে দেয়
export const fetchSitemapProducts = asyncHandler(async (req, res) => {
  const missing = await Product.find({ slug: { $exists: false } });
  for (const p of missing) {
    try {
      await p.save();
    } catch (e) {
      console.error("slug backfill failed:", p._id, e.message);
    }
  }
  const products = await Product.find({ slug: { $exists: true } }).select(
    "slug updatedAt -_id",
  );
  res.json(products);
});