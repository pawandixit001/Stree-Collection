import { CATEGORIES, CategoryId } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface CategoriesSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

export function CategoriesSection({ activeCategory, onSelectCategory }: CategoriesSectionProps) {
  const handleCategoryClick = (categoryId: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('bestsellers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-10 md:pb-16">
      <div className="flex flex-col items-center text-center gap-1 mb-6 md:mb-8">
        <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
          Curated Boutique Edits
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
          Explore Collections
        </h2>
        <div className="w-16 h-0.5 bg-gold mt-1.5" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryClick(category.id)}
              className={`group text-left bg-light-surface-container-lowest border rounded overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected ? 'border-light-primary ring-2 ring-gold' : 'border-gold'
              }`}
            >
              <div className="aspect-[3/4] w-full bg-light-surface-container overflow-hidden">
                <ResilientImage
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-3 md:p-4 text-center border-t border-gold w-full">
                <h3 className="font-headline text-title-md md:text-title-lg text-light-primary">
                  {category.name}
                </h3>
                <p className="font-label text-label-sm text-light-secondary tabular-nums mt-0.5">
                  {category.startingPrice}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
