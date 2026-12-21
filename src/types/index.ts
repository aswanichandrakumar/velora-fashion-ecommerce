export type Gender = 'Men' | 'Women' | 'Unisex';

export type BadgeType = 'NEW' | 'BESTSELLER' | 'LIMITED';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  gender: Gender;
  category: string;
  collection: string;
  brandLine: 'VÉLORA Atelier' | 'VÉLORA Studio' | 'VÉLORA Heritage' | 'VÉLORA Urban';
  price: number;
  originalPrice: number;
  discountPercent: number;
  badge?: BadgeType;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  salesCount: number;
  images: {
    front: string;
    back: string;
    side: string;
    lifestyle: string;
  };
  colors: ProductColor[];
  sizes: string[];
  fabric: string;
  care: string;
  fit: string;
  description: string;
  specifications: Record<string, string>;
  reviews: ProductReview[];
}

export interface CartItem {
  key: string; // productId + size + color
  productId: string;
  name: string;
  sku: string;
  image: string;
  price: number;
  originalPrice: number;
  size: string;
  color: ProductColor;
  quantity: number;
  availableSizes: string[];
  availableColors: ProductColor[];
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  mobile: string;
  houseNo: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault?: boolean;
}

export type OrderStatus = 'Confirmed' | 'Atelier QC' | 'Dispatched' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  customer: {
    fullName: string;
    email: string;
    mobile: string;
  };
  shippingAddress: {
    houseNo: string;
    street: string;
    city: string;
    state: string;
    pinCode: string;
  };
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  memberSince: string;
  tier: 'Atelier Member' | 'Privé Circle';
  preferences: {
    newsletter: boolean;
    smsUpdates: boolean;
    preferredSize: string;
  };
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  season: string;
  image: string;
  secondaryImage: string;
  filterCategory?: string;
}

export interface EditorialStory {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  stylingTips: string[];
  featuredProductIds: string[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}
