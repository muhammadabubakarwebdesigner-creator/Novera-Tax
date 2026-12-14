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

      {/* Introductory Section */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12 bg-gradient-to-b from-white via-[#F6F9FC] to-[#F6F9FC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#0A7B70] mb-3">
              Service Directory
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1F3D] tracking-tight">
              Services
            </h1>
            <p className="mt-4 text-[16px] text-[#526277] leading-relaxed">
              Every service is structured by stage—from deciding whether a U.S. company fits your business to annual IRS filings, bookkeeping, expat reporting, and CPA advisory. Select any stage below or open a service to read more.
            </p>
          </div>

          {/* Interactive Service-Category Filter Bar */}
          <div className="mt-8 bg-white border border-[#DCE4EE] rounded-xl p-2 shadow-[0_10px_24px_-18px_rgba(14,31,61,0.16)]">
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
                    ? 'bg-[#0A7B70] text-white shadow-xs'
                    : 'text-[#526277] hover:text-[#0E1F3D] hover:bg-[#EFF6FF]'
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
                        ? 'bg-[#0A7B70] text-white shadow-xs'
                        : 'text-[#526277] hover:text-[#0E1F3D] hover:bg-[#EFF6FF]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums mr-1.5 ${
                        active ? 'text-[#CCFBF1]' : 'text-[#1D4ED8]'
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
      <section className="pb-16 md:pb-20 bg-[#F6F9FC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          {visibleGroups.map((group) => (
            <ServiceCategorySection
              key={group.id}
              group={group}
              services={getServicesByGroup(group.id)}
            />
          ))}
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-16 md:py-20 bg-white border-t border-[#DCE4EE]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="bg-gradient-to-br from-[#E6F7F4] via-[#F2FBF9] to-[#EFF6FF] border border-[#14B8A6]/35 rounded-2xl p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4">
                <p className="text-[12.5px] font-semibold text-[#0A7B70] mb-2">
                  Client Profile
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1F3D] tracking-tight">
                  {WHO_THIS_IS_FOR.heading}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-[16px] sm:text-[17px] text-[#1E293B] leading-[1.75] max-w-[68ch]">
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
