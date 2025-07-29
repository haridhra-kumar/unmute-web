import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 70vh;
  background: #faf5ef;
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

const Subheading = styled.h2`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-weight: 500;
  margin-bottom: 2.5rem;
  text-align: center;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.09);
  padding: 2.5rem 2rem;
  max-width: 800px;
  text-align: left;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-size: 1.13rem;
  line-height: 1.7;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
  text-align: justify;
`;

const HighlightText = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const MeetTheTeam = () => (
  <Wrapper>
    <Heading>Meet the Team</Heading>
    <Subheading>The people behind Unmute</Subheading>
    <Card>
      <Paragraph>
        The Unmute team is a collective of students, creatives, mental health advocates, peer supporters, and early-career professionals united by one thing: the belief that emotional support should be as human as the feelings that call for it.
      </Paragraph>
      
      <Paragraph>
        We are not all psychologists. But we are people who have struggled, who have learned, who are still learning, and who are committed to designing tools and experiences that reflect what real emotional life looks like. Our team spans different backgrounds, some of us come from healthcare, others from design, writing, research, or education, but our collaboration is grounded in shared values: <HighlightText>empathy, curiosity, and the desire to create something that matters.</HighlightText>
      </Paragraph>
      
      <Paragraph>
        We meet weekly to brainstorm, test, and refine every aspect of Unmute, from visual design to the tone of our resources. We work with external mental health professionals for content vetting and always make space for feedback from users, because we don't believe in building in isolation.
      </Paragraph>
      
      <Paragraph>
        We may be small, but we are intentional. Every playlist, every mood tag, every article is born from collective thought and lived experience. And as we grow, our community grows with us.
      </Paragraph>
      
      <Paragraph>
        We are not here to fix you. We are here to <HighlightText>listen, support, and help you hear yourself more clearly.</HighlightText>
      </Paragraph>
    </Card>
  </Wrapper>
);

export default MeetTheTeam; 