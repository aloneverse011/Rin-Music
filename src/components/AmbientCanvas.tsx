import { useEffect, useRef } from 'react';

export type ThemeMode = 'dark' | 'light';

const STAR_PALETTE_DARK = [
  { head: 'rgba(56, 189, 248, ', tail: 'rgba(139, 92, 246, 0)' },
  { head: 'rgba(192, 132, 252, ', tail: 'rgba(59, 130, 246, 0)' },
  { head: 'rgba(244, 114, 182, ', tail: 'rgba(168, 85, 247, 0)' },
  { head: 'rgba(251, 191, 36, ', tail: 'rgba(244, 63, 94, 0)' },
  { head: 'rgba(52, 211, 153, ', tail: 'rgba(56, 189, 248, 0)' },
];

const STAR_PALETTE_LIGHT = [
  { head: 'rgba(59, 130, 246, ', tail: 'rgba(139, 92, 246, 0)' },
  { head: 'rgba(147, 51, 234, ', tail: 'rgba(59, 130, 246, 0)' },
  { head: 'rgba(225, 29, 72, ', tail: 'rgba(168, 85, 247, 0)' },
  { head: 'rgba(217, 119, 6, ', tail: 'rgba(236, 72, 153, 0)' },
  { head: 'rgba(16, 185, 129, ', tail: 'rgba(56, 189, 248, 0)' },
];

export function RoseGraphic({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 280" fill="none" aria-hidden="true" className={className}>
      <path
        d="M110 132C94 128 83 114 86 96C89 79 107 70 123 76C139 82 146 101 138 117C131 131 114 136 100 128C88 121 85 104 95 93C104 83 121 85 127 96C132 106 124 118 113 118C105 118 100 110 104 103"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M78 82C65 96 66 123 82 138C96 151 122 153 140 138C158 123 160 94 144 76C129 60 101 58 84 73"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M110 148C109 182 108 220 112 264" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M110 186C91 178 72 182 60 194C76 202 95 200 110 186Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M110 214C129 203 149 205 162 218C146 227 126 226 110 214Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M108 164L99 159M111 200L120 195M109 235L101 231" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function AmbientCanvas({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    type Star = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      len: number;
      size: number;
      alpha: number;
      twinkle: number;
      colorIndex: number;
    };

    type TrailParticle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      hue: number;
    };

    const starCount = Math.min(54, Math.max(24, Math.floor(width / 28)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.45 - Math.random() * 0.75,
      vy: 1.05 + Math.random() * 1.75,
      len: 12 + Math.random() * 24,
      size: 1.0 + Math.random() * 1.5,
      alpha: 0.34 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
      colorIndex: i % STAR_PALETTE_DARK.length,
    }));

    const trail: TrailParticle[] = [];

    const spawnTrail = (x: number, y: number) => {
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7 + 0.25,
          life: 1,
          maxLife: 20 + Math.random() * 14,
          size: 1.6 + Math.random() * 2.1,
          hue: 200 + Math.random() * 120,
        });
      }
      if (trail.length > 72) {
        trail.splice(0, trail.length - 72);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      spawnTrail(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        spawnTrail(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';
      const palette = isLight ? STAR_PALETTE_LIGHT : STAR_PALETTE_DARK;

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.twinkle += 0.05;
        if (s.y > height + 30 || s.x < -30) {
          s.x = Math.random() * (width + 140);
          s.y = -20 - Math.random() * 80;
        }

        const pulse = 0.65 + 0.35 * Math.sin(s.twinkle);
        const alpha = s.alpha * pulse;
        const tailX = s.x - s.vx * s.len * 0.55;
        const tailY = s.y - s.vy * s.len * 0.55;
        const c = palette[s.colorIndex];

        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `${c.head}${alpha})`);
        grad.addColorStop(1, c.tail);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `${c.head}${Math.min(1, alpha + 0.15)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          trail.splice(i, 1);
          continue;
        }
        const a = (1 - progress) * 0.72;
        ctx.fillStyle = `hsla(${p.hue}, 92%, ${isLight ? 52 : 68}%, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
