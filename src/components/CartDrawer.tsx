import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  FREE_LAGOS_DELIVERY_THRESHOLD,
  Product,
  buildWhatsAppUrl,
  formatNaira,
} from '../data/products';
import { ProductImage } from './ProductImage';

export interface CartItem {
  product: Product;
  quantity: number;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';
type PaymentMethod = 'whatsapp' | 'transfer' | 'cod';

const NIGERIAN_STATES = [
  'Lagos',
  'Abuja (FCT)',
  'Rivers',
  'Oyo',
  'Ogun',
  'Enugu',
  'Kano',
  'Delta',
  'Kaduna',
  'Edo',
  'Anambra',
  'Akwa Ibom',
  'Cross River',
  'Kwara',
  'Ondo',
  'Osun',
  'Other State',
];

interface ConfirmedOrder {
  orderRef: string;
  customerName: string;
  phone: string;
  state: string;
  address: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

function getPaymentLabel(method: PaymentMethod): string {
  if (method === 'whatsapp') return 'Confirm & Pay via WhatsApp';
  if (method === 'transfer') return 'Bank Transfer';
  return 'Pay on Delivery (Lagos)';
}

function buildOrderMessage(order: ConfirmedOrder): string {
  const lines = order.items.map(
    (item) =>
      `• ${item.quantity}x ${item.product.name} — ${formatNaira(
        item.product.price * item.quantity
      )}`
  );
  return [
    `Hello Scent N Zuch! I'd like to confirm my order.`,
    ``,
    `Order Ref: ${order.orderRef}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Delivery: ${order.address}, ${order.state}`,
    `Payment: ${getPaymentLabel(order.paymentMethod)}`,
    order.notes ? `Note: ${order.notes}` : null,
    ``,
    `Items:`,
    ...lines,
    ``,
    `Subtotal: ${formatNaira(order.subtotal)}`,
    `Delivery Fee: ${
      order.deliveryFee === 0 ? 'FREE' : formatNaira(order.deliveryFee)
    }`,
    `Total: ${formatNaira(order.total)}`,
  ]
    .filter((l) => l !== null)
    .join('\n');
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Lagos');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('whatsapp');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        if (step === 'confirmed') {
          setStep('cart');
          setConfirmedOrder(null);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, step]);

