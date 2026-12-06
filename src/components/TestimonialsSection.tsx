import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
      <div className="flex flex-col items-center text-center gap-1 mb-6 md:mb-8">
        <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
          Patrons Speak
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
          Loved Across Kanpur
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="bg-light-surface-container-lowest border border-gold rounded p-4 md:p-6 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="font-title text-title-md text-light-primary">
                  {item.name}
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.neighbourhood}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <p className="font-label text-label-sm text-light-secondary border-t border-light-outline-variant/50 pt-2.5">
              Verified Purchase · {item.purchasedItem}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
