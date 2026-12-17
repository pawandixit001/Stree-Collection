import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Phone } from 'lucide-react';
import {
  DISPLAY_PHONE,
  PLAIN_PHONE,
  TEL_NUMBER,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

export function QuickContactBar() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <section
      aria-label="Quick Boutique Contact Information"
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-8 md:pb-12"
    >
      <div className="bg-light-surface-container-lowest border-2 border-gold rounded p-3.5 sm:p-5 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-4 items-stretch">
          {/* Phone & Copy */}
          <div className="flex items-center justify-between gap-3 bg-light-surface-container-low border border-gold/50 rounded-sm p-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                  Call Boutique
                </p>
                <a
                  href={`tel:${TEL_NUMBER}`}
                  className="font-title text-title-md text-light-primary hover:underline tabular-nums block truncate"
                >
                  {DISPLAY_PHONE}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="min-h-[36px] px-2.5 py-1.5 bg-light-surface-container-lowest border border-gold rounded-sm font-label text-label-sm text-light-primary inline-flex items-center gap-1 hover:bg-gold-light/40 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                    <span className="text-success">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <a
                href={`tel:${TEL_NUMBER}`}
                className="min-h-[36px] px-3 py-1.5 bg-light-primary text-light-on-primary border border-gold rounded-sm font-label text-label-sm inline-flex items-center gap-1 hover:bg-light-primary-container transition-colors"
              >
                Call
              </a>
            </div>
          </div>

          {/* Direct WhatsApp */}
          <div className="flex items-center justify-between gap-3 bg-light-surface-container-low border border-gold/50 rounded-sm p-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-whatsapp text-white flex items-center justify-center shrink-0 shadow-xs">
                <WhatsAppIcon className="w-5 h-5 text-whatsapp-bright" />
              </div>
              <div className="min-w-0">
                <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                  WhatsApp Orders
                </p>
                <p className="font-title text-title-md text-light-on-surface tabular-nums truncate">
                  {PLAIN_PHONE}
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 py-1.5 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851]/80 rounded-sm font-label text-label-sm inline-flex items-center gap-1.5 shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-whatsapp-bright" />
              <span>Chat Now</span>
            </a>
          </div>

          {/* Address & Map */}
          <div className="flex items-center justify-between gap-3 bg-light-surface-container-low border border-gold/50 rounded-sm p-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-gold-light text-light-primary border border-gold flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary flex items-center gap-1">
                  <span>Govind Nagar, Kanpur</span>
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1 truncate">
                  <Clock className="w-3 h-3 shrink-0 text-light-secondary" aria-hidden="true" />
                  <span>Open Daily 11 AM – 9 PM</span>
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Govind+Nagar+Kanpur+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 py-1.5 bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm font-label text-label-sm inline-flex items-center gap-1 hover:bg-gold-light/40 transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Map</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
