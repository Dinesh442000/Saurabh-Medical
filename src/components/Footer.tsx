import { STORE_CONFIG } from '../config/storeConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E2E8E5]">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-[#0F1F1C]"
            >
              {STORE_CONFIG.businessName}
            </a>
            <p className="mt-1.5 text-sm text-[#475854]">
              {STORE_CONFIG.fullAddress}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#475854]"
          >
            <a href="#services" className="hover:text-[#0F1F1C] transition-colors">
              Services
            </a>
            <a href="#how-to-order" className="hover:text-[#0F1F1C] transition-colors">
              How to Order
            </a>
            <a href="#location" className="hover:text-[#0F1F1C] transition-colors">
              Location &amp; Hours
            </a>
            <a href="#contact" className="hover:text-[#0F1F1C] transition-colors">
              Contact
            </a>
            <a
              href={STORE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0D6E52] hover:text-[#0A5942] transition-colors"
            >
              Google Maps
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5A6C68]">
          <p>
            © {year} {STORE_CONFIG.businessName}. Licensed Retail Pharmacy ({STORE_CONFIG.licenseNumber}).
          </p>
          <p>
            Schedule H / H1 prescription medicines are dispensed strictly against a valid registered doctor&apos;s prescription.
          </p>
        </div>
      </div>
    </footer>
  );
}
