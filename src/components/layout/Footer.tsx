import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { addToast } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addToast('Welcome to VÉLORA Privé. Use VELORA10 for 10% off your first order.');
    setEmail('');
  };

  return (
    <footer className="bg-[#111111] text-[#FFFFFF] border-t border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-display text-3xl tracking-[0.3em] block mb-2">VÉLORA</span>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D8C7AF]">
                Wear Your Identity.
              </p>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Contemporary Indian luxury and architectural wardrobe essentials crafted from organic European linens, virgin wools, and handloom Banarasi silks.
            </p>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8C7AF] mb-3">
                Join the Atelier Dispatch
              </p>
              <form onSubmit={handleSubscribe} className="flex max-w-md border-b border-white/30 pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent text-sm placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-xs uppercase tracking-[0.2em] text-[#D8C7AF] hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-[#D8C7AF]">Collections</h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li><Link to="/shop?filter=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?gender=Men" className="hover:text-white transition-colors">Men’s Wardrobe</Link></li>
              <li><Link to="/shop?gender=Women" className="hover:text-white transition-colors">Women’s Wardrobe</Link></li>
              <li><Link to="/collections/festive-edit" className="hover:text-white transition-colors">Festive Edit</Link></li>
              <li><Link to="/collections/office-elegance" className="hover:text-white transition-colors">Office Elegance</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-[#D8C7AF]">Maison</h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li><Link to="/editorial" className="hover:text-white transition-colors">Editorial Journal</Link></li>
              <li><Link to="/editorial#story" className="hover:text-white transition-colors">Brand Story</Link></li>
              <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
              <li><Link to="/account?tab=orders" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Client Support & FAQ</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-[#D8C7AF]">Flagship Atelier</h4>
            <div className="space-y-3 text-xs text-white/75 leading-relaxed">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8C7AF] shrink-0 mt-0.5" />
                <span>No. 14, Kala Ghoda Art Precinct, Fort, Mumbai 400001</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D8C7AF] shrink-0" />
                <span>+91 22 4890 7721 (Mon–Sat, 10 AM – 8 PM)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D8C7AF] shrink-0" />
                <span>concierge@velora.in</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#D8C7AF] shrink-0" />
                <span>@velora.atelier</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#858585]">
          <p>© {new Date().getFullYear()} VÉLORA Fashion House. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Crafted & Engineered by{' '}
            <span className="text-[#D8C7AF] font-medium">Quenoxa Global Technologies</span> · Client Commerce Demonstration
          </p>
        </div>
      </div>
    </footer>
  );
};
