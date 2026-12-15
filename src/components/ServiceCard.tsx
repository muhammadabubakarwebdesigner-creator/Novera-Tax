import {Link} from 'react-router-dom';
import {
  ArrowRight,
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
}

const GROUP_ACCENTS: Record<
  ServiceGroupId,
  {iconBg: string; iconColor: string; hoverBorder: string}
> = {
  'before-you-start': {
    iconBg: 'bg-[#F4F1FF] border-[#8C96FF]/35',
    iconColor: 'text-[#635BFF]',
    hoverBorder: 'hover:border-[#635BFF]',
  },
  'set-up': {
    iconBg: 'bg-[#EEF3FF] border-[#8C96FF]/35',
    iconColor: 'text-[#635BFF]',
    hoverBorder: 'hover:border-[#635BFF]',
  },
  'every-year': {
    iconBg: 'bg-[#E8F8F1] border-[#48D6A0]/45',
    iconColor: 'text-[#0F7652]',
    hoverBorder: 'hover:border-[#48D6A0]',
  },
  bookkeeping: {
    iconBg: 'bg-[#F4F1FF] border-[#8C96FF]/35',
    iconColor: 'text-[#635BFF]',
    hoverBorder: 'hover:border-[#635BFF]',
  },
  ongoing: {
    iconBg: 'bg-[#E8F8F1] border-[#48D6A0]/45',
    iconColor: 'text-[#0F7652]',
    hoverBorder: 'hover:border-[#48D6A0]',
  },
  'us-expats': {
    iconBg: 'bg-[#EEF3FF] border-[#8C96FF]/35',
    iconColor: 'text-[#635BFF]',
    hoverBorder: 'hover:border-[#635BFF]',
  },
  'when-needed': {
    iconBg: 'bg-[#FFF9F0] border-[#E7E9F0]',
    iconColor: 'text-[#171B38]',
    hoverBorder: 'hover:border-[#8C96FF]',
  },
  advisory: {
    iconBg: 'bg-[#171B38] border-[#171B38]',
    iconColor: 'text-[#48D6A0]',
    hoverBorder: 'hover:border-[#635BFF]',
  },
};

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

export function ServiceCard({service, showStage = false}: ServiceCardProps) {
  const accent = GROUP_ACCENTS[service.groupId];
  const Icon = GROUP_ICONS[service.groupId];

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group flex flex-col justify-between h-full bg-white border border-[#E7E9F0] rounded-xl p-6 sm:p-7 transition-all duration-200 ${accent.hoverBorder} hover:shadow-[0_16px_34px_-18px_rgba(99,91,255,0.26)] focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div
            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${accent.iconBg} ${accent.iconColor}`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          {showStage && (
            <p className="text-[12px] font-semibold text-[#635BFF]">
              {service.stageLabel}
            </p>
          )}
        </div>

        <h3 className="font-display text-[18px] font-semibold text-[#171B38] leading-snug group-hover:text-[#635BFF] transition-colors">
          {service.name}
        </h3>
        <p className="mt-3 text-[14.5px] text-[#626B80] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E7E9F0] flex items-center justify-between text-[13.5px] font-semibold text-[#171B38] group-hover:text-[#635BFF] transition-colors">
        <span>View service</span>
        <ArrowRight
          className="w-4 h-4 text-[#635BFF] group-hover:translate-x-1 transition-transform duration-150"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
