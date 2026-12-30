import { FC, Fragment, PropsWithChildren, ReactNode } from 'react';
import { Container, Grid, GridItem, styled } from 'styled-system/jsx';

import { Heading } from 'components/ui/heading';

const Title: FC<{ children: ReactNode }> = ({ children }) => (
  <Heading size="sm" textAlign={{ base: 'start', md: 'end' }}>
    {children}
  </Heading>
);

const TitleRow: FC<{ title: string }> = ({ title }) => (
  <Fragment>
    <GridItem>
      <Title>{title}</Title>
    </GridItem>
    <GridItem hideBelow="md"></GridItem>
  </Fragment>
);

const Label: FC<{ children: ReactNode }> = ({ children }) => (
  <styled.p
    fontWeight="medium"
    color={{ base: 'gray.500', _dark: 'gray.400' }}
    textAlign={{ base: 'start', md: 'end' }}
  >
    {children}
  </styled.p>
);

const InfoRow: FC<PropsWithChildren<{ label: string }>> = ({ label, children }) => (
  <Fragment>
    <GridItem>
      <Label>{label}</Label>
    </GridItem>
    <GridItem>{children}</GridItem>
  </Fragment>
);

const Spacer: FC = () => (
  <Fragment>
    <GridItem h="5"></GridItem>
    <GridItem hideBelow="md"></GridItem>
  </Fragment>
);

const List = styled('ul', {
  base: { listStyleType: 'disc', ms: '1em', color: { base: 'gray.500', _dark: 'gray.400' } },
});

export const AboutContent: FC = () => {
  return (
    <Container maxW="2xl">
      <Grid gridTemplateColumns={{ base: 'minmax(0, 1fr)', md: 'max-content 1fr' }} rowGap="5" columnGap="5">
        <TitleRow title="PERSONAL INFORMATION" />
        <InfoRow label="E-mail">ivicabatinic123@gmail.com</InfoRow>

        <Spacer />

        <TitleRow title="WORK EXPERIENCE" />
        <InfoRow label="Nov 2025 — present">
          <styled.p mb="2">TradeLocker, Senior Design System Engineer</styled.p>
          <List>
            <li>creating and owning the TradeLocker design system, built with Ark UI and Zag.js</li>
            <li>creating and owning the developer tooling and quality gates around it</li>
          </List>
        </InfoRow>

        <InfoRow label="Aug 2023 — Nov 2025">
          <styled.p mb="2">MochaLabs (since rebranded to TradeLocker), Senior React Engineer</styled.p>
          <List>
            <li>started work on the TradeLocker design system</li>
          </List>
        </InfoRow>

        <InfoRow label="Apr 2019 — Aug 2023">
          <styled.p mb="2">Infinum, Lead React Engineer</styled.p>
          <List>
            <li>leading frontend architecture and engineering on client projects</li>
            <li>writing clean and maintainable code</li>
            <li>improving development processes</li>
            <li>educating and facilitating the improvement of team members&apos; skills</li>
            <li>leading technical interviews and workshops, and maintaining the frontend handbook</li>
            <li>writing RFCs with backend developers and reviewing API design against JSON:API</li>
            <li>refining new features and sprint planning</li>
            <li>active, two-way discussion with clients to find the best solutions for their products</li>
            <li>actively participating in all parts of the development process - from feature refinement to testing</li>
            <li>working with SCRUM methodology</li>
          </List>
        </InfoRow>

        <InfoRow label="Jun 2015 — Apr 2019">
          <styled.p mb="2">Infinum, JavaScript Engineer</styled.p>
        </InfoRow>

        <InfoRow label="Projects at Infinum">
          <styled.p fontWeight="semibold">Truck Parking Europe</styled.p>
          <styled.p mb="2" fontSize="sm" color={{ base: 'gray.500', _dark: 'gray.400' }}>
            Lead React Engineer
          </styled.p>
          Truck Parking Europe is the largest free European platform for truck parking facilities. The goal of the
          platform is to connect parking owners, fleet managers, and truck drivers. There, truck drivers and fleet
          managers can find and book a secure parking spot, while parking owners can manage spots and bookings.
          <styled.p mb="2" mt="3">
            Responsibilities:
          </styled.p>
          <List>
            <li>built advanced Google Maps integrations with React</li>
            <li>built custom markers and clustering logic for Google Maps</li>
            <li>implemented custom theming and component system to support white labeling</li>
            <li>advanced usage of React patterns (hooks, stale while revalidate)</li>
          </List>
          <br />
          <br />
          <styled.p fontWeight="semibold">Eva web - PoC</styled.p>
          <styled.p mb="2" fontSize="sm" color={{ base: 'gray.500', _dark: 'gray.400' }}>
            Lead React Engineer
          </styled.p>
          Lead engineer on a Proof of Concept project for Online Banking for Raiffeisenbank. RBA is one of the largest
          banks in the region and they wanted to completely reengineer and redesign their online banking experience. The
          PoC was successful and it’s being implemented at the moment.
          <styled.p mb="2" mt="3">
            Responsibilities:
          </styled.p>
          <List>
            <li>designed architecture for the web banking app in React</li>
            <li>built the integration with the existing banking API already used on the mobile native applications</li>
            <li>developed a design system architecture that can be used across many applications</li>
            <li>
              developed a global store with MobX library to optimally synchronize the application state with React
              components
            </li>
            <li>worked with transaction and money transfer API calls</li>
          </List>
        </InfoRow>
      </Grid>
    </Container>
  );
};
