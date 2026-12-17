import { useMemo, useState } from 'react';
import { Camera, Plus, Search, Sparkles, Star, Youtube } from 'lucide-react';
import {
  CategoryId,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ProductItem,
  PRODUCTS,
  WHATSAPP_NUMBER,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
  formatINR,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface ProductGridProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onAddToBag: (product: ProductItem, size?: string) => void;
  onOpenQuickView: (product: ProductItem) => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'blouses', label: 'Readymade Blouses' },
  { id: 'sarees', label: 'Sarees' },
  { id: 'kurtis', label: 'Kurtis' },
  { id: 'suits', label: 'Suits' },
  { id: 'lehengas', label: 'Lehengas' },
];

const COLLECTION_SECTIONS: {
  id: Exclude<CategoryId, 'all'>;
  kicker: string;
  title: string;
}[] = [
  {
    id: 'blouses',
    kicker: 'Signature Store Specialty · Starting ₹649',
    title: 'Designer Readymade Blouses',
  },
  { id: 'sarees', kicker: '8 Curated Drapes', title: 'Sarees Collection' },
  { id: 'kurtis', kicker: '8 Everyday & Festive Styles', title: 'Kurtis Collection' },
  { id: 'suits', kicker: '8 Three-Piece Ensembles', title: 'Suits Collection' },
  { id: 'lehengas', kicker: '4 Bridal & Festive Sets', title: 'Lehengas Collection' },
];

export function ProductGrid({
  activeCategory,
  onSelectCategory,
  onAddToBag,
  onOpenQuickView,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const sortProducts = (list: ProductItem[]) => {
    const copy = [...list];
    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      copy.sort((a, b) => b.rating - a.rating);
    }
    return copy;
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.fabric.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.occasion.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
    return sortProducts(list);
  }, [activeCategory, searchQuery, sortBy]);

  const showSectionedView = activeCategory === 'all' && !searchQuery.trim() && sortBy === 'featured';

  const renderProductCard = (product: ProductItem) => (
    <article
      key={product.id}
      className="group w-full h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-gold rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
    >
      <div>
        <button
          type="button"
          onClick={() => onOpenQuickView(product)}
          className="relative block w-full aspect-[3/4] bg-light-surface-container overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
          aria-label={`View details for ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-1.5 left-1.5 bg-light-surface-container-lowest/95 border border-light-outline-variant rounded-sm px-1.5 py-0.5 inline-flex items-center gap-0.5">
            <span className="font-label text-label-sm text-light-on-surface tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <Star className="w-3 h-3 text-gold fill-gold" aria-hidden="true" />
          </div>
        </button>

        <div className="p-2.5 sm:p-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onOpenQuickView(product)}
            className="text-left font-title text-title-sm sm:text-title-md text-light-on-surface hover:text-light-primary transition-colors cursor-pointer line-clamp-2"
          >
            {product.name}
          </button>
          <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
            {product.categoryLabel}
          </p>
          <div className="flex items-baseline flex-wrap gap-1.5 tabular-nums pt-0.5">
            <span className="font-title text-title-sm sm:text-title-md text-light-on-surface">
              {formatINR(product.price)}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant line-through">
              {formatINR(product.mrp)}
            </span>
            <span className="font-label text-label-sm text-light-primary">
              ({product.discountPercent}% OFF)
            </span>
          </div>
        </div>
      </div>

      <footer className="px-2 sm:px-3 pb-2.5 sm:pb-3 pt-1 flex flex-col gap-1.5">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            `Hello Stree Collection, I want to order ${product.name} (${formatINR(product.price)}).`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851]/70 rounded-sm px-2 sm:px-3 py-1.5 font-label text-[11px] sm:text-label-sm font-semibold text-center shadow-xs hover:shadow-sm active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-bright"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-whatsapp-bright shrink-0" />
          <span className="whitespace-nowrap truncate">Order on WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => onAddToBag(product)}
          className="w-full min-h-[34px] inline-flex items-center justify-center gap-1 bg-light-surface-container-low hover:bg-gold-light/40 text-light-primary border border-gold/70 rounded-sm px-2 py-1 font-label text-[11px] sm:text-label-sm font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap truncate">Add to Order Form</span>
        </button>
      </footer>
    </article>
  );

  return (
    <section
      id="bestsellers"
      className="w-full bg-light-surface-container-low border-y border-gold py-10 md:py-16 px-4 md:px-6 lg:px-8"
    >
      <div className="w-full mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
              Most Loved in Kanpur
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Boutique Catalogue
            </h2>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Bandhani, Sharara, Cotton..."
                aria-label="Search boutique collection"
                className="w-full sm:w-64 min-h-[40px] pl-9 pr-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="min-h-[40px] px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant focus:border-gold rounded-sm font-label text-label-md text-light-on-surface focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelectCategory(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-sm font-label text-label-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-gold'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-gold'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-gold rounded p-8 text-center flex flex-col items-center gap-3">
            <Sparkles className="w-9 h-9 text-gold" aria-hidden="true" />
            <h3 className="font-headline text-title-lg text-light-primary">
              No matching garments found
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try clearing your search or switching back to All to explore our complete Kanpur boutique collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="min-h-[44px] px-5 py-2 bg-light-primary text-light-on-primary border border-gold rounded-sm font-label text-label-md cursor-pointer"
            >
              Show All Pieces
            </button>
          </div>
        ) : showSectionedView ? (
          <div className="space-y-12 md:space-y-16">
            {COLLECTION_SECTIONS.map((section) => {
              const sectionItems = PRODUCTS.filter((p) => p.category === section.id);
              if (sectionItems.length === 0) return null;
              return (
                <div key={section.id} id={`collection-${section.id}`}>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/60 pb-3 mb-5">
                    <div>
                      <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
                        {section.kicker}
                      </span>
                      <h3 className="font-headline text-headline-md md:text-headline-lg-mobile text-light-primary mt-0.5">
                        {section.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {section.id === 'blouses' && (
                        <>
                          <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-2.5 py-1.5 font-label text-label-sm text-light-primary hover:bg-gold-light/40 transition-colors whitespace-nowrap"
                          >
                            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{INSTAGRAM_HANDLE}</span>
                          </a>
                          <a
                            href={YOUTUBE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-2.5 py-1.5 font-label text-label-sm text-light-primary hover:bg-gold-light/40 transition-colors whitespace-nowrap"
                          >
                            <Youtube className="w-3.5 h-3.5 text-error" aria-hidden="true" />
                            <span>{YOUTUBE_HANDLE}</span>
                          </a>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectCategory(section.id)}
                        className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View Only{' '}
                        {section.id === 'blouses'
                          ? 'Blouses'
                          : section.title.replace(' Collection', '')}
                      </button>
                    </div>
                  </div>
                  <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 items-stretch">
                    {sectionItems.map(renderProductCard)}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            {activeCategory !== 'all' && (
              <div className="flex items-baseline justify-between gap-4 border-b border-gold/60 pb-3 mb-5">
                <h3 className="font-headline text-headline-md md:text-headline-lg-mobile text-light-primary">
                  {COLLECTION_SECTIONS.find((s) => s.id === activeCategory)?.title ?? 'Filtered Collection'}
                </h3>
                <span className="font-label text-label-sm text-light-secondary tabular-nums whitespace-nowrap">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </span>
              </div>
            )}
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 items-stretch">
              {filteredProducts.map(renderProductCard)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
