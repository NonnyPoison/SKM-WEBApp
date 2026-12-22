import { useEffect, useMemo, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { useRouter } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
import { getFestivalPresetById } from '../data/festivalThemes';

const COUNTS_BY_INTENSITY = {
  subtle: 14,
  medium: 24,
  festive: 36,
};

function buildParticles(effect, intensity) {
  if (!effect || effect === 'none' || effect === 'mourning_ribbon') return [];
  const count = COUNTS_BY_INTENSITY[intensity] || 24;
  return Array.from({ length: count }, (_, i) => {
    // Deterministic pseudo-random layout so renders never jitter
    const seed1 = ((i * 37 + 13) % 100) / 100;
    const seed2 = ((i * 61 + 29) % 100) / 100;
    const seed3 = ((i * 83 + 7) % 100) / 100;
    const left = Math.round(seed1 * 96 + 2);
    const delay = -(seed2 * 14).toFixed(2);
    const duration = (effect === 'lanterns' ? 11 + seed3 * 9 : 8 + seed3 * 8).toFixed(2);
    const size = Math.round(10 + seed2 * 12);
    const sway = Math.round((seed3 - 0.5) * 44);
    const variant = i % 4;
    return { id: i, left, delay, duration, size, sway, variant };
  });
}

function MourningRibbonBadge({ label }) {
  return (
    <div className="festival-mourning-ribbon" aria-label={label} title={label}>
      <svg width="54" height="72" viewBox="0 0 54 72" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="skmMourningGrad" x1="0" y1="0" x2="54" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="50%" stopColor="#111827" />
            <stop offset="100%" stopColor="#030712" />
          </linearGradient>
        </defs>
        <path
          d="M27 8C18.5 8 13 14.2 13 21.8C13 29.4 19.6 35.4 27 42.5L14.5 65L22.5 67.5L27 52.5L31.5 67.5L39.5 65L27 42.5C34.4 35.4 41 29.4 41 21.8C41 14.2 35.5 8 27 8ZM27 15.2C31.2 15.2 34 18 34 21.8C34 25.5 30.8 29.4 27 33.4C23.2 29.4 20 25.5 20 21.8C20 18 22.8 15.2 27 15.2Z"
          fill="url(#skmMourningGrad)"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}

function renderParticleGlyph(effect, variant) {
  switch (effect) {
    case 'snow':
      return variant === 0 ? '✦' : variant === 1 ? '❄' : '•';
    case 'confetti':
      return variant === 0 ? '✦' : variant === 1 ? '★' : variant === 2 ? '●' : '◆';
    case 'songkran':
      return variant % 2 === 0 ? '💧' : '✿';
    case 'jasmine':
      return variant % 3 === 0 ? '✦' : '✿';
    case 'lanterns':
      return variant % 3 === 0 ? '🏮' : '✦';
    case 'gold_petals':
      return variant % 2 === 0 ? '✿' : '✦';
    default:
      return '✦';
  }
}

export function FestivalTopBanner() {
  const { festivalTheme } = useSchoolStore();
  const { t } = useLang();
  const { path, navigate } = useRouter();
  const [dismissedKey, setDismissedKey] = useState('');

  if (!festivalTheme || festivalTheme.presetId === 'none' || !festivalTheme.showBanner) {
    return null;
  }
  // Keep admin view clean unless previewing inside the form
  if (path === '/admin') return null;

  const preset = getFestivalPresetById(festivalTheme.presetId);
  const textTh = festivalTheme.bannerTextTh || preset.bannerTextTh;
  const textEn = festivalTheme.bannerTextEn || preset.bannerTextEn || textTh;
  const message = t(textTh, textEn);
  if (!message) return null;

  const bannerSignature = `${festivalTheme.presetId}:${textTh}`;
  if (dismissedKey === bannerSignature) return null;

  const icon = festivalTheme.icon || preset.icon || '✨';
  const ctaUrl = (festivalTheme.ctaUrl || '').trim();
  const ctaLabel = t(festivalTheme.ctaTextTh || 'ดูกิจกรรม', festivalTheme.ctaTextEn || 'View Details');

  function handleCta() {
    if (!ctaUrl) return;
    if (/^https?:\/\//i.test(ctaUrl)) {
      window.open(ctaUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate(ctaUrl.startsWith('/') ? ctaUrl : `/${ctaUrl}`);
    }
  }

  return (
    <div
      className="festival-top-banner"
      style={{
        background: preset.bannerGradient,
        color: preset.bannerTextColor || '#ffffff',
      }}
      role="region"
      aria-label={t('ประกาศเทศกาลพิเศษ', 'Seasonal Announcement')}
    >
      <div className="container festival-top-banner-inner">
        <div className="festival-top-banner-content">
          <span className="festival-top-banner-icon" aria-hidden="true">
            {icon}
          </span>
          <span className="festival-top-banner-text">{message}</span>
          {ctaUrl && (
            <button type="button" className="festival-top-banner-cta" onClick={handleCta}>
              <Sparkles size={12} />
              {ctaLabel}
            </button>
          )}
        </div>
        <button
          type="button"
          className="festival-top-banner-close"
          onClick={() => setDismissedKey(bannerSignature)}
          aria-label={t('ซ่อนแถบเทศกาลชั่วคราว', 'Dismiss festival banner')}
          title={t('ซ่อนแถบนี้', 'Dismiss')}
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

export function FestivalAmbientLayer() {
  const { festivalTheme } = useSchoolStore();
  const { path } = useRouter();
  const { t } = useLang();

  const presetId = festivalTheme?.presetId || 'none';
  const preset = getFestivalPresetById(presetId);
  const effect = festivalTheme?.effect || preset.effect || 'none';
  const intensity = festivalTheme?.intensity || 'medium';
  const applyColorAccent = Boolean(festivalTheme?.applyColorAccent && presetId !== 'none');
  const showParticles = Boolean(festivalTheme?.showParticles && presetId !== 'none' && effect !== 'none');

  useEffect(() => {
    const root = document.documentElement;
    if (applyColorAccent && path !== '/admin') {
      root.setAttribute('data-festival', presetId);
    } else {
      root.removeAttribute('data-festival');
    }
    return () => {
      root.removeAttribute('data-festival');
    };
  }, [applyColorAccent, presetId, path]);

  const particles = useMemo(
    () => (showParticles ? buildParticles(effect, intensity) : []),
    [showParticles, effect, intensity]
  );

  if (!showParticles || path === '/admin') return null;

  if (effect === 'mourning_ribbon') {
    return <MourningRibbonBadge label={t('น้อมรำลึกและแสดงความอาลัย', 'In Solemn Remembrance')} />;
  }

  const isRising = effect === 'lanterns';

  return (
    <div className={`festival-ambient-layer effect-${effect}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`festival-particle ${isRising ? 'is-rising' : 'is-falling'} variant-${p.variant}`}
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--sway-x': `${p.sway}px`,
          }}
        >
          {renderParticleGlyph(effect, p.variant)}
        </span>
      ))}
    </div>
  );
}
