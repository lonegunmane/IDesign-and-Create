import {
  ArrowRight,
  Cpu,
  Globe,
  HardDriveDownload,
  Network,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {ServiceQuoteActions} from '../components/ServiceQuoteActions.tsx';
import {siteConfig} from '../config.js';

const secondaryIcons: Record<string, React.ComponentType<{className?: string}>> = {
  cybersecurity: ShieldCheck,
  'web-development': Globe,
  'software-installation': HardDriveDownload,
  'networking-equipment-setup': Network,
  'it-consultation': Cpu,
};

export function Services() {
  const {featured, secondary, sectionIntro} = siteConfig.services;

  return (
    <>
      <PageMeta
        title="Services"
        description={`Explore services from ${siteConfig.brandName}: Graphic Design, Cybersecurity, Web Development, Software Installation, Networking Equipment Setup, and IT Consultation.`}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]">
            Services
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {sectionIntro}
          </p>
        </div>

        {/* Clean Grid Layout with Graphic Design as largest/most prominent card */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Prominent Featured Card: Graphic Design */}
          <article className="relative md:col-span-2 lg:col-span-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 transition-all duration-200 hover:border-[var(--brand-green)]">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                  <Palette className="w-4 h-4" aria-hidden="true" />
                  <span>Main Studio Service</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  <Link
                    to="/services/graphic-design"
                    className="after:absolute after:inset-0 focus:outline-none"
                  >
                    {featured.title}
                  </Link>
                </h2>

                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  {featured.summary}
                </p>

                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {featured.description}
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                    <span>View Graphic Design Sub-Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="pt-2">
                  <ServiceQuoteActions serviceName={featured.title} />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[#0A2533] p-6 text-[#F2F6F8] space-y-4">
                <p className="text-xs font-semibold text-[var(--brand-green)]">
                  Included Sub-Services
                </p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#C6D5DC]">
                  {siteConfig.graphicDesignSubServices.map((sub) => (
                    <li key={sub.id} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--brand-green)] shrink-0"
                      />
                      <span>{sub.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Secondary Services Grid Cards */}
          {secondary.map((service, index) => {
            const Icon = secondaryIcons[service.id] ?? Cpu;
            return (
              <article
                key={service.id}
                className="relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-green)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                      0{index + 2}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {service.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-3">
                  <ServiceQuoteActions serviceName={service.title} compact />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
