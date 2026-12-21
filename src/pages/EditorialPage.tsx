import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { EDITORIAL_STORIES } from '../data/editorial';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const EditorialPage: React.FC = () => {
  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] text-[#242424]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Masthead */}
        <div className="border-b border-[#111111] pb-10 mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-3">
            The VÉLORA Magazine · Issue 09
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#111111] max-w-4xl leading-[1.02] mb-5">
            MORE THAN FASHION. IT&apos;S AN EXPRESSION.
          </h1>
          <p className="text-sm sm:text-base text-[#858585] max-w-2xl leading-relaxed">
            Seasonal perspectives, atelier styling dossiers, and conversations on architectural minimalism and Indian handloom craft.
          </p>
        </div>

        {/* Magazine Features */}
        <div className="space-y-24 mb-28">
          {EDITORIAL_STORIES.map((story, idx) => {
            const featured = story.featuredProductIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <article key={story.id} className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/5] overflow-hidden bg-[#ECE9E1]">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-[#858585]">
                      <span>{story.tag}</span>
                      <span>·</span>
                      <span>{story.date}</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-5xl text-[#111111] leading-tight">
                      {story.title}
                    </h2>
                    <p className="text-base text-[#242424]/85 leading-relaxed">{story.excerpt}</p>

                    <div className="bg-white border border-[#E5E1D8] p-6 space-y-3">
                      <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#858585]">
                        Atelier Styling Notes
                      </h3>
                      <ul className="space-y-2.5">
                        {story.stylingTips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2.5 text-sm">
                            <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {featured.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.24em] text-[#858585] mb-5">
                      Shop the Featured Look
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {featured.map((prod) => (
                        <ProductCard key={prod.id} product={prod} />
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Brand Story Anchor */}
        <section
          id="story"
          className="bg-[#111111] text-white p-8 sm:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8C7AF] block">
              Brand Philosophy & Craft
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              CREATED FOR INDIVIDUALITY.
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              VÉLORA was born in Mumbai with one guiding ethos: modern clothing should frame the person wearing it, never overwhelm them. We partner directly with GOTS-certified mills and Banarasi handloom collectives to craft silhouettes built for decades of wear.
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              Every seam, horn button, and breathable cupro lining undergoes a 14-point atelier quality inspection before reaching your wardrobe.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#D8C7AF] text-[#111111] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-white transition-colors"
            >
              <span>Shop the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 aspect-[16/11] overflow-hidden">
            <img
              src="/images/hero-editorial.jpg"
              alt="VÉLORA Atelier Garments"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
