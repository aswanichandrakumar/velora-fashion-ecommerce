import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  Trash2,
  User,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import type { OrderStatus } from '../types';
import { formatINR, formatOrderDate } from '../utils/format';

type TabKey = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings';

const TRACK_STEPS: OrderStatus[] = [
  'Confirmed',
  'Atelier QC',
  'Dispatched',
  'Out for Delivery',
  'Delivered',
];

export const AccountPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabKey) || 'profile';
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);

  const {
    user,
    login,
    signup,
    logout,
    updateProfile,
    orders,
    wishlist,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
  } = useStore();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('aanya.sharma@velora.in');
  const [authMobile, setAuthMobile] = useState('+91 98204 51290');
  const [authPass, setAuthPass] = useState('••••••••');

  // New Address Form
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [label, setLabel] = useState('Home');
  const [houseNo, setHouseNo] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');

  useEffect(() => {
    const t = searchParams.get('tab') as TabKey | null;
    if (t) setActiveTab(t);
  }, [searchParams]);

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (!user) {
    return (
      <div className="pt-32 pb-24 bg-[#F7F6F2] min-h-screen px-6">
        <div className="max-w-md mx-auto bg-white border border-[#E5E1D8] p-8 sm:p-10">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
            VÉLORA Privé
          </span>
          <h1 className="font-display text-3xl text-[#111111] mb-6">
            {authMode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>

          <div className="flex border-b border-[#E5E1D8] mb-6">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 pb-3 text-xs uppercase tracking-[0.18em] border-b-2 cursor-pointer ${
                authMode === 'login' ? 'border-[#111111] font-medium' : 'border-transparent text-[#858585]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode('signup')}
              className={`flex-1 pb-3 text-xs uppercase tracking-[0.18em] border-b-2 cursor-pointer ${
                authMode === 'signup' ? 'border-[#111111] font-medium' : 'border-transparent text-[#858585]'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (authMode === 'login') login(authEmail, authPass);
              else signup(authName || 'Atelier Member', authEmail, authMobile, authPass);
            }}
            className="space-y-4"
          >
            {authMode === 'signup' && (
              <input
                type="text"
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
              />
            )}
            <input
              type="email"
              required
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="Email"
              className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
            />
            {authMode === 'signup' && (
              <input
                type="tel"
                required
                value={authMobile}
                onChange={(e) => setAuthMobile(e.target.value)}
                placeholder="Mobile Number"
                className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
              />
            )}
            <input
              type="password"
              required
              value={authPass}
              onChange={(e) => setAuthPass(e.target.value)}
              placeholder="Password"
              className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm"
            />
            <button
              type="submit"
              className="w-full bg-[#111111] text-white py-3.5 text-xs uppercase tracking-[0.22em] cursor-pointer"
            >
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="border-b border-[#E3DFD5] pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
              {user.tier} · Member Since {user.memberSince}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#111111]">
              Welcome, {user.fullName}
            </h1>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#858585] hover:text-[#111111] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-3 space-y-1.5">
            {(
              [
                { key: 'profile', label: 'Profile Overview', icon: User },
                { key: 'orders', label: `My Orders & Tracking (${orders.length})`, icon: Package },
                { key: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
                { key: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
                { key: 'settings', label: 'Account Settings', icon: Settings },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-xs uppercase tracking-[0.16em] text-left transition-colors cursor-pointer ${
                  activeTab === item.key
                    ? 'bg-[#111111] text-white'
                    : 'bg-white border border-[#E5E1D8] text-[#242424] hover:border-[#111111]'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-9">
            {activeTab === 'profile' && (
              <div className="bg-white border border-[#E5E1D8] p-6 sm:p-10 space-y-6">
                <h2 className="font-display text-3xl text-[#111111]">Client Profile</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div className="bg-[#F7F6F2] p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-1">
                      Full Name
                    </span>
                    <p className="font-medium text-[#111111]">{user.fullName}</p>
                  </div>
                  <div className="bg-[#F7F6F2] p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-1">
                      Email Address
                    </span>
                    <p className="font-medium text-[#111111]">{user.email}</p>
                  </div>
                  <div className="bg-[#F7F6F2] p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-1">
                      Mobile Number
                    </span>
                    <p className="font-medium text-[#111111]">{user.mobile}</p>
                  </div>
                  <div className="bg-[#F7F6F2] p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block mb-1">
                      Membership Status
                    </span>
                    <p className="font-medium text-[#111111]">{user.tier}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                {orders.map((order) => {
                  const activeStepIdx = TRACK_STEPS.indexOf(order.status);
                  return (
                    <div key={order.id} className="bg-white border border-[#E5E1D8] p-6 sm:p-8 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEAE4] pb-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585] block">
                            Placed on {formatOrderDate(order.createdAt)} · {order.paymentMethod}
                          </span>
                          <h3 className="font-display text-2xl text-[#111111]">
                            Order #{order.id}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-semibold text-[#111111] block">
                            {formatINR(order.total)}
                          </span>
                          <span className="text-[11px] text-[#858585]">
                            ETA: {order.estimatedDelivery}
                          </span>
                        </div>
                      </div>

                      {/* Order Tracking Timeline */}
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">
                          Live Order Tracking
                        </p>
                        <div className="grid grid-cols-5 gap-2">
                          {TRACK_STEPS.map((st, idx) => {
                            const done = idx <= activeStepIdx;
                            return (
                              <div key={st} className="flex flex-col gap-1.5">
                                <div
                                  className={`h-1 w-full ${
                                    done ? 'bg-[#111111]' : 'bg-[#E5E1D8]'
                                  }`}
                                />
                                <span
                                  className={`text-[10px] flex items-center gap-1 ${
                                    done ? 'text-[#111111] font-medium' : 'text-[#858585]'
                                  }`}
                                >
                                  {done && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                                  <span className="truncate">{st}</span>
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Items */}
                      <div className="divide-y divide-[#ECEAE4]">
                        {order.items.map((item) => (
                          <div key={item.key} className="py-3 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-14 h-18 object-cover object-top"
                              />
                              <div>
                                <p className="font-display text-base text-[#111111]">{item.name}</p>
                                <p className="text-xs text-[#858585]">
                                  Size {item.size} · {item.color.name} · Qty {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="text-sm font-medium">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                {wishlistProducts.length === 0 ? (
                  <div className="bg-white border border-[#E5E1D8] p-12 text-center">
                    <p className="font-display text-2xl text-[#111111] mb-3">
                      Your Wishlist is Empty
                    </p>
                    <Link
                      to="/shop"
                      className="inline-block bg-[#111111] text-white px-7 py-3 text-xs uppercase tracking-[0.2em]"
                    >
                      Explore Pieces
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-3xl text-[#111111]">Saved Addresses</h2>
                  <button
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="bg-[#111111] text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Address</span>
                  </button>
                </div>

                {showAddrForm && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addAddress({
                        label,
                        fullName: user.fullName,
                        mobile: user.mobile,
                        houseNo,
                        street,
                        city,
                        state: stateName,
                        pinCode,
                        isDefault: addresses.length === 0,
                      });
                      setShowAddrForm(false);
                      setHouseNo('');
                      setStreet('');
                      setCity('');
                      setStateName('');
                      setPinCode('');
                    }}
                    className="bg-white border border-[#E5E1D8] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <input
                      type="text"
                      required
                      value={label}
                      onChange={(e) => setLabel(e.target.value)}
                      placeholder="Label (e.g. Studio)"
                      className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={houseNo}
                      onChange={(e) => setHouseNo(e.target.value)}
                      placeholder="House / Building No."
                      className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Street / Locality"
                      className="sm:col-span-2 bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State"
                      className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="6-digit PIN Code"
                      className="bg-[#F7F6F2] border border-[#DCD8CE] px-3 py-2.5 text-xs"
                    />
                    <button
                      type="submit"
                      className="bg-[#111111] text-white py-2.5 text-xs uppercase tracking-[0.2em] cursor-pointer"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="bg-white border border-[#E5E1D8] p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="bg-[#D8C7AF] text-[#111111] px-2 py-0.5 text-[9px] uppercase tracking-widest">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-sm text-[#111111]">{addr.fullName}</p>
                        <p className="text-xs text-[#242424]/80 mt-1 leading-relaxed">
                          {addr.houseNo}, {addr.street}
                          <br />
                          {addr.city}, {addr.state} – {addr.pinCode}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-5 pt-3 border-t border-[#ECEAE4]">
                        {!addr.isDefault ? (
                          <button
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-[10px] uppercase tracking-widest underline cursor-pointer"
                          >
                            Set as Default
                          </button>
                        ) : (
                          <span />
                        )}
                        <button
                          onClick={() => removeAddress(addr.id)}
                          className="text-[#858585] hover:text-[#111111] cursor-pointer"
                          aria-label="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white border border-[#E5E1D8] p-6 sm:p-10 space-y-6">
                <h2 className="font-display text-3xl text-[#111111]">Account Preferences</h2>
                <div className="space-y-4 max-w-md">
                  <label className="flex items-center justify-between p-4 bg-[#F7F6F2] cursor-pointer">
                    <span className="text-sm">Atelier Dispatch Newsletter</span>
                    <input
                      type="checkbox"
                      checked={user.preferences.newsletter}
                      onChange={(e) =>
                        updateProfile({
                          preferences: { ...user.preferences, newsletter: e.target.checked },
                        })
                      }
                      className="accent-[#111111] w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-[#F7F6F2] cursor-pointer">
                    <span className="text-sm">WhatsApp & SMS Order Alerts</span>
                    <input
                      type="checkbox"
                      checked={user.preferences.smsUpdates}
                      onChange={(e) =>
                        updateProfile({
                          preferences: { ...user.preferences, smsUpdates: e.target.checked },
                        })
                      }
                      className="accent-[#111111] w-4 h-4"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
