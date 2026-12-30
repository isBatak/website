import { defineSemanticTokens } from '@pandacss/dev';

export const semanticShadows = defineSemanticTokens.shadows({
  homeHeaderFrame: {
    value: {
      _light:
        'inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 0 0 14px rgba(255, 247, 237, 0.84), 0 0 0 15px rgba(252, 124, 33, 0.22), 0 22px 55px rgba(231, 98, 3, 0.12)',
      _dark:
        'inset 0 1px 0 rgba(255, 166, 102, 0.1), 0 0 0 14px rgba(28, 13, 4, 0.78), 0 0 0 15px rgba(252, 124, 33, 0.2), 0 22px 55px rgba(231, 98, 3, 0.16)',
    },
  },
});
