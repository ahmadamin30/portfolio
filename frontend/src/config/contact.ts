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

export function buildWhatsAppUrl(message?: string): string {
  const trimmed = message?.trim();
  if (!trimmed) {
    return CONTACT_CONFIG.whatsappBaseUrl;
  }
  return `${CONTACT_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(trimmed)}`;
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
