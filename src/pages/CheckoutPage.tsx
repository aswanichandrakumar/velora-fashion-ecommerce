import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CreditCard, Lock, Smartphone, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types';
import { formatINR } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    couponDiscount,
    deliveryCharge,
    cartTotal,
    user,
    addresses,
    placeOrder,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Step 1
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState(user?.mobile || '');

  // Step 2
  const [houseNo, setHouseNo] = useState(defaultAddr?.houseNo || '');
  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [stateName, setStateName] = useState(defaultAddr?.state || '');
  const [pinCode, setPinCode] = useState(defaultAddr?.pinCode || '');

  // Step 3
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('UPI');
  const [upiId, setUpiId] = useState('aanya@okaxis');

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      customer: { fullName, email, mobile },
      shippingAddress: { houseNo, street, city, state: stateName, pinCode },
      paymentMethod,
    });
    setConfirmedOrder(order);
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="pt-36 pb-24 bg-[#F7F6F2] min-h-screen text-center px-6">
        <h1 className="font-display text-4xl text-[#111111] mb-4">Your Bag is Empty</h1>
        <p className="text-sm text-[#858585] mb-8">
          Select garments from our collection before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="bg-[#111111] text-white px-8 py-4 text-xs uppercase tracking-[0.22em]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Progress Stepper */}
        <div className="mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-2">
            VÉLORA Secure Checkout
          </span>
          <h1 className="font-display text-4xl text-[#111111] mb-8">
            {step === 4 ? 'Order Confirmed' : 'Atelier Checkout'}
          </h1>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 border-b border-[#DCD8CE] pb-4">
            {[
              { n: 1, label: 'Customer' },
              { n: 2, label: 'Shipping' },
              { n: 3, label: 'Payment' },
              { n: 4, label: 'Confirmed' },
            ].map((item) => (
              <div key={item.n} className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 text-[11px] flex items-center justify-center border ${
                    step >= item.n
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#858585] border-[#DCD8CE]'
                  }`}
                >
                  {step > item.n ? <Check className="w-3.5 h-3.5" /> : item.n}
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.16em] hidden sm:inline ${
                    step >= item.n ? 'text-[#111111] font-medium' : 'text-[#858585]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 4: Order Confirmation */}
        {step === 4 && confirmedOrder ? (
          <div className="bg-white border border-[#D8C7AF] p-8 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ECEAE4] pb-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#858585] block mb-1">
                  Thank You, {confirmedOrder.customer.fullName}
                </span>
                <h2 className="font-display text-3xl text-[#111111]">
                  Order #{confirmedOrder.id}
                </h2>
              </div>
              <span className="bg-[#111111] text-[#D8C7AF] px-4 py-2 text-xs uppercase tracking-[0.2em]">
                {confirmedOrder.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="bg-[#F7F6F2] p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-2">
                  Delivery Address
                </span>
                <p className="font-medium text-[#111111]">{confirmedOrder.customer.fullName}</p>
                <p className="text-xs text-[#242424] mt-1 leading-relaxed">
                  {confirmedOrder.shippingAddress.houseNo}, {confirmedOrder.shippingAddress.street}
                  <br />
                  {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} –{' '}
                  {confirmedOrder.shippingAddress.pinCode}
                </p>
              </div>

              <div className="bg-[#F7F6F2] p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-2">
                  Payment Method
                </span>
                <p className="font-medium text-[#111111]">{confirmedOrder.paymentMethod}</p>
                <p className="text-xs text-[#858585] mt-1">
                  Simulated demo transaction · No real charge made
                </p>
              </div>

              <div className="bg-[#F7F6F2] p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-2">
                  Estimated Delivery
                </span>
                <p className="font-medium text-[#111111]">{confirmedOrder.estimatedDelivery}</p>
                <p className="text-xs text-[#858585] mt-1">Insured Atelier Courier</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#858585] mb-4">
                Purchased Garments
              </h3>
              <div className="divide-y divide-[#ECEAE4] border-y border-[#ECEAE4]">
                {confirmedOrder.items.map((item) => (
                  <div key={item.key} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-18 object-cover object-top"
                      />
                      <div>
                        <p className="font-display text-base text-[#111111]">{item.name}</p>
                        <p className="text-xs text-[#858585]">
                          Size: {item.size} · Color: {item.color.name} · Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-5 text-lg font-semibold text-[#111111]">
                <span>Total Amount</span>
                <span>{formatINR(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/account?tab=orders"
                className="bg-[#111111] text-white px-7 py-3.5 text-xs uppercase tracking-[0.22em]"
              >
                Track My Order
              </Link>
              <Link
                to="/shop"
                className="border border-[#111111] text-[#111111] px-7 py-3.5 text-xs uppercase tracking-[0.22em]"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Forms */}
            <div className="lg:col-span-7 bg-white border border-[#E5E1D8] p-6 sm:p-10">
              {step === 1 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(2);
                  }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-2xl text-[#111111] mb-2">
                    Step 1: Customer Details
                  </h2>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aanya Sharma"
                      className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#111111] text-white py-4 text-xs uppercase tracking-[0.22em] cursor-pointer"
                  >
                    Continue to Shipping Address
                  </button>
                </form>
              )}

              {step === 2 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(3);
                  }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-[#111111]">
                      Step 2: Shipping Address
                    </h2>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs underline text-[#858585] cursor-pointer"
                    >
                      Back
                    </button>
                  </div>

                  {addresses.length > 0 && (
                    <div className="flex flex-wrap gap-2 pb-2">
                      {addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => {
                            setHouseNo(addr.houseNo);
                            setStreet(addr.street);
                            setCity(addr.city);
                            setStateName(addr.state);
                            setPinCode(addr.pinCode);
                          }}
                          className="text-[11px] border border-[#DCD8CE] px-3 py-1.5 bg-[#F7F6F2] hover:border-[#111111] cursor-pointer"
                        >
                          Use: {addr.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                        House / Flat Number
                      </label>
                      <input
                        type="text"
                        required
                        value={houseNo}
                        onChange={(e) => setHouseNo(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                      Street / Locality
                    </label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#111111] text-white py-4 text-xs uppercase tracking-[0.22em] cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handleCompleteOrder} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-[#111111]">
                      Step 3: Payment Method
                    </h2>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs underline text-[#858585] cursor-pointer"
                    >
                      Back
                    </button>
                  </div>

                  <div className="bg-[#F7F6F2] border border-[#D8C7AF] p-3.5 text-xs text-[#242424] flex items-center gap-2.5">
                    <Lock className="w-4 h-4 text-[#111111] shrink-0" />
                    <span>
                      Simulated Demo Checkout — No real monetary transaction is processed.
                    </span>
                  </div>

                  <div className="space-y-3">
                    {(
                      [
                        {
                          id: 'UPI',
                          title: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                          icon: Smartphone,
                        },
                        {
                          id: 'Credit/Debit Card',
                          title: 'Credit / Debit Card (Visa, Mastercard, RuPay)',
                          icon: CreditCard,
                        },
                        {
                          id: 'Cash on Delivery',
                          title: 'Cash on Delivery (Pay at Doorstep)',
                          icon: Truck,
                        },
                      ] as const
                    ).map((m) => (
                      <label
                        key={m.id}
                        className={`flex items-center gap-4 p-4 border cursor-pointer transition-colors ${
                          paymentMethod === m.id
                            ? 'border-[#111111] bg-[#F7F6F2]'
                            : 'border-[#DCD8CE] bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === m.id}
                          onChange={() => setPaymentMethod(m.id)}
                          className="accent-[#111111]"
                        />
                        <m.icon className="w-4 h-4 text-[#111111]" />
                        <span className="text-sm font-medium text-[#111111]">{m.title}</span>
                      </label>
                    ))}
                  </div>

                  {paymentMethod === 'UPI' && (
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                        Enter UPI ID
                      </label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  )}

                  {paymentMethod === 'Credit/Debit Card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        defaultValue="4532 •••• •••• 8821"
                        placeholder="Card Number"
                        className="sm:col-span-2 bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
                      />
                      <input
                        type="text"
                        required
                        defaultValue="09/29"
                        placeholder="MM/YY"
                        className="bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
                      />
                      <input
                        type="password"
                        required
                        defaultValue="424"
                        placeholder="CVV"
                        className="bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#111111] text-white py-4 text-xs uppercase tracking-[0.24em] hover:bg-[#242424] transition-colors cursor-pointer"
                  >
                    Place Order · {formatINR(cartTotal)}
                  </button>
                </form>
              )}
            </div>

            {/* Right Bag Preview */}
            <aside className="lg:col-span-5">
              <div className="bg-white border border-[#E5E1D8] p-6 sm:p-8 space-y-5 sticky top-28">
                <h3 className="font-display text-2xl text-[#111111] border-b border-[#ECEAE4] pb-3">
                  Bag Summary
                </h3>
                <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.key} className="flex gap-3 items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-18 object-cover object-top shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-sm text-[#111111] truncate">{item.name}</p>
                        <p className="text-[11px] text-[#858585]">
                          {item.size} · {item.color.name} · ×{item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-medium">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-xs border-t border-[#ECEAE4] pt-4">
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
                  <div className="flex justify-between text-base font-semibold text-[#111111] pt-2 border-t border-[#ECEAE4]">
                    <span>Total Payable</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
