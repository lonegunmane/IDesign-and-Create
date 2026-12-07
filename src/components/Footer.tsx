import {Link} from 'react-router-dom';
import {siteConfig} from '../config.js';
import {buildWhatsAppUrl, isConfigured} from '../utils/contact.ts';
import {SocialLinks} from './SocialLinks.tsx';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();
  const hasEmail = isConfigured(siteConfig.contact.email);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]"
            >
              {siteConfig.brandName}
            </Link>
            <p className="text-sm font-medium text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              WhatsApp:{' '}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-4 hover:underline tabular-nums"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3 text-sm">
            <Link
              to="/"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
            >
              Home
            </Link>
            <Link
              to="/services"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
            >
              Services
            </Link>
            <Link
              to="/services/graphic-design"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
            >
              Graphic Design
            </Link>
            <Link
              to="/about"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
            >
              Contact
            </Link>
          </nav>

          <div className="space-y-3">
            <SocialLinks />
            {hasEmail ? (
              <p className="text-sm text-[var(--text-muted)]">
                {siteConfig.contact.email}
              </p>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                Need a quotation? Message us on WhatsApp or use the{' '}
                <Link
                  to="/contact"
                  className="font-medium text-[var(--brand-green-text-light)] dark:text-[var(--brand-green)] hover:underline"
                >
                  Contact page
                </Link>
                .
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Graphic Design · Cybersecurity · Web &amp; IT Services</p>
        </div>
      </div>
    </footer>
  );
}
