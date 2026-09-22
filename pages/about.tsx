import { Career } from 'components/features/about/career/Career';
import { Education } from 'components/features/about/education/Education';
import { Layout } from 'components/shared/layouts/MainLayout/MainLayout';
import { NextPage } from 'next';
import { css } from 'styled-system/css';
import { Container } from 'styled-system/jsx';

const AboutPage: NextPage = () => {
  return (
    <Layout>
      <Container maxW="3xl" py={{ base: '3', md: '10' }}>
        <Career />
        <Education className={css({ mt: '10' })} />
      </Container>
    </Layout>
  );
};

export default AboutPage;
