import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  Heart,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { formatINR } from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const {
    addToCart,
    setCartOpen,
    toggleWishlist,
    isWishlisted,
    setSizeGuideOpen,
    recentlyViewed,
    recordProductView,
    addToast,
  } = useStore();

  const [activeView, setActiveView] = useState<'front' | 'back' | 'side' | 'lifestyle'>('front');
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [pinCode, setPinCode] = useState('');
  const [pinResult, setPinResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'specs' | 'shipping' | 'reviews'>('specs');

  // Local interactive reviews list
  const [customReviews, setCustomReviews] = useState(product.reviews);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveView('front');
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedColorIdx(0);
    setQty(1);
    setZoomed(false);
    setPinResult(null);
    setCustomReviews(product.reviews);
    recordProductView(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const wishlisted = isWishlisted(product.id);

  const similarProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.id !== product.id && (p.category === product.category || p.gender === product.gender)
      ).slice(0, 4),
    [product]
  );

  const bundleCompanion = useMemo(
    () => PRODUCTS.find((p) => p.id !== product.id && p.gender === product.gender) || PRODUCTS[4],
    [product]
  );

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pinCode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPinResult('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    const prefix = clean[0];
    const eta = ['4', '1', '5', '6'].includes(prefix)
      ? 'Express 2–3 business days delivery available (Free above ₹4,999). COD supported.'
      : 'Standard 4–5 business days insured delivery available. COD supported.';
    setPinResult(`✓ Serviceable for ${clean}: ${eta}`);
  };

  const handleAddToBag = () => {
    addToCart(product, selectedSize, product.colors[selectedColorIdx], qty);
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, product.colors[selectedColorIdx], qty);
    navigate('/checkout');
  };

  const handleBundleAdd = () => {
    addToCart(product, selectedSize, product.colors[selectedColorIdx], 1);
    addToCart(bundleCompanion, bundleCompanion.sizes[0], bundleCompanion.colors[0], 1);
    setCartOpen(true);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    setCustomReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewName,
        city: 'India',
        rating: 5,
        date: 'Just now',
        title: 'Verified Atelier Client',
        comment: reviewComment,
        verified: true,
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewComment('');
    addToast('Thank you for sharing your VÉLORA review');
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] text-[#242424]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Breadcrumb */}
        <nav className="text-[11px] uppercase tracking-[0.2em] text-[#858585] mb-8 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#111111]">Home</Link>
          <span>/</span>
          <Link to={`/shop?gender=${product.gender}`} className="hover:text-[#111111]">
            {product.gender}
          </Link>
          <span>/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#111111]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </nav>

        {/* Main 2-Column PDP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-20">
          {/* Left Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="grid grid-cols-4 sm:flex sm:flex-col gap-3 sm:w-24 shrink-0">
              {(
                [
                  { key: 'front', label: 'Front' },
                  { key: 'back', label: 'Back' },
                  { key: 'side', label: 'Side' },
                  { key: 'lifestyle', label: 'Look' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveView(item.key)}
                  className={`relative aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${
                    activeView === item.key
                      ? 'border-[#111111]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={product.images[item.key]}
                    alt={`${product.name} ${item.label} view`}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-1 left-1 bg-black/65 text-white text-[8px] uppercase tracking-widest px-1.5 py-0.5">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative flex-1 aspect-[3/4] overflow-hidden bg-[#ECE9E1] cursor-zoom-in group"
            >
              <img
                src={product.images[activeView]}
                alt={product.name}
                className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
                }`}
              />
              <button
                type="button"
                aria-label="Toggle image zoom"
                className="absolute bottom-4 right-4 bg-white/90 text-[#111111] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] flex items-center gap-1.5 shadow-sm"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{zoomed ? 'Reset Zoom' : 'Click to Zoom'}</span>
              </button>
            </div>
          </div>

          {/* Right Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-[#E3DFD5] pb-5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-2">
                <span>{product.brandLine}</span>
                <span>ID: {product.sku}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl text-[#111111] leading-tight mb-2">
                {product.name}
              </h1>
              <p className="text-xs text-[#858585] mb-4">{product.subtitle}</p>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1 text-[#111111]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(product.rating) ? 'fill-[#111111]' : 'text-[#DCD8CE]'
                      }`}
                    />
                  ))}
                  <span className="text-xs font-medium ml-1">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-xs text-[#858585]">
                  ({product.reviewCount + (customReviews.length - product.reviews.length)} reviews)
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-[#111111]">
                  {formatINR(product.price)}
                </span>
                <span className="text-base text-[#858585] line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="bg-[#D8C7AF] text-[#111111] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] font-medium">
                  {product.discountPercent}% OFF
                </span>
              </div>
              <p className="text-[11px] text-[#858585] mt-1">Inclusive of all taxes</p>
            </div>

            {/* Color */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#858585] mb-2.5">
                Color:{' '}
                <span className="text-[#111111] font-medium">
                  {product.colors[selectedColorIdx]?.name}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    title={c.name}
                    className={`w-8 h-8 rounded-full border cursor-pointer transition-all ${
                      selectedColorIdx === idx
                        ? 'ring-2 ring-[#111111] ring-offset-2 border-[#111111]'
                        : 'border-[#CBC6BA]'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#858585]">
                  Select Size: <span className="text-[#111111] font-medium">{selectedSize}</span>
                </span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[11px] uppercase tracking-[0.18em] text-[#111111] underline underline-offset-4 flex items-center gap-1.5 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#242424] border-[#DCD8CE] hover:border-[#111111]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#111111] bg-white h-12">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 h-full hover:bg-[#F7F6F2] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3.5 h-full hover:bg-[#F7F6F2] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={handleAddToBag}
                  className="flex-1 h-12 bg-[#111111] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Add to wishlist"
                  className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#111111] text-[#D8C7AF] border-[#111111]'
                      : 'bg-white border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full h-12 border border-[#111111] bg-[#D8C7AF] text-[#111111] text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                Buy Now — Express Checkout
              </button>
            </div>

            {/* Fabric & Description */}
            <div className="bg-white border border-[#E5E1D8] p-5 space-y-3 text-xs leading-relaxed">
              <p>{product.description}</p>
              <div className="pt-2 border-t border-[#ECEAE4]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-1">
                  Fabric Composition
                </span>
                <p className="font-medium text-[#111111]">{product.fabric}</p>
              </div>
            </div>

            {/* PIN Code Delivery Checker */}
            <div className="bg-white border border-[#E5E1D8] p-5">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                <span>Check Delivery & COD Availability</span>
              </div>
              <form onSubmit={handleCheckPin} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="Enter 6-digit PIN code (e.g. 400050)"
                  className="flex-1 bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#111111] text-white text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Check
                </button>
              </form>
              {pinResult && <p className="text-xs text-[#242424] mt-2.5">{pinResult}</p>}
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3 text-center text-[10px] uppercase tracking-[0.14em] text-[#858585]">
              <div className="bg-white border border-[#E5E1D8] p-3 flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#111111]" />
                <span>Free Above ₹4,999</span>
              </div>
              <div className="bg-white border border-[#E5E1D8] p-3 flex flex-col items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-[#111111]" />
                <span>15-Day Exchange</span>
              </div>
              <div className="bg-white border border-[#E5E1D8] p-3 flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#111111]" />
                <span>Atelier Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specs / Shipping / Reviews Tabs */}
        <section className="bg-white border border-[#E5E1D8] p-6 sm:p-10 mb-20">
          <div className="flex flex-wrap gap-6 border-b border-[#E5E1D8] pb-4 mb-8">
            {(
              [
                { key: 'specs', label: 'Product Specifications' },
                { key: 'shipping', label: 'Shipping & Returns' },
                { key: 'reviews', label: `Customer Reviews (${customReviews.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`text-xs uppercase tracking-[0.22em] pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? 'border-[#111111] text-[#111111] font-medium'
                    : 'border-transparent text-[#858585] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-[#F0EDE6]">
                  <span className="text-[#858585]">Fit Silhouette</span>
                  <span className="text-[#111111] font-medium text-right">{product.fit}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F0EDE6]">
                  <span className="text-[#858585]">Garment Care</span>
                  <span className="text-[#111111] font-medium text-right">{product.care}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F0EDE6]">
                  <span className="text-[#858585]">Collection</span>
                  <span className="text-[#111111] font-medium">{product.collection}</span>
                </div>
              </div>
              <div className="space-y-3">
                {Object.entries(product.specifications).map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2 border-b border-[#F0EDE6]">
                    <span className="text-[#858585]">{k}</span>
                    <span className="text-[#111111] font-medium text-right">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-[#242424]/85">
              <div>
                <h4 className="font-display text-xl text-[#111111] mb-2">Atelier Dispatch</h4>
                <p>
                  Orders placed before 2:00 PM IST ship the same business day in signature VÉLORA archival garment boxes. Enjoy complimentary express delivery on all orders above ₹4,999.
                </p>
              </div>
              <div>
                <h4 className="font-display text-xl text-[#111111] mb-2">Hassle-Free Returns</h4>
                <p>
                  15-day complimentary doorstep pickup for size exchanges or full refunds. Items must remain unworn with security tags intact.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-6">
                {customReviews.length === 0 ? (
                  <p className="text-sm text-[#858585]">
                    Be the first client to share your experience with this silhouette.
                  </p>
                ) : (
                  customReviews.map((rev) => (
                    <div key={rev.id} className="border-b border-[#ECEAE4] pb-5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm text-[#111111]">{rev.title}</span>
                        <span className="text-[11px] text-[#858585]">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#858585] mb-2">
                        <span>{rev.author} · {rev.city}</span>
                        {rev.verified && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-[#111111]">
                            <Check className="w-3 h-3" /> Verified Buyer
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#242424]/85">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleReviewSubmit} className="lg:col-span-5 bg-[#F7F6F2] p-6 space-y-4">
                <h4 className="font-display text-xl text-[#111111]">Write a Review</h4>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full bg-white border border-[#DCD8CE] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your notes on fit, fabric, and drape..."
                  className="w-full bg-white border border-[#DCD8CE] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="bg-[#111111] text-white px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            </div>
          )}
        </section>

        {/* Frequently Bought Together */}
        <section className="bg-[#EAE5DC] p-6 sm:p-10 mb-20 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-4">
              <img
                src={product.images.front}
                alt={product.name}
                className="w-20 h-28 object-cover object-top"
              />
              <span className="font-display text-2xl">+</span>
              <img
                src={bundleCompanion.images.front}
                alt={bundleCompanion.name}
                className="w-20 h-28 object-cover object-top"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#858585] block mb-1">
                Complete the Look · Frequently Bought Together
              </span>
              <h3 className="font-display text-2xl text-[#111111] mb-1">
                {product.name} + {bundleCompanion.name}
              </h3>
              <p className="text-sm font-medium text-[#111111]">
                Combined Total: {formatINR(product.price + bundleCompanion.price)}
              </p>
            </div>
          </div>

          <button
            onClick={handleBundleAdd}
            className="bg-[#111111] text-white px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors shrink-0 cursor-pointer"
          >
            Add Both to Bag
          </button>
        </section>

        {/* Similar Products */}
        <section className="mb-20">
          <h2 className="font-display text-3xl sm:text-4xl text-[#111111] mb-8">
            Similar Silhouettes
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewed.length > 1 && (
          <section>
            <h2 className="font-display text-2xl sm:text-3xl text-[#111111] mb-8">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
