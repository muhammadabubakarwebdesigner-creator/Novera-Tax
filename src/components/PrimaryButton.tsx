import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ReactNode} from 'react';

interface PrimaryButtonProps {
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  children: ReactNode;
  variant?: 'jade' | 'emerald' | 'forest' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function PrimaryButton({
  to,
  onClick,
  type = 'button',
  children,
  variant = 'jade',
  size = 'md',
  className = '',
  disabled = false,
}: PrimaryButtonProps) {
  const sizeStyles = {
    sm: 'px-4 py-2 text-[13px] min-h-[38px]',
    md: 'px-5 py-2.5 text-[14px] min-h-[44px]',
    lg: 'px-6 py-3 text-[15px] min-h-[48px]',
  }[size];

  const variantStyles = {
    jade: 'bg-[#10B981] text-[#073B32] hover:bg-[#0EA572] border border-[#10B981] shadow-[0_8px_20px_-8px_rgba(16,185,129,0.5)] font-semibold',
    emerald:
      'bg-[#064E3B] text-[#FAF7F0] hover:bg-[#073B32] border border-[#D6B36A]/35 shadow-[0_10px_24px_-12px_rgba(6,78,59,0.45)] font-semibold',
    forest:
      'bg-[#073B32] text-[#FAF7F0] hover:bg-[#064E3B] border border-[#D6B36A]/45 font-semibold',
    outline:
      'bg-transparent text-[#073B32] hover:bg-[#E6F0E9] border border-[#064E3B]/25 hover:border-[#064E3B]/60 font-semibold',
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-md whitespace-nowrap shrink-0 transition-all duration-150 group focus-visible:outline-2 focus-visible:outline-offset-2 ${sizeStyles} ${variantStyles} ${
    disabled ? 'opacity-60 cursor-not-allowed' : ''
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight
        className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
    >
      {content}
    </button>
  );
}
