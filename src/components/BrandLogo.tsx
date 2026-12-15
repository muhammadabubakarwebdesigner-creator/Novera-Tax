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
        className={`${markSize} shrink-0 transition-transform duration-200 group-hover:scale-[1.04]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`nvr-logo-grad-${variant}`}
            x1="10"
            y1="10"
            x2="26"
            y2="26"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#635BFF" />
            <stop offset="100%" stopColor="#9AA4FF" />
          </linearGradient>
        </defs>
        <rect
          width="36"
          height="36"
          rx="8"
          fill={isDarkSurface ? '#FFFFFF' : '#171B38'}
        />
        <path
          d="M10 26V10H14.2L21.8 20.6V10H26V26H21.8L14.2 15.4V26H10Z"
          fill={isDarkSurface ? '#171B38' : '#FFFFFF'}
        />
        <path
          d="M21.8 10H26V15L21.8 10Z"
          fill={`url(#nvr-logo-grad-${variant})`}
        />
        <rect x="10" y="23.2" width="4.2" height="2.8" fill="#48D6A0" />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-tight ${
          isDarkSurface ? 'text-white' : 'text-[#171B38]'
        }`}
      >
        Novera Tax
      </span>
    </Link>
  );
}
