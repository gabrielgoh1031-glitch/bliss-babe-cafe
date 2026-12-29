/**
 * Reusable tropical botanical & architectural SVG props for Bliss Babe Cafe @ Palimbayan KL.
 * Crisp, fast-loading layered vector illustrations faithful to the real hillside cafe scenery.
 */

export function NorfolkPine({
  x,
  y,
  scale = 1,
  color = '#1D3B2A',
  opacity = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <rect x="-3" y="20" width="6" height="90" fill="#223026" rx="2" />
      <path d="M0 0 L-16 20 L16 20 Z" fill={color} />
      <path d="M0 14 L-24 38 L24 38 Z" fill={color} />
      <path d="M0 30 L-32 58 L32 58 Z" fill={color} />
      <path d="M0 48 L-38 78 L38 78 Z" fill={color} />
      <path d="M0 68 L-42 98 L42 98 Z" fill={color} />
    </g>
  );
}

export function BananaLeafCluster({
  x,
  y,
  scale = 1,
  flip = false,
  className = '',
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  className?: string;
}) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`} className={className}>
      {/* Main tall banana frond */}
      <path
        d="M0 80 Q-12 30 -52 -6 Q-24 -2 6 24 Q20 44 0 80 Z"
        fill="#2F5D42"
      />
      <path d="M0 80 Q-12 30 -52 -6" stroke="#59A84F" strokeWidth="2.2" fill="none" />
      <path d="M-20 34 L-32 14 M-14 20 L-28 8 M-28 46 L-36 30" stroke="#1D3B2A" strokeWidth="1.2" opacity="0.55" />

      {/* Bright forward banana frond */}
      <path
        d="M4 82 Q24 22 68 8 Q46 32 16 62 Z"
        fill="#59A84F"
      />
      <path d="M4 82 Q24 22 68 8" stroke="#DCE888" strokeWidth="1.8" opacity="0.7" fill="none" />
      <path d="M26 42 L44 24 M34 30 L50 18 M18 54 L36 42" stroke="#2F5D42" strokeWidth="1.2" opacity="0.45" />

      {/* Upright elephant ear leaf */}
      <path
        d="M0 84 Q-8 50 12 24 Q30 34 26 60 Q22 76 0 84 Z"
        fill="#3F7D4C"
      />
      <path d="M2 82 Q6 52 12 26" stroke="#A8C8B9" strokeWidth="1.2" opacity="0.55" fill="none" />
    </g>
  );
}

export function HangingFern({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className="animate-sway-med">
      <path d="M0 0 C-18 10 -28 28 -18 42 C-12 28 -6 16 0 0 Z" fill="#59A84F" />
      <path d="M0 0 C18 8 30 26 20 44 C10 28 4 16 0 0 Z" fill="#3F7D4C" />
      <path d="M0 0 C-6 18 -8 38 0 54 C6 38 6 18 0 0 Z" fill="#2F5D42" />
      <path d="M0 0 C-26 -2 -34 12 -32 22 C-20 14 -10 8 0 0 Z" fill="#75B95B" />
      <path d="M0 0 C26 -2 34 12 32 22 C20 14 10 8 0 0 Z" fill="#59A84F" />
    </g>
  );
}

export function TrailingVine({
  x,
  y,
  length = 60,
  color = '#2F5D42',
}: {
  x: number;
  y: number;
  length?: number;
  color?: string;
}) {
  const leafCount = Math.max(3, Math.floor(length / 14));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M0 0 Q6 ${length * 0.35} -2 ${length * 0.7} T2 ${length}`}
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {Array.from({ length: leafCount }).map((_, idx) => {
        const ly = (idx + 0.6) * (length / leafCount);
        const side = idx % 2 === 0 ? 1 : -1;
        return (
          <ellipse
            key={idx}
            cx={side * 5}
            cy={ly}
            rx="6"
            ry="3.2"
            transform={`rotate(${side * 28} ${side * 5} ${ly})`}
            fill={idx % 3 === 0 ? '#59A84F' : color}
          />
        );
      })}
    </g>
  );
}

