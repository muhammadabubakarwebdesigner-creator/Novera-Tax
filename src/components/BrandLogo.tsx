import {Link} from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({variant = 'light', size = 'md'}: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';
  const markSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
      aria-label="Novera Tax Home"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0 transition-transform duration-150 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="6"
          fill={isDarkSurface ? '#FAF7F0' : '#073B32'}
        />
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4.5"
          stroke="#D6B36A"
          strokeOpacity={isDarkSurface ? '0.6' : '0.45'}
          strokeWidth="0.9"
        />
        <path
          d="M10.5 25.5V10.5H14.2L21.8 20.6V10.5H25.5V25.5H21.8L14.2 15.4V25.5H10.5Z"
          fill={isDarkSurface ? '#073B32' : '#FAF7F0'}
        />
        <path d="M21.8 10.5H25.5V15L21.8 10.5Z" fill="#D6B36A" />
        <rect x="10.5" y="23" width="3.7" height="2.5" fill="#10B981" />
      </svg>
      <span
        className={`font-display text-[18px] font-semibold tracking-[-0.015em] whitespace-nowrap shrink-0 ${
          isDarkSurface ? 'text-[#FAF7F0]' : 'text-[#073B32]'
        }`}
      >
        Novera Tax
      </span>
    </Link>
  );
}
