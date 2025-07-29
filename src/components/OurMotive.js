import React from 'react';
import styled from 'styled-components';

const Section = styled.section.attrs({ id: 'our-motive' })`
  background: var(--soft-aquamarine);
  padding: 3rem 0 2rem 0;
  text-align: center;
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
`;

const Heading = styled.h2`
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--deep-charcoal-navy);
  margin-bottom: 1.2rem;
`;

const Text = styled.p`
  max-width: 700px;
  margin: 0 auto;
  color: var(--muted-steel-blue);
  font-size: 1.15rem;
  line-height: 1.7;
`;

const OurMotive = () => (
  <Section>
    <Heading>Our Motive</Heading>
    <Text>
      [Placeholder for your motivational message or mission statement.]
    </Text>
  </Section>
);

export default OurMotive; 