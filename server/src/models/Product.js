import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: String,
    gender: { type: String, enum: ['Men', 'Women', 'Unisex'], required: true },
    category: { type: String, required: true },
    collection: { type: String, required: true },
    brandLine: { type: String, default: 'VÉLORA Atelier' },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    discountPercent: { type: Number, default: 0 },
    badge: { type: String, enum: ['NEW', 'BESTSELLER', 'LIMITED'] },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    images: {
      front: String,
      back: String,
      side: String,
      lifestyle: String,
    },
    colors: [{ name: String, hex: String }],
    sizes: [String],
    fabric: String,
    care: String,
    fit: String,
    description: String,
    specifications: { type: Map, of: String },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
