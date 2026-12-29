import { motion } from 'framer-motion';
import { Check, ChevronDown, Flame, Star } from 'lucide-react';
import { ZONES } from '../../config/cafeData';
import type { MoodMode } from '../../types/cafe';
import { BananaLeafCluster, NorfolkPine, TrailingVine } from '../world/Botanicals';

interface Zone2Props {
  mood: MoodMode;
  hasStar: boolean;
  onOpenPitmaster: () => void;
  onNextZone: () => void;
}

export function Zone2Smokehouse({ mood, hasStar, onOpenPitmaster, onNextZone }: Zone2Props) {
  const isDusk = mood === 'dusk';
  const meta = ZONES[1];

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-8"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #223B2D 0%, #262A2C 55%, #1D3B2A 100%)'
          : 'linear-gradient(180deg, #3D6B4E 0%, #2F5D42 52%, #244734 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:pr-44">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#1E2224] px-2.5 py-1 text-[11px] font-semibold text-[#F5EEDB]">
                ZONE 02 • {meta.elevationLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C66B4F] px-2.5 py-1 text-[11px] font-semibold text-[#FCF9F2]">
                <Flame className="h-3 w-3" />
                Mini-Game 1
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FCF9F2] sm:text-4xl">
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#DCE5DF]">
              {meta.subtitle} Step up to the matte-black offset smoker to play <strong>"12-Hour Pitmaster"</strong> and earn Star #2.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenPitmaster}
            id="zone2-open-pitmaster"
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-md transition active:scale-95 ${
              hasStar
                ? 'border border-[#F4C453]/60 bg-[#1E2224] text-[#F4C453]'
                : 'bg-[#EE7B73] text-[#1E2224] hover:bg-[#f28d86]'
            }`}
          >
            {hasStar ? (
              <>
                <Check className="h-4 w-4" /> Replay Pitmaster Game
              </>
            ) : (
              <>
                <Flame className="h-4 w-4" /> Play "12-Hour Pitmaster"
              </>
            )}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5EEDB]/30 bg-[#1E2224] shadow-2xl"
        >
          <svg
            viewBox="0 0 1000 520"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Zone 2 outdoor smokehouse and firewood deck diorama"
          >
            <defs>
              <linearGradient id="z2Bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDusk ? '#1F2633' : '#2C563C'} />
                <stop offset="100%" stopColor={isDusk ? '#17231E' : '#1D3B2A'} />
              </linearGradient>
              <radialGradient id="fireGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#FFE17A" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#F06B37" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#D6333D" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1000" height="520" fill="url(#z2Bg)" />
            <NorfolkPine x={90} y={70} scale={1.1} color="#173021" opacity={0.85} />
            <NorfolkPine x={910} y={62} scale={1.15} color="#173021" opacity={0.85} />

            {/* Coral-pink upper retaining wall behind gravel deck */}
            <path d="M0 245 Q500 205 1000 245 L1000 318 Q500 278 0 318 Z" fill="#EE7B73" />
            <path d="M0 245 Q500 205 1000 245 L1000 258 Q500 218 0 258 Z" fill="#F7C5C2" />
            <TrailingVine x={180} y={248} length={58} />
            <TrailingVine x={360} y={232} length={46} />
            <TrailingVine x={700} y={236} length={60} />
            <TrailingVine x={850} y={248} length={48} />

            {/* Crushed grey-white gravel area */}
            <path d="M0 318 Q500 278 1000 318 L1000 520 L0 520 Z" fill={isDusk ? '#8E9496' : '#D8DADD'} />
            {/* Gravel speckles */}
            {Array.from({ length: 48 }).map((_, i) => {
              const gx = (i * 173) % 980 + 10;
              const gy = 328 + ((i * 89) % 175);
              return (
                <ellipse
                  key={i}
                  cx={gx}
                  cy={gy}
                  rx={(i % 3) + 2}
                  ry="1.8"
                  fill={i % 2 === 0 ? '#6E7F89' : '#FCF9F2'}
                  opacity="0.45"
                />
              );
            })}

            {/* Stacked chopped firewood logs (Left) */}
            <g transform="translate(105, 314)">
              <rect x="-10" y="64" width="160" height="8" rx="3" fill="#4E3426" />
              {[0, 1, 2].map((row) =>
                Array.from({ length: 5 - (row === 2 ? 1 : 0) }).map((_, col) => {
                  const lx = col * 28 + (row % 2) * 12;
                  const ly = 48 - row * 22;
                  return (
                    <g key={`${row}-${col}`}>
                      <ellipse cx={lx + 14} cy={ly} rx="13" ry="11" fill="#7B5038" stroke="#3D261B" strokeWidth="1.5" />
                      <ellipse cx={lx + 14} cy={ly} rx="8" ry="6.5" fill="#A97252" />
                      <circle cx={lx + 14} cy={ly} r="2.2" fill="#7B5038" />
                    </g>
                  );
                })
              )}
              <text x="68" y="92" textAnchor="middle" fill="#1E2224" fontSize="11" fontWeight="700">
                SEASONED HARDWOOD
              </text>
            </g>

            {/* Large Black Metal Offset Smoker / Grill (Interactive!) */}
            <g transform="translate(335, 196)">
              <motion.g
                onClick={onOpenPitmaster}
                style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
                whileHover={{ scale: 1.02 }}
                role="button"
                tabIndex={0}
                aria-label="Open 12-Hour Pitmaster mini-game"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onOpenPitmaster();
                }}
              >
              {/* Soft fire glow halo around firebox */}
              <circle cx="292" cy="148" r="68" fill="url(#fireGlow)" opacity={isDusk ? 0.9 : 0.45} />

              {/* Animated wisps of fragrant wood smoke from chimney */}
              <g transform="translate(52, 8)">
                <circle cx="0" cy="-6" r="14" fill="#F5EEDB" className="animate-smoke-1" />
                <circle cx="8" cy="-12" r="18" fill="#E8ECEA" className="animate-smoke-2" />
                <circle cx="-4" cy="-16" r="12" fill="#FCF9F2" className="animate-smoke-3" />
              </g>

              {/* Legs & wheels */}
              <rect x="38" y="156" width="12" height="72" fill="#1E2224" />
              <rect x="192" y="156" width="12" height="72" fill="#1E2224" />
              <rect x="278" y="172" width="10" height="56" fill="#1E2224" />
              <line x1="42" y1="204" x2="282" y2="204" stroke="#1E2224" strokeWidth="6" />
              <circle cx="44" cy="226" r="22" fill="#1E2224" stroke="#6E7F89" strokeWidth="4" />
              <circle cx="44" cy="226" r="6" fill="#D8DADD" />

              {/* Chimney stack */}
              <rect x="40" y="6" width="24" height="76" rx="4" fill="#1E2224" />
              <rect x="34" y="2" width="36" height="8" rx="3" fill="#32383B" />

              {/* Main cylindrical smoking barrel */}
              <rect x="24" y="74" width="212" height="94" rx="42" fill="#1E2224" />
              <rect x="44" y="84" width="172" height="36" rx="12" fill="#2B3033" stroke="#454C50" strokeWidth="2" />
              {/* Wooden lid handle */}
              <rect x="108" y="116" width="44" height="8" rx="4" fill="#A97252" />
              {/* Analog dial thermometer */}
              <circle cx="130" cy="98" r="13" fill="#FCF9F2" stroke="#D6333D" strokeWidth="2.5" />
              <line x1="130" y1="98" x2="136" y2="91" stroke="#D6333D" strokeWidth="2.5" strokeLinecap="round" />

              {/* Offset firebox with glowing open door */}
              <rect x="226" y="102" width="98" height="78" rx="12" fill="#1E2224" />
              <rect x="248" y="120" width="58" height="44" rx="6" fill="#121415" />
              {/* Glowing embers */}
              <path d="M254 158 Q266 126 276 146 Q286 120 298 158 Z" fill="#F06B37" />
              <path d="M262 158 Q272 134 278 150 Q284 138 290 158 Z" fill="#FFE17A" />
              {/* Damper wheel */}
              <circle cx="322" cy="142" r="14" fill="#32383B" stroke="#6E7F89" strokeWidth="2" />

              {/* Interactive CTA badge above barrel */}
              <g transform="translate(130, 42)">
                <rect x="-78" y="-15" width="156" height="30" rx="15" fill={hasStar ? '#F4C453' : '#EE7B73'} />
                <text x="0" y="5" textAnchor="middle" fill="#1E2224" fontSize="11.5" fontWeight="800">
                  {hasStar ? '★ SMOKER MASTERED' : 'TAP TO PLAY PITMASTER'}
                </text>
              </g>
              </motion.g>
            </g>

            {/* Folding Prep Table with Butcher Paper & Herbs (Right) */}
            <g transform="translate(720, 326)">
              {/* Legs */}
              <line x1="20" y1="30" x2="8" y2="108" stroke="#1E2224" strokeWidth="5" />
              <line x1="158" y1="30" x2="170" y2="108" stroke="#1E2224" strokeWidth="5" />
              <line x1="20" y1="30" x2="158" y2="108" stroke="#6E7F89" strokeWidth="3" />
              {/* Table top */}
              <rect x="0" y="18" width="178" height="16" rx="4" fill="#FCF9F2" stroke="#D8DADD" strokeWidth="2" />
              {/* Rustic wooden board + Smoked Beef slices */}
              <rect x="26" y="6" width="96" height="12" rx="3" fill="#7B5038" />
              <rect x="38" y="-4" width="38" height="12" rx="4" fill="#5A2820" />
              <rect x="80" y="-2" width="30" height="10" rx="3" fill="#6E3328" />
              {/* Red sauce squeeze bottle */}
              <rect x="136" y="-8" width="18" height="26" rx="5" fill="#D6333D" />
              <polygon points="145,-18 140,-8 150,-8" fill="#D6333D" />
              <text x="89" y="132" textAnchor="middle" fill="#1E2224" fontSize="11" fontWeight="700">
                12-HR BEEF & LAMB PREP
              </text>
            </g>

            {/* Lush Banana Leaves framing */}
            <BananaLeafCluster x={58} y={390} scale={1.15} className="animate-sway-slow" />
            <BananaLeafCluster x={952} y={396} scale={1.1} flip className="animate-sway-slow" />
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#152B1E]/95 px-5 py-3 text-xs text-[#F5EEDB]">
            <div className="flex items-center gap-2">
              <Star className={`h-4 w-4 ${hasStar ? 'fill-[#F4C453] text-[#F4C453]' : 'text-[#F7C5C2]'}`} />
              <span>
                {hasStar
                  ? 'Smokehouse Beef & Lamb perfected! Follow the sound of water below.'
                  : 'Keep the gauge inside "Perfect Smoke" for 12-hour tenderness to unlock Star #2.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onNextZone}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3.5 py-1.5 font-semibold text-[#FCF9F2] transition hover:bg-white/22"
            >
              To Rock Waterfall
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
