import { Link } from 'react-router-dom';
import { SITE } from '../data/siteData';

/**
 * Reusable Volt Athletics SVG Logo.
 *
 * HOW TO SWAP WITH YOUR OWN LOGO FILE:
 * Replace the inline <svg> block below with:
 *   <img src="/your-logo.svg" alt={SITE.businessName} className="h-9 w-auto" />
 * Keep dark/light variants by checking `variant === 'light'`.
 */
interface BrandLogoProps {
  variant?: 'dark' | 'light';
  linkTo?: string | null;
  className?: string;
}

export function BrandLogo({ variant = 'dark', linkTo = '/', className = '' }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#F7F8FC]' : 'text-[#0B0B10]';
  const dumbbellColor = variant === 'light' ? '#F7F8FC' : '#0B0B10';
  const tileBg = variant === 'light' ? '#17171F' : '#0B0B10';

  const mark = (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="12" fill={tileBg} />
        <path
          d="M11 23h7v18h-7zM46 23h7v18h-7zM18 29h28v6H18z"
          fill={variant === 'light' ? '#F7F8FC' : '#F7F8FC'}
          opacity={variant === 'light' ? '0.96' : '0.95'}
        />
        <path
          d="M35.5 11L21 35h9.5L26 53l16.5-25H33l2.5-17z"
          fill="#7C3AED"
        />
        <circle cx="32" cy="32" r="30.5" stroke={dumbbellColor} strokeOpacity="0.14" strokeWidth="1" />
      </svg>
      <span className={`font-display text-2xl font-extrabold uppercase tracking-[0.04em] leading-none ${textColor}`}>
        {SITE.businessName}
      </span>
    </span>
  );

  if (!linkTo) return mark;
  return (
    <Link to={linkTo} aria-label={`${SITE.businessName} Home`} className="inline-flex items-center focus-visible:rounded-lg">
      {mark}
    </Link>
  );
}
