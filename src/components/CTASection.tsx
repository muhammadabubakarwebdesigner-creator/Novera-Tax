import {PrimaryButton} from './PrimaryButton';
import {SectionReveal} from './SectionReveal';
import {Link} from 'react-router-dom';

interface CTASectionProps {
  heading?: string;
  description?: string;
  secondaryLinkTo?: string;
  secondaryLinkLabel?: string;
}

export function CTASection({
  heading = 'Discuss your U.S. company and tax compliance.',
  description = 'Speak directly with Yasir Riaz, CPA about your business structure, annual IRS filings, or bookkeeping needs.',
  secondaryLinkTo = '/services',
  secondaryLinkLabel = 'Explore all services',
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-22 bg-[#F3EBDD] border-t border-[#E2DBD0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionReveal>
          <div className="bg-[#064E3B] border border-[#D6B36A]/35 rounded-2xl p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_28px_56px_-26px_rgba(7,59,50,0.45)]">
            {/* Subtle geometric architectural hairlines */}
            <svg
              className="absolute right-0 top-0 h-full w-auto pointer-events-none opacity-25"
              viewBox="0 0 380 280"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="310" cy="60" r="155" stroke="#D6B36A" strokeWidth="1" />
              <circle cx="310" cy="60" r="105" stroke="#10B981" strokeWidth="1" />
              <line x1="80" y1="280" x2="380" y2="20" stroke="#D6B36A" strokeWidth="0.75" strokeOpacity="0.55" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-[12.5px] font-semibold tracking-wide text-[#D6B36A] mb-3">
                  Direct CPA Consultation
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#FAF7F0] tracking-tight leading-[1.16]">
                  {heading}
                </h2>
                <p className="mt-4 text-[15.5px] text-[#E6F0E9]/85 leading-relaxed max-w-xl">
                  {description}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-4">
                <PrimaryButton to="/contact" variant="jade" size="lg">
                  Book a free consultation
                </PrimaryButton>
                {secondaryLinkTo && secondaryLinkLabel && (
                  <Link
                    to={secondaryLinkTo}
                    className="text-[14px] font-medium text-[#D6B36A] hover:text-[#FAF7F0] transition-colors px-2 py-2 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#D6B36A]/55"
                  >
                    {secondaryLinkLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
