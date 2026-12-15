export function assetUrl(url) {
  if (!url) return '';
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  const base = import.meta.env.BASE_URL || '/';
  const clean = url.startsWith('/') ? url.slice(1) : url;
  return `${base}${clean}`;
}
