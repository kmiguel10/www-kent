import Link from 'next/link';
import type { FC } from 'react';

import { ChevronLeft } from 'lucide-react';

// -----------------------------------------------------------------------------
// Component: the shared "Return home" chip.
// -----------------------------------------------------------------------------

const HomeLink: FC = () => (
  <Link
    href="/"
    className="inline-flex w-fit items-center gap-1.5 rounded border border-gray-6 bg-gray-3 px-3 py-1.5 text-xs text-gray-12 transition-colors duration-100 hover:border-[var(--acc)] hover:text-[var(--acc)] focus-visible:border-[var(--acc)] focus-visible:text-[var(--acc)] focus-visible:outline-none"
  >
    <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" /> Return home
  </Link>
);

export default HomeLink;
