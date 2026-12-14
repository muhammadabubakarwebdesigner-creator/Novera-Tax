import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ReactNode} from 'react';

interface PrimaryButtonProps {
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  children: ReactNode;
  variant?: 'navy' | 'teal' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function PrimaryButton({
  to,
  onClick,
  type = 'button',
  children,
  variant = 'teal',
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
    navy: 'bg-[#0E1F3D] text-white hover:bg-[#162E57] border border-[#0E1F3D] shadow-[0_6px_18px_-8px_rgba(14,31,61,0.45)]',
    teal: 'bg-[#0A7B70] text-white hover:bg-[#08665D] border border-[#0A7B70] shadow-[0_8px_22px_-8px_rgba(10,123,112,0.5)] font-semibold',
    outline:
      'bg-white text-[#0E1F3D] hover:bg-[#EFF6FF] border border-[#DCE4EE] hover:border-[#2563EB]/45',
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-150 group focus-visible:outline-2 focus-visible:outline-offset-2 ${sizeStyles} ${variantStyles} ${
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
      <Link to={to} className={baseClass}>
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
