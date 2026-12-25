import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { formatINR } from '../../utils/format';
import { ProductArtBadge } from '../illustrations/AnimalArtwork';
import { CLINIC_INFO } from '../../data/clinicData';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    placeOrder,
    navigate,
  } = useClinic();
  const [city, setCity] = useState('Chennai');
  const [name, setName] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const freeShippingThreshold = 1499;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const shipping = cartSubtotal >= freeShippingThreshold || cart.length === 0 ? 0 : 99;
  const progress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder(city, name.trim() || 'Pet Parent');
    setConfirmedId(order.id);
    setCheckingOut(false);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCartOpen(false);
              setConfirmedId(null);
            }}
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative w-full max-w-md bg-canvas text-ink h-full flex flex-col shadow-2xl border-l border-ink/10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-ink/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-dog" />
                <h2 className="font-display text-2xl font-medium">Your Basket</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setConfirmedId(null);
                }}
                className="w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {!confirmedId && cart.length > 0 && (
              <div className="px-6 py-3 bg-surface/70 border-b border-ink/10">
                <div className="flex items-center gap-2 text-xs font-medium mb-1.5">
                  <Truck className="w-3.5 h-3.5 text-cat" />
                  {remaining > 0 ? (
                    <span>Add {formatINR(remaining)} more for free doorstep delivery</span>
                  ) : (
                    <span className="text-cat font-semibold">Unlocked free express delivery across India!</span>
                  )}
                </div>
                <div className="w-full h-1.5 rounded-full bg-ink/10 overflow-hidden">
                  <div
                    className="h-full bg-cat rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedId ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-cat-soft text-cat flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl">Order Confirmed</h3>
                  <p className="text-sm text-ink-muted max-w-xs">
                    Your order <span className="font-mono font-semibold text-ink">{confirmedId}</span> is packed for dispatch to {city}. Track it anytime in your Digital Passport Dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setConfirmedId(null);
                      navigate('/passport');
                    }}
                    className="px-6 py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
                  >
                    View Order in Dashboard
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <ShoppingBag className="w-10 h-10 text-ink/25" />
                  <p className="font-display text-2xl">Your basket is empty</p>
                  <p className="text-sm text-ink-muted max-w-xs">
                    Explore vet-curated food, neem hydro shampoos, ceramic fountains, and avian pellets.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/store');
                    }}
                    className="px-6 py-2.5 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
                  >
                    Browse SS Pet Store
                  </button>
                </div>
              ) : checkingOut ? (
                <form onSubmit={handleCheckout} className="space-y-4">
                  <h3 className="font-display text-xl">Delivery Details</h3>
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Venkatesh"
                      className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm focus:border-dog outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1">
                      Delivery City
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm focus:border-dog outline-none"
                    >
                      {CLINIC_INFO.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface text-xs text-ink-muted space-y-1">
                    <p className="font-semibold text-ink">Demo Checkout Mode</p>
                    <p>No real payment is charged. This saves a live order ticket inside your Passport Dashboard.</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckingOut(false)}
                      className="px-4 py-3 rounded-full border border-ink/20 text-sm font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 rounded-full bg-dog text-white text-sm font-semibold hover:bg-ink transition-colors"
                    >
                      Place Order · {formatINR(cartSubtotal + shipping)}
                    </button>
                  </div>
                </form>
              ) : (
                <ul className="space-y-4">
                  {cart.map(({ product, qty }) => (
                    <li
                      key={product.id}
                      className="flex gap-3 p-3 rounded-2xl bg-paper border border-ink/8"
                    >
                      <div className="w-20 h-20 shrink-0">
                        <ProductArtBadge category={product.category} accentHex={product.accentHex} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-sm leading-snug line-clamp-2">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="text-ink/40 hover:text-emergency p-1"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-ink-muted mt-0.5">{product.weight}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, qty - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono w-4 text-center">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, qty + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-semibold">
                            {formatINR(product.price * qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {!confirmedId && cart.length > 0 && !checkingOut && (
              <div className="p-6 border-t border-ink/10 bg-paper space-y-3">
                <div className="flex justify-between text-sm text-ink-muted">
                  <span>Subtotal</span>
                  <span className="font-mono text-ink">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-ink-muted">
                  <span>Delivery</span>
                  <span className="font-mono text-cat">
                    {shipping === 0 ? 'FREE' : formatINR(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold pt-2 border-t border-ink/10">
                  <span>Total</span>
                  <span className="font-mono">{formatINR(cartSubtotal + shipping)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckingOut(true)}
                  className="w-full py-3.5 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
