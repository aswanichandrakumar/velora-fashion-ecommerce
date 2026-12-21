import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X, ChevronRight } from 'lucide-react';
import { MEN_CATEGORIES, WOMEN_CATEGORIES } from '../../data/products';
import { useStore } from '../../context/StoreContext';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<'MEN' | 'WOMEN' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    cartCount,
    wishlist,
    user,
    setCartOpen,
    setSearchOpen,
    setAuthModalOpen,
  } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMegaMenu(null);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !activeMegaMenu;

  return (
    <header
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-gradient-to-b from-black/55 to-transparent text-white'
          : 'bg-[#F7F6F2]/95 backdrop-blur-md text-[#111111] border-b border-[#E3DFD5]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between">
        {/* Left: Mobile Trigger + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-1.5 -ml-1.5 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            to="/"
            className="font-display text-2xl sm:text-[26px] tracking-[0.28em] font-normal select-none"
          >
            VÉLORA
          </Link>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.22em] font-medium">
          <Link to="/" className="editorial-underline py-1">
            Home
          </Link>
          <Link to="/shop?filter=new" className="editorial-underline py-1">
            New Arrivals
          </Link>

          {/* MEN Mega Trigger */}
          <div
            onMouseEnter={() => setActiveMegaMenu('MEN')}
            className="relative py-2"
          >
            <Link to="/shop?gender=Men" className="editorial-underline py-1">
              Men
            </Link>
          </div>

          {/* WOMEN Mega Trigger */}
          <div
            onMouseEnter={() => setActiveMegaMenu('WOMEN')}
            className="relative py-2"
          >
            <Link to="/shop?gender=Women" className="editorial-underline py-1">
              Women
            </Link>
          </div>

          <Link to="/collections" className="editorial-underline py-1">
            Collections
          </Link>
          <Link
            to="/shop?filter=sale"
            className={`editorial-underline py-1 ${
              isTransparent ? 'text-[#D8C7AF]' : 'text-[#7A161E]'
            }`}
          >
            Sale
          </Link>
        </nav>

        {/* Right: Icons */}
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="p-1 hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.6]" />
          </button>

          <Link
            to={user ? '/account' : '#'}
            onClick={(e) => {
              if (!user) {
                e.preventDefault();
                setAuthModalOpen(true);
              }
            }}
            aria-label="Account"
            className="hidden sm:flex items-center gap-1.5 p-1 hover:opacity-70 transition-opacity"
          >
            <User className="w-[18px] h-[18px] stroke-[1.6]" />
            {user && (
              <span className="text-[10px] uppercase tracking-[0.18em] hidden xl:inline">
                {user.fullName.split(' ')[0]}
              </span>
            )}
          </Link>

          <Link
            to="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative p-1 hover:opacity-70 transition-opacity"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-[#D8C7AF] text-[#111111] text-[9px] font-semibold flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>

          <motion.button
            key={cartCount}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={() => setCartOpen(true)}
            aria-label="Shopping bag"
            className="relative p-1 hover:opacity-70 transition-opacity cursor-pointer flex items-center gap-1.5"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
            <span
              className={`min-w-[18px] h-[18px] px-1 text-[10px] font-semibold flex items-center justify-center rounded-full ${
                isTransparent ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white'
              }`}
            >
              {cartCount}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeMegaMenu && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block bg-[#F7F6F2] text-[#242424] border-t border-b border-[#E3DFD5] shadow-xl"
          >
            <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-8">
              <div className="col-span-3">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#858585] block mb-4">
                  {activeMegaMenu === 'MEN' ? "Men's Categories" : "Women's Categories"}
                </span>
                <ul className="space-y-2.5">
                  {(activeMegaMenu === 'MEN' ? MEN_CATEGORIES : WOMEN_CATEGORIES).map((cat) => (
                    <li key={cat}>
                      <Link
                        to={`/shop?gender=${activeMegaMenu === 'MEN' ? 'Men' : 'Women'}&category=${encodeURIComponent(cat)}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="text-sm text-[#242424] hover:text-[#111111] hover:pl-1.5 transition-all inline-block"
                      >
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#858585] block mb-4">
                  Featured Edits
                </span>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      to="/collections/office-elegance"
                      onClick={() => setActiveMegaMenu(null)}
                      className="hover:underline"
                    >
                      Office Elegance
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/collections/urban-streetwear"
                      onClick={() => setActiveMegaMenu(null)}
                      className="hover:underline"
                    >
                      Urban Streetwear
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/collections/festive-edit"
                      onClick={() => setActiveMegaMenu(null)}
                      className="hover:underline"
                    >
                      Festive Edit
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/collections/modern-classics"
                      onClick={() => setActiveMegaMenu(null)}
                      className="hover:underline"
                    >
                      Modern Classics
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-6 grid grid-cols-2 gap-6">
                <Link
                  to={activeMegaMenu === 'MEN' ? '/shop?gender=Men' : '/shop?gender=Women'}
                  onClick={() => setActiveMegaMenu(null)}
                  className="group relative aspect-[16/10] overflow-hidden bg-[#ECE9E1]"
                >
                  <img
                    src={
                      activeMegaMenu === 'MEN'
                        ? '/images/men-campaign.jpg'
                        : '/images/pexels-suit.jpg'
                    }
                    alt="Featured campaign"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-5">
                    <div className="text-white">
                      <span className="text-[9px] uppercase tracking-[0.22em] text-[#D8C7AF] block">
                        Season 2026
                      </span>
                      <span className="font-display text-lg">
                        {activeMegaMenu === 'MEN' ? 'Effortlessly Modern' : 'Style That Speaks'}
                      </span>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/collections/festive-edit"
                  onClick={() => setActiveMegaMenu(null)}
                  className="group relative aspect-[16/10] overflow-hidden bg-[#ECE9E1]"
                >
                  <img
                    src={
                      activeMegaMenu === 'MEN'
                        ? '/images/kurta-pathani.jpg'
                        : '/images/saree-banarasi.jpg'
                    }
                    alt="Heritage edit"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-5">
                    <div className="text-white">
                      <span className="text-[9px] uppercase tracking-[0.22em] text-[#D8C7AF] block">
                        Atelier Curated
                      </span>
                      <span className="font-display text-lg">
                        {activeMegaMenu === 'MEN' ? 'Knitwear & Heritage' : 'Handloom Festive Edit'}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-black/60 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="fixed top-0 left-0 bottom-0 z-[75] w-80 max-w-[85vw] bg-[#F7F6F2] text-[#111111] p-6 overflow-y-auto lg:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#DCD8CE]">
                  <span className="font-display text-2xl tracking-[0.26em]">VÉLORA</span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close mobile menu"
                    className="p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'New Arrivals', to: '/shop?filter=new' },
                    { label: 'Men', to: '/shop?gender=Men' },
                    { label: 'Women', to: '/shop?gender=Women' },
                    { label: 'Collections', to: '/collections' },
                    { label: 'Editorial Journal', to: '/editorial' },
                    { label: 'Sale', to: '/shop?filter=sale' },
                    { label: 'Contact & Atelier', to: '/contact' },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="flex items-center justify-between py-2 border-b border-[#ECEAE4] text-sm uppercase tracking-[0.18em]"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#858585]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-8 space-y-3">
                <Link
                  to="/account"
                  className="block w-full bg-[#111111] text-white text-center py-3 text-xs uppercase tracking-[0.2em]"
                >
                  {user ? `Account (${user.fullName.split(' ')[0]})` : 'Sign In / Register'}
                </Link>
                <p className="text-[10px] text-center text-[#858585] tracking-[0.18em] uppercase">
                  Wear Your Identity
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
