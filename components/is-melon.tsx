import { FC } from 'react';
import { Box, HTMLStyledProps } from 'styled-system/jsx';

export const IsMelon: FC<HTMLStyledProps<'div'>> = (props) => {
  return (
    <Box w="400px" h="400px" position="relative" _hover={{ cursor: 'pointer' }} {...props}>
      <Box
        css={{
          width: '100%',
          height: '50%',
          backgroundColor: 'red',
          marginTop: '25%',

          border: `40px solid`,
          borderColor: 'green',
          borderBottomLeftRadius: '100% 200%',
          borderBottomRightRadius: '100% 200%',
          borderTop: '0',

          boxSizing: 'border-box',
        }}
      />
      <Box
        css={{
          width: '5%',
          height: '10%',
          backgroundColor: 'black',
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          position: 'absolute',
          top: '40%',
          left: '48%',
          _before: {
            width: '100%',
            height: '100%',
            content: '""',
            backgroundColor: 'black',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            position: 'absolute',
            top: '-90%',
            left: '-450%',
            transform: 'rotate(45deg)',
          },

          _after: {
            width: '100%',
            height: '100%',
            content: '""',
            backgroundColor: 'black',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            position: 'absolute',
            top: '-90%',
            left: '450%',
            transform: 'rotate(-45deg)',
          },
        }}
      />
    </Box>
  );
};
