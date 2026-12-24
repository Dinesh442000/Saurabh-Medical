import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { buildMailtoUrl, buildWhatsAppUrl, type StoreOpenStatus } from '../utils/pharmacy';
import { ResilientImage } from './ResilientImage';
import heroPharmacyImg from '../assets/images/hero_pharmacy_interior_1798107009391.jpg';

interface HeroSectionProps {
  openStatus: StoreOpenStatus;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onJumpToInquiry: () => void;
}

export function HeroSection({
  openStatus,
  copiedKey,
  onCopy,
  onJumpToInquiry,
}: HeroSectionProps) {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Hello ${STORE_CONFIG.businessName}, I would like to check availability for my medicines.`
  );

  const quickMailUrl = buildMailtoUrl(
    STORE_CONFIG.email,
    `Medicine Inquiry — ${STORE_CONFIG.businessName}`,
    `Hello ${STORE_CONFIG.businessName},\n\nI would like to check availability for:\n`
  );

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Asymmetric 2-column split with equal vertical stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition & direct reach actions */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-[13px] font-medium text-[#475854] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{STORE_CONFIG.tagline}</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">Est. {STORE_CONFIG.establishedYear}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="w-full sm:w-auto text-[#0D6E52] font-semibold">
                  {openStatus.statusLabel} ({openStatus.detailLabel})
                </span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] font-semibold text-[#0F1F1C]">
                Your neighborhood pharmacy, one message away.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#475854] max-w-[52ch]">
                No catalog to browse or account to create. Call, email, or message{' '}
                <strong className="font-semibold text-[#0F1F1C]">
                  {STORE_CONFIG.businessName}
                </strong>{' '}
                directly on WhatsApp with your prescription or wellness list—our pharmacist
                confirms stock and prepares your order for fast pickup or local delivery.
              </p>

              {/* Primary CTA + clean unboxed secondary links */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E52]"
                >
                  <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#0F1F1C]">
                  <a
                    href={`tel:${STORE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 py-2 hover:text-[#0D6E52] underline decoration-[#C5D3CD] hover:decoration-[#0D6E52] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#0D6E52]" aria-hidden="true" />
                    <span>Call Pharmacy</span>
                  </a>

                  <button
                    type="button"
                    onClick={onJumpToInquiry}
                    className="inline-flex items-center gap-1.5 py-2 hover:text-[#0D6E52] underline decoration-[#C5D3CD] hover:decoration-[#0D6E52] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#0D6E52]" aria-hidden="true" />
                    <span>Send Inquiry Form</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quiet address reference at bottom of left column */}
            <div className="mt-10 pt-6 border-t border-[#E2E8E5] flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 text-sm text-[#475854]">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-[#0D6E52] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Shop no 2, Parijat apartment, Kothrud · Pune 411038
                </span>
              </div>
              <a
                href={STORE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0D6E52] hover:text-[#0A5942] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right column: Full-height editorial pharmacy photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E2E8E5] bg-[#EDF3F0]">
              <ResilientImage
                src={heroPharmacyImg}
                alt="Bright, modern consultation counter and organized apothecary shelves inside Saurabh Medical pharmacy"
                fallbackTitle="Saurabh Medical Dispensary"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1714]/80 via-[#0B1714]/35 to-transparent p-6 sm:p-7">
                <p className="text-xs font-medium text-white/85">
                  Licensed Retail Dispensary · Verified Authentic Medicines
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white">
                  Direct pharmacist assistance every day, {STORE_CONFIG.responseEstimate.toLowerCase()} WhatsApp reply.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column direct-reach strip below hero split */}
        <div className="mt-10 rounded-xl border border-[#E2E8E5] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8E5] bg-[#FFFFFF]">
          {/* 1. Phone */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-2">
            <span className="text-xs font-medium text-[#5A6C68]">Phone Desk</span>
            <a
              href={`tel:${STORE_CONFIG.phoneRaw}`}
              className="font-mono text-[15px] font-medium text-[#0F1F1C] hover:text-[#0D6E52] tabular-nums transition-colors whitespace-nowrap"
            >
              {STORE_CONFIG.phoneDisplay}
            </a>
            <div className="flex items-center gap-4 pt-1 text-xs font-semibold">
              <a
                href={`tel:${STORE_CONFIG.phoneRaw}`}
                className="text-[#0D6E52] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Tap to Call
              </a>
              <button
                type="button"
                onClick={() => onCopy('hero-phone', STORE_CONFIG.phoneDisplay)}
                className="inline-flex items-center gap-1 text-[#475854] hover:text-[#0F1F1C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'hero-phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0D6E52]" aria-hidden="true" />
                    <span className="text-[#0D6E52]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2. WhatsApp */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-2">
            <span className="text-xs font-medium text-[#5A6C68]">WhatsApp Prescription Desk</span>
            <span className="font-mono text-[15px] font-medium text-[#0F1F1C] tabular-nums whitespace-nowrap">
              {STORE_CONFIG.phoneDisplay}
            </span>
            <div className="pt-1 text-xs font-semibold">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0D6E52] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Start WhatsApp Chat
              </a>
            </div>
          </div>

          {/* 3. Email */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-2 sm:border-t lg:border-t-0 border-[#E2E8E5]">
            <span className="text-xs font-medium text-[#5A6C68]">Email Inquiries</span>
            <a
              href={quickMailUrl}
              className="text-[15px] font-medium text-[#0F1F1C] hover:text-[#0D6E52] truncate transition-colors"
              title={STORE_CONFIG.email}
            >
              {STORE_CONFIG.email}
            </a>
            <div className="flex items-center gap-4 pt-1 text-xs font-semibold">
              <a
                href={quickMailUrl}
                className="text-[#0D6E52] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Write Email
              </a>
              <button
                type="button"
                onClick={() => onCopy('hero-email', STORE_CONFIG.email)}
                className="inline-flex items-center gap-1 text-[#475854] hover:text-[#0F1F1C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'hero-email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0D6E52]" aria-hidden="true" />
                    <span className="text-[#0D6E52]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4. Store Hours */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-2 sm:border-t lg:border-t-0 border-[#E2E8E5]">
            <span className="text-xs font-medium text-[#5A6C68]">
              Store Hours · {openStatus.statusLabel}
            </span>
            <span className="text-[15px] font-semibold text-[#0F1F1C] tabular-nums whitespace-nowrap">
              {openStatus.detailLabel}
            </span>
            <div className="pt-1 text-xs font-semibold">
              <a
                href="#location"
                className="text-[#0D6E52] hover:underline underline-offset-4 whitespace-nowrap"
              >
                View Full Schedule &amp; Map
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
