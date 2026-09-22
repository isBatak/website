import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import { Layout } from 'components/shared/layouts/MainLayout/MainLayout';
import { AboutHeader } from 'components/features/cv/about-header/AboutHeader';
import { AboutContent } from 'components/features/cv/AboutContent';

const CVPage: NextPage = () => {
  return (
    <Layout>
      <NextSeo title="About" />
      <AboutHeader />
      <AboutContent />
    </Layout>
  );
};

export default CVPage;
