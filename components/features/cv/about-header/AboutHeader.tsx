import { Background } from 'components/shared/3d/Background';
import { Heading } from 'components/ui/heading';
import { FC } from 'react';
import { Box, Container, Flex, styled } from 'styled-system/jsx';

export interface IAboutHeaderProps {}

export const AboutHeader: FC<IAboutHeaderProps> = () => {
  return (
    <Box>
      <Container py="5">
        <Flex
          w="full"
          borderRadius="3xl"
          bgImage="linear-gradient(to left, #fc4a1a, #f7b733)"
          py="4"
          px="8"
          align="center"
          position="relative"
          direction={{ base: 'column', md: 'row' }}
          gap="5"
        >
          <Box position="absolute" inset="0" zIndex="0" borderRadius="3xl" overflow="hidden">
            <Background />
          </Box>
          <Box zIndex="1" filter="drop-shadow(0 2px 5px rgba(0, 0, 0, 0.5))">
            <styled.img
              alt="profile"
              w="200px"
              h="200px"
              src="/assets/blog/authors/isbatak.jpg"
              clipPath="polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)"
            />
          </Box>
          <Box zIndex="1" textAlign={{ base: 'center', md: 'left' }}>
            <Heading as="h1" color="white" textShadow="0 1px 5px rgba(0,0,0,0.5)">
              Ivica Batinić
            </Heading>
            <styled.p color="white" fontWeight="bold" textShadow="0 1px 5px rgba(0,0,0,0.5)">
              Senior Design System Engineer
            </styled.p>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};
