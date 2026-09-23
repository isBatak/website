import type { Metadata } from 'next';
import { Container, VStack } from 'styled-system/jsx';

import PostPreview from 'components/post-preview';
import { getAllPosts } from 'lib/api';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles and tips about React, Next.js and CSS-in-JS.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const allPosts = getAllPosts(['title', 'date', 'slug', 'author', 'excerpt']);

  return (
    <Container maxW="2xl" py="5">
      {allPosts.length > 0 && (
        <VStack
          as="section"
          alignItems="stretch"
          gap="8"
          py="5"
          css={{ '& > * + *': { pt: '8', borderTopWidth: '1px', borderColor: 'gray.200' } }}
        >
          {allPosts.map((post) => (
            <PostPreview
              key={post.slug}
              title={post.title}
              date={post.date}
              author={post.author}
              slug={post.slug}
              excerpt={post.excerpt}
            />
          ))}
        </VStack>
      )}
    </Container>
  );
}