export function ScallopedUmbrella({
  x,
  y,
  scale = 1,
  topColor = '#F5EEDB',
  trimColor = '#EE7B73',
  poleHeight = 76,
}: {
  x: number;
  y: number;
  scale?: number;
  topColor?: string;
  trimColor?: string;
  poleHeight?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Pole */}
      <rect x="-2.5" y="10" width="5" height={poleHeight} fill="#1E2224" rx="2" />
      {/* Umbrella dome */}
      <path
        d="M-64 16 Q-34 -30 0 -32 Q34 -30 64 16 Z"
        fill={topColor}
        stroke="#1E2224"
        strokeWidth="1.4"
        strokeOpacity="0.2"
      />
      {/* Panels */}
      <path d="M0 -32 Q-20 -4 -26 16" stroke="#D8DADD" strokeWidth="1.4" fill="none" opacity="0.7" />
      <path d="M0 -32 Q20 -4 26 16" stroke="#D8DADD" strokeWidth="1.4" fill="none" opacity="0.7" />
      <line x1="0" y1="-32" x2="0" y2="16" stroke="#D8DADD" strokeWidth="1.2" opacity="0.6" />
      {/* Ruffled coral-pink trim */}
      <path
        d="M-64 16 Q-56 26 -48 16 Q-40 26 -32 16 Q-24 26 -16 16 Q-8 26 0 16 Q8 26 16 16 Q24 26 32 16 Q40 26 48 16 Q56 26 64 16 L64 11 L-64 11 Z"
        fill={trimColor}
      />
      {/* Finial knob */}
      <circle cx="0" cy="-34" r="3.5" fill={trimColor} />
    </g>
  );
}

export function FloralGarland({
  startX,
  endX,
  y,
  sag = 26,
  isDusk = false,
}: {
  startX: number;
  endX: number;
  y: number;
  sag?: number;
  isDusk?: boolean;
}) {
  const midX = (startX + endX) / 2;
  const count = 9;
  return (
    <g>
      <path
        d={`M${startX} ${y} Q${midX} ${y + sag * 2} ${endX} ${y}`}
        stroke="#2F5D42"
        strokeWidth="2.5"
        fill="none"
      />
      {Array.from({ length: count }).map((_, i) => {
        const t = (i + 0.5) / count;
        const px = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * midX + t * t * endX;
        const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y;
        const isLight = i % 2 === 1;
        return (
          <g key={i} transform={`translate(${px}, ${py})`}>
            {/* Hanging pink/white floral blossom */}
            <circle cx="-4" cy="2" r="4.5" fill={i % 3 === 0 ? '#EE7B73' : '#F7C5C2'} />
            <circle cx="4" cy="3" r="4" fill={i % 2 === 0 ? '#FCF9F2' : '#EE7B73'} />
            <circle cx="0" cy="7" r="3.8" fill={i % 3 === 0 ? '#FCF9F2' : '#F7C5C2'} />
            {/* Globe chandelier bulb */}
            {isLight && (
              <g>
                <line x1="0" y1="6" x2="0" y2="17" stroke="#1E2224" strokeWidth="1" />
                {isDusk && (
                  <circle cx="0" cy="21" r="16" fill="#F4C453" opacity="0.32" />
                )}
                <circle
                  cx="0"
                  cy="21"
                  r="5.2"
                  fill={isDusk ? '#FFE8A3' : '#FFF7DF'}
                  stroke="#F4C453"
                  strokeWidth={isDusk ? 1.5 : 0.8}
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

export function FloweringShrub({
  x,
  y,
  scale = 1,
  flowerColor = '#EE7B73',
}: {
  x: number;
  y: number;
  scale?: number;
  flowerColor?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="14" rx="28" ry="16" fill="#2F5D42" />
      <ellipse cx="-16" cy="18" rx="18" ry="13" fill="#1D3B2A" />
      <ellipse cx="18" cy="18" rx="18" ry="12" fill="#3E7A4B" />
      <circle cx="-12" cy="8" r="4.5" fill={flowerColor} />
      <circle cx="4" cy="4" r="5" fill="#F7C5C2" />
      <circle cx="16" cy="11" r="4.2" fill={flowerColor} />
      <circle cx="-2" cy="15" r="3.8" fill="#D6333D" />
      <circle cx="10" cy="18" r="3.2" fill="#F7C5C2" />
    </g>
  );
}

export function PurpleFoliage({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M0 32 Q-14 14 -22 0 Q-8 8 0 32 Z" fill="#5D3D5A" />
      <path d="M0 32 Q0 10 2 -6 Q10 10 0 32 Z" fill="#7A4C72" />
      <path d="M0 32 Q14 14 24 4 Q10 18 0 32 Z" fill="#4A2F49" />
      <path d="M0 32 Q-18 22 -26 16 Q-10 24 0 32 Z" fill="#8C597F" />
    </g>
  );
}
