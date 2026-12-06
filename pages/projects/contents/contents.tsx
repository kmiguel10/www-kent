import React from 'react';

import Project from './project';

import { ScrambleLabel } from '@/components/common/fx/motion';

export default function Contents() {
  return (
    <section aria-label="Projects" className="flex flex-col gap-1">
      <ScrambleLabel>builds</ScrambleLabel>
      <div className="grid grid-cols-2 gap-4 min-[560px]:grid-cols-4 min-[960px]:grid-cols-6">
        <Project />
      </div>
    </section>
  );
}
