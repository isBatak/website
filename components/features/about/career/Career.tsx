import { CompanyCard } from 'components/features/about/career/Career.elements';
import { GeneralSecurity } from 'components/shared/svg/GeneralSecurity';
import { Infinum } from 'components/shared/svg/Infinum';
import { MochaLabs } from 'components/shared/svg/MochaLabs';
import { TradeLocker } from 'components/shared/svg/TradeLocker';
import { Videa } from 'components/shared/svg/Videa';
import { Heading } from 'components/ui/heading';
import { FC } from 'react';
import { css } from 'styled-system/css';
import { Box, BoxProps, VStack } from 'styled-system/jsx';

const logo = css({ aspectRatio: '120/80' });

export interface ICareerProps extends BoxProps {}

export const Career: FC<ICareerProps> = (props) => {
  return (
    <Box {...props}>
      <Heading as="h3" size="lg">
        Career
      </Heading>

      <VStack mt="5" gap="3" alignItems="stretch" css={{ '& > * + *': { pt: '3', borderTopWidth: '1px' } }}>
        <CompanyCard
          logo={<TradeLocker className={logo} />}
          name="TradeLocker"
          position="Senior Design System Engineer"
          period="Nov 2025 - present"
        >
          Creating and owning the TradeLocker design system, built with Ark UI and Zag.js, along with the developer
          tooling and quality gates around it.
        </CompanyCard>
        <CompanyCard
          logo={<MochaLabs className={logo} />}
          name="MochaLabs"
          position="Senior React Engineer"
          period="Aug 2023 - Nov 2025"
        >
          Joined as a Senior React Engineer and started work on the TradeLocker design system. The company has since
          rebranded from MochaLabs to TradeLocker.
        </CompanyCard>
        <CompanyCard
          logo={<Infinum className={logo} preserveAspectRatio="xMaxYMid slice" />}
          name="Infinum"
          position="Lead React Engineer"
          period="Jun 2015 - Aug 2023"
        >
          Led frontend architecture and engineering on client projects, including Underline, Loop Community, Truck
          Parking Europe, GO p.l.c. and Museum of Broken Relationships. Mentored engineers, led technical interviews and
          workshops, and maintained the frontend handbook. Wrote RFCs with backend developers and reviewed API design
          against JSON:API. Worked in Scrum across the full lifecycle, from refinement to testing.
        </CompanyCard>
        <CompanyCard
          logo={<Videa className={logo} />}
          name="Videa d.o.o."
          position="Web Developer / Android & iOS Developer / 3D Designer"
          period="Oct 2012 - Mar 2015"
        >
          Responsible for developing multi-touch supported applications, design of content management systems, 3D
          design, building a platform for ads distribution, development of WordPress themes, designing of advertising
          materials.
        </CompanyCard>
        <CompanyCard
          logo={<GeneralSecurity className={logo} />}
          name="General Security"
          position="Web Developer / Web Administrator / Designer"
          period="Jun 2011 - Oct 2012"
        >
          Responsible for developing and constructing websites for the company&apos;s clients and in-house activities.
          In charge of designing promotional materials.
        </CompanyCard>
      </VStack>
    </Box>
  );
};
