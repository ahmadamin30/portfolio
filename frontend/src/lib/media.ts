export const API_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/api\/?$/, '');

export function resolveAssetUrl(
  url: string | null | undefined,
  fallback = ''
): string {
  const trimmed = url?.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/uploads/')) {
    return `${API_ORIGIN}${trimmed}`;
  }
  return trimmed;
}
