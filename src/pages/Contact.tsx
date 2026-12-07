import {Check, Copy, Mail} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {PageMeta} from '../components/PageMeta.tsx';
import {SocialLinks, WhatsAppIcon} from '../components/SocialLinks.tsx';
import {siteConfig} from '../config.js';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  isConfigured,
  isValidContactInfo,
  sanitizeInput,
  sanitizeMessage,
} from '../utils/contact.ts';

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

interface SubmittedPayload {
  channel: 'whatsapp' | 'email';
  formattedText: string;
  whatsappHref: string;
  mailtoHref: string | null;
}

export function Contact() {
  const [searchParams] = useSearchParams();

  const serviceOptions = useMemo(() => {
    return [
      siteConfig.services.featured.title,
      ...siteConfig.graphicDesignSubServices.map(
        (sub) => `Graphic Design — ${sub.title}`
      ),
      ...siteConfig.services.secondary.map((s) => s.title),
      'General Quotation Request',
    ];
  }, []);

  const initialService = useMemo(() => {
    const requested = searchParams.get('service');
    if (!requested) return siteConfig.services.featured.title;

    if (serviceOptions.includes(requested)) {
      return requested;
    }

    const subMatch = `Graphic Design — ${requested}`;
    if (serviceOptions.includes(subMatch)) {
      return subMatch;
    }

    return siteConfig.services.featured.title;
  }, [searchParams, serviceOptions]);

  const preferredChannel =
    searchParams.get('channel') === 'email' ? 'email' : 'whatsapp';

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [copied, setCopied] = useState(false);

  const actionAnchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello, I would like a quotation for your services.'
  );
  const directMailtoUrl = buildMailtoUrl(
    `Quotation Request — ${siteConfig.brandName}`,
    'Hello,\n\nI would like a quotation for:\n'
  );
  const hasEmail = isConfigured(siteConfig.contact.email);

  const submitQuotation = (channel: 'whatsapp' | 'email') => {
    const cleanName = sanitizeInput(name, 100);
    const cleanContact = sanitizeInput(contact, 120);
    const cleanService = sanitizeInput(service, 100);
    const cleanMessage = sanitizeMessage(message, 1500);

    const nextErrors: FormErrors = {};
    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidContactInfo(cleanContact)) {
      nextErrors.contact =
        'Please enter a valid phone number or email address.';
    }
    if (cleanMessage.length < 6) {
      nextErrors.message =
        'Please briefly describe what you need a quotation for.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCopied(false);

    const formattedText = [
      `Hello, I would like a quotation for ${cleanService}.`,
      '',
      `Name: ${cleanName}`,
      `Contact: ${cleanContact}`,
      '',
      'Details:',
      cleanMessage,
    ].join('\n');

    const whatsappHref = buildWhatsAppUrl(formattedText);
    const mailtoHref = buildMailtoUrl(
      `Quotation Request: ${cleanService}`,
      formattedText
    );

    setSubmitted({
      channel,
      formattedText,
      whatsappHref,
      mailtoHref,
    });

    const targetHref = channel === 'email' ? mailtoHref : whatsappHref;
    if (targetHref && actionAnchorRef.current) {
      actionAnchorRef.current.href = targetHref;
      if (channel === 'whatsapp') {
        actionAnchorRef.current.target = '_blank';
        actionAnchorRef.current.rel = 'noopener noreferrer';
      } else {
        actionAnchorRef.current.removeAttribute('target');
        actionAnchorRef.current.removeAttribute('rel');
      }
      actionAnchorRef.current.click();
    }
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuotation(preferredChannel);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description={`Request a quotation from ${siteConfig.brandName} via WhatsApp (${siteConfig.contact.whatsappDisplay}), email, or our inquiry form.`}
      />

      {/* Hidden anchor used to trigger WhatsApp or mailto cleanly without window.open */}
      <a ref={actionAnchorRef} className="hidden" aria-hidden="true" tabIndex={-1}>
        Open Quotation Channel
      </a>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]">
            Contact &amp; Quotations
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Request a custom quotation directly on WhatsApp or by email. Tell us what you need designed, built, or set up and we will respond promptly.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0A2533] p-6 text-[#F2F6F8] border border-white/10 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--brand-green)]">
                  Fastest Quotation Channel
                </p>
                <h2 className="font-display text-xl font-bold">
                  WhatsApp: <span className="tabular-nums">{siteConfig.contact.whatsappDisplay}</span>
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#C6D5DC]">
                Tap below to open WhatsApp with a pre-filled quotation request for graphic design or technical services.
              </p>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp {siteConfig.contact.whatsappDisplay}</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Email &amp; Social Media
              </h2>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Email Quotations
                </p>
                {hasEmail && directMailtoUrl ? (
                  <a
                    href={directMailtoUrl}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand-green-text-light)] dark:hover:text-[var(--brand-green)] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                ) : (
                  <p className="text-sm text-[var(--text-secondary)]">
                    Email address placeholder — add your email in{' '}
                    <code className="text-xs">/src/config.js</code>, or prepare an email quote using the form.
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Social Profiles (Instagram, Facebook, TikTok)
                </p>
                <SocialLinks showLabels showPlaceholders />
              </div>
            </div>
          </div>

          {/* Quotation Request Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Request a Quotation
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Fill in your project specifications and choose WhatsApp or Email to send your request.
            </p>

            <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  placeholder="Full name or company name"
                  className="w-full h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-green)] focus:outline-none"
                />
                {errors.name && (
                  <p
                    id="error-name"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="contact-info"
                    name="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? 'error-contact' : undefined}
                    placeholder="Phone number or email address"
                    className="w-full h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-green)] focus:outline-none"
                  />
                  {errors.contact && (
                    <p
                      id="error-contact"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Service for Quotation
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--brand-green)] focus:outline-none"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Project Specifications
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Include quantities, dimensions, timeline, or technical details for an accurate quotation..."
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-green)] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => submitQuotation('whatsapp')}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-sm font-semibold hover:bg-[var(--brand-green-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Get Quotation on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => submitQuotation('email')}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Request Quote via Email</span>
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-[var(--brand-green)]/50 bg-[var(--bg-canvas)] p-5 space-y-4"
              >
                <div className="space-y-1">
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    Quotation request prepared
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {submitted.channel === 'whatsapp'
                      ? 'WhatsApp should open with your pre-filled quotation request. You can also reopen it or copy the text below.'
                      : submitted.mailtoHref
                        ? 'Your email client should open with this quotation request pre-filled.'
                        : 'Set your company email in /src/config.js to launch email directly, or copy your quotation message below and send via WhatsApp.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={submitted.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--brand-green)] text-[#0A2533] text-xs font-semibold hover:bg-[var(--brand-green-hover)] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                  {submitted.mailtoHref && (
                    <a
                      href={submitted.mailtoHref}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand-green)] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-[var(--brand-green)]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Quotation Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
