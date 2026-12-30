import type { MetadataRoute } from 'next';

import { siteDescription, siteName } from 'lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: '/',
    icons: [{ src: '/android-chrome-72x72.png', sizes: '72x72', type: 'image/png' }],
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
  };
}
