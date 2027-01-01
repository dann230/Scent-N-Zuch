import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Product } from '../data/products';
import { WordReveal, ScrollReveal, GoldLine } from './MotionPrimitives';
import { ProductCard } from './ProductCard';

export type CatalogueCategory =
  | 'All'
  | 'Women'
  | 'Men'
  | 'Unisex'
  | 'Niche'
  | 'Gift Sets';

type PriceRangeKey = 'all' | 'under-100' | '100-250' | '250-500' | 'over-500';
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'brand-asc';

const CATEGORY_OPTIONS: { key: CatalogueCategory; label: string }[] = [
  { key: 'All', label: 'All Fragrances' },
  { key: 'Women', label: 'Women (Female)' },
  { key: 'Men', label: 'Men (Male)' },
  { key: 'Unisex', label: 'Unisex' },
  { key: 'Niche', label: 'Niche Vault' },
  { key: 'Gift Sets', label: 'Gift Sets' },
];

const QUICK_TABS: { key: CatalogueCategory; label: string }[] = [
  { key: 'All', label: 'All' },
  { key: 'Women', label: 'Women' },
  { key: 'Men', label: 'Men' },
  { key: 'Unisex', label: 'Unisex' },
  { key: 'Niche', label: 'Niche' },
  { key: 'Gift Sets', label: 'Gift Sets' },
];

const PRICE_RANGES: { key: PriceRangeKey; label: string }[] = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-100', label: 'Under ₦100,000' },
  { key: '100-250', label: '₦100,000 – ₦250,000' },
  { key: '250-500', label: '₦250,000 – ₦500,000' },
  { key: 'over-500', label: 'Above ₦500,000' },
];

interface CataloguePageProps {
  products: Product[];
  initialCategory?: CatalogueCategory;
  onBackHome: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  recentlyAddedId: string | null;
}

function matchesCategory(product: Product, category: CatalogueCategory): boolean {
  if (category === 'All') return true;
  if (category === 'Niche') return product.isNiche;
  if (category === 'Gift Sets') return product.isGiftSet;
  return product.category === category;
}

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  if (range === 'under-100') return price < 100000;
  if (range === '100-250') return price >= 100000 && price <= 250000;
  if (range === '250-500') return price > 250000 && price <= 500000;
  if (range === 'over-500') return price > 500000;
  return true;
}

