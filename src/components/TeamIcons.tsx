import { useId } from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Original royal crown vector icon with warm gold gradient and jewel highlights.
 */
export function OwnerCrownIcon({ className = '', size = 24 }: IconProps) {
  const uid = useId().replace(/:/g, '');
  const goldGrad = `rin-owner-gold-${uid}`;
  const innerGrad = `rin-owner-inner-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={goldGrad} x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FEF08A" />
          <stop offset="0.48" stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={innerGrad} x1="24" y1="12" x2="24" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFBEB" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F59E0B" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path
        d="M8 33L5.5 16.5L15.8 23.8L24 10.5L32.2 23.8L42.5 16.5L40 33H8Z"
        fill={`url(#${goldGrad})`}
        stroke="#FDE68A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 31L11.2 21.8L17.4 26.2L24 15.8L30.6 26.2L36.8 21.8L35.5 31H12.5Z"
        fill={`url(#${innerGrad})`}
      />
      <rect x="8.5" y="35.5" width="31" height="4.5" rx="2.25" fill={`url(#${goldGrad})`} stroke="#FEF08A" strokeWidth="1.2" />
      <circle cx="5.5" cy="14" r="2.3" fill="#FEF08A" />
      <circle cx="24" cy="8.5" r="2.7" fill="#FEF08A" />
      <circle cx="42.5" cy="14" r="2.3" fill="#FEF08A" />
      <path d="M24 23L26.2 26.5L24 30L21.8 26.5L24 23Z" fill="#FFFBEB" />
    </svg>
  );
}

/**
 * Original faceted crystal gemstone vector icon in blue-to-purple gradient.
 */
export function DeveloperGemIcon({ className = '', size = 24 }: IconProps) {
  const uid = useId().replace(/:/g, '');
  const outerGrad = `rin-dev-gem-${uid}`;
  const facetGrad = `rin-dev-facet-${uid}`;
  const coreGrad = `rin-dev-core-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={outerGrad} x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="0.52" stopColor="#6366F1" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id={facetGrad} x1="14" y1="9" x2="34" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E0F2FE" stopOpacity="0.92" />
          <stop offset="1" stopColor="#818CF8" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={coreGrad} x1="24" y1="18" x2="24" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#BAE6FD" stopOpacity="0.85" />
          <stop offset="1" stopColor="#7C3AED" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M14.5 9.5H33.5L42 19L24 41.5L6 19L14.5 9.5Z"
        fill={`url(#${outerGrad})`}
        stroke="#BAE6FD"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 9.5L18.5 19H29.5L33.5 9.5H14.5Z"
        fill={`url(#${facetGrad})`}
      />
      <path
        d="M18.5 19L24 41.5L29.5 19H18.5Z"
        fill={`url(#${coreGrad})`}
      />
      <path
        d="M6 19H42M14.5 9.5L18.5 19L24 41.5M33.5 9.5L29.5 19L24 41.5"
        stroke="#E0F2FE"
        strokeOpacity="0.72"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M39.5 6.5L40.4 9.1L43 10L40.4 10.9L39.5 13.5L38.6 10.9L36 10L38.6 9.1L39.5 6.5Z"
        fill="#BAE6FD"
      />
    </svg>
  );
}

/**
 * Original protective crest shield vector icon with red/coral gradient.
 */
export function SupportShieldIcon({ className = '', size = 24 }: IconProps) {
  const uid = useId().replace(/:/g, '');
  const shieldGrad = `rin-sup-shield-${uid}`;
  const crestGrad = `rin-sup-crest-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={shieldGrad} x1="9" y1="6" x2="39" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FB7185" />
          <stop offset="0.55" stopColor="#F43F5E" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id={crestGrad} x1="24" y1="12" x2="24" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE4E6" stopOpacity="0.92" />
          <stop offset="1" stopColor="#FDA4AF" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <path
        d="M24 6L39 11.8V23.4C39 33.1 32.5 39.8 24 43C15.5 39.8 9 33.1 9 23.4V11.8L24 6Z"
        fill={`url(#${shieldGrad})`}
        stroke="#FECDD3"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 10.4L34.5 14.5V23.1C34.5 30.2 29.8 35.4 24 38.1C18.2 35.4 13.5 30.2 13.5 23.1V14.5L24 10.4Z"
        fill={`url(#${crestGrad})`}
      />
      <path
        d="M24 16.8C22.4 14.9 19.3 15.2 18.2 17.5C17.2 19.6 18.2 22.1 20.1 23.9L24 27.6L27.9 23.9C29.8 22.1 30.8 19.6 29.8 17.5C28.7 15.2 25.6 14.9 24 16.8Z"
        fill="#FFF1F2"
      />
    </svg>
  );
}
