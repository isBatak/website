import { FC, ReactNode } from 'react';
import { Box, Flex, styled } from 'styled-system/jsx';

import { Heading } from 'components/ui/heading';

export interface ICompanyCard {
  logo?: ReactNode;
  name?: string;
  period?: string;
  position?: string;
  children?: ReactNode;
}

export const CompanyCard: FC<ICompanyCard> = ({ logo, name, period, position, children }) => (
  <Flex gap="3" align={{ base: 'stretch', md: 'flex-start' }} direction={{ base: 'column', md: 'row' }}>
    <Box
      flexBasis={{ base: 'none', md: '120px' }}
      flexShrink="0"
      minW="0"
      bg="radial-gradient(69.35% 73.5% at 46.87% 74.75%, #F7B733 0%, #FC4A1A 100%)"
      borderRadius="md"
    >
      {logo}
    </Box>
    <Box flex="1">
      <Heading as="h3" size="md">
        {name}
      </Heading>
      <styled.p fontSize="sm">{position}</styled.p>
      <styled.p fontSize="sm" mt="2">
        {children}
      </styled.p>
    </Box>
    <styled.p fontSize="xs" whiteSpace="nowrap">
      {period}
    </styled.p>
  </Flex>
);
