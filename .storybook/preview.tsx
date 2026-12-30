import { StoryContext } from '@storybook/react';
import { ThemeProvider, useTheme } from 'next-themes';
import * as React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { withPerformance } from 'storybook-addon-performance';
import { css } from '../styled-system/css';
import { Flex } from '../styled-system/jsx';

import { IconButton } from '../components/ui/button';
import '../styles/index.css';

/**
 * Add global context for RTL-LTR switching
 */
export const globalTypes = {
  direction: {
    name: 'Direction',
    description: 'Direction for layout',
    defaultValue: 'LTR',
    toolbar: {
      icon: 'globe',
      items: ['LTR', 'RTL'],
    },
  },
};

const ColorModeToggleBar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const nextMode = resolvedTheme === 'dark' ? 'light' : 'dark';

  return (
    <Flex justify="flex-end" mb="4">
      <IconButton
        size="md"
        fontSize="lg"
        aria-label={`Switch to ${nextMode} mode`}
        variant="ghost"
        marginLeft="2"
        onClick={() => setTheme(nextMode)}
      >
        <FaMoon className={css({ _dark: { display: 'none' } })} />
        <FaSun className={css({ display: 'none', _dark: { display: 'block' } })} />
      </IconButton>
    </Flex>
  );
};

const withTheme = (StoryFn: Function, context: StoryContext) => {
  const { direction } = context.globals;
  const dir = direction.toLowerCase();

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="chakra-ui-color-mode">
      <div dir={dir} id="story-wrapper" style={{ minHeight: '100vh' }}>
        <ColorModeToggleBar />
        <StoryFn />
      </div>
    </ThemeProvider>
  );
};

export const decorators = [withTheme, withPerformance];
