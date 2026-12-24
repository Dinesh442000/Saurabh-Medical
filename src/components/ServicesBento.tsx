import { ArrowUpRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { ResilientImage } from './ResilientImage';
import prescriptionCareImg from '../assets/images/service_prescription_care_1798107008915.jpg';
import wellnessEssentialsImg from '../assets/images/service_wellness_essentials_1798107009961.jpg';

interface ServicesBentoProps {
  onSelectCategoryInquiry: (category: string, notePrefix?: string) => void;
}

export function ServicesBento({ onSelectCategoryInquiry }: ServicesBentoProps) {
  return (
    <section id="services" className="py-16 sm:py-22 border-t border-[#E2E8E5]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#0D6E52]">
              What We Stock · Direct Availability Check
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1F1C]">
              Everything you expect from a full-service pharmacy.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#475854]">
              Rather than maintaining a slow online catalog, we check live shelf stock
              personally. Pick any category below or send us your list directly.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Prescription Medicines — Wide featured editorial card (7 cols) */}
          <article className="lg:col-span-7 rounded-2xl border border-[#E2E8E5] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EDF3F0]">
              <ResilientImage
                src={prescriptionCareImg}
                alt="Pharmacist verifying sealed prescription medicine boxes on a clean dispensary counter"
                fallbackTitle="Prescription Medicines"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-[44ch]">
                <h3 className="font-display text-2xl font-semibold text-[#0F1F1C]">
                  01. Prescription Medicines
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#475854]">
                  Genuine physician-prescribed medicines, antibiotics, cardiac and diabetes
                  monthly refills, and trusted generic alternatives verified by batch and expiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectCategoryInquiry(
                    'Prescription Medicines',
                    'Checking prescription availability for: '
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0D6E52] border border-[#C6DAD2] hover:bg-[#F1F7F4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
              >
                <span>Check Availability</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 02. Daily Wellness & OTC — Interactive architectural index (5 cols) */}
          <article className="lg:col-span-5 rounded-2xl border border-[#E2E8E5] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0F1F1C]">
                02. Daily Wellness &amp; OTC Care
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#475854]">
                Everyday over-the-counter relief and family healthcare stocked fresh. Select a
                department to pre-fill an inquiry.
              </p>

              <ul className="mt-6 divide-y divide-[#E8EEEC] border-t border-b border-[#E8EEEC]">
                {STORE_CONFIG.otcCategories.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCategoryInquiry(
                          'OTC & Daily Wellness',
                          `Looking for items under ${item}: `
                        )
                      }
                      className="w-full py-3.5 px-1 flex items-center justify-between text-left text-[15px] font-medium text-[#0F1F1C] hover:text-[#0D6E52] transition-colors group cursor-pointer"
                    >
                      <span>{item}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#7C8F8A] group-hover:text-[#0D6E52] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs text-[#5A6C68]">
              Not sure about a specific brand? Ask our pharmacist on WhatsApp or phone for
              equivalent options.
            </p>
          </article>

          {/* 03. Home & Clinical Essentials — Photo card (5 cols) */}
          <article className="lg:col-span-5 rounded-2xl border border-[#E2E8E5] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDF3F0]">
              <ResilientImage
                src={wellnessEssentialsImg}
                alt="Digital blood pressure monitor, clinical thermometer, supplement bottles, and linen first aid pouch on stone counter"
                fallbackTitle="Home & Clinical Essentials"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-display text-2xl font-semibold text-[#0F1F1C]">
                03. Home Medical Devices
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#475854]">
                Digital BP monitors, glucometers and test strips, pulse oximeters, nebulizers,
                thermometers, and surgical dressings.
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectCategoryInquiry(
                    'Home Medical Devices',
                    'Inquiring about home healthcare device: '
                  )
                }
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D6E52] hover:text-[#0A5942] underline underline-offset-4 cursor-pointer"
              >
                <span>Ask about device models &amp; pricing</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 04. Pharmacist Standards & Adjacent Proof Metrics (7 cols) */}
          <article className="lg:col-span-7 rounded-2xl border border-[#E2E8E5] bg-[#F1F5F3] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0F1F1C]">
                04. Direct Pharmacist Guidance &amp; Refill Reminders
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475854] max-w-[58ch]">
                Every inquiry at {STORE_CONFIG.businessName} is answered directly from our
                dispensary counter—never an automated call center. For recurring monthly
                prescriptions, message us a day ahead so we keep your complete pack ready for
                zero-wait pickup.
              </p>
            </div>

            {/* Quantified proof metrics directly adjacent to service claim */}
            <div className="mt-8 pt-7 border-t border-[#D6E0DC] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0F1F1C] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F1F1C]">
                  Authorized Distributors
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475854]">
                  Temperature-controlled storage and strict expiry checks on every strip.
                </p>
              </div>

              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0F1F1C] tabular-nums">
                  &lt; 15 min
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F1F1C]">
                  Typical Reply Time
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475854]">
                  Fast stock confirmation on WhatsApp and phone during store hours.
                </p>
              </div>

              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0F1F1C] tabular-nums">
                  7 Days
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F1F1C]">
                  Open Every Week
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475854]">
                  Open every day until 11:00 PM, including Sundays.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D6E0DC] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono text-[#475854] tabular-nums">
                Retail Drug License: {STORE_CONFIG.licenseNumber}
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectCategoryInquiry(
                    'Monthly Chronic Refill',
                    'Monthly refill list for: '
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Monthly Refill</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
