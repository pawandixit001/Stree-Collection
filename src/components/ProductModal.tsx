import { useEffect, useState } from 'react';
import { ProductItem, WHATSAPP_NUMBER, formatINR } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (product: ProductItem, size: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.defaultSize);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="w-full sm:max-w-2xl bg-light-surface border-2 border-gold rounded-t-lg sm:rounded overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* Image */}
          <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[360px] bg-light-surface-container">
            <ResilientImage
              src={product.image}
              alt={product.alt}
              className="w-full h-full object-cover object-top"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sm:hidden absolute top-3 right-3 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-gold flex items-center justify-center text-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Details */}
          <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                    {product.categoryLabel} · {product.rating.toFixed(1)} ★ ({product.reviewCount} reviews)
                  </p>
                  <h2
                    id="quick-view-title"
                    className="font-headline text-headline-md text-light-primary mt-1"
                  >
                    {product.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="hidden sm:flex min-w-[36px] min-h-[36px] rounded-sm border border-gold items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="flex items-baseline gap-2.5 tabular-nums mt-2.5">
                <span className="font-title text-title-lg font-bold text-light-on-surface">
                  {formatINR(product.price)}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="font-label text-label-md text-light-primary">
                  ({product.discountPercent}% OFF)
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface mt-3 leading-relaxed">
                {product.description}
              </p>

              <dl className="mt-4 space-y-1.5 border-y border-light-outline-variant/60 py-3 text-body-sm">
                <div className="flex gap-2">
                  <dt className="font-semibold text-light-primary shrink-0">Fabric:</dt>
                  <dd className="text-light-on-surface-variant">{product.fabric}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-light-primary shrink-0">Occasion:</dt>
                  <dd className="text-light-on-surface-variant">{product.occasion}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-light-primary shrink-0">Care:</dt>
                  <dd className="text-light-on-surface-variant">{product.care}</dd>
                </div>
              </dl>

              {/* Size selector */}
              <div className="mt-4">
                <span className="font-label text-label-sm text-light-on-surface block mb-2">
                  Select Size / Fit
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-sm font-label text-label-sm border transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-primary text-light-on-primary border-gold'
                            : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-gold'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello Stree Collection, I want to order ${product.name} (${
                    selectedSize || product.defaultSize
                  }) for ${formatINR(product.price)}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp border border-gold rounded-sm px-4 py-2.5 font-label text-label-md hover:opacity-95"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedSize || product.defaultSize);
                  onClose();
                }}
                className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm px-4 py-2 font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span>Add to Order Bag</span>
              </button>
              <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                Cash on Delivery in Kanpur · 7-day easy exchange
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
