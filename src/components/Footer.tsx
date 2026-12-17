import { useState } from 'react';
import { Camera, Check, Copy, MapPin, Phone, Youtube } from 'lucide-react';
import {
  DISPLAY_PHONE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PLAIN_PHONE,
  TEL_NUMBER,
  WHATSAPP_NUMBER,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
} from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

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
          <p className="font-body text-body-md text-light-on-surface tabular-nums flex flex-wrap items-center gap-2">
            <span>
              <span className="font-semibold text-light-primary">Phone:</span>{' '}
              <a href={`tel:${TEL_NUMBER}`} className="hover:underline font-semibold">
                {DISPLAY_PHONE}
              </a>
            </span>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1 px-2 py-0.5 border border-gold rounded-sm bg-light-surface-container-lowest font-label text-[11px] text-light-primary hover:bg-gold-light/40 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-success" aria-hidden="true" />
                  <span className="text-success">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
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
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851]/80 rounded-sm px-3.5 py-2 font-label text-label-md shadow-xs transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-whatsapp-bright shrink-0" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-3.5 py-2 text-light-primary font-label text-label-md hover:bg-gold-light/40 transition-colors whitespace-nowrap"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-3.5 py-2 text-light-primary font-label text-label-md hover:bg-gold-light/40 transition-colors whitespace-nowrap"
            >
              <Youtube className="w-4 h-4 text-error" aria-hidden="true" />
              <span>YouTube ({YOUTUBE_HANDLE})</span>
            </a>
            <a
              href="https://maps.google.com/?q=Govind+Nagar+Kanpur+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-gold rounded-sm px-3.5 py-2 text-light-primary font-label text-label-md hover:bg-gold-light/40 transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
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
