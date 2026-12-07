import {siteConfig} from '../config.js';
import {buildWhatsAppUrl} from '../utils/contact.ts';
import {WhatsAppIcon} from './SocialLinks.tsx';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brandName} on WhatsApp`}
      title={`WhatsApp ${siteConfig.contact.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[var(--brand-green)] text-[#0A2533] shadow-lg hover:bg-[var(--brand-green-hover)] transition-transform duration-150 hover:-translate-y-0.5"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
