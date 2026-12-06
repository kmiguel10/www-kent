import type { FC, ReactNode } from 'react';

import { Reveal, ScrambleLabel, Typewriter } from '@/components/common/fx/motion';
import HomeLink from '@/components/common/home-link';
import BaseLayout from '@/components/layouts/base';
import ContainerLayout from '@/components/layouts/container';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type ErrorLayoutProps = {
  statusCode?: number;
  children?: ReactNode;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

const ErrorLayout: FC<ErrorLayoutProps> = ({ statusCode, children }) => {
  const header = statusCode === 404 ? 'PageNotFound()' : `InternalServerError(${statusCode})`;
  const message = statusCode === 404 ? '0x924C0FAD' : '0x2145B8F0';

  return (
    <BaseLayout title="Kent Miguel Error" subtitle={statusCode?.toString()}>
      <ContainerLayout className="flex flex-col items-center justify-center">
        <Reveal className="site-card flex w-full max-w-xl flex-col gap-4 p-5 md:p-7">
          <ScrambleLabel>{`error ${statusCode ?? ''}`.trim()}</ScrambleLabel>
          <h1 className="min-h-[1.3em] text-2xl text-gray-12 md:text-4xl">
            <Typewriter text={header} speed={45} />
          </h1>
          <a
            className="w-fit text-sm text-[var(--bad)] underline-offset-4 hover:underline md:text-base"
            href={`https://sig.eth.samczsun.com/api/v1/signatures?all=true&function=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {'> '}FAIL. REASON: {message}
          </a>
          <HomeLink />
          {children}
        </Reveal>
      </ContainerLayout>
    </BaseLayout>
  );
};

export default ErrorLayout;
