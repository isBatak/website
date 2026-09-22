import { NextSeo } from 'next-seo';
import { Container, VStack } from 'styled-system/jsx';

import { getAllPosts } from 'lib/api';
import Post from 'types/post';
import { Layout } from 'components/shared/layouts/MainLayout/MainLayout';
import { NextPage } from 'next';
import PostPreview from 'components/post-preview';

type BlogPageProps = {
  allPosts: Post[];
};

const BlogPage: NextPage<BlogPageProps> = ({ allPosts }) => {
  return (
    <Layout>
      <NextSeo title="Personal Blog" />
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
    </Layout>
  );
};

export const getStaticProps = async () => {
  const allPosts = getAllPosts(['title', 'date', 'slug', 'author', 'coverImage', 'excerpt']);

  return {
    props: { allPosts },
  };
};

export default BlogPage;
