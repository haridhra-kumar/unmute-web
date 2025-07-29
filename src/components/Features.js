import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  background: ${({ theme }) => theme.colors.lightMistGray};
  padding: 4rem 0 3rem 0;
`;

const Heading = styled.h2`
  font-family: 'Rubik', 'Poppins', 'Nunito', Arial, sans-serif;
  font-size: 2.3rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  text-align: center;
  margin-bottom: 2.5rem;
  letter-spacing: 0.01em;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  max-width: 900px;
  margin: 0 auto;
`;

const Card = styled.div`
  display: flex;
  align-items: flex-start;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(122, 136, 168, 0.09);
  border-left: 8px solid ${({ theme }) => theme.colors.mutedSteelBlue};
  padding: 2rem 2.2rem;
  gap: 2rem;
  transition: box-shadow 0.2s, border-color 0.2s;
  &:hover {
    box-shadow: 0 6px 24px rgba(122, 136, 168, 0.13);
    border-left: 8px solid ${({ theme }) => theme.colors.deepCharcoalNavy};
  }
  @media (max-width: 700px) {
    flex-direction: column;
    align-items: center;
    padding: 1.2rem 1rem;
    gap: 1.2rem;
  }
`;

const CardImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  background: ${({ theme }) => theme.colors.softAquamarine};
  border: 3px solid ${({ theme }) => theme.colors.mutedSteelBlue};
`;

const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Title = styled.div`
  font-family: 'Rubik', 'Poppins', 'Nunito', Arial, sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const Desc = styled.div`
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-size: 1.05rem;
  line-height: 1.6;
`;

const BlogLink = styled.a`
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-weight: 600;
  margin-top: 0.5rem;
  text-decoration: underline;
  font-size: 1rem;
  align-self: flex-start;
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.mutedSteelBlue};
  }
`;

const Features = () => (
  <Section>
    <Heading>Featured Blogs & Resources</Heading>
    <List>
      <Card>
        <CardImage src="https://placehold.co/80x80" alt="Blog" />
        <CardContent>
          <Title>How to Start Your Healing Journey</Title>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vitae velit ex.</Desc>
          <BlogLink href="#">Read more</BlogLink>
        </CardContent>
      </Card>
      <Card>
        <CardImage src="https://placehold.co/80x80" alt="Blog" />
        <CardContent>
          <Title>Understanding Anxiety in Modern Life</Title>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vitae velit ex.</Desc>
          <BlogLink href="#">Read more</BlogLink>
        </CardContent>
      </Card>
      <Card>
        <CardImage src="https://placehold.co/80x80" alt="Blog" />
        <CardContent>
          <Title>Building Resilience: Simple Daily Habits</Title>
          <Desc>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vitae velit ex.</Desc>
          <BlogLink href="#">Read more</BlogLink>
        </CardContent>
      </Card>
    </List>
  </Section>
);

export default Features; 