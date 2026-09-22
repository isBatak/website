import { defineLayerStyles } from '@pandacss/dev';

export const layerStyles = defineLayerStyles({
  gradientText: {
    value: {
      backgroundImage: 'linear-gradient(to left, #fc4a1a, #f7b733)',
      backgroundClip: 'text',
      color: 'transparent',
    },
  },
});
