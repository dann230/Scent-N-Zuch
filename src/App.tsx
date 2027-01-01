import { useEffect, useMemo, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { PRODUCTS, Product, buildWhatsAppUrl } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import {
  CatalogueCategory,
  CataloguePage,
} from './components/CataloguePage';
import { AboutAndContact } from './components/AboutAndContact';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';

const CART_STORAGE_KEY = 'scent_n_zuch_cart_v1';

const VALID_CATEGORIES = new Set<CatalogueCategory>([
  'All',
  'Women',
  'Men',
  'Unisex',
  'Niche',
  'Gift Sets',
]);

function parseHashRoute(): {
  page: 'home' | 'catalogue';
  category: CatalogueCategory;
} {
  const hash = window.location.hash;
  if (hash.startsWith('#/catalogue')) {
    const queryPart = hash.split('?')[1] ?? '';
    const params = new URLSearchParams(queryPart);
    const cat = params.get('category') as CatalogueCategory | null;
    return {
      page: 'catalogue',
      category: cat && VALID_CATEGORIES.has(cat) ? cat : 'All',
    };
  }
  return { page: 'home', category: 'All' };
}

function loadInitialCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product || !entry.quantity || entry.quantity < 1) return null;
        return { product, quantity: Math.min(entry.quantity, 20) };
      })
      .filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<'home' | 'catalogue'>(
    initialRoute.page
  );
  const [catalogueCategory, setCatalogueCategory] =
    useState<CatalogueCategory>(initialRoute.category);

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync browser Back / Forward with hash routes
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setCatalogueCategory(next.category);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const navigateToCatalogue = (category: CatalogueCategory = 'All') => {
    setCatalogueCategory(category);
    setCurrentPage('catalogue');
    const targetHash =
      category === 'All'
        ? '#/catalogue'
        : `#/catalogue?category=${encodeURIComponent(category)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    const wasOnCatalogue = currentPage === 'catalogue';
    setCurrentPage('home');
    if (window.location.hash.startsWith('#/catalogue')) {
      window.history.pushState(null, '', window.location.pathname);
    }

    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (wasOnCatalogue) {
      setTimeout(scrollTarget, 120);
    } else {
      scrollTarget();
    }
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Pick 4 iconic hero spotlight items across designer & niche
  const featuredProducts = useMemo(() => {
    const preferredBrands = ['Givenchy', 'Tom Ford', 'Valentino', 'Creed'];
    const picked: Product[] = [];
    for (const b of preferredBrands) {
      const match = PRODUCTS.find((p) => p.brand === b && !picked.includes(p));
      if (match) picked.push(match);
    }
    return picked.length >= 4 ? picked : PRODUCTS.slice(0, 4);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#141210]">
        <Header
          cartCount={cartCount}
          currentPage={currentPage}
          onNavigateHome={navigateToHome}
          onNavigateCatalogue={() => navigateToCatalogue('All')}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main>
          <AnimatePresence mode="wait">
            {currentPage === 'catalogue' ? (
              <motion.div
                key="catalogue-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <CataloguePage
                  products={PRODUCTS}
                  initialCategory={catalogueCategory}
                  onBackHome={() => navigateToHome('top')}
                  onSelectProduct={setSelectedProduct}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  recentlyAddedId={recentlyAddedId}
                />
              </motion.div>
            ) : (
              <motion.div
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <Hero
                  featuredProducts={featuredProducts}
                  onSelectProduct={setSelectedProduct}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                />

                <CatalogSection
                  products={PRODUCTS}
                  onSelectProduct={setSelectedProduct}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onOpenCatalogue={navigateToCatalogue}
                  recentlyAddedId={recentlyAddedId}
                />

                <AboutAndContact />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigateHome={navigateToHome}
          onNavigateCatalogue={() => navigateToCatalogue('All')}
        />

        {/* Quick View Product Modal */}
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />

        {/* Slide-Over Shopping Bag & Checkout */}
        <CartDrawer
          isOpen={isCartOpen}
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* Subtle Add-to-Cart Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#dfd1b5] bg-[#141210] py-2.5 pr-3 pl-4 text-xs font-medium text-white shadow-xl"
            >
              <Check className="h-4 w-4 shrink-0 text-[#d7b66a]" />
              <span className="max-w-[220px] truncate">{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setIsCartOpen(true);
                }}
                className="cursor-pointer rounded-full bg-[#d2ae5c] px-3 py-1 text-[11px] font-semibold text-[#141210] transition-colors hover:bg-[#e1c074] whitespace-nowrap"
              >
                View Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Discreet Floating WhatsApp Concierge Button (Desktop & Tablet) */}
        <a
          href={buildWhatsAppUrl(
            'Hello Scent N Zuch, I would like to inquire about a perfume.'
          )}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Scent N Zuch on WhatsApp"
          className="btn-gold fixed right-5 bottom-5 z-30 hidden h-12 w-12 items-center justify-center rounded-full shadow-lg sm:inline-flex"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={2} />
        </a>
      </div>
    </MotionConfig>
  );
}
