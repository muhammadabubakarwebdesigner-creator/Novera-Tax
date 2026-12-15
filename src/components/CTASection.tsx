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
    <section className="py-16 md:py-24 bg-[#F4F1FF] border-t border-[#E7E9F0]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionReveal>
          <div className="bg-[#171B38] rounded-2xl px-6 py-10 sm:px-12 sm:py-14 relative overflow-hidden shadow-[0_24px_50px_-24px_rgba(23,27,56,0.48)]">
            <svg
              className="absolute right-0 top-0 h-full w-auto pointer-events-none"
              viewBox="0 0 380 280"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cta-ring" x1="150" y1="0" x2="380" y2="260" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#635BFF" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#9AA4FF" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <circle cx="300" cy="70" r="145" stroke="url(#cta-ring)" strokeWidth="1.5" />
              <circle cx="300" cy="70" r="95" stroke="#48D6A0" strokeOpacity="0.35" strokeWidth="1.25" />
              <line x1="120" y1="280" x2="380" y2="20" stroke="#8C96FF" strokeOpacity="0.25" strokeWidth="1" />
            </svg>
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                {heading}
              </h2>
              <p className="mt-3.5 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
                {description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="violet" size="lg">
                  Book a free consultation
                </PrimaryButton>
                {secondaryLinkTo && secondaryLinkLabel && (
                  <Link
                    to={secondaryLinkTo}
                    className="text-[14px] font-medium text-[#48D6A0] hover:text-white transition-colors px-2 py-2 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#48D6A0]/60"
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
