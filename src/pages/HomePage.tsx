import {Link} from 'react-router-dom';
import {ArrowRight, ShieldCheck, FileCheck2, Building2, BookOpen, Globe2} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {PrimaryButton} from '../components/PrimaryButton';
import {HeroGraphic} from '../components/HeroGraphic';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {
  HOME_CONTENT,
  WHY_CHOOSE_US_POINTS,
  SERVICE_GROUPS,
  SERVICES,
} from '../data/services';

export function HomePage() {
  const topThreePoints = WHY_CHOOSE_US_POINTS.slice(0, 3);
  const featuredServices = [
    SERVICES.find((s) => s.slug === 'structure-consultation')!,
    SERVICES.find((s) => s.slug === 'company-formation')!,
    SERVICES.find((s) => s.slug === 'ein-from-the-irs')!,
    SERVICES.find((s) => s.slug === 'form-5472-pro-forma-1120')!,
    SERVICES.find((s) => s.slug === 'monthly-bookkeeping')!,
    SERVICES.find((s) => s.slug === 'expat-tax-returns')!,
  ];

  return (
    <>
      <PageHead
        title="Novera Tax — U.S. Company Formation & CPA Tax Compliance"
        description="Your U.S. company, set up and kept compliant by a licensed U.S. CPA. Formation, Form 5472, expat tax returns, and QuickBooks bookkeeping."
        schemaType="Organization"
      />

      {/* 1. Hero Section — Clean White to Warm Cream with Lavender/Mint Atmospheric Glow */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F0]/65 to-[#FFFFFF] overflow-hidden">
        <div
          className="absolute -top-24 right-0 w-[620px] h-[520px] rounded-full bg-radial from-[#EEEAFE] via-[#EEF3FF]/70 to-transparent blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#635BFF] mb-4">
                U.S. Company Formation · Tax Compliance · Bookkeeping
              </p>
              <h1 className="font-display text-[32px] sm:text-[40px] lg:text-[45px] font-semibold text-[#171B38] tracking-[-0.02em] leading-[1.14]">
                {HOME_CONTENT.headline}
              </h1>
              <p className="mt-5 text-[17px] sm:text-[18.5px] font-medium text-[#20243A] leading-relaxed max-w-2xl">
                {HOME_CONTENT.subHeadline}
              </p>
              <p className="mt-5 text-[15.5px] text-[#626B80] leading-[1.7] max-w-2xl">
                {HOME_CONTENT.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="violet" size="lg">
                  {HOME_CONTENT.cta}
                </PrimaryButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[14.5px] font-semibold text-[#171B38] hover:text-[#635BFF] transition-colors group"
                >
                  <span>Explore services</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#635BFF] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Eight Service Stages — Pale Blue Section */}
      <section className="py-16 md:py-20 bg-[#EEF3FF] border-y border-[#E7E9F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold text-[#635BFF] mb-2">
                Full-lifecycle support
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171B38] tracking-tight">
                From structure decision to annual IRS filings
              </h2>
              <p className="mt-3 text-[15.5px] text-[#626B80] leading-relaxed">
                Every stage of a U.S. business—before formation, set-up, annual IRS and state filings, monthly bookkeeping, and expat reporting—handled across eight organized practice areas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICE_GROUPS.map((group, idx) => (
                <Link
                  key={group.id}
                  to={`/services#${group.id}`}
                  className="group bg-white border border-[#E7E9F0] rounded-xl p-5 flex flex-col justify-between transition-all duration-150 hover:border-[#635BFF] hover:shadow-[0_14px_30px_-18px_rgba(99,91,255,0.3)]"
                >
                  <div>
                    <span
                      className={`font-mono text-[12px] tabular-nums font-semibold ${
                        idx % 2 === 0 ? 'text-[#635BFF]' : 'text-[#0F7652]'
                      }`}
                    >
                      {group.number}
                    </span>
                    <h3 className="mt-2 font-display text-[17px] font-semibold text-[#171B38] group-hover:text-[#635BFF] transition-colors">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[13px] font-medium text-[#626B80] group-hover:text-[#171B38]">
                    <span>View stage</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#635BFF] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 3. Three Strongest Points from Why Choose Us — Pure White Section */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-[13px] font-semibold text-[#0F7652] mb-2">
                  Why choose us
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171B38] tracking-tight">
                  Accountability that continues after registration
                </h2>
              </div>
              <Link
                to="/why-us"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#635BFF] hover:text-[#171B38] transition-colors group shrink-0"
              >
                <span>Read all six reasons</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {topThreePoints.map((point, idx) => {
                const icons = [ShieldCheck, FileCheck2, Building2];
                const Icon = icons[idx] || ShieldCheck;
                const iconStyles = [
                  'bg-[#F4F1FF] text-[#635BFF] border-[#8C96FF]/35',
                  'bg-[#E8F8F1] text-[#0F7652] border-[#48D6A0]/45',
                  'bg-[#171B38] text-[#48D6A0] border-[#171B38]',
                ][idx];
                const cardHover = [
                  'hover:border-[#8C96FF]',
                  'hover:border-[#48D6A0]',
                  'hover:border-[#635BFF]',
                ][idx];
                return (
                  <div
                    key={point.number}
                    className={`bg-[#FFF9F0]/60 border border-[#E7E9F0] rounded-xl p-7 flex flex-col justify-between transition-all duration-150 hover:bg-white ${cardHover}`}
                  >
                    <div>
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${iconStyles}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-[19px] font-semibold text-[#171B38] leading-snug">
                        {point.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#626B80] leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. Services Overview — Warm Cream Section */}
      <section className="py-16 md:py-24 bg-[#FFF9F0] border-y border-[#E7E9F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-[13px] font-semibold text-[#635BFF] mb-2">
                  Services overview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171B38] tracking-tight">
                  Dedicated support across formation, filings, and books
                </h2>
              </div>
              <PrimaryButton to="/services" variant="navy" size="md">
                View all 21 services
              </PrimaryButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {featuredServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group bg-white border border-[#E7E9F0] rounded-xl p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#635BFF] hover:shadow-[0_14px_32px_-18px_rgba(99,91,255,0.28)]"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#635BFF] mb-2">
                      {service.stageLabel}
                    </p>
                    <h3 className="font-display text-[18px] font-semibold text-[#171B38] group-hover:text-[#635BFF] transition-colors">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#626B80] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#E7E9F0] flex items-center justify-between text-[13.5px] font-semibold text-[#171B38] group-hover:text-[#635BFF]">
                    <span>Service details</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#635BFF] group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 5. Introduction to Yasir Riaz, CPA — Deep Midnight Navy Anchor Band */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="bg-[#171B38] rounded-2xl p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative overflow-hidden text-white">
              <div
                className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#635BFF]/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 lg:col-span-7">
                <p className="text-[13px] font-semibold text-[#48D6A0] mb-2">
                  Licensed Practice Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  Yasir Riaz, CPA
                </h2>
                <p className="mt-4 text-[15.5px] text-[#E7E9F0] leading-[1.7]">
                  Yasir Riaz is a Certified Public Accountant licensed in Texas (license no. 101630), which anyone can verify on the Texas State Board of Public Accountancy website. He runs Yasir Riaz CPA LLC, a U.S. tax and accounting practice serving clients remotely.
                </p>
                <p className="mt-3.5 text-[15.5px] text-[#CBD5E1] leading-[1.7]">
                  He spent seven years in Houston at a Big Four firm and left as a Manager, after training in expatriate tax services in Detroit. He divides his time between Dallas and Pakistan, understanding both U.S. compliance rules and the realities of running a U.S. company from abroad.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <PrimaryButton to="/about" variant="mint" size="md">
                    About Yasir Riaz, CPA
                  </PrimaryButton>
                </div>
              </div>

              <div className="relative z-10 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {[
                  {
                    icon: ShieldCheck,
                    label: 'CPA license',
                    value: 'Texas, no. 101630, publicly verifiable',
                    tone: 'bg-[#48D6A0]/20 text-[#48D6A0]',
                  },
                  {
                    icon: Building2,
                    label: 'Big Four experience',
                    value: 'Big Four firm, Houston, seven years, Manager',
                    tone: 'bg-[#635BFF]/25 text-[#8C96FF]',
                  },
                  {
                    icon: BookOpen,
                    label: 'Bookkeeping',
                    value: 'QuickBooks Online Certified ProAdvisor',
                    tone: 'bg-[#48D6A0]/20 text-[#48D6A0]',
                  },
                  {
                    icon: Globe2,
                    label: 'Languages',
                    value: 'English and Urdu',
                    tone: 'bg-[#635BFF]/25 text-[#8C96FF]',
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.06] border border-white/12"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${row.tone}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[12px] font-semibold text-[#8C96FF]">
                          {row.label}
                        </p>
                        <p className="mt-0.5 text-[14px] font-semibold text-white">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 6. Final Consultation CTA */}
      <CTASection />
    </>
  );
}
