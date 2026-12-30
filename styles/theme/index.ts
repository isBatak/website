import type { Config } from '@pandacss/dev';

import { layerStyles } from './layer-styles';
import { recipes } from './recipes';
import { semanticColors } from './semantic-tokens/colors';
import { semanticShadows } from './semantic-tokens/shadows';
import { colors } from './tokens/colors';
import { fonts } from './tokens/fonts';

export const theme: Config['theme'] = {
  extend: {
    tokens: {
      colors,
      fonts,
    },
    semanticTokens: {
      colors: semanticColors,
      shadows: semanticShadows,
    },
    recipes,
    layerStyles,
  },
};