  // If user switches away from Lagos and had COD selected, fall back to WhatsApp
  useEffect(() => {
    if (state !== 'Lagos' && paymentMethod === 'cod') {
      setPaymentMethod('whatsapp');
    }
  }, [state, paymentMethod]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0) return 0;
    if (state === 'Lagos') {
      return subtotal >= FREE_LAGOS_DELIVERY_THRESHOLD ? 0 : 4500;
    }
    return 7500;
  }, [items.length, state, subtotal]);

  const total = subtotal + deliveryFee;
  const remainingForFreeLagos = Math.max(
    0,
    FREE_LAGOS_DELIVERY_THRESHOLD - subtotal
  );
  const freeDeliveryProgress = Math.min(
    100,
    (subtotal / FREE_LAGOS_DELIVERY_THRESHOLD) * 100
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please fill in your full name, phone number, and delivery address.');
      return;
    }
    if (items.length === 0) {
      setFormError('Your cart is empty.');
      return;
    }
    setFormError('');

    const orderRef = `SNZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ConfirmedOrder = {
      orderRef,
      customerName: customerName.trim(),
      phone: phone.trim(),
      state,
      address: address.trim(),
      paymentMethod,
      notes: notes.trim(),
      items: [...items],
      subtotal,
      deliveryFee,
      total,
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('scent_n_zuch_orders_v1') || '[]'
      );
      localStorage.setItem(
        'scent_n_zuch_orders_v1',
        JSON.stringify([
          { ...newOrder, createdAt: new Date().toISOString(), email: email.trim() },
          ...(Array.isArray(existing) ? existing.slice(0, 9) : []),
        ])
      );
    } catch {
      // Ignore storage quota errors
    }

    setConfirmedOrder(newOrder);
    onClearCart();
    setStep('confirmed');
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(confirmedOrder));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart and Checkout"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141210]/45 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#efe7d8] px-6 py-4">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Back to shopping cart"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#141210] transition-colors hover:bg-[#f7f4ee]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-display text-2xl font-medium text-[#141210]">
                  {step === 'cart' && 'Your Bag'}
                  {step === 'checkout' && 'Checkout'}
                  {step === 'confirmed' && 'Order Received'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe2d2] text-[#141210] transition-colors hover:bg-[#f7f4ee]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Delivery Progress (Cart view) */}
            {step === 'cart' && items.length > 0 && (
              <div className="border-b border-[#f0e9dc] bg-[#fcfbf8] px-6 py-3.5">
                <p className="text-xs text-[#5e5850]">
                  {remainingForFreeLagos === 0 ? (
                    <span className="font-medium text-[#8f6b20]">
                      You&apos;ve unlocked free delivery within Lagos.
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="font-semibold text-[#141210] tabular-nums">
                        {formatNaira(remainingForFreeLagos)}
                      </span>{' '}
                      more for free Lagos delivery
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ebe3d5]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#b88e38] to-[#d7b66a]"
                    initial={false}
                    animate={{ width: `${freeDeliveryProgress}%` }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            {/* Drawer Body */}
            <div className="luxury-scroll flex-1 overflow-y-auto px-6 py-5">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#faf7f0] text-[#9a7225]">
                        <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-display text-2xl text-[#141210]">
                        Your bag is empty
                      </h3>
                      <p className="mt-2 max-w-[260px] text-sm text-[#6b645a]">
                        Explore our curated designer and niche perfumes to find
                        your signature scent.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="btn-gold mt-6 min-h-[44px] cursor-pointer rounded-full px-7 py-2.5 text-xs font-semibold tracking-[0.03em]"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#f1ebe0]">
                      {items.map(({ product, quantity }) => (
                        <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#eee6d8] bg-[#fbfaf7]">
                            <ProductImage
                              src={product.images[0]}
                              alt={product.name}
                              brand={product.brand}
                              className="h-full w-full"
                              imgClassName="object-contain p-2"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8f6b20]">
                                  {product.brand}
                                </p>
                                <h3 className="truncate font-display text-lg font-medium text-[#141210]">
                                  {product.name}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(product.id)}
                                aria-label={`Remove ${product.name}`}
                                className="cursor-pointer p-1 text-[#9a9185] transition-colors hover:text-[#141210]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="inline-flex items-center rounded-full border border-[#e3d8c4] bg-[#fcfbf9]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, -1)}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#141210] hover:bg-white"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-6 text-center text-xs font-semibold tabular-nums">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, 1)}
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#141210] hover:bg-white"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-[#141210] tabular-nums">
                                {formatNaira(product.price * quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form
                  id="snz-checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-4"
                >
                  <p className="text-xs leading-relaxed text-[#6b645a]">
                    Complete your delivery details below. After confirming, you
                    can send your order summary directly to our WhatsApp for
                    instant dispatch confirmation.
                  </p>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#e4b8a8] bg-[#fdf5f2] px-4 py-2.5 text-xs font-medium text-[#7d2f18]"
                    >
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1.5 block text-xs font-medium text-[#141210]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Amaka Okafor"
                      className="min-h-[44px] w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="mb-1.5 block text-xs font-medium text-[#141210]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234..."
                        className="min-h-[44px] w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-state"
                        className="mb-1.5 block text-xs font-medium text-[#141210]"
                      >
                        Delivery State *
                      </label>
                      <select
                        id="checkout-state"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                      >
                        {NIGERIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1.5 block text-xs font-medium text-[#141210]"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[44px] w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="mb-1.5 block text-xs font-medium text-[#141210]"
                    >
                      Street Address & Landmark *
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House number, street name, area"
                      className="w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 py-2.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-medium text-[#141210]">
                      Preferred Payment Method
                    </span>
                    <div className="space-y-2">
                      {(
                        [
                          {
                            id: 'whatsapp' as const,
                            label: 'Confirm & Pay via WhatsApp',
                            hint: 'Fastest option — we share payment details on chat',
                          },
                          {
                            id: 'transfer' as const,
                            label: 'Direct Bank Transfer',
                            hint: 'Order reserved immediately pending transfer',
                          },
                          {
                            id: 'cod' as const,
                            label: 'Pay on Delivery (Lagos Only)',
                            hint:
                              state === 'Lagos'
                                ? 'Pay by transfer or POS when rider arrives'
                                : 'Available exclusively for Lagos deliveries',
                          },
                        ] as const
                      ).map((opt) => {
                        const disabled = opt.id === 'cod' && state !== 'Lagos';
                        const active = paymentMethod === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => setPaymentMethod(opt.id)}
                            className={`flex w-full cursor-pointer items-start justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                              disabled
                                ? 'cursor-not-allowed border-[#f0eae0] bg-[#faf9f6] opacity-50'
                                : active
                                ? 'border-[#b88e38] bg-[#faf7f0]'
                                : 'border-[#e5dac6] bg-white hover:border-[#cfb888]'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#141210]">
                                {opt.label}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#6b645a]">
                                {opt.hint}
                              </p>
                            </div>
                            <span
                              className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${
                                active
                                  ? 'border-[5px] border-[#b88e38] bg-white'
                                  : 'border-[#cdbfa5]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-notes"
                      className="mb-1.5 block text-xs font-medium text-[#141210]"
                    >
                      Gift Note or Delivery Instructions (optional)
                    </label>
                    <input
                      id="checkout-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Wrap as a birthday gift"
                      className="min-h-[42px] w-full rounded-xl border border-[#dfd3bc] bg-white px-3.5 text-sm text-[#141210] focus:border-[#b88e38] focus:outline-none"
                    />
                  </div>
                </form>
              )}

              {step === 'confirmed' && confirmedOrder && (
                <div className="flex flex-col items-center py-4 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#faf6eb] text-[#9a7225] ring-1 ring-[#e2cfa4]">
                    <Check className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8f6b20]">
                    Order Confirmed · {confirmedOrder.orderRef}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl text-[#141210]">
                    Thank you, {confirmedOrder.customerName.split(' ')[0]}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6b645a]">
                    Tap below to send your itemized order directly to Scent N
                    Zuch on WhatsApp so we can finalize dispatch.
                  </p>

                  <div className="mt-6 w-full rounded-2xl border border-[#ece3d1] bg-[#fcfbf9] p-4 text-left text-xs">
                    <div className="flex justify-between pb-2 text-[#6b645a]">
                      <span>Delivery To</span>
                      <span className="max-w-[190px] truncate font-medium text-[#141210]">
                        {confirmedOrder.address}, {confirmedOrder.state}
                      </span>
                    </div>
                    <div className="flex justify-between pb-2 text-[#6b645a]">
                      <span>Payment</span>
                      <span className="font-medium text-[#141210]">
                        {getPaymentLabel(confirmedOrder.paymentMethod)}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1.5 border-t border-[#ece3d1] pt-3">
                      {confirmedOrder.items.map(({ product, quantity }) => (
                        <div
                          key={product.id}
                          className="flex justify-between gap-2 text-[#4e4942]"
                        >
                          <span className="truncate">
                            {quantity}× {product.name}
                          </span>
                          <span className="shrink-0 font-medium tabular-nums">
                            {formatNaira(product.price * quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex justify-between border-t border-[#e5dac6] pt-3 text-sm font-semibold text-[#141210]">
                      <span>Total</span>
                      <span className="tabular-nums">
                        {formatNaira(confirmedOrder.total)}
                      </span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(buildOrderMessage(confirmedOrder))}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    <span>Send Order on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="mt-3 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#dfd3bc] bg-white px-5 py-2 text-xs font-medium text-[#141210] hover:bg-[#faf8f4]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8f6b20]" />
                        <span>Order Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8f6b20]" />
                        <span>Copy Order Summary</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Footer Totals & Primary CTA */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="border-t border-[#efe7d8] bg-[#fcfbf9] px-6 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5e5850]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatNaira(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5e5850]">
                    <span>Delivery ({state})</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatNaira(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#e9dfd0] pt-2 text-base font-semibold text-[#141210]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatNaira(total)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="btn-gold mt-4 min-h-[48px] w-full cursor-pointer rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em]"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="snz-checkout-form"
                    className="btn-gold mt-4 min-h-[48px] w-full cursor-pointer rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em]"
                  >
                    Place Order · {formatNaira(total)}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
