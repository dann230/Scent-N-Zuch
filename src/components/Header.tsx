import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  currentPage: 'home' | 'catalogue';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCatalogue: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  currentPage,
  onNavigateHome,
  onNavigateCatalogue,
  onOpenCart,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: {
    label: string;
    isActive?: boolean;
    onClick: () => void;
  }[] = [
    {
      label: 'Home',
      isActive: currentPage === 'home',
      onClick: () => onNavigateHome('top'),
    },
    {
      label: 'Catalogue',
      isActive: currentPage === 'catalogue',
      onClick: onNavigateCatalogue,
    },
    {
      label: 'About',
      onClick: () => onNavigateHome('about'),
    },
    {
      label: 'Contact',
      onClick: () => onNavigateHome('contact'),
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#e7dcc6]/90 bg-white/95 backdrop-blur-md shadow-[0_6px_28px_-18px_rgba(20,18,16,0.22)]'
          : 'border-b border-[#f0eae0] bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigateHome('top')}
          className="cursor-pointer font-display text-xl font-semibold tracking-[0.02em] text-[#141210] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88e38] rounded-sm sm:text-2xl"
        >
          Scent <span className="text-gold-gradient font-medium">N</span> Zuch
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`group relative cursor-pointer py-1 text-[13px] font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 ${
                item.isActive
                  ? 'text-[#141210]'
                  : 'text-[#4e4942] hover:text-[#141210]'
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#b88e38] transition-transform duration-200 ease-out ${
                  item.isActive
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="btn-gold inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-2 sm:px-5"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>Cart</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#141210] px-1.5 text-[11px] font-semibold text-white tabular-nums"
            >
              {cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e7dcc6] text-[#141210] transition-colors hover:bg-[#f8f6f2] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#efe7d8] bg-white md:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col px-6 py-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    item.onClick();
                  }}
                  className={`cursor-pointer border-b border-[#f3eee5] py-3.5 text-left text-sm font-medium tracking-[0.05em] last:border-b-0 ${
                    item.isActive
                      ? 'text-[#8f6b20]'
                      : 'text-[#141210] hover:text-[#8f6b20]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
