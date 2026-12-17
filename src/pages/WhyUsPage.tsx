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

      {/* Deep Forest Header Banner */}
      <section className="pt-12 pb-14 md:pt-16 md:pb-18 bg-[#073B32] text-[#FAF7F0] atelier-dark-pattern border-b border-[#D6B36A]/35">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#D6B36A]" aria-hidden="true" />
              <p className="text-[12.5px] font-semibold tracking-wide text-[#D6B36A]">
                Our Practice Philosophy
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F0] tracking-tight">
              Why choose us
            </h1>
            <p className="mt-4 text-[16.5px] text-[#E6F0E9]/85 leading-relaxed max-w-2xl">
              Every filing, bookkeeping setup, and advisory review is handled under the direct responsibility of a licensed Texas Certified Public Accountant.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Six-Commitment Manifesto */}
      <section className="py-16 md:py-24 bg-[#FAF7F0] border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {WHY_CHOOSE_US_POINTS.map((point, idx) => (
              <SectionReveal key={point.number} delay={idx * 0.04}>
                <article className="h-full bg-[#FFFFFF] border border-[#E2DBD0] rounded-2xl p-8 sm:p-9 flex flex-col justify-between hover:border-[#064E3B] transition-colors">
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2DBD0]">
                      <span className="font-mono text-[13px] tabular-nums font-medium text-[#8D6E32]">
                        0{point.number}
                      </span>
                      <span className="h-[1px] w-10 bg-[#D6B36A]" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-[23px] font-semibold text-[#073B32] leading-snug">
                      {point.number}. {point.title}
                    </h2>
                    <p className="mt-4 text-[15.5px] text-[#202923] leading-[1.75]">
                      {point.description}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
