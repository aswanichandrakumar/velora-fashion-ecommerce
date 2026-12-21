import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeCollection = slug ? COLLECTIONS.find((c) => c.slug === slug) : null;

  if (activeCollection) {
    const matchingProducts = PRODUCTS.filter(
      (p) => p.collection.toLowerCase() === activeCollection.title.toLowerCase()
    );

    return (
      <div className="pt-20 bg-[#F7F6F2] min-h-screen">
        {/* Collection Hero */}
        <section className="relative h-[62vh] min-h-[440px] bg-[#111111] overflow-hidden flex items-end">
          <img
            src={activeCollection.image}
            alt={activeCollection.title}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12 pb-12 text-white">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#D8C7AF] mb-4 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Collections</span>
            </Link>
            <span className="block text-[10px] uppercase tracking-[0.28em] text-[#D8C7AF] mb-2">
              {activeCollection.season} · {activeCollection.subtitle}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl mb-3">{activeCollection.title}</h1>
            <p className="text-sm text-white/85 max-w-xl leading-relaxed">
              {activeCollection.description}
            </p>
          </div>
        </section>

        {/* Products */}
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16">
          <div className="flex items-center justify-between mb-10 border-b border-[#E3DFD5] pb-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#858585]">
              {matchingProducts.length} Curated Pieces
            </span>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-[0.2em] text-[#111111] underline underline-offset-4"
            >
              Explore Full Catalogue
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-3">
            Seasonal Capsules & Archives
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-[#111111] mb-4">
            VÉLORA COLLECTIONS
          </h1>
          <p className="text-sm sm:text-base text-[#242424]/80 leading-relaxed">
            Explore six distinct sartorial worlds—crafted with architectural precision, natural fibres, and quiet luxury restraint.
          </p>
        </div>

        <div className="space-y-14">
          {COLLECTIONS.map((col, idx) => (
            <div
              key={col.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E5E1D8] p-4 sm:p-6"
            >
              <div
                className={`lg:col-span-7 grid grid-cols-2 gap-3 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#ECE9E1]">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden bg-[#ECE9E1]">
                  <img
                    src={col.secondaryImage}
                    alt={`${col.title} secondary`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className={`lg:col-span-5 p-4 sm:p-8 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
                  0{idx + 1} · {col.season}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-[#111111] mb-2">
                  {col.title}
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-[#858585] mb-5">
                  {col.subtitle}
                </p>
                <p className="text-sm text-[#242424]/85 leading-relaxed mb-8">
                  {col.description}
                </p>
                <Link
                  to={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-2.5 bg-[#111111] text-white px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
