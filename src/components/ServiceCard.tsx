import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ServiceItem} from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  showStage?: boolean;
}

export function ServiceCard({service, showStage = false}: ServiceCardProps) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex flex-col justify-between h-full bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-7 transition-all duration-200 hover:border-[#0A7B70] hover:shadow-[0_14px_32px_-16px_rgba(10,123,112,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div>
        {showStage && (
          <p className="text-[12px] font-semibold text-[#0A7B70] mb-2">
            {service.stageLabel}
          </p>
        )}
        <h3 className="font-display text-[18px] font-semibold text-[#0E1F3D] leading-snug group-hover:text-[#0A7B70] transition-colors">
          {service.name}
        </h3>
        <p className="mt-3 text-[14.5px] text-[#526277] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#DCE4EE]/80 flex items-center justify-between text-[13.5px] font-semibold text-[#0E1F3D] group-hover:text-[#0A7B70] transition-colors">
        <span>View service</span>
        <ArrowRight
          className="w-4 h-4 text-[#2563EB] group-hover:text-[#0A7B70] group-hover:translate-x-1 transition-all duration-150"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
