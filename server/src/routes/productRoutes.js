import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json({ source: 'demo-fallback', message: 'Connect MONGO_URI for live DB queries', data: [] });
  }
  const { gender, category, q, sort } = req.query;
  const filter = {};
  if (gender) filter.gender = gender;
  if (category) filter.category = category;
  if (q) filter.name = { $regex: q, $options: 'i' };

  const sortMap = {
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    rating: { rating: -1 },
    newest: { createdAt: -1 },
  };

  const products = await Product.find(filter).sort(sortMap[sort] || { createdAt: -1 });
  res.json({ count: products.length, data: products });
});

router.get('/:slug', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'Database not connected in demo mode' });
  }
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ data: product });
});

export default router;
