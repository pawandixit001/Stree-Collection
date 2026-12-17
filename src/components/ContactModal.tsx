import { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Clock,
  Copy,
  MapPin,
  Phone,
  X,
  Youtube,
} from 'lucide-react';
import {
  DISPLAY_PHONE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PLAIN_PHONE,
  TEL_NUMBER,
  WHATSAPP_NUMBER,
  YOUTUBE_URL,
} from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full sm:max-w-lg bg-light-surface border-2 border-gold rounded-t-lg sm:rounded overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-light-primary text-light-on-primary px-5 py-4 border-b border-gold flex items-center justify-between">
          <div>
            <p className="font-label text-[11px] uppercase tracking-widest text-gold-light">
              Stree Collection · Kanpur
            </p>
            <h2 id="contact-modal-title" className="font-headline text-headline-md">
              Boutique Contact &amp; Address
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact card"
            className="min-w-[38px] min-h-[38px] rounded-sm border border-gold flex items-center justify-center text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Phone Box */}
          <div className="bg-light-surface-container-lowest border border-gold rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Phone &amp; WhatsApp Number
              </p>
              <p className="font-headline text-headline-md text-light-primary tabular-nums mt-0.5">
                {DISPLAY_PHONE}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[40px] px-3 py-2 border border-gold rounded-sm bg-light-surface-container-low text-light-primary font-label text-label-sm inline-flex items-center gap-1.5 hover:bg-gold-light/40 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    <span className="text-success">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy No.</span>
                  </>
                )}
              </button>
              <a
                href={`tel:${TEL_NUMBER}`}
                className="min-h-[40px] px-4 py-2 bg-light-primary text-light-on-primary border border-gold rounded-sm font-label text-label-sm inline-flex items-center gap-1.5 hover:bg-light-primary-container"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Address & Hours */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-4 space-y-2.5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-title text-title-sm text-light-primary">Store Address</p>
                <p className="font-body text-body-md text-light-on-surface">
                  Stree Collection, Govind Nagar, Kanpur, Uttar Pradesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-title text-title-sm text-light-primary">Boutique Timings</p>
                <p className="font-body text-body-md text-light-on-surface">
                  Open Daily: 11:00 AM – 9:00 PM · Kanpur COD &amp; Same-Day Dispatch
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stree Collection, mujhe saree leni hai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp border border-[#1EA851]/80 rounded-sm px-4 py-2 font-label text-label-md shadow-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-whatsapp-bright shrink-0" />
              <span>WhatsApp ({PLAIN_PHONE})</span>
            </a>
            <a
              href="https://maps.google.com/?q=Govind+Nagar+Kanpur+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-light-primary border border-gold rounded-sm px-4 py-2 font-label text-label-md hover:bg-gold-light/40"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Open Google Map</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60 text-body-sm">
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-light-primary hover:underline font-label text-label-sm"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-light-primary hover:underline font-label text-label-sm"
              >
                <Youtube className="w-4 h-4 text-error" aria-hidden="true" />
                <span>YouTube</span>
              </a>
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="font-label text-label-sm text-light-secondary hover:underline"
            >
              View Footer Details ↓
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
