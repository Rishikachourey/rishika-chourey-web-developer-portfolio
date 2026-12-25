import type {
  ContactFormErrors,
  ContactFormValues,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

/**
 * Ensures external URLs use http/https and never allow unsafe schemes like javascript:.
 */
export function normalizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^[a-z][a-z0-9+.-]*:/i.test(trimmed)
      ? ''
      : `https://${trimmed}`;

  if (!withProtocol) return '#';

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}

/**
 * Formats a URL into a clean readable domain + path for browser mockups.
 */
export function formatDisplayUrl(raw: string): string {
  const normalized = normalizeExternalUrl(raw);
  if (normalized === '#') return raw.trim() || 'website.com';
  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.replace(/^www\./i, '');
    const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
    return `${host}${path}`;
  } catch {
    return raw.trim();
  }
}

/**
 * Sanitizes a phone number into digits (preserving leading + when desired).
 */
export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Builds a direct tel: href from a user-editable phone string.
 */
export function buildTelHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = sanitizePhoneDigits(trimmed);
  if (!digits) return '#';
  const hasPlus = trimmed.startsWith('+');
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

/**
 * Builds a direct WhatsApp chat URL with pre-filled encoded message.
 */
export function buildWhatsAppHref(whatsappNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  if (!digits) return '#';
  const encoded = encodeURIComponent(message.trim());
  return encoded
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/${digits}`;
}

/**
 * Builds a mailto: URL with encoded subject and body.
 */
export function buildMailtoHref(email: string, subject: string, body: string): string {
  const cleanEmail = email.trim();
  if (!cleanEmail) return '#';
  const params = new URLSearchParams();
  if (subject.trim()) params.set('subject', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  const qs = params.toString();
  // URLSearchParams encodes spaces as '+', convert to %20 for mail clients
  const safeQs = qs.replace(/\+/g, '%20');
  return safeQs ? `mailto:${cleanEmail}?${safeQs}` : `mailto:${cleanEmail}`;
}

/**
 * Formats an inquiry submission into a clean WhatsApp/Email message body.
 */
export function formatInquiryMessage(values: ContactFormValues, ownerName: string): string {
  const lines = [
    `Hi ${ownerName || 'there'},`,
    '',
    `I would like to discuss a project: ${values.service || 'Web Development'}.`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.phone.trim()) {
    lines.push(`Phone/WhatsApp: ${values.phone.trim()}`);
  }
  if (values.budget.trim()) {
    lines.push(`Estimated Budget: ${values.budget.trim()}`);
  }
  lines.push('', 'Project Details:', values.message.trim());
  return lines.join('\n');
}

/**
 * Validates the client contact inquiry form.
 */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const email = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = values.phone.trim();
  if (phone && sanitizePhoneDigits(phone).length < 7) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your website (at least 10 characters).';
  }

  return errors;
}

/**
 * Filters projects by active category tab.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

/**
 * Validates imported portfolio JSON and returns normalized PortfolioData or null.
 */
export function parsePortfolioJson(rawJson: string): PortfolioData | null {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;

    const candidate = parsed as Partial<PortfolioData>;
    if (!candidate.profile || typeof candidate.profile !== 'object') return null;
    if (typeof candidate.profile.name !== 'string' || !candidate.profile.name.trim()) return null;
    if (typeof candidate.profile.email !== 'string') return null;
    if (!Array.isArray(candidate.projects)) return null;
    if (!Array.isArray(candidate.services)) return null;
    if (!Array.isArray(candidate.skills)) return null;

    const validProjects = candidate.projects.every(
      (p) =>
        p &&
        typeof p === 'object' &&
        typeof p.id === 'string' &&
        typeof p.title === 'string' &&
        typeof p.url === 'string'
    );
    if (!validProjects) return null;

    return {
      profile: { ...candidate.profile },
      projects: candidate.projects.map((p) => ({
        ...p,
        techStack: Array.isArray(p.techStack) ? p.techStack : [],
        highlights: Array.isArray(p.highlights) ? p.highlights : [],
      })),
      services: candidate.services,
      skills: candidate.skills,
    };
  } catch {
    return null;
  }
}

/**
 * Generates a simple URL-safe slug id.
 */
export function createItemId(prefix: string, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  const stamp = Date.now().toString(36).slice(-4);
  return `${prefix}-${slug || 'item'}-${stamp}`;
}
