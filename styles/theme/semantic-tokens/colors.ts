import { defineSemanticTokens } from '@pandacss/dev';

export const semanticColors = defineSemanticTokens.colors({
  // `brand` palette, shaped like the Chakra preset palettes so `colorPalette: 'brand'` works with its recipes
  brand: {
    contrast: { value: { _light: 'white', _dark: 'white' } },
    fg: { value: { _light: '{colors.brand.600}', _dark: '{colors.brand.300}' } },
    subtle: { value: { _light: '{colors.brand.50}', _dark: '{colors.brand.900}' } },
    muted: { value: { _light: '{colors.brand.100}', _dark: '{colors.brand.800}' } },
    emphasized: { value: { _light: '{colors.brand.200}', _dark: '{colors.brand.700}' } },
    solid: { value: { _light: '{colors.brand.500}', _dark: '{colors.brand.500}' } },
    focusRing: { value: { _light: '{colors.brand.500}', _dark: '{colors.brand.500}' } },
    border: { value: { _light: '{colors.brand.500}', _dark: '{colors.brand.400}' } },
  },
  bg: {
    DEFAULT: { value: { _light: '{colors.white}', _dark: '#010101' } },
  },
  fg: {
    DEFAULT: { value: { _light: '{colors.gray.800}', _dark: '{colors.whiteAlpha.900}' } },
  },
  border: {
    DEFAULT: { value: { _light: '{colors.gray.200}', _dark: '{colors.whiteAlpha.300}' } },
  },
  code: {
    bg: { value: { _light: '{colors.gray.100}', _dark: '{colors.whiteAlpha.400}' } },
  },
  pre: {
    bg: { value: { _light: '{colors.gray.100}', _dark: '{colors.whiteAlpha.300}' } },
  },
  placeholder: { value: { _light: '{colors.gray.400}', _dark: '{colors.whiteAlpha.400}' } },
});
