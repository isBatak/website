import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';
import { Box, Flex } from 'styled-system/jsx';

import Footer from 'components/footer';
import { Navigation } from 'components/shared/navigations/main/navigation';
import { siteDescription, siteName, siteUrl } from 'lib/site';
import { Providers } from './providers';

import '../styles/index.css';
import '../styles/prism.css';

const inter = Inter({ subsets: ['latin'], display: 'optional', variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: 'Ivica Batinić', url: siteUrl }],
  openGraph: {
    type: 'website',
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@_isBatak',
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '76x76' },
    other: [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#5bbad5' }],
  },
  other: {
    'msapplication-TileColor': '#da532c',
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <Flex minH="100%" direction="column">
            <Navigation />
            <Box as="main" minH="0" flex="1">
              {children}
            </Box>
            <Footer />
          </Flex>
        </Providers>
        <GoogleAnalytics gaId="G-NH6BLTL7X0" />
      </body>
    </html>
  );
}
