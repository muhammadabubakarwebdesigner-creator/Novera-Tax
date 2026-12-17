import {useState} from 'react';
import {PageHead} from '../components/PageHead';
import {ServiceCategorySection} from '../components/ServiceCategorySection';
import {SectionReveal} from '../components/SectionReveal';
import {CTASection} from '../components/CTASection';
import {
  SERVICE_GROUPS,
  ServiceGroupId,
  getServicesByGroup,
  WHO_THIS_IS_FOR,
} from '../data/services';
import crossborderDeskImg from '../assets/images/editorial_crossborder_desk_1797517985457.jpg';

export function ServicesPage() {
  const [selectedGroup, setSelectedGroup] = useState<ServiceGroupId | 'all'>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <>
      <PageHead
        title="Services — U.S. Company Formation, IRS Compliance & Bookkeeping | Novera Tax"
        description="Organized directory of 21 CPA-led services across entity structure, U.S. company formation, Form 5472 compliance, QuickBooks bookkeeping, and expat tax returns."
      />

      {/* Deep Forest Green Editorial Directory Header */}
      <section className="pt-12 pb-12 md:pt-16 md:pb-16 bg-[#073B32] text-[#FAF7F0] atelier-dark-pattern border-b border-[#D6B36A]/35">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#D6B36A]" aria-hidden="true" />
              <p className="text-[12.5px] font-semibold tracking-wide text-[#D6B36A]">
                Service Directory
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F0] tracking-tight">
              Services
            </h1>
            <p className="mt-4 text-[16.5px] text-[#E6F0E9]/85 leading-relaxed max-w-2xl">
              Our 21 services are organized into eight stages—from structure consultation and initial formation to annual IRS filings, QuickBooks Online bookkeeping, e-commerce sales tax guidance, and U.S. expat tax compliance.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div className="mt-9 bg-[#FAF7F0] border border-[#D6B36A]/40 rounded-xl p-2 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.4)]">
            <div
              role="tablist"
              aria-label="Filter services by stage"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedGroup === 'all'}
                onClick={() => setSelectedGroup('all')}
                className={`px-3.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedGroup === 'all'
                    ? 'bg-[#064E3B] text-[#FAF7F0]'
                    : 'text-[#68756D] hover:text-[#073B32] hover:bg-[#E6F0E9]'
                }`}
              >
                All stages
              </button>
              {SERVICE_GROUPS.map((group) => {
                const active = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGroup(group.id)}
                    className={`px-3.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#064E3B] text-[#FAF7F0]'
                        : 'text-[#68756D] hover:text-[#073B32] hover:bg-[#E6F0E9]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums mr-1.5 ${
                        active ? 'text-[#D6B36A]' : 'text-[#8D6E32]'
                      }`}
                    >
                      {group.number}
                    </span>
                    {group.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Separated Service Groups */}
      <div>
        {visibleGroups.map((group, index) => (
          <ServiceCategorySection
            key={group.id}
            group={group}
            services={getServicesByGroup(group.id)}
            index={index}
          />
        ))}
      </div>

      {/* Who This Is For — Rich Emerald Editorial Split */}
      <section className="py-16 md:py-22 bg-[#FAF7F0] border-t border-[#E2DBD0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="bg-[#064E3B] border border-[#D6B36A]/35 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch text-[#FAF7F0]">
              <div className="lg:col-span-5 relative min-h-[240px]">
                <img
                  src={crossborderDeskImg}
                  alt="International founder desk in warm travertine and emerald paneling"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent to-[#064E3B]/45 hidden lg:block"
                  aria-hidden="true"
                />
              </div>
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                <p className="text-[12.5px] font-semibold tracking-wide text-[#D6B36A] mb-2">
                  Client Profile
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F0] tracking-tight">
                  {WHO_THIS_IS_FOR.heading}
                </h2>
                <p className="mt-4 text-[16px] sm:text-[17px] text-[#E6F0E9]/90 leading-[1.75] max-w-[65ch]">
                  {WHO_THIS_IS_FOR.body}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
