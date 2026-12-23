import { useId } from 'react';

/**
 * Crisp HD vector version of the ResuNova Assistant mascot logo
 * (robot with headphones, smiling visor, speech bubble, sparkles, and neon orbit).
 */
export function ChatboxMascotLogo({ className = 'w-10 h-10' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `cb-bg-${uid}`;
  const orbitGradId = `cb-orbit-${uid}`;
  const bodyGradId = `cb-body-${uid}`;
  const bubbleGradId = `cb-bubble-${uid}`;
  const antennaGradId = `cb-ant-${uid}`;
  const glowId = `cb-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ResuNova Assistant Mascot Logo"
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#121E5C" />
          <stop offset="65%" stopColor="#070C28" />
          <stop offset="100%" stopColor="#040717" />
        </radialGradient>
        <linearGradient id={orbitGradId} x1="12%" y1="15%" x2="90%" y2="85%">
          <stop offset="0%" stopColor="#9D4DFF" />
          <stop offset="48%" stopColor="#268BFF" />
          <stop offset="100%" stopColor="#38E0FF" />
        </linearGradient>
        <linearGradient id={bodyGradId} x1="20%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E6EEFF" />
          <stop offset="100%" stopColor="#B8C9FF" />
        </linearGradient>
        <linearGradient id={bubbleGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E2ECFF" />
          <stop offset="100%" stopColor="#B9C5FF" />
        </linearGradient>
        <radialGradient id={antennaGradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#7C3BFF" />
        </radialGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Deep Midnight Backdrop */}
      <circle cx="64" cy="64" r="64" fill={`url(#${bgId})`} />

      {/* Outer Orbit Back Arc */}
      <path
        d="M19 64C18 37 40 18 68 20C84 21 96 29 102 41"
        stroke={`url(#${orbitGradId})`}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* Top Sparkle */}
      <path
        d="M74 28L75.7 32.3L80 34L75.7 35.7L74 40L72.3 35.7L68 34L72.3 32.3L74 28Z"
        fill="#E9F2FF"
      />
      {/* Bottom Left Sparkle */}
      <path
        d="M27 81L28.3 84.2L31.5 85.5L28.3 86.8L27 90L25.7 86.8L22.5 85.5L25.7 84.2L27 81Z"
        fill="#C7DBFF"
      />

      {/* Antenna */}
      <path d="M53 33V42" stroke="#D8E4FF" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="53" cy="30" r="5" fill={`url(#${antennaGradId})`} />

      {/* Waving Right Arm & Hand */}
      <path
        d="M76 78C83 78 89 72 91 65C92.5 60 88.5 57.5 85.5 61C84 57 79 58 78.5 63C76 66 73 70 72 74"
        fill={`url(#${bodyGradId})`}
        stroke="#080D2B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Robot Torso */}
      <path
        d="M34 98C34 83 43 74 56 74C69 74 78 83 78 98V105H34V98Z"
        fill={`url(#${bodyGradId})`}
        stroke="#080D2B"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Left Shoulder */}
      <ellipse
        cx="33"
        cy="92"
        rx="7.5"
        ry="10"
        transform="rotate(14 33 92)"
        fill={`url(#${bodyGradId})`}
        stroke="#080D2B"
        strokeWidth="2.6"
      />

      {/* Chest Speech Badge */}
      <rect x="46" y="83" width="20" height="14" rx="5.5" fill="#18316D" />
      <path d="M50 96L48 100.5L54.5 96.5Z" fill="#18316D" />
      <circle cx="51.2" cy="90" r="1.7" fill="#9BD7FF" />
      <circle cx="56" cy="90" r="1.7" fill="#9BD7FF" />
      <circle cx="60.8" cy="90" r="1.7" fill="#9BD7FF" />

      {/* Headphones Band & Ear Cups */}
      <path
        d="M27 60C27 44 39 36 56 36C73 36 85 44 85 60"
        stroke="#080D2B"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="23" y="51" width="9.5" height="17" rx="4.75" fill="#268BFF" stroke="#080D2B" strokeWidth="2.4" />
      <rect x="80" y="51" width="9.5" height="17" rx="4.75" fill="#268BFF" stroke="#080D2B" strokeWidth="2.4" />

      {/* Robot Head Shell */}
      <rect
        x="29"
        y="39"
        width="54"
        height="38"
        rx="18"
        fill={`url(#${bodyGradId})`}
        stroke="#080D2B"
        strokeWidth="2.8"
      />

      {/* Dark Visor Face Screen */}
      <rect x="35" y="45" width="42" height="26" rx="12" fill="#060B28" />

      {/* Smiling Eyes & Mouth */}
      <g filter={`url(#${glowId})`}>
        <path
          d="M42.5 56.5C43.7 53 48.3 53 49.5 56.5"
          stroke="#E8F9FF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M62.5 56.5C63.7 53 68.3 53 69.5 56.5"
          stroke="#E8F9FF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M52 62.2C54.2 65 57.8 65 60 62.2"
          stroke="#8BE9FF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Floating Speech Bubble */}
      <rect
        x="82"
        y="32"
        width="32"
        height="22"
        rx="8"
        fill={`url(#${bubbleGradId})`}
        stroke="#080D2B"
        strokeWidth="2.2"
      />
      <path
        d="M90 53L87.5 60.5L96.5 53.5Z"
        fill={`url(#${bubbleGradId})`}
        stroke="#080D2B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M89.5 52.8H96.2" stroke={`url(#${bubbleGradId})`} strokeWidth="2.6" />
      <circle cx="91.5" cy="43" r="2.2" fill="#0B133A" />
      <circle cx="98" cy="43" r="2.2" fill="#0B133A" />
      <circle cx="104.5" cy="43" r="2.2" fill="#0B133A" />

      {/* Front Sweeping Orbit Swoosh */}
      <path
        d="M15 84C24 103 55 113 84 104C106 97 117 77 109 61"
        stroke={`url(#${orbitGradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />
      <path
        d="M27 103C46 113 73 114 91 104"
        stroke={`url(#${orbitGradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
