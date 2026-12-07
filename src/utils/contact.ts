import {siteConfig} from '../config.js';

/**
 * Returns true when a config field is filled in (not empty and not starting with "TODO").
 */
export function isConfigured(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !trimmed.toUpperCase().startsWith('TODO');
}

/**
 * Sanitizes single-line user input before embedding in URLs.
 */
export function sanitizeInput(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multiline message while preserving line breaks cleanly.
 */
export function sanitizeMessage(value: string, maxLength = 1500): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates whether input looks like a valid email address or phone number.
 */
export function isValidContactInfo(value: string): boolean {
  const cleaned = value.trim();
  if (cleaned.length < 5) return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailRegex.test(cleaned)) return true;

  const digitsOnly = cleaned.replace(/[^\d]/g, '');
  const phoneCharsOnly = /^[+\d\s().-]+$/.test(cleaned);
  return phoneCharsOnly && digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

/**
 * Builds a WhatsApp quotation URL for a given service name or custom message.
 */
export function buildServiceQuoteWhatsAppUrl(serviceName?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = serviceName
    ? `Hello, I would like a quotation for ${serviceName}.`
    : siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a WhatsApp URL with custom message text.
 */
export function buildWhatsAppUrl(message?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = message?.trim() || siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a mailto: URL when email is configured. Returns null if empty or "TODO".
 */
export function buildMailtoUrl(subject?: string, body?: string): string | null {
  const email = siteConfig.contact.email;
  if (!isConfigured(email)) return null;

  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);

  const query = params.toString();
  return `mailto:${email.trim()}${query ? `?${query}` : ''}`;
}

/**
 * Returns a safe https:// URL when configured, or null if still "TODO".
 */
export function getSafeExternalUrl(value: string | undefined | null): string | null {
  if (!isConfigured(value)) return null;
  const trimmed = value!.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
