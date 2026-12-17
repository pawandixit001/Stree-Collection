import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CategoriesSection } from './components/CategoriesSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderFormSection } from './components/OrderFormSection';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import { QuickContactBar } from './components/QuickContactBar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BagLineItem, WhatsAppBagDrawer } from './components/WhatsAppBagDrawer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { WhyUsSection } from './components/WhyUsSection';
import { CategoryId, ProductItem, TEL_NUMBER, WHATSAPP_NUMBER, formatINR } from './data/catalog';

const STORAGE_KEY = 'stree_collection_kanpur_bag_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [bagItems, setBagItems] = useState<BagLineItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagLineItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (text: string) => {
    setToast({ text });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleAddToBag = (product: ProductItem, chosenSize?: string) => {
    const size = chosenSize || product.defaultSize;
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    showToast(`Added ${product.name} (${formatINR(product.price)}) to WhatsApp Order.`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1">
        <HeroSection />
        <QuickContactBar />
        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <ProductGrid
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToBag={handleAddToBag}
          onOpenQuickView={setQuickViewProduct}
        />
        <OrderFormSection
          bagItems={bagItems}
          onAddToBag={handleAddToBag}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBag={handleClearBag}
        />
        <WhyUsSection />
        <TestimonialsSection />
      </main>

      <Footer />

      {/* Mobile Sticky Bottom Quick-Contact Bar */}
      <div
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t-2 border-gold px-2.5 py-2 grid grid-cols-3 gap-2 shadow-lg"
      >
        <a
          href={`tel:${TEL_NUMBER}`}
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-light-primary text-light-on-primary border border-gold rounded-sm px-2 py-2 font-label text-label-sm font-semibold"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hello Stree Collection, mujhe saree leni hai'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851] rounded-sm px-2 py-2 font-label text-label-sm font-semibold shadow-xs transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0 text-whatsapp-bright" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setIsContactOpen(true)}
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-gold-light/80 text-light-primary border border-gold rounded-sm px-2 py-2 font-label text-label-sm font-semibold cursor-pointer"
        >
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Address</span>
        </button>
      </div>

      {/* Desktop Floating Professional WhatsApp Concierge Button (Bottom Right) */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-3">
        <button
          type="button"
          onClick={() => setIsContactOpen(true)}
          className="h-12 px-4 rounded-full bg-light-primary text-light-on-primary border border-gold/80 shadow-md inline-flex items-center gap-2 font-label text-label-md hover:bg-light-primary-container hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
          <span className="tabular-nums">Call 93150 16134</span>
        </button>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hello Stree Collection, mujhe saree leni hai'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Stree Collection on WhatsApp"
          className="group h-12 pl-2 pr-4 rounded-full bg-gradient-to-r from-[#0F7B6C] to-[#0B6256] hover:from-[#0B665A] hover:to-[#084F45] text-white border border-[#25D366]/70 shadow-[0_8px_24px_rgba(15,123,108,0.35)] hover:shadow-[0_10px_28px_rgba(15,123,108,0.45)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
        >
          <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <WhatsAppIcon className="w-4.5 h-4.5" />
          </span>
          <span className="flex flex-col leading-tight text-left">
            <span className="font-label text-[10px] uppercase tracking-wider text-white/85">
              Instant Reply
            </span>
            <span className="font-label text-label-md font-semibold text-white whitespace-nowrap">
              WhatsApp Order
            </span>
          </span>
        </a>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 left-4 sm:left-auto sm:max-w-sm z-40 bg-light-primary text-light-on-primary border border-gold rounded px-4 py-3 shadow-lg flex items-center justify-between gap-3"
        >
          <p className="font-body text-body-sm">{toast.text}</p>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setIsBagOpen(true);
            }}
            className="font-label text-label-sm text-gold underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Quick View Modal */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Quick Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* WhatsApp Order Bag Drawer */}
      <WhatsAppBagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
