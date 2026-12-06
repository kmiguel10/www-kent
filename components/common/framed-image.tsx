import type { FC, ReactNode } from 'react';

import { Reveal } from '@/components/common/fx/motion';

type FramedImageProps = {
  /** File name shown in the frame's title bar, e.g. "aboutme.webp". */
  name: string;
  children: ReactNode;
  delay?: number;
};

// -----------------------------------------------------------------------------
// Component: an image in a card with a mono title bar — the site's "window".
// -----------------------------------------------------------------------------

const FramedImage: FC<FramedImageProps> = ({ name, children, delay = 120 }) => (
  <Reveal as="figure" delay={delay} className="site-card group overflow-hidden">
    <div
      aria-hidden="true"
      className="flex h-9 items-center justify-between border-b border-gray-6 px-3 text-[11px] text-gray-10"
    >
      <span>
        <span className="text-[var(--acc)]">#</span> {name}
      </span>
      <span className="h-[5px] w-[5px] bg-[var(--bad)] [animation:site-dot-blink_2s_steps(1)_infinite]" />
    </div>
    <div className="[&_img]:block [&_img]:w-full [&_img]:transition-[filter] [&_img]:duration-300 [&_img]:[filter:saturate(.85)] group-hover:[&_img]:[filter:saturate(1)]">
      {children}
    </div>
  </Reveal>
);

export default FramedImage;
