import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--light-mist-gray);
  padding: 4rem 0 3rem 0;
  gap: 2.5rem;
  min-height: 420px;
  @media (max-width: 900px) {
    flex-direction: column;
    gap: 2rem;
    padding: 2rem 0 1.5rem 0;
  }
`;

const Content = styled.div`
  flex: 1.2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  padding-left: 3.5rem;
  @media (max-width: 900px) {
    padding-left: 0;
    align-items: center;
    text-align: center;
  }
`;

const Heading = styled.h1`
  font-size: 3.2rem;
  font-weight: 800;
  color: var(--deep-charcoal-navy);
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
  margin: 0 0 0.5rem 0;
  line-height: 1.1;
`;

const Subheading = styled.h2`
  font-size: 1.3rem;
  color: var(--muted-steel-blue);
  font-weight: 500;
  margin-bottom: 1.5rem;
`;

const CTAGroup = styled.div`
  display: flex;
  gap: 1.2rem;
  margin-top: 1.2rem;
`;

const CTAButton = styled.a`
  background: var(--deep-charcoal-navy);
  color: var(--light-mist-gray);
  border-radius: 8px;
  padding: 0.8em 2em;
  font-weight: 700;
  font-size: 1.1rem;
  border: 2px solid var(--deep-charcoal-navy);
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border 0.2s;
  box-shadow: 0 2px 8px rgba(55, 55, 71, 0.07);
  &:hover {
    background: var(--muted-steel-blue);
    color: var(--deep-charcoal-navy);
    border: 2px solid var(--muted-steel-blue);
  }
`;

const LearnMore = styled.a`
  background: transparent;
  color: var(--deep-charcoal-navy);
  border-radius: 8px;
  padding: 0.8em 2em;
  font-weight: 700;
  font-size: 1.1rem;
  border: 2px solid var(--deep-charcoal-navy);
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border 0.2s;
  &:hover {
    background: var(--soft-aquamarine);
    color: var(--deep-charcoal-navy);
    border: 2px solid var(--muted-steel-blue);
  }
`;

const HexImageWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const VideoPlaceholder = styled.a`
  display: block;
  width: 340px;
  height: 200px;
  background: var(--soft-aquamarine);
  border-radius: 18px;
  position: relative;
  box-shadow: 0 4px 24px rgba(55, 55, 71, 0.10);
  overflow: hidden;
  margin: 0 auto;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s;
  &:hover {
    box-shadow: 0 8px 32px rgba(55, 55, 71, 0.16);
    transform: translateY(-2px) scale(1.02);
  }
`;

const PlayIcon = styled.div`
  width: 64px;
  height: 64px;
  background: rgba(55, 55, 71, 0.12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 2px 8px rgba(55, 55, 71, 0.10);
`;

const PlayTriangle = styled.div`
  width: 0;
  height: 0;
  border-left: 24px solid #373747;
  border-top: 16px solid transparent;
  border-bottom: 16px solid transparent;
`;

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const videoLink = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"; // Update this link to your video
const videoThumbnail = null; // https://img.youtube.com/vi/<VIDEO_ID>/hqdefault.jpg

const HeroSection = () => (
  <Section>
    <Content>
      <Heading>Let's Unmute</Heading>
      <Subheading>Your silence had a reason. <br />Your voice has power. Find your own way to healing and support.</Subheading>
      <CTAGroup>
        <CTAButton href="/register">Book a Consultation Now</CTAButton>
        <LearnMore href="#our-motive">Learn more</LearnMore>
      </CTAGroup>
    </Content>
    <HexImageWrapper>
      <VideoPlaceholder
        href={videoLink}
        target="_blank"
        rel="noopener noreferrer"
        style={videoThumbnail ? { backgroundImage: `url(${videoThumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      >
        <PlayIcon>
          <PlayTriangle />
        </PlayIcon>
      </VideoPlaceholder>
    </HexImageWrapper>
  </Section>
);

export default HeroSection; 