import { motion } from 'framer-motion';
import { CAFE_CONFIG, ZONES } from '../../config/cafeData';
import type { MoodMode, StarId, ZoneId } from '../../types/cafe';
import { BananaLeafCluster, FloralGarland } from '../world/Botanicals';
import { MenuCarousel } from '../hub/MenuCarousel';
import { RewardStampCard } from '../hub/RewardStampCard';
import { VisitSection } from '../hub/VisitSection';

interface Zone6Props {
  mood: MoodMode;
  collectedStars: StarId[];
  voucherCopied: boolean;
  onCopyVoucher: () => void;
  onJumpToZone: (zoneId: ZoneId) => void;
  onResetQuest: () => void;
  onReplayDrone: () => void;
}

export function Zone6CounterHub({
  mood,
  collectedStars,
  voucherCopied,
  onCopyVoucher,
  onJumpToZone,
  onResetQuest,
  onReplayDrone,
}: Zone6Props) {
  const isDusk = mood === 'dusk';
  const meta = ZONES[5];

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-8 sm:pb-20"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #262229 0%, #3A2622 35%, #1D3B2A 100%)'
          : 'linear-gradient(180deg, #2F5D42 0%, #7F4B3B 32%, #1D3B2A 100%)',
      }}
    >
      <div className="relative z-10 mx-auto max-w-6xl space-y-12 lg:pr-44">
        {/* Zone Header */}
        <div className="text-center">
          <span className="font-mono-num inline-block rounded-full bg-[#1D3B2A] px-3 py-1 text-[11px] font-semibold text-[#F5EEDB]">
            ZONE 06 • {meta.elevationLabel} • HUB & ENDING
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#FCF9F2] sm:text-5xl">
            {meta.title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#EAE2D8]">
            Step onto the warm terracotta floor past our pastry showcase, red-railed Long Bar overlooking banana leaves & the lake, and communal Patio tables.
          </p>
        </div>

        {/* Illustrated Cafe Counter, Red Long Bar & Glowing Neon Wall Diorama */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5EEDB]/35 bg-[#2A1E1B] shadow-2xl"
        >
          {/* Neon Slogan Wall Banner */}
          <div className="relative flex flex-col items-center justify-center bg-[#1E2224] px-6 py-8 text-center sm:py-10">
            <div className="neon-frame rounded-2xl border border-[#FF3B6B]/70 bg-[#17181A]/90 px-6 py-5 sm:px-10">
              <p className="font-neon neon-text text-2xl font-bold leading-snug sm:text-4xl">
                “{CAFE_CONFIG.brand.neonSlogan}”
              </p>
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#F7C5C2]/80">
              {CAFE_CONFIG.brand.name} • {CAFE_CONFIG.brand.tagline}
            </p>
          </div>

          <svg
            viewBox="0 0 1000 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zone 6 terracotta cafe counter, pastry showcase, red-railed Long Bar, and patio communal tables"
          >
            {/* Warm terracotta floor */}
            <rect width="1000" height="320" fill="#2A1E1B" />
            <rect y="185" width="1000" height="135" fill="#C66B4F" />
            {/* Terracotta tile grid lines */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={i * 92} y1="185" x2={i * 92 - 40} y2="320" stroke="#9B4C35" strokeWidth="2" opacity="0.45" />
            ))}
            <line x1="0" y1="226" x2="1000" y2="226" stroke="#9B4C35" strokeWidth="2" opacity="0.4" />
            <line x1="0" y1="272" x2="1000" y2="272" stroke="#9B4C35" strokeWidth="2" opacity="0.4" />

            {/* Overhead floral garlands + chandeliers */}
            <FloralGarland startX={30} endX={500} y={14} sag={22} isDusk={isDusk} />
            <FloralGarland startX={500} endX={970} y={14} sag={22} isDusk={isDusk} />

            {/* Left: Main Counter & Pastry Display Case (cakes, French galettes, bottled collagen) */}
            <g transform="translate(56, 118)">
              {/* Counter base */}
              <rect x="0" y="34" width="320" height="96" rx="10" fill="#F5EEDB" stroke="#7B5038" strokeWidth="3" />
              <rect x="0" y="24" width="330" height="16" rx="4" fill="#E8EAEB" />
              {/* Vertical pink accent slats on counter */}
              {Array.from({ length: 14 }).map((_, i) => (
                <rect key={i} x={14 + i * 21} y="48" width="10" height="70" rx="3" fill="#EE7B73" opacity="0.82" />
              ))}
              {/* Glass pastry showcase */}
              <rect x="18" y="-34" width="176" height="60" rx="8" fill="#E3F0ED" fillOpacity="0.65" stroke="#1E2224" strokeWidth="2.5" />
              {/* Cakes & French galettes */}
              <path d="M36 16 L66 16 L66 -2 L36 -2 Z" fill="#F7C5C2" stroke="#D6333D" strokeWidth="1.5" />
              <ellipse cx="98" cy="12" rx="18" ry="8" fill="#C9945C" stroke="#7B5038" strokeWidth="1.5" />
              {/* Bottled collagen drinks row */}
              {[130, 148, 166].map((bx) => (
                <g key={bx}>
                  <rect x={bx} y="-12" width="12" height="28" rx="3" fill="#EE7B73" />
                  <rect x={bx + 2} y="-18" width="8" height="7" rx="1.5" fill="#FCF9F2" />
                </g>
              ))}
              {/* Espresso machine + red cups */}
              <rect x="218" y="-26" width="84" height="50" rx="6" fill="#1E2224" />
              <rect x="230" y="-12" width="18" height="18" rx="2" fill="#D6333D" />
              <rect x="260" y="-12" width="18" height="18" rx="2" fill="#D6333D" />
              <text x="160" y="152" textAnchor="middle" fill="#FCF9F2" fontSize="11" fontWeight="700">
                PASTRY & COLLAGEN COUNTER
              </text>
            </g>

            {/* Center: Red-Railed Long Bar overlooking banana leaves & lake */}
            <g transform="translate(416, 128)">
              {/* Lake vista window behind Long Bar */}
              <rect x="0" y="-58" width="246" height="96" rx="12" fill={isDusk ? '#263B40' : '#A8C8B9'} />
              <BananaLeafCluster x={42} y={-20} scale={0.62} />
              <BananaLeafCluster x={208} y={-14} scale={0.58} flip />
              {/* Red metallic Long Bar railing (#D6333D) */}
              <rect x="-4" y="28" width="254" height="10" rx="3" fill="#D6333D" />
              <line x1="8" y1="38" x2="8" y2="108" stroke="#D6333D" strokeWidth="6" />
              <line x1="122" y1="38" x2="122" y2="108" stroke="#D6333D" strokeWidth="6" />
              <line x1="238" y1="38" x2="238" y2="108" stroke="#D6333D" strokeWidth="6" />
              <line x1="8" y1="74" x2="238" y2="74" stroke="#D6333D" strokeWidth="4" />
              {/* Bar stools */}
              {[42, 122, 202].map((sx) => (
                <g key={sx}>
                  <ellipse cx={sx} cy="92" rx="16" ry="6" fill="#1E2224" />
                  <line x1={sx} y1="92" x2={sx} y2="126" stroke="#1E2224" strokeWidth="4" />
                </g>
              ))}
              <text x="123" y="146" textAnchor="middle" fill="#FCF9F2" fontSize="11" fontWeight="700">
                RED-RAILED LONG BAR
              </text>
            </g>

            {/* Right: Patio Section with Two Long Communal Tables */}
            <g transform="translate(708, 138)">
              {/* Communal Table 1 */}
              <rect x="0" y="28" width="234" height="18" rx="4" fill="#A97252" stroke="#5A3723" strokeWidth="2" />
              <line x1="24" y1="46" x2="24" y2="86" stroke="#1E2224" strokeWidth="5" />
              <line x1="210" y1="46" x2="210" y2="86" stroke="#1E2224" strokeWidth="5" />
              {/* Communal Table 2 */}
              <rect x="16" y="76" width="218" height="20" rx="4" fill="#7B5038" stroke="#4E3426" strokeWidth="2" />
              <line x1="36" y1="96" x2="36" y2="128" stroke="#1E2224" strokeWidth="5" />
              <line x1="214" y1="96" x2="214" y2="128" stroke="#1E2224" strokeWidth="5" />
              {/* Cute tiny signature cups */}
              <rect x="64" y="12" width="12" height="16" rx="2" fill="#D6333D" />
              <rect x="148" y="12" width="12" height="16" rx="2" fill="#EE7B73" />
              <rect x="108" y="60" width="12" height="16" rx="2" fill="#FCF9F2" />
              <text x="122" y="142" textAnchor="middle" fill="#FCF9F2" fontSize="11" fontWeight="700">
                COMMUNAL PATIO TABLES
              </text>
            </g>
          </svg>
        </motion.div>

        {/* Quest Reward Stamp Card */}
        <RewardStampCard
          collectedStars={collectedStars}
          voucherCopied={voucherCopied}
          onCopyVoucher={onCopyVoucher}
          onJumpToZone={onJumpToZone}
          onResetQuest={onResetQuest}
        />

        {/* Interactive Tabbed Menu Carousel */}
        <MenuCarousel />

        {/* Visit & Contact Info */}
        <VisitSection onReplayDrone={onReplayDrone} />

        {/* Minimal Cozy Footer */}
        <footer className="border-t border-white/12 pt-8 text-center text-xs text-[#DCE5DF]/75">
          <p className="font-display text-sm text-[#FCF9F2]">
            {CAFE_CONFIG.brand.name} {CAFE_CONFIG.brand.branch} — {CAFE_CONFIG.brand.tagline}
          </p>
          <p className="mt-1">
            {CAFE_CONFIG.location.addressLine1}, {CAFE_CONFIG.location.addressLine2}
          </p>
        </footer>
      </div>
    </section>
  );
}
