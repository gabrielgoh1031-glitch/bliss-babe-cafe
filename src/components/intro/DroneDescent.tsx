import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Play, UtensilsCrossed } from 'lucide-react';
import { CAFE_CONFIG } from '../../config/cafeData';
import type { MoodMode } from '../../types/cafe';
import { MascotLogo } from '../common/MascotLogo';
import { NorfolkPine, ScallopedUmbrella } from '../world/Botanicals';

interface DroneDescentProps {
  mood: MoodMode;
  onEnterQuest: () => void;
  onSkipToMenu: () => void;
}

/**
 * Simulated aerial drone descent from above the misty rainforest canopy
 * down the winding hillside road, revealing Bliss Babe Cafe @ Palimbayan KL.
 */
export function DroneDescent({ mood, onEnterQuest, onSkipToMenu }: DroneDescentProps) {
  const [altitude, setAltitude] = useState(248);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAltitude(Math.round(248 - eased * 106));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setRevealed(true);
      }
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setAltitude(142);
      setRevealed(true);
      return;
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const isDusk = mood === 'dusk';

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #161E31 0%, #372F4B 44%, #8E515C 78%, #1D3B2A 100%)'
          : 'linear-gradient(180deg, #B8D9D0 0%, #DCEAE3 42%, #F5EEDB 76%, #2F5D42 100%)',
      }}
      aria-label="Aerial drone descent into Bliss Babe Cafe"
    >
      <motion.svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        initial={{ scale: 1.42, y: -60 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDusk ? '#F7C5C2' : '#FFFFFF'} stopOpacity={isDusk ? 0.16 : 0.62} />
            <stop offset="100%" stopColor={isDusk ? '#372F4B' : '#F5EEDB'} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lakeGradIntro" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDusk ? '#48666C' : '#A8C8B9'} />
            <stop offset="100%" stopColor={isDusk ? '#263B40' : '#76A695'} />
          </linearGradient>
        </defs>

        <circle
          cx="900"
          cy="148"
          r={isDusk ? 44 : 68}
          fill={isDusk ? '#FFE8C2' : '#FFF8DC'}
          opacity={isDusk ? 0.86 : 0.9}
        />

        <path
          d="M0 360 Q200 220 420 290 T880 250 T1200 310 L1200 720 L0 720 Z"
          fill={isDusk ? '#253937' : '#507D63'}
          opacity="0.7"
        />

        <motion.path
          d="M-80 340 Q240 290 540 340 T1280 310 L1280 420 L-80 420 Z"
          fill="url(#mistGrad)"
          animate={{ x: [0, 32, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <g>
          <NorfolkPine x={135} y={248} scale={1.15} color={isDusk ? '#192F26' : '#244A34'} />
          <NorfolkPine x={210} y={272} scale={0.9} color={isDusk ? '#1B3429' : '#2F5D42'} />
          <NorfolkPine x={980} y={226} scale={1.2} color={isDusk ? '#192F26' : '#244A34'} />
          <NorfolkPine x={1075} y={258} scale={0.96} color={isDusk ? '#1B3429' : '#2F5D42'} />
          <path
            d="M0 430 Q180 330 390 385 T820 355 T1200 395 L1200 720 L0 720 Z"
            fill={isDusk ? '#152A20' : '#2F5D42'}
          />
        </g>

        <path
          d="M80 365 C220 390, 260 445, 395 452 C510 458, 550 420, 625 462"
          fill="none"
          stroke="#D8DADD"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M80 365 C220 390, 260 445, 395 452 C510 458, 550 420, 625 462"
          fill="none"
          stroke="#6E7F89"
          strokeWidth="2"
          strokeDasharray="10 12"
          opacity="0.55"
        />

        <ellipse cx="760" cy="610" rx="280" ry="72" fill="url(#lakeGradIntro)" />
        <motion.path
          d="M760 605 Q750 562 738 594 M760 605 Q770 562 782 594 M760 605 L760 554"
          stroke="#FCF9F2"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          animate={{ opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        <g transform="translate(595, 456)">
          <path d="M-210 92 Q0 58 210 92 L225 118 Q0 82 -225 118 Z" fill="#59A84F" />
          <path d="M-195 72 Q0 36 195 72 L205 104 Q0 68 -205 104 Z" fill="#EE7B73" />
          <path d="M-165 44 Q0 14 165 44 L172 72 Q0 42 -172 72 Z" fill="#F7C5C2" />
          <rect x="-112" y="-8" width="224" height="52" rx="12" fill="#C66B4F" />
          <path d="M-120 -4 L120 -4 L108 -28 L-108 -28 Z" fill="#EE7B73" />
          <path d="M-92 -4 L-76 -28 M-52 -4 L-40 -28 M-12 -4 L-6 -28 M28 -4 L22 -28 M68 -4 L56 -28" stroke="#FCF9F2" strokeWidth="8" opacity="0.85" />
          <rect x="-64" y="6" width="128" height="10" rx="5" fill="#FF3B6B" opacity={isDusk ? 0.95 : 0.72} />
          <ScallopedUmbrella x={-110} y={24} scale={0.62} poleHeight={34} />
          <ScallopedUmbrella x={112} y={26} scale={0.62} poleHeight={34} />
          <ScallopedUmbrella x={-16} y={48} scale={0.5} poleHeight={26} />
          <g transform="translate(-172, 36)">
            <rect x="0" y="0" width="38" height="18" rx="9" fill="#1E2224" />
            <rect x="34" y="6" width="16" height="14" rx="2" fill="#1E2224" />
            <rect x="6" y="-18" width="5" height="20" fill="#1E2224" />
            <circle cx="8" cy="-26" r="6" fill="#F5EEDB" opacity="0.55" className="animate-smoke-1" />
          </g>
        </g>

        <motion.g
          initial={{ x: 0 }}
          animate={{ x: -95 }}
          transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d="M-80 720 Q120 470 290 720 Z" fill="#1D3B2A" />
          <path d="M-40 520 Q90 420 210 560 Z" fill="#2F5D42" />
        </motion.g>
        <motion.g
          initial={{ x: 0 }}
          animate={{ x: 95 }}
          transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d="M900 720 Q1080 460 1290 720 Z" fill="#1D3B2A" />
          <path d="M970 540 Q1120 410 1280 560 Z" fill="#2F5D42" />
        </motion.g>
      </motion.svg>

      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between px-4 pt-5 sm:px-8">
        <div className="flex items-center gap-2 rounded-full border border-[#F5EEDB]/35 bg-[#1D3B2A]/80 px-3 py-1.5 text-[11px] font-medium text-[#F5EEDB] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#EE7B73]" />
          <span className="font-mono-num">ALT {altitude}m ASL</span>
          <span className="hidden opacity-60 sm:inline">• TTDI HILLS, KL</span>
        </div>

        <button
          type="button"
          onClick={onSkipToMenu}
          id="intro-skip-to-menu"
          className="flex items-center gap-1.5 rounded-full border border-[#F5EEDB]/40 bg-[#FCF9F2]/90 px-3.5 py-1.5 text-xs font-semibold text-[#1D3B2A] shadow-md backdrop-blur-md transition hover:bg-white active:scale-95"
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#D6333D]" />
          Skip to Menu
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-4 mb-6 flex max-w-xl flex-col items-center rounded-3xl border border-[#F5EEDB]/40 bg-[#1D3B2A]/82 px-6 py-7 text-center text-[#FCF9F2] shadow-2xl backdrop-blur-md sm:mb-10 sm:px-9 sm:py-8"
      >
        <div className="mb-3 flex items-center gap-2">
          <MascotLogo size={54} />
        </div>

        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#F4C453]/45 bg-[#F4C453]/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F4C453]">
          <Award className="h-3.5 w-3.5" />
          {CAFE_CONFIG.brand.awardBadge}
        </div>

        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#FCF9F2] sm:text-5xl">
          {CAFE_CONFIG.brand.name}
        </h1>
        <p className="font-display mt-1 text-base italic text-[#F7C5C2] sm:text-lg">
          {CAFE_CONFIG.brand.branch} — {CAFE_CONFIG.brand.tagline}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E7EDE8]/90">
          Descend into our hidden smokehouse forest cafe. Explore 6 hillside terraces, play quick mini-games, and collect 5 Collagen Glow Stars to unlock a cafe reward card.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <motion.button
            type="button"
            onClick={onEnterQuest}
            id="intro-enter-quest"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 rounded-full bg-[#EE7B73] px-6 py-3 text-sm font-bold text-[#1E2224] shadow-lg transition hover:bg-[#f28d86]"
          >
            {revealed ? <Compass className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            Enter The Forest Glow Quest
          </motion.button>
          <button
            type="button"
            onClick={onSkipToMenu}
            className="rounded-full border border-[#F5EEDB]/35 bg-white/10 px-5 py-3 text-sm font-semibold text-[#FCF9F2] transition hover:bg-white/20"
          >
            View Menu & Hours
          </button>
        </div>
      </motion.div>

      <div className="relative z-10 pb-3 text-[11px] font-medium text-[#F5EEDB]/75">
        Jalan Palimbayan, Kampung Palimbayan • Kuala Lumpur
      </div>
    </motion.section>
  );
}
