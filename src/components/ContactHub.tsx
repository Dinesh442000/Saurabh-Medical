import { useState, type FormEvent, type RefObject } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquiryMessage,
  validateInquiryForm,
  type ContactChannel,
  type FulfillmentMode,
  type InquiryFormData,
  type InquiryValidationErrors,
} from '../utils/pharmacy';

export interface SubmittedInquiryRecord {
  id: string;
  timestamp: string;
  channel: ContactChannel;
  customerName: string;
  category: string;
  fulfillment: FulfillmentMode;
  formattedMessage: string;
  launchUrl: string;
}

interface ContactHubProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  messageValue: string;
  onMessageChange: (value: string) => void;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  messageInputRef: RefObject<HTMLTextAreaElement | null>;
}

export function ContactHub({
  selectedCategory,
  onCategoryChange,
  messageValue,
  onMessageChange,
  copiedKey,
  onCopy,
  messageInputRef,
}: ContactHubProps) {
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [latestSubmission, setLatestSubmission] = useState<SubmittedInquiryRecord | null>(
    null
  );
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiryRecord[]>([]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Hello ${STORE_CONFIG.businessName}, I have a pharmacy inquiry.`
  );

  const directMailUrl = buildMailtoUrl(
    STORE_CONFIG.email,
    `Pharmacy Inquiry — ${STORE_CONFIG.businessName}`,
    `Hello ${STORE_CONFIG.businessName},\n\n`
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: InquiryFormData = {
      customerName,
      customerPhone,
      category: selectedCategory,
      fulfillment,
      message: messageValue,
    };

    const validation = validateInquiryForm(payload);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const formattedMessage = formatInquiryMessage(payload);
    const launchUrl =
      channel === 'whatsapp'
        ? buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, formattedMessage)
        : buildMailtoUrl(
            STORE_CONFIG.email,
            `${selectedCategory} Inquiry — ${customerName.trim()}`,
            formattedMessage
          );

    const record: SubmittedInquiryRecord = {
      id: `inq-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      channel,
      customerName: customerName.trim(),
      category: selectedCategory,
      fulfillment,
      formattedMessage,
      launchUrl,
    };

    setLatestSubmission(record);
    setRecentInquiries((prev) => [record, ...prev].slice(0, 5));
    setCustomerName('');
    setCustomerPhone('');
    onMessageChange('');
  };

  return (
    <section id="contact" className="py-16 sm:py-22 border-t border-[#E2E8E5] bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Direct Phone, WhatsApp & Email Directory */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#0D6E52]">
              Reach Saurabh Medical Directly
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1F1C]">
              Call, email, or chat on WhatsApp.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#475854]">
              Choose whichever channel is fastest for you. Share medicine names or ask a
              question about dosage, refills, or availability—we reply directly from our
              counter.
            </p>

            {/* Clean hairline-divided directory */}
            <div className="mt-8 divide-y divide-[#E2E8E5] border-t border-b border-[#E2E8E5]">
              {/* WhatsApp */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1F1C]">
                    <MessageCircle className="w-4 h-4 text-[#0D6E52]" aria-hidden="true" />
                    <span>WhatsApp Chat (Fastest)</span>
                  </div>
                  <p className="mt-1 font-mono text-sm text-[#475854] tabular-nums">
                    {STORE_CONFIG.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#5A6C68]">
                    Best for sending prescription photos and refill lists.
                  </p>
                </div>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Open Chat
                </a>
              </div>

              {/* Phone */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1F1C]">
                    <Phone className="w-4 h-4 text-[#0D6E52]" aria-hidden="true" />
                    <span>Phone Desk</span>
                  </div>
                  <a
                    href={`tel:${STORE_CONFIG.phoneRaw}`}
                    className="mt-1 block font-mono text-sm text-[#0F1F1C] hover:text-[#0D6E52] tabular-nums"
                  >
                    {STORE_CONFIG.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-[#5A6C68]">
                    Direct line for urgent stock checks during open hours.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCopy('contact-phone', STORE_CONFIG.phoneDisplay)}
                    aria-label="Copy phone number"
                    className="px-3 py-2 text-xs font-semibold text-[#0F1F1C] border border-[#D4DDD9] hover:bg-[#F1F5F3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'contact-phone' ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`tel:${STORE_CONFIG.phoneRaw}`}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0D6E52] border border-[#C6DAD2] hover:bg-[#F1F7F4] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1F1C]">
                    <Mail className="w-4 h-4 text-[#0D6E52]" aria-hidden="true" />
                    <span>Email Support</span>
                  </div>
                  <a
                    href={directMailUrl}
                    className="mt-1 block text-sm text-[#0F1F1C] hover:text-[#0D6E52] truncate"
                  >
                    {STORE_CONFIG.email}
                  </a>
                  <p className="mt-1 text-xs text-[#5A6C68]">
                    Ideal for invoices, corporate supply, or detailed lists.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCopy('contact-email', STORE_CONFIG.email)}
                    aria-label="Copy email address"
                    className="px-3 py-2 text-xs font-semibold text-[#0F1F1C] border border-[#D4DDD9] hover:bg-[#F1F5F3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'contact-email' ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={directMailUrl}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0D6E52] border border-[#C6DAD2] hover:bg-[#F1F7F4] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>

            {/* Session Recent Inquiries List (end-to-end stateful confirmation) */}
            {recentInquiries.length > 0 && (
              <div className="mt-8" data-testid="recent-inquiries">
                <h3 className="text-xs font-semibold text-[#5A6C68]">
                  Prepared Inquiries ({recentInquiries.length})
                </h3>
                <ul className="mt-3 divide-y divide-[#E8EEEC] border-t border-b border-[#E8EEEC]">
                  {recentInquiries.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#0F1F1C] truncate">
                          {item.customerName} · {item.category}
                        </p>
                        <p className="text-xs text-[#5A6C68] tabular-nums">
                          {item.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} ·{' '}
                          {item.fulfillment === 'pickup' ? 'Store Pickup' : 'Delivery Inquiry'} ·{' '}
                          {item.timestamp}
                        </p>
                      </div>
                      <a
                        href={item.launchUrl}
                        target={item.channel === 'whatsapp' ? '_blank' : undefined}
                        rel={item.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                        className="text-xs font-semibold text-[#0D6E52] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        Open
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Interactive Medicine Inquiry Composer */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8E5]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0F1F1C]">
                  Prepare a Quick Inquiry
                </h3>
                <p className="mt-1 text-sm text-[#475854]">
                  Fill in your list once and launch it directly into WhatsApp or Email.
                </p>
              </div>

              {/* Channel Segmented Selector */}
              <div
                role="group"
                aria-label="Choose contact channel"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E9EFEC] self-start sm:self-center shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setChannel('whatsapp')}
                  aria-pressed={channel === 'whatsapp'}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    channel === 'whatsapp'
                      ? 'bg-[#FFFFFF] text-[#0F1F1C] shadow-xs'
                      : 'text-[#475854] hover:text-[#0F1F1C]'
                  }`}
                >
                  Via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => setChannel('email')}
                  aria-pressed={channel === 'email'}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    channel === 'email'
                      ? 'bg-[#FFFFFF] text-[#0F1F1C] shadow-xs'
                      : 'text-[#475854] hover:text-[#0F1F1C]'
                  }`}
                >
                  Via Email
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#0F1F1C]"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="customerName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Rohan Deshmukh"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) {
                        setErrors((prev) => ({ ...prev, customerName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={errors.customerName ? 'inquiry-name-error' : undefined}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] rounded-lg border text-[#0F1F1C] placeholder:text-[#869793] focus:outline-none focus:ring-2 focus:ring-[#0D6E52]/25 focus:border-[#0D6E52] transition-colors ${
                      errors.customerName ? 'border-[#B42318]' : 'border-[#D4DDD9]'
                    }`}
                  />
                  {errors.customerName && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-medium text-[#0F1F1C]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    name="customerPhone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (errors.customerPhone) {
                        setErrors((prev) => ({ ...prev, customerPhone: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.customerPhone)}
                    aria-describedby={errors.customerPhone ? 'inquiry-phone-error' : undefined}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-[#FFFFFF] rounded-lg border text-[#0F1F1C] placeholder:font-sans placeholder:text-[#869793] focus:outline-none focus:ring-2 focus:ring-[#0D6E52]/25 focus:border-[#0D6E52] transition-colors ${
                      errors.customerPhone ? 'border-[#B42318]' : 'border-[#D4DDD9]'
                    }`}
                  />
                  {errors.customerPhone && (
                    <p
                      id="inquiry-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.customerPhone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Category */}
                <div>
                  <label
                    htmlFor="inquiry-category"
                    className="block text-sm font-medium text-[#0F1F1C]"
                  >
                    Requirement Category
                  </label>
                  <select
                    id="inquiry-category"
                    name="category"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] rounded-lg border border-[#D4DDD9] text-[#0F1F1C] focus:outline-none focus:ring-2 focus:ring-[#0D6E52]/25 focus:border-[#0D6E52] transition-colors"
                  >
                    {STORE_CONFIG.inquiryCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Fulfillment Preference */}
                <div>
                  <span className="block text-sm font-medium text-[#0F1F1C]">
                    Preferred Option
                  </span>
                  <div
                    role="group"
                    aria-label="Fulfillment preference"
                    className="mt-1.5 grid grid-cols-2 gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      aria-pressed={fulfillment === 'pickup'}
                      className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[#0D6E52] text-white border-[#0D6E52]'
                          : 'bg-[#FFFFFF] text-[#475854] border-[#D4DDD9] hover:text-[#0F1F1C]'
                      }`}
                    >
                      Store Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      aria-pressed={fulfillment === 'delivery'}
                      className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[#0D6E52] text-white border-[#0D6E52]'
                          : 'bg-[#FFFFFF] text-[#475854] border-[#D4DDD9] hover:text-[#0F1F1C]'
                      }`}
                    >
                      Local Delivery
                    </button>
                  </div>
                </div>
              </div>

              {/* Message / Medicine List */}
              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-medium text-[#0F1F1C]"
                >
                  Medicine Names or Inquiry Note
                </label>
                <textarea
                  ref={messageInputRef}
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  placeholder="List the medicine names, strengths, quantities, or mention if you will attach a prescription photo in WhatsApp."
                  value={messageValue}
                  onChange={(e) => {
                    onMessageChange(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                  className={`mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] rounded-lg border text-[#0F1F1C] placeholder:text-[#869793] focus:outline-none focus:ring-2 focus:ring-[#0D6E52]/25 focus:border-[#0D6E52] transition-colors resize-y ${
                    errors.message ? 'border-[#B42318]' : 'border-[#D4DDD9]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="inquiry-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#B42318]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5A6C68]">
                  Prescription drugs are dispensed only upon viewing a valid prescription.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {channel === 'whatsapp'
                      ? 'Prepare WhatsApp Message'
                      : 'Prepare Email Inquiry'}
                  </span>
                </button>
              </div>
            </form>

            {/* Confirmation / Ready-to-Send Panel */}
            {latestSubmission && (
              <div
                role="status"
                aria-live="polite"
                data-testid="inquiry-confirmation"
                className="mt-6 pt-6 border-t border-[#D4DDD9]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0D6E52] flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Inquiry ready for {latestSubmission.customerName} via{' '}
                      {latestSubmission.channel === 'whatsapp' ? 'WhatsApp' : 'Email'}
                    </span>
                  </p>
                  <span className="font-mono text-xs text-[#5A6C68] tabular-nums">
                    {latestSubmission.timestamp}
                  </span>
                </div>

                <pre className="mt-3 p-4 rounded-lg bg-[#FFFFFF] border border-[#D4DDD9] text-xs font-mono text-[#0F1F1C] whitespace-pre-wrap leading-relaxed">
                  {latestSubmission.formattedMessage}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={latestSubmission.launchUrl}
                    target={latestSubmission.channel === 'whatsapp' ? '_blank' : undefined}
                    rel={
                      latestSubmission.channel === 'whatsapp'
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0D6E52] hover:bg-[#0A5942] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {latestSubmission.channel === 'whatsapp'
                        ? 'Send Now in WhatsApp'
                        : 'Open in Email App'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onCopy('formatted-inquiry', latestSubmission.formattedMessage)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0F1F1C] bg-[#FFFFFF] border border-[#D4DDD9] hover:bg-[#EDF3F0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'formatted-inquiry' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0D6E52]" aria-hidden="true" />
                        <span className="text-[#0D6E52]">Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
