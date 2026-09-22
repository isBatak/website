import DateFormater from './date-formater';
import NextLink from 'next/link';
import Author from '../types/author';
import { Box, Flex, styled } from 'styled-system/jsx';
import { linkOverlay } from 'styled-system/patterns';

import { AuthorAvatar } from 'components/author-avatar';
import { LinkButton } from 'components/ui/button';

type Props = {
  title: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
};

const PostPreview = ({ title, date, excerpt, author, slug }: Props) => {
  return (
    <Box position="relative">
      <Box>
        <NextLink
          href={`/posts/${slug}`}
          className={linkOverlay({
            display: 'block',
            color: { base: 'gray.800', _dark: 'white' },
            fontWeight: 'bold',
            fontSize: '2xl',
            _hover: { color: 'gray.600', textDecoration: 'underline' },
          })}
        >
          {title}
        </NextLink>

        <styled.p mt="2" fontSize="sm" color={{ base: 'gray.600', _dark: 'gray.400' }}>
          {excerpt}
        </styled.p>
      </Box>

      <Flex mt="4" justify="space-between" gap="4" direction={{ base: 'column', sm: 'row' }}>
        <Flex alignItems="center">
          <Flex alignItems="center">
            <AuthorAvatar name={author.name} src={author.picture} />

            <styled.p mx="2" fontWeight="bold" color={{ base: 'gray.700', _dark: 'gray.200' }}>
              {author.name}
            </styled.p>
          </Flex>
          <styled.span mx="1" fontSize="sm" color={{ base: 'gray.600', _dark: 'gray.300' }}>
            <DateFormater dateString={date} />
          </styled.span>
        </Flex>

        <LinkButton
          href={`/posts/${slug}`}
          variant="solid"
          size={{ base: 'md', sm: 'sm' }}
          colorPalette="brand"
          w={{ base: 'full', sm: 'auto' }}
          position="relative"
          zIndex="1"
        >
          Read More
          <styled.span ml="1" display={{ base: 'none', sm: 'unset' }}>
            &gt;
          </styled.span>
        </LinkButton>
      </Flex>
    </Box>
  );
};

export default PostPreview;
