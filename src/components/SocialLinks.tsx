import {Mail} from 'lucide-react';
import {siteConfig} from '../config.js';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getSafeExternalUrl,
} from '../utils/contact.ts';

export function WhatsAppIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.58-5.17A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 9.2c.2-.4.5-.4.8-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.1.2-.2.4 0 .6.4.8 1.2 1.6 2 2 .2.1.4.1.6 0l.7-.5c.2-.1.4-.1.6 0l1.5.7c.3.1.4.3.4.5v.4c0 .4-.3.8-.7 1-.7.3-1.7.4-3-.1-1.6-.6-3.4-2.3-4.2-3.9-.6-1.2-.6-2.2-.3-3Z" />
    </svg>
  );
}

export function InstagramIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function TikTokIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

interface SocialLinksProps {
  showLabels?: boolean;
  showPlaceholders?: boolean;
  className?: string;
}

export function SocialLinks({
  showLabels = false,
  showPlaceholders = false,
  className = '',
}: SocialLinksProps) {
  const whatsappUrl = buildWhatsAppUrl();
  const instagramUrl = getSafeExternalUrl(siteConfig.socials.instagram);
  const facebookUrl = getSafeExternalUrl(siteConfig.socials.facebook);
  const tiktokUrl = getSafeExternalUrl(siteConfig.socials.tiktok);
  const mailtoUrl = buildMailtoUrl(`Quotation Inquiry — ${siteConfig.brandName}`);

  const channels = [
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      href: whatsappUrl,
      external: true,
      icon: WhatsAppIcon,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      href: instagramUrl,
      external: true,
      icon: InstagramIcon,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      href: facebookUrl,
      external: true,
      icon: FacebookIcon,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      href: tiktokUrl,
      external: true,
      icon: TikTokIcon,
    },
    ...(mailtoUrl
      ? [
          {
            key: 'email',
            label: 'Email',
            href: mailtoUrl,
            external: false,
            icon: Mail,
          },
        ]
      : []),
  ];

  const visibleChannels = showPlaceholders
    ? channels
    : channels.filter((c) => Boolean(c.href));

  if (visibleChannels.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {visibleChannels.map((item) => {
        const Icon = item.icon;

        if (!item.href) {
          return (
            <span
              key={item.key}
              title={`${item.label} link placeholder — add URL in src/config.js`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-medium text-[var(--text-muted)] whitespace-nowrap shrink-0"
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              <span aria-hidden="true">·</span>
              <span>Link pending</span>
            </span>
          );
        }

        return (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            {...(item.external
              ? {target: '_blank', rel: 'noopener noreferrer'}
              : {})}
            className={
              showLabels
                ? 'inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0'
                : 'inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors'
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            {showLabels && <span>{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
