import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    couponDiscount,
    deliveryCharge,
    cartTotal,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    updateCartItemVariant,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const navigate = useNavigate();

  const freeShippingThreshold = 4999;
  const remainingForFree = Math.max(0, freeShippingThreshold - cartSubtotal);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res.message);
    if (res.ok) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed top-0 right-0 bottom-0 z-[75] w-full max-w-md bg-[#F7F6F2] text-[#242424] shadow-2xl flex flex-col border-l border-[#DCD8CE]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E4E0D6] flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#111111]" />
                <h2 className="font-display text-xl text-[#111111]">
                  Shopping Bag ({cartCount})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#858585] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            {cart.length > 0 && (
              <div className="px-6 py-3 bg-[#111111] text-white text-[11px] tracking-wide">
                {remainingForFree === 0 ? (
                  <span className="text-[#D8C7AF]">
                    ✓ Complimentary Express Atelier Delivery unlocked
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#D8C7AF]">{formatINR(remainingForFree)}</strong>{' '}
                    more for complimentary express shipping
                  </span>
                )}
                <div className="w-full h-0.5 bg-white/15 mt-2">
                  <div
                    className="h-full bg-[#D8C7AF] transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-[#858585] stroke-1 mb-4" />
                  <h3 className="font-display text-2xl text-[#111111] mb-2">
                    Your Bag is Empty
                  </h3>
                  <p className="text-xs text-[#858585] max-w-xs mb-6 leading-relaxed">
                    Explore our latest architectural tailoring, everyday essentials, and heritage festive pieces.
                  </p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/shop');
                    }}
                    className="bg-[#111111] text-white px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#242424] transition-colors cursor-pointer"
                  >
                    Explore Catalogue
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-[#E4E0D6] last:border-none"
                  >
                    <div className="w-20 h-28 bg-[#ECE9E1] shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm text-[#111111] leading-snug truncate">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remove item"
                            className="text-[#858585] hover:text-[#111111] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Inline Size & Color Change */}
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <select
                            value={item.size}
                            onChange={(e) =>
                              updateCartItemVariant(item.key, e.target.value, item.color)
                            }
                            aria-label="Change size"
                            className="bg-white border border-[#DCD8CE] text-[11px] px-2 py-1 focus:outline-none"
                          >
                            {item.availableSizes.map((s) => (
                              <option key={s} value={s}>
                                Size: {s}
                              </option>
                            ))}
                          </select>

                          <select
                            value={item.color.name}
                            onChange={(e) => {
                              const nextColor =
                                item.availableColors.find((c) => c.name === e.target.value) ||
                                item.color;
                              updateCartItemVariant(item.key, item.size, nextColor);
                            }}
                            aria-label="Change color"
                            className="bg-white border border-[#DCD8CE] text-[11px] px-2 py-1 focus:outline-none"
                          >
                            {item.availableColors.map((c) => (
                              <option key={c.name} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#DCD8CE] bg-white">
                          <button
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            className="p-1.5 hover:bg-[#F7F6F2] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            className="p-1.5 hover:bg-[#F7F6F2] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-[#111111]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#E4E0D6] space-y-4">
                {/* Coupon */}
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#F7F6F2] px-3 py-2 border border-[#D8C7AF] text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#111111]" />
                      <span>
                        Code <strong>{appliedCoupon}</strong> active (-{formatINR(couponDiscount)})
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-[10px] uppercase tracking-wider text-[#858585] hover:text-[#111111] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Privilege code (try VELORA10)"
                      className="flex-1 bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#111111] text-white text-[10px] uppercase tracking-[0.18em] hover:bg-[#242424] cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponFeedback && !appliedCoupon && (
                  <p className="text-[11px] text-[#7A161E]">{couponFeedback}</p>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#858585]">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-[#7A161E]">
                      <span>Privilege Discount</span>
                      <span>-{formatINR(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#858585]">
                    <span>Delivery</span>
                    <span>{deliveryCharge === 0 ? 'Complimentary' : formatINR(deliveryCharge)}</span>
                  </div>
                  <div className="flex justify-between text-base font-medium text-[#111111] pt-2 border-t border-[#ECEAE4]">
                    <span>Total</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="border border-[#111111] text-[#111111] py-3 text-[11px] uppercase tracking-[0.18em] text-center hover:bg-[#F7F6F2] transition-colors"
                  >
                    View Bag
                  </Link>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="bg-[#111111] text-white py-3 text-[11px] uppercase tracking-[0.18em] hover:bg-[#242424] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
