import type { CSSProperties } from 'react';
import { useMemo } from 'react';

const SYMBOLS = ['🌸', '💗', '💜', '✨'] as const;

interface Particle {
  id: number;
  symbol: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

interface FallingAmbientProps {
  count?: number;
  subtle?: boolean;
}

export function FallingAmbient({ count = 26, subtle = false }: FallingAmbientProps) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, idx) => {
      const r1 = seededRandom(idx + 1);
      const r2 = seededRandom(idx + 37);
      const r3 = seededRandom(idx + 91);
      const r4 = seededRandom(idx + 143);
      const r5 = seededRandom(idx + 211);
      const symbol = SYMBOLS[idx % SYMBOLS.length];
      const baseSize = symbol === '✨' ? 14 : 18;
      return {
        id: idx,
        symbol,
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        size: `${Math.round(baseSize + r2 * 14)}px`,
        duration: `${(10 + r3 * 10).toFixed(2)}s`,
        delay: `${(-r4 * 16).toFixed(2)}s`,
        sway: `${Math.round((r5 - 0.5) * 86)}px`,
        opacity: subtle ? Number((0.4 + r2 * 0.3).toFixed(2)) : Number((0.62 + r2 * 0.34).toFixed(2)),
      };
    });
  }, [count, subtle]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-ambient-fall absolute top-0 leading-none"
          style={
            {
              left: p.left,
              fontSize: p.size,
              '--p-dur': p.duration,
              '--p-delay': p.delay,
              '--p-sway': p.sway,
              '--p-opacity': String(p.opacity),
            } as CSSProperties
          }
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
