import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useSeason } from '../context/SeasonContext';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftAmp: number;
  opacity: number;
  depth: 'far' | 'mid' | 'near';
  tint: 'snow' | 'frost' | 'champagne';
}

interface StarGlint {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  maxAlpha: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  vx: number;
  palette: string[];
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
}

const NEW_YEAR_PALETTES = [
  ['#F3D37A', '#FDE68A', '#FFFFFF'],
  ['#E2E8F0', '#F3D37A', '#CBD5E1'],
  ['#A78BFA', '#F3D37A', '#FAFAFA'],
];

/**
 * Ambient seasonal atmosphere canvas optimized for Desktop, Tablet, and Mobile GPUs:
 * - Avoids shadowBlur overhead and ignores minor address-bar resize jitters while scrolling.
 * - Automatically pauses rendering when page visibility is hidden.
 */
export const HolidayAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const { season, justEnteredNewYear } = useSeason();
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<FireworkSpark[]>([]);

  useEffect(() => {
    if (!justEnteredNewYear || !canvasRef.current) return;
    const w = canvasRef.current.width;
    const h = canvasRef.current.height;
    const positions = [0.28, 0.5, 0.72];

    positions.forEach((ratio, idx) => {
      rocketsRef.current.push({
        x: w * ratio,
        y: h * 0.65,
        targetY: h * (0.18 + (idx % 2) * 0.08),
        vy: -5.2 - idx * 0.35,
        vx: (ratio - 0.5) * 0.6,
        palette: NEW_YEAR_PALETTES[idx % NEW_YEAR_PALETTES.length],
      });
    });
  }, [justEnteredNewYear]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let tick = 0;
    let isPaused = document.hidden;
    let fireworkCooldown = season === 'newyear' ? 75 : 999999;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 640;
    const isTablet = width >= 640 && width < 1024;
    const flakeCount = isMobile ? 24 : isTablet ? 42 : 64;
    const starCount = isMobile ? 8 : isTablet ? 14 : 20;

    const flakes: Flake[] = Array.from({ length: flakeCount }, () => {
      const layerRoll = Math.random();
      const depth: Flake['depth'] =
        layerRoll < 0.3 ? 'far' : layerRoll < 0.78 ? 'mid' : 'near';
      const tintRoll = Math.random();
      const tint: Flake['tint'] =
        season === 'newyear'
          ? tintRoll > 0.35
            ? 'champagne'
            : 'snow'
          : tintRoll > 0.86
            ? 'champagne'
            : tintRoll > 0.62
              ? 'frost'
              : 'snow';

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius:
          depth === 'far'
            ? Math.random() * 1.4 + 0.7
            : depth === 'mid'
              ? Math.random() * 1.5 + 1.0
              : Math.random() * 1.7 + 1.5,
        speedY:
          depth === 'far'
            ? Math.random() * 0.28 + 0.16
            : depth === 'mid'
              ? Math.random() * 0.45 + 0.3
              : Math.random() * 0.62 + 0.44,
        speedX: (Math.random() - 0.5) * 0.2,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: depth === 'far' ? 0.15 : depth === 'mid' ? 0.25 : 0.36,
        opacity:
          depth === 'far'
            ? Math.random() * 0.24 + 0.1
            : depth === 'mid'
              ? Math.random() * 0.3 + 0.16
              : Math.random() * 0.35 + 0.24,
        depth,
        tint,
      };
    });

    const stars: StarGlint[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.42),
      size: Math.random() * 1.7 + 0.9,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.008,
      maxAlpha: Math.random() * 0.32 + 0.16,
    }));

    const launchFirework = () => {
      const startX = width * (0.16 + Math.random() * 0.68);
      rocketsRef.current.push({
        x: startX,
        y: height * (0.55 + Math.random() * 0.18),
        targetY: height * (0.12 + Math.random() * 0.22),
        vy: -(4.2 + Math.random() * 1.8),
        vx: (Math.random() - 0.5) * 0.8,
        palette: NEW_YEAR_PALETTES[Math.floor(Math.random() * NEW_YEAR_PALETTES.length)],
      });
    };

    const explodeRocket = (r: Rocket) => {
      const sparkTotal = isMobile ? 20 : isTablet ? 28 : 36;
      for (let i = 0; i < sparkTotal; i++) {
        const angle = (Math.PI * 2 * i) / sparkTotal + (Math.random() - 0.5) * 0.18;
        const velocity = 1.4 + Math.random() * 2.6;
        sparksRef.current.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.3,
          radius: Math.random() * 1.4 + 0.9,
          alpha: 0.9,
          decay: 0.015 + Math.random() * 0.008,
          color: r.palette[i % r.palette.length],
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // Prevent flash/reset on mobile/tablet URL bar expand/collapse during vertical scroll
      if (Math.abs(nextWidth - width) < 2 && Math.abs(nextHeight - height) < 160) {
        return;
      }
      width = canvas.width = nextWidth;
      height = canvas.height = nextHeight;
    };

    const handleVisibility = () => {
      isPaused = document.hidden;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    const drawFourPointStar = (cx: number, cy: number, size: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;
      ctx.fillStyle =
        theme === 'dark'
          ? season === 'newyear'
            ? '#F3D37A'
            : '#F8FAFC'
          : '#9A7422';

      ctx.beginPath();
      ctx.moveTo(0, -size * 2.2);
      ctx.quadraticCurveTo(0, 0, size * 2.2, 0);
      ctx.quadraticCurveTo(0, 0, 0, size * 2.2);
      ctx.quadraticCurveTo(0, 0, -size * 2.2, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size * 2.2);
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      if (!isPaused) {
        tick += 0.014;
        ctx.clearRect(0, 0, width, height);

        for (const s of stars) {
          s.phase += s.speed;
          const pulse = (Math.sin(s.phase) + 1) * 0.5;
          const alpha = pulse * s.maxAlpha * (theme === 'dark' ? 1 : 0.45);
          if (alpha > 0.04) {
            drawFourPointStar(s.x, s.y, s.size, alpha);
          }
        }

        for (const f of flakes) {
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(tick + f.driftPhase) * f.driftAmp;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);

          if (f.tint === 'champagne') {
            ctx.fillStyle =
              theme === 'dark'
                ? `rgba(243, 211, 122, ${f.opacity})`
                : `rgba(166, 121, 20, ${f.opacity * 0.72})`;
          } else if (f.tint === 'frost') {
            ctx.fillStyle =
              theme === 'dark'
                ? `rgba(203, 213, 225, ${f.opacity})`
                : `rgba(100, 116, 139, ${f.opacity * 0.45})`;
          } else {
            ctx.fillStyle =
              theme === 'dark'
                ? `rgba(255, 255, 255, ${f.opacity})`
                : `rgba(113, 113, 122, ${f.opacity * 0.42})`;
          }

          ctx.fill();
        }

        if (season === 'newyear') {
          fireworkCooldown -= 1;
          if (fireworkCooldown <= 0) {
            launchFirework();
            fireworkCooldown = 165 + Math.floor(Math.random() * 110);
          }
        }

        const nextRockets: Rocket[] = [];
        for (const r of rocketsRef.current) {
          r.x += r.vx;
          r.y += r.vy;
          r.vy *= 0.99;

          ctx.beginPath();
          ctx.arc(r.x, r.y, 1.4, 0, Math.PI * 2);
          ctx.fillStyle = r.palette[0];
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -0.6) {
            explodeRocket(r);
          } else {
            nextRockets.push(r);
          }
        }
        rocketsRef.current = nextRockets;

        const nextSparks: FireworkSpark[] = [];
        for (const p of sparksRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.042;
          p.vx *= 0.982;
          p.alpha -= p.decay;

          if (p.alpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = theme === 'dark' ? p.alpha : p.alpha * 0.72;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            nextSparks.push(p);
          }
        }
        sparksRef.current = nextSparks;
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [season, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-season-canvas={season}
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
};
