import type { Metadata } from 'next';

import { HomeHeader } from 'components/features/home/home-header/HomeHeader';
import { AnimatedGradient } from 'components/shared/3d/AnimatedGradient';

export const metadata: Metadata = {
  // the layout's title template only applies to nested segments, not this page
  title: { absolute: 'isBatak | Personal Blog' },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <AnimatedGradient />
      <HomeHeader />
    </>
  );
}
