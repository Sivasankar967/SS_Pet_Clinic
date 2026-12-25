import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Search, ShoppingBag, Star, X } from 'lucide-react';
import { STORE_PRODUCTS } from '../data/clinicData';
import { StoreProduct } from '../types';
import { useClinic } from '../context/ClinicContext';
import { formatINR } from '../utils/format';
import { ProductArtBadge } from '../components/illustrations/AnimalArtwork';

const CATEGORIES = ['All', 'Dogs', 'Cats', 'Birds', 'Pharmacy', 'Grooming', 'Treats'] as const;

export const StorePage: React.FC = () => {
  const { addToCart, setCartOpen } = useClinic();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<StoreProduct | null>(null);

  const filtered = useMemo(() => {
    return STORE_PRODUCTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-bird">
              SS Pet Apothecary & Boutique
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink leading-[1.04]">
              Vet-curated nutrition, spa & <span className="italic text-dog">daily joy.</span>
            </h1>
          </div>
          <p className="text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full bg-cat-soft text-cat self-start lg:self-auto">
            Free Express Delivery above ₹1,499
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  category === c
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-paper text-ink border-ink/12 hover:border-ink/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search food, shampoo, perches…"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-paper border border-ink/15 text-sm outline-none focus:border-dog"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center space-y-2 bg-paper rounded-3xl border border-ink/10">
            <p className="font-display text-2xl">No products matched “{query}”</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="text-sm font-semibold text-dog underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((prod) => (
              <article
                key={prod.id}
                className="group p-5 rounded-[2rem] bg-paper border border-ink/10 hover:border-ink/30 transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(prod)}
                    className="block w-full h-48 relative mb-4 text-left"
                  >
                    <ProductArtBadge category={prod.category} accentHex={prod.accentHex} />
                    {prod.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-ink text-canvas text-[10px] font-mono uppercase tracking-wider">
                        {prod.badge}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-paper/90 text-[11px] font-semibold inline-flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      {prod.rating}
                    </span>
                  </button>

                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    {prod.category} · {prod.weight}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(prod)}
                    className="font-display text-2xl font-normal text-ink text-left mt-1 hover:text-dog transition-colors"
                  >
                    {prod.name}
                  </button>
                  <p className="text-xs text-ink-muted leading-relaxed mt-2 line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-ink/8">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl font-semibold text-ink">
                      {formatINR(prod.price)}
                    </span>
                    {prod.mrp && (
                      <span className="font-mono text-xs text-ink-muted line-through">
                        {formatINR(prod.mrp)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(prod, 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {activeProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProduct(null)}
              className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative max-w-2xl w-full bg-canvas rounded-[2rem] border border-ink/15 p-6 sm:p-8 shadow-2xl grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-paper border border-ink/10 flex items-center justify-center"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="h-56 sm:h-full">
                <ProductArtBadge
                  category={activeProduct.category}
                  accentHex={activeProduct.accentHex}
                />
              </div>
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                  {activeProduct.category} · {activeProduct.weight}
                </p>
                <h2 className="font-display text-3xl text-ink leading-tight">
                  {activeProduct.name}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {activeProduct.description}
                </p>
                <ul className="space-y-2">
                  {activeProduct.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs font-medium text-ink">
                      <Check className="w-4 h-4 text-cat" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="font-mono text-2xl font-semibold">
                    {formatINR(activeProduct.price)}
                  </span>
                  {activeProduct.mrp && (
                    <span className="font-mono text-sm text-ink-muted line-through">
                      {formatINR(activeProduct.mrp)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(activeProduct, 1);
                    setActiveProduct(null);
                    setCartOpen(true);
                  }}
                  className="w-full py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
                >
                  Add to Basket & Open Cart
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
