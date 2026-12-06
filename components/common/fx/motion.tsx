import {
  type CSSProperties,
  type FC,
  forwardRef,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

import clsx from 'clsx';

// -----------------------------------------------------------------------------
// Reduced motion
// -----------------------------------------------------------------------------

export const usePrefersReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
};

// -----------------------------------------------------------------------------
// Reveal: fade-up when scrolled into view, with an optional stagger delay
// -----------------------------------------------------------------------------

type RevealProps = {
  as?: 'div' | 'section' | 'li';
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Record<string, unknown>;

export const Reveal = forwardRef<HTMLElement, RevealProps>(
  ({ as = 'div', delay = 0, className, style, children, ...rest }, forwardedRef) => {
    const ref = useRef<HTMLElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (!('IntersectionObserver' in window)) {
        setVisible(true);
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            io.disconnect();
          }
        },
        { rootMargin: '0px 0px -40px 0px' },
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);

    const setRefs = (node: HTMLElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    const Tag = as as 'div';
    return (
      <Tag
        ref={setRefs as never}
        className={clsx('site-reveal', visible && 'site-reveal-in', className)}
        style={{ transitionDelay: `${delay}ms`, ...style }}
        {...rest}
      >
        {children}
      </Tag>
    );
  },
);
Reveal.displayName = 'Reveal';

// -----------------------------------------------------------------------------
// Typewriter: types text out with a blinking block caret
// -----------------------------------------------------------------------------

export const Typewriter: FC<{ text: string; speed?: number; startDelay?: number }> = ({
  text,
  speed = 28,
  startDelay = 350,
}) => {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    setCount(0);
    let i = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += Math.random() < 0.3 ? 2 : 1;
        setCount(Math.min(i, text.length));
        if (i >= text.length && timer) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [text, speed, startDelay, reduced]);

  const shown = reduced ? text : text.slice(0, count);
  return (
    <span>
      {/* Full text for assistive tech; the animated copy is decorative. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        <span className="site-caret" />
      </span>
    </span>
  );
};

// -----------------------------------------------------------------------------
// ScrambleLabel: a `# label` header that decodes from random glyphs
// -----------------------------------------------------------------------------

const GLYPHS = '#$%&*+<>/\\=_01';

export const ScrambleLabel: FC<{
  children: string;
  as?: 'h2' | 'h3' | 'div';
  className?: string;
}> = ({ children, as = 'div', className }) => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [text, setText] = useState(children);

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el || !('IntersectionObserver' in window)) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      let frame = 0;
      const frames = 12;
      timer = setInterval(() => {
        frame += 1;
        setText(
          children
            .split('')
            .map((ch, i) =>
              ch === ' ' || i < (children.length * frame) / frames
                ? ch
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
            )
            .join(''),
        );
        if (frame >= frames && timer) {
          clearInterval(timer);
          setText(children);
        }
      }, 34);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [children, reduced]);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={clsx('site-label', className)} aria-label={children}>
      <span aria-hidden="true">{text}</span>
    </Tag>
  );
};
