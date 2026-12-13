export function getSiteMedia(
  media: Record<string, string> | undefined,
  key: string,
  fallback: string
) {
  return media?.[key]?.trim() || fallback;
}
