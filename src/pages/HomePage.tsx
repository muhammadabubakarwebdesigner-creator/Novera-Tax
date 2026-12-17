import {Link} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {PrimaryButton} from '../components/PrimaryButton';
import {HeroGraphic} from '../components/HeroGraphic';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {
  CLIENT_PROCESS_STEPS,
  HOME_CONTENT,
  SERVICE_GROUPS,
  TRUST_INDICATORS,
  WHO_WE_HELP_CARDS,
  WHY_CHOOSE_US_POINTS,
  getServicesByGroup,
} from '../data/services';
import crossborderDeskImg from '../assets/images/editorial_crossborder_desk_1797517985457.jpg';
import libraryStudyImg from '../assets/images/editorial_library_study_1797517984742.jpg';

export function HomePage() {
  return (
    <>
      <PageHead
        title="Novera Tax — U.S. Company Formation & CPA Tax Compliance"
        description="Your U.S. company, set up and kept compliant by a licensed U.S. CPA. Formation, Form 5472, expat tax returns, and QuickBooks bookkeeping."
        schemaType="Organization"
      />

      {/* 1. Editorial Split Hero — Warm Ivory & Atelier Grid */}
      <section className="pt-10 pb-16 md:pt-16 md:pb-22 bg-[#FAF7F0] atelier-grid-pattern border-b border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-7 bg-[#D6B36A]" aria-hidden="true" />
                <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B]">
                  U.S. Company Formation · Tax Compliance · Bookkeeping
                </p>
              </div>

              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] font-semibold text-[#073B32] tracking-[-0.025em] leading-[1.08]">
                {HOME_CONTENT.headline}
              </h1>

              <p className="mt-6 text-[17.5px] sm:text-[18.5px] text-[#202923] leading-[1.6] max-w-[54ch]">
                {HOME_CONTENT.subHeadline}
              </p>

              <p className="mt-4 text-[15px] text-[#68756D] leading-[1.65] max-w-[54ch]">
                Forming a U.S. LLC takes a day; keeping it out of trouble with the IRS takes a licensed CPA. Led by Yasir Riaz (Texas CPA no. 101630), with seven years at a Big Four accounting firm in Houston.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="jade" size="lg">
                  {HOME_CONTENT.cta}
                </PrimaryButton>
                <PrimaryButton to="/services" variant="outline" size="lg">
                  Explore Services
                </PrimaryButton>
              </div>

              <div className="mt-9 pt-6 border-t border-[#E2DBD0] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#68756D]">
                <span>Direct CPA oversight</span>
                <span aria-hidden="true" className="text-[#D6B36A]">·</span>
                <span>English &amp; Urdu</span>
                <span aria-hidden="true" className="text-[#D6B36A]">·</span>
                <span>Dallas &amp; Pakistan time zones</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Credibility Masthead — Deep Forest Green Ledger Strip */}
      <section
        aria-label="Verified CPA credentials"
        className="bg-[#073B32] border-b border-[#D6B36A]/30 text-[#FAF7F0]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D6B36A]/20">
            {TRUST_INDICATORS.map((item, idx) => (
              <div
                key={item.label}
                className={`py-6 ${
                  idx === 0
                    ? 'lg:pr-6'
                    : idx === 3
                      ? 'lg:pl-6'
                      : 'lg:px-6'
                } sm:px-4 first:sm:pl-0`}
              >
                <p className="font-display text-[16px] font-semibold text-[#D6B36A] tabular-nums">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#E6F0E9]/85 leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Help — Asymmetric Editorial Split with Photography */}
      <section className="py-18 md:py-24 bg-[#FAF7F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Editorial Frame */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-[12.5px] font-semibold tracking-wide text-[#8D6E32] mb-2.5">
                    Who we help
                  </p>
                  <h2 className="font-display text-3xl sm:text-[36px] font-semibold text-[#073B32] tracking-tight leading-[1.15]">
                    Built for non-U.S. founders and U.S. expats
                  </h2>
                  <p className="mt-4 text-[15.5px] text-[#68756D] leading-relaxed">
                    Practical U.S. entity setup, annual IRS filings, and QuickBooks Online bookkeeping tailored to cross-border businesses.
                  </p>
                </div>

                <div className="rounded-xl overflow-hidden border border-[#E2DBD0] bg-[#073B32] p-2">
                  <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#064E3B]">
                    <img
                      src={crossborderDeskImg}
                      alt="Minimalist private advisory workspace for international founders and U.S. expats"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#E6F0E9]/85">
                    <span>Cross-border advisory</span>
                    <span className="text-[#D6B36A] font-medium">Remote U.S. CPA Practice</span>
                  </div>
                </div>
              </div>

              {/* Right Hairline-Divided Client Profiles */}
              <div className="lg:col-span-7 divide-y divide-[#E2DBD0] border-y border-[#E2DBD0]">
                {WHO_WE_HELP_CARDS.map((card, idx) => (
                  <Link
                    key={card.id}
                    to={card.linkTo}
                    className="group py-6 sm:py-7 flex items-start justify-between gap-6 transition-colors hover:bg-[#F3EBDD]/55 px-3 -mx-3 rounded-lg"
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-mono text-[13px] tabular-nums font-medium text-[#8D6E32] pt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-[20px] font-semibold text-[#073B32] group-hover:text-[#064E3B] transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] text-[#68756D] leading-relaxed max-w-lg">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#064E3B] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. Core Services — Soft Cream Showcase across 8 Lifecycle Stages */}
      <section className="py-18 md:py-24 bg-[#F3EBDD] border-y border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B] mb-2.5">
                  Core services
                </p>
                <h2 className="font-display text-3xl sm:text-[36px] font-semibold text-[#073B32] tracking-tight leading-[1.15]">
                  Eight service stages from setup to annual filings
                </h2>
              </div>
              <PrimaryButton to="/services" variant="emerald" size="md">
                Explore all 21 services
              </PrimaryButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {SERVICE_GROUPS.map((group) => {
                const count = getServicesByGroup(group.id).length;
                return (
                  <Link
                    key={group.id}
                    to={`/services#${group.id}`}
                    className="group bg-[#FFFFFF] border border-[#E2DBD0] rounded-xl p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#064E3B] hover:shadow-[0_18px_36px_-22px_rgba(7,59,50,0.22)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E2DBD0]">
                        <span className="font-mono text-[13px] tabular-nums font-medium text-[#8D6E32]">
                          {group.number}
                        </span>
                        <span className="text-[12px] text-[#68756D] tabular-nums">
                          {count} {count === 1 ? 'service' : 'services'}
                        </span>
                      </div>
                      <h3 className="font-display text-[19px] font-semibold text-[#073B32] group-hover:text-[#064E3B] transition-colors">
                        {group.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] text-[#68756D] leading-relaxed">
                        {group.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-3.5 border-t border-[#E2DBD0]/80 flex items-center justify-between text-[13px] font-semibold text-[#064E3B]">
                      <span>Explore stage</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#10B981] transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 5. Why Choose Novera Tax — Pure White Architectural Spread */}
      <section className="py-18 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 space-y-5">
                <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B]">
                  Why choose Novera Tax
                </p>
                <h2 className="font-display text-3xl sm:text-[34px] font-semibold text-[#073B32] tracking-tight leading-[1.16]">
                  One accountable CPA from formation through annual filings
                </h2>
                <p className="text-[15px] text-[#68756D] leading-relaxed">
                  Built to replace faceless call centers with named CPA accountability, Big Four documentation standards, and plain-language advice.
                </p>
                <div className="pt-2">
                  <Link
                    to="/why-us"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#064E3B] hover:text-[#073B32] underline underline-offset-4 decoration-[#D6B36A] group"
                  >
                    <span>Read all six commitments</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                {WHY_CHOOSE_US_POINTS.map((point) => (
                  <article
                    key={point.number}
                    className="pt-5 border-t border-[#E2DBD0]"
                  >
                    <span className="font-mono text-[12px] tabular-nums font-medium text-[#8D6E32]">
                      0{point.number}
                    </span>
                    <h3 className="mt-2 font-display text-[19px] font-semibold text-[#073B32] leading-snug">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#68756D] leading-relaxed">
                      {point.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 6. Meet Yasir Riaz, CPA — Rich Emerald Editorial Spotlight */}
      <section className="py-18 md:py-24 bg-[#064E3B] text-[#FAF7F0] border-y border-[#D6B36A]/30 atelier-dark-pattern">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#D6B36A]/45 bg-[#073B32] p-2.5 shadow-[0_28px_54px_-24px_rgba(0,0,0,0.4)]">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#073B32]">
                    <img
                      src={libraryStudyImg}
                      alt="Private accounting advisory library with deep emerald timber shelves and warm architectural columns"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#073B32]/85 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-[18px] font-semibold text-[#FAF7F0]">
                          Yasir Riaz, CPA
                        </p>
                        <p className="text-[12.5px] text-[#D6B36A] tabular-nums">
                          Texas License No. 101630
                        </p>
                      </div>
                      <span className="text-[12px] text-[#E6F0E9]">Dallas &amp; Pakistan</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[12.5px] font-semibold tracking-wide text-[#D6B36A] mb-2.5">
                  Meet Yasir Riaz, CPA
                </p>
                <h2 className="font-display text-3xl sm:text-[36px] font-semibold text-[#FAF7F0] tracking-tight leading-[1.15]">
                  Big Four training, direct CPA responsibility
                </h2>
                <p className="mt-5 text-[15.5px] text-[#E6F0E9]/90 leading-[1.7]">
                  Yasir Riaz is a Certified Public Accountant licensed in Texas (license no. 101630), running Yasir Riaz CPA LLC remotely from Dallas and Pakistan. He spent seven years in Houston at a Big Four firm, leaving as a Manager, after training in Detroit in expatriate tax services.
                </p>
                <p className="mt-3.5 text-[15.5px] text-[#E6F0E9]/80 leading-[1.7]">
                  His practice focuses on individual U.S. tax returns, annual IRS compliance for foreign-owned U.S. LLCs (Form 5472 with pro forma Form 1120), corporate and partnership returns, and QuickBooks Online bookkeeping.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#D6B36A]/25">
                  {[
                    {
                      label: 'CPA license',
                      value: 'Texas, no. 101630, publicly verifiable',
                    },
                    {
                      label: 'Big Four experience',
                      value: 'Big Four firm, Houston, seven years, Manager',
                    },
                    {
                      label: 'Education',
                      value: 'BBA, Accounting and Finance, University of Michigan–Dearborn',
                    },
                    {
                      label: 'Bookkeeping & IRS',
                      value: 'QuickBooks Online Certified ProAdvisor · Active PTIN',
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <p className="text-[12px] font-semibold text-[#D6B36A]">
                        {row.label}
                      </p>
                      <p className="text-[13.5px] text-[#FAF7F0] leading-snug">
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <PrimaryButton to="/about" variant="jade" size="md">
                    About Yasir Riaz, CPA
                  </PrimaryButton>
                  <a
                    href="https://www.tsbpa.texas.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#D6B36A] hover:text-[#FAF7F0] underline underline-offset-4 transition-colors"
                  >
                    <span>Verify on the Texas State Board of Public Accountancy website</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 7. Simple Client Journey — Pale Sage Connected Horizontal Sequence */}
      <section className="py-18 md:py-22 bg-[#E6F0E9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-[12.5px] font-semibold tracking-wide text-[#064E3B] mb-2.5">
                Simple client journey
              </p>
              <h2 className="font-display text-3xl sm:text-[34px] font-semibold text-[#073B32] tracking-tight">
                How your U.S. company is set up and kept compliant
              </h2>
            </div>

            <div className="relative">
              {/* Connecting hairline on desktop */}
              <div
                className="hidden lg:block absolute top-5 left-0 right-0 h-[1px] bg-[#D6B36A]/70"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {CLIENT_PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="flex flex-col">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#073B32] border border-[#D6B36A]/60 font-mono text-[13px] tabular-nums font-medium text-[#D6B36A]">
                      {item.step}
                    </div>
                    <h3 className="mt-5 font-display text-[19px] font-semibold text-[#073B32]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#202923]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 8. Final Consultation CTA */}
      <CTASection />
    </>
  );
}
