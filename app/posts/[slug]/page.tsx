import type { Metadata } from 'next';
import { Container } from 'styled-system/jsx';

import PostBody from 'components/post-body';
import PostHeader from 'components/post-header';
import { getAllPosts, getPostBySlug } from 'lib/api';
import markdownToHtml from 'lib/markdownToHtml';
import { siteName, siteUrl } from 'lib/site';

type Props = {
  params: Promise<{ slug: string }>;
};

// every post is prerendered, so anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts(['slug']).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug, ['title', 'date', 'author', 'excerpt']);

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author.name }],
    alternates: { canonical: `/posts/${slug}` },
    openGraph: {
      type: 'article',
      siteName,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug, ['title', 'date', 'author', 'excerpt', 'content', 'coverImage']);
  const content = await markdownToHtml(post.content || '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${siteUrl}${post.coverImage}`,
    url: `${siteUrl}/posts/${slug}`,
    author: { '@type': 'Person', name: post.author.name },
  };

  return (
    <Container maxW="740px" py="10">
      <script
        type="application/ld+json"
        // escape `<` so post content can't close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PostHeader title={post.title} coverImage={post.coverImage} date={post.date} author={post.author} />
      <PostBody content={content} />
    </Container>
  );
}
