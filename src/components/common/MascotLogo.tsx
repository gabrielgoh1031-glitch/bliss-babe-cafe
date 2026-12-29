import { CAFE_CONFIG } from '../../config/cafeData';

interface MascotLogoProps {
  size?: number;
  className?: string;
  showSwapBadge?: boolean;
}

/**
 * Cute smiling cat/fox-style mascot emblem in coral pink, red, and navy blue.
 * Clearly labeled SVG placeholder — swap `CAFE_CONFIG.brand.logoUrl` in
 * `src/config/cafeData.ts` to replace with the official brand logo.
 */
export function MascotLogo({ size = 48, className = '', showSwapBadge = false }: MascotLogoProps) {
  if (CAFE_CONFIG.brand.logoUrl) {
    return (
      <img
        src={CAFE_CONFIG.brand.logoUrl}
        alt={`${CAFE_CONFIG.brand.name} logo`}
        width={size}
        height={size}
        className={`object-contain rounded-full ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative inline-flex flex-col items-center ${className}`}
      title={CAFE_CONFIG.brand.logoSwapNote}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Bliss Babe Cafe mascot emblem placeholder"
      >
        {/* Outer navy medallion ring */}
        <circle cx="50" cy="50" r="46" fill="#F5EEDB" stroke="#1B2A4A" strokeWidth="4" />
        <circle cx="50" cy="50" r="39" fill="#F7C5C2" opacity="0.45" />

        {/* Left & Right cat/fox ears */}
        <path
          d="M24 44 L22 18 L43 31 Z"
          fill="#EE7B73"
          stroke="#1B2A4A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M27.5 38 L26.5 24 L37 32 Z" fill="#D6333D" />

        <path
          d="M76 44 L78 18 L57 31 Z"
          fill="#EE7B73"
          stroke="#1B2A4A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M72.5 38 L73.5 24 L63 32 Z" fill="#D6333D" />

        {/* Face shape */}
        <ellipse cx="50" cy="54" rx="28" ry="23" fill="#FCF9F2" stroke="#1B2A4A" strokeWidth="3" />

        {/* Coral forehead heart mark */}
        <path
          d="M50 38 C48 35, 44 36.5, 46 39.5 L50 43 L54 39.5 C56 36.5, 52 35, 50 38 Z"
          fill="#EE7B73"
        />

        {/* Smiling closed happy eyes */}
        <path d="M35 51 Q39 45.5 43 51" stroke="#1B2A4A" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M57 51 Q61 45.5 65 51" stroke="#1B2A4A" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Rosy cheeks */}
        <ellipse cx="33" cy="58" rx="5.5" ry="3.4" fill="#EE7B73" opacity="0.65" />
        <ellipse cx="67" cy="58" rx="5.5" ry="3.4" fill="#EE7B73" opacity="0.65" />

        {/* Cute nose & cat smile */}
        <polygon points="50,58 46.5,54 53.5,54" fill="#D6333D" />
        <path d="M44 62 Q47.5 66 50 61 Q52.5 66 56 62" stroke="#1B2A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Little red bow collar */}
        <path d="M42 76 L50 79 L42 82 Z" fill="#D6333D" stroke="#1B2A4A" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M58 76 L50 79 L58 82 Z" fill="#D6333D" stroke="#1B2A4A" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="50" cy="79" r="3" fill="#EE7B73" stroke="#1B2A4A" strokeWidth="1.5" />

        {/* Tiny glow sparkle */}
        <path d="M80 28 L82 32 L86 34 L82 36 L80 40 L78 36 L74 34 L78 32 Z" fill="#F4C453" />
      </svg>
      {showSwapBadge && (
        <span className="mt-1 rounded-full bg-[#1B2A4A]/90 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#F5EEDB]">
          Mascot Placeholder SVG
        </span>
      )}
    </div>
  );
}
