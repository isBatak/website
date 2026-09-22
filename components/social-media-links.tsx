import * as React from 'react';
import { FaGithub, FaTwitter } from 'react-icons/fa';
import { HStack, styled } from 'styled-system/jsx';
import { button } from 'styled-system/recipes';

export const SocialMediaLinks = () => (
  <HStack gap="2">
    <styled.a
      className={button({ variant: 'plain' })}
      colorPalette="brand"
      px="0"
      href="https://github.com/isBatak"
      aria-label="GitHub"
    >
      <FaGithub fontSize="20px" />
    </styled.a>
    <styled.a
      className={button({ variant: 'plain' })}
      colorPalette="brand"
      px="0"
      href="https://twitter.com/_isBatak"
      aria-label="Twitter"
    >
      <FaTwitter fontSize="20px" />
    </styled.a>
  </HStack>
);
