import { useEffect, useRef } from 'react';
import type { MoodMode } from '../../types/cafe';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  kind: 'leaf' | 'pollen' | 'firefly';
  rotation: number;
  vRot: number;
  color: string;
}

interface AmbientCanvasProps {
  mood: MoodMode;
}

/**
 * Lightweight 60fps HTML5 Canvas layer rendering drifting tropical leaves,
 * morning sunlit collagen sparkles, and dusk fireflies.
 */
export function AmbientCanvas({ mood }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const moodRef = useRef<MoodMode>(mood);
  moodRef.current = mood;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const leafColors = ['#59A84F', '#2F5D42', '#EE7B73', '#F7C5C2', '#DCE888'];
    const particles: Particle[] = [];
    const total = width < 640 ? 24 : 38;

    for (let i = 0; i < total; i++) {
      const isLeaf = i % 3 === 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: isLeaf ? 0.25 + Math.random() * 0.45 : (Math.random() - 0.5) * 0.35,
        vy: isLeaf ? 0.4 + Math.random() * 0.55 : -0.15 - Math.random() * 0.22,
        size: isLeaf ? 5 + Math.random() * 5 : 2 + Math.random() * 2.6,
        alpha: 0.35 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        kind: isLeaf ? 'leaf' : 'pollen',
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        color: leafColors[i % leafColors.length],
      });
    }

    let tick = 0;
    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);
      const isDusk = moodRef.current === 'dusk';

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.25;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        if (p.kind === 'leaf') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = isDusk ? p.alpha * 0.35 : p.alpha * 0.65;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          const pulse = 0.45 + Math.sin(tick * 2.4 + p.phase) * 0.45;
          ctx.save();
          if (isDusk) {
            // Glowing golden-pink fireflies at dusk
            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5.2);
            glow.addColorStop(0, `rgba(255, 224, 130, ${0.95 * pulse})`);
            glow.addColorStop(0.4, `rgba(238, 123, 115, ${0.42 * pulse})`);
            glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 5.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Soft sunlit collagen sparkles in the morning
            ctx.globalAlpha = 0.38 * pulse;
            ctx.fillStyle = '#FFF9E6';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 1.15, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
