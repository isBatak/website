import type { Metadata } from 'next';

import { AboutContent } from 'components/features/cv/AboutContent';
import { AboutHeader } from 'components/features/cv/about-header/AboutHeader';

export const metadata: Metadata = {
  title: 'CV',
  alternates: { canonical: '/cv' },
};

export default function CVPage() {
  return (
    <>
      <AboutHeader />
      <AboutContent />
    </>
  );
}
