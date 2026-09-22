import { FC } from 'react';
import { Box, Flex, styled } from 'styled-system/jsx';

import { Heading } from 'components/ui/heading';

export interface IEducationCard {
  name?: string;
  period?: string;
  title?: string;
}

export const EducationCard: FC<IEducationCard> = ({ period, name, title }) => (
  <Flex gap="3" align="flex-start">
    <styled.p whiteSpace="nowrap" borderBottom="2px solid" borderColor="brand.400">
      {period}
    </styled.p>
    <Box>
      <Heading as="h3" size="md">
        {name}{' '}
      </Heading>{' '}
      <styled.p>{title}</styled.p>
    </Box>
  </Flex>
);
