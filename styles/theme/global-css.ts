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
    // Panda 2 beta doesn't resolve bare semantic tokens in global styles, so these use the `{colors.*}` syntax
    '& code': {
      bg: '{colors.code.bg}',
      px: '1.5',
      py: '0.5',
      fontSize: '0.875em',
      borderRadius: '3px',
    },
    '& pre': {
      p: '5',
      borderRadius: '5px',
      bg: '{colors.pre.bg}',
      overflow: 'auto',
      '& code': {
        bg: 'none',
        p: '0',
        fontSize: 'inherit',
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
    '& .table-scroll': {
      my: '6',
      overflowX: 'auto',
      borderWidth: '1px',
      borderRadius: 'md',
    },
    '& table': {
      w: '100%',
      fontSize: 'sm',
      textAlign: 'left',
      whiteSpace: 'nowrap',
      fontVariantNumeric: 'tabular-nums',
    },
    '& th, & td': {
      px: '4',
      py: '3',
    },
    '& th': {
      fontWeight: 'bold',
    },
    '& tbody tr': {
      borderTopWidth: '1px',
    },
    // videos and single markdown images, outside of the galleries
    '& video, & p > img': {
      borderRadius: 'lg',
    },
    // an optional full-width `.wide` photo, then one 4:3 and two 3:4 photos;
    // the 16:9:9 columns make the heights in that last row match
    '& .photo-gallery': {
      display: 'grid',
      gridTemplateColumns: { base: '1fr 1fr', sm: '16fr 9fr 9fr' },
      gap: '2',
      my: '8',
      '& img': {
        w: '100%',
        h: 'auto',
        borderRadius: 'lg',
      },
      '& .wide': {
        gridColumn: '1 / -1',
      },
      // the landscape photo that starts each row of three
      '& img:nth-last-child(3n)': {
        gridColumn: { base: '1 / -1', sm: 'auto' },
      },
    },
    // one 9:16 photo with three 4:3 photos stacked next to it
    '& .photo-gallery-tall': {
      display: 'grid',
      gridTemplateColumns: '5fr 4fr',
      gap: '2',
      my: '8',
      '& img': {
        w: '100%',
        h: 'auto',
        borderRadius: 'lg',
      },
      '& img:first-child': {
        gridRow: 'span 3',
        h: '100%',
        objectFit: 'cover',
      },
    },
    // two code screenshots, the columns follow their proportions so both get the same height
    '& .photo-gallery-pair': {
      display: 'grid',
      gridTemplateColumns: { base: '1fr', md: '43fr 57fr' },
      gap: '2',
      my: '8',
      '& img': {
        w: '100%',
        h: 'auto',
        borderRadius: 'lg',
      },
    },
    '& a': {
      textDecoration: 'underline',
      color: 'brand.400',
    },
  },
});
