import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 70vh;
  background: ${({ theme }) => theme.colors.lightMistGray};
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
  font-family: 'Rubik', 'Poppins', 'Nunito', Arial, sans-serif;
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
  box-shadow: 0 2px 16px rgba(122, 136, 168, 0.09);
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

const OurStory = () => (
  <Wrapper>
    <Heading>Our Story</Heading>
    <Subheading>How Unmute began and the journey so far.</Subheading>
    <Card>
      <Paragraph>
        Unmute emerged from a place of quiet struggle and emotional invisibility. Like so many others, its roots lie in years of unspoken overwhelm, masked distress, and a deep yearning for understanding. For many young people, especially within high-pressure academic environments, emotional expression can feel unsafe or misunderstood. Support, when offered, often feels clinical or disconnected from real human experience.
      </Paragraph>
      
      <Paragraph>
        Unmute reflects the personal and collective realization that mental health tools need to resonate emotionally and culturally. It began not with professional frameworks, but with small moments of self-expression: messy doodles, curated playlists, voice notes that never got sent. These seemingly minor actions became acts of resistance against silence. They became language for emotions that had never found words.
      </Paragraph>
      
      <Paragraph>
        The idea for Unmute grew from this landscape. If one person could feel this invisible despite being surrounded by people, then how many others were quietly drowning too? Unmute was envisioned as a space that feels more like a conversation and less like an assessment. A place that honors the chaos of being human and doesn't require perfection to begin the process of healing.
      </Paragraph>
      
      <Paragraph>
        What started as personal tools and private coping strategies evolved into a collective platform. From peers to collaborators, Unmute has expanded as a project driven by the belief that emotional support can be designed with empathy, not distance. It continues to grow with the stories and needs of its community, offering tools that acknowledge mental health not as a problem to fix, but as a reality to hold with care.
      </Paragraph>
      
      <Paragraph>
        We continue to build Unmute not as experts, but as people committed to making emotional support more <HighlightText>human, honest, and accessible</HighlightText> to those who need it most.
      </Paragraph>
    </Card>
  </Wrapper>
);

export default OurStory; 