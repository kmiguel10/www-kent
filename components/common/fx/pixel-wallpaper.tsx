import { type FC, useEffect, useRef } from 'react';

import { usePrefersReducedMotion } from './motion';
import type { Sprite } from './sprites';

const PX = 3; // pixel size
const GX = 136; // tile spacing
const GY = 104;
const RADIUS = 230; // cursor glow radius
const BASE_ALPHA = 0.06;

type Props = { sprites: Sprite[] };

// -----------------------------------------------------------------------------
// Component: a fixed, full-viewport canvas of tiled pixel sprites. The field
// drifts slowly; tiles near the cursor glow in the accent and step to their
// active frame. ~20fps, paused while the tab is hidden, off for reduced motion.
// -----------------------------------------------------------------------------

const PixelWallpaper: FC<Props> = ({ sprites }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduced || sprites.length === 0) return;

    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink').trim() || '#dddbd4';
    const glow = css.getPropertyValue('--glow').trim() || '157, 154, 242';

    let width = 0;
    let height = 0;
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let last = 0;
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = my = -9999;
    };

    const drawFrame = (frame: string[], x: number, y: number) => {
      for (let r = 0; r < frame.length; r++) {
        const row = frame[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c] === 'X') ctx.fillRect(x + c * PX, y + r * PX, PX - 0.6, PX - 0.6);
        }
      }
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || now - last < 50) return;
      last = now;
      const driftX = (((now - t0) / 1000) * 6) % GX;
      const tick = Math.floor(now / 220) % 2; // stepped two-frame cycle
      ctx.clearRect(0, 0, width, height);

      for (let row = -1; row * GY < height + GY; row++) {
        const y = row * GY + 18;
        const offset = row % 2 ? GX / 2 : 0;
        let col = 0;
        for (let x = -GX * 2 + offset + driftX; x < width + GX; x += GX, col++) {
          const sprite = sprites[Math.abs(row * 3 + col) % sprites.length];
          const near = Math.max(0, 1 - Math.hypot(x + 15 - mx, y + 12 - my) / RADIUS);
          if (near > 0) {
            ctx.fillStyle = `rgba(${glow}, ${(BASE_ALPHA + near * 0.5).toFixed(3)})`;
            drawFrame(sprite.frames[near > 0.2 ? tick : 0], x, y);
          } else {
            ctx.globalAlpha = BASE_ALPHA;
            ctx.fillStyle = ink;
            drawFrame(sprite.frames[0], x, y);
            ctx.globalAlpha = 1;
          }
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [sprites, reduced]);

  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen"
    />
  );
};

export default PixelWallpaper;
