import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ReactNode} from 'react';

interface PrimaryButtonProps {
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  children: ReactNode;
  variant?: 'violet' | 'navy' | 'mint' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function PrimaryButton({
  to,
  onClick,
  type = 'button',
  children,
  variant = 'violet',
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
    violet:
      'bg-[#635BFF] text-white hover:bg-[#5046E5] border border-[#635BFF] shadow-[0_8px_22px_-8px_rgba(99,91,255,0.52)] hover:shadow-[0_12px_26px_-8px_rgba(99,91,255,0.62)] font-semibold',
    navy: 'bg-[#171B38] text-white hover:bg-[#232952] border border-[#171B38] shadow-[0_8px_20px_-8px_rgba(23,27,56,0.4)] font-semibold',
    mint: 'bg-[#48D6A0] text-[#171B38] hover:bg-[#39C590] border border-[#48D6A0] shadow-[0_8px_20px_-8px_rgba(72,214,160,0.45)] font-semibold',
    outline:
      'bg-white text-[#171B38] hover:bg-[#F4F1FF] border border-[#E7E9F0] hover:border-[#8C96FF] font-medium',
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 group focus-visible:outline-2 focus-visible:outline-offset-2 ${sizeStyles} ${variantStyles} ${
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
