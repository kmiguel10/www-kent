import type { FC, ReactNode } from 'react';

import clsx from 'clsx';

import { Reveal, ScrambleLabel, Typewriter } from '@/components/common/fx/motion';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type PageHeaderProps = {
  /** Small `# label` above the title, e.g. "~/fitness". */
  label: string;
  title: string;
  /** One line typed out with the block caret. */
  lead?: string;
  /** Optional longer description below the typed line. */
  description?: ReactNode;
  /** Optional element on the right (desktop) / below (mobile). */
  aside?: ReactNode;
  className?: string;
};

// -----------------------------------------------------------------------------
// Component: the shared page intro — label, serif title, typed lead line
// -----------------------------------------------------------------------------

const PageHeader: FC<PageHeaderProps> = ({ label, title, lead, description, aside, className }) => {
  return (
    <Reveal as="section" className={clsx('flex flex-col gap-1', className)} aria-label={title}>
      <ScrambleLabel>{label}</ScrambleLabel>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="site-serif text-[34px] leading-[1.05] text-gray-12 md:text-[46px]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-2 min-h-[1.65em] text-[13px] text-gray-12">
              <Typewriter text={`> ${lead}`} />
            </p>
          ) : null}
          {description ? (
            <div className="mt-2 max-w-2xl text-[13px] leading-relaxed text-gray-11">
              {description}
            </div>
          ) : null}
        </div>
        {aside ? <div className="flex-none">{aside}</div> : null}
      </div>
    </Reveal>
  );
};

export default PageHeader;
