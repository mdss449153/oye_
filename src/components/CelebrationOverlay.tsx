import type { CSSProperties } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';

interface CelebrationOverlayProps {
  onBack: () => void;
}

const RISING_SYMBOLS = ['💗', '💖', '🌸', '💜', '💕', '✨'] as const;

const FIREWORK_PALETTES = [
  ['#FFD6E8', '#FF85BA', '#FF5C9E', '#FFFFFF'],
  ['#E8D4FF', '#C9AEF5', '#A775F5', '#FFFFFF'],
  ['#FFD6E8', '#C9AEF5', '#F4A2D8', '#D8B4FE'],
  ['#FFB8D9', '#E0BBE4', '#FF7EB6', '#F3E8FF'],
] as const;

interface RisingItem {
  id: number;
  symbol: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
  sway: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
  gravity: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  palette: readonly string[];
  trail: Array<{ x: number; y: number }>;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 7829 + 13907) * 43758.5453;
  return x - Math.floor(x);
}

export function CelebrationOverlay({ onBack }: CelebrationOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spinDone, setSpinDone] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showBack, setShowBack] = useState(false);

  const risingItems = useMemo<RisingItem[]>(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const r1 = seededRandom(i + 5);
      const r2 = seededRandom(i + 41);
      const r3 = seededRandom(i + 89);
      const r4 = seededRandom(i + 127);
      const r5 = seededRandom(i + 179);
      return {
        id: i,
        symbol: RISING_SYMBOLS[i % RISING_SYMBOLS.length],
        left: `${(r1 * 94 + 3).toFixed(2)}%`,
        size: `${Math.round(18 + r2 * 22)}px`,
        duration: `${(4.2 + r3 * 3.8).toFixed(2)}s`,
        delay: `${(r4 * 4.2).toFixed(2)}s`,
        sway: `${Math.round((r5 - 0.5) * 90)}px`,
      };
    });
  }, []);

  useEffect(() => {
    const spinTimer = window.setTimeout(() => setSpinDone(true), 1060);
    const msgTimer = window.setTimeout(() => setShowMessage(true), 980);
    const backTimer = window.setTimeout(() => setShowBack(true), 6000);

    return () => {
      window.clearTimeout(spinTimer);
      window.clearTimeout(msgTimer);
      window.clearTimeout(backTimer);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];

    const createBurst = (x: number, y: number, palette: readonly string[]) => {
      const count = width < 640 ? 48 : 68;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 1.6 + Math.random() * (width < 640 ? 3.8 : 5.1);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.014,
          radius: 1.6 + Math.random() * 2.4,
          color: palette[i % palette.length],
          gravity: 0.038 + Math.random() * 0.025,
        });
      }

      // Soft inner shimmer core
      for (let i = 0; i < 16; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.4;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.012,
          radius: 1.2 + Math.random() * 1.5,
          color: '#FFFFFF',
          gravity: 0.018,
        });
      }
    };

    const launchRocket = (customX?: number, customTargetY?: number) => {
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const x = customX ?? width * (0.14 + Math.random() * 0.72);
      const targetY = customTargetY ?? height * (0.14 + Math.random() * 0.36);
      rockets.push({
        x,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.2 + Math.random() * 3.4),
        targetY,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    // Start fireworks right after the heart spins in and message arrives
    let launchIntervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      launchRocket(width * 0.25, height * 0.26);
      launchRocket(width * 0.75, height * 0.24);
      window.setTimeout(() => launchRocket(width * 0.5, height * 0.19), 420);

      launchIntervalId = window.setInterval(() => {
        const bursts = Math.random() > 0.45 ? 2 : 1;
        for (let i = 0; i < bursts; i++) {
          launchRocket();
        }
      }, 950);
    }, 1150);

    let rafId = 0;
    const animate = () => {
      // Soft transparent trail clear for glowing firework tails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'lighter';

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        // Draw rocket tail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const alpha = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8 * alpha, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 214, 232, ${alpha * 0.75})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          createBurst(r.x, r.y, r.palette);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.982;
        s.vy = s.vy * 0.982 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();

        // Outer soft halo
        ctx.globalAlpha = Math.max(0, s.alpha * 0.28);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.clearTimeout(startTimer);
      if (launchIntervalId) window.clearInterval(launchIntervalId);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="bg-celebration fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
      role="dialog"
      aria-modal="true"
      aria-label="Proposal celebration"
    >
      {/* Pink and lavender fireworks canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Hearts and petals floating upward */}
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
        aria-hidden="true"
      >
        {risingItems.map((item) => (
          <span
            key={item.id}
            className="animate-float-up absolute bottom-[-6vh] leading-none"
            style={
              {
                left: item.left,
                fontSize: item.size,
                '--u-dur': item.duration,
                '--u-delay': item.delay,
                '--u-sway': item.sway,
              } as CSSProperties
            }
          >
            {item.symbol}
          </span>
        ))}
      </div>

      {/* Main center focal point */}
      <div className="relative z-30 flex max-w-2xl flex-col items-center">
        <div
          className={`mb-7 text-[5.5rem] leading-none drop-shadow-[0_0_32px_rgba(255,158,205,0.85)] sm:text-[7rem] ${
            spinDone ? 'animate-heart-beat' : 'animate-heart-spin-in'
          }`}
        >
          💖
        </div>

        <h2
          className={`text-[clamp(2.4rem,8vw,4.35rem)] font-bold leading-[1.18] text-[#fff4fb] drop-shadow-[0_4px_24px_rgba(201,174,245,0.65)] transition-opacity duration-700 [text-wrap:balance] ${
            showMessage ? 'animate-message-bloom opacity-100' : 'opacity-0'
          }`}
        >
          I love you, Nisha! Here’s your forever ❤️
        </h2>
      </div>

      {/* Small "⬅ Back" button fading in about 6 seconds after tap */}
      <button
        type="button"
        onClick={onBack}
        aria-hidden={!showBack}
        tabIndex={showBack ? 0 : -1}
        className={`fixed bottom-7 left-1/2 z-40 inline-flex min-h-[44px] -translate-x-1/2 items-center justify-center rounded-full border border-white/40 bg-white/18 px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-1000 ease-out hover:bg-white/28 active:scale-95 ${
          showBack ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        ⬅ Back
      </button>
    </div>
  );
}
