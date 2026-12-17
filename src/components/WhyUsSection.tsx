import { RefreshCw, ShieldCheck, Truck } from 'lucide-react';

export function WhyUsSection() {
  const pillars = [
    {
      Icon: ShieldCheck,
      title: 'Kanpur Me Trusted Since 2015',
      description: 'Flagship boutique in Govind Nagar, Kanpur.',
    },
    {
      Icon: Truck,
      title: 'COD Available in Kanpur',
      description: 'Pay comfortably at your doorstep.',
    },
    {
      Icon: RefreshCw,
      title: 'Easy Exchange in 7 Days',
      description: 'Hassle-free size or colour exchange.',
    },
  ];

  return (
    <section className="bg-light-primary text-light-on-primary py-10 md:py-14 px-4 md:px-6 lg:px-8 border-b border-gold">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {pillars.map(({ Icon, title, description }) => (
          <div
            key={title}
            className="border border-gold rounded p-4 md:p-5 bg-light-primary-container/60 flex items-center gap-4"
          >
            <Icon className="w-7 h-7 text-gold shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-headline text-title-md text-light-on-primary">{title}</h3>
              <p className="font-body text-body-sm text-light-on-primary-container mt-0.5">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
