import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Bell, Check, ChevronDown, Star } from 'lucide-react';
import { CAFE_CONFIG, ZONES } from '../../config/cafeData';
import type { MoodMode, StarId } from '../../types/cafe';
import { soundEngine } from '../../utils/soundEngine';
import {
  BananaLeafCluster,
  FloweringShrub,
  HangingFern,
  NorfolkPine,
  ScallopedUmbrella,
  TrailingVine,
} from '../world/Botanicals';

interface Zone1Props {
  mood: MoodMode;
  hasStar: boolean;
  onCollectStar: (starId: StarId, title: string, subtitle: string) => void;
  onNextZone: () => void;
}

export function Zone1EntryStaircase({ mood, hasStar, onCollectStar, onNextZone }: Zone1Props) {
  const [bellRinging, setBellRinging] = useState(false);
  const isDusk = mood === 'dusk';
  const meta = ZONES[0];

  const handleRingBell = () => {
    soundEngine.unlock();
    soundEngine.playBell();
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 900);
    onCollectStar(
      1,
      'Star #1 Collected! Welcome Bell',
      'Malaysia’s First Collagen Cafe welcomes you to the hills!'
    );
  };

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-8"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #1E253A 0%, #3E334D 45%, #223B2D 100%)'
          : 'linear-gradient(180deg, #CFE5DE 0%, #E7F0E9 45%, #3D6B4E 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:pr-44">
        {/* Editorial Header */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#1D3B2A] px-2.5 py-1 text-[11px] font-semibold text-[#F5EEDB]">
                ZONE 01 • {meta.elevationLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F4C453]/60 bg-[#F4C453]/20 px-2.5 py-1 text-[11px] font-semibold text-[#1D3B2A] dark:text-[#F4C453]"
                style={{ color: isDusk ? '#F4C453' : '#1D3B2A' }}
              >
                <Award className="h-3 w-3" />
                {CAFE_CONFIG.brand.awardBadge}
              </span>
            </div>
            <h2
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ color: isDusk ? '#FCF9F2' : '#1D3B2A' }}
            >
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm" style={{ color: isDusk ? '#D8E0DA' : '#2E4537' }}>
              {meta.subtitle} Tap the hanging welcome bell or mascot pillar to ring in your tour and earn Star #1.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRingBell}
            id="zone1-ring-bell-btn"
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-md transition active:scale-95 ${
              hasStar
                ? 'border border-[#F4C453]/60 bg-[#1D3B2A] text-[#F4C453]'
                : 'bg-[#EE7B73] text-[#1E2224] hover:bg-[#f28d86]'
            }`}
          >
            {hasStar ? (
              <>
                <Check className="h-4 w-4" /> Star #1 Earned
              </>
            ) : (
              <>
                <Bell className="h-4 w-4" /> Ring Welcome Bell
              </>
            )}
          </button>
        </div>

        {/* Interactive Layered SVG Diorama */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5EEDB]/40 bg-[#1D3B2A] shadow-2xl"
        >
          <svg
            viewBox="0 0 1000 540"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zone 1 hillside road and entry staircase diorama"
          >
            <defs>
              <linearGradient id="z1Sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDusk ? '#222A44' : '#BBDAD2'} />
                <stop offset="100%" stopColor={isDusk ? '#7D4B5A' : '#F5EEDB'} />
              </linearGradient>
              <linearGradient id="z1Awning" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EE7B73" />
                <stop offset="100%" stopColor="#D6333D" />
              </linearGradient>
            </defs>

            {/* Misty sky & valley horizon */}
            <rect width="1000" height="540" fill="url(#z1Sky)" />
            <circle cx="810" cy="112" r={isDusk ? 34 : 52} fill={isDusk ? '#FFE8C2' : '#FFF9E3'} opacity="0.85" />

            {/* Distant valley hills + Norfolk pines */}
            <path d="M0 280 Q240 160 520 245 T1000 210 L1000 540 L0 540 Z" fill={isDusk ? '#1E312B' : '#4E7C61'} opacity="0.7" />
            <NorfolkPine x={115} y={135} scale={1.15} color={isDusk ? '#14261E' : '#244A34'} />
            <NorfolkPine x={885} y={120} scale={1.22} color={isDusk ? '#14261E' : '#244A34'} />
            <NorfolkPine x={790} y={175} scale={0.8} color={isDusk ? '#1B3429' : '#2F5D42'} />

            {/* Rainforest hillside slope */}
            <path d="M0 320 Q280 230 580 300 T1000 270 L1000 540 L0 540 Z" fill="#2F5D42" />
            <path d="M0 390 Q350 320 680 375 T1000 350 L1000 540 L0 540 Z" fill="#1D3B2A" />

            {/* Winding grey hillside road at top-left */}
            <path d="M-20 355 C120 340, 210 385, 315 395 L345 450 L-20 450 Z" fill="#D8DADD" />
            <path d="M-20 400 C110 390, 200 418, 325 426" stroke="#6E7F89" strokeWidth="2.5" strokeDasharray="12 12" fill="none" />

            {/* Upper circular deck with white umbrella */}
            <ellipse cx="695" cy="316" rx="145" ry="30" fill="#59A84F" />
            <path d="M550 316 Q695 362 840 316 L840 346 Q695 392 550 346 Z" fill="#EE7B73" />
            <TrailingVine x={590} y={334} length={58} />
            <TrailingVine x={675} y={348} length={48} />
            <TrailingVine x={785} y={336} length={54} />
            <ScallopedUmbrella x={695} y={248} scale={0.92} topColor="#FCF9F2" trimColor="#F7C5C2" poleHeight={66} />
            {/* Pink slatted lounge chairs on circular deck */}
            <g transform="translate(632, 294)">
              <rect x="0" y="6" width="24" height="14" rx="4" fill="#EE7B73" />
              <rect x="4" y="-8" width="16" height="14" rx="3" fill="#F7C5C2" />
              <line x1="2" y1="20" x2="2" y2="28" stroke="#1E2224" strokeWidth="2.5" />
              <line x1="22" y1="20" x2="22" y2="28" stroke="#1E2224" strokeWidth="2.5" />
            </g>
            <g transform="translate(734, 294)">
              <rect x="0" y="6" width="24" height="14" rx="4" fill="#EE7B73" />
              <rect x="4" y="-8" width="16" height="14" rx="3" fill="#F7C5C2" />
              <line x1="2" y1="20" x2="2" y2="28" stroke="#1E2224" strokeWidth="2.5" />
              <line x1="22" y1="20" x2="22" y2="28" stroke="#1E2224" strokeWidth="2.5" />
            </g>

            {/* Striped cafe awning entry archway */}
            <g transform="translate(360, 178)">
              {/* Iron pergola posts */}
              <rect x="0" y="34" width="12" height="238" fill="#1E2224" />
              <rect x="200" y="34" width="12" height="238" fill="#1E2224" />
              {/* Awning canopy */}
              <path d="M-24 44 L236 44 L216 0 L-4 0 Z" fill="url(#z1Awning)" />
              <path d="M22 44 L36 0 M68 44 L76 0 M114 44 L118 0 M160 44 L158 0 M202 44 L196 0" stroke="#FCF9F2" strokeWidth="14" />
              {/* Scalloped awning edge */}
              <path d="M-24 44 Q-10 58 4 44 Q18 58 32 44 Q46 58 60 44 Q74 58 88 44 Q102 58 116 44 Q130 58 144 44 Q158 58 172 44 Q186 58 200 44 Q214 58 228 44 L236 44 L236 38 L-24 38 Z" fill="#F7C5C2" />
              {/* Warm hanging bulbs under awning */}
              {[36, 106, 176].map((bx) => (
                <g key={bx}>
                  <line x1={bx} y1="48" x2={bx} y2="66" stroke="#1E2224" strokeWidth="1.5" />
                  {isDusk && <circle cx={bx} cy="72" r="22" fill="#F4C453" opacity="0.35" />}
                  <circle cx={bx} cy="72" r="6" fill={isDusk ? '#FFE8A3' : '#FFF7DF'} />
                </g>
              ))}
            </g>

            {/* Stepped Coral-Pink Entry Staircase with Matte Black Iron Railings */}
            <g transform="translate(348, 354)">
              {[0, 1, 2, 3, 4].map((step) => {
                const sy = step * 26;
                const sw = 240 + step * 22;
                const sx = -step * 11;
                return (
                  <g key={step}>
                    <rect x={sx} y={sy} width={sw} height="18" rx="3" fill={step % 2 === 0 ? '#EE7B73' : '#F7C5C2'} />
                    <rect x={sx} y={sy + 18} width={sw} height="8" fill="#C66B4F" opacity="0.65" />
                  </g>
                );
              })}
              {/* Matte black iron railings */}
              <path d="M12 -14 L-38 124 M228 -14 L278 124" stroke="#1E2224" strokeWidth="6" strokeLinecap="round" />
              <path d="M12 22 L-38 160 M228 22 L278 160" stroke="#1E2224" strokeWidth="3.5" />
            </g>

            {/* White Pillar Sign featuring Malaysia Book of Records Badge (Interactive!) */}
            <g
              transform="translate(212, 232)"
              onClick={handleRingBell}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Tap Malaysia Book of Records pillar sign to collect Star 1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleRingBell();
              }}
            >
              <rect x="0" y="0" width="94" height="206" rx="12" fill="#FCF9F2" stroke="#D8DADD" strokeWidth="3" />
              <rect x="8" y="10" width="78" height="28" rx="6" fill="#EE7B73" />
              <text x="47" y="29" textAnchor="middle" fill="#1E2224" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans">
                BLISS BABE
              </text>
              {/* Cute mini mascot emblem inside pillar */}
              <circle cx="47" cy="70" r="22" fill="#F7C5C2" stroke="#1B2A4A" strokeWidth="2.5" />
              <path d="M32 62 L30 46 L42 54 Z" fill="#EE7B73" stroke="#1B2A4A" strokeWidth="1.5" />
              <path d="M62 62 L64 46 L52 54 Z" fill="#EE7B73" stroke="#1B2A4A" strokeWidth="1.5" />
              <path d="M38 69 Q41 65 44 69 M50 69 Q53 65 56 69" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" fill="none" />
              <circle cx="47" cy="74" r="2.2" fill="#D6333D" />

              {/* Malaysia Book of Records Gold Seal */}
              <circle cx="47" cy="128" r="26" fill="#1D3B2A" stroke="#F4C453" strokeWidth="3" />
              <text x="47" y="122" textAnchor="middle" fill="#F4C453" fontSize="6.5" fontWeight="700">
                MALAYSIA
              </text>
              <text x="47" y="131" textAnchor="middle" fill="#FCF9F2" fontSize="5.8" fontWeight="700">
                BOOK OF
              </text>
              <text x="47" y="139" textAnchor="middle" fill="#F4C453" fontSize="6.2" fontWeight="700">
                RECORDS
              </text>
              <text x="47" y="172" textAnchor="middle" fill="#1D3B2A" fontSize="7.2" fontWeight="700">
                THE FIRST
              </text>
              <text x="47" y="182" textAnchor="middle" fill="#D6333D" fontSize="6.8" fontWeight="700">
                COLLAGEN CAFE
              </text>
            </g>

            {/* Interactive Hanging Welcome Bell */}
            <g transform="translate(466, 224)">
              <motion.g
                onClick={handleRingBell}
                style={{ cursor: 'pointer', transformOrigin: '0px 0px' }}
                animate={bellRinging ? { rotate: [0, -20, 16, -12, 6, 0] } : { rotate: [0, 3, -3, 0] }}
                transition={bellRinging ? { duration: 0.85 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                role="button"
                tabIndex={0}
                aria-label="Tap the hanging welcome bell to collect Star 1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleRingBell();
                }}
              >
                <line x1="0" y1="0" x2="0" y2="30" stroke="#1E2224" strokeWidth="3" />
                <circle cx="0" cy="48" r="34" fill="#F4C453" opacity={hasStar ? 0.1 : 0.28} />
                <path
                  d="M-20 60 Q-16 32 0 30 Q16 32 20 60 Z"
                  fill="#F4C453"
                  stroke="#7B5038"
                  strokeWidth="2.5"
                />
                <ellipse cx="0" cy="60" rx="22" ry="5" fill="#D99B26" />
                <circle cx="0" cy="65" r="5" fill="#7B5038" />
                {!hasStar && (
                  <g transform="translate(0, 88)">
                    <rect x="-46" y="-11" width="92" height="22" rx="11" fill="#EE7B73" />
                    <text x="0" y="4" textAnchor="middle" fill="#1E2224" fontSize="10" fontWeight="700">
                      TAP BELL ★
                    </text>
                  </g>
                )}
              </motion.g>
            </g>

            {/* Lush Foreground Tropical Botanicals */}
            <HangingFern x={365} y={196} scale={0.78} />
            <BananaLeafCluster x={96} y={398} scale={1.1} className="animate-sway-slow" />
            <BananaLeafCluster x={905} y={392} scale={1.08} flip className="animate-sway-slow" />
            <FloweringShrub x={170} y={486} scale={1.05} />
            <FloweringShrub x={795} y={482} scale={1.1} flowerColor="#F7C5C2" />

            {/* Subtle star indicator if collected */}
            {hasStar && (
              <g transform="translate(466, 200)">
                <circle cx="0" cy="0" r="14" fill="#F4C453" />
                <text x="0" y="5" textAnchor="middle" fill="#1D3B2A" fontSize="14" fontWeight="700">
                  ★
                </text>
              </g>
            )}
          </svg>

          {/* Bottom interactive bar inside diorama */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#152B1E]/95 px-5 py-3 text-xs text-[#F5EEDB]">
            <div className="flex items-center gap-2">
              <Star className={`h-4 w-4 ${hasStar ? 'fill-[#F4C453] text-[#F4C453]' : 'text-[#F7C5C2]'}`} />
              <span>
                {hasStar
                  ? 'Welcome Bell rung! Descend next to the Outdoor Smokehouse.'
                  : 'Hint: Tap the golden Welcome Bell or the Malaysia Book of Records pillar.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onNextZone}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3.5 py-1.5 font-semibold text-[#FCF9F2] transition hover:bg-white/22"
            >
              Down to Smokehouse
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
