import {ServiceGroup, ServiceGroupId, ServiceItem} from '../data/services';
import {ServiceCard} from './ServiceCard';
import {SectionReveal} from './SectionReveal';

interface ServiceCategorySectionProps {
  group: ServiceGroup;
  services: ServiceItem[];
}

const SECTION_SURFACES: Record<
  ServiceGroupId,
  {bg: string; numColor: string; countColor: string}
> = {
  'before-you-start': {
    bg: 'bg-[#FFF9F0]',
    numColor: 'text-[#635BFF]',
    countColor: 'text-[#626B80]',
  },
  'set-up': {
    bg: 'bg-[#EEF3FF]',
    numColor: 'text-[#635BFF]',
    countColor: 'text-[#635BFF]',
  },
  'every-year': {
    bg: 'bg-[#FFFFFF]',
    numColor: 'text-[#0F7652]',
    countColor: 'text-[#0F7652]',
  },
  bookkeeping: {
    bg: 'bg-[#F4F1FF]',
    numColor: 'text-[#635BFF]',
    countColor: 'text-[#635BFF]',
  },
  ongoing: {
    bg: 'bg-[#E8F8F1]',
    numColor: 'text-[#0F7652]',
    countColor: 'text-[#0F7652]',
  },
  'us-expats': {
    bg: 'bg-[#FFFFFF]',
    numColor: 'text-[#635BFF]',
    countColor: 'text-[#626B80]',
  },
  'when-needed': {
    bg: 'bg-[#EEF3FF]',
    numColor: 'text-[#171B38]',
    countColor: 'text-[#635BFF]',
  },
  advisory: {
    bg: 'bg-[#FFF9F0]',
    numColor: 'text-[#635BFF]',
    countColor: 'text-[#626B80]',
  },
};

export function ServiceCategorySection({
  group,
  services,
}: ServiceCategorySectionProps) {
  const surface = SECTION_SURFACES[group.id];
  const gridColsClass =
    services.length === 1
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : services.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={group.id}
      className={`scroll-mt-20 py-14 border-t border-[#E7E9F0] ${surface.bg}`}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-7">
            <div className="flex items-baseline gap-3">
              <span
                className={`font-mono text-[13px] tabular-nums font-semibold ${surface.numColor}`}
              >
                {group.number}.
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#171B38] tracking-tight">
                {group.title}
              </h2>
            </div>
            <p
              className={`text-[13px] font-medium tabular-nums ${surface.countColor}`}
            >
              {services.length} {services.length === 1 ? 'service' : 'services'}
            </p>
          </div>

          <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
