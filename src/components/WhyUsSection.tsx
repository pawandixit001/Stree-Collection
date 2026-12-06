export function WhyUsSection() {
  const pillars = [
    {
      icon: 'verified',
      title: 'Kanpur Me Trusted Since 2015',
      description: 'Flagship boutique in Govind Nagar, Kanpur.',
    },
    {
      icon: 'local_shipping',
      title: 'COD Available in Kanpur',
      description: 'Pay comfortably at your doorstep.',
    },
    {
      icon: 'autorenew',
      title: 'Easy Exchange in 7 Days',
      description: 'Hassle-free size or colour exchange.',
    },
  ];

  return (
    <section className="bg-light-primary text-light-on-primary py-10 md:py-14 px-4 md:px-6 lg:px-8 border-b border-gold">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="border border-gold rounded p-4 md:p-5 bg-light-primary-container/60 flex items-center gap-4"
          >
            <span
              className="material-symbols-outlined text-gold text-headline-md shrink-0"
              aria-hidden="true"
            >
              {pillar.icon}
            </span>
            <div>
              <h3 className="font-headline text-title-md text-light-on-primary">
                {pillar.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-primary-container mt-0.5">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
