import { defineTokens } from '@pandacss/dev';

const inter =
  'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif';

export const fonts = defineTokens.fonts({
  heading: { value: inter },
  body: { value: inter },
});
