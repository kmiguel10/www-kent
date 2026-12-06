import { type FC, type ReactNode, useMemo } from 'react';

import type { PageSlug } from '@/lib/types/site';

import PixelWallpaper from '@/components/common/fx/pixel-wallpaper';
import { spritesForPage } from '@/components/common/fx/sprites';
import NavBar from '@/components/common/nav-bar';
import SeoBase, { type SeoBaseProps } from '@/components/templates/seo-base';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type BaseLayoutProps = SeoBaseProps & {
  pageSlug?: PageSlug;
  children?: ReactNode;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

const BaseLayout: FC<BaseLayoutProps> = ({ title, subtitle, pageSlug, children }) => {
  // Each page has its own pixel motif; memoized so the canvas isn't re-initialized.
  const sprites = useMemo(() => spritesForPage(pageSlug), [pageSlug]);

  return (
    <>
      <SeoBase title={title} subtitle={subtitle} />
      <PixelWallpaper sprites={sprites} />
      <NavBar selected={pageSlug} />
      <main className="relative flex grow flex-col">{children}</main>
    </>
  );
};

BaseLayout.displayName = 'BaseLayout';

export default BaseLayout;
