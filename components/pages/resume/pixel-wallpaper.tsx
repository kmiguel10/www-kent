import { type FC, useEffect, useRef } from 'react';

import { usePrefersReducedMotion } from './motion';
import styles from './resume.module.css';

// -----------------------------------------------------------------------------
// Sprite: an original 10×10 pixel runner, two stride frames
// -----------------------------------------------------------------------------

const FRAMES = [
  [
    '.....XX...',
    '.....XX...',
    '....XXXX..',
    '...X.XX.X.',
    '..X..XX...',
    '.....XX...',
    '....X..X..',
    '...X....X.',
    '..X......X',
    '.X........',
  ],
  [
    '.....XX...',
    '.....XX...',
    '....XXX...',
    '....XXXX..',
    '...X.XX...',
    '.....XX...',
    '.....XX...',
    '.....X.X..',
    '....X..X..',
    '....X.....',
  ],
];

const PX = 3; // pixel size
const GX = 132; // tile spacing
const GY = 104;
const RADIUS = 230; // cursor glow radius

type Props = { theme: 'dark' | 'light' };

// -----------------------------------------------------------------------------
// Component: tiled runners drift slowly; tiles near the cursor glow and run
// -----------------------------------------------------------------------------

const PixelWallpaper: FC<Props> = ({ theme }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduced) return;

    const host = canvas.parentElement as HTMLElement;
    const css = getComputedStyle(host);
    const ink = css.getPropertyValue('--ink').trim() || '#dddbd4';
    const glow = css.getPropertyValue('--glow').trim() || '157, 154, 242';
    const baseAlpha = theme === 'dark' ? 0.06 : 0.08;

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

    const drawSprite = (frame: string[], x: number, y: number) => {
      for (let r = 0; r < frame.length; r++) {
        const row = frame[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c] === 'X') ctx.fillRect(x + c * PX, y + r * PX, PX - 0.6, PX - 0.6);
        }
      }
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || now - last < 50) return; // ~20fps is plenty for stepped motion
      last = now;
      const elapsed = (now - t0) / 1000;
      const driftX = (elapsed * 6) % GX;
      const stride = Math.floor(now / 180) % 2; // stepped run cycle
      ctx.clearRect(0, 0, width, height);

      for (let row = -1; row * GY < height + GY; row++) {
        const y = row * GY + 18;
        const offset = row % 2 ? GX / 2 : 0;
        for (let x = -GX * 2 + offset + driftX; x < width + GX; x += GX) {
          const d = Math.hypot(x + 15 - mx, y + 15 - my);
          const near = Math.max(0, 1 - d / RADIUS);
          if (near > 0) {
            ctx.fillStyle = `rgba(${glow}, ${(baseAlpha + near * 0.5).toFixed(3)})`;
            drawSprite(FRAMES[near > 0.2 ? stride : 0], x, y - (near > 0.2 && stride ? 1 : 0));
          } else {
            ctx.globalAlpha = baseAlpha;
            ctx.fillStyle = ink;
            drawSprite(FRAMES[0], x, y);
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
  }, [theme, reduced]);

  if (reduced) return null;
  return <canvas ref={ref} className={styles.wallpaper} aria-hidden="true" />;
};

export default PixelWallpaper;
