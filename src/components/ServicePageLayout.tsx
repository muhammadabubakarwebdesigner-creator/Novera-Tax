import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Check, ChevronDown} from 'lucide-react';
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

const STAGE_HERO_SURFACE: Record<ServiceGroupId, string> = {
  'before-you-start': 'bg-[#FAF7F0] atelier-grid-pattern',
  'set-up': 'bg-[#F3EBDD]/80',
  'every-year': 'bg-[#FAF7F0] atelier-grid-pattern',
  bookkeeping: 'bg-[#E6F0E9]/65',
  ongoing: 'bg-[#F3EBDD]/80',
  'us-expats': 'bg-[#FAF7F0] atelier-grid-pattern',
  'when-needed': 'bg-[#E6F0E9]/65',
  advisory: 'bg-[#F3EBDD]/80',
};

export function ServicePageLayout({service}: ServicePageLayoutProps) {
  const [notesOpen, setNotesOpen] = useState(true);
  const group = getServiceGroup(service.groupId);
  const siblingServices = getServicesByGroup(service.groupId).filter(
    (s) => s.slug !== service.slug
  );
  const heroBg = STAGE_HERO_SURFACE[service.groupId];

  const breadcrumbs = [
    {label: 'Home', to: '/'},
    {label: 'Services', to: '/services'},
    {label: group.title, to: `/services#${group.id}`},
    {label: service.name},
  ];

  return (
    <>
      {/* Editorial Service Hero */}
      <section className={`pt-10 pb-14 md:pt-14 md:pb-18 border-b border-[#E2DBD0] ${heroBg}`}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[12.5px] tabular-nums font-semibold text-[#8D6E32]">
                  {group.number}
                </span>
                <span className="h-[1px] w-6 bg-[#D6B36A]" aria-hidden="true" />
                <span className="text-[12.5px] font-semibold text-[#064E3B]">
                  {group.title}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#073B32] tracking-tight leading-[1.12]">
                {service.name}
              </h1>
              <p className="mt-5 text-[17.5px] sm:text-[18.5px] text-[#202923] leading-[1.6] max-w-[58ch]">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PrimaryButton to="/contact" variant="jade" size="lg">
                  Book a free consultation
                </PrimaryButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-semibold text-[#68756D] hover:text-[#064E3B] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Services directory</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ServiceVisual service={service} />
            </div>
          </div>
        </div>
      </section>

      {/* Structured Service Details & CPA Oversight */}
      <section className="py-14 md:py-18 bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-[#FAF7F0] border border-[#E2DBD0] rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-[22px] font-semibold text-[#073B32]">
                  What this service covers
                </h2>
                <p className="mt-3 text-[15.5px] text-[#202923] leading-relaxed max-w-[62ch]">
                  {service.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#E2DBD0] space-y-3.5">
                  {service.keyElements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-[#202923]"
                    >
                      <Check
                        className="w-4 h-4 text-[#064E3B] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practice Standards Accordion */}
              <div className="bg-[#FFFFFF] border border-[#E2DBD0] rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setNotesOpen((prev) => !prev)}
                  aria-expanded={notesOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-display text-[17px] font-semibold text-[#073B32] hover:bg-[#FAF7F0] transition-colors"
                >
                  <span>Practice standards &amp; oversight</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8D6E32] transition-transform duration-150 ${
                      notesOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {notesOpen && (
                  <div className="px-6 pb-6 pt-3 border-t border-[#E2DBD0] space-y-3 text-[14.5px] text-[#68756D] leading-relaxed">
                    <p>
                      Work is handled by Yasir Riaz, a Texas-licensed Certified Public Accountant (license no. 101630) with seven years at a Big Four accounting firm in Houston and prior expatriate tax training in Detroit.
                    </p>
                    <p>
                      Questions are answered directly in plain language, in English or Urdu, across U.S. and international time zones.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Emerald Oversight Sidebar */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#073B32] border border-[#D6B36A]/35 rounded-2xl p-6 sm:p-8 text-[#FAF7F0]">
                <p className="text-[12px] font-semibold tracking-wide text-[#D6B36A]">
                  Practice leadership
                </p>
                <p className="mt-2 font-display text-[21px] font-semibold text-[#FAF7F0]">
                  Yasir Riaz, CPA
                </p>
                <p className="mt-2 text-[14px] text-[#E6F0E9]/85 leading-relaxed">
                  Texas-licensed Certified Public Accountant (license no. 101630) and QuickBooks Online Certified ProAdvisor.
                </p>
                <div className="mt-6 pt-4 border-t border-[#D6B36A]/25 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#D6B36A] hover:text-[#FAF7F0] transition-colors"
                  >
                    <span>View CPA credentials</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-[13.5px] font-semibold text-[#10B981] hover:text-[#FAF7F0] underline underline-offset-4"
                  >
                    Book a free consultation
                  </Link>
                </div>
              </div>

              <div className="bg-[#E6F0E9] border border-[#D3E0D7] rounded-2xl p-6">
                <p className="text-[12px] font-semibold text-[#064E3B]">
                  Stage overview
                </p>
                <p className="mt-1 font-display text-[17.5px] font-semibold text-[#073B32]">
                  {group.number}. {group.title}
                </p>
                <p className="mt-2 text-[14px] text-[#202923]/80 leading-relaxed">
                  {group.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services in the Same Stage */}
      {siblingServices.length > 0 && (
        <section className="py-14 md:py-18 bg-[#FAF7F0] border-t border-[#E2DBD0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4 mb-7">
              <h2 className="font-display text-2xl font-semibold text-[#073B32]">
                Related services in {group.title}
              </h2>
              <Link
                to="/services"
                className="text-[13.5px] font-semibold text-[#064E3B] hover:text-[#073B32] underline underline-offset-4 decoration-[#D6B36A]"
              >
                Full directory
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {siblingServices.map((sibling) => (
                <Link
                  key={sibling.slug}
                  to={`/services/${sibling.slug}`}
                  className="group bg-[#FFFFFF] border border-[#E2DBD0] rounded-xl p-6 flex flex-col justify-between hover:border-[#064E3B] transition-colors"
                >
                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold text-[#073B32] group-hover:text-[#064E3B]">
                      {sibling.name}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#68756D] leading-relaxed">
                      {sibling.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E2DBD0] flex items-center justify-between text-[13px] font-semibold text-[#064E3B]">
                    <span>View service</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#8D6E32] group-hover:translate-x-0.5 transition-transform"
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
