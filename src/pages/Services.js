import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 70vh;
  background: ${({ theme }) => theme.colors.softAquamarine};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 4rem 1rem 2rem 1rem;
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 1.2rem;
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.09);
  padding: 2.5rem 2rem;
  max-width: 650px;
  text-align: center;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-size: 1.13rem;
  line-height: 1.7;
`;

const Services = () => (
  <Wrapper>
    <Heading>Our Services</Heading>
    <Card>
      [Placeholder for a list of counseling services, session types, and support options.]
    </Card>
  </Wrapper>
);

export default Services; 