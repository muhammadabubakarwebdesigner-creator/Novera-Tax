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
      <section className="relative pt-12 pb-12 md:pt-16 md:pb-14 bg-gradient-to-b from-[#FFFFFF] via-[#F4F1FF]/55 to-[#FFFFFF] overflow-hidden">
        <div
          className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-radial from-[#EEEAFE] to-transparent blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#635BFF] mb-3">
              Service Directory
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171B38] tracking-tight">
              Services
            </h1>
            <p className="mt-4 text-[16px] text-[#626B80] leading-relaxed">
              Every service is structured by stage—from deciding whether a U.S. company fits your business to annual IRS filings, bookkeeping, expat reporting, and CPA advisory. Select any stage below or open a service to read more.
            </p>
          </div>

          {/* Interactive Service-Category Filter Bar */}
          <div className="mt-8 bg-white border border-[#E7E9F0] rounded-xl p-2 shadow-[0_12px_28px_-20px_rgba(23,27,56,0.18)]">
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
                    ? 'bg-[#635BFF] text-white shadow-xs'
                    : 'text-[#626B80] hover:text-[#171B38] hover:bg-[#F4F1FF]'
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
                        ? 'bg-[#635BFF] text-white shadow-xs'
                        : 'text-[#626B80] hover:text-[#171B38] hover:bg-[#F4F1FF]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums mr-1.5 ${
                        active ? 'text-[#EEEAFE]' : 'text-[#635BFF]'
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

      {/* Separated Service Groups with Distinct Coordinated Backgrounds */}
      <div>
        {visibleGroups.map((group) => (
          <ServiceCategorySection
            key={group.id}
            group={group}
            services={getServicesByGroup(group.id)}
          />
        ))}
      </div>

      {/* Who This Is For — Deep Midnight Navy Callout */}
      <section className="py-16 md:py-20 bg-[#FFFFFF] border-t border-[#E7E9F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <SectionReveal>
            <div className="bg-[#171B38] rounded-2xl p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative overflow-hidden text-white">
              <div
                className="absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-[#48D6A0]/15 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 lg:col-span-4">
                <p className="text-[12.5px] font-semibold text-[#48D6A0] mb-2">
                  Client Profile
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {WHO_THIS_IS_FOR.heading}
                </h2>
              </div>
              <div className="relative z-10 lg:col-span-8">
                <p className="text-[16px] sm:text-[17px] text-[#E7E9F0] leading-[1.75] max-w-[68ch]">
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
