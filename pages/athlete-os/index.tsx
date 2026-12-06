import type { NextPage } from 'next';

import PageHeader from '@/components/common/page-header';
import BaseLayout from '@/components/layouts/base';
import ContainerLayout from '@/components/layouts/container';
import AthleteOsDashboard from '@/components/pages/athlete-os/athlete-os-dashboard';

const AthleteOsPage: NextPage = () => {
  return (
    <BaseLayout subtitle="Athlete OS" pageSlug="/athlete-os">
      <ContainerLayout className="flex flex-col space-y-6">
        <PageHeader
          label="~/athlete-os"
          title="Athlete OS"
          description="A system for understanding what actually moves my training — pairing WHOOP sleep, recovery and habits with Garmin run and ride performance, and projecting where it all lands on race day."
        />
        <div className="site-dash">
          <AthleteOsDashboard />
        </div>
      </ContainerLayout>
    </BaseLayout>
  );
};

export default AthleteOsPage;
