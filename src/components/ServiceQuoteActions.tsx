import {Mail} from 'lucide-react';
import {Link} from 'react-router-dom';
import {buildMailtoUrl, buildServiceQuoteWhatsAppUrl} from '../utils/contact.ts';
import {WhatsAppIcon} from './SocialLinks.tsx';

interface ServiceQuoteActionsProps {
  serviceName: string;
  compact?: boolean;
}

export function ServiceQuoteActions({
  serviceName,
  compact = false,
}: ServiceQuoteActionsProps) {
  const whatsappHref = buildServiceQuoteWhatsAppUrl(serviceName);
  const mailtoHref = buildMailtoUrl(
    `Quotation Request: ${serviceName}`,
    `Hello,\n\nI would like a quotation for ${serviceName}.\n`
  );

  return (
    <div className="relative z-10 flex flex-wrap items-center gap-2.5">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--brand-green)] text-[#0A2533] font-semibold hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'h-10 px-4 text-xs' : 'h-11 px-5 text-sm'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>Get Quotation</span>
      </a>

      {mailtoHref ? (
        <a
          href={mailtoHref}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-medium hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'h-10 px-3.5 text-xs' : 'h-11 px-4 text-sm'
          }`}
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Email Quote</span>
        </a>
      ) : (
        <Link
          to={`/contact?service=${encodeURIComponent(serviceName)}&channel=email`}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-medium hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'h-10 px-3.5 text-xs' : 'h-11 px-4 text-sm'
          }`}
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Email Quote</span>
        </Link>
      )}
    </div>
  );
}
