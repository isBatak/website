import { defineConfig } from '@pandacss/dev';

import { conditions } from './styles/theme/conditions';
import { globalCss } from './styles/theme/global-css';
import { theme } from './styles/theme';

export default defineConfig({
  presets: ['@pandacss/preset-base', '@chakra-ui/panda-preset'],
  preflight: true,
  jsxFramework: 'react',
  include: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx,jsx}', './lib/**/*.{ts,tsx}'],
  exclude: [],
  dependencies: ['./styles/theme/**/*.ts'],
  outdir: 'styled-system',
  conditions,
  globalCss,
  theme,
  patterns: {
    extend: {
      container: {
        transform(props) {
          return {
            position: 'relative',
            w: '100%',
            mx: 'auto',
            maxW: '1048px',
            px: '1rem',
            ...props,
          };
        },
      },
    },
  },
});
