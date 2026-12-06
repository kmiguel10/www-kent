import React, { ReactNode } from 'react';

import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Reveal } from '@/components/common/fx/motion';

/** Props */
interface Props {
  children?: ReactNode;
  className?: string;
  symbol: ReactNode;
  name: string;
  description: string;
  tags?: ReactNode[];
  button?: ReactNode;
}

/**
 * Card used across Home and Projects: icon tile, serif name, mono description,
 * optional body and a hairline footer with tags + action.
 */
const ContentDisplay = ({
  children,
  className,
  symbol,
  name,
  description,
  tags,
  button,
}: Props) => {
  return (
    <Reveal
      className={twMerge(clsx('site-card group flex w-64 flex-col overflow-hidden'), className)}
    >
      {/** Header */}
      <div className="flex min-h-[4.5rem] items-center space-x-3 border-b border-gray-6 px-4 py-3">
        {/* Symbol */}
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded border border-gray-6 bg-gray-3 text-gray-11 transition-colors duration-150 group-hover:border-[color-mix(in_srgb,var(--acc)_50%,var(--line))] group-hover:text-[var(--acc)]">
          <div className="flex h-5 w-5 items-center justify-center [&>svg]:h-5 [&>svg]:w-5">
            {symbol}
          </div>
        </div>
        {/* Name + description */}
        <div className="min-w-0">
          <div className="site-serif line-clamp-1 text-ellipsis text-[17px] leading-tight text-gray-12">
            {name}
          </div>
          {description ? (
            <div className="line-clamp-1 text-ellipsis text-[11.5px] text-gray-10">
              {description}
            </div>
          ) : null}
        </div>
      </div>
      {/** Body */}
      <div className="w-full grow">{children}</div>
      {/* Footer */}
      {tags || button ? (
        <div className="flex h-11 items-center justify-between border-t border-gray-6 px-3">
          {/* Tags */}
          <div className="flex items-center space-x-1">{tags ? tags.map((tag) => tag) : null}</div>

          {/* Button */}
          {button}
        </div>
      ) : null}
    </Reveal>
  );
};

export default ContentDisplay;
