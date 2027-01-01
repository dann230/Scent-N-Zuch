import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProductImageProps {
  src: string;
  secondarySrc?: string;
  alt: string;
  brand: string;
  className?: string;
  imgClassName?: string;
  isHovered?: boolean;
  priority?: boolean;
}

/**
 * Resilient product bottle image with optional hover crossfade to a secondary
 * angle and a refined typographic fallback if a CDN request ever fails.
 */
export function ProductImage({
  src,
  secondarySrc,
  alt,
  brand,
  className = '',
  imgClassName = 'object-contain p-5',
  isHovered = false,
  priority = false,
}: ProductImageProps) {
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);

  if (primaryFailed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#faf8f4] to-[#f1ece3] px-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#dfd2b8] bg-white/80 text-[#a67d28]">
          <Sparkles className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8f6b20]">
          {brand}
        </span>
        <span className="mt-1 line-clamp-2 font-display text-lg text-[#141210]">
          {alt}
        </span>
      </div>
    );
  }

  const showSecondary = Boolean(secondarySrc && !secondaryFailed && isHovered);

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setPrimaryFailed(true)}
        className={`h-full w-full transition-all duration-500 ease-out will-change-transform ${imgClassName} ${
          showSecondary ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      />
      {secondarySrc && !secondaryFailed && (
        <img
          src={secondarySrc}
          alt={`${alt} alternate view`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setSecondaryFailed(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full transition-all duration-500 ease-out will-change-transform ${imgClassName} ${
            showSecondary ? 'scale-105 opacity-100' : 'scale-98 opacity-0'
          }`}
        />
      )}
    </div>
  );
}
