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

      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-white via-[#F6F9FC] to-[#F6F9FC] overflow-hidden">
        <div
          className="absolute -top-24 right-0 w-[640px] h-[520px] rounded-full bg-radial from-[#14B8A6]/12 via-[#2563EB]/8 to-transparent blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#0A7B70] mb-4">
                U.S. Company Formation · Tax Compliance · Bookkeeping
              </p>
              <h1 className="font-display text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#0E1F3D] tracking-[-0.02em] leading-[1.15]">
                {HOME_CONTENT.headline}
              </h1>
              <p className="mt-5 text-[17px] sm:text-[18.5px] font-medium text-[#1E293B] leading-relaxed max-w-2xl">
                {HOME_CONTENT.subHeadline}
              </p>
              <p className="mt-5 text-[15.5px] text-[#526277] leading-[1.7] max-w-2xl">
                {HOME_CONTENT.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="teal" size="lg">
                  {HOME_CONTENT.cta}
                </PrimaryButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[14.5px] font-semibold text-[#0E1F3D] hover:text-[#1D4ED8] transition-colors group"
                >
                  <span>Explore services</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#2563EB] transition-transform duration-150 group-hover:translate-x-0.5"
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

      {/* 2. Clean Visual Introduction to the Services */}
      <section className="py-16 md:py-20 bg-[#EDF2F8] border-y border-[#DCE4EE]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold text-[#1D4ED8] mb-2">
                Full-lifecycle support
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
                From structure decision to annual IRS filings
              </h2>
              <p className="mt-3 text-[15.5px] text-[#526277] leading-relaxed">
                Every stage of a U.S. business—before formation, set-up, annual IRS and state filings, monthly bookkeeping, and expat reporting—handled across eight organized practice areas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICE_GROUPS.map((group, idx) => (
                <Link
                  key={group.id}
                  to={`/services#${group.id}`}
                  className="group bg-white border border-[#DCE4EE] rounded-xl p-5 flex flex-col justify-between transition-all duration-150 hover:border-[#0A7B70] hover:shadow-[0_12px_26px_-16px_rgba(14,31,61,0.22)]"
                >
                  <div>
                    <span
                      className={`font-mono text-[12px] tabular-nums font-semibold ${
                        idx % 2 === 0 ? 'text-[#0A7B70]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {group.number}
                    </span>
                    <h3 className="mt-2 font-display text-[17px] font-semibold text-[#0E1F3D] group-hover:text-[#0A7B70] transition-colors">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[13px] font-medium text-[#526277] group-hover:text-[#0E1F3D]">
                    <span>View stage</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-[#0A7B70] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 3. Three Strongest Points from Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-[13px] font-semibold text-[#0A7B70] mb-2">
                  Why choose us
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
                  Accountability that continues after registration
                </h2>
              </div>
              <Link
                to="/why-us"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D4ED8] hover:text-[#0A7B70] transition-colors group shrink-0"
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
                  'bg-[#E6F7F4] text-[#0A7B70] border-[#14B8A6]/30',
                  'bg-[#EFF6FF] text-[#1D4ED8] border-[#2563EB]/25',
                  'bg-[#0E1F3D] text-[#5EEAD4] border-[#0E1F3D]',
                ][idx];
                return (
                  <div
                    key={point.number}
                    className="bg-[#F6F9FC] border border-[#DCE4EE] rounded-xl p-7 flex flex-col justify-between hover:bg-white hover:border-[#0A7B70]/50 transition-all duration-150"
                  >
                    <div>
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${iconStyles}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-[19px] font-semibold text-[#0E1F3D] leading-snug">
                        {point.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#526277] leading-relaxed">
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

      {/* 4. Services Overview */}
      <section className="py-16 md:py-24 bg-[#F6F9FC] border-y border-[#DCE4EE]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-[13px] font-semibold text-[#1D4ED8] mb-2">
                  Services overview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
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
                  className="group bg-white border border-[#DCE4EE] rounded-xl p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#0A7B70] hover:shadow-[0_14px_30px_-16px_rgba(10,123,112,0.25)]"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#0A7B70] mb-2">
                      {service.stageLabel}
                    </p>
                    <h3 className="font-display text-[18px] font-semibold text-[#0E1F3D] group-hover:text-[#0A7B70] transition-colors">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#526277] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#DCE4EE] flex items-center justify-between text-[13.5px] font-semibold text-[#0E1F3D] group-hover:text-[#0A7B70]">
                    <span>Service details</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#2563EB] group-hover:text-[#0A7B70] group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 5. Introduction to Yasir Riaz, CPA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="bg-[#F6F9FC] border border-[#DCE4EE] rounded-2xl p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-[13px] font-semibold text-[#0A7B70] mb-2">
                  Licensed Practice Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
                  Yasir Riaz, CPA
                </h2>
                <p className="mt-4 text-[15.5px] text-[#1E293B] leading-[1.7]">
                  Yasir Riaz is a Certified Public Accountant licensed in Texas (license no. 101630), which anyone can verify on the Texas State Board of Public Accountancy website. He runs Yasir Riaz CPA LLC, a U.S. tax and accounting practice serving clients remotely.
                </p>
                <p className="mt-3.5 text-[15.5px] text-[#526277] leading-[1.7]">
                  He spent seven years in Houston at a Big Four firm and left as a Manager, after training in expatriate tax services in Detroit. He divides his time between Dallas and Pakistan, understanding both U.S. compliance rules and the realities of running a U.S. company from abroad.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <PrimaryButton to="/about" variant="navy" size="md">
                    About Yasir Riaz, CPA
                  </PrimaryButton>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {[
                  {
                    icon: ShieldCheck,
                    label: 'CPA license',
                    value: 'Texas, no. 101630, publicly verifiable',
                    tone: 'bg-[#E6F7F4] text-[#0A7B70]',
                  },
                  {
                    icon: Building2,
                    label: 'Big Four experience',
                    value: 'Big Four firm, Houston, seven years, Manager',
                    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
                  },
                  {
                    icon: BookOpen,
                    label: 'Bookkeeping',
                    value: 'QuickBooks Online Certified ProAdvisor',
                    tone: 'bg-[#E6F7F4] text-[#0A7B70]',
                  },
                  {
                    icon: Globe2,
                    label: 'Languages',
                    value: 'English and Urdu',
                    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#DCE4EE]"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${row.tone}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[12px] font-semibold text-[#526277]">
                          {row.label}
                        </p>
                        <p className="mt-0.5 text-[14px] font-semibold text-[#0E1F3D]">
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
