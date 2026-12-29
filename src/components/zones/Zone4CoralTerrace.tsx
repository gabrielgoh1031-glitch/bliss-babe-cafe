import { motion } from 'framer-motion';
import { Check, ChevronDown, Coffee, Star } from 'lucide-react';
import { ZONES } from '../../config/cafeData';
import type { MoodMode } from '../../types/cafe';
import {
  BananaLeafCluster,
  FloralGarland,
  FloweringShrub,
  NorfolkPine,
  ScallopedUmbrella,
  TrailingVine,
} from '../world/Botanicals';

interface Zone4Props {
  mood: MoodMode;
  hasStar: boolean;
  onOpenBarista: () => void;
  onNextZone: () => void;
}

export function Zone4CoralTerrace({ mood, hasStar, onOpenBarista, onNextZone }: Zone4Props) {
  const isDusk = mood === 'dusk';
  const meta = ZONES[3];

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-8"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #193026 0%, #3E2B3E 52%, #243832 100%)'
          : 'linear-gradient(180deg, #3E715D 0%, #F7C5C2 38%, #59A84F 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:pr-44">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#1D3B2A] px-2.5 py-1 text-[11px] font-semibold text-[#F5EEDB]">
                ZONE 04 • {meta.elevationLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EE7B73] px-2.5 py-1 text-[11px] font-semibold text-[#1E2224]">
                <Coffee className="h-3 w-3" />
                Mini-Game 2
              </span>
            </div>
            <h2
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ color: isDusk ? '#FCF9F2' : '#1D3B2A' }}
            >
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm" style={{ color: isDusk ? '#DCE5DF' : '#263B2E' }}>
              {meta.subtitle} Step under the floral garlands to craft a signature Collagen Coffee, Big Breakfast Waffle, or Summer Bingsu in <strong>"Barista Glow Lab"</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBarista}
            id="zone4-open-barista"
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-md transition active:scale-95 ${
              hasStar
                ? 'border border-[#F4C453]/60 bg-[#1D3B2A] text-[#F4C453]'
                : 'bg-[#1D3B2A] text-[#FCF9F2] hover:bg-[#2F5D42]'
            }`}
          >
            {hasStar ? (
              <>
                <Check className="h-4 w-4 text-[#F4C453]" /> Replay Barista Glow Lab
              </>
            ) : (
              <>
                <Coffee className="h-4 w-4 text-[#F7C5C2]" /> Launch Barista Glow Lab
              </>
            )}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5EEDB]/45 bg-[#1D3B2A] shadow-2xl"
        >
          <svg
            viewBox="0 0 1000 520"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zone 4 coral-pink terrace, scalloped umbrellas, and flora garden diorama"
          >
            <defs>
              <linearGradient id="z4Vista" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDusk ? '#26243F' : '#B7D9CF'} />
                <stop offset="60%" stopColor={isDusk ? '#7D4E60' : '#F5EEDB'} />
                <stop offset="100%" stopColor={isDusk ? '#3B5654' : '#A8C8B9'} />
              </linearGradient>
            </defs>

            {/* 180-degree valley sky & misty lake horizon */}
            <rect width="1000" height="520" fill="url(#z4Vista)" />
            <path d="M0 205 Q250 135 520 185 T1000 155 L1000 280 L0 280 Z" fill={isDusk ? '#1E312B' : '#4E7C61'} opacity="0.7" />
            <NorfolkPine x={88} y={96} scale={0.95} color={isDusk ? '#162820' : '#244A34'} />
            <NorfolkPine x={918} y={84} scale={1.05} color={isDusk ? '#162820' : '#244A34'} />

            {/* Distant milky-jade lake glint */}
            <ellipse cx="520" cy="238" rx="340" ry="26" fill={isDusk ? '#48686C' : '#A8C8B9'} opacity="0.85" />

            {/* Bright artificial turf garden level (lower) */}
            <path d="M0 328 Q500 288 1000 328 L1000 520 L0 520 Z" fill="#59A84F" />
            {/* Curved Coral-Pink Retaining Wall */}
            <path d="M0 264 Q500 218 1000 264 L1000 338 Q500 292 0 338 Z" fill="#EE7B73" />
            <path d="M0 264 Q500 218 1000 264 L1000 278 Q500 232 0 278 Z" fill="#F7C5C2" />
            <TrailingVine x={145} y={266} length={66} />
            <TrailingVine x={320} y={252} length={58} />
            <TrailingVine x={515} y={244} length={52} />
            <TrailingVine x={710} y={256} length={62} />
            <TrailingVine x={875} y={268} length={54} />

            {/* Pale grey terrace walkway */}
            <path d="M0 426 Q500 388 1000 426 L1000 468 Q500 430 0 468 Z" fill="#D8DADD" />

            {/* Pergola frame for Flora Garden overhead garlands */}
            <rect x="64" y="64" width="12" height="220" fill="#1E2224" />
            <rect x="924" y="64" width="12" height="220" fill="#1E2224" />
            <line x1="56" y1="68" x2="944" y2="68" stroke="#1E2224" strokeWidth="8" />
            <FloralGarland startX={72} endX={500} y={70} sag={34} isDusk={isDusk} />
            <FloralGarland startX={500} endX={928} y={70} sag={30} isDusk={isDusk} />

            {/* Upper Terrace: Scalloped cream-and-coral umbrellas + Pink slatted lounge chairs + Hourglass table */}
            <g transform="translate(230, 174)">
              <ScallopedUmbrella x={0} y={0} scale={1.15} poleHeight={92} />
              {/* Pink slatted lounge chair Left */}
              <g transform="translate(-68, 72)">
                <rect x="0" y="16" width="38" height="22" rx="4" fill="#EE7B73" stroke="#1E2224" strokeWidth="1.5" />
                <rect x="4" y="-8" width="30" height="22" rx="3" fill="#F7C5C2" stroke="#1E2224" strokeWidth="1.5" />
                <line x1="4" y1="38" x2="4" y2="54" stroke="#1E2224" strokeWidth="3" />
                <line x1="34" y1="38" x2="34" y2="54" stroke="#1E2224" strokeWidth="3" />
              </g>
              {/* Coral hourglass side table */}
              <path d="M-14 86 L14 86 L6 106 L14 126 L-14 126 L-6 106 Z" fill="#EE7B73" stroke="#D6333D" strokeWidth="1.5" />
              {/* Black glass round tabletop accent with red signature cup */}
              <ellipse cx="0" cy="86" rx="22" ry="7" fill="#1E2224" />
              <rect x="-5" y="72" width="10" height="12" rx="2" fill="#D6333D" />
              {/* Pink slatted lounge chair Right */}
              <g transform="translate(30, 72)">
                <rect x="0" y="16" width="38" height="22" rx="4" fill="#EE7B73" stroke="#1E2224" strokeWidth="1.5" />
                <rect x="4" y="-8" width="30" height="22" rx="3" fill="#F7C5C2" stroke="#1E2224" strokeWidth="1.5" />
                <line x1="4" y1="38" x2="4" y2="54" stroke="#1E2224" strokeWidth="3" />
                <line x1="34" y1="38" x2="34" y2="54" stroke="#1E2224" strokeWidth="3" />
              </g>
            </g>

            {/* Right Upper Terrace: Scalloped umbrella + Marble table with cane-back chairs */}
            <g transform="translate(760, 178)">
              <ScallopedUmbrella x={0} y={0} scale={1.12} poleHeight={90} />
              <g transform="translate(0, 82)">
                {/* Woven cane-back chairs */}
                <rect x="-58" y="-12" width="24" height="34" rx="8" fill="#D4B07A" stroke="#7B5038" strokeWidth="2" />
                <rect x="34" y="-12" width="24" height="34" rx="8" fill="#D4B07A" stroke="#7B5038" strokeWidth="2" />
                {/* Grey marble-top cafe table */}
                <rect x="-4" y="8" width="8" height="36" fill="#1E2224" />
                <ellipse cx="0" cy="8" rx="40" ry="12" fill="#E8EAEB" stroke="#9AA9B0" strokeWidth="2" />
                {/* Little iced checkered cup + bingsu bowl */}
                <rect x="-16" y="-8" width="12" height="16" rx="2" fill="#D6333D" />
                <ellipse cx="14" cy="2" rx="11" ry="6" fill="#A279C0" />
              </g>
            </g>

            {/* Lower Garden: Shaded Table with Pastel Lime-Yellow Chairs (#DCE888) */}
            <g transform="translate(275, 360)">
              {/* Lime-yellow garden chairs */}
              <rect x="-66" y="10" width="32" height="36" rx="6" fill="#DCE888" stroke="#2F5D42" strokeWidth="2" />
              <rect x="34" y="10" width="32" height="36" rx="6" fill="#DCE888" stroke="#2F5D42" strokeWidth="2" />
              {/* Black glass table with tiny logo circle */}
              <rect x="-3" y="28" width="6" height="42" fill="#1E2224" />
              <ellipse cx="0" cy="26" rx="44" ry="14" fill="#1E2224" />
              <circle cx="0" cy="26" r="8" fill="none" stroke="#EE7B73" strokeWidth="1.5" opacity="0.7" />
            </g>

            <g transform="translate(725, 362)">
              <rect x="-66" y="10" width="32" height="36" rx="6" fill="#DCE888" stroke="#2F5D42" strokeWidth="2" />
              <rect x="34" y="10" width="32" height="36" rx="6" fill="#DCE888" stroke="#2F5D42" strokeWidth="2" />
              <rect x="-3" y="28" width="6" height="42" fill="#1E2224" />
              <ellipse cx="0" cy="26" rx="44" ry="14" fill="#E8EAEB" stroke="#9AA9B0" strokeWidth="2" />
            </g>

            {/* Center Interactive Barista Glow Lab Kiosk Button */}
            <g transform="translate(500, 344)">
              <motion.g
                onClick={onOpenBarista}
                style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                role="button"
                tabIndex={0}
                aria-label="Open Barista Glow Lab mini-game"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onOpenBarista();
                }}
              >
                <circle cx="0" cy="0" r="64" fill="#F4C453" opacity={isDusk ? 0.25 : 0.16} />
                <circle cx="0" cy="0" r="48" fill="#FCF9F2" stroke="#EE7B73" strokeWidth="5" />
                {/* Checkered cup illustration */}
                <polygon points="-14,-22 14,-22 10,16 -10,16" fill="#D6333D" />
                <rect x="-12" y="-12" width="12" height="10" fill="#1B2A4A" />
                <rect x="0" y="-2" width="11" height="10" fill="#1B2A4A" />
                <rect x="-11" y="6" width="11" height="10" fill="#1B2A4A" />
                <line x1="2" y1="-22" x2="8" y2="-34" stroke="#F5EEDB" strokeWidth="3.5" strokeLinecap="round" />
                <g transform="translate(0, 44)">
                  <rect x="-82" y="-13" width="164" height="26" rx="13" fill={hasStar ? '#F4C453' : '#EE7B73'} />
                  <text x="0" y="4" textAnchor="middle" fill="#1E2224" fontSize="10.5" fontWeight="800">
                    {hasStar ? '★ GLOW LAB MASTERED' : 'TAP: BARISTA GLOW LAB'}
                  </text>
                </g>
              </motion.g>
            </g>

            {/* Tropical Framing Botanicals */}
            <FloweringShrub x={96} y={448} scale={1.15} />
            <FloweringShrub x={910} y={446} scale={1.15} flowerColor="#F7C5C2" />
            <BananaLeafCluster x={50} y={422} scale={1.08} className="animate-sway-slow" />
            <BananaLeafCluster x={954} y={422} scale={1.08} flip className="animate-sway-slow" />
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#152B1E]/95 px-5 py-3 text-xs text-[#F5EEDB]">
            <div className="flex items-center gap-2">
              <Star className={`h-4 w-4 ${hasStar ? 'fill-[#F4C453] text-[#F4C453]' : 'text-[#F7C5C2]'}`} />
              <span>
                {hasStar
                  ? 'Glow Meter +100% achieved! Stroll down to the Campsite Lake & Fountain.'
                  : 'Craft a Collagen Coffee, Big Breakfast Waffle, or Summer Bingsu to win Star #4.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onNextZone}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3.5 py-1.5 font-semibold text-[#FCF9F2] transition hover:bg-white/22"
            >
              Down to Campsite Lake
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
