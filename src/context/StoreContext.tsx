import React, { createContext, useContext, useEffect, useState } from 'react';
import { COUPON_CODES, PRODUCTS } from '../data/products';
import type {
  Address,
  CartItem,
  Order,
  Product,
  ProductColor,
  ToastMessage,
  UserProfile,
} from '../types';
import { getEstimatedDeliveryDate } from '../utils/format';

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: string | null;
  couponDiscount: number;
  deliveryCharge: number;
  cartTotal: number;
  addToCart: (product: Product, size?: string, color?: ProductColor, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  updateCartItemVariant: (key: string, size: string, color: ProductColor) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;

  // Wishlist & Recently Viewed
  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewed: Product[];
  recordProductView: (product: Product) => void;

  // Auth & Account
  user: UserProfile | null;
  login: (email: string, password: string) => boolean;
  signup: (fullName: string, email: string, mobile: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (partial: Partial<UserProfile>) => void;

  // Addresses & Orders
  addresses: Address[];
  addAddress: (addr: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  orders: Order[];
  placeOrder: (payload: {
    customer: Order['customer'];
    shippingAddress: Order['shippingAddress'];
    paymentMethod: Order['paymentMethod'];
  }) => Order;

  // Modals & Drawers
  isCartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  isSizeGuideOpen: boolean;
  setSizeGuideOpen: (v: boolean) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (v: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'velora_cart_v1',
  WISHLIST: 'velora_wishlist_v1',
  RECENT: 'velora_recent_v1',
  USER: 'velora_user_v1',
  ADDRESSES: 'velora_addresses_v1',
  ORDERS: 'velora_orders_v1',
  COUPON: 'velora_coupon_v1',
};

const DEFAULT_DEMO_USER: UserProfile = {
  id: 'usr-demo-01',
  fullName: 'Aanya Sharma',
  email: 'aanya.sharma@velora.in',
  mobile: '+91 98204 51290',
  memberSince: 'March 2025',
  tier: 'Privé Circle',
  preferences: {
    newsletter: true,
    smsUpdates: true,
    preferredSize: 'M',
  },
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Residence · Bandra West',
    fullName: 'Aanya Sharma',
    mobile: '+91 98204 51290',
    houseNo: '402, Sea Breeze Atelier',
    street: 'Pali Hill Road, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400050',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Studio · Indiranagar',
    fullName: 'Aanya Sharma',
    mobile: '+91 98204 51290',
    houseNo: 'No. 18, 12th Main',
    street: 'HAL 2nd Stage, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560038',
    isDefault: false,
  },
];

const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'VLR-2026-8419',
    createdAt: '2026-12-12T10:30:00.000Z',
    estimatedDelivery: 'Thu, 24 Dec 2026',
    customer: {
      fullName: 'Aanya Sharma',
      email: 'aanya.sharma@velora.in',
      mobile: '+91 98204 51290',
    },
    shippingAddress: {
      houseNo: '402, Sea Breeze Atelier',
      street: 'Pali Hill Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pinCode: '400050',
    },
    paymentMethod: 'UPI',
    items: [
      {
        key: 'vlr-002-M-Alabaster Ivory',
        productId: 'vlr-002',
        name: 'Alabaster Broderie Midi Dress',
        sku: 'VLR-W-DRS-02',
        image: '/images/pexels-dress.jpg',
        price: 6499,
        originalPrice: 8299,
        size: 'M',
        color: { name: 'Alabaster Ivory', hex: '#F7F6F2' },
        quantity: 1,
        availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
        availableColors: [
          { name: 'Alabaster Ivory', hex: '#F7F6F2' },
          { name: 'Warm Sand', hex: '#D8C7AF' },
        ],
      },
    ],
    subtotal: 6499,
    discount: 650,
    couponCode: 'VELORA10',
    deliveryCharge: 0,
    total: 5849,
    status: 'Dispatched',
  },
];

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeRead(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeRead(STORAGE_KEYS.WISHLIST, ['vlr-002', 'vlr-007'])
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    safeRead(STORAGE_KEYS.RECENT, ['vlr-001', 'vlr-003', 'vlr-007'])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    safeRead(STORAGE_KEYS.USER, DEFAULT_DEMO_USER)
  );
  const [addresses, setAddresses] = useState<Address[]>(() =>
    safeRead(STORAGE_KEYS.ADDRESSES, DEFAULT_ADDRESSES)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    safeRead(STORAGE_KEYS.ORDERS, INITIAL_DEMO_ORDERS)
  );
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() =>
    safeRead(STORAGE_KEYS.COUPON, null)
  );

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentIds));
  }, [recentIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  const addToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (
    product: Product,
    size?: string,
    color?: ProductColor,
    quantity = 1
  ) => {
    const chosenSize = size || product.sizes[0] || 'M';
    const chosenColor = color || product.colors[0];
    const key = `${product.id}-${chosenSize}-${chosenColor.name}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          sku: product.sku,
          image: product.images.front,
          price: product.price,
          originalPrice: product.originalPrice,
          size: chosenSize,
          color: chosenColor,
          quantity,
          availableSizes: product.sizes,
          availableColors: product.colors,
        },
      ];
    });
    addToast(`Added "${product.name}" (${chosenSize}) to your Bag`);
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    addToast('Item removed from Bag', 'info');
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const updateCartItemVariant = (key: string, size: string, color: ProductColor) => {
    setCart((prev) => {
      const target = prev.find((i) => i.key === key);
      if (!target) return prev;
      const newKey = `${target.productId}-${size}-${color.name}`;
      if (newKey === key) return prev;

      const duplicate = prev.find((i) => i.key === newKey);
      if (duplicate) {
        return prev
          .filter((i) => i.key !== key)
          .map((i) =>
            i.key === newKey ? { ...i, quantity: i.quantity + target.quantity } : i
          );
      }
      return prev.map((i) => (i.key === key ? { ...i, key: newKey, size, color } : i));
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const couponInfo = appliedCoupon ? COUPON_CODES[appliedCoupon] : null;
  const couponDiscount =
    couponInfo && cartSubtotal >= couponInfo.minOrder
      ? Math.round((cartSubtotal * couponInfo.percent) / 100)
      : 0;
  const deliveryCharge = cartSubtotal === 0 ? 0 : cartSubtotal >= 4999 ? 0 : 199;
  const cartTotal = Math.max(0, cartSubtotal - couponDiscount + deliveryCharge);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const coupon = COUPON_CODES[clean];
    if (!coupon) {
      return { ok: false, message: 'Invalid privilege code. Try VELORA10 or FESTIVE15.' };
    }
    if (cartSubtotal < coupon.minOrder) {
      return {
        ok: false,
        message: `Minimum bag value of ₹${coupon.minOrder.toLocaleString('en-IN')} required for ${clean}.`,
      };
    }
    setAppliedCoupon(clean);
    addToast(`${clean} applied — ${coupon.percent}% off your order`);
    return { ok: true, message: `${coupon.label} applied.` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Privilege code removed', 'info');
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        addToast(`Removed "${product.name}" from Wishlist`, 'info');
        return prev.filter((id) => id !== product.id);
      }
      addToast(`Saved "${product.name}" to Wishlist`);
      return [product.id, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const recordProductView = (product: Product) => {
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6));
  };

  const recentlyViewed = recentIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const login = (email: string, _password: string) => {
    const existingName = email.split('@')[0].replace(/[._]/g, ' ');
    const formattedName =
      existingName.charAt(0).toUpperCase() + existingName.slice(1) || 'Atelier Guest';
    setUser({
      ...DEFAULT_DEMO_USER,
      fullName: email === DEFAULT_DEMO_USER.email ? DEFAULT_DEMO_USER.fullName : formattedName,
      email,
    });
    addToast('Welcome back to VÉLORA');
    setAuthModalOpen(false);
    return true;
  };

  const signup = (fullName: string, email: string, mobile: string, _password: string) => {
    setUser({
      id: `usr-${Date.now()}`,
      fullName,
      email,
      mobile,
      memberSince: 'December 2026',
      tier: 'Atelier Member',
      preferences: {
        newsletter: true,
        smsUpdates: true,
        preferredSize: 'M',
      },
    });
    addToast(`Welcome to VÉLORA, ${fullName}`);
    setAuthModalOpen(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    addToast('Signed out of your VÉLORA account', 'info');
  };

  const updateProfile = (partial: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...partial } : prev));
    addToast('Profile preferences updated');
  };

  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => {
      const base = addr.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [newAddr, ...base];
    });
    addToast('Address saved to your address book');
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    addToast('Address removed', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    addToast('Default shipping address updated');
  };

  const placeOrder = (payload: {
    customer: Order['customer'];
    shippingAddress: Order['shippingAddress'];
    paymentMethod: Order['paymentMethod'];
  }): Order => {
    const order: Order = {
      id: `VLR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      estimatedDelivery: getEstimatedDeliveryDate(4),
      customer: payload.customer,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.paymentMethod,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: couponDiscount,
      couponCode: appliedCoupon || undefined,
      deliveryCharge,
      total: cartTotal,
      status: 'Confirmed',
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    addToast(`Order ${order.id} confirmed!`);
    return order;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        appliedCoupon,
        couponDiscount,
        deliveryCharge,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartItemVariant,
        applyCoupon,
        removeCoupon,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        recentlyViewed,
        recordProductView,
        user,
        login,
        signup,
        logout,
        updateProfile,
        addresses,
        addAddress,
        removeAddress,
        setDefaultAddress,
        orders,
        placeOrder,
        isCartOpen,
        setCartOpen,
        isSearchOpen,
        setSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        isSizeGuideOpen,
        setSizeGuideOpen,
        isAuthModalOpen,
        setAuthModalOpen,
        toasts,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
