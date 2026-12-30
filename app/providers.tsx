'use client';

import { ThemeProvider } from 'next-themes';
import { ReactNode } from 'react';

export const Providers = ({ children }: { children: ReactNode }) => (
  // storageKey matches Chakra's, so a visitor's saved color mode carries over
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="chakra-ui-color-mode">
    {children}
  </ThemeProvider>
);
