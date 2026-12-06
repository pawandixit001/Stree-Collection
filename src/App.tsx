import { useEffect, useRef, useState } from 'react';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BagLineItem, WhatsAppBagDrawer } from './components/WhatsAppBagDrawer';
import { WhyUsSection } from './components/WhyUsSection';
import { CategoryId, ProductItem, WHATSAPP_NUMBER, formatINR } from './data/catalog';

const STORAGE_KEY = 'stree_collection_kanpur_bag_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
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
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1">
        <HeroSection />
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
        <WhyUsSection />
        <TestimonialsSection />
      </main>

      <Footer />

      {/* Floating Green WhatsApp Button (Bottom Right) */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          'Hello Stree Collection, mujhe saree leni hai'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 w-14 h-14 rounded-full bg-[#128C7E] hover:bg-whatsapp text-white border-2 border-gold shadow-lg flex items-center justify-center hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          chat
        </span>
      </a>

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
