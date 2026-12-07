import {
  ArrowLeft,
  BookOpen,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Layers,
  PenTool,
  Share2,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {ServiceQuoteActions} from '../components/ServiceQuoteActions.tsx';
import {siteConfig} from '../config.js';

const subServiceIcons: Record<string, React.ComponentType<{className?: string}>> = {
  logos: PenTool,
  'business-cards': CreditCard,
  flyers: Layers,
  brochures: BookOpen,
  'receipt-books': FileSpreadsheet,
  posters: ImageIcon,
  'company-profiles': FileText,
  'social-media-graphics': Share2,
};

export function GraphicDesign() {
  return (
    <>
      <PageMeta
        title="Graphic Design Services"
        description={`Graphic Design services from ${siteConfig.brandName}: Logos, Business Cards, Flyers, Brochures, Receipt Books, Posters, Company Profiles, and Social Media Graphics.`}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>
        </div>

        <div className="rounded-2xl bg-[#0A2533] p-6 sm:p-10 text-[#F2F6F8] border border-white/10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[var(--brand-green)]">
              Core Studio Discipline
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-balance">
              Graphic Design
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#C6D5DC]">
              {siteConfig.services.featured.description}
            </p>
            <div className="pt-2">
              <ServiceQuoteActions serviceName="Graphic Design (Full Package)" />
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-2">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Graphic Design Sub-Services
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Choose any item below to request a custom quotation via WhatsApp or email.
          </p>
        </div>

        {/* Sub-Services Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.graphicDesignSubServices.map((sub) => {
            const Icon = subServiceIcons[sub.id] ?? PenTool;
            return (
              <article
                key={sub.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-green)]"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {sub.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sub.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-subtle)]">
                  <ServiceQuoteActions serviceName={sub.title} compact />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
