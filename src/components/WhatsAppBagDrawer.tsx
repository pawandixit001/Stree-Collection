import { useEffect, useState } from 'react';
import {
  KANPUR_LOCALITIES,
  ProductItem,
  WHATSAPP_NUMBER,
  formatINR,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export interface BagLineItem {
  product: ProductItem;
  size: string;
  quantity: number;
}

interface WhatsAppBagDrawerProps {
  isOpen: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearBag: () => void;
}

export function WhatsAppBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: WhatsAppBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [locality, setLocality] = useState(KANPUR_LOCALITIES[0]);
  const [addressLine, setAddressLine] = useState('');
  const [paymentMode, setPaymentMode] = useState<'COD' | 'UPI'>('COD');
  const [orderSubmittedId, setOrderSubmittedId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalMrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;

  const buildWhatsAppMessage = () => {
    const lines = [
      'Namaste Stree Collection Kanpur!',
      'I would like to place an order:',
      '',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} (${item.size}) × ${item.quantity} = ${formatINR(
            item.product.price * item.quantity
          )}`
      ),
      '',
      `Total Payable: ${formatINR(subtotal)}`,
      `Payment Preference: ${paymentMode === 'COD' ? 'Cash on Delivery (Kanpur)' : 'UPI / Online'}`,
      `Customer Name: ${customerName.trim() || 'Guest'}`,
      `Phone: ${customerPhone.trim() || 'Not provided'}`,
      `Kanpur Area: ${locality}`,
      addressLine.trim() ? `Address: ${addressLine.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and mobile number for Kanpur COD verification.');
      return;
    }
    setFormError('');
    const refId = `SC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSubmittedId(refId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <div
        className="w-full max-w-md bg-light-surface border-l-2 border-gold h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-4 py-3.5 bg-light-primary text-light-on-primary border-b border-gold flex items-center justify-between">
          <div>
            <h2 id="bag-drawer-title" className="font-headline text-title-lg">
              WhatsApp Order Bag
            </h2>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Direct order from Govind Nagar, Kanpur
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="min-w-[40px] min-h-[40px] rounded-sm border border-gold flex items-center justify-center text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {orderSubmittedId ? (
            <div className="bg-light-surface-container-lowest border border-gold rounded p-5 text-center space-y-3">
              <span
                className="material-symbols-outlined text-4xl text-success"
                aria-hidden="true"
              >
                check_circle
              </span>
              <h3 className="font-headline text-title-lg text-light-primary">
                Order {orderSubmittedId} Prepared
              </h3>
              <p className="font-body text-body-md text-light-on-surface">
                Your order summary is ready. Tap below to send it on WhatsApp and our Kanpur boutique team will confirm delivery timing for{' '}
                <span className="font-semibold">{locality}</span> shortly.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    buildWhatsAppMessage()
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp rounded-sm px-4 py-2 font-label text-label-md"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Send Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOrderSubmittedId(null);
                    onClearBag();
                    onClose();
                  }}
                  className="min-h-[40px] px-4 py-2 border border-gold rounded-sm font-label text-label-md text-light-primary bg-light-surface-container-lowest cursor-pointer"
                >
                  Done &amp; Clear Bag
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-gold rounded p-8 text-center space-y-3 my-8">
              <span
                className="material-symbols-outlined text-4xl text-gold"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <h3 className="font-headline text-title-lg text-light-primary">
                Your Order Bag is Empty
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Explore our Banarasi sarees, Chanderi suits, and Lucknowi kurtis and tap &ldquo;Add to WhatsApp Order&rdquo;.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2 bg-light-primary text-light-on-primary border border-gold rounded-sm font-label text-label-md cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <>
              {/* Line Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-2.5 flex gap-3"
                  >
                    <div className="w-16 h-20 shrink-0 bg-light-surface-container rounded-sm overflow-hidden">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-title text-title-sm text-light-on-surface truncate">
                            {item.product.name}
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                            {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-light-on-surface-variant hover:text-error p-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                          >
                            −
                          </button>
                          <span className="px-2.5 font-mono text-body-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-title text-title-sm text-light-on-surface tabular-nums">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery & COD Details Form */}
              <div className="bg-light-surface-container-low border border-gold rounded-sm p-3.5 space-y-3">
                <h3 className="font-headline text-title-md text-light-primary">
                  Kanpur Delivery &amp; COD Details
                </h3>

                <div className="grid grid-cols-1 gap-2.5">
                  <div>
                    <label
                      htmlFor="cod-name"
                      className="font-label text-label-sm text-light-on-surface block mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="cod-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Priya Gupta"
                      className="w-full min-h-[40px] px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cod-phone"
                      className="font-label text-label-sm text-light-on-surface block mb-1"
                    >
                      WhatsApp / Mobile Number
                    </label>
                    <input
                      id="cod-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 98390 XXXXX"
                      className="w-full min-h-[40px] px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md tabular-nums focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cod-locality"
                      className="font-label text-label-sm text-light-on-surface block mb-1"
                    >
                      Kanpur Locality
                    </label>
                    <select
                      id="cod-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md focus:border-gold focus:outline-none"
                    >
                      {KANPUR_LOCALITIES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cod-address"
                      className="font-label text-label-sm text-light-on-surface block mb-1"
                    >
                      House / Landmark (Optional)
                    </label>
                    <input
                      id="cod-address"
                      type="text"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="Near Govind Nagar Market..."
                      className="w-full min-h-[40px] px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="font-label text-label-sm text-light-on-surface block mb-1">
                      Payment Method
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMode('COD')}
                        className={`min-h-[38px] px-3 py-1.5 rounded-sm font-label text-label-sm border cursor-pointer ${
                          paymentMode === 'COD'
                            ? 'bg-light-primary text-light-on-primary border-gold'
                            : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('UPI')}
                        className={`min-h-[38px] px-3 py-1.5 rounded-sm font-label text-label-sm border cursor-pointer ${
                          paymentMode === 'UPI'
                            ? 'bg-light-primary text-light-on-primary border-gold'
                            : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                        }`}
                      >
                        UPI on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>

                {formError && (
                  <p className="font-body text-body-sm text-error" role="alert">
                    {formError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !orderSubmittedId && (
          <div className="p-4 bg-light-surface-container-lowest border-t border-gold space-y-3">
            <div className="space-y-1 text-body-sm tabular-nums">
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Boutique Savings</span>
                <span className="text-success font-semibold">−{formatINR(totalSavings)}</span>
              </div>
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Kanpur Delivery</span>
                <span className="text-success font-semibold">FREE</span>
              </div>
              <div className="flex justify-between font-title text-title-md text-light-primary pt-1 border-t border-light-outline-variant/50">
                <span>Total Payable</span>
                <span>{formatINR(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp border border-gold rounded-sm px-4 py-2.5 font-label text-label-md hover:opacity-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>Send Order on WhatsApp ({formatINR(subtotal)})</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
