import { MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_RAW,
  buildWhatsAppUrl,
} from '../data/products';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCatalogue: () => void;
}

export function Footer({ onNavigateHome, onNavigateCatalogue }: FooterProps) {
  return (
    <footer className="border-t border-[#e9decb] bg-[#fcfbf9] py-12 text-[#5e5850]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="cursor-pointer font-display text-2xl font-semibold tracking-[0.02em] text-[#141210]"
            >
              Scent <span className="text-gold-gradient font-medium">N</span>{' '}
              Zuch
            </button>
            <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#8f6b20]">
              Scent Your Style · Zuch Your Vibe
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm"
          >
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="cursor-pointer transition-colors hover:text-[#141210]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={onNavigateCatalogue}
              className="cursor-pointer transition-colors hover:text-[#141210]"
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('about')}
              className="cursor-pointer transition-colors hover:text-[#141210]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('contact')}
              className="cursor-pointer transition-colors hover:text-[#141210]"
            >
              Contact
            </button>
          </nav>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={`tel:+${CONTACT_PHONE_RAW}`}
              className="inline-flex items-center gap-1.5 text-[#141210] transition-colors hover:text-[#8f6b20] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#9a7225]" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppUrl('Hello Scent N Zuch!')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#8f6b20] transition-colors hover:text-[#141210]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#ece3d1] pt-6 text-xs text-[#787166] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Scent N Zuch. All rights reserved.</p>
          <p>Authentic luxury fragrances · Lagos & Nationwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}
