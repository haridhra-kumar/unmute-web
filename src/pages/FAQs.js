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
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.09);
  padding: 2.5rem 2rem;
  max-width: 900px;
  text-align: left;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-size: 1.13rem;
  line-height: 1.7;
`;

const Section = styled.div`
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.softAquamarine};
`;

const Question = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin: 1.5rem 0 0.8rem 0;
`;

const Answer = styled.p`
  margin-bottom: 1rem;
  text-align: justify;
`;

const BulletList = styled.ul`
  margin: 1rem 0;
  padding-left: 1.5rem;
`;

const BulletItem = styled.li`
  margin-bottom: 0.5rem;
  text-align: justify;
`;

const EmergencySection = styled.div`
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1.5rem 0;
`;

const EmergencyTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #856404;
  margin-bottom: 1rem;
`;

const HelplineList = styled.ul`
  margin: 1rem 0;
  padding-left: 1.5rem;
`;

const HelplineItem = styled.li`
  margin-bottom: 0.8rem;
  font-weight: 500;
`;

const FAQs = () => (
  <Wrapper>
    <Heading>FAQs</Heading>
    <Card>
      <Section>
        <SectionTitle>General Information</SectionTitle>
        
        <Question>What is Unmute?</Question>
        <Answer>
          Unmute is a mental health support platform that offers creative, accessible tools for emotional well-being. It is designed to help individuals better understand and manage their mental health through reflection resources, curated content, and peer-informed design.
        </Answer>
        
        <Question>Is Unmute a therapy service?</Question>
        <Answer>
          No. Unmute does not provide licensed therapy or professional mental health treatment. Our resources are intended to support emotional awareness, not replace clinical care.
        </Answer>
        
        <Question>Who is Unmute intended for?</Question>
        <Answer>
          Unmute is open to anyone seeking support for emotional well-being. While our content is primarily designed with young adults and students in mind, individuals of all ages may find the platform useful.
        </Answer>
        
        <Question>Is there a cost to use Unmute?</Question>
        <Answer>
          Currently, all core features of Unmute are free to access. As the platform develops, some optional services may require registration, but we are committed to ensuring that core emotional support tools remain freely available.
        </Answer>
      </Section>

      <Section>
        <SectionTitle>Platform Tools & Resources</SectionTitle>
        
        <Question>What types of tools are available on Unmute?</Question>
        <Answer>We provide a range of self-guided emotional wellness tools, including:</Answer>
        <BulletList>
          <BulletItem>Mood tracking with customizable emotional tags</BulletItem>
          <BulletItem>Music playlists curated by emotional state</BulletItem>
          <BulletItem>Reflection kits for stress, burnout, and low moods</BulletItem>
          <BulletItem>Educational articles written in accessible language</BulletItem>
          <BulletItem>Creative prompts and grounding exercises</BulletItem>
        </BulletList>
        
        <Question>Are Unmute's resources clinically verified?</Question>
        <Answer>
          While Unmute is not a clinical platform, all educational materials are reviewed in consultation with mental health professionals to ensure factual accuracy and psychological safety.
        </Answer>
        
        <Question>Will new tools be added in the future?</Question>
        <Answer>
          Yes. We are actively developing new features, including peer support programs, multilingual content, and personalized emotional tracking dashboards.
        </Answer>
      </Section>

      <Section>
        <SectionTitle>Privacy and Confidentiality</SectionTitle>
        
        <Question>Is my information confidential?</Question>
        <Answer>
          Yes. We respect your privacy. Any information shared through the platform is stored securely and not shared with third parties. Mood tracking and self-reflection data are for personal use only.
        </Answer>
        <Answer>
          However, confidentiality has limits. If a user discloses any illegal activity or makes threats that could endanger themselves or others, we are legally required to report it to the appropriate authorities. Additionally, if someone under the age of 18 shows signs of active self-harm or suicidal ideation, we may need to notify a parent, guardian, or emergency contact to ensure their safety.
        </Answer>
        <Answer>
          Our goal is to support every user, but we also have a duty to act responsibly in cases where safety is at risk.
        </Answer>
      </Section>

      <Section>
        <SectionTitle>Community & Support</SectionTitle>
        
        <Question>Does Unmute offer someone to talk to?</Question>
        <Answer>
          Unmute is currently in the process of setting up scheduled voice call sessions with trained peer supporters. These sessions will be available by appointment and are meant to offer a safe, non-judgmental space for expression and emotional relief—not clinical therapy.
        </Answer>
        <Answer>
          While the feature is still being rolled out, we continue to provide verified resources, self-guided tools, and direct links to trusted mental health helplines in the meantime.
        </Answer>
        
        <Question>Can I contribute my own stories or content to Unmute?</Question>
        <Answer>
          Yes. We welcome contributions from individuals with lived experience. If you are interested in submitting writing, artwork, or personal reflections, please contact us through the submission form on our site.
        </Answer>
      </Section>

      <Section>
        <SectionTitle>In Case of Emergency</SectionTitle>
        
        <Question>Is Unmute a crisis intervention platform?</Question>
        <Answer>
          No. If you are in immediate emotional distress or experiencing a crisis, we encourage you to seek help from a licensed professional or use one of the verified helplines listed below.
        </Answer>
        
        <EmergencySection>
          <EmergencyTitle>Emergency Mental Health Helplines in India:</EmergencyTitle>
          <HelplineList>
            <HelplineItem>iCall (Tata Institute of Social Sciences): 9152987821 (24/7)</HelplineItem>
            <HelplineItem>AASRA: 91-9820466726 (24/7)</HelplineItem>
            <HelplineItem>Snehi: 91-9582208181 (10 AM to 10 PM)</HelplineItem>
          </HelplineList>
          <Answer>
            These services are confidential and provided by trained mental health professionals and volunteers.
          </Answer>
        </EmergencySection>
      </Section>

      <Section>
        <SectionTitle>About the Organization</SectionTitle>
        
        <Question>Is Unmute a non-profit initiative?</Question>
        <Answer>
          Yes. Unmute currently operates as a non-profit mental health initiative. Our work is sustained through volunteer contributions and community partnerships.
        </Answer>
        
        <Question>How can I get involved with Unmute?</Question>
        <Answer>
          If you are interested in collaborating as a volunteer, peer listener, content creator, designer, or partner organization, please reach out via our contact page. We are always open to expanding our team with individuals who share our mission.
        </Answer>
      </Section>
    </Card>
  </Wrapper>
);

export default FAQs; 