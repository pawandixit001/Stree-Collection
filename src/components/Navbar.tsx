import { useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { CategoryId, PLAIN_PHONE, TEL_NUMBER, WHATSAPP_NUMBER } from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onSelectCategory: (cat: CategoryId) => void;
}

export function Navbar({
  bagCount,
  onOpenBag,
  onOpenContact,
  onSelectCategory,
}: NavbarProps) {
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
        <p className="font-label text-[11px] sm:text-label-sm tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>Free Delivery in Kanpur · Govind Nagar</span>
          <span aria-hidden="true" className="opacity-60">|</span>
          <span>
            Call / WhatsApp:{' '}
            <a
              href={`tel:${TEL_NUMBER}`}
              className="underline underline-offset-2 font-semibold tabular-nums hover:text-gold-light"
            >
              {PLAIN_PHONE}
            </a>
          </span>
        </p>
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-gold">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 md:gap-6">
          {/* Left: Mobile Menu Button + Brand */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[40px] min-h-[40px] rounded-sm border border-gold flex items-center justify-center text-light-primary hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <a
              href="#home"
              className="flex flex-col whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span className="font-headline text-[17px] sm:text-title-lg md:text-headline-md text-light-primary leading-none">
                Stree Collection
              </span>
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-light-secondary uppercase tracking-wider mt-0.5">
                Govind Nagar · Kanpur
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-4 lg:gap-6">
            <a
              href="#home"
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold"
            >
              Home
            </a>
            <button
              type="button"
              onClick={() => handleNavCategory('blouses')}
              className="font-label text-label-lg text-light-secondary font-semibold hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold cursor-pointer"
            >
              Blouses
            </button>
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
              href="#order-form"
              className="font-label text-label-lg text-light-secondary font-semibold hover:text-light-primary transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold"
            >
              Order Form
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="font-label text-label-lg text-light-primary font-semibold hover:text-light-primary-container transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-gold cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right: Contact / Call Now + Order Bag + Shop on WhatsApp */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="md:hidden min-h-[40px] inline-flex items-center gap-1 bg-gold-light/70 text-light-primary border border-gold rounded-sm px-2 py-2 font-label text-[11px] font-semibold hover:bg-gold-light transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact</span>
            </button>

            <a
              href={`tel:${TEL_NUMBER}`}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 bg-light-primary text-light-on-primary border border-gold rounded-sm px-3 py-2 font-label text-label-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">{PLAIN_PHONE}</span>
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open WhatsApp order bag (${bagCount} items)`}
              className="relative min-h-[40px] min-w-[40px] px-2 sm:px-2.5 py-2 inline-flex items-center justify-center gap-1 bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm font-label text-label-sm hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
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
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851]/80 rounded-sm px-2.5 sm:px-3 py-2 font-label text-[11px] sm:text-label-sm font-semibold shadow-xs transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-bright"
            >
              <WhatsAppIcon className="w-4 h-4 text-whatsapp-bright shrink-0" />
              <span className="hidden sm:inline">WhatsApp</span>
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
              onClick={() => handleNavCategory('blouses')}
              className="text-left font-label text-label-lg text-light-secondary font-semibold py-2.5 border-b border-light-outline-variant/40 cursor-pointer"
            >
              Readymade Blouses (@Streecollection721)
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('sarees')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40 cursor-pointer"
            >
              Sarees
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('suits')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40 cursor-pointer"
            >
              Suits &amp; Salwar
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('kurtis')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40 cursor-pointer"
            >
              Kurtis
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('lehengas')}
              className="text-left font-label text-label-lg text-light-on-surface py-2.5 border-b border-light-outline-variant/40 cursor-pointer"
            >
              Lehengas
            </button>
            <a
              href="#order-form"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-secondary font-semibold py-2.5 border-b border-light-outline-variant/40"
            >
              Direct WhatsApp Order Form
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="text-left font-label text-label-lg text-light-primary font-semibold py-2.5"
            >
              Contact &amp; Store Address ({PLAIN_PHONE})
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
