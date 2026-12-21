import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { EDITORIAL_STORIES } from '../data/editorial';
import { MEN_CATEGORIES, PRODUCTS, WOMEN_CATEGORIES } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';

export const HomePage: React.FC = () => {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 6);
  const menHighlights = PRODUCTS.filter((p) => p.gender === 'Men').slice(0, 4);
  const womenHighlights = PRODUCTS.filter((p) => p.gender === 'Women').slice(0, 4);

  return (
    <div className="bg-[#F7F6F2] text-[#242424]">
      {/* 1. IMMERSIVE FULL-SCREEN CAMPAIGN HERO */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#111111] flex items-end pb-16 sm:pb-24">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 10, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/editorial-1.jpg"
            alt="VÉLORA Contemporary Luxury Fashion Campaign"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/35 to-[#111111]/30" />
        </motion.div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#D8C7AF] mb-5">
              <span>Autumn / Winter 2026</span>
              <span className="w-8 h-[1px] bg-[#D8C7AF]/60" />
              <span>Wear Your Identity</span>
            </span>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[86px] text-white leading-[0.95] tracking-[-0.02em] mb-6">
              DEFINE YOUR
              <br />
              OWN STYLE.
            </h1>

            <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-9 font-light">
              Discover contemporary fashion designed for individuality, confidence and everyday elegance.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/shop?gender=Men"
                className="bg-white text-[#111111] px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-[#D8C7AF] transition-colors"
              >
                Explore Men
              </Link>
              <Link
                to="/shop?gender=Women"
                className="border border-white/80 text-white px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-white hover:text-[#111111] transition-colors"
              >
                Explore Women
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Minimal Scroll Indicator */}
        <a
          href="#just-landed"
          aria-label="Scroll to New Arrivals"
          className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 right-10 z-10 text-white/75 hover:text-[#D8C7AF] transition-colors"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </section>

      {/* 2. NEW ARRIVALS — ASYMMETRIC EDITORIAL GRID */}
      <section id="just-landed" className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#E3DFD5] pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-2.5">
              New Season Drop · 2026
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-[#111111] tracking-tight">
              JUST LANDED.
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-xs sm:text-sm text-[#858585] max-w-sm leading-relaxed">
              Limited-run studio tailoring, handloom Banarasi weaves, and architectural essentials straight from our atelier.
            </p>
            <Link
              to="/shop?filter=new"
              className="shrink-0 text-[11px] uppercase tracking-[0.22em] text-[#111111] border-b border-[#111111] pb-1 hover:text-[#858585] hover:border-[#858585] transition-colors flex items-center gap-1.5"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12">
          {/* Lead Oversized Piece */}
          {newArrivals[0] && (
            <div className="md:col-span-6 lg:col-span-5">
              <ProductCard product={newArrivals[0]} aspectClass="aspect-[3/4]" />
            </div>
          )}

          {/* Staggered Right Column */}
          <div className="md:col-span-6 lg:col-span-7 grid grid-cols-2 gap-x-5 gap-y-10 md:pt-12">
            {newArrivals.slice(1, 5).map((item) => (
              <ProductCard key={item.id} product={item} aspectClass="aspect-[3/4]" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. MEN'S CAMPAIGN BANNER & CATEGORIES */}
      <section className="bg-[#111111] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[640px] overflow-hidden">
            <img
              src="/images/men-campaign.jpg"
              alt="VÉLORA Menswear Campaign"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-14 lg:p-16 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8C7AF] block mb-4">
                VÉLORA Menswear
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.02] mb-6">
                EFFORTLESSLY
                <br />
                MODERN.
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mb-8 max-w-md">
                Precision-cut merino blazers, Egyptian Giza poplin shirts, raw selvedge denim, and contemporary Indian festive separates.
              </p>
              <Link
                to="/shop?gender=Men"
                className="inline-flex items-center gap-3 bg-[#D8C7AF] text-[#111111] px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-white transition-colors"
              >
                <span>Explore Men</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-12 mt-12 border-t border-white/15">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#858585] block mb-4">
                Browse Men’s Categories
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5">
                {MEN_CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?gender=Men&category=${encodeURIComponent(cat)}`}
                    className="border border-white/15 px-3 py-2 text-[11px] text-white/85 hover:border-[#D8C7AF] hover:text-[#D8C7AF] transition-colors text-center"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Men's Curated Strip */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 bg-[#F7F6F2] text-[#242424]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl sm:text-3xl text-[#111111]">
              Curated Menswear Silhouettes
            </h3>
            <Link
              to="/shop?gender=Men"
              className="text-[11px] uppercase tracking-[0.2em] border-b border-[#111111] pb-0.5 hover:opacity-70"
            >
              Shop All Men
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {menHighlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WOMEN'S CAMPAIGN BANNER & CATEGORIES */}
      <section className="bg-[#FFFFFF] text-[#242424]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-8 sm:p-14 lg:p-16 flex flex-col justify-between order-2 lg:order-1 bg-[#EAE5DC]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-4">
                VÉLORA Womenswear
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#111111] leading-[1.02] mb-6">
                STYLE THAT
                <br />
                SPEAKS.
              </h2>
              <p className="text-sm text-[#242424]/80 leading-relaxed mb-8 max-w-md">
                From sculptural double-breasted power tailoring and fluid midi dresses to heirloom handloom Banarasi silk sarees and Chanderi sets.
              </p>
              <Link
                to="/shop?gender=Women"
                className="inline-flex items-center gap-3 bg-[#111111] text-white px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-[#242424] transition-colors"
              >
                <span>Explore Women</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-12 mt-12 border-t border-[#111111]/15">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#858585] block mb-4">
                Browse Women’s Categories
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5">
                {WOMEN_CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?gender=Women&category=${encodeURIComponent(cat)}`}
                    className="border border-[#111111]/20 bg-white/60 px-3 py-2 text-[11px] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors text-center"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[640px] overflow-hidden order-1 lg:order-2">
            <img
              src="/images/pexels-suit.jpg"
              alt="VÉLORA Womenswear Editorial Campaign"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Women's Curated Strip */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 bg-[#F7F6F2]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl sm:text-3xl text-[#111111]">
              Curated Womenswear Silhouettes
            </h3>
            <Link
              to="/shop?gender=Women"
              className="text-[11px] uppercase tracking-[0.2em] border-b border-[#111111] pb-0.5 hover:opacity-70"
            >
              Shop All Women
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {womenHighlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. COLLECTIONS SHOWCASE (ALL 6 COLLECTIONS) */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-3">
            The Six Worlds of VÉLORA
          </span>
          <h2 className="font-display text-4xl sm:text-6xl text-[#111111] mb-4">
            SIGNATURE COLLECTIONS
          </h2>
          <p className="text-sm text-[#858585] leading-relaxed">
            Each capsule is composed around a distinct rhythm—from weekday architectural tailoring to handloom celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col, idx) => (
            <Link
              key={col.id}
              to={`/collections/${col.slug}`}
              className={`group relative overflow-hidden bg-[#111111] flex items-end p-7 sm:p-8 ${
                idx === 0 || idx === 5 ? 'aspect-[4/5]' : 'aspect-[4/5]'
              }`}
            >
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

              <div className="relative z-10 text-white w-full">
                <span className="text-[9px] uppercase tracking-[0.26em] text-[#D8C7AF] block mb-2">
                  {col.season}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl mb-2">{col.title}</h3>
                <p className="text-xs text-white/80 leading-relaxed mb-5 line-clamp-2">
                  {col.description}
                </p>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] border-b border-white/70 pb-1 group-hover:border-[#D8C7AF] group-hover:text-[#D8C7AF] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. FASHION EDITORIAL SECTION */}
      <section className="bg-[#111111] text-white py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 border-b border-white/15 pb-8">
            <div className="max-w-3xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8C7AF] block mb-3">
                The VÉLORA Journal · Magazine Edit
              </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white leading-tight">
                MORE THAN FASHION. IT&apos;S AN EXPRESSION.
              </h2>
            </div>
            <Link
              to="/editorial"
              className="shrink-0 text-[11px] uppercase tracking-[0.22em] text-[#D8C7AF] border-b border-[#D8C7AF] pb-1 hover:text-white hover:border-white transition-colors inline-flex items-center gap-2"
            >
              <span>Read Full Issue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {EDITORIAL_STORIES.map((story) => (
              <Link
                key={story.id}
                to="/editorial"
                className="group flex flex-col border border-white/10 bg-white/[0.02] hover:border-[#D8C7AF]/50 transition-colors"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#D8C7AF] mb-3">
                      <span>{story.tag}</span>
                      <span>{story.readTime}</span>
                    </div>
                    <h3 className="font-display text-2xl text-white mb-3 leading-snug group-hover:text-[#D8C7AF] transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed mb-5">
                      {story.excerpt}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/85 inline-flex items-center gap-2">
                    <span>Read Styling Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BRAND STORY SECTION */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden bg-[#ECE9E1]">
              <img
                src="/images/luxury-coat-editorial.jpg"
                alt="VÉLORA Design Approach"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-[#ECE9E1] mt-10">
              <img
                src="/images/saree-georgette.jpg"
                alt="VÉLORA Craftsmanship"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 space-y-6">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#858585]">
              <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
              <span>The House of VÉLORA</span>
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#111111] leading-[1.05]">
              CREATED FOR INDIVIDUALITY.
            </h2>

            <p className="text-sm sm:text-base text-[#242424]/85 leading-relaxed">
              Founded as an atelier bridging contemporary international minimalism with India’s unmatched textile heritage, VÉLORA exists for individuals who dress with quiet conviction rather than loud excess.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E3DFD5]">
              <div>
                <span className="font-display text-2xl text-[#111111] block mb-1">100%</span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                  Natural & Certified Fibres
                </span>
              </div>
              <div>
                <span className="font-display text-2xl text-[#111111] block mb-1">180+ Hrs</span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                  Handloom Artisan Craft
                </span>
              </div>
              <div>
                <span className="font-display text-2xl text-[#111111] block mb-1">Small Batch</span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                  Zero Mass Overproduction
                </span>
              </div>
            </div>

            <p className="text-xs text-[#858585] leading-relaxed">
              Digital flagship architecture engineered by Quenoxa Global Technologies—designed to deliver editorial storytelling alongside frictionless omnichannel luxury commerce.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/editorial#story"
                className="bg-[#111111] text-white px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors"
              >
                Explore Our Philosophy
              </Link>
              <Link
                to="/contact"
                className="border border-[#111111] text-[#111111] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Visit Flagship Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
