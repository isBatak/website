import type { MetadataRoute } from 'next';

import { getAllPosts } from 'lib/api';
import { siteUrl } from 'lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts(['slug']).map((post) => ({
    url: `${siteUrl}/posts/${post.slug}`,
    lastModified: post.date,
  }));

  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/blog`, lastModified: posts[0]?.lastModified },
    ...posts,
  ];
}
