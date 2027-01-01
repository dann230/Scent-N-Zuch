import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import {
  Product,
  formatNaira,
  buildWhatsAppUrl,
} from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141210]/45 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="luxury-scroll relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#e7dcc6] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e7dcc6] bg-white/95 text-[#141210] transition-colors hover:bg-[#f7f4ee]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Gallery */}
              <div className="flex flex-col gap-3 bg-[#fbfaf7] p-6 md:col-span-6 md:p-8">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <ProductImage
                    src={product.images[selectedImage] ?? product.images[0]}
                    alt={product.name}
                    brand={product.brand}
                    priority
                    className="h-full w-full"
                    imgClassName="object-contain p-7"
                  />
                </div>

                {product.images.length > 1 && (
                  <div className="flex items-center gap-2.5">
                    {product.images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setSelectedImage(idx)}
                        className={`h-16 w-16 cursor-pointer overflow-hidden rounded-lg bg-white p-1.5 transition-all ${
                          selectedImage === idx
                            ? 'ring-2 ring-[#b88e38]'
                            : 'border border-[#e7dcc6] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Purchase Module */}
              <div className="flex flex-col justify-center p-6 md:col-span-6 md:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8f6b20]">
                  {product.brand}
                  <span aria-hidden="true" className="mx-1.5 text-[#cfb888]">
                    ·
                  </span>
                  {product.category}
                </p>

                <h2
                  id="product-modal-title"
                  className="mt-2 font-display text-3xl font-medium leading-[1.15] text-[#141210] sm:text-4xl"
                >
                  {product.name}
                </h2>

                <p className="mt-1.5 text-xs text-[#787166]">
                  {product.concentration} · {product.size} · In Stock
                </p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-[#141210] tabular-nums">
                    {formatNaira(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#948b7e] line-through tabular-nums">
                      {formatNaira(product.compareAtPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-5 text-sm leading-[1.75] text-[#534d45]">
                  {product.description}
                </p>

                {/* Quantity & Primary Action */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <div className="inline-flex min-h-[46px] items-center rounded-full border border-[#ded1b9] bg-[#fcfbf9] px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#141210] transition-colors hover:bg-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#141210] transition-colors hover:bg-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`flex-1 min-h-[46px] cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold tracking-[0.02em] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                      justAdded ? 'bg-[#141210] text-white' : 'btn-gold'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <span>
                        Add to Cart · {formatNaira(product.price * quantity)}
                      </span>
                    )}
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Scent N Zuch, I would like to order ${quantity}x ${product.name} (${formatNaira(
                      product.price * quantity
                    )}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#dfd3bc] bg-white px-5 py-2 text-xs font-semibold text-[#141210] transition-colors hover:border-[#b88e38] hover:bg-[#faf8f4]"
                >
                  <MessageCircle className="h-4 w-4 text-[#9a7225]" />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="mt-6 flex flex-col gap-2 border-t border-[#f0e9dc] pt-5 text-xs text-[#6b645a]">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#9a7225]" />
                    100% authentic sealed fragrance
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Truck className="h-4 w-4 text-[#9a7225]" />
                    Free Lagos delivery on orders above ₦250,000
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
