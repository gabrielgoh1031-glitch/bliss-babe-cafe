import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Info, Sparkles, Star } from 'lucide-react';
import { ZONES } from '../../config/cafeData';
import type { MoodMode, StarId } from '../../types/cafe';
import { soundEngine } from '../../utils/soundEngine';
import { BananaLeafCluster, NorfolkPine, ScallopedUmbrella } from '../world/Botanicals';

interface Zone5Props {
  mood: MoodMode;
  hasStar: boolean;
  duckFeeds: number;
  onFeedDucks: () => void;
  onCollectStar: (starId: StarId, title: string, subtitle: string) => void;
  onNextZone: () => void;
}

interface Swimmer {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  kind: 'duck' | 'goose' | 'koi';
  phase: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

interface Crumb {
  x: number;
  y: number;
  life: number;
}

/**
 * Zone 5 — The Campsite Lake & Fountain.
 * Live 60fps HTML5 Canvas for the milky-jade lake, animated central fountain jet,
 * swimming ducks, geese, koi fish, and tap-to-toss-crumbs interaction!
 */
export function Zone5CampsiteLake({
  mood,
  hasStar,
  duckFeeds,
  onFeedDucks,
  onCollectStar,
  onNextZone,
}: Zone5Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const swimmersRef = useRef<Swimmer[]>([
    { x: 250, y: 215, targetX: 340, targetY: 225, kind: 'duck', phase: 0, color: '#FCF9F2' },
    { x: 295, y: 235, targetX: 400, targetY: 245, kind: 'duck', phase: 1.5, color: '#F5EEDB' },
    { x: 740, y: 210, targetX: 660, targetY: 228, kind: 'goose', phase: 2.3, color: '#FCF9F2' },
    { x: 410, y: 278, targetX: 540, targetY: 272, kind: 'koi', phase: 0.7, color: '#EE7B73' },
    { x: 595, y: 266, targetX: 465, targetY: 280, kind: 'koi', phase: 3.1, color: '#F4C453' },
    { x: 645, y: 286, targetX: 510, targetY: 270, kind: 'koi', phase: 4.5, color: '#D6333D' },
  ]);
  const ripplesRef = useRef<Ripple[]>([]);
  const crumbsRef = useRef<Crumb[]>([]);
  const moodRef = useRef<MoodMode>(mood);
  moodRef.current = mood;

  const [showMiniZoo, setShowMiniZoo] = useState(false);
  const [sparkleVisible, setSparkleVisible] = useState(!hasStar);
  const meta = ZONES[4];
  const isDusk = mood === 'dusk';

  useEffect(() => {
    setSparkleVisible(!hasStar);
  }, [hasStar]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const W = 1000;
    const H = 360;
    let tick = 0;

    const render = () => {
      tick += 0.025;
      const dusk = moodRef.current === 'dusk';

      // Clear
      ctx.clearRect(0, 0, W, H);

      // Milky-jade lake water gradient
      const lakeGrad = ctx.createLinearGradient(0, 80, 0, H);
      if (dusk) {
        lakeGrad.addColorStop(0, '#3D5F61');
        lakeGrad.addColorStop(1, '#243C3F');
      } else {
        lakeGrad.addColorStop(0, '#B9D6C9');
        lakeGrad.addColorStop(0.55, '#A8C8B9');
        lakeGrad.addColorStop(1, '#7CA697');
      }
      ctx.fillStyle = lakeGrad;
      ctx.beginPath();
      ctx.ellipse(500, 212, 430, 126, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gentle rim shadow
      ctx.strokeStyle = dusk ? 'rgba(255,255,255,0.12)' : 'rgba(29,59,42,0.16)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Soft horizontal water shimmer lines
      ctx.strokeStyle = dusk ? 'rgba(247,197,194,0.16)' : 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const sy = 155 + i * 26;
        const sx = 220 + ((i * 115 + Math.sin(tick + i) * 36) % 420);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 68, sy);
        ctx.stroke();
      }

      // Draw ripples
      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.02);
      for (const r of ripplesRef.current) {
        r.r += 1.5;
        r.alpha *= 0.96;
        ctx.strokeStyle = `rgba(252, 249, 242, ${r.alpha})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.r, r.r * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw crumbs
      crumbsRef.current = crumbsRef.current.filter((c) => c.life > 0);
      for (const c of crumbsRef.current) {
        c.life -= 0.008;
        ctx.fillStyle = `rgba(244, 196, 83, ${Math.min(1, c.life)})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Central live animated water fountain jet
      const fx = 500;
      const fy = 188;
      // Fountain base ring ripple
      const fPulse = (tick * 22) % 48;
      ctx.strokeStyle = `rgba(252,249,242,${0.65 - fPulse / 74})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(fx, fy + 4, 18 + fPulse, 6 + fPulse * 0.25, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Spray arcs
      for (let i = -3; i <= 3; i++) {
        const arcH = 82 - Math.abs(i) * 10 + Math.sin(tick * 6 + i) * 6;
        const spread = i * 16;
        ctx.strokeStyle = 'rgba(252, 249, 242, 0.85)';
        ctx.lineWidth = i === 0 ? 5 : 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(fx + spread * 0.55, fy - arcH, fx + spread * 1.45, fy + 6);
        ctx.stroke();
      }
      // Sparkling droplets around fountain peak
      for (let d = 0; d < 10; d++) {
        const dt = (tick * 1.8 + d * 0.37) % 1;
        const dx = fx + Math.sin(d * 2.1) * 52 * dt;
        const dy = fy - Math.sin(dt * Math.PI) * 92 + 4;
        ctx.fillStyle = `rgba(255, 255, 255, ${1 - dt})`;
        ctx.beginPath();
        ctx.arc(dx, dy, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw koi, ducks, geese
      for (const s of swimmersRef.current) {
        const dx = s.targetX - s.x;
        const dy = s.targetY - s.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 10) {
          s.targetX = 180 + Math.random() * 640;
          s.targetY = s.kind === 'koi' ? 235 + Math.random() * 65 : 175 + Math.random() * 88;
        } else {
          const speed = s.kind === 'koi' ? 1.15 : 0.85;
          s.x += (dx / dist) * speed;
          s.y += (dy / dist) * speed;
        }

        const dir = dx >= 0 ? 1 : -1;
        ctx.save();
        ctx.translate(s.x, s.y + Math.sin(tick * 2.2 + s.phase) * 2.2);
        ctx.scale(dir, 1);

        if (s.kind === 'koi') {
          // Graceful koi fish under water surface
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, 12, 4.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-10, 0);
          ctx.lineTo(-19, -5 + Math.sin(tick * 7 + s.phase) * 2);
          ctx.lineTo(-19, 5 + Math.sin(tick * 7 + s.phase) * 2);
          ctx.closePath();
          ctx.fill();
        } else {
          const isGoose = s.kind === 'goose';
          // Water wake
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, 8, isGoose ? 22 : 17, 5, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Cute body
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, isGoose ? 18 : 14, isGoose ? 10 : 8.5, 0, 0, Math.PI * 2);
          ctx.fill();
          // Wing curve
          ctx.strokeStyle = '#D8DADD';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(-2, -1, 6, 0, Math.PI);
          ctx.stroke();
          // Neck & Head
          ctx.fillStyle = s.color;
          if (isGoose) {
            ctx.beginPath();
            ctx.moveTo(10, -4);
            ctx.quadraticCurveTo(16, -24, 15, -24);
            ctx.lineWidth = 7;
            ctx.strokeStyle = s.color;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(16, -25, 6.5, 0, Math.PI * 2);
            ctx.fill();
            // Orange beak
            ctx.fillStyle = '#F07C38';
            ctx.beginPath();
            ctx.moveTo(22, -26);
            ctx.lineTo(31, -23);
            ctx.lineTo(22, -21);
            ctx.closePath();
            ctx.fill();
            // Tiny eye
            ctx.fillStyle = '#1E2224';
            ctx.beginPath();
            ctx.arc(18, -26.5, 1.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(11, -9, 6.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#F4B43A';
            ctx.beginPath();
            ctx.moveTo(16, -10);
            ctx.lineTo(23, -8);
            ctx.lineTo(16, -6);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#1E2224';
            ctx.beginPath();
            ctx.arc(12.5, -10.5, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Draw gentle flying birds silhouettes above lake
      ctx.strokeStyle = dusk ? 'rgba(247,197,194,0.65)' : 'rgba(29,59,42,0.55)';
      ctx.lineWidth = 2;
      for (let b = 0; b < 3; b++) {
        const bx = ((tick * 34 + b * 290) % (W + 120)) - 60;
        const by = 42 + b * 20 + Math.sin(tick * 2 + b) * 8;
        const flap = Math.sin(tick * 6 + b * 1.4) * 5;
        ctx.beginPath();
        ctx.moveTo(bx - 12, by + flap);
        ctx.quadraticCurveTo(bx - 5, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 5, by - 5, bx + 12, by + flap);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleLakeClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    soundEngine.playRipple();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1000;
    const y = ((e.clientY - rect.top) / rect.height) * 360;

    ripplesRef.current.push({ x, y, r: 10, alpha: 0.9 });
    crumbsRef.current.push(
      { x: x - 6, y: y - 2, life: 1.2 },
      { x: x + 8, y: y + 3, life: 1.1 },
      { x: x + 1, y: y - 5, life: 1.0 }
    );

    // Beckon ducks, geese, and koi playfully toward the crumbs!
    swimmersRef.current.forEach((s, idx) => {
      s.targetX = Math.max(150, Math.min(850, x + (idx - 2.5) * 26));
      s.targetY = Math.max(150, Math.min(295, y + ((idx % 2) * 18 - 9)));
    });

    onFeedDucks();
    setShowMiniZoo(true);
    if (!hasStar) {
      onCollectStar(
        5,
        'Star #5 Unlocked! Lakeside Ripple',
        'All ducks, geese & koi love you — claim your reward card in Zone 6!'
      );
    }
  };

  return (
    <section
      id={meta.id}
      data-zone={meta.id}
      className="relative flex min-h-[96vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-8"
      style={{
        background: isDusk
          ? 'linear-gradient(180deg, #243832 0%, #1F322E 58%, #262229 100%)'
          : 'linear-gradient(180deg, #59A84F 0%, #3E7F4B 52%, #2F5D42 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:pr-44">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#1D3B2A] px-2.5 py-1 text-[11px] font-semibold text-[#F5EEDB]">
                ZONE 05 • {meta.elevationLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#A8C8B9] px-2.5 py-1 text-[11px] font-semibold text-[#1D3B2A]">
                <Sparkles className="h-3 w-3" />
                Wildlife & Family Spot
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FCF9F2] sm:text-4xl">
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#E4EDE7]">
              {meta.subtitle} Tap anywhere on the milky-jade lake to toss crumbs — watch the ducks, geese & koi swim right over to reveal Star #5!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowMiniZoo((v) => !v)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#F5EEDB]/35 bg-[#1D3B2A]/85 px-4 py-2.5 text-xs font-bold text-[#FCF9F2] shadow-md transition hover:bg-[#2F5D42]"
          >
            <Info className="h-4 w-4 text-[#DCE888]" />
            Mini Zoo & Family Info
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5EEDB]/35 bg-[#1D3B2A] shadow-2xl"
        >
          {/* Decorative shoreline SVG behind canvas */}
          <div className="relative aspect-[1000/480] w-full overflow-hidden">
            <svg
              viewBox="0 0 1000 480"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <rect width="1000" height="480" fill={isDusk ? '#192E28' : '#59A84F'} />
              <path d="M0 0 L1000 0 L1000 175 Q500 118 0 175 Z" fill={isDusk ? '#17232F' : '#9CC7BA'} />
              <NorfolkPine x={80} y={10} scale={1.1} color={isDusk ? '#11221B' : '#1D3B2A'} />
              <NorfolkPine x={920} y={14} scale={1.15} color={isDusk ? '#11221B' : '#1D3B2A'} />

              {/* Left Campsite: Octagonal umbrella & folding camp chairs */}
              <g transform="translate(152, 86)">
                <ScallopedUmbrella x={0} y={0} scale={0.95} topColor="#D8DADD" trimColor="#6E7F89" poleHeight={78} />
                <polygon points="-44,68 -18,68 -24,96 -50,96" fill="#1E2224" />
                <polygon points="18,68 44,68 50,96 24,96" fill="#C66B4F" />
              </g>
              {/* Right Campsite: Octagonal beige umbrella & folding camp chairs */}
              <g transform="translate(848, 92)">
                <ScallopedUmbrella x={0} y={0} scale={0.95} topColor="#F5EEDB" trimColor="#A97252" poleHeight={76} />
                <polygon points="-42,66 -16,66 -22,94 -48,94" fill="#2F5D42" />
                <polygon points="18,66 44,66 50,94 24,94" fill="#1E2224" />
              </g>
              <BananaLeafCluster x={54} y={376} scale={1.1} className="animate-sway-slow" />
              <BananaLeafCluster x={946} y={376} scale={1.08} flip className="animate-sway-slow" />
            </svg>

            {/* Interactive 60fps Canvas Lake */}
            <canvas
              ref={canvasRef}
              width={1000}
              height={360}
              onClick={handleLakeClick}
              aria-label="Interactive lake — click or tap to toss crumbs to ducks, geese, and koi fish"
              className="absolute inset-x-0 bottom-0 h-[76%] w-full cursor-pointer touch-manipulation"
            />

            {/* Floating Tap Prompt / Star Sparkle */}
            {sparkleVisible && (
              <div className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
                <div className="animate-float-gentle rounded-full border border-[#F4C453] bg-[#1D3B2A]/85 px-4 py-1.5 text-xs font-bold text-[#F4C453] shadow-lg backdrop-blur-sm">
                  Tap lake to toss crumbs ★
                </div>
              </div>
            )}

            {/* Mini Zoo & Family Spot Info Card */}
            {showMiniZoo && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-4 top-4 z-20 max-w-xs rounded-2xl border border-[#F5EEDB]/40 bg-[#FCF9F2]/95 p-4 text-[#1E2224] shadow-xl backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-[#1D3B2A]">
                    Mini Zoo & Family Spot
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowMiniZoo(false)}
                    className="text-xs font-bold text-[#46544B] hover:text-[#1D3B2A]"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#46544B]">
                  Relax on lakeside folding camp chairs under octagonal umbrellas while kids watch our friendly ducks, geese, and shimmering koi glide past the fountain.
                </p>
                <p className="font-mono-num mt-2 text-[11px] font-semibold text-[#2F5D42]">
                  Crumbs tossed this visit: {duckFeeds}
                </p>
              </motion.div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#152B1E]/95 px-5 py-3 text-xs text-[#F5EEDB]">
            <div className="flex items-center gap-2">
              {hasStar ? (
                <Check className="h-4 w-4 text-[#F4C453]" />
              ) : (
                <Star className="h-4 w-4 text-[#F7C5C2]" />
              )}
              <span>
                {hasStar
                  ? 'Final star collected! Head into the Counter, Long Bar & Neon Wall Hub.'
                  : 'Tap the milky-jade lake to greet the ducks & koi and unlock Star #5.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onNextZone}
              className="inline-flex items-center gap-1 rounded-full bg-[#EE7B73] px-3.5 py-1.5 font-bold text-[#1E2224] transition hover:bg-[#f28d86]"
            >
              Visit Counter & Neon Hub
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
