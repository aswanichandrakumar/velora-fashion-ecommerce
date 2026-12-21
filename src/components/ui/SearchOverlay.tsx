import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

const TRENDING_TERMS = ['Banarasi Saree', 'Wool Blazer', 'Selvedge Denim', 'Kurti Set', 'Leather Jacket', 'Sweatshirt'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[85] bg-[#111111]/96 text-white overflow-y-auto"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-12">
            <div className="flex items-center justify-between mb-10 sm:mb-14">
              <span className="font-display text-2xl tracking-[0.25em]">VÉLORA</span>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search overlay"
                className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D8C7AF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative border-b border-white/25 pb-4 mb-8">
              <Search className="w-6 h-6 text-[#D8C7AF] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search silhouettes, Banarasi sarees, tailored blazers, collections..."
                className="w-full bg-transparent pl-10 pr-24 py-2 text-xl sm:text-3xl font-display placeholder:text-white/35 focus:outline-none"
              />
              {query && (
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-[0.2em] text-[#D8C7AF] hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Trending Queries */}
            <div className="flex flex-wrap items-center gap-2.5 mb-12">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#858585] mr-2">
                Trending:
              </span>
              {TRENDING_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3.5 py-1.5 border border-white/20 text-xs text-white/80 hover:border-[#D8C7AF] hover:text-[#D8C7AF] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#D8C7AF] mb-6">
                {query ? `Matching Pieces (${results.length})` : 'Curated Highlights'}
              </h4>
              {results.length === 0 ? (
                <div className="py-12 text-center border border-white/10">
                  <p className="font-display text-2xl text-white/80 mb-2">
                    No pieces found for “{query}”
                  </p>
                  <p className="text-xs text-[#858585] mb-6">
                    Try searching by category such as Blazers, Sarees, Denim, or Kurtis.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setSearchOpen(false)}
                    className="inline-block border border-[#D8C7AF] text-[#D8C7AF] px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#D8C7AF] hover:text-[#111111] transition-colors"
                  >
                    Browse Full Catalogue
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group block"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-white/5 mb-3">
                        <img
                          src={item.images.front}
                          alt={item.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#858585] block">
                        {item.gender} · {item.category}
                      </span>
                      <h5 className="font-display text-base text-white group-hover:text-[#D8C7AF] transition-colors line-clamp-1">
                        {item.name}
                      </h5>
                      <span className="text-xs text-[#D8C7AF]">{formatINR(item.price)}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
