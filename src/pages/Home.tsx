import {
  ArrowRight,
  Cpu,
  Globe,
  HardDriveDownload,
  Mail,
  Network,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {ServiceQuoteActions} from '../components/ServiceQuoteActions.tsx';
import {WhatsAppIcon} from '../components/SocialLinks.tsx';
import {siteConfig} from '../config.js';
import {buildMailtoUrl, buildServiceQuoteWhatsAppUrl} from '../utils/contact.ts';

function HeroComposition() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0A2533] p-6 sm:p-8 text-[#F2F6F8] shadow-sm">
      <svg
        viewBox="0 0 460 360"
        className="w-full h-auto"
        role="img"
        aria-label="Geometric creative and technical studio motif representing graphic design, web architecture, and security"
      >
        <defs>
          <pattern
            id="hero-studio-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#3FA37A"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="460" height="360" rx="12" fill="#0A2533" />
        <rect width="460" height="360" rx="12" fill="url(#hero-studio-grid)" />

        {/* Left design sheet */}
        <rect
          x="28"
          y="28"
          width="252"
          height="304"
          rx="10"
          fill="#0F3142"
          stroke="#3FA37A"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <rect x="48" y="52" width="104" height="10" rx="3" fill="#3FA37A" />
        <rect x="48" y="76" width="186" height="22" rx="4" fill="#F2F6F8" />
        <rect x="48" y="108" width="138" height="16" rx="4" fill="#C6D5DC" opacity="0.65" />

        {/* Emblem geometry */}
        <rect x="48" y="148" width="212" height="158" rx="8" fill="#0A2533" />
        <circle cx="154" cy="227" r="52" fill="none" stroke="#0F4C5C" strokeWidth="2" />
        <polygon
          points="154,185 196,227 154,269 112,227"
          fill="#0F4C5C"
          stroke="#3FA37A"
          strokeWidth="2.5"
        />
        <circle cx="154" cy="227" r="12" fill="#3FA37A" />

        {/* Top right swatch & print module */}
        <rect x="300" y="28" width="132" height="144" rx="10" fill="#0F4C5C" />
        <rect x="318" y="48" width="96" height="44" rx="6" fill="#0A2533" />
        <rect x="318" y="102" width="44" height="48" rx="6" fill="#3FA37A" />
        <rect x="370" y="102" width="44" height="48" rx="6" fill="#F6F8F9" />

        {/* Bottom right security & web shield module */}
        <rect x="300" y="188" width="132" height="144" rx="10" fill="#F6F8F9" />
        <path
          d="M366 214 L396 226 V252 C396 271 383 287 366 294 C349 287 336 271 336 252 V226 Z"
          fill="#0A2533"
        />
        <path
          d="M356 253 L363 260 L377 245"
          fill="none"
          stroke="#3FA37A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="326" y="306" width="80" height="8" rx="3" fill="#0F4C5C" opacity="0.35" />
      </svg>
    </div>
  );
}

const serviceIcons: Record<string, React.ComponentType<{className?: string}>> = {
  cybersecurity: ShieldCheck,
  'web-development': Globe,
  'software-installation': HardDriveDownload,
  'networking-equipment-setup': Network,
  'it-consultation': Cpu,
};

export function Home() {
  const heroWhatsAppUrl = buildServiceQuoteWhatsAppUrl(
    'Graphic Design & IT Services'
  );
  const heroEmailUrl = buildMailtoUrl(
    `Quotation Request — ${siteConfig.brandName}`,
    'Hello,\n\nI would like a quotation for your services.\n'
  );

  return (
    <>
      <PageMeta
        title={`${siteConfig.brandName} — ${siteConfig.tagline}`}
        description={`${siteConfig.brandName}: ${siteConfig.heroIntro}`}
      />

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7 space-y-6 animate-studio-in">
            <p className="text-sm font-semibold tracking-wide text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
              {siteConfig.tagline}
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] text-balance">
              {siteConfig.brandName}
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Get Quotation</span>
              </a>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              {heroEmailUrl ? (
                <a
                  href={heroEmailUrl}
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-lg text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Quote</span>
                </a>
              ) : (
                <Link
                  to="/contact?channel=email"
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-lg text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Quote</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroComposition />
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section
        aria-labelledby="home-services-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="space-y-1.5 max-w-2xl">
              <h2
                id="home-services-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
              >
                What We Do
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                {siteConfig.services.sectionIntro}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Largest / Prominent Card: Graphic Design */}
            <article className="relative md:col-span-2 lg:col-span-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 transition-colors hover:border-[var(--brand-green)]">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                    <Palette className="w-4 h-4" aria-hidden="true" />
                    <span>Primary Focus</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    <Link
                      to="/services/graphic-design"
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {siteConfig.services.featured.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                    {siteConfig.services.featured.description}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    {siteConfig.services.featured.highlights.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                    <span>Open Graphic Design Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <ServiceQuoteActions
                    serviceName={siteConfig.services.featured.title}
                  />
                </div>
              </div>
            </article>

            {/* Secondary Services */}
            {siteConfig.services.secondary.map((service) => {
              const Icon = serviceIcons[service.id] ?? Cpu;
              return (
                <article
                  key={service.id}
                  className="relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-green)]"
                >
                  <div className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[var(--border-subtle)]">
                    <ServiceQuoteActions serviceName={service.title} compact />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section
        aria-labelledby="workflow-heading"
        className="border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <h2
              id="workflow-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              How Quotations Work
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Every project is quoted based on your exact requirements—clear, tailored, and free of guesswork.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.workflow.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5"
              >
                <p className="font-display text-sm font-bold tabular-nums text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                  {item.step}
                </p>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0A2533] px-6 py-12 text-[#F2F6F8] sm:px-12 sm:py-14 border border-white/10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3 max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                  Ready to request a quotation?
                </h2>
                <p className="text-sm sm:text-base text-[#C6D5DC]">
                  Message {siteConfig.brandName} directly on WhatsApp ({siteConfig.contact.whatsappDisplay}) or send your brief by email.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Get Quotation on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-white/25 bg-[#0F4C5C]/50 text-sm font-semibold text-white hover:bg-[#0F4C5C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
