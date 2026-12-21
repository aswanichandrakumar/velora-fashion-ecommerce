import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    couponDiscount,
    deliveryCharge,
    cartTotal,
    updateCartQuantity,
    updateCartItemVariant,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg(res.message);
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="border-b border-[#E3DFD5] pb-6 mb-10 flex items-end justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
              VÉLORA Atelier Bag
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#111111]">
              Shopping Bag ({cartCount})
            </h1>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.2em] text-[#111111] flex items-center gap-2 hover:opacity-70"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-[#E5E1D8] py-20 px-6 text-center">
            <ShoppingBag className="w-12 h-12 mx-auto text-[#858585] stroke-1 mb-4" />
            <h2 className="font-display text-3xl text-[#111111] mb-3">Your Shopping Bag is Empty</h2>
            <p className="text-sm text-[#858585] max-w-md mx-auto mb-8">
              Discover our curated menswear, womenswear, and festive handloom silhouettes crafted for everyday elegance.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-[#111111] text-white px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-[#242424]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Items Table */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="bg-white border border-[#E5E1D8] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-32 object-cover object-top bg-[#ECE9E1] shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                          {item.sku}
                        </span>
                        <h3 className="font-display text-xl text-[#111111]">{item.name}</h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.key)}
                        className="text-[#858585] hover:text-[#111111] p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <select
                        value={item.size}
                        onChange={(e) =>
                          updateCartItemVariant(item.key, e.target.value, item.color)
                        }
                        className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-1.5 text-xs"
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
                          const col =
                            item.availableColors.find((c) => c.name === e.target.value) || item.color;
                          updateCartItemVariant(item.key, item.size, col);
                        }}
                        className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-1.5 text-xs"
                      >
                        {item.availableColors.map((c) => (
                          <option key={c.name} value={c.name}>
                            Color: {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-[#DCD8CE]">
                        <button
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          className="p-2 hover:bg-[#F7F6F2] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          className="p-2 hover:bg-[#F7F6F2] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-semibold text-[#111111] block">
                          {formatINR(item.price * item.quantity)}
                        </span>
                        {item.originalPrice > item.price && (
                          <span className="text-xs text-[#858585] line-through">
                            {formatINR(item.originalPrice * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-white border border-[#E5E1D8] p-6 sm:p-8 sticky top-28 space-y-6">
                <h2 className="font-display text-2xl text-[#111111] border-b border-[#ECEAE4] pb-4">
                  Order Summary
                </h2>

                {/* Coupon */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-2">
                    Privilege / Discount Code
                  </label>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-[#F7F6F2] border border-[#D8C7AF] px-3 py-2.5 text-xs">
                      <span className="flex items-center gap-2 font-medium">
                        <Tag className="w-3.5 h-3.5" />
                        {appliedCoupon} (-{formatINR(couponDiscount)})
                      </span>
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
                        placeholder="VELORA10 / FESTIVE15"
                        className="flex-1 bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs focus:outline-none focus:border-[#111111]"
                      />
                      <button
                        type="submit"
                        className="bg-[#111111] text-white px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponMsg && !appliedCoupon && (
                    <p className="text-[11px] text-[#7A161E] mt-2">{couponMsg}</p>
                  )}
                  <p className="text-[10px] text-[#858585] mt-2">
                    Available demo codes: <code>VELORA10</code> (10% off ₹2,000+),{' '}
                    <code>FESTIVE15</code> (15% off ₹5,000+), <code>PRIVE20</code> (20% off ₹10,000+)
                  </p>
                </div>

                <div className="space-y-2.5 text-sm border-t border-[#ECEAE4] pt-4">
                  <div className="flex justify-between text-[#858585]">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-[#7A161E]">
                      <span>Coupon Discount</span>
                      <span>-{formatINR(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#858585]">
                    <span>Delivery Charges</span>
                    <span>{deliveryCharge === 0 ? 'Complimentary' : formatINR(deliveryCharge)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold text-[#111111] pt-3 border-t border-[#ECEAE4]">
                    <span>Final Total</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-[#111111] text-white py-4 text-xs uppercase tracking-[0.24em] hover:bg-[#242424] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
