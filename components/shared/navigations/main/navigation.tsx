'use client';

import { useTheme } from 'next-themes';
import NextLink from 'next/link';
import { useSyncExternalStore } from 'react';
import { IoMoon, IoSunny, IoClose, IoMenu } from 'react-icons/io5';
import { css } from 'styled-system/css';
import { Box, Container, Flex, HStack, styled, VStack } from 'styled-system/jsx';

import { Collapsible, useCollapsible } from 'components/ui/collapsible';
import { IconButton, LinkButton } from 'components/ui/button';

interface NavItem {
  label: string;
  subLabel?: string;
  children?: Array<NavItem>;
  href?: string;
}

const NAV_ITEMS: Array<NavItem> = [
  {
    label: 'Labs',
    href: 'https://labs.isbatak.dev/',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Blog',
    href: '/blog',
  },
];

const DesktopNav = () => {
  return (
    <HStack gap="2">
      {NAV_ITEMS.map((navItem) => (
        <Box key={navItem.label}>
          <LinkButton
            href={navItem.href ?? '#'}
            variant="ghost"
            size="xs"
            p="3"
            fontSize="sm"
            fontWeight="black"
            borderRadius="full"
          >
            {navItem.label}
          </LinkButton>
        </Box>
      ))}
    </HStack>
  );
};

const MobileNav = ({ onNavigate }: { onNavigate: () => void }) => {
  return (
    <VStack as="nav" p="2" gap="1" display={{ base: 'flex', md: 'none' }}>
      {NAV_ITEMS.map((navItem) => (
        <LinkButton
          key={navItem.label}
          href={navItem.href ?? '#'}
          onClick={onNavigate}
          variant="ghost"
          size="lg"
          w="full"
          px="4"
          justifyContent="flex-start"
          fontWeight="bold"
        >
          {navItem.label}
        </LinkButton>
      ))}
    </VStack>
  );
};

const ModeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  // both icons are rendered and toggled in CSS so the server markup matches before the theme is known
  return (
    <IconButton
      variant="ghost"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle dark mode"
    >
      <IoMoon className={css({ _dark: { display: 'none' } })} />
      <IoSunny className={css({ display: 'none', _dark: { display: 'block' } })} />
    </IconButton>
  );
};

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

const useIsScrolled = () =>
  useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 0,
    () => false
  );

export const Navigation = () => {
  const collapsible = useCollapsible();
  const isScrolled = useIsScrolled();

  return (
    <Box
      as="header"
      w="full"
      position="sticky"
      top="0"
      zIndex="sticky"
      data-blurred={isScrolled || collapsible.open || undefined}
      transition="background-color 0.2s, backdrop-filter 0.2s"
      css={{
        '&[data-blurred]': {
          bg: 'bg/80',
          backdropFilter: 'blur(16px)',
        },
      }}
    >
      <Collapsible.RootProvider value={collapsible}>
        <Container py="0" px="0" flex="0">
          <Flex minH="60px" py="2" px="4" align="center">
            <Flex flex="1" justify="start">
              <styled.a
                as={NextLink}
                href="/"
                color={{ base: 'gray.800', _dark: 'white' }}
                fontSize="2xl"
                fontWeight="bold"
              >
                <styled.span layerStyle="gradientText">_is</styled.span>
                Batak
              </styled.a>
            </Flex>

            <HStack justify="flex-end" alignItems="center" gap={{ base: '1', md: '6' }}>
              <Flex display={{ base: 'none', md: 'flex' }} ml="10">
                <DesktopNav />
              </Flex>
              <ModeToggle />
              <Collapsible.Trigger asChild>
                <IconButton
                  variant="ghost"
                  aria-label="Toggle Navigation"
                  mr="-2"
                  display={{ base: 'inline-flex', md: 'none' }}
                >
                  {collapsible.open ? (
                    <IoClose className={css({ w: '5', h: '5' })} />
                  ) : (
                    <IoMenu className={css({ w: '5', h: '5' })} />
                  )}
                </IconButton>
              </Collapsible.Trigger>
            </HStack>
          </Flex>

          <Collapsible.Content>
            <MobileNav onNavigate={() => collapsible.setOpen(false)} />
          </Collapsible.Content>
        </Container>
      </Collapsible.RootProvider>
    </Box>
  );
};
