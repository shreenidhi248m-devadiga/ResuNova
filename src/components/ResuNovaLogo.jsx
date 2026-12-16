import { useId } from 'react';

/**
 * ResuNova brand logo:
 * Bold gradient "R" integrated with a folded-corner resume card (profile + lines),
 * sweeping violet-to-cyan orbit swoosh, 4-point sparkle, and "ResuNova" wordmark.
 */
export function ResuNovaLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  showTagline = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const rGradId = `rn-r-grad-${uid}`;
  const swooshGradId = `rn-swoosh-grad-${uid}`;
  const sparkleGradId = `rn-sparkle-grad-${uid}`;

  const sizes = {
    sm: { width: 38, height: 32, text: 'text-lg', tagline: 'text-[9px]', gap: 'gap-2' },
    md: { width: 46, height: 38, text: 'text-[22px]', tagline: 'text-[10px]', gap: 'gap-2.5' },
    lg: { width: 62, height: 52, text: 'text-[30px]', tagline: 'text-xs', gap: 'gap-3.5' },
  };

  const current = sizes[size] || sizes.md;
  const isLightText = variant === 'light';

  return (
    <span className={`inline-flex items-center ${current.gap} select-none ${className}`}>
      <svg
        width={current.width}
        height={current.height}
        viewBox="0 0 68 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={rGradId} x1="18" y1="8" x2="54" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B3DFF" />
            <stop offset="48%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>

          <linearGradient id={swooshGradId} x1="8" y1="48" x2="59" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#743BFF" />
            <stop offset="55%" stopColor="#268BFF" />
            <stop offset="100%" stopColor="#7DE8FF" />
          </linearGradient>

          <linearGradient id={sparkleGradId} x1="54" y1="16" x2="64" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLightText ? '#E0F7FF' : '#268BFF'} />
            <stop offset="100%" stopColor={isLightText ? '#67E8F9' : '#743BFF'} />
          </linearGradient>
        </defs>

        {/* Bold Stylized R Silhouette */}
        <path
          d="M 18 8 H 37.5 C 48.5 8, 53 14.2, 53 21.5 C 53 28.2, 48.2 33, 39.5 34.5 L 51.5 50 H 40 L 29.2 35.2 H 26.5 V 45.5 H 21.5 V 13.5 L 18 8 Z M 27.5 14.8 V 28.4 H 36.8 C 42 28.4, 44.6 25.6, 44.6 21.5 C 44.6 17.4, 42 14.8, 36.8 14.8 H 27.5 Z"
          fill={`url(#${rGradId})`}
        />

        {/* Folded-Corner Resume Document Card */}
        <path
          d="M 20.5 16.8 H 31.8 L 36.2 21.2 V 38.2 C 36.2 39.4, 35.2 40.4, 34 40.4 H 20.5 C 19.3 40.4, 18.3 39.4, 18.3 38.2 V 19 C 18.3 17.8, 19.3 16.8, 20.5 16.8 Z"
          fill="#FFFFFF"
          stroke={isLightText ? 'rgba(255,255,255,0.4)' : '#CBD5E1'}
          strokeWidth="0.9"
        />
        {/* Document Corner Fold */}
        <path
          d="M 31.8 16.8 V 20.4 C 31.8 20.85, 32.15 21.2, 32.6 21.2 H 36.2 L 31.8 16.8 Z"
          fill={isLightText ? '#CBD5E1' : '#94A3B8'}
        />

        {/* Profile Avatar Silhouette inside Resume Card */}
        <circle cx="24" cy="22.8" r="2" fill="#0F172A" />
        <path
          d="M 20.8 28.2 C 20.8 26.2, 27.2 26.2, 27.2 28.2 V 28.8 H 20.8 V 28.2 Z"
          fill="#0F172A"
        />

        {/* Short Lines Next to Avatar */}
        <rect x="29" y="22.2" width="4.8" height="1.6" rx="0.8" fill="#0F172A" />
        <rect x="29" y="25.3" width="4.8" height="1.6" rx="0.8" fill="#334155" />

        {/* Full-Width Resume Text Lines */}
        <rect x="20.8" y="31.2" width="12.8" height="1.7" rx="0.85" fill="#0F172A" />
        <rect x="20.8" y="34.6" width="10.2" height="1.7" rx="0.85" fill="#334155" />

        {/* Sweeping Crescent Orbit Swoosh */}
        <path
          d="M 13.8 29 C 5 39.2, 9 53.2, 23.8 52.4 C 36.2 51.7, 49.4 41.2, 58.6 26.8 C 47.4 38.4, 35.2 46.4, 23.2 46.8 C 12.2 47.1, 9.2 38, 13.8 29 Z"
          fill={`url(#${swooshGradId})`}
        />

        {/* 4-Point Sparkle at Swoosh Tip */}
        <path
          d="M 58.5 16.2 L 59.7 20 L 63.5 21.2 L 59.7 22.4 L 58.5 26.2 L 57.3 22.4 L 53.5 21.2 L 57.3 20 L 58.5 16.2 Z"
          fill={`url(#${sparkleGradId})`}
        />
      </svg>

      {showWordmark && (
        <span className="inline-flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight ${current.text} ${
              isLightText ? 'text-white' : 'text-[#080D2B]'
            }`}
          >
            Resu
            <span className="bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38BDF8] bg-clip-text text-transparent">
              Nova
            </span>
          </span>
          {showTagline && (
            <span
              className={`${current.tagline} font-medium tracking-wide mt-1 ${
                isLightText ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Your Experience. Your Future.
            </span>
          )}
        </span>
      )}
    </span>
  );
}
