import { Box, Flex, styled } from 'styled-system/jsx';

import { AuthorAvatar } from 'components/author-avatar';
import { Heading } from 'components/ui/heading';
import DateFormater from './date-formater';
import Author from '../types/author';

type Props = {
  title: string;
  coverImage: string;
  date: string;
  author: Author;
};

const PostHeader = ({ title, coverImage, date, author }: Props) => {
  return (
    <Box>
      <Heading>{title}</Heading>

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

      <styled.img title={title} src={coverImage} w="100%" borderRadius="xl" alt={title} mt="5" />
    </Box>
  );
};

export default PostHeader;
