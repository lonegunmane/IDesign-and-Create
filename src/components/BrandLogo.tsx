import {useState} from 'react';
import {siteConfig} from '../config.js';

interface BrandLogoProps {
  className?: string;
}

/**
 * Loads /public/logo.png directly without modifying or redrawing it.
 * Falls back cleanly to a styled text wordmark if /public/logo.png is missing.
 */
export function BrandLogo({className = ''}: BrandLogoProps) {
  const [logoLoaded, setLogoLoaded] = useState(true);

  if (!logoLoaded) {
    return (
      <span
        className={`font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 text-[var(--text-primary)] ${className}`}
      >
        {siteConfig.brandName}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/logo.png"
        alt={siteConfig.brandName}
        referrerPolicy="no-referrer"
        onError={() => setLogoLoaded(false)}
        className="h-9 w-auto max-w-[190px] object-contain"
      />
    </span>
  );
}
