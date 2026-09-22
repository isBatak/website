import { defineGlobalStyles } from '@pandacss/dev';

export const globalCss = defineGlobalStyles({
  'body, html': {
    h: '100%',
  },
  body: {
    fontFamily: 'body',
    color: 'fg',
    bg: 'bg',
    transitionProperty: 'background-color',
    transitionDuration: 'normal',
    lineHeight: 'moderate',
  },
  '*::placeholder': {
    color: 'placeholder',
  },
  '*, *::before, *::after': {
    borderColor: 'border',
    wordWrap: 'break-word',
  },
  '#__next': {
    h: '100%',
  },
  '.markdown': {
    '& p, & ul, & ol, & blockquote': {
      my: '6',
    },
    '& blockquote': {
      pl: '4',
      borderLeft: '4px solid',
      borderColor: 'brand.400',
    },
    '& h2': {
      fontSize: '3xl',
      fontWeight: 'bold',
      mt: '12',
      mb: '4',
    },
    '& h3': {
      fontSize: '2xl',
      fontWeight: 'bold',
      mt: '8',
      mb: '4',
    },
    '& code': {
      bg: 'code.bg',
      p: '2px',
      borderRadius: '3px',
    },
    '& pre': {
      p: '5',
      borderRadius: '5px',
      bg: 'pre.bg',
      overflow: 'auto',
      '& code': {
        bg: 'none',
      },
    },
    '& ul': {
      pl: '5',
      listStyleType: 'disc',
    },
    '& ol': {
      pl: '5',
      listStyleType: 'decimal',
    },
    '& a': {
      textDecoration: 'underline',
      color: 'brand.400',
    },
  },
});
