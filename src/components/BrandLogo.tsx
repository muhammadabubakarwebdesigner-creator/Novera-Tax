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
        <rect
          width="36"
          height="36"
          rx="8"
          fill={isDarkSurface ? '#FFFFFF' : '#0E1F3D'}
        />
        <path
          d="M10 26V10H14.2L21.8 20.6V10H26V26H21.8L14.2 15.4V26H10Z"
          fill={isDarkSurface ? '#0E1F3D' : '#FFFFFF'}
        />
        <path d="M21.8 10H26V14.5L21.8 10Z" fill="#14B8A6" />
        <rect x="10" y="23.5" width="4.2" height="2.5" fill="#2563EB" />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-tight ${
          isDarkSurface ? 'text-white' : 'text-[#0E1F3D]'
        }`}
      >
        Novera Tax
      </span>
    </Link>
  );
}
