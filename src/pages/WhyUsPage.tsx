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

      <section className="pt-12 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-white via-[#F6F9FC] to-[#F6F9FC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[13px] font-semibold text-[#0A7B70] mb-3">
              Our Approach
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1F3D] tracking-tight">
              Why choose us
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {WHY_CHOOSE_US_POINTS.map((point, idx) => {
              const isTeal = idx % 2 === 0;
              return (
                <SectionReveal key={point.number} delay={idx * 0.04}>
                  <article className="h-full bg-white border border-[#DCE4EE] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#0A7B70]/60 transition-colors shadow-[0_10px_28px_-22px_rgba(14,31,61,0.16)]">
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DCE4EE]">
                        <span
                          className={`font-mono text-[13px] tabular-nums font-semibold ${
                            isTeal ? 'text-[#0A7B70]' : 'text-[#1D4ED8]'
                          }`}
                        >
                          0{point.number}
                        </span>
                        <span
                          className={`w-6 h-1 rounded-full ${
                            isTeal ? 'bg-[#14B8A6]' : 'bg-[#2563EB]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#0E1F3D] leading-snug">
                        {point.number}. {point.title}
                      </h2>
                      <p className="mt-3.5 text-[15.5px] text-[#1E293B] leading-[1.7]">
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
