import { useId } from 'react';

/**
 * Consistent ResuNova brand logo:
 * Clean resume-document icon + sweeping blue-purple gradient orbit + sparkle + wordmark.
 */
export function ResuNovaLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const orbitGradId = `resunova-orbit-${uid}`;
  const sparkleGradId = `resunova-sparkle-${uid}`;
  const docFillId = `resunova-doc-${uid}`;

  const sizes = {
    sm: { icon: 28, text: 'text-lg', gap: 'gap-2' },
    md: { icon: 34, text: 'text-xl', gap: 'gap-2.5' },
    lg: { icon: 42, text: 'text-2xl', gap: 'gap-3' },
  };

  const current = sizes[size] || sizes.md;
  const isLightText = variant === 'light';

  return (
    <span className={`inline-flex items-center ${current.gap} select-none ${className}`}>
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={orbitGradId} x1="4" y1="34" x2="40" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#268BFF" />
            <stop offset="55%" stopColor="#4E66FF" />
            <stop offset="100%" stopColor="#743BFF" />
          </linearGradient>
          <linearGradient id={sparkleGradId} x1="31" y1="5" x2="39" y2="13" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#268BFF" />
            <stop offset="100%" stopColor="#743BFF" />
          </linearGradient>
          <linearGradient id={docFillId} x1="12" y1="7" x2="31" y2="37" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLightText ? '#FFFFFF' : '#111847'} />
            <stop offset="100%" stopColor={isLightText ? '#EDF1FF' : '#080D2B'} />
          </linearGradient>
        </defs>

        {/* Back arc of orbit behind document */}
        <path
          d="M8.5 29.2C5.2 24.4 9.8 16.5 19.2 12.1C27.8 8.1 36.6 8.8 39.2 13.8"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="2.3"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Clean Resume Document Icon */}
        <rect
          x="12"
          y="7"
          width="20"
          height="28"
          rx="4"
          fill={`url(#${docFillId})`}
          stroke={isLightText ? 'rgba(255,255,255,0.25)' : 'rgba(38,139,255,0.22)'}
          strokeWidth="1"
        />

        {/* Subtle folded/accent header block inside document */}
        <rect
          x="15.5"
          y="11.2"
          width="6.5"
          height="3.2"
          rx="1.5"
          fill={`url(#${orbitGradId})`}
        />
        {/* Resume text lines */}
        <rect
          x="15.5"
          y="17.2"
          width="13"
          height="2"
          rx="1"
          fill={isLightText ? '#080D2B' : '#FFFFFF'}
          opacity={isLightText ? '0.8' : '0.92'}
        />
        <rect
          x="15.5"
          y="21.5"
          width="11"
          height="1.8"
          rx="0.9"
          fill={isLightText ? '#080D2B' : '#FFFFFF'}
          opacity={isLightText ? '0.45' : '0.62'}
        />
        <rect
          x="15.5"
          y="25.6"
          width="12.5"
          height="1.8"
          rx="0.9"
          fill={isLightText ? '#080D2B' : '#FFFFFF'}
          opacity={isLightText ? '0.45' : '0.62'}
        />
        <rect
          x="15.5"
          y="29.7"
          width="8.5"
          height="1.8"
          rx="0.9"
          fill={isLightText ? '#080D2B' : '#FFFFFF'}
          opacity={isLightText ? '0.35' : '0.48'}
        />

        {/* Front sweeping gradient orbit across the document */}
        <path
          d="M39.2 13.8C41.8 18.8 36.2 26.8 26.4 31.4C16.8 35.9 7.8 35.1 5.4 29.8C4.7 28.2 5.1 26.2 6.5 24.3"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="2.7"
          strokeLinecap="round"
        />

        {/* Small 4-point Sparkle */}
        <path
          d="M35.2 4.2L36.15 6.85L38.8 7.8L36.15 8.75L35.2 11.4L34.25 8.75L31.6 7.8L34.25 6.85L35.2 4.2Z"
          fill={isLightText ? '#7CC4FF' : `url(#${sparkleGradId})`}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight ${current.text} ${
            isLightText ? 'text-white' : 'text-[#080D2B]'
          }`}
        >
          Resu
          <span
            className={
              isLightText
                ? 'bg-gradient-to-r from-[#7CC4FF] to-[#B794FF] bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-[#268BFF] to-[#743BFF] bg-clip-text text-transparent'
            }
          >
            Nova
          </span>
        </span>
      )}
    </span>
  );
}
