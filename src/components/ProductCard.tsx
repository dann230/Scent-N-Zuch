import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { Product, formatNaira } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelect: () => void;
  onAdd: () => void;
  isRecentlyAdded: boolean;
  index: number;
}

export function ProductCard({
  product,
  onSelect,
  onAdd,
  isRecentlyAdded,
  index,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const savings =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 3) * 0.05, 0.15),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#ece5d8] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d5bf90] hover:shadow-[0_18px_40px_-24px_rgba(20,18,16,0.2)]"
    >
      {/* Image Stage */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect ${product.name}`}
        className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-t-2xl bg-[#fbfaf7] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b88e38]"
      >
        <ProductImage
          src={product.images[0]}
          secondarySrc={product.images[1]}
          alt={product.name}
          brand={product.brand}
          isHovered={hovered}
          className="h-full w-full bg-[#fbfaf7]"
          imgClassName="object-contain p-5 sm:p-6"
        />

        {savings ? (
          <span className="pointer-events-none absolute top-3.5 left-3.5 text-[11px] font-medium tracking-[0.06em] text-[#8f6b20]">
            Save {formatNaira(savings)}
          </span>
        ) : product.isGiftSet ? (
          <span className="pointer-events-none absolute top-3.5 left-3.5 text-[11px] font-medium tracking-[0.06em] text-[#8f6b20]">
            Gift Set
          </span>
        ) : null}
      </button>

      {/* Card Body */}
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8f6b20]">
          {product.brand}
          <span aria-hidden="true" className="mx-1.5 text-[#cfb888]">
            ·
          </span>
          <span className="text-[#787166]">{product.size}</span>
        </p>

        <button
          type="button"
          onClick={onSelect}
          className="mt-1.5 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88e38] rounded-sm"
        >
          <h3 className="line-clamp-2 font-display text-[21px] leading-[1.22] font-medium text-[#141210] transition-colors group-hover:text-[#8f6b20]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-xs text-[#787166]">
          {product.category}
          <span aria-hidden="true" className="mx-1.5 text-[#d4c4a2]">
            ·
          </span>
          {product.concentration}
        </p>

        {/* Price + Action Baseline */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#f2ece1] pt-4">
          <div className="min-w-0">
            <p className="text-[17px] font-semibold tracking-[-0.01em] text-[#141210] tabular-nums">
              {formatNaira(product.price)}
            </p>
            {product.compareAtPrice && (
              <p className="text-xs text-[#948b7e] line-through tabular-nums">
                {formatNaira(product.compareAtPrice)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onAdd}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.02em] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141210] focus-visible:ring-offset-1 ${
              isRecentlyAdded ? 'bg-[#141210] text-white' : 'btn-gold'
            }`}
          >
            {isRecentlyAdded ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
