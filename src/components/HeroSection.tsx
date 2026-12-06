import { HERO_BANNER_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-4 md:pt-8 pb-10 md:pb-14">
      <div className="p-1 md:p-1.5 border-2 border-gold rounded bg-light-surface-container-low">
        <div className="border border-gold rounded-sm overflow-hidden bg-light-primary grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Image Column (Top on Mobile, Right on Desktop) */}
          <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[460px] lg:col-span-6 lg:order-2 overflow-hidden">
            <ResilientImage
              src={HERO_BANNER_IMAGE}
              alt="Indian woman in royal maroon Banarasi silk saree"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/30 to-transparent lg:bg-gradient-to-r lg:from-light-primary/60 lg:via-transparent lg:to-transparent" />
          </div>

          {/* Content Column */}
          <div className="px-4 sm:px-6 lg:px-12 pb-6 pt-2 lg:py-12 lg:col-span-6 lg:order-1 flex flex-col justify-center gap-4 md:gap-6">
            <div className="inline-flex items-center gap-1.5 self-start border border-gold bg-light-primary-container px-2.5 py-1 rounded-sm">
              <span
                className="material-symbols-outlined text-gold text-body-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span className="font-label text-label-sm text-light-on-primary uppercase tracking-wider whitespace-nowrap">
                Govind Nagar Boutique
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Kanpur Ki Har Stree Ke Liye, Kuch Khaas
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-primary-container text-pretty max-w-xl">
              Premium Sarees, Suits &amp; Kurtis — Direct From Kanpur. Handpicked weaves, bridal zardozi, and doorstep Cash on Delivery across the city.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-4 pt-1">
              <a
                href="#bestsellers"
                className="min-h-[44px] inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm px-4 sm:px-6 py-2.5 font-label text-label-md text-center hover:bg-gold-light transition-colors whitespace-nowrap"
              >
                Shop Collection
              </a>
              <a
                href="#categories"
                className="min-h-[44px] inline-flex items-center justify-center bg-light-primary-container text-light-on-primary border border-gold rounded-sm px-4 sm:px-6 py-2.5 font-label text-label-md text-center hover:bg-light-primary-container/80 transition-colors whitespace-nowrap"
              >
                View New Arrivals
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
