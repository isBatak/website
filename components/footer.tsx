import { Box, Container, Flex, styled } from 'styled-system/jsx';
import { css } from 'styled-system/css';
import { SocialMediaLinks } from './social-media-links';
import { IoHeart } from 'react-icons/io5';

const Footer = () => {
  return (
    <Box as="footer" py="5" flex="0">
      <Container>
        <Flex justifyContent="space-between" alignItems="center">
          <Box>
            <styled.p color={{ base: 'gray.500', _dark: 'gray.200' }} fontSize="sm">
              by{' '}
              <styled.span layerStyle="gradientText" fontSize="md" fontWeight="bold">
                Ivica Batinić
              </styled.span>{' '}
              with{' '}
              <IoHeart
                className={css({
                  display: 'inline-block',
                  w: '1em',
                  h: '1em',
                  verticalAlign: 'middle',
                  color: 'brand.400',
                })}
              />
            </styled.p>
          </Box>
          <Box>
            <SocialMediaLinks />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
