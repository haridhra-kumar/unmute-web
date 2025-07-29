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
  font-family: 'Nunito', 'Rubik', 'Poppins', Arial, sans-serif;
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

const MissionTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 1rem;
  margin-top: 2rem;
`;

const GoalsList = styled.ul`
  margin: 1.5rem 0;
  padding-left: 1.5rem;
`;

const GoalItem = styled.li`
  margin-bottom: 0.8rem;
  text-align: justify;
`;

const HighlightText = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const MissionVision = () => (
  <Wrapper>
    <Heading>Mission & Vision</Heading>
    <Subheading>What drives Unmute and where we're headed.</Subheading>
    <Card>
      <MissionTitle>Our Mission</MissionTitle>
      <Paragraph>
        Our mission is to humanize mental health support and make it more culturally resonant, affordable, and emotionally accessible. We believe that meaningful care does not always come from a diagnosis or a formal session, but often begins with validation, community, and the freedom to express emotions without shame.
      </Paragraph>
      
      <Paragraph>
        Unmute aims to:
      </Paragraph>
      
      <GoalsList>
        <GoalItem>Create non-clinical, creative tools for everyday mental health check-ins</GoalItem>
        <GoalItem>Foster a community grounded in empathy, awareness, and mutual care</GoalItem>
        <GoalItem>Bridge the gap between lived emotional experiences and professional support</GoalItem>
        <GoalItem>Provide safe, inclusive, and stigma-free spaces for dialogue and self-exploration</GoalItem>
      </GoalsList>
      
      <Paragraph>
        At its core, Unmute is about empowerment. We want users to move from feeling overwhelmed to feeling understood. Our tools are built with intention, from our mood trackers and playlists to self-reflection kits and educational content. Everything we design is rooted in the idea that emotional literacy is a skill and one worth developing.
      </Paragraph>
      
      <Paragraph>
        This mission is ongoing, shaped by feedback, learning, and evolving emotional landscapes. But the heart of it remains steady: <HighlightText>make space for feeling. Make tools for healing.</HighlightText>
      </Paragraph>
    </Card>
  </Wrapper>
);

export default MissionVision; 