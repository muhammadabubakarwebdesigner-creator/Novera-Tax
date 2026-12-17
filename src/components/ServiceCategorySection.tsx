import {ServiceGroup, ServiceItem} from '../data/services';
import {ServiceCard} from './ServiceCard';
import {SectionReveal} from './SectionReveal';

interface ServiceCategorySectionProps {
  group: ServiceGroup;
  services: ServiceItem[];
  index: number;
}

export function ServiceCategorySection({
  group,
  services,
  index,
}: ServiceCategorySectionProps) {
  const isEven = index % 2 === 0;
  const bgClass = isEven
    ? 'bg-[#FAF7F0]'
    : index % 4 === 1
      ? 'bg-[#FFFFFF]'
      : 'bg-[#F3EBDD]/70';

  const cardSurface = isEven ? 'white' : 'ivory';

  const gridColsClass =
    services.length === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id={group.id}
      className={`scroll-mt-24 py-14 md:py-18 border-t border-[#E2DBD0] ${bgClass}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Editorial Stage Header Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[13px] tabular-nums font-medium text-[#8D6E32]">
                  {group.number}
                </span>
                <span className="h-[1px] w-8 bg-[#D6B36A]" aria-hidden="true" />
                <span className="text-[12.5px] font-medium text-[#68756D] tabular-nums">
                  {services.length} {services.length === 1 ? 'service' : 'services'}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-[28px] font-semibold text-[#073B32] tracking-tight leading-tight">
                {group.title}
              </h2>

              <p className="mt-3 text-[15px] text-[#68756D] leading-relaxed">
                {group.summary}
              </p>
            </div>

            {/* Right Service Cards Grid */}
            <div className={`lg:col-span-8 grid ${gridColsClass} gap-5 items-stretch`}>
              {services.map((service) => (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  surface={cardSurface}
                />
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
