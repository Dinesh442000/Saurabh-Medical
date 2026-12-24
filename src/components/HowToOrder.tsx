const ORDER_STEPS = [
  {
    number: '01.',
    title: 'Send your list or prescription',
    detail:
      'Message a photo of your prescription on WhatsApp, call our front desk, or send an email with the medicine names you need.',
  },
  {
    number: '02.',
    title: 'Get live stock & billing confirmation',
    detail:
      'Our licensed pharmacist checks the shelf immediately, confirms availability and total bill, and flags any doctor-approved substitutes if needed.',
  },
  {
    number: '03.',
    title: 'Quick pickup or local drop-off',
    detail:
      'Collect your packed order at the counter with zero waiting, or ask about same-day neighborhood delivery for nearby sectors.',
  },
] as const;

export function HowToOrder() {
  return (
    <section id="how-to-order" className="py-16 sm:py-22 border-t border-[#E2E8E5] bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[54ch]">
          <p className="text-[13px] font-medium text-[#0D6E52]">
            Simple Three-Step Process
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1F1C]">
            How to check stock and order without browsing an online catalog.
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-[#E2E8E5] border-t border-[#E2E8E5] pt-8">
          {ORDER_STEPS.map((step, index) => (
            <li
              key={step.number}
              className={
                index === 0
                  ? 'md:pr-8'
                  : index === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }
            >
              <span className="font-mono text-sm font-medium text-[#0D6E52] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0F1F1C]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#475854]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
