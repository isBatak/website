import { Box, styled } from 'styled-system/jsx';

import { LinkButton } from 'components/ui/button';
import DateFormater from './date-formater';
import Author from '../types/author';

type Props = {
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
};

const HeroPost = ({ title, coverImage, date, slug, excerpt }: Props) => {
  return (
    <Box p="6" mx="auto" rounded="lg" shadow="md" bg={{ base: 'white', _dark: 'gray.800' }} maxW="2xl">
      <styled.h2
        mb="4"
        fontSize={{ base: '2xl', md: '4xl' }}
        fontWeight="extrabold"
        letterSpacing="tight"
        textAlign={{ base: 'center', md: 'left' }}
        color={{ base: 'gray.900', _dark: 'gray.400' }}
        lineHeight={{ md: 'shorter' }}
        textShadow="2px 0 currentcolor"
      >
        {title}
      </styled.h2>
      <DateFormater dateString={date} />
      <styled.p
        mb="5"
        textAlign={{ base: 'center', sm: 'left' }}
        color={{ base: 'gray.600', _dark: 'gray.400' }}
        fontSize={{ md: 'lg' }}
      >
        {excerpt}
      </styled.p>
      <LinkButton href={`/posts/${slug}`} variant="subtle" size="lg" w={{ base: 'full', sm: 'auto' }}>
        Read More
      </LinkButton>
    </Box>
  );
};

export default HeroPost;
