import {ServiceGroup, ServiceItem} from '../data/services';
import {ServiceCard} from './ServiceCard';
import {SectionReveal} from './SectionReveal';

interface ServiceCategorySectionProps {
  group: ServiceGroup;
  services: ServiceItem[];
}

export function ServiceCategorySection({
  group,
  services,
}: ServiceCategorySectionProps) {
  const gridColsClass =
    services.length === 1
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : services.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={group.id}
      className="scroll-mt-24 py-12 border-t border-[#DCE4EE] first:border-t-0 first:pt-4"
    >
      <SectionReveal>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-7">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[13px] tabular-nums text-[#0A7B70] font-semibold">
              {group.number}.
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0E1F3D] tracking-tight">
              {group.title}
            </h2>
          </div>
          <p className="text-[13px] font-medium text-[#2563EB] tabular-nums">
            {services.length} {services.length === 1 ? 'service' : 'services'}
          </p>
        </div>

        <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
