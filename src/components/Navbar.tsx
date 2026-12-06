import { useState } from 'react';
import { CategoryId, PLAIN_PHONE, TEL_NUMBER, WHATSAPP_NUMBER } from '../data/catalog';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onSelectCategory: (cat: CategoryId) => void;
}

export function Navbar({ bagCount, onOpenBag, onSelectCategory }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavCategory = (cat: CategoryId) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById('bestsellers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-light-primary text-light-on-primary border-b border-gold py-1.5 px-3 text-center">
        <p className="font-label text-[11px] sm:text-label-sm tracking-wide">
          Free Delivery in Kanpur | Call / WhatsApp:{' '}
          <a href={`tel:${TEL_NUMBER}`} className="underline underline-offset-2 font-semibold tabular-nums">
            {PLAIN_PHONE}
          </a>
        </p>
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-gold">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 md:gap-8">
          {/* Left: Mobile Menu Button + Brand */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[40px] min-h-[40px] rounded-sm border border-gold flex items-center justify-center text-light-primary hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <a
              href="#home"
              className="flex flex-col whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span className="font-headline text-[17px] sm:text-title-lg md:text-headline-md text-light-primary leading-none">
                Stree Collection
              </span>
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-light-secondary uppercase tracking-wider mt-0.5">
                Kanpur
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
            <a
              href="#home"
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold"
            >
              Home
            </a>
            <button
              type="button"
              onClick={() => handleNavCategory('sarees')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold cursor-pointer"
            >
              Sarees
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('suits')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold cursor-pointer"
            >
              Suits
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('kurtis')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold cursor-pointer"
            >
              Kurtis
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('lehengas')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold cursor-pointer"
            >
              Lehengas
            </button>
            <a
              href="#contact"
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold"
            >
              Contact
            </a>
          </nav>

          {/* Right: Call Now + Order Bag + Shop on WhatsApp */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`tel:${TEL_NUMBER}`}
              className="min-h-[40px] inline-flex items-center gap-1 sm:gap-1.5 bg-light-primary text-light-on-primary border border-gold rounded-sm px-2 sm:px-3 py-2 font-label text-[11px] sm:text-label-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px]" aria-hidden="true">
                call
              </span>
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open WhatsApp order bag (${bagCount} items)`}
              className="relative min-h-[40px] min-w-[40px] px-2 sm:px-2.5 py-2 inline-flex items-center justify-center gap-1 bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm font-label text-label-sm hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="hidden lg:inline">Order Bag</span>
              <span className="tabular-nums font-bold text-light-primary text-[11px] sm:text-label-sm">
                ({bagCount})
              </span>
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shop on WhatsApp"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-whatsapp text-on-whatsapp border border-gold rounded-sm px-2 sm:px-3 py-2 font-label text-[11px] sm:text-label-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chat
              </span>
              <span className="hidden sm:inline">Shop on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Collapsible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-gold bg-light-surface-container-low px-4 py-3 flex flex-col gap-1"
          >
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-primary py-2.5 border-b border-light-outline-variant/40"
            >
              Home
            </a>
            <button
              type="button"
              onClick={() => handleNavCategory('sarees')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40"
            >
              Sarees
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('suits')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40"
            >
              Suits &amp; Salwar
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('kurtis')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40"
            >
              Kurtis
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('lehengas')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40"
            >
              Lehengas
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-on-surface py-2.5"
            >
              Contact
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
