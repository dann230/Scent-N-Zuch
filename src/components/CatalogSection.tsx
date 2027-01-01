import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpDown, Search, X } from 'lucide-react';
import { Product } from '../data/products';
import { WordReveal, ScrollReveal, GoldLine } from './MotionPrimitives';
import { ProductImage } from './ProductImage';
import { ProductCard } from './ProductCard';
import { CatalogueCategory } from './CataloguePage';

export type FilterKey =
  | 'All'
  | 'Women'
  | 'Men'
  | 'Unisex'
  | 'Niche'
  | 'Gift Sets'
  | 'Under ₦150k';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const FILTER_TABS: FilterKey[] = [
  'All',
  'Women',
  'Men',
  'Unisex',
  'Niche',
  'Gift Sets',
  'Under ₦150k',
];

interface CatalogSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenCatalogue: (category?: CatalogueCategory) => void;
  recentlyAddedId: string | null;
}

const COLLECTION_HIGHLIGHTS: {
  key: CatalogueCategory;
  title: string;
  subtitle: string;
  matcher: (p: Product) => boolean;
}[] = [
  {
    key: 'Women',
    title: 'For Her',
    subtitle: 'Radiant florals, vanilla & signature elegance',
    matcher: (p) => p.category === 'Women',
  },
  {
    key: 'Men',
    title: 'For Him',
    subtitle: 'Commanding woods, warm spices & amber',
    matcher: (p) => p.category === 'Men',
  },
  {
    key: 'Niche',
    title: 'Niche Vault',
    subtitle: 'Rare maisons including Creed, Amouage & Tom Ford',
    matcher: (p) => p.isNiche,
  },
  {
    key: 'Gift Sets',
    title: 'Gift Sets',
    subtitle: 'Curated presentation boxes for memorable moments',
    matcher: (p) => p.isGiftSet,
  },
];

export function CatalogSection({
  products,
  onSelectProduct,
  onAddToCart,
  onOpenCatalogue,
  recentlyAddedId,
}: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (activeFilter === 'Women' && p.category !== 'Women') return false;
      if (activeFilter === 'Men' && p.category !== 'Men') return false;
      if (activeFilter === 'Unisex' && p.category !== 'Unisex') return false;
      if (activeFilter === 'Niche' && !p.isNiche) return false;
      if (activeFilter === 'Gift Sets' && !p.isGiftSet) return false;
      if (activeFilter === 'Under ₦150k' && p.price > 150000) return false;

      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.concentration.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, activeFilter, searchQuery, sortBy]);

  const previewProducts = filteredProducts.slice(0, 9);

  const mappedCatalogueCategory: CatalogueCategory =
    activeFilter === 'Under ₦150k' ? 'All' : activeFilter;

  return (
    <>
      {/* Curated Collections Quick-Browse */}
      <section id="collections" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8f6b20]">
                Curated Edits
              </p>
              <WordReveal
                as="h2"
                direction="down"
                text="Shop by Collection"
                className="mt-1.5 font-display text-3xl font-normal text-[#141210] sm:text-4xl"
              />
            </div>
            <p className="max-w-sm text-sm text-[#6b645a]">
              Select a fragrance wardrobe below to explore the full catalogue
              filtered to every presence and occasion.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_HIGHLIGHTS.map((col, idx) => {
              const sample = products.find(col.matcher);
              const count = products.filter(col.matcher).length;

              return (
                <ScrollReveal key={col.key} direction="up" delay={idx * 0.06}>
                  <button
                    type="button"
                    onClick={() => onOpenCatalogue(col.key)}
                    className="group flex h-full w-full min-w-0 cursor-pointer flex-col rounded-2xl border border-[#ece4d6] bg-[#fcfbfa] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b88e38] hover:bg-white"
                  >
                    <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                      {sample && (
                        <ProductImage
                          src={sample.images[0]}
                          alt={col.title}
                          brand={sample.brand}
                          className="h-full w-full"
                          imgClassName="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium text-[#141210] transition-colors group-hover:text-[#8f6b20]">
                        {col.title}
                      </h3>
                      <span className="text-xs text-[#8f6b20] tabular-nums">
                        {count}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#6b645a]">
                      {col.subtitle}
                    </p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Best Sellers Preview */}
      <section
        id="shop"
        className="scroll-mt-20 bg-white pt-6 pb-20 sm:pb-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <GoldLine className="mb-12" />

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8f6b20]">
                The Catalogue
              </p>
              <WordReveal
                as="h2"
                direction="up"
                highlightWords={['Best', 'Sellers']}
                text="Signature Best Sellers"
                className="mt-1.5 font-display text-4xl font-normal text-[#141210] sm:text-5xl"
              />
            </div>

            <p className="text-sm text-[#6b645a] tabular-nums">
              Showing {previewProducts.length} of {filteredProducts.length}{' '}
              authentic fragrances
            </p>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter fragrances by category"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#f7f4ee] p-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`min-h-[36px] cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium tracking-[0.02em] transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#141210] shadow-sm ring-1 ring-[#e2d4b7]'
                        : 'text-[#625b52] hover:text-[#141210]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8f6b20]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brand or scent..."
                  aria-label="Search perfumes by name or brand"
                  className="min-h-[42px] w-full rounded-full border border-[#e3d8c4] bg-white pr-9 pl-10 text-sm text-[#141210] placeholder:text-[#968e82] focus:border-[#b88e38] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#787166] hover:text-[#141210]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="relative sm:w-48">
                <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8f6b20]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort fragrances"
                  className="min-h-[42px] w-full cursor-pointer appearance-none rounded-full border border-[#e3d8c4] bg-white pr-8 pl-9 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <AnimatePresence mode="popLayout">
            {previewProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-12 rounded-2xl border border-[#ece4d6] bg-[#faf8f4] px-6 py-16 text-center"
              >
                <p className="font-display text-2xl text-[#141210]">
                  No fragrances matched your search
                </p>
                <p className="mt-2 text-sm text-[#6b645a]">
                  Try clearing your search or exploring the full catalogue.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('All');
                    setSearchQuery('');
                  }}
                  className="btn-gold mt-6 min-h-[42px] cursor-pointer rounded-full px-6 py-2 text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {previewProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    isRecentlyAdded={recentlyAddedId === product.id}
                    onSelect={() => onSelectProduct(product)}
                    onAdd={() => onAddToCart(product)}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Navigate to Dedicated Catalogue Page */}
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onOpenCatalogue(mappedCatalogueCategory)}
              className="btn-gold inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-3 text-sm font-semibold tracking-[0.02em]"
            >
              <span>
                {activeFilter === 'All'
                  ? `View All ${products.length} Fragrances`
                  : `Explore ${activeFilter} in Catalogue`}
              </span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
