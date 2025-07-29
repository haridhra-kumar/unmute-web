import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  background: #faf5ef;
  padding: 4rem 0 3rem 0;
`;

const Heading = styled.h2`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  text-align: center;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-size: 1.2rem;
  margin-bottom: 2.5rem;
  font-style: italic;
`;

const Row = styled.div`
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(55, 55, 71, 0.07);
  width: 340px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`;

const CardImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  background: #222;
`;

const CardBody = styled.div`
  padding: 2rem 1.5rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

const Name = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const Desc = styled.div`
  color: #444;
  font-size: 1.05rem;
`;

const HelpLink = styled.a`
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-weight: 500;
  margin-top: 0.7rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.mutedSteelBlue};
  }
`;

const OurPsychologists = () => (
  <Section>
    <Heading>Our Psychologists</Heading>
    <Subtitle>“No fixing. No filters. Just listening.”</Subtitle>
    <Row>
      <Card>
        <CardImage src="https://placehold.co/340x180" alt="Psychologist" />
        <CardBody>
          <Name>Full Name</Name>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Desc>
          <HelpLink href="#">How we can help you &rarr;</HelpLink>
        </CardBody>
      </Card>
      <Card>
        <CardImage src="https://placehold.co/340x180" alt="Psychologist" />
        <CardBody>
          <Name>Full Name</Name>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Desc>
          <HelpLink href="#">How we can help you &rarr;</HelpLink>
        </CardBody>
      </Card>
      <Card>
        <CardImage src="https://placehold.co/340x180" alt="Psychologist" />
        <CardBody>
          <Name>Full Name</Name>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Desc>
          <HelpLink href="#">How we can help you &rarr;</HelpLink>
        </CardBody>
      </Card>
    </Row>
  </Section>
);

export default OurPsychologists; 