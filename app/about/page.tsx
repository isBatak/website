import type { Metadata } from 'next';
import { css } from 'styled-system/css';
import { Container } from 'styled-system/jsx';

import { Career } from 'components/features/about/career/Career';
import { Education } from 'components/features/about/education/Education';

export const metadata: Metadata = {
  title: 'About',
  description: 'Career and education of Ivica Batinić, Senior Design System Engineer.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <Container maxW="3xl" py={{ base: '3', md: '10' }}>
      <Career />
      <Education className={css({ mt: '10' })} />
    </Container>
  );
}
