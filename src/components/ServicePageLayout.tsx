import {Link} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Check} from 'lucide-react';
import {
  ServiceGroupId,
  ServiceItem,
  getServiceGroup,
  getServicesByGroup,
} from '../data/services';
import {Breadcrumbs} from './Breadcrumbs';
import {PrimaryButton} from './PrimaryButton';
import {ServiceVisual} from './ServiceVisual';
import {CTASection} from './CTASection';

interface ServicePageLayoutProps {
  service: ServiceItem;
}

const STAGE_PAGE_BACKGROUNDS: Record<ServiceGroupId, string> = {
  'before-you-start': 'bg-gradient-to-b from-[#FFF9F0] via-white to-[#FFF9F0]/40',
  'set-up': 'bg-gradient-to-b from-[#EEF3FF]/75 via-white to-[#EEF3FF]/35',
  'every-year': 'bg-gradient-to-b from-[#F4F1FF]/70 via-white to-[#EEF3FF]/30',
  bookkeeping: 'bg-gradient-to-b from-[#E8F8F1]/65 via-white to-[#F4F1FF]/30',
  ongoing: 'bg-gradient-to-b from-[#E8F8F1]/75 via-white to-[#FFF9F0]/40',
  'us-expats': 'bg-gradient-to-b from-[#EEF3FF]/70 via-white to-[#F4F1FF]/35',
  'when-needed': 'bg-gradient-to-b from-[#FFF9F0]/80 via-white to-[#F4F1FF]/35',
  advisory: 'bg-gradient-to-b from-[#F4F1FF]/75 via-white to-[#E8F8F1]/30',
};

export function ServicePageLayout({service}: ServicePageLayoutProps) {
  const group = getServiceGroup(service.groupId);
  const siblingServices = getServicesByGroup(service.groupId).filter(
    (s) => s.slug !== service.slug
  );
  const stageBg = STAGE_PAGE_BACKGROUNDS[service.groupId];

  const breadcrumbs = [
    {label: 'Home', to: '/'},
    {label: 'Services', to: '/services'},
    {label: group.title, to: `/services#${group.id}`},
    {label: service.name},
  ];

  const isEditorialTop =
    service.layoutVariant === 'editorial-blueprint' ||
    service.layoutVariant === 'cross-border-brief';

  return (
    <>
      <section className={`pt-10 pb-16 md:pt-14 md:pb-20 ${stageBg}`}>
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          {isEditorialTop ? (
            <div className="space-y-10">
              <div className="max-w-3xl">
                <p className="text-[13px] font-semibold text-[#635BFF] mb-2.5">
                  {group.number} · {group.title}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171B38] tracking-tight leading-[1.18]">
                  {service.name}
                </h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-7 bg-white border border-[#E7E9F0] rounded-2xl p-7 sm:p-9 space-y-6 shadow-[0_16px_38px_-24px_rgba(23,27,56,0.16)]">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#635BFF] mb-2">
                      What the client gets
                    </p>
                    <p className="text-[18px] sm:text-[19px] text-[#171B38] leading-[1.65] max-w-[62ch]">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E7E9F0]">
                    <ul className="space-y-2.5">
                      {service.keyElements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14.5px] text-[#20243A]"
                        >
                          <Check
                            className="w-4 h-4 text-[#0F7652] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <PrimaryButton to="/contact" variant="violet" size="lg">
                      Book a free consultation
                    </PrimaryButton>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium text-[#626B80] hover:text-[#635BFF] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>All services</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <ServiceVisual service={service} />
                  <div className="bg-[#EEF3FF] border border-[#E7E9F0] rounded-2xl p-6">
                    <p className="text-[12.5px] font-semibold text-[#635BFF]">
                      Practice oversight
                    </p>
                    <p className="mt-1 font-display text-[16px] font-semibold text-[#171B38]">
                      Yasir Riaz, CPA · Texas License No. 101630
                    </p>
                    <Link
                      to="/about"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#635BFF] hover:text-[#171B38] transition-colors"
                    >
                      <span>View CPA credentials</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-[13px] font-semibold text-[#635BFF] mb-2.5">
                    {group.number} · {group.title}
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#171B38] tracking-tight leading-[1.18]">
                    {service.name}
                  </h1>
                </div>

                <div className="bg-white border border-[#E7E9F0] rounded-2xl p-7 sm:p-9 space-y-6 shadow-[0_16px_38px_-24px_rgba(23,27,56,0.16)]">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#635BFF] mb-2">
                      What the client gets
                    </p>
                    <p className="text-[18px] sm:text-[19px] text-[#171B38] leading-[1.65] max-w-[62ch]">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E7E9F0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.keyElements.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl bg-[#F4F1FF]/55 border border-[#E7E9F0] p-3.5 text-[14px] text-[#20243A]"
                      >
                        <Check
                          className="w-4 h-4 text-[#0F7652] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <PrimaryButton to="/contact" variant="violet" size="lg">
                    Book a free consultation
                  </PrimaryButton>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium text-[#626B80] hover:text-[#635BFF] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back to Services directory</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pt-2 space-y-5">
                <ServiceVisual service={service} />
                <div className="bg-[#171B38] border border-[#252B54] rounded-2xl p-6 text-white">
                  <p className="text-[12.5px] font-semibold text-[#48D6A0]">
                    Practice oversight
                  </p>
                  <p className="mt-1.5 font-display text-[17px] font-semibold text-white">
                    Yasir Riaz, CPA
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#CBD5E1] leading-relaxed">
                    Texas-licensed Certified Public Accountant (license no. 101630).
                  </p>
                  <Link
                    to="/about"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8C96FF] hover:text-white transition-colors"
                  >
                    <span>View CPA credentials</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Services in the Same Stage */}
      {siblingServices.length > 0 && (
        <section className="py-12 md:py-16 bg-white border-t border-[#E7E9F0]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-xl font-semibold text-[#171B38]">
                More in {group.title}
              </h2>
              <Link
                to="/services"
                className="text-[13.5px] font-semibold text-[#635BFF] hover:text-[#171B38]"
              >
                Full directory
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {siblingServices.map((sibling) => (
                <Link
                  key={sibling.slug}
                  to={`/services/${sibling.slug}`}
                  className="group bg-[#FFF9F0]/60 border border-[#E7E9F0] rounded-xl p-5 flex flex-col justify-between hover:bg-white hover:border-[#635BFF] transition-colors"
                >
                  <div>
                    <h3 className="font-display text-[16.5px] font-semibold text-[#171B38] group-hover:text-[#635BFF]">
                      {sibling.name}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#626B80] leading-relaxed">
                      {sibling.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E7E9F0] flex items-center justify-between text-[13px] font-semibold text-[#171B38] group-hover:text-[#635BFF]">
                    <span>View service</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#635BFF] group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading={`Questions about ${service.name.toLowerCase()}?`}
        description="Book a free consultation to discuss your business and U.S. tax or compliance requirements with Yasir Riaz, CPA."
        secondaryLinkTo="/services"
        secondaryLinkLabel="Return to Services directory"
      />
    </>
  );
}
