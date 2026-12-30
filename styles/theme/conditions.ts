import { defineConditions } from '@pandacss/dev';

// next-themes toggles `.light` / `.dark` on <html>
export const conditions = defineConditions({
  extend: {
    dark: '.dark &',
    light: ':root &, .light &',
  },
});
