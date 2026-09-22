export interface AppRenderProps {
  pageProps: object;
  err?: Error;
  Component: NextComponentType<NextPageContext, AppRenderProps, object>;
  router: NextRouter;
}
import type { NextComponentType, NextPageContext } from 'next';
import type { NextRouter } from 'next/router';
import { ThemeProvider } from 'next-themes';
import '../styles/index.css';
import '../styles/prism.css';

import { GoogleAnalytics } from '@next/third-parties/google';

export default function App({ Component, pageProps }: AppRenderProps) {
  return (
    // storageKey matches Chakra's, so a visitor's saved color mode carries over
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="chakra-ui-color-mode">
      <GoogleAnalytics gaId="G-NH6BLTL7X0" />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
