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
    <section className="py-16 md:py-24 bg-[#EDF2F8] border-t border-[#DCE4EE]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionReveal>
          <div className="bg-gradient-to-br from-[#0E1F3D] via-[#13294E] to-[#0E2F44] rounded-2xl px-6 py-10 sm:px-12 sm:py-14 relative overflow-hidden shadow-[0_24px_48px_-24px_rgba(14,31,61,0.45)]">
            <svg
              className="absolute right-0 top-0 h-full w-auto opacity-30 pointer-events-none"
              viewBox="0 0 360 280"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="290" cy="60" r="140" stroke="#14B8A6" strokeWidth="1.25" />
              <circle cx="290" cy="60" r="95" stroke="#60A5FA" strokeWidth="1.25" />
              <line x1="120" y1="280" x2="360" y2="40" stroke="#14B8A6" strokeWidth="1.25" />
            </svg>
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                {heading}
              </h2>
              <p className="mt-3.5 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
                {description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="teal" size="lg">
                  Book a free consultation
                </PrimaryButton>
                {secondaryLinkTo && secondaryLinkLabel && (
                  <Link
                    to={secondaryLinkTo}
                    className="text-[14px] font-medium text-white hover:text-[#5EEAD4] transition-colors px-2 py-2 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#14B8A6]"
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
