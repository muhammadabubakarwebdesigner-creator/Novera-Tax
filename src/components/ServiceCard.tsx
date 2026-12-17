import {Link} from 'react-router-dom';
import {
  ArrowUpRight,
  Compass,
  Building2,
  FileText,
  BookOpen,
  ReceiptText,
  Globe2,
  FolderCheck,
  Scale,
} from 'lucide-react';
import {ServiceGroupId, ServiceItem} from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  showStage?: boolean;
  surface?: 'white' | 'ivory';
}

const GROUP_ICONS = {
  'before-you-start': Compass,
  'set-up': Building2,
  'every-year': FileText,
  bookkeeping: BookOpen,
  ongoing: ReceiptText,
  'us-expats': Globe2,
  'when-needed': FolderCheck,
  advisory: Scale,
};

const GROUP_ICON_STYLES: Record<ServiceGroupId, string> = {
  'before-you-start': 'bg-[#E6F0E9] text-[#064E3B] border-[#D3E0D7]',
  'set-up': 'bg-[#F3EBDD] text-[#8D6E32] border-[#E2DBD0]',
  'every-year': 'bg-[#073B32] text-[#D6B36A] border-[#073B32]',
  bookkeeping: 'bg-[#E6F0E9] text-[#064E3B] border-[#D3E0D7]',
  ongoing: 'bg-[#F3EBDD] text-[#8D6E32] border-[#E2DBD0]',
  'us-expats': 'bg-[#073B32] text-[#D6B36A] border-[#073B32]',
  'when-needed': 'bg-[#E6F0E9] text-[#064E3B] border-[#D3E0D7]',
  advisory: 'bg-[#064E3B] text-[#10B981] border-[#064E3B]',
};

export function ServiceCard({
  service,
  showStage = false,
  surface = 'white',
}: ServiceCardProps) {
  const Icon = GROUP_ICONS[service.groupId];
  const iconStyle = GROUP_ICON_STYLES[service.groupId];

  const cardBg = surface === 'ivory' ? 'bg-[#FAF7F0]' : 'bg-[#FFFFFF]';

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group flex flex-col justify-between h-full ${cardBg} border border-[#E2DBD0] rounded-xl p-6 sm:p-7 transition-all duration-150 hover:border-[#064E3B] hover:shadow-[0_18px_36px_-22px_rgba(7,59,50,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${iconStyle}`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="text-[12px] font-medium text-[#8D6E32]">
            {showStage ? service.stageLabel : service.codeLabel}
          </span>
        </div>

        <h3 className="font-display text-[19px] font-semibold text-[#073B32] leading-snug group-hover:text-[#064E3B] transition-colors">
          {service.name}
        </h3>
        <p className="mt-2.5 text-[14.5px] text-[#68756D] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E2DBD0] flex items-center justify-between text-[13px] font-semibold text-[#064E3B]">
        <span>View service</span>
        <ArrowUpRight
          className="w-4 h-4 text-[#8D6E32] group-hover:text-[#064E3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
