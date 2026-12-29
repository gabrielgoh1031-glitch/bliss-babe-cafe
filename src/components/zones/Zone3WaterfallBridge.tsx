import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Droplets, Star } from 'lucide-react';
import { ZONES } from '../../config/cafeData';
import type { MoodMode, StarId } from '../../types/cafe';
import { soundEngine } from '../../utils/soundEngine';
import { BananaLeafCluster, HangingFern, PurpleFoliage } from '../world/Botanicals';

interface Zone3Props {
  mood: MoodMode;
  hasStar: boolean;
  onCollectStar: (starId: StarId, title: string, subtitle: string) => void;
  onNextZone: () => void;
}

export function Zone3WaterfallBridge({ mood, hasStar, onCollectStar, onNextZone }: Zone3Props) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [crossing, setCrossing] = useState(false);
  const isDusk = mood === 'dusk';
  const meta = ZONES[2];

  const addRipple = (x: number, y: number) => {
    soundEngine.unlock();
    soundEngine.playRipple();
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1450);
  };

  const handleBridgeTap = () => {
    setCrossing(true);
    addRipple(500, 415);
    window.setTimeout(() => setCrossing(false), 1100);
  };

  const handleDropletFound = () => {
    addRipple(720, 356);
    onCollectStar(
      3,
      'Star #3 Found! Hidden Glow Droplet',
      'Tucked beside the stone birdbath and rainforest ferns!'
    );
  };

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-8"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #1D3B2A 0%, #1F353A 55%, #193026 100%)'
          : 'linear-gradient(180deg, #244734 0%, #2F5D42 50%, #3E715D 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:pr-44">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#1D3B2A] px-2.5 py-1 text-[11px] font-semibold text-[#F5EEDB]">
                ZONE 03 • {meta.elevationLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#A8C8B9] px-2.5 py-1 text-[11px] font-semibold text-[#1D3B2A]">
                <Droplets className="h-3 w-3" />
                Hidden Easter Egg
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FCF9F2] sm:text-4xl">
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#DCE5DF]">
              {meta.subtitle} Tap the stream to send ripples across the pebbles and spot the glowing collagen droplet hidden behind the birdbath & ferns.
            </p>
          </div>

          <button
            type="button"
            onClick={handleBridgeTap}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#A8C8B9]/55 bg-[#1D3B2A]/85 px-5 py-2.5 text-xs font-bold text-[#FCF9F2] shadow-md transition hover:bg-[#2F5D42] active:scale-95"
          >
            {hasStar ? <Check className="h-4 w-4 text-[#F4C453]" /> : <Droplets className="h-4 w-4 text-[#A8C8B9]" />}
            {hasStar ? 'Droplet Discovered!' : 'Cross Wooden Bridge'}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#A8C8B9]/35 bg-[#1D3B2A] shadow-2xl"
        >
          <svg
            viewBox="0 0 1000 520"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zone 3 rock waterfall, curved wooden bridge, and pebble stream diorama"
          >
            <defs>
              <linearGradient id="z3Water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDusk ? '#658F8E' : '#CFE6DD'} />
                <stop offset="100%" stopColor={isDusk ? '#36585A' : '#85B3A2'} />
              </linearGradient>
              <linearGradient id="z3Fall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FCF9F2" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#A8C8B9" stopOpacity="0.72" />
              </linearGradient>
            </defs>

            {/* Rainforest backdrop */}
            <rect width="1000" height="520" fill={isDusk ? '#152A22' : '#254C35'} />
            <circle cx="500" cy="140" r="240" fill={isDusk ? '#36585A' : '#59A84F'} opacity="0.16" />

            {/* Lush turf banks */}
            <path d="M0 290 Q240 245 480 285 T1000 260 L1000 520 L0 520 Z" fill="#59A84F" />
            <path d="M0 325 Q260 280 510 315 T1000 295 L1000 520 L0 520 Z" fill="#3B7843" />

            {/* Stacked Blue-Grey Boulders forming artificial rock waterfall */}
            <g transform="translate(220, 108)">
              <ellipse cx="140" cy="180" rx="185" ry="72" fill="#52616A" />
              <ellipse cx="64" cy="140" rx="76" ry="52" fill="#6E7F89" />
              <ellipse cx="218" cy="136" rx="82" ry="54" fill="#6E7F89" />
              <ellipse cx="136" cy="96" rx="92" ry="56" fill="#7D8E98" />
              <ellipse cx="122" cy="54" rx="58" ry="34" fill="#6E7F89" />
              {/* Moss caps on boulders */}
              <path d="M74 42 Q122 18 168 42 Q122 50 74 42 Z" fill="#59A84F" />
              <path d="M18 112 Q64 90 112 112 Q64 118 18 112 Z" fill="#59A84F" />
              {/* Cascading animated waterfall ribbons */}
              <path
                d="M116 66 Q112 126 106 236 L156 236 Q150 126 146 66 Z"
                fill="url(#z3Fall)"
              />
              <path
                d="M122 68 Q118 134 116 230"
                stroke="#FCF9F2"
                strokeWidth="4"
                strokeDasharray="16 14"
                fill="none"
                className="animate-water-flow"
              />
              <path
                d="M138 68 Q142 134 146 230"
                stroke="#FCF9F2"
                strokeWidth="3.5"
                strokeDasharray="12 12"
                fill="none"
                className="animate-water-flow"
              />
              {/* Splash foam cloud */}
              <motion.ellipse
                cx="132"
                cy="236"
                rx="48"
                ry="12"
                fill="#FCF9F2"
                animate={{ scaleX: [0.92, 1.08, 0.92], opacity: [0.65, 0.9, 0.65] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </g>

            {/* Pebble-lined shallow winding stream (clickable for ripples!) */}
            <g
              onClick={(e) => {
                const svg = e.currentTarget.ownerSVGElement;
                if (!svg) return;
                const pt = svg.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const ctm = svg.getScreenCTM();
                if (!ctm) return;
                const local = pt.matrixTransform(ctm.inverse());
                addRipple(local.x, local.y);
              }}
              style={{ cursor: 'pointer' }}
            >
              <path
                d="M240 340 C360 326, 480 356, 610 388 C740 420, 860 408, 1000 398 L1000 478 C830 492, 680 482, 520 448 C340 412, 190 428, 0 442 L0 368 C100 356, 175 348, 240 340 Z"
                fill="url(#z3Water)"
              />
              {/* Shimmer streaks */}
              <path
                d="M60 402 Q200 386 350 404 M470 408 Q640 434 890 430"
                stroke="#FCF9F2"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="24 22"
                fill="none"
                opacity="0.7"
                className="animate-water-flow"
              />
              {/* Smooth stream pebbles */}
              {[
                [120, 368], [168, 360], [295, 342], [435, 428], [625, 476],
                [740, 472], [860, 468], [930, 400], [82, 438], [210, 426],
              ].map(([px, py], i) => (
                <ellipse
                  key={i}
                  cx={px}
                  cy={py}
                  rx={12 + (i % 3) * 4}
                  ry={7 + (i % 2) * 2}
                  fill={i % 2 === 0 ? '#6E7F89' : '#9AA9B0'}
                />
              ))}

              {/* Active tap ripple rings */}
              {ripples.map((r) => (
                <circle
                  key={r.id}
                  cx={r.x}
                  cy={r.y}
                  r="24"
                  fill="none"
                  stroke="#FCF9F2"
                  strokeWidth="3"
                  className="animate-ripple"
                  style={{ transformOrigin: `${r.x}px ${r.y}px` }}
                />
              ))}
            </g>

            {/* Low Curved Wooden Bridge crossing the stream */}
            <g
              transform="translate(360, 336)"
              onClick={handleBridgeTap}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Walk across the curved wooden bridge"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleBridgeTap();
              }}
            >
              {/* Bridge side shadow */}
              <path d="M0 100 Q140 50 280 100 L280 118 Q140 68 0 118 Z" fill="#1D3B2A" opacity="0.35" />
              {/* Curved timber deck */}
              <path d="M0 84 Q140 28 280 84 L280 104 Q140 48 0 104 Z" fill="#A97252" stroke="#5A3723" strokeWidth="2" />
              {/* Wooden plank lines */}
              {Array.from({ length: 12 }).map((_, i) => {
                const t = i / 11;
                const x = t * 280;
                const y = 84 - Math.sin(t * Math.PI) * 28;
                return <line key={i} x1={x} y1={y} x2={x} y2={y + 20} stroke="#5A3723" strokeWidth="2" opacity="0.6" />;
              })}
              {/* Curved railings */}
              {[20, 80, 140, 200, 260].map((px, i) => {
                const py = 84 - Math.sin(((i + 0.5) / 5) * Math.PI) * 26;
                return <rect key={px} x={px - 4} y={py - 36} width="8" height="38" rx="2" fill="#7B5038" />;
              })}
              <path d="M16 42 Q140 -14 264 42" stroke="#7B5038" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M16 62 Q140 6 264 62" stroke="#A97252" strokeWidth="4" strokeLinecap="round" fill="none" />

              {/* Animated friendly mascot glow dot walking across */}
              {crossing && (
                <motion.g
                  initial={{ x: 18, y: 74 }}
                  animate={{ x: [18, 140, 262], y: [74, 46, 74] }}
                  transition={{ duration: 1.0, ease: 'easeInOut' }}
                >
                  <circle cx="0" cy="-14" r="14" fill="#F4C453" opacity="0.55" />
                  <circle cx="0" cy="-14" r="7" fill="#FCF9F2" stroke="#EE7B73" strokeWidth="3" />
                </motion.g>
              )}
            </g>

            {/* Tree-stump seat (Left bank) */}
            <g transform="translate(178, 294)">
              <rect x="0" y="12" width="46" height="34" rx="6" fill="#7B5038" />
              <ellipse cx="23" cy="12" rx="24" ry="9" fill="#C9A27E" stroke="#5A3723" strokeWidth="2" />
              <ellipse cx="23" cy="12" rx="14" ry="5" fill="none" stroke="#7B5038" strokeWidth="1.2" />
            </g>

            {/* Small stone birdbath / lantern (Right bank) */}
            <g transform="translate(756, 266)">
              <rect x="14" y="42" width="24" height="44" rx="6" fill="#9AA9B0" />
              <ellipse cx="26" cy="42" rx="34" ry="11" fill="#D8DADD" stroke="#6E7F89" strokeWidth="2" />
              <ellipse cx="26" cy="42" rx="26" ry="7" fill="#A8C8B9" />
              {/* Warm lantern cap */}
              <polygon points="26,0 4,22 48,22" fill="#6E7F89" />
              <rect x="14" y="20" width="24" height="14" rx="3" fill={isDusk ? '#FFE8A3' : '#FCF9F2'} />
              {isDusk && <circle cx="26" cy="27" r="26" fill="#F4C453" opacity="0.32" />}
            </g>

            {/* Hidden Glowing Collagen Droplet behind birdbath/ferns (Star #3!) */}
            <g transform="translate(722, 344)">
              <motion.g
                onClick={handleDropletFound}
                style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
                className="animate-pulse-glow"
                whileHover={{ scale: 1.18 }}
                role="button"
                tabIndex={0}
                aria-label="Collect hidden glowing collagen droplet for Star 3"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleDropletFound();
                }}
              >
                <circle cx="0" cy="0" r="26" fill="#F4C453" opacity={hasStar ? 0.14 : 0.36} />
                <path
                  d="M0 -18 C12 -2, 16 6, 16 14 C16 24, 9 30, 0 30 C-9 30, -16 24, -16 14 C-16 6, -12 -2, 0 -18 Z"
                  fill={hasStar ? '#F4C453' : '#FF8BA0'}
                  stroke="#FCF9F2"
                  strokeWidth="2.5"
                />
                <circle cx="-5" cy="10" r="3.5" fill="#FCF9F2" opacity="0.85" />
                {!hasStar && (
                  <text x="0" y="47" textAnchor="middle" fill="#FCF9F2" fontSize="10" fontWeight="800">
                    SHHH! TAP ★
                  </text>
                )}
              </motion.g>
            </g>

            {/* Lush ferns, elephant ears, purple foliage */}
            <HangingFern x={684} y={322} scale={0.95} />
            <PurpleFoliage x={842} y={310} scale={1.15} />
            <BananaLeafCluster x={72} y={318} scale={1.2} className="animate-sway-slow" />
            <BananaLeafCluster x={936} y={300} scale={1.12} flip className="animate-sway-slow" />
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#152B1E]/95 px-5 py-3 text-xs text-[#F5EEDB]">
            <div className="flex items-center gap-2">
              <Star className={`h-4 w-4 ${hasStar ? 'fill-[#F4C453] text-[#F4C453]' : 'text-[#F7C5C2]'}`} />
              <span>
                {hasStar
                  ? 'You found the hidden collagen droplet! Head onto the Coral-Pink Terrace.'
                  : 'Hint: Look closely beside the stone birdbath & ferns for the glowing droplet!'}
              </span>
            </div>
            <button
              type="button"
              onClick={onNextZone}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3.5 py-1.5 font-semibold text-[#FCF9F2] transition hover:bg-white/22"
            >
              Up to Coral Terrace
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
