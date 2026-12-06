import { PLAIN_PHONE, TEL_NUMBER, WHATSAPP_NUMBER } from '../data/catalog';

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-light-surface-container-high border-t-2 border-gold px-4 md:px-6 lg:px-8 pt-8 pb-24 md:pb-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-headline text-headline-md text-light-primary">
            Stree Collection
          </h2>
          <p className="font-body text-body-md text-light-on-surface">
            <span className="font-semibold text-light-primary">Address:</span>{' '}
            Stree Collection, Govind Nagar, Kanpur, Uttar Pradesh
          </p>
          <p className="font-body text-body-md text-light-on-surface tabular-nums">
            <span className="font-semibold text-light-primary">Phone:</span>{' '}
            <a href={`tel:${TEL_NUMBER}`} className="hover:underline">
              {PLAIN_PHONE}
            </a>
          </p>
          <p className="font-body text-body-md text-light-on-surface tabular-nums">
            <span className="font-semibold text-light-primary">WhatsApp:</span>{' '}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {PLAIN_PHONE}
            </a>
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant pt-0.5">
            Flagship Boutique: Govind Nagar, Kanpur · Open Daily 11:00 AM – 9:00 PM
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-4">
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`tel:${TEL_NUMBER}`}
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-primary text-light-on-primary border border-gold rounded-sm px-3.5 py-2 font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                call
              </span>
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-whatsapp text-on-whatsapp border border-gold rounded-sm px-3.5 py-2 font-label text-label-md hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Us</span>
            </a>
            <a
              href="https://instagram.com/streecollectionkanpur"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-3.5 py-2 text-light-primary font-label text-label-md hover:bg-gold-light/40 transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                photo_camera
              </span>
              <span>@streecollectionkanpur</span>
            </a>
            <a
              href="https://maps.google.com/?q=Govind+Nagar+Kanpur+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-3.5 py-2 text-light-primary font-label text-label-md hover:bg-gold-light/40 transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                map
              </span>
              <span>Google Map</span>
            </a>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 Stree Collection — Kanpur
          </p>
        </div>
      </div>
    </footer>
  );
}
