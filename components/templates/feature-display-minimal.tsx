import type { FC, ReactNode } from 'react';

import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Reveal } from '@/components/common/fx/motion';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type FeatureDisplayMinimalProps = {
  className?: string;
  name: string;
  description: string;
  symbol: ReactNode;
  button: ReactNode;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

const FeatureDisplayMinimal: FC<FeatureDisplayMinimalProps> = ({
  className,
  name,
  description,
  symbol,
  button,
}) => {
  return (
    <Reveal
      className={twMerge(
        clsx('site-card group flex h-[4.5rem] items-center justify-between px-4'),
        className,
      )}
    >
      <div className="flex items-center">
        {/* Symbol */}
        <div className="flex h-10 w-10 items-center justify-center rounded border border-gray-6 bg-gray-3 p-2 text-gray-11 transition-colors duration-150 group-hover:text-[var(--acc)]">
          <div className="flex h-6 w-6 items-center justify-center">{symbol}</div>
        </div>
        {/* Name + description */}
        <div className="ml-2.5 mr-2">
          <div className="site-serif line-clamp-1 text-ellipsis text-[17px] leading-tight text-gray-12">
            {name}
          </div>
          <div className="line-clamp-1 text-ellipsis text-[11.5px] text-gray-10">{description}</div>
        </div>
      </div>

      {/* Button */}
      {button}
    </Reveal>
  );
};

export default FeatureDisplayMinimal;
