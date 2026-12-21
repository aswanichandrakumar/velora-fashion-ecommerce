import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Ruler, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    setCartOpen,
    toggleWishlist,
    isWishlisted,
    setSizeGuideOpen,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImage, setActiveImage] = useState<'front' | 'back' | 'side' | 'lifestyle'>('front');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || 'M');
      setSelectedColorIdx(0);
      setActiveImage('front');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(
      quickViewProduct,
      selectedSize,
      quickViewProduct.colors[selectedColorIdx],
      1
    );
    setQuickViewProduct(null);
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[75] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FFFFFF] text-[#242424] w-full max-w-4xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl relative"
        >
          <button
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/90 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left: Gallery */}
          <div className="bg-[#F7F6F2] flex flex-col">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={quickViewProduct.images[activeImage]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 p-3 bg-[#F7F6F2]">
              {(['front', 'back', 'side', 'lifestyle'] as const).map((view) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setActiveImage(view)}
                  className={`aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${
                    activeImage === view ? 'border-[#111111]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={quickViewProduct.images[view]}
                    alt={`${quickViewProduct.name} ${view}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-2">
                <span>
                  {quickViewProduct.brandLine} · {quickViewProduct.category}
                </span>
                <span>{quickViewProduct.sku}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#111111] leading-tight mb-2">
                {quickViewProduct.name}
              </h3>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1 text-[#111111]">
                  <Star className="w-3.5 h-3.5 fill-[#111111]" />
                  <span className="text-xs font-medium">{quickViewProduct.rating.toFixed(1)}</span>
                </div>
                <span className="text-xs text-[#858585]">
                  ({quickViewProduct.reviewCount} client reviews)
                </span>
              </div>

              <div className="flex items-baseline gap-3 pb-5 mb-5 border-b border-[#ECEAE4]">
                <span className="text-xl font-semibold text-[#111111]">
                  {formatINR(quickViewProduct.price)}
                </span>
                <span className="text-sm text-[#858585] line-through">
                  {formatINR(quickViewProduct.originalPrice)}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[#7A161E] font-medium">
                  Save {quickViewProduct.discountPercent}%
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#242424]/85 leading-relaxed mb-6">
                {quickViewProduct.description}
              </p>

              {/* Color */}
              <div className="mb-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#858585] mb-2.5">
                  Color:{' '}
                  <span className="text-[#111111] font-medium">
                    {quickViewProduct.colors[selectedColorIdx]?.name}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {quickViewProduct.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                        selectedColorIdx === idx
                          ? 'ring-2 ring-[#111111] ring-offset-2 border-[#111111]'
                          : 'border-[#DCD8CE]'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                    Size: <span className="text-[#111111] font-medium">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="text-[11px] uppercase tracking-[0.16em] text-[#111111] underline underline-offset-4 flex items-center gap-1 cursor-pointer"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] px-3 py-2 text-xs tracking-wider border transition-colors cursor-pointer ${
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
            </div>

            <div className="space-y-3 pt-4 border-t border-[#ECEAE4]">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 bg-[#111111] text-white py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct)}
                  aria-label="Toggle wishlist"
                  className={`w-12 border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#111111] text-[#D8C7AF] border-[#111111]'
                      : 'border-[#DCD8CE] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="block w-full text-center py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#242424] hover:text-[#111111] underline underline-offset-4"
              >
                View Full Product Details & Specifications
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
