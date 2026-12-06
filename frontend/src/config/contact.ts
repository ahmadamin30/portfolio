export const CONTACT_CONFIG = {
  email: 'ahmadalamin615@gmail.com',
  phoneDisplay: '+90 534 584 5383',
  phoneLocalDisplay: '0534 584 5383',
  phoneHref: 'tel:+905345845383',
  whatsappNumber: '905345845383',
  whatsappBaseUrl: 'https://wa.me/905345845383',
  socials: {
    linkedin: 'https://www.linkedin.com/in/ahmad-alamin-552343403/',
    github: 'https://github.com/ahmadamin30',
  },
} as const;

const LEGACY_PLACEHOLDERS = new Set<string>([
  'contact@advax.dev',
  'developer@example.com',
  'https://github.com/advax',
  'https://linkedin.com/in/ahmad-alamin',
]);

export function resolveRealContactValue(
  candidate: string | null | undefined,
  fallback: string
): string {
  const trimmed = candidate?.trim();
  if (!trimmed || LEGACY_PLACEHOLDERS.has(trimmed.toLowerCase())) {
    return fallback;
  }
  return trimmed;
}

export function normalizeWhatsAppNumber(
  candidate: string | null | undefined
): string {
  const digits = (candidate ?? '').replace(/\D/g, '');
  if (digits.length >= 7) {
    return digits;
  }
  return CONTACT_CONFIG.whatsappNumber;
}

export function buildPhoneHref(phoneDisplay: string | null | undefined): string {
  const cleaned = (phoneDisplay ?? '').replace(/[^\d+]/g, '');
  if (cleaned.length >= 7) {
    return `tel:${cleaned}`;
  }
  return CONTACT_CONFIG.phoneHref;
}

export function buildWhatsAppUrl(
  message?: string,
  whatsappNumber?: string | null
): string {
  const targetNumber = normalizeWhatsAppNumber(whatsappNumber);
  const baseUrl = `https://wa.me/${targetNumber}`;
  const trimmed = message?.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export function buildMailtoUrl(
  email: string = CONTACT_CONFIG.email,
  subject?: string,
  body?: string
): string {
  const params = new URLSearchParams();
  if (subject?.trim()) params.set('subject', subject.trim());
  if (body?.trim()) params.set('body', body.trim());
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}
