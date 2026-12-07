import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {WhatsAppIcon} from '../components/SocialLinks.tsx';
import {siteConfig} from '../config.js';
import {buildServiceQuoteWhatsAppUrl} from '../utils/contact.ts';

export function About() {
  const {headline, lead, storyParagraphs, values} = siteConfig.about;
  const whatsappUrl = buildServiceQuoteWhatsAppUrl('Graphic Design & IT Services');

  return (
    <>
      <PageMeta
        title="About"
        description={`About ${siteConfig.brandName} — ${lead}`}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
              About {siteConfig.brandName}
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)] text-balance">
              {headline}
            </h1>
            <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
              {lead}
            </p>

            <div className="space-y-4 pt-2">
              {storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]" />
                <span>Get Quotation</span>
              </a>
            </div>
          </div>

          {/* Studio Values */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              How We Work
            </h2>
            <div className="space-y-4">
              {values.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-1.5"
                >
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    <span className="tabular-nums text-[var(--text-muted)] mr-2">
                      0{idx + 1}.
                    </span>
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
