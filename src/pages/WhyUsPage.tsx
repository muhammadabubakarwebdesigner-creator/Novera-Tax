import {PageHead} from '../components/PageHead';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {WHY_CHOOSE_US_POINTS} from '../data/services';

export function WhyUsPage() {
  return (
    <>
      <PageHead
        title="Why choose us — Novera Tax"
        description="Six reasons international founders and U.S. expats work with Yasir Riaz, CPA at Novera Tax for formation, Form 5472 compliance, and QuickBooks bookkeeping."
      />

      <section className="pt-12 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#EEF3FF]/70 via-[#FFFFFF] to-[#FFF9F0]/60">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[13px] font-semibold text-[#635BFF] mb-3">
              Our Approach
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171B38] tracking-tight">
              Why choose us
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {WHY_CHOOSE_US_POINTS.map((point, idx) => {
              const accentBar =
                idx % 3 === 0
                  ? 'bg-[#635BFF]'
                  : idx % 3 === 1
                    ? 'bg-[#48D6A0]'
                    : 'bg-[#8C96FF]';
              const numColor =
                idx % 3 === 1 ? 'text-[#0F7652]' : 'text-[#635BFF]';

              return (
                <SectionReveal key={point.number} delay={idx * 0.04}>
                  <article className="h-full bg-white border border-[#E7E9F0] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#635BFF]/70 transition-all shadow-[0_14px_32px_-22px_rgba(23,27,56,0.16)]">
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E9F0]">
                        <span
                          className={`font-mono text-[13px] tabular-nums font-semibold ${numColor}`}
                        >
                          0{point.number}
                        </span>
                        <span
                          className={`w-7 h-1 rounded-full ${accentBar}`}
                          aria-hidden="true"
                        />
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#171B38] leading-snug">
                        {point.number}. {point.title}
                      </h2>
                      <p className="mt-3.5 text-[15.5px] text-[#20243A] leading-[1.7]">
                        {point.description}
                      </p>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
