import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  Product,
  formatNaira,
  buildWhatsAppUrl,
  FEATURED_BRANDS,
} from '../data/products';
import { WordReveal, ScrollReveal } from './MotionPrimitives';
import { ProductImage } from './ProductImage';

interface HeroProps {
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function Hero({
  featuredProducts,
  onSelectProduct,
  onAddToCart,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const active = featuredProducts[activeIndex] ?? featuredProducts[0];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-x-clip bg-white pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Subtle radial gold warmth in upper corner on pure white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(214,180,102,0.14)_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <ScrollReveal direction="down" immediate delay={0.04}>
              <p className="mb-5 text-xs font-medium tracking-[0.2em] text-[#8f6b20] uppercase">
                Scent Your Style · Zuch Your Vibe
              </p>
            </ScrollReveal>

            <WordReveal
              as="h1"
              immediate
              direction="up"
              delay={0.1}
              stagger={0.07}
              highlightWords={['Confident,', 'Lasting']}
              text="Smell Good, Feel Confident, Leave a Lasting Impression."
              className="text-balance font-display text-[clamp(2.25rem,5.1vw,4.35rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#141210]"
            />

            <ScrollReveal direction="up" immediate delay={0.42}>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#5e5850] sm:text-base">
                Authentic designer and niche perfumes selected to express your
                personality, confidence, and style—ready for same-day Lagos
                dispatch and nationwide delivery.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" immediate delay={0.54}>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#shop"
                  className="btn-gold inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-2 sm:px-7"
                >
                  <span>Shop Best Sellers</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Scent N Zuch, I would love help choosing a signature fragrance.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#d9cbb0] bg-white px-5 py-3 text-sm font-medium text-[#141210] transition-colors hover:border-[#b88e38] hover:bg-[#faf8f4] whitespace-nowrap sm:px-6"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#9a7225]"
                    strokeWidth={1.8}
                  />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Quiet unboxed assurances */}
            <ScrollReveal direction="up" immediate delay={0.66}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#efe9df] pt-6 text-[13px] text-[#6b645a] sm:gap-x-6">
                <span>100% Authentic Sealed Bottles</span>
                <span aria-hidden="true" className="text-[#cfb888]">
                  ·
                </span>
                <span>Lagos & Nationwide Delivery</span>
                <span aria-hidden="true" className="text-[#cfb888]">
                  ·
                </span>
                <span>Pay on Delivery (Lagos)</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Gallery Showcase Column */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-2xl border border-[#ece3d1] bg-[#faf8f4] p-4 sm:p-6 lg:p-7"
            >
              {/* Spotlight top bar */}
              <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#6b645a]">
                <span className="font-medium tracking-[0.14em] uppercase text-[#8f6b20]">
                  Featured Selection
                </span>
                <span className="shrink-0 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(featuredProducts.length).padStart(2, '0')}
                </span>
              </div>

              {/* Active Perfume Stage */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white shadow-[0_12px_40px_-24px_rgba(20,18,16,0.22)] sm:aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.button
                    key={active.id}
                    type="button"
                    onClick={() => onSelectProduct(active)}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88e38]"
                    aria-label={`View details for ${active.name}`}
                  >
                    <ProductImage
                      src={active.images[0]}
                      alt={active.name}
                      brand={active.brand}
                      priority
                      className="h-full w-full"
                      imgClassName="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105 sm:p-6"
                    />
                  </motion.button>
                </AnimatePresence>
              </div>

              {/* Active Item Footer Details */}
              <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#8f6b20]">
                    {active.brand} · {active.size}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(active)}
                    className="mt-1 block w-full cursor-pointer text-left font-display text-xl leading-[1.2] font-medium text-[#141210] transition-colors hover:text-[#8f6b20] line-clamp-2 sm:text-2xl"
                  >
                    {active.name}
                  </button>
                  <p className="mt-1 text-base font-semibold text-[#141210] tabular-nums">
                    {formatNaira(active.price)}
                    {active.compareAtPrice && (
                      <span className="ml-2 text-xs font-normal text-[#8e867a] line-through">
                        {formatNaira(active.compareAtPrice)}
                      </span>
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(active)}
                  className="btn-gold inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full px-5 py-2 text-xs font-semibold tracking-[0.03em] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  Add to Cart
                </button>
              </div>

              {/* Interactive Thumbnail Switcher */}
              <div className="mt-4 grid w-full min-w-0 grid-cols-4 gap-2 border-t border-[#e8dfd0] pt-4 sm:mt-5 sm:gap-2.5">
                {featuredProducts.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Spotlight ${item.name}`}
                      className={`relative aspect-square w-full min-w-0 cursor-pointer overflow-hidden rounded-lg bg-white p-1 transition-all sm:p-1.5 ${
                        isActive
                          ? 'ring-2 ring-[#b88e38] shadow-sm'
                          : 'border border-[#e7dcc6]/70 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Quiet Houses Strip */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="mt-14 border-y border-[#efe8db] py-5">
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-center font-display text-lg text-[#5e5850]">
              {FEATURED_BRANDS.slice(0, 10).map((brand, i) => (
                <span key={brand} className="inline-flex items-center gap-7">
                  <span className="tracking-[0.04em] transition-colors hover:text-[#141210]">
                    {brand}
                  </span>
                  {i < 9 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-1 w-1 rounded-full bg-[#cfb888] sm:inline-block"
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
