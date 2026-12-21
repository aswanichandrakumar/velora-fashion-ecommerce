import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { ALL_BRAND_LINES, ALL_CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { formatINR } from '../utils/format';

type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'bestselling'
  | 'rating';

const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36'];
const COLOR_OPTIONS = [
  { name: 'Black', match: ['Black', 'Noir', 'Obsidian', 'Charcoal', 'Graphite', 'Midnight'] },
  { name: 'White & Ivory', match: ['White', 'Ivory', 'Alabaster', 'Cloud', 'Chalk'] },
  { name: 'Sand & Camel', match: ['Sand', 'Sandstone', 'Oatmeal', 'Terracotta'] },
  { name: 'Blue & Indigo', match: ['Indigo', 'Chambray', 'Glacier', 'Vintage', 'Mist'] },
  { name: 'Red & Plum', match: ['Vermilion', 'Crimson', 'Ruby', 'Bordeaux', 'Plum'] },
  { name: 'Pastel & Ochre', match: ['Celadon', 'Marigold'] },
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedGender, setSelectedGender] = useState<string>(searchParams.get('gender') || 'All');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get('category');
    return cat ? [cat] : [];
  });
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColorGroup, setSelectedColorGroup] = useState<string>('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [quickFilter, setQuickFilter] = useState<string>(searchParams.get('filter') || '');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const g = searchParams.get('gender') || 'All';
    const cat = searchParams.get('category');
    const q = searchParams.get('q') || '';
    const f = searchParams.get('filter') || '';
    setSelectedGender(g);
    setSelectedCategories(cat ? [cat] : []);
    setSearchQuery(q);
    setQuickFilter(f);
    if (f === 'new') setSortBy('newest');
  }, [searchParams]);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedGender('All');
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColorGroup('');
    setSelectedBrands([]);
    setMaxPrice(25000);
    setInStockOnly(false);
    setMinRating(0);
    setQuickFilter('');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const result = PRODUCTS.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.category} ${p.collection} ${p.fabric} ${p.brandLine}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (selectedGender !== 'All') {
        if (selectedGender === 'Men' && p.gender !== 'Men' && p.gender !== 'Unisex') return false;
        if (selectedGender === 'Women' && p.gender !== 'Women' && p.gender !== 'Unisex') return false;
        if (selectedGender === 'Unisex' && p.gender !== 'Unisex') return false;
      }

      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }

      if (selectedSizes.length > 0) {
        const hasSize = p.sizes.some((s) => selectedSizes.includes(s));
        if (!hasSize) return false;
      }

      if (selectedColorGroup) {
        const grp = COLOR_OPTIONS.find((c) => c.name === selectedColorGroup);
        if (grp) {
          const matchesColor = p.colors.some((c) =>
            grp.match.some((kw) => c.name.toLowerCase().includes(kw.toLowerCase()))
          );
          if (!matchesColor) return false;
        }
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brandLine)) {
        return false;
      }

      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      if (minRating > 0 && p.rating < minRating) return false;

      if (quickFilter === 'new' && !p.isNewArrival) return false;
      if (quickFilter === 'sale' && p.discountPercent < 20) return false;

      return true;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return Number(b.isNewArrival) - Number(a.isNewArrival);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'bestselling':
          return b.salesCount - a.salesCount;
        case 'rating':
          return b.rating - a.rating;
        case 'featured':
        default:
          return Number(b.isFeatured) - Number(a.isFeatured);
      }
    });
  }, [
    searchQuery,
    selectedGender,
    selectedCategories,
    selectedSizes,
    selectedColorGroup,
    selectedBrands,
    maxPrice,
    inStockOnly,
    minRating,
    quickFilter,
    sortBy,
  ]);

  const filterPanel = (
    <div className="space-y-8 text-xs">
      {/* Gender */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">Gender</h4>
        <div className="grid grid-cols-2 gap-2">
          {['All', 'Men', 'Women', 'Unisex'].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGender(g)}
              className={`py-2 px-3 border text-left transition-colors cursor-pointer ${
                selectedGender === g
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#242424] border-[#E2DDD3] hover:border-[#111111]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">Category</h4>
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {ALL_CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleItem(selectedCategories, cat, setSelectedCategories)}
                className="accent-[#111111] w-3.5 h-3.5"
              />
              <span className="group-hover:text-[#111111]">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585]">Max Price</h4>
          <span className="font-medium text-[#111111]">{formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={2500}
          max={25000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#111111] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[#858585] mt-1">
          <span>₹2,500</span>
          <span>₹25,000</span>
        </div>
      </div>

      {/* Size */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">Size</h4>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_OPTIONS.map((size) => (
            <button
              key={size}
              onClick={() => toggleItem(selectedSizes, size, setSelectedSizes)}
              className={`px-2.5 py-1.5 border text-[11px] transition-colors cursor-pointer ${
                selectedSizes.includes(size)
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#242424] border-[#E2DDD3] hover:border-[#111111]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">Color Palette</h4>
        <div className="space-y-2">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedColorGroup(selectedColorGroup === c.name ? '' : c.name)}
              className={`w-full text-left px-3 py-1.5 border transition-colors cursor-pointer ${
                selectedColorGroup === c.name
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#242424] border-[#E2DDD3] hover:border-[#111111]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Line */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585] mb-3">Atelier Line</h4>
        <div className="space-y-2">
          {ALL_BRAND_LINES.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleItem(selectedBrands, brand, setSelectedBrands)}
                className="accent-[#111111] w-3.5 h-3.5"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating & Availability */}
      <div className="space-y-3 pt-2 border-t border-[#E3DFD5]">
        <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#858585]">Rating & Stock</h4>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`px-2.5 py-1.5 border text-[11px] flex items-center gap-1 cursor-pointer ${
                minRating === r
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white border-[#E2DDD3]'
              }`}
            >
              {r === 0 ? (
                'All Ratings'
              ) : (
                <>
                  <span>{r}+</span>
                  <Star className="w-3 h-3 fill-current" />
                </>
              )}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#111111] w-3.5 h-3.5"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#E3DFD5] pb-8 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-2">
              VÉLORA Complete Catalogue
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#111111]">
              {quickFilter === 'new'
                ? 'NEW ARRIVALS'
                : quickFilter === 'sale'
                  ? 'ATELIER ARCHIVE SALE'
                  : selectedGender !== 'All'
                    ? `${selectedGender.toUpperCase()}’S COLLECTION`
                    : 'THE SHOP'}
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#858585] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pieces, fabrics..."
                className="bg-white border border-[#DCD8CE] pl-10 pr-8 py-2.5 text-xs w-full sm:w-64 focus:outline-none focus:border-[#111111]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#858585] hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-white border border-[#DCD8CE] px-4 py-2.5 text-xs uppercase tracking-[0.14em] focus:outline-none focus:border-[#111111]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="bestselling">Best Selling</option>
              <option value="rating">Customer Rating</option>
            </select>

            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden bg-[#111111] text-white px-4 py-2.5 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white border border-[#E5E1D8] p-6">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5E1D8]">
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#111111]">
                  Refine Selection
                </span>
                <button
                  onClick={clearAllFilters}
                  className="text-[10px] uppercase tracking-wider text-[#858585] hover:text-[#111111] underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
              {filterPanel}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="text-xs text-[#858585]">
                Showing <strong className="text-[#111111]">{filteredProducts.length}</strong> of{' '}
                {PRODUCTS.length} pieces
              </span>

              {(selectedCategories.length > 0 ||
                selectedGender !== 'All' ||
                selectedSizes.length > 0 ||
                selectedColorGroup ||
                selectedBrands.length > 0 ||
                quickFilter ||
                searchQuery) && (
                <button
                  onClick={clearAllFilters}
                  className="text-[10px] uppercase tracking-[0.18em] px-3 py-1 bg-[#111111] text-white hover:bg-[#242424] cursor-pointer"
                >
                  Clear Active Filters ×
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E5E1D8] py-20 px-6 text-center">
                <h3 className="font-display text-3xl text-[#111111] mb-2">
                  No Matching Silhouettes
                </h3>
                <p className="text-xs text-[#858585] max-w-md mx-auto mb-6">
                  Adjust your size, price range, or category filters to discover more pieces from VÉLORA.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#111111] text-white px-7 py-3 text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[75] bg-black/60 lg:hidden flex justify-end">
          <div className="w-80 max-w-[90vw] bg-[#F7F6F2] h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#DCD8CE]">
              <h3 className="font-display text-2xl">Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
            <div className="mt-8 grid grid-cols-2 gap-3 pt-4 border-t border-[#DCD8CE]">
              <button
                onClick={clearAllFilters}
                className="border border-[#111111] py-3 text-[11px] uppercase tracking-widest"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="bg-[#111111] text-white py-3 text-[11px] uppercase tracking-widest"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
