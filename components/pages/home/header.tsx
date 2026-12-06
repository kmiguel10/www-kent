import { usePathname } from 'next/navigation';
import type { FC } from 'react';

import { Download, Github, Linkedin } from 'lucide-react';

import { Reveal, Typewriter } from '@/components/common/fx/motion';
import KentMiguelAvatar from '@/components/common/kentmiguel-avatar';

const LINK =
  'inline-flex items-center gap-1.5 rounded border border-gray-6 bg-gray-3 px-3 py-1.5 text-xs text-gray-12 transition-colors duration-100 hover:border-[var(--acc)] hover:text-[var(--acc)] focus-visible:border-[var(--acc)] focus-visible:text-[var(--acc)] focus-visible:outline-none [&>svg]:h-3.5 [&>svg]:w-3.5';

// -----------------------------------------------------------------------------
// Component: profile hero shared by Home, Resume and Projects
// -----------------------------------------------------------------------------

const KentMiguelHeader: FC = () => {
  const currentPath = usePathname();

  return (
    <Reveal
      as="section"
      aria-label="Kent Miguel"
      className="site-card flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between md:p-7"
    >
      <div className="flex items-center gap-4">
        <KentMiguelAvatar className="hidden md:block" size={64} />
        <KentMiguelAvatar className="md:hidden" size={48} />
        <div>
          <h1 className="site-serif text-[30px] leading-[1.05] text-gray-12 md:text-[46px]">
            Kent Miguel
          </h1>
          <div className="mt-1.5 min-h-[1.65em] text-[13px] text-gray-12">
            <Typewriter text="> Software Engineer · American Express" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          className={LINK}
          href="https://www.linkedin.com/in/kent-miguel/"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Linkedin aria-hidden="true" /> LinkedIn
        </a>
        <a
          className={LINK}
          href="https://github.com/kmiguel10"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Github aria-hidden="true" /> GitHub
        </a>
        {currentPath === '/resume' && (
          <a
            className={`${LINK} site-serif text-sm text-[var(--acc)]`}
            href="/kentmiguel.pdf"
            download
          >
            <Download aria-hidden="true" /> Resume
          </a>
        )}
      </div>
    </Reveal>
  );
};

KentMiguelHeader.displayName = 'KentMiguelHeader';

export default KentMiguelHeader;
