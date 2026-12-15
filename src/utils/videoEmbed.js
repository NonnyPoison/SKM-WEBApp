/**
 * Safely parses either an <iframe> embed snippet or a direct YouTube / Facebook / TikTok URL
 * into a clean embed iframe URL + detected platform + optional YouTube thumbnail.
 */
export function parseVideoEmbed(rawInput = '') {
  const input = rawInput.trim();
  if (!input) {
    return { embedUrl: '', platform: '', autoThumb: '' };
  }

  // 1. If user pasted an <iframe ... src="..."> snippet, extract src safely
  let candidate = input;
  const iframeSrcMatch = input.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    candidate = iframeSrcMatch[1].replace(/&amp;/g, '&').trim();
  }

  // Ensure http(s) protocol only (prevents javascript: XSS)
  if (!/^https?:\/\//i.test(candidate)) {
    return { embedUrl: '', platform: 'invalid', autoThumb: '' };
  }

  // 2. YouTube links (watch?v=, youtu.be/, shorts/, embed/)
  const ytMatch = candidate.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      embedUrl: `https://www.youtube.com/embed/${id}`,
      platform: 'YouTube',
      autoThumb: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // 3. Facebook already-formatted plugin URL
  if (/facebook\.com\/plugins\/video\.php/i.test(candidate)) {
    return {
      embedUrl: candidate,
      platform: 'Facebook',
      autoThumb: '',
    };
  }

  // 4. Raw Facebook video / reel / fb.watch URL -> wrap in official Facebook video plugin
  if (/(?:facebook\.com|fb\.watch)/i.test(candidate)) {
    return {
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        candidate
      )}&show_text=false&t=0`,
      platform: 'Facebook',
      autoThumb: '',
    };
  }

  // 5. Generic https embed URL (e.g., Google Drive preview, Vimeo, TikTok embed)
  return {
    embedUrl: candidate,
    platform: 'Embed',
    autoThumb: '',
  };
}
