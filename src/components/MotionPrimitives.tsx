import { ReactNode } from 'react';
import { motion } from 'framer-motion';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface WordRevealProps {
  text: string;
  direction?: 'up' | 'down';
  delay?: number;
  stagger?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  highlightWords?: string[];
  immediate?: boolean;
}

/**
 * Splits a phrase into words masked in overflow-hidden wrappers so each word
 * glides smoothly upward or downward into view.
 */
export function WordReveal({
  text,
  direction = 'up',
  delay = 0,
  stagger = 0.055,
  className = '',
  as = 'h2',
  highlightWords = [],
  immediate = false,
}: WordRevealProps) {
  const words = text.split(' ');
  const yOffset = direction === 'up' ? '108%' : '-108%';
  const lowerHighlights = new Set(highlightWords.map((w) => w.toLowerCase()));

  const content = words.map((word, idx) => {
    const cleanWord = word.replace(/[.,!?;:—–-]/g, '').toLowerCase();
    const isHighlight = lowerHighlights.has(cleanWord);
    const itemDelay = delay + idx * stagger;

    return (
      <span
        key={`${word}-${idx}`}
        className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
      >
        <motion.span
          className={`inline-block will-change-transform ${
            isHighlight ? 'text-gold-gradient italic font-medium' : ''
          }`}
          initial={{ y: yOffset, opacity: 0 }}
          {...(immediate
            ? { animate: { y: '0%', opacity: 1 } }
            : {
                whileInView: { y: '0%', opacity: 1 },
                viewport: { once: true, amount: 0.25 },
              })}
          transition={{
            duration: 0.72,
            delay: itemDelay,
            ease: LUXURY_EASE,
          }}
        >
          {word}
        </motion.span>
      </span>
    );
  });

  if (as === 'h1') return <h1 className={className}>{content}</h1>;
  if (as === 'h3') return <h3 className={className}>{content}</h3>;
  if (as === 'p') return <p className={className}>{content}</p>;
  if (as === 'span') return <span className={className}>{content}</span>;
  return <h2 className={className}>{content}</h2>;
}

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'none';
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  immediate = false,
}: ScrollRevealProps) {
  const initialY = direction === 'up' ? 22 : direction === 'down' ? -22 : 0;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: initialY }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.18 },
          })}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface GoldLineProps {
  className?: string;
  delay?: number;
}

export function GoldLine({ className = '', delay = 0 }: GoldLineProps) {
  return (
    <motion.div
      className={`h-px origin-left bg-gradient-to-r from-[#b88e38] via-[#d7b66a] to-transparent ${className}`}
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
    />
  );
}
