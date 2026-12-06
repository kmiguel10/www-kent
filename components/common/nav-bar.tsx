import Link from 'next/link';
import { type FC, Fragment } from 'react';

import Logo from './logo';
import clsx from 'clsx';

import { NAVBAR_PAGES } from '@/lib/constants/site';
import type { PageSlug } from '@/lib/types/site';

import { Tooltip } from '@/components/ui';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type NavBarProps = {
  selected?: PageSlug;
};

const BAR =
  'pointer-events-auto sticky top-0 z-popover h-12 items-center border-b border-gray-6 bg-gray-1/80 px-4 backdrop-blur-md';

/** Blinking red "you are here" dot (stepped blink). */
const ActiveDot: FC<{ className?: string }> = ({ className }) => (
  <span
    aria-hidden="true"
    className={clsx(
      'absolute h-[5px] w-[5px] rounded-full bg-[var(--bad)] [animation:site-dot-blink_2s_steps(1)_infinite]',
      className,
    )}
  />
);

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

const NavBar: FC<NavBarProps> = ({ selected }) => {
  return (
    <Fragment>
      <DesktopNavBar selected={selected} />
      <MobileNavBar selected={selected} />
    </Fragment>
  );
};

const DesktopNavBar: FC<NavBarProps> = ({ selected }) => {
  return (
    <nav className={clsx(BAR, 'hidden md:flex')} aria-label="Main">
      <Logo />
      <div className="ml-6 flex items-center gap-6">
        {NAVBAR_PAGES.map((page) => {
          const pageSelected = selected === page.slug;
          return (
            <Link
              key={page.slug}
              href={page.slug}
              aria-current={pageSelected ? 'page' : undefined}
              className={clsx(
                'relative text-[13px] lowercase transition-opacity duration-100 focus-visible:underline focus-visible:decoration-[var(--acc)] focus-visible:underline-offset-4 focus-visible:ring-0',
                pageSelected
                  ? 'text-gray-12 opacity-100'
                  : 'text-gray-12 opacity-60 hover:opacity-100',
              )}
            >
              {page.name}
              {pageSelected ? <ActiveDot className="-right-2 top-0" /> : null}
            </Link>
          );
        })}
      </div>
      <div className="flex-grow" />
      {/* <ConnectButton /> */}
    </nav>
  );
};

const MobileNavBar: FC<NavBarProps> = ({ selected }) => {
  return (
    <nav className={clsx(BAR, 'flex md:hidden')} aria-label="Main">
      <Logo />
      <div className="hide-scrollbar ml-2 flex items-center gap-1 overflow-x-auto">
        {NAVBAR_PAGES.map((page) => {
          const pageSelected = selected === page.slug;
          return (
            <Tooltip key={page.slug} content={page.name}>
              <Link
                href={page.slug}
                aria-label={page.name}
                aria-current={pageSelected ? 'page' : undefined}
                className={clsx(
                  'relative flex h-8 w-8 flex-none items-center justify-center rounded transition-colors [&>svg]:h-4 [&>svg]:w-4',
                  pageSelected ? 'text-[var(--acc)]' : 'text-gray-11 hover:text-gray-12',
                )}
              >
                {page.icon}
                {pageSelected ? <ActiveDot className="right-1 top-1" /> : null}
              </Link>
            </Tooltip>
          );
        })}
      </div>
      <div className="flex-grow" />
    </nav>
  );
};

export default NavBar;
