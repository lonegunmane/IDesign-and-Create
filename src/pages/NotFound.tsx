import {ArrowLeft} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {siteConfig} from '../config.js';

export function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description={`The requested page could not be found on ${siteConfig.brandName}.`}
      />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-12 space-y-5">
          <p className="font-display text-5xl font-bold tabular-nums text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
            404
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Page not found
          </h1>
          <p className="max-w-lg text-base text-[var(--text-secondary)]">
            The link you followed may be outdated or moved. Return to the home page or browse our services.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center h-11 px-5 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
