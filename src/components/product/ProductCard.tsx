import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { formatINR } from '../../utils/format';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspectClass = 'aspect-[3/4]',
}) => {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, setCartOpen } = useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[selectedColorIdx], 1);
    setCartOpen(true);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/product/${product.slug}`}
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#ECE9E1] block`}
      >
        {/* Primary Image */}
        <img
          src={product.images.front}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary Image on Hover */}
        <img
          src={product.images.back}
          alt={`${product.name} alternate view`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />

        {/* Top Left Label (NEW / BESTSELLER / LIMITED) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className={`px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] font-medium ${
                product.badge === 'NEW'
                  ? 'bg-[#111111] text-[#FFFFFF]'
                  : product.badge === 'BESTSELLER'
                    ? 'bg-[#D8C7AF] text-[#111111]'
                    : 'bg-[#FFFFFF] text-[#111111]'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center transition-all duration-300 cursor-pointer ${
            wishlisted
              ? 'bg-[#111111] text-[#D8C7AF]'
              : 'bg-white/85 backdrop-blur-xs text-[#111111] hover:bg-[#111111] hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Action Buttons on Hover */}
        <div
          className={`absolute inset-x-3 bottom-3 z-10 grid grid-cols-2 gap-2 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <button
            onClick={handleQuickView}
            className="bg-white/95 backdrop-blur-xs text-[#111111] py-2.5 px-2 text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#D8C7AF] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          <button
            onClick={handleQuickAdd}
            className="bg-[#111111] text-white py-2.5 px-2 text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#242424] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="pt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
            {product.category}
          </span>
          {/* Color Indicators */}
          <div className="flex items-center gap-1.5">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() => setSelectedColorIdx(idx)}
                className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${
                  selectedColorIdx === idx
                    ? 'border-[#111111] scale-115 ring-1 ring-[#111111] ring-offset-1'
                    : 'border-[#CBC6BA]'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-display text-base sm:text-[17px] text-[#111111] hover:text-[#858585] transition-colors leading-snug line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline gap-2.5 mt-0.5">
          <span className="text-sm font-medium text-[#111111]">{formatINR(product.price)}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#858585] line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#7A161E] font-medium">
                -{product.discountPercent}%
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
};