export function CataloguePage({
  products,
  initialCategory = 'All',
  onBackHome,
  onSelectProduct,
  onAddToCart,
  recentlyAddedId,
}: CataloguePageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogueCategory>(initialCategory);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Extract sorted unique brands with counts
  const brandList = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => a.brand.localeCompare(b.brand));
  }, [products]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedBrands([]);
    setPriceRange('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    selectedBrands.length +
    (priceRange !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (!matchesCategory(p, selectedCategory)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (!matchesPriceRange(p.price, priceRange)) return false;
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
    if (sortBy === 'brand-asc') {
      sorted.sort(
        (a, b) =>
          a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name)
      );
    }
    return sorted;
  }, [products, selectedCategory, selectedBrands, priceRange, searchQuery, sortBy]);

  const filterPanelContent = (
    <div className="space-y-7">
      {/* Gender / Category */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8f6b20]">
          Category
        </h3>
        <div className="space-y-1">
          {CATEGORY_OPTIONS.map((opt) => {
            const count = products.filter((p) =>
              matchesCategory(p, opt.key)
            ).length;
            const active = selectedCategory === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedCategory(opt.key)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? 'bg-[#faf6ec] font-semibold text-[#141210] ring-1 ring-[#e2cfa4]'
                    : 'text-[#554f47] hover:bg-[#faf8f4] hover:text-[#141210]'
                }`}
              >
                <span>{opt.label}</span>
                <span className="text-xs text-[#8f6b20] tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#efe7d8] pt-6">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8f6b20]">
          Price Range
        </h3>
        <div className="space-y-1">
          {PRICE_RANGES.map((opt) => {
            const active = priceRange === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setPriceRange(opt.key)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? 'bg-[#faf6ec] font-semibold text-[#141210] ring-1 ring-[#e2cfa4]'
                    : 'text-[#554f47] hover:bg-[#faf8f4] hover:text-[#141210]'
                }`}
              >
                <span>{opt.label}</span>
                {active && (
                  <Check className="h-3.5 w-3.5 text-[#8f6b20]" strokeWidth={2.5} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-[#efe7d8] pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8f6b20]">
            Brands ({brandList.length})
          </h3>
          {selectedBrands.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedBrands([])}
              className="cursor-pointer text-[11px] font-medium text-[#8f6b20] underline underline-offset-2 hover:text-[#141210]"
            >
              Clear
            </button>
          )}
        </div>
        <div className="luxury-scroll max-h-72 space-y-1 overflow-y-auto pr-1">
          {brandList.map(({ brand, count }) => {
            const checked = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  checked
                    ? 'bg-[#faf6ec] font-medium text-[#141210]'
                    : 'text-[#554f47] hover:bg-[#faf8f4] hover:text-[#141210]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-[#b88e38] bg-[#b88e38] text-white'
                        : 'border-[#d4c7ae] bg-white'
                    }`}
                  >
                    {checked && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                  <span className="truncate">{brand}</span>
                </span>
                <span className="shrink-0 pl-2 text-xs text-[#8e8579] tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full border border-[#d6c5a3] bg-white px-5 py-2 text-xs font-semibold text-[#141210] transition-colors hover:border-[#b88e38] hover:bg-[#faf8f4]"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <section className="min-h-[80vh] bg-white pt-8 pb-24 sm:pt-10 lg:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb / Back Navigation */}
        <ScrollReveal direction="down" immediate>
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#8f6b20] transition-colors hover:text-[#141210]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </button>
        </ScrollReveal>

        {/* Page Header */}
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <WordReveal
              as="h1"
              immediate
              direction="up"
              stagger={0.06}
              highlightWords={['Catalogue']}
              text="Collections & Catalogue"
              className="font-display text-4xl font-normal leading-[1.08] text-[#141210] sm:text-5xl lg:text-[56px]"
            />
            <ScrollReveal direction="up" immediate delay={0.18}>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#5e5850]">
                Browse all {products.length} authentic perfumes across{' '}
                {brandList.length} luxury designer and niche houses. Filter by
                women, men, unisex, brand, or price.
              </p>
            </ScrollReveal>
          </div>

          <p className="text-sm text-[#6b645a] tabular-nums shrink-0">
            Showing{' '}
            <span className="font-semibold text-[#141210]">
              {filteredProducts.length}
            </span>{' '}
            of {products.length} fragrances
          </p>
        </div>

        <GoldLine className="my-8" />

        {/* Main 2-Column Catalogue Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Desktop Sidebar Filters */}
          <aside
            aria-label="Catalogue Filters"
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="sticky top-24 rounded-2xl border border-[#ece3d1] bg-[#fcfbf9] p-5">
              {filterPanelContent}
            </div>
          </aside>

          {/* Products Area */}
          <div className="min-w-0 lg:col-span-9">
            {/* Quick Gender Tabs + Search + Sort + Mobile Filter Button */}
            <div className="flex flex-col gap-4">
              <div
                role="tablist"
                aria-label="Quick category filter"
                className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#f7f4ee] p-1.5"
              >
                {QUICK_TABS.map((tab) => {
                  const active = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(tab.key)}
                      className={`min-h-[36px] cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#141210] shadow-sm ring-1 ring-[#e2d4b7]'
                          : 'text-[#625b52] hover:text-[#141210]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8f6b20]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by brand, fragrance name, or type..."
                    aria-label="Search full catalogue"
                    className="min-h-[44px] w-full rounded-full border border-[#e3d8c4] bg-white pr-9 pl-10 text-sm text-[#141210] placeholder:text-[#968e82] focus:border-[#b88e38] focus:outline-none"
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

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#dfd3bc] bg-white px-4 text-xs font-semibold text-[#141210] transition-colors hover:border-[#b88e38] lg:hidden whitespace-nowrap"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-[#8f6b20]" />
                    <span>
                      Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                    </span>
                  </button>

                  <div className="relative flex-1 sm:w-52 sm:flex-none">
                    <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8f6b20]" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortKey)}
                      aria-label="Sort catalogue"
                      className="min-h-[44px] w-full cursor-pointer appearance-none rounded-full border border-[#e3d8c4] bg-white pr-8 pl-9 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                    >
                      <option value="featured">Sort: Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="brand-asc">Brand: A to Z</option>
                      <option value="name-asc">Name: A to Z</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Filters Summary Row */}
              {(selectedBrands.length > 0 ||
                priceRange !== 'all' ||
                selectedCategory !== 'All' ||
                searchQuery.trim()) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5e5850]">
                  <span className="font-medium text-[#8f6b20]">Active:</span>
                  {selectedCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('All')}
                      className="inline-flex cursor-pointer items-center gap-1 underline-offset-2 hover:text-[#141210] hover:underline"
                    >
                      <span>{selectedCategory}</span>
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {priceRange !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setPriceRange('all')}
                      className="inline-flex cursor-pointer items-center gap-1 underline-offset-2 hover:text-[#141210] hover:underline"
                    >
                      <span>
                        {PRICE_RANGES.find((r) => r.key === priceRange)?.label}
                      </span>
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {selectedBrands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => toggleBrand(brand)}
                      className="inline-flex cursor-pointer items-center gap-1 underline-offset-2 hover:text-[#141210] hover:underline"
                    >
                      <span>{brand}</span>
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="ml-auto cursor-pointer font-semibold text-[#8f6b20] hover:text-[#141210]"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {/* Results Grid */}
            <AnimatePresence mode="popLayout">
              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 rounded-2xl border border-[#ece4d6] bg-[#faf8f4] px-6 py-16 text-center"
                >
                  <p className="font-display text-3xl text-[#141210]">
                    No fragrances match those filters
                  </p>
                  <p className="mt-2 text-sm text-[#6b645a]">
                    Try clearing one of your brand, category, or price filters
                    to explore more scents.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="btn-gold mt-6 min-h-[44px] cursor-pointer rounded-full px-7 py-2.5 text-xs font-semibold"
                  >
                    Reset All Filters
                  </button>
                </motion.div>
              ) : (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product, index) => (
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
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filters Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter fragrances"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-[#141210]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#efe7d8] px-6 py-4">
                <h2 className="font-display text-2xl text-[#141210]">
                  Filter Catalogue
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe2d2] text-[#141210]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="luxury-scroll flex-1 overflow-y-auto px-6 py-5">
                {filterPanelContent}
              </div>
              <div className="border-t border-[#efe7d8] bg-[#fcfbf9] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-gold min-h-[46px] w-full cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
