import { defineRecipe } from '@pandacss/dev';

// Chakra v2 `Heading` sizes (the preset's `heading` recipe follows the smaller v3 scale)
const title = defineRecipe({
  className: 'title',
  jsx: ['Heading'],
  base: {
    fontFamily: 'heading',
    fontWeight: 'bold',
  },
  variants: {
    size: {
      sm: { fontSize: 'md', lineHeight: '1.2' },
      md: { fontSize: 'xl', lineHeight: '1.2' },
      lg: { fontSize: { base: '2xl', md: '3xl' }, lineHeight: { base: '1.33', md: '1.2' } },
      xl: { fontSize: { base: '3xl', md: '4xl' }, lineHeight: { base: '1.33', md: '1.2' } },
    },
  },
  defaultVariants: {
    size: 'xl',
  },
});

export const recipes = {
  title,
  // track the extra JSX wrappers from components/ui/button so their variant props get extracted
  button: {
    jsx: ['Button', 'LinkButton', 'IconButton'],
  },
};
