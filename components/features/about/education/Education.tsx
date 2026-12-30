import { EducationCard } from 'components/features/about/education/Education.elements';
import { Heading } from 'components/ui/heading';
import { FC } from 'react';
import { Box, BoxProps, VStack } from 'styled-system/jsx';

export interface IEducationProps extends BoxProps {}

export const Education: FC<IEducationProps> = (props) => {
  return (
    <Box {...props}>
      <Heading as="h3" size="lg">
        Education
      </Heading>

      <VStack mt="5" gap="3" alignItems="stretch" css={{ '& > * + *': { pt: '3', borderTopWidth: '1px' } }}>
        <EducationCard
          period="2010 - 2012"
          name="Faculty of Graphic Arts, Zagreb"
          title="Master of Science in Graphic Technology"
        />
        <EducationCard
          period="2007 - 2010"
          name="University of Applied Sciences, Zagreb"
          title="Bachelor of Engineering in Information Technology"
        />
        <EducationCard
          period="2003 - 2007"
          name="Electrical Engineering Vocational School, Zagreb"
          title="Computer engineering technician"
        />
      </VStack>
    </Box>
  );
};
