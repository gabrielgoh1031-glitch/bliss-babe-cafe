import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles, Star, Wind, X } from 'lucide-react';
import { CAFE_CONFIG } from '../../config/cafeData';
import { soundEngine } from '../../utils/soundEngine';

interface PitmasterGameProps {
  open: boolean;
  alreadyWon: boolean;
  onClose: () => void;
  onWin: () => void;
}

const SWEET_MIN = 225;
const SWEET_MAX = 275;
const GOAL_COOK = 100;

export function PitmasterGame({ open, alreadyWon, onClose, onWin }: PitmasterGameProps) {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'won' | 'failed'>('ready');
  const [temp, setTemp] = useState(210);
  const [damper, setDamper] = useState(50); // 0 to 100
  const [cook, setCook] = useState(0);
  const [timeLeft, setTimeLeft] = useState(18);
  const [steamBurst, setSteamBurst] = useState(false);

  const damperRef = useRef(damper);
  damperRef.current = damper;

  const startGame = () => {
    soundEngine.unlock();
    soundEngine.playSizzleBurst(0.35);
    setTemp(215);
    setDamper(50);
    setCook(0);
    setTimeLeft(18);
    setSteamBurst(false);
    setPhase('playing');
  };

  useEffect(() => {
    if (!open) {
      setPhase('ready');
      return;
    }
  }, [open]);

  useEffect(() => {
    if (phase !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          setPhase('failed');
          return 0;
        }
        return Math.max(0, Number((prev - 0.1).toFixed(1)));
      });

      setTemp((curr) => {
        // Damper controls heat drift: < 40 cools down, > 58 pushes heat upward
        const airflowDrift = (damperRef.current - 44) * 0.11;
        const naturalCool = -0.65;
        const next = Math.max(150, Math.min(340, curr + airflowDrift + naturalCool));

        if (next >= SWEET_MIN && next <= SWEET_MAX) {
          setCook((c) => {
            const updated = Math.min(GOAL_COOK, c + 1.55);
            if (updated >= GOAL_COOK) {
              soundEngine.playSizzleBurst(0.8);
              setSteamBurst(true);
              setPhase('won');
            }
            return updated;
          });
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'won') {
      onWin();
    }
  }, [phase, onWin]);

  const handleAddLog = () => {
    if (phase !== 'playing') return;
    soundEngine.playSizzleBurst(0.22);
    setTemp((t) => Math.min(340, t + 26));
  };

  const inSweetSpot = temp >= SWEET_MIN && temp <= SWEET_MAX;
  const tempAngle = ((temp - 150) / (340 - 150)) * 180 - 90;
  const tempStatus =
    temp < SWEET_MIN ? 'Too Cool — Add Firewood' : temp > SWEET_MAX ? 'Too Hot — Close Damper' : 'Perfect Smoke!';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B14]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="12-Hour Pitmaster mini-game"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#F5EEDB]/35 bg-[#1E2224] text-[#FCF9F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#16191B] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C66B4F] text-[#FCF9F2]">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold leading-tight">12-Hour Pitmaster</h3>
                  <p className="text-[11px] text-[#F7C5C2]">Zone 2 • Smoked Beef & Lamb Mini-Game</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Pitmaster game"
                className="rounded-lg p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {phase === 'ready' && (
                <div className="text-center">
                  <img
                    src={CAFE_CONFIG.media.smokehousePlatter}
                    alt="12-hour smoked beef brisket and lamb ribs illustration"
                    className="mx-auto mb-4 h-44 w-full rounded-2xl object-cover shadow-md"
                  />
                  <p className="text-sm leading-relaxed text-[#E3E7E5]">
                    Keep the offset smoker inside the glowing green <strong>Perfect Smoke</strong> zone (225°F – 275°F) to slow-cook our Smoked Beef & Lamb!
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-[#F5EEDB]/85">
                    <span className="rounded-full bg-white/10 px-3 py-1">Tap Firewood to boost heat</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">Slide Damper for airflow</span>
                  </div>
                  <button
                    type="button"
                    onClick={startGame}
                    id="pitmaster-start-btn"
                    className="mt-6 w-full rounded-full bg-[#EE7B73] py-3.5 text-sm font-bold text-[#1E2224] shadow-lg transition hover:bg-[#f28d86] active:scale-95"
                  >
                    {alreadyWon ? 'Replay Pitmaster Challenge' : 'Light the Firebox (18s)'}
                  </button>
                </div>
              )}

              {phase === 'playing' && (
                <div>
                  {/* Timer + Tenderness bar */}
                  <div className="mb-4 flex items-center justify-between text-xs font-semibold">
                    <span className="font-mono-num rounded-full bg-white/10 px-3 py-1 text-[#F4C453]">
                      TIME {timeLeft.toFixed(1)}s
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 ${
                        inSweetSpot ? 'bg-[#59A84F] text-[#FCF9F2]' : 'bg-[#D6333D]/85 text-white'
                      }`}
                    >
                      {tempStatus}
                    </span>
                  </div>

                  {/* Analog Smoker Gauge SVG */}
                  <div className="relative mx-auto flex max-w-xs flex-col items-center">
                    <svg viewBox="0 0 260 150" className="w-full" aria-hidden="true">
                      {/* Base arc */}
                      <path
                        d="M30 130 A100 100 0 0 1 230 130"
                        fill="none"
                        stroke="#373D40"
                        strokeWidth="22"
                        strokeLinecap="round"
                      />
                      {/* Cool blue-grey arc */}
                      <path
                        d="M30 130 A100 100 0 0 1 79 44"
                        fill="none"
                        stroke="#6E7F89"
                        strokeWidth="22"
                        strokeLinecap="round"
                      />
                      {/* Perfect Smoke green sweet spot */}
                      <path
                        d="M79 44 A100 100 0 0 1 172 39"
                        fill="none"
                        stroke="#59A84F"
                        strokeWidth="22"
                      />
                      {/* Too Hot red arc */}
                      <path
                        d="M172 39 A100 100 0 0 1 230 130"
                        fill="none"
                        stroke="#D6333D"
                        strokeWidth="22"
                        strokeLinecap="round"
                      />
                      {/* Needle */}
                      <g transform={`translate(130, 130) rotate(${tempAngle})`}>
                        <line x1="0" y1="0" x2="0" y2="-86" stroke="#FCF9F2" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="0" cy="0" r="10" fill="#EE7B73" stroke="#FCF9F2" strokeWidth="3" />
                      </g>
                    </svg>
                    <div className="font-mono-num -mt-2 text-2xl font-bold text-[#FCF9F2]">
                      {Math.round(temp)}°F
                    </div>
                  </div>

                  {/* Cook progress meter */}
                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-xs text-[#DCE5DF]">
                      <span>Smoked Beef & Lamb Tenderness</span>
                      <span className="font-mono-num font-bold">{Math.round(cook)}%</span>
                    </div>
                    <div className="h-3.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#C66B4F] via-[#F4C453] to-[#59A84F]"
                        animate={{ width: `${cook}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleAddLog}
                      id="pitmaster-add-log"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-[#C66B4F] px-4 py-3.5 text-sm font-bold text-[#FCF9F2] shadow-md transition hover:bg-[#d47a5e] active:scale-95"
                    >
                      <Flame className="h-4 w-4 text-[#FFE17A]" />
                      + Add Firewood (+26°F)
                    </button>

                    <div className="rounded-2xl bg-white/8 px-4 py-2.5">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-[#F5EEDB]">
                        <span className="flex items-center gap-1">
                          <Wind className="h-3.5 w-3.5 text-[#A8C8B9]" />
                          Airflow Damper
                        </span>
                        <span className="font-mono-num">{damper}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={damper}
                        onChange={(e) => setDamper(Number(e.target.value))}
                        aria-label="Smoker airflow damper slider"
                        className="w-full accent-[#EE7B73]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {phase === 'won' && (
                <div className="relative text-center">
                  {steamBurst && (
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0.9 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      transition={{ duration: 1.1 }}
                      className="pointer-events-none absolute inset-x-12 top-6 h-28 rounded-full bg-[#FCF9F2]/40 blur-xl"
                    />
                  )}
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4C453] text-[#1D3B2A] shadow-lg">
                    <Star className="h-8 w-8 fill-[#1D3B2A]" />
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-[#FCF9F2]">
                    Perfect 12-Hour Smoke!
                  </h4>
                  <p className="mt-1 text-sm text-[#F7C5C2]">
                    Sizzling steam burst! You earned <strong>Star #2 (Pitmaster Flame)</strong>.
                  </p>
                  <img
                    src={CAFE_CONFIG.media.smokehousePlatter}
                    alt="Perfectly smoked beef brisket and lamb"
                    className="mx-auto mt-4 h-36 w-full rounded-2xl object-cover"
                  />
                  <div className="mt-5 flex gap-2">
                    <button
                      type="button"
                      onClick={startGame}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-3 text-xs font-semibold text-[#FCF9F2] hover:bg-white/20"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Play Again
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#EE7B73] py-3 text-xs font-bold text-[#1E2224] hover:bg-[#f28d86]"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Back to Cafe
                    </button>
                  </div>
                </div>
              )}

              {phase === 'failed' && (
                <div className="text-center">
                  <h4 className="font-display text-2xl font-semibold text-[#FCF9F2]">
                    Smoke Almost Ready!
                  </h4>
                  <p className="mt-2 text-sm text-[#DCE5DF]">
                    Your brisket reached <strong>{Math.round(cook)}%</strong> tenderness. Try nudging the damper near 45–55% and tapping firewood gently!
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-5 w-full rounded-full bg-[#EE7B73] py-3.5 text-sm font-bold text-[#1E2224] hover:bg-[#f28d86]"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
