import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  KANPUR_LOCALITIES,
  PLAIN_PHONE,
  PRODUCTS,
  ProductItem,
  WHATSAPP_NUMBER,
  formatINR,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { BagLineItem } from './WhatsAppBagDrawer';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrderFormSectionProps {
  bagItems: BagLineItem[];
  onAddToBag: (product: ProductItem, size?: string) => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearBag: () => void;
}

const DELIVERY_AREAS = [...KANPUR_LOCALITIES, 'Outside Kanpur (All-India Courier)'];

export function OrderFormSection({
  bagItems,
  onAddToBag,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: OrderFormSectionProps) {
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedSize, setSelectedSize] = useState<string>(PRODUCTS[0].defaultSize);
  const [quickQty, setQuickQty] = useState<number>(1);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [locality, setLocality] = useState(DELIVERY_AREAS[0]);
  const [addressLine, setAddressLine] = useState('');
  const [paymentMode, setPaymentMode] = useState<'COD' | 'UPI'>('COD');
  const [orderNote, setOrderNote] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const handleProductChange = (newId: string) => {
    setSelectedProductId(newId);
    const found = PRODUCTS.find((p) => p.id === newId);
    if (found) {
      setSelectedSize(found.defaultSize);
    }
  };

  const handleAddItemToOrder = () => {
    for (let i = 0; i < quickQty; i += 1) {
      onAddToBag(selectedProduct, selectedSize || selectedProduct.defaultSize);
    }
    setQuickQty(1);
    setFormError('');
  };

  // If the user hasn't explicitly queued multiple items yet, use the currently selected item as a 1-click order preview
  const effectiveItems: BagLineItem[] =
    bagItems.length > 0
      ? bagItems
      : [
          {
            product: selectedProduct,
            size: selectedSize || selectedProduct.defaultSize,
            quantity: quickQty,
          },
        ];

  const subtotal = effectiveItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalMrp = effectiveItems.reduce(
    (sum, item) => sum + item.product.mrp * item.quantity,
    0
  );
  const totalSavings = Math.max(0, totalMrp - subtotal);

  const buildOrderMessage = () => {
    const lines = [
      'Namaste *Stree Collection (Govind Nagar, Kanpur)*!',
      'I want to place this order:',
      '',
      ...effectiveItems.map(
        (item, idx) =>
          `${idx + 1}. *${item.product.name}* (${item.size}) x ${item.quantity} = ${formatINR(
            item.product.price * item.quantity
          )}`
      ),
      '',
      `*Total Payable:* ${formatINR(subtotal)} (Savings: ${formatINR(totalSavings)})`,
      `*Payment Mode:* ${
        paymentMode === 'COD' ? 'Cash on Delivery (COD)' : 'UPI / Online Payment'
      }`,
      '',
      `*Customer Name:* ${customerName.trim()}`,
      `*Mobile / WhatsApp:* ${customerPhone.trim()}`,
      `*Area / City:* ${locality}`,
      addressLine.trim() ? `*Full Address:* ${addressLine.trim()}` : '',
      orderNote.trim() ? `*Note / Alteration:* ${orderNote.trim()}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const isPhoneValid = customerPhone.replace(/\D/g, '').length >= 10;
  const isFormValid = customerName.trim().length >= 2 && isPhoneValid;

  const whatsappOrderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const handleDirectWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim() || customerName.trim().length < 2) {
      e.preventDefault();
      setFormError('Please enter your full name before sending the order on WhatsApp.');
      return;
    }
    if (!isPhoneValid) {
      e.preventDefault();
      setFormError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }
    setFormError('');
  };

  const handleCopySummary = async () => {
    if (!isFormValid) {
      setFormError('Enter your name and 10-digit mobile number first to copy your order.');
      return;
    }
    setFormError('');
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="order-form"
      aria-labelledby="order-form-heading"
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16"
    >
      <div className="bg-light-surface-container-lowest border-2 border-gold rounded overflow-hidden shadow-sm">
        {/* Header Banner */}
        <div className="bg-light-primary text-light-on-primary px-5 sm:px-8 py-5 border-b border-gold flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="font-label text-[11px] uppercase tracking-widest text-gold-light">
              Direct Boutique Order · +91 {PLAIN_PHONE}
            </span>
            <h2
              id="order-form-heading"
              className="font-headline text-headline-md md:text-headline-lg-mobile mt-0.5"
            >
              Order Taking Form — Direct on WhatsApp
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-primary-container max-w-md">
            Choose your outfits, enter your delivery details, and tap Send Order to message Stree Collection directly on WhatsApp.
          </p>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column: Product Picker & Selected Items */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-light-surface-container-low border border-gold/70 rounded-sm p-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-title-lg text-light-primary">
                  1. Select Product(s)
                </h3>
                <span className="font-label text-label-sm text-light-secondary">
                  {bagItems.length > 0
                    ? `${bagItems.reduce((s, i) => s + i.quantity, 0)} in order list`
                    : 'Pick item below'}
                </span>
              </div>

              {/* Quick Preview of Selected Product */}
              <div className="flex gap-3.5 items-center bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-2.5">
                <div className="w-16 h-20 shrink-0 rounded-sm overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={selectedProduct.image}
                    alt={selectedProduct.alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary truncate">
                    {selectedProduct.categoryLabel}
                  </p>
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {selectedProduct.name}
                  </p>
                  <div className="flex items-baseline gap-2 tabular-nums mt-0.5">
                    <span className="font-title text-title-sm font-bold text-light-primary">
                      {formatINR(selectedProduct.price)}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                      {formatINR(selectedProduct.mrp)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Dropdown */}
              <div>
                <label
                  htmlFor="order-product-select"
                  className="font-label text-label-sm text-light-on-surface block mb-1"
                >
                  Choose Item from Catalogue
                </label>
                <select
                  id="order-product-select"
                  value={selectedProductId}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {formatINR(p.price)} ({p.categoryLabel.split('·')[0].trim()})
                    </option>
                  ))}
                </select>
              </div>

              {/* Size & Quantity Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="order-size-select"
                    className="font-label text-label-sm text-light-on-surface block mb-1"
                  >
                    Size / Fit
                  </label>
                  <select
                    id="order-size-select"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
                  >
                    {selectedProduct.sizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <span className="font-label text-label-sm text-light-on-surface block mb-1">
                    Qty
                  </span>
                  <div className="min-h-[42px] flex items-center justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-1">
                    <button
                      type="button"
                      onClick={() => setQuickQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease selected quantity"
                      className="w-8 h-9 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer font-bold"
                    >
                      −
                    </button>
                    <span className="font-mono text-body-md tabular-nums px-1">{quickQty}</span>
                    <button
                      type="button"
                      onClick={() => setQuickQty((q) => q + 1)}
                      aria-label="Increase selected quantity"
                      className="w-8 h-9 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={handleAddItemToOrder}
                    className="w-full min-h-[42px] px-3 py-2 bg-light-primary hover:bg-light-primary-container text-light-on-primary border border-gold rounded-sm font-label text-label-sm font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Add Item</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Active Order Summary List */}
            <div className="bg-light-surface-container-low border border-gold/70 rounded-sm p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-headline text-title-md text-light-primary inline-flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>
                    {bagItems.length > 0 ? 'Your Order Items' : 'Current Item Summary'}
                  </span>
                </h4>
                {bagItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearBag}
                    className="font-label text-label-sm text-error hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {effectiveItems.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-title text-title-sm text-light-on-surface truncate">
                        {item.product.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {item.size}
                      </p>
                    </div>

                    {bagItems.length > 0 ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-7 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                          >
                            −
                          </button>
                          <span className="px-2 font-mono text-body-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-7 flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-title text-title-sm tabular-nums min-w-[64px] text-right">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-light-on-surface-variant hover:text-error p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-right shrink-0 tabular-nums">
                        <span className="font-title text-title-sm font-bold text-light-primary">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                        <span className="block font-body text-[11px] text-light-on-surface-variant">
                          Qty {item.quantity}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-gold/40 space-y-1 text-body-sm tabular-nums">
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>Boutique Savings</span>
                  <span className="text-success font-semibold">−{formatINR(totalSavings)}</span>
                </div>
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>Kanpur Delivery</span>
                  <span className="text-success font-semibold">FREE</span>
                </div>
                <div className="flex justify-between font-title text-title-md text-light-primary pt-1">
                  <span>Total Payable</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer Details & Direct WhatsApp Submit */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-headline text-title-lg text-light-primary">
              2. Your Delivery Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="order-customer-name"
                  className="font-label text-label-sm text-light-on-surface block mb-1"
                >
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  id="order-customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g. Priya Gupta"
                  className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="order-customer-phone"
                  className="font-label text-label-sm text-light-on-surface block mb-1"
                >
                  WhatsApp / Mobile Number <span className="text-error">*</span>
                </label>
                <input
                  id="order-customer-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md tabular-nums focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="order-locality"
                  className="font-label text-label-sm text-light-on-surface block mb-1"
                >
                  Kanpur Area / City
                </label>
                <select
                  id="order-locality"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
                >
                  {DELIVERY_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="font-label text-label-sm text-light-on-surface block mb-1">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMode('COD')}
                    className={`min-h-[42px] px-2.5 py-2 rounded-sm font-label text-label-sm border cursor-pointer transition-colors ${
                      paymentMode === 'COD'
                        ? 'bg-light-primary text-light-on-primary border-gold'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-gold'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode('UPI')}
                    className={`min-h-[42px] px-2.5 py-2 rounded-sm font-label text-label-sm border cursor-pointer transition-colors ${
                      paymentMode === 'UPI'
                        ? 'bg-light-primary text-light-on-primary border-gold'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-gold'
                    }`}
                  >
                    UPI on WhatsApp
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="order-address"
                className="font-label text-label-sm text-light-on-surface block mb-1"
              >
                House No. / Street / Landmark
              </label>
              <input
                id="order-address"
                type="text"
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                placeholder="e.g. Near Natraj Chauraha, Govind Nagar, Kanpur"
                className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <div>
              <label
                htmlFor="order-note"
                className="font-label text-label-sm text-light-on-surface block mb-1"
              >
                Alteration / Delivery Note (Optional)
              </label>
              <input
                id="order-note"
                type="text"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="e.g. Blouse chest size 38 fitting, evening delivery..."
                className="w-full min-h-[42px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {formError && (
              <p
                className="font-body text-body-sm text-error bg-light-surface-variant/60 border border-error/40 rounded-sm px-3 py-2"
                role="alert"
              >
                {formError}
              </p>
            )}

            {/* Direct WhatsApp Submit + Copy Order Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDirectWhatsAppClick}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851] rounded-sm px-5 py-3 font-label text-label-lg font-semibold shadow-sm hover:shadow-md transition-all text-center"
              >
                <WhatsAppIcon className="w-5 h-5 text-whatsapp-bright shrink-0" />
                <span>Send Order on WhatsApp ({formatINR(subtotal)})</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-[48px] px-4 py-3 bg-light-surface-container-low hover:bg-gold-light/40 text-light-primary border border-gold rounded-sm font-label text-label-md inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    <span className="text-success">Copied Order</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Order</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
              <span>
                Dispatched directly from Stree Collection, Govind Nagar, Kanpur · Free COD in Kanpur
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
