import { Moon, RotateCcw, Sparkles, Star, Sun, Volume2, VolumeX, UtensilsCrossed } from 'lucide-react';
import { motion } from 'framer-motion';
import type { MoodMode, StarId } from '../../types/cafe';
import { MascotLogo } from './MascotLogo';

interface FloatingHUDProps {
  collectedStars: StarId[];
  mood: MoodMode;
  muted: boolean;
  onToggleMood: () => void;
  onToggleMute: () => void;
  onReplayDrone: () => void;
  onSkipToMenu: () => void;
  onJumpToReward: () => void;
}

export function FloatingHUD({
  collectedStars,
  mood,
  muted,
  onToggleMood,
  onToggleMute,
  onReplayDrone,
  onSkipToMenu,
  onJumpToReward,
}: FloatingHUDProps) {
  const starCount = collectedStars.length;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        {/* Left: Compact Brand + Star Quest Pill */}
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#F5EEDB]/35 bg-[#1D3B2A]/85 py-1.5 pl-1.5 pr-3 text-[#F5EEDB] shadow-lg backdrop-blur-md">
          <MascotLogo size={32} />
          <div className="hidden leading-none sm:block">
            <p className="font-display text-xs font-semibold tracking-tight text-[#FCF9F2]">
              Bliss Babe
            </p>
            <p className="text-[10px] text-[#F7C5C2]">Palimbayan KL</p>
          </div>
          <div className="mx-0.5 hidden h-5 w-px bg-white/15 sm:block" />
          <button
            type="button"
            onClick={onJumpToReward}
            aria-label={`Collected ${starCount} of 5 Collagen Glow Stars. View stamp card.`}
            className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold transition hover:bg-white/20"
          >
            {[1, 2, 3, 4, 5].map((id) => {
              const earned = collectedStars.includes(id as StarId);
              return (
                <motion.span
                  key={id}
                  initial={false}
                  animate={earned ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Star
                    className={`h-3.5 w-3.5 ${
                      earned ? 'fill-[#F4C453] text-[#F4C453] drop-shadow-[0_0_5px_rgba(244,196,83,0.85)]' : 'text-white/35'
                    }`}
                  />
                </motion.span>
              );
            })}
            <span className="font-mono-num ml-1 text-[11px] text-[#FCF9F2]">{starCount}/5</span>
            {starCount === 5 && <Sparkles className="ml-0.5 h-3 w-3 text-[#F4C453]" />}
          </button>
        </div>

        {/* Right: Dual-mode Skip pill + Ambient & Mood toggles */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onSkipToMenu}
            id="hud-skip-to-menu"
            className="flex items-center gap-1.5 rounded-full border border-[#F7C5C2]/50 bg-[#EE7B73] px-3 py-2 text-xs font-semibold text-[#1E2224] shadow-lg transition hover:bg-[#f18f88] active:scale-95"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Skip to Menu & Visit Info</span>
            <span className="sm:hidden">Menu</span>
          </button>

          <button
            type="button"
            onClick={onToggleMood}
            id="hud-mood-toggle"
            aria-label={mood === 'morning' ? 'Switch to Warm Dusk mood' : 'Switch to Bright Morning mood'}
            title={mood === 'morning' ? 'Warm Glowing Dusk' : 'Bright Morning Forest'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EEDB]/30 bg-[#1D3B2A]/85 text-[#F5EEDB] shadow-lg backdrop-blur-md transition hover:bg-[#2F5D42] active:scale-95"
          >
            {mood === 'morning' ? (
              <Moon className="h-4 w-4 text-[#F7C5C2]" />
            ) : (
              <Sun className="h-4 w-4 text-[#F4C453]" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            id="hud-sound-toggle"
            aria-label={muted ? 'Unmute ambient forest soundscape' : 'Mute ambient forest soundscape'}
            title={muted ? 'Enable Forest Audio' : 'Mute Forest Audio'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EEDB]/30 bg-[#1D3B2A]/85 text-[#F5EEDB] shadow-lg backdrop-blur-md transition hover:bg-[#2F5D42] active:scale-95"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-[#F7C5C2]/70" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#DCE888]" />
            )}
          </button>

          <button
            type="button"
            onClick={onReplayDrone}
            id="hud-replay-drone"
            aria-label="Replay simulated drone tour"
            title="Replay Drone Tour"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#F5EEDB]/30 bg-[#1D3B2A]/85 text-[#F5EEDB] shadow-lg backdrop-blur-md transition hover:bg-[#2F5D42] active:scale-95 md:flex"
          >
            <RotateCcw className="h-4 w-4 text-[#F5EEDB]" />
          </button>
        </div>
      </div>
    </header>
  );
}
