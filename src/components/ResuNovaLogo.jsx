import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

/**
 * ResuNova brand logo:
 * Framed inside an attractive deep-navy circular medallion with an animated
 * violet-to-cyan gradient ring on load, holding the gradient "R", folded-corner
 * resume card, sweeping orbit swoosh, sparkle, and "ResuNova" wordmark.
 */
export function ResuNovaLogo({
  variant = 'auto',
  size = 'md',
  layout = 'horizontal',
  showWordmark = true,
  showTagline = false,
  animateStar = false,
  starTrigger,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const motionRef = useRef(null);
  const opacityRef = useRef(null);
  const rGradId = `rn-r-grad-${uid}`;
  const swooshGradId = `rn-swoosh-grad-${uid}`;
  const sparkleGradId = `rn-sparkle-grad-${uid}`;
  const ringGradId = `rn-ring-grad-${uid}`;
  const bgGradId = `rn-bg-grad-${uid}`;
  const cardShadowId = `rn-card-shadow-${uid}`;

  const sizes = {
    sm: { box: 42, text: 'text-[21px]', tagline: 'text-[10px]', gap: 'gap-2.5' },
    md: { box: 50, text: 'text-[26px] sm:text-[28px]', tagline: 'text-[11px]', gap: 'gap-3' },
    lg: { box: 66, text: 'text-[34px] sm:text-[38px]', tagline: 'text-[13px]', gap: 'gap-4' },
    xl: { box: 132, text: 'text-[40px] sm:text-[44px]', tagline: 'text-[13px]', gap: 'gap-5' },
  };

  const current = sizes[size] || sizes.md;
  const isStacked = layout === 'stacked';
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const canAnimateStar = !prefersReducedMotion;
  const [starActive, setStarActive] = useState(Boolean(animateStar) && canAnimateStar);
  const [lineStarKey, setLineStarKey] = useState(Boolean(animateStar) && canAnimateStar ? 1 : 0);
  const [internalTapCount, setInternalTapCount] = useState(0);
  const activeTrigger = starTrigger !== undefined ? starTrigger : internalTapCount;
  const prevTriggerRef = useRef(activeTrigger);
  const pendingBeginRef = useRef(false);

  const triggerStarAnimation = () => {
    if (!canAnimateStar) return;
    try {
      motionRef.current?.beginElement?.();
      opacityRef.current?.beginElement?.();
    } catch {
      // Ignore in environments without SVG SMIL methods
    }
  };

  useEffect(() => {
    if (!canAnimateStar) return;
    if (animateStar && !starActive) {
      setStarActive(true);
    }
    if (animateStar && lineStarKey === 0) {
      setLineStarKey(1);
    }
  }, [animateStar, canAnimateStar, starActive, lineStarKey]);

  useLayoutEffect(() => {
    if (!canAnimateStar) return;

    if (activeTrigger > prevTriggerRef.current) {
      prevTriggerRef.current = activeTrigger;
      setLineStarKey((k) => k + 1);
      if (!starActive) {
        pendingBeginRef.current = !animateStar;
        setStarActive(true);
        return;
      }
      triggerStarAnimation();
    } else if (starActive && pendingBeginRef.current) {
      pendingBeginRef.current = false;
      triggerStarAnimation();
    }
  }, [activeTrigger, starActive, animateStar, canAnimateStar]);

  const isLightText = variant === 'light';
  const wordmarkColorClass = isLightText
    ? 'text-white'
    : variant === 'dark'
      ? 'text-[#060B28]'
      : 'text-[#060B28] dark:text-white';
  const taglineColorClass = isLightText
    ? 'text-slate-300'
    : variant === 'dark'
      ? 'text-slate-500'
      : 'text-slate-500 dark:text-slate-300';

  return (
    <span
      onClick={
        canAnimateStar && starTrigger === undefined
          ? () => setInternalTapCount((count) => count + 1)
          : undefined
      }
      className={`group inline-flex ${isStacked ? 'flex-col items-center text-center' : 'items-center'} ${current.gap} select-none ${canAnimateStar && starTrigger === undefined ? 'cursor-pointer' : ''} ${className}`}
    >
      <svg
        width={current.box}
        height={current.box}
        viewBox="0 0 76 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="animate-logo-medallion shrink-0 drop-shadow-[0_6px_14px_rgba(38,139,255,0.28)] group-hover:drop-shadow-[0_8px_18px_rgba(56,200,255,0.42)] transition-all duration-300"
      >
        <defs>
          <radialGradient id={bgGradId} cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#12216B" />
            <stop offset="60%" stopColor="#091240" />
            <stop offset="100%" stopColor="#050922" />
          </radialGradient>

          <linearGradient id={ringGradId} x1="4" y1="8" x2="72" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B3DFF" />
            <stop offset="50%" stopColor="#268BFF" />
            <stop offset="100%" stopColor="#4CE5FF" />
          </linearGradient>

          <linearGradient id={rGradId} x1="16" y1="8" x2="54" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#944DFF" />
            <stop offset="48%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#38E2FF" />
          </linearGradient>

          <linearGradient id={swooshGradId} x1="8" y1="48" x2="60" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B3DFF" />
            <stop offset="52%" stopColor="#268BFF" />
            <stop offset="100%" stopColor="#8AF0FF" />
          </linearGradient>

          <linearGradient id={sparkleGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#67E8F9" />
          </linearGradient>

          <filter id={cardShadowId} x="14" y="14" width="26" height="32" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="1.6" floodColor="#04071A" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Deep Midnight Navy Circular Medallion Backdrop */}
        <circle cx="38" cy="38" r="34.5" fill={`url(#${bgGradId})`} />

        {/* Subtle Inner Ring Highlight */}
        <circle
          cx="38"
          cy="38"
          r="31.5"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Animated Circular Gradient Border Ring on Start */}
        <circle
          cx="38"
          cy="38"
          r="34.5"
          stroke={`url(#${ringGradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="220"
          className="animate-logo-ring"
        />

        {/* Centered ResuNova Emblem inside Circle */}
        <g transform="translate(2.5, 7.5)">
          {/* Bold Stylized R Silhouette */}
          <path
            d="M 18 8 H 37.5 C 48.5 8, 53 14.2, 53 21.5 C 53 28.2, 48.2 33, 39.5 34.5 L 51.5 50 H 40 L 29.2 35.2 H 26.5 V 45.5 H 21.5 V 13.5 L 18 8 Z M 27.5 14.8 V 28.4 H 36.8 C 42 28.4, 44.6 25.6, 44.6 21.5 C 44.6 17.4, 42 14.8, 36.8 14.8 H 27.5 Z"
            fill={`url(#${rGradId})`}
          />

          {/* Folded-Corner Resume Document Card */}
          <g filter={`url(#${cardShadowId})`}>
            <path
              d="M 20.5 16.8 H 31.8 L 36.2 21.2 V 38.2 C 36.2 39.4, 35.2 40.4, 34 40.4 H 20.5 C 19.3 40.4, 18.3 39.4, 18.3 38.2 V 19 C 18.3 17.8, 19.3 16.8, 20.5 16.8 Z"
              fill="#FFFFFF"
            />
            {/* Document Corner Fold */}
            <path
              d="M 31.8 16.8 V 20.4 C 31.8 20.85, 32.15 21.2, 32.6 21.2 H 36.2 L 31.8 16.8 Z"
              fill="#CBD5E1"
            />

            {/* Profile Avatar Silhouette */}
            <circle cx="24" cy="22.8" r="2" fill="#060B28" />
            <path
              d="M 20.8 28.2 C 20.8 26.2, 27.2 26.2, 27.2 28.2 V 28.8 H 20.8 V 28.2 Z"
              fill="#060B28"
            />

            {/* Short Lines Next to Avatar */}
            <rect x="29" y="22.2" width="4.8" height="1.6" rx="0.8" fill="#060B28" />
            <rect x="29" y="25.3" width="4.8" height="1.6" rx="0.8" fill="#475569" />

            {/* Full-Width Resume Text Lines */}
            <rect x="20.8" y="31.2" width="12.8" height="1.7" rx="0.85" fill="#060B28" />
            <rect x="20.8" y="34.6" width="10.2" height="1.7" rx="0.85" fill="#475569" />
          </g>

          {/* Sweeping Crescent Orbit Swoosh */}
          <path
            d="M 13.8 29 C 5 39.2, 9 53.2, 23.8 52.4 C 36.2 51.7, 49.4 41.2, 58.6 26.8 C 47.4 38.4, 35.2 46.4, 23.2 46.8 C 12.2 47.1, 9.2 38, 13.8 29 Z"
            fill={`url(#${swooshGradId})`}
          />

          {/* Star + Halo (glides smoothly along the swoosh line on login open or tap) */}
          <g transform={starActive ? undefined : 'translate(58.5, 21.2)'}>
            {/* Subtle Sparkle Halo */}
            <circle cx="0" cy="0" r="5" fill="#67E8F9" opacity="0.25" />

            {/* 4-Point Sparkle */}
            <path
              d="M 0 -5.6 L 1.4 -1.4 L 5.6 0 L 1.4 1.4 L 0 5.6 L -1.4 1.4 L -5.6 0 L -1.4 -1.4 Z"
              fill={`url(#${sparkleGradId})`}
            />

            {starActive && (
              <>
                <animateMotion
                  ref={motionRef}
                  path="M 13.0 31.5 C 8.0 43.0, 12.5 50.0, 23.5 49.6 C 36.5 49.1, 49.5 39.5, 58.5 21.2"
                  dur="2.4s"
                  begin={animateStar ? '0s' : 'indefinite'}
                  repeatCount="1"
                  fill="freeze"
                  rotate="0"
                  calcMode="spline"
                  keyPoints="0; 1"
                  keyTimes="0; 1"
                  keySplines="0.42 0 0.2 1"
                />
                <animate
                  ref={opacityRef}
                  attributeName="opacity"
                  values="1; 1"
                  keyTimes="0; 1"
                  dur="2.4s"
                  begin={animateStar ? '0s' : 'indefinite'}
                  repeatCount="1"
                  fill="freeze"
                />
              </>
            )}
          </g>
        </g>
      </svg>

      {showWordmark && (
        <span className="inline-flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-[-0.03em] ${current.text} ${wordmarkColorClass}`}
          >
            Resu
            <span className="bg-gradient-to-r from-[#8B3DFF] via-[#268BFF] to-[#38D0FF] bg-clip-text text-transparent">
              Nova
            </span>
          </span>
          {showTagline && (
            <span className={`inline-flex flex-col ${isStacked ? 'items-center' : 'items-start'}`}>
              <span
                className={`${current.tagline} font-medium tracking-wide mt-1.5 ${taglineColorClass}`}
              >
                Your Experience. Your Future.
              </span>
              <span className="relative mt-2 h-px w-full bg-gradient-to-r from-transparent via-[#38C8FF]/85 to-transparent">
                <span
                  key={lineStarKey}
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 flex items-center justify-center ${
                    lineStarKey > 0 && canAnimateStar
                      ? 'animate-logo-line-star'
                      : 'left-[96%] -translate-x-1/2 -translate-y-1/2 opacity-95'
                  }`}
                >
                  <span className="absolute w-4 h-4 rounded-full bg-[#38D0FF]/35 blur-[3px]" />
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="relative drop-shadow-[0_0_5px_rgba(103,232,249,0.9)]"
                  >
                    <path
                      d="M 6 0.4 L 7.3 4.7 L 11.6 6 L 7.3 7.3 L 6 11.6 L 4.7 7.3 L 0.4 6 L 4.7 4.7 Z"
                      fill="#E0F7FF"
                    />
                  </svg>
                </span>
              </span>
            </span>
          )}
        </span>
      )}
    </span>
  );
}
